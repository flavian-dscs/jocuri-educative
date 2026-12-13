'use strict';
// Harta progresului: stelele pe lecții, unde a ajuns copilul, harta clasei, accesul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const answers = require('../server/answers');
const { catalog } = require('../server/catalog');

test('harta: copil, părinte, clasă', async () => {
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
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const inv = sesiune();
  const anonim = sesiune();
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const [a, b] = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id LIMIT 2', cls.id);
    run('DELETE FROM answers WHERE student_id IN (?, ?)', a.id, b.id);
    const C = catalog();
    const mate = [...C.lectii.values()].filter((l) => l.grade === 2 && l.subject === 'matematica').map((l) => l.id);
    const rand = (lesson, k, ok) => ({ subject: 'matematica', topic: 't', lesson, prompt: `${lesson} ${k}`, answer: 'x', correct: ok });
    // a: prima lecție învățată (3 stele), a doua începută (1 stea), a treia 2 stele (3 din 4 = 75%)
    answers.salveaza({ orgId: org, classId: cls.id, studentId: a.id }, [1, 2, 3].map((k) => rand(mate[0], k, true)));
    answers.salveaza({ orgId: org, classId: cls.id, studentId: a.id }, [rand(mate[2], 1, true), rand(mate[2], 2, true), rand(mate[2], 3, false), rand(mate[2], 4, true)]);
    run("UPDATE answers SET created_at = datetime('now', '-1 day') WHERE student_id = ?", a.id);
    answers.salveaza({ orgId: org, classId: cls.id, studentId: a.id }, [rand(mate[1], 1, false)]);

    // linkul părinților
    const ptoken = crypto.randomBytes(16).toString('hex');
    run('UPDATE students SET parent_token = ? WHERE id = ?', ptoken, a.id);
    let r = await anonim('GET', `/parinte/${ptoken}/harta`);
    assert.equal(r.status, 200);
    const m = r.body.materii.find((x) => x.subject === 'matematica');
    assert.equal(r.body.materii[0].subject, 'matematica', 'matematica prima');
    assert.equal(r.body.deschide, 'matematica');
    const stele = Object.fromEntries(m.unitati.flatMap((u) => u.lectii).map((l) => [l.id, l.stele]));
    assert.equal(stele[mate[0]], 3);
    assert.equal(stele[mate[1]], 1);
    assert.equal(stele[mate[2]], 2);
    assert.equal(stele[mate[3]], 0);
    assert.equal(m.stiute, 1);
    assert.equal(m.total, mate.length);
    assert.equal(m.aici, mate[1], 'ultima lecție lucrată, neînvățată');
    assert.equal(r.body.elev.first_name, a.first_name);
    assert.ok(!('last_name' in r.body.elev));
    assert.equal((await anonim('GET', '/parinte/xxxxxxxxxxxxxxxxxxxxxxxxxxxx/harta')).status, 404);

    // copilul: link personal al provocării și codul clasei
    const ztoken = crypto.randomBytes(9).toString('hex');
    run("UPDATE classes SET zi_code = 'HARTA01', zi_mod = 'personal' WHERE id = ?", cls.id);
    run('UPDATE students SET zi_token = ? WHERE id = ?', ztoken, a.id);
    r = await anonim('GET', `/zi/p/${ztoken}/harta`);
    assert.equal(r.status, 200);
    assert.equal(r.body.materii.find((x) => x.subject === 'matematica').aici, mate[1]);
    assert.equal((await anonim('GET', `/zi/HARTA01/elev/${a.id}/harta`)).status, 403, 'clasa are linkuri personale');
    run("UPDATE classes SET zi_mod = 'comun' WHERE id = ?", cls.id);
    assert.equal((await anonim('GET', `/zi/HARTA01/elev/${a.id}/harta`)).status, 200);
    const alt = one('SELECT id FROM students WHERE class_id != ? AND active = 1', cls.id);
    if (alt) assert.equal((await anonim('GET', `/zi/HARTA01/elev/${alt.id}/harta`)).status, 404);

    // învățătorul: harta clasei
    assert.equal((await anonim('GET', `/classes/${cls.id}/harta`)).status, 401);
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    r = await inv('GET', `/classes/${cls.id}/harta`);
    assert.equal(r.status, 200);
    const mc = r.body.materii.find((x) => x.subject === 'matematica');
    const lc = Object.fromEntries(mc.unitati.flatMap((u) => u.lectii).map((l) => [l.id, l]));
    assert.ok(lc[mate[1]].aici.includes(a.id));
    assert.ok(!mc.neincepute.includes(a.id));
    assert.ok(lc[mate[0]].stiu >= 1);
    assert.equal(r.body.elevi.length, one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', cls.id).n);
  } finally {
    server.close();
  }
});
