'use strict';
// Aplicația pentru familii: cont, PIN, copii, drumul cu lecții deblocate pe rând, limita zilnică,
// Premium (deblocare), „Sari aici” și legătura cu clasa de la școală.
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da'; // testele verifică și limita de timp (oprită în perioada de test)
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const F = require('../server/familie');

test('familie: cont, drum, limită, premium, școală', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body), redirect: 'manual' });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const p = sesiune();
  const alt = sesiune();
  try {
    assert.equal((await p('GET', '/eu')).body.parinte, null);
    assert.equal((await p('GET', '/google')).status, 404, 'Google neconfigurat');
    assert.equal((await p('POST', '/inscriere', { email: 'x', password: '12345678', acord: true })).status, 400);
    assert.equal((await p('POST', '/inscriere', { email: 'mama@ex.ro', password: '123', acord: true })).status, 400);
    assert.equal((await p('POST', '/inscriere', { name: 'Maria', email: 'Mama@ex.ro', password: 'parola123' })).status, 400, 'fără acord');
    assert.equal((await p('POST', '/inscriere', { name: 'Maria', email: 'Mama@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await alt('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true })).status, 409);
    let eu = (await p('GET', '/eu')).body;
    assert.equal(eu.parinte.email, 'mama@ex.ro');
    assert.equal(eu.zona, true, 'fără PIN, zona e deschisă');
    assert.equal(eu.parinte.premium, false);

    // PIN și copil
    assert.equal((await p('PUT', '/pin', { pin: '12a4' })).status, 400);
    assert.equal((await p('PUT', '/pin', { pin: '1234' })).status, 200);
    let r = await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' });
    assert.equal(r.status, 201);
    const ana = r.body.copil;
    assert.equal(ana.grade, 2);
    assert.equal(ana.ramas, F.LIMITA_SEC);
    assert.equal(one('SELECT o.type FROM students s JOIN organizations o ON o.id = s.org_id WHERE s.id = ?', ana.id).type, 'familie');
    assert.equal((await p('POST', '/pin/inchide', {})).status, 200);
    assert.equal((await p('POST', '/copii', { first_name: 'Ion', grade: 1, gender: 'M' })).status, 403, 'zona închisă');
    assert.equal((await p('POST', '/pin/verifica', { pin: '0000' })).status, 401);
    assert.equal((await p('POST', '/pin/verifica', { pin: '1234' })).status, 200);
    assert.equal((await p('GET', '/eu')).body.zona, true);

    // alt părinte nu vede copilul
    await alt('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    assert.equal((await alt('GET', `/copii/${ana.id}/drum`)).status, 404);

    // drumul: doar matematică și română, prima lecție deschisă
    let d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.deepEqual(d.materii.map((m) => m.subject), ['matematica', 'romana']);
    const mate = d.materii[0].unitati.flatMap((u) => u.lectii);
    assert.equal(mate[0].blocata, false);
    assert.equal(mate[1].blocata, true);
    assert.equal(d.materii[0].aici, mate[0].id);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 403);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/start`, {})).status, 200);

    const rasp = (lesson, ok) => Array.from({ length: 10 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson, prompt: `${lesson} întrebarea ${k}`, answer: 'a', correct: k < ok }));
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 5), sec: 120 });
    assert.equal(r.body.reusita, false, '5 din 10 nu ajunge');
    assert.equal(r.body.prima, false);
    assert.equal(r.body.coins, 0);
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 8), sec: 120 });
    assert.equal(r.body.reusita, true);
    assert.equal(r.body.prima, true);
    assert.equal(r.body.xp, 10 + 2 * 8);
    assert.equal(r.body.coins, 5);
    assert.equal(r.body.urmatoarea.id, mate[1].id);
    assert.equal(r.body.urmatoarea.noua, true);
    assert.equal(r.body.ramas, F.LIMITA_SEC - 240);
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 10), sec: 60 });
    assert.equal(r.body.prima, false, 'bănuții doar prima dată');
    assert.equal(r.body.coins, 0);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    let lm = d.materii[0].unitati.flatMap((u) => u.lectii);
    assert.equal(lm[0].parcursa, true);
    assert.equal(lm[1].blocata, false);
    assert.equal(lm[2].blocata, true);
    assert.ok(one('SELECT COUNT(*) AS n FROM answers WHERE student_id = ? AND class_id IS NULL', ana.id).n >= 30);

    // limita zilnică: 10 minute
    F.adaugaTimp(ana.id, 900);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 429);
    assert.equal((await p('GET', `/copii/${ana.id}/drum`)).body.ramas, 0);

    // Premium: fără limită și deblocare
    assert.equal((await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[5].id })).status, 402);
    const parentId = one("SELECT id FROM parents WHERE email = 'mama@ex.ro'").id;
    run('UPDATE parents SET premium_until = ? WHERE id = ?', new Date(Date.now() + 864e5).toISOString(), parentId);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.equal(d.premium, true);
    assert.equal(d.ramas, null);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/start`, {})).status, 200);
    r = await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[5].id });
    assert.equal(r.status, 200);
    lm = r.body.materii[0].unitati.flatMap((u) => u.lectii);
    assert.equal(lm[5].blocata, false);
    assert.equal(lm[5].deParinte, true);
    assert.equal(lm[4].blocata, true);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie/${lm[5].id}/start`, {})).status, 200);
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[6].id })).status, 403, 'deblocarea cere PIN');
    await p('POST', '/pin/verifica', { pin: '1234' });
    r = await p('POST', `/copii/${ana.id}/deblocheaza`, { lesson: lm[5].id, deblocata: false });
    assert.equal(r.body.materii[0].unitati.flatMap((u) => u.lectii)[5].blocata, true);

    // „Sari aici”: prima unitate blocată
    const m0 = r.body.materii[0];
    const ui = m0.unitati.findIndex((u) => u.sari);
    assert.ok(ui > 0);
    const deSarit = m0.unitati[ui].sari.lectii;
    assert.ok(!deSarit.includes(mate[0].id));
    r = await p('POST', `/copii/${ana.id}/sari`, { materie: 'matematica', unitate: ui, start: true });
    assert.deepEqual(r.body.lectii, deSarit);
    const test8 = (ok) => Array.from({ length: 8 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson: deSarit[k % deSarit.length], prompt: `sari ${k}`, answer: 'a', correct: k < ok }));
    r = await p('POST', `/copii/${ana.id}/sari`, { materie: 'matematica', unitate: ui, answers: test8(6), sec: 60 });
    assert.equal(r.body.reusit, false);
    r = await p('POST', `/copii/${ana.id}/sari`, { materie: 'matematica', unitate: ui, answers: test8(7), sec: 60 });
    assert.equal(r.body.reusit, true);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const u = d.materii[0].unitati[ui];
    assert.equal(u.lectii[0].blocata, false);
    assert.equal(d.materii[0].aici, u.lectii[0].id);
    assert.ok(d.materii[0].unitati.flatMap((x) => x.lectii).filter((l) => deSarit.includes(l.id)).every((l) => l.sarita));

    // legătura cu școala: copilul din aplicație se mută în contul de la școală
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const sc = one('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id LIMIT 1', cls.id);
    const tok = crypto.randomBytes(16).toString('hex');
    run('UPDATE students SET parent_token = ? WHERE id = ?', tok, sc.id);
    const xpAna = one('SELECT xp FROM students WHERE id = ?', ana.id).xp;
    assert.equal((await p('POST', `/copii/${ana.id}/leaga`, { link: 'https://x.ro/parinte/gresit' })).status, 404);
    r = await p('POST', `/copii/${ana.id}/leaga`, { link: `https://jocuri.dscs.ro/parinte/${tok}` });
    assert.equal(r.status, 200);
    assert.equal(r.body.unit, true);
    assert.equal(r.body.copil.id, sc.id);
    assert.match(r.body.copil.clasa, /a II-a/);
    assert.equal(one('SELECT active FROM students WHERE id = ?', ana.id).active, 0);
    assert.equal(one('SELECT xp FROM students WHERE id = ?', sc.id).xp, sc.xp + xpAna);
    assert.equal(one('SELECT COUNT(*) AS n FROM answers WHERE student_id = ?', ana.id).n, 0);
    assert.ok(one('SELECT COUNT(*) AS n FROM drum WHERE student_id = ?', sc.id).n > 0);
    eu = (await p('GET', '/eu')).body;
    assert.deepEqual(eu.copii.map((c) => c.id), [sc.id]);
    d = (await p('GET', `/copii/${sc.id}/drum`)).body;
    assert.equal(d.materii[0].unitati.flatMap((x) => x.lectii)[0].parcursa, true);
    // al doilea părinte îl adaugă direct, cu linkul
    assert.equal((await alt('POST', '/copii/nou/leaga', { link: tok })).status, 201);
    assert.equal((await alt('POST', '/copii/nou/leaga', { link: tok })).status, 409);
    assert.equal((await alt('GET', `/copii/${sc.id}/drum`)).body.premium, true, 'premium dacă oricare părinte are');
    assert.equal((await alt('POST', `/copii/${sc.id}/leaga`, { link: tok })).status, 200);

    // ieșire și login
    assert.equal((await p('POST', '/logout', {})).status, 200);
    assert.equal((await p('GET', '/eu')).body.parinte, null);
    assert.equal((await p('POST', '/login', { email: 'mama@ex.ro', password: 'gresita1' })).status, 401);
    assert.equal((await p('POST', '/login', { email: 'mama@ex.ro', password: 'parola123' })).status, 200);
    assert.equal((await p('GET', '/eu')).body.zona, true, 'după login, zona e deschisă câteva minute');
    // administratorul platformei vede familiile și dă Premium
    run('UPDATE users SET must_change_password = 0 WHERE is_superadmin = 1');
    let adm = '';
    const ra = await fetch(root + '/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@jocuri-educative.ro', password: 'parola-admin' }) });
    adm = ra.headers.get('set-cookie').split(';')[0];
    const lf = await (await fetch(root + '/api/platform/familii', { headers: { cookie: adm } })).json();
    assert.equal(lf.total, 2);
    const tata = lf.familii.find((f) => f.email === 'tata@ex.ro');
    assert.equal(tata.copii, 1);
    const rp = await fetch(root + `/api/platform/familii/${tata.id}/premium`, { method: 'PUT', headers: { 'Content-Type': 'application/json', cookie: adm }, body: JSON.stringify({ zile: 30 }) });
    assert.ok((await rp.json()).premium_until > new Date(Date.now() + 29 * 864e5).toISOString());
    assert.equal((await alt('GET', '/eu')).body.parinte.premium, true);
    // școala „Familii” nu apare la școli
    assert.ok(!all("SELECT * FROM organizations WHERE type != 'familie'").some((o) => o.name.startsWith('Familii')));
  } finally {
    server.close();
  }
});
