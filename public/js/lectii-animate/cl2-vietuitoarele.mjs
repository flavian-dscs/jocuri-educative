// Matematică și explorarea mediului, clasa a II-a: Ce au în comun viețuitoarele – se nasc, cresc, se hrănesc, respiră, se înmulțesc, mor; au nevoie de aer, hrană și apă. Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-vietuitoarele', titlu: 'Ce au în comun viețuitoarele', icon: '🐣', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-ce-au-in-comun-vietuitoarele'] };
export const CAPITOLE = ['Pornim', 'Viu sau neviu', 'Ciclul vieții', 'Ce le trebuie', 'Regula'];

const TREI = rand([['v1', '🐕', 'câinele'], ['v2', '🌳', 'copacul'], ['v3', '🧒', 'omul']], 150, { m: 90 });
const VIATA = [
  ...coloanaCuv([['f1', 'se nasc'], ['f2', 'cresc'], ['f3', 'se hrănesc']], 110, { m: 26, bg: '#bbf7d0' }, 90, 180),
  ...coloanaCuv([['f4', 'respiră'], ['f5', 'se înmulțesc'], ['f6', 'mor']], 110, { m: 26, bg: '#bbf7d0' }, 90, 444),
];
// ciclul de viață al găinii, desenat în cerc
const GAINA = [
  { k: 'c1', e: '🐔', l: 'găina', x: 312, y: 70, m: 64 },
  { k: 'c2', e: '🥚', l: 'oul', x: 480, y: 190, m: 64 },
  { k: 'c3', e: '🐣', l: 'puiul iese', x: 312, y: 310, m: 64 },
  { k: 'c4', e: '🐥', l: 'puiul crește', x: 144, y: 190, m: 64 },
  { k: 'cs', w: '🔄', x: 312, y: 190, m: 50 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce au în comun un câine, un copac și un om.' },
  { c: 'C', poza: 'gandeste', t: 'Un câine și un copac? Nu seamănă deloc!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe dinafară nu seamănă. Dar toți sunt viețuitoare, adică ființe vii. Și toate viețuitoarele fac aceleași lucruri.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Viețuitoarele se nasc, cresc, se hrănesc, respiră, se înmulțesc, adică au urmași, și, la sfârșit, mor.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'O piatră nu face nimic din toate acestea. Nu se hrănește, nu crește și nu are pui. Piatra este un corp neviu.', s: { obiecte: [{ k: 'pi', e: '🪨', l: 'neviu', x: 200, y: 150, m: 100 }, { k: 'pis', e: '🐈', l: 'viu', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Care este o viețuitoare?', var: ['furnica', 'piatra', 'mingea'], corect: 'furnica', bine: 'Bravo! Furnica se naște, crește, se hrănește și respiră.', rau: 'Piatra și mingea sunt corpuri nevii. Furnica este o viețuitoare.' } },
  { c: 'B', q: { text: 'Ce poate face o pisică, dar nu și o minge?', var: ['să crească', 'să se rostogolească', 'să fie rotundă'], corect: 'să crească', bine: 'Corect! Pisica este vie: crește, mănâncă și respiră.', rau: 'Și mingea se rostogolește, dar numai pisica, fiind vie, poate să crească.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Să urmărim viața unei găini. Găina face un ou. Din ou iese un pui, puiul crește și devine găină. Apoi totul începe din nou.', s: { obiecte: GAINA } },
  { c: 'B', poza: 'arata', t: 'La plante e la fel. Din ghindă răsare un stejar mic. El crește mulți ani, face flori și apoi ghinde noi, din care pot răsări alți stejari.', s: { obiecte: rand([['s1', '🌰', 'ghinda'], ['s2', '🌱', 'răsare'], ['s3', '🌳', 'stejarul'], ['s4', '🌰', 'ghinde noi']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'Ce iese din oul de găină?', var: ['un pui', 'o ghindă', 'un pește'], corect: 'un pui', bine: 'Bravo! Din ou iese puiul, care va crește mare.', rau: 'Din oul de găină iese un pui. Ghinda este sămânța stejarului.' } },
  { c: 'C', poza: 'gandeste', t: 'Și oamenii au un ciclu al vieții?' },
  { c: 'B', poza: 'arata', t: 'Da! Omul se naște bebeluș, crește și devine copil, apoi adult și, mai târziu, bunic. Așa trec anii pentru toți.', s: { obiecte: rand([['o1', '👶', 'bebeluș'], ['o2', '🧒', 'copil'], ['o3', '🧑', 'adult'], ['o4', '🧓', 'bunic']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'Ce devine un copil când crește?', var: ['adult', 'bebeluș', 'pui'], corect: 'adult', bine: 'Corect! Copilul crește și devine adult.', rau: 'Bebelușul devine copil, iar copilul crește și devine adult.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să trăiască, toate viețuitoarele au nevoie de aer, de hrană și de apă. Fără ele nu pot trăi.', s: { obiecte: rand([['n1', '💨', 'aer'], ['n2', '🥕', 'hrană'], ['n3', '💧', 'apă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare le ia în felul lui. Peștele ia aerul din apă, cu branhiile. Planta își face singură hrana în frunze, cu ajutorul luminii.', s: { obiecte: [{ k: 'pe', e: '🐟', l: 'aer din apă', x: 200, y: 150, m: 100 }, { k: 'pl', e: '🌿', l: 'hrană din frunze', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'De ce au nevoie toate viețuitoarele?', var: ['de aer, hrană, apă', 'de jucării', 'de televizor'], corect: 'de aer, hrană, apă', bine: 'Bravo! Aer, hrană și apă, pentru oameni, animale și plante.', rau: 'Toate viețuitoarele au nevoie de aer, de hrană și de apă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: oamenii, animalele și plantele sunt viețuitoare. Toate trăiesc după aceleași reguli.', s: { obiecte: [], card: { titlu: '⭐ Viețuitoarele', randuri: ['Se nasc, cresc, se hrănesc, respiră.', 'Se înmulțesc și, la sfârșit, mor.', 'Au nevoie de aer, hrană și apă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Viețuitoarele se nasc, cresc, se hrănesc, respiră, se înmulțesc și mor. Corpurile nevii nu fac asta.' });
  return [
    e('Care este un corp neviu?', 'piatra', ['vrabia', 'trandafirul']),
    e('Ce răsare din ghindă?', 'un stejar', ['o găină', 'o piatră']),
    e('Ce au în comun câinele și copacul?', 'cresc', ['latră', 'au frunze']),
    e('Ce face puiul de găină?', 'crește', ['rămâne mic', 'se face ou']),
    e('De ce au nevoie toate viețuitoarele?', 'de aer și apă', ['de jucării', 'de lumina lunii']),
    e('Care pui iese dintr-un ou?', 'puiul de rață', ['pisoiul', 'cățelul']),
  ];
}
