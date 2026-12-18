// Matematică, clasa a III-a (varianta Completă): Rotunjirea numerelor până la 10 000 la zeci, la sute și la mii, pe larg:
// ce înseamnă „aproximativ” și semnul ≈; rotunjirea ca cel mai apropiat număr rotund, pe axă; metoda în patru pași
// (cifra ordinului, vecina din dreapta, păstrăm sau creștem cu 1, zerouri în dreapta); același număr rotunjit la zeci, sute, mii;
// capcanele (rotunjirea în trepte, cifra 9 care crește, cifrele din dreapta uitate, jumătatea și numerele deja rotunde);
// estimarea unei sume și a unei diferențe, alegerea rotunjirii potrivite, verificarea unui calcul,
// cel mai mic număr care se rotunjește la un număr dat. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-rotunjire-10000-complet', baza: 'cl3-rotunjire-10000', titlu: 'Rotunjim la zeci, la sute și la mii', icon: '🎯', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-rotunjire-10000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// axa numerelor: 11 gradații, din `pas` în `pas`, pornind de la `de`; capetele sunt galbene.
// `n` = numărul de rotunjit, pe un cartonaș galben deasupra axei, la locul lui
const AX = (i) => 42 + i * 54;
const axa = (de, pas, n = null, y = 220) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => ({ k: `t${i}`, w: '|', l: String(de + i * pas), m: 30, c: i % 10 === 0 ? '#fde68a' : '#fff', x: AX(i), y: y + 16 })),
  ...(n != null ? [{ k: 'nr', w: String(n), box: true, bg: '#fde68a', m: 28, x: Math.round(AX((n - de) / pas)), y: y - 80 }, { k: 'sageata', e: '⬇️', m: 30, x: Math.round(AX((n - de) / pas)), y: y - 36 }] : []),
];
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 34, x, y, ...alt });
// un număr de patru cifre pe ordine (M S Z U); `ord` = ordinul la care rotunjim (galben), vecina lui din dreapta e albastră
const ORD = ['M', 'S', 'Z', 'U'];
const cifre = (n, ord = null) => {
  const i = ORD.indexOf(ord);
  return [
    ...ORD.map((w, j) => ({ k: `h${j}`, w, m: 26, c: '#fde68a', x: 222 + j * 60, y: 40 })),
    ...String(n).split('').map((d, j) => ({ k: `d${j}`, w: d, box: true, m: 46, x: 222 + j * 60, y: 100, bg: j === i ? '#fde68a' : j === i + 1 ? '#bfdbfe' : '#fffbea', lumina: j === i })),
  ];
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg rotunjirea numerelor până la zece mii: la zeci, la sute și la mii. Vom vedea și cum ne ajută rotunjirea să ne verificăm calculele.' },
  { c: 'C', poza: 'gandeste', t: 'Rotunjirea la zeci o știu din clasa a doua. Ce e nou?' },
  { c: 'B', poza: 'arata', t: 'Acum numerele sunt mai mari și rotunjim și la mii. Întâi un cuvânt: aproximativ. Dacă la un meci au venit trei mii nouă sute șaizeci și doi de spectatori, spunem că au fost aproximativ patru mii.', s: { obiecte: [{ k: 'stadion', e: '🏟️', m: 90, x: 312, y: 100 }], creta: ['3962 ≈ 4000', 'semnul ≈ se citește: aproximativ egal'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'A rotunji înseamnă a înlocui un număr cu cel mai apropiat număr rotund. Pe axă se vede că trei mii nouă sute șaizeci și doi stă foarte aproape de patru mii și departe de trei mii.', s: { obiecte: axa(3000, 100, 3962), creta: [] } },
  { c: 'B', q: { text: 'Ca în clasa a II-a: 358 rotunjit la zeci', rostit: 'Ca în clasa a doua: rotunjește trei sute cincizeci și opt la zeci.', var: [360, 350, 400], corect: 360, bine: 'Bravo! Unitățile sunt opt, mai mult de cinci, deci urcăm la trei sute șaizeci.', rau: 'La zeci ne uităm la unități. Opt este mai mare decât cinci, deci rotunjim în sus: trei sute șaizeci.' }, s: { obiecte: axa(350, 1, 358) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru numere mari, rotunjim în patru pași. Primul pas: găsim cifra ordinului la care rotunjim. Al doilea: ne uităm la vecina ei din dreapta.', s: { obiecte: [], creta: ['Pasul 1: găsim cifra ordinului.', 'Pasul 2: privim vecina din dreapta.'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas: dacă vecina este mai mică decât cinci, cifra rămâne la fel. Dacă este cinci sau mai mare, cifra crește cu unu. Al patrulea: toate cifrele din dreapta devin zero.', s: { creta: ['Pasul 1: găsim cifra ordinului.', 'Pasul 2: privim vecina din dreapta.', 'Pasul 3: 0–4 rămâne, 5–9 crește cu 1.', 'Pasul 4: în dreapta scriem zerouri.'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Rotunjim trei mii patru sute optzeci și doi la sute. Cifra sutelor este patru. Vecina ei din dreapta, cifra zecilor, este opt.', s: { obiecte: cifre(3482, 'S'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Opt este mai mare decât cinci, deci patru crește la cinci. Zecile și unitățile devin zero. Obținem trei mii cinci sute.', s: { obiecte: cifre(3500, 'S'), creta: ['!3482 ≈ 3500 (la sute)'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Același număr dă rezultate diferite, după ordinul ales. Șase mii două sute cincizeci și șapte devine șase mii două sute șaizeci la zeci, șase mii trei sute la sute și șase mii la mii.', s: { obiecte: [nr('n', 6257, 312, 50, { m: 44 }), nr('r1', 'la zeci: 6260', 312, 140), nr('r2', 'la sute: 6300', 312, 215), nr('r3', 'la mii: 6000', 312, 290)], creta: [] } },
  { c: 'B', q: { text: 'Rotunjește 8143 la sute', rostit: 'Rotunjește opt mii o sută patruzeci și trei la sute.', var: [8100, 8200, 8000], corect: 8100, bine: 'Corect! Cifra sutelor este unu, iar vecina ei, patru, este mai mică decât cinci. Unu rămâne: opt mii o sută.', rau: 'La sute ne uităm la zeci. Patru este mai mic decât cinci, deci cifra sutelor rămâne unu: opt mii o sută.' }, s: { obiecte: cifre(8143, 'S') } },
  { c: 'B', q: { text: 'Rotunjește 2735 la zeci', rostit: 'Rotunjește două mii șapte sute treizeci și cinci la zeci.', var: [2740, 2730, 2700], corect: 2740, bine: 'Bravo! Vecina este cinci, iar la cinci rotunjim în sus: două mii șapte sute patruzeci.', rau: 'La zeci ne uităm la unități. Cifra unităților este cinci, iar la cinci rotunjim în sus: două mii șapte sute patruzeci.' }, s: { obiecte: cifre(2735, 'Z') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu spui, eu scriu. Rotunjim cinci mii șase sute șaptezeci și unu la mii. Care este cifra miilor și care este vecina ei?', s: { obiecte: cifre(5671, 'M') } },
  { c: 'C', poza: 'gandeste', t: 'Cifra miilor este cinci, iar vecina ei, cifra sutelor, este șase. Șase este mai mare decât cinci, deci cinci crește la șase. Șase mii!', s: { obiecte: cifre(6000, 'M'), creta: ['!5671 ≈ 6000 (la mii)'], cretaY: 230 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Încă unul: șapte mii patruzeci și opt, rotunjit la sute.', s: { obiecte: cifre(7048, 'S'), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cifra sutelor este zero. Vecina ei este patru, mai mică decât cinci, deci zero rămâne. Rezultatul este șapte mii.' },
  { c: 'B', poza: 'arata', t: 'Corect! Pe axă se vede de ce: șapte mii patruzeci și opt este mai aproape de șapte mii decât de șapte mii o sută.', s: { obiecte: axa(7000, 10, 7048), creta: ['!7048 ≈ 7000 (la sute)'], cretaY: 330 } },
  { c: 'B', q: { text: 'Rotunjește 9254 la sute', rostit: 'Rotunjește nouă mii două sute cincizeci și patru la sute.', var: [9300, 9200, 9000], corect: 9300, bine: 'Bravo! Vecina sutelor este cinci, deci doi crește la trei: nouă mii trei sute.', rau: 'La sute ne uităm la zeci. Cifra zecilor este cinci, deci rotunjim în sus: nouă mii trei sute.' }, s: { obiecte: cifre(9254, 'S'), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rotunjirea în trepte. La patru mii patru sute nouăzeci, rotunjit la mii, unii rotunjesc întâi la sute, patru mii cinci sute, apoi la mii, cinci mii. Este greșit!', s: { obiecte: [], creta: ['4490 la mii:', 'greșit: 4490 → 4500 → 5000'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Ne uităm o singură dată, doar la vecina din dreapta. La mii, vecina este cifra sutelor, patru. Patru este mai mic decât cinci, deci rotunjim în jos, la patru mii.', s: { obiecte: axa(4000, 100, 4490), creta: ['!corect: 4490 ≈ 4000'], cretaY: 330 } },
  { c: 'B', q: { text: 'Rotunjește 2449 la mii', rostit: 'Rotunjește două mii patru sute patruzeci și nouă la mii.', var: [2000, 3000, 2500], corect: 2000, bine: 'Corect! La mii ne uităm doar la sute: patru, mai mic decât cinci. Nouă de la unități nu contează.', rau: 'Nu rotunjim în trepte. La mii ne uităm doar la cifra sutelor, patru, mai mică decât cinci. Rezultatul este două mii.' }, s: { obiecte: cifre(2449, 'M'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cifra nouă care crește. O mie nouă sute șaizeci, rotunjit la sute: nouă sute crește cu o sută și devine o mie. Așa ajungem la două mii.', s: { obiecte: [], creta: ['1960 la sute:', '19 sute + 1 sută = 20 de sute', '!1960 ≈ 2000'], cretaY: 120 } },
  { c: 'B', q: { text: 'Rotunjește 8962 la sute', rostit: 'Rotunjește opt mii nouă sute șaizeci și doi la sute.', var: [9000, 8900, 8000], corect: 9000, bine: 'Perfect! Vecina este șase, deci nouă sute cresc cu o sută și devin o mie. Opt mii plus o mie fac nouă mii.', rau: 'Cifra zecilor este șase, deci rotunjim în sus. Opt mii nouă sute plus o sută fac nouă mii.' }, s: { obiecte: cifre(8962, 'S'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: uităm zerourile. Cinci mii trei sute patruzeci și unu, la sute, nu este cinci mii trei sute patruzeci, ci cinci mii trei sute. Toate cifrele din dreapta devin zero.', s: { obiecte: [], creta: ['5341 la sute:', 'greșit: 5340', '!corect: 5300'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: jumătatea și numerele deja rotunde. Opt mii cinci sute, la mii, devine nouă mii, pentru că la cinci urcăm. Iar șase mii, la sute, rămâne șase mii: este deja rotund.', s: { creta: ['8500 ≈ 9000 (la mii)', '6000 rămâne 6000 (la sute)'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Rotunjirea ne ajută să estimăm. Mama vrea un frigider de două mii nouă sute cincizeci de lei și o mașină de spălat de o mie opt sute nouăzeci de lei. Are cinci mii de lei. Îi ajung?', s: { obiecte: [nr('fr', '🧊 2950 lei', 180, 100), nr('ms', '🧺 1890 lei', 444, 100), nr('bani', 'are: 5000 lei', 312, 190, { bg: '#bbf7d0' })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Rotunjesc la mii: trei mii plus două mii fac cinci mii. Exact cât are mama. Nu-mi dau seama dacă îi ajung.', s: { creta: ['la mii: 3000 + 2000 = 5000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Bine observat! Când estimarea e prea aproape, rotunjim mai fin, la sute. Trei mii plus o mie nouă sute fac patru mii nouă sute. Îi ajung! Calculul exact dă patru mii opt sute patruzeci.', s: { creta: ['la mii: 3000 + 2000 = 5000', 'la sute: 3000 + 1900 = 4900', '!exact: 2950 + 1890 = 4840'], cretaY: 260 } },
  { c: 'B', q: { text: 'Cam cât face 6120 − 2980?', rostit: 'Șase mii o sută douăzeci minus două mii nouă sute optzeci. Cam cât face, dacă rotunjim la mii?', var: [3000, 4000, 2000], corect: 3000, bine: 'Bravo! Șase mii minus trei mii fac trei mii. Rezultatul exact este aproape: trei mii o sută patruzeci.', rau: 'Rotunjim la mii: șase mii o sută douăzeci devine șase mii, iar două mii nouă sute optzeci devine trei mii. Șase mii minus trei mii fac trei mii.' }, s: { obiecte: [], creta: ['6120 − 2980 ≈ ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Estimarea ne arată și greșelile. Radu a calculat patru mii o sută nouă plus două mii nouăzeci și a obținut patru mii trei sute nouăzeci și nouă. Estimăm: patru mii plus două mii fac șase mii. Rezultatul lui e prea departe, deci a greșit.', s: { creta: ['Radu: 4109 + 2090 = 4399', 'estimăm: 4000 + 2000 = 6000', '!corect: 4109 + 2090 = 6199'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cel mai mic număr care, rotunjit la sute, dă 3500?', rostit: 'Care este cel mai mic număr care, rotunjit la sute, devine trei mii cinci sute?', var: [3450, 3449, 3500, 3410], corect: 3450, bine: 'Bravo! Trei mii patru sute cincizeci are vecina cinci, deci urcă la trei mii cinci sute. Trei mii patru sute patruzeci și nouă ar coborî la trei mii patru sute.', rau: 'Ca să urce la trei mii cinci sute, cifra zecilor trebuie să fie cel puțin cinci. Cel mai mic astfel de număr este trei mii patru sute cincizeci.' }, s: { obiecte: axa(3400, 10, 3450), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit doar o dată la vecina din dreapta, iar cifrele din dreapta devin zero. Cu rotunjirea îmi verific și calculele.', s: { obiecte: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum rotunjim numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rotunjim numerele', randuri: ['Rotunjim la cel mai apropiat număr rotund: 3962 este aproximativ 4000.', 'Ne uităm o singură dată la vecina din dreapta ordinului.', 'Sub 5 cifra rămâne, de la 5 în sus crește cu 1. În dreapta punem zerouri.', 'La zeci, la sute, la mii: 6257 devine 6260, 6300, 6000.', 'Estimăm: 2950 + 1890 este cam 3000 + 1900, adică 4900.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Găsește cifra ordinului și uită-te la vecina din dreapta: sub cinci rămâne, de la cinci în sus crește cu unu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('5263 rotunjit la zeci', 'Rotunjește cinci mii două sute șaizeci și trei la zeci.', 5260, [5270, 5300], 'La zeci, uită-te la unități.'),
    b('3870 rotunjit la sute', 'Rotunjește trei mii opt sute șaptezeci la sute.', 3900, [3800, 4000], 'La sute, uită-te la zeci.'),
    b('6215 rotunjit la mii', 'Rotunjește șase mii două sute cincisprezece la mii.', 6000, [7000, 6200], 'La mii, uită-te la sute.'),
    // mediu
    e('3449 rotunjit la mii', 'Rotunjește trei mii patru sute patruzeci și nouă la mii.', 3000, [4000, 3500], 'Nu rotunji în trepte. Uită-te doar la cifra sutelor.'),
    e('7981 rotunjit la sute', 'Rotunjește șapte mii nouă sute optzeci și unu la sute.', 8000, [7900, 7000], 'Nouă sute plus o sută fac o mie.'),
    e('Cam cât face 4870 + 3120?', 'Patru mii opt sute șaptezeci plus trei mii o sută douăzeci. Cam cât face, dacă rotunjim la mii?', 8000, [7000, 9000], 'Rotunjește fiecare număr la mii, apoi adună.'),
    // de gândire
    e('Cel mai mare număr care, rotunjit la zeci, dă 2480?', 'Care este cel mai mare număr care, rotunjit la zeci, devine două mii patru sute optzeci?', 2484, [2485, 2489], 'Ca să coboare la două mii patru sute optzeci, unitățile trebuie să fie mai mici decât cinci.'),
    e('Ana: 5980 + 2030 = 7010. Estimarea arată că…', 'Ana a calculat cinci mii nouă sute optzeci plus două mii treizeci și a obținut șapte mii zece. Ce arată estimarea la mii?', 'a greșit', ['e corect'], 'Rotunjește la mii: șase mii plus două mii. Cât ar trebui să iasă?'),
  ];
}
