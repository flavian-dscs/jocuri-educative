'use strict';
// 🎒 After-school: 🚶 tura de preluare de la școli (A3), 📒 temele de la învățătoare în jurnalul temelor (A4) și
// 📈 raportul lunar pentru familie (A7). Rolurile, validarea, bifele de pe stradă, legătura făcută doar de familie (cu
// acordul ei) și desfăcută oricând, câmpurile pe care le vede after-school-ul din temele școlii, ciorna lunară din date,
// trimiterea și „✓ Am citit” pe pagina familiei.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const A = require('../server/after-school');
const T = require('../server/as-tura');
const RL = require('../server/as-raport-luna');
const Produse = require('../server/produse');

const ROOT = path.join(__dirname, '..');
const citeste = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

test('tura, temele de la învățătoare și raportul lunar: rolurile, bifele, acordul familiei, ciorna din date', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.7.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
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
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  try {
    Produse.seteaza('after_school', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Tura', 'after_school')").lastInsertRowid);
    cont('adm@tura.ro', 'Ana Administrator', org, 'director');
    cont('rec@tura.ro', 'Rita Recepție', org, 'secretariat');
    const anId = cont('an@tura.ro', 'Radu Animator', org, 'profesor');
    const an2Id = cont('an2@tura.ro', 'Dan Animator', org, 'profesor');
    cont('ct@tura.ro', 'Ina Contabil', org, 'contabilitate');
    const [adm, rec, an, an2, ct] = await Promise.all(['adm', 'rec', 'an', 'an2', 'ct'].map((x) => intra(`${x}@tura.ro`)));
    const API = `/api/after-school/${org}`;
    let r = await adm('POST', `${API}/grupe`, { nume: 'Grupa CP–II', educatoare: [anId] });
    const gid = r.body.grupa.id;
    r = await adm('POST', `${API}/grupe`, { nume: 'Grupa III–IV', educatoare: [an2Id] });
    const gid2 = r.body.grupa.id;
    const copilNou = async (g, b) => (await adm('POST', `${API}/grupe/${g}/copii`, b)).body.copil;
    const ana = await copilNou(gid, { prenume: 'Ana', nume: 'Popa', clasa: 2, scoala: 'Școala nr. 5' });
    const luca = await copilNou(gid, { prenume: 'Luca', nume: 'Rusu', clasa: 0, scoala: 'scoala nr 5' });
    const eva = await copilNou(gid2, { prenume: 'Eva', nume: 'Ene', clasa: 3, scoala: 'Școala Gimnazială „Ion Creangă”' });

    // 🏫 școlile: administratorul și recepția; animatorul nu
    assert.equal((await an('POST', `${API}/tura/scoli`, { nume: 'Școala nr. 9' })).status, 403);
    assert.equal((await rec('POST', `${API}/tura/scoli`, { nume: 'Șc' })).status, 400, 'numele prea scurt');
    r = await rec('POST', `${API}/tura/scoli/din-copii`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.noi, 2, '„Școala nr. 5” și „scoala nr 5” sunt aceeași școală');
    assert.equal(r.body.legati, 3);
    assert.equal((await rec('POST', `${API}/tura/scoli`, { nume: 'ȘCOALA NR. 5' })).status, 400, 'deja pe listă');
    const s5 = r.body.scoli.find((s) => /nr\. 5/.test(s.nume));
    const sc = r.body.scoli.find((s) => /Creangă/.test(s.nume));

    // 🕐 orele: validarea, școala obligatorie când sunt ore
    const ore = (o) => ({ 1: o, 2: o, 3: o, 4: o, 5: o });
    assert.equal((await an('PUT', `${API}/tura/orar/${ana.id}`, { scoala_id: s5.id, ore: ore('12:00') })).status, 403, 'orele le ține biroul');
    assert.equal((await rec('PUT', `${API}/tura/orar/${ana.id}`, { scoala_id: s5.id, ore: { 1: '25:00' } })).status, 400);
    assert.equal((await rec('PUT', `${API}/tura/orar/${ana.id}`, { scoala_id: s5.id, ore: { 1: '06:30' } })).status, 400, 'înainte de 07:00');
    assert.equal((await rec('PUT', `${API}/tura/orar/${ana.id}`, { scoala_id: null, ore: { 1: '12:00' } })).status, 400, 'ore fără școală');
    r = await rec('PUT', `${API}/tura/orar/${ana.id}`, { scoala_id: s5.id, ore: ore('07:00') });
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body.copil.ore, ore('07:00'));
    assert.equal(one('SELECT scoala FROM gr_copii WHERE id = ?', luca.id).scoala, 'scoala nr 5', 'textul din fișă rămâne până se salvează orele');
    assert.equal((await rec('PUT', `${API}/tura/orar/${luca.id}`, { scoala_id: s5.id, ore: { ...ore('07:00'), 3: '' } })).status, 200);
    assert.equal(one('SELECT scoala FROM gr_copii WHERE id = ?', luca.id).scoala, s5.nume, 'școala din listă trece și în fișă');
    assert.equal((await rec('PUT', `${API}/tura/orar/${eva.id}`, { scoala_id: sc.id, ore: ore('13:00') })).status, 200);
    assert.equal((await ct('GET', `${API}/tura/orar`)).status, 403);

    // 🚶 tura: o zi de școală (azi, dacă e zi de luni–vineri; altfel ziua de școală de dinainte)
    const azi = G.azi();
    let zs = azi;
    while (!T.ziSapt(zs)) zs = G.ziPlus(zs, -1);
    assert.equal((await ct('GET', `${API}/tura`)).status, 403, 'contabilitatea nu vede tura');
    r = await rec('GET', `${API}/tura?zi=${zs}`);
    assert.equal(r.status, 200, r.text);
    const r5 = r.body.runde.find((x) => x.scoala_id === s5.id);
    assert.deepEqual(r5.copii.map((c) => c.prenume).sort(), T.ziSapt(zs) === 3 ? ['Ana'] : ['Ana', 'Luca'], 'miercuri Luca nu vine');
    assert.equal(r.body.runde.length, 2);
    assert.equal((await rec('GET', `${API}/tura?zi=${G.ziPlus(azi, -9)}`)).status, 400, 'cel mult 7 zile în urmă');
    // animatorul vede rundele cu copiii grupei lui (și pe cele la care merge)
    r = await an2('GET', `${API}/tura?zi=${zs}`);
    assert.deepEqual(r.body.runde.map((x) => x.scoala_id), [sc.id]);
    assert.equal(r.body.poate.orar, false);

    // cine merge: animatorul doar „Merg eu”; recepția pe oricine
    const zm = G.ziPlus(azi, T.ziSapt(azi) ? 0 : 7 - new Date(`${azi}T12:00:00Z`).getUTCDay() + 1); // azi sau lunea care vine
    assert.equal((await an2('PUT', `${API}/tura/animator`, { zi: zm, scoala_id: s5.id, ora: '07:00', user_id: anId })).status, 403);
    r = await an2('PUT', `${API}/tura/animator`, { zi: zm, scoala_id: s5.id, ora: '07:00', user_id: an2Id });
    assert.equal(r.status, 200, r.text);
    assert.ok(r.body.runde.some((x) => x.scoala_id === s5.id && x.eu), 'acum o vede și pe cea de la Școala nr. 5');
    r = await rec('PUT', `${API}/tura/animator`, { zi: zm, scoala_id: s5.id, ora: '07:00', user_id: anId });
    assert.equal(r.body.runde.find((x) => x.scoala_id === s5.id).animator.id, anId);
    assert.equal((await rec('PUT', `${API}/tura/animator`, { zi: G.ziPlus(azi, -1), scoala_id: s5.id, ora: '07:00', user_id: anId })).status, 400, 'nu pentru o zi trecută');
    assert.equal((await an('POST', `${API}/tura/ca-saptamana-trecuta`, { zi: zm })).status, 403);
    await rec('PUT', `${API}/tura/animator`, { zi: zm, scoala_id: s5.id, ora: '07:00', user_id: null });
    assert.equal(one('SELECT COUNT(*) AS n FROM as_tura_om WHERE zi = ?', zm).n, 0);
    run("INSERT INTO as_tura_om (org_id, zi, scoala_id, ora, user_id) VALUES (?, ?, ?, '07:00', ?)", org, G.ziPlus(zm, -7), s5.id, anId);
    r = await rec('POST', `${API}/tura/ca-saptamana-trecuta`, { zi: zm });
    assert.equal(r.body.copiate, 1);
    assert.equal(one('SELECT user_id FROM as_tura_om WHERE zi = ?', zm).user_id, anId);

    // bifele: doar azi; „nu era la școală” aduce telefoanele familiei; nimic nu se bifează singur
    assert.equal(one('SELECT COUNT(*) AS n FROM as_tura_bifa').n, 0);
    run("INSERT INTO as_persoane (copil_id, nume, relatie, telefon) VALUES (?, 'Maria Popa', 'mama', '0722 111 222')", ana.id);
    assert.equal((await an('PUT', `${API}/tura/copii/${ana.id}`, { zi: G.ziPlus(azi, -1), ce: 'luat' })).status, 400);
    assert.equal((await ct('PUT', `${API}/tura/copii/${ana.id}`, { ce: 'luat' })).status, 403);
    assert.equal((await an('PUT', `${API}/tura/copii/${ana.id}`, { ce: 'altceva' })).status, 400);
    r = await an('PUT', `${API}/tura/copii/${luca.id}`, { ce: 'lipsa' });
    assert.equal(r.status, 200, r.text);
    assert.equal(one('SELECT stare FROM as_tura_bifa WHERE copil_id = ? AND zi = ?', luca.id, azi).stare, 'lipsa');
    r = await an('PUT', `${API}/tura/copii/${ana.id}`, { ce: 'lipsa' });
    if (T.ziSapt(azi)) {
      const a0 = r.body.runde.flatMap((x) => x.copii).find((c) => c.id === ana.id);
      assert.deepEqual(a0.telefoane, [{ nume: 'Maria Popa', relatie: 'mama', telefon: '0722 111 222' }]);
      assert.equal(r.body.runde.flatMap((x) => x.copii).find((c) => c.id === eva.id)?.telefoane, undefined, 'telefoanele doar la cine nu era la școală');
    }
    r = await an('PUT', `${API}/tura/copii/${ana.id}`, { ce: 'luat', la: '12:07' });
    assert.equal(one('SELECT stare, la FROM as_tura_bifa WHERE copil_id = ? AND zi = ?', ana.id, azi).la, '12:07');
    if (T.ziSapt(azi)) {
      const rd = r.body.runde.find((x) => x.scoala_id === s5.id);
      assert.equal(rd.intarzie, false, 'toți bifați (Luca: nu era la școală)');
      assert.equal(r.body.runde.find((x) => x.scoala_id === sc.id), undefined, 'runda copiilor altei grupe nu e a lui');
      const re = (await rec('GET', `${API}/tura`)).body.runde.find((x) => x.scoala_id === sc.id);
      assert.equal(re.intarzie, A.ora() > '13:00', '⏰ întârzie doar după ora rundei');
    }
    // ✓ A sosit, dintr-o atingere: doar pentru cei luați de la școală, și abia la apăsare
    assert.equal(one('SELECT COUNT(*) AS n FROM as_preluare WHERE copil_id = ? AND zi = ?', ana.id, azi).n, 0, 'sosirea nu se pune singură');
    assert.equal((await ct('POST', `${API}/tura/sosit`, { copii: [ana.id] })).status, 403);
    r = await an('POST', `${API}/tura/sosit`, { copii: [ana.id, luca.id] });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.sositi, 1, 'Luca nu a fost luat');
    assert.ok(one('SELECT sosit_la FROM as_preluare WHERE copil_id = ? AND zi = ?', ana.id, azi).sosit_la);
    assert.equal(one('SELECT prezent FROM gr_prezenta WHERE copil_id = ? AND zi = ?', ana.id, azi).prezent, 1);
    r = await an('GET', `${API}/grupe/${gid}/preluare`);
    assert.deepEqual(r.body.copii.find((c) => c.id === ana.id).tura, { stare: 'luat', la: '12:07' }, 'fila „🚪 Sosire și plecare” vede bifa turei');
    assert.equal((await an('PUT', `${API}/tura/copii/${luca.id}`, { ce: 'anuleaza' })).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM as_tura_bifa WHERE copil_id = ?', luca.id).n, 0);
    // ce a anunțat familia azi (din cererile existente)
    const tokenEva = one('SELECT token FROM gr_copii WHERE id = ?', eva.id).token;
    const tokenAna = one('SELECT token FROM gr_copii WHERE id = ?', ana.id).token;
    const p = sesiune();
    assert.equal((await p('POST', `/api/after-school/p/${tokenEva}/cereri`, { tip: 'absenta', de: azi, pana: azi, text: 'E răcită.', semnatura: 'Mama' })).status, 201);
    assert.deepEqual(T.anunt(eva.id, azi), { absent: true, anunt: ['🤒 Absent: E răcită.'] });
    // familia vede școala și orele (și bifa de azi, doar „luat”)
    r = await p('GET', `/api/after-school/p/${tokenAna}/as`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.tura.scoala, s5.nume);
    assert.deepEqual(r.body.tura.azi, { la: '12:07' });
    assert.equal((await p('GET', `/api/after-school/p/${tokenEva}/as`)).body.tura.azi, null);
    // scoaterea unei școli: copiii rămân cu orele, fără școală
    r = await rec('DELETE', `${API}/tura/scoli/${sc.id}`);
    assert.equal(r.status, 200);
    assert.equal(one('SELECT scoala_id FROM as_orar WHERE copil_id = ?', eva.id).scoala_id, null);
    assert.equal(one('SELECT z1 FROM as_orar WHERE copil_id = ?', eva.id).z1, '13:00');

    // 📒 temele de la învățătoare: școala, clasa, elevul cu linkul paginii de părinți, temele
    const scoala = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala nr. 5', 'scoala')").lastInsertRowid);
    const inv = cont('inv@scoala5.ro', 'Ioana Învățătoare', scoala, 'profesor');
    const cls = Number(run("INSERT INTO classes (org_id, grade, letter, school_year, homeroom_user_id) VALUES (?, 2, 'B', '2026-2027', ?)", scoala, inv).lastInsertRowid);
    const alta = Number(run("INSERT INTO classes (org_id, grade, letter, school_year) VALUES (?, 2, 'C', '2026-2027')", scoala).lastInsertRowid);
    const elev = Number(run("INSERT INTO students (org_id, class_id, first_name, last_name, gender, username, parent_token) VALUES (?, ?, 'Ana', 'Popa', 'F', 'ana.popa.t', 'TokenParinteAnaPopa1234567')", scoala, cls).lastInsertRowid);
    const coleg = Number(run("INSERT INTO students (org_id, class_id, first_name, last_name, gender, username) VALUES (?, ?, 'Bogdan', 'Ion', 'M', 'bogdan.ion.t')", scoala, cls).lastInsertRowid);
    const tema = (title, o = {}) => Number(run(`INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, due_on, kind, active, only_students, created_at)
      VALUES (?, ?, ?, ?, ?, 2, ?, ?, ?, ?, ?, ?, ?)`, scoala, o.cls || cls, inv, `C${Math.random().toString(36).slice(2, 8)}`, title, JSON.stringify(o.lessons || []), JSON.stringify(o.subjects || ['matematica']),
    o.due === undefined ? G.ziPlus(azi, 2) : o.due, o.kind || 'tema', o.active ?? 1, JSON.stringify(o.only || []), o.creata || `${azi} 08:00:00`).lastInsertRowid);
    const h1 = tema('Adunarea până la 100');
    run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct, attempts) VALUES (?, ?, 7, 10, 7, 1)', h1, elev);
    tema('Bilet de ieșire', { kind: 'bilet' });
    tema('Tema altei clase', { cls: alta });
    tema('Tema închisă', { active: 0 });
    tema('Tema doar pentru Bogdan', { only: [coleg] });
    tema('Tema veche', { due: G.ziPlus(azi, -3), creata: `${G.ziPlus(azi, -10)} 08:00:00` });
    tema('Lectura fără termen', { due: null, subjects: ['romana'] });

    r = await an('GET', `${API}/grupe/${gid}/teme`);
    assert.equal(r.body.copii.find((c) => c.id === ana.id).de_la_scoala, undefined, 'fără legătură, after-school-ul nu vede nimic');
    r = await p('GET', `/api/after-school/p/${tokenAna}/as`);
    assert.deepEqual(r.body.scoala, { legat: false });
    assert.equal((await p('POST', `/api/after-school/p/${tokenAna}/scoala`, { link: 'https://x.ro/parinte/nuexista12345678901234', doar_verifica: true })).status, 404);
    r = await p('POST', `/api/after-school/p/${tokenAna}/scoala`, { link: `${root}/parinte/TokenParinteAnaPopa1234567`, doar_verifica: true });
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body.elev, { prenume: 'Ana', initiala: 'P', clasa: 'clasa a II-a B', scoala: 'Școala nr. 5' }, 'doar prenumele, inițiala, clasa și școala');
    assert.equal(one('SELECT COUNT(*) AS n FROM as_scoala_legatura').n, 0, 'verificarea nu leagă');
    assert.equal((await p('POST', `/api/after-school/p/${tokenAna}/scoala`, { link: `${root}/parinte/TokenParinteAnaPopa1234567` })).status, 400, 'fără acord, nu se leagă');
    assert.equal((await an('POST', `/api/after-school/p/${tokenAna}/scoala`, { link: 'x' })).status, 404, 'personalul nu are rută de legare (doar familia, cu linkul ei)');
    r = await p('POST', `/api/after-school/p/${tokenAna}/scoala`, { link: `${root}/parinte/TokenParinteAnaPopa1234567`, acord: true });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.scoala.legat, true);
    r = await an('GET', `${API}/grupe/${gid}/teme`);
    const lista = r.body.copii.find((c) => c.id === ana.id).de_la_scoala;
    assert.deepEqual(lista.map((x) => x.titlu).sort(), ['Adunarea până la 100', 'Lectura fără termen']);
    for (const x of lista) assert.deepEqual(Object.keys(x).sort(), ['data', 'lectii', 'materie_as', 'materii', 'termen', 'titlu'], 'doar câmpurile permise');
    assert.ok(!/correct|best_|"code"|calificativ|nota/i.test(JSON.stringify(lista)), 'fără rezultate, coduri sau calificative');
    assert.equal(lista.find((x) => x.titlu === 'Lectura fără termen').materie_as, 'romana');
    assert.equal(r.body.copii.find((c) => c.id === luca.id).de_la_scoala, undefined);
    // școala nu vede nimic din after-school (nicio rută a școlii nu citește legătura)
    for (const f of fs.readdirSync(path.join(ROOT, 'server/routes'))) if (f !== 'as-centru.js') assert.ok(!/as_scoala_legatura|as-scoala/.test(citeste(`server/routes/${f}`)), f);
    r = await p('DELETE', `/api/after-school/p/${tokenAna}/scoala`);
    assert.deepEqual(r.body.scoala, { legat: false });
    r = await an('GET', `${API}/grupe/${gid}/teme`);
    assert.equal(r.body.copii.find((c) => c.id === ana.id).de_la_scoala, undefined, 'după desfacere, nimic');

    // 📈 raportul lunar: ciorna din date, fără note și fără comparații
    const luna = RL.lunaValida(G.ziPlus(`${azi.slice(0, 7)}-01`, -1).slice(0, 7));
    const zile = [];
    for (let d = `${luna}-01`; d.startsWith(luna) && zile.length < 3; d = G.ziPlus(d, 1)) if (T.ziSapt(d)) zile.push(d);
    for (const d of zile) {
      run('INSERT INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 1)', ana.id, d);
      run("INSERT INTO as_teme (copil_id, zi, materie, stare, ajutor) VALUES (?, ?, 'matematica', 'gata', '')", ana.id, d);
    }
    run("INSERT INTO as_teme (copil_id, zi, materie, stare, ajutor) VALUES (?, ?, 'romana', 'acasa', 'mult')", ana.id, zile[0]);
    run("INSERT INTO gr_seara_grupa (grupa_id, zi, tema) VALUES (?, ?, 'Atelier de origami')", gid, zile[1]);
    run('INSERT INTO as_joc_runde (grupa_id, zi, runde) VALUES (?, ?, 2)', gid, zile[2]);
    r = await an('GET', `${API}/grupe/${gid}/lunar?luna=${luna}`);
    assert.equal(r.status, 200, r.text);
    const ca = r.body.copii.find((c) => c.id === ana.id);
    assert.equal(ca.zile, 3);
    assert.equal(ca.stare, 'ciorna');
    assert.match(ca.ciorna, /a fost la after-school 3 zile/);
    assert.match(ca.ciorna, /la 4 teme/);
    assert.match(ca.ciorna, /3 au fost gata aici și una a rămas pentru acasă/);
    assert.match(ca.ciorna, /La 3 a lucrat fără ajutor, la una de mai mult ajutor/);
    assert.match(ca.ciorna, /atelier de origami/);
    assert.match(ca.ciorna, /de 2 ori jocul de după teme/);
    assert.ok(!/\bnot[aăe]\b|calificativ|clasament|primul|cel mai bun|decât colegii/i.test(ca.ciorna), 'fără note și fără comparații');
    assert.equal(r.body.copii.find((c) => c.id === luca.id).zile, 0);
    const viitoare = new Date(Date.UTC(Number(azi.slice(0, 4)), Number(azi.slice(5, 7)), 15)).toISOString().slice(0, 7);
    assert.equal((await an('GET', `${API}/grupe/${gid}/lunar?luna=${viitoare}`)).status, 400, 'nu pentru o lună viitoare');
    assert.equal((await an2('PUT', `${API}/grupe/${gid}/lunar/${ana.id}`, { luna, text: 'x' })).status, 403, 'alt animator');
    assert.equal((await rec('PUT', `${API}/grupe/${gid}/lunar/${ana.id}`, { luna, text: 'x' })).status, 403, 'recepția nu scrie raportul');
    assert.equal((await an('PUT', `${API}/grupe/${gid}/lunar/${ana.id}`, { luna, text: '  ' })).status, 400, 'gol');
    r = await an('PUT', `${API}/grupe/${gid}/lunar/${ana.id}`, { luna, text: `${ca.ciorna}\nAm schimbat un rând.`, nota: 'Lucrăm la citire.' });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.copil.stare, 'salvat');
    r = await p('GET', `/api/after-school/p/${tokenAna}/as`);
    assert.deepEqual(r.body.lunar, [], 'familia nu vede nimic până la trimitere');
    r = await an('PUT', `${API}/grupe/${gid}/lunar/${ana.id}`, { luna, text: `${ca.ciorna}\nAm schimbat un rând.`, nota: 'Lucrăm la citire.', trimite: true });
    assert.equal(r.body.copil.stare, 'trimis');
    r = await p('GET', `/api/after-school/p/${tokenAna}/as`);
    assert.equal(r.body.lunar.length, 1);
    assert.match(r.body.lunar[0].text, /Am schimbat un rând/);
    assert.equal(r.body.lunar[0].nota, 'Lucrăm la citire.');
    assert.equal(r.body.lunar[0].citit, false);
    assert.equal((await p('POST', `/api/after-school/p/${tokenEva}/lunar/${r.body.lunar[0].id}/citit`)).status, 404, 'alt copil');
    r = await p('POST', `/api/after-school/p/${tokenAna}/lunar/${r.body.lunar[0].id}/citit`);
    assert.equal(r.body.lunar[0].citit, true);
    assert.equal((await an('GET', `${API}/grupe/${gid}/lunar?luna=${luna}`)).body.copii.find((c) => c.id === ana.id).citit, true);
    // schimbat după trimitere: familia vede tot textul trimis
    await an('PUT', `${API}/grupe/${gid}/lunar/${ana.id}`, { luna, text: 'Alt text', nota: '' });
    assert.equal((await an('GET', `${API}/grupe/${gid}/lunar?luna=${luna}`)).body.copii.find((c) => c.id === ana.id).stare, 'schimbat');
    assert.match((await p('GET', `/api/after-school/p/${tokenAna}/as`)).body.lunar[0].text, /Am schimbat un rând/);
    // 📤 Trimite tuturor: doar copiii care au venit în luna aceea (Luca nu)
    run('INSERT INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 0)', luca.id, zile[0]);
    r = await an('POST', `${API}/grupe/${gid}/lunar/trimite`, { luna });
    assert.equal(r.body.trimise, 1);
    assert.equal(one('SELECT COUNT(*) AS n FROM as_raport_luna WHERE copil_id = ?', luca.id).n, 0);
    assert.equal((await p('GET', `/api/after-school/p/${tokenAna}/as`)).body.lunar[0].text, 'Alt text');
    // 🎲 runda jocului: doar câte runde, pe grupă și zi
    assert.equal((await ct('POST', `${API}/grupe/${gid}/joc/runda`)).status, 403);
    await an('POST', `${API}/grupe/${gid}/joc/runda`);
    await an('POST', `${API}/grupe/${gid}/joc/runda`);
    assert.deepEqual(all('SELECT * FROM as_joc_runde WHERE grupa_id = ? AND zi = ?', gid, azi).map((x) => ({ ...x })), [{ grupa_id: gid, zi: azi, runde: 2 }]);

    // grădinița nu are aceste rute
    const gr = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 1', 'gradinita')").lastInsertRowid);
    cont('dir@gr1.ro', 'Dana Director', gr, 'director');
    Produse.seteaza('gradinita', true);
    const dir = await intra('dir@gr1.ro');
    assert.equal((await dir('GET', `/api/gradinita/${gr}/tura`)).status, 404);
  } finally {
    Produse.seteaza('after_school', false);
    server.close();
  }
});

