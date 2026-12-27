'use strict';
// Generarea întrebărilor cu AI, cu un client Anthropic fals. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ANTHROPIC_API_KEY;

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');
const ai = require('../server/ai');

test('AI: ciorne validate, nimic salvat până la alegere; fără cheie răspunde frumos', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const cere = async (method, url, body) => {
    const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    await cere('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cerere = { grade: 2, subject: 'matematica', topic: 'adunarea până la 100', kinds: ['alegere', 'numar', 'potrivire'], count: 5, level: 'normal' };

    // fără cheie: butonul nu apare, iar cererea e refuzată clar
    assert.equal((await cere('GET', '/questions/meta')).body.ai, false);
    assert.equal((await cere('POST', `/orgs/${org}/questions/ai`, cerere)).status, 403);

    let primit = null;
    ai.setClient({
      beta: {
        messages: {
          create: async (p) => {
            primit = p;
            return {
              stop_reason: 'end_turn',
              usage: { input_tokens: 900, output_tokens: 1200 },
              content: [
                { type: 'thinking', thinking: '' },
                {
                  type: 'text',
                  text: JSON.stringify({
                    questions: [
                      { kind: 'alegere', prompt: 'Cât face 25 + 17?', answer: '42', wrong: ['41', '32', '43'], explanation: '25 + 17 = 42', visual: '➕' },
                      { kind: 'numar', prompt: 'Cât face 30 + 40?', answer: '70', wrong: [], explanation: '', visual: '' },
                      { kind: 'potrivire', prompt: 'Unește.', answer: '10 + 5 = 15\n20 + 3 = 23\n7 + 7 = 14', wrong: [], explanation: '', visual: '' },
                      { kind: 'alegere', prompt: 'Rău', answer: '1', wrong: ['1'], explanation: '', visual: '' }, // variante repetate → aruncată
                      { kind: 'silabe', prompt: 'x', answer: 'ma / ma', wrong: [], explanation: '', visual: '' }, // tip necerut → aruncată
                    ],
                  }),
                },
              ],
            };
          },
        },
      },
    });
    // școlile nu văd butoane AI: cu cheia pusă, învățătoarea tot nu are butonul, iar cererea e refuzată
    assert.equal((await cere('GET', '/questions/meta')).body.ai, false);
    assert.equal((await cere('POST', `/orgs/${org}/questions/ai`, cerere)).status, 403);
    assert.equal(primit, null, 'nimic trimis la AI');
    await cere('POST', '/auth/logout');
    cookie = '';
    await cere('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    assert.equal((await cere('GET', '/questions/meta')).body.ai, true);
    assert.equal((await cere('POST', `/orgs/${org}/questions/ai`, { ...cerere, topic: '' })).status, 400);
    assert.equal((await cere('POST', `/orgs/${org}/questions/ai`, { ...cerere, kinds: [] })).status, 400);

    const inainte = one('SELECT COUNT(*) AS n FROM questions').n;
    const r = await cere('POST', `/orgs/${org}/questions/ai`, cerere);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.questions.length, 3);
    assert.equal(r.body.skipped, 2);
    assert.equal(primit.output_config.format.type, 'json_schema');
    assert.match(primit.messages[0].content, /adunarea până la 100/);
    assert.equal(one('SELECT COUNT(*) AS n FROM questions').n, inainte, 'ciornele nu se salvează singure');

    const s = await cere('POST', `/orgs/${org}/questions/bulk`, { questions: r.body.questions.slice(0, 2) });
    assert.equal(s.status, 201);
    assert.equal(s.body.saved, 2);
    assert.equal(one('SELECT COUNT(*) AS n FROM questions').n, inainte + 2);
    assert.equal((await cere('POST', `/orgs/${org}/questions/bulk`, { questions: [{ ...r.body.questions[0], wrong: [] }] })).status, 400);

    // refuz de la AI
    ai.setClient({ beta: { messages: { create: async () => ({ stop_reason: 'refusal', content: [], usage: {} }) } } });
    assert.equal((await cere('POST', `/orgs/${org}/questions/ai`, cerere)).status, 422);
  } finally {
    ai.setClient(null);
    server.close();
  }
});
