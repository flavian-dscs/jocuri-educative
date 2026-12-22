'use strict';
// Catalogul lecțiilor (aceleași fișiere ca în jocuri), citit o singură dată pe server:
// pentru fiecare lecție, clasa, materia, unitatea și titlul.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SHARED = path.join(__dirname, '../public/games/shared');
const FISIERE = ['lectii.js', 'lectii-matematica.js', 'lectii-romana.js', 'lectii-stiinte.js', 'lectii-istorie-geografie.js', 'lectii-alte-materii.js', 'lectii-extracurricular.js', 'lectii-stiai.js', 'lectii-stiai-0.js', 'lectii-stiai-1.js', 'lectii-stiai-2.js', 'lectii-stiai-3.js', 'lectii-stiai-4.js', 'plus-matematica.js', 'plus-romana.js', 'plus-limbi.js', 'plus-stiinte.js', 'plus-arte.js', 'plus-extra.js', 'banca-lectii.js'];
const INTREBARI = path.join(__dirname, '../public/intrebari');
// băncile mari de întrebări pe lecții (public/intrebari/<lecție>.json), citite de pe disc la prima nevoie
const banci = new Map();
function bancaDeLaDisc(id) {
  if (!/^[a-z0-9-]+$/.test(id)) return null;
  if (!banci.has(id)) {
    let d = null;
    try {
      d = JSON.parse(fs.readFileSync(path.join(INTREBARI, `${id}.json`), 'utf8'));
    } catch {}
    banci.set(id, d);
  }
  return banci.get(id);
}
let cache = null;

function catalog() {
  if (cache) return cache;
  const ctx = { console, setTimeout, clearTimeout };
  ctx.window = ctx;
  ctx.JOCURI_BANCA_LECTII_DISC = bancaDeLaDisc;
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
  cache = { lectii, unitati, nume: { ...L.nume }, L, stiai: ctx.STIAI?.lectii || {} };
  return cache;
}

/** Câteva exerciții generate din lecție (întrebarea și răspunsul corect), ca exemple. */
function exemple(lessonId, n = 6) {
  const C = catalog();
  const l = C.L.gaseste(lessonId);
  if (!l) return [];
  const out = [];
  const vazute = new Set();
  for (let k = 0; k < n * 4 && out.length < n; k++) {
    try {
      const ex = C.L.exercitiu(l);
      const intrebare = ex.potrivire ? `${ex.potrivire.enunt} ${ex.potrivire.perechi.map((p) => p[0]).join(', ')}` : `${ex.visual ? `${ex.visual} ` : ''}${ex.prompt}`;
      const raspuns = ex.potrivire ? ex.potrivire.perechi.map((p) => `${p[0]} = ${p[1]}`).join('; ') : ex.choices?.[ex.correctIndex];
      if (!raspuns || vazute.has(intrebare)) continue;
      vazute.add(intrebare);
      out.push({ intrebare: String(intrebare).replace(/\s+/g, ' ').trim(), raspuns: String(raspuns) });
    } catch {
      /* unele generatoare au nevoie de banca jocurilor; le sărim */
    }
  }
  return out;
}

module.exports = { catalog, exemple };
