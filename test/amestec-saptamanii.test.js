'use strict';
// 🔁 Amestecul săptămânii (Ș2): lecțiile de acum 1, 3 și 8 săptămâni + cele grele pentru clasă, cu motivul fiecăreia;
// completarea când istoricul e subțire, „Amestec din materii” fără istoric, planificarea ca sursă și cine are acces.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ZI_AZI = '2027-03-12'; // o vineri din anul școlar 2026–2027

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const A = require('../server/amestec');
const answers = require('../server/answers');
const { plus } = require('../server/routes/zi');

const AZI = process.env.ZI_AZI;
const MATE = ['2-matematica-numere-0-1000', '2-matematica-comparare-0-1000', '2-matematica-pare-impare', '2-matematica-rotunjire-2', '2-matematica-adunare-0-100-cu', '2-matematica-scadere-0-100-cu'];
const RO = ['2-romana-alfabetul', '2-romana-despartire-silabe', '2-romana-sinonime', '2-romana-antonime', '2-romana-parti-vorbire-2', '2-romana-m-inainte-de-p-b'];
const MEDIU = ['2-explorare-plante-2', '2-explorare-animale-2', '2-explorare-apa-2', '2-explorare-magnet-lumina'];
const EN = ['2-engleza-la-scoala', '2-engleza-numerele-11-20', '2-engleza-corpul', '2-engleza-mancarea'];

let cls;
let org;
const goleste = () => {
  for (const t of ['recaps', 'class_lectii_predate', 'answers', 'plan_cal']) run(`DELETE FROM ${t} WHERE class_id = ?`, cls.id);
  answers.uitaClasa(cls.id);
};
const predata = (lesson, zile, source = 'auto') => run("INSERT INTO recaps (class_id, lesson, taught_on, step, due_on, source) VALUES (?, ?, ?, 0, NULL, ?)", cls.id, lesson, plus(AZI, -zile), source);
const animata = (lectie, zile) => run('INSERT INTO class_lectii_predate (class_id, lectie, user_id, nivel, created_at) VALUES (?, ?, NULL, ?, ?)', cls.id, lectie, 'baza', `${plus(AZI, -zile)} 09:10:00`);
// răspunsuri recente (raportul „Ce le e greu elevilor” se uită la ultimele 90 de zile, după ceasul serverului)
const raspunsuri = (lesson, total, corecte, subject = lesson.split('-')[1]) => {
  const elev = one('SELECT id FROM students WHERE class_id = ? LIMIT 1', cls.id).id;
  for (let i = 0; i < total; i++)
    run('INSERT INTO answers (org_id, class_id, student_id, subject, lesson, cheie, prompt, answer, correct) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', org, cls.id, elev, subject, lesson, `${lesson}#${i}`, `Întrebarea ${i}`, 'x', i < corecte ? 1 : 0);
  answers.uitaClasa(cls.id);
};

let app;
test.before(() => {
  app = createApp(); // încarcă toate tabelele (și planificarea)
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
  cls = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
});

test('lecțiile se traduc în lecțiile pe care le joacă jocurile', async () => {
  assert.deepEqual(A.lectieJoc(MATE[0]), { id: MATE[0], titlu: A.lectieJoc(MATE[0]).titlu, materie: 'matematica', materie_nume: 'Matematică' });
  assert.equal(A.lectieJoc(MEDIU[0]).materie, 'stiinte', 'explorarea mediului: materia din jocuri');
  assert.equal(A.lectieJoc(MEDIU[0]).materie_nume, 'Explorarea mediului');
  // o lecție din programă legată de una din catalog: jocul primește lecția din catalog
  assert.equal(A.lectieJoc('1-romana-cuvantul-sunete-inteles').id, '1-romana-cuvantul');
  // o lecție din programă fără legătură: rămâne ea (jocul o ia din banca ei)
  assert.equal(A.lectieJoc('2-romana-ne-prezentam-prezentam-pe-cineva').id, '2-romana-ne-prezentam-prezentam-pe-cineva');
  assert.equal(A.lectieJoc('cp-numaram-10').materie, 'matematica', 'la CP: lecțiile animate din lista jocurilor');
  assert.equal(A.lectieJoc('nu-exista'), null);
  assert.equal(A.lectieJoc('2-stiai-marea-neagra-romania'), null, '„Știai că?” nu e în jocurile clasei');
  await require('../server/lectii-animate').incarca();
  assert.equal(A.dinAnimata('cl1-aceeasi-forma').id, '1-romana-aceeasi-forma', 'lecția animată → lecția din programă');
  assert.equal(A.dinAnimata('cp-numaram-10').id, 'cp-numaram-10');
  assert.equal(A.etichetaZile(14), 'acum 2 săptămâni');
  assert.equal(A.etichetaZile(56), 'acum 2 luni');
});

