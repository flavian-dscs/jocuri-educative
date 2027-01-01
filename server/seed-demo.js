'use strict';
// Creează o școală demo cu director, profesori, clase, elevi și câteva jocuri jucate.
// Rulare: npm run seed:demo
const { one, all, run, tx } = require('./db');
const { hashPassword } = require('./auth');
const { makeStudentUsername, duelReward, currentSchoolYear } = require('./domain');

const PASSWORD = process.env.DEMO_PASSWORD || 'demo1234';

const DEMO_NAME = 'Școala Gimnazială Demo';

const FIRST_F = ['Ana', 'Maria', 'Ioana', 'Elena', 'Sofia', 'Daria', 'Bianca', 'Alexia', 'Irina', 'Teodora', 'Ilinca', 'Raluca'];
const FIRST_M = ['Andrei', 'Matei', 'David', 'Luca', 'Ștefan', 'Mihai', 'Rareș', 'Tudor', 'Vlad', 'Alexandru', 'Radu', 'Eric'];
const LAST = ['Popescu', 'Ionescu', 'Popa', 'Dumitru', 'Stan', 'Stoica', 'Gheorghe', 'Rusu', 'Munteanu', 'Matei', 'Constantin', 'Marin', 'Tudor', 'Dobre', 'Barbu', 'Nistor'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

/** Creează școala demo, dacă nu există deja. Returnează true dacă a creat-o acum. */
// Câte un învățător pentru fiecare clasă de la pregătitoare la a IV-a, ca să se poată încerca întrebările fiecărei clase.
// (Clasa a II-a A o are deja pe Carmen Dobre, invatatoare@scoala-demo.ro.)
const INVATATORI = [
  [0, 'A', 'Ioana Marin', 'invatator0@scoala-demo.ro'],
  [1, 'A', 'Ana Popa', 'invatator1@scoala-demo.ro'],
  [3, 'B', 'Dan Stoica', 'invatator3@scoala-demo.ro'],
  [4, 'A', 'Laura Ene', 'invatator4@scoala-demo.ro'],
];

/** Adaugă în școala demo (și într-una creată mai demult) învățătorii și clasele care lipsesc. */
function completeazaDemo() {
  const org = one('SELECT id FROM organizations WHERE name = ?', DEMO_NAME)?.id;
  if (!org) return;
  const year = currentSchoolYear();
  tx(() => {
    for (const [grade, letter, name, email] of INVATATORI) {
      if (one('SELECT 1 AS x FROM users WHERE email = ?', email)) continue;
      const uid = Number(run('INSERT INTO users (email, name, password_hash, must_change_password) VALUES (?, ?, ?, 0)', email, name, hashPassword(PASSWORD)).lastInsertRowid);
      run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", org, uid);
      let cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = ? AND homeroom_user_id IS NULL ORDER BY id LIMIT 1', org, grade)?.id;
      if (cls) run('UPDATE classes SET homeroom_user_id = ? WHERE id = ?', uid, cls);
      else cls = Number(run('INSERT INTO classes (org_id, grade, letter, school_year, homeroom_user_id) VALUES (?, ?, ?, ?, ?)', org, grade, letter, year, uid).lastInsertRowid);
      if (!one('SELECT 1 AS x FROM students WHERE class_id = ? AND active = 1', cls)) {
        for (let i = 0; i < 12; i++) {
          const g = i % 2 ? 'M' : 'F';
          const first = pick(g === 'F' ? FIRST_F : FIRST_M);
          const last = pick(LAST);
          run('INSERT INTO students (org_id, class_id, first_name, last_name, gender, username, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)', org, cls, first, last, g, makeStudentUsername(first, last), uid);
        }
      }
    }
  });
}

// ---------- Contabilitatea și biroul: aceleași date în școala demo și ca „date de exemplu” într-o școală adevărată ----------
// Fiecare funcție „…Pentru(c)” primește contextul `c`: școala (org), conturile în numele cărora apar pașii (dir, cont,
// sec) și dacă sunt date de exemplu (exemplu: true). Pentru o școală adevărată (server/date-exemplu.js) textele scriu
// „exemplu” în loc de „demo” (furnizori, facturi, coduri EXEMPLU-…), nu se schimbă nimic din ce are școala (setări,
// pontaj, echipa PRIMII, documentele proiectului) și un modul în care școala are deja date proprii se sare; modulele
// legate de dosarele ALOP sau de orele PCO lucrează doar pe cele puse acum (c.alop, c.pco, c.opme).
// Pentru școala demo comportamentul e cel de dinainte.

/** Textele demo, pentru o școală adevărată: „DEMO” → „EXEMPLU”, „Demo” → „Exemplu”, „(demo)” → „(exemplu)”. */
const textExemplu = (s) => String(s).replace(/DEMO/g, 'EXEMPLU').replace(/Demo/g, 'Exemplu').replace(/demo/g, 'exemplu');
const faraSchimbare = (s) => s;
const idDupaEmail = (email) => one('SELECT id FROM users WHERE email = ?', email)?.id;
/** Contextul școlii demo (conturile după email). */
function ctxDemo() {
  const org = one('SELECT id FROM organizations WHERE name = ?', DEMO_NAME)?.id;
  if (!org) return null;
  return { org, dir: idDupaEmail('director@scoala-demo.ro'), cont: idDupaEmail('contabil@scoala-demo.ro'), sec: idDupaEmail('secretariat@scoala-demo.ro'), exemplu: false, t: faraSchimbare };
}
/** Un cadru didactic asociat inventat, pentru o școală adevărată fără destui profesori în listă („Profesor Exemplu 1”…). */
function profesorExemplu(c, functie = 'Profesor') {
  c.nrExemplu = (c.nrExemplu || 0) + 1;
  const cheie = `e:${Number(run('INSERT INTO pco_externi (org_id, nume, functie) VALUES (?, ?, ?)', c.org, `Profesor Exemplu ${c.nrExemplu}`, functie).lastInsertRowid)}`;
  c.cuSalariu.add(cheie);
  return cheie;
}
const lunaTrecuta = (acum) => new Date(Date.UTC(Number(acum.slice(0, 4)), Number(acum.slice(5, 7)) - 2, 1)).toISOString().slice(0, 7);

/**
 * Plata cu ora (și pontajul, doar în demo): luna trecută aprobată, luna aceasta în lucru (două luni trimise).
 * `faOre(c)` dă { ore: [[persoana, clasa, disciplina, motiv, colegul suplinit, ore pe zi, din câte în câte zile]], trimise, pontaj }.
 */
function birouPentru(c, faOre) {
  require('./routes/pco'); // tabelele PCO
  require('./routes/pontaj'); // tabela pontajului
  if (one('SELECT 1 AS x FROM pco_ore WHERE org_id = ?', c.org)) return;
  tx(() => {
    const { ore, trimise, pontaj = [] } = faOre(c);
    // zilele lucrătoare dintr-o lună, până azi
    const azi = new Date().toISOString().slice(0, 10);
    const zile = (luna) => {
      const z = [];
      for (let d = new Date(`${luna}-01T12:00:00Z`); d.toISOString().slice(0, 7) === luna; d.setUTCDate(d.getUTCDate() + 1)) {
        const s = d.toISOString().slice(0, 10);
        if (d.getUTCDay() % 6 && s <= azi) z.push(s);
      }
      return z;
    };
    const acum = azi.slice(0, 7);
    const trecuta = lunaTrecuta(acum);
    const nota = c.exemplu ? 'Oră de exemplu (date de probă)' : '';
    for (const luna of [trecuta, acum]) {
      const z = zile(luna);
      for (const [pers, clasa, disc, motiv, inloc, n, pas] of ore) {
        for (let i = 1; i < z.length; i += pas) {
          run('INSERT INTO pco_ore (org_id, persoana, zi, ore, clasa, disciplina, motiv, inlocuit, nota, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', c.org, pers, z[i], n, clasa, disc, motiv, inloc, nota, c.dir);
        }
        if (luna === trecuta) run("INSERT OR IGNORE INTO pco_luni (org_id, persoana, luna, stare, trimisa_la, aprobata_de, aprobata_la) VALUES (?, ?, ?, 'aprobata', datetime('now'), ?, datetime('now'))", c.org, pers, luna, c.dir);
      }
      // luna aceasta: două luni trimise, restul în lucru
      if (luna === acum) for (const pers of trimise) run("INSERT OR IGNORE INTO pco_luni (org_id, persoana, luna, stare, trimisa_la) VALUES (?, ?, ?, 'trimisa', datetime('now'))", c.org, pers, luna);
      for (const [uid, act, h, pas] of pontaj) {
        for (let i = 0; i < z.length; i += pas) run('INSERT INTO pontaj (org_id, user_id, zi, ore, activitate) VALUES (?, ?, ?, ?, ?)', c.org, uid, z[i], h, act);
      }
    }
    c.pco = true;
  });
}

/**
 * Biroul școlii în demo: conturile de secretariat și contabilitate, plus ore plătite cu ora și pontaj, cu date inventate
 * (luna trecută aprobată, luna aceasta în lucru), ca să se poată arăta fluxul unui contabil.
 */
function completeazaBirouDemo() {
  const org = one('SELECT id FROM organizations WHERE name = ?', DEMO_NAME)?.id;
  if (!org) return;
  const id = idDupaEmail;
  tx(() => {
    for (const [name, email, role] of [['Gabriela Ionescu', 'secretariat@scoala-demo.ro', 'secretariat'], ['Florin Matei', 'contabil@scoala-demo.ro', 'contabilitate']]) {
      if (id(email)) continue;
      const uid = Number(run('INSERT INTO users (email, name, password_hash, must_change_password) VALUES (?, ?, ?, 0)', email, name, hashPassword(PASSWORD)).lastInsertRowid);
      run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, uid, role);
    }
    birouPentru(ctxDemo(), (c) => {
      const extern = `e:${Number(run("INSERT INTO pco_externi (org_id, nume, functie) VALUES (?, 'Victor Neagu', 'Profesor de limba engleză (asociat)')", c.org).lastInsertRowid)}`;
      const p = (email) => `u:${id(email)}`;
      const ore = [
        [p('profesor@scoala-demo.ro'), 'Clasa a VI-a B', 'Limba engleză', 'post_vacant', '', 2, 3],
        [p('diriginte@scoala-demo.ro'), 'Clasa a III-a B', 'Matematică', 'suplinire', 'Dan Stoica', 1, 5],
        [extern, 'Clasa a IV-a A', 'Limba engleză', 'asociat', '', 2, 4],
        [p('invatator1@scoala-demo.ro'), 'Clasa a II-a A', 'Comunicare în limba română', 'suplinire', 'Carmen Dobre', 4, 9],
      ];
      return {
        ore,
        trimise: [ore[0][0], extern],
        pontaj: [[id('secretariat@scoala-demo.ro'), 'Dosarele grupului-țintă PRIMII', 2, 2], [id('contabil@scoala-demo.ro'), 'Evidența financiară a proiectului PRIMII', 3, 3]],
      };
    });
  });
}

