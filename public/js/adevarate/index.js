// 🇷🇴 Povești adevărate: istoria, geografia și natura României, spuse ca povești (nu ca lecții), de ascultat acasă.
// Câte 10 pe fiecare temă, câte 2 pentru fiecare clasă (CP … a IV-a). Totul e adevărat: fapte verificate, fără nimic
// inventat (unde e doar o legendă sau o tradiție, povestea o numește așa). Fără sânge și fără moarte, și la bătălii.
// Temele cronologice (istorie, lume) au și an: „1475” / „acum 40.000 de ani” (eticheta) și ord: anul ca număr (î.Hr. negativ).
// Formatul din fișiere: { id, t: titlu, i: icon, clasa, an?, ord?, p: [[scena, text], …], q: [[întrebare, corect, 'greșit|greșit|greșit', pagina], …], fapt }
// Scena: vezi scene.js („@munte 🐑> ☀️^”).
export const MATERII = [
  { id: 'istorie', nume: 'Istoria românilor', ic: '🏛️', desc: 'De la primii oameni și daci până azi, în ordinea timpului', fisiere: ['istorie', 'istorie-2', 'istorie-3'], cronologic: true },
  { id: 'geografie', nume: 'Munți, ape și câmpii', ic: '⛰️', desc: 'Carpații, Dunărea, Delta, Marea Neagră' },
  { id: 'agricultura', nume: 'Câmpul și ograda', ic: '🌾', desc: 'Grâul, porumbul, albinele, oile și pământul' },
  { id: 'paduri', nume: 'Pădurile României', ic: '🌲', desc: 'Fagi, brazi, stejari și codrii bătrâni' },
  { id: 'fauna', nume: 'Animalele României', ic: '🐻', desc: 'Urși, capre negre, pelicani, zimbri' },
  { id: 'plante', nume: 'Plantele României', ic: '🌼', desc: 'Ghiocei, flori de colț, narcise, tei' },
  { id: 'lume', nume: 'Istoria lumii', ic: '🌍', desc: 'Piramide, imperii, descoperiri, războaie și pace', fisiere: ['lume-1', 'lume-2'], cronologic: true },
  { id: 'credinte', nume: 'Biblia și credințele lumii', ic: '📖', desc: 'Povești din Biblie și sărbătorile oamenilor de pe tot Pământul', fisiere: ['credinte'] },
  { id: 'cum', nume: 'Cum funcționează?', ic: '⚙️', desc: 'Curcubeul, avionul, frâna, becul, vulcanul', fisiere: ['cum'] },
];

const cache = new Map();
/** Poveștile unei teme, cu forma cititorului de povești (pagini, întrebări). */
export async function povestiMaterie(materie) {
  if (cache.has(materie)) return cache.get(materie);
  const m = MATERII.find((x) => x.id === materie);
  const loturi = await Promise.all((m?.fisiere || [materie]).map((f) => import(`./${f}.js`).then((x) => x.default).catch(() => [])));
  const brute = loturi.flat();
  if (m?.cronologic) brute.sort((a, b) => (a.ord ?? 0) - (b.ord ?? 0));
  const lista = brute.map((x) => ({
    id: x.id, titlu: x.t, icon: x.i, clasa: x.clasa, materie, fapt: x.fapt, adevarata: true, an: x.an, ord: x.ord,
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
