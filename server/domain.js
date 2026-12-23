'use strict';
// Reguli de business: clase, licențe, gamificare, conturi de elevi.
const crypto = require('node:crypto');
const { one } = require('./db');

// ---------- Clase ----------
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

function gradeLabel(grade) {
  if (grade === 0) return 'Clasa pregătitoare';
  if (grade === 1) return 'Clasa I';
  return `Clasa a ${ROMAN[grade]}-a`;
}

function className(cls) {
  return `${gradeLabel(cls.grade)}${cls.letter ? ' ' + cls.letter : ''}`;
}

/** Clasele 0–4 au învățător, clasele 5–12 au diriginte. */
function homeroomTitle(grade) {
  return grade <= 4 ? 'Învățător' : 'Diriginte';
}

function currentSchoolYear(date = new Date()) {
  const y = date.getFullYear();
  return date.getMonth() >= 8 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
}

// ---------- Licențe ----------
const today = () => new Date().toISOString().slice(0, 10);

function daysBetween(fromIso, toIso) {
  return Math.round((Date.parse(toIso) - Date.parse(fromIso)) / 864e5);
}

/** Starea licenței unei școli: licența valabilă azi (dacă există) și câte zile mai are. */
function licenseState(orgId) {
  const d = today();
  const active = one(
    `SELECT * FROM licenses WHERE org_id = ? AND status = 'activa' AND starts_on <= ? AND ends_on >= ?
     ORDER BY ends_on DESC LIMIT 1`,
    orgId,
    d,
    d,
  );
  if (active) {
    const daysLeft = daysBetween(d, active.ends_on);
    return { status: daysLeft <= 30 ? 'expira_curand' : 'activa', license: active, daysLeft };
  }
  const latest = one('SELECT * FROM licenses WHERE org_id = ? ORDER BY ends_on DESC LIMIT 1', orgId);
  if (!latest) return { status: 'fara', license: null, daysLeft: null };
  if (latest.status === 'suspendata') return { status: 'suspendata', license: latest, daysLeft: null };
  if (latest.starts_on > d) return { status: 'viitoare', license: latest, daysLeft: null };
  return { status: 'expirata', license: latest, daysLeft: daysBetween(d, latest.ends_on) };
}

// ---------- Gamificare ----------
const MAX_LEVEL = 50;

/** XP total necesar pentru a ajunge la nivelul L: 0, 100, 300, 600, 1000, 1500… */
function xpForLevel(level) {
  return 50 * level * (level - 1);
}

function levelFromXp(xp) {
  let level = 1;
  while (level < MAX_LEVEL && xp >= xpForLevel(level + 1)) level++;
  return level;
}

const RANKS = [
  { from: 1, name: 'Începător' },
  { from: 3, name: 'Ucenic' },
  { from: 5, name: 'Explorator' },
  { from: 8, name: 'Cavaler' },
  { from: 12, name: 'Campion' },
  { from: 16, name: 'Erou' },
  { from: 20, name: 'Legendă' },
];

function rankFor(level) {
  let rank = RANKS[0].name;
  for (const r of RANKS) if (level >= r.from) rank = r.name;
  return rank;
}

function progress(xp) {
  const level = levelFromXp(xp);
  const cur = xpForLevel(level);
  const next = level >= MAX_LEVEL ? null : xpForLevel(level + 1);
  return {
    level,
    rank: rankFor(level),
    xp,
    levelXp: xp - cur,
    levelSize: next == null ? null : next - cur,
    nextLevelXp: next,
  };
}

/**
 * Recompensa pentru un duel:
 *  - 10 XP și 2 bănuți pentru fiecare răspuns corect
 *  - câștigătorul primește încă 25 XP și 5 bănuți; ceilalți 5 XP și 1 bănuț pentru participare
 */
/** Joc cu toată clasa (ex. Statuile): fiecare elev prezent primește participarea, după numărul de runde. */
function classReward({ rounds }) {
  const r = Math.max(0, Math.min(10, Number(rounds) || 0));
  return { correct: 0, won: 0, xp: Math.min(40, r * 5), coins: Math.min(8, r) };
}

function duelReward({ correct, won }) {
  const c = Math.max(0, Math.min(20, Number(correct) || 0));
  return {
    correct: c,
    won: won ? 1 : 0,
    xp: c * 10 + (won ? 25 : 5),
    coins: c * 2 + (won ? 5 : 1),
  };
}

function withProgress(student) {
  if (!student) return student;
  return { ...student, ...progress(student.xp) };
}

// ---------- Elevi ----------
function slug(s) {
  return String(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 16);
}

/** Cont generat automat pentru elev, de forma ana.popescu.482 */
function makeStudentUsername(first, last) {
  const base = `${slug(first) || 'elev'}.${slug(last) || 'x'}`;
  for (let i = 0; i < 50; i++) {
    const candidate = `${base}.${crypto.randomInt(100, 1000)}`;
    if (!one('SELECT 1 AS x FROM students WHERE username = ?', candidate)) return candidate;
  }
  return `${base}.${crypto.randomBytes(4).toString('hex')}`;
}

/** Nume scurte și unice pentru afișarea în joc: „Ana P.”, „Ana Pop.” dacă e nevoie. */
function displayNames(students) {
  const result = new Map();
  for (let len = 1; len <= 30; len++) {
    const pending = students.filter((s) => !result.has(s.id));
    if (!pending.length) break;
    const label = (s) => `${s.first_name} ${s.last_name.slice(0, len)}${s.last_name.length > len ? '.' : ''}`.trim();
    const counts = new Map();
    for (const s of pending) counts.set(label(s), (counts.get(label(s)) || 0) + 1);
    for (const s of pending) {
      const taken = [...result.values()].includes(label(s));
      if (counts.get(label(s)) === 1 && !taken) result.set(s.id, label(s));
      else if (len === 30) result.set(s.id, `${s.first_name} ${s.last_name} (${s.id})`);
    }
  }
  return result;
}

/**
 * Cine ocupă un loc de profesor în licență: profesorii, plus directorul doar dacă predă (e învățătorul unei clase sau
 * e alocat la o clasă). Directorul care doar conduce școala e gratuit; secretariatul, contabilitatea și personalul
 * de proiect nu se numără niciodată. `m` = alias-ul tabelei org_members.
 */
const IN_LICENTA_SQL = (m = 'm') => `${m}.active = 1 AND (${m}.role = 'profesor' OR (${m}.role = 'director' AND (
  EXISTS (SELECT 1 FROM classes cx WHERE cx.org_id = ${m}.org_id AND cx.homeroom_user_id = ${m}.user_id AND cx.active = 1)
  OR EXISTS (SELECT 1 FROM class_teachers tx JOIN classes cy ON cy.id = tx.class_id WHERE cy.org_id = ${m}.org_id AND tx.user_id = ${m}.user_id AND cy.active = 1))))`;
const profesoriInLicenta = (orgId) => one(`SELECT COUNT(*) AS n FROM org_members m WHERE m.org_id = ? AND ${IN_LICENTA_SQL('m')}`, orgId).n;

module.exports = {
  IN_LICENTA_SQL,
  profesoriInLicenta,
  gradeLabel,
  className,
  homeroomTitle,
  currentSchoolYear,
  today,
  licenseState,
  xpForLevel,
  levelFromXp,
  rankFor,
  progress,
  duelReward,
  classReward,
  withProgress,
  makeStudentUsername,
  displayNames,
  RANKS,
  MAX_LEVEL,
};
