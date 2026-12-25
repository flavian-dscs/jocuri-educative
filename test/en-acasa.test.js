'use strict';
// 📝 Antrenamentul pentru Evaluarea Națională acasă: lista testelor (gratuit vs Premium), lucrul cu salvare,
// corectarea automată a itemilor închiși, corectarea părintelui cu baremul (în zona cu PIN), rezultatul pe arii.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const EN = require('../server/evaluare-nationala');
const ENA = require('../server/en-acasa');

test('funcțiile de corectare: răspunsurile curățate și punctele itemilor închiși', () => {
  const t = EN.testul('en2-citit-1');
  const rasp = ENA.curataRaspunsuri(t, [1, 'semințe, pământ', [true, true, 'x'], 99]);
  assert.equal(rasp[0], 1);
  assert.deepEqual(rasp[2], [true, true, null], 'doar adevărat/fals; restul golește');
  assert.equal(rasp[3], '', 'un număr la un răspuns scris devine gol');
  const p = ENA.corecteazaInchise(t, rasp);
  assert.equal(p[0], 1, 'varianta corectă');
  assert.equal(p[1], null, 'răspunsul scris îl corectează părintele');
  assert.equal(p[2], 1, 'o singură afirmație bine (a doua e falsă, a treia lipsește)');
  assert.equal(p[3], 0, 'răspuns scris gol: 0');
  const v = ENA.testPentruCopil(t);
  const s = JSON.stringify(v);
  assert.ok(!s.includes('"corect"') && !s.includes('barem'), 'copilul nu primește răspunsurile și baremul');
  const pot = EN.testul('en2-citit-2').itemi.find((it) => it.tip === 'potrivire');
  const vp = ENA.testPentruCopil(EN.testul('en2-citit-2')).itemi.find((it) => it.nr === pot.nr);
  assert.deepEqual([...vp.dreapta].sort(), pot.perechi.map((x) => x[1]).sort(), 'coloana din dreapta are aceleași cuvinte');
  assert.deepEqual(vp.dreapta, ENA.testPentruCopil(EN.testul('en2-citit-2')).itemi.find((it) => it.nr === pot.nr).dreapta, 'aceeași ordine de fiecare dată');
});

