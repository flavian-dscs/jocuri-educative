// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Calendarul, pe larg: ziua (24 de ore), alaltăieri, ieri, azi,
// mâine, poimâine; săptămâna (7 zile, zilele de școală și sfârșitul de săptămână), pagina de calendar (coloane = zilele săptămânii,
// rânduri = săptămâni), aceeași zi revine din 7 în 7, lunile de 28/29, 30 și 31 de zile (trucul pumnului), anul (12 luni, 365 sau 366 de zile);
// calcule pe interval (peste/acum o săptămână, câte zile între două date, săptămâni în zile, zile în ore), capcanele
// (după duminică vine luni, sfârșitul lunii, trei săptămâni față de o lună). Pagina de calendar: martie 2027 (începe luni, 31 de zile). Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-calendarul-complet', baza: 'cl2-calendarul', titlu: 'Calendarul: zile, săptămâni, luni și ani', icon: '📅', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-calendarul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// cinci zile la rând: cuvântul în stânga, ziua săptămânii în dreapta; „azi” e pe galben
const CUV = ['alaltăieri', 'ieri', 'azi', 'mâine', 'poimâine'];
const cinci = (zile) => CUV.flatMap((w, i) => [
  { k: `c${i}`, w, box: true, m: 22, x: 210, y: 60 + i * 68, bg: i === 2 ? '#fde68a' : '#e0f2fe' },
  { k: `z${i}`, w: zile[i], box: true, m: 22, x: 430, y: 60 + i * 68, bg: i === 2 ? '#fde68a' : '#ffffff' },
]);
const JOI = cinci(['marți', 'miercuri', 'joi', 'vineri', 'sâmbătă']);
// săptămâna: cinci zile de școală pe primul rând, sfârșitul de săptămână pe al doilea
const SAPT = [
  ...['luni', 'marți', 'miercuri', 'joi', 'vineri'].map((w, i) => ({ k: `s${i}`, w, box: true, m: 20, x: 72 + i * 120, y: 90, bg: '#e0f2fe' })),
  ...['sâmbătă', 'duminică'].map((w, i) => ({ k: `s${i + 5}`, w, box: true, m: 20, x: 252 + i * 120, y: 190, bg: '#fecaca' })),
];

