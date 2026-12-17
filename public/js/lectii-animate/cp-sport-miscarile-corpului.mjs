// Educație fizică, clasa pregătitoare: Mișcările corpului: cap, brațe, trunchi, picioare. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-miscarile-corpului', titlu: 'Mișcările corpului', icon: '🤸', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['0-educatie-fizica-miscarile-segmentelor'] };
export const CAPITOLE = ['Pornim', 'Capul și brațele', 'Trunchiul și picioarele', 'Încălzirea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Corpul nostru are multe părți care se mișcă: capul, brațele, trunchiul și picioarele.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Capul îl aplecăm înainte și înapoi, și îl întoarcem încet la stânga și la dreapta, fără grabă.', s: { obiecte: [{ k: 'd', e: '🙂', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Brațele le ridicăm sus, le ducem lateral ca aripile și facem cercuri mari, ca o moară de vânt.', s: { obiecte: rand([['brate', '🙆'], ['moara', '🌀']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum mișcăm capul?', var: ['încet, fără grabă', 'cât mai repede', 'deloc'], corect: 'încet, fără grabă', bine: 'Corect! Gâtul are nevoie de grijă.', rau: 'Capul îl mișcăm încet.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Trunchiul îl aplecăm înainte, ca să atingem vârfurile picioarelor, și îl răsucim ușor, ca un titirez.' },
  { c: 'B', poza: 'arata', t: 'Picioarele: ridicăm genunchii, facem genuflexiuni, ca și cum ne-am așeza pe un scaun invizibil, și sărim ușor.', s: { obiecte: [{ k: 'd', e: '🦵', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Scaunul invizibil e greu, dar amuzant!' },
  { c: 'B', q: { text: 'Ce parte a corpului aplecăm ca să atingem vârfurile picioarelor?', var: ['trunchiul', 'urechile', 'degetele de la mâini'], corect: 'trunchiul', bine: 'Bravo!', rau: 'Aplecăm trunchiul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mișcările acestea, făcute la începutul orei, se numesc încălzire. Încălzirea pregătește corpul pentru joc.' },
  { c: 'B', q: { text: 'De ce facem încălzirea?', var: ['ca să pregătim corpul', 'ca să obosim', 'ca să terminăm ora'], corect: 'ca să pregătim corpul', bine: 'Corect! Mușchii încălziți nu se lovesc ușor.', rau: 'Încălzirea pregătește corpul pentru efort.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: mișcăm capul încet, brațele în cercuri, trunchiul aplecat și picioarele în genuflexiuni. Începem mereu cu încălzirea!', s: { obiecte: [], card: { titlu: '⭐ Mișcările corpului', randuri: ['Capul: încet', 'Brațele: cercuri mari', 'Picioarele: genuflexiuni'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Capul se mișcă încet, brațele fac cercuri, trunchiul se apleacă, picioarele fac genuflexiuni. Începem cu încălzirea.' });
  return [
    e('🌀 Cercuri mari cu brațele, ca o...', 'Cercuri mari cu brațele, ca o ce?', 'moară de vânt', ['broască', 'pernă']),
    e('Ne așezăm pe un scaun invizibil la...', null, 'genuflexiuni', ['citire', 'desen']),
    e('Mișcările de la începutul orei se numesc...', null, 'încălzire', ['pauză', 'temă']),
    e('🙆 Brațele ridicate sunt...', 'Brațele ridicate unde sunt?', 'sus', ['în buzunar', 'la spate, legate']),
    e('Trunchiul îl răsucim ușor, ca un...', null, 'titirez', ['tren', 'pod']),
  ];
}
