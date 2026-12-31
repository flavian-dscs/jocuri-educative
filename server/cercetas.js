'use strict';
// 🏕️ Cercetaș: insignele copiilor (o insignă pe temă și nivel, când mini-testul are cel puțin 60% răspunsuri bune) și
// „Cercetașul de weekend” făcut cu familia („✓ Am făcut-o”, fără poze: nu se încarcă nimic).
// Notarea se face aici, pe server, după răspunsurile trimise (indicii variantelor), nu după ce spune browserul.
// Bănuți: doar școlarii (acasă, 6–10 ani), la prima insignă a unei teme pe un nivel, cel mult PLAFON_ZI insigne plătite
// pe zi. Cei mici (3–6 ani, /mici) primesc insigna și abțibildul, fără bănuți. Fără clasament și fără zile la rând.
const { db, one, all, run } = require('./db');
const { HttpError } = require('./auth');
const C = require('../public/js/cercetas/cercetas.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS cercetas_insigne (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  nivel      TEXT NOT NULL,
  tema       TEXT NOT NULL,   -- cheia temei în nivel (idTema)
  corecte    INTEGER NOT NULL,
  total      INTEGER NOT NULL,
  bani       INTEGER NOT NULL DEFAULT 0,
  zi         TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, nivel, tema)
);
CREATE TABLE IF NOT EXISTS cercetas_weekend (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  nivel      TEXT NOT NULL,
  zi         TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, nivel)
);
`);

const F = () => require('./familie');
const date = {};
/** Datele unui nivel (aceleași fișiere ca în browser). */
function nivelDate(nivel) {
  if (!C.NIVELURI[nivel]) return null;
  if (!date[nivel]) date[nivel] = require(`../public/js/cercetas/date/${nivel}.mjs`);
  return date[nivel];
}
const eMicCopil = (s) => s?.nivel === 'gradinita';
const niveluri = (s) => C.niveluriCopil(eMicCopil(s) ? { mic: true, varsta: s.varsta } : { clasa: s.grade ?? 2 });
const platiteAzi = (s, zi) => one('SELECT COUNT(*) n FROM cercetas_insigne WHERE student_id = ? AND zi = ? AND bani > 0', s.id, zi).n;
const monede = (s) => one('SELECT coins FROM students WHERE id = ?', s.id)?.coins ?? 0;

function pentruCopil(s) {
  const mic = eMicCopil(s);
  const n = niveluri(s);
  const insigne = all('SELECT nivel, tema, corecte, total FROM cercetas_insigne WHERE student_id = ?', s.id);
  const weekend = all('SELECT nivel FROM cercetas_weekend WHERE student_id = ?', s.id).map((x) => x.nivel);
  return {
    mic,
    nivel: mic ? C.nivelDupaVarsta(s.varsta || 5) : C.nivelDupaClasa(s.grade ?? 2),
    niveluri: n,
    insigne: insigne.map((x) => `${x.nivel}:${x.tema}`),
    weekend,
    bani_tema: mic ? 0 : C.BANI_TEMA,
    plafon_zi: C.PLAFON_ZI,
    platite_azi: platiteAzi(s, F().ziRo()),
    ramas: mic ? null : F().ramas(s.id),
    coins: mic ? undefined : monede(s),
  };
}

function nivelPermis(s, nivel) {
  if (!C.NIVELURI[nivel]) throw new HttpError(400, 'Nivelul nu există.');
  if (!niveluri(s).includes(nivel)) throw new HttpError(400, 'Nivelul nu e pentru vârsta ta.');
  return nivelDate(nivel);
}

/** Mini-testul unei teme, terminat: { nivel, tema, raspunsuri: [indicii aleși] }. */
function gata(s, body = {}) {
  const d = nivelPermis(s, String(body.nivel || ''));
  const t = d.TEME.find((x) => C.idTema(x) === body.tema);
  if (!t) throw new HttpError(404, 'Tema nu există.');
  const nota = C.noteaza(t, body.raspunsuri);
  if (!nota) throw new HttpError(400, 'Răspunsurile nu se potrivesc cu întrebările.');
  if (!nota.insigna) return { ...nota, nou: false, bani: 0 };
  const zi = F().ziRo();
  const bani = !eMicCopil(s) && platiteAzi(s, zi) < C.PLAFON_ZI ? C.BANI_TEMA : 0;
  const nou = run('INSERT OR IGNORE INTO cercetas_insigne (student_id, nivel, tema, corecte, total, bani, zi) VALUES (?, ?, ?, ?, ?, ?, ?)',
    s.id, body.nivel, C.idTema(t), nota.corecte, nota.total, bani, zi).changes > 0;
  if (nou && bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  return { ...nota, nou, bani: nou ? bani : 0, coins: eMicCopil(s) ? undefined : monede(s) };
}

/** „Cercetașul de weekend”, făcut cu familia: doar un semn (fără bănuți, fără poze). */
function weekend(s, body = {}) {
  const nivel = String(body.nivel || '');
  nivelPermis(s, nivel);
  const nou = run('INSERT OR IGNORE INTO cercetas_weekend (student_id, nivel, zi) VALUES (?, ?, ?)', s.id, nivel, F().ziRo()).changes > 0;
  return { weekend: true, nou };
}

// 🏅 Abțibildurile din albumul copilului (server/album-copil.js): câte unul pe temă (prima insignă a temei, la orice
// nivel), plus primul pas, zece insigne și weekendul. Forma: [cheie, grup, icon, nume, descriere, cate(id) → n, prag].
const nr = (sql, ...p) => { try { return one(sql, ...p)?.n || 0; } catch { return 0; } };
const ABTIBILDURI = [
  ['cercetas-1', 'cercetas', '🏕️', 'Primul pas de cercetaș', 'ai câștigat prima insignă de cercetaș', (id) => nr('SELECT COUNT(*) n FROM cercetas_insigne WHERE student_id = ?', id), 1],
  ['cercetas-10', 'cercetas', '🎖️', 'Cercetaș cu experiență', 'ai câștigat zece insigne de cercetaș', (id) => nr('SELECT COUNT(*) n FROM cercetas_insigne WHERE student_id = ?', id), 10],
  ['cercetas-weekend', 'cercetas', '🌲', 'Cercetașul de weekend', 'ai făcut cu familia ideea „Cercetașul de weekend”', (id) => nr('SELECT COUNT(*) n FROM cercetas_weekend WHERE student_id = ?', id), 1],
  ...Object.entries(C.TEME).map(([tema, t]) => [`cercetas-${tema}`, 'cercetas', /\p{Extended_Pictographic}/u.test(t.icon) ? t.icon : '🏅', t.insigna, `ai câștigat insigna temei „${t.nume}”`,
    (id) => nr("SELECT COUNT(*) n FROM cercetas_insigne WHERE student_id = ? AND (tema = ? OR (? = 'animale' AND tema = 'capuse'))", id, tema, tema), 1]),
];

module.exports = { pentruCopil, gata, weekend, nivelDate, niveluri, ABTIBILDURI };
