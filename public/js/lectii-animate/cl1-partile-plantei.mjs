// Matematică și explorarea mediului, clasa I: La ce folosesc rădăcina, tulpina, frunza, floarea și fructul. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-partile-plantei', titlu: 'La ce folosesc părțile plantei', icon: '🌻', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-rolul-partilor-plantei'] };
export const CAPITOLE = ['Pornim', 'Rădăcina și tulpina', 'Frunza', 'Floarea și fructul', 'Regula'];

const et = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 22, x, y, bg: '#fde68a', ...alt });
// planta desenată din bucăți: floarea sus, tulpina din pătrățele verzi, două frunze, pământul și rădăcina
const PLANTA = [
  { k: 'fl', e: '🌼', x: 312, y: 70, m: 74 },
  ...Array.from({ length: 8 }, (_, i) => ({ k: `t${i}`, e: '🟩', x: 312, y: 112 + i * 20, m: 16 })),
  { k: 'f1', e: '🍃', x: 268, y: 180, m: 50 }, { k: 'f2', e: '🍃', x: 356, y: 215, m: 50 },
  ...Array.from({ length: 7 }, (_, i) => ({ k: `p${i}`, e: '🟫', x: 222 + i * 30, y: 280, m: 26 })),
  { k: 'rad', w: '╱│╲', x: 312, y: 320, m: 40, c: '#f5deb3' },
];
const ETICHETE = [et('e1', 'floarea', 480, 70), et('e2', 'frunzele', 150, 180), et('e3', 'tulpina', 480, 200), et('e4', 'rădăcina', 480, 320)];
const lum = (chei) => [...PLANTA, ...ETICHETE.map((o) => (chei.includes(o.k) ? { ...o, lumina: true } : o))];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja părțile plantei. Azi aflăm ce treabă face fiecare parte.' },
  { c: 'C', poza: 'gandeste', t: 'Rădăcina, tulpina, frunza, floarea, fructul... Fiecare are o treabă a ei?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Rădăcina ține planta bine prinsă în pământ, ca o ancoră. Așa vântul nu o poate smulge.', s: { obiecte: lum(['e4']) } },
  { c: 'B', poza: 'arata', t: 'Tot rădăcina absoarbe apa din pământ, împreună cu substanțe hrănitoare. Absoarbe înseamnă că o trage înăuntru, ca un burete.', s: { obiecte: lum(['e4']) } },
  { c: 'B', poza: 'arata', t: 'Tulpina susține frunzele și florile și le ține spre lumină. Prin ea urcă apa, de la rădăcină până la frunze, ca printr-un pai.', s: { obiecte: lum(['e3']) } },
  { c: 'B', poza: 'arata', t: 'Un experiment: punem o floare albă într-un pahar cu apă colorată în albastru. Peste o zi, petalele se colorează! Apa a urcat prin tulpină.', s: { obiecte: [{ k: 'x1', e: '🌼', l: 'floare albă', x: 160, y: 140, m: 90 }, et('x2', '💧 apă albastră', 160, 270, { bg: '#bfdbfe' }), { k: 'x3', w: '➜', x: 312, y: 160, m: 50 }, { k: 'x4', e: '💙', l: 'petale albastre', x: 464, y: 140, m: 90 }] } },
  { c: 'B', q: { text: 'Ce parte a plantei duce apa spre frunze?', var: ['tulpina', 'floarea', 'fructul'], corect: 'tulpina', bine: 'Bravo! Apa urcă prin tulpină, ca printr-un pai.', rau: 'Rădăcina ia apa, iar tulpina o duce până la frunze.' }, s: { obiecte: PLANTA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Frunza este bucătăria plantei. Cu lumina soarelui, cu apa și cu aerul, frunza face hrana plantei.', s: { obiecte: rand([['h1', '☀️', 'lumină'], ['h2', '💧', 'apă'], ['h3', '💨', 'aer']], 90, { m: 64 }).concat([{ k: 'fr', e: '🍃', l: 'frunza face hrana', x: 312, y: 250, m: 110 }]) } },
  { c: 'B', poza: 'arata', t: 'În timp ce fac hrana, frunzele dau afară aer curat, pe care îl respirăm noi. De aceea copacii sunt prietenii noștri.', s: { obiecte: [{ k: 'fr', e: '🌳', l: 'aer curat', x: 312, y: 170, m: 150 }] } },
  { c: 'B', q: { text: 'De ce are nevoie frunza ca să facă hrana?', var: ['de lumina soarelui', 'de întuneric', 'de zăpadă'], corect: 'de lumina soarelui', bine: 'Corect! Fără lumină, frunza nu poate face hrana.', rau: 'Frunza face hrana cu lumina soarelui, cu apă și cu aer.' } },
  { c: 'C', poza: 'bucuros', t: 'De aceea floarea din clasă stă la fereastră, la lumină!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Floarea are culori frumoase și miros plăcut, ca să cheme albinele. Albinele duc polenul de la o floare la alta.', s: { obiecte: rand([['a1', '🌸', 'floarea'], ['a2', '🐝', 'albina'], ['a3', '🌸', 'altă floare']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'După aceea, floarea se transformă în fruct. Fructul apără semințele dinăuntru.', s: { obiecte: rand([['b1', '🌸', 'floarea'], ['b2', '➜'], ['b3', '🍎', 'fructul'], ['b4', '➜'], ['b5', '🌰', 'semințele']], 150, { m: 66 }) } },
  { c: 'B', poza: 'arata', t: 'Semințele pleacă departe: unele zboară cu vântul, ca la păpădie, altele sunt duse de animale. Din ele cresc plante noi.', s: { obiecte: rand([['c1', '🌬️', 'vântul'], ['c2', '🐿️', 'animalele'], ['c3', '🌱', 'plantă nouă']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Ce cheamă florile cu mirosul lor?', var: ['albinele', 'peștii', 'melcii'], corect: 'albinele', bine: 'Bravo! Albinele vin la flori și duc polenul.', rau: 'Culoarea și mirosul florilor cheamă albinele.' } },
  { c: 'B', q: { text: 'Ce apără fructul în interiorul lui?', var: ['semințele', 'rădăcina', 'frunzele'], corect: 'semințele', bine: 'Corect! În fruct stau semințele.', rau: 'Fructul apără semințele, din care cresc plante noi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare parte a plantei are treaba ei, iar toate lucrează împreună.', s: { obiecte: [], card: { titlu: '⭐ Ce face fiecare parte', randuri: ['Rădăcina fixează și absoarbe apa.', 'Tulpina susține și duce apa.', 'Frunza face hrana. Floarea dă fructul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Rădăcina fixează și ia apa, tulpina o duce, frunza face hrana, floarea devine fruct.' });
  return [
    e('Ce parte ține planta prinsă în pământ?', 'rădăcina', ['floarea', 'fructul']),
    e('Ce parte face hrana plantei?', 'frunza', ['rădăcina', 'sămânța']),
    e('Ce parte susține frunzele și florile?', 'tulpina', ['fructul', 'sămânța']),
    e('De ce are nevoie o plantă ca să crească?', 'lumină și apă', ['întuneric', 'sare']),
    e('Ce se face din floare?', 'fructul', ['rădăcina', 'tulpina']),
    e('La ce folosesc semințele?', 'cresc plante noi', ['fac hrana plantei', 'țin planta în pământ']),
  ];
}
