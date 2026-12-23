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

/**
 * Biroul școlii în demo: conturile de secretariat și contabilitate, plus ore plătite cu ora și pontaj, cu date inventate
 * (luna trecută aprobată, luna aceasta în lucru), ca să se poată arăta fluxul unui contabil.
 */
function completeazaBirouDemo() {
  const org = one('SELECT id FROM organizations WHERE name = ?', DEMO_NAME)?.id;
  if (!org) return;
  require('./routes/pco'); // tabelele PCO
  require('./routes/pontaj'); // tabela pontajului
  const id = (email) => one('SELECT id FROM users WHERE email = ?', email)?.id;
  tx(() => {
    for (const [name, email, role] of [['Gabriela Ionescu', 'secretariat@scoala-demo.ro', 'secretariat'], ['Florin Matei', 'contabil@scoala-demo.ro', 'contabilitate']]) {
      if (id(email)) continue;
      const uid = Number(run('INSERT INTO users (email, name, password_hash, must_change_password) VALUES (?, ?, ?, 0)', email, name, hashPassword(PASSWORD)).lastInsertRowid);
      run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, uid, role);
    }
    if (one('SELECT 1 AS x FROM pco_ore WHERE org_id = ?', org)) return;
    const extern = `e:${Number(run("INSERT INTO pco_externi (org_id, nume, functie) VALUES (?, 'Victor Neagu', 'Profesor de limba engleză (asociat)')", org).lastInsertRowid)}`;
    const p = (email) => `u:${id(email)}`;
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
    const trecuta = new Date(Date.UTC(Number(acum.slice(0, 4)), Number(acum.slice(5, 7)) - 2, 1)).toISOString().slice(0, 7);
    const director = id('director@scoala-demo.ro');
    const ore = [
      // [persoana, clasa, disciplina, motiv, colegul suplinit, ore pe zi, din câte în câte zile]
      [p('profesor@scoala-demo.ro'), 'Clasa a VI-a B', 'Limba engleză', 'post_vacant', '', 2, 3],
      [p('diriginte@scoala-demo.ro'), 'Clasa a III-a B', 'Matematică', 'suplinire', 'Dan Stoica', 1, 5],
      [extern, 'Clasa a IV-a A', 'Limba engleză', 'asociat', '', 2, 4],
      [p('invatator1@scoala-demo.ro'), 'Clasa a II-a A', 'Comunicare în limba română', 'suplinire', 'Carmen Dobre', 4, 9],
    ];
    for (const luna of [trecuta, acum]) {
      const z = zile(luna);
      for (const [pers, clasa, disc, motiv, inloc, n, pas] of ore) {
        for (let i = 1; i < z.length; i += pas) {
          run('INSERT INTO pco_ore (org_id, persoana, zi, ore, clasa, disciplina, motiv, inlocuit, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', org, pers, z[i], n, clasa, disc, motiv, inloc, director);
        }
        if (luna === trecuta) run("INSERT OR IGNORE INTO pco_luni (org_id, persoana, luna, stare, trimisa_la, aprobata_de, aprobata_la) VALUES (?, ?, ?, 'aprobata', datetime('now'), ?, datetime('now'))", org, pers, luna, director);
      }
      // luna aceasta: două luni trimise, restul în lucru
      if (luna === acum) for (const pers of [ore[0][0], extern]) run("INSERT OR IGNORE INTO pco_luni (org_id, persoana, luna, stare, trimisa_la) VALUES (?, ?, ?, 'trimisa', datetime('now'))", org, pers, luna);
      for (const [email, act, h, pas] of [['secretariat@scoala-demo.ro', 'Dosarele grupului-țintă PRIMII', 2, 2], ['contabil@scoala-demo.ro', 'Evidența financiară a proiectului PRIMII', 3, 3]]) {
        for (let i = 0; i < z.length; i += pas) run('INSERT INTO pontaj (org_id, user_id, zi, ore, activitate) VALUES (?, ?, ?, ?, ?)', org, id(email), z[i], h, act);
      }
    }
  });
}

function seedDemo() {
  if (one('SELECT 1 AS x FROM organizations WHERE name = ?', DEMO_NAME)) {
    completeazaDemo();
    completeazaBirouDemo();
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

module.exports = { seedDemo, stergeDemo };

if (require.main === module) {
  require('./index').ensureSuperadmin();
  if (!seedDemo()) console.log('Școala demo există deja. Nimic de făcut.');
}
