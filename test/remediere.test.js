'use strict';
// Învățarea remedială (ÎR): evaluare inițială pe domenii, grupe, ora remedială, bilet, catalog, fișa de progres. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all } = require('../server/db');
const IR = require('../server/remediere');

test('domeniile programei și întrebările evaluării', () => {
  assert.equal(IR.lectiaProgramei('3-matematica-tabla-inmultirii-2-5').domeniu, 'calcul');
  assert.equal(IR.lectiaProgramei('1-romana-silaba').domeniu, 'limba');
  assert.equal(IR.lectiaProgramei('3-matematica-lungime-metrul').domeniu, 'masurari');
  for (const g of [0, 1, 2, 3]) {
    const r = IR.intrebariEvaluare(g + 1, 'romana', 'initiala', 15);
    assert.equal(r.sursa, g);
    assert.equal(r.intrebari.length, 15);
    assert.ok(r.intrebari.every((q) => q.choices[q.correctIndex] && q.lectie.startsWith(`${g}-romana-`)));
    assert.ok(new Set(r.intrebari.map((q) => IR.lectiaProgramei(q.lectie).domeniu)).size >= 3, 'întrebări din mai multe domenii');
  }
  // CP: chiar începutul CP, doar ușor
  assert.equal(IR.intrebariEvaluare(0, 'matematica', 'initiala', 10).sursa, 0);
  assert.equal(IR.stare(3, 4), 'formata');
  assert.equal(IR.stare(2, 4), 'in_curs');
  assert.equal(IR.stare(1, 4), 'neformata');
  assert.equal(IR.stare(1, 1), null, 'prea puține răspunsuri');
});

