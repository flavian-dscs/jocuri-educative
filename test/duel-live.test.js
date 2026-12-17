'use strict';
// Duelul LIVE: invitația, acceptarea (doar prietenul), jocul în același timp după ceasul serverului,
// câștigătorul (corecte, apoi timpul) și scorul general comun cu duelul pe rând.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const DL = require('../server/duel-live');

test('duelul live: invitație, acceptare, joc deodată, rezultat', async () => {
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
  const ceas = Date.now;
  let acum = Date.now();
  Date.now = () => acum;
  try {
    await p('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    const alin = (await p('POST', '/copii', { first_name: 'Alin', grade: 2, gender: 'M' })).body.copil;
    const ioana = (await p('POST', '/copii', { first_name: 'Ioana', grade: 1, gender: 'F' })).body.copil;
    const pm = (await p('GET', '/prieteni')).body.copii;
    // frații devin prieteni direct
    await p('POST', '/prieteni/cerere', { copil: alin.id, cod: pm.find((c) => c.id === ioana.id).cod });

    // Alin o invită pe Ioana: duelul NU începe până nu acceptă ea
    const inv = await p('POST', `/copii/${alin.id}/duel-live`, { spre: ioana.id, domeniu: 'amestec' });
    assert.equal(inv.status, 201);
    assert.equal(inv.body.stare, 'invitat');
    assert.equal(inv.body.intrebare, null);
    assert.equal(inv.body.clasa, 1, 'întrebări de la clasa celui mai mic');
    const id = inv.body.id;
    assert.equal((await p('POST', `/copii/${alin.id}/duel-live`, { spre: ioana.id, domeniu: 'amestec' })).status, 409, 'un singur duel live deodată');
    assert.equal((await p('POST', `/copii/${alin.id}/duel-live/${id}/accept`)).status, 403, 'cel care provoacă nu poate accepta singur');
    assert.equal((await p('POST', `/copii/${alin.id}/duel-live/${id}/raspuns`, { i: 0, ales: 0 })).status, 409, 'nu se poate juca înainte de acceptare');

    // Ioana vede invitația oriunde ar fi în aplicație
    const cutie = (await p('GET', `/copii/${ioana.id}/duel-live`)).body;
    assert.equal(cutie.invitatii.length, 1);
    assert.equal(cutie.invitatii[0].cu.first_name, 'Alin');
    assert.equal((await p('GET', `/copii/${alin.id}/duel-live`)).body.invitatii.length, 0);

    // acceptă: numărătoarea inversă, apoi prima întrebare, deodată pentru amândoi
    const acc = (await p('POST', `/copii/${ioana.id}/duel-live/${id}/accept`)).body;
    assert.equal(acc.stare, 'joc');
    assert.equal(acc.intrebare, null, 'încă numărătoarea inversă');
    acum += DL.START_MS;
    const sa = (await p('GET', `/copii/${alin.id}/duel-live/${id}`)).body;
    const si = (await p('GET', `/copii/${ioana.id}/duel-live/${id}`)).body;
    assert.ok(sa.intrebare && si.intrebare);
    assert.equal(sa.intrebare.prompt, si.intrebare.prompt, 'aceeași întrebare');
    assert.equal(sa.intrebare.corect, undefined, 'răspunsul corect nu pleacă pe telefon');

    const corect = (k) => JSON.parse(one('SELECT intrebari FROM dueluri_live WHERE id = ?', id).intrebari)[k].corect;
    const n = sa.n;
    // întrebarea 1: Alin corect (repede), Ioana greșit → se închide când au răspuns amândoi
    acum += 2000;
    let r = (await p('POST', `/copii/${alin.id}/duel-live/${id}/raspuns`, { i: 0, ales: corect(0) })).body;
    assert.equal(r.ales, corect(0));
    assert.equal(r.istoric.length, 0, 'rezultatul abia după ce răspunde și Ioana');
    assert.equal((await p('GET', `/copii/${ioana.id}/duel-live/${id}`)).body.el_a_raspuns, true);
    assert.equal((await p('POST', `/copii/${alin.id}/duel-live/${id}/raspuns`, { i: 0, ales: corect(0) })).status, 409, 'un singur răspuns');
    acum += 1000;
    r = (await p('POST', `/copii/${ioana.id}/duel-live/${id}/raspuns`, { i: 0, ales: (corect(0) + 1) % si.intrebare.choices.length })).body;
    assert.equal(r.istoric.length, 1);
    assert.equal(r.istoric[0].corect, corect(0));
    assert.deepEqual(r.scor, { eu: 0, el: 1 });
    assert.equal(r.i, 1);
    assert.equal(r.intrebare, null, 'pauza cu rezultatul');

    // întrebarea 2: nimeni nu răspunde → se închide singură după SEC secunde
    acum += DL.REZ_MS + DL.SEC * 1000 + 10;
    r = (await p('GET', `/copii/${alin.id}/duel-live/${id}`)).body;
    assert.equal(r.istoric.length, 2);
    assert.equal(r.istoric[1].eu, -1);

    // restul: amândoi corect, Ioana mai repede
    for (let k = 2; k < n; k++) {
      acum = r.deschis_la + 1000;
      await p('POST', `/copii/${ioana.id}/duel-live/${id}/raspuns`, { i: k, ales: corect(k) });
      acum += 500;
      r = (await p('POST', `/copii/${alin.id}/duel-live/${id}/raspuns`, { i: k, ales: corect(k) })).body;
    }
    assert.equal(r.stare, 'gata');
    assert.equal(r.rezultat.castigat, true, 'Alin: o corectă în plus');
    assert.deepEqual(r.rezultat.scor_total, { eu: 1, el: 0, jucate: 1 });
    const ri = (await p('GET', `/copii/${ioana.id}/duel-live/${id}`)).body;
    assert.equal(ri.rezultat.castigat, false);
    assert.equal(ri.istoric.length, n);
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'duel-1'", alin.id));
    // scorul general apare și la duelul pe rând
    assert.equal((await p('GET', `/copii/${ioana.id}/dueluri`)).body.prieteni[0].scor.el, 1);

    // invitație refuzată / expirată
    const a2 = (await p('POST', `/copii/${ioana.id}/duel-live`, { spre: alin.id, domeniu: 'amestec' })).body;
    assert.equal((await p('POST', `/copii/${alin.id}/duel-live/${a2.id}/refuz`)).status, 200);
    assert.equal((await p('GET', `/copii/${ioana.id}/duel-live/${a2.id}`)).body.stare, 'refuzat');
    const a3 = (await p('POST', `/copii/${ioana.id}/duel-live`, { spre: alin.id, domeniu: 'amestec' })).body;
    run("UPDATE dueluri_live SET created_at = datetime('now', '-5 minutes') WHERE id = ?", a3.id);
    assert.equal((await p('POST', `/copii/${alin.id}/duel-live/${a3.id}/accept`)).status, 409);
    assert.equal((await p('GET', `/copii/${alin.id}/duel-live`)).body.invitatii.length, 0);
  } finally {
    Date.now = ceas;
    server.close();
  }
});