/**
 * Plata cu ora într-o școală adevărată: primii trei profesori din lista școlii (sau „Profesor Exemplu 1…3”, dacă nu are)
 * și un cadru didactic asociat inventat; fără pontaj (acela e al fiecărui om, nu-l completăm noi).
 */
function oreExemplu(c) {
  const prof = all(
    "SELECT u.id FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 AND m.role = 'profesor' ORDER BY u.name LIMIT 3",
    c.org,
  ).map((u) => `u:${u.id}`);
  while (prof.length < 3) prof.push(profesorExemplu(c));
  const asociat = `e:${Number(run("INSERT INTO pco_externi (org_id, nume, functie) VALUES (?, 'Profesor Asociat Exemplu', 'Profesor de limba engleză (asociat, exemplu)')", c.org).lastInsertRowid)}`;
  return {
    ore: [
      [prof[0], 'Clasa a VI-a B', 'Limba engleză', 'post_vacant', '', 2, 3],
      [prof[1], 'Clasa a III-a B', 'Matematică', 'suplinire', 'Un coleg absent (exemplu)', 1, 5],
      [asociat, 'Clasa a IV-a A', 'Limba engleză', 'asociat', '', 2, 4],
      [prof[2], 'Clasa a II-a A', 'Comunicare în limba română', 'suplinire', 'Un coleg absent (exemplu)', 4, 9],
    ],
    trimise: [prof[0], asociat],
  };
}

/**
 * ALOP + CFP: dosare de cheltuieli inventate (furnizori fictivi), în toate stările fluxului, cu pașii, vizele CFP
 * (și un refuz) și unul care stă de o săptămână, ca să se vadă alerta.
 */