test('ÎR: evaluare inițială, grupe, ora remedială, bilet, catalog și fișa de progres (fără calificative)', async () => {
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
    assert.equal((await anonim('GET', `/classes/${cls}/ir`)).status, 401);

    // evaluarea inițială: achizițiile clasei I, întrebări fixe pentru toți
    let r = await inv('POST', `/classes/${cls}/ir/evaluare`, { materie: 'romana', tip: 'initiala', count: 10 });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const ev = r.body.homework;
    assert.equal(ev.kind, 'test');
    assert.equal(ev.options.ir, 'initiala');
    assert.equal(ev.options.sursa, 1);
    assert.equal(ev.show_answers, false);
    const fixe = JSON.parse(one('SELECT fixed FROM homework WHERE id = ?', ev.id).fixed);
    assert.equal(fixe.length, 10);

    // nu apare la testele de unitate / calificative
    const evPag = (await inv('GET', `/classes/${cls}/evaluare`)).body;
    assert.ok(!JSON.stringify(evPag).includes(ev.code), 'evaluarea ÎR nu e un test de unitate');
    assert.equal((await inv('GET', `/teste/${ev.id}`)).status, 404);

    // copiii răspund pe tabletă: primii trei greșesc tot, ceilalți răspund corect
    const t = (await anonim('GET', `/tema/${ev.code}`)).body;
    assert.ok(t.students.length >= 6);
    for (const [i, s] of t.students.entries()) {
      const choices = fixe.map((q) => (i < 3 ? (q.correctIndex + 1) % q.choices.length : q.correctIndex));
      assert.equal((await anonim('POST', `/tema/${ev.code}/trimite`, { student_id: s.id, choices })).status, 201);
    }
    const slabi = t.students.slice(0, 3).map((s) => s.id);

    r = await inv('GET', `/ir/evaluare/${ev.id}`);
    assert.equal(r.status, 200);
    assert.ok(r.body.domenii.length >= 3);
    const unul = r.body.elevi.find((e) => e.id === slabi[0]).rezultat;
    assert.equal(unul.corecte, 0);
    assert.equal(unul.nevoie, true);
    assert.ok(Object.values(unul.domenii).every((d) => d.stare === 'neformata' || d.stare === null));
    assert.ok(!JSON.stringify(r.body).match(/calificativ|Foarte bine|Suficient/), 'fără calificative');

    // pagina ÎR: propunerea de grupă îi cuprinde pe cei trei, completată până la 6 doar cu cei care nu sunt „formați”
    r = await inv('GET', `/classes/${cls}/ir`);
    assert.equal(r.status, 200);
    assert.equal(r.body.evaluari.length, 1);
    assert.equal(r.body.propuse.length, 1);
    assert.deepEqual([...r.body.propuse[0].elevi].sort(), [...slabi].sort());
    assert.equal(r.body.elevi.find((e) => e.id === slabi[0]).initiala.romana.nevoie, true);

    // grupa ÎR
    assert.equal((await inv('POST', `/classes/${cls}/ir/grupe`, { nume: 'Prea mulți', elevi: Array.from({ length: 13 }, (_, i) => i + 1) })).status, 400);
    r = await inv('POST', `/classes/${cls}/ir/grupe`, { nume: 'Grupa ÎR 1', materie: 'romana', zile: [2, 4], ora: '12:00', elevi: slabi });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const g = r.body.grupa;
    assert.deepEqual(g.zile, [2, 4]);

    // ora remedială: domeniul cel mai slab, o lecție cu întrebări ușor → greu și pașii de 45 de minute
    r = await inv('GET', `/ir/grupe/${g.id}/ora`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    const ora = r.body;
    assert.equal(ora.pasi.reduce((s, p) => s + p.minute, 0), 45);
    assert.ok(ora.lectie.id.startsWith('1-romana-') || ora.lectie.id.startsWith('2-romana-'));
    assert.ok(ora.incalzire.length >= 2 && ora.exersare.length >= 6);
    assert.equal(ora.copii.length, 3);
    // altă lecție, aleasă de învățător
    r = await inv('GET', `/ir/grupe/${g.id}/ora?lectie=${ora.lectii[ora.lectii.length - 1].id}`);
    assert.equal(r.body.lectie.id, ora.lectii[ora.lectii.length - 1].id);

    // biletul de ieșire al grupei: doar copiii prezenți
    r = await inv('POST', `/ir/grupe/${g.id}/bilet`, { lectie: ora.lectie.id, prezenti: slabi.slice(0, 2) });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const bilet = r.body.homework;
    assert.equal(bilet.kind, 'bilet');
    assert.deepEqual([...bilet.only_students].sort(), slabi.slice(0, 2).sort());
    const bt = (await anonim('GET', `/tema/${bilet.code}`)).body;
    assert.equal(bt.students.length, 2);
    const bq = JSON.parse(one('SELECT fixed FROM homework WHERE id = ?', bilet.id).fixed);
    assert.equal((await anonim('POST', `/tema/${bilet.code}/trimite`, { student_id: slabi[0], choices: bq.map((q) => q.correctIndex), feedback: 'bine' })).status, 201);

    // catalogul: o ședință cu prezența; în viitor nu se poate
    const zi = new Date().toISOString().slice(0, 10);
    assert.equal((await inv('POST', `/ir/grupe/${g.id}/sedinta`, { zi: '2999-01-01', prezenti: [] })).status, 400);
    r = await inv('POST', `/ir/grupe/${g.id}/sedinta`, { zi, prezenti: slabi.slice(0, 2), materie: 'romana', lectie: ora.lectie.id });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    r = await inv('GET', `/ir/grupe/${g.id}/catalog`);
    assert.equal(r.body.sedinte.length, 1);
    assert.equal(r.body.sedinte[0].tema, ora.lectie.titlu);
    assert.equal(r.body.elevi.find((e) => e.id === slabi[2]).absente, 1);
    assert.equal(r.body.elevi.find((e) => e.id === slabi[0]).prezent, 1);

    // acordul părintelui, obiectivele și fișa de progres
    assert.equal((await inv('PUT', `/ir/elevi/${slabi[0]}`, { acord_la: zi, obiective: 'Citește corect cuvinte cu grupuri de litere.' })).status, 200);
    r = await inv('GET', `/ir/elevi/${slabi[0]}/fisa`);
    assert.equal(r.status, 200);
    assert.equal(r.body.acord_la, zi);
    assert.equal(r.body.evaluari.length, 1);
    assert.equal(r.body.evaluari[0].tip, 'initiala');
    assert.deepEqual(r.body.prezenta, { sedinte: 1, prezent: 1 });
    assert.equal(r.body.bilete.length, 1);
    assert.ok(r.body.acum.romana && typeof r.body.acum.romana === 'object');

    // după ședință, ora următoare propune altă lecție (cea făcută e marcată)
    r = await inv('GET', `/ir/grupe/${g.id}/ora?domeniu=${ora.domeniu.cheie}`);
    assert.ok(r.body.lectii.some((l) => l.facuta));

    // un copil e într-o singură grupă
    r = await inv('POST', `/classes/${cls}/ir/grupe`, { nume: 'Grupa ÎR 2', materie: 'matematica', elevi: [slabi[0]] });
    assert.equal(r.status, 201);
    assert.ok(!JSON.parse(one('SELECT elevi FROM ir_grupe WHERE id = ?', g.id).elevi).includes(slabi[0]));
    assert.equal((await inv('DELETE', `/ir/grupe/${g.id}`)).status, 200);
    assert.equal(all('SELECT * FROM ir_grupe WHERE class_id = ? AND active = 1', cls).length, 1);
  } finally {
    server.close();
  }
});

