// Verifică un fișier de povești de noapte bună (public/js/noapte/c<clasa>-<nn>.js) și le socotește durata.
//   node scripts/noapte-verifica.mjs public/js/noapte/c2-03.js [...]
// Fără argumente: toate fișierele din public/js/noapte/. Iese cu cod 1 dacă ceva nu e bine.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RADACINA, 'public/js/noapte');
// cuvinte pe minut la citirea de noapte (vocea mai rară, pauze între pagini): ca la poveștile de la început
export const CUVINTE_MIN = 95;
// durata țintă (minute) și numărul de pagini, pe clase: de la 3–4 minute (CP) la 10–12 minute (clasa a IV-a)
export const TINTA = {
  0: { min: 3, max: 4, pagini: [8, 13] },
  1: { min: 4, max: 5.5, pagini: [10, 16] },
  2: { min: 5.5, max: 7, pagini: [13, 20] },
  3: { min: 7.5, max: 9.5, pagini: [16, 25] },
  4: { min: 10, max: 12, pagini: [21, 32] },
};
const FUNDALURI = ['noapte', 'padure', 'mare', 'nori', 'iarna', 'gradina'];
const INTERZISE = /(?<!\p{L})(sânge\p{L}*|sângera\p{L}*|moarte|moartea|mort|moartă|morți|morții|murit|murise|muri|moare|ucis\p{L}*|ucide\p{L}*|omorî\p{L}*|omoar\p{L}*|armă|arme|armele|pistol\p{L}*|pușc\p{L}*|cuțit\p{L}*|sabie|săbii|cadavr\p{L}*|schelet\p{L}*|fantom\p{L}*|monstr\p{L}*|război\p{L}*|bomb[ăe]|bombele|bombard\p{L}*|rănit\p{L}*|iad|drac\p{L}*)(?!\p{L})/iu;
const EMOJI = /\p{Extended_Pictographic}/u;

export const cuvinte = (t) => (String(t).match(/[\p{L}\p{N}-]+/gu) || []).length;
export const minuteDin = (pagini) => Math.max(1, Math.round(pagini.reduce((s, p) => s + cuvinte(p.text), 0) / CUVINTE_MIN));

async function citeste(f) {
  let src = await readFile(f, 'utf8');
  src = src.replace(/^export default /m, 'globalThis.__D = ');
  const ctx = {};
  vm.runInNewContext(src, ctx, { filename: f });
  return ctx.__D;
}

async function verifica(f) {
  const nume = path.basename(f, '.js');
  const m = nume.match(/^c(\d)-(\d{2})$/);
  const probleme = [];
  if (!m) return [`${nume}: numele trebuie să fie c<clasa>-<nn>.js`];
  const clasa = Number(m[1]);
  const T = TINTA[clasa];
  let lista;
  try {
    lista = await citeste(f);
  } catch (e) {
    return [`${nume}: nu se poate citi: ${e.message}`];
  }
  if (!Array.isArray(lista) || !lista.length) return [`${nume}: trebuie să fie „export default [ … ]” cu povești`];
  const iduri = new Set();
  const rezumat = [];
  for (const [i, p] of lista.entries()) {
    const unde = `${nume} #${i + 1} ${p?.id || ''}`;
    if (!p || typeof p !== 'object') {
      probleme.push(`${unde}: nu e un obiect`);
      continue;
    }
    if (!new RegExp(`^n${clasa}-\\d{3}$`).test(p.id || '')) probleme.push(`${unde}: id-ul trebuie să fie n${clasa}-NNN (ex. n${clasa}-017)`);
    if (iduri.has(p.id)) probleme.push(`${unde}: id repetat`);
    iduri.add(p.id);
    if (!p.titlu || typeof p.titlu !== 'string') probleme.push(`${unde}: lipsește titlul`);
    if (!p.icon || !EMOJI.test(p.icon)) probleme.push(`${unde}: icon trebuie să fie un emoji`);
    if (!FUNDALURI.includes(p.fundal)) probleme.push(`${unde}: fundal trebuie să fie unul din ${FUNDALURI.join(', ')}`);
    if (!Array.isArray(p.pagini)) {
      probleme.push(`${unde}: lipsesc paginile`);
      continue;
    }
    const [pmin, pmax] = T.pagini;
    if (p.pagini.length < pmin || p.pagini.length > pmax) probleme.push(`${unde}: ${p.pagini.length} pagini (trebuie ${pmin}–${pmax})`);
    for (const [j, g] of p.pagini.entries()) {
      const u = `${unde} pagina ${j + 1}`;
      if (!g?.scena || !EMOJI.test(g.scena)) probleme.push(`${u}: scena trebuie să aibă 1–4 emoji`);
      const t = String(g?.text || '');
      if (!t.trim()) probleme.push(`${u}: text gol`);
      if (EMOJI.test(t)) probleme.push(`${u}: textul nu are voie să aibă emoji`);
      if (/\d/.test(t)) probleme.push(`${u}: numerele se scriu în litere`);
      if (/[şţŞŢ]/.test(t + p.titlu)) probleme.push(`${u}: ș și ț cu virgulă, nu cu sedilă`);
      if (/"/.test(t)) probleme.push(`${u}: ghilimelele românești „…”, nu "…"`);
      const r = t.match(INTERZISE) || String(p.titlu).match(INTERZISE);
      if (r) probleme.push(`${u}: cuvânt nepotrivit pentru o poveste de noapte bună: „${r[0]}”`);
      if (cuvinte(t) > 95) probleme.push(`${u}: pagina e prea lungă (${cuvinte(t)} cuvinte, cel mult 95)`);
    }
    const nrc = p.pagini.reduce((s, g) => s + cuvinte(g?.text || ''), 0);
    const min = nrc / CUVINTE_MIN;
    if (min < T.min - 0.25 || min > T.max + 0.25) probleme.push(`${unde}: ${nrc} cuvinte ≈ ${min.toFixed(1)} minute (trebuie ${T.min}–${T.max} minute, adică ${Math.ceil(T.min * CUVINTE_MIN)}–${Math.floor(T.max * CUVINTE_MIN)} cuvinte)`);
    if (p.minute !== Math.max(1, Math.round(min))) probleme.push(`${unde}: „minute” trebuie să fie ${Math.max(1, Math.round(min))} (după numărul de cuvinte)`);
    rezumat.push(`${p.id} ${nrc} cuv ≈ ${min.toFixed(1)} min, ${p.pagini.length} pag · ${p.titlu}`);
  }
  if (!probleme.length) console.log(`✓ ${nume}: ${lista.length} povești\n  ${rezumat.join('\n  ')}`);
  return probleme;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let fisiere = process.argv.slice(2);
  if (!fisiere.length) fisiere = (await readdir(DOSAR)).filter((f) => /^c\d-\d{2}\.js$/.test(f)).map((f) => path.join(DOSAR, f));
  const toate = [];
  for (const f of fisiere) toate.push(...(await verifica(path.resolve(f))));
  if (toate.length) {
    console.log(`✗ ${toate.length} probleme:\n${toate.join('\n')}`);
    process.exit(1);
  }
}
