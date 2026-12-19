// Matematică, clasa a III-a: Înmulțirea a două numere de două cifre (produs mai mic decât 1000): factorii și produsul,
// înmulțirea cu 10 și cu zeci întregi, modelul dreptunghiului (desfacem un factor sau pe amândoi: patru bucăți),
// scrierea în coloană cu produsele parțiale, capcane (zeroul uitat, „zeci cu zeci și unități cu unități”, ținem minte
// în produsele parțiale), proba prin schimbarea ordinii factorilor, estimarea (când trece produsul de 1000),
// probleme din viața reală (bilete, plăci așezate în rânduri). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-inmultire-doua-cifre-complet', baza: 'cl3-inmultire-doua-cifre', titlu: 'Înmulțim două numere de două cifre', icon: '🧮', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-inmultire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const tx = (x, y, s, m = 20, f = '#fff') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${f}" text-anchor="middle">${s}</text>`;
const dr = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" fill-opacity=".5" stroke="#fde68a" stroke-width="3"/>`;
// grădina ca un dreptunghi: 13 rânduri × 15 răsaduri. `patru` = desfacem ambii factori (13 = 10 + 3, 15 = 10 + 5)
const GRADINA = (patru) => svg(
  tx(155, 20, '10', 20, '#fde68a') + tx(335, 20, '5', 20, '#fde68a') +
  (patru
    ? dr(35, 30, 240, 140, '#3b82f6') + dr(275, 30, 120, 140, '#f97316') + dr(35, 170, 240, 55, '#22c55e') + dr(275, 170, 120, 55, '#a855f7') +
      tx(18, 106, '10', 20, '#fde68a') + tx(18, 204, '3', 20, '#fde68a') +
      tx(155, 106, '10 × 10 = 100') + tx(335, 96, '10 × 5') + tx(335, 124, '= 50') + tx(155, 205, '3 × 10 = 30') + tx(335, 204, '3 × 5 = 15', 17)
    : dr(35, 30, 240, 195, '#3b82f6') + dr(275, 30, 120, 195, '#f97316') +
      tx(18, 134, '13', 20, '#fde68a') + tx(155, 122, '13 × 10') + tx(155, 150, '= 130') + tx(335, 122, '13 × 5') + tx(335, 150, '= 65')),
  410, 232);
const gradina = (patru) => ({ k: 'grad', img: GRADINA(patru), m: 410, h: 232, x: 312, y: 130 });

