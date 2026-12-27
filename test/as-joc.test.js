'use strict';
// 🎲 Jocul „după teme” la after-school: întrebările vin pe clasa fiecărui copil din grupă (din lecțiile animate),
// pe materiile temelor de azi (altfel matematica și româna), cu variantele amestecate și indicele bun corect;
// echipele, jocurile fără ecran; doar la after-school; nu scrie nimic în baza de date.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const AJ = require('../server/as-joc');
const LA = require('../server/lectii-animate');

test('materiile întrebărilor: din temele de azi, pe clasă; altfel matematica și româna', () => {
  const teme = [{ clasa: 0, materie: 'matematica' }, { clasa: 3, materie: 'limba_moderna' }, { clasa: 3, materie: 'lectura' }];
  assert.deepEqual(AJ.materiiClasei('teme', 0, teme), ['matematica']);
  assert.deepEqual(AJ.materiiClasei('teme', 3, teme).sort(), ['engleza', 'romana']);
  assert.deepEqual(AJ.materiiClasei('teme', 2, teme), ['matematica', 'romana'], 'fără teme la clasa a II-a');
  assert.deepEqual(AJ.materiiClasei('stiinte', 2, teme), ['stiinte']);
  assert.ok(AJ.materiiClasei('amestecat', 4, teme).includes('istorie'));
  assert.ok(AJ.FARA_ECRAN.length >= 8 && AJ.FARA_ECRAN.every((j) => j.titlu && j.cum && j.mici));
});

test('jocul „după teme”: întrebări pe clasele grupei, variante amestecate, doar la after-school, nimic salvat', async () => {
  ensureSuperadmin();
  await LA.incarca();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const cere = async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.7.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json().catch(() => null) };
  };
  try {
    Produse.seteaza('after_school', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Ghiocel', 'after_school')").lastInsertRowid);
    const uid = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES ('an@j.ro', 'Animator', ?, 0, datetime('now'))", hashPassword('parola123')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", org, uid);
    const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Grupa mare', 'combinata', 'prelungit')", org).lastInsertRowid);
    run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', gid, uid);
    const copil = (prenume, clasa) => Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, clasa, token) VALUES (?, ?, ?, 'Test', ?, ?)", org, gid, prenume, clasa, `tok${prenume}xxxxxxxxxxxxxxxxxx`).lastInsertRowid);
    const luca = copil('Luca', 0);
    copil('Eva', 3);
    copil('Ana', 3);
    run("INSERT INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'matematica', 'gata')", luca, require('../server/gradinita').azi());
    assert.equal((await cere('POST', '/api/auth/login', { email: 'an@j.ro', password: 'parola123' })).status, 200);

    const inainte = one('SELECT COUNT(*) AS n FROM activity_log').n;
    let r = await cere('GET', `/api/after-school/${org}/grupe/${gid}/joc`);
    assert.equal(r.status, 200);
    assert.equal(r.body.minute, 15);
    assert.equal(r.body.teme_azi, true);
    assert.deepEqual(r.body.clase.map((c) => [c.clasa, c.copii, c.materii]), [[0, 1, ['Matematică']], [3, 2, ['Matematică', 'Limba română']]]);
    for (const c of r.body.clase) {
      assert.ok(c.intrebari.length >= 20, `${c.clasa_text}: ${c.intrebari.length} întrebări`);
      for (const q of c.intrebari) {
        assert.ok(q.prompt && q.choices.length >= 2 && q.choices.length <= 4);
        assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.choices.length);
      }
    }
    assert.ok(r.body.clase[0].intrebari.every((q) => q.materie === 'Matematică'));
    // răspunsul bun nu stă mereu pe primul loc (variantele se amestecă)
    assert.ok(r.body.clase.flatMap((c) => c.intrebari).some((q) => q.corect > 0));
    assert.equal(r.body.echipe.length, 4);
    assert.ok(r.body.fara_ecran.length >= 8);

    r = await cere('GET', `/api/after-school/${org}/grupe/${gid}/joc?materie=romana`);
    assert.deepEqual(r.body.clase.map((c) => c.materii), [['Limba română'], ['Limba română']]);
    assert.equal((await cere('GET', `/api/after-school/${org}/grupe/${gid}/joc?materie=ceva`)).body.materie, 'teme');
    assert.equal(one('SELECT COUNT(*) AS n FROM activity_log').n, inainte, 'jocul nu scrie nimic');

    // doar la after-school: o grădiniță nu are jocul
    Produse.seteaza('gradinita', true);
    const gr = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 1', 'gradinita')").lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'director')", gr, uid);
    const g2 = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Mica', 'mica', 'normal')", gr).lastInsertRowid);
    assert.equal((await cere('GET', `/api/gradinita/${gr}/grupe/${g2}/joc`)).status, 404);
  } finally {
    Produse.seteaza('after_school', false);
    Produse.seteaza('gradinita', false);
    server.close();
  }
});
