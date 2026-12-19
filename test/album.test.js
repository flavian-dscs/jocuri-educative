'use strict';
// Albumul cu abțibilduri: plicuri, bănuți, dubluri, pagini complete. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { run, one, all } = require('../server/db');
const S = require('../server/stickers');

test('catalogul: 7 pagini × 10, fiecare cu abțibildul paginii la sfârșit, cu informații', () => {
  assert.equal(S.PAGES.length, 7);
  assert.equal(new Set(S.ALL.map((s) => s.id)).size, S.ALL.length);
  for (const p of S.PAGES) {
    const n = (r) => p.stickers.filter((s) => s.rarity === r).length;
    assert.deepEqual([p.stickers.length, n('comun'), n('pagina')], [10, 9, 1], p.id);
    assert.equal(p.stickers[9].rarity, 'pagina', 'abțibildul paginii e ultimul');
    for (const s of p.stickers) assert.ok(s.fact.length > 30 && s.name && s.icon, s.id);
  }
  assert.equal(S.CHANCE, undefined, 'fără șanse');
  // materiile au paginile lor
  for (const pagini of Object.values(S.PAGINI_MATERIE)) for (const id of pagini) assert.ok(S.PAGES.some((p) => p.id === id), id);
});

test('plicul: abțibildurile lipsă în ordinea albumului, fără dubluri și fără noroc', () => {
  const pack = S.drawPack(new Set());
  assert.deepEqual(pack.map((x) => x.id), S.ALL.slice(0, S.PACK_SIZE).map((x) => x.id));
  // același album → același plic (nu e la noroc)
  assert.deepEqual(S.drawPack(new Set()).map((x) => x.id), pack.map((x) => x.id));
  // sare peste ce are deja, trece pe pagina următoare
  const are = new Set(S.ALL.slice(0, 8).map((x) => x.id));
  are.add(S.ALL[9].id);
  assert.deepEqual(S.drawPack(are).map((x) => x.id), [S.ALL[8].id, S.ALL[10].id, S.ALL[11].id, S.ALL[12].id]);
  // tot albumul, plic cu plic: fiecare abțibild o singură dată
  const lipite = new Set();
  for (let k = 0; k < 30; k++) {
    const p = S.drawPack(lipite);
    for (const x of p) {
      assert.ok(!lipite.has(x.id), `dublură: ${x.id}`);
      lipite.add(x.id);
    }
  }
  assert.equal(lipite.size, S.ALL.length);
  assert.deepEqual(S.drawPack(lipite), [], 'albumul complet: plicul e gol');
  // lecția: pagina materiei ei
  assert.equal(S.pentruLectie(new Set(), 'istorie').page, 'istorie');
  assert.equal(S.pentruLectie(new Set(), 'stiinte').page, 'animale');
  assert.equal(S.pentruLectie(new Set(S.PAGES[1].stickers.map((x) => x.id)), 'stiinte').page, 'spatiu', 'pagina plină: următoarea a materiei');
  assert.equal(S.pentruLectie(new Set(), 'engleza').id, S.ALL[0].id, 'materie fără pagină: ordinea albumului');
});

