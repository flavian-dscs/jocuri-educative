// Opțional „Educație prin minibaschet”, clasa a III-a: aruncarea la coș din dribling și din alergare, cu o mână de
// deasupra capului, cu mâna îndemânatică: prinderea mingii, cele două pășiri (pentru mâna dreaptă: dreptul, apoi
// stângul), desprinderea de pe piciorul opus, aruncarea cu sprijin pe panou; regula pașilor (cel mult doi pași cu
// mingea în mâini; altfel greșeala „pași” și mingea trece la adversari). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-aruncare-din-dribling', titlu: 'Aruncarea din dribling. Regula pașilor', icon: '🏀', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-aruncarea-din-dribling-si-alergare'] };
export const CAPITOLE = ['Regula pașilor', 'Din dribling', 'Din alergare', 'Greșeala „pași”', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const REGULA = [
  { k: 'mg', e: '🏀', l: 'mingea în mâini', m: 70, x: 120, y: 170 },
  et('p1', 'pasul 1', 280, 170, '#bbf7d0', 24),
  et('p2', 'pasul 2', 420, 170, '#bbf7d0', 24),
  et('p3', 'al treilea: NU!', 540, 170, '#fecaca', 20),
  et('dup', 'după doi pași: arunc la coș sau pasez', 312, 310, '#fef3c7', 21),
];
const DREAPTA = [
  et('d0', 'prind mingea cu ambele mâini', 312, 60, '#e0f2fe', 20),
  { k: 'f1', e: '🦶', l: '1. dreptul', m: 50, x: 140, y: 170 },
  { k: 'f2', e: '🦶', l: '2. stângul, mă desprind', m: 50, x: 312, y: 170 },
  { k: 'sus', e: '🙋', l: '3. genunchiul drept sus, arunc cu dreapta', m: 70, x: 484, y: 160 },
  { k: 'cos', e: '🗑️', m: 50, x: 540, y: 320 },
];
const PANOU = [
  { k: 'panou', w: '⬜', c: '#ffffff', m: 140, x: 312, y: 150 },
  { k: 'pat', w: '▫️', m: 50, x: 312, y: 160 },
  { k: 'cos', e: '🗑️', m: 60, x: 312, y: 240 },
  et('ti', 'țintesc colțul de sus al pătratului de pe panou', 312, 340, '#fef3c7', 19),
];
const ALERGARE = [
  { k: 'col', e: '👧', l: 'colegul pasează', m: 70, x: 90, y: 120 },
  { k: 'eu', e: '🏃', l: 'prind din alergare', m: 80, x: 270, y: 220 },
  { k: 'v', w: '➡️ 2 pași ➡️', c: '#ffffff', m: 22, x: 410, y: 220 },
  { k: 'cos', e: '🗑️', m: 60, x: 540, y: 140 },
];
const GRESEALA = coloanaCuv([['g1', 'trei pași sau mai mulți cu mingea în mâini'], ['g2', 'arbitrul fluieră: „pași”'], ['g3', 'mingea trece la cealaltă echipă'], ['g4', 'adversarii o repun de pe margine']], 90, { m: 21, bg: '#fee2e2' }, 72);

export const PASI = [
  // Regula pașilor
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm aruncarea la coș din dribling și din alergare, cu mâna îndemânatică. Și o regulă foarte importantă: regula pașilor.' },
  { c: 'B', poza: 'arata', t: 'Regula pașilor: cu mingea ținută în mâini poți face cel mult doi pași. După cei doi pași trebuie să arunci la coș sau să pasezi. Al treilea pas nu e voie.', s: { obiecte: REGULA } },
  { c: 'B', q: { text: 'Câți pași poți face, cel mult, cu mingea ținută în mâini?', var: ['doi', 'cinci', 'oricâți'], corect: 'doi', bine: 'Corect! Doi pași, apoi arunc sau pasez.', rau: 'Regula pașilor: cel mult doi pași cu mingea în mâini.' } },

  // Din dribling
  { cap: 1, c: 'B', poza: 'arata', t: 'Din dribling, pentru mâna dreaptă: driblăm spre coș, din partea dreaptă. La ultimul dribling prindem mingea cu ambele mâini. Facem primul pas cu dreptul și al doilea cu stângul.', s: { obiecte: cu(DREAPTA, ['d0', 'f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De pe piciorul stâng ne desprindem în sus. Genunchiul drept urcă, iar mâna dreaptă duce mingea deasupra capului și o lasă spre coș.', s: { obiecte: cu(DREAPTA, 'sus', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dreptul, stângul, sus! Ca o numărătoare: unu, doi, hop!' },
  { c: 'B', q: { text: 'Arunci cu mâna dreaptă. Cu ce picior faci primul pas după ce prinzi mingea?', var: ['cu dreptul', 'cu stângul'], corect: 'cu dreptul', bine: 'Corect! Dreptul, apoi stângul, și sus.', rau: 'Pentru mâna dreaptă: primul pas cu dreptul, al doilea cu stângul.' } },
  { c: 'B', q: { text: 'De pe ce picior te desprinzi, dacă arunci cu mâna dreaptă?', var: ['de pe stângul', 'de pe dreptul', 'de pe ambele deodată'], corect: 'de pe stângul', bine: 'Bravo! Ne desprindem de pe piciorul opus mâinii care aruncă.', rau: 'Ne desprindem de pe piciorul opus mâinii: pentru dreapta, de pe stângul.' } },
  { c: 'B', poza: 'arata', t: 'Când venim din lateral, folosim panoul: țintim colțul de sus al pătratului desenat pe panou. Mingea atinge panoul și coboară în coș.', s: { obiecte: PANOU } },
  { c: 'B', q: { text: 'Unde țintim când aruncăm cu sprijin pe panou?', var: ['colțul de sus al pătratului de pe panou', 'podeaua de sub coș', 'marginea terenului'], corect: 'colțul de sus al pătratului de pe panou', bine: 'Corect! De acolo mingea coboară în inel.', rau: 'Țintim colțul de sus al pătratului desenat pe panou.' } },

  // Din alergare
  { cap: 2, c: 'B', poza: 'arata', t: 'Din alergare: un coleg ne pasează în timp ce alergăm spre coș. Prindem mingea cu ambele mâini, facem cei doi pași și aruncăm, la fel ca din dribling.', s: { obiecte: ALERGARE } },
  { c: 'B', poza: 'arata', t: 'Ca să prindem bine din alergare, ne uităm la minge până ajunge în palme și ținem mâinile pregătite, în față. Abia apoi numărăm pașii: unu, doi, și sus.' },
  { c: 'B', q: { text: 'Ai prins pasa din alergare. Ce urmează?', var: ['doi pași, apoi arunc la coș', 'alerg cu mingea până la coș', 'mă opresc și mă așez'], corect: 'doi pași, apoi arunc la coș', bine: 'Corect! Aceeași regulă, a celor doi pași.', rau: 'După ce prinzi mingea, faci doi pași și arunci la coș.' } },

  // Greșeala „pași”
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă un jucător face trei pași sau mai mulți cu mingea în mâini, arbitrul fluieră greșeala numită „pași”. Mingea trece la cealaltă echipă, care o repune în joc de pe margine.', s: { obiecte: GRESEALA } },
  { c: 'B', poza: 'arata', t: 'La evaluare, profesorul se uită dacă respecți regula pașilor: dacă prinzi mingea și faci doar două pășiri înainte de aruncare.' },
  { c: 'B', q: { text: 'Ce se întâmplă dacă faci trei pași cu mingea în mâini?', var: ['mingea trece la cealaltă echipă', 'echipa mea primește un punct', 'nu se întâmplă nimic'], corect: 'mingea trece la cealaltă echipă', bine: 'Corect! E greșeala „pași”, iar adversarii primesc mingea.', rau: 'Trei pași cu mingea în mâini înseamnă greșeala „pași”: mingea trece la adversari.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte aruncarea din dribling și regula pașilor.', s: { obiecte: [], card: { titlu: '⭐ Aruncarea din dribling', randuri: ['Cu mingea în mâini: cel mult doi pași', 'Mâna dreaptă: dreptul, stângul, sus', 'Mă desprind de pe piciorul opus mâinii', 'Țintesc pătratul de pe panou', 'Trei pași: greșeala „pași”, mingea la adversari'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cu mingea în mâini facem cel mult doi pași. Pentru mâna dreaptă: dreptul, stângul, apoi ne desprindem și aruncăm. Trei pași înseamnă greșeala „pași”.' });
  return [
    e('După cei doi pași, cu mingea...', null, 'arunc la coș sau pasez', ['mai fac un pas', 'alerg mai departe']),
    e('Pentru mâna stângă, primul pas îl faci cu...', null, 'stângul', ['dreptul']),
    e('La aruncarea din dribling, prinzi mingea cu...', null, 'ambele mâini', ['genunchii', 'o mână, la spate']),
    e('Când arunci cu dreapta, genunchiul care urcă este...', null, 'dreptul', ['stângul']),
    e('Greșeala cu trei pași se numește...', null, '„pași”', ['„coș”', '„aut de mijloc”']),
    e('Pentru aruncarea din lateral, ne ajută...', null, 'panoul', ['banca', 'linia de mijloc']),
  ];
}
