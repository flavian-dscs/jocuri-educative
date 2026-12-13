'use strict';
// Catalogul lecțiilor (aceleași fișiere ca în jocuri), citit o singură dată pe server:
// pentru fiecare lecție, clasa, materia, unitatea și titlul.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SHARED = path.join(__dirname, '../public/games/shared');
const FISIERE = ['lectii.js', 'lectii-matematica.js', 'lectii-romana.js', 'lectii-stiinte.js', 'lectii-istorie-geografie.js', 'lectii-alte-materii.js', 'lectii-extracurricular.js'];
let cache = null;

function catalog() {
  if (cache) return cache;
  const ctx = { console, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of FISIERE) vm.runInContext(fs.readFileSync(path.join(SHARED, f), 'utf8'), ctx, { filename: f });
  const L = ctx.JOCURI_LECTII;
  const lectii = new Map();
  const unitati = new Map(); // cheie unitate → [id lecții]
  for (const l of L.lectii) {
    const unitate = `${l.grade}|${l.subject}|${l.unitate}`;
    lectii.set(l.id, { id: l.id, grade: l.grade, subject: l.subject, materie: L.nume[l.subject] || l.subject, unitate: l.unitate, titlu: l.titlu, cheieUnitate: unitate });
    if (!unitati.has(unitate)) unitati.set(unitate, []);
    unitati.get(unitate).push(l.id);
  }
  cache = { lectii, unitati, nume: { ...L.nume } };
  return cache;
}

module.exports = { catalog };
