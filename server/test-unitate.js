'use strict';
// Testul unității (acasă, clasele I–IV): când copilul a parcurs toate lecțiile unei unități de pe drum,
// se deschide un test de 10 întrebări din lecțiile unității, cu calificativ:
//   5 corecte = Suficient, 7 = Bine, 9 = Foarte bine (sub 5: „Mai exersăm”, fără calificativ).
//  - la primul calificativ: diploma unității (se poate tipări) + bănuți, XP și chei pentru Cufărul cu jocuri;
//  - un calificativ mai bun mai târziu dă diferența și actualizează diploma; contează cel mai bun;
//  - cel mult 3 încercări pe zi pentru aceeași unitate; întrebările și răspunsurile corecte stau pe server.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

const N = 10;
const PE_ZI = 3;
const CALIFICATIVE = [
  { id: 'S', nume: 'Suficient', icon: '🙂', prag: 5, banuti: 5, xp: 10, chei: 0 },
  { id: 'B', nume: 'Bine', icon: '😊', prag: 7, banuti: 10, xp: 20, chei: 1 },
  { id: 'FB', nume: 'Foarte bine', icon: '🌟', prag: 9, banuti: 20, xp: 40, chei: 2 },
];

db.exec(`CREATE TABLE IF NOT EXISTS test_unitate (
  id          INTEGER PRIMARY KEY,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  unitate     TEXT NOT NULL,              -- cheia din catalog: clasa|materia|unitatea
  zi          TEXT NOT NULL,
  intrebari   TEXT NOT NULL,
  raspunsuri  TEXT,
  corecte     INTEGER,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  terminat_la TEXT
)`);
db.exec('CREATE INDEX IF NOT EXISTS test_unitate_copil ON test_unitate (student_id, unitate)');
// cel mai bun rezultat pe unitate (și ce s-a dat pentru el)
db.exec(`CREATE TABLE IF NOT EXISTS unitati_copil (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  unitate     TEXT NOT NULL,
  calificativ TEXT NOT NULL,
  corecte     INTEGER NOT NULL,
  total       INTEGER NOT NULL,
  diploma_id  INTEGER,
  la          TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, unitate)
)`);

