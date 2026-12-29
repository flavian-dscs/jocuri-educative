// 🌉 „Azi la grădiniță” (Acasă 3–6 ani): ce activități de acasă se potrivesc temei de azi a grupei.
// De la grădiniță vin doar tema săptămânii (id, emoji, titlu) și ziua (1–5; null în weekend): server/azi-la-gradinita.js.
// Ideea zilei (textul pentru părinte și jocul cu 2–3 imagini) e cea din „📚 Împreună”, aceeași ca la grădiniță
// (continut/ideea-zilei-*.mjs); aici se încarcă doar fișierul săptămânii de azi.
// Fiecare săptămână are 1–2 activități din ce există deja: căsuțele (📖 🧩 🔢 🐾 🎨 🧱) și jocurile din 🎪 Joacă.

/** În ce fișier e fiecare săptămână (continut/ideea-zilei-<n>.mjs). */
export const FISIER_SAPTAMANA = {
  'corpul-meu': 1, familia: 1, toamna: 1, apa: 1,
  ferma: 2, padurea: 2, iarna: 2, meserii: 2,
  primavara: 3, plantele: 3, gazele: 3, transport: 3, cerul: 3,
  'la-gradinita': 4, emotiile: 4, bunatatea: 4, casa: 4,
  hrana: 5, hainele: 5, cresc: 5, vremea: 5,
  petrecerea: 6, povestile: 6, muzica: 6, culorile: 6,
  timpul: 7, constructii: 7, teatrul: 7, exploratori: 7,
  strada: 8, 'oameni-munca': 8, natura: 8, 'animale-departe': 8,
  sportul: 9, 'ce-vreau-sa-fiu': 9, scoala: 9,
};

/** Ce se deschide de pe ecranul „Azi la grădiniță”: o căsuță (și, la 🎪 / 🧱, jocul sau modul din ea). */
export const ACTIVITATI = {
  povesti: { casuta: 'povesti', ic: '📖', eticheta: 'Povești' },
  gandesc: { casuta: 'gandesc', ic: '🧩', eticheta: 'Gândesc' },
  numaram: { casuta: 'numaram', ic: '🔢', eticheta: 'Numărăm' },
  animale: { casuta: 'animale', ic: '🐾', eticheta: 'Animale' },
  colorez: { casuta: 'colorez', ic: '🎨', eticheta: 'Colorăm' },
  construiesc: { casuta: 'atelier', deschide: 'liber', ic: '🧱', eticheta: 'Construiesc liber' },
  faCaMine: { casuta: 'atelier', deschide: 'model', ic: '👀', eticheta: 'Fă ca mine' },
  puzzle: { casuta: 'joaca', deschide: 'puzzle', ic: '🧩', eticheta: 'Puzzle-ul care sună' },
  umbra: { casuta: 'joaca', deschide: 'umbra', ic: '🌑', eticheta: 'Umbra cui e?' },
  perechi: { casuta: 'joaca', deschide: 'perechi', ic: '🃏', eticheta: 'Perechi cu sunet' },
  orchestra: { casuta: 'joaca', deschide: 'orchestra', ic: '🥁', eticheta: 'Orchestra' },
  miscare: { casuta: 'joaca', deschide: 'miscare', ic: '🐸', eticheta: 'Mișcă-te ca…' },
  statui: { casuta: 'joaca', deschide: 'statui', ic: '🗿', eticheta: 'Statuile' },
  misiuni: { casuta: 'joaca', deschide: 'misiuni', ic: '🔍', eticheta: 'Misiuni prin casă' },
};

/** Pe fiecare săptămână tematică, 1–2 activități de acasă pe aceeași temă (în ordinea în care apar). */
export const PE_TEMA = {
  'corpul-meu': ['miscare', 'gandesc'], familia: ['construiesc', 'povesti'], toamna: ['colorez', 'misiuni'], apa: ['misiuni', 'colorez'],
  ferma: ['animale', 'perechi'], padurea: ['animale', 'puzzle'], iarna: ['statui', 'colorez'], meserii: ['faCaMine', 'misiuni'],
  primavara: ['colorez', 'puzzle'], plantele: ['colorez', 'numaram'], gazele: ['miscare', 'animale'], transport: ['faCaMine', 'puzzle'],
  cerul: ['umbra', 'povesti'], 'la-gradinita': ['perechi', 'povesti'], emotiile: ['gandesc', 'statui'], bunatatea: ['povesti', 'misiuni'],
  casa: ['faCaMine', 'misiuni'], hrana: ['gandesc', 'misiuni'], hainele: ['misiuni', 'colorez'], cresc: ['numaram', 'miscare'],
  vremea: ['colorez', 'umbra'], petrecerea: ['orchestra', 'statui'], povestile: ['povesti', 'puzzle'], muzica: ['orchestra', 'statui'],
  culorile: ['colorez', 'misiuni'], timpul: ['numaram', 'gandesc'], constructii: ['faCaMine', 'construiesc'], teatrul: ['miscare', 'povesti'],
  exploratori: ['umbra', 'misiuni'], strada: ['faCaMine', 'gandesc'], 'oameni-munca': ['construiesc', 'misiuni'], natura: ['animale', 'colorez'],
  'animale-departe': ['animale', 'miscare'], sportul: ['miscare', 'statui'], 'ce-vreau-sa-fiu': ['construiesc', 'povesti'], scoala: ['numaram', 'gandesc'],
};

/** Ce spune Kooli pe ecranul „Azi la grădiniță” (propoziții deja înregistrate). */
export const SPUNE_AZI = { uite: 'Uite!', maiIncearca: 'Mai încearcă!' };
export const LAUDE_AZI = ['Bravo!', 'Foarte bine!', 'Perfect!', 'Corect!'];

/**
 * Ziua de azi din săptămâna temei: { titlu, emoji, idee, ziEmoji, joc, activitati, weekend }.
 * joc: întrebarea zilei (2–3 imagini, una corectă), citită de părinte; vinerea, prima întrebare a recapitulării.
 * În weekend: ideea de joacă fără ecran a săptămânii, fără joc.
 */
export function ziuaDeAzi(sapt, zi) {
  if (!sapt) return null;
  const z = zi ? sapt.zile?.find((x) => x.zi === zi) : null;
  const joc = z ? (z.joc || z.intrebari?.[0] || null) : null;
  return {
    id: sapt.id, titlu: sapt.titlu, emoji: sapt.emoji,
    idee: z?.idee || null, ziEmoji: z?.emoji || null,
    joc: joc && Array.isArray(joc.variante) && Number.isInteger(joc.corect) ? joc : null,
    weekend: z ? null : sapt.weekend || null,
    activitati: (PE_TEMA[sapt.id] || []).map((k) => ({ id: k, ...ACTIVITATI[k] })),
  };
}
/** Fișierul săptămânii, încărcat doar când e nevoie (cache-uit de browser). */
export async function saptamanaDin(id) {
  const n = FISIER_SAPTAMANA[id];
  if (!n) return null;
  const m = await import(`./continut/ideea-zilei-${n}.mjs`);
  return m.SAPTAMANI.find((s) => s.id === id) || null;
}