test('fără istoric: jocul ia întrebări din toate materiile clasei', async () => {
  goleste();
  const a = await A.alcatuieste(cls, AZI);
  assert.equal(a.rezerva, true);
  assert.equal(a.lectii.length, 0);
  assert.equal(a.vineri, true, '12.03.2027 e vineri');
  assert.match(a.mesaj, /toate materiile clasei/);
  // trei lecții nu fac un amestec
  predata(MATE[0], 7);
  predata(RO[0], 21);
  raspunsuri(MEDIU[0], 5, 1);
  const b = await A.alcatuieste(cls, AZI);
  assert.equal(b.rezerva, true);
  assert.equal(b.lectii.length, 3);
  assert.match(b.mesaj, /doar 3 lecții/);
});

test('istoric bogat: 4 de acum o săptămână, 4 de acum 3 săptămâni, 3 de acum 2 luni, 3 grele, amestecate pe materii', async () => {
  goleste();
  // acum ~1 săptămână (4–10 zile): 6 candidați, 4 intră
  [[MATE[0], 7], [RO[0], 8], [MEDIU[0], 6], [EN[0], 9], [MATE[1], 10], [RO[1], 4]].forEach(([l, z]) => predata(l, z));
  // acum ~3 săptămâni (17–25 zile)
  [[MATE[2], 21], [RO[2], 20], [MEDIU[1], 22], [EN[1], 24], [MATE[3], 18]].forEach(([l, z]) => predata(l, z, 'manual'));
  // acum ~2 luni (49–63 zile)
  [[MATE[4], 56], [RO[3], 55], [MEDIU[2], 58], [EN[2], 60]].forEach(([l, z]) => predata(l, z));
  // între ferestre: nu intră când amestecul e plin
  predata(RO[4], 14);
  predata(MATE[5], 35);
  // grele (sub 70%): trei noi + una deja predată acum o săptămână; una ușoară (90%) nu intră
  raspunsuri(EN[3], 6, 1);
  raspunsuri(MEDIU[3], 5, 2);
  raspunsuri(RO[5], 4, 2);
  raspunsuri(MATE[0], 5, 1);
  raspunsuri('2-matematica-adunare-0-100-cu', 10, 9);
  const a = await A.alcatuieste(cls, AZI);
  assert.equal(a.rezerva, false);
  assert.equal(a.mesaj, null);
  const n = Object.fromEntries(a.grupe.map((g) => [g.motiv, g.n]));
  assert.deepEqual(n, { 'o-saptamana': 4, 'trei-saptamani': 4, 'doua-luni': 3, greu: 3 });
  assert.equal(a.lectii.length, 14);
  assert.equal(new Set(a.lectii.map((l) => l.id)).size, 14, 'fără lecții de două ori');
  const de = (m) => a.lectii.filter((l) => l.motiv === m);
  assert.ok(de('o-saptamana').every((l) => l.zile >= 4 && l.zile <= 10 && l.eticheta === 'acum o săptămână'));
  assert.ok(de('trei-saptamani').every((l) => l.zile >= 17 && l.zile <= 25 && l.sursa === 'predata'), '„Am predat azi” = lecție predată');
  assert.ok(de('doua-luni').every((l) => l.zile >= 49 && l.zile <= 63 && l.eticheta === 'acum 2 luni'));
  assert.deepEqual(de('greu').map((l) => l.id).sort(), [EN[3], MEDIU[3], RO[5]].sort());
  assert.ok(de('greu').every((l) => l.eticheta === 'le-a fost greu' && l.procent < 70));
  assert.ok(!a.lectii.some((l) => [RO[4], MATE[5]].includes(l.id)), 'lecțiile dintre ferestre nu intră');
  assert.ok(!a.lectii.some((l) => l.id === '2-matematica-adunare-0-100-cu' && l.motiv === 'greu'), '90% corecte nu e „greu”');
  // lecția de acum o săptămână care e și grea: intră o dată, cu ambele semne
  const m0 = a.lectii.find((l) => l.id === MATE[0]);
  assert.ok(m0 && m0.motiv === 'o-saptamana' && m0.greu === true);
  // materiile se amestecă: în fereastra de acum o săptămână sunt patru materii diferite, iar două lecții vecine nu sunt din aceeași materie
  assert.equal(new Set(de('o-saptamana').map((l) => l.materie)).size, 4);
  for (let i = 1; i < 4; i++) assert.notEqual(a.lectii[i].materie, a.lectii[i - 1].materie);
  // fără nume de copii
  const nume = all('SELECT first_name, last_name FROM students WHERE class_id = ?', cls.id);
  const text = JSON.stringify(a);
  assert.ok(!nume.some((s) => text.includes(s.last_name)), 'niciun nume de elev în amestec');
});

