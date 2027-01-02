'use strict';
// Școala demo pentru prezentări, pe serverul real: clasele CP–IV cu câte 25 de elevi, directorul, câte un învățător
// pe clasă, o profesoară de engleză și câte un părinte (cont de familie, Premium) pentru fiecare clasă.
// Datele arată ca după câteva săptămâni de lucru: jocuri, teme, evaluarea ÎR, grupe, catalog, citire fluentă,
// activități PRIMII, raportul pentru părinți și drumul de acasă al copiilor.
// Conturile nu au parole cunoscute: se intră doar din contul de administrator al platformei (routes/demo.js).
// Școala e marcată cu organizations.demo = 1 și nu intră în statisticile platformei.
const crypto = require('node:crypto');
const { one, all, run, tx } = require('./db');
const { hashPassword } = require('./auth');
const { makeStudentUsername, currentSchoolYear, className } = require('./domain');
const IR = require('./remediere');
const { catalog } = require('./catalog');

/** Lecțiile jocurilor (catalogul pe care îl citesc harta greșelilor și recapitularea), în ordinea din manual.
 *  La CP catalogul nu are română și matematică: acolo rămân lecțiile din programă. */
function lectiiJoc(g, m) {
  const C = catalog();
  const ids = [...C.unitati.keys()].filter((k) => k.startsWith(`${g}|${m}|`)).flatMap((k) => C.unitati.get(k));
  return ids.map((id) => ({ id, titlu: C.lectii.get(id).titlu, unitate: C.lectii.get(id).cheieUnitate }));
}
/** Lecțiile animate ale unei clase (id-urile din public/js/lectii-animate/index.mjs, în ordinea paginii). */
function lectiiAnimate(g) {
  const txt = require('node:fs').readFileSync(require('node:path').join(__dirname, '../public/js/lectii-animate/index.mjs'), 'utf8');
  const lista = (/LISTA\s*=\s*\[([\s\S]*?)\]/.exec(txt) || [])[1] || '';
  const pref = g === 0 ? 'cp-' : `cl${g}-`;
  return [...lista.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]).filter((id) => id.startsWith(pref));
}
/** Materiile din catalogul jocurilor pentru o clasă (română și matematică întâi). */
function materiiJoc(g) {
  const C = catalog();
  const m = [...new Set([...C.unitati.keys()].filter((k) => k.startsWith(`${g}|`)).map((k) => k.split('|')[1]))];
  return [...IR.MATERII, ...m.filter((x) => !IR.MATERII.includes(x))];
}
/** 5 întrebări dintr-o lecție (din banca ei dacă e din programă, altfel generate de jocuri). */
function intrebariLectie(id) {
  if (IR.lectiaProgramei(id)) return IR.intrebariBilet(id);
  const C = catalog();
  const l = C.L.gaseste(id);
  const out = [];
  const vazute = new Set();
  for (let k = 0; l && k < 30 && out.length < 5; k++) {
    let ex;
    try {
      ex = C.L.exercitiu(l);
    } catch {
      continue;
    }
    if (!ex?.choices?.length || ex.potrivire || vazute.has(ex.prompt)) continue;
    vazute.add(ex.prompt);
    out.push({ ...ex, lectie: id });
  }
  return out;
}

const DOMENIU = 'demo.skoolplay.ro';
const NUME = 'Școala Demo sKOOLplay';
const eDemo = (email) => String(email || '').toLowerCase().endsWith(`@${DOMENIU}`);

// [clasa, învățătorul, emailul, copilul părintelui demo (prenume, nume, gen), părintele]
const CLASE = [
  [0, 'Ioana Marin', 'invatatoare.cp', ['Maria', 'Popescu', 'F'], 'Cristina Popescu'],
  [1, 'Ana Popa', 'invatatoare.1', ['Luca', 'Ionescu', 'M'], 'Bogdan Ionescu'],
  [2, 'Carmen Dobre', 'invatatoare.2', ['Sofia', 'Dumitru', 'F'], 'Alina Dumitru'],
  [3, 'Dan Stoica', 'invatator.3', ['Andrei', 'Stan', 'M'], 'Mihai Stan'],
  [4, 'Laura Ene', 'invatatoare.4', ['Ioana', 'Rusu', 'F'], 'Diana Rusu'],
];
const ELEVI_PE_CLASA = 25;
const PIN = '1234'; // PIN-ul zonei părinților în familiile demo

const FETE = ['Ana', 'Maria', 'Ioana', 'Elena', 'Sofia', 'Daria', 'Bianca', 'Alexia', 'Irina', 'Teodora', 'Ilinca', 'Raluca', 'Andreea', 'Carla', 'Delia', 'Eva', 'Larisa', 'Natalia', 'Patricia', 'Rebeca', 'Sara', 'Iulia', 'Antonia', 'Miruna', 'Clara', 'Ema', 'Victoria', 'Karina', 'Ariana', 'Medeea'];
const BAIETI = ['Andrei', 'Matei', 'David', 'Luca', 'Ștefan', 'Mihai', 'Rareș', 'Tudor', 'Vlad', 'Alexandru', 'Radu', 'Eric', 'Darius', 'Sebastian', 'Gabriel', 'Robert', 'Victor', 'Bogdan', 'Cristian', 'Paul', 'Toma', 'Filip', 'Albert', 'Iustin', 'Denis', 'Mario', 'Petru', 'Horia', 'Iosif', 'Sasha'];
const NUME_FAMILIE = ['Popescu', 'Ionescu', 'Popa', 'Dumitru', 'Stan', 'Stoica', 'Gheorghe', 'Rusu', 'Munteanu', 'Matei', 'Constantin', 'Marin', 'Tudor', 'Dobre', 'Barbu', 'Nistor', 'Florea', 'Lazăr', 'Moldovan', 'Toma', 'Sandu', 'Cristea', 'Ene', 'Mocanu', 'Oprea', 'Neagu', 'Ilie', 'Dinu', 'Voicu', 'Lungu', 'Bălan', 'Avram', 'Surdu', 'Pavel', 'Drăgan', 'Iordache', 'Preda', 'Rădulescu', 'Coman', 'Manea'];

// generator de numere „aleatoare” cu sămânță, ca datele să iasă la fel la fiecare reîncărcare
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ziIso = (d) => d.toISOString().slice(0, 10);
const acum = () => new Date();
const zileInUrma = (n) => new Date(Date.now() - n * 864e5);
const laOra = (d, ora, min = 0) => `${ziIso(d)} ${String(ora).padStart(2, '0')}:${String(min).padStart(2, '0')}:00`;
/** Zilele de școală (luni–vineri) din ultimele `n` zile, de la cea mai veche (fără azi). */
function zileDeScoala(n) {
  const out = [];
  for (let k = n; k >= 1; k--) {
    const d = zileInUrma(k);
    const w = d.getUTCDay();
    if (w >= 1 && w <= 5) out.push(d);
  }
  return out;
}
const lunea = (d) => {
  const x = new Date(d);
  x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7));
  return ziIso(x);
};
const plusZile = (zi, n) => ziIso(new Date(Date.parse(`${zi}T12:00:00Z`) + n * 864e5));
const parolaNefolosibila = () => hashPassword(crypto.randomBytes(24).toString('hex'));
// codul de prieten în același format ca al copiilor reali (server/comunitate.js): PRENUME-6 cifre
const cod = (prenume) => `${prenume.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 8) || 'COPIL'}-${crypto.randomInt(100000, 1000000)}`;

/** Școala demo, dacă există. */
const scoala = () => one("SELECT * FROM organizations WHERE demo = 1 AND type = 'scoala' ORDER BY id LIMIT 1"); // nu grădinița sau after-school-ul demo

/** Conturile școlii demo, pentru bara de schimbare: directorul, învățătorii, profesoara, părinții. */
function conturi() {
  const org = scoala();
  if (!org) return null;
  const membri = all(
    `SELECT u.id, u.name, u.email, m.role FROM org_members m JOIN users u ON u.id = m.user_id
     WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 ORDER BY CASE m.role WHEN 'director' THEN 0 WHEN 'profesor' THEN 1 ELSE 2 END, u.id`, org.id);
  const clase = all('SELECT * FROM classes WHERE org_id = ? AND active = 1 ORDER BY grade, letter', org.id);
  const profi = membri.map((u) => {
    const c = clase.find((x) => x.homeroom_user_id === u.id);
    const rol = u.role === 'director' ? 'Director' : u.role === 'secretariat' ? 'Secretariat' : u.role === 'contabilitate' ? 'Contabilitate' : u.role === 'proiect' ? 'Personal de proiect' : c ? `${c.grade === 0 ? 'Învățătoare' : /^(Dan|Mihai|Andrei)/.test(u.name) ? 'Învățător' : 'Învățătoare'} · ${className(c)}` : 'Profesoară de engleză · toate clasele';
    return { tip: 'user', id: u.id, nume: u.name, rol, grade: c?.grade ?? null };
  });
  const parinti = all(
    `SELECT p.id, p.name, s.first_name, s.last_name, c.grade FROM parents p
     JOIN family_children f ON f.parent_id = p.id JOIN students s ON s.id = f.student_id LEFT JOIN classes c ON c.id = s.class_id
     WHERE p.email LIKE ? ORDER BY c.grade`, `%@${DOMENIU}`,
  ).map((p) => ({ tip: 'parinte', id: p.id, nume: p.name, rol: `Părinte · ${p.first_name} ${p.last_name}, ${className({ grade: p.grade, letter: 'A' })}`, grade: p.grade }));
  return { org: { id: org.id, name: org.name }, conturi: [...profi, ...parinti] };
}

/** Scoate școala demo, conturile și părinții ei. */
// datele de acasă ale familiilor demo (aplicația părinților și a copiilor), fiecare grup în fișierul lui
const FAMILIE = ['./demo-familie-parinte', './demo-familie-copil'].map((f) => require(f));

function sterge() {
  tx(() => {
    const elevi = all('SELECT s.id FROM students s JOIN organizations o ON o.id = s.org_id WHERE o.demo = 1 AND o.type = \'scoala\'').map((x) => x.id);
    const parinti = all('SELECT id FROM parents WHERE email LIKE ?', `%@${DOMENIU}`).map((x) => x.id);
    for (const F of FAMILIE) F.sterge({ elevi, parinti });
    for (const o of all("SELECT id FROM organizations WHERE demo = 1 AND type = 'scoala'")) run('DELETE FROM organizations WHERE id = ?', o.id);
    for (const u of all('SELECT id FROM users WHERE email LIKE ?', `%@${DOMENIU}`)) {
      run('UPDATE licenses SET created_by = NULL WHERE created_by = ?', u.id);
      run('UPDATE students SET created_by = NULL WHERE created_by = ?', u.id);
      run('DELETE FROM users WHERE id = ?', u.id);
    }
    // copiii părinților demo sunt elevi ai școlii demo (șterși odată cu ea); părinții pleacă și ei
    run('DELETE FROM parents WHERE email LIKE ?', `%@${DOMENIU}`);
  });
}

