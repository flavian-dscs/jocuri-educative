'use strict';
// 🏛️ Muzeul meu: sala dinozaurilor, exponatul intră în vitrină după întrebări (bănuți o singură dată), abțibildul primului exponat.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');

test('datele dinozaurilor: câmpuri complete și valori cu sens', () => {
  const lista = require('../server/muzeu').exponate('dinozauri');
  assert.ok(lista.length >= 30);
  assert.equal(new Set(lista.map((x) => x.id)).size, lista.length);
  for (const x of lista) {
    assert.ok(x.nume && x.nume_scurt && x.inseamna && x.arma && x.superputere, x.id);
    assert.ok(['carnivor', 'ierbivor', 'omnivor', 'piscivor'].includes(x.hrana), x.id);
    assert.ok(x.mil_ani[0] >= x.mil_ani[1] && x.lungime_m > 0 && x.fapte.length >= 4, x.id);
    assert.ok(!/[şţŞŢ]/.test(JSON.stringify(x)), `${x.id}: fără sedilă`);
  }
});

test('muzeul: vitrina, bănuții la prima vizită, abțibildul', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    await p('POST', '/inscriere', { email: 'muzeu@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Dan', grade: 0, gender: 'M' })).body.copil;
    let st = (await p('GET', `/copii/${c.id}/muzeu`)).body;
    assert.equal(st.sali[0].id, 'dinozauri');
    assert.equal(st.sali[0].vazute, 0);
    assert.equal((await p('POST', `/copii/${c.id}/muzeu/dinozauri/unicorn`, { corecte: 5, total: 5 })).status, 404);
    assert.equal((await p('POST', `/copii/${c.id}/muzeu/acvariu/t-rex`, { corecte: 5, total: 5 })).status, 404);
    // prea puține răspunsuri bune: nu intră în vitrină
    let r = (await p('POST', `/copii/${c.id}/muzeu/dinozauri/t-rex`, { corecte: 1, total: 5, sec: 40 })).body;
    assert.equal(r.stele, 0);
    assert.equal(r.vazute, 0);
    const bani = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    r = (await p('POST', `/copii/${c.id}/muzeu/dinozauri/t-rex`, { corecte: 4, total: 5, sec: 40 })).body;
    assert.equal(r.nou, true);
    assert.equal(r.stele, 2);
    assert.equal(r.banuti, 5);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'muzeu-1'));
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, bani + 5);
    r = (await p('POST', `/copii/${c.id}/muzeu/dinozauri/t-rex`, { corecte: 5, total: 5 })).body;
    assert.equal(r.nou, false);
    assert.equal(r.banuti, 0, 'bănuții doar prima dată');
    st = (await p('GET', `/copii/${c.id}/muzeu`)).body;
    assert.deepEqual(st.sali[0].vitrina, { 't-rex': 3 }, 'cel mai bun rezultat');

    // 🃏 Duelul uriașilor: un joc pierdut nu dă nimic; câștigatele dau bănuți de cel mult 3 ori pe zi
    r = (await p('POST', `/copii/${c.id}/muzeu/duel`, { castigat: false, sec: 60 })).body;
    assert.deepEqual([r.jucate, r.castigate, r.banuti], [1, 0, 0]);
    const b0 = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    r = (await p('POST', `/copii/${c.id}/muzeu/duel`, { castigat: true, sec: 60 })).body;
    assert.equal(r.banuti, 3);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'muzeu-duel-1'), 'abțibildul primului duel câștigat');
    for (let i = 0; i < 3; i++) r = (await p('POST', `/copii/${c.id}/muzeu/duel`, { castigat: true })).body;
    assert.equal(r.banuti, 0, 'al patrulea câștig din zi nu mai dă bănuți');
    assert.deepEqual([r.jucate, r.castigate], [5, 4]);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, b0 + 9);
  } finally {
    server.close();
  }
});

test('sălile noi ale muzeului: conținut complet, fără sedilă, ghid și categorii', () => {
  const { SALI, exponate } = require('../server/muzeu');
  const noi = SALI.filter((s) => s.id !== 'dinozauri');
  for (const s of noi) {
    const d = require(`../public/js/${s.fisier}`);
    assert.ok(d.nume && d.icon && d.ghid && d.salut && d.categorii?.length, s.id);
    const lista = exponate(s.id);
    assert.ok(lista.length >= 10, `${s.id}: măcar 10 exponate`);
    assert.equal(new Set(lista.map((x) => x.id)).size, lista.length, `${s.id}: id-uri unice`);
    assert.ok(lista.filter((x) => x.din_romania).length >= 3, `${s.id}: măcar 3 din România`);
    const cat = new Set(d.categorii.map((c) => c[0]));
    for (const x of lista) {
      assert.ok(x.nume && x.emoji && x.ghicitoare && cat.has(x.categorie), `${s.id}/${x.id}`);
      assert.ok(x.fapte.length >= 4 && x.intrebari.length >= 6, `${s.id}/${x.id}`);
      for (const q of x.intrebari) assert.ok(q.gresite.length >= 2 && !q.gresite.includes(q.corect), `${s.id}/${x.id}: ${q.enunt}`);
    }
    assert.ok(!/[şţŞŢ]/.test(JSON.stringify(d)), `${s.id}: fără sedilă`);
  }
});