test('istoric subțire: se completează cu alte lecții predate, cu vechimea lor', async () => {
  goleste();
  predata(MATE[0], 7);
  predata(RO[0], 9);
  predata(MEDIU[0], 14);
  predata(EN[0], 35);
  raspunsuri(RO[5], 6, 1);
  predata(MATE[1], 2); // de alaltăieri: prea proaspătă pentru recapitulare
  const a = await A.alcatuieste(cls, AZI);
  assert.equal(a.rezerva, false);
  assert.equal(a.lectii.length, 5);
  assert.match(a.mesaj, /ținta e 14/);
  const e = Object.fromEntries(a.lectii.map((l) => [l.id, l.eticheta]));
  assert.deepEqual(e, { [MATE[0]]: 'acum o săptămână', [RO[0]]: 'acum o săptămână', [MEDIU[0]]: 'acum 2 săptămâni', [EN[0]]: 'acum 5 săptămâni', [RO[5]]: 'le-a fost greu' });
  assert.ok(!a.lectii.some((l) => l.id === MATE[1]));
});

test('lecțiile animate predate la tablă și planificarea salvată sunt surse', async () => {
  goleste();
  await require('../server/lectii-animate').incarca();
  animata('cl2-dp-ascultarea-activa', 21);
  let a = await A.alcatuieste(cls, AZI);
  const din = A.dinAnimata('cl2-dp-ascultarea-activa');
  assert.ok(din, 'lecția animată are lecție de joc');
  assert.deepEqual(a.lectii.map((l) => [l.id, l.motiv, l.sursa]), [[din.id, 'trei-saptamani', 'predata']]);

  // planificarea de matematică salvată (propunerea aplicației): lecțiile unităților cad pe săptămânile lor
  goleste();
  const P = require('../server/routes/planificare');
  const d = P.detaliu(cls, '2026–2027', 'matematica');
  run("INSERT INTO plan_cal (class_id, materie, an, ore_sapt, randuri, stare) VALUES (?, 'matematica', '2026–2027', ?, ?, 'ciorna')", cls.id, d.ore_sapt, JSON.stringify(d.randuri.map(({ sapt, ...r }) => r)));
  a = await A.alcatuieste(cls, AZI);
  assert.ok(a.lectii.length >= 4, `din planificare: ${a.lectii.length} lecții`);
  assert.ok(a.lectii.every((l) => l.sursa === 'planificare' && l.materie === 'matematica'));
  assert.ok(a.lectii.some((l) => l.motiv === 'o-saptamana') && a.lectii.some((l) => l.motiv === 'doua-luni'));
  for (const l of a.lectii.filter((x) => x.motiv === 'trei-saptamani')) assert.ok(l.zile >= 17 && l.zile <= 25);
  // o lecție predată sigur bate planificarea în aceeași fereastră
  predata(MATE[0], 7, 'manual');
  a = await A.alcatuieste(cls, AZI);
  assert.equal(a.lectii.find((l) => l.motiv === 'o-saptamana' && l.sursa === 'predata')?.id, MATE[0]);
});

test('acces: doar profesorii clasei și directorul, niciodată clasa altui profesor', async () => {
  const server = app.listen(0);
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
  const cu = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200, email);
    return s;
  };
  try {
    goleste();
    predata(MATE[0], 7);
    predata(RO[0], 21);
    predata(MEDIU[0], 56);
    raspunsuri(EN[3], 6, 1);
    const url = `/classes/${cls.id}/amestec`;
    const inv = await cu('invatatoare@scoala-demo.ro');
    const r = await inv('GET', url);
    assert.equal(r.status, 200);
    assert.equal(r.body.clasa.id, cls.id);
    assert.deepEqual(r.body.lectii.map((l) => l.motiv).sort(), ['doua-luni', 'greu', 'o-saptamana', 'trei-saptamani']);
    assert.equal((await (await cu('director@scoala-demo.ro'))('GET', url)).status, 200, 'directorul');
    assert.equal((await (await cu('profesor@scoala-demo.ro'))('GET', url)).status, 200, 'profesorul de engleză al clasei');
    assert.equal((await (await cu('diriginte@scoala-demo.ro'))('GET', url)).status, 403, 'dirigintele altei clase');
    const c6 = one('SELECT id FROM classes WHERE org_id = ? AND grade = 6', org).id;
    assert.equal((await inv('GET', `/classes/${c6}/amestec`)).status, 403, 'învățătoarea nu vede clasa altui profesor');
    assert.equal((await sesiune()('GET', url)).status, 401, 'fără cont');
  } finally {
    server.close();
  }
});
