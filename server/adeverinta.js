'use strict';
// Adeverința de activitate pentru portofoliul învățătorului: ce a făcut pe platformă într-un an școlar.
// Fiecare adeverință emisă primește un cod; oricine o poate verifica pe /verifica/<cod> (fără date despre elevi).
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, db } = require('./db');
const { HttpError, requireUser } = require('./auth');
const { getGame } = require('./games');
const { className } = require('./domain');

db.exec(`CREATE TABLE IF NOT EXISTS adeverinte (
  cod       TEXT PRIMARY KEY,
  user_id   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  an        TEXT NOT NULL,
  date      TEXT NOT NULL,
  emisa_la  TEXT NOT NULL DEFAULT (datetime('now'))
)`);

/** Anul școlar „2026-2027” → perioada [1 septembrie, 31 august]. */
function perioada(an) {
  const m = /^(\d{4})-(\d{4})$/.exec(String(an || ''));
  if (!m || Number(m[2]) !== Number(m[1]) + 1) throw new HttpError(400, 'Anul școlar nu este valid.');
  return { de: `${m[1]}-09-01`, pana: `${m[2]}-08-31` };
}
const anCurent = (d = new Date()) => (d.getMonth() >= 8 ? `${d.getFullYear()}-${d.getFullYear() + 1}` : `${d.getFullYear() - 1}-${d.getFullYear()}`);

/** Cifrele anului pentru un profesor. Doar numere și titluri, fără numele elevilor. */
function activitate(userId, an) {
  const { de, pana } = perioada(an);
  const sf = `${pana} 23:59:59`;
  const u = one('SELECT id, name, email FROM users WHERE id = ?', userId);
  if (!u) throw new HttpError(404, 'Contul nu există.');
  const scoli = all(
    `SELECT o.name, m.role FROM org_members m JOIN organizations o ON o.id = m.org_id WHERE m.user_id = ? AND m.active = 1 ORDER BY o.name`,
    userId,
  );
  // clasele: diriginte / învățător sau profesor la clasă
  const clase = all(
    `SELECT DISTINCT c.id, c.grade, c.letter, o.name AS scoala,
       (SELECT COUNT(*) FROM students s WHERE s.class_id = c.id AND s.active = 1) AS elevi
     FROM classes c JOIN organizations o ON o.id = c.org_id
     WHERE c.homeroom_user_id = ? OR c.id IN (SELECT class_id FROM class_teachers WHERE user_id = ?)
     ORDER BY c.grade, c.letter`,
    userId,
    userId,
  );
  const ids = clase.map((c) => c.id);
  const inClase = ids.length ? `IN (${ids.map(() => '?').join(',')})` : 'IN (NULL)';

  const sesiuni = all(
    `SELECT game_id, started_at, ended_at FROM game_sessions WHERE user_id = ? AND started_at >= ? AND started_at <= ?`,
    userId, de, sf,
  );
  // durata estimată: între 5 și 45 de minute pe joc (jocurile lăsate deschise nu umflă cifrele)
  const minute = sesiuni.reduce((t, s) => {
    const d = s.ended_at ? (Date.parse(`${s.ended_at}Z`) - Date.parse(`${s.started_at}Z`)) / 6e4 : 10;
    return t + Math.max(5, Math.min(45, Number.isFinite(d) ? d : 10));
  }, 0);
  const zileCuJocuri = new Set(sesiuni.map((s) => s.started_at.slice(0, 10))).size;
  const pejoc = new Map();
  for (const s of sesiuni) pejoc.set(s.game_id, (pejoc.get(s.game_id) || 0) + 1);
  const jocuri = [...pejoc].sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ titlu: getGame(id)?.title || id, ori: n }));
  const participari = one(
    `SELECT COUNT(*) AS n FROM game_results r JOIN game_sessions g ON g.id = r.session_id WHERE g.user_id = ? AND g.started_at >= ? AND g.started_at <= ?`,
    userId, de, sf,
  ).n;

  const teme = one(`SELECT COUNT(*) AS n FROM homework WHERE created_by = ? AND created_at >= ? AND created_at <= ?`, userId, de, sf).n;
  const rezolvariTeme = one(
    `SELECT COUNT(*) AS n FROM homework_results r JOIN homework h ON h.id = r.homework_id WHERE h.created_by = ? AND h.created_at >= ? AND h.created_at <= ?`,
    userId, de, sf,
  ).n;
  const lectii = one(`SELECT COUNT(*) AS n FROM recaps WHERE class_id ${inClase} AND taught_on >= ? AND taught_on <= ?`, ...ids, de, pana).n;
  const intrebari = one(`SELECT COUNT(*) AS n FROM questions WHERE created_by = ? AND created_at >= ? AND created_at <= ? AND copiata_din IS NULL`, userId, de, sf).n;
  const impartasite = one(`SELECT COUNT(*) AS n FROM questions WHERE created_by = ? AND shared_at IS NOT NULL`, userId).n;
  const preluate = one(
    `SELECT COUNT(*) AS n FROM questions c JOIN questions q ON q.id = c.copiata_din WHERE q.created_by = ? AND c.active = 1 AND c.created_at >= ? AND c.created_at <= ?`,
    userId, de, sf,
  ).n;
  const stele = one(`SELECT COUNT(*) AS n FROM class_stele WHERE user_id = ? AND created_at >= ? AND created_at <= ?`, userId, de, sf).n;
  const planuri = one(`SELECT COUNT(*) AS n FROM class_plan WHERE class_id ${inClase} AND zi >= ? AND zi <= ? AND pasi != '[]'`, ...ids, de, pana).n;
  const provocari = one(
    `SELECT COUNT(*) AS n FROM daily d JOIN students s ON s.id = d.student_id WHERE s.class_id ${inClase} AND d.day >= ? AND d.day <= ?`,
    ...ids, de, pana,
  ).n;

  return {
    nume: u.name,
    an: an.replace('-', '–'),
    perioada: { de, pana },
    scoli: scoli.map((s) => s.name),
    clase: clase.map((c) => ({ nume: className(c), scoala: c.scoala, elevi: c.elevi })),
    jocuri: { sesiuni: sesiuni.length, zile: zileCuJocuri, ore: Math.round(minute / 6) / 10, participari, diferite: jocuri.length, top: jocuri.slice(0, 6) },
    teme: { create: teme, rezolvari: rezolvariTeme },
    lectii,
    intrebari: { create: intrebari, impartasite, preluate },
    stele,
    planuri,
    provocari,
  };
}

