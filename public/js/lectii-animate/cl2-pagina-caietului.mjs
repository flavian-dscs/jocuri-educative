// Comunicare în limba română, clasa a II-a: Pagina caietului – scrisul în caietul tip II (literele mici,
// cele care urcă și cele care coboară), caietul dictando, titlul și autorul, alineatul la fiecare idee nouă. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-pagina-caietului', titlu: 'Pagina caietului: tip II, dictando, titlu, autor', icon: '📒', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-pagina-caietului'] };
export const CAPITOLE = ['Pornim', 'Caietul tip II', 'Caietul dictando', 'Titlul și autorul', 'Regula'];

// un rând de caiet tip II: literele așezate pe înălțimi diferite (la mijloc, urcă, coboară)
const LITERE = [
  { k: 'la', w: 'a', box: true, m: 40, x: 170, y: 200, l: 'la mijloc' },
  { k: 'll', w: 'l', box: true, m: 40, x: 312, y: 160, l: 'urcă sus' },
  { k: 'lg', w: 'g', box: true, m: 40, x: 454, y: 240, l: 'coboară jos' },
];
const litere = (lumina = []) => LITERE.map((o) => ({ ...o, lumina: lumina.includes(o.k) }));

// pagina cu text dintr-o carte: data, titlul, autorul și două alineate
const PAGINA = {
  data: { k: 'data', w: '17 decembrie 2026', box: true, m: 18, x: 500, y: 35 },
  titlu: { k: 'titlu', w: 'Ghiocelul', box: true, bg: '#fde68a', m: 30, x: 312, y: 100 },
  autor: { k: 'autor', w: 'de Bipo', box: true, bg: '#e0f2fe', m: 20, x: 450, y: 160 },
  r1: { k: 'r1', w: 'A venit primăvara. Zăpada se topește.', box: true, m: 20, x: 330, y: 235 },
  r2: { k: 'r2', w: 'Din pământ a ieșit un ghiocel alb.', box: true, m: 20, x: 312, y: 290 },
  r3: { k: 'r3', w: 'Copiii îl privesc cu bucurie.', box: true, m: 20, x: 300, y: 355 },
  marg: { k: 'marg', w: 'margine', box: true, bg: '#fecaca', m: 13, x: 40, y: 290 },
};
const pagina = (chei, lumina = []) => ['marg', ...chei].map((k) => ({ ...PAGINA[k], lumina: lumina.includes(k) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa întâi ai învățat unde scriem data, titlul și alineatul. Azi aflăm ce caiete folosim acum și cum copiem frumos un text din carte.', s: { obiecte: rand([['c2', '📒', 'tip II'], ['cd', '📓', 'dictando']], 170, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Caietele au nume? Eu credeam că toate sunt la fel.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Caietul tip II are pe fiecare rând mai multe linii ajutătoare. Literele mici, ca a, o, e, stau cuminți în spațiul din mijloc.', s: { obiecte: litere(['la']) } },
  { c: 'B', poza: 'arata', t: 'Unele litere au bucle care urcă în spațiul de sus: l, b, d, h, t. Altele au codițe care coboară în spațiul de jos: g, j, p.', s: { obiecte: litere(['ll', 'lg']) } },
  { c: 'B', poza: 'arata', t: 'Literele mari urcă și ele în spațiul de sus. Liniile ne ajută să facem toate literele la fel de înalte.' },
  { c: 'B', q: { text: 'Unde coboară codița literei p?', rostit: null, var: ['în spațiul de jos', 'în spațiul de sus', 'pe margine'], corect: 'în spațiul de jos', bine: 'Bravo! Codițele literelor g, j, p coboară în spațiul de jos.', rau: 'Codița literei p coboară în spațiul de jos al rândului.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Caietul dictando are pe fiecare rând o singură linie. Nu mai avem linii ajutătoare, așa că măsurăm cu ochiul înălțimea literelor.', s: { obiecte: [{ k: 'cd', e: '📓', x: 312, y: 150, m: 130, l: 'o linie pe rând' }] } },
  { c: 'C', poza: 'bucuros', t: 'Ca la cei mari! Scriu direct pe linie.' },
  { c: 'B', poza: 'arata', t: 'Exact. În dictando scriem mai mărunt și mai repede, de aceea îl folosim când scrisul nostru e sigur. Literele stau toate pe linie, ca pe o bancă.' },
  { c: 'B', q: { text: 'Câte linii are un rând în caietul dictando?', rostit: null, var: ['una', 'trei', 'niciuna'], corect: 'una', bine: 'Corect! Dictando are o singură linie pe rând.', rau: 'Caietul dictando are o singură linie pe fiecare rând.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum copiem un text din carte. Sus, în dreapta, data. La mijlocul rândului, titlul textului.', s: { obiecte: pagina(['data', 'titlu'], ['titlu']) } },
  { c: 'B', poza: 'arata', t: 'Sub titlu, spre dreapta, scriem autorul, adică numele celui care a scris textul. Textul acesta l-am scris eu, deci autorul este Bipo!', s: { obiecte: pagina(['data', 'titlu', 'autor'], ['autor']) } },
  { c: 'B', q: { text: 'Cine este autorul unui text?', rostit: null, var: ['cel care l-a scris', 'cel care îl citește', 'eroul poveștii'], corect: 'cel care l-a scris', bine: 'Perfect! Autorul este cel care a scris textul.', rau: 'Autorul este persoana care a scris textul.' } },
  { c: 'B', poza: 'arata', t: 'Textul începe cu alineat. Și ceva nou: de fiecare dată când în carte începe o idee nouă cu alineat, și noi trecem pe rând nou, tot cu alineat.', s: { obiecte: pagina(['data', 'titlu', 'autor', 'r1', 'r2', 'r3'], ['r1']) } },
  { c: 'B', q: { text: 'Când facem un alineat nou?', rostit: null, var: ['la o idee nouă', 'după fiecare cuvânt', 'niciodată'], corect: 'la o idee nouă', bine: 'Bravo! Fiecare idee nouă începe pe rând nou, cu alineat.', rau: 'Facem alineat nou când începe o idee nouă, la fel ca în carte.' } },
  { c: 'B', q: { text: 'Unde scriem numele autorului?', rostit: null, var: ['sub titlu, spre dreapta', 'pe margine', 'înaintea datei'], corect: 'sub titlu, spre dreapta', bine: 'Corect! Autorul stă sub titlu, spre dreapta.', rau: 'Numele autorului îl scriem sub titlu, spre dreapta.' }, s: { obiecte: pagina(['data', 'titlu', 'autor', 'r1', 'r2', 'r3']) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată o pagină frumoasă.', s: { obiecte: [], card: { titlu: '⭐ Pagina caietului', randuri: ['Tip II: literele mici la mijloc, cozile sus sau jos.', 'Dictando: o singură linie pe rând.', 'Data, titlul, autorul, apoi textul cu alineate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Data sus în dreapta, titlul la mijloc, autorul sub titlu spre dreapta, apoi textul cu alineat.' });
  return [
    e('În ce spațiu stă litera mică o, în caietul tip II?', null, 'în cel din mijloc', ['în cel de sus', 'pe margine']),
    e('Care literă urcă în spațiul de sus?', null, 'l', ['a', 'o']),
    e('Ce caiet are o singură linie pe rând?', null, 'dictando', ['tip II', 'de desen']),
    e('Cum se numește cel care a scris textul?', null, 'autorul', ['cititorul', 'titlul']),
    e('Ce scriem imediat după titlu, când copiem din carte?', null, 'numele autorului', ['semnătura', 'data']),
    e('Ce facem când începe o idee nouă?', null, 'un alineat nou', ['un desen', 'un titlu nou']),
  ];
}
