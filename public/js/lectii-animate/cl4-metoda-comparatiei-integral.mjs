// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre metoda comparației – ce știm deja (pașii rezolvării
// unei probleme, „de atâtea ori mai multe bucăți, de atâtea ori mai mulți bani”); ce este metoda (două mărimi necunoscute,
// cele două situații scrise una sub alta, pe coloane, aducerea la același termen de comparație, eliminarea prin scădere,
// înlocuirea, proba); cazul în care o mărime este deja la fel; egalarea prin înmulțirea unui rând; egalarea prin înmulțirea
// ambelor rânduri și prin împărțire; eliminarea prin înlocuire („o carte costă cât trei caiete”); capcane; o problemă cu
// locuri, nu cu bani. Programa: „probleme care se rezolvă prin operațiile aritmetice cunoscute; metoda comparației”.
// Probleme originale. Variantele De bază și Completă: cl4-metoda-comparatiei(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-metoda-comparatiei-integral', baza: 'cl4-metoda-comparatiei', titlu: 'Probleme: metoda comparației', icon: '🔎', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-comparatiei'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este metoda comparației', 'O mărime e deja la fel', 'Egalăm un rând', 'Alte feluri de a egala', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = svg('<rect width="100" height="6" rx="3" fill="#ffffff"/>', 100, 6);
// enunțul problemei, rând cu rând, pe cartonașe
const enunt = (p, randuri, y = 70, dy = 55) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
// schema metodei: rândurile [cheie, [mărimea 1, mărimea 2, total]] una sub alta, pe trei coloane, cu capul de tabel deasupra;
// scad = semnul minus și linia sub ultimul rând; rez = rândul rezultat; tai = coloanele care dispar; lum = coloanele luminate;
// eti = { cheie: '× 2' } scris în dreapta rândului înmulțit
const XC = [150, 320, 490];
const schema = (cap, randuri, { scad = false, rez = null, tai = [], lum = [], eti = {}, y0 = 105, dy = 64 } = {}) => {
  const jos = y0 + (randuri.length - 1) * dy;
  return [
    ...cap.map((w, j) => ({ k: `h${j}`, w, m: 20, c: '#fde68a', x: XC[j], y: y0 - 55 })),
    ...randuri.flatMap(([k, r], i) => [
      ...r.map((w, j) => ({ k: `${k}${j}`, w, box: true, bg: '#fffbea', m: 22, x: XC[j], y: y0 + i * dy, tai: tai.includes(j), lumina: lum.includes(j) })),
      ...(eti[k] ? [{ k: `e${k}`, w: eti[k], m: 22, c: '#86efac', x: 592, y: y0 + i * dy }] : []),
    ]),
    ...(scad ? [{ k: 'semn', w: '−', m: 40, x: 45, y: jos }, { k: 'linie', img: LINIE, m: 490, h: 6, x: 320, y: jos + 38 }] : []),
    ...(rez ? rez.map((w, j) => (w ? { k: `z${j}`, w, box: true, bg: '#fde68a', m: 22, x: XC[j], y: jos + 80 } : null)).filter(Boolean) : []),
  ];
};
const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });

