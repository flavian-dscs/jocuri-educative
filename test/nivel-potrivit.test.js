'use strict';
// 🎯 F1 „Nivelul potrivit, singur” (acasă, 6–10 ani): regula (4 bune la rând urcă, 2 greșeli la rând coboară),
// păstrarea pe server (pe copil și pe materie, la fel pe orice dispozitiv), „💪 Vreau mai greu”, comutatorul
// părintelui (potrivit singur / ales de mine) și întrebările date la nivelul copilului.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const NP = require('../server/nivel-potrivit');

test('regula: 4 răspunsuri bune la rând urcă un nivel, 2 greșeli la rând coboară unul', () => {
  let st = { nivel: 'normal', bune: 0, gresite: 0 };
  const pas = (corect) => (st = NP.dupaRaspuns(st, corect));
  for (let k = 0; k < 3; k++) assert.equal(pas(true).schimbat, null);
  assert.equal(st.nivel, 'normal');
  assert.equal(pas(true).schimbat, 'sus');
  assert.equal(st.nivel, 'greu');
  // la Greu, încă 4 bune nu mai urcă nicăieri
  for (let k = 0; k < 4; k++) pas(true);
  assert.equal(st.nivel, 'greu');
  // o greșeală nu coboară; o greșeală, apoi una bună, apoi o greșeală: tot nu coboară (nu sunt la rând)
  assert.equal(pas(false).schimbat, null);
  pas(true);
  assert.equal(pas(false).schimbat, null);
  assert.equal(st.nivel, 'greu');
  assert.equal(pas(false).schimbat, 'jos');
  assert.equal(st.nivel, 'normal');
  pas(false);
  assert.equal(pas(false).nivel, 'usor');
  // la Ușor, greșelile nu mai coboară
  pas(false);
  pas(false);
  assert.equal(st.nivel, 'usor');
  // seria de bune se rupe la o greșeală
  pas(true);
  pas(true);
  pas(true);
  pas(false);
  pas(true);
  assert.equal(st.nivel, 'usor');
  // implicit: Normal
  assert.equal(NP.dupaRaspuns(null, true).nivel, 'normal');
});

test('fără cuvinte care judecă: nici „slab”, nici comparații', () => {
  for (const f of ['server/nivel-potrivit.js', 'public/js/nivel-potrivit.js']) {
    const t = fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/fără „slab”/g, '');
    assert.doesNotMatch(t, /\bslab|\bslabă|mai bun decât|clasament/i, f);
  }
  assert.deepEqual(Object.values(NP.ETICHETE), ['🌱 Ușor', '🌿 Normal', '🌳 Greu']);
});

