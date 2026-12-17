// Comunicare în limba română, clasa a II-a: Textul informativ – ne dă informații adevărate, care se pot verifica
// (spre deosebire de poveste); ne spune cum arată, unde trăiește, ce face; căutăm răspunsul în alineatul potrivit;
// imaginile cu explicații. Text original: „Albinele” (fapte reale: insectă cu șase picioare și patru aripi, stupul,
// o singură regină care depune ouăle, mierea din nectar, polenizarea, fagurii din ceară cu căsuțe cu șase laturi).
// Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-textul-informativ', titlu: 'Textul informativ: aflăm lucruri adevărate', icon: '🐝', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-romana-textul-informativ'] };
export const CAPITOLE = ['Pornim', 'Citim textul', 'Poveste sau informație?', 'Căutăm informația', 'Regula'];

// textul: trei alineate, fiecare pe două rânduri (tabla nu desparte singură rândurile lungi)
const ALINEATE = [
  ['Albina este o insectă.', 'Are șase picioare și patru aripi.'],
  ['Albinele trăiesc în familii mari, în stup.', 'Fiecare stup are o regină, care depune ouăle.'],
  ['Albinele culeg nectar din flori și fac din el miere.', 'Ele duc polenul de la o floare la alta.'],
];
const TEXT = [
  { k: 'titlu', w: 'Albinele', x: 312, y: 35, m: 30, c: '#fde68a' },
  ...ALINEATE.flatMap(([r1, r2], i) => [
    { k: `a${i}`, w: r1, box: true, m: 16, x: 312, y: 110 + i * 100 },
    { k: `a${i}b`, w: r2, box: true, m: 16, x: 312, y: 145 + i * 100 },
  ]),
];
const AL = (i) => [`a${i}`, `a${i}b`];
const DOUA = [
  { k: 'pv', e: '🐝🎩', l: 'în poveste', x: 170, y: 120, m: 90 },
  { k: 'pvw', w: 'Albina Zum poartă pălărie.', box: true, bg: '#fecdd3', m: 18, x: 170, y: 270 },
  { k: 'in', e: '🐝🌼', l: 'în textul informativ', x: 454, y: 120, m: 90 },
  { k: 'inw', w: 'Albina are șase picioare.', box: true, bg: '#bbf7d0', m: 18, x: 454, y: 270 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Până acum am citit povești și poezii. Azi citim un text din care aflăm lucruri adevărate: textul informativ.' },
  { c: 'C', poza: 'gandeste', t: 'Adică nu e o poveste inventată?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Tot ce scrie în el este adevărat. Ascultă textul Albinele.', s: { obiecte: [{ k: 'alb', e: '🐝', x: 312, y: 170, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Albinele. Albina este o insectă. Are șase picioare și patru aripi. Albinele trăiesc în familii mari, în stup. Fiecare stup are o regină, care depune ouăle. Albinele culeg nectar din flori și fac din el miere. Ele duc polenul de la o floare la alta.', s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Așa ajută albinele florile pomilor să se transforme în fructe. Fără albine, am avea mai puține mere și cireșe!', s: { obiecte: rand([['fl', '🌸', 'floare'], ['alb', '🐝', ''], ['mar', '🍎', 'fruct']], 170, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Nu știam că albinele ne ajută să avem fructe!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Într-o poveste, o albină poate să vorbească sau să poarte pălărie. Într-un text informativ, totul este adevărat și se poate verifica.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', rostit: null, var: ['Albina are șase picioare.', 'Albina vorbește cu ursul.', 'Albina are patru picioare.'], corect: 'Albina are șase picioare.', bine: 'Bravo! Albina este o insectă și are șase picioare.', rau: 'Textul ne spune: albina are șase picioare și patru aripi.' } },
  { c: 'B', poza: 'arata', t: 'Textul informativ nu are personaje care trăiesc aventuri. El ne dă informații: cum arată un animal, unde trăiește și ce face.', s: { obiecte: [{ k: 'i1', w: 'Cum arată?', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 100 }, { k: 'i2', w: 'Unde trăiește?', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 190 }, { k: 'i3', w: 'Ce face?', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 280 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să găsim un răspuns, căutăm alineatul potrivit. Unde trăiesc albinele? Al doilea alineat ne spune: în stup.', s: { obiecte: cu(TEXT, AL(1), { lumina: true }) } },
  { c: 'B', q: { text: 'Cine depune ouăle în stup?', rostit: null, var: ['regina', 'toate albinele', 'ursul'], corect: 'regina', bine: 'Corect! În fiecare stup, regina depune ouăle.', rau: 'Al doilea alineat spune: fiecare stup are o regină, care depune ouăle.' }, s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Din ce fac albinele mierea?', rostit: null, var: ['din nectar', 'din apă', 'din frunze'], corect: 'din nectar', bine: 'Bravo! Albinele culeg nectar din flori și fac din el miere.', rau: 'Al treilea alineat spune: albinele culeg nectar din flori și fac din el miere.' }, s: { obiecte: cu(TEXT, AL(2), { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori, un text informativ are și imagini cu explicații. Iată fagurele: este făcut din ceară, iar căsuțele lui au câte șase laturi.', s: { obiecte: [{ k: 'fag', e: '🍯', x: 200, y: 160, m: 120, l: 'fagurele' }, { k: 'hex', w: '⬡⬡⬡', x: 440, y: 140, m: 70, c: '#fde68a' }, { k: 'hexw', w: 'din ceară, căsuțe cu 6 laturi', box: true, m: 18, x: 440, y: 260 }] } },
  { c: 'B', q: { text: 'Din ce sunt făcuți fagurii?', rostit: null, var: ['din ceară', 'din lemn', 'din hârtie'], corect: 'din ceară', bine: 'Corect! Albinele construiesc fagurii din ceară.', rau: 'Explicația de lângă imagine spune: fagurele este făcut din ceară.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să citesc și despre alte animale, ca să aflu lucruri noi!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este un text informativ.', s: { obiecte: [], card: { titlu: '⭐ Textul informativ', randuri: ['Ne dă informații adevărate, care se pot verifica.', 'Ne spune cum arată, unde trăiește, ce face.', 'Căutăm răspunsul în alineatul potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți textul Albinele: tot ce scrie în el este adevărat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce fel de text ne dă informații adevărate?', null, 'textul informativ', ['basmul', 'poezia'], 'Textul informativ ne spune lucruri adevărate.'),
    e('Câte picioare are o albină?', null, 'șase', ['patru', 'opt']),
    e('Unde trăiesc albinele?', null, 'în stup', ['în cuib', 'în vizuină']),
    e('Ce duc albinele de la o floare la alta?', null, 'polenul', ['mierea', 'apa']),
    e('Care propoziție poate fi dintr-un text informativ?', null, 'Ariciul are țepi.', ['Ariciul zboară la lună.', 'Ariciul poartă pălărie.'], 'Textul informativ spune doar lucruri adevărate.'),
    e('„Iarna, ariciul doarme.” Ce fel de informație este aceasta?', 'Iarna, ariciul doarme. Ce fel de informație este aceasta?', 'adevărată', ['inventată'], 'Ariciul doarme toată iarna, ascuns sub frunze.'),
  ];
}
