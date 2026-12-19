// Comunicare în limba română, clasa a II-a (varianta Completă): litera x – o literă pentru două sunete (taxi: patru litere,
// cinci sunete); citim c și s după ex urmat de consoană (excursie, extraordinar) și de obicei g și z după ex urmat de vocală
// (examen, exact, există); în interior și la sfârșit, c și s (taxi, saxofon, box, xilofon); x în silabe (ta-xi, e-xa-men,
// ex-pres); capcane: nu scriem după ureche (tacsi, egzemplu), excepțiile rucsac și zigzag, ascultăm bine (escaladă, cu s);
// aplicăm: corectăm cartea poștală a lui Alex. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-litera-x-complet', baza: 'cl2-litera-x', titlu: 'Litera x: cs sau gz?', icon: '🎷', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-litera-x'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const X = { k: 'X', w: 'X x', box: true, bg: GALBEN, m: 80, x: 312, y: 110 };
const sunete = (y) => [
  { k: 'cs', w: 'c + s', box: true, bg: ALBASTRU, m: 34, x: 180, y },
  { k: 'gz', w: 'g + z', box: true, bg: VERDE, m: 34, x: 444, y },
];
// literele cuvântului taxi, cu x luminat
const TAXI = [
  { k: 'qe', e: '🚕', x: 312, y: 70, m: 70 },
  ...randCuv([['l1', 't'], ['l2', 'a'], ['l3', 'x'], ['l4', 'i']], 210, { m: 44, bg: GALBEN }).map((o) => (o.k === 'l3' ? { ...o, bg: ALBASTRU, l: 'c + s', lumina: true } : o)),
  { k: 'nr', w: '4 litere, 5 sunete', m: 24, c: GALBEN, x: 312, y: 340 },
];
// titlul regulii sus, iar cuvintele una sub alta
const coloana = (titlu, lista, bg) => [
  { k: 'ct', w: titlu, box: true, bg, m: 28, x: 312, y: 50 },
  ...lista.map((w, i) => ({ k: `c${i}`, w, box: true, m: 26, x: 312, y: 125 + i * 64 })),
];
const cuvant = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 100 }, { k: 'qw', w, box: true, m: 38, x: 312, y: 260 }];
const greseli = (lista) => lista.flatMap(([gresit, corect], i) => {
  const y = 130 + i * 110;
  return [
    { k: `r${i}`, w: gresit, box: true, bg: ROSU, m: 30, x: 190, y, tai: true },
    { k: `b${i}`, w: corect, box: true, bg: VERDE, m: 30, x: 434, y },
  ];
});
// cartea poștală a lui Alex, cu trei greșeli
const CARTE = [
  { k: 'a0', w: 'Dragi părinți,', m: 24, c: GALBEN, x: 312, y: 45 },
  ...coloanaCuv([
    ['a1', 'Excursia este minunată!'],
    ['a2', 'Am mers cu tacsiul la muzeu.'],
    ['a3', 'Am văzut o ecspoziție de instrumente.'],
    ['a4', 'Mâine dau un egzamen de înot!'],
  ], 110, { m: 21 }, 62),
  { k: 'a5', w: 'Alex', m: 24, c: GALBEN, x: 480, y: 360 },
];
const A2 = { w: 'Am mers cu taxiul la muzeu.', bg: VERDE };
const A3 = { w: 'Am văzut o expoziție de instrumente.', bg: VERDE };
const A4 = { w: 'Mâine dau un examen de înot!', bg: VERDE };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cercetăm litera X, litera care ascunde două sunete. Aflăm cum o citim, cum o scriem și unde ne poate păcăli.', s: { obiecte: [X] } },
  { c: 'C', poza: 'bucuros', t: 'O știu din cuvintele taxi, examen și saxofon!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Hai să numărăm. Taxi are patru litere. Dar spune-l rar: în locul literei x auzi două sunete, c și s. Deci auzim cinci sunete.', s: { obiecte: TAXI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Litera x este o singură literă pentru două sunete spuse împreună: c și s, sau g și z. E ca o cutie cu două sunete înăuntru.', s: { obiecte: [{ ...X, y: 260 }, ...sunete(110)] } },
  { c: 'B', q: { text: 'Câte sunete auzim în cuvântul „taxi”?', rostit: 'Câte sunete auzim în cuvântul taxi?', var: ['cinci', 'patru', 'trei'], corect: 'cinci', bine: 'Bravo! Patru litere, dar cinci sunete, pentru că x ascunde două: c și s.', rau: 'Taxi are patru litere, dar x ascunde două sunete, c și s. Auzim cinci sunete.' }, s: { obiecte: TAXI } },
  { c: 'B', poza: 'arata', t: 'Cum știm ce sunete ascunde? Uite un truc pentru cuvintele care încep cu ex. Dacă după ex urmează o consoană, citim c și s: excursie, expoziție, extraordinar.', s: { obiecte: coloana('ex + consoană: c și s', ['excursie', 'expoziție', 'extraordinar'], ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'Dacă după ex urmează o vocală, citim de obicei g și z: examen, exemplu, exercițiu, există.', s: { obiecte: coloana('ex + vocală: g și z', ['examen', 'exemplu', 'exercițiu', 'există'], VERDE) } },
  { c: 'B', q: { text: 'Cum citim x în cuvântul extraordinar?', rostit: null, var: ['c și s', 'g și z'], corect: 'c și s', bine: 'Corect! După ex vine t, o consoană. Atunci citim c și s.', rau: 'După ex vine t, o consoană. Atunci x se citește c și s.' }, s: { obiecte: cuvant('🌟', 'extraordinar') } },
  { c: 'B', poza: 'arata', t: 'În interiorul sau la sfârșitul cuvântului, x se citește aproape mereu c și s: taxi, saxofon, fix, box. La fel și la începutul cuvântului xilofon.', s: { obiecte: [{ k: 'qe', e: '🚕🎷🥊', x: 312, y: 70, m: 56 }, ...randCuv([['m1', 'taxi'], ['m2', 'saxofon'], ['m3', 'box'], ['m4', 'xilofon']], 220, { bg: ALBASTRU, m: 28, l: 'c + s' })] } },
  { c: 'B', poza: 'arata', t: 'Când despărțim în silabe, x dintre două vocale trece la silaba următoare: ta-xi, sa-xo-fon, e-xa-men. Înainte de o consoană, x rămâne în prima silabă: ex-pres, ex-pli-că.', s: { obiecte: [...coloanaCuv([['s1', 'ta-xi'], ['s2', 'sa-xo-fon'], ['s3', 'e-xa-men']], 90, { m: 30, bg: GALBEN }, 100, 190), ...coloanaCuv([['s4', 'ex-pres'], ['s5', 'ex-pli-că']], 140, { m: 30, bg: ALBASTRU }, 100, 444)] } },
  { c: 'B', q: { text: 'Care este despărțirea corectă în silabe a cuvântului „taxi”?', rostit: 'Care este despărțirea corectă în silabe a cuvântului taxi?', var: ['ta-xi', 'tax-i', 't-axi'], corect: 'ta-xi', bine: 'Bravo! Litera x stă între două vocale, deci trece la silaba a doua: ta-xi.', rau: 'Litera x stă între a și i, două vocale. Atunci trece la silaba a doua: ta-xi.' }, s: { obiecte: cuvant('🚕', 'taxi') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Citește cuvântul de pe tablă și spune-mi ce sunete ascunde x.', s: { obiecte: cuvant('🎯', 'exact') } },
  { c: 'C', poza: 'gandeste', t: 'Exact... x e aproape de început, deci citim c și s: ecsact!' },
  { c: 'B', poza: 'arata', t: 'Uită-te la litera de după ex: este a, o vocală. Atunci x se citește g și z: egzact. Dar scriem simplu, cu o singură literă: exact.', s: { obiecte: [{ k: 'qe', e: '🎯', x: 312, y: 90, m: 90 }, { k: 'qw', w: 'exact', l: 'ex + vocală: g și z', box: true, bg: VERDE, m: 38, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Cum citim x în cuvântul exagerat?', rostit: null, var: ['g și z', 'c și s'], corect: 'g și z', bine: 'Corect! După ex vine a, o vocală, deci citim g și z.', rau: 'După ex vine a, o vocală. Atunci x se citește de obicei g și z.' }, s: { obiecte: cuvant('🐘', 'exagerat') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scrierea după ureche. Auzim c și s, sau g și z, dar nu le scriem pe amândouă. Scriem x: taxi, nu tacsi. Exemplu, nu egzemplu.', s: { obiecte: [{ k: 'qe', e: '👂', x: 312, y: 50, m: 50 }, ...greseli([['tacsi', 'taxi'], ['egzemplu', 'exemplu']])] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: câteva cuvinte se scriu chiar cu c și s, sau cu g și z. Pe acestea le ținem minte: rucsac și zigzag.', s: { obiecte: [{ k: 'qe', e: '🎒〰️', x: 312, y: 100, m: 90 }, ...randCuv([['x1', 'rucsac'], ['x2', 'zigzag']], 260, { bg: GALBEN, m: 34, l: 'de ținut minte' })] } },
  { c: 'B', q: { text: '🎒 Care cuvânt este scris corect?', rostit: 'Care cuvânt este scris corect?', var: ['rucsac', 'ruxac'], corect: 'rucsac', bine: 'Bravo! Rucsac este o excepție: se scrie cu c și s. Ține-l minte!', rau: 'Rucsac este o excepție de ținut minte: se scrie cu c și s, nu cu x.' }, s: { obiecte: [{ k: 'qe', e: '🎒', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ascultă bine. În excursie auzim c și s, deci scriem x. Dar în escaladă auzim doar s, fără c. Acolo scriem doar s.', s: { obiecte: [{ k: 'qe', e: '🚌🧗', x: 312, y: 70, m: 60 }, { k: 'e1', w: 'excursie', l: 'auzim c și s', box: true, bg: ALBASTRU, m: 30, x: 190, y: 230 }, { k: 'e2', w: 'escaladă', l: 'auzim doar s', box: true, bg: GALBEN, m: 30, x: 434, y: 230 }] } },
  { c: 'B', q: { text: '🧗 Ce literă lipsește? e_caladă', rostit: 'Ce literă lipsește din cuvântul escaladă?', var: ['s', 'x'], corect: 's', bine: 'Corect! În escaladă auzim doar s, fără c. Deci scriem s.', rau: 'Ascultă bine: escaladă. Nu auzim c, ci doar s. Deci scriem s.' }, s: { obiecte: cuvant('🧗', 'e_caladă') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Alex le-a trimis părinților o carte poștală din excursie, dar a greșit trei cuvinte. Citește-o și caută greșelile.', s: { obiecte: CARTE } },
  { c: 'C', poza: 'gandeste', t: 'Prima greșeală: tacsiul. Se scrie taxiul, cu x.', s: { obiecte: cu(CARTE, 'a2', A2) } },
  { c: 'B', q: { text: 'Ce cuvânt trebuie corectat în rândul următor?', rostit: null, var: ['ecspoziție', 'instrumente', 'văzut'], corect: 'ecspoziție', bine: 'Bravo! Expoziție se scrie cu x. Auzim c și s, dar scriem o singură literă.', rau: 'Caută cuvântul scris cu c și s. Ecspoziție e greșit: se scrie expoziție, cu x.' }, s: { obiecte: cu(cu(CARTE, 'a2', A2), 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Și în ultimul rând?', rostit: 'Ce cuvânt trebuie corectat în ultimul rând?', var: ['mâine', 'egzamen', 'înot'], corect: 'egzamen', bine: 'Corect! Auzim g și z, dar scriem x: examen.', rau: 'Caută cuvântul scris cu g și z. Egzamen e greșit: se scrie examen, cu x.' }, s: { obiecte: cu(cu(cu(CARTE, 'a2', A2), 'a3', A3), 'a4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Gata! Cartea poștală e corectă. Și ai observat? Cuvântul excursia era scris bine de la început.', s: { obiecte: cu(cu(cu(cu(CARTE, 'a2', A2), 'a3', A3), 'a4', A4), 'a1', { bg: VERDE }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: o singură literă, x, pentru două sunete.', s: { obiecte: [], card: { titlu: '⭐ Litera X x', randuri: ['Auzim două sunete, scriem o literă: taxi, examen.', 'Ex și o consoană: citim c și s. Excursie, expoziție.', 'Ex și o vocală: citim de obicei g și z. Exemplu, există.', 'În silabe: ta-xi, e-xa-men, ex-pres.', 'De ținut minte: rucsac și zigzag se scriu fără x.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'După ex vine o consoană: c și s. După ex vine o vocală: g și z.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  const scris = 'Auzim două sunete, dar scriem o singură literă: x.';
  return [
    // ușor
    b('🚕 Ce literă lipsește? ta_i', 'Ce literă lipsește din cuvântul taxi?', 'x', ['s', 'c'], scris),
    b('Cum citim x în cuvântul excursie?', null, 'c și s', ['g și z']),
    b('Cum citim x în cuvântul exemplu?', null, 'g și z', ['c și s']),
    // mediu
    e('🥊 Câte sunete auzim în cuvântul „box”?', 'Câte sunete auzim în cuvântul box?', 'patru', ['trei', 'cinci'], 'Litera x ascunde două sunete: c și s.'),
    e('Care cuvânt este scris corect?', null, 'xilofon', ['csilofon', 'gzilofon'], scris),
    e('Cum despărțim în silabe cuvântul saxofon?', null, 'sa-xo-fon', ['sax-o-fon', 'sa-x-o-fon'], 'Litera x dintre două vocale trece la silaba următoare.'),
    // de gândire
    e('🎒 Care cuvânt se scrie cu c și s, nu cu x?', 'Care cuvânt se scrie cu c și s, nu cu x?', 'rucsac', ['taxi', 'excursie'], 'Rucsac este o excepție de ținut minte.'),
    e('În care cuvânt x se citește g și z?', null, 'exact', ['expres', 'fix']),
  ];
}
