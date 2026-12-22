'use strict';
// Recapitularea în aplicația familiei (clasele I–IV): o lecție parcursă revine după 1 zi, apoi după o săptămână,
// apoi după o lună. Pe ecranul de acasă, copilul vede un card „🔁 Recapitularea” când are lecții scadente:
// 6 întrebări amestecate din toate lecțiile scadente (+ cel mult 2 întrebări greșite recent).
//  - o recapitulare făcută azi nu mai apare până mâine;
//  - după recapitulare, fiecare lecție lucrată trece la pasul următor (1 → 7 → 30 de zile); dacă a mers greu
//    (sub 60% la lecția aceea), revine peste o zi, la același pas;
//  - recompensa: 2 bănuți, o dată pe zi (plus XP pe răspunsurile bune, ca la lecții).
// Ideea vine din recapitularea clasei (server/recap.js), dar calendarul e al copilului, nu al clasei.
const { one, all, run, db } = require('./db');

db.exec(`CREATE TABLE IF NOT EXISTS recap_familie (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson     TEXT NOT NULL,
  pas        INTEGER NOT NULL DEFAULT 0,  -- 0, 1, 2 = următoarea recapitulare e cea de după 1 / 7 / 30 de zile; 3 = învățată
  due_on     TEXT,                        -- ziua de la care e scadentă (NULL = învățată)
  ultim      TEXT,                        -- ziua ultimei recapitulări
  PRIMARY KEY (student_id, lesson)
)`);
db.exec(`CREATE TABLE IF NOT EXISTS recap_familie_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  day        TEXT NOT NULL,
  correct    INTEGER NOT NULL DEFAULT 0,
  total      INTEGER NOT NULL DEFAULT 0,
  banuti     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, day)
)`);

const INTERVALE = [1, 7, 30]; // zile până la recapitularea de la pasul 0, 1, 2
const GATA = INTERVALE.length;
const FEREASTRA = 3; // lecțiile parcurse înainte de recapitulare: intră la pasul cel mai apropiat (cu câteva zile de toleranță)
const INTREBARI = 6;
const GRESELI = 2; // cel mult atâtea întrebări greșite recent, în set
const PRAG_BINE = 0.6; // sub 60% la o lecție: revine mâine
const BANUTI = 2;
const LECTIE = /^[1-4]-[a-z0-9-]{3,90}$/; // lecțiile drumului: din programă sau „Știai că?”

const F = () => require('./familie');
const zileIntre = (a, b) => Math.round((new Date(`${b}T12:00:00Z`) - new Date(`${a}T12:00:00Z`)) / 864e5);

/** Pasul și scadența pentru o lecție parcursă în ziua `parcursa`, privită din ziua `azi`. */
function pasDupaVarsta(parcursa, azi) {
  const v = zileIntre(parcursa, azi);
  for (let p = 0; p < GATA; p++) if (v <= INTERVALE[p] + FEREASTRA) return { pas: p, due_on: F().plusZile(parcursa, INTERVALE[p]) };
  return { pas: GATA, due_on: null };
}

/** Lecțiile parcurse (din drum) intră în calendar o singură dată, după ziua în care au fost trecute. */
function adaugaParcurse(studentId, azi = F().ziRo()) {
  const rows = all(
    `SELECT d.lesson, date(d.at) AS zi FROM drum d
     WHERE d.student_id = ? AND d.facuta = 1 AND NOT EXISTS (SELECT 1 FROM recap_familie r WHERE r.student_id = d.student_id AND r.lesson = d.lesson)`,
    studentId,
  );
  for (const r of rows) {
    if (!LECTIE.test(r.lesson)) continue;
    const zi = r.zi && r.zi <= azi ? r.zi : azi;
    const x = pasDupaVarsta(zi, azi);
    run('INSERT OR IGNORE INTO recap_familie (student_id, lesson, pas, due_on) VALUES (?, ?, ?, ?)', studentId, r.lesson, x.pas, x.due_on);
  }
}

const facutaAzi = (studentId, azi = F().ziRo()) => one('SELECT * FROM recap_familie_zi WHERE student_id = ? AND day = ?', studentId, azi) || null;

/** Lecțiile scadente azi (cele mai vechi întâi). */
function scadente(studentId, azi = F().ziRo()) {
  return all('SELECT lesson, pas, due_on FROM recap_familie WHERE student_id = ? AND pas < ? AND due_on IS NOT NULL AND due_on <= ? ORDER BY due_on, pas DESC, lesson', studentId, GATA, azi);
}

