// Matematică și explorarea mediului, clasa pregătitoare: Cubul, cuboidul și sfera (denumire). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-corpuri', titlu: 'Cubul, cuboidul și sfera', icon: '🎲', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-corpuri'] };
export const CAPITOLE = ['Pornim', 'Trei corpuri', 'Încearcă tu', 'Regula'];

const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${corp}</svg>`)}`;
const C = {
  cub: svg('<polygon points="20,40 70,40 70,100 20,100" fill="#3b82f6"/><polygon points="20,40 45,18 95,18 70,40" fill="#93c5fd"/><polygon points="70,40 95,18 95,78 70,100" fill="#1d4ed8"/>'),
  cuboid: svg('<polygon points="10,50 80,50 80,100 10,100" fill="#a855f7"/><polygon points="10,50 35,30 105,30 80,50" fill="#d8b4fe"/><polygon points="80,50 105,30 105,80 80,100" fill="#7e22ce"/>'),
  sfera: svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="60" cy="60" r="48" fill="url(#g)"/>'),
};
const corp = (k, x = 200, y = 150, alt = {}) => ({ k, img: C[k], x, y, m: 150, ...alt });
const exemple = (lista) => lista.map(([k, e], i) => ({ k, e, x: 400 + i * 120, y: 150, m: 90 }));
const nume = (w, x = 200) => ({ k: 'w', w, box: true, m: 30, x, y: 290 });
const TREI = [corp('cub', 110), nume('cub', 110), corp('cuboid', 312), { ...nume('cuboid', 312), k: 'w2' }, corp('sfera', 514), { ...nume('sferă', 514), k: 'w3' }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cunoaștem trei corpuri: cubul, cuboidul și sfera.' },
  { c: 'C', poza: 'gandeste', t: 'Corpuri? Ca la oameni?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu chiar! Corpurile sunt lucruri pe care le putem ține în mână. Acesta este cubul. Zarul are formă de cub.', s: { obiecte: [corp('cub'), nume('cub'), ...exemple([['zar', '🎲'], ['gheata', '🧊']])] } },
  { c: 'B', poza: 'arata', t: 'Acesta este cuboidul. Seamănă cu un cub lungit, ca o cutie sau o cărămidă.', s: { obiecte: [corp('cuboid'), nume('cuboid'), ...exemple([['cutie', '📦'], ['caramida', '🧱']])] } },
  { c: 'B', poza: 'arata', t: 'Și aceasta este sfera. Este rotundă peste tot, ca o minge.', s: { obiecte: [corp('sfera'), nume('sferă'), ...exemple([['minge', '⚽'], ['glob', '🌍']])] } },
  { c: 'B', q: { text: '⚽ Ce formă are mingea?', rostit: 'Ce formă are mingea?', var: ['sferă', 'cub', 'cuboid'], corect: 'sferă', bine: 'Bravo! Mingea este o sferă.', rau: 'Mingea e rotundă peste tot: este o sferă.' }, s: { obiecte: TREI } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Sfera se rostogolește! Și cubul?' },
  { c: 'B', poza: 'arata', t: 'Cubul și cuboidul nu se rostogolesc, ei alunecă. Dar îi putem pune unul peste altul, ca la construcții.' },
  { c: 'B', q: { text: '🎲 Ce formă are zarul?', rostit: 'Ce formă are zarul?', var: ['cub', 'sferă', 'cuboid'], corect: 'cub', bine: 'Corect! Zarul este un cub.', rau: 'Zarul este un cub.' }, s: { obiecte: [{ k: 'zar', e: '🎲', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: '📦 Ce formă are cutia de pantofi?', rostit: 'Ce formă are cutia de pantofi?', var: ['cuboid', 'cub', 'sferă'], corect: 'cuboid', bine: 'Perfect! Cutia de pantofi este un cuboid.', rau: 'Cutia de pantofi e lungă: este un cuboid.' }, s: { obiecte: [{ k: 'cutie', e: '📦', x: 312, y: 140, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele trei corpuri.', s: { obiecte: [], card: { titlu: '⭐ Corpurile', randuri: ['Cubul: zarul 🎲', 'Cuboidul: cutia 📦', 'Sfera: mingea ⚽'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, corect) => ({ q: `${emoji} ${cuv}: ce formă are?`, rostit: `Ce formă are ${cuv}?`, var: ['cub', 'cuboid', 'sferă'], corect, ajutor: 'Cubul: zarul. Cuboidul: cutia. Sfera: mingea.' });
  return [
    e('🎲', 'zarul', 'cub'),
    e('⚽', 'mingea', 'sferă'),
    e('📦', 'cutia', 'cuboid'),
    e('🌍', 'globul pământesc', 'sferă'),
    e('🧱', 'cărămida', 'cuboid'),
    e('🧊', 'cubul de gheață', 'cub'),
  ];
}
