// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre proprietățile înmulțirii și produsul mai multor
// factori – ce știm deja (factorii și produsul, înmulțirea ca adunare repetată, produsul mai multor factori calculat pe rând);
// comutativitatea (cu desenul cu buline întors) și asociativitatea (gruparea factorilor, paranteze); perechile prietenoase
// (10, 100, 1 000) și înmulțirea numerelor rotunde; 1 element neutru și factorul 0; distributivitatea față de adunare și față
// de scădere, factorul comun; scrierea unui număr ca produs de doi și de mai mulți factori (arborele) și folosirea ei în calcul;
// capcane (înmulțim fiecare termen, desfacem un singur factor, zerourile ascunse); probleme cu trei factori și cu factor comun.
// Programa: proprietățile înmulțirii; utilizarea lor în calcul; scrierea unui număr ca produs de doi sau mai mulți factori.
// Variantele De bază și Completă: cl4-proprietati-inmultire(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietati-inmultire-integral', baza: 'cl4-proprietati-inmultire', titlu: 'Proprietățile înmulțirii și produsul mai multor factori', icon: '🔄', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-proprietati-inmultire'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ordinea și gruparea factorilor', 'Unu și zero', 'Distributivitatea', 'Numărul ca produs de factori', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// `r` rânduri a câte `c` buline (desenul pentru comutativitate)
const grila = (k, r, c, x, y, l) => {
  const P = 34, W = c * P, H = r * P;
  const corp = Array.from({ length: r * c }, (_, i) => `<circle cx="${(i % c) * P + P / 2}" cy="${Math.floor(i / c) * P + P / 2}" r="12" fill="#fb923c" stroke="#fff" stroke-width="2"/>`).join('');
  return { k, img: svg(corp, W, H), m: W, h: H, x, y, l };
};
// termenii înmulțirii: 125 × 8 = 1 000
const TERMENI = [
  { k: 'f1', w: '125', m: 52, x: 130, y: 110 }, { k: 'ori', w: '×', m: 52, x: 225, y: 110 }, { k: 'f2', w: '8', m: 52, x: 300, y: 110 },
  { k: 'eg', w: '=', m: 52, x: 375, y: 110 }, { k: 'pr', w: '1 000', m: 52, x: 490, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 300, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 490, y: 200 },
];
// perechile prietenoase: cele care dau 10 sau 100 (verde) și cele care dau 1 000 (galben)
const PERECHI = [['2 × 5 = 10', '4 × 25 = 100', '2 × 50 = 100'], ['8 × 125 = 1 000', '4 × 250 = 1 000', '2 × 500 = 1 000']].flatMap((r, i) =>
  r.map((w, j) => ({ k: `pp${i}${j}`, w, box: true, bg: i ? '#fde68a' : '#bbf7d0', m: 24, x: 110 + j * 202, y: 80 + i * 90 })));