function alopPentru(c) {
  require('./routes/alop'); // tabelele ALOP și CFP
  require('./routes/cab'); // coloanele CAB (la dosarele PRIMII plătite)
  if (one('SELECT 1 AS x FROM alop_dosare WHERE org_id = ?', c.org)) return;
  const { org, dir, cont, t } = c;
  if (!cont) return;
  const an = new Date().getFullYear();
  const zi = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 19).replace('T', ' ');
  // la o școală adevărată: obiectul, factura și OP-ul scriu „(exemplu)”
  const ex = (s) => (c.exemplu && s && !/exemplu/i.test(t(s)) ? `${t(s)} (exemplu)` : t(s));
  let nrViza = 0;
  tx(() => {
    // cine dă viza CFP e o setare a școlii: o punem doar în demo
    if (!c.exemplu) run('INSERT OR IGNORE INTO contab_setari (org_id, cfp_user_id) VALUES (?, ?)', org, cont);
    const dosare = [
      // [obiect, beneficiar, sursa, articol, suma în lei, până unde a ajuns, document, OP, zile de la început]
      ['Energie electrică, noiembrie', 'Furnizor Energie Demo SA', 'buget_local', '20.01.03 Încălzit, iluminat și forță motrică', 3840.5, 'platit', 'Factura nr. 88123 din 05.12', 'OP nr. 211 din 12.12', 25],
      ['Apă și canalizare, noiembrie', 'Apa Demo SA', 'buget_local', '20.01.04 Apă, canal și salubritate', 920, 'platit', 'Factura nr. 4410 din 04.12', 'OP nr. 212 din 12.12', 24],
      ['Hârtie și toner pentru secretariat', 'Papetăria Exemplu SRL', 'buget_local', '20.01.01 Furnituri de birou', 1250, 'ordonantat', 'Factura nr. 3321 din 15.12', '', 14],
      ['Materiale de curățenie, trimestrul I', 'Curățenie Demo SRL', 'buget_local', '20.01.02 Materiale pentru curățenie', 2100, 'ordonantare', 'Factura nr. 77 din 18.12', '', 12],
      ['Cărți pentru biblioteca școlii', 'Editura Exemplu SRL', 'venituri_proprii', '20.11 Cărți, publicații și materiale documentare', 1680, 'lichidat', 'Factura nr. 1502 din 19.12', '', 10],
      ['Abonament internet, ianuarie', 'Internet Demo SRL', 'buget_local', '20.01.08 Poștă, telecomunicații, internet', 450, 'angajat', '', '', 8],
      ['Materiale didactice PRIMII (jocuri de citire)', 'Didactica Exemplu SRL', 'fonduri_externe', '20.01.09 Materiale și prestări de servicii cu caracter funcțional', 5400, 'viza_angajament', '', '', 7],
      ['Reparația robinetelor de la grupul sanitar', 'Instalații Demo SRL', 'buget_local', '20.02 Reparații curente', 980, 'propunere', '', '', 2],
      // două cheltuieli PRIMII plătite (în luni diferite), ca să aibă ce arăta 📊 Rapoarte, pe proiect
      ['Rechizite pentru elevii din grupul-țintă PRIMII', 'Papetăria Exemplu SRL', 'fonduri_externe', '20.01.09 Materiale și prestări de servicii cu caracter funcțional', 2350, 'platit', 'Factura nr. 3102 (demo)', 'OP nr. 198 (demo)', 45, 'primii'],
      ['Gustări pentru „Școala după Școală” PRIMII', 'Catering Demo SRL', 'fonduri_externe', '20.01.09 Materiale și prestări de servicii cu caracter funcțional', 3120, 'platit', 'Factura nr. 515 (demo)', 'OP nr. 214 (demo)', 14, 'primii'],
    ];
    const ORDINE = ['propunere', 'viza_angajament', 'angajat', 'lichidat', 'ordonantare', 'viza_ordonantare', 'ordonantat', 'platit'];
    dosare.forEach(([obiectDemo, beneficiarDemo, sursa, articol, sumaLei, stare, documentDemo, opDemo, z, proiect = /PRIMII/.test(obiectDemo) ? 'primii' : ''], i) => {
      const [obiect, beneficiar, document, op] = [ex(obiectDemo), t(beneficiarDemo), ex(documentDemo), ex(opDemo)];
      const suma = Math.round(sumaLei * 100);
      const ajuns = ORDINE.indexOf(stare);
      const lichidat = ajuns >= 3 ? suma : null;
      const dosarId = Number(run(
        `INSERT INTO alop_dosare (org_id, an, nr, obiect, beneficiar, cui, sursa, articol, suma, stare, lichidat, document, op, created_by, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, '', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        org, an, i + 1, obiect, beneficiar, sursa, articol, suma, stare, lichidat, document, op, cont, zi(z), zi(Math.max(z - ajuns * 2, 0)),
      ).lastInsertRowid);
      if (proiect) run('UPDATE alop_dosare SET proiect = ? WHERE id = ?', proiect, dosarId);
      // cele PRIMII plătite au și datele din CAB (inventate), ca să nu apară la „De făcut în CAB”
      if (proiect && stare === 'platit') run('UPDATE alop_dosare SET cab_cod = ?, cab_indicator = ?, cab_data = ?, cab_receptie = ? WHERE id = ?', t(`DEMO-ANG-PRIMII-${i + 1}`), t('DEMO-PRIMII'), zi(z - 2).slice(0, 10), zi(z - 4).slice(0, 10), dosarId);
      const pas = (p, detalii, cine, n) => run('INSERT INTO alop_pasi (dosar_id, pas, detalii, user_id, created_at) VALUES (?, ?, ?, ?, ?)', dosarId, p, detalii, cine, zi(n));
      const viza = (doc, s, n, rezultat = 'viza', motiv = '') => {
        nrViza += 1; // număr provizoriu; la final vizele se numerotează în ordinea datelor
        run('INSERT INTO cfp_vize (org_id, an, nr, dosar_id, document, suma, rezultat, motiv, user_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', org, an, -nrViza, dosarId, doc, s, rezultat, motiv, cont, zi(n));
        return `#V${nrViza}#`;
      };
      const lei = (b) => (b / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2 });
      pas('propunere', `${lei(suma)} lei · ${articol}`, cont, z);
      if (i === 3) {
        // la materialele de curățenie: un refuz de viză (lipsea referatul), corectat și vizat apoi
        pas('refuz_angajament', `Refuz de viză nr. ${viza('angajament', suma, z - 1, 'refuz', 'Lipsește referatul de necesitate semnat.')}: Lipsește referatul de necesitate semnat.`, cont, z - 1);
        pas('corectura', `${lei(suma)} lei · ${articol} · s-a atașat referatul`, cont, z - 1);
      }
      if (ajuns >= 1) pas('viza_angajament', `Viza CFP nr. ${viza('angajament', suma, z - 1)}`, cont, z - 1);
      if (ajuns >= 2) pas('aprobare_angajament', 'Angajamentul a fost aprobat', dir, z - 2);
      if (ajuns >= 3) pas('lichidare', `${document} · ${lei(lichidat)} lei · bun de plată`, cont, z - 4);
      if (ajuns >= 4) pas('ordonantare', `Ordonanțare de plată · ${lei(lichidat)} lei`, cont, z - 5);
      if (ajuns >= 5) pas('viza_ordonantare', `Viza CFP nr. ${viza('ordonantare', lichidat, z - 5)}`, cont, z - 5);
      if (ajuns >= 6) pas('aprobare_ordonantare', 'Ordonanțarea a fost aprobată', dir, z - 6);
      if (ajuns >= 7) pas('plata', `${op} · ${lei(lichidat)} lei`, cont, z - 7);
    });
    // vizele puse acum (cu număr provizoriu negativ) primesc numerele în ordinea datelor
    all('SELECT id, nr FROM cfp_vize WHERE org_id = ? AND nr < 0 ORDER BY created_at, id', org).forEach((v, i) => {
      run('UPDATE cfp_vize SET nr = ? WHERE id = ?', i + 1, v.id);
      run("UPDATE alop_pasi SET detalii = replace(detalii, ?, ?) WHERE dosar_id IN (SELECT id FROM alop_dosare WHERE org_id = ?)", `#V${-v.nr}#`, String(i + 1), org);
    });
    c.alop = true;
  });
}
function completeazaAlopDemo() {
  const c = ctxDemo();
  if (c) alopPentru(c);
}

