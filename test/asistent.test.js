'use strict';
// 💬 Kooli, asistentul pentru adulți: răspunsul cu AI (cu un client fals), răspunsul clasic din ghid când AI
// nu e pornit, refuză sau cade, limitele și lista pentru echipă.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ANTHROPIC_API_KEY;
// aici verificăm și modelul de rezervă la refuz (îl are Opus); Haiku, implicit, e verificat în testul de la final
process.env.ASISTENT_MODEL = 'claude-opus-5-6';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const A = require('../server/asistent');

test('asistentul Kooli: AI din ghid, rezerva clasică, limite, lista pentru echipă', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}/api`;
  const sesiune = (ip = '10.1.0.1') => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': ip }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  try {
    const v = sesiune();
    // fără cheie: chatbotul clasic, din ghid
    assert.equal((await v('GET', '/asistent/config')).body.ai, false);
    let r = await v('POST', '/asistent', { public: 'vizitator', mesaje: [{ rol: 'eu', text: 'Cum încearcă școala mea gratuit?' }] });
    assert.equal(r.status, 200);
    assert.deepEqual([r.body.sursa, r.body.titlu], ['clasic', 'Perioada gratuită pentru școli']);
    assert.match(r.body.text, /45 de zile/);
    assert.equal((await v('POST', '/asistent', { mesaje: [] })).status, 400);
    assert.equal((await v('POST', '/asistent', { mesaje: [{ rol: 'kooli', text: 'Bună!' }] })).status, 400, 'ultimul mesaj e al omului');

    // cu AI (client fals): ghidul în sistem, păstrat în cache; conversația pe roluri; rezerva la refuz
    const cereri = [];
    let urmator = { stop_reason: 'end_turn', content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: 'Din pagina clasei, **Adaugă elevi**.' }] };
    A.setClient({
      beta: { messages: { create: async (c) => (cereri.push(c), typeof urmator === 'function' ? urmator() : urmator) } },
      messages: { create: async (c) => (cereri.push({ simplu: true, ...c }), { stop_reason: 'end_turn', content: [{ type: 'text', text: 'Răspuns fără rezervă.' }] }) },
    });
    r = await v('POST', '/asistent', { public: 'scoala', mesaje: [{ rol: 'kooli', text: 'Bună ziua!' }, { rol: 'eu', text: 'Salut' }, { rol: 'kooli', text: 'Cu ce vă ajut?' }, { rol: 'eu', text: 'Cum adaug elevii?' }] });
    assert.deepEqual([r.body.sursa, r.body.text], ['ai', 'Din pagina clasei, Adaugă elevi.'], 'fără asteriscuri');
    const c = cereri.at(-1);
    assert.equal(c.model, A.MODEL);
    assert.deepEqual(c.output_config, { effort: 'low' });
    assert.deepEqual([c.fallbacks, c.betas], ['default', ['server-side-fallback-2026-07-01']]);
    assert.deepEqual(c.system[0].cache_control, { type: 'ephemeral' });
    assert.match(c.system[0].text, /Perioada gratuită pentru școli/);
    assert.match(c.system[1].text, /învățător, profesor sau director/);
    assert.deepEqual(c.messages.map((m) => m.role), ['user', 'assistant', 'user'], 'conversația începe cu omul');

    urmator = { stop_reason: 'refusal', content: [] };
    r = await v('POST', '/asistent', { public: 'familie', mesaje: [{ rol: 'eu', text: 'Ce primesc cu Premium?' }] });
    assert.deepEqual([r.body.sursa, r.body.titlu], ['clasic', 'Ce primesc cu Premium și cum îl pornesc?'], 'părintele primește articolul din manualul de acasă');
    urmator = () => { throw Object.assign(new Error('suprasolicitat'), { status: 529 }); };
    r = await v('POST', '/asistent', { mesaje: [{ rol: 'eu', text: 'Am uitat parola' }] });
    assert.deepEqual([r.body.sursa, r.body.titlu], ['clasic', 'Am uitat parola'], 'la o eroare, tot răspunde');
    urmator = () => { throw Object.assign(new Error('beta necunoscut'), { status: 400 }); };
    r = await v('POST', '/asistent', { mesaje: [{ rol: 'eu', text: 'Pe ce dispozitive merge?' }] });
    assert.deepEqual([r.body.sursa, r.body.text, cereri.at(-1).simplu, cereri.at(-1).fallbacks], ['ai', 'Răspuns fără rezervă.', true, undefined]);

    // 👍 / 👎 și lista pentru echipă
    assert.equal((await v('POST', `/asistent/${r.body.id}/util`, { util: 1 })).status, 200);
    assert.equal(one('SELECT util FROM asistent_intrebari WHERE id = ?', r.body.id).util, 1);
    assert.equal((await v('GET', '/platform/asistent')).status, 401);
    const adm = sesiune('10.1.0.2');
    assert.equal((await adm('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    const l = (await adm('GET', '/platform/asistent')).body;
    assert.equal(l.ai, true);
    assert.equal(l.intrebari.length, 5);
    assert.equal(l.intrebari[0].intrebare, 'Pe ce dispozitive merge?');
    assert.equal(l.saptamana.bune, 1);

    // limita pe persoană (aceeași rețea)
    A.setClient(null);
    const w = sesiune('10.1.0.9');
    let ultim;
    for (let i = 0; i < 41; i++) ultim = await w('POST', '/asistent', { mesaje: [{ rol: 'eu', text: 'Ce este sKOOLplay?' }] });
    assert.equal(ultim.status, 429);
  } finally {
    A.setClient(null);
    server.close();
  }
});

test('implicit Kooli răspunde cu Haiku 5.5, fără „fallbacks” (Haiku nu are rezervă pe server)', () => {
  const { execFileSync } = require('node:child_process');
  const cod = `process.env.DB_FILE=':memory:';const A=require('./server/asistent');console.log(JSON.stringify([A.MODEL,A.CU_REZERVA]))`;
  const env = { ...process.env };
  delete env.ASISTENT_MODEL;
  const iesire = execFileSync(process.execPath, ['-e', cod], { env, cwd: require('node:path').join(__dirname, '..') }).toString().trim().split('\n').at(-1);
  assert.deepEqual(JSON.parse(iesire), ['claude-haiku-5-5', false]);
});
