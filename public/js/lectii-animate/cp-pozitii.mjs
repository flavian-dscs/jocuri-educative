// Matematică și explorarea mediului, clasa pregătitoare: Sus, jos, stânga, dreapta, între. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-pozitii', titlu: 'Sus, jos, stânga, dreapta, între', icon: '🧭', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-sus-jos-stanga-dreapta', '0-matematica-pozitii-in-pe-sub'] };
export const CAPITOLE = ['Pornim', 'Sus și jos', 'Stânga și dreapta', 'Regula'];

const COPAC = [{ k: 'copac', e: '🌳', x: 312, y: 190, m: 200 }, { k: 'pasare', e: '🐦', x: 312, y: 58, m: 56 }, { k: 'arici', e: '🦔', x: 312, y: 335, m: 60 }];
const MASINI = [{ k: 'm1', e: '🚙', x: 150, y: 170, m: 100 }, { k: 'm2', e: '🚗', x: 312, y: 170, m: 100 }, { k: 'm3', e: '🚕', x: 474, y: 170, m: 100 }];
const ANIMALE = [{ k: 'pis', e: '🐱', x: 150, y: 170, m: 100 }, { k: 'min', e: '⚽', x: 312, y: 170, m: 80 }, { k: 'cai', e: '🐶', x: 474, y: 170, m: 100 }];
const eticheta = (k, w, x, y) => ({ k, w, x, y, m: 34, c: '#fff' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să spunem unde stau lucrurile: sus, jos, în stânga, în dreapta și între.' },
  { c: 'C', poza: 'gandeste', t: 'Unde stau? Adică pe raft sau sub masă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Uite copacul. Pasărea stă sus, în vârful copacului. Ariciul stă jos, lângă rădăcini.', s: { obiecte: [...COPAC, eticheta('sus', 'sus', 470, 58), eticheta('jos', 'jos', 470, 335)] } },
  { c: 'B', q: { text: 'Cine stă sus?', var: ['🐦', '🦔'], corect: '🐦', bine: 'Da! Pasărea stă sus.', rau: 'Uită-te în vârful copacului: acolo, sus, stă pasărea.' }, s: { obiecte: COPAC } },
  { c: 'C', poza: 'bucuros', t: 'Norii și soarele sunt sus, pe cer. Iarba este jos!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum uite trei mașini. Mașina albastră este în stânga. Taxiul galben este în dreapta.', s: { obiecte: [...MASINI, eticheta('st', 'stânga', 150, 270), eticheta('dr', 'dreapta', 474, 270)] } },
  { c: 'B', poza: 'arata', t: 'Mașina roșie este la mijloc, între celelalte două.', s: { obiecte: [...MASINI.map((o) => (o.k === 'm2' ? { ...o, lumina: true } : o)), eticheta('intre', 'între', 312, 270)] } },
  { c: 'B', q: { text: 'Ce mașină este în dreapta?', var: ['🚕', '🚙', '🚗'], corect: '🚕', bine: 'Corect! Taxiul este în dreapta.', rau: 'În dreapta, la capăt, este taxiul galben.' }, s: { obiecte: MASINI } },
  { c: 'B', q: { text: 'Ce este între pisică și câine?', var: ['⚽', '🐱', '🐶'], corect: '⚽', bine: 'Bravo! Mingea este între pisică și câine.', rau: 'La mijloc, între pisică și câine, este mingea.' }, s: { obiecte: ANIMALE } },
  { c: 'B', q: { text: 'Cine este în stânga?', var: ['🐱', '🐶', '⚽'], corect: '🐱', bine: 'Da! Pisica este în stânga.', rau: 'În stânga, la început, este pisica.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cuvintele care ne spun unde stau lucrurile.', s: { obiecte: [], card: { titlu: '⭐ Unde stă?', randuri: ['Sus și jos.', 'În stânga și în dreapta.', 'Între: la mijloc, între două lucruri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Privește cu atenție unde stă fiecare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🍎 🍌 🍐  La mijloc?', 'Ce fruct este la mijloc, între celelalte două?', '🍌', ['🍎', '🍐']),
    e('🐶 🐱 🐭  În stânga?', 'Ce animal este în stânga?', '🐶', ['🐱', '🐭']),
    e('🐶 🐱 🐭  În dreapta?', 'Ce animal este în dreapta?', '🐭', ['🐶', '🐱']),
    e('Sus, pe cer, zboară…', 'Ce zboară sus, pe cer?', '✈️', ['🐟', '🚗']),
    e('Jos, în apă, înoată…', 'Ce înoată jos, în apă?', '🐟', ['🦅', '🎈']),
    e('⭐ Stelele sunt…', 'Stelele sunt sus sau jos?', 'sus', ['jos']),
  ];
}