test('nivelul potrivit prin API: pe materie, păstrat pe server, „Vreau mai greu”, comutatorul părintelui', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const client = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  const p = client();
  try {
    assert.equal((await p('POST', '/inscriere', { name: 'Ana', email: 'mama@ex.ro', password: 'parola123', acord: true })).status, 201);
    const c = (await p('POST', '/copii', { first_name: 'Matei', grade: 2, gender: 'M' })).body.copil;
    const u = `/copii/${c.id}/nivel-potrivit`;
    const raspunde = (materie, corect) => p('POST', `${u}/raspuns`, { materie, corect });

    // pornim de la clasa copilului, la Normal, la toate materiile
    let st = (await p('GET', u)).body;
    assert.equal(st.potrivit, true);
    assert.equal(st.materii.matematica, 'normal');
    assert.equal(st.materii.romana, 'normal');

    // 4 bune la rând la matematică → Greu; româna rămâne Normal (fiecare materie are nivelul ei)
    for (let k = 0; k < 3; k++) assert.equal((await raspunde('matematica', true)).body.schimbat, null);
    let r = (await raspunde('matematica', true)).body;
    assert.equal(r.schimbat, 'sus');
    assert.equal(r.nivel, 'greu');
    assert.equal(r.eticheta, '🌳 Greu');
    assert.equal(r.poate_urca, false);
    st = (await p('GET', u)).body;
    assert.equal(st.materii.matematica, 'greu');
    assert.equal(st.materii.romana, 'normal');

    // 2 greșeli la rând la română → Ușor; matematica rămâne Greu
    await raspunde('romana', false);
    r = (await raspunde('romana', false)).body;
    assert.equal(r.schimbat, 'jos');
    assert.equal(r.nivel, 'usor');
    assert.equal((await p('GET', u)).body.materii.matematica, 'greu');

    // „💪 Vreau mai greu”: urcă pe loc, de la Ușor la Normal
    r = (await p('POST', `${u}/mai-greu`, { materie: 'romana' })).body;
    assert.equal(r.nivel, 'normal');
    assert.equal(r.schimbat, 'sus');
    // la Greu nu mai are unde urca
    assert.equal((await p('POST', `${u}/mai-greu`, { materie: 'matematica' })).body.schimbat, null);
    // materie necunoscută
    assert.equal((await p('POST', `${u}/raspuns`, { materie: 'nimic', corect: true })).status, 400);
    assert.equal((await p('POST', `${u}/mai-greu`, { materie: '__proto__' })).status, 400);
    // mai multe răspunsuri deodată
    r = (await p('POST', `${u}/raspuns`, { raspunsuri: [{ materie: 'stiinte', corect: false }, { materie: 'stiinte', corect: false }] })).body;
    assert.equal(r.materii.stiinte.nivel, 'usor');

    // păstrat pe server: același cont pe alt dispozitiv vede aceleași niveluri
    const alt = client();
    assert.equal((await alt('POST', '/login', { email: 'mama@ex.ro', password: 'parola123' })).status, 200);
    st = (await alt('GET', u)).body;
    assert.equal(st.materii.matematica, 'greu');
    assert.equal(st.materii.romana, 'normal');
    assert.equal(st.materii.stiinte, 'usor');

    // întrebările rapide vin la nivelul fiecărei materii
    let j = (await p('GET', `/copii/${c.id}/joc-acasa?domeniu=matematica&n=6`)).body;
    assert.ok(j.intrebari.length >= 3);
    for (const q of j.intrebari) {
      assert.equal(q.materie, 'matematica');
      assert.equal(q.nivel, 'greu');
    }
    assert.equal(j.nivel_potrivit.materii.matematica, 'greu');
    j = (await p('GET', `/copii/${c.id}/joc-acasa?domeniu=amestec&n=12`)).body;
    for (const q of j.intrebari) assert.equal(q.nivel, st.materii[q.materie] || 'normal', q.materie);
    // întrebări noi la o materie, la nivelul de acum (după o schimbare de nivel)
    const noi = (await p('GET', `${u}/intrebari?materie=romana&n=4`)).body.intrebari;
    assert.equal(noi.length, 4);
    for (const q of noi) assert.equal(q.nivel, 'normal');
    assert.equal((await p('GET', `${u}/intrebari?materie=nimic&n=4`)).status, 400);

    // zona părintelui: doar „exersează la nivelul potrivit”, cu nivelul de acum, pe materiile exersate
    let par = (await p('GET', `${u}/parinte`)).body;
    assert.equal(par.potrivit, true);
    assert.deepEqual(par.materii.map((m) => [m.id, m.nivel]), [['matematica', 'greu'], ['romana', 'normal'], ['stiinte', 'usor']]);
    assert.ok(par.materii.every((m) => m.eticheta && m.nume && !('bune' in m) && !('gresite' in m)));

    // părintele alege el nivelul (oprește potrivirea): la toate materiile, iar răspunsurile nu-l mai schimbă
    par = (await p('PUT', u, { nivel: 'usor' })).body;
    assert.equal(par.potrivit, false);
    assert.equal(par.ales, 'usor');
    st = (await p('GET', u)).body;
    assert.equal(st.potrivit, false);
    assert.equal(st.materii.matematica, 'usor');
    for (let k = 0; k < 5; k++) r = (await raspunde('matematica', true)).body;
    assert.equal(r.nivel, 'usor');
    assert.equal(r.ales_de_parinte, true);
    assert.equal(r.poate_urca, false);
    assert.equal((await p('POST', `${u}/mai-greu`, { materie: 'matematica' })).body.nivel, 'usor');
    for (const q of (await p('GET', `/copii/${c.id}/joc-acasa?domeniu=matematica&n=5`)).body.intrebari) assert.equal(q.nivel, 'usor');
    assert.equal((await p('PUT', u, { nivel: 'foarte-greu' })).status, 400);

    // înapoi la „potrivit singur”: nivelurile potrivite de dinainte rămân
    par = (await p('PUT', u, { nivel: null })).body;
    assert.equal(par.potrivit, true);
    st = (await p('GET', u)).body;
    assert.equal(st.materii.matematica, 'greu');
    assert.equal(st.materii.stiinte, 'usor');

    // 👷 De-a meseriile: numerele la nivelul de la matematică, iar sarcinile contează la matematică
    let t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier' })).body;
    assert.equal(t.nivel_potrivit.nivel, 'greu');
    assert.equal(t.nivel_potrivit.eticheta, '🌳 Greu');
    const Me = require('../server/meserii');
    await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i: 0, ales: 99 });
    r = (await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i: 1, ales: 99 })).body;
    assert.equal(r.nivel_potrivit.nivel, 'normal');
    assert.equal(r.nivel_potrivit.schimbat, 'jos');
    for (let i = 2; i < t.sarcini.length; i++) await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i, ales: Me.__corect(t.tura, i) });
    t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 1 })).body;
    assert.ok(['normal', 'greu'].includes(t.nivel_potrivit.nivel));

    // cu PIN, zona părintelui e închisă: copilul nu poate schimba alegerea părintelui
    assert.equal((await p('PUT', '/pin', { pin: '4321' })).status, 200);
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('PUT', u, { nivel: 'greu' })).status, 403);
    assert.equal((await p('GET', `${u}/parinte`)).status, 403);
    // dar copilul joacă mai departe
    assert.equal((await raspunde('matematica', true)).status, 200);

    // alt părinte nu vede copilul
    const strain = client();
    await strain('POST', '/inscriere', { name: 'Dan', email: 'dan@ex.ro', password: 'parola123', acord: true });
    assert.equal((await strain('GET', u)).status, 404);
    assert.equal((await strain('POST', `${u}/raspuns`, { materie: 'matematica', corect: true })).status, 404);
  } finally {
    server.close();
  }
});

