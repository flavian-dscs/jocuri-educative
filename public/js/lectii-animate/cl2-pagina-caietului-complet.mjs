// Comunicare în limba română, clasa a II-a (varianta Completă): pagina caietului, pe larg – caietul tip II (cele trei
// spații ale rândului; literele mici la mijloc, literele care urcă, cele care coboară, litera f care le face pe amândouă;
// literele mari; înclinarea și spațiul dintre cuvinte); caietul dictando (o linie, înălțimea măsurată cu ochiul);
// pagina în ordine: marginea, data (luna cu literă mică), titlul, autorul, alineatul, rândul liber între exerciții;
// capcane: despărțirea cuvântului la capăt de rând (doar între silabe, cu cratimă), corectura curată, scrisul pe margine.
// Varianta De bază: cl2-pagina-caietului. Text original: „Omul de zăpadă”, de Sorin Dumbravă (autor inventat). Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-pagina-caietului-complet', baza: 'cl2-pagina-caietului', titlu: 'Pagina caietului: tip II, dictando, titlu, autor', icon: '📒', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-pagina-caietului'] };
export const CAPITOLE = ['Pornim', 'Caietul tip II', 'Caietul dictando', 'Pagina în ordine', 'Capcane', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROZ = '#fecdd3', ALBASTRU = '#bfdbfe', GRI = '#94a3b8';
// un cartonaș așezat cu marginea din stânga la x0 (lățimea, estimată după numărul de litere)
const stanga = (k, w, x0, y, m, alt = {}) => ({ k, w, box: true, m, x: Math.round(x0 + (w.length * m * 0.52) / 2 + 10), y, ...alt });

// rândul caietului tip II: legenda celor trei spații (stânga) și literele așezate pe înălțimea lor (dreapta)
const SPATII = [
  { k: 'ss', w: 'spațiul de sus', box: true, bg: ALBASTRU, m: 16, x: 110, y: 120 },
  { k: 'sm', w: 'spațiul din mijloc', box: true, bg: GALBEN, m: 16, x: 110, y: 200 },
  { k: 'sj', w: 'spațiul de jos', box: true, bg: ALBASTRU, m: 16, x: 110, y: 280 },
];
const Y = { mij: 200, sus: 160, jos: 240 };
const LITERE = [['a', 'mij'], ['o', 'mij'], ['m', 'mij'], ['l', 'sus'], ['b', 'sus'], ['g', 'jos'], ['p', 'jos']].map(([w, h], i) => ({ k: `l${w}`, w, box: true, m: 34, x: 260 + i * 54, y: Y[h] }));
const rand2 = (lumina = [], spatii = []) => [
  ...cu(SPATII, spatii, { lumina: true }),
  ...LITERE.map((o) => ({ ...o, lumina: lumina.includes(o.w) })),
];
const LITERA_F = [...cu(SPATII, ['ss', 'sm', 'sj'], { lumina: true }), { k: 'lf', w: 'f', box: true, bg: GALBEN, m: 120, x: 420, y: 200, l: 'urcă și coboară', lumina: true }];

// spațiul dintre cuvinte: cât o literă o
const CUVINTE = [
  { k: 'w1', w: 'Mara', box: true, m: 30, x: 150, y: 170 },
  { k: 'o1', w: 'o', m: 26, c: GRI, x: 236, y: 170 },
  { k: 'w2', w: 'scrie', box: true, m: 30, x: 322, y: 170 },
  { k: 'o2', w: 'o', m: 26, c: GRI, x: 414, y: 170 },
  { k: 'w3', w: 'frumos.', box: true, m: 30, x: 510, y: 170 },
  { k: 'inc', e: '🌾🌾🌾', x: 312, y: 300, m: 50, l: 'toate literele, înclinate la fel' },
];

const DICTANDO = [
  { k: 'cd', e: '📓', x: 110, y: 200, m: 110, l: 'o linie pe rând' },
  stanga('d1', 'Literele mici stau pe linie.', 210, 130, 20),
  stanga('d2', 'Cozile urcă sau coboară,', 210, 200, 20),
  stanga('d3', 'dar nu ating rândul vecin.', 210, 255, 20),
];

// pagina: marginea, data, titlul, autorul și textul cu două alineate
const PAGINA = {
  marg: { k: 'marg', w: 'margine', box: true, bg: '#fecaca', m: 13, x: 36, y: 200 },
  data: { k: 'data', w: '20 decembrie 2026', box: true, m: 16, x: 510, y: 32 },
  titlu: { k: 'titlu', w: 'Omul de zăpadă', box: true, bg: GALBEN, m: 26, x: 330, y: 88 },
  autor: { k: 'autor', w: 'de Sorin Dumbravă', box: true, bg: ALBASTRU, m: 16, x: 470, y: 136 },
  r1: stanga('r1', 'Azi-noapte a nins mult. Curtea e albă.', 130, 195, 17),
  r2: stanga('r2', 'Radu și Ema au ieșit afară, în zăpadă.', 130, 255, 17),
  r3: stanga('r3', 'Au făcut un om mare, cu nas de morcov.', 82, 305, 17),
};
const pagina = (chei, lumina = []) => ['marg', ...chei].map((k) => ({ ...PAGINA[k], lumina: lumina.includes(k) }));
const TOT = ['data', 'titlu', 'autor', 'r1', 'r2', 'r3'];

const DATE = [
  { k: 'd1', w: '20 Decembrie 2026', l: 'prima', box: true, m: 24, x: 312, y: 90 },
  { k: 'd2', w: '20 decembrie 2026', l: 'a doua', box: true, m: 24, x: 312, y: 190 },
  { k: 'd3', w: 'decembrie 20 2026', l: 'a treia', box: true, m: 24, x: 312, y: 290 },
];

// două exerciții, cu un rând liber între ele
const EXERCITII = [
  stanga('e1', 'Exercițiul 1', 82, 60, 18, { bg: VERDE }),
  stanga('e1a', 'Scrie trei nume de flori:', 110, 110, 18),
  stanga('e1b', 'lalea, trandafir, ghiocel.', 82, 158, 18),
  { k: 'lib', w: '. . . . . rând liber . . . . .', m: 16, c: GALBEN, x: 312, y: 210 },
  stanga('e2', 'Exercițiul 2', 82, 262, 18, { bg: VERDE }),
  stanga('e2a', 'Scrie o propoziție despre iarnă.', 110, 312, 18),
];

const CORECTURA = [
  { k: 'gr', w: 'Rau', box: true, bg: ROZ, tai: true, m: 34, x: 230, y: 150, l: 'greșit' },
  { k: 'bun', w: 'Radu', box: true, bg: VERDE, m: 34, x: 400, y: 150, l: 'corect, alături' },
  { k: 'mz', e: '🌀', x: 312, y: 300, m: 60, l: 'nu mâzgălim' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem un tur mare al paginii de caiet: cele două caiete, înălțimea literelor, data, titlul, autorul și câteva capcane.', s: { obiecte: rand([['c2', '📒', 'tip II'], ['cd', '📓', 'dictando'], ['pag', '📄', 'pagina'], ['cr', '✏️', 'scrisul']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu scriu deja în caiet de doi ani. Ce mai am de învățat?' },
  { c: 'B', poza: 'bucuros', t: 'Multe lucruri mici, care fac pagina ușor de citit. Când pagina e ordonată, găsești repede ce ai scris. Și doamna învățătoare se bucură!' },

  // Caietul tip II
  { cap: 1, c: 'B', poza: 'arata', t: 'Un rând din caietul tip II are trei spații: sus, la mijloc și jos. Liniile subțiri ne arată cât de înaltă să fie fiecare literă.', s: { obiecte: rand2([], ['ss', 'sm', 'sj']) } },
  { c: 'B', poza: 'arata', t: 'Spațiul din mijloc este casa literelor mici: a, o, m, e, u, n. Ele nu ies din spațiul lor, nici în sus, nici în jos.', s: { obiecte: rand2(['a', 'o', 'm'], ['sm']) } },
  { c: 'B', poza: 'arata', t: 'Unele litere urcă în spațiul de sus: l, b, d, h, k. Altele coboară în spațiul de jos: g, j, p, y. Corpul lor stă tot în mijloc.', s: { obiecte: rand2(['l', 'b', 'g', 'p'], ['ss', 'sj']) } },
  { c: 'B', poza: 'arata', t: 'Litera f este specială. Ea urcă în spațiul de sus și coboară în spațiul de jos. Deci ocupă toate cele trei spații.', s: { obiecte: LITERA_F } },
  { c: 'B', q: { text: 'Care literă ocupă toate cele trei spații?', rostit: null, var: ['f', 'g', 'a'], corect: 'f', bine: 'Bravo! Litera f urcă sus și coboară jos. Litera g doar coboară, iar a stă la mijloc.', rau: 'Litera g doar coboară. Toate cele trei spații le ocupă litera f.' } },
  { c: 'B', poza: 'arata', t: 'Literele mari ocupă spațiul din mijloc și pe cel de sus. Așa deosebim ușor litera A mare de litera a mică.', s: { obiecte: rand2(['l', 'b'], ['ss', 'sm']) } },
  { c: 'B', poza: 'arata', t: 'Toate literele se înclină puțin spre dreapta, la fel, ca spicele în vânt. Între două cuvinte lăsăm un spațiu cât o literă o.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Cât spațiu lăsăm între două cuvinte?', rostit: null, var: ['cât o literă o', 'cât un rând', 'deloc'], corect: 'cât o literă o', bine: 'Corect! Cu un spațiu cât o literă o, cuvintele nu se lipesc și nici nu fug unul de altul.', rau: 'Dacă nu lăsăm spațiu, cuvintele se lipesc. Lăsăm cât o literă o.' } },

  // Caietul dictando
  { cap: 2, c: 'B', poza: 'arata', t: 'Caietul dictando are o singură linie pe fiecare rând. Literele mici stau pe linie, iar înălțimea lor o măsurăm cu ochiul.', s: { obiecte: DICTANDO } },
  { c: 'B', poza: 'arata', t: 'Literele care urcă sau coboară sunt mai lungi. Dar cozile lor nu ating rândul de deasupra și nici pe cel de dedesubt.', s: { obiecte: cu(DICTANDO, ['d2', 'd3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce n-am început direct cu dictando?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că tipul doi te-a învățat mărimea fiecărei litere. Acum mâna ta o știe pe de rost. Așa poți scrie în dictando mai mărunt și mai repede.' },
  { c: 'B', q: { text: 'Cum hotărâm înălțimea literelor în caietul dictando?', rostit: null, var: ['cu ochiul', 'cu liniile ajutătoare', 'cu rigla'], corect: 'cu ochiul', bine: 'Bravo! Dictando nu are linii ajutătoare, așa că măsurăm cu ochiul.', rau: 'Liniile ajutătoare sunt în tip II. În dictando măsurăm înălțimea cu ochiul.' } },

  // Pagina în ordine
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum așezăm o pagină întreagă. Pe stânga, caietul are o margine. Pe margine nu scriem noi: acolo doamna învățătoare face observații.', s: { obiecte: pagina([], ['marg']) } },
  { c: 'B', poza: 'arata', t: 'Sus, în dreapta, scriem data: ziua, luna și anul. Luna o scriem cu literă mică: douăzeci decembrie.', s: { obiecte: pagina(['data'], ['data']) } },
  { c: 'B', poza: 'arata', t: 'Pe rândul următor, la mijloc, scriem titlul. Sub el, spre dreapta, autorul. Textul de azi l-a scris Sorin Dumbravă, un autor inventat de mine.', s: { obiecte: pagina(['data', 'titlu', 'autor'], ['titlu', 'autor']) } },
  { c: 'C', poza: 'gandeste', t: 'Eu aș pune titlul pe margine, ca să se vadă bine!' },
  { c: 'B', poza: 'arata', t: 'Pe margine nu scriem nimic, nici titlul. Titlul se vede bine la mijloc, pentru că stă singur pe rândul lui.', s: { obiecte: pagina(['data', 'titlu', 'autor'], ['titlu']) } },
  { c: 'B', poza: 'arata', t: 'Textul are două idei: ninsoarea și joaca copiilor. Fiecare idee începe cu alineat: rând nou, puțin mai la dreapta. Al treilea rând continuă ideea, deci pornește de la margine.', s: { obiecte: pagina(TOT, ['r1', 'r2']) } },
  { c: 'B', q: { text: 'Privește tabla. Care dată este scrisă corect?', rostit: null, var: ['a doua', 'prima', 'a treia'], corect: 'a doua', bine: 'Corect! Întâi ziua, apoi luna, cu literă mică, apoi anul.', rau: 'Luna se scrie cu literă mică, iar ordinea este: ziua, luna, anul. E corectă a doua.' }, s: { obiecte: DATE } },
  { c: 'B', poza: 'arata', t: 'Când lucrăm mai multe exerciții pe aceeași pagină, lăsăm un rând liber între ele. Așa exercițiile nu se amestecă.', s: { obiecte: EXERCITII } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: un cuvânt nu mai încape pe rând. Nu îl înghesuim. Îl despărțim în silabe: o parte rămâne pe rând, cu o cratimă, iar restul trece pe rândul următor.', s: { obiecte: [{ k: 'om', e: '⛄', x: 540, y: 320, m: 70 }], creta: ['Copiii au făcut un om de ză-', 'padă cu nas de morcov.'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să despart și așa: zăp, cratimă, adă?' },
  { c: 'B', poza: 'arata', t: 'Nu, despărțim doar între silabe: ză-pa-dă. Deci ză, cratimă, apoi padă. Sau zăpa, cratimă, apoi dă.' },
  { c: 'B', q: { text: 'Cum despărțim corect cuvântul pădure la capăt de rând?', rostit: null, var: ['pă-dure', 'păd-ure', 'p-ădure'], corect: 'pă-dure', bine: 'Bravo! Pădure are silabele pă-du-re, iar cratima stă între două silabe.', rau: 'Silabele sunt pă-du-re. Despărțim între silabe: pă, cratimă, dure.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: am greșit un cuvânt. Nu mâzgălim și nu rupem foaia. Tăiem cuvântul cu o linie dreaptă și scriem alături forma corectă.', s: { obiecte: CORECTURA, creta: [] } },
  { c: 'B', q: { text: 'Ai scris greșit un cuvânt. Ce faci?', rostit: null, var: ['îl tai cu o linie', 'mâzgălesc tot', 'rup foaia'], corect: 'îl tai cu o linie', bine: 'Perfect! O linie dreaptă, apoi cuvântul bun alături. Pagina rămâne curată.', rau: 'Mâzgăleala murdărește pagina. Tăiem cuvântul cu o singură linie și scriem alături forma bună.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum arată o pagină frumoasă de caiet.', s: { obiecte: [], card: { titlu: '⭐ Pagina caietului', randuri: ['Tip II: trei spații, iar literele mici stau la mijloc.', 'Unele litere urcă, altele coboară, iar f le face pe amândouă.', 'Dictando: o linie pe rând, înălțimea o măsurăm cu ochiul.', 'Data sus în dreapta, titlul la mijloc, autorul sub titlu.', 'Alineat la idee nouă, rând liber între exerciții, nimic pe margine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te la spațiile rândului, la dată, titlu, autor și alineat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte spații are un rând din caietul tip II?', null, 'trei', ['unul', 'cinci'], 'Spațiul de sus, cel din mijloc și cel de jos.'),
    b('În caietul tip II, unde stă litera mică e?', null, 'în spațiul din mijloc', ['în spațiul de sus', 'pe margine'], 'Literele mici fără cozi stau în mijloc.'),
    b('Unde scriem titlul?', null, 'la mijlocul rândului', ['pe margine', 'în colțul de jos'], 'Titlul stă singur pe rândul lui, la mijloc.'),
    // mediu
    e('Care literă coboară în spațiul de jos?', null, 'j', ['h', 'o'], 'Literele g, j, p și y au cozi care coboară.'),
    e('Cum scriem luna în dată?', null, 'cu literă mică', ['cu literă mare', 'pe margine'], 'Scriem, de exemplu: douăzeci decembrie.'),
    e('Care literă urcă sus și coboară jos?', null, 'f', ['b', 'p'], 'Doar o literă ocupă toate cele trei spații.'),
    // de gândire
    e('Cum despărțim la capăt de rând cuvântul fereastră?', null, 'fe-reastră', ['fer-eastră', 'f-ereastră'], 'Despărțim cuvântul în silabe: fe-reas-tră.'),
    e('Ai scris greșit un cuvânt în caiet. Cum îl corectezi?', null, 'îl tai cu o linie', ['îl mâzgălești', 'rupi foaia'], 'Pagina trebuie să rămână curată.'),
  ];
}
