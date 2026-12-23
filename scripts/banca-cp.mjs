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
// lista lecțiilor CP pentru jocuri (alegerea „Lecția predată azi”): doar id, materie și titlu; întrebările vin din banca-cp.js
export const FISIER_LISTA = path.join(RADACINA, 'public', 'games', 'shared', 'lectii-cp.js');

/** De câte ori cerem exercițiile unei lecții (unele lecții le aleg la întâmplare). */
const TRAGERI = 6;

export async function construieste() {
  return (await construiesteTot()).banca;
}

export async function construiesteTot() {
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
  // în ordinea din pagina lecțiilor animate (ordinea predării), apoi alfabetic
  const { LISTA } = await import(pathToFileURL(path.join(DOSAR, 'index.mjs')).href);
  const loc = new Map(LISTA.map((id, i) => [id, i]));
  const ordonate = [...lectii].sort((a, b) => (loc.get(a.id) ?? 1e6) - (loc.get(b.id) ?? 1e6) || a.id.localeCompare(b.id));
  const lista = `/*
 * Clasa pregătitoare: lecțiile animate, în lista jocurilor de la tablă („Lecția predată azi”).
 * FIȘIER GENERAT de scripts/banca-cp.mjs — nu-l edita de mână.
 * Doar id, materie și titlu (ușor, pentru lista din lobby); întrebările vin din banca-cp.js, când jocul o are.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  if (!L || !L.adaugaCuId) return;
  const LECTII = [
${ordonate.map((l) => `    [${JSON.stringify(l.id)}, ${JSON.stringify(l.materie)}, ${JSON.stringify(l.titlu)}],`).join('\n')}
  ];
  for (const [id, subject, titlu] of LECTII) {
    L.adaugaCuId({
      id, grade: 0, subject, titlu, unitate: 'Lecțiile clasei pregătitoare',
      gen(rng) {
        const g = window.JOCURI_BANCA && window.JOCURI_BANCA.generatoare.find((x) => x.id === id);
        if (!g) throw new Error('Întrebările clasei pregătitoare nu s-au încărcat (banca-cp.js).');
        return g.generate(0, rng);
      },
    });
  }
})();
`;
  const date = lectii.map((l) => `  [${JSON.stringify(l.id)}, ${JSON.stringify(l.materie)}, ${JSON.stringify(l.titlu)}, [\n${l.ex.map((e) => `    ${JSON.stringify(e)},`).join('\n')}\n  ]],`).join('\n');
  const banca = `/*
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
  return { banca, lista };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { banca: text, lista } = await construiesteTot();
  if (process.argv.includes('--verifica')) {
    const acum = fs.existsSync(FISIER) ? fs.readFileSync(FISIER, 'utf8') : '';
    const acumLista = fs.existsSync(FISIER_LISTA) ? fs.readFileSync(FISIER_LISTA, 'utf8') : '';
    if (acum !== text || acumLista !== lista) {
      console.error('banca-cp.js / lectii-cp.js nu sunt la zi: rulează node scripts/banca-cp.mjs');
      process.exit(1);
    }
    console.log('banca-cp.js și lectii-cp.js sunt la zi.');
  } else {
    fs.writeFileSync(FISIER, text);
    fs.writeFileSync(FISIER_LISTA, lista);
    const n = (text.match(/^ {4}\[/gm) || []).length;
    console.log(`Am scris ${path.relative(RADACINA, FISIER)}: ${n} întrebări.`);
  }
}