/** Bugetul și CAB: credite pe articolele dosarelor ALOP, o rectificare și coduri de angajament inventate (DEMO-… / EXEMPLU-…). */
function cabPentru(c) {
  require('./routes/cab'); // tabelele bugetului și coloanele CAB
  if (one('SELECT 1 AS x FROM buget_credite WHERE org_id = ?', c.org)) return;
  const { org, cont, t } = c;
  if (!cont) return;
  const an = new Date().getFullYear();
  const credite = [
    ['buget_local', '20.01.03 Încălzit, iluminat și forță motrică', 45000, 40000],
    ['buget_local', '20.01.04 Apă, canal și salubritate', 12000],
    ['buget_local', '20.01.01 Furnituri de birou', 6000],
    ['buget_local', '20.01.02 Materiale pentru curățenie', 8000],
    ['buget_local', '20.01.08 Poștă, telecomunicații, internet', 5400],
    ['buget_local', '20.02 Reparații curente', 15000],
    ['venituri_proprii', '20.11 Cărți, publicații și materiale documentare', 2000],
    ['fonduri_externe', '20.01.09 Materiale și prestări de servicii cu caracter funcțional', 30000],
  ];
  const motiv = (m) => (c.exemplu ? `${m} (exemplu)` : m);
  tx(() => {
    for (const [sursa, articol, lei, initial] of credite) {
      run('INSERT INTO buget_credite (org_id, an, sursa, articol, credite) VALUES (?, ?, ?, ?, ?)', org, an, sursa, articol, lei * 100);
      run('INSERT INTO buget_modificari (org_id, an, sursa, articol, inainte, dupa, motiv, user_id, created_at) VALUES (?, ?, ?, ?, NULL, ?, ?, ?, ?)', org, an, sursa, articol, (initial ?? lei) * 100, motiv('Bugetul aprobat'), cont, `${an}-01-20 09:00:00`);
      if (initial) run('INSERT INTO buget_modificari (org_id, an, sursa, articol, inainte, dupa, motiv, user_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', org, an, sursa, articol, initial * 100, lei * 100, motiv('Rectificare bugetară (iarna)'), cont, `${an}-09-15 10:00:00`);
    }
    c.cab = true;
    // codurile: primele 5 angajamente au cod; la abonamentul de internet lipsește (apare la „De făcut în CAB”),
    // iar la cărți lipsește recepția (la o școală adevărată, doar pe dosarele de exemplu puse acum)
    if (c.exemplu && !c.alop) return;
    const ds = all("SELECT id, nr, stare, lichidat FROM alop_dosare WHERE org_id = ? AND an = ? AND stare NOT IN ('propunere', 'viza_angajament', 'anulat') ORDER BY nr", org, an);
    ds.forEach((d, i) => {
      if (i >= 5) return;
      const zi = `${an}-12-${String(1 + i).padStart(2, '0')}`;
      run('UPDATE alop_dosare SET cab_cod = ?, cab_indicator = ?, cab_data = ?, cab_receptie = ? WHERE id = ?', t(`DEMO-ANG-${String(d.nr).padStart(4, '0')}`), t('DEMO-1'), zi, d.lichidat != null && i < 4 ? zi : '', d.id);
    });
  });
}
function completeazaCabDemo() {
  const c = ctxDemo();
  if (c) cabPentru(c);
}

/** Plățile (OPME): conturile școlii la Trezorerie și IBAN-urile furnizorilor, inventate (cu „DEMO” / „EXEMPLU” în cod). */
function opmePentru(c) {
  require('./routes/opme'); // tabelele plăților
  if (one('SELECT 1 AS x FROM contab_conturi WHERE org_id = ?', c.org)) return;
  const { cuCifreDeControl } = require('./contab-verificari');
  tx(() => {
    ['buget_local', 'venituri_proprii', 'fonduri_externe'].forEach((sursa, i) => {
      const cont = c.exemplu ? `ROTREZEXEMPLU${String(i + 1).padStart(9, '0')}` : `ROTREZDEMO${String(i + 1).padStart(12, '0')}`;
      run('INSERT INTO contab_conturi (org_id, sursa, iban) VALUES (?, ?, ?)', c.org, sursa, cuCifreDeControl(cont));
    });
    c.opme = true;
    // furnizorii fictivi au IBAN la „banca” DEMO / EXEMPLU; la materialele de curățenie lipsește, ca să se vadă verificarea
    if (c.exemplu && !c.alop) return;
    all('SELECT id, nr, obiect FROM alop_dosare WHERE org_id = ? ORDER BY nr', c.org).forEach((d) => {
      if (/curățenie/i.test(d.obiect)) return;
      const iban = c.exemplu ? `ROEXEMPLU${String(100 + d.nr).padStart(13, '0')}` : `RODEMO${String(100 + d.nr).padStart(16, '0')}`;
      run('UPDATE alop_dosare SET iban = ? WHERE id = ?', cuCifreDeControl(iban), d.id);
    });
  });
}
function completeazaOpmeDemo() {
  const c = ctxDemo();
  if (c) opmePentru(c);
}

