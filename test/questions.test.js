'use strict';
// Întrebările profesorilor: adăugare, validare, import, lecții, drepturi. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('profesorii adaugă, importă și modifică întrebări; jocurile clasei le primesc', async () => {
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
  const inv = sesiune();
  const prof = sesiune();
  const dir = sesiune();
  try {
    for (const [s, email] of [[inv, 'invatatoare'], [prof, 'profesor'], [dir, 'director']]) assert.equal((await s('POST', '/auth/login', { email: `${email}@scoala-demo.ro`, password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;

    let r = await inv('POST', `/orgs/${org}/questions`, { grade: 2, subject: 'matematica', kind: 'alegere', prompt: 'Cât face 6 + 7?', answer: '13', wrong: ['12', '14'], explanation: '6 + 4 = 10, plus 3 = 13.', lesson: '2-matematica-adunare-0-100-cu' });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const id = r.body.question.id;
    assert.deepEqual(r.body.question.wrong, ['12', '14']);
    assert.equal(r.body.question.lesson, '2-matematica-adunare-0-100-cu');
    // clasa pregătitoare: învățătorii de CP își scriu și ei întrebările, legate de lecțiile CP
    {
      const cp = await inv('POST', `/orgs/${org}/questions`, { grade: 0, subject: 'matematica', kind: 'alegere', prompt: 'Câte mere sunt? 🍎🍎🍎', answer: '3', wrong: ['2', '4'], lesson: 'cp-numaram-10' });
      assert.equal(cp.status, 201, JSON.stringify(cp.body));
      assert.deepEqual([cp.body.question.grade, cp.body.question.lesson], [0, 'cp-numaram-10']);
      assert.equal((await inv('POST', `/orgs/${org}/questions`, { grade: -1, subject: 'matematica', kind: 'alegere', prompt: 'x?', answer: '1', wrong: ['2'] })).status, 400);
      assert.equal((await inv('DELETE', `/questions/${cp.body.question.id}`)).status < 300, true);
    }

    for (const [b, mesaj] of [
      [{ kind: 'alegere', prompt: 'x?', answer: 'a', wrong: [] }, 'fără răspuns greșit'],
      [{ kind: 'alegere', prompt: 'x?', answer: 'a', wrong: ['A'] }, 'variante identice'],
      [{ kind: 'numar', prompt: 'x?', answer: 'doi' }, 'număr invalid'],
      [{ kind: 'silabe', answer: 'masa' }, 'o singură bucată'],
      [{ kind: 'potrivire', answer: 'verbul = acțiunea' }, 'o singură pereche'],
      [{ kind: 'potrivire', answer: 'verbul = acțiunea\nsubstantivul acțiunea' }, 'pereche fără „=”'],
      [{ kind: 'potrivire', answer: 'a = x\nb = x' }, 'definiții identice'],
      [{ kind: 'alegere', prompt: 'x?', answer: 'a', wrong: ['b'], lesson: '../hack' }, 'lecție invalidă'],
      [{ kind: 'alegere', prompt: 'x?', answer: 'a', wrong: ['b'], grade: 7 }, 'clasă în afara I–IV'],
    ]) {
      r = await inv('POST', `/orgs/${org}/questions`, { grade: 2, subject: 'romana', ...b });
      assert.equal(r.status, 400, mesaj);
    }

    r = await inv('POST', `/orgs/${org}/questions`, { grade: 2, subject: 'romana', kind: 'silabe', answer: 'ma / ri / na' });
    assert.equal(r.status, 201);
    assert.equal(r.body.question.answer, 'ma / ri / na');
    assert.ok(r.body.question.prompt.length > 5, 'cerință implicită');

    r = await inv('POST', `/orgs/${org}/questions`, { grade: 2, subject: 'romana', kind: 'potrivire', answer: 'verbul = arată acțiunea\n substantivul =  denumește lucruri \n\nadjectivul = arată însușirea' });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.question.answer, 'verbul = arată acțiunea\nsubstantivul = denumește lucruri\nadjectivul = arată însușirea');
    assert.match(r.body.question.prompt, /Unește/);
    r = await inv('POST', `/orgs/${org}/questions/import`, { grade: 2, subject: 'romana', text: 'Unește animalul cu puiul: | vacă = vițel | oaie = miel | cal = mânz' });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    r = await inv('GET', `/orgs/${org}/questions?q=puiul`);
    assert.equal(r.body.questions[0].kind, 'potrivire');
    assert.equal(r.body.questions[0].answer, 'vacă = vițel\noaie = miel\ncal = mânz');

    r = await inv('POST', `/orgs/${org}/questions/import`, {
      grade: 2,
      subject: 'romana',
      level: 'recapitulare',
      lesson: '2-romana-antonime',
      text: 'Opusul lui „sus”? | jos | lângă | sub\nZăpada este caldă. | Fals\nCâte litere are „mama”? | 4\nOrdonează: | Ana / are / mere.',
    });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.imported, 4);
    r = await inv('POST', `/orgs/${org}/questions/import`, { grade: 2, subject: 'romana', text: 'bun | da\nrău |' });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /Rândul 2/);

    r = await inv('GET', `/orgs/${org}/questions?lesson=2-romana-antonime`);
    assert.equal(r.body.questions.length, 4);
    assert.deepEqual(r.body.questions.map((q) => q.kind).sort(), ['adevarat-fals', 'alegere', 'numar', 'propozitie']);
    assert.ok(r.body.questions.every((q) => q.level === 'recapitulare' && q.can_edit));

    // alt profesor vede întrebarea, dar n-o poate modifica; directorul poate
    r = await prof('GET', `/orgs/${org}/questions`);
    assert.equal(r.body.total, 8);
    assert.equal(r.body.questions.find((q) => q.id === id).can_edit, false);
    assert.equal((await prof('PUT', `/questions/${id}`, { prompt: 'Altceva?' })).status, 403);
    r = await dir('PUT', `/questions/${id}`, { prompt: 'Cât face 7 + 6?' });
    assert.equal(r.status, 200);
    assert.equal(r.body.question.prompt, 'Cât face 7 + 6?');
    assert.equal(r.body.question.lesson, '2-matematica-adunare-0-100-cu', 'lecția rămâne');

    r = await inv('GET', `/classes/${cls}/questions`);
    assert.equal(r.status, 200);
    assert.equal(r.body.questions.length, 8);

    assert.equal((await inv('DELETE', `/questions/${id}`)).status, 200);
    r = await inv('GET', `/classes/${cls}/questions`);
    assert.equal(r.body.questions.length, 7);
  } finally {
    server.close();
  }
});