test('acasă: copilul lucrează testul, părintele corectează cu baremul', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const p = sesiune();
  const alt = sesiune();
  try {
    assert.equal((await p('POST', '/inscriere', { name: 'Maria', email: 'en-mama@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await p('PUT', '/pin', { pin: '1234' })).status, 200);
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    assert.equal(ana.en_de_corectat, 0, 'clasa a II-a: are antrenament');
    assert.equal(dan.en_de_corectat, null, 'clasa a III-a: nu are');
    assert.equal((await p('GET', `/copii/${dan.id}/en`)).body.disponibil, false);
    assert.equal((await p('POST', `/copii/${dan.id}/en/en2-citit-1`, {})).status, 400);

    // lista: trei probe la clasa a II-a; gratuit doar testul 1 din fiecare
    let L = (await p('GET', `/copii/${ana.id}/en`)).body;
    assert.equal(L.disponibil, true);
    assert.deepEqual(L.probe.map((x) => x.cheie), ['en2-scris', 'en2-citit', 'en2-matematica']);
    const citit = L.probe.find((x) => x.cheie === 'en2-citit');
    assert.deepEqual(citit.teste.map((x) => x.deschis), [true, false, false, false]);
    assert.equal((await p('POST', `/copii/${ana.id}/en/en2-citit-2`, {})).status, 402, 'Premium');
    assert.equal((await p('POST', `/copii/${ana.id}/en/en4-romana-1`, {})).status, 400, 'altă clasă');
    assert.equal((await alt('POST', `/copii/${ana.id}/en/en2-citit-1`, {})).status, 401, 'alt cont');

    // copilul începe; a doua deschidere continuă aceeași încercare
    let r = await p('POST', `/copii/${ana.id}/en/en2-citit-1`, {});
    assert.equal(r.status, 200);
    const aid = r.body.incercare.id;
    const t = r.body.test;
    assert.ok(t.texte.length && t.itemi.length);
    const T = EN.testul('en2-citit-1');
    const golIdx = T.itemi.map((it, i) => (ENA.INCHISE.includes(it.tip) ? -1 : i)).filter((i) => i >= 0).pop(); // ultimul item scris rămâne gol
    // răspunsuri: toate cele închise corecte, cele scrise completate, unul gol
    const rasp = T.itemi.map((it, i) => {
      if (it.tip === 'alegere') return it.corect;
      if (it.tip === 'adevarat-fals') return it.afirmatii.map((a) => a.corect);
      if (it.tip === 'potrivire') return it.perechi.map((x) => x[1]);
      return i === golIdx ? '' : 'răspunsul meu';
    });
    assert.equal((await p('PUT', `/copii/${ana.id}/en/incercari/${aid}`, { raspunsuri: rasp.slice(0, 2), secunde: 120 })).status, 200);
    r = await p('POST', `/copii/${ana.id}/en/en2-citit-1`, {});
    assert.equal(r.body.incercare.id, aid, 'continuă testul început');
    assert.equal(r.body.incercare.raspunsuri[0], rasp[0], 'răspunsul salvat');
    assert.equal(r.body.incercare.secunde, 120);

    const banuti = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    r = await p('POST', `/copii/${ana.id}/en/incercari/${aid}/predau`, { raspunsuri: rasp, secunde: 900 });
    assert.equal(r.status, 200);
    assert.equal(r.body.stare, 'de_corectat');
    assert.equal(r.body.banuti, ENA.BANUTI);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, banuti + ENA.BANUTI);
    const inchise = T.itemi.filter((it) => ENA.INCHISE.includes(it.tip));
    assert.equal(r.body.inchise.obtinut, inchise.reduce((a, it) => a + it.max, 0), 'toate cele închise corecte');
    assert.equal(r.body.rezultat, null, 'rezultatul întreg după corectarea părintelui');
    assert.equal(r.body.itemi[golIdx].puncte, 0, 'răspunsul gol: 0');
    assert.equal((await p('POST', `/copii/${ana.id}/en/incercari/${aid}/predau`, { raspunsuri: rasp })).status, 400, 'nu se predă de două ori');
    assert.equal((await p('PUT', `/copii/${ana.id}/en/incercari/${aid}`, { raspunsuri: rasp })).status, 400, 'nu se mai schimbă după predare');

    // părintele: în zona cu PIN
    assert.equal((await p('POST', '/pin/inchide', {})).status, 200);
    assert.equal((await p('GET', `/copii/${ana.id}/en-parinte`)).status, 403);
    assert.equal((await p('POST', '/pin/verifica', { pin: '1234' })).status, 200);
    let P = (await p('GET', `/copii/${ana.id}/en-parinte`)).body;
    assert.equal(P.de_corectat, 1);
    assert.equal(P.incercari[0].stare, 'de_corectat');
    assert.equal((await p('GET', '/eu')).body.copii.find((x) => x.id === ana.id).en_de_corectat, 1, 'semnul din zona părintelui');
    let C = (await p('GET', `/copii/${ana.id}/en-parinte/${aid}`)).body;
    const deschise = C.itemi.map((it, i) => (it.puncte == null ? i : null)).filter((i) => i != null);
    assert.ok(deschise.length > 0);
    assert.ok(C.itemi[deschise[0]].barem.length, 'baremul pentru părinte');
    assert.equal(C.itemi[deschise[0]].raspuns, 'răspunsul meu');
    // un punctaj peste maxim: refuzat
    const prea = C.itemi.map(() => null);
    prea[deschise[0]] = C.itemi[deschise[0]].max + 1;
    assert.equal((await p('PUT', `/copii/${ana.id}/en-parinte/${aid}`, { puncte: prea })).status, 400);
    // întâi doar unul, apoi toate (maximul): testul devine corectat
    const unul = C.itemi.map(() => null);
    unul[deschise[0]] = C.itemi[deschise[0]].max;
    C = (await p('PUT', `/copii/${ana.id}/en-parinte/${aid}`, { puncte: unul })).body;
    assert.equal(C.stare, deschise.length > 1 ? 'de_corectat' : 'corectat');
    const toate = C.itemi.map((it) => (it.inchis ? null : it.max));
    toate[golIdx] = null; // cel gol rămâne 0
    C = (await p('PUT', `/copii/${ana.id}/en-parinte/${aid}`, { puncte: toate })).body;
    assert.equal(C.stare, 'corectat');
    const total = EN.totalTest(T);
    assert.equal(C.rezultat.obtinut, total - T.itemi[golIdx].max);
    assert.equal(C.rezultat.total, total);
    assert.ok(C.rezultat.arii.length >= 3, 'starea pe arii');
    assert.ok(C.rezultat.de_reluat.length >= 1, 'lecțiile itemului greșit');
    assert.equal((await p('GET', '/eu')).body.copii.find((x) => x.id === ana.id).en_de_corectat, 0);

    // copilul vede rezultatul întreg; lista arată punctele; „din nou” începe o încercare nouă, fără bănuți
    r = await p('GET', `/copii/${ana.id}/en/incercari/${aid}`);
    assert.equal(r.body.rezultat.obtinut, C.rezultat.obtinut);
    L = (await p('GET', `/copii/${ana.id}/en`)).body;
    assert.equal(L.probe.find((x) => x.cheie === 'en2-citit').teste[0].ultima.stare, 'corectat');
    r = await p('POST', `/copii/${ana.id}/en/en2-citit-1`, {});
    assert.notEqual(r.body.incercare.id, aid);
    r = await p('POST', `/copii/${ana.id}/en/incercari/${r.body.incercare.id}/predau`, { raspunsuri: [] });
    assert.equal(r.body.banuti, 0, 'bănuții doar la prima predare');
    assert.equal(r.body.stare, 'corectat', 'totul gol: nimic de corectat de părinte');
    assert.equal(r.body.rezultat.obtinut, 0);

    // Premium: toate testele
    run("UPDATE parents SET premium_until = '2999-01-01' WHERE email = 'en-mama@ex.ro'");
    L = (await p('GET', `/copii/${ana.id}/en`)).body;
    assert.ok(L.probe.every((x) => x.teste.every((y) => y.deschis)));
    assert.equal((await p('POST', `/copii/${ana.id}/en/en2-citit-2`, {})).status, 200);
  } finally {
    server.close();
  }
});
