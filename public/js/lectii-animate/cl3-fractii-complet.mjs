// Matematică, clasa a III-a (varianta Completă): diviziunile întregului (doime, treime, sfert … zecime), părțile trebuie să fie egale,
// fracția: linia de fracție, numărătorul și numitorul, cum citim o fracție; fracții subunitare și echiunitare (egale cu întregul),
// capcanele (numere inversate, numitorul numărat greșit, numitor mai mare = parte mai mică), aplicații: o parte dintr-un număr, sfertul de oră. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-fractii-complet', baza: 'cl3-fractii', titlu: 'Fracțiile: jumătate, treime, sfert', icon: '🍕', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, programa: ['3-matematica-diviziuni-intreg', '3-matematica-fractia-numarator-numitor'], joc: '/games/matematica-aventurilor/' };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, vb = '0 0 120 120') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${corp}</svg>`)}`;
// o pizza (cerc) tăiată în `n` felii egale, din care `col` sunt colorate
const pizza = (n, col) => svg(n === 1 ? `<circle cx="60" cy="60" r="52" fill="${col ? '#f97316' : '#fef3c7'}" stroke="#7c2d12" stroke-width="2.5"/>` : Array.from({ length: n }, (_, i) => {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const p = (a) => `${(60 + 52 * Math.cos(a)).toFixed(1)},${(60 + 52 * Math.sin(a)).toFixed(1)}`;
  return `<path d="M60,60 L${p(a0)} A52,52 0 ${1 / n > 0.5 ? 1 : 0} 1 ${p(a1)} Z" fill="${i < col ? '#f97316' : '#fef3c7'}" stroke="#7c2d12" stroke-width="2.5"/>`;
}).join(''));
// o pizza tăiată strâmb: două bucăți care NU sunt egale
const PIZZA_STRAMBA = svg('<circle cx="60" cy="60" r="52" fill="#fef3c7" stroke="#7c2d12" stroke-width="2.5"/><path d="M85,14.4 A52,52 0 0 1 85,105.6 Z" fill="#f97316" stroke="#7c2d12" stroke-width="2.5"/>');
// o ciocolată (bandă) cu `n` pătrățele egale, din care `col` sunt colorate
const ciocolata = (n, col) => svg(Array.from({ length: n }, (_, i) => `<rect x="${4 + i * (292 / n)}" y="6" width="${292 / n}" height="48" fill="${i < col ? '#a16207' : '#fde68a'}" stroke="#451a03" stroke-width="2.5"/>`).join(''), '0 0 300 60');

