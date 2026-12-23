// Opțional „Educație prin minibaschet”, clasa a III-a: driblingul pe loc și în deplasare: împingerea mingii cu
// degetele, din încheietură; variația înălțimii (jos, pentru protecție; mai sus, pentru viteză) și a tempoului; cu
// mâna îndemânatică și cu cea neîndemânatică; cu viteză maximă; privirea sus și mâna liberă care protejează mingea;
// driblingul cu schimbare de direcție, cu trecerea mingii prin față. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-driblingul', titlu: 'Driblingul', icon: '🏀', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-driblingul'] };
export const CAPITOLE = ['Ce este driblingul', 'Driblingul pe loc', 'Înălțime și viteză', 'Schimbarea de direcție', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const DRIBLING = [
  { k: 'om', e: '🧒', m: 100, x: 200, y: 160 },
  { k: 'mg', e: '🏀', m: 44, x: 260, y: 290 },
  { k: 'sus', w: '↕', c: '#f97316', m: 70, x: 260, y: 230 },
  et('d', 'driblingul: bat mingea de podea cu o mână', 440, 160, '#fed7aa', 20),
];
const CORECT = coloanaCuv([['c1', 'împing mingea cu degetele, nu o lovesc cu palma'], ['c2', 'mișcarea pornește din încheietură'], ['c3', 'mingea urcă până la brâu'], ['c4', 'privirea sus, nu la minge'], ['c5', 'mâna liberă și corpul protejează mingea']], 70, { m: 20, bg: '#e0f2fe' }, 64);
const INALTIME = [
  { k: 'jos', e: '🧒', l: 'jos, aproape de corp: protejez mingea', m: 70, x: 170, y: 170 },
  { k: 'sus', e: '🏃', l: 'mai sus, în față: alerg repede', m: 90, x: 454, y: 160 },
  et('adv', 'adversar aproape → dribling jos', 312, 320, '#fee2e2', 21),
];
const MAINI = [
  { k: 'ind', e: '✋', l: 'mâna îndemânatică', m: 80, x: 170, y: 160 },
  { k: 'nei', e: '🤚', l: 'mâna neîndemânatică', m: 80, x: 454, y: 160 },
  et('amb', 'exersez cu ambele mâini', 312, 310, '#dcfce7', 22),
];
const SCHIMB = [
  { k: 'om', e: '🧒', m: 80, x: 312, y: 120 },
  { k: 'st', e: '✋', l: 'mâna stângă', m: 50, x: 200, y: 260 },
  { k: 'dr', e: '🤚', l: 'mâna dreaptă', m: 50, x: 424, y: 260 },
  { k: 'v', w: '⤵ prin față, jos ⤴', c: '#f97316', m: 24, x: 312, y: 300 },
];
const PASI_SCHIMB = coloanaCuv([['s1', '1. driblez cu mâna dreaptă'], ['s2', '2. împing mingea jos, prin fața corpului'], ['s3', '3. o primesc în mâna stângă'], ['s4', '4. fac un pas în noua direcție']], 90, { m: 21, bg: '#dbeafe' }, 70);

export const PASI = [
  // Ce este driblingul
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm driblingul: cum înaintăm cu mingea, bătând-o de podea, fără s-o pierdem.', s: { obiecte: DRIBLING } },
  { c: 'B', poza: 'arata', t: 'În minibaschet nu ai voie să alergi cu mingea în mâini. Ca să înaintezi cu ea, o driblezi: o bați de podea cu o singură mână, iar mingea revine în palma ta.' },
  { c: 'B', q: { text: 'Ce este driblingul?', var: ['bat mingea de podea cu o mână', 'alerg cu mingea în brațe', 'lovesc mingea cu piciorul'], corect: 'bat mingea de podea cu o mână', bine: 'Corect! Așa înaintăm cu mingea.', rau: 'Driblingul înseamnă să bați mingea de podea cu o mână.' } },

  // Driblingul pe loc
  { cap: 1, c: 'B', poza: 'arata', t: 'Driblingul corect: împingem mingea cu degetele, nu o lovim cu palma. Mișcarea pornește din încheietură. Mingea urcă până la brâu.', s: { obiecte: cu(CORECT, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Privirea stă sus, la joc, nu la minge, ca să vedem colegii și coșul. Mâna liberă și corpul stau între minge și adversar, ca să protejeze mingea.', s: { obiecte: cu(CORECT, ['c4', 'c5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu mă uit la minge, n-o pierd?' },
  { c: 'B', poza: 'bucuros', t: 'La început te mai uiți puțin, e normal. Exersând, degetele simt mingea singure, iar ochii rămân liberi pentru joc.' },
  { c: 'B', q: { text: 'Cu ce împingem mingea la dribling?', var: ['cu degetele', 'cu palma, plesnind-o', 'cu pumnul'], corect: 'cu degetele', bine: 'Bravo! Degetele simt mingea și o controlează.', rau: 'La dribling, împingem mingea cu degetele, din încheietură.' } },
  { c: 'B', q: { text: 'Unde ne uităm când driblăm?', var: ['sus, la joc', 'doar la minge', 'în tavan'], corect: 'sus, la joc', bine: 'Corect! Așa vedem colegii liberi și coșul.', rau: 'Privirea stă sus, la joc, nu la minge.' } },

  // Înălțime și viteză
  { cap: 2, c: 'B', poza: 'arata', t: 'Schimbăm înălțimea driblingului. Când un adversar e aproape, driblăm jos, aproape de corp, ca să protejăm mingea. Când avem loc liber, driblăm mai sus și în față, ca să alergăm repede.', s: { obiecte: INALTIME } },
  { c: 'B', poza: 'arata', t: 'Schimbăm și tempoul: dribling încet, apoi repede. Cu viteză maximă alergăm spre coș când nu e nimeni în fața noastră, dar mingea rămâne tot în controlul nostru.' },
  { c: 'B', q: { text: 'Un adversar e chiar lângă tine. Cum driblezi?', var: ['jos, aproape de corp', 'foarte sus, peste cap', 'cu ambele mâini deodată'], corect: 'jos, aproape de corp', bine: 'Corect! Mingea jos e greu de luat.', rau: 'Când adversarul e aproape, driblăm jos, aproape de corp.' } },
  { c: 'B', poza: 'arata', t: 'Avem o mână îndemânatică, cu care scriem, și una neîndemânatică. Un jucător bun driblează cu ambele, așa că exersăm mai ales cu mâna mai slabă.', s: { obiecte: MAINI } },
  { c: 'B', q: { text: 'De ce exersăm driblingul și cu mâna neîndemânatică?', var: ['ca să putem dribla cu ambele mâini', 'ca să obosim mâna bună', 'pentru că mâna bună nu are voie'], corect: 'ca să putem dribla cu ambele mâini', bine: 'Bravo! Așa putem ocoli adversarul prin ambele părți.', rau: 'Exersăm cu ambele mâini, ca să putem dribla pe orice parte.' } },

  // Schimbarea de direcție
  { cap: 3, c: 'B', poza: 'arata', t: 'Driblingul cu schimbare de direcție, cu trecerea mingii prin față: driblăm cu o mână, împingem mingea jos, prin fața corpului, o primim în cealaltă mână și facem un pas în noua direcție.', s: { obiecte: SCHIMB } },
  { c: 'B', poza: 'arata', t: 'Mingea trece jos, sub genunchi, și repede, ca adversarul să n-o poată atinge. Imediat ce am schimbat mâna, schimbăm și direcția.', s: { obiecte: PASI_SCHIMB } },
  { c: 'B', q: { text: 'La schimbarea de direcție, pe unde trece mingea?', var: ['jos, prin fața corpului', 'pe deasupra capului', 'pe la spate, sus'], corect: 'jos, prin fața corpului', bine: 'Corect! Jos și repede, dintr-o mână în cealaltă.', rau: 'Mingea trece jos, prin fața corpului, dintr-o mână în cealaltă.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum driblăm.', s: { obiecte: [], card: { titlu: '⭐ Driblingul', randuri: ['Împing mingea cu degetele, din încheietură', 'Mingea până la brâu, privirea sus', 'Adversar aproape: dribling jos', 'Exersez cu ambele mâini', 'Schimb direcția: mingea jos, prin față'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La dribling împingem mingea cu degetele, din încheietură, până la brâu, cu privirea sus. Driblăm jos când adversarul e aproape. La schimbarea de direcție, mingea trece jos, prin față.' });
  return [
    e('Mișcarea de dribling pornește din...', null, 'încheietură', ['genunchi', 'umărul celuilalt braț']),
    e('La dribling, mingea urcă până la...', null, 'brâu', ['cap', 'tavan']),
    e('Mâna liberă, la dribling...', null, 'protejează mingea', ['ține mingea cu cealaltă', 'stă în buzunar']),
    e('Când ai teren liber în față, driblezi...', null, 'mai sus și mai repede', ['pe loc', 'cu ochii închiși']),
    e('Mâna cu care scrii este mâna...', null, 'îndemânatică', ['neîndemânatică', 'liberă de apărare']),
    e('Cu mingea în mâini, fără dribling...', null, 'nu avem voie să alergăm', ['alergăm oricât', 'sărim pe bancă']),
  ];
}
