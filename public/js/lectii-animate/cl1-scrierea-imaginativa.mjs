// Comunicare în limba română, clasa I: Scriem 3–5 propoziții despre o întâmplare trăită – răspundem la
// întrebările Când? Unde? Cine? Ce s-a întâmplat? Cum s-a terminat?, ordonăm propozițiile, alegem titlul. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-scrierea-imaginativa', titlu: 'Scriem despre o întâmplare trăită', icon: '✏️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-scrierea-imaginativa'] };
export const CAPITOLE = ['Pornim', 'Întrebările', 'În ordine', 'Titlul', 'Regula'];

const INTREBARI = [['qc', 'Când?'], ['qu', 'Unde?'], ['qi', 'Cine?'], ['qs', 'Ce s-a întâmplat?'], ['qt', 'Cum s-a terminat?']];
const intrebari = (lumina = null) => coloanaCuv(INTREBARI, 50, { x: 140, m: 22, bg: '#e0f2fe' }, 72).map((o, i) => ({ ...o, lumina: lumina === i }));
// propozițiile poveștii, în dreapta întrebărilor
const POVESTE = ['Ieri a nins mult.', 'Am mers pe deal.', 'Am urcat cu tata și cu sania.', 'Ne-am dat de multe ori la vale.', 'Am ajuns acasă obosiți și veseli.'];
const poveste = (cate, lumina = null) => coloanaCuv(POVESTE.slice(0, cate).map((w, i) => [`p${i}`, w]), 50, { x: 430, m: 20, bg: '#fef9c3' }, 72).map((o, i) => ({ ...o, lumina: lumina === i }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi scriem o mică poveste adevărată: o întâmplare trăită chiar de noi.' },
  { c: 'C', poza: 'gandeste', t: 'Dar cum încep? Am atâtea de spus și nu știu ce să scriu întâi!' },
  { c: 'B', poza: 'bucuros', t: 'Te ajut eu. Ne gândim la o întâmplare și răspundem, pe rând, la câteva întrebări.', s: { obiecte: intrebari() } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima întrebare: când? Ieri a nins mult. Așa aflăm când s-a petrecut întâmplarea.', s: { obiecte: [...intrebari(0), ...poveste(1, 0)] } },
  { c: 'B', poza: 'arata', t: 'Apoi: unde? Am mers pe deal. Și cine a fost acolo? Am urcat cu tata și cu sania.', s: { obiecte: [...intrebari(1), ...poveste(3, 2)] } },
  { c: 'B', poza: 'arata', t: 'Acum: ce s-a întâmplat? Ne-am dat de multe ori la vale. Și la sfârșit, cum s-a terminat? Am ajuns acasă obosiți și veseli.', s: { obiecte: [...intrebari(4), ...poveste(5, 4)] } },
  { c: 'B', q: { text: 'Ce propoziție răspunde la întrebarea Unde?', rostit: 'Care propoziție răspunde la întrebarea unde?', var: ['Am mers pe deal.', 'Ieri a nins mult.', 'Ne-am dat la vale.'], corect: 'Am mers pe deal.', bine: 'Bravo! Pe deal ne spune unde s-a petrecut întâmplarea.', rau: 'Pe deal arată locul, deci răspunde la întrebarea unde.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Propozițiile se scriu în ordinea în care s-au întâmplat lucrurile. Întâi ce a fost la început, apoi ce a urmat, iar la sfârșit, finalul.', s: { obiecte: rand([['i1', '❄️', 'început'], ['i2', '🛷', 'apoi'], ['i3', '🏠', 'sfârșit']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce s-a întâmplat la sfârșit?', rostit: null, var: ['Am ajuns acasă.', 'A nins.', 'Am urcat dealul.'], corect: 'Am ajuns acasă.', bine: 'Corect! Ajunsul acasă încheie întâmplarea.', rau: 'La sfârșit ne-am întors acasă. Asta încheie povestea.' } },
  { c: 'B', q: { text: 'Ce propoziție vine prima?', rostit: 'Care propoziție vine prima în poveste?', var: ['Am plantat o floare.', 'Floarea a înflorit.', 'Am udat floarea.'], corect: 'Am plantat o floare.', bine: 'Bravo! Întâi plantăm, apoi udăm, apoi floarea înflorește.', rau: 'Întâi plantăm floarea, apoi o udăm și abia la urmă înflorește.' }, s: { obiecte: rand([['f1', '🌱', ''], ['f2', '💧', ''], ['f3', '🌷', '']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când scriem, fiecare propoziție începe cu literă mare și se termină cu punct. Ajung trei, patru sau cinci propoziții.', s: { obiecte: [...intrebari(), ...poveste(5)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La urmă îi dăm un titlu. Titlul spune pe scurt despre ce este întâmplarea și se scrie deasupra, la mijloc.' },
  { c: 'B', q: { text: 'Ce titlu se potrivește poveștii noastre?', rostit: null, var: ['La săniuș', 'La mare', 'Ziua mamei'], corect: 'La săniuș', bine: 'Perfect! Ne-am dat cu sania, deci La săniuș.', rau: 'Povestea e despre sanie și zăpadă: La săniuș.' }, s: { obiecte: [{ k: 'sn', e: '🛷', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu ce scriu! Despre ziua când am făcut un om de zăpadă cu sora mea!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Răspunde la întrebări, scrie propozițiile în ordine și pune-i un titlu. Apoi citește-le cu voce tare celor din familie.' },
  { c: 'B', q: { text: 'Câte propoziții scriem despre o întâmplare?', rostit: null, var: ['trei până la cinci', 'una', 'o sută'], corect: 'trei până la cinci', bine: 'Bravo! Trei, patru sau cinci propoziții ajung.', rau: 'Scriem trei, patru sau cinci propoziții, în ordine.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii unei compuneri despre o întâmplare trăită.', s: { obiecte: [], card: { titlu: '⭐ Scriem o întâmplare', randuri: ['1. Răspundem: Când? Unde? Cine? Ce? Cum s-a terminat?', '2. Scriem 3–5 propoziții, în ordine.', '3. Punem un titlu potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te: când, unde, cine, ce s-a întâmplat și cum s-a terminat.' });
  return [
    e('Ce propoziție spune când?', 'Care propoziție spune când s-a petrecut întâmplarea?', 'Duminică am fost la zoo.', ['Era un leu mare.', 'Mi-a plăcut mult.']),
    e('Ce propoziție spune unde?', 'Care propoziție spune unde s-a petrecut întâmplarea?', 'Ne-am jucat în parc.', ['Era cald.', 'Am râs mult.']),
    e('Ce vine la sfârșitul poveștii?', null, 'cum s-a terminat', ['când a fost', 'cine a venit']),
    e('Cum începe fiecare propoziție?', null, 'cu literă mare', ['cu un punct', 'cu literă mică']),
    e('Ce titlu se potrivește? Am mers la mare. Am făcut castele de nisip.', 'Am mers la mare. Am făcut castele de nisip. Ce titlu se potrivește?', 'Vacanța la mare', ['La săniuș', 'Prima zi de școală']),
    e('În ce ordine scriem propozițiile?', null, 'cum s-au întâmplat', ['oricum', 'de la sfârșit']),
  ];
}
