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

// Toate replicile care se aud, o singură dată fiecare: { cine, text }.
// cine: B = profesorul (mascota), CM = copilul (băiat), CF = copilul (fată).
export function replici(M) {
  const r = new Map();
  const adauga = (cine, t) => r.set(`${cine}|${pronunta(t)}`, { cine, text: pronunta(t) });
  for (const pas of M.PASI) {
    if (pas.q) {
      adauga('B', pas.q.rostit || pas.q.text);
      adauga('B', pas.q.bine);
      adauga('B', pas.q.rau);
    } else if (pas.c === 'C') for (const g of ['M', 'F']) adauga('C' + g, rostire(pas.t, g));
    else for (const g of ['M', 'F', 'P']) adauga('B', rostire(pas.t, g)); // P: profesorul vorbește clasei
  }
  for (const e of M.exercitii?.() || []) adauga('B', e.rostit || e.q);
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