/** Creează școala demo de la zero (o șterge întâi pe cea veche, dacă există). Întoarce id-ul școlii. */
function creeazaScoala() {
  sterge();
  const r = rng(2026);
  const alege = (a) => a[Math.floor(r() * a.length)];
  const amesteca = (a) => {
    const x = [...a];
    for (let i = x.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  };
  const an = currentSchoolYear();
  const anStart = Number(an.slice(0, 4));

  return tx(() => {
    const org = Number(run(
      "INSERT INTO organizations (name, type, city, county, email, notes, demo) VALUES (?, 'scoala', 'Brașov', 'Brașov', ?, 'Școala demo pentru prezentări. Datele sunt de probă.', 1)",
      NUME, `secretariat@${DOMENIU}`,
    ).lastInsertRowid);
    run("INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on, status, notes) VALUES (?, 'premium', 1000, 100, ?, '2099-08-31', 'activa', 'Licența școlii demo: totul deschis.')", org, `${anStart}-09-01`);

    const user = (name, email, role) => {
      const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", `${email}@${DOMENIU}`, name, parolaNefolosibila()).lastInsertRowid);
      run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, role);
      return id;
    };
    const director = user('Elena Vasilescu', 'director', 'director');
    const engleza = user('Andreea Lungu', 'profesoara.engleza', 'profesor');
    const secretara = user('Mirela Ionescu', 'secretariat', 'secretariat');
    // contabilitatea și personalul de proiect (PRIMII), ca bara 🎬 să arate și meniurile lor
    const contabila = user('Gabriela Munteanu', 'contabilitate', 'contabilitate');
    const proiect = user('Ioana Rusu', 'proiect', 'proiect');
    run("UPDATE organizations SET address = 'Strada Școlii nr. 1 (adresă de probă)', phone = '0268 000 000' WHERE id = ?", org);

    // ---------- clasele și elevii ----------
    const clase = [];
    const folosite = new Set();
    for (const [grade, numeInv, emailInv, copil, numeParinte] of CLASE) {
      const inv = user(numeInv, emailInv, 'profesor');
      const cid = Number(run('INSERT INTO classes (org_id, grade, letter, school_year, homeroom_user_id) VALUES (?, ?, ?, ?, ?)', org, grade, 'A', an, inv).lastInsertRowid);
      run("INSERT INTO class_teachers (class_id, user_id, subject) VALUES (?, ?, ?)", cid, engleza, grade >= 2 ? 'Limba engleză' : 'Limba engleză (opțional)');
      const elevi = [];
      for (let i = 0; i < ELEVI_PE_CLASA; i++) {
        let first, last, g;
        if (i === 0) [first, last, g] = copil;
        else
          do {
            g = r() < 0.5 ? 'F' : 'M';
            first = alege(g === 'F' ? FETE : BAIETI);
            last = alege(NUME_FAMILIE);
          } while (folosite.has(`${first} ${last}`));
        folosite.add(`${first} ${last}`);
        // „nivelul” copilului: cât de des răspunde corect (câțiva copii au nevoie de sprijin, cei mai mulți se descurcă)
        const p = i === 0 ? 0.78 : Math.min(0.96, Math.max(0.28, 0.42 + r() * 0.55 - (i % 6 === 1 ? 0.18 : 0)));
        const id = Number(run(
          'INSERT INTO students (org_id, class_id, first_name, last_name, gender, username, created_by, parent_token, cod_prieten) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
          org, cid, first, last, g, makeStudentUsername(first, last), inv, crypto.randomBytes(18).toString('base64url'), cod(first),
        ).lastInsertRowid);
        // pe fiecare domeniu, copilul e puțin mai bun sau mai slab decât nivelul lui
        const dom = Object.fromEntries(Object.keys(IR.DOMENIU).map((k) => [k, (r() - 0.5) * 0.36]));
        elevi.push({ id, first, last, g, p, dom, xp: 0, coins: 0 });
      }
      clase.push({ id: cid, grade, inv, numeInv, elevi, copil, numeParinte });
    }
    const grele = new Set(); // lecțiile unităților mai grele (mai multe greșeli)
    const corect = (e, l, plus = 0) => r() < Math.min(0.98, Math.max(0.05, e.p + (e.dom[IR.lectiaProgramei(l)?.domeniu] || 0) + plus - (grele.has(l) ? 0.3 : 0)));

    const raspuns = (o, cls, e, q, ok, cand, { sesiune = null, tema = null } = {}) => {
      const ans = ok ? q.choices[q.correctIndex] : q.choices.find((_, k) => k !== q.correctIndex) || '';
      run(
        'INSERT INTO answers (org_id, class_id, student_id, session_id, homework_id, subject, topic, lesson, cheie, prompt, answer, correct, exercise, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        o, cls.id, e.id, sesiune, tema, q.subject, q.topic || null, q.lectie, `${q.prompt}|${q.choices[q.correctIndex]}`.slice(0, 480), q.prompt, ans, ok ? 1 : 0,
        ok ? null : JSON.stringify({ subject: q.subject, topic: q.topic, prompt: q.prompt, choices: q.choices, correctIndex: q.correctIndex, lectie: q.lectie, ...(q.explicatie ? { explicatie: q.explicatie } : {}) }),
        cand,
      );
    };
    const temaNoua = (cls, { title, kind, lessons, subjects, fixed, options = {}, only = [], creata, due = null, closes = null, count }) =>
      Number(run(
        'INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, due_on, kind, show_answers, feedback, only_students, closes_at, options, fixed, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        org, cls.id, cls.inv, require('./routes/homework').codNou(), title, cls.grade, JSON.stringify(lessons), JSON.stringify(subjects), 'normal', count ?? fixed.length, due, kind,
        kind === 'test' ? 0 : 1, kind === 'test' ? 0 : 1, JSON.stringify(only), closes, JSON.stringify(options), JSON.stringify(fixed), creata,
      ).lastInsertRowid);
    const rezultat = (hid, e, ok, total, cand) =>
      run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct, attempts, xp, coins, first_at, last_at) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?)', hid, e.id, ok, total, ok, ok * 10, ok, cand, cand);

    for (const cls of clase) {
      const g = cls.grade;
      const lectii = (m) => IR.lectiiPe(g, m).sort((a, b) => a.ordine - b.ordine);
      const lec = { romana: lectii('romana'), matematica: lectii('matematica') };
      // jocurile de la clasă se joacă pe lecțiile jocurilor (catalogul), ca în aplicația adevărată
      const lecJoc = Object.fromEntries(materiiJoc(g).map((m) => {
        const j = lectiiJoc(g, m);
        // la CP, română și matematică vin din programă (catalogul jocurilor nu le are pe unități)
        return [m, j.length ? j : (lec[m] || []).map((l) => ({ ...l, unitate: `0|${m}|${l.unitate}` }))];
      }).filter(([, ls]) => ls.length));
      const materiiCls = Object.keys(lecJoc);
      // o unitate mai grea la română și la matematică (a doua predată): harta greșelilor are ce arăta
      for (const m of IR.MATERII.filter((x) => lecJoc[x])) {
        const u = [...new Set(lecJoc[m].map((l) => l.unitate))][1];
        for (const l of lecJoc[m]) if (l.unitate === u) grele.add(l.id);
      }

      // ---------- evaluarea inițială ÎR (acum 6 săptămâni) și cea de progres (săptămâna trecută) ----------
      const evaluari = { initiala: {}, progres: {} };
      for (const [tip, zile] of [['initiala', 44], ['progres', 5]]) {
        for (const m of IR.MATERII) {
          const { sursa, intrebari } = IR.intrebariEvaluare(g, m, tip, g === 0 ? 10 : 15);
          if (intrebari.length < 8) continue;
          const creata = laOra(zileInUrma(zile), 9);
          const hid = temaNoua(cls, {
            title: `${tip === 'initiala' ? 'Evaluare inițială' : 'Evaluare de progres'} · ${IR.NUME_MATERIE[m]}`, kind: 'test',
            lessons: [...new Set(intrebari.map((q) => q.lectie))], subjects: [m], fixed: intrebari, options: { ir: tip, subject: m, sursa }, creata,
          });
          evaluari[tip][m] = hid;
          for (const e of cls.elevi) {
            let ok = 0;
            const cand = laOra(zileInUrma(zile - (e.id % 2)), 10, e.id % 50);
            for (const q of intrebari) {
              // la evaluarea de progres, copiii din grupele ÎR au urcat mai mult
              const c = corect(e, q.lectie, tip === 'progres' ? (e.inGrupa ? 0.16 : 0.05) : 0);
              ok += c;
              raspuns(org, cls, e, q, c, cand, { tema: hid });
            }
            rezultat(hid, e, ok, intrebari.length, cand);
          }
        }
        // grupele se fac după evaluarea inițială
        if (tip === 'initiala') {
          const rez = Object.fromEntries(IR.MATERII.map((m) => [m, evaluari.initiala[m] ? IR.rezultateEvaluare(one('SELECT * FROM homework WHERE id = ?', evaluari.initiala[m])) : new Map()]));
          // câte o grupă pe materie: cei 6 copii cu cele mai slabe rezultate (un copil e într-o singură grupă)
          const luati = new Set();
          const propuse = IR.MATERII.map((m, k) => {
            const elevi = cls.elevi
              .filter((e) => !luati.has(e.id) && rez[m].get(e.id))
              .sort((a, b) => rez[m].get(a.id).procent - rez[m].get(b.id).procent)
              .slice(0, 6)
              .map((e) => e.id);
            elevi.forEach((id) => luati.add(id));
            return { nume: `Grupa ÎR ${k + 1} · ${IR.NUME_MATERIE[m]}`, elevi };
          }).filter((gp) => gp.elevi.length);
          cls.grupe = [];
          propuse.forEach((gp, k) => {
            const materie = k === 0 ? 'romana' : 'matematica';
            const zileG = k === 0 ? [1, 3] : [2, 4];
            const ora = k === 0 ? '12:00–12:45' : '13:00–13:45';
            const gid = Number(run('INSERT INTO ir_grupe (org_id, class_id, nume, materie, zile, ora, elevi, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', org, cls.id, gp.nume, propuse.length > 1 ? materie : 'ambele', JSON.stringify(zileG), ora, JSON.stringify(gp.elevi), cls.inv, laOra(zileInUrma(40), 14)).lastInsertRowid);
            cls.grupe.push({ id: gid, elevi: gp.elevi, zile: zileG, materie: propuse.length > 1 ? materie : 'ambele' });
            for (const id of gp.elevi) {
              const e = cls.elevi.find((x) => x.id === id);
              e.inGrupa = true;
              // un copil încă fără acordul părintelui, ca să se vadă și acest caz
              const faraAcord = id === gp.elevi[gp.elevi.length - 1];
              run('INSERT INTO ir_elevi (student_id, class_id, acord_la) VALUES (?, ?, ?)', id, cls.id, faraAcord ? null : plusZile(ziIso(zileInUrma(40)), id % 3));
            }
          });
        }
      }

      // ---------- ședințele ÎR (catalogul) ----------
      for (const gp of cls.grupe || []) {
        const sursaG = Math.max(0, g - 1);
        for (const d of zileDeScoala(38)) {
          if (!gp.zile.includes(d.getUTCDay())) continue;
          const materie = gp.materie === 'ambele' ? (d.getUTCDay() % 2 ? 'romana' : 'matematica') : gp.materie;
          const ls = IR.lectiiPe(sursaG, materie).filter((l) => ['citire', 'calcul', 'limba', 'numere', 'probleme'].includes(l.domeniu));
          const l = ls.length ? ls[Math.floor(r() * ls.length)] : null;
          const prezenti = gp.elevi.filter(() => r() > 0.1);
          run(
            'INSERT INTO ir_sedinte (grupa_id, zi, materie, lectie, tema, inscrisi, prezenti, created_by, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            gp.id, ziIso(d), materie, l?.id || null, l?.titlu || 'Exersare pe grupă', JSON.stringify(gp.elevi), JSON.stringify(prezenti), cls.inv, laOra(d, 13),
          );
        }
        // planul individualizat (PII) pentru primii doi copii ai grupei
        for (const id of gp.elevi.slice(0, 2)) {
          const e = cls.elevi.find((x) => x.id === id);
          const slabe = Object.entries(e.dom).sort((a, b) => a[1] - b[1]).map(([k]) => k).filter((k) => IR.OBIECTIV[k]).slice(0, 3);
          const obiective = slabe.map((k) => ({ materie: IR.DOMENIU[k].materie, domeniu: k, obiectiv: IR.OBIECTIV[k], activitati: IR.ACTIVITATI, termen: plusZile(ziIso(acum()), 30), stare: 'in_curs', start: Math.round(100 * Math.max(0.2, e.p + e.dom[k] - 0.1)) }));
          run(
            'INSERT INTO ir_pii (student_id, class_id, inceput, revizuire, obiective, sprijin, familie, responsabil, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            id, cls.id, ziIso(zileInUrma(38)), plusZile(ziIso(acum()), 30), JSON.stringify(obiective),
            'Ore remediale în grupă mică, de 2 ori pe săptămână; sarcini scurte, cu sprijin vizual; lauda pentru fiecare pas.',
            'Părintele vede tema de recuperare în linkul pentru părinți și îl încurajează pe copil să o facă (10–15 minute pe zi).',
            cls.numeInv, cls.inv,
          );
        }
        // tema de recuperare acasă pentru primul copil al grupei
        const e0 = cls.elevi.find((x) => x.id === gp.elevi[0]);
        const materie = gp.materie === 'matematica' ? 'matematica' : 'romana';
        const domenii = IR.DOMENII[materie].map(([k]) => k).sort((a, b) => e0.dom[a] - e0.dom[b]).slice(0, 2);
        const intrebari = IR.intrebariRecuperare(g, materie, domenii, 10, 'usor');
        if (intrebari.length >= 5) {
          const creata = laOra(zileInUrma(6), 15);
          const hid = temaNoua(cls, {
            title: `Tema de recuperare · ${IR.NUME_MATERIE[materie]}`, kind: 'tema', lessons: [...new Set(intrebari.map((q) => q.lectie))], subjects: [materie], fixed: intrebari,
            options: { ir_recuperare: true, subject: materie, domenii }, only: [e0.id], creata, due: plusZile(ziIso(acum()), 1),
          });
          let ok = 0;
          const cand = laOra(zileInUrma(4), 18);
          for (const q of intrebari) {
            const c = corect(e0, q.lectie, 0.15);
            ok += c;
            raspuns(org, cls, e0, q, c, cand, { tema: hid });
          }
          rezultat(hid, e0, ok, intrebari.length, cand);
        }
      }

      // ---------- jocurile de la clasă (ultimele 5 săptămâni), pe lecțiile predate ----------
      const predate = Object.fromEntries(materiiCls.map((m) => [m, []]));
      const zileJoc = zileDeScoala(36);
      // română și matematică se joacă mai des decât celelalte materii
      const pondere = materiiCls.flatMap((m) => Array(IR.MATERII.includes(m) ? 3 : 1).fill(m));
      zileJoc.forEach((d, k) => {
        for (const m of materiiCls) {
          // progresul prin programă: la română și matematică de la ~35% la ~65% din lecțiile anului;
          // celelalte materii au puține lecții în jocuri și sunt parcurse toate până acum
          const fr = IR.MATERII.includes(m) ? 0.35 + (0.3 * k) / zileJoc.length : 0.4 + (0.6 * (k + 1)) / zileJoc.length;
          const pana = Math.max(1, Math.round(lecJoc[m].length * fr));
          for (const l of lecJoc[m].slice(0, pana)) if (!predate[m].some((x) => x.l.id === l.id)) predate[m].push({ l, zi: ziIso(d) });
        }
        for (let sesiune = 0; sesiune < 2; sesiune++) {
        if (r() > (sesiune ? 0.4 : 0.85)) continue; // nu se joacă în fiecare zi
        const m = sesiune ? alege(pondere) : k % 2 ? 'matematica' : 'romana';
        const recente = (predate[m] || []).slice(-4);
        if (!recente.length) continue;
        const l = recente[Math.floor(r() * recente.length)].l;
        const qs = intrebariLectie(l.id);
        if (qs.length < 3) continue;
        const cand = laOra(d, 9 + ((k + sesiune * 2) % 5), 15);
        const sid = Number(run('INSERT INTO game_sessions (org_id, class_id, user_id, game_id, started_at, ended_at) VALUES (?, ?, ?, ?, ?, ?)', org, cls.id, cls.inv, 'tara-tara', cand, cand).lastInsertRowid);
        for (const e of amesteca(cls.elevi).slice(0, 14 + Math.floor(r() * 10))) {
          let ok = 0;
          for (const q of qs) {
            const c = corect(e, l.id);
            ok += c;
            raspuns(org, cls, e, q, c, cand, { sesiune: sid });
          }
          const won = ok >= Math.ceil(qs.length * 0.6) ? 1 : 0;
          const xp = ok * 10 + (won ? 20 : 0);
          run('INSERT INTO game_results (session_id, student_id, correct, won, xp, coins, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', sid, e.id, ok, won, xp, ok + (won ? 3 : 0), cand);
          e.xp += xp;
          e.coins += ok + (won ? 3 : 0);
        }
        }
      });
      // unitățile la care s-a lucrat în joc acoperă și lecțiile mai vechi ale unității (exersate în timp)
      for (const m of materiiCls)
        for (const { l, zi } of predate[m]) {
          const qs = intrebariLectie(l.id).slice(0, 3);
          if (!qs.length) continue;
          const cand = laOra(new Date(Date.parse(`${zi}T12:00:00Z`)), 12, 30);
          for (const e of amesteca(cls.elevi).slice(0, 18))
            for (const q of qs) raspuns(org, cls, e, q, corect(e, l.id, IR.MATERII.includes(m) ? 0.06 : 0.12), cand, {});
        }
      // recapitularea lecțiilor predate (de la clasa I; la CP nu se face): unele sunt de recapitulat chiar azi
      if (g >= 1) for (const m of IR.MATERII.filter((x) => predate[x]))
        for (const { l, zi } of predate[m]) {
          const varsta = Math.round((Date.now() - Date.parse(`${zi}T12:00:00Z`)) / 864e5);
          const step = varsta > 30 ? 3 : varsta > 7 ? 2 : varsta > 1 ? 1 : 0;
          const due = step >= 3 ? null : plusZile(zi, [1, 7, 30][step] + (step ? [0, 1, 7][step] : 0));
          run("INSERT OR IGNORE INTO recaps (class_id, lesson, taught_on, step, due_on, last_on, last_result, source) VALUES (?, ?, ?, ?, ?, ?, ?, 'auto')", cls.id, l.id, zi, step, due && due < ziIso(acum()) ? ziIso(acum()) : due, step ? plusZile(zi, 1) : null, step ? 'bine' : null);
        }
      // câteva lecții de reluat chiar azi (recapitularea zilei are mereu ce arăta)
      if (g >= 1)
        run(`UPDATE recaps SET due_on = ?, step = MAX(step, 1), last_on = COALESCE(last_on, taught_on) WHERE class_id = ? AND lesson IN (
               SELECT lesson FROM recaps WHERE class_id = ? AND taught_on < ? ORDER BY taught_on DESC LIMIT 3 OFFSET 1)`, ziIso(acum()), cls.id, cls.id, ziIso(zileInUrma(1)));

      // ---------- temele obișnuite: una încheiată, una deschisă ----------
      for (const [k, zile] of [[0, 12], [1, 2]]) {
        const m = k ? 'matematica' : 'romana';
        const ls = predate[m].slice(-3 - k * 2, predate[m].length - k * 2).map((x) => x.l);
        const fixed = ls.flatMap((l) => intrebariLectie(l.id).slice(0, 4)).slice(0, 10);
        if (fixed.length < 5) continue;
        const creata = laOra(zileInUrma(zile), 14);
        const hid = temaNoua(cls, { title: `Tema: ${ls.at(-1).titlu}`.slice(0, 80), kind: 'tema', lessons: ls.map((l) => l.id), subjects: [m], fixed, creata, due: plusZile(ziIso(zileInUrma(zile)), 4) });
        for (const e of cls.elevi) {
          if (r() < (k ? 0.35 : 0.12)) continue; // nu toți au făcut-o (încă)
          let ok = 0;
          const cand = laOra(zileInUrma(Math.max(0, zile - 1)), 17, e.id % 60);
          for (const q of fixed) {
            const c = corect(e, q.lectie);
            ok += c;
            raspuns(org, cls, e, q, c, cand, { tema: hid });
          }
          rezultat(hid, e, ok, fixed.length, cand);
          e.xp += ok * 10;
          e.coins += ok;
        }
      }

      // ---------- citirea fluentă: la CP o primă probă (cuvinte scurte), la I–IV una la început și una acum ----------
      if (g === 0)
        for (const e of cls.elevi) {
          const citite = Math.max(3, Math.round(6 + e.p * 22 + r() * 5));
          const gr = Math.max(0, Math.round((1 - e.p) * 5 + r() * 2));
          run(
            'INSERT INTO lectura_fluenta (org_id, class_id, student_id, created_by, zi, titlu, nivel, cuvinte, citite, gresite, secunde, cpm, acuratete, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 60, ?, ?, ?)',
            org, cls.id, e.id, cls.inv, ziIso(zileInUrma(6)), 'Ana și ursul', 0, 40, citite, Math.min(gr, citite - 1), citite - Math.min(gr, citite - 1), Math.round((100 * (citite - Math.min(gr, citite - 1))) / citite), laOra(zileInUrma(6), 11),
          );
        }
      if (g >= 1) {
        const norma = [0, 45, 70, 90, 110][g];
        const titluri = ['', 'Iepurașul și morcovul', 'Ursul brun din Carpați', 'Castelul de nisip', 'Drumul apei'];
        for (const [zile, plus] of [[40, 0], [7, 12]]) {
          for (const e of cls.elevi) {
            const cuvinte = 140;
            const citite = Math.min(cuvinte, Math.round(norma * (0.45 + e.p * 0.75) + (e.inGrupa ? plus * 1.3 : plus) + r() * 8));
            const gresite = Math.min(citite - 1, Math.round((1 - e.p) * 9 + r() * 2 - plus / 8));
            const gr = Math.max(0, gresite);
            run(
              'INSERT INTO lectura_fluenta (org_id, class_id, student_id, created_by, zi, titlu, nivel, cuvinte, citite, gresite, secunde, cpm, acuratete, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 60, ?, ?, ?)',
              org, cls.id, e.id, cls.inv, ziIso(zileInUrma(zile)), titluri[g], g, cuvinte, citite, gr, citite - gr, Math.round((100 * (citite - gr)) / citite), laOra(zileInUrma(zile), 11),
            );
          }
        }
      }

      // ---------- înțelegerea textului: biletele de lectură pe niveluri (L = literal, I = inferențial, C = critic) ----------
      const LECTURI = {
        0: ['Ana și ursul', [['L', 'Cu cine s-a jucat Ana?', 'cu ursulețul', ['cu pisica', 'cu fratele']], ['L', 'Unde s-au jucat?', 'în parc', ['la mare', 'în pădure']], ['I', 'De ce era Ana veselă?', 'și-a găsit ursulețul', ['a plouat', 'a pierdut mingea']], ['C', 'Ce ai face tu dacă ai găsi o jucărie pierdută?', 'o duc celui care a pierdut-o', ['o ascund', 'o arunc']]]],
        1: ['Iepurașul și morcovul', [['L', 'Ce a găsit iepurașul în grădină?', 'un morcov mare', ['un măr', 'o ciupercă']], ['L', 'Cine l-a ajutat să-l scoată?', 'prietenii lui', ['vulpea', 'nimeni']], ['I', 'De ce n-a putut scoate morcovul singur?', 'era prea mare', ['era prea mic', 'nu-i plăcea']], ['C', 'Ce ne învață povestea?', 'împreună reușim mai ușor', ['e bine să fii singur', 'morcovii sunt mici']]]],
        2: ['Ursul brun din Carpați', [['L', 'Unde trăiește ursul brun?', 'în pădurile munților', ['la malul mării', 'în deșert']], ['L', 'Ce face ursul iarna?', 'doarme în bârlog', ['zboară spre sud', 'înoată']], ['I', 'De ce mănâncă ursul mult toamna?', 'ca să aibă rezerve pentru iarnă', ['pentru că e supărat', 'ca să slăbească']], ['C', 'Cum ne purtăm când vizităm pădurea?', 'păstrăm liniștea și curățenia', ['lăsăm gunoaie', 'facem gălăgie']]]],
        3: ['Castelul de nisip', [['L', 'Cu ce au construit copiii castelul?', 'cu nisip ud', ['cu pietre', 'cu lemne']], ['L', 'Ce a stricat castelul?', 'un val mai mare', ['vântul', 'un câine']], ['I', 'Cum s-au simțit copiii la final?', 'triști, apoi hotărâți să-l refacă', ['supărați pe toți', 'indiferenți']], ['C', 'Ce ai fi făcut tu ca să protejezi castelul?', 'l-aș fi construit mai departe de apă', ['l-aș fi lăsat așa', 'aș fi plecat acasă']]]],
        4: ['Drumul apei', [['L', 'De unde pornește picătura de apă?', 'dintr-un izvor de munte', ['dintr-o fântână', 'din mare']], ['L', 'În ce se varsă râul?', 'în mare', ['într-un lac mic', 'în pământ']], ['I', 'De ce se încălzește apa și urcă în nori?', 'din cauza căldurii soarelui', ['din cauza vântului', 'din cauza pietrelor']], ['C', 'De ce e important să nu poluăm râurile?', 'apa curată e necesară tuturor viețuitoarelor', ['pentru că râurile sunt reci', 'nu e important']]]],
      };
      const [titluL, qsL] = LECTURI[g];
      for (const [zile, plus] of [[20, -0.05], [6, 0.04]]) {
        const fixed = qsL.map(([nivel, prompt, corectL, gresite]) => {
          const choices = amesteca([corectL, ...gresite]);
          return { subject: 'romana', topic: `Lectură: ${titluL}`, prompt, choices, correctIndex: choices.indexOf(corectL), nivel };
        });
        const creata = laOra(zileInUrma(zile), 10, 30);
        const hid = Number(run(
          "INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, kind, show_answers, feedback, only_students, closes_at, options, fixed, active, created_at) VALUES (?, ?, ?, ?, ?, ?, '[]', ?, 'normal', ?, 'bilet', 1, 1, '[]', ?, ?, ?, 0, ?)",
          org, cls.id, cls.inv, require('./routes/homework').codNou(), `📖 ${titluL}`, Math.max(1, g), JSON.stringify(['romana']), fixed.length, laOra(zileInUrma(zile), 11).replace(' ', 'T') + '.000Z', JSON.stringify({ lectura: `demo-${g}` }), JSON.stringify(fixed), creata,
        ).lastInsertRowid);
        for (const e of cls.elevi) {
          if (r() < 0.05) continue;
          let ok = 0;
          for (const q of fixed) {
            const c = r() < Math.min(0.97, e.p + plus - (q.nivel === 'C' ? 0.12 : q.nivel === 'I' ? 0.06 : 0));
            ok += c;
            raspuns(org, cls, e, { ...q, lectie: null }, c, creata, { tema: hid });
          }
          rezultat(hid, e, ok, fixed.length, creata);
        }
      }

      // ---------- lecțiile animate predate la tablă (Modul Predare) și planul zilei ----------
      const animate = lectiiAnimate(g);
      const pred = animate.slice(0, Math.max(6, Math.round(animate.length * 0.3)));
      pred.forEach((id, k) => {
        const zile = Math.max(1, Math.round(70 - (68 * k) / pred.length));
        run('INSERT INTO class_lectii_predate (class_id, lectie, user_id, nivel, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, id, cls.inv, g >= 2 && k % 4 === 0 ? 'complet' : 'baza', laOra(zileInUrma(zile), 9 + (k % 3), 10));
        if (k % 5 === 0) run('INSERT INTO class_lectii_predate (class_id, lectie, user_id, nivel, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, id, cls.inv, 'baza', laOra(zileInUrma(Math.max(1, zile - 9)), 10, 40));
      });
      const urm = animate[pred.length] || animate[0];
      const plan = (gata) => [
        { icon: '🔁', text: 'Recapitularea de azi (5 minute)', minute: 5, link: `/clasa/${cls.id}/recapitulare`, gata },
        ...(urm ? [{ icon: '🎬', text: 'Lecția animată nouă', minute: 15, link: `/lectie-animata.html?l=${urm}&mod=predare&clasa=${cls.id}`, gata }] : []),
        { icon: '🎮', text: 'Joc la tablă pe lecția de azi', minute: 10, link: null, gata },
        { icon: '🎟️', text: 'Biletul de ieșire', minute: 3, link: `/clasa/${cls.id}/bilet`, gata: false },
      ];
      run('INSERT INTO class_plan (class_id, zi, pasi, updated_at) VALUES (?, ?, ?, ?)', cls.id, ziIso(zileInUrma(1)), JSON.stringify(plan(true)), laOra(zileInUrma(1), 8));
      run('INSERT INTO class_plan (class_id, zi, pasi, updated_at) VALUES (?, ?, ?, ?)', cls.id, ziIso(acum()), JSON.stringify(plan(false).map((p, i) => ({ ...p, gata: i === 0 }))), laOra(acum(), 7, 50));

      // ---------- steluțele clasei, mesajul pentru părinți, diplomele ----------
      const motive = ['ajutor', 'atentie', 'curaj', 'efort', 'prietenie', 'ordine', 'liniste', 'idee'];
      for (const d of zileDeScoala(18)) for (const e of amesteca(cls.elevi).slice(0, 3)) run('INSERT INTO class_stele (class_id, student_id, motiv, user_id, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, e.id, alege(motive), cls.inv, laOra(d, 12));
      for (const w of [lunea(zileInUrma(7)), lunea(acum())])
        run('INSERT OR IGNORE INTO weekly_notes (class_id, week, student_id, text) VALUES (?, ?, 0, ?)', cls.id, w, 'Săptămâna aceasta am lucrat cu spor la citire și la calcul. Vă rog să-l încurajați pe copil să facă 10 minute pe zi din drumul de acasă. Vă mulțumesc!');
      for (const e of cls.elevi.filter((x) => x.p > 0.8).slice(0, 4))
        run("INSERT OR IGNORE INTO diplomas (student_id, class_id, kind, key, emoji, title, text, awarded_by, created_at) VALUES (?, ?, 'manual', ?, '🏆', 'Cel mai harnic cititor', 'Pentru că a citit în fiecare zi o poveste.', ?, ?)", e.id, cls.id, `demo-cititor-${e.id}`, cls.inv, laOra(zileInUrma(9), 12));

      // fiecare copil are măcar o steluță de la clasă
      for (const e of cls.elevi) run('INSERT INTO class_stele (class_id, student_id, motiv, user_id, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, e.id, alege(motive), cls.inv, laOra(zileInUrma(2 + (e.id % 20)), 11));

      // ---------- biletele de ieșire (încheiate), cu feedbackul copiilor ----------
      const predateRM = IR.MATERII.flatMap((m) => (predate[m] || []).map((x) => ({ ...x, m })));
      for (const [k, zile] of [[0, 15], [1, 8], [2, 3], [3, 1]]) {
        const x = predateRM.filter((y) => y.m === (k % 2 ? 'matematica' : 'romana')).at(-1 - k);
        if (!x) continue;
        const fixed = intrebariLectie(x.l.id).slice(0, 3);
        if (fixed.length < 3) continue;
        const creata = laOra(zileInUrma(zile), 11, 40);
        const hid = temaNoua(cls, { title: `Bilet: ${x.l.titlu}`.slice(0, 80), kind: 'bilet', lessons: [x.l.id], subjects: [x.m], fixed, creata, closes: laOra(zileInUrma(zile), 12, 10).replace(' ', 'T') + '.000Z' });
        run('UPDATE homework SET active = 0 WHERE id = ?', hid);
        for (const e of cls.elevi) {
          if (r() < 0.06) continue; // absenți
          let ok = 0;
          for (const q of fixed) {
            const c = corect(e, x.l.id, 0.12);
            ok += c;
            raspuns(org, cls, e, q, c, creata, { tema: hid });
          }
          rezultat(hid, e, ok, 3, creata);
          run('UPDATE homework_results SET feedback = ? WHERE homework_id = ? AND student_id = ?', ok === 3 ? 'bine' : ok === 2 ? 'aproape' : 'greu', hid, e.id);
        }
      }

      // ---------- fișele de lucru (completate online de copii) ----------
      for (const [k, zile] of [[0, 10], [1, 4]]) {
        const m = k ? 'matematica' : 'romana';
        const ls = (predate[m] || []).slice(-4 - k * 2, (predate[m] || []).length - k * 2).map((x) => x.l);
        const qs = ls.flatMap((l) => intrebariLectie(l.id).slice(0, 3)).slice(0, 10);
        if (qs.length < 6) continue;
        const creata = laOra(zileInUrma(zile), 13);
        const hid = temaNoua(cls, {
          title: `Fișă: ${ls.at(-1).titlu}`.slice(0, 80), kind: 'fisa', lessons: ls.map((l) => l.id), subjects: [m], fixed: { A: qs }, count: qs.length, creata,
          options: { variante: 1, tip: 'variante', nume: true, raspunsuri: true, reflectie: false, online: true, rezultate: true },
        });
        for (const e of cls.elevi) {
          if (r() < 0.15) continue;
          let ok = 0;
          const cand = laOra(zileInUrma(zile), 13, 20 + (e.id % 30));
          for (const q of qs) {
            const c = corect(e, q.lectie, 0.12);
            ok += c;
            raspuns(org, cls, e, q, c, cand, { tema: hid });
          }
          rezultat(hid, e, ok, qs.length, cand);
        }
      }

      // ---------- Evaluarea Națională (II și IV): câte un test de antrenament dat, cu punctajele pe itemi ----------
      if (g === 2 || g === 4) {
        const EN = require('./evaluare-nationala');
        const probe = EN.probePentru(g).filter((p) => p.teste.length);
        for (const [k, p] of [...new Set([probe[g === 2 ? 1 : 0], probe[probe.length - 1]].filter(Boolean))].entries()) {
          const test = EN.testul(p.teste[0].id);
          const zile = k === 0 ? 16 : 5;
          const sid = Number(run('INSERT INTO en_sesiuni (class_id, test_id, zi, created_by, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, test.id, ziIso(zileInUrma(zile)), cls.inv, laOra(zileInUrma(zile), 8)).lastInsertRowid);
          for (const [i, e] of cls.elevi.entries()) {
            if (i % 12 === 5) {
              run('INSERT INTO en_punctaje (sesiune_id, student_id, absent, puncte) VALUES (?, ?, 1, ?)', sid, e.id, JSON.stringify(test.itemi.map(() => null)));
              continue;
            }
            const forta = 0.42 + ((e.id * 37) % 50) / 100; // fiecare copil are puterea lui, aceeași la toate testele
            const puncte = test.itemi.map((it, j) => {
              const greu = it.tip === 'redactare' || it.tip === 'raspuns-deschis' || j % 5 === 3 ? 0.22 : 0;
              if (r() < 0.04) return null;
              return Math.max(0, Math.min(it.max, Math.round(it.max * (forta - greu + (r() - 0.5) * 0.5))));
            });
            run('INSERT INTO en_punctaje (sesiune_id, student_id, absent, puncte) VALUES (?, ?, 0, ?)', sid, e.id, JSON.stringify(puncte));
          }
        }
        // după Evaluarea Națională (exemplu): structura fiecărei probe e luată din testul de antrenament 4, ca să nu
        // inventăm o structură oficială; punctajele, ciornele PII, câteva planuri finale și câțiva părinți informați
        for (const p of EN.probePentru(g)) {
          const t4 = p.teste.find((x) => x.nr === 4) || p.teste[0];
          if (!t4) continue;
          const test = EN.testul(t4.id);
          const itemi = test.itemi.map((it) => ({ nr: String(it.nr), max: it.max, arie: it.arie, descriere: 'exemplu (structura testului de antrenament 4)' }));
          const sid = Number(run("INSERT INTO en_sesiuni (class_id, test_id, zi, created_by, created_at, tip, itemi) VALUES (?, ?, ?, ?, ?, 'real', ?)", cls.id, p.cheie, ziIso(zileInUrma(3)), cls.inv, laOra(zileInUrma(2), 15), JSON.stringify(itemi)).lastInsertRowid);
          for (const [i, e] of cls.elevi.entries()) {
            if (i % 13 === 7) {
              run('INSERT INTO en_punctaje (sesiune_id, student_id, absent, puncte) VALUES (?, ?, 1, ?)', sid, e.id, JSON.stringify(itemi.map(() => null)));
              continue;
            }
            const forta = 0.45 + ((e.id * 37) % 50) / 100;
            const puncte = test.itemi.map((it, j) => {
              const greu = it.tip === 'redactare' || it.tip === 'raspuns-deschis' || j % 5 === 3 ? 0.2 : 0;
              if (r() < 0.03) return null;
              return Math.max(0, Math.min(it.max, Math.round(it.max * (forta - greu + (r() - 0.5) * 0.45))));
            });
            run('INSERT INTO en_punctaje (sesiune_id, student_id, absent, puncte) VALUES (?, ?, 0, ?)', sid, e.id, JSON.stringify(puncte));
          }
        }
        const numeInv = one('SELECT name FROM users WHERE id = ?', cls.inv)?.name || '';
        EN.faCiorne({ id: cls.id, grade: g }, cls.inv, numeInv);
        for (const [i, e] of cls.elevi.entries()) {
          if (i % 3 === 0) run("UPDATE en_pii SET stare = 'final' WHERE student_id = ? AND class_id = ?", e.id, cls.id);
          if (i % 4 === 0) run('UPDATE en_pii SET informat_la = ? WHERE student_id = ? AND class_id = ?', ziIso(zileInUrma(1)), e.id, cls.id);
        }
      }

      // ---------- evaluarea finală (I–IV): testul de matematică dat și trecut, cu calificativele confirmate pe jumătate;
      // la a IV-a și testul de limba română, cu toate calificativele confirmate și măsurile rescrise de învățător ----------
      if (g >= 1 && g <= 4) {
        const EF = require('./evaluare-finala');
        const materii = g === 4 ? ['matematica', 'romana'] : ['matematica'];
        for (const [k, m] of materii.entries()) {
          const test = EF.teste().get(`${g}-${m}-final`);
          if (!test) continue;
          const zi = ziIso(zileInUrma(k ? 4 : 9));
          const sid = Number(run('INSERT INTO ef_sesiuni (class_id, test_id, zi, created_by, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, test.id, zi, cls.inv, laOra(zileInUrma(k ? 4 : 9), 9)).lastInsertRowid);
          for (const [i, e] of cls.elevi.entries()) {
            if (i % 11 === 6) {
              run('INSERT INTO ef_punctaje (sesiune_id, student_id, absent, puncte) VALUES (?, ?, 1, ?)', sid, e.id, JSON.stringify(test.itemi.map(() => null)));
              continue;
            }
            const forta = 0.45 + ((e.id * 37) % 50) / 100;
            const puncte = test.itemi.map((it) => {
              const greu = it.nivel === 'rationament' ? 0.2 : 0;
              if (r() < 0.03) return null;
              return Math.max(0, Math.min(it.max, Math.round(it.max * (forta - greu + (r() - 0.5) * 0.45))));
            });
            const confirmat = k === 1 || i % 2 === 0 ? EF.propune(test, puncte) : null;
            run('INSERT INTO ef_punctaje (sesiune_id, student_id, absent, puncte, calificativ) VALUES (?, ?, 0, ?, ?)', sid, e.id, JSON.stringify(puncte), confirmat);
          }
          if (k === 1) {
            const sRow = one('SELECT * FROM ef_sesiuni WHERE id = ?', sid);
            EF.salveazaMasuri(sRow, EF.raport(sRow).ciorna_masuri + '\n(Măsuri discutate în comisia metodică.)');
          }
        }
      }

      // ---------- evaluarea inițială (I–IV), la începutul anului, din materia anului trecut: toate materiile cu test inițial,
      // cu rezultate ceva mai slabe decât la final (ca să se vadă comparația), calificativele confirmate ----------
      if (g >= 1 && g <= 4) {
        const EF = require('./evaluare-finala');
        const ziInit = [`${an.slice(0, 4)}-09-16`, ziIso(zileInUrma(1))].sort()[0];
        for (const m of Object.keys(EF.MATERII_INITIAL[g])) {
          const test = EF.teste().get(`${g}-${m}-initial`);
          if (!test) continue;
          const sid = Number(run('INSERT INTO ef_sesiuni (class_id, test_id, zi, created_by, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, test.id, ziInit, cls.inv, `${ziInit} 10:00:00`).lastInsertRowid);
          for (const [i, e] of cls.elevi.entries()) {
            if (i % 13 === 4) {
              run('INSERT INTO ef_punctaje (sesiune_id, student_id, absent, puncte) VALUES (?, ?, 1, ?)', sid, e.id, JSON.stringify(test.itemi.map(() => null)));
              continue;
            }
            const forta = 0.36 + ((e.id * 37) % 50) / 100;
            const puncte = test.itemi.map((it) => {
              const greu = it.nivel === 'rationament' ? 0.2 : 0;
              return Math.max(0, Math.min(it.max, Math.round(it.max * (forta - greu + (r() - 0.5) * 0.45))));
            });
            run('INSERT INTO ef_punctaje (sesiune_id, student_id, absent, puncte, calificativ) VALUES (?, ?, 0, ?, ?)', sid, e.id, JSON.stringify(puncte), EF.propune(test, puncte));
          }
          const sRow = one('SELECT * FROM ef_sesiuni WHERE id = ?', sid);
          EF.salveazaMasuri(sRow, EF.raport(sRow).ciorna_masuri);
        }
      }

      // ---------- raportul anual (CP: Anexa 1, clasa I: Anexa 2): limbajul confirmat, la cognitiv propunerile încă de confirmat,
      // trei rapoarte finale, primele două trimise părinților (primul copil e al părintelui demo al clasei) ----------
      if (g <= 1) {
        const CP = require('./raport-cp');
        const c0 = { id: cls.id, grade: g };
        CP.confirma(c0, { domeniu: 'limbaj' }, cls.inv);
        for (const e of cls.elevi.slice(0, 3)) {
          const prop = CP.propuneri(c0).get(e.id) || {};
          const niv = {};
          for (const c of CP.anexa(g).competente) niv[c.cheie] = prop[c.cheie]?.nivel ?? (e.p > 0.66 ? 2 : e.p > 0.33 ? 1 : 0);
          CP.seteazaNiveluri(c0, e.id, niv, cls.inv);
          const txt = CP.ciornaAprecieri(niv, {}, g);
          CP.salveazaElev(c0, e.id, { puncte_tari: txt.puncte_tari || '- Participă cu plăcere la activități.', de_lucrat: txt.de_lucrat || '- Exersarea scrisului de mână, cu sprijin acasă.', stare: 'final' }, cls.inv);
        }
        for (const e of cls.elevi.slice(0, 2)) CP.trimite(c0, e.id, true, cls.inv);
      }

      // ---------- testele de unitate (de la clasa I): unitățile terminate, cu calificativele puse ----------
      if (g >= 1) {
        const Ev = require('./evaluare');
        for (const m of materiiCls.filter((x) => x !== 'stiai').slice(0, 3)) {
          const facute = [...new Set(lecJoc[m].map((l) => l.unitate))].filter((u) => lecJoc[m].filter((l) => l.unitate === u).every((l) => predate[m].some((x) => x.l.id === l.id)));
          facute.slice(0, IR.MATERII.includes(m) ? 2 : 1).forEach((u, k, toate) => {
            const ls = lecJoc[m].filter((l) => l.unitate === u);
            const fixed = ls.flatMap((l) => intrebariLectie(l.id)).slice(0, 10);
            if (fixed.length < 6) return;
            const zile = 20 - k * 12;
            const creata = laOra(zileInUrma(zile), 9);
            const hid = temaNoua(cls, { title: `Test: ${u.split('|')[2]}`.slice(0, 80), kind: 'test', lessons: ls.map((l) => l.id), subjects: [m], fixed, creata, options: { unitate: u, subject: m } });
            run('UPDATE homework SET active = 0 WHERE id = ?', hid);
            const ultimul = k === toate.length - 1 && IR.MATERII.includes(m);
            for (const e of cls.elevi) {
              if (r() < 0.05) continue;
              let ok = 0;
              const cand = laOra(zileInUrma(zile), 9, 30);
              for (const q of fixed) {
                const c = corect(e, q.lectie, 0.05);
                ok += c;
                raspuns(org, cls, e, q, c, cand, { tema: hid });
              }
              rezultat(hid, e, ok, fixed.length, cand);
              // la ultimul test, învățătorul n-a confirmat încă toate calificativele
              if (ultimul && r() < 0.4) continue;
              run('INSERT OR IGNORE INTO calificative (class_id, student_id, subject, homework_id, calificativ, user_id, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)', cls.id, e.id, m, hid, Ev.propune(Math.round((100 * ok) / fixed.length)), cls.inv, cand);
            }
          });
        }
        // calificativele pe module: modulul 1 pus, modulul 2 (cel de acum) pus la matematică și început la română
        const P = Ev.perioade(org).lista;
        const dinNivel = (e) => (e.p > 0.78 ? 'FB' : e.p > 0.62 ? 'B' : e.p > 0.45 ? 'S' : 'I');
        // la toate materiile la care s-a lucrat (așa cum le arată pagina calificativelor); la română, modulul 2 e pe jumătate
        const materiiCal = all('SELECT DISTINCT subject FROM answers WHERE class_id = ? AND subject IS NOT NULL', cls.id).map((x) => x.subject);
        const pune = (e, m, per, cal, zile) => run('INSERT OR IGNORE INTO calificative (class_id, student_id, subject, perioada, calificativ, user_id, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)', cls.id, e.id, m, per, cal, cls.inv, laOra(zileInUrma(zile), 15));
        for (const e of cls.elevi)
          for (const m of materiiCal) {
            const plus = IR.MATERII.includes(m) ? 0 : 0.1; // la materiile mai ușoare, calificative ceva mai bune
            pune(e, m, P[0].id, dinNivel({ p: e.p + plus }), 60);
            if (m !== 'romana' || r() < 0.6) pune(e, m, P[1].id, dinNivel({ p: e.p + plus + 0.04 }), 1);
          }
      }

      // ---------- mascota clasei și galeria cu picturi din Atelier ----------
      run('INSERT INTO class_mascota (class_id, specie, nume, created_at) VALUES (?, ?, ?, ?)', cls.id, ['puisor', 'catel', 'pisica', 'bufnita', 'delfin'][g], ['Piu', 'Azorel', 'Miți', 'Bufi', 'Stropi'][g], laOra(zileInUrma(70), 10));
      const PI = require('./demo-imagini');
      amesteca(cls.elevi).slice(0, 8).forEach((e, k) => {
        const scena = PI.SCENE[(k + g) % PI.SCENE.length];
        run('INSERT INTO student_desene (student_id, class_id, user_id, desen, titlu, mime, imagine, trimis, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
          e.id, cls.id, cls.inv, 'liber', PI.TITLURI[scena], 'image/png', PI.pictura(scena, e.id), k % 2, laOra(zileInUrma(3 + k * 2), 10, 20));
      });

      for (const e of cls.elevi) run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', e.xp, e.coins, e.id);
    }

    // ---------- întrebările scrise de învățători (intră în jocuri alături de cele din platformă) ----------
    const INTREBARI = [
      [1, 'matematica', 'Câte picioare au 2 găini?', '4', ['2', '6']],
      [1, 'romana', 'Câte silabe are cuvântul „ma-și-nă”?', '3', ['2', '4']],
      [1, 'romana', 'Care cuvânt începe cu sunetul „s”?', 'soare', ['lună', 'casă']],
      [2, 'matematica', 'Cât fac 5 × 4?', '20', ['9', '24']],
      [2, 'romana', 'Care este pluralul cuvântului „floare”?', 'flori', ['floare', 'florii']],
      [2, 'matematica', 'Câți centimetri are un metru?', '100', ['10', '1000']],
      [3, 'matematica', 'Cât este jumătate din 36?', '18', ['12', '16']],
      [3, 'romana', 'Ce parte de vorbire este cuvântul „frumos”?', 'adjectiv', ['substantiv', 'verb']],
      [3, 'stiinte', 'Ce dă plantelor culoarea verde?', 'clorofila', ['apa', 'pământul']],
      [4, 'matematica', 'Cât este 1000 − 375?', '625', ['725', '635']],
      [4, 'geografie', 'Care este cel mai lung râu din România?', 'Dunărea', ['Mureșul', 'Oltul']],
      [4, 'istorie', 'Cine a unit Țara Românească, Transilvania și Moldova în 1600?', 'Mihai Viteazul', ['Ștefan cel Mare', 'Vlad Țepeș']],
    ];
    for (const [g, subject, prompt, answer, wrong] of INTREBARI)
      run("INSERT INTO questions (org_id, created_by, grade, subject, kind, prompt, answer, wrong, level, created_at) VALUES (?, ?, ?, ?, 'alegere', ?, ?, ?, 'normal', ?)", org, clase.find((c) => c.grade === g).inv, g, subject, prompt, answer, JSON.stringify(wrong), laOra(zileInUrma(20 - g * 3), 19));
    for (const [g, prompt, answer, wrong] of [[3, 'How do you say „pisică” in English?', 'cat', ['dog', 'cow']], [4, 'Choose the colour: the sky is…', 'blue', ['green', 'red']], [2, 'Cum se spune „mulțumesc” în engleză?', 'thank you', ['hello', 'goodbye']]])
      run("INSERT INTO questions (org_id, created_by, grade, subject, kind, prompt, answer, wrong, level, created_at) VALUES (?, ?, ?, 'engleza', 'alegere', ?, ?, ?, 'normal', ?)", org, engleza, g, prompt, answer, JSON.stringify(wrong), laOra(zileInUrma(11), 18));

    // ---------- PRIMII: echipa, activitățile și structura arondată ----------
    const roluri = [[director, ['coordonator']], [engleza, ['consilier']], [contabila, ['financiar']], [proiect, ['raportare', 'administrativ']], [secretara, ['administrativ']]];
    for (const c of clase) roluri.push([c.inv, c.grade === 2 ? ['cadru_didactic', 'raportare'] : c.grade === 3 ? ['cadru_didactic', 'mate'] : ['cadru_didactic']]);
    for (const [uid, rs] of roluri) for (const rol of rs) run('INSERT INTO primii_echipa (org_id, user_id, rol, created_by) VALUES (?, ?, ?, ?)', org, uid, rol, director);
    run("INSERT INTO primii_structuri (class_id, structura) VALUES (?, 'Școala Primară Sânpetru (structură arondată)')", clase[4].id);
    // documentele proiectului (PDF-uri de probă)
    const PI = require('./demo-imagini');
    const DOCS = [
      ['grafic', 'Graficul activităților, anul școlar 2026–2027', 'grafic-activitati.pdf', ['Septembrie: aplicarea fisei MATE si evaluarea initiala', 'Octombrie - iunie: Scoala dupa Scoala, de luni pana joi, 14:00-16:00', 'Saptamanal: 2 ore remediale pe grupe la romana si matematica', 'Lunar: activitate cu parintii si o activitate extracurriculara', 'Iunie: evaluarea finala si raportul anual']],
      ['decizii', 'Decizia de constituire a echipei de proiect', 'decizie-echipa.pdf', ['Coordonator: Elena Vasilescu, director', 'Responsabil MATE: Dan Stoica', 'Responsabil raportare: Carmen Dobre', 'Consilier: Andreea Lungu', 'Cadre didactice: Ioana Marin, Ana Popa, Laura Ene']],
      ['procese', 'Proces-verbal: întâlnirea cu părinții din noiembrie', 'proces-verbal-parinti.pdf', ['Au participat 58 de parinti de la clasele CP - IV.', 'S-au prezentat activitatile Scoala dupa Scoala si orele remediale.', 'Parintii au primit fisa "Cum citim acasa, 10 minute pe zi".', 'S-a stabilit urmatoarea intalnire in ianuarie.']],
      ['prezenta', 'Lista de prezență „Școala după Școală”, decembrie', 'prezenta-sds-decembrie.pdf', ['Clasa pregatitoare A: 18 elevi inscrisi, prezenta medie 91%', 'Clasa I A: 18 elevi inscrisi, prezenta medie 88%', 'Clasa a II-a A: 18 elevi inscrisi, prezenta medie 93%', 'Clasa a III-a A: 18 elevi inscrisi, prezenta medie 87%', 'Clasa a IV-a A: 18 elevi inscrisi, prezenta medie 90%']],
      ['rapoarte', 'Raportul lunar de activitate, noiembrie', 'raport-noiembrie.pdf', ['125 de elevi in grupul tinta; 60 in grupele de invatare remediala', '105 ore remediale tinute; prezenta medie 90%', 'Progres la citire fluenta: +12 cuvinte/minut in medie', '45 de activitati cu elevii si 5 intalniri cu parintii']],
      ['mate', 'Planul de servicii pentru elevii din grupul țintă', 'plan-servicii.pdf', ['Servicii: masa calda, rechizite, sprijin la teme, consiliere', 'Elevii identificati cu risc primesc plan individualizat de interventie', 'Revizuirea planului: la sfarsitul fiecarui modul']],
    ];
    DOCS.forEach(([categorie, titlu, nume, linii], k) => {
      const buf = PI.pdf(titlu, linii);
      run('INSERT INTO primii_documente (org_id, categorie, titlu, nume, mime, marime, continut, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', org, categorie, titlu, nume, 'application/pdf', buf.length, buf, k % 2 ? clase[2].inv : director, laOra(zileInUrma(80 - k * 12), 13));
    });
    // 🗄️ documentele biroului (PDF-uri de probă, încărcate de directoarea școlii)
    require('./routes/documente-birou');
    [
      ['decizii', 'Decizia privind comisia de inventariere (exemplu)', 'decizie-inventariere.pdf', 12, ['Document de proba, cu date inventate.']],
      ['contracte', 'Contract de furnizare papetărie (exemplu)', 'contract-papetarie.pdf', 25, ['Document de proba, cu date inventate.', 'Furnizor: Papetaria Exemplu SRL (fictiv)']],
      ['adrese', 'Adresă către inspectorat (exemplu)', 'adresa-inspectorat.pdf', 4, ['Document de proba, cu date inventate.', 'Nu a fost trimisa nicaieri.']],
    ].forEach(([categorie, titlu, nume, n, linii]) => {
      const buf = PI.pdf(titlu, linii);
      run('INSERT INTO birou_documente (org_id, categorie, luna, titlu, nume, mime, marime, continut, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        org, categorie, ziIso(zileInUrma(n)).slice(0, 7), titlu, nume, 'application/pdf', buf.length, buf, director, laOra(zileInUrma(n), 12));
    });
    // 📒 registrul de intrări-ieșiri (anul calendaristic curent): intrări și ieșiri, un răspuns, un termen apropiat, unul trecut,
    // un număr anulat, apoi câteva adeverințe de elev emise de secretariat (numerele lor vin tot din registru)
    {
      const REG = require('./routes/secretariat');
      const azi = new Date();
      const inceputAn = Math.floor((azi - new Date(Date.UTC(azi.getUTCFullYear(), 0, 1))) / 864e5);
      const zi = (n) => ziIso(zileInUrma(Math.min(n, inceputAn)));
      const termen = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
      const adr = one("SELECT id FROM birou_documente WHERE org_id = ? AND titlu LIKE 'Adresă către inspectorat%'", org)?.id || null;
      const rand = (v) => REG.inregistreaza(org, { repartizat: null, termen: null, dosar: null, raspuns_la: null, document_id: null, ...v }, secretara);
      const r1 = rand({ tip: 'intrare', data: zi(40), emitent: 'Inspectoratul Școlar Județean (exemplu)', continut: 'Solicitare: situația elevilor înscriși la „Școala după Școală”', repartizat: 'Elena Vasilescu, director', termen: zi(30), dosar: '2-3' });
      rand({ tip: 'iesire', data: zi(31), emitent: 'Inspectoratul Școlar Județean (exemplu)', continut: 'Răspuns: situația elevilor înscriși la „Școala după Școală”', dosar: '2-3', raspuns_la: r1.id, document_id: adr });
      rand({ tip: 'intrare', data: zi(26), emitent: 'Primăria (exemplu)', continut: 'Invitație la ședința privind transportul elevilor', repartizat: 'Elena Vasilescu, director', dosar: '1-4' });
      const r4 = rand({ tip: 'intrare', data: zi(18), emitent: 'Papetăria Exemplu SRL (fictiv)', continut: 'Ofertă de preț pentru rechizite', repartizat: 'Contabilitate' });
      rand({ tip: 'intrare', data: zi(12), emitent: 'Părintele unui elev din clasa a II-a A (exemplu)', continut: 'Cerere de transfer la altă școală', repartizat: 'Carmen Dobre, învățătoare', termen: termen(4), dosar: '3-1' });
      rand({ tip: 'intrare', data: zi(9), emitent: 'Inspectoratul Școlar Județean (exemplu)', continut: 'Solicitare: necesarul de manuale pentru anul școlar următor', repartizat: 'Mirela Ionescu, secretariat', termen: termen(-2), dosar: '2-5' });
      rand({ tip: 'iesire', data: zi(7), emitent: 'Casa de Asigurări de Sănătate (exemplu)', continut: 'Adresă privind cabinetul medical școlar', dosar: '1-2' });
      run("UPDATE reg_randuri SET anulat_la = datetime('now'), anulat_motiv = 'Înregistrat de două ori (exemplu)' WHERE id = ?", r4.id);
      const elevi = clase.flatMap((c) => c.elevi.slice(0, 2).map((e) => e.id)).slice(0, 4);
      const m = REG.modele(org)[0];
      const sc = { nume: NUME };
      for (const [k, sid] of elevi.entries()) {
        const e = one('SELECT s.first_name, s.last_name, s.gender, c.grade, c.letter FROM students s JOIN classes c ON c.id = s.class_id WHERE s.id = ?', sid);
        const elev = `${e.last_name} ${e.first_name}`;
        const clasa = className(e);
        const scop = ['medicul de familie', 'angajatorul părintelui', 'obținerea unei burse', 'clubul sportiv'][k];
        const text = REG.completeaza(m.text, { elevul: e.gender === 'F' ? 'eleva' : 'elevul', inscris: e.gender === 'F' ? 'înscrisă' : 'înscris', elev, clasa: clasa.replace(/^Clasa /, ''), an_scolar: `${anStart}–${anStart + 1}`, scoala: sc.nume, localitatea: 'Brașov', scop });
        const reg = rand({ tip: 'iesire', data: zi(5 - k), emitent: `${elev} (${clasa}), la cerere`, continut: `${m.titlu}: ${scop}` });
        run('INSERT INTO adev_emise (org_id, reg_id, student_id, elev, clasa, model, titlu, scop, text, cod, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          org, reg.id, sid, elev, clasa, m.cheie, m.titlu, scop, text, `AE-${crypto.randomBytes(4).toString('hex').toUpperCase()}`, secretara);
      }
    }
    for (const c of clase) {
      const ids = c.elevi.map((e) => e.id);
      const slabi = c.elevi.filter((e) => e.inGrupa).map((e) => e.id);
      const acts = [
        ['sds', '„Școala după Școală”: teme și lectură', 3, 120, ids.slice(0, 18)],
        ['sds', '„Școala după Școală”: jocuri de calcul', 10, 120, ids.slice(0, 18)],
        ['remediale', 'Lectură pe silabe, grupa de sprijin', 8, 45, slabi],
        ['extracurricular', 'Atelier de povești la bibliotecă', 15, 90, ids],
        ['consiliere', 'Cercul prieteniei: emoții și reguli', 20, 50, ids],
        ['parinti', 'Întâlnire cu părinții: cum citim acasă', 24, 60, ids.slice(0, 14)],
        ['excursii', 'Vizită la Muzeul Științelor Naturii', 30, 240, ids.slice(1)],
        ['hrana', 'Masa caldă la „Școala după Școală”', 2, 0, ids.slice(0, 18)],
        ['bunuri', 'Rechizite și ghiozdane pentru elevii din grupul țintă', 35, 0, ids.filter((_, i) => i % 3 === 0)],
      ];
      for (const [tag, titlu, zile, minute, part] of acts) {
        if (!part.length) continue;
        run(
          'INSERT INTO primii_activitati (org_id, class_id, tag, titlu, zi, minute, participanti, parinti, responsabil, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          org, c.id, tag, titlu, ziIso(zileInUrma(zile)), minute, JSON.stringify(part), tag === 'parinti' ? part.length - 2 : 0, tag === 'consiliere' ? 'Andreea Lungu' : c.numeInv, c.inv, laOra(zileInUrma(zile), 16),
        );
      }
    }

    // ---------- 🧩 profilul de sprijin: doi elevi cu adaptări (fără diagnostic), puse de învățătoare acum 3 săptămâni ----------
    {
      const Sp = require('./sprijin');
      const c3 = clase.find((x) => x.grade === 3);
      // clasa a III-a: primul copil (legat de părintele demo, deci se vede și acasă, „Setat de învățător”)
      if (c3?.elevi[0]) Sp.salveaza(c3.elevi[0].id, { fara_graba: 1, timp_prelungit: 15, scris_usor: 1 }, c3.inv, { la: laOra(zileInUrma(21), 10) });
      // clasa I: un copil din grupa de învățare remedială, cu PII (fișa de sprijin se pune lângă PII)
      const c1 = clase.find((x) => x.grade === 1);
      const id1 = c1?.grupe?.[0]?.elevi?.[0] || c1?.elevi[1]?.id;
      if (id1) {
        Sp.salveaza(id1, { variante_putine: 1, citite_kooli: 1 }, c1.inv, { la: laOra(zileInUrma(24), 9) });
        Sp.salveaza(id1, { tema_usoara: 1 }, c1.inv, { la: laOra(zileInUrma(10), 12) });
      }
    }

    // ---------- câte un părinte (Premium) pentru fiecare clasă, cu copilul lui ----------
    const F = require('./familie');
    // PIN-ul zonei părinților e același la toate familiile demo (îl spunem la prezentare)
    const pinHash = hashPassword(PIN);
    const familii = [];
    for (const c of clase) {
      const e = c.elevi[0];
      const pid = Number(run(
        "INSERT INTO parents (email, name, password_hash, pin_hash, premium_until, acord_la, email_pref) VALUES (?, ?, ?, ?, '2099-12-31T00:00:00.000Z', datetime('now'), 'niciodata')",
        `parinte.${c.grade === 0 ? 'cp' : c.grade}@${DOMENIU}`, c.numeParinte, parolaNefolosibila(), pinHash,
      ).lastInsertRowid);
      run('INSERT INTO family_children (parent_id, student_id, created_at) VALUES (?, ?, ?)', pid, e.id, laOra(zileInUrma(30), 19));
      // drumul de acasă: primele lecții din fiecare materie, făcute în ultimele 3 săptămâni
      const s = one('SELECT * FROM students WHERE id = ?', e.id);
      let drum = null;
      try {
        drum = F.drumCopil(s);
      } catch (err) {
        console.error('Școala demo: drumul copilului', err.message);
      }
      let n = 0;
      for (const m of drum?.materii || []) {
        const ids = (m.unitati || []).flatMap((u) => (u.lectii || []).map((l) => l.id)).filter(Boolean);
        const facute = Math.min(ids.length, Math.max(2, Math.round(ids.length * 0.3)));
        ids.slice(0, facute).forEach((id, k) => {
          run('INSERT OR IGNORE INTO drum (student_id, lesson, facuta, at) VALUES (?, ?, 1, ?)', e.id, id, laOra(zileInUrma(Math.max(1, 21 - k)), 18, k % 60));
          n++;
        });
      }
      for (let k = 1; k <= 14; k++) {
        const d = zileInUrma(k);
        if (r() < 0.2) continue;
        run('INSERT OR IGNORE INTO timp_zi (student_id, day, sec) VALUES (?, ?, ?)', e.id, ziIso(d), Math.round((8 + r() * 17) * 60));
        run("INSERT INTO stele_copil (student_id, n, sursa, ref, zi, created_at) VALUES (?, ?, 'lectie', '', ?, ?)", e.id, 3 + Math.floor(r() * 3), ziIso(d), laOra(d, 18));
      }
      run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', n * 25, n * 3, e.id);
      // 📝 antrenamentul pentru Evaluarea Națională (clasele a II-a și a IV-a): un test corectat de părinte și unul de corectat
      if (c.grade === 2 || c.grade === 4) {
        const ENA = require('./en-acasa');
        const EN = require('./evaluare-nationala');
        const probe = EN.probePentru(c.grade);
        const lucreaza = (testId, corecteaza, zile) => {
          const T = EN.testul(testId);
          const { incercare } = ENA.porneste(s, testId, { premium: true });
          const rasp = T.itemi.map((it) => {
            const bine = r() < 0.75;
            if (it.tip === 'alegere') return bine ? it.corect : (it.corect + 1) % it.variante.length;
            if (it.tip === 'adevarat-fals') return it.afirmatii.map((x) => (r() < 0.8 ? x.corect : !x.corect));
            if (it.tip === 'potrivire') return it.perechi.map((x, k) => (bine || k ? x[1] : it.perechi[(k + 1) % it.perechi.length][1]));
            return 'Răspunsul scris de copil la acest item.';
          });
          ENA.preda(s, incercare.id, rasp, T.durata * 60 - 300);
          if (corecteaza) ENA.puncteaza(s, incercare.id, T.itemi.map((it) => (ENA.INCHISE.includes(it.tip) ? null : Math.max(0, it.max - (r() < 0.5 ? 1 : 0)))));
          run('UPDATE en_acasa SET predat_la = ?, corectat_la = CASE WHEN corectat_la IS NULL THEN NULL ELSE ? END WHERE id = ?', laOra(zileInUrma(zile), 17), laOra(zileInUrma(zile - 1), 20), incercare.id);
        };
        try {
          lucreaza(probe[0].teste[0].id, true, 6);
          lucreaza(probe[probe.length - 1].teste[0].id, false, 1);
        } catch (err) {
          console.error('Școala demo: antrenamentul EN acasă', err.message);
        }
      }
      familii.push({ elev: one('SELECT * FROM students WHERE id = ?', e.id), parinte: one('SELECT * FROM parents WHERE id = ?', pid), clasa: one('SELECT * FROM classes WHERE id = ?', c.id) });
    }
    // ---------- 💬 legătura cu părinții: un anunț al școlii, anunțurile clasei, mesaje și cereri (de probă) ----------
    require('./routes/legatura'); // tabelele
    const anuntScoala = Number(run('INSERT INTO lp_anunturi (org_id, class_id, titlu, text, important, created_by, created_at) VALUES (?, NULL, ?, ?, 1, ?, ?)', org,
      'Vacanța de iarnă', 'Cursurile se încheie vineri. Revenim la școală luni, 11 ianuarie. Vă dorim sărbători liniștite!', director, laOra(zileInUrma(3), 10)).lastInsertRowid);
    for (const f of familii) {
      const c = clase.find((x) => x.id === f.clasa.id);
      const altii = c.elevi.slice(1);
      const aid = Number(run('INSERT INTO lp_anunturi (org_id, class_id, titlu, text, important, created_by, created_at) VALUES (?, ?, ?, ?, 0, ?, ?)', org, c.id,
        'Serbarea de iarnă', 'Serbarea clasei este joi, la ora 11:00, în sala de festivități. Copiii vin îmbrăcați în alb, iar părinții sunt bineveniți.', c.inv, laOra(zileInUrma(6), 15)).lastInsertRowid);
      for (const e of [c.elevi[0], ...altii.slice(0, 15)]) run('INSERT OR IGNORE INTO lp_anunt_citit (anunt_id, student_id, at) VALUES (?, ?, ?)', aid, e.id, laOra(zileInUrma(5), 19));
      for (const e of altii.slice(0, 12)) run('INSERT OR IGNORE INTO lp_anunt_citit (anunt_id, student_id, at) VALUES (?, ?, ?)', anuntScoala, e.id, laOra(zileInUrma(2), 20));
      const prenume = c.elevi[0].first;
      const mesaj = (e, din, text, zile, ora, citit = true) => run(
        'INSERT INTO lp_mesaje (student_id, class_id, din, user_id, semnatura, text, citit_la, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        e.id, c.id, din, din === 'scoala' ? c.inv : null, din === 'familie' ? `Părintele lui ${e.first}` : '', text, citit ? laOra(zileInUrma(zile), ora + 1) : null, laOra(zileInUrma(zile), ora));
      mesaj(c.elevi[0], 'familie', `Bună ziua! ${prenume} a lucrat acasă la înmulțire și i-a plăcut mult. Ce ne recomandați să exersăm în vacanță?`, 4, 19);
      mesaj(c.elevi[0], 'scoala', 'Bună seara! Mă bucur. În vacanță, 10 minute pe zi de citit cu voce tare și drumul de acasă ajung. Vă mulțumesc!', 3, 8);
      mesaj(altii[2], 'familie', 'Bună ziua! Mâine ajungem cu 15 minute mai târziu, avem o programare. Mulțumesc!', 0, 7, false);
      const cerere = (e, tip, catre, text, stare, raspuns, zile, de = null, pana = null) => run(
        'INSERT INTO lp_cereri (org_id, student_id, class_id, tip, catre, de, pana, text, semnatura, stare, raspuns, raspuns_de, raspuns_la, vazut_familie, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        org, e.id, c.id, tip, catre, de, pana, text, `Părintele lui ${e.first}`, stare, raspuns, raspuns ? (catre === 'secretariat' ? secretara : c.inv) : null, raspuns ? laOra(zileInUrma(Math.max(0, zile - 1)), 12) : null, raspuns ? 1 : 0, laOra(zileInUrma(zile), 20));
      cerere(altii[4], 'absenta', 'invatator', 'Are febră și rămâne acasă. Aducem scutirea de la medic când revine.', 'rezolvata', 'Însănătoșire grabnică! Vă trimit tema prin aplicație.', 8, ziIso(zileInUrma(8)), ziIso(zileInUrma(7)));
      cerere(altii[6], 'invoire', 'invatator', 'Plecăm la bunici pentru sărbători și am vrea să plecăm joi după serbare.', 'noua', null, 1, plusZile(ziIso(acum()), 1), plusZile(ziIso(acum()), 1));
      cerere(altii[8], 'adeverinta', 'secretariat', 'Pentru medicul de familie.', 'noua', null, 2);
    }
    // ---------- 🗓️ calendarul directorului: câteva evenimente de probă în anul școlar 2026–2027 ----------
    try {
      const K = require('./routes/calendar-director');
      const ev = (tip, titlu, zi, ora = null, loc = null, note = null, lunar = false) => {
        const serie = lunar ? `demo-${tip}` : null;
        for (const z of lunar ? K.zileLunare(zi) : [zi]) run('INSERT INTO dir_evenimente (org_id, serie, titlu, tip, zi, ora, loc, note, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', org, serie, titlu, tip, z, ora, loc, note, director);
      };
      ev('ca', 'Ședința consiliului de administrație', '2026-09-10', '14:00', 'cancelaria', 'Exemplu de eveniment lunar.', true);
      ev('cp', 'Ședința consiliului profesoral', '2026-10-01', '13:00', 'sala profesorală');
      ev('cp', 'Ședința consiliului profesoral: încheierea modulului 2', '2026-12-18', '12:00', 'sala profesorală');
      ev('sedinta', 'Ședința cu părinții reprezentanți ai claselor', '2027-01-21', '17:30', 'sala de festivități');
      ev('inspectie', 'Vizită de la inspectorat (exemplu)', '2027-01-26', '09:00');
      ev('activitate', 'Săptămâna lecturii', '2027-02-08', null, null, 'Fiecare clasă citește o carte și o prezintă colegilor.');
      run("UPDATE dir_evenimente SET pana = '2027-02-12' WHERE org_id = ? AND titlu = 'Săptămâna lecturii'", org);
      ev('termen', 'Termen intern: propunerile pentru opționalele anului viitor', '2027-02-26');
    } catch (err) {
      console.error('Școala demo: calendarul directorului', err.message);
    }
    // ---------- 📝 raportul zilei: rapoarte trimise în ultimele zile de școală și câteva ciorne pentru azi ----------
    try {
      require('./routes/raport-zilnic'); // tabelele
      const zileScoala = [];
      // zile de școală adevărate (fără weekend, vacanțe și zile libere), ca rapoartele demo să nu fie de Crăciun
      const { deScoala } = require('./calendar');
      for (let n = 1; zileScoala.length < 2 && n < 40; n++) {
        const z = ziIso(zileInUrma(n));
        if (deScoala(z)) zileScoala.push(z);
      }
      const azi = ziIso(acum());
      const rap = (cid, sid, zi, x, trimis, citit) => run(
        `INSERT OR IGNORE INTO rz_rapoarte (class_id, student_id, zi, lucrat, bine, sprijin, acasa, comportament, nota, masa, stare, ai, trimis_la, citit_la, updated_by, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)`,
        cid, sid, zi, x.lucrat, x.bine, x.sprijin, x.acasa, JSON.stringify(x.comp), x.nota || '', x.masa, x.stare,
        trimis ? `${zi} 16:30:00` : null, citit ? `${zi} 19:45:00` : null, clase.find((k) => k.id === cid)?.inv || null, `${zi} 16:25:00`);
      for (const f of familii) {
        const c = clase.find((x) => x.id === f.clasa.id);
        const e = c.elevi[0];
        const [ieri, alaltaieri] = zileScoala;
        rap(c.id, e.id, ieri, {
          lucrat: 'La tablă: adunarea și scăderea până la 100, cu trecere peste ordin.\nA răspuns la întrebări: Matematică (8 din 10 corecte); Limba română (5 din 6 corecte).',
          bine: `${e.first} a lucrat atent la matematică și a rezolvat singur exercițiile de la tablă. A ajutat un coleg să termine fișa.`,
          sprijin: 'La citire se grăbește și sare peste cuvintele mai lungi. Ajută mult să citească mai rar, cu degetul pe rând.',
          acasa: 'Citiți împreună 10 minute din cartea preferată, cu voce tare, pe rând câte o propoziție.',
          comp: ['atent', 'ajutat', 'terminat'], masa: 'tot', stare: 'bucuros',
        }, true, true);
        if (alaltaieri) rap(c.id, e.id, alaltaieri, {
          lucrat: 'La tablă: anotimpurile (Dezvoltare personală și Explorarea mediului).',
          bine: `${e.first} a povestit frumos despre iarnă și a desenat un om de zăpadă.`,
          sprijin: 'A avut nevoie de câteva atenționări după pauza mare, ca să revină la lucru.',
          acasa: 'Întrebați ce i-a plăcut cel mai mult azi la școală.',
          comp: ['activ', 'atentionari'], masa: 'parte', stare: 'linistit',
        }, true, false);
        for (const x of c.elevi.slice(1, 4)) rap(c.id, x.id, azi, {
          lucrat: 'La tablă: adunarea și scăderea până la 100.', bine: '', sprijin: '', acasa: '',
          comp: ['atent'], masa: 'tot', stare: 'bucuros',
        }, false, false);
        run('INSERT OR IGNORE INTO rz_anunt (class_id, zi, text) VALUES (?, ?, ?)', c.id, ieri, 'Mâine avem ora de arte: aduceți acuarele și un pahar pentru apă.');
      }
    } catch (err) {
      console.error('Școala demo: raportul zilei', err.message);
    }
    const ctx = { org, rng: r, familii, colegi: (classId) => all('SELECT * FROM students WHERE class_id = ? ORDER BY id', classId), ajutor: { ziIso, zileInUrma, laOra, plusZile, lunea } };
    for (const F of FAMILIE) F.populeaza(ctx);
    return org;
  });
}

/** Școala demo de la capăt; grădinița demo rămâne structura ei (legătura se reface cu școala nouă). */
// 🗺️ Expediția clasei: trei clase sunt pe drum de la începutul anului (pașii vin din jocurile, lecțiile și lucrul de mai sus),
// cu câteva activități fără ecran adăugate de învățător; celelalte clase își aleg singure harta
const ACTIVITATI_EXPEDITIE = [
  [3, 2, 'Am făcut provocarea opririi: hora din curte'], [10, 1, 'Am cântat împreună la ora de muzică'], [17, 2, 'Excursia clasei la muzeu'],
  [24, 1, 'Am făcut ordine în bibliotecă, toți împreună'], [31, 2, 'Jocul de mișcare de la provocarea opririi'], [45, 1, 'Serbarea de 1 Decembrie'],
  [52, 2, 'Am plantat bulbi de lalele în curtea școlii'], [66, 1, 'Ziua recoltei: am adus fructe și le-am împărțit'],
];
function expeditiiDemo(org) {
  const E = require('./expeditie');
  for (const c of all('SELECT id, org_id, grade, homeroom_user_id FROM classes WHERE org_id = ? AND grade IN (1, 2, 3) AND active = 1', org)) {
    E.demo(E.tintaClasa(c), c.grade === 2 ? 'lumea' : 'romania', ACTIVITATI_EXPEDITIE.filter((_, i) => (i + c.grade) % 3 !== 0), c.homeroom_user_id);
  }
}

function creeaza() {
  const id = creeazaScoala();
  expeditiiDemo(id);
  for (const g of all("SELECT id FROM organizations WHERE type = 'gradinita' AND demo = 1 AND active = 1")) require('./structuri').leagaDemo(g.id);
  return id;
}

module.exports = { DOMENIU, NUME, PIN, eDemo, scoala, conturi, creeaza, sterge };
