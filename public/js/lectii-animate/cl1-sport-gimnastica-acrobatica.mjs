// Educație fizică, clasa I: Gimnastică acrobatică: cumpăna, semisfoara, podul, rulări, rostogolirea. Doar pe saltea, cu profesorul; acasă le recunoaștem. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-gimnastica-acrobatica', titlu: 'Gimnastica acrobatică', icon: '🤸', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['1-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Cumpăna', 'Pe saltea', 'Rostogolirea', 'Regula'];

const SIGUR = [{ k: 'saltea', e: '🟦', x: 200, y: 130, m: 100, l: 'salteaua' }, { k: 'prof', e: '🧑‍🏫', x: 424, y: 130, m: 100, l: 'profesorul' }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi descoperim gimnastica acrobatică: cumpăna, semisfoara, podul, rulările și rostogolirea.', s: { obiecte: [{ k: 'd', e: '🤸', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Regula cea mai importantă: elementele acrobatice se fac doar pe saltea, la sala de sport, cu profesorul lângă noi. Acasă doar le învățăm numele și le recunoaștem.', s: { obiecte: SIGUR, creta: ['Doar pe saltea, cu profesorul!'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Nici pe pat sau pe covor nu am voie?' },
  { c: 'B', poza: 'arata', t: 'Nu! Patul se mișcă, iar podeaua e tare. Ne putem lovi la cap sau la gât. Salteaua de gimnastică și profesorul ne țin în siguranță.' },
  { c: 'B', q: { text: 'Unde facem rostogolirea?', var: ['pe saltea, la sală', 'pe pat', 'pe podea'], corect: 'pe saltea, la sală', bine: 'Corect! Pe saltea și cu profesorul lângă noi.', rau: 'Rostogolirea o facem doar pe saltea, la sala de sport, cu profesorul.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cumpăna: stăm pe un picior, aplecăm trunchiul înainte și ridicăm celălalt picior, întins, înapoi. Arătăm ca un avion!', s: { creta: [], obiecte: [{ k: 'd', e: '✈️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Cumpăna o putem încerca și acasă, în varianta sigură: lângă perete, cu o mână sprijinită de el. Mergem încet, fără grabă.', s: { obiecte: [{ k: 'perete', w: 'mâna pe perete', box: true, m: 28, x: 312, y: 110, bg: '#bbf7d0' }, { k: 'loc', w: 'loc liber în jur', box: true, m: 28, x: 312, y: 200, bg: '#bbf7d0' }] } },
  { c: 'C', poza: 'bucuros', t: 'Stau lângă perete, țin o mână pe el și număr până la cinci!' },
  { c: 'B', q: { text: 'Cum încercăm cumpăna acasă?', var: ['cu mâna pe perete', 'pe pat', 'sărind'], corect: 'cu mâna pe perete', bine: 'Bravo! Peretele ne ajută să nu cădem.', rau: 'Acasă facem cumpăna doar lângă perete, cu o mână sprijinită de el.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Semisfoara: pe saltea, un picior întins înainte și celălalt îndoit înapoi. Podul: din culcat pe spate ne ridicăm burta sus, sprijiniți pe palme și pe tălpi, ca un arc.', s: { obiecte: rand([['semi', '🦵', 'semisfoara'], ['pod', '🌉', 'podul']], 140, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Semisfoara și podul întind mult mușchii și spatele. Le facem doar după încălzire, pe saltea, cu ajutorul profesorului.' },
  { c: 'B', poza: 'arata', t: 'Rulările: pe saltea ne ghemuim, cu genunchii la piept, și ne legănăm pe spate, înainte și înapoi, ca un leagăn.', s: { obiecte: [{ k: 'd', e: '🥚', x: 312, y: 150, m: 110, l: 'ghemuit, ca un ou' }] } },
  { c: 'B', q: { text: 'Care element seamănă cu un arc?', var: ['podul', 'cumpăna', 'rularea'], corect: 'podul', bine: 'Corect! La pod corpul se arcuiește.', rau: 'Podul seamănă cu un arc: ne sprijinim pe palme și pe tălpi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rostogolirea înainte: din ghemuit punem palmele pe saltea, lipim bărbia în piept și ne rostogolim pe spatele rotund, ca o minge.', s: { obiecte: [{ k: 'd', e: '⚽', x: 312, y: 150, m: 110, l: 'spatele rotund' }] } },
  { c: 'B', poza: 'arata', t: 'Bărbia în piept ne apără gâtul. De aceea profesorul ne ajută la fiecare rostogolire, până o facem sigur.' },
  { c: 'B', q: { text: 'Unde ținem bărbia la rostogolire?', var: ['în piept', 'sus', 'pe saltea'], corect: 'în piept', bine: 'Bravo! Așa ne apărăm gâtul.', rau: 'La rostogolire bărbia stă lipită de piept.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: acrobațiile se fac doar pe saltea, la sală, cu profesorul. Acasă încercăm doar cumpăna, lângă perete.', s: { obiecte: [], card: { titlu: '⭐ Gimnastica acrobatică', randuri: ['Doar pe saltea, cu profesorul', 'Cumpăna acasă: lângă perete', 'Rostogolire: bărbia în piept'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Acrobațiile se fac doar pe saltea, la sală, cu profesorul. Cumpăna seamănă cu un avion, podul cu un arc, iar la rostogolire bărbia stă în piept.' });
  return [
    e('✈️ Elementul care seamănă cu un avion este...', 'Care element seamănă cu un avion?', 'cumpăna', ['podul', 'rularea']),
    e('🌉 Elementul care seamănă cu un arc este...', 'Care element seamănă cu un arc?', 'podul', ['cumpăna', 'semisfoara']),
    e('Rostogolirea o facem...', null, 'pe saltea, la sală', ['pe pat', 'pe asfalt']),
    e('La rostogolire bărbia stă...', null, 'în piept', ['sus', 'pe saltea']),
    e('Acasă cumpăna o facem...', null, 'lângă perete', ['pe un scaun', 'pe pat']),
    e('Un picior întins înainte, celălalt îndoit înapoi. Ce element este?', null, 'semisfoara', ['podul', 'cumpăna']),
  ];
}
