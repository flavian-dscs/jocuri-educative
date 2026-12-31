'use strict';
// 📖 „Citesc cu voce tare” (pilot acasă, 6–10 ani; Flavian, 30.12.2026: „recunoașterea vocii la citire: da, începem acasă”).
// Copilul citește cu voce tare o carte din bibliotecă; recunoașterea vocii o face browserul / telefonul, iar ecranul
// luminează cuvintele citite (public/js/citire-voce.js, potrivirea în public/js/citire-voce-potrivire.mjs).
//
// CONFIDENȚIALITATEA (obligatoriu, vezi SARCINI.md):
// - nicio înregistrare: vocea copilului nu se înregistrează, nu se păstrează și nu ajunge la serverul nostru;
//   nici textul recunoscut nu se trimite. Aici ajung DOAR numerele: ziua, cartea, câte cuvinte, câte citite,
//   acuratețea, cuvintele pe minut, secundele;
// - fără acordul părintelui (pornit o dată din zona părintelui, cu explicația că recunoașterea o face serviciul
//   browserului / telefonului, care pe Android și în Chrome poate trimite sunetul la Google) nu se salvează nimic
//   și butonul nu apare la copil; părintele îl poate opri oricând și poate șterge rezultatele;
// - copilul nu vede numerele: doar steluțele și „Bravo”. Părintele vede săptămâna (cuvinte pe minut, acuratețea).
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const fs = require('node:fs');
const path = require('node:path');
const Pot = require('../public/js/citire-voce-potrivire.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS citire_voce_acord (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  activ      INTEGER NOT NULL DEFAULT 0,
  parent_id  INTEGER,                         -- părintele care a dat (sau a oprit) acordul
  text_acord INTEGER NOT NULL DEFAULT 1,      -- versiunea explicației arătate părintelui (TEXT_ACORD)
  pornit_la  TEXT,
  oprit_la   TEXT
);
CREATE TABLE IF NOT EXISTS citire_voce (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  text_id    TEXT NOT NULL,                   -- cartea (id din public/js/carti sau povesti-date.js)
  cuvinte    INTEGER NOT NULL,                -- câte cuvinte are ce a citit
  citite     INTEGER NOT NULL,                -- citite bine sau aproape, la prima citire
  aproape    INTEGER NOT NULL DEFAULT 0,      -- dintre ele, „aproape” (diacritice, o literă)
  acuratete  INTEGER NOT NULL,                -- 0–100
  cpm        INTEGER NOT NULL,                -- cuvinte citite pe minut
  secunde    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS citire_voce_copil ON citire_voce (student_id, zi);`);

/** Versiunea explicației din zona părintelui; se mărește când se schimbă textul (de ex. după avocat). */
const TEXT_ACORD = 1;
const PE_ZI = 40; // rezultate salvate pe zi (doar ca frână: o carte are 3–8 pagini, se salvează o dată la final)
const ZILE_PARINTE = 7;

const ziRo = () => require('./familie').ziRo();

// cărțile care există (id-urile din fișierele bibliotecii), citite o dată
let ID_URI = null;
function cartiCunoscute() {
  if (ID_URI) return ID_URI;
  const dir = path.join(__dirname, '..', 'public', 'js');
  const fisiere = [path.join(dir, 'povesti-date.js'), ...fs.readdirSync(path.join(dir, 'carti')).filter((f) => /^c\d-.+\.js$/.test(f)).map((f) => path.join(dir, 'carti', f))];
  ID_URI = new Set();
  for (const f of fisiere) for (const m of fs.readFileSync(f, 'utf8').matchAll(/\bid: '([a-z0-9-]{2,40})'/g)) ID_URI.add(m[1]);
  return ID_URI;
}

const activ = (studentId) => (one('SELECT activ FROM citire_voce_acord WHERE student_id = ?', studentId)?.activ ?? 0) === 1;

function acord(studentId) {
  const r = one('SELECT * FROM citire_voce_acord WHERE student_id = ?', studentId);
  return { activ: r?.activ === 1, pornit_la: r?.pornit_la || null, oprit_la: r?.oprit_la || null, text_acord: TEXT_ACORD };
}

/** Părintele pornește sau oprește (din zona părintelui). Pornirea cere bifa explicită că a citit explicația. */
function seteaza(s, parentId, b = {}) {
  const porneste = b.activ === true || b.activ === 1;
  if (porneste && b.am_citit !== true) throw new HttpError(400, 'Citiți explicația și bifați că sunteți de acord.');
  if (porneste)
    run(`INSERT INTO citire_voce_acord (student_id, activ, parent_id, text_acord, pornit_la, oprit_la) VALUES (?, 1, ?, ?, datetime('now'), NULL)
         ON CONFLICT (student_id) DO UPDATE SET activ = 1, parent_id = excluded.parent_id, text_acord = excluded.text_acord, pornit_la = excluded.pornit_la, oprit_la = NULL`, s.id, parentId, TEXT_ACORD);
  else
    run(`INSERT INTO citire_voce_acord (student_id, activ, parent_id, oprit_la) VALUES (?, 0, ?, datetime('now'))
         ON CONFLICT (student_id) DO UPDATE SET activ = 0, parent_id = excluded.parent_id, oprit_la = excluded.oprit_la`, s.id, parentId);
  return acord(s.id);
}

const intreg = (v, eticheta, min, max) => {
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) throw new HttpError(400, `Valoare greșită pentru „${eticheta}”.`);
  return n;
};

/** Copilul a terminat o carte: se păstrează doar numerele (nimic din voce, nici textul auzit). */
function salveaza(s, b = {}) {
  if (!activ(s.id)) throw new HttpError(403, 'Citirea cu voce tare nu e pornită de părinte.');
  const text_id = String(b.text_id || '');
  if (!cartiCunoscute().has(text_id)) throw new HttpError(400, 'Nu am găsit cartea.');
  const cuvinte = intreg(b.cuvinte, 'cuvinte', 1, Pot.LIMITE.cuvinte);
  const citite = intreg(b.citite, 'citite', 0, cuvinte);
  const aproape = intreg(b.aproape ?? 0, 'aproape', 0, citite);
  const secunde = intreg(b.secunde, 'secunde', 1, Pot.LIMITE.secunde);
  // acuratețea și cuvintele pe minut le socotim aici, din numere (nu le luăm de-a gata)
  const acur = Pot.acuratete(citite - aproape, aproape, cuvinte);
  const cpm = Math.min(Pot.LIMITE.cpm, Pot.cuvintePeMinut(citite, secunde));
  const zi = ziRo();
  if ((one('SELECT COUNT(*) AS n FROM citire_voce WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0) >= PE_ZI)
    throw new HttpError(429, 'Ai citit foarte mult azi! Mâine mai citim.');
  run('INSERT INTO citire_voce (student_id, zi, text_id, cuvinte, citite, aproape, acuratete, cpm, secunde) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', s.id, zi, text_id, cuvinte, citite, aproape, acur, cpm, secunde);
  return { ok: true, stele: Pot.stele(acur), tot: citite === cuvinte };
}

const ziInainte = (zi, n) => {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
};

/** Pentru părinte: acordul, ultimele 7 zile (pe zi: cărți, cuvinte pe minut și acuratețea medii) și ultimele citiri. */
function pentruParinte(s) {
  const azi = ziRo();
  const de = ziInainte(azi, ZILE_PARINTE - 1);
  const randuri = all('SELECT zi, COUNT(*) AS carti, ROUND(AVG(cpm)) AS cpm, ROUND(AVG(acuratete)) AS acuratete, SUM(cuvinte) AS cuvinte FROM citire_voce WHERE student_id = ? AND zi >= ? GROUP BY zi', s.id, de);
  const pe = new Map(randuri.map((r) => [r.zi, r]));
  const zile = Array.from({ length: ZILE_PARINTE }, (_, k) => {
    const zi = ziInainte(azi, ZILE_PARINTE - 1 - k);
    const r = pe.get(zi);
    return { zi, carti: r?.carti || 0, cpm: r ? Number(r.cpm) : null, acuratete: r ? Number(r.acuratete) : null, cuvinte: r?.cuvinte || 0 };
  });
  const ultimele = all('SELECT zi, text_id, cuvinte, citite, acuratete, cpm, secunde FROM citire_voce WHERE student_id = ? ORDER BY id DESC LIMIT 10', s.id);
  const total = one('SELECT COUNT(*) AS n FROM citire_voce WHERE student_id = ?', s.id)?.n || 0;
  return { acord: acord(s.id), zile, ultimele, total };
}

/** Părintele șterge toate rezultatele copilului. */
function sterge(s) {
  const n = Number(run('DELETE FROM citire_voce WHERE student_id = ?', s.id).changes || 0);
  return { ok: true, sterse: n };
}

module.exports = { activ, acord, seteaza, salveaza, pentruParinte, sterge, cartiCunoscute, TEXT_ACORD, PE_ZI };