// ---------- rute ----------
const pub = express.Router();
/** Verificarea publică a unei adeverințe (pentru comisii, director, inspector). */
pub.get('/adeverinte/:cod', (req, res) => {
  const a = one('SELECT * FROM adeverinte WHERE cod = ?', String(req.params.cod).toUpperCase());
  if (!a) throw new HttpError(404, 'Nu există nicio adeverință cu acest cod.');
  res.json({ cod: a.cod, emisa_la: a.emisa_la, ...JSON.parse(a.date) });
});

const prof = express.Router();
prof.get('/adeverinta', requireUser, (req, res) => {
  const an = String(req.query.an || anCurent());
  res.json({ an, ani: ani(req.user.id), date: activitate(req.user.id, an) });
});
/** Emite adeverința: păstrăm o copie a cifrelor, ca să poată fi verificată exact cum a fost tipărită. */
prof.post('/adeverinta', requireUser, (req, res) => {
  const an = String(req.body?.an || anCurent());
  const date = activitate(req.user.id, an);
  const cod = `JE-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  run('INSERT INTO adeverinte (cod, user_id, an, date) VALUES (?, ?, ?, ?)', cod, req.user.id, an, JSON.stringify(date));
  res.status(201).json({ cod, emisa_la: one('SELECT emisa_la FROM adeverinte WHERE cod = ?', cod).emisa_la, date });
});

/** Anii școlari în care profesorul a avut cont (de la crearea contului până azi). */
function ani(userId) {
  const u = one('SELECT created_at FROM users WHERE id = ?', userId);
  const start = Number(anCurent(new Date(`${(u?.created_at || '').slice(0, 10) || new Date().toISOString().slice(0, 10)}T12:00:00Z`)).slice(0, 4));
  const azi = Number(anCurent().slice(0, 4));
  const r = [];
  for (let y = azi; y >= Math.max(start, azi - 5); y--) r.push(`${y}-${y + 1}`);
  return r;
}

module.exports = { activitate, perioada, anCurent, pub, prof };
