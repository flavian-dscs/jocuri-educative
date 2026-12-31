'use strict';
// Testul de unitate și calificativele (propuse de platformă, puse de învățător). Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const Ev = require('../server/evaluare');

const intrebare = (k) => ({ subject: 'matematica', topic: 'Adunare', prompt: `${k} + 10 = ?`, choices: [String(k + 10), String(k + 11), String(k), String(k + 12)], correctIndex: 0, lectie: '2-matematica-adunare-0-100-cu' });

test('propunerea de calificativ și perioadele', () => {
  assert.equal(Ev.propune(100), 'FB');
  assert.equal(Ev.propune(90), 'FB');
  assert.equal(Ev.propune(89), 'B');
  assert.equal(Ev.propune(70), 'B');
  assert.equal(Ev.propune(50), 'S');
  assert.equal(Ev.propune(49), 'I');
  assert.equal(Ev.propune(null), null);
  assert.equal(Ev.mediaCalificativelor(['FB', 'B']), 'FB', 'la jumătate, rotunjim în favoarea copilului');
  assert.equal(Ev.mediaCalificativelor(['FB', 'S', 'S']), 'B');
  assert.equal(Ev.mediaCalificativelor([]), null);
  const P = Ev.perioade(null, '2026-12-16');
  assert.equal(P.curenta, '2026-2027-m2');
  assert.deepEqual(P.lista.map((p) => p.nume), ['Modulul 1', 'Modulul 2', 'Modulul 3–4', 'Modulul 5', 'Anul școlar 2026–2027']);
  assert.equal(Ev.perioade(null, '2026-12-28').curenta, '2026-2027-an', 'în vacanță: anul întreg');
});