/** Forexebug: lista obișnuită de formulare, depunerile anului (una respinsă, una întârziată) și reconcilierea. */
function forexebugPentru(c) {
  const { perioade, OBISNUITE, anDeLucru } = require('./routes/forexebug');
  if (one('SELECT 1 AS x FROM fx_formulare WHERE org_id = ?', c.org)) return;
  const { org, cont, t } = c;
  if (!cont) return;
  const an = anDeLucru(); // în ianuarie: anul trecut, ca în pagina Forexebug
  const azi = new Date().toISOString().slice(0, 10);
  tx(() => {
    for (const [cod, denumire, periodicitate, zi] of OBISNUITE) run('INSERT INTO fx_formulare (org_id, cod, denumire, periodicitate, zi_termen, de_verificat) VALUES (?, ?, ?, ?, ?, 1)', org, cod, denumire, periodicitate, zi);
    c.fx = true;
    const forms = all('SELECT * FROM fx_formulare WHERE org_id = ? ORDER BY cod', org);
    let ultimaTrecuta = null; // cea mai recentă perioadă lunară cu termenul trecut: acolo arătăm o respingere și o întârziere
    for (const f of forms)
      for (const p of perioade(f, an))
        if (p.termen < azi && f.periodicitate === 'lunar' && (!ultimaTrecuta || p.perioada > ultimaTrecuta)) ultimaTrecuta = p.perioada;
    for (const f of forms)
      for (const p of perioade(f, an)) {
        if (p.termen >= azi) continue;
        let stare = 'validat';
        let obs = '';
        if (p.perioada === ultimaTrecuta && f.cod === 'F1115') continue; // întârziat
        if (p.perioada === ultimaTrecuta && f.cod === 'F1102') (stare = 'respins'), (obs = 'Exemplu: totalurile nu se potriveau cu balanța; de retrimis.');
        if (p.perioada === ultimaTrecuta && f.cod === 'F1118') stare = 'depus';
        run('INSERT INTO fx_depuneri (org_id, formular_id, perioada, stare, data, referinta, observatii, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', org, f.id, p.perioada, stare, p.termen, t(`DEMO-${f.cod}-${p.perioada}`), obs, cont);
      }
    // reconcilierea: plățile din ALOP puse acum, raportate; la apă suma raportată diferă, ca să se vadă diferența
    if (c.exemplu && !c.alop) return;
    for (const r of all(
      `SELECT CAST(substr(p.created_at, 6, 2) AS INTEGER) AS luna, d.sursa, d.articol, COALESCE(d.lichidat, d.suma) AS suma
         FROM alop_dosare d JOIN alop_pasi p ON p.dosar_id = d.id AND p.pas = 'plata' WHERE d.org_id = ? AND substr(p.created_at, 1, 4) = ?`,
      org, String(an),
    )) run(`INSERT OR ${c.exemplu ? 'IGNORE' : 'REPLACE'} INTO fx_executie (org_id, an, luna, sursa, articol, platit, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)`, org, an, r.luna, r.sursa, r.articol, /Apă/.test(r.articol) ? r.suma - 2000 : r.suma, cont);
  });
}
function completeazaForexebugDemo() {
  const c = ctxDemo();
  if (c) forexebugPentru(c);
}