test('demo: școlile cu ore, runda de azi, rapoartele lunii trecute', async () => {
  ensureSuperadmin();
  const admin = one('SELECT * FROM users WHERE is_superadmin = 1 LIMIT 1');
  const org = require('../server/demo-after-school').refa(admin);
  assert.equal(T.scoli(org.id).length, 2);
  assert.ok(one('SELECT COUNT(*) AS n FROM as_orar o JOIN gr_copii c ON c.id = o.copil_id WHERE c.org_id = ? AND o.scoala_id IS NOT NULL AND o.z1 IS NOT NULL', org.id).n >= 20);
  if (T.ziSapt(G.azi())) {
    assert.ok(one('SELECT COUNT(*) AS n FROM as_tura_om WHERE org_id = ? AND zi = ?', org.id, G.azi()).n >= 2, 'cine merge azi');
    // bifa „lipsă” e pe la prânz: dimineața (fără bife „din viitor”) și în zilele libere nu apare
    const DA = require('../server/demo-after-school');
    const liber = DA.zileLibereAn(G.azi()).some(([z]) => z === G.azi());
    const ora = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    const n = one("SELECT COUNT(*) AS n FROM as_tura_bifa b JOIN gr_copii c ON c.id = b.copil_id WHERE c.org_id = ? AND b.stare = 'lipsa'", org.id).n;
    if (!liber && ora >= '13:30') assert.equal(n, 1);
    else assert.ok(n <= 1);
  }
  assert.equal(one('SELECT COUNT(*) AS n FROM as_raport_luna r JOIN gr_copii c ON c.id = r.copil_id WHERE c.org_id = ? AND r.trimis_la IS NOT NULL', org.id).n, 4);
  require('../server/demo-after-school').refa(admin);
  assert.equal(T.scoli(org.id).length, 2, 'se reface fără dubluri');
});

test('fără sedilă și fără AI în fișierele noi; manualul are articolele', () => {
  const noi = ['server/as-tura.js', 'server/as-scoala.js', 'server/as-raport-luna.js', 'server/routes/as-centru.js', 'public/js/centru/as-tura.js', 'public/js/centru/parinte-as.js', 'public/js/manual/art-after-school.js'];
  for (const f of noi) assert.ok(!/[şţŞŢ]/.test(citeste(f)), `${f}: ș și ț cu virgulă`);
  for (const f of noi.slice(0, 3)) assert.ok(!/ai-centre|anthropic/i.test(citeste(f)), `${f}: fără AI`);
  const art = citeste('public/js/manual/art-after-school.js');
  for (const id of ['after-school-tura', 'after-school-orele-scoli', 'after-school-teme-invatatoare', 'after-school-raport-lunar']) assert.ok(art.includes(`id: '${id}'`), id);
});
