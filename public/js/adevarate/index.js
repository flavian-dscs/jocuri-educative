// 🇷🇴 Povești adevărate: istoria, geografia și natura României, spuse ca povești (nu ca lecții), de ascultat acasă.
// Câte 10 pe fiecare temă, câte 2 pentru fiecare clasă (CP … a IV-a). Totul e adevărat: fapte verificate, fără nimic
// inventat (unde e doar o legendă sau o tradiție, povestea o numește așa). Fără sânge și fără moarte, și la bătălii.
// Formatul din fișiere: { id, t: titlu, i: icon, clasa, p: [[scena, text], …], q: [[întrebare, corect, 'greșit|greșit|greșit', pagina], …], fapt }
// Scena: vezi scene.js („@munte 🐑> ☀️^”).
export const MATERII = [
  { id: 'istorie', nume: 'Istoria noastră', ic: '🏛️', desc: 'Dacii, romanii și cum s-a născut poporul român' },
  { id: 'geografie', nume: 'Munți, ape și câmpii', ic: '⛰️', desc: 'Carpații, Dunărea, Delta, Marea Neagră' },
  { id: 'agricultura', nume: 'Câmpul și ograda', ic: '🌾', desc: 'Grâul, porumbul, albinele, oile și pământul' },
  { id: 'paduri', nume: 'Pădurile României', ic: '🌲', desc: 'Fagi, brazi, stejari și codrii bătrâni' },
  { id: 'fauna', nume: 'Animalele României', ic: '🐻', desc: 'Urși, capre negre, pelicani, zimbri' },
  { id: 'plante', nume: 'Plantele României', ic: '🌼', desc: 'Ghiocei, flori de colț, narcise, tei' },
];

const cache = new Map();
/** Poveștile unei teme, cu forma cititorului de povești (pagini, întrebări). */
export async function povestiMaterie(materie) {
  if (cache.has(materie)) return cache.get(materie);
  const brute = await import(`./${materie}.js`).then((m) => m.default).catch(() => []);
  const lista = brute.map((x) => ({
    id: x.id, titlu: x.t, icon: x.i, clasa: x.clasa, materie, fapt: x.fapt, adevarata: true,
    pagini: x.p.map(([scena, text]) => ({ scena, text })),
    intrebari: x.q,
  }));
  cache.set(materie, lista);
  return lista;
}
/** Toate poveștile adevărate (toate temele), ordonate pe clase. */
export async function toatePovestileAdevarate() {
  const loturi = await Promise.all(MATERII.map((m) => povestiMaterie(m.id)));
  return loturi.flat();
}
