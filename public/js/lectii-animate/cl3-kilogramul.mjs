// Matematică, clasa a III-a: Masa: balanța cu talere și greutăți (echilibru, aflăm masa adunând greutățile), cântarul, kilogramul și gramul, tona; alegem unitatea potrivită. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-kilogramul', titlu: 'Kilogramul, cântarul și balanța', icon: '⚖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-masa-kilogramul'] };
export const CAPITOLE = ['Pornim', 'Balanța', 'Cântarul', 'Unități mari și mici', 'Regula'];

// balanța (SVG 300 × 200); inclinare > 0: talerul din stânga coboară
const balanta = (t = 0) => {
  const L = 60 + t, R = 60 - t;
  const taler = (x, y) => `<line x1="${x}" y1="${y}" x2="${x - 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 40}" y2="${y + 50}" stroke="#e2e8f0" stroke-width="2"/><path d="M${x - 48} ${y + 50} Q${x} ${y + 72} ${x + 48} ${y + 50} Z" fill="#fbbf24" stroke="#fff" stroke-width="2"/>`;
  const s = `<polygon points="130,192 170,192 154,64 146,64" fill="#94a3b8"/><line x1="60" y1="${L}" x2="240" y2="${R}" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="60" r="8" fill="#f59e0b"/>${taler(60, L)}${taler(240, R)}`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">${s}</svg>`)}`;
};
// balanța pe tablă (scara 1,4, cu colțul din stânga sus în 102, 60); ce stă pe talere se așază deasupra lor
const BAL = (t = 0) => ({ k: 'bal', img: balanta(t), x: 312, y: 200, m: 420, h: 280 });
const peTaler = (stanga, t, lista) => {
  const xc = stanga ? 186 : 438, y = 60 + (110 + (stanga ? t : -t)) * 1.4;
  // fructele stau unul lângă altul; greutățile, una peste alta
  return lista.map(([k, e, w], i, a) => (e ? { k, e, m: 52, x: Math.round(xc + (i - (a.length - 1) / 2) * 50), y: Math.round(y - 26) } : { k, w, box: true, bg: '#cbd5e1', m: 18, x: xc, y: Math.round(y - 14 - i * 28) }));
};
const G = (k, w) => [k, null, w];
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cântărim! Folosim balanța cu greutăți și cântarul, apoi aflăm cât de grea este o tonă.' },
  { c: 'C', poza: 'gandeste', t: 'O tonă? Asta trebuie să fie foarte, foarte greu!', s: { obiecte: [{ k: 'el', e: '🐘', m: 130, x: 312, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Balanța are două talere. Când talerele stau la aceeași înălțime, spunem că balanța este în echilibru: pe ambele talere este aceeași masă.', s: { obiecte: [BAL(0), ...peTaler(true, 0, [['pepene', '🍉']]), ...peTaler(false, 0, [G('g1', '2 kg'), G('g2', '1 kg')])] } },
  { c: 'B', poza: 'arata', t: 'Pepenele stă în echilibru cu o greutate de două kilograme și una de un kilogram. Adunăm greutățile: pepenele are trei kilograme.', s: { creta: ['2 kg + 1 kg = 3 kg'], cretaY: 30 } },
  { c: 'B', q: { text: 'Punga de făină stă în echilibru cu 500 g, 200 g și 100 g. Ce masă are?', rostit: 'Punga de făină stă în echilibru cu trei greutăți: cinci sute de grame, două sute de grame și o sută de grame. Ce masă are punga?', var: ['800 g', '700 g', '900 g'], corect: '800 g', bine: 'Bravo! Cinci sute plus două sute plus o sută fac opt sute de grame.', rau: 'Adunăm greutățile: cinci sute plus două sute fac șapte sute, plus o sută fac opt sute de grame.' }, s: { obiecte: [BAL(0), ...peTaler(true, 0, [['faina', '🛍️']]), ...peTaler(false, 0, [G('g1', '500 g'), G('g2', '200 g'), G('g3', '100 g')])], creta: ['500 g + 200 g + 100 g = ?'] } },
  { c: 'B', poza: 'arata', t: 'Dacă un taler coboară, pe el este o masă mai mare. Talerul care urcă are o masă mai mică. Aici, ananasul este mai greu decât mărul.', s: { obiecte: [BAL(22), ...peTaler(true, 22, [['ananas', '🍍']]), ...peTaler(false, 22, [['mar', '🍎']])], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Ca la balansoarul din parc: cine e mai greu coboară!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cântarul ne arată direct masa, fără greutăți. Cântarul din bucătărie arată grame, cel din baie ne arată câte kilograme avem noi, iar cel din piață arată kilogramele de fructe.', s: { obiecte: [{ k: 'a', e: '🍎', m: 70, x: 130, y: 140 }, et('ca', '350 g', 130, 230, '#bbf7d0', 28), { k: 'b', e: '🧒', m: 70, x: 312, y: 140 }, et('cb', '30 kg', 312, 230, '#bbf7d0', 28), { k: 'c', e: '🍇', m: 70, x: 494, y: 140 }, et('cc', '2 kg', 494, 230, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Câte grame are un kilogram?', var: [1000, 100, 10], corect: 1000, bine: 'Corect! Un kilogram are o mie de grame. Kilo înseamnă o mie.', rau: 'Kilo înseamnă o mie, ca la kilometru: un kilogram are o mie de grame.' }, s: { obiecte: [], creta: ['1 kg = ? g'], cretaY: 150 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Gramul este unitatea pentru lucruri ușoare: o ciocolată, un plic cu drojdie. O jumătate de kilogram înseamnă cinci sute de grame.', s: { obiecte: [{ k: 'a', e: '🍫', m: 80, x: 200, y: 140, l: '100 g' }, { k: 'b', e: '🧈', m: 80, x: 424, y: 140, l: '200 g' }], creta: ['1 kg = 1000 g', '1/2 kg = 500 g'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru lucruri foarte grele avem unități mari. Chintalul are o sută de kilograme, iar tona are o mie de kilograme. Un elefant are câteva tone!', s: { obiecte: [{ k: 'el', e: '🐘', m: 90, x: 200, y: 140 }, { k: 'cam', e: '🚚', m: 90, x: 424, y: 140 }], creta: ['1 chintal = 100 kg', '!1 tonă = 1000 kg'], cretaY: 250 } },
  { c: 'B', q: { text: 'În ce unitate măsurăm masa unui camion?', var: ['tone', 'grame', 'centimetri'], corect: 'tone', bine: 'Bravo! Un camion e foarte greu, așa că îl cântărim în tone.', rau: 'Centimetrii măsoară lungimi, gramele sunt pentru lucruri ușoare. Un camion se cântărește în tone.' }, s: { obiecte: [{ k: 'cam', e: '🚚', m: 130, x: 312, y: 160 }], creta: [] } },
  { c: 'B', q: { text: 'În ce unitate măsurăm masa unei ciocolate?', var: ['grame', 'tone', 'litri'], corect: 'grame', bine: 'Corect! O ciocolată e ușoară: are, de obicei, o sută de grame.', rau: 'O ciocolată e ușoară, așa că o cântărim în grame. Litrii sunt pentru lichide.' }, s: { obiecte: [{ k: 'a', e: '🍫', m: 130, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce e mai greu: un kilogram de pene sau un kilogram de fier?', s: { obiecte: [{ k: 'pene', e: '🪶', m: 90, x: 200, y: 160 }, { k: 'fier', e: '🔩', m: 90, x: 424, y: 160 }] } },
  { c: 'B', poza: 'bucuros', t: 'Ha, o întrebare-capcană! Au aceeași masă, câte un kilogram. Penele ocupă mult mai mult loc, dar pe balanță ar sta în echilibru.', s: { obiecte: [BAL(0), ...peTaler(true, 0, [['pene', '🪶']]), ...peTaler(false, 0, [['fier', '🔩']]), et('e1', '1 kg', 186, 330, '#fde68a'), et('e2', '1 kg', 438, 330, '#fde68a')] } },
  { c: 'B', q: { text: 'Ai 3 pachete a câte 2 kg. Câte kilograme au împreună?', rostit: 'Ai trei pachete, fiecare de câte două kilograme. Câte kilograme au împreună?', var: ['6 kg', '5 kg', '8 kg'], corect: '6 kg', bine: 'Perfect! Trei ori două fac șase kilograme.', rau: 'Trei pachete a câte două kilograme: trei ori doi fac șase kilograme.' }, s: { obiecte: [{ k: 'p1', e: '📦', m: 80, x: 180, y: 160, l: '2 kg' }, { k: 'p2', e: '📦', m: 80, x: 312, y: 160, l: '2 kg' }, { k: 'p3', e: '📦', m: 80, x: 444, y: 160, l: '2 kg' }], creta: ['3 × 2 kg = ?'], cretaY: 270 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum măsurăm masa.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Masa', randuri: ['Balanța în echilibru: aceeași masă pe ambele talere.', 'Un kilogram = 1000 de grame.', 'O tonă = 1000 de kilograme.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: '1 kg = 1000 g; 1 tonă = 1000 kg. Talerul mai greu coboară.' });
  return [
    e('Câte grame are un kilogram?', null, 1000, [100, 500]),
    e('Câte kilograme are o tonă?', null, 1000, [100, 10]),
    e('O jumătate de kilogram înseamnă…', 'Câte grame are o jumătate de kilogram?', '500 g', ['50 g', '200 g']),
    e('Un sac stă în echilibru cu 2 kg, 2 kg și 1 kg. Ce masă are sacul?', 'Un sac stă în echilibru cu greutăți de două kilograme, două kilograme și un kilogram. Ce masă are sacul?', '5 kg', ['4 kg', '3 kg']),
    e('Pe balanță, talerul mai greu…', 'Ce face talerul mai greu al balanței?', 'coboară', ['urcă', 'stă pe loc']),
    e('Ce e mai greu: 1 kg de pene sau 1 kg de fier?', 'Ce este mai greu: un kilogram de pene sau un kilogram de fier?', 'la fel de grele', ['penele', 'fierul']),
  ];
}
