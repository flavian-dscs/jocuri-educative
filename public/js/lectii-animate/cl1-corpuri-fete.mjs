// Matematică și explorarea mediului, clasa I: Cubul, cuboidul, cilindrul și sfera – fețele lor și ce figuri plane sunt (jocul cu ștampile). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-corpuri-fete', titlu: 'Corpurile și fețele lor', icon: '🥫', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-corpuri-fete'] };
export const CAPITOLE = ['Pornim', 'Cubul și cuboidul', 'Cilindrul și sfera', 'Ștampile', 'Regula'];

// corpurile desenate în trei dimensiuni (SVG) și figurile plane ale fețelor lor
const svg = (corp, w = 120, h = 120) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const C = {
  cub: svg('<polygon points="20,40 70,40 70,100 20,100" fill="#3b82f6"/><polygon points="20,40 45,18 95,18 70,40" fill="#93c5fd"/><polygon points="70,40 95,18 95,78 70,100" fill="#1d4ed8"/>'),
  cuboid: svg('<polygon points="10,50 80,50 80,100 10,100" fill="#a855f7"/><polygon points="10,50 35,30 105,30 80,50" fill="#d8b4fe"/><polygon points="80,50 105,30 105,80 80,100" fill="#7e22ce"/>'),
  cilindru: svg('<rect x="28" y="22" width="64" height="76" fill="#16a34a"/><ellipse cx="60" cy="98" rx="32" ry="10" fill="#16a34a"/><ellipse cx="60" cy="22" rx="32" ry="10" fill="#86efac"/>'),
  sfera: svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="60" cy="60" r="48" fill="url(#g)"/>'),
};
const F = {
  patrat: svg('<rect x="8" y="8" width="84" height="84" fill="#93c5fd" stroke="#fff" stroke-width="5"/>', 100, 100),
  dreptunghi: svg('<rect x="6" y="20" width="148" height="70" fill="#d8b4fe" stroke="#fff" stroke-width="5"/>', 160, 110),
  cerc: svg('<circle cx="50" cy="50" r="44" fill="#86efac" stroke="#fff" stroke-width="5"/>', 100, 100),
};
// urmele ștampilelor: aceleași figuri, ca vopsea pe foaie
const URMA = {
  patrat: svg('<rect x="10" y="10" width="80" height="80" fill="#2563eb"/>', 100, 100),
  cerc: svg('<circle cx="50" cy="50" r="42" fill="#16a34a"/>', 100, 100),
  dreptunghi: svg('<rect x="6" y="25" width="148" height="60" fill="#9333ea"/>', 160, 110),
};
const FOAIE = svg('<rect x="4" y="4" width="192" height="192" rx="8" fill="#ffffff" stroke="#e5e7eb" stroke-width="4"/>', 200, 200);

