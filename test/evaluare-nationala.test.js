'use strict';
// Pregătirea pentru Evaluarea Națională (II și IV): testele de antrenament, punctajele pe itemi, raportul. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all } = require('../server/db');
const EN = require('../server/evaluare-nationala');

test('testele de antrenament: toate trec verificarea, câte patru pe fiecare probă', () => {
  assert.deepEqual(EN.verificaToate(), []);
  for (const [cheie, p] of Object.entries(EN.PROBE)) {
    const lista = [...EN.teste().values()].filter((t) => `en${t.clasa}-${t.proba}` === cheie);
    assert.equal(lista.length, 4, `${cheie}: ${lista.length} teste`);
    assert.deepEqual(lista.map((t) => t.nr).sort(), [1, 2, 3, 4], `${cheie}: numerele testelor`);
    for (const t of lista) {
      assert.equal(t.durata, p.durata);
      const arii = new Set(t.itemi.map((it) => it.arie));
      assert.ok(arii.size >= Math.min(4, Object.keys(p.arii).length), `${t.id}: doar ${arii.size} arii`);
      assert.ok(!/test oficial/i.test(JSON.stringify(t).replace(/nu (este|e) (un )?test(ul)? oficial/gi, '')), `${t.id}: nu se prezintă ca test oficial`);
    }
  }
  assert.deepEqual(EN.probePentru(2).map((p) => p.cheie), ['en2-scris', 'en2-citit', 'en2-matematica']);
  assert.deepEqual(EN.probePentru(4).map((p) => p.cheie), ['en4-romana', 'en4-matematica']);
  assert.deepEqual(EN.probePentru(3), []);
});

test('verificarea prinde greșelile de format', () => {
  const bun = JSON.parse(JSON.stringify(EN.testul('en2-citit-1')));
  assert.deepEqual(EN.probleme(bun, 'en2-citit-1.json'), []);
  const strica = (f) => {
    const t = JSON.parse(JSON.stringify(bun));
    f(t);
    return EN.probleme(t, 'en2-citit-1.json').join(' | ');
  };
  assert.match(strica((t) => (t.itemi[0].corect = 9)), /corect/);
  assert.match(strica((t) => (t.itemi[0].arie = 'calcul')), /aria/);
  assert.match(strica((t) => (t.itemi[0].lectii = ['4-romana-nu-exista'])), /lec/);
  assert.match(strica((t) => (t.itemi[0].barem = [{ puncte: 1, descriere: 'x' }])), /barem/);
  assert.match(strica((t) => (t.durata = 60)), /durat/);
  assert.match(strica((t) => (t.itemi[0].corect = 0)), /baremul dă ca răspuns/);
  const af = bun.itemi.findIndex((it) => it.tip === 'adevarat-fals');
  assert.match(strica((t) => (t.itemi[af].afirmatii[0].corect = !t.itemi[af].afirmatii[0].corect)), /baremul scrie/);
  assert.match(strica((t) => (t.itemi[1].nr = 7)), /nr|ordine/);
});

