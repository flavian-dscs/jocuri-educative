'use strict';
// 🕯️ Sărbătorile religioase la școală (decizia lui Flavian, 30.12.2026): pornite de la început; directorul le oprește din
// „⚙️ Setările școlii”. Oprite: jocurile nu mai pun întrebări despre Paște, Crăciun, colinde; cărțile, modelele de colorat
// și poveștile din Biblie nu mai apar în listele școlii. Acasă se vede tot.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

const RAD = path.join(__dirname, '..');
const SHARED = path.join(RAD, 'public/games/shared');

test('aceeași listă de cuvinte în aplicație și în jocuri; recunoaște sărbătorile, nu și cuvintele obișnuite', async () => {
  const src = fs.readFileSync(path.join(RAD, 'public/js/sarbatori.js'), 'utf8');
  const { RELIGIOS, eReligios } = await import(`data:text/javascript,${encodeURIComponent(src)}`);
  const jocuri = fs.readFileSync(path.join(SHARED, 'materii.js'), 'utf8').match(/const RELIGIOS = (\/.+\/);/)[1];
  assert.equal(jocuri, String(RELIGIOS), 'materii.js și js/sarbatori.js au aceeași expresie');
  for (const t of ['Ce vopsim de Paște?', 'Ce răspundem la „Hristos a înviat!”?', 'Scrisoarea către Moș Crăciun', 'Cântăm colinde', 'Oul de Paște', 'Happy Easter!', 'Merry Christmas', 'Povești din Biblie', 'Duminica Floriilor'])
    assert.ok(eReligios(t), t);
  for (const t of ['Oaia paște iarba.', 'Petalele florii sunt albe.', 'Ziua Recoltei', '1 Decembrie, Ziua Națională', 'Mărțișorul', 'Biserica Neagră din Brașov'])
    assert.ok(!eReligios(t), t);
});

/** Banca jocurilor, ca în browser; cu sau fără setarea școlii, la școală sau acasă. */
function banca({ fara, acasa = false }) {
  const st = fara ? { 'jocuri:fara-sarbatori': '1' } : {};
  const ctx = { localStorage: { getItem: (k) => st[k] ?? null, setItem() {}, removeItem() {} }, location: { hash: acasa ? '#acasa' : '', search: '' }, URLSearchParams, addEventListener() {}, removeEventListener() {}, setTimeout: () => 0, clearTimeout() {}, fetch: () => Promise.reject(new Error('fără rețea')) };
  ctx.window = ctx;
  ctx.JOCURI_BANCA_LECTII_DISC = () => null;
  vm.createContext(ctx);
  const FISIERE = ['lectii', 'lectii-matematica', 'lectii-romana', 'lectii-stiinte', 'lectii-istorie-geografie', 'lectii-alte-materii', 'lectii-extracurricular', 'lectii-cp', 'plus-matematica', 'plus-romana', 'plus-limbi', 'plus-stiinte', 'plus-arte', 'plus-extra', 'banca', 'banca-romana', 'banca-engleza', 'banca-stiinte', 'banca-societate', 'banca-arte', 'banca-potrivire', 'banca-extracurricular', 'banca-cp', 'materii', 'banca-lectii', 'intrebari'];
  for (const f of FISIERE) vm.runInContext(fs.readFileSync(path.join(SHARED, `${f}.js`), 'utf8'), ctx, { filename: `${f}.js` });
  return ctx;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const religioase = (ctx, grade) => {
  const g = ctx.JOCURI_INTREBARI.pentru(grade, ['traditii'], rng(7 + grade));
  let n = 0;
  for (let k = 0; k < 150; k++) if (ctx.JOCURI_MATERII.RELIGIOS.test(JSON.stringify(g.next()))) n++;
  return n;
};

test('jocurile: la Tradiții românești, fără întrebările religioase când școala le-a oprit; acasă și implicit, cu ele', () => {
  const cu = banca({ fara: false });
  const fara = banca({ fara: true });
  const acasa = banca({ fara: true, acasa: true });
  assert.ok(fara.JOCURI_MATERII.ascuns({ prompt: 'Ce vopsim de Paște?' }));
  assert.ok(!cu.JOCURI_MATERII.ascuns({ prompt: 'Ce vopsim de Paște?' }), 'implicit se văd');
  assert.ok(!acasa.JOCURI_MATERII.ascuns({ prompt: 'Ce vopsim de Paște?' }), 'acasă se vede tot');
  for (const g of [2, 3]) {
    assert.ok(religioase(cu, g) > 0, `clasa ${g}: implicit apar și sărbătorile religioase`);
    assert.equal(religioase(fara, g), 0, `clasa ${g}: oprite de școală, nu mai apar`);
  }
});

test('setarea școlii: doar directorul o schimbă; pornită de la început; ajunge în /auth/me', async () => {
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
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const inv = sesiune();
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    let me = (await inv('GET', '/auth/me')).body;
    assert.equal(me.orgs.find((o) => o.id === org).sarbatori_religioase, 1, 'pornită de la început');
    assert.equal((await inv('PUT', `/orgs/${org}/setari`, { sarbatori_religioase: false })).status, 403, 'doar directorul');
    const dir = sesiune();
    assert.equal((await dir('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await dir('PUT', `/orgs/${org}/setari`, { sarbatori_religioase: false })).status, 200);
    me = (await inv('GET', '/auth/me')).body;
    assert.equal(me.orgs.find((o) => o.id === org).sarbatori_religioase, 0);
    assert.equal((await dir('PUT', `/orgs/${org}/setari`, { sarbatori_religioase: true })).status, 200);
    assert.equal(one('SELECT sarbatori_religioase FROM organizations WHERE id = ?', org).sarbatori_religioase, 1);
  } finally {
    server.close();
  }
});
