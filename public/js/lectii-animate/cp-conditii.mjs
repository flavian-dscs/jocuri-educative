// Matematică și explorarea mediului, clasa pregătitoare: Hrana ca sursă de energie; condiții de viață pentru plante și animale (apă, aer, lumină, căldură). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-conditii', titlu: 'Ce le trebuie plantelor și animalelor ca să crească', icon: '☀️', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-conditii-de-viata'] };
export const CAPITOLE = ['Pornim', 'Ce le trebuie', 'Experimentul', 'Animalele', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm de ce au nevoie plantele și animalele ca să trăiască și să crească.' },
  { c: 'C', poza: 'gandeste', t: 'Floarea mea din ghiveci s-a ofilit... de ce?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Plantele și animalele au nevoie de apă, aer, lumină și căldură. Animalele mai au nevoie și de hrană.', s: { obiecte: rand([['n1', '💧', 'apă'], ['n2', '💨', 'aer'], ['n3', '☀️', 'lumină'], ['n4', '🌡️', 'căldură'], ['n5', '🥕', 'hrană']], 150, { m: 64 }) } },
  { c: 'B', poza: 'arata', t: 'Floarea ta s-a ofilit pentru că n-a primit apă. Dacă o udăm, își revine.', s: { obiecte: rand([['o1', '🥀', 'ofilită'], ['o2', '💧', 'o udăm'], ['o3', '🌷', 'și-a revenit']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'De ce se ofilește o plantă?', var: ['nu primește apă', 'stă la lumină', 'este udată'], corect: 'nu primește apă', bine: 'Bravo! Fără apă, planta se ofilește.', rau: 'Planta are nevoie de apă. Fără apă se ofilește.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem un experiment: punem o plantă la fereastră, la lumină, și una în dulap, la întuneric. După o săptămână, cea de la lumină e verde și înaltă, iar cea din dulap e galbenă și slabă.', s: { obiecte: [{ k: 'l1', e: '🌿', l: 'la lumină', x: 190, y: 150, m: 120 }, { k: 'l2', e: '🌱', l: 'la întuneric', x: 434, y: 170, m: 60 }, { k: 'sol', e: '☀️', x: 110, y: 60, m: 54 }] } },
  { c: 'B', q: { text: 'Care plantă a crescut mai bine?', var: ['cea de la lumină', 'cea din dulap'], corect: 'cea de la lumină', bine: 'Corect! Plantele au nevoie de lumină ca să crească.', rau: 'Planta de la fereastră a primit lumină: ea a crescut mai bine.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și animalele au nevoie de hrană și apă. Câinele mănâncă, bea apă și are un adăpost cald. Peștele are nevoie de apă curată.', s: { obiecte: rand([['a1', '🐕', 'hrană, apă'], ['a2', '🏠', 'adăpost'], ['a3', '🐠', 'apă curată']], 150, { m: 84 }) } },
  { c: 'B', q: { text: '🐟 Ce îi trebuie peștelui din acvariu?', rostit: 'Ce îi trebuie peștelui din acvariu?', var: ['apă curată și hrană', 'nisip uscat', 'întuneric și frig'], corect: 'apă curată și hrană', bine: 'Bravo! Peștele trăiește în apă și are nevoie de hrană.', rau: 'Peștele are nevoie de apă curată și de hrană.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu îi dau apă proaspătă cățelului în fiecare zi!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: plantele și animalele au nevoie de apă, aer, lumină și căldură, iar animalele și de hrană.', s: { obiecte: [], card: { titlu: '⭐ Condiții de viață', randuri: ['apă, aer, lumină, căldură', 'Animalele au nevoie și de hrană.', 'Avem grijă de plante și animale!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Plantele și animalele au nevoie de apă, aer, lumină, căldură; animalele și de hrană.' });
  return [
    e('De ce are nevoie o plantă ca să crească?', 'de apă și lumină', ['de întuneric', 'de frig']),
    e('Ce mănâncă iepurele?', '🥕 morcovi', ['🪨 pietre', '🧦 șosete']),
    e('Fără apă, planta:', 'se ofilește', ['crește mai repede', 'înflorește']),
    e('De ce are nevoie orice animal?', 'de hrană și apă', ['de jucării', 'de televizor']),
    e('Iarna, păsările mici au nevoie de:', 'hrană și adăpost', ['înghețată', 'apă rece']),
    e('Planta ținută în dulap, fără lumină, devine:', 'galbenă și slabă', ['verde și înaltă', 'plină de flori']),
  ];
}
