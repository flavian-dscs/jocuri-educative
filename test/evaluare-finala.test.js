'use strict';
// Evaluarea finală la clasele I–IV: testele (matrice, barem, descriptori), punctajele, calificativele, analiza. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all } = require('../server/db');
const EF = require('../server/evaluare-finala');

test('testele finale: câte unul pentru fiecare clasă × materie (14), toate trec verificarea', () => {
  assert.deepEqual(EF.verificaToate(), []);
  let n = 0;
  for (const [g, materii] of Object.entries(EF.MATERII))
    for (const m of Object.keys(materii)) {
      const t = EF.teste().get(`${g}-${m}-final`);
      assert.ok(t, `lipsește testul final ${g}-${m}`);
      n++;
      const total = EF.totalTest(t);
      assert.ok(total >= 20 && total <= 45, `${t.id}: ${total} puncte`);
      assert.ok(!/test oficial/i.test(JSON.stringify(t).replace(/nu (este|e) (un )?test(ul)? oficial/gi, '')), `${t.id}: nu se prezintă ca test oficial`);
      assert.ok(!/[şţŞŢ]/.test(JSON.stringify(t)), `${t.id}: diacritice cu sedilă`);
      // competențele testului au textul oficial din programă (dacă lista competențelor e în proiect)
      if (fs.existsSync(path.join(__dirname, `../curriculum/competente/${g}-${m}.json`)))
        for (const r of EF.matrice(t).randuri) assert.ok(r.text, `${t.id}: competența ${r.cod} nu are text`);
    }
  assert.equal(n, 14);
  assert.deepEqual(EF.materiiPentru(4).map((x) => x.materie), ['romana', 'matematica', 'stiinte', 'istorie', 'geografie', 'civica']);
  assert.deepEqual(EF.materiiPentru(0), []);
});

test('descriptorii, calificativul propus și matricea de specificații', () => {
  const it = { max: 4, praguri: { FB: 4, B: 3, S: 2 } };
  assert.deepEqual([4, 3, 2, 1, 0, null].map((p) => EF.nivelItem(it, p)), ['FB', 'B', 'S', 'I', 'I', null]);
  const t = { itemi: [it, it, it, it] };
  assert.equal(EF.propune(t, [4, 4, 4, 4]), 'FB');
  assert.equal(EF.propune(t, [4, 4, 3, 3]), 'FB', 'media 3,5 = FB');
  assert.equal(EF.propune(t, [4, 3, 3, 2]), 'B', 'media 3 = B');
  assert.equal(EF.propune(t, [3, 2, 2, 2]), 'S', 'media 2,25 = S');
  assert.equal(EF.propune(t, [2, 1, 1, 0]), 'I', 'media 1,25 = I');
  assert.equal(EF.propune(t, [4, 4, null, null]), 'B', 'un item fără răspuns se socotește I');
  assert.equal(EF.propune(t, [null, null, null, null]), null);

  const real = EF.teste().get('4-matematica-final');
  const m = EF.matrice(real);
  assert.equal(m.total, EF.totalTest(real));
  assert.equal(Math.round(m.randuri.reduce((a, r) => a + r.puncte, 0)), m.total, 'punctele competențelor dau totalul');
  assert.equal(Object.values(m.coloane).reduce((a, c) => a + c.puncte, 0), m.total, 'punctele nivelurilor dau totalul');
  for (const it2 of real.itemi) assert.ok(m.randuri.some((r) => r[it2.nivel].includes(it2.nr)), `itemul ${it2.nr} apare în matrice`);
});