test('ÎR etapa 3: PII, tema de recuperare (doar la copilul ales, vizibilă părintelui lui) și raportul directorului', async () => {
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
  const dir = sesiune();
  const anonim = sesiune();
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await dir('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const [a, b] = all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY id LIMIT 2', cls).map((x) => x.id);

    // PII: propunerea din domeniile de lucru, apoi salvarea
    let r = await inv('GET', `/ir/elevi/${a}/pii`);
    assert.equal(r.status, 200);
    assert.equal(r.body.pii, null);
    assert.ok(r.body.propunere.revizuire > r.body.propunere.inceput);
    assert.equal((await inv('PUT', `/ir/elevi/${a}/pii`, { inceput: '2026-10-01', obiective: [] })).status, 400);
    assert.equal((await inv('PUT', `/ir/elevi/${a}/pii`, { inceput: '2026-10-01', obiective: [{ materie: 'romana', domeniu: 'calcul', obiectiv: 'x' }] })).status, 400);
    r = await inv('PUT', `/ir/elevi/${a}/pii`, { inceput: '2026-10-01', revizuire: '2027-01-15', obiective: [{ materie: 'romana', domeniu: 'citire', obiectiv: 'Să citească fluent un text scurt.', activitati: 'ora remedială', stare: 'in_curs', start: 40 }], sprijin: 'grupă mică', familie: 'citim seara', responsabil: 'Carmen Dobre' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal((await inv('GET', `/ir/elevi/${a}/pii`)).body.pii.obiective[0].stare, 'in_curs');

    // tema de recuperare: doar pentru copilul a
    assert.equal((await inv('POST', `/ir/elevi/${a}/tema`, { materie: 'matematica', domenii: [] })).status, 400);
    r = await inv('POST', `/ir/elevi/${a}/tema`, { materie: 'matematica', domenii: ['calcul', 'numere'], count: 10 });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const tema = r.body.homework;
    assert.deepEqual(tema.only_students, [a]);
    assert.equal(tema.kind, 'tema');
    const t = await anonim('GET', `/tema/${tema.code}`);
    assert.deepEqual(t.body.students.map((x) => x.id), [a]);
    assert.equal(t.body.fixed.length, 10);
    assert.ok(t.body.fixed.every((q) => ['calcul', 'numere'].includes(IR.lectiaProgramei(q.lectie).domeniu)));
    assert.equal((await inv('GET', `/ir/elevi/${a}/pii`)).body.teme.length, 1);
    // părintele copilului a o vede, părintele copilului b nu
    const link = async (id) => (await inv('POST', `/students/${id}/parent-link`)).body.token;
    const pa = await anonim('GET', `/parinte/${await link(a)}`);
    const pb = await anonim('GET', `/parinte/${await link(b)}`);
    assert.ok(pa.body.teme.some((x) => x.title === tema.title));
    assert.ok(!pb.body.teme.some((x) => x.title === tema.title));

    // raportul școlii: directorul îl vede, învățătoarea (în afara echipei PRIMII) nu
    assert.equal((await inv('GET', `/orgs/${org}/ir/raport`)).status, 403);
    r = await dir('GET', `/orgs/${org}/ir/raport`);
    assert.equal(r.status, 200);
    const c = r.body.clase.find((x) => x.id === cls);
    assert.equal(c.pii, 1);
    assert.equal(c.teme_recuperare, 1);
    assert.ok(r.body.clase.every((x) => x.grade <= 4));
    assert.equal(r.body.total.pii, 1);
  } finally {
    server.close();
  }
});
