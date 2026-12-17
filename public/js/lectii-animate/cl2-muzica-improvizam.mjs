// Muzică și mișcare, clasa a II-a: Improvizăm ca un compozitor: ritmuri de patru timpi cu jetoane (ta, ti-ti, pauză), rondoul clasei, mici melodii pe trei sunete. Profesor: Noti.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-improvizam', titlu: 'Improvizăm ca un compozitor', icon: '🎼', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-improvizam'] };
export const CAPITOLE = ['Pornim', 'Ritmul meu', 'Rondoul clasei', 'Melodia pe trei sunete', 'Regula'];

const JET = { ta: { w: '━━━━', bg: '#bfdbfe', l: 'ta' }, ti: { w: '━━  ━━', bg: '#fde68a', l: 'ti-ti' }, z: { w: 'Z', bg: '#e9d5ff', l: 'pauză' }, gol: { w: '?', bg: '#f1f5f9', l: '' } };
const sir = (tipuri, y = 190) => tipuri.map((t, i) => ({ k: `j${i}`, ...JET[t], box: true, m: 30, x: Math.round((624 * (i + 1)) / (tipuri.length + 1)), y }));
const TREPTE = (lum = []) => [
  { k: 'jos', w: 'jos', box: true, bg: '#bfdbfe', m: 26, x: 170, y: 300 },
  { k: 'mij', w: 'mijloc', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 210 },
  { k: 'sus', w: 'sus', box: true, bg: '#fde68a', m: 26, x: 454, y: 120 },
].map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. În clasa întâi ai inventat ritmuri la jocul ecoului și la întrebare și răspuns. Azi inventezi ca un compozitor: ritmuri scrise cu jetoane și mici melodii pe trei sunete.' },
  { c: 'C', poza: 'gandeste', t: 'Compozitor? Adică cel care inventează muzica?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Compozitorul inventează muzica și o scrie, ca să o poată cânta și alții. Iar a improviza înseamnă a inventa pe loc.', s: { obiecte: [{ k: 'note', e: '🎼', x: 312, y: 170, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai patru locuri, pentru patru timpi. În fiecare loc pui un jeton: ta, ti-ti sau pauza. Poți alege cum vrei.', s: { obiecte: [...sir(['gol', 'gol', 'gol', 'gol']), ...sir(['ta', 'ti', 'z'], 330).map((o) => ({ ...o, k: `p${o.k}`, m: 22 }))] } },
  { c: 'B', poza: 'arata', t: 'De exemplu: ti-ti, ta, ti-ti, pauză. Îl batem din palme, iar la pauză deschidem palmele în liniște. Gata, am compus un ritm!', s: { obiecte: [...sir(['ti', 'ta', 'ti', 'z']).map((o) => ({ ...o, lumina: true })), ...sir(['ta', 'ti', 'z'], 330).map((o) => ({ ...o, k: `p${o.k}`, m: 22 }))] } },
  { c: 'B', q: { text: 'Câte jetoane încap într-un ritm de patru timpi?', var: ['patru', 'două', 'opt'], corect: 'patru', bine: 'Corect! Fiecare jeton ține un timp.', rau: 'Fiecare jeton, chiar și ti-ti sau pauza, ține un timp. Deci patru jetoane.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu am compus: ta, ti-ti, ta, pauză! Colegul meu l-a citit și l-a bătut din palme.', s: { obiecte: sir(['ta', 'ti', 'ta', 'z']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un joc pentru toată clasa, numit rondo. Toți bat un ritm comun, apoi un copil improvizează patru timpi. Iar toți, apoi alt copil, și tot așa.', s: { obiecte: coloanaCuv([['r1', 'Toți: ritmul comun'], ['r2', 'Un copil: improvizează'], ['r3', 'Toți: ritmul comun'], ['r4', 'Alt copil: improvizează']], 100, { m: 24 }, 70).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bfdbfe' })) } },
  { c: 'B', poza: 'arata', t: 'Ritmul comun ține clasa unită și se repetă mereu la fel. Improvizația e partea ta: o inventezi cum vrei, dar tot de patru timpi, ca să intre toți la timp după tine.' },
  { c: 'B', q: { text: 'În rondo, ce bat toți copiii între improvizații?', var: ['ritmul comun', 'nimic', 'alt cântec'], corect: 'ritmul comun', bine: 'Corect! Ritmul comun revine mereu, ca un refren.', rau: 'Între improvizații, toată clasa bate ritmul comun.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum melodia. Folosim trei sunete, ca trei trepte ale unei scări: unul jos, unul la mijloc și unul sus.', s: { obiecte: [{ k: 'scara', e: '🪜', x: 312, y: 70, m: 60 }, ...TREPTE()] } },
  { c: 'B', poza: 'arata', t: 'Cântăm un vers inventat: Ur-căm pe sca-ră! Vocea urcă treaptă cu treaptă. Apoi: Co-bo-râm în-cet! Vocea coboară. Melodia merge la fel ca vorbele.', s: { obiecte: [{ k: 'scara', w: 'Urcăm pe scară! ⬆️   Coborâm încet! ⬇️', m: 24, x: 312, y: 50 }, ...TREPTE(['jos', 'mij', 'sus'])] } },
  { c: 'C', poza: 'bucuros', t: 'Am urcat vocea la urcăm și am coborât-o la coborâm!' },
  { c: 'B', q: { text: 'Pe cuvintele „urcăm pe scară”, melodia...', rostit: 'Pe cuvintele urcăm pe scară, melodia urcă sau coboară?', var: ['urcă', 'coboară', 'stă pe loc'], corect: 'urcă', bine: 'Bravo! Melodia urcă odată cu vorbele.', rau: 'Pe cuvintele urcăm pe scară, melodia urcă.' } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău. Alege un vers scurt, de exemplu numele unui animal, și cântă-l pe cele trei trepte, cum vrei tu. Nu există greșeli: fiecare melodie inventată e nouă.' },
  { c: 'B', q: { text: 'Ce face un compozitor?', var: ['inventează muzică', 'repară viori', 'vinde bilete'], corect: 'inventează muzică', bine: 'Corect! Și azi ai fost și tu compozitor.', rau: 'Compozitorul inventează muzica și o scrie.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: improvizăm ritmuri de patru timpi cu ta, ti-ti și pauză, le cântăm pe rând în rondo și inventăm melodii care urcă și coboară.', s: { obiecte: [], card: { titlu: '⭐ Improvizăm', randuri: ['Ritm de 4 timpi: ta, ti-ti sau pauză', 'Rondo: toți ritmul comun, apoi unul inventează', 'Melodie pe 3 sunete: urcă și coboară'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'A improviza înseamnă a inventa pe loc. Un ritm de patru timpi are patru jetoane: ta, ti-ti sau pauză. Melodia poate urca și coborî pe trepte.' });
  return [
    e('A improviza înseamnă...', null, 'a inventa pe loc', ['a copia', 'a tăcea']),
    e('Cine inventează muzica și o scrie?', null, 'compozitorul', ['spectatorul', 'casierul']),
    e('Ta, ti-ti, ta, pauză. Câți timpi are ritmul?', null, 'patru', ['cinci', 'trei']),
    e('În rondo, ritmul comun...', null, 'se repetă la fel', ['se schimbă mereu', 'nu se bate']),
    e('Pe cuvintele „coborâm încet”, melodia...', 'Pe cuvintele coborâm încet, melodia urcă sau coboară?', 'coboară', ['urcă']),
    e('🪜 Câte sunete am folosit în melodia scării?', 'Câte sunete am folosit în melodia scării?', 'trei', ['zece', 'unul']),
  ];
}