test('EN: testul dat clasei, punctajele pe itemi, raportul și cine are acces', async () => {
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
    const inv = await login('invatatoare@scoala-demo.ro');
    const strain = await login('diriginte@scoala-demo.ro');
    const engleza = await login('profesor@scoala-demo.ro');
    const anonim = sesiune();
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const c2 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const c3 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 3', org).id;

    assert.equal((await anonim('GET', `/classes/${c2}/en`)).status, 401);
    assert.equal((await strain('GET', `/classes/${c2}/en`)).status, 403);
    let r = await inv('GET', `/classes/${c2}/en`);
    assert.equal(r.status, 200);
    assert.equal(r.body.are, true);
    assert.equal(r.body.probe.length, 3);
    r = await (await login('director@scoala-demo.ro'))('GET', `/classes/${c3}/en`);
    assert.equal(r.body.are, false, 'clasa a III-a nu are Evaluare Națională');
    assert.equal((await inv('GET', `/classes/${c2}/en/teste/en4-romana-1`)).status, 400, 'testul clasei a IV-a nu e pentru clasa a II-a');

    r = await inv('GET', `/classes/${c2}/en/teste/en2-citit-1`);
    assert.equal(r.status, 200);
    const t = r.body.test;
    assert.equal(t.total, t.itemi.reduce((a, it) => a + it.max, 0));
    assert.ok(t.itemi[0].lectii[0].titlu, 'lecțiile au titlu');

    assert.equal((await inv('POST', `/classes/${c2}/en/sesiuni`, { test_id: 'en4-romana-1' })).status, 400);
    r = await inv('POST', `/classes/${c2}/en/sesiuni`, { test_id: 'en2-citit-1', zi: '2027-02-15' });
    assert.equal(r.status, 201);
    const sid = r.body.id;
    assert.equal((await strain('GET', `/classes/${c2}/en/sesiuni/${sid}`)).status, 403);

    const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', c2).map((x) => x.id);
    const max = t.itemi.map((it) => it.max);
    const zero = t.itemi.map(() => 0);
    const jumate = t.itemi.map((it, i) => (i % 2 ? it.max : 0));
    r = await inv('PUT', `/classes/${c2}/en/sesiuni/${sid}/punctaje`, {
      rezultate: [
        { student_id: elevi[0], puncte: max },
        { student_id: elevi[1], puncte: zero },
        { student_id: elevi[2], puncte: jumate },
        { student_id: elevi[3], absent: true },
        { student_id: elevi[4], puncte: t.itemi.map((it) => it.max + 5) }, // în afara baremului: nu se ia în seamă
        { student_id: 999999, puncte: max }, // nu e în clasă
      ],
    });
    assert.equal(r.status, 200);
    assert.equal(r.body.salvate, 5);
    let rap = r.body.raport;
    assert.equal(rap.prezenti, 4);
    assert.equal(rap.absenti, 1);
    const e0 = rap.elevi.find((e) => e.id === elevi[0]);
    assert.equal(e0.obtinut, t.total);
    assert.equal(e0.procent, 100);
    assert.equal(e0.nivel, 'formata');
    assert.deepEqual(e0.itemi_gresiti, []);
    const e1 = rap.elevi.find((e) => e.id === elevi[1]);
    assert.equal(e1.obtinut, 0);
    assert.equal(e1.nivel, 'de_exersat');
    assert.equal(e1.itemi_gresiti.length, t.itemi.length);
    assert.ok(e1.de_reluat.length > 0 && e1.de_reluat.length <= 8 && e1.de_reluat[0].titlu);
    const e4 = rap.elevi.find((e) => e.id === elevi[4]);
    assert.ok(e4.puncte.every((v) => v === null), 'punctajele peste barem devin „fără răspuns”');
    assert.equal(e4.obtinut, 0);
    // itemul 1: unul la maxim, doi cu 0, unul fără răspuns
    const i1 = rap.itemi[0];
    assert.deepEqual([i1.maxim, i1.zero, i1.lipsa, i1.partial], [1, 2, 1, 0]);
    assert.equal(i1.procent, Math.round((100 * t.itemi[0].max) / (4 * t.itemi[0].max)));
    assert.equal(rap.distributie.formata + rap.distributie.in_curs + rap.distributie.de_exersat, 4);
    assert.ok(rap.de_lucrat.every((x) => x.procent < 60));
    assert.ok(rap.arii.length >= 3);

    // ștergerea punctajelor unui elev
    r = await inv('PUT', `/classes/${c2}/en/sesiuni/${sid}/punctaje`, { rezultate: [{ student_id: elevi[4], sterge: true }] });
    assert.equal(r.body.raport.prezenti, 3);

    r = await inv('GET', `/classes/${c2}/en`);
    assert.equal(r.body.sesiuni.length, 1);
    assert.equal(r.body.sesiuni[0].trecuti, 3);

    // profesorul de engleză al clasei vede, dar nu șterge testul dat de învățătoare
    assert.equal((await engleza('GET', `/classes/${c2}/en/sesiuni/${sid}`)).status, 200);
    assert.equal((await engleza('DELETE', `/classes/${c2}/en/sesiuni/${sid}`)).status, 403);
    assert.equal((await inv('DELETE', `/classes/${c2}/en/sesiuni/${sid}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM en_punctaje WHERE sesiune_id = ?', sid).n, 0);
  } finally {
    server.close();
  }
});

test('EN partea a doua: proba reală, PII, părinții informați și raportul școlii', async () => {
  ensureSuperadmin();
  if (!one("SELECT id FROM users WHERE email = 'invatatoare@scoala-demo.ro'")) {
    const log = console.log;
    console.log = () => {};
    seedDemo();
    console.log = log;
  }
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
    const inv = await login('invatatoare@scoala-demo.ro');
    const engleza = await login('profesor@scoala-demo.ro');
    const dir = await login('director@scoala-demo.ro');
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const c2 = cls.id;

    let r = await inv('GET', `/classes/${c2}/en`);
    assert.equal(r.body.poate, true);
    assert.equal(r.body.an, cls.school_year);
    assert.deepEqual(r.body.reale.map((p) => p.cheie), ['en2-scris', 'en2-citit', 'en2-matematica']);
    assert.ok(r.body.reale.every((p) => p.sesiune === null), 'structura nu e trecută de la sine');
    assert.equal((await engleza('GET', `/classes/${c2}/en`)).body.poate, false);

    // structura: validare, apoi salvare; profesorul de engleză nu o poate trece
    const itemi = [
      { nr: '1', max: 2, arie: 'informatii', descriere: 'găsește o informație' },
      { nr: '2', max: 1, arie: 'vocabular' },
      { nr: '3a', max: 3, arie: 'intelegere' },
      { nr: '3b', max: 2 }, // fără arie
    ];
    assert.equal((await engleza('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi })).status, 403);
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en4-romana`, { itemi })).status, 400, 'proba clasei a IV-a');
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi: [{ nr: '1', max: 0 }] })).status, 400);
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi: [{ nr: '1', max: 1 }, { nr: '1', max: 1 }] })).status, 400, 'etichetă dublă');
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi: [{ nr: '1', max: 1, arie: 'calcul' }] })).status, 400, 'arie de la altă probă');
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi: [] })).status, 400);
    r = await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { zi: '2027-05-13', itemi });
    assert.equal(r.status, 200);
    const sid = r.body.id;
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { zi: '2027-05-13', itemi })).body.id, sid, 'aceeași probă, aceeași sesiune');

    // nu apare printre testele de antrenament; testul ei are lecțiile ariei
    r = await inv('GET', `/classes/${c2}/en`);
    assert.ok(!r.body.sesiuni.some((s) => s.id === sid));
    assert.equal(r.body.reale.find((p) => p.cheie === 'en2-citit').sesiune.itemi.length, 4);
    r = await inv('GET', `/classes/${c2}/en/sesiuni/${sid}`);
    assert.equal(r.body.test.real, true);
    assert.equal(r.body.test.total, 8);
    assert.ok(r.body.test.itemi[0].lectii.length > 0 && r.body.test.itemi[0].lectii[0].titlu, 'itemul cu arie are lecții');
    assert.deepEqual(r.body.test.itemi[3].lectii, [], 'itemul fără arie nu are lecții');

    // punctajele: doar învățătorul (nu profesorul de engleză)
    const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', c2).map((x) => x.id);
    assert.equal((await engleza('PUT', `/classes/${c2}/en/sesiuni/${sid}/punctaje`, { rezultate: [{ student_id: elevi[0], puncte: [2, 1, 3, 2] }] })).status, 403);
    r = await inv('PUT', `/classes/${c2}/en/sesiuni/${sid}/punctaje`, {
      rezultate: [
        { student_id: elevi[0], puncte: [2, 1, 3, 2] }, // 100%
        { student_id: elevi[1], puncte: [0, 0, 1, 0] }, // slab
        { student_id: elevi[2], puncte: [2, 0, 2, null] },
        { student_id: elevi[3], absent: true },
      ],
    });
    assert.equal(r.status, 200);
    const rap = r.body.raport;
    assert.equal(rap.prezenti, 3);
    assert.equal(rap.test.real, true);
    assert.deepEqual(rap.arii.map((a) => a.cheie).sort(), ['informatii', 'intelegere', 'vocabular']);
    assert.equal(rap.itemi[3].arie_nume, 'fără arie aleasă');

    // structura nu mai poate schimba numărul itemilor și nici tăia punctaje date
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi: itemi.slice(0, 3) })).status, 409);
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi: itemi.map((it, i) => (i === 2 ? { ...it, max: 2 } : it)) })).status, 409);
    assert.equal((await inv('PUT', `/classes/${c2}/en/reale/en2-citit`, { itemi: itemi.map((it, i) => (i === 3 ? { ...it, arie: 'functional' } : it)) })).status, 200, 'aria se poate corecta');

    // ciornele PII
    r = await inv('POST', `/classes/${c2}/en/pii`, {});
    assert.equal(r.status, 200);
    assert.equal(r.body.facute, elevi.length);
    assert.equal((await inv('POST', `/classes/${c2}/en/pii`, {})).body.facute, 0, 'a doua oară nu reface nimic');
    let p = (await inv('GET', `/classes/${c2}/en/pii/${elevi[1]}`)).body.pii;
    assert.equal(p.stare, 'ciorna');
    assert.equal(p.rezultate.find((x) => x.proba === 'en2-citit').obtinut, 1);
    assert.ok(p.masuri.length >= 3);
    assert.equal(p.masuri[0].directie, 'remediere', 'elevul slab începe cu remedierea');
    assert.ok(p.masuri[0].lectii.length > 0 && p.masuri[0].lectii[0].titlu);
    assert.ok(p.rezultate.some((x) => x.proba === 'en2-scris' && x.fara), 'proba fără structură apare fără punctaje');
    const p0 = (await inv('GET', `/classes/${c2}/en/pii/${elevi[0]}`)).body.pii;
    assert.ok(p0.masuri.every((m) => m.directie === 'aprofundare'));
    assert.ok(p0.puncte_tari.length > 0);
    const pAbs = (await inv('GET', `/classes/${c2}/en/pii/${elevi[3]}`)).body.pii;
    assert.deepEqual(pAbs.masuri, []);
    assert.ok(pAbs.rezultate.find((x) => x.proba === 'en2-citit').absent);

    // învățătorul schimbă ciorna și o salvează ca finală; rezultatele nu se pot schimba din formular
    r = await inv('PUT', `/classes/${c2}/en/pii/${elevi[1]}`, {
      stare: 'final',
      pii: { observatii: 'Citește încet, dar înțelege bine când i se citește.', revizuire: '2028-01-31', masuri: p.masuri.map((m, i) => (i === 0 ? { ...m, directie: 'consolidare', obiectiv: 'Obiectiv scris de mine' } : m)), rezultate: [] },
    });
    assert.equal(r.status, 200);
    assert.equal(r.body.pii.stare, 'final');
    assert.equal(r.body.pii.observatii, 'Citește încet, dar înțelege bine când i se citește.');
    assert.equal(r.body.pii.masuri[0].directie, 'consolidare');
    assert.equal(r.body.pii.masuri[0].obiectiv, 'Obiectiv scris de mine');
    assert.equal(r.body.pii.masuri[0].arie_nume, p.masuri[0].arie_nume);
    assert.equal(r.body.pii.revizuire, '2028-01-31');
    assert.deepEqual(r.body.pii.rezultate, p.rezultate, 'rezultatele rămân cele din punctaje');
    assert.equal((await engleza('PUT', `/classes/${c2}/en/pii/${elevi[1]}`, { pii: {} })).status, 403);
    assert.equal((await engleza('GET', `/classes/${c2}/en/pii/${elevi[1]}`)).status, 200, 'profesorul clasei vede planul');

    // refacerea ciornei unui singur elev
    r = await inv('POST', `/classes/${c2}/en/pii`, { student_id: elevi[1] });
    assert.equal(r.body.facute, 1);
    assert.equal((await inv('GET', `/classes/${c2}/en/pii/${elevi[1]}`)).body.pii.observatii, '');

    // părintele informat (pentru procesul-verbal)
    r = await inv('PUT', `/classes/${c2}/en/pii/${elevi[0]}/informat`, { zi: '2027-06-10' });
    assert.equal(r.body.pii.find((x) => x.id === elevi[0]).informat_la, '2027-06-10');
    r = await inv('PUT', `/classes/${c2}/en/pii/${elevi[0]}/informat`, { zi: null });
    assert.equal(r.body.pii.find((x) => x.id === elevi[0]).informat_la, null);
    await inv('PUT', `/classes/${c2}/en/pii/${elevi[2]}/informat`, { zi: '2027-06-10' });
    assert.equal((await inv('GET', `/classes/${c2}/en/pii-toate`)).body.planuri.length, elevi.length);

    // raportul școlii: doar directorul
    assert.equal((await inv('GET', `/orgs/${org}/en/raport?an=${cls.school_year}`)).status, 403);
    r = await dir('GET', `/orgs/${org}/en/raport?an=${cls.school_year}`);
    assert.equal(r.status, 200);
    const n2 = r.body.niveluri.find((n) => n.grade === 2);
    assert.ok(n2);
    const citit = n2.probe.find((p) => p.cheie === 'en2-citit');
    assert.ok(citit.evaluati >= 3);
    assert.equal(citit.ultima_zi, '2027-05-13');
    assert.ok(citit.arii.length >= 3);
    assert.ok(n2.pii.facute >= elevi.length && n2.pii.informati >= 1);
    assert.match(r.body.ciorna.analiza, /citit/);
    assert.match(r.body.ciorna.plan[2], /Remediere|Consolidare|Menținere/);
    assert.equal(r.body.text, null);
    r = await dir('PUT', `/orgs/${org}/en/raport`, { an: cls.school_year, text: { analiza: 'Analiza mea', plan: { 2: 'Planul meu', 7: 'nu' }, concluzii: 'Gata' } });
    assert.equal(r.status, 200);
    assert.equal(r.body.text.analiza, 'Analiza mea');
    assert.deepEqual(Object.keys(r.body.text.plan), ['2']);
    assert.equal((await dir('GET', `/orgs/${org}/en/raport?an=${cls.school_year}`)).body.text.concluzii, 'Gata');

    // ștergerea probei reale: doar cine administrează clasa; PII-urile rămân
    assert.equal((await engleza('DELETE', `/classes/${c2}/en/sesiuni/${sid}`)).status, 403);
    assert.equal((await inv('DELETE', `/classes/${c2}/en/sesiuni/${sid}`)).status, 200);
    assert.ok(one('SELECT COUNT(*) AS n FROM en_pii WHERE class_id = ?', c2).n >= elevi.length);
  } finally {
    server.close();
  }
});
