'use strict';
// Jocurile clasei acasă: catalogul cu modurile, rezultatul unei runde și jocul ONLINE cu un prieten
// (invitația, acceptarea doar de prieten, mesajele transmise în ordine, cererea „lungă”, ieșirea).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');

test('jocurile clasei acasă: catalog, rezultat, joc online între prieteni', async () => {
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
    await p('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const alin = (await p('POST', '/copii', { first_name: 'Alin', grade: 3, gender: 'M' })).body.copil;
    const ioana = (await p('POST', '/copii', { first_name: 'Ioana', grade: 1, gender: 'F' })).body.copil;

    // catalogul: doar jocurile adaptate, fiecare cu modurile lui
    const cat = (await p('GET', '/jocuri-clasice')).body.jocuri;
    const x0 = cat.find((g) => g.id === 'x-si-0');
    assert.ok(x0, 'X și 0 e în catalog');
    assert.deepEqual(x0.moduri, ['kooli', 'familie', 'online'], 'X și 0 nu se joacă singur');
    assert.ok(!x0.url.includes('#'), 'adresa fără #platforma');
    assert.ok(cat.every((g) => g.moduri.length), 'doar jocuri cu moduri');

    // o rundă terminată acasă (orice mod)
    const r = await p('POST', `/copii/${alin.id}/joc-clasic/rezultat`, { joc: 'x-si-0', mod: 'kooli', castigat: true, corecte: 4, total: 5 });
    assert.equal(r.status, 200);
    assert.equal(r.body.jucate, 1);
    assert.equal((await p('POST', `/copii/${alin.id}/joc-clasic/rezultat`, { joc: 'nu-exista', mod: 'kooli' })).status, 400);
    assert.equal((await p('POST', `/copii/${alin.id}/joc-clasic/rezultat`, { joc: 'x-si-0', mod: 'hack' })).status, 400);

    // online: doar cu prietenii
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'x-si-0' })).status, 400, 'încă nu sunt prieteni');
    const pm = (await p('GET', '/prieteni')).body.copii;
    await p('POST', '/prieteni/cerere', { copil: alin.id, cod: pm.find((c) => c.id === ioana.id).cod });
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'nu-exista' })).status, 400, 'doar jocurile din catalog');

    const inv = await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'x-si-0' });
    assert.equal(inv.status, 201);
    assert.equal(inv.body.stare, 'invitat');
    assert.equal(inv.body.eu, 'left', 'cel care invită e în stânga');
    assert.equal(inv.body.clasa, 1, 'clasa celui mai mic');
    assert.deepEqual(inv.body.nume, { left: 'Alin', right: 'Ioana' });
    const id = inv.body.id;
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online/${id}/accept`)).status, 403, 'nu își acceptă singur invitația');

    // Ioana vede invitația și o acceptă
    const cutie = (await p('GET', `/copii/${ioana.id}/joc-online`)).body;
    assert.equal(cutie.invitatii.length, 1);
    assert.equal(cutie.invitatii[0].cu.first_name, 'Alin');
    assert.equal(cutie.invitatii[0].titlu, 'X și 0');
    const acc = (await p('POST', `/copii/${ioana.id}/joc-online/${id}/accept`)).body;
    assert.equal(acc.stare, 'joc');
    assert.equal(acc.eu, 'right');
    assert.equal(acc.seed, inv.body.seed, 'aceeași sămânță pe ambele telefoane');

    // mesajele ajung la celălalt, în ordine; cererea „lungă” se trezește când apare ceva
    const asteapta = p('GET', `/copii/${ioana.id}/joc-online/${id}/ev?dupa=0`);
    await new Promise((ok) => setTimeout(ok, 150));
    await p('POST', `/copii/${alin.id}/joc-online/${id}/ev`, { date: { r: 1, t: 'sunt', s: 'left', d: {} } });
    const ev = (await asteapta).body;
    assert.equal(ev.ev.length, 1);
    assert.equal(ev.ev[0].cine, 'left');
    assert.deepEqual(ev.ev[0].date, { r: 1, t: 'sunt', s: 'left', d: {} });
    await p('POST', `/copii/${ioana.id}/joc-online/${id}/ev`, { date: { r: 1, t: 'mutare', s: 'right', d: 4 } });
    await p('POST', `/copii/${alin.id}/joc-online/${id}/ev`, { date: { r: 1, t: 'mutare', s: 'left', d: 0 } });
    const toate = (await p('GET', `/copii/${alin.id}/joc-online/${id}/ev?dupa=0&asteapta=0`)).body.ev;
    assert.deepEqual(toate.map((e) => e.n), [1, 2, 3]);
    assert.deepEqual(toate.map((e) => e.cine), ['left', 'right', 'left']);
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online/${id}/ev`, { date: 'x'.repeat(5000) })).status, 413);

    // rezultatul, revanșa, ieșirea
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online/${id}/rezultat`, { castigator: 'right', scor: { left: 2, right: 3 } })).body.castigat, false);
    assert.equal((await p('GET', `/copii/${ioana.id}/joc-online/${id}`)).body.castigat, true);
    assert.equal((await p('POST', `/copii/${ioana.id}/joc-online/${id}/revansa`)).body.stare, 'joc');
    await p('POST', `/copii/${ioana.id}/joc-online/${id}/iesire`);
    assert.equal((await p('GET', `/copii/${alin.id}/joc-online/${id}`)).body.stare, 'abandonat');
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online/${id}/ev`, { date: {} })).status, 409, 'jocul părăsit nu mai primește mutări');

    // o invitație nouă o anulează pe cea veche; refuzul
    const a2 = (await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'x-si-0' })).body.id;
    const a3 = (await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'x-si-0' })).body.id;
    assert.equal(one('SELECT stare FROM jocuri_online WHERE id = ?', a2).stare, 'anulat');
    await p('POST', `/copii/${ioana.id}/joc-online/${a3}/refuz`);
    assert.equal((await p('GET', `/copii/${alin.id}/joc-online/${a3}`)).body.stare, 'refuzat');

    // ieșirea de pe ecranul cu rezultatul: celălalt află că nu mai vine revanșa
    const a4 = (await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'x-si-0' })).body.id;
    await p('POST', `/copii/${ioana.id}/joc-online/${a4}/accept`);
    await p('POST', `/copii/${alin.id}/joc-online/${a4}/rezultat`, { castigator: 'left', scor: { left: 3, right: 1 } });
    await p('POST', `/copii/${ioana.id}/joc-online/${a4}/iesire`);
    const st4 = (await p('GET', `/copii/${alin.id}/joc-online/${a4}`)).body;
    assert.equal(st4.stare, 'abandonat');
    assert.equal(one('SELECT castigator FROM jocuri_online WHERE id = ?', a4).castigator, alin.id, 'rezultatul rundei rămâne');

    // cursa pe traseu (joc al aplicației): traseul ales pleacă înainte să accepte prietenul
    const tr = await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'traseu' });
    assert.equal(tr.status, 201);
    assert.equal(tr.body.titlu, 'Cursa pe traseu');
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online/${tr.body.id}/ev`, { date: { tip: 'nivel', nivel: 'usor' } })).status, 200, 'cel care invită trimite traseul');
    assert.equal((await p('POST', `/copii/${ioana.id}/joc-online/${tr.body.id}/ev`, { date: { tip: 'p' } })).status, 409, 'prietenul trimite abia după ce acceptă');
    const inv5 = (await p('GET', `/copii/${ioana.id}/joc-online`)).body.invitatii.find((x) => x.id === tr.body.id);
    assert.equal(inv5.icon, '🏃');
    await p('POST', `/copii/${ioana.id}/joc-online/${tr.body.id}/accept`);
    const ev5 = (await p('GET', `/copii/${ioana.id}/joc-online/${tr.body.id}/ev?dupa=0&asteapta=0`)).body.ev;
    assert.deepEqual(ev5.map((e) => e.date), [{ tip: 'nivel', nivel: 'usor' }], 'prietenul află traseul');

    // mina împreună (joc al aplicației)
    const mi = await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'mina' });
    assert.equal(mi.status, 201);
    assert.equal(mi.body.titlu, 'Mina împreună');
    const inv6 = (await p('GET', `/copii/${ioana.id}/joc-online`)).body.invitatii.find((x) => x.id === mi.body.id);
    assert.equal(inv6.icon, '⛏️');
    assert.equal((await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'nu-exista' })).status >= 400, true, 'doar jocuri cunoscute');

    // magazinul în doi: invitația și datele pentru clienții făcuți pe telefon
    const mg = await p('POST', `/copii/${alin.id}/joc-online`, { spre: ioana.id, joc: 'magazin' });
    assert.equal(mg.status, 201);
    assert.equal(mg.body.titlu, 'Magazinul în doi');
    const dm = (await p('GET', `/copii/${alin.id}/magazin`)).body;
    assert.equal(dm.doi.produse.length, 9);
    assert.equal(dm.doi.preturi[dm.clasa].length, 9);
    assert.ok(dm.doi.plati.length && dm.doi.clienti.length && dm.doi.max_total[dm.clasa] && dm.doi.bancnote[dm.clasa].length);
  } finally {
    server.close();
  }
});
