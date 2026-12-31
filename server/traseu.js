'use strict';
// Traseul cu obstacole: în fiecare săptămână, 3 trasee noi (Ușor, Mediu, Greu).
// La fiecare punct de salvare (🚩) copilul răspunde la o întrebare; trece mai departe doar cu răspunsul corect.
// Timpul se măsoară pe server (de la start până la sosire), deci recordul fiecăruia e corect. Fără clasament: prietenii care au terminat se arată doar cu numele.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');

const NIVELURI = [
  { id: 'usor', nume: 'Ușor', icon: '🟢', puncte: 3, dificultate: 1, premium: false },
  { id: 'mediu', nume: 'Mediu', icon: '🟡', puncte: 4, dificultate: 2, premium: false },
  { id: 'greu', nume: 'Greu', icon: '🔴', puncte: 5, dificultate: 3, premium: true },
];
const BANI = { sosire: 2, prima_saptamana: 10, max_zi: 3 }; // bănuți la sosire; primele 3 sosiri pe zi aduc bani
const MIN_MS_PE_PUNCT = 4000; // mai repede de atât nu se poate (anti-trișat)

const saptamana = () => require('./comunitate').saptamana();
function seedDin(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
const nivel = (id) => NIVELURI.find((n) => n.id === id);
const permis = (n, premium) => !n.premium || premium;

function record(studentId, sapt, nivelId) {
  return one('SELECT MIN(timp_ms) AS t FROM traseu_ture WHERE student_id = ? AND saptamana = ? AND nivel = ? AND timp_ms IS NOT NULL', studentId, sapt, nivelId)?.t ?? null;
}
/** 👋 Prietenii care au terminat traseul săptămâna asta: doar numele, în ordine alfabetică, fără timpi și fără locuri (fără clasament). */
function prieteniGata(s, sapt, nivelId) {
  const C = require('./comunitate');
  const prieteni = C.prieteniDe(s.id);
  if (!prieteni.length) return [];
  const gata = new Set(all(
    `SELECT DISTINCT student_id FROM traseu_ture WHERE saptamana = ? AND nivel = ? AND timp_ms IS NOT NULL AND student_id IN (${prieteni.map(() => '?').join(',')})`,
    sapt, nivelId, ...prieteni.map((p) => p.id),
  ).map((r) => r.student_id));
  return prieteni.filter((p) => gata.has(p.id))
    .map((p) => C.public_(one('SELECT * FROM students WHERE id = ?', p.id)))
    .sort((x, y) => String(x.first_name).localeCompare(String(y.first_name), 'ro'));
}

function pentruCopil(s) {
  const sapt = saptamana();
  const premium = F.premiumCopil(s.id);
  return {
    saptamana: sapt,
    premium,
    niveluri: NIVELURI.map((n) => ({ ...n, seed: seedDin(`${sapt}|${n.id}`), blocat: !permis(n, premium), record: record(s.id, sapt, n.id), prieteni_gata: prieteniGata(s, sapt, n.id) })),
    eu: { first_name: s.first_name, gender: s.gender, level: require('./domain').withProgress(s).level, tinuta: require('./garderoba').tinutaDe(s), animal: require('./animale').companion(s) },
    ramas: F.ramas(s.id, premium),
  };
}

function start(s, nivelId) {
  const n = nivel(nivelId);
  if (!n) throw new HttpError(404, 'Traseul nu există.');
  const premium = F.premiumCopil(s.id);
  if (!permis(n, premium)) throw new HttpError(403, 'Traseul Greu e încuiat deocamdată. 🔒');
  if (F.ramas(s.id, premium) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  const sapt = saptamana();
  // o singură tură deschisă: cea veche se închide
  run('DELETE FROM traseu_ture WHERE student_id = ? AND timp_ms IS NULL', s.id);
  const id = Number(run('INSERT INTO traseu_ture (student_id, saptamana, nivel, start_at) VALUES (?, ?, ?, ?)', s.id, sapt, n.id, Date.now()).lastInsertRowid);
  return { tura: id, nivel: n.id, seed: seedDin(`${sapt}|${n.id}`), puncte: n.puncte, dificultate: n.dificultate };
}
function tura(s, id) {
  const t = one('SELECT * FROM traseu_ture WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!t) throw new HttpError(404, 'Tura nu există. Începe din nou.');
  if (t.timp_ms != null) throw new HttpError(409, 'Tura s-a terminat deja.');
  return t;
}

const asteapta = new Map(); // tura -> întrebarea
const coada = new Map();
function intrebare(s, id) {
  const t = tura(s, id);
  const LJ = require('./lectie-joc');
  let x = LJ.urmatoarea(s, 'traseu'); // după o lecție: întrebările lecției
  if (!x) {
    let q = coada.get(s.id) || [];
    if (!q.length) q = require('./concurs').setIntrebari(F.gradeOf(s), 8, (Date.now() ^ (s.id * 104729)) >>> 0, require('./nivel-potrivit').pentru(s.id));
    x = q.shift();
    coada.set(s.id, q);
  }
  if (!x) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă din nou.');
  asteapta.set(t.id, x);
  return { prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie, sunet: x.sunet || undefined, lectie: x.lectie ? LJ.focus(s) : undefined, punct: t.puncte + 1 };
}
function raspunde(s, id, ales) {
  const t = tura(s, id);
  const q = asteapta.get(t.id);
  if (!q) throw new HttpError(409, 'Cere mai întâi o întrebare.');
  asteapta.delete(t.id);
  const corect = Number(ales) === q.corect;
  if (corect) run('UPDATE traseu_ture SET puncte = puncte + 1 WHERE id = ?', t.id);
  require('./nivel-potrivit').dupaIntrebare(s.id, q, corect, coada); // 🎯 nivelul potrivit
  // întrebările lecției: comoara lecției (bănuți)
  const comoara = corect && q.lectie ? require('./lectie-joc').rasplata(s, 1) : undefined;
  return { corect, corectIndex: q.corect, puncte: t.puncte + (corect ? 1 : 0), comoara };
}
function gata(s, id) {
  const t = tura(s, id);
  const n = nivel(t.nivel);
  if (t.puncte < n.puncte) throw new HttpError(409, 'Mai ai puncte de salvare de trecut. 🚩');
  const timp = Date.now() - t.start_at;
  if (timp < MIN_MS_PE_PUNCT * n.puncte) throw new HttpError(409, 'Prea repede! Mai încearcă o dată.');
  const recordVechi = record(s.id, t.saptamana, t.nivel);
  // bănuți: primele sosiri din zi; bonus la prima sosire a săptămânii pe acest traseu
  const azi = F.ziRo();
  const sosiriAzi = one("SELECT COUNT(*) AS n FROM traseu_ture WHERE student_id = ? AND timp_ms IS NOT NULL AND zi = ?", s.id, azi).n;
  let bani = sosiriAzi < BANI.max_zi ? BANI.sosire : 0;
  if (recordVechi == null) bani += BANI.prima_saptamana;
  run('UPDATE traseu_ture SET timp_ms = ?, zi = ?, bani = ? WHERE id = ?', timp, azi, bani, t.id);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  return {
    timp_ms: timp,
    record: recordVechi == null ? timp : Math.min(recordVechi, timp),
    record_nou: recordVechi == null || timp < recordVechi,
    bani,
    prieteni_gata: prieteniGata(s, t.saptamana, t.nivel),
  };
}

module.exports = { NIVELURI, BANI, MIN_MS_PE_PUNCT, seedDin, pentruCopil, start, intrebare, raspunde, gata, _asteapta: asteapta };