/** Salariile: variabile pe două luni, statul lunii trecute (inventat, cu o nepotrivire și un salt de brut) și cel de acum două luni. */
function salariiPentru(c) {
  const { persoane } = require('./routes/edusal'); // creează și tabelele
  if (one('SELECT 1 AS x FROM sal_variabile WHERE org_id = ?', c.org)) return;
  if (c.exemplu && (one('SELECT 1 AS x FROM sal_stat WHERE org_id = ?', c.org) || one('SELECT 1 AS x FROM sal_luni WHERE org_id = ?', c.org))) return;
  const { org, sec, cont, t } = c;
  // cine are salariu de bază: conturile școlii și (la o școală adevărată) profesorii inventați „Profesor Exemplu …”
  const cuSalariu = (p) => p.cheie.startsWith('u:') || !!c.cuSalariu?.has(p.cheie);
  let oameni = persoane(org);
  if (c.exemplu) {
    let n = oameni.filter(cuSalariu).length;
    for (; n < 4; n++) profesorExemplu(c);
    oameni = persoane(org);
  }
  if (!sec || !cont || oameni.length < 4) return;
  const luna = (d) => d.toISOString().slice(0, 7);
  const acum = new Date();
  const acum1 = new Date(Date.UTC(acum.getUTCFullYear(), acum.getUTCMonth() - 1, 1));
  const acum2 = new Date(Date.UTC(acum.getUTCFullYear(), acum.getUTCMonth() - 2, 1));
  const [L0, L1, L2] = [luna(acum), luna(acum1), luna(acum2)];
  const zi = (l, d) => `${l}-${String(d).padStart(2, '0')}`;
  const v = (l, p, tip, de, pana, zile, detalii, doc = '') =>
    run('INSERT INTO sal_variabile (org_id, luna, persoana, tip, de_la, pana_la, zile, detalii, document, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', org, l, p.cheie, tip, de, pana, zile, t(detalii), t(doc), sec);
  const interni = oameni.filter(cuSalariu);
  const [a, b, cc, d] = interni;
  // brutul de bază, inventat, pe funcție (în bani)
  const baza = (p, i) => ({ Director: 812000, Profesor: 545000 + (i % 5) * 31500, Secretariat: 431000, Contabilitate: 468000 }[p.functie] || 400000);
  const pco = (l) => (c.exemplu && !c.pco ? new Map() : new Map(all(
    `SELECT o.persoana, SUM(o.ore) AS ore FROM pco_ore o JOIN pco_luni x ON x.org_id = o.org_id AND x.persoana = o.persoana AND x.luna = ?
      WHERE o.org_id = ? AND substr(o.zi, 1, 7) = ? AND x.stare = 'aprobata' GROUP BY o.persoana`, l, org, l).map((r) => [r.persoana, r.ore])));
  // la o școală adevărată, numele din stat scrie „(exemplu)”: salariile sunt inventate
  const nume = (p) => (c.exemplu && !/exemplu/i.test(p.nume) ? `${p.nume} (exemplu)` : p.nume);
  const stat = (l, ajust) => {
    const ore = pco(l);
    const plati = oameni.filter((p) => cuSalariu(p) || ore.get(p.cheie));
    plati.forEach((p, i) => {
      let r = { brut: cuSalariu(p) ? baza(p, i) : 0, zile_co: 0, zile_cm: 0, ore_pco: ore.get(p.cheie) || 0 };
      r.brut += r.ore_pco * 6150;
      r = ajust(p, r);
      run('INSERT INTO sal_stat (org_id, luna, rand, nume, persoana, brut, net, ore_pco, zile_co, zile_cm, importat_de) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        org, l, i + 1, nume(p), p.cheie, r.brut, Math.round(r.brut * 0.585), r.ore_pco, r.zile_co, r.zile_cm, cont);
    });
  };
  tx(() => {
    // acum două luni: statul de bază, preluat
    stat(L2, (p, r) => r);
    run("INSERT INTO sal_luni (org_id, luna, stare, trimisa_la, trimisa_de, preluata_la, preluata_de) VALUES (?, ?, 'preluata', datetime('now'), ?, datetime('now'), ?)", org, L2, sec, cont);
    // luna trecută: un concediu de odihnă, unul medical, un spor nou; statul are o zi de CM în minus și un salt de brut neexplicat
    v(L1, a, 'co', zi(L1, 10), zi(L1, 12), 3, '', 'Cererea nr. DEMO-14');
    v(L1, b, 'cm', zi(L1, 5), zi(L1, 9), 5, 'Cod indemnizație 01 (boală obișnuită), certificat DEMO 0001234', 'Certificat medical DEMO');
    v(L1, cc, 'spor', zi(L1, 1), '', 0, 'Spor pentru clasa simultană (exemplu)', 'Decizia DEMO-7');
    stat(L1, (p, r) => {
      if (p.cheie === a.cheie) r.zile_co = 3;
      if (p.cheie === b.cheie) r.zile_cm = 4; // în variabile sunt 5: verificarea arată nepotrivirea
      if (p.cheie === cc.cheie) r.brut += 32000;
      if (d && p.cheie === d.cheie) r.brut += 120000; // salt fără variabilă: verificarea atenționează
      return r;
    });
    run("INSERT INTO sal_luni (org_id, luna, stare, trimisa_la, trimisa_de) VALUES (?, ?, 'trimisa', datetime('now'), ?)", org, L1, sec);
    // luna aceasta: în lucru
    v(L0, cc, 'co', zi(L0, 3), zi(L0, 4), 2, '', 'Cererea nr. DEMO-21');
    if (d) v(L0, d, 'incadrare', zi(L0, 1), '', 0, 'Trece la gradul didactic II (exemplu)', 'Decizia DEMO-9');
    c.sal = true;
  });
}
function completeazaSalariiDemo() {
  const c = ctxDemo();
  if (c) salariiPentru(c);
}

/**
 * 📊 Rapoarte: cheltuielile PRIMII legate de proiect, un lot de plăți (OPME) plătit și, doar în demo, echipa de proiect
 * (directorul coordonator, contabilul responsabil financiar, secretara la administrativ), pontajul directorului pe proiect
 * și câteva documente ale proiectului (PDF-uri de probă). Totul inventat; merge și pe o școală demo făcută mai demult.
 */
function rapoartePentru(c) {
  require('./routes/alop'); // coloana „proiect”
  require('./routes/pontaj');
  const { org, dir, cont, sec, t } = c;
  if (!dir || !cont || !sec) return;
  tx(() => {
    if (!c.exemplu) {
      run("UPDATE alop_dosare SET proiect = 'primii' WHERE org_id = ? AND proiect = '' AND obiect LIKE '%PRIMII%'", org);
      for (const [uid, rol] of [[dir, 'coordonator'], [cont, 'financiar'], [sec, 'administrativ']])
        run('INSERT OR IGNORE INTO primii_echipa (org_id, user_id, rol, created_by) VALUES (?, ?, ?, ?)', org, uid, rol, dir);
      if (!one('SELECT 1 AS x FROM pontaj WHERE org_id = ? AND user_id = ?', org, dir)) {
        const azi = new Date().toISOString().slice(0, 10);
        for (let k = 1; k <= 50; k += 4) {
          const d = new Date(Date.now() - k * 864e5);
          if (d.getUTCDay() % 6 === 0) continue; // fără weekend
          const zi = d.toISOString().slice(0, 10);
          if (zi <= azi) run('INSERT INTO pontaj (org_id, user_id, zi, ore, activitate) VALUES (?, ?, ?, ?, ?)', org, dir, zi, 1.5, 'Coordonarea proiectului PRIMII (demo)');
        }
      }
    }
    // un lot de plăți (OPME) plătit, cu gustările PRIMII, ca să apară la „Loturi de plăți” în raportul pe luni
    // (la o școală adevărată, doar dacă dosarele și conturile sunt cele de exemplu puse acum)
    require('./routes/opme');
    const gustari = c.exemplu && !(c.alop && c.opme) ? null : one("SELECT * FROM alop_dosare WHERE org_id = ? AND stare = 'platit' AND obiect LIKE 'Gustări%PRIMII%'", org);
    const cont3 = one("SELECT iban FROM contab_conturi WHERE org_id = ? AND sursa = 'fonduri_externe'", org);
    if (gustari && cont3 && !one('SELECT 1 AS x FROM opme_loturi WHERE org_id = ?', org)) {
      const plata = one("SELECT created_at FROM alop_pasi WHERE dosar_id = ? AND pas = 'plata'", gustari.id)?.created_at || new Date().toISOString().slice(0, 19).replace('T', ' ');
      const ziPlata = plata.slice(0, 10);
      const lot = Number(run(
        "INSERT INTO opme_loturi (org_id, an, nr, sursa, cont, data_plata, stare, referinta, created_by, created_at, trimis_at, platit_at) VALUES (?, ?, 1, 'fonduri_externe', ?, ?, 'platit', ?, ?, ?, ?, ?)",
        org, gustari.an, cont3.iban, ziPlata, t('DEMO-OPME-1'), cont, plata, plata, plata,
      ).lastInsertRowid);
      const op = t(`OPME DEMO-OPME-1 din ${ziPlata.split('-').reverse().join('.')}, poziția 1`);
      run('INSERT INTO opme_pozitii (lot_id, pozitie, dosar_id, beneficiar, cui, iban, suma, explicatie, cab_cod, cab_indicator) VALUES (?, 1, ?, ?, ?, ?, ?, ?, ?, ?)',
        lot, gustari.id, gustari.beneficiar, gustari.cui, gustari.iban, gustari.lichidat ?? gustari.suma, `c/v ${gustari.document}`.slice(0, 140), gustari.cab_cod, gustari.cab_indicator);
      run('UPDATE alop_dosare SET op = ? WHERE id = ?', op, gustari.id);
      run("UPDATE alop_pasi SET detalii = ? WHERE dosar_id = ? AND pas = 'plata'", `${op} · ${((gustari.lichidat ?? gustari.suma) / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2 })} lei`, gustari.id);
    }
    if (!c.exemplu && !one('SELECT 1 AS x FROM primii_documente WHERE org_id = ?', org)) {
      const PI = require('./demo-imagini');
      const zi = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 19).replace('T', ' ');
      [
        ['buget', 'Bugetul proiectului PRIMII (exemplu)', 'buget-primii-demo.pdf', ['Document de proba, cu date inventate.', 'Materiale si servicii pentru grupul-tinta', 'Hrana pentru Scoala dupa Scoala']],
        ['decizii', 'Decizia de numire a echipei de proiect (exemplu)', 'decizie-echipa-demo.pdf', ['Document de proba, cu date inventate.', 'Coordonator: directorul scolii', 'Responsabil financiar: contabilul scolii']],
        ['rapoarte', 'Raportul lunar de activitate (exemplu)', 'raport-lunar-demo.pdf', ['Document de proba, cu date inventate.', 'Activitati remediale si Scoala dupa Scoala']],
      ].forEach(([categorie, titlu, nume, linii], k) => {
        const buf = PI.pdf(titlu, linii);
        run('INSERT INTO primii_documente (org_id, categorie, titlu, nume, mime, marime, continut, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', org, categorie, titlu, nume, 'application/pdf', buf.length, buf, k ? cont : dir, zi(40 - k * 12));
      });
    }
  });
}
function completeazaRapoarteDemo() {
  const c = ctxDemo();
  if (c) rapoartePentru(c);
}

