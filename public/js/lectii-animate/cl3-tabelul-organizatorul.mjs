// Limba și literatura română, clasa a III-a: Tabelul și organizatorul grafic – trecem informațiile dintr-un text
// într-un tabel (capul de tabel, rânduri, coloane), ciorchinele (cuvântul principal în mijloc, ideile în jur),
// diagrama Venn (comparăm arici și veveriță; ce au în comun stă la mijloc) și lanțul întâmplărilor.
// Alegem organizatorul după scop. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabelul-organizatorul', titlu: 'Tabelul și organizatorul grafic', icon: '🗂️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-tabelul-organizatorul'] };
export const CAPITOLE = ['Pornim', 'Tabelul', 'Ciorchinele', 'Diagrama Venn', 'Regula'];

const TEXT = [
  { k: 't1', w: 'Vulpea trăiește în pădure și mănâncă șoareci.', box: true, m: 18, x: 312, y: 110 },
  { k: 't2', w: 'Rața trăiește lângă lac și mănâncă plante și melci.', box: true, m: 18, x: 312, y: 180 },
  { k: 't3', w: 'Veverița trăiește în copaci și mănâncă alune.', box: true, m: 18, x: 312, y: 250 },
];
const XS = [110, 300, 495];
const Y = (i) => 70 + i * 75;
const DATE = [['vu', 'vulpea', 'în pădure', 'șoareci'], ['ra', 'rața', 'lângă lac', 'plante, melci'], ['ve', 'veverița', 'în copaci', 'alune']];
const TABEL = [
  { k: 'h1', w: 'animalul', box: true, bg: '#fde68a', m: 22, x: XS[0], y: Y(0) },
  { k: 'h2', w: 'unde trăiește', box: true, bg: '#fde68a', m: 22, x: XS[1], y: Y(0) },
  { k: 'h3', w: 'ce mănâncă', box: true, bg: '#fde68a', m: 22, x: XS[2], y: Y(0) },
  ...DATE.flatMap(([k, a, u, c], i) => [
    { k: `${k}a`, w: a, box: true, bg: '#e0f2fe', m: 22, x: XS[0], y: Y(i + 1) },
    { k: `${k}u`, w: u, box: true, m: 22, x: XS[1], y: Y(i + 1) },
    { k: `${k}c`, w: c, box: true, m: 22, x: XS[2], y: Y(i + 1) },
  ]),
];
const lum = (chei, lista = TABEL) => cu(lista, chei, { lumina: true });
const CIORCHINE = [
  { k: 'cc', w: 'TOAMNA', box: true, bg: '#fdba74', m: 32, x: 312, y: 200 },
  { k: 'c1', w: 'frunze galbene', box: true, bg: '#fef3c7', m: 20, x: 140, y: 80 },
  { k: 'c2', w: 'struguri', box: true, bg: '#fef3c7', m: 20, x: 484, y: 80 },
  { k: 'c3', w: 'ploi reci', box: true, bg: '#fef3c7', m: 20, x: 110, y: 230 },
  { k: 'c4', w: 'păsări călătoare', box: true, bg: '#fef3c7', m: 20, x: 500, y: 230 },
  { k: 'c5', w: 'început de școală', box: true, bg: '#fef3c7', m: 20, x: 312, y: 340 },
];
const VENN = [
  { k: 'va', w: 'doar ARICIUL', box: true, bg: '#fecdd3', m: 20, x: 110, y: 60 },
  { k: 'vm', w: 'AMÂNDOI', box: true, bg: '#e9d5ff', m: 20, x: 312, y: 60 },
  { k: 'vv', w: 'doar VEVERIȚA', box: true, bg: '#bfdbfe', m: 20, x: 514, y: 60 },
  { k: 've1', e: '🦔', x: 110, y: 140, m: 70 },
  { k: 've2', e: '🌳', x: 312, y: 140, m: 70 },
  { k: 've3', e: '🐿️', x: 514, y: 140, m: 70 },
  { k: 'a1', w: 'are țepi', box: true, bg: '#fecdd3', m: 18, x: 110, y: 230 },
  { k: 'a2', w: 'doarme toată iarna', box: true, bg: '#fecdd3', m: 18, x: 110, y: 290 },
  { k: 'm1', w: 'trăiesc în pădure', box: true, bg: '#e9d5ff', m: 18, x: 312, y: 230 },
  { k: 'm2', w: 'au patru picioare', box: true, bg: '#e9d5ff', m: 18, x: 312, y: 290 },
  { k: 'v1', w: 'coadă stufoasă', box: true, bg: '#bfdbfe', m: 18, x: 514, y: 230 },
  { k: 'v2', w: 'se cațără în copaci', box: true, bg: '#bfdbfe', m: 18, x: 514, y: 290 },
];
const LANT = [
  { k: 'l0', w: 'Lanțul întâmplărilor', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  { k: 'l1', e: '🌰', l: 'mai întâi: plantăm sămânța', x: 110, y: 200, m: 70 },
  { k: 'la', w: '→', x: 210, y: 190, m: 40 },
  { k: 'l2', e: '🌱', l: 'apoi: răsare', x: 312, y: 200, m: 70 },
  { k: 'lb', w: '→', x: 414, y: 190, m: 40 },
  { k: 'l3', e: '🌻', l: 'în final: înflorește', x: 514, y: 200, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când citim un text cu multe informații, ele se pot amesteca în minte. Azi învățăm să le așezăm în ordine: în tabel și în organizatori grafici.' },
  { c: 'C', poza: 'gandeste', t: 'Organizatori grafici? Sună complicat!' },
  { c: 'B', poza: 'arata', t: 'Sunt doar desene simple care ne ajută să gândim. Începem cu ceva cunoscut, tabelul. Ascultă un mic text. Vulpea trăiește în pădure și mănâncă șoareci. Rața trăiește lângă lac și mănâncă plante și melci. Veverița trăiește în copaci și mănâncă alune.', s: { obiecte: TEXT } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum punem aceleași informații într-un tabel. Pe primul rând scriem capul de tabel: animalul, unde trăiește, ce mănâncă. Pe fiecare rând de sub el, câte un animal.', s: { obiecte: lum(['h1', 'h2', 'h3']) } },
  { c: 'B', poza: 'arata', t: 'Vezi cât de repede găsești acum o informație? Mergi pe rândul animalului până sub coloana dorită. Unde trăiește rața? Pe rândul ei, sub unde trăiește: lângă lac.', s: { obiecte: lum(['raa', 'h2', 'rau']) } },
  { c: 'B', q: { text: 'Ce mănâncă veverița?', rostit: null, var: ['alune', 'șoareci', 'melci'], corect: 'alune', bine: 'Bravo! Pe rândul veveriței, sub ce mănâncă, scrie: alune.', rau: 'Mergem pe rândul veveriței până sub coloana ce mănâncă: alune.' }, s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Tabelul ne ajută și să comparăm. Citim o coloană de sus în jos și vedem dintr-o privire unde trăiesc toate animalele.', s: { obiecte: lum(['h2', 'vuu', 'rau', 'veu']) } },
  { c: 'B', q: { text: 'Care animal trăiește lângă lac?', rostit: null, var: ['rața', 'vulpea', 'veverița'], corect: 'rața', bine: 'Corect! În coloana unde trăiește, lângă lac este pe rândul raței.', rau: 'Căutăm în coloana unde trăiește: lângă lac este pe rândul raței.' }, s: { obiecte: TABEL } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea organizator se numește ciorchinele. În mijloc scriem cuvântul principal. În jurul lui, ca boabele unui ciorchine de struguri, scriem tot ce ne vine în minte despre el.', s: { obiecte: CIORCHINE } },
  { c: 'C', poza: 'bucuros', t: 'Pot să adaug și eu o idee: castane!', s: { obiecte: [...CIORCHINE, { k: 'c6', w: 'castane', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 70, lumina: true }] } },
  { c: 'B', q: { text: 'Ce scriem în mijlocul ciorchinelui?', rostit: null, var: ['cuvântul principal', 'titlul cărții', 'numele nostru'], corect: 'cuvântul principal', bine: 'Bravo! În mijloc stă cuvântul principal, iar ideile se adună în jurul lui.', rau: 'În mijloc scriem cuvântul principal, de exemplu toamna. Ideile stau în jur.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când vrem să comparăm două lucruri, folosim diagrama Venn: două cercuri care se suprapun la mijloc. În stânga scriem ce are doar primul, în dreapta ce are doar al doilea, iar la mijloc ce au amândoi.', s: { obiecte: VENN.filter((o) => !/^[amv]\d$/.test(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Comparăm ariciul și veverița. Doar ariciul are țepi și doarme toată iarna. Doar veverița are coadă stufoasă și se cațără în copaci. Amândoi trăiesc în pădure și au patru picioare.', s: { obiecte: VENN } },
  { c: 'B', q: { text: 'Unde scriem: trăiesc în pădure?', rostit: null, var: ['la mijloc', 'doar la arici', 'doar la veveriță'], corect: 'la mijloc', bine: 'Corect! E adevărat pentru amândoi, deci stă la mijloc.', rau: 'Și ariciul, și veverița trăiesc în pădure. Ce au în comun stă la mijloc.' }, s: { obiecte: cu(VENN, 'm1', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde scriem: se cațără în copaci?', rostit: null, var: ['doar la veveriță', 'la mijloc', 'doar la arici'], corect: 'doar la veveriță', bine: 'Bravo! Ariciul nu se cațără în copaci, deci scriem doar la veveriță.', rau: 'Doar veverița se cațără în copaci. Ariciul umblă pe jos, printre frunze.' }, s: { obiecte: VENN } },
  { c: 'B', poza: 'arata', t: 'Ultimul organizator este lanțul întâmplărilor: căsuțe legate cu săgeți. În fiecare scriem o întâmplare, în ordine: mai întâi, apoi, în final. Îl folosim când povestim.', s: { obiecte: LANT } },
  { c: 'C', poza: 'bucuros', t: 'Deci aleg organizatorul după ce vreau să fac: să caut, să adun idei, să compar sau să pun în ordine!' },
  { c: 'B', q: { text: 'Vrei să compari vara și iarna. Ce folosești?', rostit: null, var: ['diagrama Venn', 'ciorchinele', 'lanțul întâmplărilor'], corect: 'diagrama Venn', bine: 'Perfect! Diagrama Venn arată ce e diferit și ce e la fel.', rau: 'Pentru comparat folosim diagrama Venn: diferențele în părți, asemănările la mijloc.' }, s: { obiecte: [{ k: 'vi', e: '☀️ ❄️', x: 312, y: 170, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce organizator alegi.', s: { obiecte: [], card: { titlu: '⭐ Ordonăm informațiile', randuri: ['Tabelul: capul de tabel, apoi rânduri și coloane.', 'Ciorchinele: cuvântul principal în mijloc, ideile în jur.', 'Diagrama Venn: comparăm; ce e comun stă la mijloc.', 'Lanțul întâmplărilor: pașii, în ordine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tabelul ordonează, ciorchinele adună idei, diagrama Venn compară, lanțul pune în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește primul rând al tabelului, cu numele coloanelor?', null, 'capul de tabel', ['coada tabelului', 'subtitlul'], 'Primul rând spune ce scriem în fiecare coloană.'),
    e('Vulpea: în pădure, șoareci. Rața: lângă lac, plante și melci. Ce mănâncă vulpea?', null, 'șoareci', ['melci', 'plante']),
    e('Ce organizator folosești ca să aduni idei despre iarnă?', null, 'ciorchinele', ['diagrama Venn', 'lanțul întâmplărilor']),
    e('Într-o diagramă Venn, unde scriem asemănările?', null, 'la mijloc', ['în stânga', 'în dreapta']),
    e('Ce organizator arată ordinea întâmplărilor?', null, 'lanțul întâmplărilor', ['ciorchinele', 'diagrama Venn']),
    e('Ariciul sau veverița: cine are țepi?', null, 'ariciul', ['veverița', 'amândoi']),
  ];
}
