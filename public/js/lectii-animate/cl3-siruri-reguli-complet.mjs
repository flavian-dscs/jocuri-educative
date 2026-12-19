// Matematică, clasa a III-a (varianta Completă): șiruri de numere și modele repetitive: șirul și termenii lui, regula, șir crescător
// și descrescător, pași mari, dublarea și înjumătățirea, doi pași care se repetă, diferențe care cresc, termenul lipsă din mijloc (cu probă),
// construirea unui șir după o regulă dată, un termen îndepărtat fără a scrie tot șirul, capcanele (prea puțini termeni, sensul pasului,
// grupul numărat greșit), aplicații: calendarul, pătrate din bețe. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-siruri-reguli-complet', baza: 'cl3-siruri-reguli', titlu: 'Șiruri de numere: găsim regula ascunsă', icon: '🔍', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-siruri-reguli'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un șir de numere pe cartonașe, la distanțe egale; `dif` = ce scriem între doi vecini (de exemplu „+25”); `lum` = pozițiile luminate;
// `loc` = scriem sub fiecare termen locul lui în șir
const sir = (numere, { dif = [], y = 150, lum = [], loc = false } = {}) => {
  const x = (i) => Math.round((624 * (i + 1)) / (numere.length + 1));
  const m = numere.length > 6 ? 30 : 36;
  return [
    ...numere.map((n, i) => ({ k: `n${i}`, w: String(n), box: true, bg: n === '?' ? '#fde68a' : '#fffbea', m, x: x(i), y, lumina: n === '?' || lum.includes(i), ...(loc ? { l: `locul ${i + 1}` } : {}) })),
    ...dif.map((d, i) => ({ k: `d${i}`, w: d, m: 22, c: '#86efac', x: Math.round((x(i) + x(i + 1)) / 2), y: y - 62 })),
  ];
};
// modelul cerc roșu, pătrat albastru, pătrat albastru, repetat; `lum` = locurile luminate
const FORME = ['🔴', '🟦', '🟦'];
const model = (cate, { lum = [] } = {}) => Array.from({ length: cate }, (_, i) => ({ k: `f${i}`, e: FORME[i % 3], l: String(i + 1), m: 40, x: 38 + i * 61, y: 150, lumina: lum.includes(i + 1) }));
// pătrate lipite în linie, desenate din bețe
const betisoare = (cate) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cate * 60 + 10} 70"><g stroke="#fde68a" stroke-width="5" stroke-linecap="round">${Array.from({ length: cate }, (_, i) => `<line x1="${5 + i * 60}" y1="5" x2="${65 + i * 60}" y2="5"/><line x1="${5 + i * 60}" y1="65" x2="${65 + i * 60}" y2="65"/><line x1="${65 + i * 60}" y1="5" x2="${65 + i * 60}" y2="65"/>`).join('')}<line x1="5" y1="5" x2="5" y2="65"/></g></svg>`)}`;
const PATRATE = [1, 2, 3].map((c, i) => ({ k: `pb${c}`, img: betisoare(c), m: c * 60 + 10, h: 70, x: [90, 250, 470][i], y: 80, l: `${c} ${c === 1 ? 'pătrat' : 'pătrate'}` }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem detectivi de șiruri. Găsim regula ascunsă, completăm termenii care lipsesc și construim șiruri noi.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja șirurile din doi în doi și din zece în zece. Ce poate fi mai greu de atât?' },
  { c: 'B', poza: 'arata', t: 'Întâi, cuvintele detectivului. Un șir este o listă de numere așezate într-o anumită ordine. Fiecare număr din șir se numește termen: primul termen, al doilea termen și așa mai departe.', s: { obiecte: sir([5, 10, 15, 20], { loc: true }) } },
  { c: 'B', poza: 'arata', t: 'Regula ne spune cum trecem de la un termen la următorul. Dacă termenii cresc, șirul este crescător. Dacă scad, șirul este descrescător.', s: { obiecte: [], creta: ['5, 10, 15, 20 … crescător: +5', '40, 30, 20, 10 … descrescător: −10'], cretaY: 130 } },
  { c: 'B', q: { text: '30, 27, 24, 21. Șirul este…', rostit: 'Treizeci, douăzeci și șapte, douăzeci și patru, douăzeci și unu. Cum este acest șir?', var: ['descrescător', 'crescător'], corect: 'descrescător', bine: 'Bravo! Termenii scad, de fiecare dată cu trei. Șirul este descrescător.', rau: 'Termenii se micșorează: din treizeci scădem trei și tot așa. Un șir în care termenii scad este descrescător.' }, s: { obiecte: sir([30, 27, 24, 21]), creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pașii pot fi mari. Uite: o sută douăzeci, o sută patruzeci și cinci, o sută șaptezeci. Calculăm diferența dintre doi vecini: fiecare termen crește cu douăzeci și cinci.', s: { obiecte: sir([120, 145, 170], { dif: ['+25', '+25'] }) } },
  { c: 'B', poza: 'arata', t: 'Un detectiv bun nu se uită doar la primii doi termeni. Verificăm diferența la toate perechile de vecini. Dacă este aceeași peste tot, am găsit regula.', s: { obiecte: sir([120, 145, 170, 195], { dif: ['+25', '+25', '+25'], lum: [0, 1, 2, 3] }) } },
  { c: 'B', q: { text: '1000, 1250, 1500, ?', rostit: 'O mie, o mie două sute cincizeci, o mie cinci sute. Ce număr urmează?', var: [1750, 1550, 2000], corect: 1750, bine: 'Corect! Pasul este de două sute cincizeci: o mie cinci sute plus două sute cincizeci egal o mie șapte sute cincizeci.', rau: 'Diferența dintre vecini este două sute cincizeci. O mie cinci sute plus două sute cincizeci fac o mie șapte sute cincizeci.' }, s: { obiecte: sir([1000, 1250, 1500, '?']) } },
  { c: 'B', poza: 'arata', t: 'Un șir poate și să scadă cu pași mari: trei mii șase sute, trei mii trei sute, trei mii, două mii șapte sute. Aici scădem de fiecare dată trei sute.', s: { obiecte: sir([3600, 3300, 3000, 2700], { dif: ['−300', '−300', '−300'] }) } },
  { c: 'B', poza: 'arata', t: 'Uneori pasul nu rămâne același. În șirul trei, șase, doisprezece, douăzeci și patru, fiecare termen se dublează, adică îl înmulțim cu doi.', s: { obiecte: sir([3, 6, 12, 24], { dif: ['× 2', '× 2', '× 2'] }) } },
  { c: 'B', poza: 'arata', t: 'Regula poate fi și o împărțire. În șirul optzeci, patruzeci, douăzeci, zece, fiecare termen este jumătatea celui dinainte. Împărțim mereu la doi.', s: { obiecte: sir([80, 40, 20, 10], { dif: [': 2', ': 2', ': 2'] }) } },
  { c: 'B', q: { text: '2, 6, 18, ?', rostit: 'Doi, șase, optsprezece. Ce număr urmează?', var: [54, 36, 22], corect: 54, bine: 'Bravo! Fiecare termen se înmulțește cu trei. Optsprezece ori trei egal cincizeci și patru.', rau: 'Diferențele nu sunt egale, deci căutăm o înmulțire: doi ori trei fac șase, șase ori trei fac optsprezece. Optsprezece ori trei fac cincizeci și patru.' }, s: { obiecte: sir([2, 6, 18, '?'], { dif: ['× 3', '× 3', '?'] }) } },
  { c: 'B', poza: 'arata', t: 'Alt șir ascuns: unu, patru, trei, șase, cinci, opt. Aici regula are doi pași care se repetă: adunăm trei, apoi scădem unu.', s: { obiecte: sir([1, 4, 3, 6, 5, 8], { dif: ['+3', '−1', '+3', '−1', '+3'] }) } },
  { c: 'B', poza: 'arata', t: 'Și un șir care crește tot mai repede: unu, doi, patru, șapte, unsprezece. Diferențele sunt unu, doi, trei, patru. Ele cresc și ele, după o regulă!', s: { obiecte: sir([1, 2, 4, 7, 11], { dif: ['+1', '+2', '+3', '+4'] }) } },
  { c: 'B', q: { text: '1, 2, 4, 7, 11, ?', rostit: 'Unu, doi, patru, șapte, unsprezece. Ce număr urmează?', var: [16, 15, 14], corect: 16, bine: 'Perfect! Următoarea diferență este cinci: unsprezece plus cinci egal șaisprezece.', rau: 'Diferențele sunt unu, doi, trei, patru, deci urmează cinci. Unsprezece plus cinci fac șaisprezece.' }, s: { obiecte: sir([1, 2, 4, 7, 11, '?'], { dif: ['+1', '+2', '+3', '+4', '?'] }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori lipsește un termen din mijlocul șirului. Avem patruzeci și cinci, cincizeci și doi, un termen lipsă, șaizeci și șase, șaptezeci și trei. Cum îl afli?', s: { obiecte: sir([45, 52, '?', 66, 73]) } },
  { c: 'C', poza: 'gandeste', t: 'Calculez diferența dintre doi vecini pe care îi știu: cincizeci și doi minus patruzeci și cinci egal șapte. Deci lipsește cincizeci și doi plus șapte, adică cincizeci și nouă.', s: { obiecte: sir([45, 52, 59, 66, 73], { dif: ['+7', '+7', '+7', '+7'], lum: [2] }) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Facem și proba: cincizeci și nouă plus șapte egal șaizeci și șase, exact termenul următor. Regula se potrivește peste tot.' },
  { c: 'B', q: { text: '96, 88, ?, 72, 64', rostit: 'Nouăzeci și șase, optzeci și opt, un termen lipsă, șaptezeci și doi, șaizeci și patru. Ce număr lipsește?', var: [80, 78, 82], corect: 80, bine: 'Corect! Șirul scade cu opt: optzeci și opt minus opt egal optzeci. Proba: optzeci minus opt egal șaptezeci și doi.', rau: 'Diferența este opt și șirul scade. Optzeci și opt minus opt egal optzeci, iar optzeci minus opt dă șaptezeci și doi.' }, s: { obiecte: sir([96, 88, '?', 72, 64]) } },
  { c: 'B', poza: 'arata', t: 'Acum construim noi un șir, după o regulă dată. Regula: începem de la șapte și adunăm de fiecare dată nouă. Primii termeni sunt șapte, șaisprezece, douăzeci și cinci, treizeci și patru.', s: { obiecte: sir([7, 16, 25, 34], { dif: ['+9', '+9', '+9'] }) } },
  { c: 'B', q: { text: 'Începem de la 100 și scădem 15. Al patrulea termen este…', rostit: 'Construim un șir: începem de la o sută și scădem de fiecare dată cincisprezece. Care este al patrulea termen?', var: [55, 70, 40], corect: 55, bine: 'Bravo! O sută, optzeci și cinci, șaptezeci, cincizeci și cinci. Al patrulea termen este cincizeci și cinci.', rau: 'Scriem pe rând: o sută, apoi optzeci și cinci, apoi șaptezeci, apoi cincizeci și cinci. Primul termen este chiar o sută.' }, s: { obiecte: sir([100, '?', '?', '?'], { loc: true }) } },
  { c: 'B', poza: 'arata', t: 'Putem afla un termen îndepărtat fără să scriem tot șirul. În șirul cinci, zece, cincisprezece, fiecare termen este locul lui înmulțit cu cinci. Al zecelea termen este zece ori cinci, adică cincizeci.', s: { obiecte: sir([5, 10, 15, 20], { loc: true }), creta: ['locul 1: 1 × 5 = 5', 'locul 4: 4 × 5 = 20', '!locul 10: 10 × 5 = 50'], cretaY: 250 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne grăbim după prea puțini termeni. Unu, doi, patru poate continua cu opt, dacă dublăm. Dar poate continua și cu șapte, dacă diferențele cresc. Ne trebuie mai mulți termeni ca să fim siguri.', s: { obiecte: [], creta: ['1, 2, 4, 8, 16 … dublăm', '1, 2, 4, 7, 11 … +1, +2, +3, +4'], cretaY: 130 } },
  { c: 'B', q: { text: '1, 2, 4, 8, ?', rostit: 'Unu, doi, patru, opt. Ce număr urmează?', var: [16, 11, 12], corect: 16, bine: 'Corect! Cu patru termeni vedem clar regula: fiecare termen se dublează. Opt ori doi egal șaisprezece.', rau: 'Patru ori doi fac opt, deci termenii se dublează. Următorul este opt ori doi, adică șaisprezece.' }, s: { obiecte: sir([1, 2, 4, 8, '?'], { dif: ['× 2', '× 2', '× 2', '?'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: sensul pasului. În șirul cinci sute, patru sute șaptezeci și cinci, patru sute cincizeci, termenii scad. Următorul este patru sute douăzeci și cinci, nu patru sute șaptezeci și cinci. Verifică mereu dacă șirul crește sau scade.', s: { obiecte: sir([500, 475, 450, 425], { dif: ['−25', '−25', '−25'], lum: [3] }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană, la modele: numărăm greșit grupul care se repetă. În modelul cerc roșu, pătrat albastru, pătrat albastru, grupul are trei elemente, nu două.', s: { obiecte: model(9) } },
  { c: 'B', poza: 'arata', t: 'Pentru locul zece nu desenăm tot. Numărăm din trei în trei: grupurile se termină pe locurile trei, șase și nouă. Locul zece începe un grup nou, deci acolo stă un cerc roșu.', s: { obiecte: model(10, { lum: [3, 6, 9, 10] }) } },
  { c: 'B', q: { text: 'Ce formă stă pe locul 14?', rostit: 'În același model, ce formă stă pe locul paisprezece?', var: ['pătrat albastru', 'cerc roșu'], corect: 'pătrat albastru', bine: 'Bravo! Locul doisprezece încheie un grup. Pe locul treisprezece vine cercul roșu, iar pe locul paisprezece, un pătrat albastru.', rau: 'Grupurile se termină pe locurile nouă și doisprezece. Apoi vin cercul roșu, pe locul treisprezece, și pătratul albastru, pe locul paisprezece.' }, s: { obiecte: model(10, { lum: [10] }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Șirurile apar și în calendar. O săptămână are șapte zile. Dacă prima zi de luni a lunii este pe trei, următoarele zile de luni sunt pe zece, șaptesprezece, douăzeci și patru și treizeci și unu.', s: { obiecte: [{ k: 'cal', e: '📅', m: 60, x: 312, y: 50 }, ...sir([3, 10, 17, 24, 31], { dif: ['+7', '+7', '+7', '+7'], y: 190 })] } },
  { c: 'B', q: { text: 'Prima marți din lună este pe 2. Pe ce dată este a treia marți?', rostit: 'Ana are antrenament în fiecare marți. Prima marți din lună este pe doi. Pe ce dată este a treia marți?', var: [16, 9, 23], corect: 16, bine: 'Corect! Doi, nouă, șaisprezece. Adunăm șapte zile de fiecare dată.', rau: 'Marțea se repetă din șapte în șapte zile: doi, apoi nouă, apoi șaisprezece. A treia marți este pe șaisprezece.' }, s: { obiecte: [{ k: 'cal', e: '📅', m: 60, x: 312, y: 50 }, ...sir([2, '?', '?'], { y: 190, loc: true })] } },
  { c: 'B', poza: 'arata', t: 'Și desenele pot ascunde un șir. Un pătrat făcut din bețe are patru bețe. Când lipim al doilea pătrat, latura comună există deja, deci adăugăm doar trei bețe. Pentru fiecare pătrat nou, adăugăm încă trei.', s: { obiecte: PATRATE, creta: ['1 pătrat: 4 bețe', '2 pătrate: 7 bețe', '3 pătrate: 10 bețe', '!4 pătrate: 13 bețe'], cretaY: 200 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit la diferențe și le verific la toți vecinii. Dacă nu se potrivesc, caut o înmulțire, o împărțire sau doi pași care se repetă. La modele, număr grupurile.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum găsim regula unui șir.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Găsim regula', randuri: ['Fiecare număr dintr-un șir se numește termen.', 'Calculăm diferența dintre vecini și o verificăm la toți termenii.', 'Regula poate fi și o înmulțire sau o împărțire: 3, 6, 12, 24.', 'Termenul lipsă îl aflăm din regulă, apoi facem proba cu vecinul următor.', 'La modele, găsim grupul care se repetă și numărăm grupurile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Calculează diferența dintre vecini. Verifică dacă termenii se înmulțesc sau dacă doi pași se repetă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('250, 500, 750, ?', 'Două sute cincizeci, cinci sute, șapte sute cincizeci. Ce număr urmează?', 1000, [800, 1250]),
    b('9000, 8500, 8000, ?', 'Nouă mii, opt mii cinci sute, opt mii. Ce număr urmează?', 7500, [7000, 7900]),
    b('5, 10, 20, 40, ?', 'Cinci, zece, douăzeci, patruzeci. Ce număr urmează?', 80, [45, 60]),
    // mediu
    e('33, 40, ?, 54, 61', 'Treizeci și trei, patruzeci, un termen lipsă, cincizeci și patru, șaizeci și unu. Ce număr lipsește?', 47, [44, 50], 'Află diferența dintre doi vecini cunoscuți, apoi fă proba cu vecinul următor.'),
    e('2, 7, 5, 10, 8, ?', 'Doi, șapte, cinci, zece, opt. Ce număr urmează?', 13, [6, 11], 'Uită-te la pași: unul crește, celălalt scade, și se repetă.'),
    e('⭐🌙🌙 ⭐🌙🌙 … Ce stă pe locul 11?', 'Modelul este: stea, lună, lună, și apoi se repetă. Ce stă pe locul unsprezece?', 'lună', ['stea'], 'Grupul are trei elemente. Numără din trei în trei.'),
    // de gândire
    e('4, 8, 12, 16, … Al 20-lea termen este…', 'În șirul patru, opt, doisprezece, șaisprezece, și așa mai departe, care este al douăzecilea termen?', 80, [24, 84], 'Fiecare termen este locul lui înmulțit cu patru.'),
    e('Pătrate lipite în linie: 1 pătrat = 4 bețe, 2 pătrate = 7 bețe. Câte bețe pentru 5 pătrate?', 'Lipim pătrate din bețe, în linie. Un pătrat are patru bețe, două pătrate au șapte bețe. De câte bețe avem nevoie pentru cinci pătrate?', 16, [20, 13], 'Fiecare pătrat nou adaugă trei bețe.'),
  ];
}
