// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre rotunjirea numerelor până la 1 000 000 –
// ce știm deja (rotunjirea la zeci, sute, mii din clasa a III-a, numerele rotunde); valoarea aproximativă și semnul ≈;
// aproximarea prin lipsă și prin adaos, rotunjirea = aproximarea cea mai apropiată, numărul aflat la mijloc (cinci urcă);
// regula în patru pași; rotunjirea la toate cele cinci ordine (zeci, sute, mii, zeci de mii, sute de mii) și precizia;
// capcane (rotunjirea în trepte, cifrele de nouă care urcă până la un milion, zerourile uitate, numerele deja rotunde);
// aplicații: prețuri, distanțe, estimarea unei sume și a unei diferențe, numerele care se rotunjesc la același număr.
// Programa: rotunjirea / aproximarea la zeci, sute, mii, zeci de mii, sute de mii a unor valori numerice (prețuri, distanțe).
// Variantele De bază și Completă: cl4-rotunjire-1000000(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-rotunjire-1000000-integral', baza: 'cl4-rotunjire-1000000', titlu: 'Rotunjim la zeci de mii și la sute de mii', icon: '🎯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-rotunjire-1000000'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Prin lipsă și prin adaos', 'Regula în patru pași', 'La toate ordinele', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 574 382
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const nr = (k, w, x, y, alt = {}) => ({ k, w: typeof w === 'number' ? fmt(w) : w, box: true, bg: '#fffbea', m: 30, x, y, ...alt });
// un număr de șase cifre pe ordine (SM ZM UM | S Z U); `ord` = ordinul la care rotunjim (galben), vecina lui din dreapta e albastră
const COLS = [['sm', 'SM'], ['zm', 'ZM'], ['um', 'UM'], ['s', 'S'], ['z', 'Z'], ['u', 'U']];
const XS = [102, 172, 242, 382, 452, 522];
const cifre = (n, ord = null) => {
  const i = COLS.findIndex(([p]) => p === ord);
  return [
    { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 18, x: 172, y: 26 },
    { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 18, x: 452, y: 26 },
    ...COLS.map(([p, w], j) => ({ k: `h${p}`, w, m: 24, c: '#fde68a', x: XS[j], y: 70 })),
    ...COLS.map(([p], j) => ({ k: `d${p}`, w: String(n).padStart(6, '0')[j], box: true, m: 44, x: XS[j], y: 138, bg: j === i ? '#fde68a' : j === i + 1 ? '#bfdbfe' : '#fffbea', lumina: j === i })),
  ];
};
// axa numerelor: 11 gradații, din `pas` în `pas`, de la `de`; numerele scrise sub gradațiile 0, 5 și 10; `puncte` = numerele marcate
const AX = (i) => 42 + i * 54;
const axa = (de, pas, puncte = [], y = 230) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => ({ k: `t${i}`, w: '|', l: i % 5 === 0 ? fmt(de + i * pas) : undefined, m: 30, c: i % 5 === 0 ? '#fde68a' : '#fff', x: AX(i), y: y + 16 })),
  ...puncte.map((n, j) => ({ k: `p${j}`, w: fmt(n), box: true, bg: j ? '#bbf7d0' : '#fde68a', m: 22, x: Math.round(AX((n - de) / pas)), y: y - 84 })),
  ...puncte.map((n, j) => ({ k: `s${j}`, e: '⬇️', m: 24, x: Math.round(AX((n - de) / pas)), y: y - 42 })),
];
// același număr, rotunjit la cele cinci ordine
const TOATE = [nr('n', 574382, 312, 36, { m: 34, bg: '#fde68a' }), nr('r1', 'la zeci: 574 380', 170, 120, { m: 24 }), nr('r2', 'la sute: 574 400', 454, 120, { m: 24 }), nr('r3', 'la mii: 574 000', 170, 205, { m: 24 }), nr('r4', 'la zeci de mii: 570 000', 454, 205, { m: 24 }), nr('r5', 'la sute de mii: 600 000', 312, 290, { m: 24 })];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre rotunjirea numerelor până la un milion: la zeci, la sute, la mii, la zeci de mii și la sute de mii. Vom vedea cum ne ajută la prețuri, la distanțe și la calcule.', s: { obiecte: [{ k: 'tinta', e: '🎯', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce spunem uneori cam o sută de mii, în loc să spunem numărul exact?' },
  { c: 'B', poza: 'arata', t: 'Pentru că numărul exact nu e mereu necesar și e greu de ținut minte. La un festival au venit o sută optsprezece mii șase sute patruzeci de oameni. Spunem: cam o sută douăzeci de mii. Aceasta este o valoare aproximativă.', s: { obiecte: [{ k: 'festival', e: '🎪', m: 80, x: 312, y: 90 }], creta: ['118 640 ≈ 120 000', 'semnul ≈ se citește: aproximativ egal'], cretaY: 210 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. În clasa a treia ai rotunjit la zeci, la sute și la mii. Te uitai la cifra din dreapta ordinului. Dacă era zero, unu, doi, trei sau patru, rotunjeai în jos. Dacă era cinci, șase, șapte, opt sau nouă, rotunjeai în sus.', s: { obiecte: [], creta: ['0, 1, 2, 3, 4 → în jos', '5, 6, 7, 8, 9 → în sus'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Rezultatul rotunjirii este un număr rotund. La zeci se termină cu un zero, la sute cu două zerouri, la mii cu trei. Acum adăugăm două ordine noi: la zeci de mii are patru zerouri, la sute de mii, cinci.', s: { creta: ['la zeci: …0', 'la sute: …00', 'la mii: …000', 'la zeci de mii: …0 000', 'la sute de mii: …00 000'], cretaY: 60 } },
  { c: 'B', q: { text: 'Rotunjește 385 la zeci', rostit: 'Rotunjește trei sute optzeci și cinci la zeci.', var: [390, 380, 400], corect: 390, bine: 'Bravo! Cifra unităților este cinci, deci rotunjim în sus: trei sute nouăzeci.', rau: 'La zeci ne uităm la cifra unităților: cinci. La cinci rotunjim în sus, deci obținem trei sute nouăzeci.' }, s: { obiecte: [nr('n', 385, 312, 130, { m: 48 })], creta: [] } },
  { c: 'B', q: { text: 'Rotunjește 7 460 la mii', rostit: 'Rotunjește șapte mii patru sute șaizeci la mii.', var: ['7 000', '8 000', '7 500'], corect: '7 000', bine: 'Corect! Cifra sutelor este patru, mai mică decât cinci. Rotunjim în jos, la șapte mii.', rau: 'La mii ne uităm la cifra sutelor: patru. Patru este mai mic decât cinci, deci rotunjim în jos, la șapte mii.' }, s: { obiecte: [nr('n', 7460, 312, 130, { m: 48 })] } },

  // Prin lipsă și prin adaos
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne întoarcem la festival. Pe axă, numărul stă între două numere rotunde: o sută zece mii și o sută douăzeci de mii.', s: { obiecte: axa(110000, 1000, [118640]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Două cuvinte noi. Când înlocuim numărul cu numărul rotund mai mic, facem o aproximare prin lipsă. Când îl înlocuim cu numărul rotund mai mare, facem o aproximare prin adaos.', s: { obiecte: axa(110000, 1000, [118640], 150), creta: ['118 640, la zeci de mii:', 'prin lipsă: 110 000', 'prin adaos: 120 000'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Rotunjirea alege, dintre cele două aproximări, pe cea mai apropiată de număr. Aici este o sută douăzeci de mii, adică aproximarea prin adaos.', s: { creta: ['prin lipsă: 110 000', 'prin adaos: 120 000', '!rotunjit: 120 000'], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă numărul stă fix la mijloc, cum e o sută cincisprezece mii?', s: { obiecte: axa(110000, 1000, [115000], 150), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci este la fel de departe de amândouă. Prin înțelegere, în acest caz rotunjim în sus. De aceea cifra cinci merge mereu în sus.', s: { creta: ['!115 000 ≈ 120 000 (la zeci de mii)'], cretaY: 250 } },
  { c: 'B', q: { text: '263 400, la zeci de mii: aproximarea prin lipsă este…', rostit: 'Două sute șaizeci și trei de mii patru sute, la zeci de mii. Care este aproximarea prin lipsă?', var: ['260 000', '270 000', '263 000'], corect: '260 000', bine: 'Corect! Prin lipsă alegem numărul rotund mai mic: două sute șaizeci de mii.', rau: 'Numărul stă între două sute șaizeci de mii și două sute șaptezeci de mii. Prin lipsă înseamnă numărul rotund mai mic: două sute șaizeci de mii.' }, s: { obiecte: axa(260000, 1000, [263400]), creta: [] } },
  { c: 'B', q: { text: 'Pentru 263 400, la zeci de mii, rotunjirea este aproximarea…', rostit: 'Pentru același număr, la zeci de mii, rotunjirea este aproximarea prin lipsă sau prin adaos?', var: ['prin lipsă', 'prin adaos'], corect: 'prin lipsă', bine: 'Bravo! Numărul este mai aproape de două sute șaizeci de mii, deci rotunjirea este aproximarea prin lipsă.', rau: 'Pe axă, numărul este mai aproape de două sute șaizeci de mii, adică de numărul rotund mai mic. Rotunjirea este aproximarea prin lipsă.' } },

  // Regula în patru pași
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să nu desenăm de fiecare dată axa, rotunjim în patru pași. Găsim cifra ordinului. Ne uităm la vecina ei din dreapta. Hotărâm dacă cifra rămâne sau crește cu unu. La sfârșit scriem zerouri în dreapta.', s: { obiecte: [], creta: ['1. cifra ordinului', '2. vecina din dreapta', '3. 0–4: rămâne; 5–9: crește cu 1', '4. zerouri în dreapta'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Rotunjim cinci sute șaptezeci și patru de mii trei sute optzeci și doi la zeci de mii. Cifra zecilor de mii este șapte. Vecina ei, cifra unităților de mii, este patru. Șapte rămâne, iar în dreapta scriem zerouri: cinci sute șaptezeci de mii.', s: { obiecte: cifre(574382, 'zm'), creta: ['!574 382 ≈ 570 000 (la zeci de mii)'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Același număr, la sute de mii. Cifra sutelor de mii este cinci, iar vecina ei este șapte. Șapte merge în sus, deci cinci crește la șase: șase sute de mii.', s: { obiecte: cifre(574382, 'sm'), creta: ['!574 382 ≈ 600 000 (la sute de mii)'], cretaY: 240 } },
  { c: 'B', q: { text: 'Rotunjește 815 960 la zeci de mii', rostit: 'Rotunjește opt sute cincisprezece mii nouă sute șaizeci la zeci de mii.', var: ['820 000', '810 000', '816 000'], corect: '820 000', bine: 'Bravo! Cifra zecilor de mii este unu, iar vecina ei este cinci. La cinci urcăm: opt sute douăzeci de mii.', rau: 'La zeci de mii ne uităm la unitățile de mii: cinci. La cinci rotunjim în sus, deci obținem opt sute douăzeci de mii.' }, s: { obiecte: cifre(815960, 'zm'), creta: [] } },
  { c: 'B', q: { text: 'Rotunjește 237 500 la sute de mii', rostit: 'Rotunjește două sute treizeci și șapte de mii cinci sute la sute de mii.', var: ['200 000', '300 000', '240 000'], corect: '200 000', bine: 'Corect! Vecina sutelor de mii este cifra zecilor de mii: trei. Trei merge în jos, deci rămâne două sute de mii.', rau: 'La sute de mii ne uităm doar la cifra zecilor de mii: trei. Trei este mai mic decât cinci, deci rotunjim în jos, la două sute de mii.' }, s: { obiecte: cifre(237500, 'sm') } },

  // La toate ordinele
  { cap: 4, c: 'B', poza: 'arata', t: 'Regula este aceeași la orice ordin. La zeci, cifra zecilor este opt, iar vecina ei, doi. Opt rămâne. La sute, cifra sutelor este trei, iar vecina ei, opt. Trei crește la patru.', s: { obiecte: cifre(574382, 's'), creta: ['574 382 ≈ 574 380 (la zeci)', '574 382 ≈ 574 400 (la sute)'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Iată numărul rotunjit la toate cele cinci ordine. Cu cât ordinul este mai mare, cu atât rezultatul are mai multe zerouri și este mai departe de numărul exact.', s: { obiecte: TOATE, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci care rotunjire e cea bună?' },
  { c: 'B', poza: 'bucuros', t: 'Toate sunt corecte! Alegem ordinul după cât de exact vrem să fie răspunsul. Când cineva ne cere un ordin anume, rotunjim exact la acel ordin.', s: { obiecte: TOATE } },
  { c: 'B', q: { text: 'Rotunjește 462 718 la mii', rostit: 'Rotunjește patru sute șaizeci și două de mii șapte sute optsprezece la mii.', var: ['463 000', '462 000', '460 000'], corect: '463 000', bine: 'Bravo! La mii ne uităm la cifra sutelor: șapte. Doi crește la trei: patru sute șaizeci și trei de mii.', rau: 'La mii, vecina este cifra sutelor, șapte. Șapte merge în sus, deci cifra miilor crește de la doi la trei.' }, s: { obiecte: cifre(462718, 'um'), creta: [] } },

  // Exersăm împreună
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum tu spui, eu scriu. Rotunjim trei sute șase mii nouă sute la sute de mii. Care este cifra ordinului și care este vecina ei?', s: { obiecte: cifre(306900, 'sm') } },
  { c: 'C', poza: 'gandeste', t: 'Cifra sutelor de mii este trei. Vecina ei, cifra zecilor de mii, este zero. Zero merge în jos, deci trei rămâne: trei sute de mii.', s: { obiecte: cifre(300000, 'sm'), creta: ['!306 900 ≈ 300 000 (la sute de mii)'], cretaY: 240 } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Cifra nouă de la sute nu contează, pentru că ea nu este vecina. Încă unul: șase sute nouăzeci și șapte de mii cinci sute, la mii.', s: { obiecte: cifre(697500, 'um'), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cifra miilor este șapte, iar vecina ei este cinci. La cinci urcăm, deci șapte devine opt. Șase sute nouăzeci și opt de mii!', s: { obiecte: cifre(698000, 'um'), creta: ['!697 500 ≈ 698 000 (la mii)'], cretaY: 240 } },
  { c: 'B', q: { text: 'Rotunjește 349 950 la sute', rostit: 'Rotunjește trei sute patruzeci și nouă de mii nouă sute cincizeci la sute.', var: ['350 000', '349 900', '349 000'], corect: '350 000', bine: 'Perfect! Vecina sutelor este cinci, deci adăugăm o sută. Nouă sute plus o sută fac o mie, așa că ajungem la trei sute cincizeci de mii.', rau: 'Cifra zecilor este cinci, deci sutele cresc. Nouă sute plus o sută fac o mie, așa că ajungem la trei sute cincizeci de mii.' }, s: { obiecte: cifre(349950, 's'), creta: [] } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: rotunjirea în trepte. Trei sute patruzeci și nouă de mii șase sute, la sute de mii. Unii rotunjesc întâi la zeci de mii, apoi încă o dată, și ajung la patru sute de mii. Este greșit!', s: { obiecte: [], creta: ['349 600, la sute de mii:', 'greșit: 349 600 → 350 000 → 400 000', '!corect: 349 600 ≈ 300 000'], cretaY: 110 } },
  { c: 'B', q: { text: 'Rotunjește 449 800 la sute de mii', rostit: 'Rotunjește patru sute patruzeci și nouă de mii opt sute la sute de mii.', var: ['400 000', '500 000', '450 000'], corect: '400 000', bine: 'Corect! Ne uităm o singură dată, la cifra zecilor de mii: patru. Rotunjim în jos.', rau: 'Nu rotunjim în trepte. La sute de mii ne uităm doar la cifra zecilor de mii, patru, care merge în jos. Rezultatul este patru sute de mii.' }, s: { obiecte: cifre(449800, 'sm'), creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: cifrele de nouă care cresc. Nouă sute nouăzeci și șase de mii, la zeci de mii. Cifra ordinului este nouă, iar vecina este șase, deci adăugăm zece mii. Nouă sute nouăzeci de mii plus zece mii fac un milion!', s: { obiecte: [], creta: ['996 000, la zeci de mii:', '990 000 + 10 000 = 1 000 000', '!996 000 ≈ 1 000 000'], cretaY: 110 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: zerourile uitate. Cinci sute douăzeci și șapte de mii opt sute treizeci și șase, la mii, devine cinci sute douăzeci și opt de mii. Toate cifrele din dreapta ordinului devin zero.', s: { creta: ['527 836, la mii:', 'greșit: 528 836', '!corect: 528 000'], cretaY: 110 } },
  { c: 'B', q: { text: 'Rotunjește 999 500 la mii', rostit: 'Rotunjește nouă sute nouăzeci și nouă de mii cinci sute la mii.', var: ['1 000 000', '999 000', '990 000'], corect: '1 000 000', bine: 'Bravo! Vecina este cinci, deci adăugăm o mie. Nouă sute nouăzeci și nouă de mii plus o mie fac un milion.', rau: 'La mii ne uităm la cifra sutelor: cinci. La cinci urcăm, deci adăugăm o mie și ajungem la un milion.' }, s: { obiecte: [nr('n', 999500, 312, 130, { m: 48 })], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: numerele deja rotunde. Patru sute treizeci de mii, rotunjit la mii sau la zeci de mii, rămâne la fel, pentru că în dreapta are deja numai zerouri.', s: { obiecte: [nr('n', 430000, 312, 100, { m: 44 })], creta: ['430 000, la mii: 430 000', '430 000, la zeci de mii: 430 000'], cretaY: 200 } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Prețurile. Un apartament costă trei sute douăzeci și patru de mii nouă sute de lei. Vânzătorul spune: cam trei sute douăzeci și cinci de mii. Bunicul spune: cam trei sute de mii. Amândoi au rotunjit corect, dar vânzătorul a fost mai precis.', s: { obiecte: [{ k: 'casa', e: '🏢', m: 70, x: 312, y: 70 }], creta: ['324 900 lei ≈ 325 000 lei (la mii)', '324 900 lei ≈ 300 000 lei (la sute de mii)'], cretaY: 180 } },
  { c: 'B', q: { text: 'O mașină costă 76 850 de lei. Rotunjit la mii, cam cât costă?', rostit: 'O mașină costă șaptezeci și șase de mii opt sute cincizeci de lei. Rotunjit la mii, cam cât costă?', var: ['77 000', '76 000', '80 000'], corect: '77 000', bine: 'Corect! Vecina miilor este opt, deci șase crește la șapte: cam șaptezeci și șapte de mii de lei.', rau: 'La mii ne uităm la cifra sutelor: opt. Opt merge în sus, deci rotunjim la șaptezeci și șapte de mii de lei.' }, s: { obiecte: [{ k: 'masina', e: '🚗', m: 70, x: 312, y: 80 }], creta: ['76 850 lei ≈ ?'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Distanțele. Proba de maraton are patruzeci și două de mii o sută nouăzeci și cinci de metri. Rotunjit la mii, spunem că alergătorii parcurg cam patruzeci și două de mii de metri.', s: { obiecte: [{ k: 'alerg', e: '🏃', m: 70, x: 312, y: 80 }], creta: ['42 195 m ≈ 42 000 m (la mii)'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Rotunjirea ne ajută să estimăm, adică să aflăm repede cam cât face un calcul. Un oraș are două sute nouăzeci și opt de mii două sute de locuitori, iar orașul vecin, o sută nouă mii șapte sute. Rotunjim la zeci de mii și adunăm.', s: { obiecte: [], creta: ['298 200 + 109 700 ≈ ?', '300 000 + 110 000 = 410 000', 'exact: 298 200 + 109 700 = 407 900'], cretaY: 110 } },
  { c: 'B', q: { text: 'Cam cât face 512 300 − 198 700, la sute de mii?', rostit: 'Cinci sute douăsprezece mii trei sute minus o sută nouăzeci și opt de mii șapte sute. Cam cât face, dacă rotunjim la sute de mii?', var: ['300 000', '400 000', '200 000'], corect: '300 000', bine: 'Bravo! Cinci sute de mii minus două sute de mii fac trei sute de mii. Rezultatul exact, trei sute treisprezece mii șase sute, este aproape.', rau: 'Rotunjim fiecare număr: cinci sute de mii și două sute de mii. Diferența lor este trei sute de mii.' }, s: { creta: ['512 300 − 198 700 ≈ ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum invers: ce numere devin trei sute cincizeci de mii, la zeci de mii? Toate numerele de la trei sute patruzeci și cinci de mii până la trei sute cincizeci și patru de mii nouă sute nouăzeci și nouă.', s: { obiecte: axa(340000, 2000, [345000, 354999]), creta: ['345 000 … 354 999 ≈ 350 000'], cretaY: 320 } },
  { c: 'B', q: { text: 'Cel mai mare număr care, rotunjit la zeci de mii, dă 350 000 este…', rostit: 'Care este cel mai mare număr care, rotunjit la zeci de mii, devine trei sute cincizeci de mii?', var: ['354 999', '355 000', '359 999', '350 000'], corect: '354 999', bine: 'Corect! Cifra unităților de mii este patru, deci rotunjim în jos. Cu încă unu ajungem la trei sute cincizeci și cinci de mii, care urcă la trei sute șaizeci de mii.', rau: 'Ca să ajungă la trei sute cincizeci de mii, și nu la trei sute șaizeci de mii, cifra unităților de mii trebuie să fie cel mult patru. Cel mai mare astfel de număr este trei sute cincizeci și patru de mii nouă sute nouăzeci și nouă.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit o singură dată la vecina din dreapta, iar în dreapta scriu zerouri. Aleg ordinul după cât de exact trebuie să fie rezultatul.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Valoarea aproximativă: 118 640 este aproximativ egal cu 120 000.', 'Prin lipsă: numărul rotund mai mic. Prin adaos: numărul rotund mai mare.', 'Rotunjirea alege numărul rotund cel mai apropiat.', 'Ne uităm o singură dată la vecina din dreapta: 0–4 rămâne, 5–9 crește cu 1.', 'În dreapta cifrei ordinului scriem numai zerouri.', 'Rotunjim la zeci, sute, mii, zeci de mii și sute de mii; estimăm calcule.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Valoare aproximativă: un număr apropiat de cel exact.', 'Aproximare prin lipsă: numărul rotund mai mic.', 'Aproximare prin adaos: numărul rotund mai mare.', 'A estima: a afla repede, cu aproximație, rezultatul unui calcul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O valoare aproximativă este un număr rotund apropiat de cel exact. Semnul ≈ se citește „aproximativ egal”.',
    'Aproximarea prin lipsă este numărul rotund mai mic; aproximarea prin adaos este numărul rotund mai mare.',
    'Rotunjirea alege aproximarea cea mai apropiată de număr. La mijloc, rotunjim în sus.',
    'Regula: găsim cifra ordinului, ne uităm la vecina din dreapta (0–4: rămâne; 5–9: crește cu 1), apoi scriem zerouri în dreapta.',
    '574 382 ≈ 570 000 (la zeci de mii); 574 382 ≈ 600 000 (la sute de mii).',
    'Nu rotunjim în trepte: 349 600 ≈ 300 000 la sute de mii.',
    'Rotunjim ca să estimăm sume și diferențe: 298 200 + 109 700 ≈ 300 000 + 110 000 = 410 000.',
  ],
  cuvinte: [
    { cuvant: 'valoare aproximativă', sens: 'un număr apropiat de numărul exact' },
    { cuvant: 'aproximare prin lipsă', sens: 'înlocuirea cu numărul rotund mai mic' },
    { cuvant: 'aproximare prin adaos', sens: 'înlocuirea cu numărul rotund mai mare' },
    { cuvant: 'a rotunji', sens: 'a înlocui numărul cu numărul rotund cel mai apropiat' },
    { cuvant: 'a estima', sens: 'a afla repede, cu aproximație, cât face un calcul' },
  ],
  intrebari: [
    { q: 'Rotunjește 683 452 la zeci de mii și la sute de mii.', r: '680 000; 700 000' },
    { q: 'Care sunt aproximarea prin lipsă și cea prin adaos a lui 41 300, la mii?', r: '41 000 (prin lipsă) și 42 000 (prin adaos)' },
    { q: 'Rotunjește 995 000 la zeci de mii.', r: '1 000 000' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Găsește cifra ordinului și uită-te o singură dată la vecina din dreapta: de la zero la patru rămâne, de la cinci la nouă crește cu unu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('4 652 rotunjit la sute', 'Rotunjește patru mii șase sute cincizeci și doi la sute.', '4 700', ['4 600', '5 000'], 'La sute, uită-te la cifra zecilor.'),
    e('462 718 rotunjit la mii', 'Rotunjește patru sute șaizeci și două de mii șapte sute optsprezece la mii.', '463 000', ['462 000', '460 000'], 'La mii, uită-te la cifra sutelor.'),
    e('83 400 rotunjit la zeci de mii', 'Rotunjește optzeci și trei de mii patru sute la zeci de mii.', '80 000', ['90 000', '83 000'], 'La zeci de mii, uită-te la cifra unităților de mii.'),
    e('752 000 rotunjit la sute de mii', 'Rotunjește șapte sute cincizeci și două de mii la sute de mii.', '800 000', ['700 000', '750 000'], 'La sute de mii, uită-te la cifra zecilor de mii.'),
    // mediu
    e('219 600, la mii: aproximarea prin lipsă este…', 'Două sute nouăsprezece mii șase sute, la mii. Care este aproximarea prin lipsă?', '219 000', ['220 000', '210 000'], 'Prin lipsă înseamnă numărul rotund mai mic, chiar dacă celălalt este mai aproape.'),
    e('56 300, la zeci de mii: aproximarea prin adaos este…', 'Cincizeci și șase de mii trei sute, la zeci de mii. Care este aproximarea prin adaos?', '60 000', ['50 000', '57 000'], 'Prin adaos înseamnă numărul rotund mai mare.'),
    e('125 000 rotunjit la zeci de mii', 'Rotunjește o sută douăzeci și cinci de mii la zeci de mii.', '130 000', ['120 000', '100 000'], 'Numărul stă fix la mijloc. Atunci rotunjim în sus.'),
    e('649 700 rotunjit la sute de mii', 'Rotunjește șase sute patruzeci și nouă de mii șapte sute la sute de mii.', '600 000', ['700 000', '650 000'], 'Nu rotunji în trepte. Uită-te doar la cifra zecilor de mii.'),
    e('995 100 rotunjit la zeci de mii', 'Rotunjește nouă sute nouăzeci și cinci de mii o sută la zeci de mii.', '1 000 000', ['990 000', '900 000'], 'Vecina este cinci, deci adaugi zece mii. După nouă sute nouăzeci de mii vine un milion.'),
    // de gândire
    e('Un drum are 38 760 m. Cam câți metri are, rotunjit la mii?', 'Un drum are treizeci și opt de mii șapte sute șaizeci de metri. Rotunjit la mii, cam câți metri are?', '39 000', ['38 000', '40 000'], 'La mii, uită-te la cifra sutelor.'),
    e('Cam cât face 248 900 + 152 300, la zeci de mii?', 'Două sute patruzeci și opt de mii nouă sute plus o sută cincizeci și două de mii trei sute. Cam cât face, dacă rotunjim la zeci de mii?', '400 000', ['390 000', '410 000'], 'Rotunjește fiecare număr la zeci de mii, apoi adună.'),
    e('Cel mai mic număr care, rotunjit la sute de mii, dă 300 000 este…', 'Care este cel mai mic număr care, rotunjit la sute de mii, devine trei sute de mii?', '250 000', ['249 999', '300 000'], 'Ca să urce la trei sute de mii, cifra zecilor de mii trebuie să fie cel puțin cinci.'),
    e('Câte numere rotunjite la zeci dau 500?', 'Câte numere naturale, rotunjite la zeci, devin cinci sute?', 10, [9, 11], 'Sunt numerele de la patru sute nouăzeci și cinci până la cinci sute patru.'),
  ];
}
