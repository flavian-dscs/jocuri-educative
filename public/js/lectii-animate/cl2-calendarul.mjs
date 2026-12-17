// Matematică și explorarea mediului, clasa a II-a: Calendarul; alaltăieri, ieri, azi, mâine, poimâine; săptămâna (7 zile), lunile (28–31 de zile), anul (12 luni, 365 sau 366 de zile). Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-calendarul', titlu: 'Calendarul: de alaltăieri până poimâine', icon: '📅', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-calendarul'] };
export const CAPITOLE = ['Pornim', 'Cinci zile', 'Săptămâna', 'Luna și anul', 'Regula'];

// cinci zile la rând: cuvântul în stânga, ziua săptămânii în dreapta; „azi” e pe galben
const CUV = ['alaltăieri', 'ieri', 'azi', 'mâine', 'poimâine'];
const cinci = (zile) => CUV.flatMap((w, i) => [
  { k: `c${i}`, w, box: true, m: 22, x: 210, y: 60 + i * 68, bg: i === 2 ? '#fde68a' : '#e0f2fe' },
  { k: `z${i}`, w: zile[i], box: true, m: 22, x: 430, y: 60 + i * 68, bg: i === 2 ? '#fde68a' : '#ffffff' },
]);
const MIERCURI = cinci(['luni', 'marți', 'miercuri', 'joi', 'vineri']);

