// Matematică și explorarea mediului, clasa pregătitoare: Unde este? În, pe, deasupra, dedesubt, lângă, în fața, în spatele. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-unde-este', titlu: 'Unde este? În, pe, deasupra, dedesubt', icon: '📦', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-pozitii-in-pe-sub'] };
export const CAPITOLE = ['Pornim', 'În și pe', 'Deasupra, dedesubt, lângă', 'În față, în spate', 'Regula'];

// un obiect desenat prima dată mai târziu stă în fața celor de dinainte (de aceea coșul pisicii are altă cheie)
const COS = { k: 'cos', e: '🧺', x: 312, y: 190, m: 170 };
const CUTIE = { k: 'cutie', e: '📦', x: 312, y: 210, m: 160 };
const COPAC = { k: 'copac', e: '🌳', x: 312, y: 170, m: 200 };
const CASA = { k: 'casa', e: '🏠', x: 312, y: 170, m: 190 };
const eticheta = (w) => ({ k: 'w', w, box: true, m: 30, x: 312, y: 360 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm cum spunem unde stau lucrurile.' },
  { c: 'C', poza: 'gandeste', t: 'Cum le spun prietenilor unde e mingea mea?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite: mingea este în coș. E înăuntru.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 150, m: 80 }, COS, eticheta('în coș')] } },
  { c: 'B', poza: 'arata', t: 'Acum mingea este pe cutie. Stă sus, sprijinită de cutie.', s: { obiecte: [CUTIE, { k: 'minge', e: '⚽', x: 312, y: 85, m: 80 }, eticheta('pe cutie')] } },
  { c: 'B', q: { text: 'Unde este pisica?', var: ['în coș', 'pe coș'], corect: 'în coș', bine: 'Bravo! Pisica stă în coș.', rau: 'Pisica e înăuntru: în coș.' }, s: { obiecte: [{ k: 'pis', e: '🐱', x: 312, y: 140, m: 90 }, { ...COS, k: 'cos2' }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasărea zboară deasupra copacului. E mai sus și nu îl atinge.', s: { obiecte: [{ ...COPAC, y: 210 }, { k: 'pas', e: '🐦', x: 312, y: 45, m: 70 }, eticheta('deasupra')] } },
  { c: 'B', poza: 'arata', t: 'Ariciul stă dedesubt, sub crengile copacului.', s: { obiecte: [{ ...COPAC, y: 150 }, { k: 'ar', e: '🦔', x: 312, y: 280, m: 70 }, eticheta('dedesubt')] } },
  { c: 'B', poza: 'arata', t: 'Câinele stă lângă casă: foarte aproape de ea.', s: { obiecte: [{ ...CASA, x: 260 }, { k: 'cin', e: '🐶', x: 450, y: 220, m: 90 }, eticheta('lângă')] } },
  { c: 'B', q: { text: 'Unde zboară avionul?', var: ['deasupra casei', 'dedesubtul casei', 'în casă'], corect: 'deasupra casei', bine: 'Corect! Avionul zboară sus, deasupra casei.', rau: 'Avionul e sus, mai sus decât casa: deasupra casei.' }, s: { obiecte: [{ ...CASA, y: 230 }, { k: 'av', e: '✈️', x: 312, y: 50, m: 80 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mașina este în fața casei. O vedem întreagă, iar ea acoperă puțin casa.', s: { obiecte: [CASA, { k: 'mas', e: '🚗', x: 312, y: 250, m: 120 }, eticheta('în fața casei')] } },
  { c: 'B', poza: 'arata', t: 'Copacul este în spatele casei. Îl vedem doar pe jumătate, pentru că îl ascunde casa.', s: { obiecte: [{ ...COPAC, x: 380, y: 110, m: 170 }, CASA, eticheta('în spatele casei')] } },
  { c: 'B', q: { text: 'Unde este copacul?', var: ['în spatele casei', 'în fața casei'], corect: 'în spatele casei', bine: 'Perfect! Casa îl ascunde: copacul e în spatele ei.', rau: 'Copacul e ascuns de casă: e în spatele casei.' }, s: { obiecte: [{ ...COPAC, x: 240, y: 110, m: 170 }, CASA] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cuvintele care ne spun unde stau lucrurile.', s: { obiecte: [], card: { titlu: '⭐ Unde este?', randuri: ['în coș · pe cutie', 'deasupra · dedesubt · lângă', 'în fața casei · în spatele casei'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În = înăuntru. Pe = sus, sprijinit. Deasupra = mai sus. Dedesubt = mai jos. Lângă = aproape.' });
  return [
    e('🐦 sus, 🌳 jos: pasărea e … copacului', 'Pasărea zboară sus, copacul e jos. Unde e pasărea?', 'deasupra', ['dedesubt', 'în']),
    e('⚽ înăuntrul 🧺: mingea e … coș', 'Mingea este înăuntrul coșului. Unde e mingea?', 'în', ['pe', 'lângă']),
    e('🐶 aproape de 🏠: câinele e … casă', 'Câinele stă foarte aproape de casă. Unde e câinele?', 'lângă', ['în', 'deasupra']),
    e('👟 Pantofii stau sub pat. Ei sunt…', 'Pantofii stau sub pat. Unde sunt ei?', 'dedesubtul patului', ['deasupra patului', 'pe pat']),
    e('📚 Cartea stă sus, pe masă. Ea este…', 'Cartea stă pe masă. Unde este ea?', 'pe masă', ['sub masă', 'în masă']),
  ];
}
