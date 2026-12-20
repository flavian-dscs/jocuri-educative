'use strict';
// 🧭 „Harta mea” pentru părinte: pe fiecare materie, unitățile colorate după cât de bine le știe copilul.
//   verde  = știe bine: toate lecțiile parcurse și testul unității cu Bine / Foarte bine (sau toate stelele)
//   galben = mai exersează: are lecții fără toate stelele, greșeli multe sau testul încă nedat / cu Suficient
//   albastru = învață acum (unitatea în care e pe drum)
//   gri    = încă nu a ajuns
// Părintele poate apăsa „Exersează asta” pe o unitate galbenă: copilul vede pe ecranul de acasă
// „De exersat azi”, cu lecția cea mai slabă din unitate (sau testul unității). Recomandarea dispare
// când copilul termină o lecție din unitate sau dă testul, ori după 7 zile.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

db.exec(`CREATE TABLE IF NOT EXISTS recomandare_parinte (
  student_id  INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  materie     TEXT NOT NULL,
  unitate     TEXT NOT NULL,
  la          TEXT NOT NULL DEFAULT (datetime('now'))
)`);

const F = () => require('./familie');
const TU = () => require('./test-unitate');
const PRAG_GRESELI = 0.7; // sub 70% răspunsuri corecte pe o lecție parcursă = de exersat

/** Răspunsurile copilului pe lecții: Map lecție → { n, ok }. */
function raspunsuri(studentId) {
  return new Map(all('SELECT lesson, COUNT(*) AS n, SUM(correct) AS ok FROM answers WHERE student_id = ? AND lesson IS NOT NULL GROUP BY lesson', studentId).map((r) => [r.lesson, r]));
}

/** Starea unei unități din drum (cu testul pus de peDrum). */
function stareUnitate(u, m, rasp) {
  const lectii = u.lectii;
  const parcurse = lectii.filter((l) => l.parcursa);
  const toate = lectii.length > 0 && parcurse.length === lectii.length;
  const fara3 = parcurse.filter((l) => l.stele < 3);
  const slabe = parcurse.filter((l) => {
    const r = rasp.get(l.id);
    return r && r.n >= 3 && r.ok / r.n < PRAG_GRESELI;
  });
  const n = lectii.reduce((a, l) => a + (rasp.get(l.id)?.n || 0), 0);
  const ok = lectii.reduce((a, l) => a + (rasp.get(l.id)?.ok || 0), 0);
  const cal = u.test?.calificativ || null;
  const aici = lectii.some((l) => l.id === m.aici);
  let culoare;
  let motiv;
  if (!parcurse.length && !aici) (culoare = 'gri'), (motiv = 'Încă nu a ajuns aici');
  else if (!toate) (culoare = 'albastru'), (motiv = `Învață acum: ${parcurse.length} din ${lectii.length} lecții`);
  else if (cal && (cal.id === 'B' || cal.id === 'FB') && !slabe.length) (culoare = 'verde'), (motiv = `Testul unității: ${cal.nume}`);
  else if (!u.test && !fara3.length && !slabe.length) (culoare = 'verde'), (motiv = 'Toate lecțiile, cu toate stelele');
  else {
    culoare = 'galben';
    const m2 = [];
    if (cal?.id === 'S') m2.push('testul unității: Suficient');
    else if (u.test && !cal) m2.push('testul unității încă nedat');
    if (slabe.length) m2.push(`${slabe.length === 1 ? 'o lecție' : `${slabe.length} lecții`} cu multe greșeli`);
    else if (fara3.length) m2.push(`${fara3.length === 1 ? 'o lecție' : `${fara3.length} lecții`} fără toate stelele`);
    motiv = m2.join(' · ') || 'De recapitulat';
  }
  // lecția de exersat: întâi cea cu cele mai multe greșeli, apoi cea cu cele mai puține stele
  const procent = (l) => (rasp.get(l.id)?.n ? rasp.get(l.id).ok / rasp.get(l.id).n : 1);
  const deExersat = [...(slabe.length ? slabe : fara3)].sort((a, b) => procent(a) - procent(b) || a.stele - b.stele)[0] || null;
  return {
    titlu: u.titlu,
    culoare,
    motiv,
    lectii: lectii.length,
    parcurse: parcurse.length,
    procent: n ? Math.round((100 * ok) / n) : null,
    test: u.test ? { calificativ: cal, corecte: u.test.corecte, total: u.test.total, diploma: u.test.diploma, deschis: u.test.deschis } : null,
    de_exersat: deExersat ? { id: deExersat.id, titlu: deExersat.titlu } : null,
  };
}

