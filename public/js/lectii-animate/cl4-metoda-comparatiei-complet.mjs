// Matematică, clasa a IV-a: Metoda comparației, pe larg: termenii (mărimile, aducerea la același termen de comparație, valoarea
// unei bucăți), cei patru pași (scriem pe coloane, egalăm, scădem, înlocuim) și proba în rândul neatins; cele trei feluri de a
// egala: o mărime e deja la fel, înmulțim un rând, înmulțim ambele rânduri; capcane (înmulțim doar o parte din rând, mărimile
// amestecate, egalarea prin împărțire, proba în rândul greșit) și o problemă cu locuri în microbuze și autocare. Probleme
// originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-metoda-comparatiei-complet', baza: 'cl4-metoda-comparatiei', titlu: 'Probleme: metoda comparației', icon: '🔎', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-comparatiei'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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

// Pornim: 1 sandviș + 1 apă = 12 lei; 1 sandviș + 2 ape = 15 lei
const ZILE = [{ k: 'luni', w: 'luni: 🥪 + 💧 = 12 lei', box: true, bg: '#fef3c7', m: 26, x: 312, y: 80 }, { k: 'marti', w: 'marți: 🥪 + 💧 + 💧 = 15 lei', box: true, bg: '#fef3c7', m: 26, x: 312, y: 155 }];
// blocuri de desen și plastilină: 2b + 3p = 34, 2b + 5p = 46 (bloc 8 lei, cutie 6 lei)
const BP = ['blocuri', 'plastilină', 'lei'];
const B1 = ['a', ['2 blocuri', '3 cutii', '34 de lei']];
const B2 = ['b', ['2 blocuri', '5 cutii', '46 de lei']];
// mere și prune: 3m + 2p = 31, 6m + 5p = 70 (mere 5 lei, prune 8 lei)
const MP = ['mere', 'prune', 'lei'];
const M1 = ['m', ['3 kg de mere', '2 kg de prune', '31 de lei']];
const M1x2 = ['m', ['6 kg de mere', '4 kg de prune', '62 de lei']];
const M2 = ['n', ['6 kg de mere', '5 kg de prune', '70 de lei']];
// cinema: 3 bilete + 2 pungi = 66, 3 bilete + 4 pungi = 78 (bilet 18 lei, pungă 6 lei)
const CF = ['bilete', 'floricele', 'lei'];
const F1 = ['f', ['3 bilete', '2 pungi', '66 de lei']];
const F2 = ['g', ['3 bilete', '4 pungi', '78 de lei']];
// cireșe și caise: 2c + 3k = 70, 3c + 2k = 80 (cireșe 20 de lei, caise 10 lei)
const CK = ['cireșe', 'caise', 'lei'];
const K1 = ['c', ['2 kg de cireșe', '3 kg de caise', '70 de lei']];
const K2 = ['d', ['3 kg de cireșe', '2 kg de caise', '80 de lei']];
const K1x3 = ['c', ['6 kg de cireșe', '9 kg de caise', '210 lei']];
const K2x2 = ['d', ['6 kg de cireșe', '4 kg de caise', '160 de lei']];
// pâine și cornuri: 6p + 4c = 42, 3p + 5c = 30 (pâine 5 lei, corn 3 lei); egalăm prin împărțire
const PC = ['pâini', 'cornuri', 'lei'];
const P1 = ['p', ['6 pâini', '4 cornuri', '42 de lei']];
const P1i2 = ['p', ['3 pâini', '2 cornuri', '21 de lei']];
const P2 = ['r', ['3 pâini', '5 cornuri', '30 de lei']];
// excursia: 2 microbuze + 1 autocar = 86 de locuri, 3 microbuze + 2 autocare = 154 (microbuz 18, autocar 50)
const MA = ['microbuze', 'autocare', 'locuri'];
const A1 = ['x', ['2 microbuze', '1 autocar', '86 de locuri']];
const A1x2 = ['x', ['4 microbuze', '2 autocare', '172 de locuri']];
const A2 = ['y', ['3 microbuze', '2 autocare', '154 de locuri']];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg metoda comparației. Vom afla două numere necunoscute deodată, la cumpărături, la fructe și chiar la locurile dintr-un autocar.' },
  { c: 'C', poza: 'gandeste', t: 'Până acum am avut doar un număr necunoscut. Cum aflu două deodată?' },
  { c: 'B', poza: 'arata', t: 'Pornim de la o întâmplare. Luni, Ioana a cumpărat un sandviș și o sticlă de apă cu doisprezece lei. Marți a cumpărat un sandviș și două sticle de apă cu cincisprezece lei.', s: { obiecte: ZILE, creta: [] } },
  { c: 'B', q: { text: 'Cât costă o sticlă de apă?', var: [3, 15, 12], corect: 3, bine: 'Bravo! Sandvișul e la fel în ambele zile. Cei trei lei în plus vin doar de la a doua sticlă de apă. Iar sandvișul costă doisprezece minus trei, adică nouă lei.', rau: 'Compară zilele: sandvișul e la fel, dar marți e o sticlă în plus. Cincisprezece minus doisprezece fac trei lei: atât costă o sticlă.' } },
  { c: 'B', poza: 'arata', t: 'Ai folosit deja metoda comparației! Sandvișurile și sticlele sunt mărimile problemei. Când o mărime este la fel în ambele situații, spunem că le-am adus la același termen de comparație. Prin scădere, ea dispare și aflăm valoarea unei singure bucăți din cealaltă mărime.', s: { creta: ['mărimile: sandvișuri, sticle de apă', 'același termen de comparație: 1 sandviș', 'valoarea unei bucăți: 1 sticlă = 3 lei'], cretaY: 230 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum o problemă adevărată. O clasă cumpără două blocuri de desen și trei cutii de plastilină cu treizeci și patru de lei. Altă clasă cumpără două blocuri și cinci cutii de plastilină cu patruzeci și șase de lei. Cât costă un bloc și cât costă o cutie?', s: { obiecte: enunt('t', ['🎨 2 blocuri de desen și 3 cutii de plastilină: 34 de lei.', '🎨 2 blocuri de desen și 5 cutii de plastilină: 46 de lei.', 'Cât costă un bloc? Cât costă o cutie?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pasul unu: scriem datele pe scurt, una sub alta. Aceeași mărime stă mereu în aceeași coloană: blocurile în prima, plastilina în a doua, banii în a treia.', s: { obiecte: schema(BP, [B1, B2]) } },
  { c: 'B', q: { text: 'Ce mărime este la fel în cele două rânduri?', var: ['blocurile', 'cutiile de plastilină', 'banii'], corect: 'blocurile', bine: 'Corect! Ambele clase cumpără câte două blocuri. Problema este deja adusă la același termen de comparație.', rau: 'Privește prima coloană: două blocuri sus, două blocuri jos. Blocurile sunt la fel, deci diferența de bani vine de la plastilină.' }, s: { obiecte: schema(BP, [B1, B2], { lum: [0] }) } },
  { c: 'B', poza: 'arata', t: 'Pasul doi: punem deasupra rândul cu suma mai mare și scădem. Blocurile dispar. Rămân două cutii de plastilină, care costă patruzeci și șase minus treizeci și patru, adică doisprezece lei. O cutie costă șase lei.', s: { obiecte: schema(BP, [B2, B1], { scad: true, tai: [0], rez: ['', '2 cutii', '12 lei'] }), creta: ['12 : 2 = 6 lei (o cutie)'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Pasul trei: înlocuim prețul găsit într-unul dintre rânduri. În primul rând, trei cutii costă trei ori șase, adică optsprezece lei. Pentru blocuri rămân treizeci și patru minus optsprezece, adică șaisprezece lei. Un bloc costă opt lei.', s: { obiecte: schema(BP, [B1], { lum: [1] }), creta: ['3 × 6 = 18 lei (plastilina)', '34 − 18 = 16 lei (blocurile)', '!16 : 2 = 8 lei (un bloc)'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Pasul patru: proba. O facem în rândul pe care nu l-am folosit la înlocuire, adică în al doilea. Două blocuri a câte opt lei și cinci cutii a câte șase lei fac șaisprezece plus treizeci, adică patruzeci și șase de lei. Corect!', s: { obiecte: schema(BP, [B2], { lum: [2] }), creta: ['Proba: 2 × 8 + 5 × 6 = 16 + 30 = 46 ✓'] } },
  { c: 'B', poza: 'arata', t: 'Al doilea caz: nicio coloană nu este la fel. Trei kilograme de mere și două kilograme de prune costă treizeci și unu de lei. Șase kilograme de mere și cinci kilograme de prune costă șaptezeci de lei.', s: { obiecte: schema(MP, [M1, M2]), creta: [] } },
  { c: 'B', q: { text: 'Ce facem ca să egalăm merele?', rostit: 'Sus sunt trei kilograme de mere, jos sunt șase. Ce facem ca să egalăm merele?', var: ['înmulțim primul rând cu doi', 'adunăm trei kilograme', 'scădem rândurile așa'], corect: 'înmulțim primul rând cu doi', bine: 'Corect! Trei kilograme luate de două ori fac șase. Înmulțim tot rândul: și prunele, și banii.', rau: 'Dacă scădem acum, nu dispare nimic. Trei ori doi fac șase, deci înmulțim cu doi tot primul rând.' }, s: { obiecte: schema(MP, [M1, M2], { lum: [0] }) } },
  { c: 'B', poza: 'arata', t: 'Primul rând înmulțit cu doi: șase kilograme de mere, patru kilograme de prune, șaizeci și doi de lei. Acum suma mai mare e jos, deci scădem primul rând din al doilea. Rămâne un kilogram de prune, care costă opt lei.', s: { obiecte: schema(MP, [M2, M1x2], { eti: { m: '× 2' }, scad: true, tai: [0], rez: ['', '1 kg de prune', '8 lei'] }) } },
  { c: 'B', q: { text: 'Cât costă 1 kg de mere?', rostit: 'Un kilogram de prune costă opt lei. În primul rând din enunț, trei kilograme de mere și două kilograme de prune costă treizeci și unu de lei. Cât costă un kilogram de mere?', var: [5, 15, 8], corect: 5, bine: 'Bravo! Prunele costă șaisprezece lei, iar merele treizeci și unu minus șaisprezece, adică cincisprezece lei. Cincisprezece împărțit la trei egal cinci. Proba în al doilea rând: treizeci plus patruzeci fac șaptezeci.', rau: 'Două kilograme de prune costă șaisprezece lei. Pentru mere rămân treizeci și unu minus șaisprezece, adică cincisprezece lei, iar un kilogram costă cinci lei.' }, s: { obiecte: schema(MP, [M1], { lum: [1] }), creta: ['2 × 8 = 16 lei (prunele)', '31 − 16 = 15 lei (merele)', '15 : 3 = ?'], cretaY: 170 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună: tu spui, eu scriu. La cinema, trei bilete și două pungi de floricele costă șaizeci și șase de lei. Trei bilete și patru pungi de floricele costă șaptezeci și opt de lei.', s: { obiecte: schema(CF, [F1, F2]), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Biletele sunt la fel. Pun jos rândul mai mic și scad: două pungi de floricele costă doisprezece lei, deci o pungă costă șase lei.', s: { obiecte: schema(CF, [F2, F1], { scad: true, tai: [0], rez: ['', '2 pungi', '12 lei'] }) } },
  { c: 'C', poza: 'gandeste', t: 'În primul rând, două pungi fac doisprezece lei. Deci trei bilete costă cincizeci și patru de lei, iar un bilet costă optsprezece lei!', s: { obiecte: schema(CF, [F1], { lum: [0] }), creta: ['66 − 12 = 54 de lei (biletele)', '!54 : 3 = 18 lei (un bilet)'], cretaY: 170 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Și proba în al doilea rând: trei bilete fac cincizeci și patru de lei, patru pungi fac douăzeci și patru. Împreună, șaptezeci și opt de lei.', s: { obiecte: schema(CF, [F2], { lum: [2] }), creta: ['Proba: 3 × 18 + 4 × 6 = 54 + 24 = 78 ✓'] } },
  { c: 'B', poza: 'arata', t: 'Acum una mai grea. Două kilograme de cireșe și trei kilograme de caise costă șaptezeci de lei. Trei kilograme de cireșe și două kilograme de caise costă optzeci de lei. Aici un singur rând înmulțit nu ajunge.', s: { obiecte: schema(CK, [K1, K2], { lum: [0] }), creta: [] } },
  { c: 'B', q: { text: 'Cireșe: 2 kg sus, 3 kg jos. La cât le egalăm?', rostit: 'Sus sunt două kilograme de cireșe, jos sunt trei. La câte kilograme le putem egala, prin înmulțire?', var: ['câte șase kilograme', 'câte cinci kilograme', 'câte trei kilograme'], corect: 'câte șase kilograme', bine: 'Bravo! Doi ori trei fac șase, iar trei ori doi fac tot șase. Înmulțim primul rând cu trei și al doilea cu doi.', rau: 'Din doi nu ajungem la trei sau la cinci prin înmulțire. Dar doi ori trei fac șase, iar trei ori doi fac tot șase: înmulțim primul rând cu trei și al doilea cu doi.' } },
  { c: 'B', poza: 'arata', t: 'Primul rând ori trei: șase kilograme de cireșe, nouă de caise, două sute zece lei. Al doilea ori doi: șase kilograme de cireșe, patru de caise, o sută șaizeci de lei. Scădem: cinci kilograme de caise costă cincizeci de lei.', s: { obiecte: schema(CK, [K1x3, K2x2], { eti: { c: '× 3', d: '× 2' }, scad: true, tai: [0], rez: ['', '5 kg de caise', '50 de lei'] }) } },
  { c: 'C', poza: 'bucuros', t: 'Un kilogram de caise costă zece lei! În primul rând, trei kilograme de caise fac treizeci de lei. Pentru două kilograme de cireșe rămân patruzeci de lei, deci douăzeci de lei kilogramul.', s: { obiecte: [], creta: ['50 : 5 = 10 lei (1 kg de caise)', '70 − 3 × 10 = 40 de lei (cireșele)', '40 : 2 = 20 de lei (1 kg de cireșe)', '!Proba: 3 × 20 + 2 × 10 = 60 + 20 = 80 ✓'], cretaY: 80 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: înmulțim doar o parte din rând. Dacă luăm de două ori mai multe fructe, plătim și de două ori mai mult. Banii se înmulțesc și ei!', s: { obiecte: [], creta: ['3 kg de mere + 2 kg de prune = 31 de lei', 'greșit: 6 kg de mere + 4 kg de prune = 31 de lei', '!corect: 6 kg de mere + 4 kg de prune = 62 de lei'], cretaY: 110 } },
  { c: 'B', q: { text: '3 pâini și 2 cornuri costă 21 de lei. Cât costă 9 pâini și 6 cornuri?', rostit: 'Trei pâini și două cornuri costă douăzeci și unu de lei. Cât costă nouă pâini și șase cornuri?', var: [63, 21, 27], corect: 63, bine: 'Bravo! Am înmulțit cu trei tot rândul: și pâinile, și cornurile, și banii. Douăzeci și unu ori trei fac șaizeci și trei.', rau: 'Nouă pâini și șase cornuri înseamnă de trei ori mai mult. Plătim de trei ori mai mult: douăzeci și unu ori trei fac șaizeci și trei de lei.' }, s: { creta: ['3 pâini + 2 cornuri = 21 de lei', '9 pâini + 6 cornuri = ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: mărimile amestecate. În enunț poate scrie întâi pixurile, apoi caietele. Noi le mutăm la locul lor, ca aceeași mărime să stea mereu în aceeași coloană.', s: { creta: ['enunț: 5 pixuri și 3 caiete costă 30 de lei', '3 caiete și 2 pixuri costă 21 de lei', '!pe coloane: caiete | pixuri | lei'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: uneori egalăm prin împărțire, nu prin înmulțire. Șase pâini și patru cornuri costă patruzeci și doi de lei. Trei pâini și cinci cornuri costă treizeci de lei. Jumătate din primul rând înseamnă trei pâini și două cornuri, pentru douăzeci și unu de lei.', s: { obiecte: schema(PC, [P1i2, P2], { eti: { p: ': 2' }, lum: [0] }), creta: [] } },
  { c: 'B', q: { text: 'Scădem rândurile. Cât costă un corn?', rostit: 'Acum pâinile sunt la fel: câte trei. Scădem rândurile. Cât costă un corn?', var: [3, 9, 5], corect: 3, bine: 'Bravo! Trei cornuri costă treizeci minus douăzeci și unu, adică nouă lei, deci un corn costă trei lei. Iar trei pâini costă douăzeci și unu minus șase, adică cincisprezece lei: o pâine costă cinci lei.', rau: 'Cinci cornuri minus două cornuri înseamnă trei cornuri, care costă nouă lei. Nouă împărțit la trei egal trei lei.' }, s: { obiecte: schema(PC, [P2, P1i2], { eti: { p: ': 2' }, scad: true, tai: [0], rez: ['', '3 cornuri', '9 lei'] }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: proba în rândul greșit. Prețul pâinii l-am aflat din primul rând, așa că acolo socoteala iese oricum. Proba adevărată o facem în rândul pe care nu l-am folosit: trei pâini și cinci cornuri.', s: { obiecte: schema(PC, [P2], { lum: [2] }), creta: ['pâine 5 lei, corn 3 lei', '!Proba: 3 × 5 + 5 × 3 = 15 + 15 = 30 ✓'], cretaY: 200 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Metoda merge și în afara magazinului. Școala pleacă în excursie. Două microbuze și un autocar au împreună optzeci și șase de locuri. Trei microbuze și două autocare au o sută cincizeci și patru de locuri. Microbuzele sunt la fel între ele, la fel și autocarele.', s: { obiecte: enunt('x', ['🚐 2 microbuze și 1 autocar: 86 de locuri.', '🚌 3 microbuze și 2 autocare: 154 de locuri.', 'Câte locuri are un microbuz? Dar un autocar?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Egalăm autocarele: înmulțim primul rând cu doi. Patru microbuze și două autocare au o sută șaptezeci și două de locuri. Suma mai mare este sus, deci scădem al doilea rând din primul.', s: { obiecte: schema(MA, [A1x2, A2], { eti: { x: '× 2' }, lum: [1] }) } },
  { c: 'B', q: { text: 'Câte locuri are un microbuz?', rostit: 'Scădem rândurile: o sută șaptezeci și două minus o sută cincizeci și patru. Câte locuri are un microbuz?', var: [18, 36, 9], corect: 18, bine: 'Corect! Autocarele dispar și rămâne un singur microbuz, cu optsprezece locuri.', rau: 'Patru microbuze minus trei microbuze înseamnă un microbuz. O sută șaptezeci și două minus o sută cincizeci și patru fac optsprezece locuri.' }, s: { obiecte: schema(MA, [A1x2, A2], { eti: { x: '× 2' }, scad: true, tai: [1], rez: ['1 microbuz', '', '18 locuri'] }) } },
  { c: 'B', q: { text: 'Câte locuri are un autocar?', rostit: 'Două microbuze au treizeci și șase de locuri. Din primul rând al enunțului, câte locuri are un autocar?', var: [50, 68, 86], corect: 50, bine: 'Bravo! Optzeci și șase minus treizeci și șase fac cincizeci de locuri într-un autocar.', rau: 'În primul rând sunt două microbuze, adică treizeci și șase de locuri. Optzeci și șase minus treizeci și șase fac cincizeci.' }, s: { obiecte: schema(MA, [A1], { lum: [0] }), creta: ['2 × 18 = 36 de locuri', '86 − 36 = ?'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba în al doilea rând: trei microbuze au cincizeci și patru de locuri, două autocare au o sută. Împreună, o sută cincizeci și patru de locuri!', s: { obiecte: schema(MA, [A2], { lum: [2] }), creta: ['!Proba: 3 × 18 + 2 × 50 = 54 + 100 = 154 ✓'] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii metodei comparației.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda comparației', randuri: ['Scriem datele una sub alta, fiecare mărime în coloana ei.', 'Egalăm o mărime, înmulțind sau împărțind rânduri întregi.', 'Scădem rândurile: mărimea egală dispare.', 'Aflăm valoarea unei bucăți, apoi înlocuim și aflăm cealaltă mărime.', 'Facem proba în rândul pe care nu l-am folosit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie datele una sub alta, pe coloane. Egalează o mărime, scade rândurile, apoi înlocuiește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('⚽ 1 minge și 3 fluiere costă 41 de lei. 1 minge și 1 fluier costă 31 de lei. Cât costă un fluier?', 'O minge și trei fluiere costă patruzeci și unu de lei. O minge și un fluier costă treizeci și unu de lei. Cât costă un fluier?', 5, [10, 26], 'Mingea e la fel. Scazi: două fluiere costă zece lei.'),
    b('🥔 2 kg de cartofi și 1 kg de ceapă costă 10 lei. 2 kg de cartofi și 3 kg de ceapă costă 18 lei. Cât costă 1 kg de cartofi?', 'Două kilograme de cartofi și un kilogram de ceapă costă zece lei. Două kilograme de cartofi și trei kilograme de ceapă costă optsprezece lei. Cât costă un kilogram de cartofi?', 3, [4, 6], 'Scazi rândurile și afli prețul cepei. Apoi îl scoți din primul rând.'),
    b('Când scădem rândurile, mărimea egală…', 'Ce se întâmplă cu mărimea egală, când scădem rândurile?', 'dispare', ['se dublează', 'rămâne la fel']),
    // mediu
    e('📒 1 caiet și 2 creioane costă 9 lei. 3 caiete și 4 creioane costă 23 de lei. Cât costă un creion?', 'Un caiet și două creioane costă nouă lei. Trei caiete și patru creioane costă douăzeci și trei de lei. Cât costă un creion?', 2, [4, 5], 'Înmulțește primul rând cu trei, ca să ai trei caiete și acolo. Apoi scade.'),
    e('Caietul costă 5 lei, creionul 2 lei. Proba: 3 × 5 + 4 × 2 = ?', 'Caietul costă cinci lei, iar creionul doi lei. Facem proba: trei ori cinci, plus patru ori doi. Cât fac?', 23, [9, 32], 'Înmulțirile se fac primele: cincisprezece plus opt.'),
    e('🧃 4 sucuri și 6 napolitane costă 38 de lei. 2 sucuri și 5 napolitane costă 25 de lei. Cât costă o napolitană?', 'Patru sucuri și șase napolitane costă treizeci și opt de lei. Două sucuri și cinci napolitane costă douăzeci și cinci de lei. Cât costă o napolitană?', 3, [5, 6], 'Ia jumătate din primul rând: două sucuri și trei napolitane costă nouăsprezece lei. Apoi scade.'),
    // de gândire
    e('🍇 2 kg de struguri și 3 kg de prune costă 46 de lei. 3 kg de struguri și 2 kg de prune costă 49 de lei. Cât costă 1 kg de struguri?', 'Două kilograme de struguri și trei kilograme de prune costă patruzeci și șase de lei. Trei kilograme de struguri și două kilograme de prune costă patruzeci și nouă de lei. Cât costă un kilogram de struguri?', 11, [8, 9], 'Înmulțește primul rând cu trei și al doilea cu doi, ca să ai câte șase kilograme de struguri.'),
    e('🎭 2 bilete de adult și 3 de copil costă 120 de lei. 3 de adult și 5 de copil costă 190 de lei. Cât costă împreună un bilet de adult și unul de copil?', 'La un spectacol, două bilete de adult și trei bilete de copil costă o sută douăzeci de lei. Trei bilete de adult și cinci bilete de copil costă o sută nouăzeci de lei. Cât costă împreună un bilet de adult și unul de copil?', 50, [30, 70], 'Egalează biletele de adult: primul rând ori trei, al doilea ori doi. Afli biletul de copil, apoi pe cel de adult, și le aduni.'),
  ];
}
