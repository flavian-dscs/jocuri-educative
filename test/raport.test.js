'use strict';
// Răspunsurile din jocuri: raportul clasei, profilul elevului, întrebările greșite care revin. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all } = require('../server/db');
const { curata } = require('../server/answers');

async function porneste() {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://localhost:${server.address().port}/api`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  return { server, base, sesiune };
}

const ex = (prompt, corect, lectie = '2-matematica-adunare-0-100-cu') => ({ subject: 'matematica', topic: 'Adunare', prompt, choices: [corect, 'x', 'y'], correctIndex: 0, lectie });
const raspuns = (prompt, corect, ok, lectie) => ({ subject: 'matematica', topic: 'Adunare', lesson: lectie || '2-matematica-adunare-0-100-cu', prompt, answer: corect, correct: ok, ...(ok ? {} : { ex: ex(prompt, corect, lectie) }) });

test('curata() ignoră rândurile greșite și păstrează exercițiul doar la răspunsurile greșite', () => {
  const r = curata([
    raspuns('Cât face 2 + 3?', '5', true),
    raspuns('Cât face 4 + 4?', '8', false),
    { subject: 'hack', prompt: 'x', answer: 'y', correct: true },
    { subject: 'matematica', prompt: '', answer: 'y' },
    { subject: 'matematica', prompt: 'p', answer: 'a', lesson: '../../etc', correct: false, ex: { choices: ['a'], correctIndex: 0 } },
    null,
  ]);
  assert.equal(r.length, 3);
  assert.equal(r[0].exercise, null);
  assert.equal(JSON.parse(r[1].exercise).prompt, 'Cât face 4 + 4?');
  assert.equal(r[2].lesson, null);
  assert.equal(r[2].exercise, null, 'exercițiu invalid (o singură variantă)');
  assert.equal(curata('nu e listă').length, 0);
});

test('răspunsurile din dueluri ajung în raportul clasei, pe elevi, și revin la jocul următor', async () => {
  const { server, sesiune } = await porneste();
  const inv = sesiune();
  const prof = sesiune();
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await prof('POST', '/auth/login', { email: 'profesor@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;

    let r = await inv('GET', `/classes/${cls}/report`);
    assert.equal(r.status, 200);
    const inainte = r.body.total.n;

    r = await inv('POST', `/classes/${cls}/sessions`, { game_id: 'sotron' });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const sid = r.body.session.id;
    const [a, b] = r.body.players;
    const greu = '2-matematica-scaderea-0-100-fara';
    r = await inv('POST', `/sessions/${sid}/results`, {
      winner: 'left',
      left: { student_id: a.id, correct: 3, answers: [raspuns('Cât face 2 + 3?', '5', true), raspuns('Cât face 9 + 9?', '18', true), raspuns('Cât face 7 + 6?', '13', true), raspuns('Cât face 50 - 7?', '43', false, greu)] },
      right: { student_id: b.id, correct: 0, answers: [raspuns('Cât face 50 - 7?', '43', false, greu), raspuns('Cât face 30 - 9?', '21', false, greu), raspuns('Cât face 80 - 5?', '75', false, greu), raspuns('Cât face 2 + 3?', '5', false)] },
    });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(one('SELECT COUNT(*) AS n FROM answers WHERE session_id = ?', sid).n, 8);

    r = await inv('GET', `/classes/${cls}/report?zile=7`);
    assert.equal(r.status, 200);
    assert.equal(r.body.zile, 7);
    assert.equal(r.body.total.n - inainte, 8);
    const g = r.body.grupe.find((x) => x.lesson === greu);
    assert.ok(g, 'lecția grea apare în raport');
    assert.equal(g.procent, 0);
    assert.equal(r.body.grupe[0].lesson, greu, 'cea mai grea lecție e prima');
    assert.equal(r.body.intrebari[0].prompt, 'Cât face 50 - 7?');
    assert.equal(r.body.intrebari[0].gresite, 2);
    const eb = r.body.elevi.find((e) => e.student_id === b.id);
    assert.ok(eb.first_name, 'elevii au nume');
    assert.equal(eb.greutati[0].lesson, greu);
    assert.equal(r.body.elevi[0].student_id, b.id, 'elevii cu cele mai multe greșeli primii');

    // profilul elevului
    r = await inv('GET', `/students/${b.id}`);
    assert.equal(r.body.invatare.total, 4);
    assert.equal(r.body.invatare.procent, 0);
    r = await inv('GET', `/students/${a.id}`);
    assert.equal(r.body.invatare.puncteForte[0].lesson, '2-matematica-adunare-0-100-cu');

    // jocul următor: întrebările greșite revin, cele corectate apoi nu
    r = await inv('POST', `/classes/${cls}/sessions`, { game_id: 'vapoare' });
    const pb = r.body.players.find((p) => p.id === b.id);
    assert.deepEqual(pb.reluari.map((x) => x.prompt).sort(), ['Cât face 2 + 3?', 'Cât face 30 - 9?', 'Cât face 50 - 7?', 'Cât face 80 - 5?']);
    assert.equal(r.body.players.find((p) => p.id === a.id).reluari.length, 1);
    await inv('POST', `/sessions/${r.body.session.id}/results`, {
      winner: 'right',
      left: { student_id: a.id, correct: 1, answers: [raspuns('Cât face 50 - 7?', '43', true, greu)] },
      right: { student_id: b.id, correct: 1, answers: [raspuns('Cât face 50 - 7?', '43', true, greu)] },
    });
    r = await inv('POST', `/classes/${cls}/sessions`, { game_id: 'vapoare' });
    assert.deepEqual(r.body.players.find((p) => p.id === b.id).reluari.map((x) => x.prompt).sort(), ['Cât face 2 + 3?', 'Cât face 30 - 9?', 'Cât face 80 - 5?']);
    assert.equal(r.body.players.find((p) => p.id === a.id).reluari.length, 0);

    // jocul cu toată clasa: răspunsurile intră în raport fără elev
    r = await inv('POST', `/classes/${cls}/sessions`, { game_id: 'statuile' });
    const ids = r.body.players.map((p) => p.id);
    r = await inv('POST', `/sessions/${r.body.session.id}/class-reward`, { student_ids: ids, rounds: 2, answers: [raspuns('Cât face 1 + 1?', '2', true)] });
    assert.equal(r.status, 201);
    assert.equal(all("SELECT * FROM answers WHERE prompt = 'Cât face 1 + 1?' AND student_id IS NULL").length, 1);

    // drepturi: profesorul de la altă clasă nu vede raportul
    const pid = one("SELECT id FROM users WHERE email = 'profesor@scoala-demo.ro'").id;
    const alta = one('SELECT id FROM classes WHERE org_id = ? AND IFNULL(homeroom_user_id, 0) != ? AND id NOT IN (SELECT class_id FROM class_teachers WHERE user_id = ?)', org, pid, pid);
    if (alta) assert.equal((await prof('GET', `/classes/${alta.id}/report`)).status, 403);
    else assert.equal((await prof('GET', `/classes/${cls}/report`)).status, 200);
  } finally {
    server.close();
  }
});
