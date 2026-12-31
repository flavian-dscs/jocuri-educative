'use strict';
// 🗺️ Expediția grupei (after-school) și a clasei (școala): hărțile (fiecare oprire are informația și provocarea), pașii
// calculați din datele din aplicație (cel mult un pas pe sursă și cel mult 3 pe zi), pașii de mână (cu motiv, în jurnal,
// cel mult 2 pe zi, fără nume de copii), rolurile, pagina familiei (un singur rând), anul nou și demo-urile.
// Fără clasament și fără nume de copii în nimic din ce trimite serverul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const E = require('../server/expeditie');
const { HARTI, TIPURI } = require('../server/expeditie-harti');

const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

test('hărțile: 30–40 de opriri, fiecare cu informația și provocarea opririi, fără sedilă', () => {
  assert.ok(HARTI.length >= 2);
  for (const h of HARTI) {
    assert.ok(h.opriri.length >= 30 && h.opriri.length <= 40, `${h.id}: ${h.opriri.length} opriri`);
    assert.equal(new Set(h.opriri.map((o) => o.id)).size, h.opriri.length, `${h.id}: id-uri unice`);
    assert.ok(h.nume && h.emoji && h.descriere && h.desen?.uscat?.length, h.id);
    for (const o of h.opriri) {
      const unde = `${h.id}/${o.id}`;
      assert.ok(o.nume && o.emoji, `${unde}: nume și imagine`);
      assert.ok(o.fapt.length >= 40 && o.fapt.length <= 260, `${unde}: informația are ${o.fapt.length} caractere`);
      assert.ok(/[.!]$/.test(o.fapt), `${unde}: informația e o propoziție întreagă`);
      assert.ok(TIPURI[o.provocare.tip] && o.provocare.tip_text, `${unde}: felul provocării`);
      assert.ok(o.provocare.text.length >= 40 && o.provocare.text.length <= 280, `${unde}: provocarea`);
      assert.ok(o.x >= 0 && o.x <= h.latime && o.y >= 0 && o.y <= h.inaltime, `${unde}: pe hartă`);
    }
    // opririle nu se suprapun pe ecran
    for (const [i, a] of h.opriri.entries()) for (const b of h.opriri.slice(i + 1)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 36, `${h.id}: ${a.id} și ${b.id} sunt prea aproape`);
    const text = JSON.stringify(h);
    assert.ok(!/[şţŞŢ]/.test(text), `${h.id}: diacritice cu sedilă`);
    assert.ok(!/\b(clasament|castigator\w*|invins\w*|cel mai bun copil|mort\w*|sange\w*|arma\w*)\b/.test(fara(text)), `${h.id}: cuvânt nepotrivit: ${fara(text).match(/\b(clasament|castigator\w*|invins\w*|mort\w*|sange\w*|arma\w*)\b/)?.[0]}`);
    // copiilor li se vorbește cu „voi”, provocările au și verbe la imperativ
    assert.ok(h.opriri.filter((o) => /(ți|ați|eți|iți)\b/.test(o.provocare.text)).length >= h.opriri.length * 0.6, `${h.id}: provocările pentru grupă`);
  }
  const ro = HARTI.find((h) => h.id === 'romania');
  assert.equal(ro.opriri[0].id, 'bucuresti');
  assert.equal(ro.opriri.at(-1).id, 'alba-iulia');
  assert.equal(new Set(ro.opriri.map((o) => o.provocare.tip)).size, Object.keys(TIPURI).length, 'toate felurile de provocări');
});

test('anul școlar începe la 1 septembrie', () => {
  assert.equal(E.inceputAn('2026-12-29'), '2026-09-01');
  assert.equal(E.inceputAn('2027-03-10'), '2026-09-01');
  assert.equal(E.inceputAn('2026-09-01'), '2026-09-01');
  assert.equal(E.inceputAn('2026-08-31'), '2025-09-01');
});

