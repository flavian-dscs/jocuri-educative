// Minihandbal (opțional), clasa a III-a: aruncarea la poartă – de pe loc, din alergare, precedată de pași adăugați
// și din săritură; din afara semicercului, spre colțurile porții, nu spre portar; criteriile de evaluare: precizia
// și forța aruncării, respectarea regulii pașilor. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-aruncarea-la-poarta', titlu: 'Aruncarea la poartă', icon: '🥅', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-aruncarea-la-poarta'] };
export const CAPITOLE = ['Pornim', 'De pe loc', 'Din alergare și cu pași adăugați', 'Din săritură', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['loc', '🧍', 'de pe loc'], ['alerg', '🏃', 'din alergare'], ['adaug', '👣', 'pași adăugați'], ['sar', '🤾', 'din săritură']], 170, { m: 80 });
const POARTA = [
  { k: 'poarta', e: '🥅', m: 200, x: 312, y: 170 },
  et('c1', '🎯 colț', 190, 90, '#bbf7d0', 18), et('c2', '🎯 colț', 434, 90, '#bbf7d0', 18),
  et('c3', '🎯 colț', 190, 250, '#bbf7d0', 18), et('c4', '🎯 colț', 434, 250, '#bbf7d0', 18),
  et('port', 'nu țintim portarul', 312, 350, '#fecaca', 19),
];
const LOC = coloanaCuv([['l1', 'mingea deasupra umărului, cotul sus'], ['l2', 'piciorul opus mâinii, în față'], ['l3', 'privesc ținta: un colț al porții'], ['l4', 'brațul se întinde, încheietura biciuie mingea']], 90, { m: 20, bg: '#bfdbfe' }, 75);
const ALERGARE = [
  et('a1', 'prind mingea din alergare', 312, 100, '#fde68a', 20),
  et('a2', 'cel mult 3 pași', 312, 170, '#fecaca', 21),
  et('a3', 'arunc din afara semicercului', 312, 240, '#bbf7d0', 20),
  { k: 'cop', e: '🏃', m: 70, x: 312, y: 330 },
];
const SARITURA = coloanaCuv([['s1', 'elan, apoi bătaie pe un picior'], ['s2', 'sus, în aer, arunc'], ['s3', 'mingea pleacă înainte să aterizez'], ['s4', 'aterizez pe picioare, cu genunchii îndoiți']], 90, { m: 20, bg: '#fde68a' }, 75);
const CRITERII = rand([['prec', '🎯', 'precizia'], ['forta', '💪', 'forța'], ['pasi', '👣', 'regula pașilor']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Toată munca echipei se termină cu o aruncare la poartă. Azi învățăm patru feluri de aruncări: de pe loc, din alergare, cu pași adăugați și din săritură.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Unde țintim? Spre colțurile porții, acolo unde portarul ajunge cel mai greu. Nu țintim spre portar și niciodată spre capul lui: aruncăm ca să marcăm, nu ca să lovim pe cineva.', s: { obiecte: POARTA } },
  { c: 'B', q: { text: 'Spre ce parte a porții e bine să țintim?', var: ['spre colțuri', 'spre capul portarului', 'spre mijlocul portarului'], corect: 'spre colțuri', bine: 'Corect! În colțuri portarul ajunge cel mai greu.', rau: 'Țintim colțurile porții. Spre portar, și mai ales spre capul lui, nu aruncăm.' }, s: { obiecte: cu(POARTA, ['c1', 'c2', 'c3', 'c4'], { lumina: true }) } },

  // De pe loc
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea de pe loc seamănă cu pasa cu o mână, dar mai puternică. Mingea e dusă înapoi, deasupra umărului, cotul e sus, iar piciorul opus mâinii e în față.', s: { obiecte: cu(LOC, ['l1', 'l2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Privim ținta, apoi răsucim trunchiul, brațul pornește înainte și se întinde, iar la final încheietura biciuie mingea. Forța vine din picioare, din trunchi și din braț, toate împreună.', s: { obiecte: cu(LOC, ['l3', 'l4'], { lumina: true }) } },
  { c: 'B', q: { text: 'De unde vine forța aruncării la poartă?', var: ['din picioare, trunchi și braț, împreună', 'doar din degete', 'din ținerea respirației'], corect: 'din picioare, trunchi și braț, împreună', bine: 'Bravo! Tot corpul lucrează la aruncare.', rau: 'La aruncare lucrează tot corpul: picioarele, trunchiul și brațul, împreună.' } },

  // Din alergare și cu pași adăugați
  { cap: 2, c: 'B', poza: 'arata', t: 'Aruncarea din alergare: primim mingea în timp ce alergăm spre poartă, facem cel mult trei pași cu ea și aruncăm. Aruncăm din afara semicercului, fără să călcăm pe linia lui.', s: { obiecte: ALERGARE } },
  { c: 'B', q: { text: 'Câți pași facem, cel mult, cu mingea în mână înainte de aruncare?', var: ['trei', 'patru', 'șapte'], corect: 'trei', bine: 'Corect! Al patrulea pas ar fi greșeală.', rau: 'Cu mingea în mână facem cel mult trei pași, apoi aruncăm.' }, s: { obiecte: cu(ALERGARE, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aruncarea precedată de pași adăugați: facem câțiva pași laterali spre poartă, cu piciorul din spate apropiindu-se de cel din față. Corpul prinde viteză și mingea pleacă mai puternic, de la distanță.', s: { obiecte: cu(START, 'adaug', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și pot să intru cu piciorul în semicerc când arunc de pe sol?' },
  { c: 'B', poza: 'arata', t: 'Nu. Când aruncăm cu picioarele pe sol, rămânem în afara semicercului, fără să călcăm linia. Semicercul e al portarului. Dacă intrăm, golul nu se acordă.', s: { obiecte: cu(ALERGARE, 'a3', { lumina: true }) } },

  // Din săritură
  { cap: 3, c: 'B', poza: 'arata', t: 'Aruncarea din săritură: după elan, ne desprindem de pe un picior, sărim în sus și înainte, iar sus, în aer, aruncăm la poartă. Din săritură vedem poarta peste brațele apărătorilor.', s: { obiecte: SARITURA } },
  { c: 'B', poza: 'arata', t: 'Putem să ne desprindem din afara semicercului și să aterizăm în el, dar numai dacă mingea a plecat din mână înainte să atingem solul. Aterizăm pe picioare, cu genunchii îndoiți, și ieșim repede din semicerc.', s: { obiecte: cu(SARITURA, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La aruncarea din săritură, când trebuie să plece mingea din mână?', var: ['înainte să atingem solul', 'după ce aterizăm în semicerc', 'după ce ieșim din teren'], corect: 'înainte să atingem solul', bine: 'Corect! Mingea pleacă din aer.', rau: 'Mingea trebuie să plece din mână cât suntem în aer, înainte să atingem solul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Profesorul ne evaluează aruncarea după trei lucruri: precizia, adică dacă mingea merge unde am țintit; forța, adică dacă aruncarea e puternică; și respectarea regulii pașilor.', s: { obiecte: CRITERII } },
  { c: 'B', q: { text: 'Care dintre acestea este un criteriu de evaluare a aruncării?', var: ['precizia aruncării', 'culoarea echipamentului', 'cât de tare strigăm'], corect: 'precizia aruncării', bine: 'Bravo! Precizia, forța și regula pașilor.', rau: 'Aruncarea se evaluează după precizie, forță și respectarea regulii pașilor.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte cum aruncăm la poartă.', s: { obiecte: [], card: { titlu: '⭐ Aruncarea la poartă', randuri: ['De pe loc, din alergare, cu pași adăugați, din săritură', 'Țintim colțurile, nu portarul', 'Cel mult 3 pași cu mingea în mână', 'De pe sol: din afara semicercului', 'Se apreciază precizia, forța și regula pașilor'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Aruncăm de pe loc, din alergare, cu pași adăugați sau din săritură, spre colțurile porții. Cu mingea în mână facem cel mult 3 pași. De pe sol aruncăm din afara semicercului; din săritură, mingea pleacă înainte să aterizăm. Se apreciază precizia, forța și regula pașilor.' });
  return [
    e('🥅 Țintim spre...', 'Spre ce țintim la poartă?', 'colțurile porții', ['capul portarului', 'tavanul sălii']),
    e('Aruncând de pe sol, stăm...', null, 'în afara semicercului', ['în semicerc', 'pe linia porții']),
    e('La aruncarea din săritură, bătaia e pe...', null, 'un picior', ['un genunchi', 'ambele mâini']),
    e('Din săritură, mingea pleacă...', null, 'înainte să aterizăm', ['după ce aterizăm', 'după 5 pași']),
    e('Cu mingea în mână facem cel mult...', null, '3 pași', ['4 pași', '6 pași']),
    e('Aruncarea se apreciază după precizie, forță și...', null, 'regula pașilor', ['mărimea pantofilor', 'cât de tare strigăm']),
  ];
}