// arborele factorilor: 48 = 6 × 8 = 2 × 3 × 2 × 4 (frunzele, pe verde)
const NOD = { a: ['48', 312, 50], b: ['6', 222, 135], c: ['8', 402, 135], d: ['2', 177, 220], e: ['3', 267, 220], f: ['2', 357, 220], g: ['4', 447, 220] };
const RAMURI = [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f'], ['c', 'g']];
const ARBORE = [
  { k: 'ramuri', img: svg(RAMURI.map(([p, f]) => `<line x1="${NOD[p][1]}" y1="${NOD[p][2]}" x2="${NOD[f][1]}" y2="${NOD[f][2]}" stroke="#fde68a" stroke-width="4"/>`).join(''), 624, 404), m: 624, h: 404, x: 312, y: 202 },
  ...Object.entries(NOD).map(([k, [w, x, y]]) => ({ k: `n${k}`, w, box: true, bg: 'defg'.includes(k) ? '#bbf7d0' : '#fffbea', m: 28, x, y })),
];
const LIVADA = [
  { k: 'rand', e: '🌳', l: '25 de rânduri', m: 64, x: 120, y: 90 },
  { k: 'pom', e: '🍎', l: 'câte 36 de pomi', m: 64, x: 312, y: 90 },
  { k: 'lada', e: '📦', l: 'câte 4 lăzi', m: 64, x: 504, y: 90 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre proprietățile înmulțirii: cum se numesc, ce spune fiecare și cum ne scutesc de calcule lungi. La final scriem numere ca produs de mai mulți factori.', s: { obiecte: [{ k: 'ic', e: '🔄', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să înmulțesc și fără proprietăți, nu? La ce îmi folosesc?' },
  { c: 'B', poza: 'bucuros', t: 'Încearcă în minte: douăzeci și cinci ori o sută treizeci și șapte ori patru. Greu, nu? Cu proprietățile îl rezolvi în câteva secunde. Până la sfârșitul lecției vei ști cum.', s: { obiecte: [], creta: ['25 × 137 × 4 = ?'], cretaY: 150 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, cuvintele. Numerele pe care le înmulțim se numesc factori, iar rezultatul se numește produs. O sută douăzeci și cinci ori opt egal o mie.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Înmulțirea este o adunare repetată de termeni egali: patru plus patru plus patru înseamnă de trei ori patru. Un produs poate avea și mai mulți factori. Îi înmulțim pe rând: primul cu al doilea, rezultatul cu al treilea și tot așa.', s: { obiecte: [], creta: ['4 + 4 + 4 = 3 × 4 = 12', '2 × 3 × 5 × 4', '= 6 × 5 × 4', '= 30 × 4', '!= 120'], cretaY: 50 } },
  { c: 'B', q: { text: '2 × 4 × 5 × 3 = ?', rostit: 'Doi ori patru ori cinci ori trei. Cât fac?', var: [120, 14, 100], corect: 120, bine: 'Bravo! Doi ori patru fac opt, ori cinci fac patruzeci, ori trei fac o sută douăzeci.', rau: 'Înmulțim pe rând: doi ori patru fac opt, opt ori cinci fac patruzeci, patruzeci ori trei fac o sută douăzeci. Paisprezece ar fi suma, nu produsul.' }, s: { creta: ['2 × 4 × 5 × 3 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'În 125 × 8 = 1 000, ce este 1 000?', rostit: 'În o sută douăzeci și cinci ori opt egal o mie, ce este o mie?', var: ['produsul', 'un factor', 'suma'], corect: 'produsul', bine: 'Corect! Rezultatul înmulțirii este produsul. O sută douăzeci și cinci și opt sunt factorii.', rau: 'O mie este rezultatul înmulțirii, adică produsul. Numerele înmulțite, o sută douăzeci și cinci și opt, sunt factorii.' }, s: { obiecte: TERMENI, creta: [] } },

  // Ordinea și gruparea factorilor
  { cap: 2, c: 'B', poza: 'arata', t: 'Privește bulinele. Sunt trei rânduri a câte cinci: trei ori cinci egal cincisprezece. Întoarcem desenul și avem cinci rânduri a câte trei: tot cincisprezece buline. N-am adăugat și n-am luat nimic.', s: { obiecte: [grila('g1', 3, 5, 170, 150, '3 × 5 = 15'), grila('g2', 5, 3, 440, 150, '5 × 3 = 15')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aceasta este prima proprietate, comutativitatea: dacă schimbăm ordinea factorilor, produsul nu se schimbă. Merge la orice numere, și la cele până la un milion.', s: { obiecte: [], creta: ['3 × 5 = 5 × 3', '4 × 12 345 = 12 345 × 4', 'a × b = b × a'], cretaY: 110 } },
  { c: 'B', q: { text: '36 × 7 = 7 × ?', rostit: 'Treizeci și șase ori șapte egal șapte ori cât?', var: [36, 7, 252], corect: 36, bine: 'Bravo! Am schimbat doar ordinea factorilor, deci al doilea factor este treizeci și șase.', rau: 'Comutativitatea: schimbăm locul factorilor, dar factorii rămân aceiași. Lipsește treizeci și șase.' }, s: { creta: ['36 × 7 = 7 × ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua proprietate este asociativitatea, adică gruparea factorilor. La trei factori, putem înmulți întâi primii doi sau întâi ultimii doi. Paranteza arată ce facem întâi. Produsul rămâne același.', s: { creta: ['(6 × 5) × 2 = 30 × 2 = 60', '6 × (5 × 2) = 6 × 10 = 60'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Deci pot să schimb ordinea și să grupez factorii cum vreau?' },
  { c: 'B', poza: 'arata', t: 'Da! Împreună, cele două proprietăți ne lasă să căutăm perechi prietenoase, care dau zece, o sută sau o mie. Ține-le minte!', s: { obiecte: PERECHI, creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Acum exercițiul de la început. Mutăm patru lângă douăzeci și cinci și îi grupăm: fac o sută. O sută ori o sută treizeci și șapte egal treisprezece mii șapte sute.', s: { obiecte: [], creta: ['25 × 137 × 4', '= (25 × 4) × 137', '= 100 × 137', '!= 13 700'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Un caz des întâlnit: factorii cu zerouri la sfârșit. Înmulțim numerele fără zerouri, apoi adăugăm toate zerourile. Patruzeci ori trei sute: patru ori trei fac doisprezece, iar zerourile sunt trei. Obținem douăsprezece mii.', s: { creta: ['40 × 300 = 4 × 3 × 10 × 100', '= 12 × 1 000', '!= 12 000'], cretaY: 100 } },
  { c: 'B', q: { text: '8 × 59 × 125 = ?', rostit: 'Opt ori cincizeci și nouă ori o sută douăzeci și cinci. Caută perechea prietenoasă. Cât fac?', var: ['59 000', '5 900', '590 000'], corect: '59 000', bine: 'Bravo! Opt ori o sută douăzeci și cinci fac o mie, iar o mie ori cincizeci și nouă fac cincizeci și nouă de mii.', rau: 'Grupăm opt cu o sută douăzeci și cinci: fac o mie. Apoi o mie ori cincizeci și nouă egal cincizeci și nouă de mii.' }, s: { creta: ['8 × 59 × 125 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '60 × 5 000 = ?', rostit: 'Șaizeci ori cinci mii. Cât fac?', var: ['300 000', '30 000', '3 000 000'], corect: '300 000', bine: 'Corect! Șase ori cinci fac treizeci, care are deja un zero. Mai adăugăm cele patru zerouri ale factorilor: trei sute de mii.', rau: 'Șase ori cinci fac treizeci. Factorii mai au patru zerouri, pe care le scriem după treizeci: trei sute de mii.' }, s: { creta: ['60 × 5 000 = ?'], cretaY: 150 } },

  // Unu și zero
  { cap: 3, c: 'B', poza: 'arata', t: 'Unu este element neutru la înmulțire. Orice număr înmulțit cu unu, sau unu înmulțit cu un număr, dă chiar numărul. Unu nu schimbă nimic, de aceea îl numim neutru.', s: { creta: ['7 × 1 = 1 × 7 = 7', '384 516 × 1 = 384 516'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Cu zero e altfel: dacă unul dintre factori este zero, produsul este zero, oricât de mulți și de mari ar fi ceilalți factori.', s: { creta: ['0 × 9 = 0', '45 × 0 × 2 718 = 0'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Și zero ori unu cât face? Zero sau unu?' },
  { c: 'B', poza: 'bucuros', t: 'Zero! Unu păstrează numărul neschimbat, iar numărul este zero.', s: { creta: ['0 × 1 = 0'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care produs este egal cu 0?', rostit: 'Care dintre aceste produse este egal cu zero?', var: ['5 × 0 × 8', '5 × 1 × 8', '1 × 1 × 1'], corect: '5 × 0 × 8', bine: 'Bravo! Printre factori este un zero, deci produsul este zero.', rau: 'Produsul este zero doar când un factor este zero. Cinci ori unu ori opt fac patruzeci, iar unu ori unu ori unu fac unu.' }, s: { creta: [] } },
  { c: 'B', q: { text: '1 × 3 × 1 × 200 = ?', rostit: 'Unu ori trei ori unu ori două sute. Cât fac?', var: [600, 0, 602], corect: 600, bine: 'Corect! Factorii unu nu schimbă nimic: trei ori două sute fac șase sute.', rau: 'Înmulțirea cu unu păstrează numărul. Rămâne trei ori două sute, adică șase sute.' }, s: { creta: ['1 × 3 × 1 × 200 = ?'], cretaY: 150 } },

  // Distributivitatea
  { cap: 4, c: 'B', poza: 'arata', t: 'Avem patru coșuri. În fiecare sunt cinci mere roșii și trei verzi. Putem număra merele dintr-un coș, opt, apoi patru ori opt. Sau numărăm separat: patru ori cinci roșii, plus patru ori trei verzi. Iese la fel: treizeci și două.', s: { obiecte: [0, 1, 2, 3].map((i) => ({ k: `cos${i}`, e: '🧺', l: '5 🍎 + 3 🍏', m: 56, x: 90 + i * 148, y: 70 })), creta: ['4 × (5 + 3) = 4 × 8 = 32', '4 × 5 + 4 × 3 = 20 + 12 = 32'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Aceasta este distributivitatea înmulțirii față de adunare. Ca să înmulțim un număr cu o sumă, îl înmulțim cu fiecare termen al sumei și adunăm produsele. Așa înmulțim ușor cu numere ca o mie șase.', s: { obiecte: [], creta: ['7 × 1 006 = 7 × (1 000 + 6)', '= 7 × 1 000 + 7 × 6', '= 7 000 + 42', '!= 7 042'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Distributivitatea merge și față de scădere. Nouăzeci și nouă este o sută minus unu. Șase ori o sută fac șase sute, iar din ele scădem șase ori unu. Rămân cinci sute nouăzeci și patru.', s: { creta: ['6 × 99 = 6 × (100 − 1)', '= 6 × 100 − 6 × 1', '= 600 − 6', '!= 594'], cretaY: 70 } },
  { c: 'B', q: { text: '4 × 2 015 = ?', rostit: 'Patru ori două mii cincisprezece. Desfă: patru ori două mii, plus patru ori cincisprezece. Cât fac?', var: ['8 060', '8 015', '8 600'], corect: '8 060', bine: 'Bravo! Patru ori două mii fac opt mii, patru ori cincisprezece fac șaizeci. Împreună: opt mii șaizeci.', rau: 'Patru ori două mii fac opt mii. Și cincisprezece se înmulțește cu patru: șaizeci. Opt mii plus șaizeci egal opt mii șaizeci.' }, s: { creta: ['4 × 2 015 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '9 × 98 = ?', rostit: 'Nouă ori nouăzeci și opt. Gândește-te la o sută minus doi. Cât fac?', var: [882, 898, 900], corect: 882, bine: 'Corect! Nouă ori o sută fac nouă sute, iar nouă ori doi fac optsprezece. Nouă sute minus optsprezece egal opt sute optzeci și doi.', rau: 'Nouăzeci și opt este o sută minus doi. Nouă sute minus nouă ori doi, adică minus optsprezece: opt sute optzeci și doi.' }, s: { creta: ['9 × 98 = 9 × (100 − 2) = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Proprietatea se folosește și invers. În patruzeci și trei ori opt plus cincizeci și șapte ori opt, opt apare în ambele produse: este factorul comun. Adunăm întâi celelalte numere: patruzeci și trei plus cincizeci și șapte fac o sută. O sută ori opt egal opt sute.', s: { creta: ['43 × 8 + 57 × 8', '= (43 + 57) × 8', '= 100 × 8', '!= 800'], cretaY: 70 } },
  { c: 'B', q: { text: '135 × 6 − 35 × 6 = ?', rostit: 'O sută treizeci și cinci ori șase, minus treizeci și cinci ori șase. Folosește factorul comun. Cât fac?', var: [600, 810, 210], corect: 600, bine: 'Bravo! Factorul comun este șase. O sută treizeci și cinci minus treizeci și cinci fac o sută, iar o sută ori șase fac șase sute.', rau: 'Șase apare în ambele produse. Scădem întâi: o sută treizeci și cinci minus treizeci și cinci egal o sută. Apoi o sută ori șase egal șase sute.' }, s: { creta: ['135 × 6 − 35 × 6 = ?'], cretaY: 150 } },

  // Numărul ca produs de factori
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum drumul invers: un număr îl putem scrie ca produs de doi factori, de obicei în mai multe feluri. Patruzeci și opt se scrie în cinci feluri.', s: { creta: ['48 = 1 × 48', '48 = 2 × 24', '48 = 3 × 16', '48 = 4 × 12', '48 = 6 × 8'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Mergem mai departe și desfacem și factorii. Șase este doi ori trei, iar opt este doi ori patru. Deci patruzeci și opt este doi ori trei ori doi ori patru: un produs de patru factori.', s: { obiecte: ARBORE, creta: ['48 = 6 × 8 = 2 × 3 × 2 × 4'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce aș desface un număr în factori, dacă vreau să înmulțesc?' },
  { c: 'B', poza: 'arata', t: 'Ca să apară o pereche prietenoasă! La douăzeci și cinci ori douăzeci și opt, scriem douăzeci și opt ca patru ori șapte. Douăzeci și cinci ori patru fac o sută, iar o sută ori șapte fac șapte sute.', s: { obiecte: [], creta: ['25 × 28 = 25 × 4 × 7', '= 100 × 7', '!= 700'], cretaY: 100 } },
  { c: 'B', q: { text: 'Care produs NU este egal cu 48?', rostit: 'Care dintre aceste produse nu este egal cu patruzeci și opt?', var: ['3 × 15', '2 × 24', '2 × 3 × 8'], corect: '3 × 15', bine: 'Corect! Trei ori cincisprezece fac patruzeci și cinci. Celelalte două dau patruzeci și opt.', rau: 'Calculăm fiecare: doi ori douăzeci și patru fac patruzeci și opt, doi ori trei ori opt tot patruzeci și opt, dar trei ori cincisprezece fac patruzeci și cinci.' }, s: { creta: [] } },
  { c: 'B', q: { text: '125 × 24 = ?', rostit: 'O sută douăzeci și cinci ori douăzeci și patru. Scrie douăzeci și patru ca opt ori trei. Cât fac?', var: ['3 000', '2 400', '30 000'], corect: '3 000', bine: 'Bravo! O sută douăzeci și cinci ori opt fac o mie, iar o mie ori trei fac trei mii.', rau: 'Douăzeci și patru este opt ori trei. O sută douăzeci și cinci ori opt fac o mie, apoi o mie ori trei egal trei mii.' }, s: { creta: ['125 × 24 = 125 × 8 × 3 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu te urmăresc. Patru ori treizeci și șapte ori cinci ori douăzeci și cinci. Ce perechi alegi?', s: { creta: ['4 × 37 × 5 × 25 = ?'], cretaY: 90 } },
  { c: 'C', poza: 'gandeste', t: 'Grupez patru cu douăzeci și cinci: o sută. Treizeci și șapte ori cinci fac o sută optzeci și cinci. O sută optzeci și cinci ori o sută egal optsprezece mii cinci sute.', s: { creta: ['4 × 37 × 5 × 25', '= (4 × 25) × (37 × 5)', '= 100 × 185', '!= 18 500'], cretaY: 70 } },
  { c: 'B', q: { text: '15 × 102 = ?', rostit: 'Foarte bine! Acum cincisprezece ori o sută doi. Cât fac?', var: ['1 530', '1 502', '1 520'], corect: '1 530', bine: 'Corect! Cincisprezece ori o sută fac o mie cinci sute, iar cincisprezece ori doi fac treizeci. Împreună: o mie cinci sute treizeci.', rau: 'Desfacem o sută doi în o sută plus doi. Cincisprezece ori o sută egal o mie cinci sute, cincisprezece ori doi egal treizeci. Total: o mie cinci sute treizeci.' }, s: { creta: ['15 × 102 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '27 × 4 + 27 × 6 = ?', rostit: 'Douăzeci și șapte ori patru, plus douăzeci și șapte ori șase. Cât fac?', var: [270, 108, '2 700'], corect: 270, bine: 'Bravo! Factorul comun este douăzeci și șapte. Patru plus șase fac zece, iar douăzeci și șapte ori zece fac două sute șaptezeci.', rau: 'Douăzeci și șapte apare de două ori. Adunăm patru cu șase: zece. Douăzeci și șapte ori zece egal două sute șaptezeci.' }, s: { creta: ['27 × 4 + 27 × 6 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: când desfacem un factor, înmulțim fiecare termen, nu doar pe primul. Cinci ori o mie patru nu este cinci mii patru! Și cei patru se înmulțesc cu cinci.', s: { creta: ['5 × 1 004 = 5 000 + 4 ✘', '5 × 1 004 = 5 000 + 20 = 5 020 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: desfacem un singur factor, nu pe amândoi. Doisprezece ori unsprezece nu este zece ori zece plus doi ori unu. Păstrăm doisprezece întreg și desfacem doar unsprezece.', s: { creta: ['12 × 11 = 10 × 10 + 2 × 1 ✘', '12 × 11 = 12 × 10 + 12 × 1', '= 120 + 12 = 132 ✔'], cretaY: 90 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: zerourile ascunse. La douăzeci și cinci ori patruzeci, patru ori douăzeci și cinci fac o sută, care are deja două zerouri. Îi mai adăugăm zeroul lui patruzeci: o mie.', s: { creta: ['25 × 40 = 25 × 4 × 10', '= 100 × 10', '!= 1 000'], cretaY: 100 } },
  { c: 'B', q: { text: '7 × 1 003 = ?', rostit: 'Șapte ori o mie trei. Cât fac?', var: ['7 021', '7 003', '7 300'], corect: '7 021', bine: 'Bravo! Șapte ori o mie fac șapte mii, iar șapte ori trei fac douăzeci și unu. Total: șapte mii douăzeci și unu.', rau: 'Nu uita să înmulțești și pe trei cu șapte: douăzeci și unu. Șapte mii plus douăzeci și unu egal șapte mii douăzeci și unu.' }, s: { creta: ['7 × 1 003 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '50 × 60 = ?', rostit: 'Cincizeci ori șaizeci. Cât fac?', var: ['3 000', '300', '30 000'], corect: '3 000', bine: 'Corect! Cinci ori șase fac treizeci, care are deja un zero. Mai adăugăm cele două zerouri ale factorilor: trei mii.', rau: 'Cinci ori șase fac treizeci. Factorii mai au două zerouri, pe care le adăugăm după treizeci: trei mii.' }, s: { creta: ['50 × 60 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă. O livadă are douăzeci și cinci de rânduri de pomi, cu câte treizeci și șase de pomi pe rând. Fiecare pom a dat câte patru lăzi de mere. Câte lăzi de mere s-au strâns?', s: { obiecte: LIVADA, creta: ['25 × 36 × 4 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '25 × 36 × 4 = ?', rostit: 'Douăzeci și cinci ori treizeci și șase ori patru. Câte lăzi s-au strâns?', var: ['3 600', '900', '36 000'], corect: '3 600', bine: 'Bravo! Grupăm douăzeci și cinci cu patru: o sută. O sută ori treizeci și șase fac trei mii șase sute de lăzi.', rau: 'Douăzeci și cinci ori patru fac o sută. O sută ori treizeci și șase egal trei mii șase sute de lăzi.' } },
  { c: 'B', poza: 'arata', t: 'Încă una. Mama a cumpărat șaptesprezece caiete, iar tata treisprezece caiete, toate la același preț: șase lei caietul. Câți lei au plătit împreună?', s: { obiecte: [{ k: 'cai', e: '📒', l: '6 lei caietul', m: 80, x: 312, y: 90 }], creta: ['17 × 6 + 13 × 6 = ?'], cretaY: 220 } },
  { c: 'B', q: { text: '17 × 6 + 13 × 6 = ?', rostit: 'Șaptesprezece ori șase, plus treisprezece ori șase. Câți lei au plătit?', var: [180, 120, 300], corect: 180, bine: 'Corect! Factorul comun este șase. Șaptesprezece plus treisprezece fac treizeci de caiete, iar treizeci ori șase fac o sută optzeci de lei.', rau: 'Adunăm întâi caietele: șaptesprezece plus treisprezece fac treizeci. Treizeci ori șase egal o sută optzeci de lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Schimb ordinea și grupez factorii, caut perechi prietenoase, desfac un singur factor, scot factorul comun și pot scrie un număr ca produs.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Numerele înmulțite sunt factorii, rezultatul este produsul.', 'Comutativitatea: schimbăm ordinea factorilor, produsul rămâne același.', 'Asociativitatea: grupăm factorii cum ne convine.', 'Unu este element neutru. Dacă un factor este 0, produsul este 0.', 'Distributivitatea: 7 ori 1 006 = 7 ori 1 000 + 7 ori 6.', 'Factorul comun: 43 ori 8 + 57 ori 8 = 100 ori 8.', 'Un număr ca produs: 48 = 6 ori 8 = 2 ori 3 ori 2 ori 4.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Numerele înmulțite se numesc factori, iar rezultatul se numește produs: 125 × 8 = 1 000.',
    'Comutativitatea: ordinea factorilor nu schimbă produsul (250 × 4 = 4 × 250).',
    'Asociativitatea: putem grupa factorii cum ne convine: (6 × 5) × 2 = 6 × (5 × 2).',
    'Perechi prietenoase: 2 × 5 = 10, 4 × 25 = 100, 8 × 125 = 1 000.',
    '1 este element neutru (a × 1 = a). Dacă un factor este 0, produsul este 0.',
    'Distributivitatea: 7 × 1 006 = 7 × 1 000 + 7 × 6; 6 × 99 = 6 × 100 − 6 × 1.',
    'Factorul comun: 43 × 8 + 57 × 8 = (43 + 57) × 8 = 800.',
    'Un număr se poate scrie ca produs de doi sau mai mulți factori: 48 = 6 × 8 = 2 × 3 × 2 × 4.',
  ],
  cuvinte: [
    { cuvant: 'factor', sens: 'fiecare dintre numerele care se înmulțesc' },
    { cuvant: 'produs', sens: 'rezultatul înmulțirii' },
    { cuvant: 'comutativitate', sens: 'putem schimba ordinea factorilor' },
    { cuvant: 'asociativitate', sens: 'putem grupa factorii cum vrem' },
    { cuvant: 'element neutru', sens: 'numărul 1, care nu schimbă produsul' },
    { cuvant: 'factor comun', sens: 'factorul care apare în mai multe produse' },
  ],
  intrebari: [
    { q: 'Calculează rapid: 4 × 63 × 25.', r: '6 300 (4 × 25 = 100)' },
    { q: 'Calculează: 8 × 1 005.', r: '8 040 (8 000 + 40)' },
    { q: 'Scrie 36 ca produs de patru factori.', r: 'de exemplu, 2 × 2 × 3 × 3' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută perechile care dau 10, 100 sau 1 000. Un factor apropiat de un număr rotund îl poți desface.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('48 × 9 = 9 × ?', 'Patruzeci și opt ori nouă egal nouă ori cât?', 48, [9, 57], 'Comutativitatea: schimbăm ordinea factorilor, iar produsul rămâne același.'),
    e('93 175 × 1 = ?', 'Nouăzeci și trei de mii o sută șaptezeci și cinci ori unu. Cât fac?', '93 175', ['93 176', '1'], 'Unu este element neutru: nu schimbă numărul.'),
    e('6 × 0 × 357 = ?', 'Șase ori zero ori trei sute cincizeci și șapte. Cât fac?', 0, [357, '2 142'], 'Dacă un factor este zero, produsul este zero.'),
    e('2 × 3 × 5 × 7 = ?', 'Doi ori trei ori cinci ori șapte. Cât fac?', 210, [17, 105], 'Înmulțește pe rând sau grupează doi cu cinci.'),
    e('4 × 17 × 25 = ?', 'Patru ori șaptesprezece ori douăzeci și cinci. Cât fac?', '1 700', [170, '17 000'], 'Grupează patru cu douăzeci și cinci: fac o sută.'),
    // mediu
    e('300 × 70 = ?', 'Trei sute ori șaptezeci. Cât fac?', '21 000', ['2 100', '210 000'], 'Înmulțește trei cu șapte, apoi adaugă toate zerourile.'),
    e('9 × 1 005 = ?', 'Nouă ori o mie cinci. Cât fac?', '9 045', ['9 005', '9 450'], 'Desfă o mie cinci în o mie plus cinci și înmulțește fiecare parte cu nouă.'),
    e('99 × 8 = ?', 'Nouăzeci și nouă ori opt. Cât fac?', 792, [800, 799], 'Nouăzeci și nouă este o sută minus unu: opt sute minus opt.'),
    e('56 × 9 + 44 × 9 = ?', 'Cincizeci și șase ori nouă, plus patruzeci și patru ori nouă. Cât fac?', 900, [504, '9 000'], 'Factorul comun este nouă. Adună întâi cincizeci și șase cu patruzeci și patru.'),
    e('Care produs este egal cu 60?', 'Care dintre aceste produse este egal cu șaizeci?', '2 × 5 × 6', ['2 × 3 × 5', '4 × 5 × 5'], 'Calculează fiecare produs, pe rând.'),
    // de gândire
    e('25 × 36 = ?', 'Douăzeci și cinci ori treizeci și șase. Scrie treizeci și șase ca patru ori nouă. Cât fac?', 900, [750, '9 000'], 'Patru ori douăzeci și cinci fac o sută.'),
    e('Care este 100 scris ca produs de patru factori?', 'Care dintre aceste produse de patru factori este egal cu o sută?', '2 × 2 × 5 × 5', ['2 × 5 × 5 × 5', '2 × 2 × 2 × 5'], 'Fiecare pereche doi ori cinci dă zece.'),
    e('125 × 7 − 25 × 7 = ?', 'O sută douăzeci și cinci ori șapte, minus douăzeci și cinci ori șapte. Cât fac?', 700, [875, 175], 'Factorul comun este șapte. Scade întâi douăzeci și cinci din o sută douăzeci și cinci.'),
    e('🚚 8 camioane duc câte 125 de lăzi, cu câte 24 de sticle. Câte sticle?', 'Opt camioane duc câte o sută douăzeci și cinci de lăzi, iar în fiecare ladă sunt douăzeci și patru de sticle. Câte sticle sunt în total?', '24 000', ['2 400', '240 000'], 'Sunt trei factori. Opt ori o sută douăzeci și cinci fac o mie.'),
  ];
}
