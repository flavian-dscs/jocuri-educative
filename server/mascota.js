'use strict';
// Mascota clasei: un animăluț al întregii clase, care crește din răspunsurile corecte ale tuturor elevilor
// (jocuri pe tablă, teme, provocarea zilei: tot ce ajunge în tabelul answers cu class_id-ul clasei).
//  - etapele: ou → pui → mare → campion → legendar, după numărul total de răspunsuri corecte;
//  - ținta săptămânii: dacă clasa o atinge, mascota primește un accesoriu nou;
//  - starea: veselă dacă s-a jucat de curând, tristă dacă clasa n-a mai venit de câteva zile de școală.
// Nu păstrăm puncte separate: totul se calculează din răspunsuri, deci nu se poate „strica”.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');

// [id, nume implicit, [ou, pui, mare, campion, legendar]]
const SPECII = [
  ['puisor', 'Piu', ['🥚', '🐣', '🐥', '🐔', '🐓']],
  ['catel', 'Azorel', ['🥚', '🐶', '🐕', '🐺', '🦁']],
  ['pisica', 'Miți', ['🥚', '🐱', '🐈', '🐯', '🦁']],
  ['broasca', 'Oac', ['🥚', '🐸', '🐊', '🐉', '🐲']],
  ['ursulet', 'Martinel', ['🥚', '🐻', '🐼', '🐨', '🐻']],
  ['bufnita', 'Bufi', ['🥚', '🐦', '🦉', '🦅', '🦄']],
  ['delfin', 'Stropi', ['🥚', '🐟', '🐬', '🐳', '🐋']],
  ['fluture', 'Zuzu', ['🥚', '🐛', '🐝', '🦋', '🌈']],
].map(([id, nume, etape]) => ({ id, nume, etape }));
const DUPA_ID = new Map(SPECII.map((s) => [s.id, s]));
const ETAPE = [
  { nume: 'Ou', prag: 0 },
  { nume: 'Pui', prag: 20 },
  { nume: 'Crește', prag: 150 },
  { nume: 'Campion', prag: 500 },
  { nume: 'Legendar', prag: 1200 },
];
// accesoriile câștigate, în ordine, câte unul pentru fiecare săptămână cu ținta atinsă
const ACCESORII = ['🎀', '🎩', '⭐', '🎈', '🌸', '🎓', '🎁', '🌟', '🏆', '👑'];

const MIN_ZI = 864e5;
function zileDeScoala(dela, panaLa = new Date()) {
  // câte zile de luni–vineri au trecut de la ultima activitate (fără weekend)
  let n = 0;
  const d = new Date(dela);
  d.setHours(0, 0, 0, 0);
  const azi = new Date(panaLa);
  azi.setHours(0, 0, 0, 0);
  while (d < azi) {
    d.setTime(d.getTime() + MIN_ZI);
    if (d.getDay() !== 0 && d.getDay() !== 6) n++;
  }
  return n;
}
const elevi = (classId) => one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', classId).n;
/** Ținta săptămânii: aproximativ 8 răspunsuri corecte de fiecare elev. */
const tinta = (classId) => Math.max(30, Math.min(400, elevi(classId) * 8));

function stare(classId) {
  const m = one('SELECT * FROM class_mascota WHERE class_id = ?', classId);
  if (!m) return { aleasa: false, specii: SPECII.map(({ id, nume, etape }) => ({ id, nume, icon: etape[2] })) };
  const sp = DUPA_ID.get(m.specie) || SPECII[0];
  const de = m.created_at;
  const total = one('SELECT COUNT(*) AS n FROM answers WHERE class_id = ? AND correct = 1 AND created_at >= ?', classId, de).n;
  let e = 0;
  while (e + 1 < ETAPE.length && total >= ETAPE[e + 1].prag) e++;
  const urm = ETAPE[e + 1] || null;
  // săptămânile cu ținta atinsă (de la adopție)
  const t = tinta(classId);
  const saptamani = all(
    `SELECT strftime('%Y-%W', created_at) AS s, COUNT(*) AS n FROM answers
     WHERE class_id = ? AND correct = 1 AND created_at >= ? GROUP BY s`,
    classId,
    de,
  );
  const saptAceasta = one("SELECT COUNT(*) AS n FROM answers WHERE class_id = ? AND correct = 1 AND created_at >= ? AND created_at >= date('now', '-6 days', 'weekday 1')", classId, de).n;
  const cheieAcum = one("SELECT strftime('%Y-%W', 'now') AS s").s;
  const reusite = saptamani.filter((x) => x.n >= t).length;
  const accesorii = ACCESORII.slice(0, Math.min(reusite, ACCESORII.length));
  const ultima = one('SELECT MAX(created_at) AS t FROM answers WHERE class_id = ?', classId).t;
  const pauza = ultima ? zileDeScoala(`${ultima.replace(' ', 'T')}Z`) : null;
  const dispozitie = total === 0 ? 'nou' : pauza <= 1 ? 'vesel' : pauza <= 3 ? 'dor' : 'trist';
  return {
    aleasa: true,
    specie: sp.id,
    nume: m.nume,
    icon: sp.etape[e],
    etapa: e,
    etapa_nume: ETAPE[e].nume,
    etape: sp.etape,
    total,
    urmatoarea: urm ? { nume: ETAPE[e + 1].nume, prag: urm.prag, icon: sp.etape[e + 1], lipsa: urm.prag - total, de_la: ETAPE[e].prag } : null,
    saptamana: { corecte: saptAceasta, tinta: t, atinsa: saptAceasta >= t, castigata_azi: saptamani.some((x) => x.s === cheieAcum && x.n >= t) },
    accesorii,
    urmatorul_accesoriu: ACCESORII[accesorii.length] || null,
    dispozitie,
    zile_pauza: pauza,
    specii: SPECII.map(({ id, nume, etape }) => ({ id, nume, icon: etape[2] })),
  };
}

function alege(classId, { specie, nume }) {
  const sp = DUPA_ID.get(specie);
  if (!sp) throw new HttpError(400, 'Alege un animăluț din listă.');
  const n = String(nume || '').trim().slice(0, 24) || sp.nume;
  const exista = one('SELECT * FROM class_mascota WHERE class_id = ?', classId);
  // schimbarea animalului păstrează progresul (data adopției rămâne)
  if (exista) run('UPDATE class_mascota SET specie = ?, nume = ? WHERE class_id = ?', sp.id, n, classId);
  else run('INSERT INTO class_mascota (class_id, specie, nume) VALUES (?, ?, ?)', classId, sp.id, n);
  return stare(classId);
}

const etapaPentru = (total) => ETAPE.reduce((e, x, i) => (total >= x.prag ? i : e), 0);
/** După un joc pe tablă: cât a „mâncat” mascota și dacă a crescut sau a câștigat un accesoriu. */
function dupaJoc(classId, sessionId) {
  if (!one('SELECT 1 AS x FROM class_mascota WHERE class_id = ?', classId)) return null;
  const hrana = one('SELECT COUNT(*) AS n FROM answers WHERE session_id = ? AND correct = 1', sessionId).n;
  const s = stare(classId);
  const aCrescut = hrana > 0 && etapaPentru(s.total - hrana) < s.etapa;
  const tintaAtinsaAcum = hrana > 0 && s.saptamana.atinsa && s.saptamana.corecte - hrana < s.saptamana.tinta;
  return { ...s, hrana, a_crescut: aCrescut, accesoriu_nou: tintaAtinsaAcum ? s.accesorii.at(-1) || null : null };
}

module.exports = { SPECII, ETAPE, ACCESORII, stare, alege, dupaJoc, tinta, zileDeScoala };
