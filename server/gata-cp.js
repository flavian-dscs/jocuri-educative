'use strict';
// 🎒 „Gata pentru clasa pregătitoare” (Acasă 5–6 ani): ce activități ale drumului a făcut copilul cu părintele și lista
// părintelui „Ce știe deja copilul” (🌱 încă exersăm / 🌳 știe deja). Activitățile și lista sunt în
// public/js/mici/gata-cp-date.mjs; aici se păstrează doar id-urile și ziua. Fără note, fără punctaj, fără serii de zile.
// Doar familia copilului vede și schimbă datele (rutele din server/routes/familie.js verifică părintele; lista și
// pornirea drumului cer PIN-ul).
const { db, one, all, run } = require('./db');
const F = require('./familie');
const D = require('../public/js/mici/gata-cp-date.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS mici_gata_cp (
  student_id INTEGER NOT NULL,
  fel        TEXT NOT NULL,           -- pornit (cheie ''), facut (id-ul activității), stie (id-ul din listă)
  cheie      TEXT NOT NULL DEFAULT '',
  stare      TEXT NOT NULL DEFAULT '', -- la „stie”: exersam sau stie
  zi         TEXT NOT NULL,           -- ziua (ora României)
  PRIMARY KEY (student_id, fel, cheie)
);
`);

const eroare = (mesaj, status = 400) => Object.assign(new Error(mesaj), { status });

/** Drumul copilului: când a pornit (sau null), activitățile făcute (în ordinea drumului) și lista părintelui. */
function stare(studentId) {
  const r = all('SELECT fel, cheie, stare, zi FROM mici_gata_cp WHERE student_id = ?', studentId);
  const facute = new Set(r.filter((x) => x.fel === 'facut').map((x) => x.cheie));
  const lista = {};
  for (const x of r) if (x.fel === 'stie' && D.esteInLista(x.cheie)) lista[x.cheie] = x.stare;
  return {
    pornit: r.find((x) => x.fel === 'pornit')?.zi || null,
    facute: D.ACTIVITATI.filter((a) => facute.has(a.id)).map((a) => a.id),
    lista,
    total: D.ACTIVITATI.length,
  };
}
/** Doar dacă drumul e pornit (pentru 🎒 de pe ecranul copilului). */
const pornit = (studentId) => !!one("SELECT 1 AS da FROM mici_gata_cp WHERE student_id = ? AND fel = 'pornit'", studentId);

function porneste(studentId, da = true) {
  if (da) run("INSERT OR IGNORE INTO mici_gata_cp (student_id, fel, cheie, zi) VALUES (?, 'pornit', '', ?)", studentId, F.ziRo());
  else run("DELETE FROM mici_gata_cp WHERE student_id = ? AND fel = 'pornit'", studentId); // ce s-a făcut rămâne
  return stare(studentId);
}
/** O activitate făcută (sau anulată de părinte): id-ul trebuie să fie din drum. */
function facut(studentId, id, da = true) {
  if (!D.esteActivitate(id)) throw eroare('Activitatea nu există.');
  if (!pornit(studentId)) throw eroare('Drumul „Gata pentru clasa pregătitoare” nu este pornit.');
  if (da) run("INSERT OR IGNORE INTO mici_gata_cp (student_id, fel, cheie, zi) VALUES (?, 'facut', ?, ?)", studentId, String(id), F.ziRo());
  else run("DELETE FROM mici_gata_cp WHERE student_id = ? AND fel = 'facut' AND cheie = ?", studentId, String(id));
  return stare(studentId);
}
/** Lista părintelui: exersam, stie sau null (șters, nebifat). */
function bifeaza(studentId, id, st) {
  if (!D.esteInLista(id)) throw eroare('Rândul nu există în listă.');
  if (st == null || st === '') run("DELETE FROM mici_gata_cp WHERE student_id = ? AND fel = 'stie' AND cheie = ?", studentId, String(id));
  else if (!Object.keys(D.STARI).includes(st)) throw eroare('Alegeți „Încă exersăm” sau „Știe deja”.');
  else {
    run(`INSERT INTO mici_gata_cp (student_id, fel, cheie, stare, zi) VALUES (?, 'stie', ?, ?, ?)
      ON CONFLICT (student_id, fel, cheie) DO UPDATE SET stare = excluded.stare, zi = excluded.zi`, studentId, String(id), st, F.ziRo());
  }
  return stare(studentId);
}

module.exports = { stare, pornit, porneste, facut, bifeaza };