test('verificarea prinde greșelile de format', () => {
  const bun = JSON.parse(JSON.stringify(EF.testul('3-matematica-final')));
  assert.deepEqual(EF.probleme(bun, '3-matematica-final.json'), []);
  const strica = (f) => {
    const t = JSON.parse(JSON.stringify(bun));
    f(t);
    return EF.probleme(t, '3-matematica-final.json').join(' | ');
  };
  assert.match(strica((t) => (t.itemi[0].praguri.B = t.itemi[0].praguri.FB)), /pragurile/);
  assert.match(strica((t) => delete t.itemi[0].descriptori.S), /descriptorii/);
  assert.match(strica((t) => (t.itemi[0].nivel = 'memorare')), /nivel/);
  assert.match(strica((t) => (t.itemi[0].competente = ['9.9'])), /competența 9\.9/);
  assert.match(strica((t) => (t.itemi[0].lectii = ['4-matematica-nu-exista'])), /lecția/);
  assert.match(strica((t) => (t.itemi[0].barem = t.itemi[0].barem.slice(1))), /baremul/);
  assert.match(strica((t) => (t.itemi[0].max = 9)), /max/);
  assert.match(strica((t) => (t.id = '3-matematica-initial')), /id greșit/);
  assert.match(strica((t) => t.itemi.forEach((x) => (x.nivel = 'aplicare'))), /trei niveluri/);
});

