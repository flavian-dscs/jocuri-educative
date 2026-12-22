// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Unde ne jucăm în siguranță – locuri nesigure
// (stradă, parcare, șantier, calea ferată) și locuri sigure; bicicleta, rolele, patinele și sania. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-locuri-de-joaca', titlu: 'Unde ne jucăm în siguranță', icon: '🛝', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-locuri-de-joaca'] };
export const CAPITOLE = ['Pornim', 'Locuri nesigure', 'Locuri sigure', 'Bicicletă, role, sanie', 'Regula'];

const NESIGURE = [
  { k: 'strada', e: '🛣️', l: 'strada', x: 90, y: 170, m: 80, tai: true },
  { k: 'parcare', e: '🅿️', l: 'parcarea', x: 238, y: 170, m: 80, tai: true },
  { k: 'santier', e: '🚧', l: 'șantierul', x: 386, y: 170, m: 80, tai: true },
  { k: 'tren', e: '🛤️', l: 'calea ferată', x: 534, y: 170, m: 80, tai: true },
];
const SIGURE = [
  { k: 'parc', e: '🛝', l: 'locul de joacă', x: 110, y: 170, m: 90, lumina: true },
  { k: 'scoala', e: '🏫', l: 'curtea școlii', x: 312, y: 170, m: 90, lumina: true },
  { k: 'teren', e: '⚽', l: 'terenul de sport', x: 514, y: 170, m: 90, lumina: true },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm unde ne putem juca în siguranță.', s: { obiecte: [{ k: 'tobogan', e: '🛝', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu mă joc oriunde găsesc loc!' },
  { c: 'B', poza: 'arata', t: 'Joaca e minunată! Dar nu orice loc e bun de joacă. Unele locuri sunt făcute pentru mașini, iar acolo copiii nu sunt în siguranță.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Locurile nesigure sunt: strada, marginea drumului, parcarea, ieșirea din garaje, șantierul și calea ferată.', s: { obiecte: NESIGURE } },
  { c: 'B', poza: 'arata', t: 'Pe stradă și în parcare, mașinile pornesc, opresc și dau înapoi. Șoferul poate să nu vadă un copil mic, mai ales în spatele unei mașini parcate.', s: { obiecte: [{ k: 'masina', e: '🚙', x: 230, y: 170, m: 130 }, { k: 'copil', e: '🧒', x: 420, y: 200, m: 70, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Lângă calea ferată, trenul vine repede și nu poate opri imediat. Iar pe un șantier sunt gropi și utilaje mari. Acolo nu intrăm.', s: { obiecte: [{ k: 'tren', e: '🚆', x: 200, y: 170, m: 120 }, { k: 'santier', e: '🏗️', x: 430, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Nici chiar dacă nu vine nicio mașină?' },
  { c: 'B', poza: 'arata', t: 'Nici atunci. O mașină poate apărea oricând, iar în joacă nu suntem atenți la ea.' },
  { c: 'B', q: { text: 'Care loc NU este bun de joacă?', var: ['parcarea', 'locul de joacă din parc', 'curtea școlii'], corect: 'parcarea', bine: 'Corect! În parcare circulă mașini, deci nu ne jucăm acolo.', rau: 'În parcare mașinile pornesc și dau înapoi. Parcarea nu este loc de joacă.' }, s: { obiecte: NESIGURE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Locurile sigure sunt făcute pentru copii: locul de joacă din parc, curtea școlii, terenul de sport sau curtea casei, când poarta este închisă.', s: { obiecte: SIGURE } },
  { c: 'B', poza: 'arata', t: 'Un loc de joacă bun este îngrădit, are spațiu destul și este departe de mașini. Iar un adult te poate supraveghea.', s: { obiecte: [{ k: 'gard', w: '🌳 loc îngrădit 🌳', box: true, bg: '#2e7d32', c: '#fff', x: 312, y: 120, m: 30 }, { k: 'adult', e: '👩', x: 200, y: 250, m: 80 }, { k: 'copii', e: '👧', x: 420, y: 250, m: 80 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mingea mea a sărit din curte, pe stradă! Ce fac?', s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Nu alergi după ea! Te oprești și chemi un adult. El o aduce în siguranță. O minge se găsește oricând, dar tu ești cel mai important.' },
  { c: 'B', q: { text: 'Mingea ți-a sărit pe stradă. Ce faci?', var: ['chem un adult', 'fug după ea', 'sar gardul după ea'], corect: 'chem un adult', bine: 'Bravo! Un adult aduce mingea în siguranță.', rau: 'Nu alergăm pe stradă după minge. Ne oprim și chemăm un adult.' }, s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 170, m: 110 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și cu bicicleta, cu rolele sau cu sania, unde mergem?', s: { obiecte: [{ k: 'bici', e: '🚲', x: 160, y: 170, m: 100 }, { k: 'role', e: '🛼', x: 312, y: 170, m: 100 }, { k: 'sanie', e: '🛷', x: 464, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Cu bicicleta, cu rolele sau cu trotineta mergem în parc, pe aleile fără mașini sau pe terenuri amenajate. Copiii mici nu merg cu bicicleta pe stradă, printre mașini.', s: { obiecte: [{ k: 'parc', e: '🌳', x: 200, y: 170, m: 110 }, { k: 'bici', e: '🚴', x: 420, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Patinăm pe patinoar, nu pe un lac sau pe o baltă înghețată. Gheața de pe ape poate fi subțire și se poate rupe.', s: { obiecte: [{ k: 'patine', e: '⛸️', l: 'patinoar', x: 200, y: 170, m: 110, lumina: true }, { k: 'lac', e: '🧊', l: 'lac înghețat', x: 430, y: 170, m: 100, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Iarna, ne dăm cu sania pe un deal departe de stradă, care nu se termină în drum. Nu ne dăm niciodată cu sania pe stradă și nu ne agățăm de mașini.', s: { obiecte: [{ k: 'sanie', e: '🛷', l: 'deal departe de stradă', x: 200, y: 170, m: 110, lumina: true }, { k: 'strada', e: '🚗', l: 'stradă', x: 440, y: 170, m: 100, tai: true }] } },
  { c: 'B', q: { text: 'Unde te dai cu sania?', var: ['pe un deal departe de stradă', 'pe o stradă în pantă', 'în parcare'], corect: 'pe un deal departe de stradă', bine: 'Perfect! Acolo nu vin mașini.', rau: 'Cu sania ne dăm pe un deal departe de stradă, care nu se termină în drum.' }, s: { obiecte: [{ k: 'sanie', e: '🛷', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Unde patinezi în siguranță?', var: ['pe patinoar', 'pe lacul înghețat', 'pe stradă'], corect: 'pe patinoar', bine: 'Corect! Patinoarul este făcut pentru patinaj.', rau: 'Gheața de pe lacuri poate fi subțire. Patinăm doar pe patinoar.' }, s: { obiecte: [{ k: 'patine', e: '⛸️', x: 312, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un adult, desenează harta locurilor din jurul casei tale. Colorează cu verde locurile sigure de joacă și cu roșu locurile unde nu ne jucăm.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 230, y: 170, m: 120 }, { k: 'v', e: '🟩', x: 420, y: 120, m: 60 }, { k: 'r', e: '🟥', x: 420, y: 230, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Parcul de lângă bloc îl colorez cu verde, iar parcarea cu roșu!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unde ne jucăm în siguranță!', s: { obiecte: [], card: { titlu: '⭐ Unde ne jucăm', randuri: ['În parc, în curte, pe terenul de joacă', 'Nu pe stradă, în parcare sau pe șantier', 'Bicicleta și rolele – în parc, pe alei', 'Patine – pe patinoar; sania – departe de stradă', 'Mingea a fugit pe stradă – chem un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ne jucăm în locuri făcute pentru copii, departe de mașini: parc, curtea școlii, teren de sport.' });
  return [
    e('Unde te joci cu mingea?', 'pe terenul de sport', ['pe stradă', 'în parcare']),
    e('Care loc este nesigur pentru joacă?', 'șantierul', ['locul de joacă', 'curtea școlii']),
    e('Unde mergi cu rolele?', 'pe aleile din parc', ['printre mașini', 'pe calea ferată']),
    e('Unde patinezi?', 'pe patinoar', ['pe un lac înghețat', 'pe o baltă înghețată']),
    e('Unde te dai cu sania?', 'pe un deal departe de stradă', ['pe stradă', 'agățat de o mașină']),
    e('Mingea a sărit pe stradă. Ce faci?', 'chem un adult', ['alerg după ea', 'mă bag între mașini']),
    e('Un loc de joacă bun este...', 'îngrădit și departe de mașini', ['lângă o stradă aglomerată', 'în parcare']),
    e('De ce nu ne jucăm în parcare?', 'mașinile pornesc și dau înapoi', ['e prea curat', 'e prea mică']),
    e('Pe stradă, printre mașini, copiii mici...', 'nu merg cu bicicleta', ['merg cu bicicleta fără mâini', 'se dau cu sania']),
  ];
}
