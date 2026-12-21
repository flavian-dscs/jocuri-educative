'use strict';
// 🏅 Ești arbitru! Regulile sporturilor, cu Iepu.
//  - Pentru fiecare sport, copilul trece întâi prin regulile de bază (cartonașe pas cu pas).
//  - Apoi arbitrează un „meci”: 6 situații din joc, alese la întâmplare; la fiecare decide ce se întâmplă
//    (gol? corner? pași?), iar Iepu îi explică regula. Situațiile și răspunsurile stau aici, pe server.
//  - 5 decizii bune din 6 aduc un bănuț; toate 6 aduc „Fluierul de aur” la acel sport și încă un bănuț.
//    Bănuții au plafon pe zi.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const { SPORTURI } = require('./sporturi-date');

db.exec(`
CREATE TABLE IF NOT EXISTS sporturi_stare (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  sport      TEXT NOT NULL,
  reguli     INTEGER NOT NULL DEFAULT 0,      -- a parcurs regulile
  meciuri    INTEGER NOT NULL DEFAULT 0,      -- meciuri arbitrate până la capăt
  bune       INTEGER NOT NULL DEFAULT 0,      -- decizii bune
  record     INTEGER NOT NULL DEFAULT 0,      -- cele mai multe decizii bune într-un meci
  aur        INTEGER NOT NULL DEFAULT 0,      -- a luat Fluierul de aur
  PRIMARY KEY (student_id, sport)
);
CREATE TABLE IF NOT EXISTS sporturi_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  bani       INTEGER NOT NULL DEFAULT 0,
  meciuri    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, zi)
)`);

const F = () => require('./familie');
const ziRo = () => F().ziRo();
const testare = () => require('./cufar').PENTRU_TESTARE;
const SPORT = new Map(SPORTURI.map((s) => [s.id, s]));
const PE_MECI = 6;
const BANI_PE_ZI = 6;
const MECIURI_PE_ZI = 40;

const zi = (id) => one('SELECT bani, meciuri FROM sporturi_zi WHERE student_id = ? AND zi = ?', id, ziRo()) || { bani: 0, meciuri: 0 };
const sportul = (id) => {
  const s = SPORT.get(String(id || ''));
  if (!s) throw new HttpError(404, 'Sportul acesta nu există.');
  return s;
};
const asigura = (id, sport) => run('INSERT INTO sporturi_stare (student_id, sport) VALUES (?, ?) ON CONFLICT DO NOTHING', id, sport);

/** Meniul: sporturile, cu regulile lor (cartonașele) și ce a făcut copilul la fiecare. */
function pentruCopil(s) {
  const m = new Map(all('SELECT * FROM sporturi_stare WHERE student_id = ?', s.id).map((r) => [r.sport, r]));
  const z = zi(s.id);
  return {
    sporturi: SPORTURI.map((x) => {
      const r = m.get(x.id) || {};
      return {
        id: x.id, nume: x.nume, ic: x.ic, culoare: x.culoare, intro: x.intro, reguli: x.reguli,
        situatii: x.situatii.length,
        am_reguli: !!r.reguli, meciuri: r.meciuri || 0, bune: r.bune || 0, record: r.record || 0, aur: !!r.aur,
      };
    }),
    pe_meci: PE_MECI,
    bani_azi: z.bani,
    bani_pe_zi: BANI_PE_ZI,
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins || 0,
    ramas: F().ramas(s.id),
    testare: testare(),
  };
}

/** Copilul a trecut prin regulile unui sport. */
function reguli(s, { sport } = {}) {
  const x = sportul(sport);
  asigura(s.id, x.id);
  run('UPDATE sporturi_stare SET reguli = 1 WHERE student_id = ? AND sport = ?', s.id, x.id);
  return pentruCopil(s);
}

// ---------------------------------------------------------------- 🟨 meciul: situațiile de arbitrat
const meciuri = new Map(); // id → { student, sport, q: [{ s, var, corect, explica }], raspunsuri, creat }
const VIATA = 60 * 60 * 1000;
const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};

/** Un meci nou: 6 situații amestecate, cu variantele amestecate și ele. */
function meci(s, { sport } = {}) {
  const x = sportul(sport);
  const t = Date.now();
  for (const [k, v] of meciuri) if (t - v.creat > VIATA) meciuri.delete(k);
  if (zi(s.id).meciuri >= MECIURI_PE_ZI) throw new HttpError(429, 'Ai arbitrat destule meciuri azi! Mâine fluierăm iar. 🏅');
  const q = amesteca(x.situatii).slice(0, PE_MECI).map((y) => {
    const ord = amesteca(y.var.map((_, i) => i));
    return { s: y.s, var: ord.map((i) => y.var[i]), corect: ord.indexOf(y.corect), explica: y.explica };
  });
  const id = crypto.randomBytes(9).toString('base64url');
  meciuri.set(id, { student: s.id, sport: x.id, q, raspunsuri: [], creat: t });
  return { meci: id, sport: x.id, situatii: q.map((y) => ({ s: y.s, var: y.var })) };
}

/** Decizia copilului la situația i. La ultima situație, meciul se încheie și se dau bănuții. */
function fluier(s, { meci: id, i, ales } = {}) {
  const m = meciuri.get(String(id || ''));
  if (!m || m.student !== s.id) throw new HttpError(404, 'Meciul s-a terminat. Începe unul nou!');
  const k = Number(i);
  if (k !== m.raspunsuri.length || !m.q[k]) throw new HttpError(409, 'Situația asta a trecut.');
  const y = m.q[k];
  const corect = Number(ales) === y.corect;
  m.raspunsuri.push(corect);
  const rasp = { corect, raspuns: y.corect, explica: y.explica };
  if (m.raspunsuri.length < m.q.length) return rasp;

  // ultimul fluier
  meciuri.delete(String(id));
  const bune = m.raspunsuri.filter(Boolean).length;
  const aur = bune === m.q.length;
  const z = zi(s.id);
  let bani = 0;
  if (bune >= m.q.length - 1) bani += 1;
  if (aur) bani += 1;
  bani = Math.max(0, Math.min(bani, BANI_PE_ZI - z.bani));
  asigura(s.id, m.sport);
  const inainte = one('SELECT aur FROM sporturi_stare WHERE student_id = ? AND sport = ?', s.id, m.sport);
  run(`UPDATE sporturi_stare SET meciuri = meciuri + 1, bune = bune + ?, record = MAX(record, ?), aur = MAX(aur, ?)
       WHERE student_id = ? AND sport = ?`, bune, bune, aur ? 1 : 0, s.id, m.sport);
  run(`INSERT INTO sporturi_zi (student_id, zi, bani, meciuri) VALUES (?, ?, ?, 1)
       ON CONFLICT (student_id, zi) DO UPDATE SET bani = bani + excluded.bani, meciuri = meciuri + 1`, s.id, ziRo(), bani);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  return { ...rasp, gata: { bune, din: m.q.length, aur, aur_nou: aur && !inainte?.aur, bani }, ...pentruCopil(s) };
}

const _meci = (id) => meciuri.get(id); // doar pentru teste
module.exports = { pentruCopil, reguli, meci, fluier, PE_MECI, BANI_PE_ZI, _meci };