test('mina, traseul, animăluțele: răspunsurile la întrebările cu nivel contează, coada se reface la schimbare', () => {
  const { one, run } = require('../server/db');
  const org = one('SELECT org_id FROM students LIMIT 1').org_id; // familia din testul de dinainte
  const id = Number(run("INSERT INTO students (org_id, first_name, last_name, gender, username) VALUES (?, 'Ilinca', 'Pop', 'F', 'ilinca-np')", org).lastInsertRowid);
  const coada = new Map([[id, [{}, {}]]]);
  const q = { materie: 'romana', nivel: 'normal', corect: 0 };
  // întrebările din lecția de azi (fără nivel) nu contează
  assert.equal(NP.dupaIntrebare(id, { materie: 'romana', corect: 0 }, false, coada), null);
  NP.dupaIntrebare(id, q, false, coada);
  assert.ok(coada.has(id));
  const r = NP.dupaIntrebare(id, q, false, coada);
  assert.equal(r.schimbat, 'jos');
  assert.equal(coada.has(id), false);
  assert.equal(NP.nivel(id, 'romana'), 'usor');
  // setul de întrebări primește nivelul fiecărei materii
  const set = require('../server/concurs').setIntrebari(3, 6, 12345, NP.pentru(id));
  assert.ok(set.length >= 4);
  for (const x of set) assert.equal(x.nivel, x.materie === 'romana' ? 'usor' : 'normal');
  // la Ușor, alte întrebări decât la Normal (aceeași sămânță)
  const normal = require('../server/concurs').setIntrebari(3, 6, 12345, () => 'normal');
  assert.notDeepEqual(set.filter((x) => x.materie === 'romana').map((x) => x.prompt), normal.filter((x) => x.materie === 'romana').map((x) => x.prompt));
  // fără nivel (concursul clasei, duelul cu prietenul): ca înainte, fără nivel
  assert.ok(require('../server/concurs').setIntrebari(3, 6, 12345).every((x) => !('nivel' in x)));
});

test('🎲 jocurile clasei acasă: nivelul pe materie din adresă și schimbat din mers; online rămâne Normal', () => {
  const vm = require('node:vm');
  const incarca = (search) => {
    const asculta = [];
    const ctx = { console, setTimeout, clearTimeout, URLSearchParams, location: { hash: '#acasa', search, origin: 'http://aici' }, localStorage: { getItem: () => null, setItem() {} }, addEventListener: (t, f) => asculta.push(f) };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../public/games/shared/materii.js'), 'utf8'), ctx);
    return { M: ctx.JOCURI_MATERII, trimite: (data, origin = 'http://aici') => asculta.forEach((f) => f({ origin, data })) };
  };
  const { M, trimite } = incarca('?mod=singur&niveluri=matematica:greu,romana:usor');
  assert.equal(M.config('matematica').nivel, 'avansat');
  assert.equal(M.config('romana').nivel, 'recapitulare');
  assert.equal(M.config('stiinte').nivel, 'normal');
  assert.equal(M.config().nivel, 'normal');
  trimite({ type: 'jocuri:nivel', materie: 'stiinte', nivel: 'greu' });
  assert.equal(M.config('stiinte').nivel, 'avansat');
  trimite({ type: 'jocuri:nivel', materie: 'matematica', nivel: 'usor' }, 'http://altundeva');
  assert.equal(M.config('matematica').nivel, 'avansat');
  // online: amândoi trebuie să aibă aceleași întrebări
  assert.equal(incarca('?mod=online&niveluri=matematica:greu').M.config('matematica').nivel, 'normal');
  // jocul trimite răspunsurile copilului aplicației familiei (doar acasă)
  const joc = fs.readFileSync(path.join(__dirname, '../public/games/shared/joc.js'), 'utf8');
  assert.match(joc, /type: 'jocuri:raspuns', materie: ex\.subject/);
});
