// Muzică și mișcare, clasa I: Folclorul copiilor: cântece-joc (Melc, melc, codobelc; Podul de piatră), numărători și colinde (Steaua sus răsare). Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-folclor-colinde', titlu: 'Cântece de joacă, numărători și colinde', icon: '🐌', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-folclor-colinde'] };
export const CAPITOLE = ['Pornim', 'Cântece de joacă', 'Numărători', 'Colinde', 'Regula'];

const vers = (k, w, y = 290) => ({ k, w, box: true, bg: '#fde68a', m: 30, x: 312, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi deschidem lada cu comori a copiilor: cântece de joacă, numărători și colinde.', s: { obiecte: rand([['melc', '🐌'], ['pod', '🌉'], ['stea', '⭐']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aceste cântece nu le-a scris un singur om. Copiii le-au învățat unii de la alții, de sute de ani. Ele se numesc folclorul copiilor.' },
  { c: 'B', poza: 'arata', t: 'Un cântec foarte vechi este Melc, melc, codobelc. Copiii îl cântă melcului, ca să-și scoată coarnele din căsuță.', s: { obiecte: [{ k: 'melc', e: '🐌', x: 312, y: 130, m: 120 }, vers('v1', 'Melc, melc, codobelc')] } },
  { c: 'C', poza: 'bucuros', t: 'Eu l-am cântat cu bunica, în grădină, după ploaie!' },
  { c: 'B', q: { text: 'Cui îi cântă copiii Melc, melc, codobelc?', var: ['melcului', 'ursului', 'pisicii'], corect: 'melcului', bine: 'Corect! Îl rugăm pe melc să-și scoată coarnele.', rau: 'Cântecul i se cântă melcului.' } },
  { c: 'B', poza: 'arata', t: 'Alt joc vechi este Podul de piatră. Doi copii se țin de mâini, cu brațele sus, și fac un pod. Ceilalți trec pe sub pod, în șir, cântând.', s: { obiecte: [{ k: 'pod', e: '🌉', x: 312, y: 130, m: 120 }, vers('v2', 'Podul de piatră s-a dărâmat')] } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul cântecului, podul coboară brațele și prinde un copil. Apoi jocul începe din nou.' },
  { c: 'B', q: { text: 'La Podul de piatră, din ce facem podul?', var: ['din brațe ridicate', 'din cărți', 'din scaune'], corect: 'din brațe ridicate', bine: 'Bravo! Doi copii țin brațele sus, ca un pod.', rau: 'Podul îl fac doi copii, ținându-se de mâini, cu brațele sus.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Numărătorile se spun pe o bătaie egală. La fiecare bătaie, mâna arată spre alt copil. O numărătoare veche începe așa: Ala, bala, portocala!', s: { obiecte: [...rand([['c1', '🧒'], ['c2', '👧'], ['c3', '👦'], ['c4', '🧑']], 130, { m: 80 }), vers('v3', 'Ala, bala, portocala')] } },
  { c: 'C', poza: 'gandeste', t: 'Și la cine se oprește numărătoarea?' },
  { c: 'B', poza: 'bucuros', t: 'Copilul la care se oprește începe jocul sau iese din numărătoare. Așa e drept pentru toți!' },
  { c: 'B', q: { text: 'La numărătoare, mâna arată spre alt copil la fiecare...', var: ['bătaie', 'pauză lungă', 'cântec întreg'], corect: 'bătaie', bine: 'Corect! O bătaie, un copil.', rau: 'La fiecare bătaie arătăm spre alt copil.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Iarna cântăm colinde. Un colind cunoscut este Steaua sus răsare. Îl cântă copiii care merg cu Steaua, din casă în casă.', s: { obiecte: [{ k: 'stea', e: '⭐', x: 312, y: 130, m: 120 }, vers('v4', 'Steaua sus răsare')] } },
  { c: 'B', poza: 'arata', t: 'Primul vers sună așa: Steaua sus răsare, ca o taină mare. Colindul se cântă rar, frumos și cu voce caldă, toți deodată.', s: { obiecte: [{ k: 'stea', e: '⭐', x: 312, y: 110, m: 100, lumina: true }, vers('v4', 'Steaua sus răsare,', 250), vers('v5', 'ca o taină mare', 320)] } },
  { c: 'B', q: { text: 'Cu ce merg copiii când cântă Steaua sus răsare?', var: ['cu Steaua', 'cu mingea', 'cu trotineta'], corect: 'cu Steaua', bine: 'Corect! Merg cu Steaua și cântă împreună.', rau: 'Copiii merg cu Steaua.' } },
  { c: 'B', poza: 'arata', t: 'Colindele le cântăm în grup. Ne ascultăm unii pe alții, ca vocile noastre să sune ca una singură.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cântecele de joacă, numărătorile și colindele sunt comoara noastră. Le învățăm și le dăm mai departe!', s: { obiecte: [], card: { titlu: '⭐ Comorile copiilor', randuri: ['Melc, melc, codobelc; Podul de piatră', 'Numărători: o bătaie, un copil', 'Colinde: Steaua sus răsare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Folclorul copiilor: Melc, melc, codobelc, Podul de piatră, numărătorile și colindele, ca Steaua sus răsare.' });
  return [
    e('🐌 Melc, melc, ...', 'Cum continuă cântecul: melc, melc...?', 'codobelc', ['iepuraș', 'pisoi']),
    e('🌉 Podul de piatră s-a...', 'Cum continuă: Podul de piatră s-a...?', 'dărâmat', ['înverzit', 'vopsit']),
    e('⭐ Steaua sus...', 'Cum continuă colindul: Steaua sus...?', 'răsare', ['adoarme', 'se ascunde']),
    e('Cântecele de joacă le-am învățat de la...', null, 'bunici și copii', ['reclame', 'televizor']),
    e('Colindele le cântăm...', null, 'în grup', ['vara, la mare', 'în tăcere']),
    e('Numărătoarea ne ajută să alegem...', null, 'cine începe jocul', ['ce mâncăm', 'ce culoare']),
  ];
}