test('expediția: pașii din date (plafon pe zi), pașii de mână, rolurile, pagina familiei, școala, fără nume de copii', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': `10.7.0.${Math.floor(Math.random() * 250)}` }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  const cont = (email, nume, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
    if (orgId) run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  const azi = G.azi();
  try {
    // ---------------------------------------------------------------- after-school
    const orgId = Number(run("INSERT INTO organizations (name, type, demo) VALUES ('After-school Expediția', 'after_school', 1)").lastInsertRowid);
    const g = { id: orgId, tip: 'after_school' };
    const anim = cont('anim@exp.ro', 'Andreea Animator', orgId, 'profesor');
    const anim2 = cont('anim2@exp.ro', 'Bogdan Animator', orgId, 'profesor');
    cont('adm@exp.ro', 'Ana Administrator', orgId, 'director');
    cont('rec@exp.ro', 'Radu Recepție', orgId, 'secretariat');
    cont('ctb@exp.ro', 'Corina Contabil', orgId, 'contabilitate');
    const gr = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(g, { nume: 'Grupa Exploratorilor', educatoare: [anim] }).id);
    const gr2 = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(g, { nume: 'Grupa a doua', educatoare: [anim2] }).id);
    const PRENUME = ['Iustina', 'Zenovia', 'Ambrozie', 'Filofteia', 'Hristache'];
    const copii = PRENUME.map((p, i) => G.adaugaCopil(g, gr, { prenume: p, nume: `Vartolomeu${i}`, clasa: i % 5 }));
    const t = E.tintaGrupa(gr);

    // o zi din trecut: prezența notată + temele (3 din 4 copii gata) + două runde → 3 pași; temele la doar 2 copii nu contează
    const z1 = '2026-10-05';
    const z2 = '2026-10-06';
    for (const zi of [z1, z2]) {
      run('INSERT INTO gr_zi_notata (grupa_id, zi) VALUES (?, ?)', gr.id, zi);
      for (const c of copii) run('INSERT INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 1)', c.id, zi);
    }
    copii.slice(0, 4).forEach((c, i) => {
      run("INSERT INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'romana', ?)", c.id, z1, i === 3 ? 'partial' : 'gata');
      run("INSERT INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'matematica', 'gata')", c.id, z1);
    });
    run("INSERT INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'toate', 'fara')", copii[4].id, z1); // „nu are teme” nu contează
    copii.slice(0, 2).forEach((c) => run("INSERT INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'romana', 'gata')", c.id, z2));
    run('INSERT INTO exp_runde (grupa_id, zi, n) VALUES (?, ?, 2)', gr.id, z1);
    let zile = E.zile(t, '2026-09-01', '2026-10-31');
    assert.deepEqual(zile.map((x) => [x.zi, x.surse, x.pasi]), [[z1, ['prezenta', 'teme', 'runda'], 3], [z2, ['prezenta'], 1]]);
    // o zi fără niciun copil prezent nu aduce pas, chiar dacă prezența e notată
    run('INSERT INTO gr_zi_notata (grupa_id, zi) VALUES (?, ?)', gr.id, '2026-10-07');
    for (const c of copii) run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, 0, ?)', c.id, '2026-10-07', 'boala');
    assert.equal(E.zile(t, '2026-09-01', '2026-10-31').length, 2);
    // a doua grupă nu ia nimic de la prima
    assert.deepEqual(E.zile(E.tintaGrupa(gr2), '2026-09-01', '2026-10-31'), []);

    const A = await intra('anim@exp.ro');
    const A2 = await intra('anim2@exp.ro');
    const ADM = await intra('adm@exp.ro');
    const REC = await intra('rec@exp.ro');
    const CTB = await intra('ctb@exp.ro');
    const url = `/api/after-school/${orgId}/grupe/${gr.id}/expeditie`;
    let r = await A('GET', url);
    assert.equal(r.status, 200);
    assert.equal(r.body.aleasa, false);
    assert.ok(r.body.harti.some((x) => x.id === 'romania') && r.body.poate.schimba);
    assert.equal((await A('PUT', url, { harta: 'nu-exista' })).status, 400);
    // rolurile: recepția vede, dar nu alege harta; contabilitatea și animatorul altei grupe nu văd grupa
    assert.equal((await REC('GET', url)).status, 200);
    assert.equal((await REC('PUT', url, { harta: 'romania' })).status, 403);
    assert.equal((await REC('POST', `${url}/pasi`, { pasi: 1, motiv: 'Am cântat' })).status, 403);
    assert.equal((await CTB('GET', url)).status, 403);
    assert.equal((await A2('GET', url)).status, 403);
    assert.equal((await A2('PUT', url, { harta: 'romania' })).status, 403);
    assert.equal((await sesiune()('GET', url)).status, 401);

    r = await A('PUT', url, { harta: 'romania' });
    assert.equal(r.status, 200);
    const inceput = E.inceputAn(azi);
    assert.equal(r.body.start, inceput, 'pașii se numără de la începutul anului școlar');
    const pasiData = inceput <= z1 ? 4 : 0; // zilele din octombrie sunt în anul acesta (dacă testul rulează în același an școlar)
    assert.equal(r.body.pasi, pasiData);
    assert.equal(r.body.oprire, 0);
    assert.equal(r.body.harta.opriri[0].nume, 'București');
    assert.ok(r.body.harta.opriri[0].fapt && r.body.harta.opriri[0].provocare.text);
    assert.equal(r.body.harta.opriri[1].nume, 'Vulcanii noroioși', 'următoarea oprire are numele');
    assert.equal(r.body.harta.opriri[1].fapt, undefined, 'dar nu informația');
    assert.equal(r.body.harta.opriri[5].nume, undefined, 'opririle de mai departe sunt o surpriză');
    assert.equal(r.body.urmatoarea.lipsa, E.PAS_OPRIRE - pasiData);
    assert.ok(one("SELECT 1 AS x FROM activity_log WHERE action = 'expediția aleasă'"));

    // pașii de mână: cu motiv, fără numele copiilor, cel mult 2 pe zi, în jurnal, cu cine i-a adăugat
    assert.equal((await A('POST', `${url}/pasi`, { pasi: 3, motiv: 'Am cântat împreună' })).status, 400);
    assert.equal((await A('POST', `${url}/pasi`, { pasi: 1, motiv: ' ' })).status, 400);
    r = await A('POST', `${url}/pasi`, { pasi: 1, motiv: 'Iustina a cântat frumos' });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /fără numele copiilor/);
    assert.equal((await A('POST', `${url}/pasi`, { pasi: 1, motiv: 'Am jucat cu VARTOLOMEU0 în curte' })).status, 400);
    r = await A('POST', `${url}/pasi`, { pasi: 2, motiv: 'Am făcut provocarea opririi, toată grupa' });
    assert.equal(r.status, 201);
    assert.equal(r.body.pasi, pasiData + 2);
    assert.equal(r.body.azi.manual, 2);
    assert.equal(r.body.azi.mai_poate, 0);
    const deAzi = r.body.zile.find((x) => x.zi === azi);
    assert.deepEqual(deAzi.manual.map((m) => [m.pasi, m.motiv, m.de, m.al_meu]), [[2, 'Am făcut provocarea opririi, toată grupa', 'Andreea Animator', true]]);
    r = await A('POST', `${url}/pasi`, { pasi: 1, motiv: 'Încă un cântec' });
    assert.equal(r.status, 400, 'cel mult 2 pași de mână pe zi');
    assert.ok(one("SELECT 1 AS x FROM activity_log WHERE action = 'expediția: pași adăugați de mână' AND user_id = ?", anim));
    const idPasi = deAzi.manual[0].id;
    // îi scoate cine i-a adăugat sau administratorul
    assert.equal((await A2('DELETE', `/api/after-school/${orgId}/grupe/${gr.id}/expeditie/pasi/${idPasi}`)).status, 403);
    r = await ADM('DELETE', `${url}/pasi/${idPasi}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.pasi, pasiData);
    assert.ok(one("SELECT 1 AS x FROM activity_log WHERE action = 'expediția: pași scoși'"));

    // 🎲 o rundă din „După teme”: contează de la 3 răspunsuri, o singură dată pe zi
    const R0 = (await A('GET', url)).body.pasi;
    assert.equal((await A('POST', `${url}/runda`, { raspunsuri: 2 })).body.notata, false);
    r = await A('POST', `${url}/runda`, { raspunsuri: 8 });
    assert.equal(r.body.notata, true);
    assert.equal(r.body.aleasa, true);
    await REC('POST', `${url}/runda`, { raspunsuri: 5 }); // a doua rundă de azi
    assert.equal(one('SELECT n FROM exp_runde WHERE grupa_id = ? AND zi = ?', gr.id, azi).n, 2);
    r = await A('GET', url);
    assert.equal(r.body.pasi, R0 + 1, 'o singură rundă pe zi aduce pas');
    assert.ok(r.body.azi.surse.includes('runda'));

    // plafonul zilei: azi, prezența + temele + runda = 3 pași din aplicație, plus 2 de mână
    run('INSERT OR IGNORE INTO gr_zi_notata (grupa_id, zi) VALUES (?, ?)', gr.id, azi);
    for (const c of copii) {
      run('INSERT OR REPLACE INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 1)', c.id, azi);
      run("INSERT OR REPLACE INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'romana', 'gata')", c.id, azi);
    }
    await A('POST', `${url}/pasi`, { pasi: 2, motiv: 'Plimbarea prin parc' });
    r = await A('GET', url);
    assert.deepEqual([r.body.azi.auto, r.body.azi.manual], [3, 2]);
    assert.equal(r.body.zile.find((x) => x.zi === azi).pasi, 5);

    // opririle noi și sărbătoarea: după 12 pași, oprirea 1; „văzut” o scoate din cele noi
    run('INSERT INTO exp_pasi (cheie, grupa_id, zi, pasi, motiv, user_id) VALUES (?, ?, ?, 2, ?, ?)', t.cheie, gr.id, inceput, 'Pași din test', anim);
    for (let k = 0; k < 4; k++) run('INSERT INTO exp_pasi (cheie, grupa_id, zi, pasi, motiv, user_id) VALUES (?, ?, ?, 2, ?, ?)', t.cheie, gr.id, G.ziPlus(inceput, k + 1), 'Pași din test', anim);
    r = await A('GET', url);
    assert.ok(r.body.pasi >= 12, `${r.body.pasi} pași`);
    assert.equal(r.body.oprire, Math.floor(r.body.pasi / 12));
    assert.deepEqual(r.body.noi, Array.from({ length: r.body.oprire }, (_, k) => k + 1));
    assert.ok(r.body.harta.opriri[1].fapt, 'oprirea atinsă are informația');
    assert.equal(r.body.pe_drum, r.body.pasi - r.body.oprire * 12);
    assert.equal((await A('POST', `${url}/vazut`, { oprire: 99 })).status, 200);
    r = await A('GET', url);
    assert.deepEqual(r.body.noi, []);
    assert.equal(r.body.vazuta, r.body.oprire, 'nu trece de oprirea atinsă');

    // nicio informație despre copii în ce trimite serverul
    const text = JSON.stringify(r.body);
    for (const c of copii) {
      assert.ok(!text.includes(c.prenume), `prenumele ${c.prenume}`);
      assert.ok(!text.includes(c.nume), `numele ${c.nume}`);
    }
    assert.ok(!/copil_id|student_id/.test(text));

    // pagina familiei: un singur rând, al grupei
    const p = await sesiune()('GET', `/api/after-school/p/${copii[0].token}`);
    assert.equal(p.status, 200);
    assert.deepEqual(Object.keys(p.body.expeditie).sort(), ['emoji', 'gata', 'harta', 'harta_emoji', 'nume', 'oprire', 'total_opriri']);
    assert.equal(p.body.expeditie.oprire, r.body.oprire);
    assert.equal(p.body.expeditie.nume, r.body.harta.opriri[r.body.oprire].nume);
    for (const c of copii.slice(1)) assert.ok(!JSON.stringify(p.body.expeditie).includes(c.prenume));
    // copilul din grupa fără hartă: nimic
    const c2 = G.adaugaCopil(g, gr2, { prenume: 'Teodosie', nume: 'Ultimul', clasa: 1 });
    assert.equal((await sesiune()('GET', `/api/after-school/p/${c2.token}`)).body.expeditie, null);

    // altă hartă: pașii rămân; de la capăt: de azi, fără pașii de dinainte
    const inainte = r.body.pasi;
    r = await ADM('PUT', url, { harta: 'lumea' });
    assert.equal(r.body.harta.id, 'lumea');
    assert.equal(r.body.pasi, inainte);
    assert.equal(r.body.harta.opriri[0].nume, 'Plecăm din România');
    r = await A('PUT', url, { harta: 'lumea', de_la_capat: true });
    assert.equal(r.body.start, azi);
    assert.equal(r.body.vazuta, 0);
    assert.ok(r.body.pasi <= 5, 'doar pașii de azi');
    // anul școlar nou: drumul pornește singur de la capăt
    run("UPDATE exp_alegere SET an = '2019-09-01', start = '2019-09-01', vazuta = 9 WHERE cheie = ?", t.cheie);
    r = await A('GET', url);
    assert.equal(r.body.start, inceput);
    assert.equal(r.body.an, inceput);

    // ---------------------------------------------------------------- școala
    const sc = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala Expediției', 'scoala')").lastInsertRowid);
    const inv = cont('inv@exp.ro', 'Ioana Învățătoare', sc, 'profesor');
    const prof = cont('prof@exp.ro', 'Paul Profesor', sc, 'profesor');
    cont('alt@exp.ro', 'Alin Altă Clasă', sc, 'profesor');
    cont('secr@exp.ro', 'Sorina Secretariat', sc, 'secretariat');
    const cls = Number(run("INSERT INTO classes (org_id, grade, letter, school_year, homeroom_user_id) VALUES (?, 2, 'A', '2026-2027', ?)", sc, inv).lastInsertRowid);
    run("INSERT INTO class_teachers (class_id, user_id, subject) VALUES (?, ?, 'engleza')", cls, prof);
    const ELEVI = ['Anastasie', 'Bonifaciu', 'Casiana', 'Dionisie', 'Eufrosina', 'Fevronia'];
    const elevi = ELEVI.map((n, i) => Number(run("INSERT INTO students (org_id, class_id, first_name, last_name, gender, username) VALUES (?, ?, ?, 'Zgripțuroiu', ?, ?)", sc, cls, n, i % 2 ? 'M' : 'F', `exp-elev-${i}`).lastInsertRowid));
    const tc = E.tintaClasa({ id: cls, org_id: sc });
    const zc = '2026-11-10'; // o marți
    const sid = Number(run("INSERT INTO game_sessions (org_id, class_id, user_id, game_id, started_at, ended_at) VALUES (?, ?, ?, 'sotron', ?, ?)", sc, cls, inv, `${zc} 09:00:00`, `${zc} 09:20:00`).lastInsertRowid);
    run('INSERT INTO game_results (session_id, student_id, correct) VALUES (?, ?, 3)', sid, elevi[0]);
    run("INSERT INTO game_sessions (org_id, class_id, user_id, game_id, started_at) VALUES (?, ?, ?, 'sotron', ?)", sc, cls, inv, '2026-11-11 09:00:00'); // neterminat, fără rezultate
    run("INSERT INTO class_lectii_predate (class_id, lectie, user_id, created_at) VALUES (?, 'cl2-adunare', ?, ?)", cls, inv, `${zc} 10:00:00`);
    // 3 din 6 elevi au lucrat în aplicație pe zc (jumătate), doar 2 pe 12.11 (nu ajunge)
    const raspuns = (s, zi) => run("INSERT INTO answers (org_id, class_id, student_id, subject, cheie, prompt, answer, correct, created_at) VALUES (?, ?, ?, 'matematica', 'k', '1+1', '2', 1, ?)", sc, cls, s, `${zi} 11:00:00`);
    elevi.slice(0, 3).forEach((s) => { raspuns(s, zc); raspuns(s, zc); });
    elevi.slice(0, 2).forEach((s) => raspuns(s, '2026-11-12'));
    // testul săptămânii: jumătatea clasei (al 3-lea elev) îl termină pe zc
    elevi.slice(0, 3).forEach((s, i) => run("INSERT INTO test_saptamana (student_id, saptamana, intrebari, corecte, terminat_la) VALUES (?, '2026-11-09', '[]', 4, ?)", s, `2026-11-${String(9 + i).padStart(2, '0')} 18:00:00`));
    zile = E.zile(tc, '2026-09-01', '2026-11-30');
    const zcz = zile.find((x) => x.zi === zc);
    assert.deepEqual(zcz.surse, ['joc', 'lectie', 'activitate'], 'pe zc: joc, lecție și jumătate din clasă în aplicație');
    assert.equal(zcz.auto, 3);
    const zt = zile.find((x) => x.zi === '2026-11-11');
    assert.deepEqual(zt.surse, ['test'], 'testul săptămânii: ziua în care l-a terminat jumătate din clasă (sesiunea neterminată nu contează)');
    assert.ok(!zile.some((x) => x.zi === '2026-11-12'), 'doi elevi din șase nu sunt jumătate din clasă');
    // plafonul: patru surse în aceeași zi → tot 3 pași
    run("INSERT INTO test_saptamana (student_id, saptamana, intrebari, terminat_la) VALUES (?, '2026-11-16', '[]', '2026-11-17 08:00:00'), (?, '2026-11-16', '[]', '2026-11-17 08:05:00'), (?, '2026-11-16', '[]', '2026-11-17 08:10:00')", elevi[3], elevi[4], elevi[5]);
    const s2 = Number(run("INSERT INTO game_sessions (org_id, class_id, user_id, game_id, started_at, ended_at) VALUES (?, ?, ?, 'sotron', '2026-11-17 09:00:00', '2026-11-17 09:10:00')", sc, cls, inv).lastInsertRowid);
    run('INSERT INTO game_results (session_id, student_id) VALUES (?, ?)', s2, elevi[1]);
    run("INSERT INTO class_lectii_predate (class_id, lectie, user_id, created_at) VALUES (?, 'cl2-scadere', ?, '2026-11-17 10:00:00')", cls, inv);
    elevi.slice(3).forEach((s) => raspuns(s, '2026-11-17'));
    const z17 = E.zile(tc, '2026-09-01', '2026-11-30').find((x) => x.zi === '2026-11-17');
    assert.equal(z17.surse.length, 4);
    assert.equal(z17.auto, 3, 'cel mult 3 pași pe zi din aplicație');
    // ziua României, nu cea UTC: o lecție predată pe 19.11 la 0:30 ora României e scrisă „2026-11-18 22:30:00” (UTC);
    // vara (UTC+3) la fel: 2 iunie 0:30 → „2026-06-01 21:30:00”
    assert.equal(E.ziRoDin('2026-11-18 22:30:00'), '2026-11-19');
    assert.equal(E.ziRoDin('2026-11-18 21:59:59'), '2026-11-18');
    assert.equal(E.ziRoDin('2026-06-01 21:30:00'), '2026-06-02');
    assert.equal(E.ziRoDin('2026-06-01 20:00'), '2026-06-01');
    assert.equal(E.ziRoDin('2026-11-18T23:10:00.000Z'), '2026-11-19');
    run("INSERT INTO class_lectii_predate (class_id, lectie, user_id, created_at) VALUES (?, 'cl2-inmultire', ?, '2026-11-18 22:30:00')", cls, inv);
    const z19 = E.zile(tc, '2026-09-01', '2026-11-30');
    assert.deepEqual(z19.find((x) => x.zi === '2026-11-19')?.surse, ['lectie'], 'lecția de la 0:30 ora României intră pe 19.11');
    assert.ok(!z19.find((x) => x.zi === '2026-11-18'), 'nu pe 18.11 (ziua UTC)');
    // la începutul intervalului: 1 septembrie la 0:30 (UTC: 31 august 21:30) intră în an
    run("INSERT INTO class_lectii_predate (class_id, lectie, user_id, created_at) VALUES (?, 'cl2-impartire', ?, '2026-08-31 21:30:00')", cls, inv);
    assert.ok(E.zile(tc, '2026-09-01', '2026-11-30').some((x) => x.zi === '2026-09-01'));
    run("DELETE FROM class_lectii_predate WHERE lectie IN ('cl2-inmultire', 'cl2-impartire')");

    const INV = await intra('inv@exp.ro');
    const PROF = await intra('prof@exp.ro');
    const ALT = await intra('alt@exp.ro');
    const SECR = await intra('secr@exp.ro');
    const cu = `/api/classes/${cls}/expeditie`;
    assert.equal((await ALT('GET', cu)).status, 403);
    assert.equal((await SECR('GET', cu)).status, 403);
    assert.equal((await PROF('GET', cu)).status, 200);
    assert.equal((await PROF('PUT', cu, { harta: 'romania' })).status, 403, 'harta o alege învățătorul clasei');
    r = await INV('PUT', cu, { harta: 'romania' });
    assert.equal(r.status, 200);
    assert.equal(r.body.reguli.surse.map((s) => s.id).join(), 'joc,lectie,activitate,test');
    assert.equal((await PROF('POST', `${cu}/pasi`, { pasi: 1, motiv: 'Dionisie a citit' })).status, 400);
    r = await PROF('POST', `${cu}/pasi`, { pasi: 1, motiv: 'Am cântat în engleză' });
    assert.equal(r.status, 201);
    const pid = r.body.zile.find((x) => x.zi === azi).manual[0].id;
    assert.equal((await ALT('DELETE', `${cu}/pasi/${pid}`)).status, 403);
    assert.equal((await INV('DELETE', `${cu}/pasi/${pid}`)).status, 200, 'învățătorul clasei poate scoate');
    const tx = JSON.stringify((await INV('GET', cu)).body);
    for (const n of [...ELEVI, 'Zgripțuroiu']) assert.ok(!tx.includes(n), `numele elevului ${n}`);
    // pagina părinților: un singur rând
    run("UPDATE students SET parent_token = 'exp-token-parinte-0123456789' WHERE id = ?", elevi[0]);
    r = await sesiune()('GET', '/api/parinte/exp-token-parinte-0123456789/expeditie');
    assert.equal(r.status, 200);
    assert.equal(r.body.expeditie.harta, 'Expediția prin România');
    assert.ok(!JSON.stringify(r.body).includes('Anastasie'));
    assert.equal((await sesiune()('GET', '/api/parinte/nu-exista-token-0123456789/expeditie')).status, 404);
  } finally {
    server.close();
  }
});

test('demo: grupa demo de after-school și trei clase demo sunt pe la mijlocul drumului, fără nume de copii', () => {
  const log = console.log;
  console.log = () => {};
  try {
    const o = require('../server/demo-after-school').refa(null);
    const gr = one("SELECT * FROM gr_grupe WHERE org_id = ? AND nume = 'Grupa CP–II'", o.id);
    let s = E.stare(E.tintaGrupa(gr));
    assert.equal(s.aleasa, true);
    if (E.inceputAn(G.azi()) <= G.ziPlus(G.azi(), -60)) assert.ok(s.oprire >= 5 && s.oprire < s.total_opriri, `oprirea ${s.oprire}`);
    assert.deepEqual(s.noi, [s.oprire].filter(Boolean), 'ultima oprire se sărbătorește la prima deschidere');
    const nume = all('SELECT prenume, nume FROM gr_copii WHERE org_id = ?', o.id).map((c) => `${c.prenume} ${c.nume}`);
    const text = JSON.stringify(s);
    assert.ok(nume.every((n) => !text.includes(n)));
    const alta = one("SELECT * FROM gr_grupe WHERE org_id = ? AND nume = 'Grupa III–IV'", o.id);
    assert.equal(E.stare(E.tintaGrupa(alta)).aleasa, false, 'a doua grupă își alege harta în prezentare');
    // refacerea demo-ului nu dublează nimic
    require('../server/demo-after-school').refa(null);
    const gr2 = one("SELECT * FROM gr_grupe WHERE org_id = ? AND nume = 'Grupa CP–II'", o.id);
    assert.equal(E.stare(E.tintaGrupa(gr2)).pasi, s.pasi);
    assert.equal(one('SELECT COUNT(*) AS n FROM exp_alegere').n >= 1, true);

    require('../server/demo-scoala').creeaza();
    const sc = require('../server/demo-scoala').scoala();
    const clase = all('SELECT * FROM classes WHERE org_id = ? ORDER BY grade', sc.id).map((c) => [c.grade, E.stare(E.tintaClasa(c))]);
    const pornite = clase.filter(([, x]) => x.aleasa);
    assert.deepEqual(pornite.map(([gr]) => gr), [1, 2, 3]);
    for (const [, x] of pornite) {
      assert.ok(x.pasi > 0 && x.oprire < x.total_opriri);
      const t = JSON.stringify(x);
      for (const e of all('SELECT first_name, last_name FROM students WHERE org_id = ?', sc.id).slice(0, 50)) assert.ok(!t.includes(`${e.first_name} ${e.last_name}`));
    }
    s = pornite[1][1];
    assert.equal(s.harta.id, 'lumea');
  } finally {
    console.log = log;
  }
});