const fr = (n, col, x = 312, y = 130, m = 190, k = `p${x}`) => ({ k, img: pizza(n, col), x, y, m });
const scris = (w, x = 312, y = 300) => ({ k: `s${x}`, w, box: true, bg: '#fde68a', m: 34, x, y });
const eticheta = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
const bara = (n, col) => ({ k: 'cioc', img: ciocolata(n, col), m: 520, h: 104, x: 312, y: 120 });
// douăsprezece ouă, în trei grupe egale de câte patru; prima grupă luminează
const OUA = Array.from({ length: 12 }, (_, i) => { const g = Math.floor(i / 4), j = i % 4; return { k: `ou${i}`, e: '🥚', m: 40, x: 130 + g * 182 + (j % 2) * 50, y: 70 + Math.floor(j / 2) * 55, lumina: g === 0 }; });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm fracțiile pe larg: cum împărțim un întreg în părți egale, cum se numesc părțile și cum scriem o fracție.' },
  { c: 'C', poza: 'gandeste', t: 'Știu de jumătate și de sfert. Mai sunt și altele?', s: { obiecte: [fr(1, 0)] } },
  { c: 'B', poza: 'arata', t: 'Mult mai multe! Întâi, un cuvânt nou: întregul. Întregul este tot obiectul, neîmpărțit: o pizza, o ciocolată, un măr. Când îl împărțim în părți egale, obținem diviziuni ale întregului.', s: { obiecte: [fr(1, 0), eticheta('l1', 'întregul', 312, 300, '#fde68a', 28)] } },
  { c: 'B', poza: 'arata', t: 'Atenție la cuvântul egale! Dacă tai pizza strâmb, într-o bucată mare și una mică, bucata mică nu este o jumătate. Toate părțile trebuie să fie la fel de mari.', s: { obiecte: [{ k: 'p180', img: PIZZA_STRAMBA, x: 180, y: 130, m: 170 }, fr(2, 1, 444, 130, 170), eticheta('l1', 'nu sunt egale', 180, 300, '#fecaca'), eticheta('l2', 'două părți egale', 444, 300, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Radu taie un măr în două bucăți: una mare și una mică. Bucata mică este o jumătate?', rostit: 'Radu taie un măr în două bucăți: una mare și una mică. Bucata mică este o jumătate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! O jumătate înseamnă una din două părți egale. Bucățile lui Radu nu sunt egale, deci nu sunt jumătăți.', rau: 'Nu este. O jumătate este una din două părți egale. Bucățile lui Radu sunt una mare și una mică.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Împărțim întregul în două părți egale. Fiecare parte este o doime, adică o jumătate. O scriem unu supra doi.', s: { obiecte: [fr(2, 1), scris('1/2')] } },
  { c: 'B', poza: 'arata', t: 'În trei părți egale, fiecare parte este o treime. În patru părți egale, fiecare parte este o pătrime, numită și sfert.', s: { obiecte: [fr(3, 1, 180, 130, 170), fr(4, 1, 444, 130, 170), scris('1/3', 180), scris('1/4', 444)] } },
  { c: 'B', poza: 'arata', t: 'Mai departe, numele vin de la numere. Cinci părți egale: cincimi. Șase părți: șesimi. Apoi șeptimi, optimi, noimi și, la zece părți egale, zecimi.', s: { obiecte: [], creta: ['1/2 doime · 1/3 treime · 1/4 pătrime (sfert)', '1/5 cincime · 1/6 șesime · 1/7 șeptime', '1/8 optime · 1/9 noime · 1/10 zecime'], cretaY: 120 } },
  { c: 'B', q: { text: 'Ciocolata are 10 pătrățele egale. Cum se numește un pătrățel?', rostit: 'Ciocolata are zece pătrățele egale. Cum se numește un singur pătrățel din ea?', var: ['o zecime', 'o cincime', 'un sfert'], corect: 'o zecime', bine: 'Bravo! Zece părți egale se numesc zecimi. Un pătrățel este o zecime din ciocolată.', rau: 'Ciocolata e împărțită în zece părți egale, deci fiecare parte este o zecime.' }, s: { obiecte: [bara(10, 1)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum, cum scriem o fracție. Are două numere, despărțite de o linie numită linia de fracție. Numărul de jos este numitorul: ne spune în câte părți egale am împărțit întregul.', s: { obiecte: [fr(4, 3, 180, 140, 190), { k: 'f', w: '3/4', box: true, bg: '#fde68a', m: 50, x: 450, y: 110 }, eticheta('n2', 'jos: numitorul', 450, 220)] } },
  { c: 'B', poza: 'arata', t: 'Numărul de sus este numărătorul: ne spune câte părți egale am luat. Aici am împărțit în patru și am luat trei părți. Citim: trei pătrimi.', s: { obiecte: [fr(4, 3, 180, 140, 190), { k: 'f', w: '3/4', box: true, bg: '#fde68a', m: 50, x: 450, y: 110 }, eticheta('n1', 'sus: numărătorul', 450, 220, '#fed7aa'), eticheta('n2', 'jos: numitorul', 450, 290)] } },
  { c: 'B', q: { text: 'În fracția 5/8, ce arată numitorul 8?', rostit: 'În fracția cinci optimi, numitorul este opt. Ce ne arată el?', var: ['în câte părți egale', 'câte părți am luat'], corect: 'în câte părți egale', bine: 'Corect! Numitorul opt arată că întregul a fost împărțit în opt părți egale. Numărătorul cinci arată că am luat cinci dintre ele.', rau: 'Numitorul stă jos și arată în câte părți egale am împărțit: opt. Câte părți am luat arată numărătorul, cinci.' }, s: { obiecte: [fr(8, 5), scris('5/8')] } },
  { c: 'B', poza: 'arata', t: 'Cum citim o fracție? Spunem întâi numărătorul, apoi numele părților. Două cincimi, șapte zecimi, trei optimi. Când numărătorul este unu, spunem o cincime, o zecime.', s: { obiecte: [], creta: ['2/5 = două cincimi', '7/10 = șapte zecimi', '1/8 = o optime'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cum citim 4/9?', rostit: 'Cum citim fracția care are numărătorul patru și numitorul nouă?', var: ['patru noimi', 'nouă pătrimi', 'patru nouă'], corect: 'patru noimi', bine: 'Bravo! Întâi numărătorul, patru, apoi numele părților: noimi, pentru că întregul are nouă părți.', rau: 'Spunem întâi numărătorul, patru, apoi numele părților. Nouă părți egale se numesc noimi: patru noimi.' }, s: { creta: ['4/9 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spui tu. Pizza e tăiată în șase felii egale și am colorat cinci. Ce fracție este colorată?', s: { obiecte: [fr(6, 5)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Sunt șase felii, deci numitorul e șase. Sunt cinci colorate, deci numărătorul e cinci. Cinci șesimi!', s: { obiecte: [fr(6, 5), scris('5/6')] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și observă: cinci șesimi este mai puțin decât toată pizza, ne mai lipsește o felie. Când numărătorul este mai mic decât numitorul, fracția se numește subunitară.', s: { obiecte: [fr(6, 5), scris('5/6'), eticheta('l1', 'subunitară: mai puțin decât întregul', 312, 360, '#bfdbfe', 20)] } },
  { c: 'B', poza: 'arata', t: 'Acum colorăm toate cele șase felii. Avem șase șesimi, adică toată pizza. Când numărătorul este egal cu numitorul, fracția se numește echiunitară. Ea este egală cu întregul, adică cu unu.', s: { obiecte: [fr(6, 6), scris('6/6 = 1'), eticheta('l1', 'echiunitară: cât întregul', 312, 360, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Care fracție este echiunitară?', rostit: 'Care dintre aceste fracții este echiunitară?', var: ['4/4', '3/4', '1/4'], corect: '4/4', bine: 'Bravo! La patru pătrimi, numărătorul e egal cu numitorul: am luat toate părțile, adică tot întregul.', rau: 'Echiunitară înseamnă numărătorul egal cu numitorul. Doar la patru pătrimi am luat toate cele patru părți.' }, s: { obiecte: [fr(4, 4, 140, 140, 150), fr(4, 3, 312, 140, 150), fr(4, 1, 484, 140, 150)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci zece zecimi înseamnă toată ciocolata?', s: { obiecte: [bara(10, 10)] } },
  { c: 'B', poza: 'bucuros', t: 'Da! Zece zecimi formează un întreg, la fel cum două doimi, trei treimi sau patru sferturi formează un întreg.', s: { obiecte: [bara(10, 10)], creta: ['10/10 = 2/2 = 3/3 = 4/4 = 1 întreg'], cretaY: 260 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: inversăm numerele. Jos scriem mereu în câte părți am împărțit, iar sus câte am luat. Dacă le schimbăm locul, fracția înseamnă cu totul altceva.', s: { obiecte: [fr(4, 3, 180, 140, 170), eticheta('l1', '3/4 corect', 450, 110, '#bbf7d0', 30), { ...eticheta('l2', '4/3', 450, 210, '#fecaca', 30), tai: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: numărăm doar feliile colorate și uităm de restul. Numitorul îl aflăm numărând toate feliile, și colorate, și necolorate.', s: { obiecte: [fr(8, 3)] } },
  { c: 'B', q: { text: 'Pizza are 8 felii egale, 3 colorate. Ce fracție e colorată?', rostit: 'Pizza are opt felii egale și trei sunt colorate. Ce fracție este colorată?', var: ['3/8', '3/5', '5/8'], corect: '3/8', bine: 'Corect! Numitorul este opt, adică toate feliile. Cinci sunt doar feliile necolorate, nu tot întregul.', rau: 'Numărăm toate feliile, opt, și le punem jos. Sus punem feliile colorate, trei. Trei optimi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: credem că un numitor mai mare înseamnă o bucată mai mare. E invers! Cu cât împărțim întregul în mai multe părți, cu atât fiecare parte e mai mică.', s: { obiecte: [fr(2, 1, 180, 130, 170), fr(10, 1, 444, 130, 170), scris('1/2', 180), scris('1/10', 444)] } },
  { c: 'B', q: { text: 'Care bucată e mai mare: 1/3 sau 1/6?', rostit: 'Care bucată este mai mare: o treime sau o șesime din aceeași pizza?', var: ['1/3', '1/6'], corect: '1/3', bine: 'Bravo! Când tai în trei, feliile ies mai mari decât când tai în șase. O treime este mai mare decât o șesime.', rau: 'Când împarți pizza în șase, feliile ies mai mici decât când o împarți în trei. Deci o treime este mai mare.' }, s: { obiecte: [fr(3, 1, 180, 130, 170), fr(6, 1, 444, 130, 170), scris('1/3', 180), scris('1/6', 444)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Fracțiile ne ajută și la socoteli. Mama are douăsprezece ouă și folosește o treime din ele pentru o prăjitură. Câte ouă folosește?', s: { obiecte: OUA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'O treime înseamnă una din trei părți egale. Facem trei grupe egale: douăsprezece împărțit la trei egal patru. Mama folosește patru ouă.', s: { obiecte: OUA, creta: ['1/3 din 12 = 12 : 3 = 4'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ai 20 de lei și cheltui un sfert din ei. Câți lei cheltui?', rostit: 'Ai douăzeci de lei și cheltui un sfert din ei. Câți lei cheltui?', var: [5, 4, 10], corect: 5, bine: 'Bravo! Un sfert înseamnă una din patru părți egale. Douăzeci împărțit la patru egal cinci lei.', rau: 'Un sfert este una din patru părți egale, deci împărțim la patru. Douăzeci împărțit la patru egal cinci lei.' }, s: { obiecte: [], creta: ['1/4 din 20 lei = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Fracțiile apar și la ceas. O oră are șaizeci de minute. O jumătate de oră înseamnă treizeci de minute, iar un sfert de oră înseamnă cincisprezece minute.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 100, x: 312, y: 90 }], creta: ['1 oră = 60 de minute', '1/2 oră = 60 : 2 = 30 de minute', '1/4 oră = 60 : 4 = 15 minute'], cretaY: 210 } },
  { c: 'B', q: { text: 'Câte sferturi de oră are o oră?', rostit: 'Câte sferturi de oră are o oră întreagă?', var: [4, 2, 15], corect: 4, bine: 'Corect! Patru sferturi formează un întreg. Patru sferturi de câte cincisprezece minute fac șaizeci de minute.', rau: 'Un întreg are patru sferturi. Patru ori cincisprezece minute fac șaizeci de minute, adică o oră.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre fracții.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracțiile', randuri: ['Întregul se împarte în părți egale: doimi, treimi, sferturi, până la zecimi.', 'Numitorul, jos: în câte părți egale am împărțit întregul.', 'Numărătorul, sus: câte părți egale am luat.', 'Subunitară: numărătorul este mai mic decât numitorul.', 'Echiunitară: numărătorul este egal cu numitorul, cât un întreg.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numitorul, jos: în câte părți egale. Numărătorul, sus: câte părți luăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O treime se scrie…', 'Cum se scrie o treime?', '1/3', ['3/1', '1/2']),
    b('Numărătorul fracției 2/7 este…', 'Care este numărătorul fracției două șeptimi?', 2, [7, 9]),
    b('Pizza în 4 felii egale, mănânci 1. Cât ai mâncat?', 'O pizza e tăiată în patru felii egale. Mănânci una. Ce fracție ai mâncat?', '1/4', ['4/1', '1/3']),
    // mediu
    e('Ciocolată cu 10 pătrățele, mănânci 7. Ce fracție?', 'O ciocolată are zece pătrățele egale. Mănânci șapte. Ce fracție ai mâncat?', '7/10', ['10/7', '3/10']),
    e('9/9 este o fracție…', 'Fracția nouă noimi este o fracție…', 'echiunitară', ['subunitară'], 'Uită-te dacă numărătorul este egal cu numitorul.'),
    e('Care fracție este subunitară?', null, '5/8', ['8/8', '6/6'], 'La fracția subunitară, numărătorul este mai mic decât numitorul.'),
    // de gândire
    e('Pizza în 8 felii, ai mâncat 3. Ce fracție a rămas?', 'O pizza e tăiată în opt felii egale. Ai mâncat trei. Ce fracție din pizza a rămas?', '5/8', ['3/8', '8/5'], 'Numără feliile rămase. Numitorul rămâne numărul tuturor feliilor.'),
    e('Un sfert din 28 de bomboane. Câte bomboane?', 'Câte bomboane înseamnă un sfert din douăzeci și opt de bomboane?', 7, [4, 24], 'Un sfert este una din patru părți egale: împarte la patru.'),
  ];
}