// o pagină de calendar (SVG) cu 31 de zile, care începe într-o zi de luni; „cercuri” = zilele încercuite
const calendar = (cercuri = []) => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250"><rect x="2" y="2" width="296" height="246" rx="10" fill="#fff" stroke="#334155" stroke-width="3"/><rect x="2" y="2" width="296" height="38" rx="10" fill="#22c55e"/>';
  s += '<text x="150" y="30" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fff">MAI</text>';
  ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach((z, i) => (s += `<text x="${30 + i * 40}" y="62" font-size="15" font-family="Arial" font-weight="700" text-anchor="middle" fill="${i >= 5 ? '#dc2626' : '#475569'}">${z}</text>`));
  for (let d = 1; d <= 31; d++) {
    const i = (d - 1) % 7, r = Math.floor((d - 1) / 7), x = 30 + i * 40, y = 92 + r * 34;
    if (cercuri.includes(d)) s += `<circle cx="${x}" cy="${y - 6}" r="15" fill="none" stroke="#2563eb" stroke-width="3"/>`;
    s += `<text x="${x}" y="${y}" font-size="17" font-family="Arial" font-weight="700" text-anchor="middle" fill="${i >= 5 ? '#dc2626' : '#1e293b'}">${d}</text>`;
  }
  return `data:image/svg+xml,${encodeURIComponent(s + '</svg>')}`;
};
const CAL = (cercuri) => [{ k: 'cal', img: calendar(cercuri), x: 312, y: 175, m: 340, h: 283 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi călătorim prin timp cu calendarul: înapoi, spre alaltăieri, și înainte, spre poimâine.' },
  { c: 'C', poza: 'gandeste', t: 'Ieri, azi și mâine le știu. Dar alaltăieri cât de departe e?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alaltăieri este ziua dinainte de ieri, adică acum două zile. Dacă azi este miercuri, ieri a fost marți, iar alaltăieri a fost luni.', s: { obiecte: cu(MIERCURI, ['c0', 'z0', 'c1', 'z1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poimâine este ziua de după mâine, adică peste două zile. Mâine va fi joi, iar poimâine va fi vineri.', s: { obiecte: cu(MIERCURI, ['c3', 'z3', 'c4', 'z4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Azi este vineri. Ce zi a fost alaltăieri?', var: ['miercuri', 'joi', 'duminică'], corect: 'miercuri', bine: 'Bravo! Ieri a fost joi, iar alaltăieri a fost miercuri.', rau: 'Mergem înapoi două zile: ieri a fost joi, alaltăieri a fost miercuri.' }, s: { obiecte: cinci(['?', 'joi', 'vineri', 'sâmbătă', 'duminică']) } },
  { c: 'B', q: { text: 'Azi este sâmbătă. Ce zi va fi poimâine?', var: ['luni', 'duminică', 'marți'], corect: 'luni', bine: 'Corect! Mâine va fi duminică, iar poimâine va fi luni.', rau: 'Mergem înainte două zile: mâine e duminică, poimâine e luni.' }, s: { obiecte: cinci(['joi', 'vineri', 'sâmbătă', 'duminică', '?']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O săptămână are șapte zile. Pe calendar, fiecare rând este o săptămână. După duminică, o luăm de la capăt, cu luni.', s: { obiecte: CAL([]), creta: ['1 săptămână = 7 zile'], cretaY: 370 } },
  { c: 'B', poza: 'arata', t: 'Aceeași zi a săptămânii revine din șapte în șapte zile. Ziua de trei mai este într-o miercuri. Peste o săptămână, tot miercuri, va fi zece mai: trei plus șapte fac zece.', s: { obiecte: CAL([3, 10]), creta: ['3 + 7 = 10'] } },
  { c: 'B', q: { text: 'Azi este 12 mai. Ce dată va fi peste o săptămână?', rostit: 'Azi este doisprezece mai. Ce dată va fi peste o săptămână?', var: [19, 13, 20], corect: 19, bine: 'Bravo! Doisprezece plus șapte fac nouăsprezece: nouăsprezece mai.', rau: 'O săptămână are șapte zile. Doisprezece plus șapte fac nouăsprezece.' }, s: { obiecte: CAL([12]), creta: ['12 + 7 = ?'] } },
  { c: 'B', q: { text: 'Câte zile au două săptămâni?', var: [14, 7, 12], corect: 14, bine: 'Corect! Șapte plus șapte fac paisprezece zile.', rau: 'Fiecare săptămână are șapte zile. Șapte plus șapte fac paisprezece.' }, s: { obiecte: CAL([]), creta: ['7 + 7 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lunile au treizeci sau treizeci și una de zile. Doar februarie e mai scurtă: are douăzeci și opt de zile, iar o dată la patru ani are douăzeci și nouă.', s: { obiecte: [], creta: ['31 de zile: ianuarie, martie, mai, iulie,', 'august, octombrie, decembrie', '30 de zile: aprilie, iunie,', 'septembrie, noiembrie', 'februarie: 28 sau 29 de zile'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Un truc: strânge pumnul și numără lunile pe oscioare și pe adânciturile dintre ele. Lunile de pe oscioare au treizeci și una de zile. După iulie, o iei de la capăt: august e tot pe un oscior.', s: { obiecte: [{ k: 'pumn', e: '✊', x: 312, y: 170, m: 150 }], creta: [] } },
  { c: 'B', q: { text: 'Câte zile are luna aprilie?', var: [30, 31, 28], corect: 30, bine: 'Bravo! Aprilie are treizeci de zile.', rau: 'Aprilie cade într-o adâncitură a pumnului: are treizeci de zile.' } },
  { c: 'B', poza: 'arata', t: 'Douăsprezece luni fac un an. Un an are trei sute șaizeci și cinci de zile. O dată la patru ani, când februarie are douăzeci și nouă de zile, anul are trei sute șaizeci și șase.', s: { obiecte: [], creta: ['1 an = 12 luni', '1 an = 365 sau 366 de zile', '1 săptămână = 7 zile'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ce durează mai mult: trei săptămâni sau o lună?', var: ['o lună', 'trei săptămâni'], corect: 'o lună', bine: 'Corect! Trei săptămâni au douăzeci și una de zile, iar o lună are cel puțin douăzeci și opt.', rau: 'Trei săptămâni au doar douăzeci și una de zile. O lună are cel puțin douăzeci și opt de zile, deci durează mai mult.' } },
  { c: 'C', poza: 'bucuros', t: 'Ziua mea de naștere e poimâine! Mai dorm doar de două ori.', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ne arată calendarul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Calendarul', randuri: ['Alaltăieri, ieri, azi, mâine, poimâine.', 'O săptămână are 7 zile.', 'Un an are 12 luni și 365 sau 366 de zile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Alaltăieri: acum două zile. Poimâine: peste două zile. O săptămână are șapte zile.' });
  return [
    e('Azi este marți. Ce zi a fost ieri?', null, 'luni', ['miercuri', 'duminică']),
    e('Azi este joi. Ce zi va fi poimâine?', null, 'sâmbătă', ['vineri', 'duminică']),
    e('Azi este luni. Ce zi a fost alaltăieri?', null, 'sâmbătă', ['duminică', 'miercuri']),
    e('Câte zile are o săptămână?', null, 7, [5, 12]),
    e('Azi este 5 mai. Ce dată va fi peste o săptămână?', 'Azi este cinci mai. Ce dată va fi peste o săptămână?', 12, [6, 10]),
    e('Câte zile are luna iulie?', null, 31, [30, 28]),
  ];
}
