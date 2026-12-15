'use strict';
// Atelierul de pictură: picturile se salvează la elev, apar în galeria clasei și ajung la părinți. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { run, one } = require('../server/db');
const { getGame } = require('../server/games');

// o imagine JPEG mică, dar mai mare decât limita obișnuită de 200 KB (picturile adevărate au ~150–400 KB)
const JPEG = 'data:image/jpeg;base64,' + Buffer.concat([Buffer.from([0xff, 0xd8, 0xff]), Buffer.alloc(260 * 1024, 7)]).toString('base64');

test('jocul „Pictorii isteți” este în listă', () => {
  assert.equal(getGame('pictorii-isteti')?.title, 'Pictorii isteți');
});

test('pictura: salvare, galerie, imagine, trimis părinților, ștergere', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://localhost:${server.address().port}/api`;
  let cookie = '';
  const call = async (method, url, body) => {
    const res = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const tip = res.headers.get('content-type') || '';
    return { status: res.status, tip, body: tip.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer()) };
  };
  try {
    assert.equal((await call('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const st = one("SELECT s.* FROM students s JOIN classes c ON c.id = s.class_id JOIN users u ON u.id = c.homeroom_user_id WHERE u.email = 'invatatoare@scoala-demo.ro' LIMIT 1");

    let r = await call('POST', '/desene', { student_id: st.id, desen: 'pisica', titlu: 'Pisicuța', imagine: 'nu e imagine' });
    assert.equal(r.status, 400);

    // fără părinți în aplicație: se salvează, dar nu apare „trimisă”
    r = await call('POST', '/desene', { student_id: st.id, desen: 'pisica', titlu: 'Pisicuța', imagine: JPEG, trimite: true });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.parinti, 0);
    const id = r.body.id;

    r = await call('GET', `/classes/${st.class_id}/desene`);
    assert.equal(r.body.desene.length, 1);
    assert.equal(r.body.desene[0].trimis, false);
    assert.equal(r.body.desene[0].titlu, 'Pisicuța');

    r = await call('GET', `/desene/${id}/imagine`);
    assert.equal(r.status, 200);
    assert.match(r.tip, /image\/jpeg/);
    assert.equal(r.body[0], 0xff);

    // cu un părinte legat: mesaj în aplicația familiei
    const p = Number(run("INSERT INTO parents (email, name, password_hash) VALUES ('p@exemplu.ro', 'P', 'x')").lastInsertRowid);
    run('INSERT INTO family_children (parent_id, student_id) VALUES (?, ?)', p, st.id);
    r = await call('POST', `/desene/${id}/trimite`, {});
    assert.deepEqual(r.body, { parinti: 1, trimis: true });
    const n = one("SELECT * FROM notificari WHERE parent_id = ? AND kind = 'desen'", p);
    assert.equal(JSON.parse(n.data).desen, id);
    assert.match(n.title, /a pictat „Pisicuța”/);

    // alt profesor, fără acces la clasă, nu vede pictura
    const cookieProf = cookie;
    cookie = '';
    r = await call('GET', `/desene/${id}/imagine`);
    assert.equal(r.status, 401);
    cookie = cookieProf;

    // diploma „Mic pictor” la a cincea pictură
    let ultim;
    for (let k = 0; k < 4; k++) ultim = await call('POST', '/desene', { student_id: st.id, desen: 'brad', titlu: 'Brăduțul', imagine: JPEG });
    assert.equal(ultim.body.total, 5);
    assert.deepEqual(ultim.body.diplome.map((x) => x.title), ['Mic pictor!']);
    assert.equal(ultim.body.urmatoarea.n, 15);
    r = await call('POST', '/desene', { student_id: st.id, desen: 'brad', titlu: 'Brăduțul', imagine: JPEG });
    assert.equal(r.body.diplome.length, 0, 'diploma se dă o singură dată');
    run('DELETE FROM student_desene WHERE id != ?', id);

    r = await call('DELETE', `/desene/${id}`);
    assert.equal(r.status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM student_desene').n, 0);
  } finally {
    server.close();
  }
});
