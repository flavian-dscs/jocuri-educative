// Matematică, clasa a IV-a: Probleme rezolvate prin metoda comparației: așezăm cele două situații una sub alta, pe coloane;
// când o mărime este la fel, scădem rândurile și ea dispare; când nu e la fel, înmulțim un rând întreg ca s-o egalăm; aflăm
// prețul unei bucăți, apoi pe celălalt, și facem proba în celălalt rând. Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-metoda-comparatiei', titlu: 'Probleme: metoda comparației', icon: '🔎', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-comparatiei'] };
export const CAPITOLE = ['Pornim', 'Scădem rândurile', 'Egalăm prin înmulțire', 'Încearcă tu', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = svg('<rect width="100" height="6" rx="3" fill="#ffffff"/>', 100, 6);
// enunțul problemei, rând cu rând, pe cartonașe
const enunt = (p, randuri, y = 70, dy = 55) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
// schema metodei: rândurile [cheie, [mărimea 1, mărimea 2, bani]] una sub alta, pe trei coloane, cu capul de tabel deasupra;
// scad = semnul minus și linia sub ultimul rând; rez = rândul rezultat; tai = coloanele care dispar; lum = coloanele luminate;
// eti = { cheie: '× 2' } scris în dreapta rândului înmulțit
const XC = [150, 320, 490];
const schema = (cap, randuri, { scad = false, rez = null, tai = [], lum = [], eti = {}, y0 = 105, dy = 64 } = {}) => {
  const jos = y0 + (randuri.length - 1) * dy;
  return [
    ...cap.map((w, j) => ({ k: `h${j}`, w, m: 20, c: '#fde68a', x: XC[j], y: y0 - 55 })),
    ...randuri.flatMap(([k, r], i) => [
      ...r.map((w, j) => ({ k: `${k}${j}`, w, box: true, bg: '#fffbea', m: 23, x: XC[j], y: y0 + i * dy, tai: tai.includes(j), lumina: lum.includes(j) })),
      ...(eti[k] ? [{ k: `e${k}`, w: eti[k], m: 22, c: '#86efac', x: 590, y: y0 + i * dy }] : []),
    ]),
    ...(scad ? [{ k: 'semn', w: '−', m: 40, x: 45, y: jos }, { k: 'linie', img: LINIE, m: 490, h: 6, x: 320, y: jos + 38 }] : []),
    ...(rez ? rez.map((w, j) => (w ? { k: `z${j}`, w, box: true, bg: '#fde68a', m: 23, x: XC[j], y: jos + 80 } : null)).filter(Boolean) : []),
  ];
};

// problema 1: 3 caiete și 2 pixuri = 21 de lei; 3 caiete și 5 pixuri = 30 de lei (caiet 5 lei, pix 3 lei)
const CP = ['caiete', 'pixuri', 'lei'];
const C1 = ['a', ['3 caiete', '2 pixuri', '21 de lei']];
const C2 = ['b', ['3 caiete', '5 pixuri', '30 de lei']];
// problema 2: 2 kg de mere și 3 kg de pere = 34 de lei; 4 kg de mere și 5 kg de pere = 60 de lei (mere 5 lei, pere 8 lei)
const MP = ['mere', 'pere', 'lei'];
const M1 = ['m', ['2 kg de mere', '3 kg de pere', '34 de lei']];
const M1x2 = ['m', ['4 kg de mere', '6 kg de pere', '68 de lei']];
const M2 = ['n', ['4 kg de mere', '5 kg de pere', '60 de lei']];
// problema 3: 2 adulți și 3 copii = 95 de lei; 2 adulți și 1 copil = 65 de lei (adult 25 de lei, copil 15 lei)
const AC = ['adulți', 'copii', 'lei'];
const T1 = ['t', ['2 adulți', '3 copii', '95 de lei']];
const T2 = ['u', ['2 adulți', '1 copil', '65 de lei']];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme cu două prețuri necunoscute deodată. Le aflăm prin metoda comparației: comparăm două cumpărături.' },
  { c: 'C', poza: 'gandeste', t: 'Două prețuri necunoscute în aceeași problemă? Pare greu!' },
  { c: 'B', poza: 'arata', t: 'Uite un truc. Ieri, Dan a cumpărat un suc și o brioșă. Azi a cumpărat un suc și două brioșe și a plătit cu patru lei mai mult. De unde vin cei patru lei în plus?', s: { obiecte: [{ k: 'ieri', w: 'ieri: 🧃 + 🥐', box: true, bg: '#fef3c7', m: 26, x: 312, y: 90 }, { k: 'azi', w: 'azi: 🧃 + 🥐 + 🥐', box: true, bg: '#fef3c7', m: 26, x: 312, y: 170 }], creta: ['azi: cu 4 lei mai mult'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'De la brioșa în plus! Sucul este același. Deci o brioșă costă patru lei.' },
  { c: 'B', poza: 'arata', t: 'Bravo! Asta este ideea metodei comparației. Așezăm cele două situații una sub alta și le comparăm. Ce este la fel dispare prin scădere, iar ce rămâne ne dă prețul unui singur lucru.', s: { creta: ['azi: cu 4 lei mai mult', '!1 brioșă = 4 lei'] } },

  // Scădem rândurile
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima problemă. Trei caiete și două pixuri costă douăzeci și unu de lei. Trei caiete și cinci pixuri costă treizeci de lei. Cât costă un caiet și cât costă un pix?', s: { obiecte: enunt('p', ['📒 3 caiete și 2 pixuri costă 21 de lei.', '📒 3 caiete și 5 pixuri costă 30 de lei.', 'Cât costă un caiet? Cât costă un pix?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi scriem datele pe scurt, una sub alta. Caietele stau într-o coloană, pixurile în alta, iar banii în ultima. Așa le comparăm ușor.', s: { obiecte: schema(CP, [C1, C2]) } },
  { c: 'B', q: { text: 'Ce este la fel în cele două rânduri?', var: ['numărul de caiete', 'numărul de pixuri', 'suma de bani'], corect: 'numărul de caiete', bine: 'Bravo! În ambele rânduri sunt trei caiete. Diferența de bani vine numai de la pixuri.', rau: 'Privește prima coloană: trei caiete sus și trei caiete jos. Caietele sunt la fel, deci diferența de bani vine de la pixuri.' }, s: { obiecte: schema(CP, [C1, C2], { lum: [0] }) } },
  { c: 'B', poza: 'arata', t: 'Punem deasupra rândul cu mai mulți bani și scădem. Trei caiete minus trei caiete înseamnă zero: caietele dispar. Rămân trei pixuri, care costă treizeci minus douăzeci și unu, adică nouă lei.', s: { obiecte: schema(CP, [C2, C1], { scad: true, tai: [0], rez: ['', '3 pixuri', '9 lei'] }) } },
  { c: 'B', q: { text: 'Cât costă un pix? 9 : 3 = ?', rostit: 'Trei pixuri costă nouă lei. Cât costă un pix?', var: [3, 6, 27], corect: 3, bine: 'Corect! Nouă împărțit la trei egal trei. Un pix costă trei lei.', rau: 'Trei pixuri costă nouă lei, deci împărțim: nouă împărțit la trei egal trei lei.' } },
  { c: 'B', poza: 'arata', t: 'Acum aflăm prețul caietului din primul rând. Două pixuri costă de două ori trei, adică șase lei. Deci trei caiete costă douăzeci și unu minus șase, adică cincisprezece lei, iar un caiet costă cinci lei.', s: { obiecte: schema(CP, [C1], { lum: [1] }), creta: ['2 × 3 = 6 lei (pixurile)', '21 − 6 = 15 lei (caietele)', '!15 : 3 = 5 lei (un caiet)'], cretaY: 170 } },
  { c: 'B', q: { text: 'Proba în al doilea rând: 3 × 5 + 5 × 3 = ?', rostit: 'Facem proba în al doilea rând. Trei caiete a câte cinci lei și cinci pixuri a câte trei lei. Cât costă în total?', var: [30, 21, 24], corect: 30, bine: 'Bravo! Cincisprezece plus cincisprezece fac treizeci de lei, exact ca în problemă. Prețurile sunt corecte.', rau: 'Trei ori cinci fac cincisprezece, iar cinci ori trei fac tot cincisprezece. Împreună, treizeci de lei, ca în problemă.' }, s: { obiecte: schema(CP, [C2], { lum: [2] }), creta: ['Proba: 3 × 5 + 5 × 3 = ?'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Scăderea face să dispară ce este la fel, iar ce rămâne îmi dă prețul pixului.', s: { creta: ['Proba: 3 × 5 + 5 × 3 = 15 + 15 = 30 ✓', '!R: un caiet costă 5 lei, un pix costă 3 lei.'] } },

  // Egalăm prin înmulțire
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua problemă. Două kilograme de mere și trei kilograme de pere costă treizeci și patru de lei. Patru kilograme de mere și cinci kilograme de pere costă șaizeci de lei. Cât costă un kilogram din fiecare?', s: { obiecte: enunt('q', ['🍎 2 kg de mere și 3 kg de pere costă 34 de lei.', '🍐 4 kg de mere și 5 kg de pere costă 60 de lei.', 'Cât costă 1 kg de mere? Dar 1 kg de pere?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem datele una sub alta. Acum nicio coloană nu este la fel: sus avem două kilograme de mere, jos patru. Dacă scădem așa, nu dispare nimic.', s: { obiecte: schema(MP, [M1, M2]) } },
  { c: 'B', q: { text: 'Cu cât înmulțim primul rând ca să avem tot 4 kg de mere?', rostit: 'Cu cât înmulțim primul rând, ca să avem și acolo patru kilograme de mere?', var: [2, 4, 3], corect: 2, bine: 'Corect! Două kilograme luate de două ori fac patru kilograme. Așa egalăm merele.', rau: 'Sus sunt două kilograme, jos sunt patru. Doi ori doi fac patru, deci înmulțim cu doi.' }, s: { obiecte: schema(MP, [M1, M2], { lum: [0] }) } },
  { c: 'B', poza: 'arata', t: 'Înmulțim cu doi tot rândul, nu doar merele! Dacă luăm de două ori mai multe fructe, plătim de două ori mai mult: patru kilograme de mere, șase kilograme de pere, șaizeci și opt de lei.', s: { obiecte: schema(MP, [M1x2, M2], { eti: { m: '× 2' }, lum: [0] }) } },
  { c: 'B', q: { text: 'Scădem rândurile. Cât costă 1 kg de pere?', rostit: 'Merele sunt acum la fel. Scădem rândurile. Cât costă un kilogram de pere?', var: [8, 6, 5], corect: 8, bine: 'Bravo! Șase kilograme minus cinci kilograme înseamnă un kilogram de pere, iar șaizeci și opt minus șaizeci fac opt lei.', rau: 'Merele dispar. Rămâne un kilogram de pere, care costă șaizeci și opt minus șaizeci, adică opt lei.' }, s: { obiecte: schema(MP, [M1x2, M2], { eti: { m: '× 2' }, scad: true, tai: [0], rez: ['', '1 kg de pere', '8 lei'] }) } },
  { c: 'B', poza: 'arata', t: 'Ne întoarcem la primul rând din enunț. Trei kilograme de pere costă trei ori opt, adică douăzeci și patru de lei. Două kilograme de mere costă treizeci și patru minus douăzeci și patru, adică zece lei. Un kilogram de mere costă cinci lei.', s: { obiecte: schema(MP, [M1], { lum: [1] }), creta: ['3 × 8 = 24 de lei (perele)', '34 − 24 = 10 lei (merele)', '!10 : 2 = 5 lei (1 kg de mere)'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba în al doilea rând! Patru kilograme de mere fac douăzeci de lei, cinci kilograme de pere fac patruzeci. Împreună, șaizeci de lei!', s: { obiecte: schema(MP, [M2], { lum: [2] }), creta: ['Proba: 4 × 5 + 5 × 8 = 20 + 40 = 60 ✓'] } },

  // Încearcă tu
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. La teatru, doi adulți și trei copii plătesc pe bilete nouăzeci și cinci de lei. Doi adulți și un copil plătesc șaizeci și cinci de lei.', s: { obiecte: schema(AC, [T1, T2]), creta: [] } },
  { c: 'B', q: { text: 'Câți lei costă un bilet de copil?', var: [15, 30, 10], corect: 15, bine: 'Perfect! Adulții sunt la fel, deci scădem. Doi copii costă nouăzeci și cinci minus șaizeci și cinci, adică treizeci de lei. Un bilet de copil costă cincisprezece lei.', rau: 'Adulții sunt la fel în ambele rânduri, deci scădem. Trei copii minus un copil înseamnă doi copii, care costă treizeci de lei. Un bilet costă cincisprezece lei.' }, s: { obiecte: schema(AC, [T1, T2], { scad: true, tai: [0], rez: ['', '2 copii', '30 de lei'] }) } },
  { c: 'B', q: { text: 'Câți lei costă un bilet de adult?', rostit: 'Un bilet de copil costă cincisprezece lei. Din al doilea rând, câți lei costă un bilet de adult?', var: [25, 50, 40], corect: 25, bine: 'Bravo! Doi adulți plătesc șaizeci și cinci minus cincisprezece, adică cincizeci de lei. Un bilet de adult costă douăzeci și cinci de lei.', rau: 'Din al doilea rând: doi adulți plătesc șaizeci și cinci minus cincisprezece, adică cincizeci de lei. Cincizeci împărțit la doi egal douăzeci și cinci.' }, s: { obiecte: schema(AC, [T2], { lum: [0] }), creta: ['65 − 15 = 50 de lei (2 adulți)', '50 : 2 = ?'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles pașii! Scriu datele una sub alta, fac o coloană la fel, scad rândurile și aflu un preț. Apoi îl aflu pe celălalt și fac proba.', s: { obiecte: schema(AC, [T1], { lum: [2] }), creta: ['!Proba: 2 × 25 + 3 × 15 = 50 + 45 = 95 ✓'] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii metodei comparației.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda comparației', randuri: ['Scriem datele una sub alta, pe coloane.', 'Dacă nicio coloană nu e la fel, înmulțim un rând întreg.', 'Scădem rândurile: mărimea egală dispare.', 'Aflăm un preț, apoi îl aflăm pe celălalt.', 'Facem proba în celălalt rând.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie datele una sub alta. Fă o coloană la fel, scade rândurile și împarte la ce a rămas.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('📚 2 cărți și 3 caiete costă 55 de lei. 2 cărți și 1 caiet costă 45 de lei. Cât costă un caiet?', 'Două cărți și trei caiete costă cincizeci și cinci de lei. Două cărți și un caiet costă patruzeci și cinci de lei. Cât costă un caiet?', 5, [10, 20], 'Cărțile sunt la fel. Scazi: două caiete costă zece lei.'),
    e('🍅 1 kg de roșii și 2 kg de castraveți costă 22 de lei. 1 kg de roșii și 4 kg de castraveți costă 34 de lei. Cât costă 1 kg de roșii?', 'Un kilogram de roșii și două kilograme de castraveți costă douăzeci și doi de lei. Un kilogram de roșii și patru kilograme de castraveți costă treizeci și patru de lei. Cât costă un kilogram de roșii?', 10, [6, 12], 'Scazi rândurile: două kilograme de castraveți costă doisprezece lei. Apoi scoți castraveții din primul rând.'),
    e('✏️ 2 creioane și 1 radieră costă 8 lei. 4 creioane și 3 radiere costă 20 de lei. Cât costă o radieră?', 'Două creioane și o radieră costă opt lei. Patru creioane și trei radiere costă douăzeci de lei. Cât costă o radieră?', 4, [2, 12], 'Înmulțește primul rând cu doi: patru creioane și două radiere costă șaisprezece lei. Apoi scade.'),
    e('Primul pas al metodei comparației este…', 'Care este primul pas al metodei comparației?', 'scriem datele una sub alta', ['ghicim un preț', 'adunăm rândurile']),
    e('2 kg de mere și 3 kg de pere; 6 kg de mere și 5 kg de pere. Cu cât înmulțim primul rând?', 'Sus sunt două kilograme de mere și trei kilograme de pere, jos șase kilograme de mere și cinci kilograme de pere. Cu cât înmulțim primul rând, ca să egalăm merele?', 3, [2, 4], 'Câte kilograme de mere sunt jos? De câte ori este mai mult decât sus?'),
    e('🏊 2 bilete de adult și 2 de copil costă 60 de lei. 1 bilet de adult și 2 de copil costă 40 de lei. Cât costă un bilet de copil?', 'La bazin, două bilete de adult și două bilete de copil costă șaizeci de lei. Un bilet de adult și două bilete de copil costă patruzeci de lei. Cât costă un bilet de copil?', 10, [20, 15], 'Biletele de copil sunt la fel: scazi și afli biletul de adult. Apoi îl scoți din al doilea rând.'),
  ];
}