test('evaluarea finală: dosarul, testul dat, punctajele, calificativele, măsurile și cine are acces', async () => {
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
  const login = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200);
    return s;
  };
  try {
    const inv = await login('invatatoare@scoala-demo.ro'); // învățătoarea clasei a II-a A
    const profesor = await login('profesor@scoala-demo.ro'); // predă la a II-a A, dar nu e învățătoarea clasei
    const strain = await login('diriginte@scoala-demo.ro');
    const director = await login('director@scoala-demo.ro');
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const c2 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const c0 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 0', org)?.id;

    assert.equal((await sesiune()('GET', `/classes/${c2}/ef`)).status, 401);
    assert.equal((await strain('GET', `/classes/${c2}/ef`)).status, 403);
    let r = await inv('GET', `/classes/${c2}/ef`);
    assert.equal(r.status, 200);
    assert.equal(r.body.are, true);
    assert.equal(r.body.poate, true);
    assert.deepEqual(r.body.materii.map((m) => m.materie), ['romana', 'matematica']);
    assert.equal((await profesor('GET', `/classes/${c2}/ef`)).body.poate, false);
    if (c0) assert.equal((await director('GET', `/classes/${c0}/ef`)).body.are, false, 'la CP nu se dă test final cu calificative');

    r = await inv('GET', `/classes/${c2}/ef/teste/2-matematica-final`);
    assert.equal(r.status, 200);
    const t = r.body.test;
    assert.ok(t.matrice.randuri.length >= 3 && t.itemi[0].lectii[0].titlu && t.itemi[0].descriptori.FB);
    assert.equal((await inv('GET', `/classes/${c2}/ef/teste/4-istorie-final`)).status, 400);

    assert.equal((await profesor('POST', `/classes/${c2}/ef/sesiuni`, { test_id: '2-matematica-final' })).status, 403);
    assert.equal((await inv('POST', `/classes/${c2}/ef/sesiuni`, { test_id: '3-matematica-final' })).status, 400);
    r = await inv('POST', `/classes/${c2}/ef/sesiuni`, { test_id: '2-matematica-final', zi: '2027-06-03' });
    assert.equal(r.status, 201);
    const sid = r.body.id;
    r = await inv('POST', `/classes/${c2}/ef/sesiuni`, { test_id: '2-matematica-final' });
    assert.equal(r.status, 200, 'un singur test final pe materie: se redeschide cel existent');
    assert.equal(r.body.id, sid);
    assert.equal((await strain('GET', `/classes/${c2}/ef/sesiuni/${sid}`)).status, 403);
    assert.equal((await profesor('GET', `/classes/${c2}/ef/sesiuni/${sid}`)).status, 200, 'profesorul clasei vede rezultatele');

    const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', c2).map((x) => x.id);
    const max = t.itemi.map((it) => it.max);
    const zero = t.itemi.map(() => 0);
    const laS = t.itemi.map((it) => it.praguri.S);
    assert.equal((await profesor('PUT', `/classes/${c2}/ef/sesiuni/${sid}/punctaje`, { rezultate: [{ student_id: elevi[0], puncte: max }] })).status, 403);
    assert.equal((await inv('PUT', `/classes/${c2}/ef/sesiuni/${sid}/punctaje`, { rezultate: [{ student_id: elevi[0], puncte: t.itemi.map((it) => it.max + 1) }] })).status, 400, 'punctaj peste barem');
    assert.equal((await inv('PUT', `/classes/${c2}/ef/sesiuni/${sid}/punctaje`, { rezultate: [{ student_id: elevi[0], puncte: max, calificativ: 'X' }] })).status, 400);
    r = await inv('PUT', `/classes/${c2}/ef/sesiuni/${sid}/punctaje`, {
      rezultate: [
        { student_id: elevi[0], puncte: max },
        { student_id: elevi[1], puncte: zero },
        { student_id: elevi[2], puncte: laS, calificativ: 'B' }, // învățătoarea schimbă propunerea
        { student_id: elevi[3], absent: true, calificativ: 'FB' }, // absent: fără calificativ
        { student_id: 999999, puncte: max }, // nu e în clasă
      ],
    });
    assert.equal(r.status, 200);
    assert.equal(r.body.salvate, 4);
    let rap = r.body.raport;
    assert.equal(rap.prezenti, 3);
    assert.equal(rap.absenti, 1);
    const e = (id) => rap.elevi.find((x) => x.id === id);
    assert.equal(e(elevi[0]).propus, 'FB');
    assert.deepEqual(e(elevi[0]).descriptori, t.itemi.map(() => 'FB'));
    assert.equal(e(elevi[1]).propus, 'I');
    assert.equal(e(elevi[2]).propus, 'S');
    assert.equal(e(elevi[2]).calificativ, 'B');
    assert.equal(e(elevi[3]).calificativ, null);
    assert.equal(rap.confirmate, 1);
    assert.equal(rap.toate_confirmate, false);
    assert.deepEqual(rap.propuse, { FB: 1, B: 0, S: 1, I: 1 });
    assert.equal(rap.itemi[0].descriptori.FB + rap.itemi[0].descriptori.S + rap.itemi[0].descriptori.I, 3);
    assert.ok(rap.competente.length >= 3 && rap.competente.every((c) => c.procent != null && c.nivel));
    assert.match(rap.ciorna_masuri, /^1\. /, 'ciorna măsurilor e numerotată');
    assert.match(rap.ciorna_masuri, /S sau I/);

    r = await inv('POST', `/classes/${c2}/ef/sesiuni/${sid}/confirma`);
    assert.equal(r.body.confirmate, 2, 'se confirmă doar propunerile neconfirmate');
    rap = r.body.raport;
    assert.equal(rap.toate_confirmate, true);
    assert.deepEqual(rap.confirmate_dist, { FB: 1, B: 1, S: 0, I: 1 });

    assert.equal((await profesor('PUT', `/classes/${c2}/ef/sesiuni/${sid}`, { masuri: 'x' })).status, 403);
    r = await inv('PUT', `/classes/${c2}/ef/sesiuni/${sid}`, { masuri: '1. Recuperare la calcul.', zi: '2027-06-04' });
    assert.equal(r.status, 200);
    assert.equal(r.body.raport.masuri, '1. Recuperare la calcul.');
    assert.equal(r.body.raport.sesiune.zi, '2027-06-04');
    r = await inv('GET', `/classes/${c2}/ef`);
    assert.deepEqual(r.body.sesiuni.map((s) => [s.test_id, s.trecuti, s.confirmate]), [['2-matematica-final', 3, 3]]);

    assert.equal((await profesor('DELETE', `/classes/${c2}/ef/sesiuni/${sid}`)).status, 403);
    assert.equal((await director('DELETE', `/classes/${c2}/ef/sesiuni/${sid}`)).status, 200, 'directorul poate șterge');
    assert.equal(one('SELECT COUNT(*) AS n FROM ef_punctaje WHERE sesiune_id = ?', sid).n, 0);
  } finally {
    server.close();
  }
});