// înmulțirea în coloană: a × b, cu primul produs parțial (a × unitățile lui b), al doilea (a × zecile lui b) și totalul
const XC = [450, 395, 340]; // unități, zeci, sute
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/></svg>')}`; // se întinde pe toată lățimea
const cifre = (k, nr, y, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${k}${i}`, w: d, m: 40, x: XC[i], y, ...alt }));
const coloana = (p, a, b, pasi = 0) => {
  const u = b % 10, z = b - u;
  return [
    ...cifre(`${p}a`, a, 45), { k: `${p}x`, w: '×', m: 40, x: 270, y: 95 }, ...cifre(`${p}b`, b, 95),
    { k: `${p}l1`, img: LINIE, m: 250, h: 10, x: 380, y: 128 },
    ...(pasi >= 1 ? cifre(`${p}r1`, a * u, 165, { c: '#93c5fd', lumina: pasi === 1 }) : []),
    ...(pasi >= 2 ? [{ k: `${p}plus`, w: '+', m: 40, x: 270, y: 212 }, ...cifre(`${p}r2`, a * z, 212, { c: '#fdba74', lumina: pasi === 2 })] : []),
    ...(pasi >= 3 ? [{ k: `${p}l2`, img: LINIE, m: 250, h: 10, x: 380, y: 245 }, ...cifre(`${p}t`, a * b, 285, { c: '#86efac', lumina: true })] : []),
  ];
};
// greșeala elevului la 27 × 13: al doilea rând fără zero (27 sub unități), totalul 108
const GRESEALA = [
  ...cifre('ca', 27, 45), { k: 'cx', w: '×', m: 40, x: 270, y: 95 }, ...cifre('cb', 13, 95),
  { k: 'cl1', img: LINIE, m: 250, h: 10, x: 380, y: 128 },
  ...cifre('cr1', 81, 165, { c: '#93c5fd' }),
  { k: 'cplus', w: '+', m: 40, x: 270, y: 212 }, ...cifre('cg', 27, 212, { c: '#fca5a5', lumina: true }),
  { k: 'cl2', img: LINIE, m: 250, h: 10, x: 380, y: 245 }, ...cifre('cgt', 108, 285, { c: '#fca5a5' }),
];
const TERMENI = [
  { k: 'f1', w: '23', m: 56, x: 140, y: 110 }, { k: 'ori', w: '×', m: 56, x: 225, y: 110 }, { k: 'f2', w: '14', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: '322', m: 56, x: 490, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 140, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 490, y: 200 },
];
const TEATRU = [{ k: 'teatru', e: '🎭', l: '18 elevi', m: 80, x: 190, y: 100 }, { k: 'bilet', e: '🎟️', l: 'un bilet: 35 de lei', m: 80, x: 430, y: 100 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi înmulțim două numere de două cifre, cu produsul mai mic decât o mie. Așa aflăm câte scaune are o sală sau câte plăci are un perete.' },
  { c: 'C', poza: 'gandeste', t: 'Dar tabla înmulțirii se oprește la zece ori zece. Cum înmulțesc numere atât de mari?' },
  { c: 'B', poza: 'arata', t: 'Întâi, cuvintele. Numerele pe care le înmulțim sunt factorii, iar rezultatul este produsul. Azi ambii factori au câte două cifre.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Prima unealtă: înmulțirea cu zece. Numărul primește un zero la sfârșit. Douăzeci și trei ori zece egal două sute treizeci.', s: { obiecte: [], creta: ['23 × 10 = 230'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'A doua unealtă: înmulțirea cu zeci întregi. Douăzeci înseamnă două zeci. Înmulțim întâi cu doi și apoi cu zece: douăzeci și trei ori doi egal patruzeci și șase, iar ori zece, patru sute șaizeci.', s: { creta: ['23 × 10 = 230', '23 × 20 = 23 × 2 × 10 = 460', '23 × 40 = 23 × 4 × 10 = 920'], cretaY: 90 } },
  { c: 'B', q: { text: '31 × 30 = ?', rostit: 'Treizeci și unu ori treizeci. Gândește: treizeci și unu ori trei, apoi ori zece. Cât fac?', var: [930, 93, 961], corect: 930, bine: 'Bravo! Treizeci și unu ori trei egal nouăzeci și trei. Ori zece, nouă sute treizeci.', rau: 'Treizeci înseamnă trei zeci. Treizeci și unu ori trei egal nouăzeci și trei, apoi adăugăm un zero: nouă sute treizeci.' }, s: { creta: ['31 × 30 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O problemă din grădină. Bunica a plantat treisprezece rânduri de răsaduri, cu câte cincisprezece răsaduri pe fiecare rând. Câte răsaduri a plantat?', s: { obiecte: [{ k: 'rasad', e: '🌱', l: '13 rânduri × 15 răsaduri', m: 100, x: 312, y: 120 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desenăm grădina ca un dreptunghi și desfacem cincisprezece în zece și cinci. Treisprezece ori zece egal o sută treizeci, iar treisprezece ori cinci egal șaizeci și cinci. Împreună: o sută nouăzeci și cinci de răsaduri.', s: { obiecte: [gradina(false)], creta: ['13 × 15 = 13 × 10 + 13 × 5 = 130 + 65 = 195'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Putem desface și ambii factori: treisprezece în zece și trei. Acum grădina are patru bucăți. O sută plus cincizeci plus treizeci plus cincisprezece egal tot o sută nouăzeci și cinci!', s: { obiecte: [gradina(true)], creta: ['100 + 50 + 30 + 15 = 195'], cretaY: 290 } },
  { c: 'B', q: { text: '21 × 14 = 21 × 10 + 21 × 4 = ?', rostit: 'Douăzeci și unu ori paisprezece. Desfacem paisprezece în zece și patru. Cât fac?', var: [294, 284, 35], corect: 294, bine: 'Bravo! Două sute zece plus optzeci și patru egal două sute nouăzeci și patru.', rau: 'Douăzeci și unu ori zece egal două sute zece, iar douăzeci și unu ori patru egal optzeci și patru. Împreună: două sute nouăzeci și patru.' }, s: { obiecte: [], creta: ['21 × 14 = 21 × 10 + 21 × 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Pentru calculul scris folosim coloana. Scriem factorii unul sub altul, unități sub unități. Întâi înmulțim primul factor cu cifra unităților: treizeci și doi ori trei egal nouăzeci și șase.', s: { obiecte: coloana('a', 32, 23, 1), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Apoi înmulțim cu zecile. Cifra doi de la zeci înseamnă douăzeci: treizeci și doi ori douăzeci egal șase sute patruzeci. Rândul acesta se termină cu zero.', s: { obiecte: coloana('a', 32, 23, 2) } },
  { c: 'B', poza: 'bucuros', t: 'Cele două rânduri se numesc produse parțiale. La sfârșit le adunăm: nouăzeci și șase plus șase sute patruzeci egal șapte sute treizeci și șase.', s: { obiecte: coloana('a', 32, 23, 3) } },
  { c: 'B', q: { text: 'Ce înmulțire am făcut pe rândul cu 640?', rostit: 'Ce înmulțire am făcut pe al doilea rând, cel cu șase sute patruzeci?', var: ['32 × 20', '32 × 2', '32 × 23'], corect: '32 × 20', bine: 'Exact! Am înmulțit cu cele două zeci, adică cu douăzeci. De aceea rândul se termină cu zero.', rau: 'Cifra doi de la zeci înseamnă douăzeci. Pe al doilea rând am calculat treizeci și doi ori douăzeci, adică șase sute patruzeci.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună: treizeci și patru ori douăzeci și șase. Tu spui, eu scriu. Cu ce începi?', s: { obiecte: coloana('b', 34, 26) } },
  { c: 'C', poza: 'gandeste', t: 'Cu unitățile: treizeci și patru ori șase. Treizeci ori șase egal o sută optzeci, patru ori șase egal douăzeci și patru. Primul rând: două sute patru.', s: { obiecte: coloana('b', 34, 26, 1) } },
  { c: 'B', q: { text: 'Al doilea rând: 34 × 20 = ?', rostit: 'Al doilea rând: treizeci și patru ori douăzeci. Cât face?', var: [680, 68, 640], corect: 680, bine: 'Bravo! Treizeci și patru ori doi egal șaizeci și opt, plus un zero: șase sute optzeci.', rau: 'Înmulțim cu doi, apoi cu zece: treizeci și patru ori doi egal șaizeci și opt, deci șase sute optzeci.' } },
  { c: 'B', q: { text: 'Totalul: 204 + 680 = ?', rostit: 'Acum adunăm produsele parțiale: două sute patru plus șase sute optzeci. Cât fac?', var: [884, 864, 684], corect: 884, bine: 'Perfect! Treizeci și patru ori douăzeci și șase egal opt sute optzeci și patru.', rau: 'Două sute patru plus șase sute optzeci egal opt sute optzeci și patru.' }, s: { obiecte: coloana('b', 34, 26, 2) } },
  { c: 'B', poza: 'bucuros', t: 'Încă una, de data asta lucrezi {singur}: douăzeci și șapte ori treisprezece.', s: { obiecte: coloana('c', 27, 13) } },
  { c: 'C', poza: 'gandeste', t: 'Douăzeci și șapte ori trei egal optzeci și unu. Apoi douăzeci și șapte ori unu egal douăzeci și șapte. Adun: o sută opt.', s: { obiecte: GRESEALA } },
  { c: 'B', poza: 'arata', t: 'Aproape! Cifra unu de la zeci înseamnă zece. Al doilea rând este douăzeci și șapte ori zece, adică două sute șaptezeci. Corect: optzeci și unu plus două sute șaptezeci egal trei sute cincizeci și unu.', s: { obiecte: coloana('c', 27, 13, 3) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Ai văzut prima capcană: zeroul uitat. Fără el, al doilea rând stă mutat sub unități, iar produsul iese mult prea mic.', s: { obiecte: [], creta: ['27 × 13', 'greșit: 81 + 27 = 108', 'corect: 81 + 270 = 351'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: înmulțim doar zecile cu zecile și unitățile cu unitățile. La treisprezece ori cincisprezece ar ieși o sută plus cincisprezece. Am uita două bucăți din grădină!', s: { obiecte: [gradina(true)], creta: ['greșit: 100 + 15 = 115', 'corect: 100 + 50 + 30 + 15 = 195'], cretaY: 270 } },
  { c: 'B', q: { text: '12 × 12 = ?', rostit: 'Doisprezece ori doisprezece. Atenție la toate cele patru bucăți! Cât fac?', var: [144, 104, 124], corect: 144, bine: 'Bravo! O sută plus douăzeci plus douăzeci plus patru egal o sută patruzeci și patru.', rau: 'Zece ori zece egal o sută, zece ori doi egal douăzeci, doi ori zece egal douăzeci și doi ori doi egal patru. Împreună: o sută patruzeci și patru.' }, s: { obiecte: [], creta: ['12 × 12 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: și în produsele parțiale avem de ținut minte. La patruzeci și șase ori opt, șase ori opt egal patruzeci și opt: scriem opt și ținem minte patru. Apoi patru ori opt egal treizeci și doi, plus patru, treizeci și șase.', s: { creta: ['46 × 18 = ?', '46 × 8 = 368', '46 × 10 = 460', '368 + 460 = 828'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Cum ne verificăm? Prima probă: schimbăm ordinea factorilor, iar produsul rămâne același. Dacă douăzeci și trei ori paisprezece dă trei sute douăzeci și doi, atunci și paisprezece ori douăzeci și trei trebuie să dea tot atât.', s: { creta: ['23 × 14 = 322', 'Proba: 14 × 23 = 14 × 20 + 14 × 3', '= 280 + 42 = 322 ✓'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A doua verificare este estimarea. Rotunjim factorii la zeci: douăzeci și nouă ori treizeci și unu e aproape de treizeci ori treizeci, adică nouă sute. Rezultatul exact, opt sute nouăzeci și nouă, este foarte aproape.', s: { creta: ['29 × 31 = ?', 'Estimăm: 30 × 30 = 900', '29 × 31 = 899, aproape de 900 ✓'], cretaY: 110 } },
  { c: 'B', q: { text: 'Estimează: care produs trece de 1000?', rostit: 'Estimează: care dintre aceste înmulțiri are produsul mai mare decât o mie?', var: ['45 × 25', '32 × 28', '19 × 41'], corect: '45 × 25', bine: 'Corect! Deja patruzeci ori douăzeci și cinci face o mie, deci patruzeci și cinci ori douăzeci și cinci e și mai mult: o mie o sută douăzeci și cinci.', rau: 'Estimăm: treizeci ori treizeci înseamnă nouă sute, douăzeci ori patruzeci înseamnă opt sute. Dar patruzeci ori douăzeci și cinci face deja o mie, deci patruzeci și cinci ori douăzeci și cinci trece de o mie.' }, s: { creta: ['Care produs trece de 1000?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă adevărată. Optsprezece elevi merg la teatru, iar un bilet costă treizeci și cinci de lei. Câți lei costă toate biletele?', s: { obiecte: TEATRU, creta: ['18 × 35 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '18 × 35 = ?', rostit: 'Optsprezece ori treizeci și cinci. Cât costă toate biletele?', var: [630, 530, 53], corect: 630, bine: 'Bravo! Optsprezece ori treizeci egal cinci sute patruzeci, optsprezece ori cinci egal nouăzeci. Împreună: șase sute treizeci de lei.', rau: 'Desfacem treizeci și cinci în treizeci și în cinci. Optsprezece ori treizeci egal cinci sute patruzeci, optsprezece ori cinci egal nouăzeci. Cinci sute patruzeci plus nouăzeci egal șase sute treizeci de lei.' } },
  { c: 'B', q: { text: 'Părinții au strâns 700 de lei. Câți lei rămân?', rostit: 'Părinții au strâns șapte sute de lei. Câți lei rămân după ce cumpără biletele?', var: [70, 170, 130], corect: 70, bine: 'Corect! Șapte sute minus șase sute treizeci egal șaptezeci de lei.', rau: 'Restul este diferența: șapte sute minus șase sute treizeci egal șaptezeci de lei.' }, s: { creta: ['18 × 35 = 630 de lei', '700 − 630 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Înmulțirea ne ajută la tot ce e așezat în rânduri și coloane. Pe un perete sunt paisprezece rânduri de plăci, cu câte douăzeci și două de plăci pe fiecare rând. Câte plăci sunt?', s: { obiecte: [{ k: 'perete', e: '🧱', l: '14 rânduri × 22 de plăci', m: 100, x: 312, y: 110 }], creta: ['14 × 22 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Paisprezece ori douăzeci egal două sute optzeci, paisprezece ori doi egal douăzeci și opt. În total sunt trei sute opt plăci!', s: { creta: ['14 × 22 = 14 × 20 + 14 × 2', '= 280 + 28 = 308'], cretaY: 240 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim două numere de două cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim două numere de două cifre', randuri: ['Factorii înmulțiți dau produsul.', 'Desfacem un factor: 13 × 15 = 13 × 10 + 13 × 5 = 195.', 'În coloană: înmulțim cu unitățile, apoi cu zecile.', 'Rândul cu zecile se termină cu zero, apoi adunăm produsele parțiale.', 'Verificăm: schimbăm ordinea factorilor sau estimăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Desfă al doilea factor în zeci și unități, înmulțește fiecare parte, apoi adună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('12 × 13 = ?', 'Doisprezece ori treisprezece. Cât fac?', 156, [146, 25]),
    b('21 × 30 = ?', 'Douăzeci și unu ori treizeci. Cât fac?', 630, [63, 51], 'Înmulțește cu trei, apoi adaugă un zero.'),
    b('Cum se numește rezultatul înmulțirii?', null, 'produsul', ['factorul', 'suma'], 'Numerele înmulțite sunt factorii, iar rezultatul are alt nume.'),
    // mediu
    e('43 × 21 = ?', 'Patruzeci și trei ori douăzeci și unu. Cât fac?', 903, [863, 64]),
    e('36 × 25 = ?', 'Treizeci și șase ori douăzeci și cinci. Cât fac?', 900, [720, 61]),
    e('🍪 16 cutii cu câte 24 de biscuiți. Câți biscuiți?', 'Sunt șaisprezece cutii, fiecare cu câte douăzeci și patru de biscuiți. Câți biscuiți sunt în total?', 384, [364, 40]),
    // de gândire
    e('Estimează: care produs e cel mai aproape de 600?', 'Estimează: care produs este cel mai aproape de șase sute?', '19 × 31', ['21 × 41', '12 × 39'], 'Rotunjește fiecare factor la zeci și înmulțește.'),
    e('2▢ × 11 = 286. Ce cifră lipsește?', 'Un număr de două cifre începe cu doi. Înmulțit cu unsprezece dă două sute optzeci și șase. Ce cifră are la unități?', 6, [8, 4], 'Încearcă fiecare variantă: înmulțește numărul cu zece și adaugă-l încă o dată.'),
  ];
}