/** Întrebările greșite recent (ultimele 14 zile), pe care copilul nu le-a reparat între timp. */
function greseliRecente(studentId, n = GRESELI) {
  const rows = all(
    `SELECT a.cheie, a.exercise, a.lesson FROM answers a
     WHERE a.student_id = ? AND a.correct = 0 AND a.exercise IS NOT NULL AND a.created_at >= datetime('now', '-14 days')
       AND NOT EXISTS (SELECT 1 FROM answers b WHERE b.student_id = a.student_id AND b.cheie = a.cheie AND b.correct = 1 AND b.id > a.id)
     ORDER BY a.id DESC LIMIT 40`,
    studentId,
  );
  const out = [];
  const vazute = new Set();
  for (const r of rows) {
    if (out.length >= n || vazute.has(r.cheie) || !LECTIE.test(r.lesson || '')) continue;
    vazute.add(r.cheie);
    try {
      const ex = JSON.parse(r.exercise);
      if (ex.potrivire) continue;
      out.push({ ...ex, lectie: ex.lectie || r.lesson });
    } catch {}
  }
  return out;
}

const CAND = ['de acum o zi', 'de acum o săptămână', 'de acum o lună'];
function textCand(lectii) {
  const pasi = [...new Set(lectii.map((l) => l.pas))].sort();
  const parti = pasi.map((p) => CAND[p]);
  if (parti.length <= 1) return `din ${lectii.length === 1 ? 'lecția' : 'lecțiile'} ${parti[0] || ''}`.trim();
  return `din lecțiile ${parti.slice(0, -1).join(', ')} și ${parti.at(-1).replace(/^de acum /, '')}`;
}

/** Ce vede copilul pe ecranul de acasă. */
function stare(s) {
  const Fm = F();
  const azi = Fm.ziRo();
  const grade = Fm.gradeOf(s);
  const ramas = Fm.ramas(s.id);
  if (grade < 1) return { disponibila: false, motiv: 'cp', ramas };
  adaugaParcurse(s.id, azi);
  const aziF = facutaAzi(s.id, azi);
  const sc = scadente(s.id, azi);
  const lectii = sc.slice(0, INTREBARI);
  const disponibila = !aziF && lectii.length > 0;
  return {
    disponibila,
    facuta_azi: !!aziF,
    intrebari: INTREBARI,
    lectii: lectii.map((l) => l.lesson),
    pasi: lectii.map((l) => l.pas),
    text: lectii.length ? `${INTREBARI} întrebări ${textCand(lectii)}` : null,
    greseli: disponibila ? greseliRecente(s.id) : [],
    banuti: BANUTI,
    ramas,
  };
}

/** Ce urmează pentru o lecție după recapitulare. */
function urmator(pas, procent) {
  if (procent < PRAG_BINE) return { pas, zile: 1 }; // a mers greu: mâine, la același pas
  const p = pas + 1;
  return p >= GATA ? { pas: GATA, zile: null } : { pas: p, zile: INTERVALE[p] };
}

/** Recapitularea terminată: lista = răspunsurile (ca la lecții). */
function gata(s, lista) {
  const Fm = F();
  const azi = Fm.ziRo();
  adaugaParcurse(s.id, azi);
  const corecte = lista.filter((a) => a.correct === true).length;
  if (facutaAzi(s.id, azi)) return { dejaAzi: true, correct: corecte, total: lista.length, xp: 0, coins: 0, lectii: [] };
  const sc = scadente(s.id, azi);
  const lectii = [];
  for (const l of sc) {
    const ale = lista.filter((a) => a.lesson === l.lesson && !a.revine);
    if (!ale.length) continue; // n-a avut întrebări din lecția asta: rămâne scadentă (o vede mâine)
    const procent = ale.filter((a) => a.correct === true).length / ale.length;
    const u = urmator(l.pas, procent);
    const due = u.zile == null ? null : Fm.plusZile(azi, u.zile);
    run('UPDATE recap_familie SET pas = ?, due_on = ?, ultim = ? WHERE student_id = ? AND lesson = ?', u.pas, due, azi, s.id, l.lesson);
    lectii.push({ lesson: l.lesson, pas: u.pas, due_on: due, greu: procent < PRAG_BINE });
  }
  run('INSERT INTO recap_familie_zi (student_id, day, correct, total, banuti) VALUES (?, ?, ?, ?, ?)', s.id, azi, corecte, lista.length, BANUTI);
  const r = Fm.rasplata(s, corecte, false);
  run('UPDATE students SET coins = coins + ? WHERE id = ?', BANUTI, s.id);
  return { correct: corecte, total: lista.length, ...r, coins: r.coins + BANUTI, banuti: BANUTI, lectii };
}

module.exports = { stare, gata, scadente, adaugaParcurse, greseliRecente, urmator, pasDupaVarsta, facutaAzi, INTERVALE, GATA, FEREASTRA, INTREBARI, BANUTI, PRAG_BINE };
