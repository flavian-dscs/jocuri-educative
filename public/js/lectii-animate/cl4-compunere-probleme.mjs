// Matematică, clasa a IV-a: Compunem și transformăm probleme: o problemă rezolvată cu două operații (și scrisă într-un singur
// exercițiu), transformarea prin schimbarea numerelor (cu verificarea că au sens) și a întrebării, schimbarea operațiilor prin
// cuvintele din enunț, probleme compuse dintr-un tabel și dintr-un grafic cu bare. Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-compunere-probleme', titlu: 'Compunem și transformăm probleme', icon: '✍️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-compunere-probleme'] };
export const CAPITOLE = ['Pornim', 'Numere și întrebări', 'Operațiile', 'Tabele și grafice', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// un rând din enunț, pe un cartonaș lat
const r = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fffbea', m: 21, x: 312, y, ...alt });
// problema cu creioanele: `p1` se schimbă când schimbăm numerele
const creioane = (p1 = 'Școala cumpără 8 cutii cu câte 125 de creioane.', alt = {}) => [
  r('p1', p1, 45, alt),
  r('p2', 'Dă 350 de creioane elevilor de clasa I.', 105),
  r('p3', 'Câte creioane îi rămân?', 165, { bg: '#fde68a' }),
];
// un tabel simplu: capul de tabel și rândurile, pe cartonașe
const tabel = (cap, randuri, xs, y0 = 45, dy = 52) => [
  ...cap.map((w, j) => ({ k: `tc${j}`, w, box: true, bg: '#bfdbfe', m: 22, x: xs[j], y: y0 })),
  ...randuri.flatMap((rd, i) => rd.map((w, j) => ({ k: `t${i}${j}`, w: String(w), box: true, bg: '#fffbea', m: 22, x: xs[j], y: y0 + (i + 1) * dy }))),
];
// graficul cu bare: o bară pentru fiecare clasă, cu valoarea deasupra (2 px pentru un kilogram)
const grafic = (date, titlu) => {
  const W = 120 * date.length + 60, baza = 220;
  const bare = date.map(([nume, v, f], i) => {
    const x = 60 + i * 120, h = v * 2;
    return `<rect x="${x}" y="${baza - h}" width="70" height="${h}" rx="4" fill="${f}"/><text x="${x + 35}" y="${baza - h - 8}" font-size="22" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${v}</text><text x="${x + 35}" y="${baza + 26}" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">${nume}</text>`;
  }).join('');
  return svg(`<text x="${W / 2}" y="22" font-size="20" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${titlu}</text><line x1="40" y1="${baza}" x2="${W - 10}" y2="${baza}" stroke="#fff" stroke-width="3"/><line x1="40" y1="${baza}" x2="40" y2="34" stroke="#fff" stroke-width="3"/>${bare}`, W, 260);
};
const HARTIE = { k: 'grafic', img: grafic([['a II-a', 40, '#93c5fd'], ['a III-a', 70, '#86efac'], ['a IV-a', 90, '#fca5a5']], 'Hârtie strânsă (kg)'), m: 420, h: 260, x: 312, y: 150 };
const BILETE = tabel(['Ziua', 'Bilete vândute'], [['vineri', 125], ['sâmbătă', 240], ['duminică', 310]], [130, 330]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm ca autorii de culegeri: luăm o problemă rezolvată și o transformăm. Apoi compunem probleme noi din tabele și grafice.' },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am compus probleme după desene și exerciții. Ce e nou acum?' },
  { c: 'B', poza: 'arata', t: 'Acum numerele sunt mai mari, iar problemele au mai multe operații. Uite o problemă rezolvată. Întâi aflăm câte creioane a cumpărat școala, apoi câte i-au rămas.', s: { obiecte: creioane(), creta: ['8 × 125 = 1 000', '1 000 − 350 = 650'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Rezolvarea se poate scrie și într-un singur exercițiu. Înmulțirea se face înaintea scăderii, așa că nu avem nevoie de paranteze.', s: { creta: ['!8 × 125 − 350 = 650', 'Răspuns: 650 de creioane'] } },

  // Schimbăm numerele și întrebarea
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima transformare: schimbăm numerele. Povestea și întrebarea rămân, deci și planul de rezolvare rămâne același. Acum școala cumpără șase cutii cu câte o sută cincizeci de creioane.', s: { obiecte: creioane('Școala cumpără 6 cutii cu câte 150 de creioane.', { lumina: true }), creta: ['6 × 150 − 350 = ?'] } },
  { c: 'B', q: { text: '6 × 150 − 350 = ?', rostit: 'Șase ori o sută cincizeci, minus trei sute cincizeci. Câte creioane rămân?', var: [550, 650, 900], corect: 550, bine: 'Bravo! Șase ori o sută cincizeci fac nouă sute, iar nouă sute minus trei sute cincizeci fac cinci sute cincizeci. Același plan, alte numere.', rau: 'Întâi înmulțim: șase ori o sută cincizeci fac nouă sute. Apoi scădem: nouă sute minus trei sute cincizeci fac cinci sute cincizeci.' } },
  { c: 'B', poza: 'gandeste', t: 'Atenție, numerele noi trebuie să aibă sens! Două cutii cu câte o sută douăzeci și cinci de creioane fac doar două sute cincizeci. Școala nu poate da trei sute cincizeci de creioane.', s: { obiecte: creioane('Școala cumpără 2 cutii cu câte 125 de creioane.', { tai: true }), creta: ['2 × 125 = 250', '250 − 350 = ? nu se poate!'] } },
  { c: 'B', q: { text: 'Care numere NU se potrivesc în problemă?', rostit: 'Școala dă trei sute cincizeci de creioane. Care cutii NU ajung?', var: ['3 cutii a câte 100', '4 cutii a câte 100', '5 cutii a câte 80'], corect: '3 cutii a câte 100', bine: 'Corect! Trei ori o sută fac doar trei sute de creioane, mai puțin decât trei sute cincizeci. Celelalte dau câte patru sute.', rau: 'Calculăm fiecare: trei ori o sută fac trei sute, prea puțin. Patru ori o sută și cinci ori optzeci fac câte patru sute, destul.' }, s: { obiecte: creioane('Școala cumpără ? cutii cu câte ? creioane.'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua transformare: schimbăm întrebarea. Dacă întrebăm doar câte creioane a cumpărat școala, ajunge o înmulțire. Dar putem adăuga o întrebare: restul creioanelor se împarte în mod egal la cinci clase.', s: { obiecte: [...creioane().slice(0, 2), r('p3', 'Restul îl împarte în mod egal la 5 clase.', 165), r('p4', 'Câte creioane primește fiecare clasă?', 225, { bg: '#fde68a', lumina: true })], creta: ['1 000 − 350 = 650', '650 : 5 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: '650 : 5 = ?', rostit: 'Câte creioane primește fiecare dintre cele cinci clase? Șase sute cincizeci împărțit la cinci.', var: [130, 125, 200], corect: 130, bine: 'Bravo! Șase sute cincizeci împărțit la cinci fac o sută treizeci. O întrebare nouă a adus încă o operație.', rau: 'Șase sute împărțit la cinci fac o sută douăzeci, iar cincizeci împărțit la cinci fac zece. Împreună: o sută treizeci.' } },

  // Schimbăm operațiile
  { cap: 2, c: 'B', poza: 'arata', t: 'A treia transformare: schimbăm operațiile. Uite o problemă nouă. Ana are două sute patruzeci de lei, iar Mihai cu șaizeci de lei mai mult. Câți lei au împreună?', s: { obiecte: [r('a1', 'Ana are 240 de lei.', 45), r('a2', 'Mihai are cu 60 de lei mai mult.', 105), r('a3', 'Câți lei au împreună?', 165, { bg: '#fde68a' })], creta: ['Mihai: 240 + 60 = 300', 'împreună: 240 + 300 = 540'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Schimbăm doar câteva cuvinte: Mihai are de trei ori mai mult. Acum prima operație devine înmulțire: șapte sute douăzeci de lei. Împreună au nouă sute șaizeci.', s: { obiecte: [r('a1', 'Ana are 240 de lei.', 45), r('a2', 'Mihai are de 3 ori mai mult.', 105, { lumina: true }), r('a3', 'Câți lei au împreună?', 165, { bg: '#fde68a' })], creta: ['Mihai: 240 × 3 = 720', 'împreună: 240 + 720 = 960'] } },
  { c: 'B', q: { text: 'Mihai are cu 60 de lei mai puțin decât Ana. Câți lei au împreună?', rostit: 'Schimbăm iar: Mihai are cu șaizeci de lei mai puțin decât Ana. Câți lei au împreună?', var: [420, 540, 180], corect: 420, bine: 'Corect! Mihai are două sute patruzeci minus șaizeci, adică o sută optzeci. Împreună: patru sute douăzeci de lei.', rau: 'Mai puțin cere scădere: două sute patruzeci minus șaizeci fac o sută optzeci. Apoi adunăm: două sute patruzeci plus o sută optzeci fac patru sute douăzeci.' }, s: { obiecte: [r('a1', 'Ana are 240 de lei.', 45), r('a2', 'Mihai are cu 60 de lei mai puțin.', 105, { lumina: true }), r('a3', 'Câți lei au împreună?', 165, { bg: '#fde68a' })], creta: ['Mihai: 240 − 60 = ?', 'împreună: ?'] } },
  { c: 'B', poza: 'arata', t: 'Și întrebarea poate schimba o operație. Dacă Mihai are de trei ori mai mult, putem întreba: cu câți lei are Mihai mai mult decât Ana? Atunci a doua operație devine scădere.', s: { obiecte: [r('a1', 'Ana are 240 de lei.', 45), r('a2', 'Mihai are de 3 ori mai mult.', 105), r('a3', 'Cu câți lei are Mihai mai mult?', 165, { bg: '#fde68a', lumina: true })], creta: ['Mihai: 240 × 3 = 720', '720 − 240 = 480'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Un cuvânt schimbat în enunț sau o întrebare nouă schimbă operațiile.' },

  // Tabele și grafice
  { cap: 3, c: 'B', poza: 'arata', t: 'Problemele se nasc și din tabele. Tabelul arată câte bilete s-au vândut la teatrul de păpuși în trei zile. Un bilet costă cincisprezece lei.', s: { obiecte: [...BILETE, { k: 'pret', w: '1 bilet: 15 lei', box: true, bg: '#fde68a', m: 22, x: 520, y: 150 }], creta: [] } },
  { c: 'B', q: { text: 'Ce întrebare se rezolvă cu 310 − 125?', rostit: 'Ce întrebare se rezolvă cu exercițiul trei sute zece minus o sută douăzeci și cinci?', var: ['Cu câte mai multe duminică?', 'Câte în total?', 'Cât s-a încasat duminică?'], corect: 'Cu câte mai multe duminică?', bine: 'Bravo! Scăderea arată cu câte bilete s-au vândut mai multe duminică decât vineri: o sută optzeci și cinci.', rau: 'Când scădem două numere din tabel, aflăm cu cât este unul mai mare. Duminică s-au vândut cu o sută optzeci și cinci de bilete mai multe decât vineri.' } },
  { c: 'B', poza: 'arata', t: 'Din același tabel ies și alte probleme. Câte bilete s-au vândut în cele trei zile? Adunăm: șase sute șaptezeci și cinci. Câți lei s-au încasat duminică? Înmulțim: patru mii șase sute cincizeci de lei.', s: { creta: ['125 + 240 + 310 = 675', '310 × 15 = 4 650 de lei'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Acum un grafic cu bare. El arată câte kilograme de hârtie au strâns trei clase. Cu cât bara este mai înaltă, cu atât numărul este mai mare.', s: { obiecte: [HARTIE], creta: [] } },
  { c: 'B', q: { text: 'Câte kilograme au strâns cele trei clase împreună?', rostit: 'Câte kilograme de hârtie au strâns cele trei clase împreună?', var: [200, 160, 190], corect: 200, bine: 'Corect! Patruzeci plus șaptezeci plus nouăzeci fac două sute de kilograme.', rau: 'Citim fiecare bară și adunăm: patruzeci plus șaptezeci fac o sută zece, plus nouăzeci fac două sute.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot compune și eu una! Pentru fiecare kilogram de hârtie, școala primește doi lei. Câți lei primește clasa a patra?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai luat un număr din grafic, ai adăugat o dată nouă și ai pus o întrebare. Nouăzeci ori doi fac o sută optzeci de lei.', s: { creta: ['90 × 2 = 180 de lei'], cretaY: 290 } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte secretele autorului de probleme.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Compunem și transformăm probleme', randuri: ['Schimbăm numerele: planul de rezolvare rămâne același.', 'Schimbăm întrebarea: se schimbă și rezolvarea.', 'Un cuvânt schimbat în enunț schimbă operația.', 'Tabelele și graficele ne dau date pentru probleme noi.', 'Verificăm mereu că numerele au sens.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citește cu atenție ce s-a schimbat în problemă: numerele, cuvintele sau întrebarea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('4 cutii cu câte 120 de bile. Schimbăm 120 cu 150. Câte bile sunt acum?', 'Sunt patru cutii cu câte o sută douăzeci de bile. Schimbăm o sută douăzeci cu o sută cincizeci. Câte bile sunt acum?', 600, [480, 154], 'Planul rămâne același: înmulțești numărul cutiilor cu numărul nou.'),
    e('Ana are 300 de lei. Dan are „de 2 ori mai mult”, nu „cu 100 mai mult”. Câți lei are Dan?', 'Ana are trei sute de lei. Schimbăm enunțul: Dan are de două ori mai mult, nu cu o sută mai mult. Câți lei are Dan?', 600, [400, 302], 'De două ori mai mult cere înmulțire.'),
    e('Tabel: luni 230 de vizitatori, marți 270. Câți au fost în cele două zile?', 'În tabel scrie: luni, două sute treizeci de vizitatori, marți, două sute șaptezeci. Câți vizitatori au fost în cele două zile?', 500, [40, 470], 'În total înseamnă că aduni numerele din tabel.'),
    e('3 pachete a câte 250 g. Se folosesc 400 g. Ce exercițiu arată cât a rămas?', 'Sunt trei pachete a câte două sute cincizeci de grame. Se folosesc patru sute de grame. Ce exercițiu arată cât a rămas?', '3 × 250 − 400', ['3 + 250 − 400', '3 × 250 + 400'], 'Întâi afli cât e în toate pachetele, apoi scazi ce s-a folosit.'),
    e('Ai 50 de lei și cumperi 3 cărți a câte 20 de lei. Cât îți rămâne?', 'Ai cincizeci de lei și cumperi trei cărți a câte douăzeci de lei. Câți lei îți rămân?', 'nu are sens', ['10 lei', '30 de lei'], 'Calculează cât costă cărțile: trei ori douăzeci. Ajung cincizeci de lei?'),
    e('Grafic: clasa A are 60 de puncte, clasa B are 85. Cu câte puncte are clasa B mai mult?', 'Graficul arată: clasa A are șaizeci de puncte, iar clasa B optzeci și cinci. Cu câte puncte are clasa B mai mult?', 25, [145, 15], 'Cu câte mai mult cere scădere.'),
  ];
}
