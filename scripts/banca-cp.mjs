#!/usr/bin/env node
/*
 * Construiește public/games/shared/banca-cp.js: întrebările de clasa pregătitoare pentru jocurile
 * de la tablă, luate din exercițiile lecțiilor animate CP (public/js/lectii-animate/cp-*.mjs).
 * Așa, ce exersează copiii după lecție e exact ce apare și în joc.
 *
 *   node scripts/banca-cp.mjs          scrie fișierul
 *   node scripts/banca-cp.mjs --verifica   iese cu cod 1 dacă fișierul nu mai e la zi
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RADACINA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RADACINA, 'public', 'js', 'lectii-animate');
export const FISIER = path.join(RADACINA, 'public', 'games', 'shared', 'banca-cp.js');

/** De câte ori cerem exercițiile unei lecții (unele lecții le aleg la întâmplare). */
const TRAGERI = 6;

export async function construieste() {
  const lectii = [];
  for (const f of fs.readdirSync(DOSAR).filter((x) => /^cp-.*\.mjs$/.test(x)).sort()) {
    const m = await import(pathToFileURL(path.join(DOSAR, f)).href);
    const L = m.LECTIE;
    if (L?.clasa !== 0 || typeof m.exercitii !== 'function') continue;
    const vazute = new Set();
    const ex = [];
    for (let t = 0; t < TRAGERI; t++) {
      for (const e of m.exercitii() || []) {
        if (e.sunet || !e.q) continue; // cele cu sunete înregistrate rămân în lecție
        const variante = [...new Set((e.var || []).map(String))];
        const corect = String(e.corect);
        if (variante.length < 2 || variante.length > 4 || !variante.includes(corect)) continue;
        const cheie = `${e.q}|${corect}|${[...variante].sort().join('|')}`;
        if (vazute.has(cheie)) continue;
        vazute.add(cheie);
        ex.push([String(e.q), corect, variante.filter((v) => v !== corect), e.ajutor ? String(e.ajutor) : '']);
      }
    }
    if (ex.length) lectii.push({ id: L.id, titlu: L.titlu, materie: L.materie, ex });
  }
  const date = lectii.map((l) => `  [${JSON.stringify(l.id)}, ${JSON.stringify(l.materie)}, ${JSON.stringify(l.titlu)}, [\n${l.ex.map((e) => `    ${JSON.stringify(e)},`).join('\n')}\n  ]],`).join('\n');
  return `/*
 * Clasa pregătitoare: întrebările jocurilor de la tablă, din exercițiile lecțiilor animate CP.
 * FIȘIER GENERAT de scripts/banca-cp.mjs — nu-l edita de mână; schimbă lecția și rulează scriptul.
 * Fiecare lecție: [id, materie, titlu, [[întrebare, corect, [greșite], ajutor], …]].
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  if (!B) return;
  const { pick, ex, gen } = B.u;
  const LECTII = [
${date}
  ];
  for (const [id, materie, titlu, lista] of LECTII) {
    gen(id, materie, titlu, [0], (rng) => {
      // banca mare a lecției (public/intrebari/), când e adusă: mai des decât cele câteva întrebări de aici
      const BL = window.JOCURI_BANCA_LECTII;
      const mare = BL && rng() < 0.6 ? BL.exercitiu(id, null, rng, materie, titlu) : null;
      if (mare) return mare;
      const [q, corect, gresite, ajutor] = pick(rng, lista);
      return ex(materie, titlu, q, corect, gresite, rng, ajutor ? { explicatie: ajutor } : {});
    });
  }
})();
`;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const text = await construieste();
  if (process.argv.includes('--verifica')) {
    const acum = fs.existsSync(FISIER) ? fs.readFileSync(FISIER, 'utf8') : '';
    if (acum !== text) {
      console.error('banca-cp.js nu e la zi: rulează node scripts/banca-cp.mjs');
      process.exit(1);
    }
    console.log('banca-cp.js e la zi.');
  } else {
    fs.writeFileSync(FISIER, text);
    const n = (text.match(/^ {4}\[/gm) || []).length;
    console.log(`Am scris ${path.relative(RADACINA, FISIER)}: ${n} întrebări.`);
  }
}