test('plicuri, schimb de dubluri și pagină completă', async () => {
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
    return { status: res.status, body: await res.json() };
  };
  try {
    assert.equal((await call('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const st = one("SELECT s.* FROM students s JOIN classes c ON c.id = s.class_id JOIN users u ON u.id = c.homeroom_user_id WHERE u.email = 'invatatoare@scoala-demo.ro' LIMIT 1");
    run('DELETE FROM student_stickers WHERE student_id = ?', st.id);
    run('UPDATE students SET coins = 30 WHERE id = ?', st.id);

    let r = await call('GET', `/students/${st.id}/album`);
    assert.equal(r.status, 200);
    assert.equal(r.body.owned, 0);
    assert.equal(r.body.pages[0].stickers[0].fact, null, 'spatele nu se vede înainte de lipire');

    r = await call('POST', `/students/${st.id}/album/plic`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.student.coins, 10);
    assert.equal(r.body.opened.stickers.length, 4);
    assert.ok(r.body.opened.stickers.every((x) => x.isNew), 'fără dubluri');
    assert.deepEqual(r.body.opened.stickers.map((x) => x.id), S.ALL.slice(0, 4).map((x) => x.id), 'în ordinea albumului');

    r = await call('POST', `/students/${st.id}/album/plic`);
    assert.equal(r.status, 400, 'fără destui bănuți');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', st.id).coins, 10);

    // schimb: 3 dubluri → un abțibild lipsă
    run('DELETE FROM student_stickers WHERE student_id = ?', st.id);
    run("INSERT INTO student_stickers (student_id, sticker_id, count) VALUES (?, 'urs', 4)", st.id);
    r = await call('POST', `/students/${st.id}/album/schimb`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.swapped.stickers[0].id, S.ALL[0].id, 'schimbul dă abțibildul următor din album');
    assert.equal(r.body.owned, 2);
    assert.equal(r.body.duplicates, 0);
    assert.equal((await call('POST', `/students/${st.id}/album/schimb`)).status, 400);

    // pagină completă: +100 XP, o singură dată
    run('DELETE FROM student_stickers WHERE student_id = ?', st.id);
    for (const s of S.PAGES[0].stickers.slice(1)) run('INSERT INTO student_stickers (student_id, sticker_id, count) VALUES (?, ?, 1)', st.id, s.id);
    for (const s of S.PAGES[1].stickers) run('INSERT INTO student_stickers (student_id, sticker_id, count) VALUES (?, ?, 2)', st.id, s.id);
    const xp0 = one('SELECT xp FROM students WHERE id = ?', st.id).xp;
    // forțăm schimbul să aducă singurul abțibild lipsă din pagina 1: lipim restul albumului
    for (const s of S.ALL.slice(20)) run('INSERT INTO student_stickers (student_id, sticker_id, count) VALUES (?, ?, 1)', st.id, s.id);
    r = await call('POST', `/students/${st.id}/album/schimb`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.swapped.stickers[0].id, S.PAGES[0].stickers[0].id);
    assert.deepEqual(r.body.swapped.completed.map((p) => p.id), [S.PAGES[0].id]);
    assert.equal(one('SELECT xp FROM students WHERE id = ?', st.id).xp, xp0 + S.PAGE_XP);
    assert.equal(r.body.owned, 70);
    run('UPDATE students SET coins = 100 WHERE id = ?', st.id);
    r = await call('POST', `/students/${st.id}/album/plic`);
    assert.equal(r.status, 400, 'albumul complet: nu se mai cumpără plicuri');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', st.id).coins, 100);
    assert.equal(all("SELECT * FROM sticker_events WHERE student_id = ? AND kind = 'pagina'", st.id).length, 1);

    // joc cu toată clasa (Statuile): recompensă pentru prezenți, o singură dată
    const ids = all('SELECT id FROM students WHERE class_id = ? AND active = 1', st.class_id).map((x) => x.id);
    const gs = await call('POST', `/classes/${st.class_id}/sessions`, { game_id: 'statuile' });
    assert.equal(gs.status, 201, JSON.stringify(gs.body));
    const xpBefore = one('SELECT xp, coins FROM students WHERE id = ?', ids[1]);
    r = await call('POST', `/sessions/${gs.body.session.id}/class-reward`, { student_ids: ids.slice(0, 5), rounds: 8 });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.results.length, 5);
    assert.deepEqual([r.body.results[0].xp, r.body.results[0].coins], [40, 8]);
    assert.equal(one('SELECT xp FROM students WHERE id = ?', ids[1]).xp, xpBefore.xp + 40);
    assert.equal((await call('POST', `/sessions/${gs.body.session.id}/class-reward`, { student_ids: ids.slice(0, 5), rounds: 8 })).status, 409);
    const duel = await call('POST', `/classes/${st.class_id}/sessions`, { game_id: 'sotron' });
    assert.equal((await call('POST', `/sessions/${duel.body.session.id}/class-reward`, { student_ids: ids, rounds: 3 })).status, 400);
  } finally {
    server.close();
  }
});
