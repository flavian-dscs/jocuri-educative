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
  return ids.map((id) => ({ id, titlu: C.lectii.get(id).titlu }));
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
const cod = () => crypto.randomBytes(5).toString('hex').toUpperCase();

/** Școala demo, dacă există. */
const scoala = () => one('SELECT * FROM organizations WHERE demo = 1 ORDER BY id LIMIT 1');

/** Conturile școlii demo, pentru bara de schimbare: directorul, învățătorii, profesoara, părinții. */
function conturi() {
  const org = scoala();
  if (!org) return null;
  const membri = all(
    `SELECT u.id, u.name, u.email, m.role FROM org_members m JOIN users u ON u.id = m.user_id
     WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 ORDER BY CASE m.role WHEN 'director' THEN 0 ELSE 1 END, u.id`, org.id);
  const clase = all('SELECT * FROM classes WHERE org_id = ? AND active = 1 ORDER BY grade, letter', org.id);
  const profi = membri.map((u) => {
    const c = clase.find((x) => x.homeroom_user_id === u.id);
    const rol = u.role === 'director' ? 'Director' : c ? `${c.grade === 0 ? 'Învățătoare' : /^(Dan|Mihai|Andrei)/.test(u.name) ? 'Învățător' : 'Învățătoare'} · ${className(c)}` : 'Profesoară de engleză · clasele a III-a și a IV-a';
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
function sterge() {
  tx(() => {
    for (const o of all('SELECT id FROM organizations WHERE demo = 1')) run('DELETE FROM organizations WHERE id = ?', o.id);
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
function creeaza() {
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

    // ---------- clasele și elevii ----------
    const clase = [];
    const folosite = new Set();
    for (const [grade, numeInv, emailInv, copil, numeParinte] of CLASE) {
      const inv = user(numeInv, emailInv, 'profesor');
      const cid = Number(run('INSERT INTO classes (org_id, grade, letter, school_year, homeroom_user_id) VALUES (?, ?, ?, ?, ?)', org, grade, 'A', an, inv).lastInsertRowid);
      if (grade >= 3) run("INSERT INTO class_teachers (class_id, user_id, subject) VALUES (?, ?, 'Limba engleză')", cid, engleza);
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
          org, cid, first, last, g, makeStudentUsername(first, last), inv, crypto.randomBytes(18).toString('base64url'), cod(),
        ).lastInsertRowid);
        // pe fiecare domeniu, copilul e puțin mai bun sau mai slab decât nivelul lui
        const dom = Object.fromEntries(Object.keys(IR.DOMENIU).map((k) => [k, (r() - 0.5) * 0.36]));
        elevi.push({ id, first, last, g, p, dom, xp: 0, coins: 0 });
      }
      clase.push({ id: cid, grade, inv, numeInv, elevi, copil, numeParinte });
    }
    const corect = (e, l, plus = 0) => r() < Math.min(0.98, Math.max(0.05, e.p + (e.dom[IR.lectiaProgramei(l)?.domeniu] || 0) + plus));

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
      const lecJoc = Object.fromEntries(IR.MATERII.map((m) => {
        const j = g >= 1 ? lectiiJoc(g, m) : [];
        return [m, j.length ? j : lec[m]];
      }));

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
      const predate = { romana: [], matematica: [] };
      const zileJoc = zileDeScoala(36);
      const total = { romana: lecJoc.romana.length, matematica: lecJoc.matematica.length };
      zileJoc.forEach((d, k) => {
        for (const m of IR.MATERII) {
          // progresul prin programă: de la ~25% la ~40% din lecțiile anului
          const pana = Math.max(1, Math.round(total[m] * (0.3 + (0.25 * k) / zileJoc.length)));
          for (const l of lecJoc[m].slice(0, pana)) if (!predate[m].some((x) => x.l.id === l.id)) predate[m].push({ l, zi: ziIso(d) });
        }
        if (r() > 0.7) return; // nu se joacă în fiecare zi
        const m = k % 2 ? 'matematica' : 'romana';
        const recente = predate[m].slice(-4);
        if (!recente.length) return;
        const l = recente[Math.floor(r() * recente.length)].l;
        const qs = intrebariLectie(l.id);
        if (qs.length < 3) return;
        const cand = laOra(d, 9 + (k % 4), 15);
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
      });
      // recapitularea lecțiilor predate (de la clasa I; la CP nu se face): unele sunt de recapitulat chiar azi
      if (g >= 1) for (const m of IR.MATERII)
        for (const { l, zi } of predate[m]) {
          const varsta = Math.round((Date.now() - Date.parse(`${zi}T12:00:00Z`)) / 864e5);
          const step = varsta > 30 ? 3 : varsta > 7 ? 2 : varsta > 1 ? 1 : 0;
          const due = step >= 3 ? null : plusZile(zi, [1, 7, 30][step] + (step ? [0, 1, 7][step] : 0));
          run("INSERT OR IGNORE INTO recaps (class_id, lesson, taught_on, step, due_on, last_on, last_result, source) VALUES (?, ?, ?, ?, ?, ?, ?, 'auto')", cls.id, l.id, zi, step, due && due < ziIso(acum()) ? ziIso(acum()) : due, step ? plusZile(zi, 1) : null, step ? 'bine' : null);
        }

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

      // ---------- citirea fluentă (clasele I–IV): o probă la început și una acum ----------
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

      // ---------- steluțele clasei, mesajul pentru părinți, diplomele ----------
      const motive = ['ajutor', 'atentie', 'curaj', 'efort', 'prietenie', 'ordine', 'liniste', 'idee'];
      for (const d of zileDeScoala(18)) for (const e of amesteca(cls.elevi).slice(0, 3)) run('INSERT INTO class_stele (class_id, student_id, motiv, user_id, created_at) VALUES (?, ?, ?, ?, ?)', cls.id, e.id, alege(motive), cls.inv, laOra(d, 12));
      for (const w of [lunea(zileInUrma(7)), lunea(acum())])
        run('INSERT OR IGNORE INTO weekly_notes (class_id, week, student_id, text) VALUES (?, ?, 0, ?)', cls.id, w, 'Săptămâna aceasta am lucrat cu spor la citire și la calcul. Vă rog să-l încurajați pe copil să facă 10 minute pe zi din drumul de acasă. Vă mulțumesc!');
      for (const e of cls.elevi.filter((x) => x.p > 0.8).slice(0, 4))
        run("INSERT OR IGNORE INTO diplomas (student_id, class_id, kind, key, emoji, title, text, awarded_by, created_at) VALUES (?, ?, 'manual', ?, '🏆', 'Cel mai harnic cititor', 'Pentru că a citit în fiecare zi o poveste.', ?, ?)", e.id, cls.id, `demo-cititor-${e.id}`, cls.inv, laOra(zileInUrma(9), 12));

      for (const e of cls.elevi) run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', e.xp, e.coins, e.id);
    }

    // ---------- PRIMII: echipa, activitățile și structura arondată ----------
    const roluri = [[director, ['coordonator']], [engleza, ['consilier']]];
    for (const c of clase) roluri.push([c.inv, c.grade === 2 ? ['cadru_didactic', 'raportare'] : c.grade === 3 ? ['cadru_didactic', 'mate'] : ['cadru_didactic']]);
    for (const [uid, rs] of roluri) for (const rol of rs) run('INSERT INTO primii_echipa (org_id, user_id, rol, created_by) VALUES (?, ?, ?, ?)', org, uid, rol, director);
    run("INSERT INTO primii_structuri (class_id, structura) VALUES (?, 'Școala Primară Sânpetru (structură arondată)')", clase[4].id);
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

    // ---------- câte un părinte (Premium) pentru fiecare clasă, cu copilul lui ----------
    const F = require('./familie');
    // PIN-ul zonei părinților e același la toate familiile demo (îl spunem la prezentare)
    const pinHash = hashPassword(PIN);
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
    }
    return org;
  });
}

module.exports = { DOMENIU, NUME, PIN, eDemo, scoala, conturi, creeaza, sterge };
