'use strict';
// 💡 Idei după teme (after-school, CP–IV): banca de activități fără ecran pentru grupa amestecată (server/idei-after-school.js,
// datele în server/date/activitati-after-school-*.js) și pagina din portal (doar la after-school).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const I = require('../server/idei-after-school');

const SEDILA = /[şţŞŢ]/;
const CAMPURI = ['id', 'titlu', 'domeniu', 'clase', 'minute', 'durata', 'loc', 'grupare', 'tip', 'ce_exerseaza', 'materiale', 'pasi', 'grupa_mixta', 'mai_usor', 'mai_greu', 'acasa'];
const cuvinte = (s) => String(s).trim().split(/\s+/).length;

test('💡 banca after-school: 120 de activități, 20 pe fiecare domeniu, toate câmpurile, valori permise', () => {
  const A = I.ACTIVITATI;
  assert.equal(A.length, 120);
  for (const d of Object.keys(I.DOMENII)) assert.equal(A.filter((a) => a.domeniu === d).length, 20, d);
  assert.equal(new Set(A.map((a) => a.id)).size, A.length, 'id-uri unice');
  assert.equal(new Set(A.map((a) => a.titlu)).size, A.length, 'titluri diferite');
  for (const a of A) {
    for (const c of CAMPURI) assert.ok(a[c] !== undefined && a[c] !== '', `${a.id}: ${c}`);
    assert.match(a.id, /^[a-z]+(-[a-z0-9]+)+$/, a.id);
    assert.ok(a.id.startsWith(`${a.domeniu}-`), `${a.id}: începe cu domeniul`);
    assert.ok(a.clase.length && a.clase.every((c) => I.CLASE[c]), `${a.id}: clase`);
    assert.ok(Number.isInteger(a.minute) && a.minute >= 5 && a.minute <= 60, `${a.id}: minute`);
    assert.ok(I.LOCURI[a.loc] && I.GRUPARI[a.grupare] && I.TIPURI.includes(a.tip), `${a.id}: loc/grupare/tip`);
    assert.ok(Array.isArray(a.materiale) && a.pasi.length >= 4 && a.pasi.length <= 7, `${a.id}: pași`);
    for (const p of a.pasi) assert.ok(cuvinte(p) <= 40, `${a.id}: pas prea lung`);
    for (const c of ['grupa_mixta', 'mai_usor', 'mai_greu', 'acasa']) assert.ok(cuvinte(a[c]) <= 45, `${a.id}: ${c} prea lung`);
  }
  for (const d of Object.keys(I.DOMENII)) {
    const din = A.filter((a) => a.domeniu === d);
    assert.ok(din.filter((a) => !a.materiale.length).length >= 5, `${d}: cel puțin 5 fără materiale`);
    assert.ok(din.filter((a) => a.loc !== 'sala').length >= 4, `${d}: cel puțin 4 afară sau oriunde`);
  }
});

test('💡 banca after-school: ș/ț cu virgulă, fără ecran, fără clasamente, fără coduri, nu repetă jocurile fără ecran existente', () => {
  const text = JSON.stringify(I.ACTIVITATI);
  assert.ok(!SEDILA.test(text), 'ș/ț cu virgulă');
  assert.ok(!/“/.test(text), 'ghilimele românești („…”, nu “…”)');
  assert.ok(!/\b(tablet[aăe]|telefonul|calculatorul|ecranul)\b/i.test(text.replace(/fără ecran|\b(nu|fără) (telefonul|tableta|ecranul)/gi, '')), 'fără ecran (doar „nu telefonul”, „fără ecran”)');
  assert.ok(!/ultimul loc|clasamentul|eliminat definitiv/i.test(text), 'fără clasamente');
  assert.ok(!/\b[A-E]\.\d(\.\d)?\b|\b\d\.\d\b(?! ?(cm|m|kg|l|lei))/.test(text.replace(/\d+[.,]\d+ ?(cm|m|kg|l|lei|metri|litri)/g, '')), 'fără coduri de competențe');
  assert.ok(!/monopoly|scrabble|dixit|\buno\b|twister|pictionary|taboo|jenga/i.test(text), 'fără jocuri comerciale');
  assert.ok(!/chibrit|lumânar|brichet|cuțit|sânge|\bmoar|\bmort/i.test(text), 'siguranță');
  const existente = require('../server/as-joc').FARA_ECRAN.map((x) => x.titlu.toLowerCase());
  for (const a of I.ACTIVITATI) assert.ok(!existente.includes(a.titlu.toLowerCase()), `${a.titlu}: există deja în jocul după teme`);
});

test('💡 filtrele: domeniu, clasă, loc, durată, fără materiale, căutare', () => {
  const t = I.lista();
  assert.equal(t.activitati.length, 120);
  assert.equal(I.lista({ domeniu: 'miscare' }).activitati.length, 20);
  assert.ok(I.lista({ clasa: 'CP' }).activitati.every((a) => a.clase.includes('CP')));
  assert.ok(I.lista({ loc: 'afara' }).activitati.every((a) => a.loc !== 'sala'));
  assert.ok(I.lista({ durata: 'scurt' }).activitati.every((a) => a.minute <= 15));
  assert.ok(I.lista({ fara_materiale: '1' }).activitati.every((a) => !a.materiale.length));
  assert.equal(I.lista({ domeniu: 'nu-exista' }).activitati.length, 120, 'o valoare necunoscută nu filtrează');
  assert.ok(I.lista({ cauta: 'minge' }).activitati.length > 0);
});

test('💡 portalul: „Idei după teme” doar la after-school, legat din jocul de după teme', () => {
  const portal = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'portal.js'), 'utf8');
  assert.match(portal, /AS \? 'Idei după teme' : 'Idei de activități'/);
  assert.match(portal, /if \(p === '\/idei' && AS\) return await ideiAS\(\)/);
  assert.match(portal, /💡 Mai multe idei după teme/);
});
