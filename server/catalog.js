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
  const P = programa();
  // lecțiile din programă (drumul de acasă I–IV) se joacă din banca lor mare; motorul le găsește după id
  L.inregistreaza([...P.lectii.values()].map((l) => ({ id: l.id, grade: l.grade, subject: l.subject, unitate: l.unitate, titlu: l.titlu })));
  cache = {
    lectii,
    unitati,
    nume: { ...L.nume },
    L,
    stiai: ctx.STIAI?.lectii || {},
    programa: P,
    /** O lecție din catalog sau din programă (drumul de acasă). */
    lectie: (id) => lectii.get(id) || P.lectii.get(id) || null,
    /** Lecțiile unei unități (din catalog sau din programă), după cheia ei. */
    unitate: (k) => unitati.get(k) || P.unitati.get(k) || null,
  };
  return cache;
}

// ---------- programa claselor I–IV (drumul de acasă) ----------
// Materiile din trunchiul comun, fără educație fizică și „Joc și mișcare”, în ordinea: română, matematică, restul.
const PROGRAME = path.join(__dirname, '../curriculum/programe');
const FARA = new Set(['educatie-fizica', 'joc-miscare']);
const ORDINE_PROGRAMA = ['romana', 'matematica', 'stiinte', 'istorie', 'geografie', 'civica', 'limba-moderna', 'dezvoltare', 'arte', 'muzica'];
let prog = null;
function programa() {
  if (prog) return prog;
  const ix = bancaDeLaDisc('index') || { lectii: {} };
  const materii = new Map(); // clasa → [{ subject, nume, unitati: [{ titlu, lectii: [id] }] }]
  const lectii = new Map();
  const unitati = new Map();
  const fisiere = fs.readdirSync(PROGRAME).filter((f) => /^[1-4]-.*\.json$/.test(f));
  const toate = fisiere.map((f) => JSON.parse(fs.readFileSync(path.join(PROGRAME, f), 'utf8'))).filter((p) => p.tip === 'trunchi comun' && !FARA.has(p.materie));
  toate.sort((a, b) => a.clasa - b.clasa || (ORDINE_PROGRAMA.indexOf(a.materie) + 1 || 99) - (ORDINE_PROGRAMA.indexOf(b.materie) + 1 || 99));
  for (const p of toate) {
    const grade = Number(p.clasa);
    const prima = p.unitati.flatMap((u) => u.lectii)[0];
    // materia ca în jocuri (limba modernă: engleză / franceză), din banca de întrebări
    const subject = (prima && ix.lectii[prima.id]?.[1]) || p.materie;
    const m = { subject, nume: p.disciplina, unitati: [] };
    for (const u of p.unitati) {
      const cheieUnitate = `${grade}|${subject}|${u.titlu}`;
      const ids = [];
      for (const l of u.lectii) {
        if (lectii.has(l.id)) continue;
        lectii.set(l.id, { id: l.id, grade, subject, materie: p.disciplina, unitate: u.titlu, titlu: l.titlu, cheieUnitate, programa: true });
        ids.push(l.id);
      }
      if (!ids.length) continue;
      unitati.set(cheieUnitate, ids);
      m.unitati.push({ titlu: u.titlu, lectii: ids });
    }
    if (m.unitati.length) (materii.get(grade) || materii.set(grade, []).get(grade)).push(m);
  }
  // legăturile: lecția veche din catalog → lecțiile din programă (pentru progresul de dinainte)
  // (index.json, plus legăturile puse de mână în server/drum-legaturi.json pentru lecțiile vechi fără bancă)
  const deMana = JSON.parse(fs.readFileSync(path.join(__dirname, 'drum-legaturi.json'), 'utf8')).leg;
  const leg = new Map(Object.entries({ ...(ix.leg || {}), ...deMana }).map(([k, v]) => [k, v.filter((id) => lectii.has(id) && id !== k)]).filter(([, v]) => v.length));
  prog = { materii, lectii, unitati, leg };
  return prog;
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

module.exports = { catalog, exemple, programa };