/**
 * 🗄️ Documentele biroului: câteva documente de probă (PDF-uri cu date inventate) pe categorii, o categorie proprie și,
 * doar în demo, ✍️ pontajul de luna trecută al secretarei și al contabilului semnat de director (al directorului rămâne
 * nesemnat, ca să se vadă butonul). Merge și pe o școală demo făcută mai demult.
 */
function documenteBirouPentru(c) {
  const { semneazaLuna } = require('./routes/pontaj');
  require('./routes/documente-birou'); // tabelele documentelor biroului
  const { org, dir, cont, sec, t } = c;
  if (!dir || !cont || !sec) return;
  const acum = new Date().toISOString().slice(0, 7);
  const trecuta = lunaTrecuta(acum);
  tx(() => {
    if (!one('SELECT 1 AS x FROM birou_documente WHERE org_id = ?', org)) {
      const PI = require('./demo-imagini');
      const cat = Number(run('INSERT INTO birou_categorii (org_id, nume, created_by) VALUES (?, ?, ?)', org, c.exemplu ? 'Achiziții (exemplu)' : 'Achiziții', sec).lastInsertRowid);
      const zi = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 19).replace('T', ' ');
      [
        ['state', trecuta, 'Statul de plată, luna trecută (exemplu)', 'stat-plata-demo.pdf', cont, 6, ['Document de proba, cu date inventate.', 'Nu este un stat de plata real.']],
        ['contracte', trecuta, 'Contract de furnizare papetărie (exemplu)', 'contract-papetarie-demo.pdf', sec, 20, ['Document de proba, cu date inventate.', 'Furnizor: Papetaria Exemplu SRL (fictiv)']],
        ['decizii', acum, 'Decizia privind comisia de inventariere (exemplu)', 'decizie-inventariere-demo.pdf', dir, 3, ['Document de proba, cu date inventate.']],
        ['adrese', acum, 'Adresă către inspectorat (exemplu)', 'adresa-isj-demo.pdf', sec, 1, ['Document de proba, cu date inventate.', 'Nu a fost trimisa nicaieri.']],
        [`c${cat}`, acum, 'Referat de necesitate, materiale didactice (exemplu)', 'referat-necesitate-demo.pdf', cont, 2, ['Document de proba, cu date inventate.']],
      ].forEach(([categorie, luna, titlu, nume, deLa, n, linii]) => {
        const buf = PI.pdf(titlu, linii);
        run('INSERT INTO birou_documente (org_id, categorie, luna, titlu, nume, mime, marime, continut, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          org, categorie, luna, titlu, t(nume), 'application/pdf', buf.length, buf, deLa, zi(n));
      });
      c.documente = true;
    }
    if (!c.exemplu && !one('SELECT 1 AS x FROM pontaj_semnaturi WHERE org_id = ?', org)) for (const uid of [sec, cont]) semneazaLuna(org, uid, trecuta, dir);
  });
}
function completeazaDocumenteBirouDemo() {
  const c = ctxDemo();
  if (c) documenteBirouPentru(c);
}

/**
 * Datele de exemplu ale contabilității pentru o școală adevărată (le pune administratorul platformei, din fișa școlii;
 * evidența și ștergerea sunt în server/date-exemplu.js). `dirId`: contul în numele căruia apar aprobările (directorul).
 * Contabilitatea și secretariatul: primul cont al școlii cu rolul acela, altfel tot `dirId`. Nu se fac conturi noi.
 * Returnează modulele în care s-au pus date.
 */
function incarcaExemplu(org, dirId) {
  const membru = (rol) => one('SELECT m.user_id AS id FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.role = ? AND m.active = 1 AND u.active = 1 ORDER BY m.created_at, m.user_id LIMIT 1', org, rol)?.id;
  const c = { org, dir: dirId, cont: membru('contabilitate') || dirId, sec: membru('secretariat') || dirId, exemplu: true, t: textExemplu, cuSalariu: new Set() };
  tx(() => {
    birouPentru(c, oreExemplu);
    alopPentru(c);
    cabPentru(c);
    opmePentru(c);
    forexebugPentru(c);
    salariiPentru(c);
    rapoartePentru(c);
    documenteBirouPentru(c);
  });
  return c;
}

