// Ce au în comun toate lecțiile animate: vocile, textul rostit și lista replicilor.
// Fiecare lecție e un fișier în acest dosar, cu:
//   LECTIE    = { id, titlu, icon, clasa, materie, mascota, catalog, joc }
//   CAPITOLE  = numele capitolelor (pentru butoanele de jos)
//   PASI      = dialogul, pas cu pas: { c: 'B' (profesorul) | 'C' (copilul), t: text, poza, s: starea tablei, q: întrebare }
//   exercitii() → [{ q, rostit?, var, corect, ajutor }] – exercițiile de după lecție
//   TABLA     = 'mere10' doar la lecția cu cutia de 10 (desen special); altfel tabla e cea generală.
// Lista lecțiilor e în index.mjs. Vocile se generează cu scripts/voci-lectie.mjs.

// Vocile ElevenLabs ale mascotelor (profesorii) și ale copilului.
export const VOCI_MASCOTE = {
  kooli: 'ANRS3e9rxJEXUpOhaPDb', // Andrei, tânăr
  cifo: 'am5XuPVtut7uKJQKMja2', // Mike L
  bipo: 'gbLy9ep70G3JW53cTzFC', // Corina Ioana
  feni: 'gCte8DU5EgI3W1KcuLSA', // Mikidutza
  labo: 'b4bnZ9y3ZRH0myLzE2B5', // Robert Mihai
  clepsi: '2V7k6GOisfFlHlBdz8ec', // Leon Ciobanu
  globi: 'Q1khAM9K4Mi6p5TK0ueC', // Liviu Mihai
  noti: 'GRHbHyXbUO8nF4YexVTa', // Anca
  penso: 'RjgBjNgGkuZd49zyCxIq', // Corina Capuccina
  semi: 'kZXTQfulCLOSFsxuZQHx', // Gabriela
  banu: 'h3aQ5g69oxB0wpernpfx', // Ciprian Pop
  frunzi: 'znn3xedzq0kO6JXbSRB6', // Ioana
  iepu: 'X6vOWkVPB3AcILSfttxa', // Mira (veselă)
  pioni: 'S98OhkhaxeAKHEbhoLi7', // Andrei (matur)
  scutu: '8nBBDfYxYXmDNaqTCxPH', // Șerban Popescu
  bali: 'uRxQlQMA1BPSSdj5gXIK', // Cristina Amza
  inimi: '3z9q8Y7plHbvhDZehEII', // Antonia
  trusi: '3HlY0mcOyFbkSbYQHDGZ', // Maria (calmă)
  bufi: '9nKRcmsd1bEJbszIZ2HO', // Vasile Poenaru
  hori: 'xG4i052SgPq8z1xDiWBg', // Maria (caldă și clară); Mira e vocea fetiței din lecții
};
export const VOCE_BAIAT = 'mi9VH6tUBXzOLS3T4Zhl'; // Dede
export const VOCE_FATA = 'HIWBd2mSw96eGLhUFLqm'; // Mira

// Ce se aude (poate diferi de ce scrie în balon): numele copilului nu e înregistrat,
// așa că vocea spune „prietene/prietenă”, iar balonul arată numele.
// gen: M / F (un copil, acasă) sau P (toată clasa, în Modul Predare: „copii”, la plural).
export function rostire(t, gen) {
  if (gen === 'P')
    return t
      .replaceAll('încearcă tu', 'încercați voi')
      .replaceAll('{nume}', 'copii')
      .replaceAll('{singur}', 'singuri')
      .replaceAll('{pregatit}', 'pregătiți')
      .replaceAll('{atent}', 'atenți')
      .replaceAll('{curios}', 'curioși');
  const f = gen === 'F';
  return t
    .replaceAll('{nume}', f ? 'prietenă' : 'prietene')
    .replaceAll('{singur}', f ? 'singură' : 'singur')
    .replaceAll('{pregatit}', f ? 'pregătită' : 'pregătit')
    .replaceAll('{atent}', f ? 'atentă' : 'atent')
    .replaceAll('{curios}', f ? 'curioasă' : 'curios');
}
// Ce scrie în balon: numele adevărat al copilului.
export function textAfisat(t, copil) {
  return rostire(t.replaceAll('{nume}', copil.nume || (copil.gen === 'F' ? 'prietenă' : 'prietene')), copil.gen);
}
export const pronunta = (t) =>
  String(t).replace(/\s*\+\s*/g, ' plus ').replace(/\s*=\s*/g, ' egal ').replace(/\b112\b/g, 'unu-unu-doi').replace(/\s+/g, ' ').trim();

