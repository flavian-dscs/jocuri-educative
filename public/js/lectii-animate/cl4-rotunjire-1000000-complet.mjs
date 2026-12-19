// Matematică, clasa a IV-a (varianta Completă): Rotunjirea numerelor până la 1 000 000, pe larg: valoarea aproximativă și semnul ≈,
// aproximarea prin lipsă și prin adaos (rotunjirea o alege pe cea mai apropiată), metoda în patru pași la toate cele cinci ordine
// (zeci, sute, mii, zeci de mii, sute de mii); capcanele (rotunjirea în trepte, cifrele de nouă care cresc până la un milion,
// zerourile uitate, numerele deja rotunde); aplicații: prețuri, distanțe, estimarea unei sume și a unei diferențe,
// toate numerele care se rotunjesc la același număr. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-rotunjire-1000000-complet', baza: 'cl4-rotunjire-1000000', titlu: 'Rotunjim la zeci de mii și la sute de mii', icon: '🎯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-rotunjire-1000000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg rotunjirea numerelor până la un milion: la zeci, la sute, la mii, la zeci de mii și la sute de mii. Vom vedea cum ne ajută la prețuri, la distanțe și la calcule.' },
  { c: 'C', poza: 'gandeste', t: 'Rotunjirea la mii o știu. Ce e nou la numerele de șase cifre?' },
  { c: 'B', poza: 'arata', t: 'Avem două ordine noi: zecile de mii și sutele de mii. Dacă la un festival au venit o sută optsprezece mii șase sute patruzeci de oameni, spunem că au venit cam o sută douăzeci de mii. Acesta este o valoare aproximativă.', s: { obiecte: [{ k: 'festival', e: '🎪', m: 80, x: 312, y: 90 }], creta: ['118 640 ≈ 120 000', 'semnul ≈ se citește: aproximativ egal'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Pe axă vedem că numărul stă între două numere rotunde: o sută zece mii și o sută douăzeci de mii. Este mult mai aproape de al doilea.', s: { obiecte: axa(110000, 1000, [118640]), creta: [] } },
  { c: 'B', q: { text: 'Ca în clasa a III-a: rotunjește 7 460 la mii', rostit: 'Ca în clasa a treia: rotunjește șapte mii patru sute șaizeci la mii.', var: ['7 000', '8 000', '7 500'], corect: '7 000', bine: 'Bravo! Cifra sutelor este patru, mai mică decât cinci. Rotunjim în jos, la șapte mii.', rau: 'La mii ne uităm la cifra sutelor: patru. Patru este mai mic decât cinci, deci rotunjim în jos, la șapte mii.' }, s: { obiecte: [nr('n', 7460, 312, 130, { m: 48 })] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două cuvinte noi. Când înlocuim numărul cu numărul rotund mai mic, facem o aproximare prin lipsă. Când îl înlocuim cu numărul rotund mai mare, facem o aproximare prin adaos.', s: { obiecte: axa(110000, 1000, [118640], 150), creta: ['118 640, la zeci de mii:', 'prin lipsă: 110 000', 'prin adaos: 120 000'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Rotunjirea alege, dintre cele două aproximări, pe cea mai apropiată de număr. Aici, o sută douăzeci de mii, adică aproximarea prin adaos.', s: { creta: ['prin lipsă: 110 000', 'prin adaos: 120 000', '!rotunjit: 120 000'], cretaY: 220 } },
  { c: 'B', q: { text: '263 400, la zeci de mii: aproximarea prin lipsă este…', rostit: 'Două sute șaizeci și trei de mii patru sute, la zeci de mii. Care este aproximarea prin lipsă?', var: ['260 000', '270 000', '263 000'], corect: '260 000', bine: 'Corect! Prin lipsă alegem numărul rotund mai mic: două sute șaizeci de mii. Prin adaos ar fi două sute șaptezeci de mii.', rau: 'Numărul stă între două sute șaizeci de mii și două sute șaptezeci de mii. Prin lipsă înseamnă numărul rotund mai mic: două sute șaizeci de mii.' }, s: { obiecte: axa(260000, 1000, [263400]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să nu desenăm de fiecare dată axa, rotunjim în patru pași. Găsim cifra ordinului, ne uităm la vecina ei din dreapta, hotărâm dacă cifra rămâne sau crește cu unu, apoi scriem zerouri în dreapta.', s: { obiecte: [], creta: ['1. cifra ordinului', '2. vecina din dreapta', '3. 0–4: rămâne; 5–9: crește cu 1', '4. zerouri în dreapta'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Rotunjim cinci sute șaptezeci și patru de mii trei sute optzeci și doi la zeci de mii. Cifra zecilor de mii este șapte. Vecina ei, cifra unităților de mii, este patru, mai mică decât cinci. Șapte rămâne: cinci sute șaptezeci de mii.', s: { obiecte: cifre(574382, 'zm'), creta: ['!574 382 ≈ 570 000 (la zeci de mii)'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Același număr, la sute de mii. Cifra sutelor de mii este cinci, iar vecina ei este șapte. Șapte este mai mare decât cinci, deci cinci crește la șase: șase sute de mii.', s: { obiecte: cifre(574382, 'sm'), creta: ['!574 382 ≈ 600 000 (la sute de mii)'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Iată același număr rotunjit la toate cele cinci ordine. Cu cât ordinul este mai mare, cu atât rezultatul are mai multe zerouri și este mai puțin precis.', s: { obiecte: [nr('n', 574382, 312, 36, { m: 34, bg: '#fde68a' }), nr('r1', 'la zeci: 574 380', 170, 120, { m: 24 }), nr('r2', 'la sute: 574 400', 454, 120, { m: 24 }), nr('r3', 'la mii: 574 000', 170, 205, { m: 24 }), nr('r4', 'la zeci de mii: 570 000', 454, 205, { m: 24 }), nr('r5', 'la sute de mii: 600 000', 312, 290, { m: 24 })], creta: [] } },
  { c: 'B', q: { text: 'Rotunjește 815 960 la zeci de mii', rostit: 'Rotunjește opt sute cincisprezece mii nouă sute șaizeci la zeci de mii.', var: ['820 000', '810 000', '816 000'], corect: '820 000', bine: 'Bravo! Cifra zecilor de mii este unu, iar vecina ei este cinci. La cinci urcăm: unu devine doi, adică opt sute douăzeci de mii.', rau: 'La zeci de mii ne uităm la unitățile de mii: cinci. La cinci rotunjim în sus, deci obținem opt sute douăzeci de mii.' }, s: { obiecte: cifre(815960, 'zm') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu spui, eu scriu. Rotunjim trei sute șase mii nouă sute la sute de mii. Care este cifra ordinului și care este vecina ei?', s: { obiecte: cifre(306900, 'sm') } },
  { c: 'C', poza: 'gandeste', t: 'Cifra sutelor de mii este trei. Vecina ei, cifra zecilor de mii, este zero. Zero e mai mic decât cinci, deci trei rămâne: trei sute de mii.', s: { obiecte: cifre(300000, 'sm'), creta: ['!306 900 ≈ 300 000 (la sute de mii)'], cretaY: 240 } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Nu te-ai uitat la cifra nouă de la sute, pentru că ea nu este vecina. Încă unul: șase sute nouăzeci și șapte de mii cinci sute, la mii.', s: { obiecte: cifre(697500, 'um'), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cifra miilor este șapte, iar vecina ei, cifra sutelor, este cinci. La cinci urcăm, deci șapte devine opt. Șase sute nouăzeci și opt de mii!', s: { obiecte: cifre(698000, 'um'), creta: ['!697 500 ≈ 698 000 (la mii)'], cretaY: 240 } },
  { c: 'B', q: { text: 'Rotunjește 349 950 la sute', rostit: 'Rotunjește trei sute patruzeci și nouă de mii nouă sute cincizeci la sute.', var: ['350 000', '349 900', '349 000'], corect: '350 000', bine: 'Perfect! Vecina sutelor este cinci, deci nouă sute cresc cu o sută și devin o mie. Trei sute patruzeci și nouă de mii plus o mie fac trei sute cincizeci de mii.', rau: 'Cifra zecilor este cinci, deci sutele cresc. Nouă sute plus o sută fac o mie, așa că ajungem la trei sute cincizeci de mii.' }, s: { obiecte: cifre(349950, 's'), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rotunjirea în trepte. Trei sute patruzeci și nouă de mii șase sute, la sute de mii. Unii rotunjesc întâi la zeci de mii, apoi încă o dată, și ajung la patru sute de mii. Este greșit!', s: { obiecte: [], creta: ['349 600, la sute de mii:', 'greșit: 349 600 → 350 000 → 400 000', '!corect: 349 600 ≈ 300 000'], cretaY: 110 } },
  { c: 'B', q: { text: 'Rotunjește 449 800 la sute de mii', rostit: 'Rotunjește patru sute patruzeci și nouă de mii opt sute la sute de mii.', var: ['400 000', '500 000', '450 000'], corect: '400 000', bine: 'Corect! Ne uităm o singură dată, la cifra zecilor de mii: patru. Patru este mai mic decât cinci, deci rotunjim în jos.', rau: 'Nu rotunjim în trepte. La sute de mii ne uităm doar la cifra zecilor de mii, patru, mai mică decât cinci. Rezultatul este patru sute de mii.' }, s: { obiecte: cifre(449800, 'sm'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cifrele de nouă care cresc. Nouă sute nouăzeci și șase de mii, la zeci de mii. Cifra zecilor de mii este nouă, iar vecina ei este șase, deci adăugăm zece mii. Nouă sute nouăzeci de mii plus zece mii fac un milion!', s: { obiecte: [], creta: ['996 000, la zeci de mii:', '990 000 + 10 000 = 1 000 000', '!996 000 ≈ 1 000 000'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zerourile uitate. Cinci sute douăzeci și șapte de mii opt sute treizeci și șase, la mii, nu devine cinci sute douăzeci și opt de mii opt sute treizeci și șase. Toate cifrele din dreapta devin zero.', s: { creta: ['527 836, la mii:', 'greșit: 528 836', '!corect: 528 000'], cretaY: 110 } },
  { c: 'B', q: { text: 'Rotunjește 999 500 la mii', rostit: 'Rotunjește nouă sute nouăzeci și nouă de mii cinci sute la mii.', var: ['1 000 000', '999 000', '990 000'], corect: '1 000 000', bine: 'Bravo! Vecina este cinci, deci adăugăm o mie. Nouă sute nouăzeci și nouă de mii plus o mie fac un milion.', rau: 'La mii ne uităm la cifra sutelor: cinci. La cinci urcăm, deci adăugăm o mie: nouă sute nouăzeci și nouă de mii plus o mie fac un milion.' }, s: { obiecte: [nr('n', 999500, 312, 130, { m: 48 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: numerele deja rotunde. Patru sute treizeci de mii, rotunjit la mii sau la zeci de mii, rămâne la fel. Nu are ce să se schimbe, pentru că în dreapta are deja numai zerouri.', s: { obiecte: [nr('n', 430000, 312, 100, { m: 44 })], creta: ['430 000, la mii: 430 000', '430 000, la zeci de mii: 430 000'], cretaY: 200 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ordinul îl alegem după situație. Un apartament costă trei sute douăzeci și patru de mii nouă sute de lei. Vânzătorul spune: cam trei sute douăzeci și cinci de mii. Bunicul spune: cam trei sute de mii. Amândoi au rotunjit corect, dar vânzătorul a fost mai precis.', s: { obiecte: [{ k: 'casa', e: '🏢', m: 70, x: 312, y: 70 }], creta: ['324 900 lei ≈ 325 000 lei (la mii)', '324 900 lei ≈ 300 000 lei (la sute de mii)'], cretaY: 180 } },
  { c: 'B', q: { text: '🚗 O mașină costă 76 850 de lei. Rotunjit la mii, cam cât costă?', rostit: 'O mașină costă șaptezeci și șase de mii opt sute cincizeci de lei. Rotunjit la mii, cam cât costă?', var: ['77 000', '76 000', '80 000'], corect: '77 000', bine: 'Corect! Cifra miilor este șase, iar vecina ei este opt. Șase crește la șapte: cam șaptezeci și șapte de mii de lei.', rau: 'La mii ne uităm la cifra sutelor: opt. Opt este mai mare decât cinci, deci rotunjim în sus, la șaptezeci și șapte de mii de lei.' }, s: { obiecte: [{ k: 'masina', e: '🚗', m: 70, x: 312, y: 80 }], creta: ['76 850 lei ≈ ?'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Rotunjirea ne ajută să estimăm. Un oraș are două sute nouăzeci și opt de mii două sute de locuitori, iar orașul vecin, o sută nouă mii șapte sute. Rotunjim la zeci de mii: trei sute de mii plus o sută zece mii fac patru sute zece mii.', s: { obiecte: [], creta: ['298 200 + 109 700 ≈ ?', '300 000 + 110 000 = 410 000', '!exact: 298 200 + 109 700 = 407 900'], cretaY: 110 } },
  { c: 'B', q: { text: 'Cam cât face 512 300 − 198 700, la sute de mii?', rostit: 'Cinci sute douăsprezece mii trei sute minus o sută nouăzeci și opt de mii șapte sute. Cam cât face, dacă rotunjim la sute de mii?', var: ['300 000', '400 000', '200 000'], corect: '300 000', bine: 'Bravo! Cinci sute de mii minus două sute de mii fac trei sute de mii. Rezultatul exact este aproape: trei sute treisprezece mii șase sute.', rau: 'Rotunjim fiecare număr: cinci sute douăsprezece mii trei sute devine cinci sute de mii, iar o sută nouăzeci și opt de mii șapte sute devine două sute de mii. Diferența este cam trei sute de mii.' }, s: { creta: ['512 300 − 198 700 ≈ ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum invers: ce numere devin trei sute cincizeci de mii, la zeci de mii? Toate numerele de la trei sute patruzeci și cinci de mii până la trei sute cincizeci și patru de mii nouă sute nouăzeci și nouă.', s: { obiecte: axa(340000, 2000, [345000, 354999]), creta: ['345 000 … 354 999 ≈ 350 000'], cretaY: 320 } },
  { c: 'B', q: { text: 'Cel mai mare număr care, rotunjit la zeci de mii, dă 350 000 este…', rostit: 'Care este cel mai mare număr care, rotunjit la zeci de mii, devine trei sute cincizeci de mii?', var: ['354 999', '355 000', '359 999', '350 000'], corect: '354 999', bine: 'Corect! Vecina, cifra unităților de mii, este patru, deci rotunjim în jos. Cu încă unu ajungem la trei sute cincizeci și cinci de mii, care urcă la trei sute șaizeci de mii.', rau: 'Ca să coboare la trei sute cincizeci de mii, cifra unităților de mii trebuie să fie cel mult patru. Cel mai mare astfel de număr este trei sute cincizeci și patru de mii nouă sute nouăzeci și nouă.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit o dată la vecina din dreapta, iar în dreapta scriu zerouri. Aleg ordinul după cât de exact trebuie să fie rezultatul.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre rotunjirea numerelor mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rotunjim numerele mari', randuri: ['Prin lipsă: numărul rotund mai mic. Prin adaos: numărul rotund mai mare.', 'Rotunjirea alege numărul rotund cel mai apropiat.', 'Ne uităm o singură dată la vecina din dreapta: de la 0 la 4 rămâne, de la 5 la 9 crește.', 'În dreapta cifrei scriem numai zerouri: 574 382 devine 570 000 la zeci de mii.', 'Estimăm: 298 200 plus 109 700 este cam 410 000.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Găsește cifra ordinului și uită-te o singură dată la vecina din dreapta: de la zero la patru rămâne, de la cinci la nouă crește cu unu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('462 718 rotunjit la mii', 'Rotunjește patru sute șaizeci și două de mii șapte sute optsprezece la mii.', '463 000', ['462 000', '460 000'], 'La mii, uită-te la cifra sutelor.'),
    b('83 400 rotunjit la zeci de mii', 'Rotunjește optzeci și trei de mii patru sute la zeci de mii.', '80 000', ['90 000', '83 000'], 'La zeci de mii, uită-te la cifra unităților de mii.'),
    b('752 000 rotunjit la sute de mii', 'Rotunjește șapte sute cincizeci și două de mii la sute de mii.', '800 000', ['700 000', '750 000'], 'La sute de mii, uită-te la cifra zecilor de mii.'),
    // mediu
    e('219 600, la mii: aproximarea prin lipsă este…', 'Două sute nouăsprezece mii șase sute, la mii. Care este aproximarea prin lipsă?', '219 000', ['220 000', '210 000'], 'Prin lipsă înseamnă numărul rotund mai mic, chiar dacă celălalt este mai aproape.'),
    e('649 700 rotunjit la sute de mii', 'Rotunjește șase sute patruzeci și nouă de mii șapte sute la sute de mii.', '600 000', ['700 000', '650 000'], 'Nu rotunji în trepte. Uită-te doar la cifra zecilor de mii.'),
    e('995 100 rotunjit la zeci de mii', 'Rotunjește nouă sute nouăzeci și cinci de mii o sută la zeci de mii.', '1 000 000', ['990 000', '900 000'], 'Vecina este cinci, deci adaugi zece mii. După nouă sute nouăzeci de mii vine un milion.'),
    // de gândire
    e('Cam cât face 248 900 + 152 300, la zeci de mii?', 'Două sute patruzeci și opt de mii nouă sute plus o sută cincizeci și două de mii trei sute. Cam cât face, dacă rotunjim la zeci de mii?', '400 000', ['390 000', '410 000'], 'Rotunjește fiecare număr la zeci de mii, apoi adună.'),
    e('Cel mai mic număr care, rotunjit la sute de mii, dă 300 000 este…', 'Care este cel mai mic număr care, rotunjit la sute de mii, devine trei sute de mii?', '250 000', ['249 999', '300 000'], 'Ca să urce la trei sute de mii, cifra zecilor de mii trebuie să fie cel puțin cinci.'),
  ];
}
