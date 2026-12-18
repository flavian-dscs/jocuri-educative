// Muzică și mișcare, clasa I: Sunete înalte și sunete joase; melodia urcă și coboară; înalt nu înseamnă tare. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-inalt-jos', titlu: 'Sunete înalte și sunete joase', icon: '🎼', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-inalt-jos'] };
export const CAPITOLE = ['Pornim', 'Subțire sau gros', 'Urcă și coboară', 'O capcană', 'Regula'];

const SCARA = [
  { k: 't1', e: '🎵', l: 'jos', x: 130, y: 330, m: 56 },
  { k: 't2', e: '🎵', x: 220, y: 275, m: 56 },
  { k: 't3', e: '🎵', x: 312, y: 220, m: 56 },
  { k: 't4', e: '🎵', x: 404, y: 165, m: 56 },
  { k: 't5', e: '🎵', l: 'sus', x: 494, y: 110, m: 56 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm sunete înalte și sunete joase, și le arătăm cu mâna!', s: { obiecte: rand([['pasare', '🐦', 'înalt'], ['urs', '🐻', 'jos']], 150, { m: 110 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un sunet înalt e subțire și ascuțit, ca ciripitul păsărelei sau ca un clopoțel mic.', s: { obiecte: rand([['pasare', '🐦', 'cip-cirip'], ['clopot', '🔔', 'cling']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Un sunet jos e gros și adânc, ca mormăitul ursului sau ca bubuitul tobei celei mari.', s: { obiecte: rand([['urs', '🐻', 'mmm'], ['toba', '🥁', 'bum']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Cum este ciripitul păsărelei?', var: ['înalt', 'jos'], corect: 'înalt', bine: 'Corect! E subțire și ascuțit: un sunet înalt.', rau: 'Ciripitul e subțire și ascuțit, deci e un sunet înalt.' }, s: { obiecte: [{ k: 'pasare', e: '🐦', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și vocea mea e înaltă sau joasă?' },
  { c: 'B', poza: 'bucuros', t: 'Vocile copiilor sunt mai înalte. Vocea bunicului e de obicei mai joasă și mai groasă.', s: { obiecte: rand([['copil', '🧒', 'mai înaltă'], ['bunic', '👴', 'mai joasă']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Cine are de obicei vocea mai joasă?', var: ['bunicul', 'un copil mic', 'păsărica'], corect: 'bunicul', bine: 'Bravo! Vocea bunicului e mai groasă, mai joasă.', rau: 'Bunicul are de obicei vocea mai joasă decât un copil.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O melodie se plimbă printre sunete. Urcă spre cele înalte și coboară spre cele joase, ca pe o scară.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Hai să cântăm scara: pornim de jos și urcăm, treaptă cu treaptă. Mâna urcă și ea odată cu vocea.', s: { obiecte: SCARA.map((o) => ({ ...o, lumina: true })) } },
  { c: 'C', poza: 'bucuros', t: 'Mâna sus, sunet înalt. Mâna jos, sunet jos!' },
  { c: 'B', q: { text: 'Melodia urcă. Spre ce sunete merge?', var: ['spre cele înalte', 'spre cele joase', 'nicăieri'], corect: 'spre cele înalte', bine: 'Corect! Când urcă, sunetele devin tot mai înalte.', rau: 'Când melodia urcă, merge spre sunetele înalte.' } },
  { c: 'B', poza: 'arata', t: 'Cucul cântă două sunete. Primul cu e mai sus, al doilea cu e mai jos. Arată cu mâna: sus, apoi jos!', s: { obiecte: [{ k: 'cuc', e: '🐦', x: 140, y: 200, m: 100 }, { k: 'c1', w: 'CU', box: true, bg: '#fde68a', m: 32, x: 360, y: 120 }, { k: 'c2', w: 'CU', box: true, bg: '#bfdbfe', m: 32, x: 480, y: 270 }] } },
  { c: 'B', q: { text: 'La cântecul cucului, primul sunet este...', var: ['mai sus', 'mai jos'], corect: 'mai sus', bine: 'Bravo! Cu sus, cu jos.', rau: 'Primul cu e mai sus, al doilea e mai jos.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție la o capcană! Înalt nu înseamnă tare. Un clopoțel poate suna înalt și încet. Toba mare poate suna jos și tare.', s: { obiecte: rand([['clopot', '🔔', 'înalt și încet'], ['toba', '🥁', 'jos și tare']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Păsărica ciripește încet. Sunetul ei este...', var: ['înalt', 'jos'], corect: 'înalt', bine: 'Corect! Poate fi încet, dar tot înalt rămâne.', rau: 'Ciripitul rămâne înalt, chiar dacă e încet. Înalt nu înseamnă tare.' }, s: { obiecte: [{ k: 'pasare', e: '🐦', x: 312, y: 150, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetele înalte sunt subțiri, cele joase sunt groase. Melodia urcă și coboară, iar mâna ne arată drumul.', s: { obiecte: [], card: { titlu: '⭐ Înalt și jos', randuri: ['Înalt: subțire, ca păsărica', 'Jos: gros, ca ursul', 'Înalt nu înseamnă tare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sunetul înalt e subțire, ca ciripitul; sunetul jos e gros, ca mormăitul ursului. Înalt nu înseamnă tare.' });
  return [
    e('🐻 Mormăitul ursului este...', 'Cum este mormăitul ursului, înalt sau jos?', 'jos', ['înalt']),
    e('🔔 Clopoțelul mic sună...', 'Cum sună clopoțelul mic, înalt sau jos?', 'înalt', ['jos']),
    e('Un sunet înalt este...', null, 'subțire', ['gros', 'mut']),
    e('Când melodia coboară, mâna merge...', null, 'în jos', ['în sus', 'la spate']),
    e('Vocile copiilor sunt de obicei mai...', null, 'înalte', ['joase']),
    e('Un sunet înalt este mereu tare?', null, 'nu', ['da']),
  ];
}