// Variantele de răspuns le citește și profesorul (pentru cei mici, care nu citesc încă), una câte una.
// Numerele le scriem în cuvinte („Doi.”): o cifră singură, vocea o citea greșit („Dub”, „Foarte”).
const UNITATI = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const SPRE = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
const ZECI = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
export function inCuvinte(n, fem = false) {
  if (n < 10) return fem && n === 2 ? 'două' : fem && n === 1 ? 'o' : UNITATI[n];
  if (n < 20) return fem && n === 12 ? 'douăsprezece' : SPRE[n - 10];
  if (n < 100) return ZECI[Math.floor(n / 10)] + (n % 10 ? ` și ${fem && n % 10 === 2 ? 'două' : fem && n % 10 === 1 ? 'una' : UNITATI[n % 10]}` : '');
  if (n < 1000) {
    const s = Math.floor(n / 100);
    return (s === 1 ? 'o sută' : `${inCuvinte(s, true)} sute`) + (n % 100 ? ` ${inCuvinte(n % 100, fem)}` : '');
  }
  const m = Math.floor(n / 1000), d = m % 100;
  return (m === 1 ? 'o mie' : `${inCuvinte(m, true)} ${m >= 20 && (d === 0 || d >= 20) ? 'de ' : ''}mii`) + (n % 1000 ? ` ${inCuvinte(n % 1000, fem)}` : '');
}
const numarCuvinte = (x) => {
  const [i, z] = x.split(',');
  const n = Number(i);
  if (!(n <= 999999)) return x;
  return inCuvinte(n) + (z ? ` virgulă ${z.length > 2 ? [...z].map((c) => UNITATI[c]).join(' ') : inCuvinte(Number(z))}` : '');
};
const UNITATI_MASURA = { mm: ['milimetru', 'milimetri'], cm: ['centimetru', 'centimetri'], dm: ['decimetru', 'decimetri'], m: ['metru', 'metri'], km: ['kilometru', 'kilometri'], g: ['gram', 'grame', 1], kg: ['kilogram', 'kilograme', 1], l: ['litru', 'litri'], ml: ['mililitru', 'mililitri'] };
const FARA_EMOJI = /\p{Extended_Pictographic}|\uFE0F|\u200D/gu;
/** Cum se spune o variantă de răspuns („5” → „Cinci.”, „masă” → „masă.”); '' dacă nu are ce citi (doar emoji). */
const SEMN_SINGUR = { '<': 'Semnul mai mic', '>': 'Semnul mai mare', '=': 'Semnul: egal', '+': 'Semnul plus', '-': 'Semnul minus', '−': 'Semnul minus', '×': 'Semnul ori', ':': 'Semnul împărțit' };
export function variantaRostita(v) {
  const singur = SEMN_SINGUR[String(v).trim()];
  if (singur) return `${singur}.`;
  let t = pronunta(String(v).replace(FARA_EMOJI, ' '))
    .replace(/(\d)\s*[×·]\s*(?=\d)/g, '$1 ori ')
    .replace(/(\d)(?:\s+:\s+|\s*÷\s*)(?=\d)/g, '$1 împărțit la ')
    .replace(/\s*=\s*/g, ' egal ')
    .replace(/\s*([<>])\s*/g, (_, x) => (x === '<' ? ' mai mic decât ' : ' mai mare decât ')).replace(/\s+/g, ' ').trim();
  if (!/[\p{L}\p{N}]/u.test(t)) return '';
  // unitățile de măsură și ora: le spunem noi (normalizarea vocii le citea englezește: „seven centimeters”)
  t = t.replace(/(\d+)\s*(cm|mm|dm|km|kg|m|g|l|ml)(?![\p{L}])/gu, (_, n, u) => {
    const [unu, multe, neutru] = UNITATI_MASURA[u];
    const x = Number(n);
    return x === 1 ? `un ${unu}` : `${inCuvinte(x, !!neutru)} ${x >= 20 && (x % 100 === 0 || x % 100 >= 20) ? 'de ' : ''}${multe}`;
  }).replace(/\b(ora) (\d{1,2})\b/gi, (_, o, n) => `${o} ${Number(n) === 1 ? 'unu' : inCuvinte(Number(n), true)}`);
  if (/\d/.test(t) && /^(?:[\d,.\s?-]|plus|minus|ori|împărțit|la|egal|mai|mic|mare|decât|și|sau)*$/iu.test(t)) {
    t = t.replace(/(\d)\.(?=\d{3}\b)/g, '$1').replace(/(\d)\s*-\s*(?=\d)/g, '$1 minus ').replace(/\d+(?:,\d+)?/g, numarCuvinte).replace(/\s+/g, ' ').trim();
    t = t[0].toUpperCase() + t.slice(1);
  }
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

// Toate replicile care se aud, o singură dată fiecare: { cine, text }.
// cine: B = profesorul (mascota), CM = copilul (băiat), CF = copilul (fată).
export function replici(M) {
  const r = new Map();
  const adauga = (cine, t) => r.set(`${cine}|${pronunta(t)}`, { cine, text: pronunta(t) });
  for (const pas of M.PASI) {
    if (pas.q) {
      adauga('B', pas.q.rostit || pas.q.text);
      for (const v of pas.q.var) if (variantaRostita(v)) adauga('B', variantaRostita(v));
      adauga('B', pas.q.bine);
      adauga('B', pas.q.rau);
    } else if (pas.c === 'C') for (const g of ['M', 'F']) adauga('C' + g, rostire(pas.t, g));
    else for (const g of ['M', 'F', 'P']) adauga('B', rostire(pas.t, g)); // P: profesorul vorbește clasei
  }
  for (const e of M.exercitii?.() || []) {
    adauga('B', e.rostit || e.q);
    for (const v of e.var) if (variantaRostita(v)) adauga('B', variantaRostita(v));
  }
  return [...r.values()];
}

// ---------- unelte pentru tablă (lățimea utilă: 624 × 404 px; x, y = centrul obiectului) ----------
// Un rând de obiecte, așezate la distanțe egale: [cheie, emoji, eticheta].
export function rand(items, y = 110, alt = {}) {
  return items.map(([k, e, l], i) => ({ k, e, l, x: Math.round((624 * (i + 1)) / (items.length + 1)), y, ...alt }));
}
// Un rând de cartonașe cu text: [cheie, text].
export function randCuv(items, y = 110, alt = {}) {
  return items.map(([k, w], i) => ({ k, w, box: true, m: 30, x: Math.round((624 * (i + 1)) / (items.length + 1)), y, ...alt }));
}
// O coloană de cartonașe cu text (pentru pași sau propoziții mai lungi), începând de la y, la distanța dy.
export function coloanaCuv(items, y = 200, alt = {}, dy = 60, x = 312) {
  return items.map(([k, w], i) => ({ k, w, box: true, m: 26, x, y: y + i * dy, ...alt }));
}
// Aceeași listă, cu unele obiecte schimbate (de exemplu luminate sau mutate).
export const cu = (lista, chei, props) => lista.map((o) => ([].concat(chei).includes(o.k) ? { ...o, ...props } : o));
// O bancnotă (1 leu verde, 5 lei mov, 10 lei roșie), desenată ca un cartonaș colorat.
const CULOARE_BANCNOTA = { 1: '#bbf7d0', 5: '#ddd6fe', 10: '#fecdd3' };
export const nota = (k, v, x, y, m = 26) => ({ k, w: `${v} ${v === 1 ? 'LEU' : 'LEI'}`, box: true, bg: CULOARE_BANCNOTA[v], m, x, y });
// Finalul obișnuit al unei lecții.
export const FINAL = { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' };
