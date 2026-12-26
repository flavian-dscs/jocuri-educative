'use strict';
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ZI_AZI = '2026-11-10';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const K = require('../server/routes/calendar-director');

test('repetarea lunară: aceeași zi din lună, ultima zi la lunile scurte, până la sfârșitul anului școlar', () => {
  // 15 noiembrie 2026 e duminică → luni 16; 15 mai 2027 e sâmbătă → luni 17
  assert.deepEqual(K.zileLunare('2026-09-15'), ['2026-09-15', '2026-10-15', '2026-11-16', '2026-12-15', '2027-01-15', '2027-02-15', '2027-03-15', '2027-04-15', '2027-05-17', '2027-06-15']);
  // 28 februarie 2027 e duminică → 1 martie; 31 ianuarie e chiar ziua aleasă (rămâne)
  assert.deepEqual(K.zileLunare('2027-01-31').slice(0, 3), ['2027-01-31', '2027-03-01', '2027-03-31']);
  assert.equal(K.zileLunare('2026-10-30')[1], '2026-12-02', '30 noiembrie (Sfântul Andrei) și 1 decembrie sunt libere');
  assert.deepEqual(K.zileLunare('2030-01-10'), ['2030-01-10'], 'an școlar necunoscut: o singură dată');
});

test('calendarul directorului: cine îl vede, anul școlar, evenimentele, registrul, evaluările, .ics', async () => {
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
      const tip = res.headers.get('content-type') || '';
      return { status: res.status, tip, antet: res.headers.get('content-disposition'), body: tip.includes('json') ? await res.json() : await res.text() };
    };
  };
  const login = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200);
    return s;
  };
  try {
    const dir = await login('director@scoala-demo.ro');
    const sec = await login('secretariat@scoala-demo.ro');
    const inv = await login('invatatoare@scoala-demo.ro');
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const b = `/orgs/${org}/calendar-director`;

    assert.equal((await sesiune()('GET', b)).status, 401);
    assert.equal((await inv('GET', b)).status, 403, 'învățătorul nu vede calendarul directorului');
    assert.equal((await dir('GET', `${b}?de=2026-09-01&pana=2027-06-30`)).status, 400, 'cel mult 120 de zile');

    // luna noiembrie 2026: anul școlar (vacanța de toamnă se termină pe 1 noiembrie, Sfântul Andrei, modulul 2)
    let r = await dir('GET', `${b}?de=2026-10-26&pana=2026-12-06`);
    assert.equal(r.status, 200);
    assert.equal(r.body.azi, '2026-11-10');
    const ev = r.body.evenimente;
    assert.ok(ev.some((e) => e.tip === 'vacanta' && /toamnă/.test(e.titlu)));
    assert.ok(ev.some((e) => e.tip === 'libera' && e.zi === '2026-11-30' && /Sfântul Andrei/.test(e.titlu)));
    assert.ok(ev.some((e) => e.titlu === 'Începe modulul 2' && e.zi === '2026-11-02'));
    assert.ok(r.body.tipuri.ca && r.body.tipuri.cp);

    // un eveniment nou, validarea, repetarea lunară
    assert.equal((await dir('POST', b, { tip: 'ca', titlu: '', zi: '2026-11-12' })).status, 400);
    assert.equal((await dir('POST', b, { tip: 'necunoscut', titlu: 'X', zi: '2026-11-12' })).status, 400);
    assert.equal((await dir('POST', b, { tip: 'ca', titlu: 'X', zi: '2026-11-12', ora: '25:00' })).status, 400);
    assert.equal((await dir('POST', b, { tip: 'ca', titlu: 'X', zi: '2026-11-12', pana: '2026-11-01' })).status, 400);
    r = await dir('POST', b, { tip: 'ca', titlu: 'Ședința consiliului de administrație', zi: '2026-11-12', ora: '14:00', loc: 'cancelaria', note: 'Aprobarea orarului' });
    assert.equal(r.status, 201);
    const ca = r.body.ids[0];
    r = await sec('POST', b, { tip: 'cp', titlu: 'Consiliul profesoral lunar', zi: '2026-11-20', ora: '13:00', lunar: true });
    assert.equal(r.status, 201);
    assert.equal(r.body.ids.length, 7, 'noiembrie–mai: 20 iunie e după sfârșitul anului școlar');
    const cp = r.body.ids;
    assert.equal((await dir('POST', b, { tip: 'activitate', titlu: 'Săptămâna lecturii', zi: '2026-11-16', pana: '2026-11-20', lunar: true })).status, 400, 'pe mai multe zile nu se repetă');
    assert.equal((await dir('POST', b, { tip: 'activitate', titlu: 'Săptămâna lecturii', zi: '2026-11-16', pana: '2026-11-20' })).status, 201);

    // registrul: un termen deschis apare în calendar
    const an = 2026;
    run("INSERT INTO reg_randuri (org_id, an, nr, data, tip, emitent, continut, termen) VALUES (?, ?, 9001, '2026-11-05', 'intrare', 'Inspectoratul Școlar', 'Situația elevilor cu CES', '2026-11-18')", org, an);
    // o evaluare programată la o clasă
    const c2 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    require('../server/evaluare-finala');
    run("INSERT INTO ef_sesiuni (class_id, test_id, zi) VALUES (?, '2-matematica-initial', '2026-11-17')", c2);

    r = await dir('GET', `${b}?de=2026-11-09&pana=2026-11-22`);
    const lista = r.body.evenimente;
    const e1 = lista.find((e) => e.id === ca && e.sursa === 'eu');
    assert.equal(e1.ora, '14:00');
    assert.equal(e1.loc, 'cancelaria');
    assert.ok(lista.some((e) => e.sursa === 'eu' && e.id === cp[0] && e.serie));
    assert.ok(lista.some((e) => e.sursa === 'registru' && e.zi === '2026-11-18' && /CES/.test(e.titlu)));
    assert.ok(lista.some((e) => e.sursa === 'clase' && e.zi === '2026-11-17' && /Evaluarea inițială/.test(e.titlu)));
    assert.ok(r.body.urmeaza.some((e) => e.id === ca), 'următoarele două săptămâni');

    // schimbarea, „făcut”, ștergerea (cu repetările)
    assert.equal((await dir('PUT', `${b}/${ca}`, { tip: 'ca', titlu: 'Ședința CA (mutată)', zi: '2026-11-13', ora: '15:00' })).status, 200);
    r = await dir('PUT', `${b}/${ca}`, { rezolvat: true });
    assert.equal(r.body.eveniment.rezolvat, true);
    assert.equal(r.body.eveniment.titlu, 'Ședința CA (mutată)');
    assert.equal((await dir('PUT', `${b}/999999`, { rezolvat: true })).status, 404);
    r = await dir('DELETE', `${b}/${cp[2]}?serie=1`);
    assert.equal(r.body.sterse, 5, 'a treia și cele de după');
    assert.equal(one('SELECT COUNT(*) AS n FROM dir_evenimente WHERE org_id = ? AND titlu = ?', org, 'Consiliul profesoral lunar').n, 2);

    // altă școală nu vede evenimentele
    const alta = one('SELECT id FROM organizations WHERE id <> ? ORDER BY id LIMIT 1', org);
    if (alta) assert.equal((await dir('GET', `/orgs/${alta.id}/calendar-director`)).status, 403);

    // .ics pentru calendarul telefonului
    r = await sec('GET', `${b}.ics`);
    assert.equal(r.status, 200);
    assert.match(r.tip, /text\/calendar/);
    assert.match(r.antet, /calendarul-directorului\.ics/);
    assert.match(r.body, /^BEGIN:VCALENDAR\r\n/);
    assert.match(r.body, /SUMMARY:👩‍🏫 Consiliul profesoral lunar/);
    assert.match(r.body, /DTSTART;TZID=Europe\/Bucharest:20261120T130000/);
    assert.match(r.body, /DTSTART;VALUE=DATE:20261130/, 'Sfântul Andrei');
    assert.ok(!/Ședința CA \(mutată\)/.test(r.body), 'ce e făcut nu mai intră în .ics');
    assert.ok(r.body.split('\r\n').every((l) => Buffer.byteLength(l) <= 75), 'liniile sunt rupte la 75 de octeți');
  } finally {
    server.close();
  }
});
