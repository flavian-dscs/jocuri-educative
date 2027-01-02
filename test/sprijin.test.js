'use strict';
// 🧩 Profilul de sprijin al elevului + „Fără grabă” (Ș-N1, Ș-Î1, B4): cine îl vede și cine îl schimbă, doar comutatoare
// (fără diagnostic, fără text liber), istoricul „de la … până la …”, fișa de sprijin (A4), tema și provocarea zilei,
// legătura cu acasă (doar de citit pentru părinte) și regulile comune (mai puține variante păstrează răspunsul corect).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const R = require('../public/js/sprijin-reguli.mjs');

test('regulile: doar comutatoare, mai puține variante păstrează mereu răspunsul corect', async () => {
  // comutatoarele: nicio cheie de diagnostic sau text liber
  assert.deepEqual(R.CHEI, ['fara_graba', 'timp_prelungit', 'variante_putine', 'scris_usor', 'citite_kooli', 'tema_usoara']);
  for (const k of ['diagnostic', 'observatii', 'ces', 'certificat', 'ce_il_ajuta', 'nota']) assert.ok(R.normalizeaza({ [k]: 'ADHD' }).eroare, k);
  assert.ok(R.normalizeaza({ fara_graba: 'da, are dislexie' }).eroare, 'text în loc de comutator');
  assert.ok(R.normalizeaza({ timp_prelungit: 30 }).eroare, 'doar ×1,5 sau ×2');
  assert.deepEqual(R.normalizeaza({ fara_graba: true, timp_prelungit: 20 }).valori, { fara_graba: 1, timp_prelungit: 20 });
  assert.equal(R.factorTimp({ timp_prelungit: 15 }), 1.5);
  assert.equal(R.factorTimp({ timp_prelungit: 20 }), 2);
  assert.equal(R.factorTimp({}), 1);
  assert.deepEqual(R.adaptari({ fara_graba: 1, variante_putine: 1, tema_usoara: 1 }), { fara_graba: true, timp: 1, variante: 3, scris: false, citite: false, nivel: 'recapitulare' });

  // mai puține variante: oricare ar fi poziția răspunsului corect, rămâne, iar indexul se reface
  for (let c = 0; c < 4; c++) {
    const ex = { prompt: '2 + 2 = ?', choices: ['3', '4', '5', '6'].map((x, i) => (i === c ? 'corect' : x)), correctIndex: c };
    const m = R.maiPutine(ex);
    assert.equal(m.choices.length, 3);
    assert.equal(m.choices[m.correctIndex], 'corect', `corect pe ${c}`);
    assert.equal(m.orig[m.correctIndex], c, 'indexul din întrebarea întreagă');
    assert.deepEqual(R.maiPutine(ex), m, 'la fel de fiecare dată');
    assert.equal(ex.choices.length, 4, 'întrebarea întreagă rămâne neatinsă');
  }
  // acasă: câmpul „corect”
  const acasa = R.maiPutine({ choices: ['a', 'b', 'c', 'd'], corect: 3 });
  assert.deepEqual([acasa.choices, acasa.corect], [['a', 'b', 'd'], 2]);
  // formatele noi și întrebările cu 3 variante rămân cum sunt
  const trei = { choices: ['a', 'b', 'c'], correctIndex: 1 };
  assert.equal(R.maiPutine(trei), trei);
  const perechi = { choices: ['a', 'b', 'c', 'd'], correctIndex: 0, potrivire: true };
  assert.equal(R.maiPutine(perechi), perechi);

  // fișa A4: fără diagnostic, cu datele „de la … până la …”
  const { paginaFisa } = await import('../public/js/sprijin-fisa.mjs');
  const html = paginaFisa({ elev: { nume: 'Ana <Pop>' }, scoala: 'Școala X', clasa: { name: 'Clasa a II-a A', an: '2026-2027' }, perioada: { de: '2026-10-01', pana: '2026-12-31' }, acum: ['🐢 Fără grabă'],
    adaptari: [{ cheie: 'fara_graba', titlu: '🐢 Fără grabă', de_la: '2026-10-05', pana_la: null }], progres: { total: 10, corecte: 7, procent: 70, fara_graba: { cu: { n: 6, procent: 83 }, fara: { n: 4, procent: 50 } }, surse: [], materii: [], saptamani: [] }, pii: null });
  assert.match(html, /Fișa de sprijin: Ana &lt;Pop&gt;/);
  assert.match(html, /05\.10\.2026/);
  assert.match(html, /și acum/);
  assert.match(html, /nu conține un diagnostic/);
  assert.match(html, /cu „Fără grabă” pornit/);
});

