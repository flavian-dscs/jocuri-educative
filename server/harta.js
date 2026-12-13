'use strict';
// Harta progresului: drumul lecțiilor din programă, pe materii și unități, în ordinea din manual.
// Fiecare lecție are 0–3 stele:
//   0 – neîncepută; 1 – începută; 2 – cel puțin 3 răspunsuri și 60% corecte;
//   3 – învățată (aceeași regulă ca la diplome: cel puțin 3 răspunsuri și 80% corecte).
// O unitate e gata când toate lecțiile ei au 3 stele.
const { all } = require('./db');
const { catalog } = require('./catalog');
const { PRAG } = require('./diplome');
const { withProgress } = require('./domain');

const ORDINE = ['matematica', 'romana', 'stiinte', 'engleza', 'istorie', 'geografie', 'civica'];

function stele(st) {
  if (!st || !st.n) return 0;
  if (st.n >= PRAG.minim && st.ok / st.n >= PRAG.procent) return 3;
  if (st.n >= PRAG.minim && st.ok / st.n >= 0.6) return 2;
  return 1;
}

/** Materiile clasei, cu unitățile și lecțiile lor, în ordinea din catalog. */
function drum(grade) {
  const C = catalog();
  const materii = new Map();
  for (const l of C.lectii.values()) {
    if (l.grade !== grade) continue;
    if (!materii.has(l.subject)) materii.set(l.subject, { subject: l.subject, nume: l.materie, unitati: new Map() });
    const u = materii.get(l.subject).unitati;
    if (!u.has(l.unitate)) u.set(l.unitate, []);
    u.get(l.unitate).push({ id: l.id, titlu: l.titlu });
  }
  const loc = (s) => (ORDINE.includes(s) ? ORDINE.indexOf(s) : ORDINE.length);
  return [...materii.values()].sort((a, b) => loc(a.subject) - loc(b.subject));
}

/** Unde a ajuns copilul într-o materie: ultima lecție la care a lucrat și n-a învățat-o încă,
 *  altfel prima lecție neînvățată, în ordine. null dacă a învățat toată materia. */
function undeE(lectii, st) {
  let aici = null;
  let ultim = '';
  for (const l of lectii) {
    const x = st.get(l.id);
    if (x && stele(x) < 3 && x.last > ultim) {
      ultim = x.last;
      aici = l.id;
    }
  }
  return aici || lectii.find((l) => stele(st.get(l.id)) < 3)?.id || null;
}

function statistici(studentIds) {
  const pe = new Map(studentIds.map((id) => [id, new Map()]));
  if (!studentIds.length) return pe;
  const rows = all(
    `SELECT student_id, lesson, COUNT(*) AS n, SUM(correct) AS ok, MAX(created_at) AS last FROM answers
     WHERE student_id IN (${studentIds.map(() => '?').join(',')}) AND lesson IS NOT NULL GROUP BY student_id, lesson`,
    ...studentIds,
  );
  for (const r of rows) pe.get(r.student_id).set(r.lesson, r);
  return pe;
}

/** Materia deschisă la început: cea la care s-a lucrat cel mai recent (altfel matematica). */
function materiaRecenta(materii, ...statMaps) {
  let best = null;
  let last = '';
  for (const m of materii)
    for (const u of m.unitati.values())
      for (const l of u)
        for (const st of statMaps) {
          const x = st.get(l.id);
          if (x && x.last > last) {
            last = x.last;
            best = m.subject;
          }
        }
  return best || materii[0]?.subject || null;
}

/** Harta unui copil. */
function hartaElev(student, grade) {
  const materii = drum(grade);
  const st = statistici([student.id]).get(student.id);
  const s = withProgress(student);
  return {
    elev: { id: s.id, first_name: s.first_name, gender: s.gender, level: s.level, coins: s.coins, tinuta: require('./garderoba').tinutaDe(s) },
    grade,
    deschide: materiaRecenta(materii, st),
    materii: materii.map((m) => {
      const lectiiToate = [...m.unitati.values()].flat();
      const unitati = [...m.unitati.entries()].map(([titlu, lectii]) => {
        const ls = lectii.map((l) => ({ ...l, stele: stele(st.get(l.id)) }));
        return { titlu, gata: ls.every((l) => l.stele === 3), lectii: ls };
      });
      const stiute = unitati.reduce((a, u) => a + u.lectii.filter((l) => l.stele === 3).length, 0);
      return { subject: m.subject, nume: m.nume, total: lectiiToate.length, stiute, unitatiGata: unitati.filter((u) => u.gata).length, aici: undeE(lectiiToate, st), unitati };
    }),
  };
}

/** Harta clasei: pentru fiecare lecție, câți copii o știu și cine lucrează acum la ea. */
function hartaClasa(cls) {
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY first_name, last_name', cls.id).map(withProgress);
  const materii = drum(cls.grade);
  const st = statistici(elevi.map((e) => e.id));
  return {
    grade: cls.grade,
    elevi: elevi.map((e) => ({ id: e.id, first_name: e.first_name, last_name: e.last_name, gender: e.gender, level: e.level })),
    deschide: materiaRecenta(materii, ...st.values()),
    materii: materii.map((m) => {
      const lectiiToate = [...m.unitati.values()].flat();
      const ids = new Set(lectiiToate.map((l) => l.id));
      const aici = new Map();
      const neincepute = [];
      for (const e of elevi) {
        const s = st.get(e.id);
        if (![...s.keys()].some((k) => ids.has(k))) {
          neincepute.push(e.id);
          continue;
        }
        const a = undeE(lectiiToate, s);
        if (a) aici.set(a, [...(aici.get(a) || []), e.id]);
      }
      const unitati = [...m.unitati.entries()].map(([titlu, lectii]) => {
        const ls = lectii.map((l) => {
          const s = elevi.map((e) => stele(st.get(e.id).get(l.id)));
          return { ...l, stiu: s.filter((x) => x === 3).length, lucreaza: s.filter((x) => x > 0 && x < 3).length, aici: aici.get(l.id) || [] };
        });
        return { titlu, gata: elevi.filter((e) => ls.every((l) => stele(st.get(e.id).get(l.id)) === 3)).length, lectii: ls };
      });
      return { subject: m.subject, nume: m.nume, total: lectiiToate.length, neincepute, unitati };
    }),
  };
}

module.exports = { hartaElev, hartaClasa, stele };