function seedDemo() {
  if (one('SELECT 1 AS x FROM organizations WHERE name = ?', DEMO_NAME)) {
    completeazaDemo();
    completeazaBirouDemo();
    completeazaAlopDemo();
    completeazaCabDemo();
    completeazaOpmeDemo();
    completeazaForexebugDemo();
    completeazaSalariiDemo();
    completeazaRapoarteDemo();
    completeazaDocumenteBirouDemo();
    return false;
  }
  tx(() => {
  const org = Number(
    run(
      "INSERT INTO organizations (name, type, city, county, email) VALUES ('Școala Gimnazială Demo', 'scoala', 'Brașov', 'Brașov', 'secretariat@scoala-demo.ro')",
    ).lastInsertRowid,
  );
  const now = new Date();
  const y = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  run(
    "INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on, price) VALUES (?, 'standard', 400, 40, ?, ?, 2500)",
    org,
    `${y}-09-01`,
    `${y + 1}-08-31`,
  );

  const user = (name, email) =>
    Number(run('INSERT INTO users (email, name, password_hash, must_change_password) VALUES (?, ?, ?, 0)', email, name, hashPassword(PASSWORD)).lastInsertRowid);
  const director = user('Elena Vasilescu', 'director@scoala-demo.ro');
  const invatator = user('Carmen Dobre', 'invatatoare@scoala-demo.ro');
  const diriginte = user('Mihai Georgescu', 'diriginte@scoala-demo.ro');
  const profesor = user('Andreea Lungu', 'profesor@scoala-demo.ro');
  run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'director')", org, director);
  for (const u of [invatator, diriginte, profesor]) run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", org, u);

  const year = currentSchoolYear();
  const cls = (grade, letter, homeroom) =>
    Number(run('INSERT INTO classes (org_id, grade, letter, school_year, homeroom_user_id) VALUES (?, ?, ?, ?, ?)', org, grade, letter, year, homeroom).lastInsertRowid);
  const c2 = cls(2, 'A', invatator);
  const c3 = cls(3, 'B', null);
  const c6 = cls(6, 'B', diriginte);
  run("INSERT INTO class_teachers (class_id, user_id, subject) VALUES (?, ?, 'Limba engleză')", c2, profesor);
  run("INSERT INTO class_teachers (class_id, user_id, subject) VALUES (?, ?, 'Matematică')", c6, profesor);

  const students = (classId, n) => {
    const ids = [];
    for (let i = 0; i < n; i++) {
      const g = i % 2 ? 'M' : 'F';
      const first = pick(g === 'F' ? FIRST_F : FIRST_M);
      const last = pick(LAST);
      ids.push(
        Number(
          run(
            'INSERT INTO students (org_id, class_id, first_name, last_name, gender, username, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
            org,
            classId,
            first,
            last,
            g,
            makeStudentUsername(first, last),
            director,
          ).lastInsertRowid,
        ),
      );
    }
    return ids;
  };
  const s2 = students(c2, 16);
  students(c3, 12);
  const s6 = students(c6, 14);

  // jocuri jucate în ultimele 3 săptămâni
  const play = (classId, teacher, ids, daysAgo, duels) => {
    const when = new Date(Date.now() - daysAgo * 864e5).toISOString().replace('T', ' ').slice(0, 19);
    const sid = Number(
      run('INSERT INTO game_sessions (org_id, class_id, user_id, game_id, started_at, ended_at) VALUES (?, ?, ?, ?, ?, ?)', org, classId, teacher, 'tara-tara', when, when).lastInsertRowid,
    );
    for (let i = 0; i < duels; i++) {
      const [a, b] = [pick(ids), pick(ids)];
      if (a === b) continue;
      const winA = Math.random() < 0.5;
      for (const [id, won] of [[a, winA], [b, !winA]]) {
        const r = duelReward({ correct: won ? 3 : Math.floor(Math.random() * 3), won });
        run('INSERT INTO game_results (session_id, student_id, correct, won, xp, coins, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', sid, id, r.correct, r.won, r.xp, r.coins, when);
        run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', r.xp, r.coins, id);
      }
    }
  };
  for (let d = 20; d >= 0; d--) {
    if (Math.random() < 0.6) play(c2, invatator, s2, d, 6 + Math.floor(Math.random() * 8));
    if (Math.random() < 0.3) play(c6, profesor, s6, d, 4 + Math.floor(Math.random() * 6));
  }
  // un elev foarte harnic, ca să se vadă avatarurile de nivel mare
  run('UPDATE students SET xp = 19500, coins = 640 WHERE id = ?', s2[0]);
  run('UPDATE students SET xp = 8200, coins = 310 WHERE id = ?', s2[1]);
  // câteva abțibilduri deja lipite în albume, ca să se vadă cum arată
  const { ALL } = require('./stickers');
  for (const id of [...s2, ...s6]) {
    const n = id === s2[0] ? 48 : Math.floor(Math.random() * 14);
    for (let k = 0; k < n; k++) {
      const st = id === s2[0] ? ALL[k] : pick(ALL);
      run(
        `INSERT INTO student_stickers (student_id, sticker_id, count) VALUES (?, ?, 1)
         ON CONFLICT(student_id, sticker_id) DO UPDATE SET count = count + 1`,
        id,
        st.id,
      );
    }
  }
  });
  completeazaDemo();
  completeazaBirouDemo();
  completeazaAlopDemo();
  completeazaCabDemo();
  completeazaOpmeDemo();
  completeazaForexebugDemo();
  completeazaSalariiDemo();
  completeazaRapoarteDemo();
  completeazaDocumenteBirouDemo();
  printAccounts();
  return true;
}

function printAccounts() {
  console.log('\nȘcoala demo a fost creată. Conturi (parola pentru toate: %s):', PASSWORD);
console.log('  director@scoala-demo.ro    – director');
console.log('  invatator0@scoala-demo.ro   – învățătoare la Clasa pregătitoare A');
console.log('  invatator1@scoala-demo.ro   – învățătoare la Clasa I A');
console.log('  invatatoare@scoala-demo.ro – învățătoare la Clasa a II-a A');
console.log('  invatator3@scoala-demo.ro   – învățător la Clasa a III-a B');
console.log('  invatator4@scoala-demo.ro   – învățătoare la Clasa a IV-a A');
console.log('  diriginte@scoala-demo.ro   – diriginte la Clasa a VI-a B');
console.log('  profesor@scoala-demo.ro    – profesor la a II-a A și a VI-a B');
console.log('  secretariat@scoala-demo.ro – secretariat (biroul școlii, plata cu ora, pontaj, documente)');
console.log('  contabil@scoala-demo.ro    – contabilitate (biroul școlii, plata cu ora, pontaj, documente)\n');
}

/**
 * La lansare (SEED_DEMO=0): scoate școala demo și conturile ei (@scoala-demo.ro), dacă au rămas în baza de date.
 * Totul se face într-o singură tranzacție: dacă ceva nu merge, nu se șterge nimic.
 */
function stergeDemo() {
  const org = one("SELECT id FROM organizations WHERE name = ? AND email = 'secretariat@scoala-demo.ro'", DEMO_NAME);
  const useri = all("SELECT id FROM users WHERE email LIKE '%@scoala-demo.ro'");
  if (!org && !useri.length) return false;
  try {
    tx(() => {
      if (org) run('DELETE FROM organizations WHERE id = ?', org.id);
      for (const u of useri) {
        // ce au creat în alte școli rămâne, doar fără autor
        run('UPDATE licenses SET created_by = NULL WHERE created_by = ?', u.id);
        run('UPDATE students SET created_by = NULL WHERE created_by = ?', u.id);
        run('DELETE FROM users WHERE id = ?', u.id);
      }
    });
    console.log('Școala demo a fost ștearsă (%d conturi).', useri.length);
    return true;
  } catch (e) {
    console.error('Școala demo nu a putut fi ștearsă:', e.message);
    return false;
  }
}

module.exports = { seedDemo, stergeDemo, incarcaExemplu };

if (require.main === module) {
  require('./index').ensureSuperadmin();
  if (!seedDemo()) console.log('Școala demo există deja. Nimic de făcut.');
}