// pagina de calendar (SVG) pentru martie 2027: începe într-o zi de luni și are 31 de zile; „cercuri” = zilele încercuite
const LUNA = 'MARTIE 2027', ZILE = 31;
const calendar = (cercuri = []) => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"><rect x="2" y="2" width="296" height="246" rx="10" fill="#fff" stroke="#334155" stroke-width="3"/><rect x="2" y="2" width="296" height="38" rx="10" fill="#22c55e"/>';
  s += `<text x="150" y="30" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fff">${LUNA}</text>`;
  ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach((z, i) => (s += `<text x="${30 + i * 40}" y="62" font-size="15" font-family="Arial" font-weight="700" text-anchor="middle" fill="${i >= 5 ? '#dc2626' : '#475569'}">${z}</text>`));
  for (let d = 1; d <= ZILE; d++) {
    const i = (d - 1) % 7, r = Math.floor((d - 1) / 7), x = 30 + i * 40, y = 92 + r * 34;
    if (cercuri.includes(d)) s += `<circle cx="${x}" cy="${y - 6}" r="15" fill="none" stroke="#2563eb" stroke-width="3"/>`;
    s += `<text x="${x}" y="${y}" font-size="17" font-family="Arial" font-weight="700" text-anchor="middle" fill="${i >= 5 ? '#dc2626' : '#1e293b'}">${d}</text>`;
  }
  return `data:image/svg+xml,${encodeURIComponent(s + '</svg>')}`;
};
const CAL = (cercuri) => [{ k: 'cal', img: calendar(cercuri), x: 312, y: 170, m: 340, h: 283 }];
// sfârșitul lunii: după ultima zi vine întâi din luna următoare
const SFARSIT = [
  { k: 'f1', w: '31 martie', box: true, bg: '#e0f2fe', m: 26, x: 170, y: 120 },
  { k: 'f2', w: '→', m: 44, x: 312, y: 120 },
  { k: 'f3', w: '1 aprilie', box: true, bg: '#fde68a', m: 26, x: 454, y: 120 },
  { k: 'f4', w: '28 februarie', box: true, bg: '#e0f2fe', m: 26, x: 170, y: 240 },
  { k: 'f5', w: '→', m: 44, x: 312, y: 240 },
  { k: 'f6', w: '1 martie', box: true, bg: '#fde68a', m: 26, x: 454, y: 240, l: 'într-un an obișnuit' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi călătorim prin timp cu calendarul. Învățăm zilele, săptămânile, lunile și anul, și socotim cât timp trece între două date.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu ieri, azi și mâine. Dar de ce are calendarul atâtea pătrățele?', s: { obiecte: [{ k: 'ob', e: '📅', x: 312, y: 150, m: 150 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Fiecare pătrățel din calendar este o zi. O zi întreagă, cu tot cu noaptea, are douăzeci și patru de ore.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 180, y: 110, m: 80 }, { k: 'ob', e: '📅', x: 312, y: 110, m: 110 }, { k: 'luna', e: '🌙', x: 444, y: 110, m: 80 }], creta: ['o zi = 24 de ore'], cretaY: 230 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cinci cuvinte ne ajută să ne mișcăm prin zile. Azi este ziua de acum. Ieri a fost cu o zi înainte, iar mâine va fi cu o zi după.', s: { obiecte: cu(JOI, ['c1', 'z1', 'c3', 'z3'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Alaltăieri înseamnă acum două zile: ziua dinaintea lui ieri. Poimâine înseamnă peste două zile: ziua de după mâine. Dacă azi e joi, alaltăieri a fost marți, iar poimâine va fi sâmbătă.', s: { obiecte: cu(JOI, ['c0', 'z0', 'c4', 'z4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Azi este luni. Ce zi va fi poimâine?', var: ['miercuri', 'marți', 'sâmbătă'], corect: 'miercuri', bine: 'Bravo! Mâine va fi marți, iar poimâine va fi miercuri.', rau: 'Poimâine înseamnă peste două zile. După luni vine marți, apoi miercuri.' }, s: { obiecte: cinci(['sâmbătă', 'duminică', 'luni', 'marți', '?']) } },
  { c: 'B', poza: 'arata', t: 'O săptămână are șapte zile, mereu în aceeași ordine. Primele cinci sunt zile de școală: luni, marți, miercuri, joi și vineri. Sâmbăta și duminica formează sfârșitul de săptămână.', s: { obiecte: SAPT, creta: ['o săptămână = 7 zile'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Acum, pagina de calendar. Sus scrie luna: martie. Fiecare coloană are o zi a săptămânii, scrisă cu prima literă. Fiecare rând este o săptămână.', s: { obiecte: CAL([]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aceeași zi a săptămânii revine din șapte în șapte zile. Pe calendarul nostru, întâi martie este luni. Unu plus șapte fac opt, deci opt martie este tot luni. La fel și cincisprezece, douăzeci și doi, douăzeci și nouă martie.', s: { obiecte: CAL([1, 8, 15, 22, 29]), creta: ['1, 8, 15, 22, 29: toate sunt luni'], cretaY: 335 } },
  { c: 'B', q: { text: 'Pe calendarul nostru, în ce zi a săptămânii este 12 martie?', rostit: 'Pe calendarul nostru, în ce zi a săptămânii este doisprezece martie?', var: ['vineri', 'joi', 'sâmbătă'], corect: 'vineri', bine: 'Bravo! Doisprezece stă în coloana cu litera V: vineri. Și cinci martie e vineri, iar cinci plus șapte fac doisprezece.', rau: 'Caută coloana: doisprezece stă sub litera V, adică vineri. Și cinci martie e vineri, iar cinci plus șapte fac doisprezece.' }, s: { obiecte: CAL([12]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lunile nu au toate la fel de multe zile. Patru luni au câte treizeci de zile: aprilie, iunie, septembrie și noiembrie. Februarie are douăzeci și opt, iar o dată la patru ani, douăzeci și nouă. Celelalte șapte luni au câte treizeci și una.', s: { obiecte: [], creta: ['30 de zile: aprilie, iunie, septembrie, noiembrie', 'februarie: 28 sau 29 de zile', '31 de zile: celelalte 7 luni'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Le ții minte cu pumnul. Numeri lunile pe oscioare și pe adânciturile dintre ele. Lunile de pe oscioare au treizeci și una de zile. După iulie, o iei de la capăt, așa că august cade tot pe un oscior.', s: { obiecte: [{ k: 'pumn', e: '✊', x: 312, y: 170, m: 150 }], creta: [] } },
  { c: 'B', q: { text: 'Câte zile are luna septembrie?', var: [30, 31, 28], corect: 30, bine: 'Corect! Septembrie cade într-o adâncitură a pumnului: are treizeci de zile.', rau: 'Numără pe pumn: august e pe un oscior, septembrie în adâncitura de după el. Septembrie are treizeci de zile.' } },
  { c: 'B', poza: 'arata', t: 'Douăsprezece luni fac un an. Un an are trei sute șaizeci și cinci de zile. Anul în care februarie are douăzeci și nouă de zile are trei sute șaizeci și șase.', s: { obiecte: [], creta: ['un an = 12 luni', 'un an = 365 sau 366 de zile'], cretaY: 130 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotim cu calendarul. Peste o săptămână adunăm șapte zile, iar acum o săptămână scădem șapte zile. Azi este zece martie. Ce dată a fost acum o săptămână?', s: { obiecte: CAL([10]), creta: ['10 − 7 = ?'], cretaY: 335 } },
  { c: 'C', poza: 'gandeste', t: 'Zece minus șapte fac trei. Acum o săptămână a fost trei martie, tot într-o miercuri!', s: { obiecte: CAL([3, 10]), creta: ['10 − 7 = 3'], cretaY: 335 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum numărăm zilele dintre două date. De pe cincisprezece martie până pe douăzeci martie, scădem: douăzeci minus cincisprezece fac cinci. Au trecut cinci zile.', s: { obiecte: CAL([15, 20]), creta: ['20 − 15 = 5 zile'], cretaY: 335 } },
  { c: 'B', q: { text: 'Pe 8 martie facem felicitări pentru mame. Azi este 2 martie. Peste câte zile vine 8 martie?', rostit: 'Pe opt martie facem felicitări pentru mame. Azi este doi martie. Peste câte zile vine opt martie?', var: [6, 8, 10], corect: 6, bine: 'Bravo! Opt minus doi fac șase. Peste șase zile vine opt martie.', rau: 'Scădem datele: opt minus doi fac șase. Pe calendar, numără pătrățelele de după doi, până la opt: sunt șase.' }, s: { obiecte: CAL([2, 8]), creta: ['8 − 2 = ?'], cretaY: 335 } },
  { c: 'B', poza: 'arata', t: 'Putem număra și în săptămâni. Două săptămâni înseamnă șapte plus șapte, adică paisprezece zile. Trei săptămâni înseamnă trei ori șapte, adică douăzeci și una de zile.', s: { obiecte: [], creta: ['2 săptămâni = 7 + 7 = 14 zile', '3 săptămâni = 3 × 7 = 21 de zile'], cretaY: 130 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: după duminică urmează iar luni. Dacă azi e sâmbătă, mâine e duminică, iar poimâine e luni.', s: { obiecte: cinci(['joi', 'vineri', 'sâmbătă', 'duminică', 'luni']), creta: [] } },
  { c: 'B', q: { text: 'Azi este marți. Ce zi a fost alaltăieri?', var: ['duminică', 'joi', 'luni'], corect: 'duminică', bine: 'Bravo! Ieri a fost luni, iar alaltăieri, duminică. Mergând înapoi, de la luni trecem la duminică.', rau: 'Alaltăieri înseamnă acum două zile, deci mergem înapoi: ieri a fost luni, alaltăieri a fost duminică. Joi ar fi poimâine.' }, s: { obiecte: cinci(['?', 'luni', 'marți', 'miercuri', 'joi']) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: fiecare lună are un sfârșit. După treizeci și unu martie nu vine treizeci și doi martie, ci întâi aprilie. Iar într-un an obișnuit, după douăzeci și opt februarie vine direct întâi martie.', s: { obiecte: SFARSIT, creta: [] } },
  { c: 'B', q: { text: 'Azi este 30 aprilie. Ce dată va fi mâine?', rostit: 'Azi este treizeci aprilie. Ce dată va fi mâine?', var: ['întâi mai', 'treizeci și unu aprilie', 'douăzeci și nouă aprilie'], corect: 'întâi mai', bine: 'Corect! Aprilie are doar treizeci de zile, deci după treizeci aprilie vine întâi mai.', rau: 'Aprilie are treizeci de zile, deci nu există treizeci și unu aprilie. Mâine va fi întâi mai.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: trei săptămâni par mult, dar au doar douăzeci și una de zile. O lună are cel puțin douăzeci și opt de zile, deci o lună întreagă durează mai mult.', s: { obiecte: [], creta: ['3 săptămâni = 21 de zile', 'o lună = cel puțin 28 de zile'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă. Clasa pleacă în excursie peste două săptămâni. Azi este patru martie. În ce dată pleacă?', s: { obiecte: CAL([4]), creta: ['4 + 14 = ?'], cretaY: 335 } },
  { c: 'B', q: { text: 'În ce zi din martie pleacă clasa în excursie?', rostit: 'Azi este patru martie, iar clasa pleacă peste două săptămâni. În ce zi din martie pleacă?', var: [18, 11, 6], corect: 18, bine: 'Bravo! Două săptămâni au paisprezece zile. Patru plus paisprezece fac optsprezece: pleacă pe optsprezece martie, tot într-o joi.', rau: 'Două săptămâni înseamnă paisprezece zile. Patru plus paisprezece fac optsprezece martie. Unsprezece ar fi peste o singură săptămână.' } },
  { c: 'B', q: { text: 'Bunicii stau la noi 2 zile întregi. Câte ore înseamnă asta?', rostit: 'Bunicii stau la noi două zile întregi. Câte ore înseamnă asta?', var: [48, 24, 14], corect: 48, bine: 'Corect! O zi are douăzeci și patru de ore. Douăzeci și patru plus douăzeci și patru fac patruzeci și opt de ore.', rau: 'Fiecare zi are douăzeci și patru de ore. Două zile: douăzeci și patru plus douăzeci și patru, adică patruzeci și opt de ore.' }, s: { obiecte: [{ k: 'ob', e: '🏡', x: 312, y: 110, m: 110 }], creta: ['o zi = 24 de ore', '24 + 24 = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot număra pe calendar câte zile mai sunt până la ziua mea!', s: { obiecte: [{ k: 'ob', e: '🎂', x: 312, y: 150, m: 130 }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ne arată calendarul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Calendarul', randuri: ['Alaltăieri, ieri, azi, mâine, poimâine.', 'O zi = 24 de ore. O săptămână = 7 zile.', '30 de zile: aprilie, iunie, septembrie, noiembrie.', 'Februarie: 28 sau 29 de zile. Celelalte: treizeci și una.', 'Un an = 12 luni = 365 sau 366 de zile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alaltăieri: acum două zile. Poimâine: peste două zile. O săptămână are șapte zile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Azi este miercuri. Ce zi a fost alaltăieri?', null, 'luni', ['vineri', 'marți']),
    b('Ce zi vine după duminică?', null, 'luni', ['sâmbătă', 'marți'], 'După ultima zi a săptămânii, o luăm de la capăt.'),
    b('Câte luni are un an?', null, 12, [10, 7], 'Numără lunile de la ianuarie până la decembrie.'),
    // mediu
    e('Azi este vineri. Ce zi va fi poimâine?', null, 'duminică', ['sâmbătă', 'luni']),
    e('Câte zile are luna noiembrie?', null, 30, [31, 28], 'Folosește trucul pumnului: noiembrie cade într-o adâncitură.'),
    e('Azi este 9 martie. În ce zi din martie a fost acum o săptămână?', 'Azi este nouă martie. În ce zi din martie a fost acum o săptămână?', 2, [16, 8], 'Acum o săptămână: scazi șapte zile.'),
    // de gândire
    e('Câte zile au 3 săptămâni?', 'Câte zile au trei săptămâni?', 21, [10, 30], 'Fiecare săptămână are șapte zile.'),
    e('Azi este 27 aprilie. Peste câte zile vine 1 mai?', 'Azi este douăzeci și șapte aprilie. Peste câte zile vine întâi mai?', 4, [5, 3], 'Aprilie are treizeci de zile. Numără zilele una câte una.'),
  ];
}