const corp = (k, x = 160, y = 160, m = 160, alt = {}) => ({ k, img: C[k], x, y, m, ...alt });
const fete = (forma, n) => Array.from({ length: n }, (_, i) => ({ k: `f${i}`, img: F[forma], m: forma === 'dreptunghi' ? 70 : 50, x: 390 + (i % 3) * 80, y: 110 + Math.floor(i / 3) * 70 }));
const nume = (w, y = 300) => ({ k: 'nume', w, box: true, m: 26, x: 470, y });
const exemple = (lista) => lista.map(([k, e], i) => ({ k, e, m: 64, x: 400 + i * 110, y: 260 }));
const foaie = (urme) => [{ k: 'foaie', img: FOAIE, m: 210, x: 470, y: 180 }, ...urme.map(([forma, x, y]) => ({ k: `u-${forma}`, img: URMA[forma], m: forma === 'dreptunghi' ? 90 : 60, x, y }))];
const VOPSEA = { k: 'vopsea', e: '🎨', m: 56, x: 300, y: 90 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm corpurile: cubul, cuboidul, cilindrul și sfera. Și aflăm ce figuri se ascund pe fețele lor.' },
  { c: 'C', poza: 'gandeste', t: 'Corpurile au fețe? Cu ochi și cu nas?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu chiar! Fața unui corp este o parte plată a lui. Pe o față, corpul poate sta liniștit pe masă. Uite cubul și fețele lui.', s: { obiecte: [corp('cub'), ...fete('patrat', 6), nume('fețe: pătrate')] } },
  { c: 'B', q: { text: 'Câte fețe are cubul?', var: [6, 4, 8], corect: 6, bine: 'Bravo! Sus, jos, în față, în spate, la stânga și la dreapta: șase fețe. Toate sunt pătrate.', rau: 'Numărăm: sus, jos, în față, în spate, la stânga și la dreapta. Șase fețe.' } },
  { c: 'B', poza: 'arata', t: 'Cuboidul are tot șase fețe, dar fețele lui sunt dreptunghiuri. Ca o cutie de pantofi sau ca o cărămidă.', s: { obiecte: [corp('cuboid'), ...fete('dreptunghi', 6), nume('fețe: dreptunghiuri')] } },
  { c: 'B', q: { text: '📦 Ce figuri sunt fețele cutiei de pantofi?', rostit: 'Ce figuri sunt fețele unei cutii de pantofi?', var: ['dreptunghiuri', 'cercuri', 'triunghiuri'], corect: 'dreptunghiuri', bine: 'Corect! Cutia de pantofi este un cuboid, iar fețele ei sunt dreptunghiuri.', rau: 'Cutia de pantofi este un cuboid. Fețele ei au patru colțuri și sunt mai lungi: sunt dreptunghiuri.' }, s: { obiecte: [{ k: 'cutie', e: '📦', m: 150, x: 312, y: 160 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acesta este cilindrul. Are două fețe plate, sus și jos, și amândouă sunt cercuri. Ca o conservă sau ca o tobă.', s: { obiecte: [corp('cilindru'), ...fete('cerc', 2), ...exemple([['conserva', '🥫'], ['toba', '🥁']])] } },
  { c: 'B', poza: 'arata', t: 'Între cele două cercuri, cilindrul este rotunjit. De aceea, dacă îl culcăm pe o parte, se rostogolește.' },
  { c: 'B', q: { text: 'Ce figuri sunt fețele cilindrului?', var: ['cercuri', 'pătrate', 'triunghiuri'], corect: 'cercuri', bine: 'Bravo! Cilindrul are două fețe plate și amândouă sunt cercuri.', rau: 'Privește sus și jos la cilindru: fețele lui plate sunt rotunde. Sunt cercuri.' } },
  { c: 'B', poza: 'arata', t: 'Sfera este rotundă peste tot. Nu are nicio față plată, de aceea se rostogolește în orice direcție. Ca o minge sau ca o portocală.', s: { obiecte: [corp('sfera'), ...exemple([['minge', '⚽'], ['portocala', '🍊']])] } },
  { c: 'B', q: { text: 'Care corp nu are nicio față plată?', var: ['sfera', 'cubul', 'cilindrul'], corect: 'sfera', bine: 'Corect! Sfera e rotundă peste tot, fără nicio față plată.', rau: 'Cubul și cilindrul au fețe plate. Sfera e rotundă peste tot: ea nu are nicio față plată.' }, s: { obiecte: [corp('cub', 90, 160, 110), corp('cuboid', 238, 160, 110), corp('cilindru', 386, 160, 110), corp('sfera', 534, 160, 110)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un joc cu ștampile! Înmuiem o față a corpului în vopsea și o apăsăm pe o foaie. Ce urmă rămâne?', s: { obiecte: [corp('cub', 140, 200), VOPSEA, ...foaie([])] } },
  { c: 'B', q: { text: 'Ce urmă lasă cubul?', rostit: 'Apăsăm pe foaie o față a cubului. Ce urmă rămâne?', var: ['un pătrat', 'un cerc', 'un triunghi'], corect: 'un pătrat', bine: 'Bravo! Fețele cubului sunt pătrate, deci urma este un pătrat.', rau: 'Fața cubului este un pătrat, deci pe foaie rămâne un pătrat.' } },
  { c: 'B', q: { text: 'Ce urmă lasă cilindrul?', rostit: 'Acum apăsăm pe foaie fața de jos a cilindrului. Ce urmă rămâne?', var: ['un cerc', 'un pătrat', 'un dreptunghi'], corect: 'un cerc', bine: 'Corect! Fețele cilindrului sunt cercuri, deci urma este un cerc.', rau: 'Fața de jos a cilindrului este rotundă: urma este un cerc.' }, s: { obiecte: [corp('cilindru', 140, 200), VOPSEA, ...foaie([['patrat', 425, 130]])] } },
  { c: 'C', poza: 'bucuros', t: 'Iar cuboidul lasă un dreptunghi!', s: { obiecte: [corp('cuboid', 140, 200), VOPSEA, ...foaie([['patrat', 425, 130], ['cerc', 515, 130], ['dreptunghi', 470, 230]])] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte corpurile și fețele lor.', s: { obiecte: [], card: { titlu: '⭐ Corpurile și fețele lor', randuri: ['Cubul: 6 fețe, toate pătrate.', 'Cuboidul: 6 fețe, dreptunghiuri.', 'Cilindrul: 2 fețe, cercuri. Sfera: nicio față plată.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cubul: 6 fețe pătrate. Cuboidul: 6 fețe dreptunghiuri. Cilindrul: 2 fețe cercuri. Sfera: nicio față plată.' });
  return [
    e('🎲 Ce figuri sunt fețele zarului?', 'Ce figuri sunt fețele zarului?', 'pătrate', ['cercuri', 'triunghiuri']),
    e('🥫 Ce corp este conserva?', 'Ce corp are forma unei conserve?', 'cilindru', ['cub', 'sferă']),
    e('⚽ Câte fețe plate are mingea?', 'Câte fețe plate are mingea?', 0, [1, 6]),
    e('📦 Câte fețe are cutia de pantofi?', 'Câte fețe are o cutie de pantofi?', 6, [4, 8]),
    e('🥁 Câte fețe plate are toba?', 'Toba are forma unui cilindru. Câte fețe plate are?', 2, [1, 3]),
    e('Ce corp se rostogolește în orice direcție?', null, 'sfera', ['cubul', 'cilindrul']),
  ];
}