/** Harta pentru părinte. */
function harta(s) {
  const d = TU().peDrum(s, F().drumCopil(s));
  const rasp = raspunsuri(s.id);
  const rec = recomandarea(s.id);
  const materii = d.materii.map((m) => {
    const unitati = m.unitati.map((u) => ({ ...stareUnitate(u, m, rasp), recomandata: !!(rec && rec.materie === m.subject && rec.unitate === u.titlu) }));
    const nr = (c) => unitati.filter((u) => u.culoare === c).length;
    return { subject: m.subject, nume: m.nume, verde: nr('verde'), galben: nr('galben'), unitati };
  });
  return { grade: d.grade, materii, recomandare: rec };
}

/** Recomandarea părintelui (dacă nu e veche sau deja făcută). */
function recomandarea(studentId) {
  TU(); // tabelele testelor
  const r = one('SELECT * FROM recomandare_parinte WHERE student_id = ?', studentId);
  if (!r) return null;
  const veche = one("SELECT 1 AS x WHERE datetime(?) < datetime('now', '-7 days')", r.la);
  const { materie, unitate } = r;
  // făcută: o lecție din unitate terminată după recomandare sau testul unității dat după ea
  // (lecțiile se iau din drum, ca să meargă și la pregătitoare, unde drumul e făcut din lecțiile animate)
  const s = one('SELECT * FROM students WHERE id = ?', studentId);
  const u = F().drumCopil(s).materii.find((m) => m.subject === materie)?.unitati.find((x) => x.titlu === unitate);
  const ids = u ? u.lectii.map((l) => l.id) : [];
  const lectie = ids.length && one(`SELECT 1 AS x FROM drum WHERE student_id = ? AND facuta = 1 AND at > ? AND lesson IN (${ids.map(() => '?').join(',')})`, studentId, r.la, ...ids);
  const test = one('SELECT 1 AS x FROM test_unitate WHERE student_id = ? AND corecte IS NOT NULL AND terminat_la > ? AND unitate LIKE ?', studentId, r.la, `%|${materie}|${unitate}`);
  if (veche || lectie || test) {
    run('DELETE FROM recomandare_parinte WHERE student_id = ?', studentId);
    return null;
  }
  return { materie, unitate, la: r.la };
}

/** Părintele trimite copilul să exerseze o unitate (sau anulează, cu unitate goală). */
function exerseaza(s, materie, unitate) {
  if (!unitate) {
    run('DELETE FROM recomandare_parinte WHERE student_id = ?', s.id);
    return harta(s);
  }
  const h = harta(s);
  const u = h.materii.find((m) => m.subject === materie)?.unitati.find((x) => x.titlu === unitate);
  if (!u) throw new HttpError(404, 'Unitatea nu este în drum.');
  if (!u.parcurse) throw new HttpError(400, 'Copilul nu a ajuns încă la unitatea asta.');
  run(
    "INSERT INTO recomandare_parinte (student_id, materie, unitate) VALUES (?, ?, ?) ON CONFLICT (student_id) DO UPDATE SET materie = excluded.materie, unitate = excluded.unitate, la = datetime('now')",
    s.id, materie, unitate,
  );
  return harta(s);
}

/** Ce vede copilul acasă: „De exersat azi” (lecția cea mai slabă din unitate sau testul ei). */
function pentruCopil(s, d) {
  const rec = recomandarea(s.id);
  if (!rec || !d?.materii) return null;
  const m = d.materii.find((x) => x.subject === rec.materie);
  const u = m?.unitati.find((x) => x.titlu === rec.unitate);
  if (!u) return null;
  const st = stareUnitate(u, m, raspunsuri(s.id));
  return { materie: m.subject, nume: m.nume, unitate: u.titlu, lectie: st.de_exersat?.id || u.lectii.find((l) => l.parcursa)?.id || null, test: !st.de_exersat && !!u.test?.deschis };
}

module.exports = { harta, exerseaza, pentruCopil, recomandarea, stareUnitate };