test('testul de unitate: aceleași întrebări, rezultat pe fiecare copil, calificative', async () => {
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
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const unitate = '2|matematica|Adunarea și scăderea 0–1000';
    // vacanța mobilă aleasă: modulele 3 și 4 apar separat
    run("UPDATE organizations SET vacanta_mobila = '2027-02-22' WHERE id = ?", org);
    const P = Ev.perioade(org, '2027-03-10');
    assert.deepEqual(P.lista.slice(2, 4).map((p) => [p.nume, p.de, p.pana]), [['Modulul 3', '2027-01-11', '2027-02-19'], ['Modulul 4', '2027-03-01', '2027-04-23']]);
    assert.equal(P.curenta, '2026-2027-m4');
    run('UPDATE organizations SET vacanta_mobila = NULL WHERE id = ?', org);

    // unitățile clasei
    let r = await inv('GET', `/classes/${cls}/evaluare`);
    assert.equal(r.status, 200);
    const u = r.body.unitati.find((x) => x.cheie === unitate);
    assert.ok(u, 'unitatea apare');
    assert.equal(u.lectii.length, 5);
    assert.deepEqual(u.teste, []);

    // crearea testului
    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'test', title: 'x', count: 10 })).status, 400, 'fără unitate');
    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'test', title: 'x', unitate: '3|matematica|Altceva', count: 10 })).status, 400, 'unitatea altei clase');
    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'test', title: 'x', unitate, count: 3 })).status, 400, 'testul are 10, 15 sau 20 de întrebări');
    r = await inv('POST', `/classes/${cls}/homework`, { kind: 'test', title: 'Test: adunarea', unitate, lessons: ['2-matematica-adunare-0-100-cu', '2-matematica-scadere-0-100-cu', '2-romana-antonime'], count: 10 });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const t = r.body.homework;
    assert.equal(t.kind, 'test');
    assert.deepEqual(t.lessons, ['2-matematica-adunare-0-100-cu', '2-matematica-scadere-0-100-cu'], 'doar lecțiile unității');
    assert.equal(t.show_answers, false, 'la test, implicit fără răspunsuri');
    assert.equal(t.closes_at, null, 'nu se închide singur');
    assert.deepEqual(t.options, { unitate, subject: 'matematica' });
    assert.equal((await inv('GET', `/classes/${cls}/homework`)).body.homework.length, 0, 'testele nu apar printre teme');

    // 🗓️ testul de unitate din pachetele de sezon (hotărârea lui Flavian, 29.12.2026): unitatea „Tradiții românești →
    // 🗓️ Pachete de sezon”, cu întrebările pachetelor bifate (pe aceeași cale ca la teme)
    const PS = require('../server/pachete-sezon');
    const evs = (await inv('GET', `/classes/${cls}/evaluare`)).body;
    const us = evs.unitati.find((x) => x.cheie === '2|traditii|🗓️ Pachete de sezon');
    assert.ok(us, 'unitatea pachetelor apare la Tradiții românești');
    assert.equal(us.sezon, true);
    assert.deepEqual(us.lectii.map((l) => l.id), PS.S.PACHETE.map((p) => `2-traditii-sezon-${p.id}`));
    assert.deepEqual(us.lectii.map((l) => l.bifat), PS.unitate(2).lectii.map((l) => l.bifat));
    const iu = evs.unitati.findIndex((x) => x === us);
    assert.equal(evs.unitati[iu - 1].subject, 'traditii', 'după celelalte unități de la Tradiții');
    assert.equal(evs.unitati.find((x) => x.cheie === unitate).lectii.length, 5, 'unitățile celorlalte materii rămân la fel');
    r = await inv('POST', `/classes/${cls}/homework`, { kind: 'test', title: 'Test: sărbătorile toamnei', unitate: us.cheie, lessons: ['2-traditii-sezon-ziua-recoltei', '2-traditii-sezon-1-decembrie', '2-matematica-adunare-0-100-cu'], count: 15 });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.deepEqual(r.body.homework.lessons, ['2-traditii-sezon-ziua-recoltei', '2-traditii-sezon-1-decembrie'], 'doar pachetele unității');
    assert.deepEqual(r.body.homework.options, { unitate: us.cheie, subject: 'traditii' });
    const ts = (await anonim('GET', `/tema/${r.body.homework.code}`)).body;
    assert.equal(ts.questions.length, 60, '30 + 30 de întrebări de pachet, pentru clasa a II-a');
    assert.ok(ts.questions.every((q) => q.sezon && q.grade === 2 && ['2-traditii-sezon-ziua-recoltei', '2-traditii-sezon-1-decembrie'].includes(q.lesson)));
    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'test', title: 'x', unitate: '3|traditii|🗓️ Pachete de sezon', count: 10 })).status, 400, 'pachetele altei clase');
    run('DELETE FROM homework WHERE id = ?', r.body.homework.id);
    // ce e „bifat”: perioada pachetului a început în anul școlar de acum (1 septembrie – 31 august)
    const bif = (zi) => PS.unitate(2, zi).lectii.filter((l) => l.bifat).map((l) => l.id.replace('2-traditii-sezon-', ''));
    assert.deepEqual(bif('2026-09-10'), []);
    assert.deepEqual(bif('2026-12-29'), ['ziua-recoltei', '1-decembrie']);
    assert.deepEqual(bif('2027-03-05'), ['ziua-recoltei', '1-decembrie', '24-ianuarie', 'martisor', '8-martie']);
    assert.equal(bif('2027-07-01').length, 7, 'vara: toate');

    // pagina elevului: aceleași întrebări pentru toți
    r = await anonim('GET', `/tema/${t.code}`);
    assert.equal(r.body.homework.kind, 'test');
    const elevi = r.body.students;
    const q = Array.from({ length: 10 }, (_, k) => intrebare(k));
    r = await anonim('POST', `/tema/${t.code}/intrebari`, { questions: q });
    assert.equal(r.body.fixed.length, 10);

    // elevul 0: 10/10 → FB; elevul 1: 8/10 → B; elevul 2 (pe hârtie): 4/10 → I
    const alegeri = (ok) => q.map((_, k) => (k < ok ? 0 : 1));
    r = await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elevi[0].id, choices: alegeri(10) });
    assert.equal(r.status, 201);
    assert.deepEqual([r.body.correct, r.body.total, r.body.xp], [10, 10, 25]);
    assert.equal((await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elevi[0].id, choices: alegeri(10) })).status, 409, 'o singură dată');
    await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elevi[1].id, choices: alegeri(8) });
    r = await inv('POST', `/homework/${t.id}/hartie`, { rezultate: [{ student_id: elevi[2].id, choices: alegeri(4) }] });
    assert.equal(r.body.salvate, 1);

    r = await inv('GET', `/teste/${t.id}`);
    assert.equal(r.status, 200);
    const pe = Object.fromEntries(r.body.elevi.map((e) => [e.id, e]));
    assert.deepEqual([pe[elevi[0].id].procent, pe[elevi[0].id].propus], [100, 'FB']);
    assert.deepEqual([pe[elevi[1].id].procent, pe[elevi[1].id].propus], [80, 'B']);
    assert.deepEqual([pe[elevi[2].id].procent, pe[elevi[2].id].propus], [40, 'I']);
    assert.equal(pe[elevi[3].id].trimis, false);
    assert.equal(pe[elevi[0].id].calificativ, null, 'nimic pus până nu confirmă învățătorul');
    assert.equal(r.body.test.unitate, 'Adunarea și scăderea 0–1000');
    assert.ok(r.body.grele.length >= 1, 'întrebările grele');
    assert.ok(r.body.grele[0].gresite >= 2);

    // învățătorul confirmă, dar îi dă lui 2 un S (a lucrat mult la clasă)
    assert.equal((await inv('PUT', `/teste/${t.id}/calificative`, { calificative: { [elevi[0].id]: 'A' } })).status, 400);
    r = await inv('PUT', `/teste/${t.id}/calificative`, { calificative: { [elevi[0].id]: 'FB', [elevi[1].id]: 'B', [elevi[2].id]: 'S', 999999: 'FB' } });
    assert.equal(r.status, 200);
    assert.equal(r.body.puse, 3);
    assert.equal(r.body.elevi.find((e) => e.id === elevi[2].id).calificativ, 'S');
    r = await inv('PUT', `/teste/${t.id}/calificative`, { calificative: { [elevi[1].id]: null } });
    assert.equal(r.body.elevi.find((e) => e.id === elevi[1].id).calificativ, null, 'null șterge');
    await inv('PUT', `/teste/${t.id}/calificative`, { calificative: { [elevi[1].id]: 'B' } });

    r = await inv('GET', `/classes/${cls}/evaluare`);
    const t1 = r.body.unitati.find((x) => x.cheie === unitate).teste[0];
    assert.deepEqual(t1.distributie, { FB: 1, B: 1, S: 1, I: 0 });
    assert.equal(t1.trimise, 3);
    assert.equal(t1.confirmate, 3);

    // calificativele pe modul: testul (din noiembrie) intră în modulul 2
    run("UPDATE homework SET created_at = '2026-11-20 10:00:00' WHERE id = ?", t.id);
    run("UPDATE answers SET created_at = '2026-11-20 10:00:00' WHERE homework_id = ?", t.id);
    r = await inv('GET', `/classes/${cls}/calificative?perioada=2026-2027-m2`);
    assert.equal(r.status, 200);
    assert.equal(r.body.perioada.nume, 'Modulul 2');
    const mate = r.body.materii.find((m) => m.subject === 'matematica');
    assert.equal(mate.teste.length, 1);
    const ev = Object.fromEntries(mate.elevi.map((e) => [e.id, e]));
    assert.deepEqual([ev[elevi[0].id].propus, ev[elevi[0].id].din], ['FB', 'teste']);
    assert.equal(ev[elevi[2].id].propus, 'S', 'propunerea pornește de la ce a pus învățătorul la test');
    assert.equal(ev[elevi[0].id].teste[0].confirmat, true);
    r = await inv('GET', `/classes/${cls}/calificative?perioada=2026-2027-m1`);
    assert.equal(r.body.materii.find((m) => m.subject === 'matematica')?.teste.length || 0, 0, 'în modulul 1 nu era testul');

    // învățătorul pune calificativele pe modul
    assert.equal((await inv('PUT', `/classes/${cls}/calificative`, { perioada: 'nu-exista', subject: 'matematica', calificative: {} })).status, 400);
    r = await inv('PUT', `/classes/${cls}/calificative`, { perioada: '2026-2027-m2', subject: 'matematica', calificative: { [elevi[0].id]: 'FB', [elevi[2].id]: 'B' } });
    assert.equal(r.status, 200);
    assert.equal(r.body.puse, 2);
    const m2 = r.body.materii.find((m) => m.subject === 'matematica');
    assert.equal(m2.elevi.find((e) => e.id === elevi[2].id).calificativ, 'B');
    assert.equal(m2.elevi.find((e) => e.id === elevi[1].id).calificativ, null);
    r = await inv('PUT', `/classes/${cls}/calificative`, { perioada: '2026-2027-m2', subject: 'matematica', calificative: { [elevi[2].id]: 'S' } });
    assert.equal(r.body.materii.find((m) => m.subject === 'matematica').elevi.find((e) => e.id === elevi[2].id).calificativ, 'S', 'schimbarea înlocuiește');

    // harta greșelilor pe unități: elevul 3 greșește la scădere, clasa merge bine la adunare
    const ins = (sid, lesson, ok, n) => {
      for (let k = 0; k < n; k++) run("INSERT INTO answers (org_id, class_id, student_id, subject, lesson, cheie, prompt, correct) VALUES (?, ?, ?, 'matematica', ?, ?, ?, ?)", org, cls, sid, lesson, `${lesson}-${sid}-${k}`, `întrebarea ${k}`, k < ok ? 1 : 0);
    };
    ins(elevi[3].id, '2-matematica-scadere-0-100-cu', 1, 5);
    ins(elevi[4].id, '2-matematica-scadere-0-100-cu', 4, 5);
    ins(elevi[5].id, '2-matematica-adunare-0-100-cu', 1, 2);
    r = await inv('GET', `/classes/${cls}/greseli?zile=30`);
    assert.equal(r.status, 200);
    assert.equal(r.body.zile, 30);
    const um = r.body.materii[0];
    assert.equal(um.subject, 'matematica', 'întâi materia la care se lucrează');
    const ua = um.unitati.find((x) => x.cheie === unitate);
    assert.ok(ua.n > 0);
    assert.deepEqual(ua.elevi[elevi[3].id], { n: 5, procent: 20 });
    assert.ok(ua.deAjutat.includes(elevi[3].id), 'sub 60% → de ajutat');
    assert.ok(!ua.deAjutat.includes(elevi[4].id), '80% nu');
    assert.ok(!ua.deAjutat.includes(elevi[5].id), 'prea puține răspunsuri');
    assert.equal(ua.lectii.find((l) => l.id === '2-matematica-termen-necunoscut').animata.id, 'cl2-termen-necunoscut', 'lecția animată a lecției');
    assert.ok(um.unitati.some((x) => x.n === 0), 'unitățile nelucrate apar și ele');
    // 🗓️ pachetele de sezon apar și în harta greșelilor, la Tradiții românești, după celelalte unități ale ei
    for (let k = 0; k < 4; k++) run("INSERT INTO answers (org_id, class_id, student_id, subject, lesson, cheie, prompt, correct) VALUES (?, ?, ?, 'traditii', '2-traditii-sezon-1-decembrie', ?, 'Ce sărbătorim?', ?)", org, cls, elevi[3].id, `ps-${k}`, k === 0 ? 1 : 0);
    r = await inv('GET', `/classes/${cls}/greseli?zile=0`);
    const mt = r.body.materii.find((m) => m.subject === 'traditii');
    assert.ok(mt, 'materia Tradiții românești');
    const ups = mt.unitati.find((x) => x.cheie === '2|traditii|🗓️ Pachete de sezon');
    assert.ok(ups, 'unitatea pachetelor de sezon');
    assert.equal(mt.unitati.filter((x) => x.grade === 2).at(-1).cheie, ups.cheie, 'după celelalte unități de la Tradiții');
    assert.equal(ups.lectii.find((l) => l.id === '2-traditii-sezon-1-decembrie').n, 4);
    assert.deepEqual(ups.elevi[elevi[3].id], { n: 4, procent: 25 });
    assert.ok(ups.deAjutat.includes(elevi[3].id));


    const strain = sesiune();
    assert.equal((await strain('GET', `/teste/${t.id}`)).status, 401);

    // ștergerea testului șterge și calificativele lui
    assert.equal((await inv('DELETE', `/homework/${t.id}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM calificative WHERE homework_id = ?', t.id).n, 0);
    assert.equal(one("SELECT COUNT(*) AS n FROM calificative WHERE perioada = '2026-2027-m2'").n, 2, 'cele pe modul rămân');
  } finally {
    server.close();
  }
});
