// Matematică și explorarea mediului, clasa a II-a: Corpuri geometrice (cub, cuboid, sferă, cilindru, con) și desfășurarea cubului. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-corpuri', titlu: 'Corpurile geometrice', icon: '🧊', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: '2-matematica-corpuri', joc: '/games/matematica-aventurilor/', programa: ['2-matematica-corpuri-desfasurare'] };
export const CAPITOLE = ['Pornim', 'Corpurile', 'Desfășurarea', 'Regula'];

// desene simple în trei dimensiuni (SVG)
const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${corp}</svg>`)}`;
const C = {
  cub: svg('<polygon points="20,40 70,40 70,100 20,100" fill="#3b82f6"/><polygon points="20,40 45,18 95,18 70,40" fill="#93c5fd"/><polygon points="70,40 95,18 95,78 70,100" fill="#1d4ed8"/>'),
  sfera: svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="60" cy="60" r="48" fill="url(#g)"/>'),
  cilindru: svg('<rect x="28" y="22" width="64" height="76" fill="#16a34a"/><ellipse cx="60" cy="98" rx="32" ry="10" fill="#16a34a"/><ellipse cx="60" cy="22" rx="32" ry="10" fill="#86efac"/>'),
  cuboid: svg('<polygon points="10,50 80,50 80,100 10,100" fill="#a855f7"/><polygon points="10,50 35,30 105,30 80,50" fill="#d8b4fe"/><polygon points="80,50 105,30 105,80 80,100" fill="#7e22ce"/>'),
  desf: svg('<g fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"><rect x="40" y="4" width="28" height="28"/><rect x="12" y="32" width="28" height="28"/><rect x="40" y="32" width="28" height="28"/><rect x="68" y="32" width="28" height="28"/><rect x="40" y="60" width="28" height="28"/><rect x="40" y="88" width="28" height="28"/></g>'),
  con: svg('<polygon points="60,10 22,96 98,96" fill="#f59e0b"/><ellipse cx="60" cy="96" rx="38" ry="11" fill="#d97706"/>'),
};
const corp = (k, x = 170, y = 140, alt = {}) => ({ k, img: C[k], x, y, m: 150, ...alt });
const exemple = (lista) => lista.map(([k, e], i) => ({ k, e, x: 390 + i * 120, y: 140, m: 80 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Știi deja figurile plane, desenate pe hârtie. Azi cunoaștem corpurile: figuri pe care le poți ține în mână.' },
  { c: 'C', poza: 'gandeste', t: 'Adică lucruri adevărate, nu desene?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Acesta este cubul. Are șase fețe, toate pătrate. Un zar sau un cub de gheață sunt cuburi.', s: { obiecte: [corp('cub'), ...exemple([['zar', '🎲'], ['gheata', '🧊']])] } },
  { c: 'B', poza: 'arata', t: 'Acesta este cuboidul. Are tot șase fețe, dar fețele lui sunt dreptunghiuri. O cutie de pantofi sau o cărămidă sunt cuboizi.', s: { obiecte: [corp('cuboid'), ...exemple([['cutie', '📦'], ['caramida', '🧱']])] } },
  { c: 'B', poza: 'arata', t: 'Aceasta este sfera. Este rotundă peste tot și se rostogolește în orice direcție. Ca o minge sau ca Pământul.', s: { obiecte: [corp('sfera'), ...exemple([['minge', '⚽'], ['glob', '🌍']])] } },
  { c: 'B', poza: 'arata', t: 'Acesta este cilindrul. Are două fețe rotunde, sus și jos. Ca o cutie de conserve sau ca o lumânare.', s: { obiecte: [corp('cilindru'), ...exemple([['cutie', '🥫'], ['lumanare', '🕯️']])] } },
  { c: 'B', poza: 'arata', t: 'Și acesta este conul. Jos e rotund, iar sus se termină cu un vârf. Ca un con de înghețată sau ca un con de circulație.', s: { obiecte: [corp('con'), ...exemple([['ing', '🍦'], ['circ', '🚧']])] } },
  { c: 'B', q: { text: 'Ce corp are 6 fețe pătrate?', rostit: 'Ce corp are șase fețe pătrate?', var: ['cubul', 'sfera', 'conul'], corect: 'cubul', bine: 'Bravo! Cubul are șase fețe pătrate.', rau: 'Cubul, ca un zar, are șase fețe pătrate.' }, s: { obiecte: [corp('cub', 140, 140, { m: 120 }), corp('sfera', 312, 140, { m: 120 }), corp('con', 484, 140, { m: 120 })] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Cum faci un cub din hârtie?', s: { obiecte: [corp('cub', 312, 140)] } },
  { c: 'B', poza: 'arata', t: 'Desenăm desfășurarea lui: șase pătrate lipite, ca în desen. O decupăm, o îndoim pe linii și lipim marginile. Gata cubul!', s: { obiecte: [corp('desf', 200, 150, { m: 190 }), { k: 'sag', w: '→', x: 330, y: 150, m: 50 }, corp('cub', 460, 150, { m: 150 })] } },
  { c: 'B', q: { text: 'Din câte pătrate e făcută desfășurarea cubului?', rostit: 'Din câte pătrate este făcută desfășurarea cubului?', var: [4, 6, 8], corect: 6, bine: 'Bravo! Șase pătrate: câte unul pentru fiecare față a cubului.', rau: 'Cubul are șase fețe, deci desfășurarea are șase pătrate.' }, s: { obiecte: [corp('desf', 312, 150, { m: 200 })] } },
  { c: 'B', q: { text: 'Ce formă are mingea?', var: ['sferă', 'cub', 'cilindru'], corect: 'sferă', bine: 'Corect! Mingea este o sferă.', rau: 'Mingea este rotundă peste tot: este o sferă.' }, s: { obiecte: [{ k: 'm', e: '🏀', x: 312, y: 140, m: 140 }] } },
  { c: 'B', q: { text: 'Ce formă are rola de hârtie?', var: ['con', 'cilindru', 'cub'], corect: 'cilindru', bine: 'Perfect! Rola de hârtie este un cilindru.', rau: 'Rola are două fețe rotunde, sus și jos: este un cilindru.' }, s: { obiecte: [{ k: 'cs', e: '🧻', x: 312, y: 140, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și pălăria de vrăjitor e un con!', s: { obiecte: [{ k: 'vr', e: '🧙', x: 312, y: 140, m: 140 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte corpurile geometrice.', s: { obiecte: [], card: { titlu: '⭐ Corpurile geometrice', randuri: ['Cubul: 6 fețe pătrate. Cuboidul: 6 fețe dreptunghiuri.', 'Sfera: rotundă. Cilindrul și conul au fețe rotunde.', 'Desfășurarea cubului: 6 pătrate.'] } } },
  FINAL,
];

export function exercitii() {
  const V = ['cub', 'cuboid', 'sferă', 'cilindru', 'con'];
  const e = (emoji, ce, corect) => ({ q: `Ce corp este? ${emoji}`, rostit: `Ce corp geometric este ${ce}?`, var: [corect, ...V.filter((v) => v !== corect).slice(0, 2)], corect, ajutor: 'Cub: fețe pătrate. Cuboid: fețe dreptunghiuri. Sferă: rotundă. Cilindru: două fețe rotunde. Con: are vârf.' });
  return [
    e('🎲', 'zarul', 'cub'),
    e('🌍', 'globul', 'sferă'),
    e('🥫', 'cutia de conserve', 'cilindru'),
    e('🍦', 'cornetul de înghețată', 'con'),
    e('🧊', 'cubul de gheață', 'cub'),
    e('🎾', 'mingea de tenis', 'sferă'),
    e('📦', 'cutia de pantofi', 'cuboid'),
  ];
}
