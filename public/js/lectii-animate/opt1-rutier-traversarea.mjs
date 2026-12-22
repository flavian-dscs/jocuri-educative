// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Traversăm strada corect – unde traversăm,
// cum ne asigurăm (stânga, dreapta, stânga), cum mergem pe trecere; exercițiu cu zebra în clasă. Profesor: Semi.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-traversarea', titlu: 'Traversăm strada corect', icon: '🦓', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-traversarea-strazii'] };
export const CAPITOLE = ['Pornim', 'Unde traversăm', 'Cum ne asigurăm', 'Pe trecere', 'Regula'];

const ZEBRA = { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 170, m: 50 };
const PASII = coloanaCuv([['p1', '1. Mă opresc pe trotuar'], ['p2', '2. Mă uit: stânga, dreapta, stânga'], ['p3', '3. Trec când drumul e liber']], 90, {}, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm un lucru foarte important pentru orice pieton: cum traversăm strada.' },
  { c: 'C', poza: 'gandeste', t: 'Eu traversez mereu de mână cu mama sau cu tata.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Copiii mici traversează împreună cu un adult. Dar e bine să știi și tu pașii, unul câte unul.', s: { obiecte: [{ k: 'om', e: '👨‍👧', x: 312, y: 170, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Traversăm strada doar pe trecerea de pietoni, adică pe zebră. Acolo șoferii se așteaptă să vadă pietoni.', s: { obiecte: [ZEBRA, { k: 'om', e: '🧒', x: 312, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Nu traversăm dintre mașinile parcate, prin fața sau prin spatele autobuzului oprit și nici în curbe, unde nu se vede bine.', s: { obiecte: [{ k: 'p', e: '🚙', x: 140, y: 170, m: 90, tai: true }, { k: 'bus', e: '🚌', x: 312, y: 170, m: 90, tai: true }, { k: 'curba', e: '↪️', x: 484, y: 170, m: 80, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Dacă ai coborât din autobuz, aștepți pe trotuar până pleacă autobuzul. Abia apoi mergi la trecerea de pietoni.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 220, y: 170, m: 110 }, { k: 'stai', e: '🧍', x: 430, y: 180, m: 90, lumina: true }] } },
  { c: 'B', q: { text: 'Unde traversăm strada?', var: ['pe trecerea de pietoni', 'prin spatele autobuzului', 'dintre mașinile parcate'], corect: 'pe trecerea de pietoni', bine: 'Corect! Traversăm doar pe trecerea de pietoni.', rau: 'Lângă autobuz și dintre mașini nu ne văd șoferii. Traversăm doar pe trecerea de pietoni.' }, s: { obiecte: [ZEBRA] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasul unu: te oprești pe trotuar, la marginea trecerii. Nu pe bordură, ci puțin mai în spate.', s: { obiecte: cu(PASII, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul doi: te uiți la stânga, la dreapta și iar la stânga. Și asculți: vine vreo mașină?', s: { obiecte: cu(PASII, 'p2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul trei: traversezi doar când nu vine nicio mașină sau când mașinile au oprit. Dacă un șofer oprește, te uiți la el, ca să știi că te-a văzut.', s: { obiecte: cu(PASII, 'p3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce mă uit de două ori la stânga?' },
  { c: 'B', poza: 'arata', t: 'Pentru că la noi mașinile care trec cel mai aproape de tine vin din stânga. Te mai uiți o dată acolo, chiar înainte să pășești.', s: { obiecte: [{ k: 'ochi', e: '👀', x: 312, y: 120, m: 90 }, { k: 'masina', e: '🚗', l: 'din stânga', x: 130, y: 250, m: 80 }] } },
  { c: 'B', q: { text: 'În ce ordine te uiți înainte să traversezi?', var: ['stânga, dreapta, stânga', 'doar în față', 'în sus, spre cer'], corect: 'stânga, dreapta, stânga', bine: 'Bravo! Stânga, dreapta și iar stânga.', rau: 'Ne uităm în ambele părți ale străzii: la stânga, la dreapta și iar la stânga.' }, s: { obiecte: PASII } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe trecere mergi drept, pe drumul cel mai scurt, cu pas vioi, dar fără să alergi.', s: { obiecte: [ZEBRA, { k: 'sag', w: '⬆', x: 312, y: 170, m: 60, c: '#fdd835' }, { k: 'om', e: '🚶', x: 312, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Pe trecere nu te oprești și nu te uiți în telefon. Rămâi cu ochii la drum până ajungi pe trotuarul celălalt.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îmi cade ceva pe trecere?' },
  { c: 'B', poza: 'arata', t: 'Nu te apleca să-l iei și nu te întoarce după el. Mergi mai departe până pe trotuar și roagă un adult să te ajute.' },
  { c: 'B', q: { text: 'Ți-a căzut căciula pe trecere. Ce faci?', var: ['merg până pe trotuar și cer ajutor', 'mă opresc s-o iau', 'mă întorc în fugă după ea'], corect: 'merg până pe trotuar și cer ajutor', bine: 'Corect! Ajungem întâi în siguranță, apoi cerem ajutorul unui adult.', rau: 'Pe trecere nu ne oprim și nu ne întoarcem. Mergem până pe trotuar și cerem ajutor unui adult.' }, s: { obiecte: [{ k: 'caciula', e: '🧢', x: 312, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Cum mergi pe trecerea de pietoni?', var: ['drept, fără să alerg', 'alergând', 'în zigzag'], corect: 'drept, fără să alerg', bine: 'Perfect! Mergem drept, cu pas vioi, fără să alergăm.', rau: 'Alergând sau în zigzag ne putem împiedica. Mergem drept, cu pas vioi.' }, s: { obiecte: [ZEBRA] } },
  { c: 'B', poza: 'arata', t: 'Activitate: în clasă, faceți o trecere de pietoni din benzi de hârtie albă. Exersați pe rând: mă opresc, mă uit stânga, dreapta, stânga, apoi trec drept, fără să alerg.', s: { obiecte: [{ k: 'hartie', e: '📄', x: 200, y: 170, m: 100 }, { k: 'zebra', box: true, w: '▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 420, y: 170, m: 44 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii traversării!', s: { obiecte: [], card: { titlu: '⭐ Traversarea', randuri: ['Doar pe trecerea de pietoni', 'Mă opresc pe trotuar', 'Mă uit: stânga, dreapta, stânga', 'Trec drept, fără să alerg', 'Copiii mici trec cu un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pe zebră: mă opresc, mă uit stânga, dreapta, stânga, apoi trec drept, fără să alerg.' });
  return [
    e('Strada se traversează...', 'pe trecerea de pietoni', ['printre mașini', 'oriunde']),
    e('Înainte să traversezi, te oprești...', 'pe trotuar', ['pe carosabil', 'în mijlocul străzii']),
    e('Te uiți...', 'stânga, dreapta, stânga', ['doar în sus', 'doar în telefon']),
    e('Traversezi când...', 'drumul e liber sau mașinile au oprit', ['vine o mașină', 'ai chef']),
    e('Pe trecere, mergi...', 'drept, fără să alergi', ['în zigzag', 'alergând']),
    e('Ai coborât din autobuz. Ce faci?', 'aștept să plece', ['trec prin fața lui', 'trec prin spatele lui']),
    e('Pe trecere, telefonul...', 'stă în buzunar', ['îl folosesc', 'îl țin în mână ca să mă uit în el']),
    e('Ți-a căzut ceva pe trecere. Ce faci?', 'merg pe trotuar și cer ajutor', ['mă opresc', 'mă întorc']),
    e('Copiii mici traversează...', 'cu un adult', ['singuri, în fugă', 'pe unde vor']),
  ];
}
