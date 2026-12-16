// Matematică și explorarea mediului, clasa pregătitoare: Figurile geometrice. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-forme', titlu: 'Cercul, pătratul, triunghiul și dreptunghiul', icon: '🔷', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-figuri-plane'] };
export const CAPITOLE = ['Pornim', 'Figurile', 'Încearcă tu', 'Regula'];

// figurile desenate (SVG), pline de culoare, ca pe tablă
const svg = (corp, w = 100, h = 100) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const F = {
  cerc: svg('<circle cx="50" cy="50" r="44" fill="#ef4444" stroke="#fff" stroke-width="5"/>'),
  patrat: svg('<rect x="8" y="8" width="84" height="84" fill="#3b82f6" stroke="#fff" stroke-width="5"/>'),
  triunghi: svg('<polygon points="50,6 95,92 5,92" fill="#f59e0b" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>'),
  dreptunghi: svg('<rect x="6" y="20" width="148" height="70" fill="#22c55e" stroke="#fff" stroke-width="5"/>', 160, 110),
};
const figura = (k, x = 170, y = 150, alt = {}) => ({ k, img: F[k], x, y, m: k === 'dreptunghi' ? 150 : 130, ...alt });
const exemple = (lista) => lista.map(([k, e], i) => ({ k, e, x: 380 + i * 120, y: 150, m: 80 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi descoperim figurile: cercul, pătratul, triunghiul și dreptunghiul.' },
  { c: 'C', poza: 'gandeste', t: 'Figuri? Ca în cartea de colorat?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite cercul. Este rotund, ca o minge sau ca un ceas, și nu are niciun colț.', s: { obiecte: [figura('cerc'), ...exemple([['minge', '⚽'], ['ceas', '🕐']])] } },
  { c: 'B', poza: 'arata', t: 'Acesta este pătratul. Are patru laturi la fel de lungi și patru colțuri.', s: { obiecte: [figura('patrat'), ...exemple([['zar', '🎲'], ['fereastra', '🪟']])] } },
  { c: 'B', poza: 'arata', t: 'Triunghiul are trei laturi și trei colțuri. Seamănă cu o felie de pizza sau cu un cort.', s: { obiecte: [figura('triunghi'), ...exemple([['pizza', '🍕'], ['cort', '⛺']])] } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are patru colțuri, ca pătratul, dar două laturi sunt mai lungi. Ca o ușă sau ca o carte.', s: { obiecte: [figura('dreptunghi', 175), ...exemple([['usa', '🚪'], ['carte', '📕']])] } },
  { c: 'B', q: { text: 'Care figură nu are colțuri?', var: ['🔴', '🟦', '🔺'], corect: '🔴', bine: 'Bravo! Cercul nu are colțuri.', rau: 'Cercul este rotund: nu are niciun colț.' }, s: { obiecte: [figura('cerc', 140), figura('patrat', 312), figura('triunghi', 484)] } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Acum văd figuri peste tot! Roata bicicletei este un cerc!', s: { obiecte: [{ k: 'bici', e: '🚲', x: 312, y: 150, m: 150 }] } },
  { c: 'B', q: { text: 'Câte colțuri are triunghiul?', var: [2, 3, 4], corect: 3, bine: 'Corect! Triunghiul are trei colțuri.', rau: 'Numărăm colțurile triunghiului: unu, doi, trei.' }, s: { obiecte: [figura('triunghi', 312, 150, { lumina: true })] } },
  { c: 'B', q: { text: 'Ce formă are felia de pizza?', var: ['🔺', '🔴', '🟦'], corect: '🔺', bine: 'Da! Felia de pizza este un triunghi.', rau: 'Felia de pizza are trei colțuri: este un triunghi.' }, s: { obiecte: [{ k: 'pizza', e: '🍕', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Ce formă are ușa?', var: ['dreptunghi', 'cerc', 'triunghi'], corect: 'dreptunghi', bine: 'Perfect! Ușa este un dreptunghi: are patru colțuri și două laturi lungi.', rau: 'Ușa are patru colțuri și două laturi mai lungi: este un dreptunghi.' }, s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 150, m: 150 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte figurile și caută-le în jurul tău!', s: { obiecte: [], card: { titlu: '⭐ Figurile', randuri: ['Cercul: rotund, fără colțuri.', 'Triunghiul: 3 laturi, 3 colțuri.', 'Pătratul și dreptunghiul: 4 colțuri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără colțurile: cercul nu are, triunghiul are 3, pătratul și dreptunghiul au 4.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce formă are? ⚽', 'Ce formă are mingea?', '🔴', ['🔺', '🟦']),
    e('Ce formă are? ⛺', 'Ce formă are cortul?', '🔺', ['🔴', '🟦']),
    e('Ce formă are? 🕐', 'Ce formă are ceasul?', '🔴', ['🟦', '🔺']),
    e('Câte colțuri are? 🟦', 'Câte colțuri are pătratul?', 4, [3, 2]),
    e('Câte colțuri are? 🔴', 'Câte colțuri are cercul?', 0, [1, 4]),
    e('Câte colțuri are? 🔺', 'Câte colțuri are triunghiul?', 3, [4, 2]),
  ];
}