test('profilul de sprijin: cine îl vede, cine îl schimbă, istoricul, fișa, tema, provocarea zilei și acasă', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = (prefix = '/api') => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + prefix + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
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
    const profesor = await login('profesor@scoala-demo.ro'); // predă la a II-a A
    const strain = await login('diriginte@scoala-demo.ro'); // altă clasă
    const director = await login('director@scoala-demo.ro');
    const secretar = await login('secretariat@scoala-demo.ro');
    const anonim = sesiune();
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const c2 = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id', c2.id);
    const ana = elevi[0];
    const url = `/students/${ana.id}/sprijin`;

    // cine vede
    assert.equal((await anonim('GET', url)).status, 401);
    assert.equal((await strain('GET', url)).status, 403, 'profesorul altei clase nu vede profilul');
    assert.equal((await secretar('GET', url)).status, 403, 'secretariatul nu vede profilul');
    let r = await inv('GET', url);
    assert.equal(r.status, 200);
    assert.equal(r.body.activ, false);
    assert.equal(r.body.poate_modifica, true);
    r = await profesor('GET', url);
    assert.equal(r.status, 200, 'profesorul clasei îl vede');
    assert.equal(r.body.poate_modifica, false);
    assert.equal((await director('GET', url)).body.poate_modifica, true);

    // cine schimbă
    assert.equal((await profesor('PUT', url, { fara_graba: 1 })).status, 403, 'profesorul clasei nu-l schimbă');
    assert.equal((await strain('PUT', url, { fara_graba: 1 })).status, 403);
    assert.equal((await anonim('PUT', url, { fara_graba: 1 })).status, 401);
    // doar comutatoare: diagnosticul, textul liber și certificatul CES sunt refuzate și nu se păstrează nicăieri
    for (const b of [{ diagnostic: 'dislexie' }, { fara_graba: 1, observatii: 'ADHD' }, { certificat_ces: '123/2026' }, { ce_il_ajuta: 'liniște' }]) {
      assert.equal((await inv('PUT', url, b)).status, 400, JSON.stringify(b));
    }
    const coloane = all('PRAGMA table_info(sprijin_profil)').map((c) => c.name).concat(all('PRAGMA table_info(sprijin_istoric)').map((c) => c.name));
    assert.ok(!coloane.some((c) => /diagnos|obs|text|ces|certific|motiv|nota/.test(c)), `fără câmpuri libere: ${coloane}`);
    assert.equal(one('SELECT COUNT(*) AS n FROM sprijin_profil WHERE student_id = ?', ana.id).n, 0, 'nimic salvat pe jumătate');

    r = await inv('PUT', url, { fara_graba: 1, timp_prelungit: 20, variante_putine: true });
    assert.equal(r.status, 200);
    assert.equal(r.body.activ, true);
    assert.equal(r.body.profil.fara_graba, 1);
    assert.equal(r.body.profil.timp_prelungit, 20);
    assert.equal(r.body.istoric.length, 3);
    assert.ok(r.body.istoric.every((x) => x.pornit_de === 'Carmen Dobre' && !x.pana_la));
    // jurnalul școlii: doar că s-a schimbat (fără comutatoare)
    const jurnal = one("SELECT details FROM activity_log WHERE action = 'profil de sprijin' ORDER BY id DESC LIMIT 1");
    assert.ok(jurnal && !/fara_graba|variante/.test(jurnal.details));
    // directorul oprește un comutator: intervalul se închide, cu cine l-a oprit
    r = await director('PUT', url, { variante_putine: 0 });
    const v = r.body.istoric.find((x) => x.cheie === 'variante_putine');
    assert.ok(v.pana_la && v.oprit_de === 'Elena Vasilescu');
    assert.equal(r.body.profil.variante_putine, 0);

    // semnul pe elev în lista clasei: doar pentru profesorii clasei
    r = await inv('GET', `/classes/${c2.id}`);
    assert.deepEqual(r.body.students.find((s) => s.id === ana.id).sprijin, { fara_graba: true, timp: 2 });
    assert.equal(r.body.students.find((s) => s.id === elevi[1].id).sprijin, null);
    assert.equal((await strain('GET', `/classes/${c2.id}`)).status, 403);

    // fișa de sprijin (A4): adaptările din perioadă și progresul, fără diagnostic
    run("INSERT INTO answers (org_id, class_id, student_id, subject, topic, cheie, prompt, answer, correct, created_at) VALUES (?, ?, ?, 'matematica', 'adunare', 'k1', '1+1', '2', 1, datetime('now'))", org, c2.id, ana.id);
    run("INSERT INTO answers (org_id, class_id, student_id, subject, topic, cheie, prompt, answer, correct, created_at) VALUES (?, ?, ?, 'matematica', 'adunare', 'k2', '2+2', '5', 0, datetime('now'))", org, c2.id, ana.id);
    r = await profesor('GET', `${url}/fisa`);
    assert.equal(r.status, 200, 'profesorul clasei tipărește fișa');
    assert.equal(r.body.elev.nume, `${ana.first_name} ${ana.last_name}`);
    assert.ok(r.body.adaptari.some((a) => a.cheie === 'fara_graba' && !a.pana_la));
    assert.ok(r.body.adaptari.some((a) => a.cheie === 'variante_putine' && a.pana_la));
    assert.ok(r.body.progres.total >= 2);
    assert.ok(r.body.progres.fara_graba.cu.n >= 2, 'răspunsurile cu „Fără grabă” pornit');
    assert.ok(!/diagnos/i.test(JSON.stringify(r.body)));
    assert.equal((await strain('GET', `${url}/fisa`)).status, 403);

    // tema: adaptările se cer după alegerea numelui (lista de nume nu le arată)
    r = await inv('POST', `/classes/${c2.id}/homework`, { title: 'Tema de probă', subjects: ['matematica'], count: 5 });
    assert.ok([200, 201].includes(r.status), JSON.stringify(r.body));
    const cod = r.body.homework.code;
    const t = (await anonim('GET', `/tema/${cod}`)).body;
    assert.ok(!JSON.stringify(t.students).includes('sprijin'), 'lista de nume nu spune cine are profil');
    r = await anonim('GET', `/tema/${cod}/elev/${ana.id}/sprijin`);
    assert.deepEqual(r.body.adaptari, { fara_graba: true, timp: 2, variante: null, scris: false, citite: false, nivel: null });
    assert.equal((await anonim('GET', `/tema/${cod}/elev/${elevi[1].id}/sprijin`)).body.adaptari, null);
    const altaClasa = one('SELECT id FROM students WHERE org_id = ? AND class_id != ? AND active = 1 LIMIT 1', org, c2.id);
    assert.equal((await anonim('GET', `/tema/${cod}/elev/${altaClasa.id}/sprijin`)).status, 404, 'doar elevii clasei temei');

    // scos din clasă: profilul și istoricul se șterg
    const bogdan = elevi[2];
    await inv('PUT', `/students/${bogdan.id}/sprijin`, { scris_usor: 1 });
    assert.equal(one('SELECT COUNT(*) AS n FROM sprijin_istoric WHERE student_id = ?', bogdan.id).n, 1);
    assert.equal((await inv('DELETE', `/students/${bogdan.id}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM sprijin_profil WHERE student_id = ?', bogdan.id).n, 0);
    assert.equal(one('SELECT COUNT(*) AS n FROM sprijin_istoric WHERE student_id = ?', bogdan.id).n, 0);

    // ---------- acasă ----------
    const fam = sesiune('/api/familie');
    assert.equal((await fam('POST', '/inscriere', { name: 'Radu', email: 'radu-sprijin@ex.ro', password: 'parola123', acord: true })).status, 201);
    const pid = one("SELECT id FROM parents WHERE email = 'radu-sprijin@ex.ro'").id;
    // copilul legat de clasă: profilul de la școală, doar de citit, cu „Setat de învățător”
    run('INSERT INTO family_children (parent_id, student_id) VALUES (?, ?)', pid, ana.id);
    await inv('PUT', url, { citite_kooli: 1, tema_usoara: 1 });
    let eu = (await fam('GET', '/eu')).body;
    let copil = eu.copii.find((c) => c.id === ana.id);
    assert.ok(copil, 'copilul legat apare acasă');
    assert.equal(copil.setari.fara_timp, true, '„Fără grabă” de la școală');
    assert.equal(copil.setari.timp_prelungit, 2);
    assert.equal(copil.setari.citite_kooli, true);
    assert.equal(copil.setari.tema_usoara, true);
    assert.equal(copil.setari.sprijin.legat, true);
    assert.ok(copil.setari.sprijin.de_la_scoala.includes('🐢 Fără grabă'));
    assert.equal((await fam('PUT', `/copii/${ana.id}/setari`, { citite_kooli: 0 })).status, 403, 'părintele nu schimbă profilul pus de școală');
    assert.equal((await fam('PUT', `/copii/${ana.id}/setari`, { variante_putine: 1 })).status, 403);
    assert.equal((await fam('GET', `/copii/${ana.id}/setari`)).body.setari.sprijin.legat, true);
    // 🎯 nivelul potrivit pornește de la „Ușor” (tema pe nivelul lui)
    assert.equal(require('../server/nivel-potrivit').nivel(ana.id, 'matematica'), 'usor');
    // marea provocare: cu „Mai puține variante”, întrebările vin deja cu cel mult 3 variante
    await inv('PUT', url, { variante_putine: 1 });
    const Sp = require('../server/sprijin');
    const lista = Sp.adaptaIntrebari(ana.id, [{ prompt: 'x', choices: ['a', 'b', 'c', 'd'], corect: 3 }]);
    assert.deepEqual([lista[0].choices.length, lista[0].choices[lista[0].corect], lista[0].orig], [3, 'd', undefined]);
    // părintele altui copil nu vede și nu schimbă nimic la școală
    assert.equal((await fam('GET', url)).status, 401, 'nu e cont de școală');
    const alt = sesiune('/api/familie');
    await alt('POST', '/inscriere', { name: 'Ilinca', email: 'ilinca-sprijin@ex.ro', password: 'parola123', acord: true });
    assert.equal((await alt('GET', `/copii/${ana.id}/setari`)).status, 404, 'părintele altui copil nu-i vede setările');
    assert.ok(!(await alt('GET', '/eu')).body.copii.some((c) => c.id === ana.id));

    // copilul doar de acasă: părintele alege aceleași comutatoare
    const mic = (await fam('POST', '/copii', { first_name: 'Sara', grade: 2, gender: 'F' })).body.copil;
    assert.equal(mic.setari.sprijin.legat, false);
    assert.equal(mic.setari.variante_putine, false);
    r = await fam('PUT', `/copii/${mic.id}/setari`, { variante_putine: 1, timp_prelungit: 15, citite_kooli: 1, tema_usoara: 1 });
    assert.equal(r.status, 200);
    assert.equal(r.body.setari.variante_putine, true);
    assert.equal(r.body.setari.timp_prelungit, 1.5);
    assert.equal(r.body.setari.citite_kooli, true);
    assert.equal(r.body.alese.timp_prelungit, 15);
    r = await fam('PUT', `/copii/${mic.id}/setari`, { timp_prelungit: 99 });
    assert.equal(r.body.setari.timp_prelungit, 1.5, 'valoare nepermisă: se ignoră');
    assert.equal(require('../server/nivel-potrivit').nivel(mic.id, 'romana'), 'usor');

    // provocarea zilei: adaptările elevului vin cu pagina lui
    const codZi = (await inv('GET', `/classes/${c2.id}/zi`)).body.code;
    r = await anonim('GET', `/zi/${codZi}/elev/${ana.id}`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.sprijin.citite, true);
    assert.equal(r.body.sprijin.nivel, 'recapitulare');
    assert.equal((await anonim('GET', `/zi/${codZi}/elev/${elevi[1].id}`)).body.sprijin, null);
  } finally {
    server.close();
  }
});

test('ecranele: „Fără grabă” la jocurile clasei, semnul doar pentru profesori, tema fără diagnostic', () => {
  const citeste = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const joc = citeste('public/games/shared/joc.js');
  // comutatorul de pe ecranul de pornire, implicit pornit la CP și clasa I; fără cronometru și fără puncte pe viteză
  assert.match(joc, /faraGrabaJoc = \(\) => faraGrabaAles \?\? \(ACASA \? ACASA\.lent : dinPlatformaFG \? dinPlatformaFG\.pornit : faraGraba \|\| setari\.grade <= 1\)/);
  assert.match(joc, /factorNivel \* \(faraGrabaAcum \? 30 :/);
  assert.match(joc, /faraGraba: faraGrabaAcum/);
  assert.match(citeste('public/games/quiz-arena/index.html'), /ctx\.faraGraba \? 100/);
  assert.match(citeste('public/games/edu-olympics/index.html'), /ctx\.faraGraba \? 70/);
  // pagina jocului: pornit când joacă un elev cu „Fără grabă”, fără să spună pe tablă cine
  const clasa = citeste('public/js/views/classroom.js');
  assert.match(clasa, /joacaAcum\(\)\.some\(\(s\) => s\.sprijin\?\.fara_graba\)/);
  assert.match(clasa, /'jocuri:fara-graba-joc'/);
  assert.ok(clasa.includes("'aria-label': 'Profil de sprijin' }, '🧩')") && !clasa.includes("'🧩 Profil de sprijin') : null"), 'în lista clasei doar iconița mică, fără text (pagina se poate proiecta pe tablă)');
  // pe ecranele copilului nu apare cuvântul „profil” și nici vreun diagnostic
  const tema = citeste('public/tema.html');
  assert.ok(!/Profil de sprijin|diagnostic/i.test(tema.replace(/\/\/.*$/gm, '')), 'tema nu spune „profil” sau „diagnostic”');
  // fără voce de pe dispozitiv
  for (const f of ['public/js/views/sprijin.js', 'public/js/sprijin-reguli.mjs', 'public/js/sprijin-fisa.mjs']) assert.ok(!/speechSynthesis/.test(citeste(f)), f);
});