const F = () => require('./familie');
const C = () => require('./catalog').catalog();
const dupaId = (id) => CALIFICATIVE.find((x) => x.id === id) || null;
/** Calificativul pentru `corecte` din `total` (pragurile sunt pe 10 întrebări). */
const calificativ = (corecte, total = N) => [...CALIFICATIVE].reverse().find((x) => corecte >= Math.ceil((x.prag / N) * total)) || null;
const cheie = (grade, subject, titlu) => `${grade}|${subject}|${titlu}`;
const CLASE = ['clasa pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];

/** Cel mai bun rezultat al copilului pe fiecare unitate: Map cheie → rând. */
function rezultate(studentId) {
  return new Map(all('SELECT * FROM unitati_copil WHERE student_id = ?', studentId).map((r) => [r.unitate, r]));
}
const incercariAzi = (studentId, unitate) =>
  one('SELECT COUNT(*) AS n FROM test_unitate WHERE student_id = ? AND unitate = ? AND zi = ? AND corecte IS NOT NULL', studentId, unitate, F().ziRo()).n;

/** Pune pe fiecare unitate din drum starea testului (pentru hartă). Pregătitoarea nu are teste de unitate. */
function peDrum(s, d) {
  if (!d || d.grade === 0 || !d.materii) return d;
  const rez = rezultate(s.id);
  for (const m of d.materii)
    for (const u of m.unitati) {
      const k = cheie(d.grade, m.subject, u.titlu);
      const r = rez.get(k);
      const deschis = u.lectii.length > 0 && u.lectii.every((l) => l.parcursa);
      u.test = { deschis, calificativ: r ? dupaId(r.calificativ) : null, corecte: r?.corecte ?? null, total: r?.total ?? N, diploma: r?.diploma_id || null };
    }
  return d;
}

/** Unitatea cerută, căutată în drumul copilului (trebuie să existe și să fie parcursă). */
function unitateaDin(s, subject, titlu) {
  const d = F().drumCopil(s);
  if (d.grade === 0) throw new HttpError(400, 'La pregătitoare nu avem teste de unitate.');
  const m = d.materii.find((x) => x.subject === subject);
  const u = m?.unitati.find((x) => x.titlu === titlu);
  if (!u) throw new HttpError(404, 'Unitatea nu este în drum.');
  return { d, m, u, k: cheie(d.grade, m.subject, u.titlu) };
}

/** Cele 10 întrebări: pe rând, câte una din fiecare lecție a unității, până se strâng 10. */
function alcatuieste(lectii) {
  const { rng, amesteca } = require('./concurs');
  const { intrebareDin } = require('./test-saptamana');
  const r = rng(crypto.randomInt(1, 2 ** 31));
  const cat = C();
  const out = [];
  const vazute = new Set();
  const ids = lectii.filter((id) => cat.lectie(id));
  for (let t = 0; t < 10 && out.length < N; t++) {
    let ceva = false;
    for (const id of amesteca(ids, r)) {
      if (out.length >= N) break;
      const q = intrebareDin(cat, id, r, vazute);
      if (q) out.push(q), (ceva = true);
    }
    if (!ceva) break;
  }
  return amesteca(out, r);
}

function porneste(s, subject, titlu) {
  const { d, u, k } = unitateaDin(s, subject, titlu);
  if (!u.lectii.every((l) => l.parcursa)) throw new HttpError(403, 'Testul se deschide după ultima lecție din unitate.');
  if (d.ramas === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  const rez = rezultate(s.id).get(k);
  if (rez?.calificativ === 'FB' && rez.corecte >= rez.total) throw new HttpError(409, 'Ai luat deja toate răspunsurile corecte la unitatea asta! 🌟');
  if (incercariAzi(s.id, k) >= PE_ZI) throw new HttpError(429, 'Ai dat testul de 3 ori azi. Mai exersează lecțiile și încearcă mâine!');
  run('DELETE FROM test_unitate WHERE student_id = ? AND unitate = ? AND corecte IS NULL', s.id, k);
  const intrebari = require('./sprijin').adaptaIntrebari(s.id, alcatuieste(u.lectii.map((l) => l.id))); // 🧩 mai puține variante
  if (intrebari.length < 5) throw new HttpError(503, 'Nu am găsit destule întrebări pentru unitatea asta.');
  const { lastInsertRowid } = run('INSERT INTO test_unitate (student_id, unitate, zi, intrebari) VALUES (?, ?, ?, ?)', s.id, k, F().ziRo(), JSON.stringify(intrebari));
  return {
    id: Number(lastInsertRowid),
    unitate: u.titlu,
    materie: subject,
    calificative: CALIFICATIVE,
    inainte: rez ? dupaId(rez.calificativ) : null,
    intrebari: intrebari.map((q) => ({ prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices, titlu: q.titlu })),
  };
}

/** Textul diplomei pentru calificativ. */
function textDiploma(cal, k) {
  const [g, subject, titlu] = k.split('|');
  const materie = C().nume[subject] || subject;
  return `pentru calificativul „${cal.nume}” la testul unității „${titlu}”, ${materie}, ${CLASE[Number(g)] || ''}`.replace(/, $/, '');
}

function raspunde(s, id, raspunsuri) {
  const t = one('SELECT * FROM test_unitate WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!t) throw new HttpError(404, 'Testul nu există.');
  if (t.corecte != null) throw new HttpError(409, 'Ai trimis deja răspunsurile.');
  const q = JSON.parse(t.intrebari);
  const ales = Array.isArray(raspunsuri) ? raspunsuri.map((x) => (Number.isInteger(Number(x)) ? Number(x) : -1)) : [];
  const bine = q.map((x, i) => ales[i] === x.corect);
  const corecte = bine.filter(Boolean).length;
  run("UPDATE test_unitate SET raspunsuri = ?, corecte = ?, terminat_la = datetime('now') WHERE id = ?", JSON.stringify(ales), corecte, t.id);

  const nou = calificativ(corecte, q.length);
  const vechi = one('SELECT * FROM unitati_copil WHERE student_id = ? AND unitate = ?', s.id, t.unitate);
  const vechiC = vechi ? dupaId(vechi.calificativ) : null;
  let premiu = null;
  if (nou && (!vechiC || nou.prag > vechiC.prag || (nou.id === vechiC.id && corecte > vechi.corecte))) {
    const banuti = nou.banuti - (vechiC?.banuti || 0);
    const xp = nou.xp - (vechiC?.xp || 0);
    const chei = nou.chei - (vechiC?.chei || 0);
    // diploma: prima dată se dă, apoi se actualizează cu calificativul mai bun
    const D = require('./diplome');
    let diplomaId = vechi?.diploma_id || null;
    const text = textDiploma(nou, t.unitate);
    if (diplomaId && one('SELECT 1 FROM diplomas WHERE id = ? AND student_id = ?', diplomaId, s.id)) {
      run('UPDATE diplomas SET emoji = ?, text = ? WHERE id = ?', nou.icon, text, diplomaId);
    } else {
      const dpl = D.acorda(s.id, { kind: 'unitate', key: `test-unitate:${t.unitate}`, emoji: nou.icon, title: 'Diploma unității', text });
      diplomaId = dpl?.id || one('SELECT id FROM diplomas WHERE student_id = ? AND key = ?', s.id, `test-unitate:${t.unitate}`)?.id || null;
    }
    run(
      `INSERT INTO unitati_copil (student_id, unitate, calificativ, corecte, total, diploma_id) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (student_id, unitate) DO UPDATE SET calificativ = excluded.calificativ, corecte = excluded.corecte, total = excluded.total, diploma_id = excluded.diploma_id, la = datetime('now')`,
      s.id, t.unitate, nou.id, corecte, q.length, diplomaId,
    );
    if (banuti > 0 || xp > 0) {
      run('UPDATE students SET coins = coins + ?, xp = xp + ? WHERE id = ?', Math.max(0, banuti), Math.max(0, xp), s.id);
      if (xp > 0) require('./comunitate').adaugaXp(s, xp);
    }
    F().ziActiva(s.id);
    premiu = { calificativ: nou, banuti: Math.max(0, banuti), xp: Math.max(0, xp), chei: Math.max(0, chei), nou: !vechi, imbunatatit: !!vechi, diploma: diplomaId };
  }
  // lecțiile de reluat: cele din care au venit greșelile
  const deReluat = [...new Set(q.filter((x, i) => !bine[i]).map((x) => x.titlu).filter(Boolean))];
  return {
    corecte,
    total: q.length,
    calificativ: nou,
    cel_mai_bun: dupaId(one('SELECT calificativ FROM unitati_copil WHERE student_id = ? AND unitate = ?', s.id, t.unitate)?.calificativ),
    premiu,
    bine,
    corect: q.map((x) => x.corect),
    de_reluat: deReluat,
    incercari_ramase: Math.max(0, PE_ZI - incercariAzi(s.id, t.unitate)),
  };
}

/** Diploma de tipărit (doar a copilului). */
function diploma(s, id) {
  const d = one("SELECT * FROM diplomas WHERE id = ? AND student_id = ? AND key LIKE 'test-unitate:%'", Number(id), s.id);
  if (!d) throw new HttpError(404, 'Diploma nu există.');
  const k = d.key.slice('test-unitate:'.length);
  const [g, subject, titlu] = k.split('|');
  const r = one('SELECT * FROM unitati_copil WHERE student_id = ? AND unitate = ?', s.id, k);
  return { id: d.id, emoji: d.emoji, title: d.title, text: d.text, la: r?.la || d.created_at, unitate: titlu, materie: C().nume[subject] || subject, clasa: CLASE[Number(g)] || '', calificativ: r ? dupaId(r.calificativ) : null, corecte: r?.corecte, total: r?.total };
}

/** Cheile câștigate pentru Cufărul cu jocuri (cel mai bun calificativ pe fiecare unitate). */
function chei(studentId) {
  return all('SELECT calificativ FROM unitati_copil WHERE student_id = ?', studentId).reduce((a, r) => a + (dupaId(r.calificativ)?.chei || 0), 0);
}

/** Pentru părinte: unitățile cu calificativ (cele mai recente întâi). */
function pentruParinte(studentId, cate = 50) {
  return all('SELECT * FROM unitati_copil WHERE student_id = ? ORDER BY la DESC LIMIT ?', studentId, cate).map((r) => {
    const [g, subject, titlu] = r.unitate.split('|');
    return { unitate: titlu, materie: C().nume[subject] || subject, subject, grade: Number(g), calificativ: dupaId(r.calificativ), corecte: r.corecte, total: r.total, la: r.la, diploma: r.diploma_id };
  });
}

module.exports = { N, PE_ZI, CALIFICATIVE, calificativ, peDrum, porneste, raspunde, diploma, chei, pentruParinte, cheie };