test('o sală nouă: exponatul intră în vitrină și abțibildul sălii', async () => {
  const { SALI, exponate } = require('../server/muzeu');
  const s = SALI.find((x) => x.id !== 'dinozauri');
  if (!s) return;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    await p('POST', '/inscriere', { email: 'sala@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ioana', grade: 2, gender: 'F' })).body.copil;
    const st = (await p('GET', `/copii/${c.id}/muzeu`)).body;
    const sala = st.sali.find((x) => x.id === s.id);
    assert.ok(sala && sala.ghid && sala.vazute === 0, 'sala apare în muzeu');
    const lista = exponate(s.id);
    let r;
    const noi = [];
    for (const x of lista) {
      r = (await p('POST', `/copii/${c.id}/muzeu/${s.id}/${x.id}`, { corecte: 6, total: 7, sec: 30 })).body;
      assert.equal(r.nou, true, x.id);
      noi.push(...(r.abtibilduri_noi || []).map((a) => a.cheie));
    }
    assert.equal(r.vazute, lista.length);
    assert.ok(noi.includes(`muzeu-${s.id}`), `abțibildul sălii ${s.id}: ${noi}`);
  } finally {
    server.close();
  }
});

test('ilustrațiile muzeului: lista e la zi, fișierele sunt mici, exponatele fără ilustrație au emoji', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const { execFileSync } = require('node:child_process');
  execFileSync(process.execPath, [path.join(__dirname, '../scripts/muzeu-imagini.mjs'), '--verifica']);
  const im = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'img', 'muzeu', 'imagini.json'), 'utf8'));
  // fiecare desen are miniatura lui pentru grila sălii (scripts/muzeu-miniaturi.py), mică
  for (const [sala, ids] of Object.entries(im)) for (const id of ids) {
    const mic = path.join(__dirname, '..', 'public', 'img', 'muzeu', sala, 'mic', `${id}.webp`);
    assert.ok(fs.existsSync(mic), `lipsește miniatura ${sala}/mic/${id}.webp: rulează python3 scripts/muzeu-miniaturi.py`);
    assert.ok(fs.statSync(mic).size < 20_000, `miniatura ${sala}/mic/${id}.webp e prea mare`);
  }
  const { SALI } = require('../server/muzeu');
  for (const s of SALI) {
    const are = new Set(im[s.id] || []);
    const lista = s.id === 'dinozauri' ? require(`../public/js/${s.fisier}`).specii : require(`../public/js/${s.fisier}`).exponate;
    // cele dintâi exponate ale fiecărei săli au ilustrație (cele noi o primesc când le desenăm)
    assert.ok(lista.slice(0, 12).every((x) => are.has(x.id)), `${s.id}: primele exponate au ilustrație`);
    for (const x of lista) {
      if (are.has(x.id)) {
        const f = path.join(__dirname, '..', 'public', 'img', 'muzeu', s.id, `${x.id}.webp`);
        assert.ok(fs.statSync(f).size < 250_000, `${s.id}/${x.id}.webp e prea mare`);
      } else if (s.id !== 'dinozauri') assert.ok(x.emoji, `${s.id}/${x.id}: fără ilustrație, are nevoie de emoji`);
      else assert.ok(x.grup, `dinozauri/${x.id}: fără ilustrație, emoji-ul vine din grup`);
    }
  }
});

test('muzeul pe bucăți: bucățile de câte 50 sunt la zi cu sălile și le acoperă întregi', async () => {
  const path = require('node:path');
  const { execFileSync } = require('node:child_process');
  execFileSync(process.execPath, [path.join(__dirname, '../scripts/muzeu-bucati.mjs'), '--verifica']);
  const { bucati, MARIME } = await import('../scripts/muzeu-bucati.mjs');
  const fis = bucati();
  const { SALI } = require('../server/muzeu');
  for (const s of SALI) {
    const lista = s.id === 'dinozauri' ? require(`../public/js/${s.fisier}`).specii : require(`../public/js/${s.fisier}`).exponate;
    const idx = JSON.parse(fis[`${s.id}-index.json`]);
    assert.equal(idx.total, lista.length, `${s.id}: totalul`);
    assert.equal(idx.bucati, Math.ceil(lista.length / MARIME));
    const ids = [];
    for (let k = 1; k <= idx.bucati; k++) {
      const b = JSON.parse(fis[`${s.id}-${k}.json`]).exponate;
      assert.ok(b.length <= MARIME && b.length > 0);
      ids.push(...b.map((x) => x.id));
    }
    assert.deepEqual(ids, lista.map((x) => x.id), `${s.id}: bucățile au toate exponatele, în ordine`);
  }
});
