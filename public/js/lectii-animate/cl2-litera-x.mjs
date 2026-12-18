// Comunicare în limba română, clasa a II-a: litera x, citită cs (taxi, expoziție) sau gz (exemplu, examen);
// scriem x, nu cs sau gz; trucul literei de după ex. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-litera-x', titlu: 'Litera x: cs sau gz?', icon: '🎷', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-litera-x'] };
export const CAPITOLE = ['Pornim', 'O literă, două sunete', 'Cum o citim', 'Citim un text', 'Regula'];

const X = { k: 'X', w: 'X x', box: true, bg: '#fde68a', m: 80, x: 312, y: 110 };
const sunete = (y, alt = {}) => [
  { k: 'cs', w: 'c + s', box: true, bg: '#bfdbfe', m: 34, x: 180, y, ...alt },
  { k: 'gz', w: 'g + z', box: true, bg: '#bbf7d0', m: 34, x: 444, y, ...alt },
];
const greseala = (k, gresit, corect, y) => [
  { k: `${k}r`, w: gresit, box: true, m: 30, x: 200, y, tai: true },
  { k: `${k}b`, w: corect, box: true, bg: '#bbf7d0', m: 30, x: 424, y },
];
// titlul regulii sus, iar cuvintele una sub alta
const coloana = (titlu, lista, bg) => [
  { k: 'ct', w: titlu, box: true, bg, m: 30, x: 312, y: 50 },
  ...lista.map((w, i) => ({ k: `c${i}`, w, box: true, m: 28, x: 312, y: 130 + i * 66 })),
];
const TEXT = [
  { k: 'te', e: '🚕🖼️🎷', x: 312, y: 55, m: 50 },
  { k: 't1', w: 'Alex merge în excursie.', box: true, m: 26, x: 312, y: 140 },
  { k: 't2', w: 'Ia un taxi până la expoziție.', box: true, m: 26, x: 312, y: 210 },
  { k: 't3', w: 'Acolo vede un saxofon vechi.', box: true, m: 26, x: 312, y: 280 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm cu litera X, litera care ascunde două sunete.', s: { obiecte: [X] } },
  { c: 'C', poza: 'bucuros', t: 'Țin minte de anul trecut: taxi și examen!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bravo! Când auzim sunetele c și s, sau g și z, spuse repede, de multe ori scriem o singură literă: x.', s: { obiecte: [{ ...X, y: 260 }, ...sunete(110)] } },
  { c: 'B', poza: 'arata', t: 'De aceea nu scriem taxi cu c și s, ci cu x. Iar examen nu se scrie cu g și z, ci tot cu x.', s: { obiecte: [{ k: 'ge', e: '🚕📝', x: 312, y: 55, m: 50 }, ...greseala('a', 'tacsi', 'taxi', 160), ...greseala('b', 'egzamen', 'examen', 260)] } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', var: ['egzemplu', 'exemplu', 'ecsemplu'], corect: 'exemplu', bine: 'Bravo! Exemplu se scrie cu x.', rau: 'Auzim g și z, dar scriem o singură literă: x. Exemplu.' }, s: { obiecte: [{ k: 'qe', e: '💡', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum știm cum se citește? Uite un truc. Dacă după ex vine o consoană, x se citește c și s: excursie, expoziție, explicație.', s: { obiecte: coloana('ex + consoană: c și s', ['excursie', 'expoziție', 'explicație'], '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'Dacă după ex vine o vocală, x se citește de obicei g și z: examen, exemplu, exercițiu, exact.', s: { obiecte: coloana('ex + vocală: g și z', ['examen', 'exemplu', 'exercițiu', 'exact'], '#bbf7d0') } },
  { c: 'C', poza: 'gandeste', t: 'Deci mă uit la litera de după x!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar în mijlocul sau la sfârșitul cuvântului, ca în taxi, saxofon sau box, x se citește aproape mereu c și s.' },
  { c: 'B', q: { text: 'Cum citim x în cuvântul excursie?', var: ['c și s', 'g și z'], corect: 'c și s', bine: 'Bravo! După ex vine c, o consoană, deci citim c și s.', rau: 'După ex vine c, o consoană. Atunci x se citește c și s.' }, s: { obiecte: [{ k: 'qe', e: '🚌', x: 312, y: 110, m: 110 }, { k: 'qw', w: 'excursie', box: true, m: 38, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Cum citim x în cuvântul exercițiu?', var: ['c și s', 'g și z'], corect: 'g și z', bine: 'Corect! După ex vine e, o vocală, deci citim g și z.', rau: 'După ex vine e, o vocală. Atunci x se citește g și z.' }, s: { obiecte: [{ k: 'qe', e: '✏️', x: 312, y: 110, m: 110 }, { k: 'qw', w: 'exercițiu', box: true, m: 38, x: 312, y: 260 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Citește cu mine. Alex merge în excursie. Ia un taxi până la expoziție. Acolo vede un saxofon vechi.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Câte cuvinte cu x sunt în text?', var: ['trei', 'cinci', 'două'], corect: 'cinci', bine: 'Bravo! Alex, excursie, taxi, expoziție și saxofon.', rau: 'Caută din nou: Alex, excursie, taxi, expoziție și saxofon. Sunt cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit cinci! Și în toate, x se citește c și s.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: o singură literă, x, pentru două sunete.', s: { obiecte: [], card: { titlu: '⭐ Litera X x', randuri: ['Auzim două sunete, scriem o literă: taxi, examen.', 'Ex și o consoană: citim c și s. Excursie, expoziție.', 'Ex și o vocală: citim g și z. Examen, exemplu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'După ex vine o consoană: c și s. După ex vine o vocală: g și z.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const scris = 'Auzim două sunete, dar scriem o singură literă: x.';
  return [
    e('🚕 Care cuvânt este scris corect?', 'Care cuvânt este scris corect?', 'taxi', ['tacsi', 'tagzi'], scris),
    e('Cum citim x în cuvântul expoziție?', null, 'c și s', ['g și z']),
    e('Cum citim x în cuvântul examen?', null, 'g și z', ['c și s']),
    e('Care cuvânt este scris corect?', null, 'exercițiu', ['egzercițiu', 'ecsercițiu'], scris),
    e('🎷 Ce literă lipsește? sa_ofon', 'Ce literă lipsește din cuvântul saxofon?', 'x', ['s', 'z'], scris),
    e('Cum citim x în cuvântul explicație?', null, 'c și s', ['g și z']),
  ];
}