// Pornim: 1 suc + 1 brioșă; 1 suc + 2 brioșe, cu 4 lei mai mult
const SUC = [et('ieri', 'ieri: 🧃 + 🥐', 312, 90, '#fef3c7', 26), et('azi', 'azi: 🧃 + 🥐 + 🥐', 312, 170, '#fef3c7', 26)];
// problema 1: 3 caiete și 2 pixuri = 21 de lei; 3 caiete și 5 pixuri = 30 de lei (caiet 5 lei, pix 3 lei)
const CP = ['caiete', 'pixuri', 'lei'];
const C1 = ['a', ['3 caiete', '2 pixuri', '21 de lei']];
const C2 = ['b', ['3 caiete', '5 pixuri', '30 de lei']];
// problema 2: 2 kg de mere și 3 kg de pere = 34 de lei; 4 kg de mere și 5 kg de pere = 60 de lei (mere 5 lei, pere 8 lei)
const MP = ['mere', 'pere', 'lei'];
const M1 = ['m', ['2 kg de mere', '3 kg de pere', '34 de lei']];
const M1x2 = ['m', ['4 kg de mere', '6 kg de pere', '68 de lei']];
const M2 = ['n', ['4 kg de mere', '5 kg de pere', '60 de lei']];
// problema 3: 2 kg de cireșe și 3 kg de caise = 70 de lei; 3 kg de cireșe și 2 kg de caise = 80 de lei (cireșe 20, caise 10)
const CK = ['cireșe', 'caise', 'lei'];
const K1 = ['c', ['2 kg de cireșe', '3 kg de caise', '70 de lei']];
const K2 = ['d', ['3 kg de cireșe', '2 kg de caise', '80 de lei']];
const K1x3 = ['c', ['6 kg de cireșe', '9 kg de caise', '210 lei']];
const K2x2 = ['d', ['6 kg de cireșe', '4 kg de caise', '160 de lei']];
// problema 4: 6 pâini și 4 cornuri = 42 de lei; 3 pâini și 5 cornuri = 30 de lei (pâine 5 lei, corn 3 lei); egalăm prin împărțire
const PC = ['pâini', 'cornuri', 'lei'];
const P1 = ['p', ['6 pâini', '4 cornuri', '42 de lei']];
const P1i2 = ['p', ['3 pâini', '2 cornuri', '21 de lei']];
const P2 = ['r', ['3 pâini', '5 cornuri', '30 de lei']];
// problema 5 (înlocuirea): o carte costă cât 3 caiete; 2 cărți și 4 caiete = 50 de lei (caiet 5 lei, carte 15 lei)
// problema 6: 2 adulți și 3 copii = 95 de lei; 2 adulți și 1 copil = 65 de lei (adult 25 de lei, copil 15 lei)
const AC = ['adulți', 'copii', 'lei'];
const T1 = ['t', ['2 adulți', '3 copii', '95 de lei']];
const T2 = ['u', ['2 adulți', '1 copil', '65 de lei']];
// problema 7: 2 microbuze și 1 autocar = 86 de locuri; 3 microbuze și 2 autocare = 154 de locuri (microbuz 18, autocar 50)
const MA = ['microbuze', 'autocare', 'locuri'];
const A1 = ['x', ['2 microbuze', '1 autocar', '86 de locuri']];
const A1x2 = ['x', ['4 microbuze', '2 autocare', '172 de locuri']];
const A2 = ['y', ['3 microbuze', '2 autocare', '154 de locuri']];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre metoda comparației. Cu ea aflăm două numere necunoscute deodată, comparând două situații.', s: { obiecte: [{ k: 'lupa', e: '🔎', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Două numere necunoscute în aceeași problemă? Până acum am avut doar unul.' },
  { c: 'B', poza: 'arata', t: 'Uite o ghicitoare. Ieri, Dan a cumpărat un suc și o brioșă. Azi a cumpărat un suc și două brioșe și a plătit cu patru lei mai mult. De unde vin cei patru lei în plus?', s: { obiecte: SUC, creta: ['azi: cu 4 lei mai mult'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'De la brioșa în plus! Sucul este același în ambele zile. Deci o brioșă costă patru lei.', s: { creta: ['azi: cu 4 lei mai mult', '!1 brioșă = 4 lei'] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne amintim cum rezolvăm o problemă. Citim enunțul, scriem datele pe scurt, facem planul de rezolvare, calculăm, scriem răspunsul și facem proba.', s: { obiecte: [], creta: ['1. citim enunțul', '2. scriem datele pe scurt', '3. planul și calculele', '4. răspunsul', '5. proba'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Ne mai trebuie o idee. Dacă un caiet costă cinci lei, trei caiete costă de trei ori mai mult: cincisprezece lei. De câte ori mai multe bucăți luăm, de atâtea ori mai mulți bani plătim.', s: { creta: ['1 caiet ........ 5 lei', '3 caiete ...... 3 × 5 = 15 lei', '!de 3 ori mai multe bucăți → de 3 ori mai mulți bani'], cretaY: 90 } },
  { c: 'B', q: { text: '4 pixuri costă 12 lei. Cât costă un pix?', rostit: 'Patru pixuri costă doisprezece lei. Cât costă un pix?', var: [3, 8, 16], corect: 3, bine: 'Bravo! Doisprezece împărțit la patru egal trei lei.', rau: 'Prețul unui pix îl aflăm prin împărțire: doisprezece împărțit la patru egal trei lei.' }, s: { creta: ['4 pixuri ...... 12 lei', '1 pix .......... ?'], cretaY: 120 } },
  { c: 'B', q: { text: '2 kg de mere costă 10 lei. Cât costă 6 kg?', rostit: 'Două kilograme de mere costă zece lei. Cât costă șase kilograme?', var: [30, 14, 60], corect: 30, bine: 'Corect! Șase kilograme sunt de trei ori mai multe decât două, deci plătim de trei ori mai mult: treizeci de lei.', rau: 'Șase kilograme înseamnă de trei ori mai multe decât două. Plătim de trei ori mai mult: zece ori trei egal treizeci de lei.' }, s: { creta: ['2 kg ...... 10 lei', '6 kg ...... ?'], cretaY: 120 } },

  // Ce este metoda comparației
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrurile pe care le cumpărăm, aici sucurile și brioșele, se numesc mărimile problemei. Metoda comparației se folosește când avem două mărimi necunoscute și două situații în care ele apar.', s: { obiecte: SUC, creta: ['mărimile: sucuri și brioșe', 'două situații: ieri și azi'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Scriem cele două situații una sub alta. Când o mărime este la fel în ambele rânduri, spunem că am adus problema la același termen de comparație. Prin scădere, acea mărime dispare: o eliminăm.', s: { obiecte: [], creta: ['același termen de comparație = o mărime la fel în ambele rânduri', 'scădem rândurile → mărimea la fel dispare'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Iată pașii metodei. Unu: scriem datele una sub alta, pe coloane. Doi: facem o mărime la fel. Trei: scădem rândurile și aflăm valoarea unei bucăți. Patru: înlocuim și aflăm cealaltă mărime. Cinci: proba.', s: { creta: ['1. datele una sub alta, pe coloane', '2. o mărime la fel (același termen)', '3. scădem → valoarea unei bucăți', '4. înlocuim → cealaltă mărime', '5. proba'], cretaY: 60 } },
  { c: 'C', poza: 'gandeste', t: 'De ce ne ajută scăderea?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că diferența de bani vine numai din ce nu este la fel. Dacă sucul este același, cei patru lei în plus sunt prețul brioșei.' },
  { c: 'B', q: { text: 'Ce înseamnă „același termen de comparație”?', var: ['o mărime este la fel în ambele rânduri', 'ambele rânduri costă la fel', 'toate numerele sunt egale'], corect: 'o mărime este la fel în ambele rânduri', bine: 'Bravo! Când o mărime e la fel în ambele rânduri, o putem elimina prin scădere.', rau: 'Nu banii trebuie să fie la fel, ci una dintre mărimi, ca sucul din ghicitoare. Atunci ea dispare prin scădere.' }, s: { creta: [] } },

  // O mărime e deja la fel
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima problemă. Trei caiete și două pixuri costă douăzeci și unu de lei. Trei caiete și cinci pixuri costă treizeci de lei. Cât costă un caiet și cât costă un pix?', s: { obiecte: enunt('p', ['📒 3 caiete și 2 pixuri costă 21 de lei.', '📒 3 caiete și 5 pixuri costă 30 de lei.', 'Cât costă un caiet? Cât costă un pix?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem datele pe scurt, una sub alta. Caietele stau într-o coloană, pixurile în alta, iar banii în ultima.', s: { obiecte: schema(CP, [C1, C2]) } },
  { c: 'B', q: { text: 'Ce mărime este la fel în cele două rânduri?', var: ['caietele', 'pixurile', 'banii'], corect: 'caietele', bine: 'Bravo! În ambele rânduri sunt trei caiete. Problema este deja la același termen de comparație.', rau: 'Privește prima coloană: trei caiete sus și trei caiete jos. Caietele sunt la fel.' }, s: { obiecte: schema(CP, [C1, C2], { lum: [0] }) } },
  { c: 'B', poza: 'arata', t: 'Punem deasupra rândul cu mai mulți bani și scădem. Caietele dispar. Rămân trei pixuri, care costă treizeci minus douăzeci și unu, adică nouă lei.', s: { obiecte: schema(CP, [C2, C1], { scad: true, tai: [0], rez: ['', '3 pixuri', '9 lei'] }) } },
  { c: 'B', q: { text: 'Cât costă un pix?', rostit: 'Trei pixuri costă nouă lei. Cât costă un pix?', var: [3, 6, 27], corect: 3, bine: 'Corect! Nouă împărțit la trei egal trei. Un pix costă trei lei.', rau: 'Trei pixuri costă nouă lei, deci împărțim: nouă împărțit la trei egal trei lei.' } },
  { c: 'B', poza: 'arata', t: 'Acum înlocuim prețul pixului în primul rând. Două pixuri costă șase lei. Trei caiete costă douăzeci și unu minus șase, adică cincisprezece lei. Un caiet costă cinci lei.', s: { obiecte: schema(CP, [C1], { lum: [1] }), creta: ['2 × 3 = 6 lei (pixurile)', '21 − 6 = 15 lei (caietele)', '!15 : 3 = 5 lei (un caiet)'], cretaY: 170 } },
  { c: 'B', q: { text: 'Proba în al doilea rând: 3 × 5 + 5 × 3 = ?', rostit: 'Facem proba în al doilea rând: trei caiete a câte cinci lei și cinci pixuri a câte trei lei. Cât costă în total?', var: [30, 21, 24], corect: 30, bine: 'Bravo! Cincisprezece plus cincisprezece fac treizeci de lei, exact ca în problemă.', rau: 'Trei ori cinci fac cincisprezece, cinci ori trei fac tot cincisprezece. Împreună, treizeci de lei, ca în problemă.' }, s: { obiecte: schema(CP, [C2], { lum: [2] }), creta: ['Proba: 3 × 5 + 5 × 3 = ?'], cretaY: 170 } },

  // Egalăm un rând
  { cap: 4, c: 'B', poza: 'arata', t: 'A doua problemă. Două kilograme de mere și trei kilograme de pere costă treizeci și patru de lei. Patru kilograme de mere și cinci kilograme de pere costă șaizeci de lei. Aici nicio coloană nu este la fel.', s: { obiecte: schema(MP, [M1, M2]), creta: [] } },
  { c: 'B', q: { text: 'Cu cât înmulțim primul rând ca să avem tot 4 kg de mere?', rostit: 'Cu cât înmulțim primul rând, ca să avem și acolo patru kilograme de mere?', var: [2, 4, 3], corect: 2, bine: 'Corect! Două kilograme luate de două ori fac patru kilograme.', rau: 'Sus sunt două kilograme, jos sunt patru. Doi ori doi fac patru, deci înmulțim cu doi.' }, s: { obiecte: schema(MP, [M1, M2], { lum: [0] }) } },
  { c: 'B', poza: 'arata', t: 'Înmulțim cu doi tot rândul, nu doar merele! De două ori mai multe fructe costă de două ori mai mult: patru kilograme de mere, șase kilograme de pere, șaizeci și opt de lei.', s: { obiecte: schema(MP, [M1x2, M2], { eti: { m: '× 2' }, lum: [0] }) } },
  { c: 'B', q: { text: 'Scădem rândurile. Cât costă 1 kg de pere?', rostit: 'Merele sunt acum la fel. Scădem rândurile. Cât costă un kilogram de pere?', var: [8, 6, 5], corect: 8, bine: 'Bravo! Rămâne un kilogram de pere, iar șaizeci și opt minus șaizeci fac opt lei.', rau: 'Merele dispar. Șase kilograme de pere minus cinci înseamnă un kilogram, care costă șaizeci și opt minus șaizeci, adică opt lei.' }, s: { obiecte: schema(MP, [M1x2, M2], { eti: { m: '× 2' }, scad: true, tai: [0], rez: ['', '1 kg de pere', '8 lei'] }) } },
  { c: 'B', poza: 'arata', t: 'Ne întoarcem la primul rând din enunț. Trei kilograme de pere costă douăzeci și patru de lei. Pentru două kilograme de mere rămân zece lei, deci un kilogram de mere costă cinci lei.', s: { obiecte: schema(MP, [M1], { lum: [1] }), creta: ['3 × 8 = 24 de lei (perele)', '34 − 24 = 10 lei (merele)', '!10 : 2 = 5 lei (1 kg de mere)'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba în al doilea rând! Patru kilograme de mere fac douăzeci de lei, cinci kilograme de pere fac patruzeci. Împreună, șaizeci de lei!', s: { obiecte: schema(MP, [M2], { lum: [2] }), creta: ['Proba: 4 × 5 + 5 × 8 = 20 + 40 = 60 ✓'] } },

  // Alte feluri de a egala
  { cap: 5, c: 'B', poza: 'arata', t: 'Uneori trebuie să înmulțim ambele rânduri. Două kilograme de cireșe și trei de caise costă șaptezeci de lei. Trei kilograme de cireșe și două de caise costă optzeci de lei.', s: { obiecte: schema(CK, [K1, K2], { lum: [0] }), creta: [] } },
  { c: 'B', q: { text: 'Cireșe: 2 kg sus, 3 kg jos. La cât le egalăm?', rostit: 'Sus sunt două kilograme de cireșe, jos sunt trei. La câte kilograme le putem egala, prin înmulțire?', var: ['câte 6 kg', 'câte 5 kg', 'câte 3 kg'], corect: 'câte 6 kg', bine: 'Bravo! Doi ori trei fac șase, iar trei ori doi fac tot șase. Înmulțim primul rând cu trei și al doilea cu doi.', rau: 'Din doi nu ajungem la trei sau la cinci prin înmulțire. Dar doi ori trei și trei ori doi fac amândouă șase.' } },
  { c: 'B', poza: 'arata', t: 'Primul rând ori trei: două sute zece lei. Al doilea ori doi: o sută șaizeci de lei. Scădem: cinci kilograme de caise costă cincizeci de lei, deci un kilogram costă zece lei. În primul rând, două kilograme de cireșe costă șaptezeci minus treizeci, adică patruzeci de lei: douăzeci de lei kilogramul.', s: { obiecte: schema(CK, [K1x3, K2x2], { eti: { c: '× 3', d: '× 2' }, scad: true, tai: [0], rez: ['', '5 kg de caise', '50 de lei'] }) } },
  { c: 'B', poza: 'arata', t: 'Alteori egalăm prin împărțire. Șase pâini și patru cornuri costă patruzeci și doi de lei. Trei pâini și cinci cornuri costă treizeci de lei. Jumătate din primul rând înseamnă trei pâini și două cornuri, pentru douăzeci și unu de lei.', s: { obiecte: schema(PC, [P1i2, P2], { eti: { p: ': 2' }, lum: [0] }), creta: [] } },
  { c: 'B', q: { text: 'Scădem rândurile. Cât costă un corn?', rostit: 'Pâinile sunt acum la fel: câte trei. Scădem rândurile. Cât costă un corn?', var: [3, 9, 5], corect: 3, bine: 'Bravo! Trei cornuri costă nouă lei, deci un corn costă trei lei. Iar o pâine costă cinci lei.', rau: 'Cinci cornuri minus două cornuri înseamnă trei cornuri, care costă treizeci minus douăzeci și unu, adică nouă lei. Un corn costă trei lei.' }, s: { obiecte: schema(PC, [P2, P1i2], { eti: { p: ': 2' }, scad: true, tai: [0], rez: ['', '3 cornuri', '9 lei'] }) } },
  { c: 'B', poza: 'arata', t: 'Mai există un procedeu: înlocuirea. O carte costă cât trei caiete. Două cărți și patru caiete costă cincizeci de lei. În locul fiecărei cărți punem trei caiete: avem șase caiete și încă patru, adică zece caiete.', s: { obiecte: enunt('l', ['📕 1 carte costă cât 3 caiete.', '📕 2 cărți și 4 caiete costă 50 de lei.']), creta: ['2 cărți = 2 × 3 = 6 caiete', '6 caiete + 4 caiete = 10 caiete → 50 de lei'], cretaY: 200 } },
  { c: 'B', q: { text: 'Un caiet costă 5 lei. Cât costă o carte?', rostit: 'Zece caiete costă cincizeci de lei, deci un caiet costă cinci lei. Cât costă o carte?', var: [15, 5, 25], corect: 15, bine: 'Corect! O carte costă cât trei caiete: trei ori cinci egal cincisprezece lei.', rau: 'O carte costă cât trei caiete, deci trei ori cinci lei: cincisprezece lei.' } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. La teatru, doi adulți și trei copii plătesc pe bilete nouăzeci și cinci de lei. Doi adulți și un copil plătesc șaizeci și cinci de lei.', s: { obiecte: schema(AC, [T1, T2]), creta: [] } },
  { c: 'B', q: { text: 'Câți lei costă un bilet de copil?', var: [15, 30, 10], corect: 15, bine: 'Perfect! Adulții sunt la fel, deci scădem. Doi copii costă treizeci de lei, iar un bilet de copil costă cincisprezece lei.', rau: 'Adulții sunt la fel, deci scădem. Trei copii minus un copil înseamnă doi copii, care costă treizeci de lei. Un bilet costă cincisprezece lei.' }, s: { obiecte: schema(AC, [T1, T2], { scad: true, tai: [0], rez: ['', '2 copii', '30 de lei'] }) } },
  { c: 'B', q: { text: 'Câți lei costă un bilet de adult?', rostit: 'Un bilet de copil costă cincisprezece lei. Din al doilea rând, câți lei costă un bilet de adult?', var: [25, 50, 40], corect: 25, bine: 'Bravo! Doi adulți plătesc cincizeci de lei, deci un bilet de adult costă douăzeci și cinci de lei.', rau: 'Doi adulți plătesc șaizeci și cinci minus cincisprezece, adică cincizeci de lei. Cincizeci împărțit la doi egal douăzeci și cinci.' }, s: { obiecte: schema(AC, [T2], { lum: [0] }), creta: ['65 − 15 = 50 de lei (2 adulți)', '50 : 2 = ?'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba în primul rând: doi adulți fac cincizeci de lei, trei copii fac patruzeci și cinci. Împreună, nouăzeci și cinci!', s: { obiecte: schema(AC, [T1], { lum: [2] }), creta: ['!Proba: 2 × 25 + 3 × 15 = 50 + 45 = 95 ✓'] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: înmulțim doar o parte din rând. Dacă luăm de două ori mai multe fructe, și banii se înmulțesc cu doi!', s: { obiecte: [], creta: ['2 kg de mere + 3 kg de pere = 34 de lei', 'greșit: 4 kg + 6 kg = 34 de lei', '!corect: 4 kg + 6 kg = 68 de lei'], cretaY: 110 } },
  { c: 'B', q: { text: '3 pâini și 2 cornuri costă 21 de lei. Cât costă 9 pâini și 6 cornuri?', rostit: 'Trei pâini și două cornuri costă douăzeci și unu de lei. Cât costă nouă pâini și șase cornuri?', var: [63, 21, 27], corect: 63, bine: 'Bravo! Tot rândul s-a înmulțit cu trei, deci și banii: douăzeci și unu ori trei fac șaizeci și trei.', rau: 'Nouă pâini și șase cornuri înseamnă de trei ori mai mult. Plătim de trei ori mai mult: șaizeci și trei de lei.' }, s: { creta: ['3 pâini + 2 cornuri = 21 de lei', '9 pâini + 6 cornuri = ?'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: mărimile amestecate. În enunț pot apărea întâi pixurile, apoi caietele. Noi le mutăm la locul lor, ca fiecare mărime să stea mereu în coloana ei.', s: { creta: ['enunț: 5 pixuri și 3 caiete costă 30 de lei', '!pe coloane: 3 caiete | 5 pixuri | 30 de lei'], cretaY: 140 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: proba în rândul greșit. Rândul în care am înlocuit iese oricum bine. Proba adevărată o facem în rândul pe care nu l-am folosit.', s: { creta: ['înlocuim în rândul unu', '!proba: în rândul doi'], cretaY: 150 } },
  { c: 'B', q: { text: 'Am aflat prețurile înlocuind în primul rând. Unde facem proba?', var: ['în al doilea rând', 'tot în primul rând', 'nu mai trebuie probă'], corect: 'în al doilea rând', bine: 'Corect! Al doilea rând nu l-am folosit la înlocuire, deci acolo vedem dacă prețurile sunt bune.', rau: 'În primul rând socoteala iese oricum. Proba adevărată o facem în rândul pe care nu l-am folosit: al doilea.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Metoda merge și fără bani. Două microbuze și un autocar au împreună optzeci și șase de locuri. Trei microbuze și două autocare au o sută cincizeci și patru de locuri. Toate microbuzele sunt la fel, la fel și autocarele.', s: { obiecte: enunt('x', ['🚐 2 microbuze și 1 autocar: 86 de locuri.', '🚌 3 microbuze și 2 autocare: 154 de locuri.', 'Câte locuri are un microbuz? Dar un autocar?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Egalăm autocarele: înmulțim primul rând cu doi. Patru microbuze și două autocare au o sută șaptezeci și două de locuri. Acum scădem al doilea rând din primul.', s: { obiecte: schema(MA, [A1x2, A2], { eti: { x: '× 2' }, lum: [1] }) } },
  { c: 'B', q: { text: 'Câte locuri are un microbuz?', rostit: 'Scădem rândurile: o sută șaptezeci și două minus o sută cincizeci și patru. Câte locuri are un microbuz?', var: [18, 36, 9], corect: 18, bine: 'Corect! Autocarele dispar și rămâne un singur microbuz, cu optsprezece locuri.', rau: 'Patru microbuze minus trei microbuze înseamnă un microbuz. O sută șaptezeci și două minus o sută cincizeci și patru fac optsprezece locuri.' }, s: { obiecte: schema(MA, [A1x2, A2], { eti: { x: '× 2' }, scad: true, tai: [1], rez: ['1 microbuz', '', '18 locuri'] }) } },
  { c: 'B', q: { text: 'Câte locuri are un autocar?', rostit: 'Două microbuze au treizeci și șase de locuri. Din primul rând al enunțului, câte locuri are un autocar?', var: [50, 68, 86], corect: 50, bine: 'Bravo! Optzeci și șase minus treizeci și șase fac cincizeci. Proba în al doilea rând: cincizeci și patru plus o sută fac o sută cincizeci și patru.', rau: 'În primul rând sunt două microbuze, adică treizeci și șase de locuri. Optzeci și șase minus treizeci și șase fac cincizeci.' }, s: { obiecte: schema(MA, [A1], { lum: [0] }), creta: ['2 × 18 = 36 de locuri', '86 − 36 = ?'], cretaY: 170 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Metoda comparației: două mărimi necunoscute, două situații.', 'Scriem datele una sub alta, fiecare mărime în coloana ei.', 'Facem o mărime la fel: același termen de comparație.', 'Egalăm înmulțind sau împărțind rânduri întregi, cu tot cu bani.', 'Scădem rândurile: mărimea la fel dispare și aflăm o bucată.', 'Înlocuim și aflăm cealaltă mărime.', 'Proba o facem în rândul pe care nu l-am folosit.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Metoda comparației se folosește când avem două mărimi necunoscute și două situații în care apar.',
    'Scriem datele una sub alta, pe coloane: aceeași mărime stă mereu în aceeași coloană.',
    'Aducem problema la același termen de comparație: facem ca o mărime să fie la fel în ambele rânduri.',
    'Egalăm înmulțind (sau împărțind) un rând întreg, cu tot cu bani; uneori înmulțim ambele rânduri.',
    'Scădem rândurile: mărimea egală dispare, iar diferența ne dă valoarea celeilalte mărimi.',
    'Înlocuim valoarea găsită într-un rând și aflăm a doua mărime.',
    'Alt procedeu este înlocuirea: dacă o carte costă cât 3 caiete, punem 3 caiete în locul fiecărei cărți.',
    'Proba o facem în rândul pe care nu l-am folosit la înlocuire.',
  ],
  cuvinte: [
    { cuvant: 'mărime', sens: 'ce se numără sau se cumpără în problemă (caiete, pixuri, kilograme)' },
    { cuvant: 'termen de comparație', sens: 'mărimea făcută la fel în ambele rânduri' },
    { cuvant: 'a elimina', sens: 'a face o mărime să dispară, prin scădere sau înlocuire' },
    { cuvant: 'a înlocui', sens: 'a pune o valoare găsită (sau ceva care costă la fel) în locul alteia' },
  ],
  intrebari: [
    { q: '2 mingi și 3 fluiere costă 46 de lei. 2 mingi și 1 fluier costă 38 de lei. Cât costă un fluier?', r: '4 lei (2 fluiere costă 8 lei)' },
    { q: '1 kg de mere și 2 kg de pere costă 21 de lei. 3 kg de mere și 4 kg de pere costă 53 de lei. Cu cât înmulțim primul rând?', r: 'cu 3 (ca să avem 3 kg de mere în ambele rânduri)' },
    { q: 'În ce rând facem proba?', r: 'în rândul pe care nu l-am folosit la înlocuire' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie datele una sub alta, pe coloane. Fă o mărime la fel, scade rândurile, apoi înlocuiește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Când scădem rândurile, mărimea egală…', 'Ce se întâmplă cu mărimea egală, când scădem rândurile?', 'dispare', ['se dublează', 'rămâne la fel']),
    e('Primul pas al metodei comparației este…', 'Care este primul pas al metodei comparației?', 'scriem datele una sub alta', ['ghicim un preț', 'adunăm rândurile']),
    e('⚽ 1 minge și 3 fluiere costă 41 de lei. 1 minge și 1 fluier costă 31 de lei. Cât costă un fluier?', 'O minge și trei fluiere costă patruzeci și unu de lei. O minge și un fluier costă treizeci și unu de lei. Cât costă un fluier?', 5, [10, 26], 'Mingea e la fel. Scazi: două fluiere costă zece lei.'),
    e('📚 2 cărți și 3 caiete costă 55 de lei. 2 cărți și 1 caiet costă 45 de lei. Cât costă un caiet?', 'Două cărți și trei caiete costă cincizeci și cinci de lei. Două cărți și un caiet costă patruzeci și cinci de lei. Cât costă un caiet?', 5, [10, 20], 'Cărțile sunt la fel. Scazi: două caiete costă zece lei.'),
    // mediu
    e('🍅 1 kg de roșii și 2 kg de castraveți costă 22 de lei. 1 kg de roșii și 4 kg de castraveți costă 34 de lei. Cât costă 1 kg de roșii?', 'Un kilogram de roșii și două kilograme de castraveți costă douăzeci și doi de lei. Un kilogram de roșii și patru kilograme de castraveți costă treizeci și patru de lei. Cât costă un kilogram de roșii?', 10, [6, 12], 'Scazi rândurile: două kilograme de castraveți costă doisprezece lei. Apoi scoți castraveții din primul rând.'),
    e('2 kg de mere și 3 kg de pere; 6 kg de mere și 5 kg de pere. Cu cât înmulțim primul rând?', 'Sus sunt două kilograme de mere și trei de pere, jos șase kilograme de mere și cinci de pere. Cu cât înmulțim primul rând, ca să egalăm merele?', 3, [2, 4], 'De câte ori sunt mai multe kilograme de mere jos decât sus?'),
    e('✏️ 2 creioane și 1 radieră costă 8 lei. 4 creioane și 3 radiere costă 20 de lei. Cât costă o radieră?', 'Două creioane și o radieră costă opt lei. Patru creioane și trei radiere costă douăzeci de lei. Cât costă o radieră?', 4, [2, 12], 'Înmulțește primul rând cu doi: patru creioane și două radiere costă șaisprezece lei. Apoi scade.'),
    e('Caietul costă 5 lei, creionul 2 lei. Proba: 3 × 5 + 4 × 2 = ?', 'Caietul costă cinci lei, iar creionul doi lei. Facem proba: trei ori cinci, plus patru ori doi. Cât fac?', 23, [9, 32], 'Înmulțirile se fac primele: cincisprezece plus opt.'),
    e('🍒 O pungă de cireșe costă cât 2 pungi de mere. 1 pungă de cireșe și 3 pungi de mere costă 20 de lei. Cât costă o pungă de mere?', 'O pungă de cireșe costă cât două pungi de mere. O pungă de cireșe și trei pungi de mere costă douăzeci de lei. Cât costă o pungă de mere?', 4, [5, 8], 'Pune două pungi de mere în locul pungii de cireșe: cinci pungi de mere costă douăzeci de lei.'),
    // de gândire
    e('🧃 4 sucuri și 6 napolitane costă 38 de lei. 2 sucuri și 5 napolitane costă 25 de lei. Cât costă o napolitană?', 'Patru sucuri și șase napolitane costă treizeci și opt de lei. Două sucuri și cinci napolitane costă douăzeci și cinci de lei. Cât costă o napolitană?', 3, [5, 6], 'Ia jumătate din primul rând: două sucuri și trei napolitane costă nouăsprezece lei. Apoi scade.'),
    e('📦 3 cutii mari și 2 cutii mici au 64 de creioane. 3 cutii mari și 5 cutii mici au 88 de creioane. Câte creioane are o cutie mare?', 'Trei cutii mari și două cutii mici au șaizeci și patru de creioane. Trei cutii mari și cinci cutii mici au optzeci și opt de creioane. Câte creioane are o cutie mare?', 16, [8, 24], 'Scazi: trei cutii mici au douăzeci și patru de creioane. Apoi scoți cutiile mici din primul rând.'),
    e('🍇 2 kg de struguri și 3 kg de prune costă 46 de lei. 3 kg de struguri și 2 kg de prune costă 49 de lei. Cât costă 1 kg de struguri?', 'Două kilograme de struguri și trei kilograme de prune costă patruzeci și șase de lei. Trei kilograme de struguri și două kilograme de prune costă patruzeci și nouă de lei. Cât costă un kilogram de struguri?', 11, [8, 9], 'Înmulțește primul rând cu trei și al doilea cu doi, ca să ai câte șase kilograme de struguri.'),
    e('🎭 2 bilete de adult și 3 de copil costă 120 de lei. 3 de adult și 5 de copil costă 190 de lei. Cât costă împreună un bilet de adult și unul de copil?', 'Două bilete de adult și trei bilete de copil costă o sută douăzeci de lei. Trei bilete de adult și cinci bilete de copil costă o sută nouăzeci de lei. Cât costă împreună un bilet de adult și unul de copil?', 50, [30, 70], 'Egalează biletele de adult: primul rând ori trei, al doilea ori doi. Afli biletul de copil, apoi pe cel de adult, și le aduni.'),
  ];
}
