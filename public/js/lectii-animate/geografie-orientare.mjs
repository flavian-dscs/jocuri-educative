// Geografie, clasa a IV-a: Orientarea. Punctele cardinale. Profesor: Globi.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'geografie-orientare', titlu: 'Orizontul și punctele cardinale', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: '4-geografie-orientare', joc: '/games/tari-orase/', programa: ['4-geografie-orizontul-punctele-cardinale'] };
export const CAPITOLE = ['Pornim', 'Orizontul și Soarele', 'Pe hartă', 'Regula'];

// peisaj: cerul, câmpia și linia orizontului
const ORIZONT = { k: 'oriz', img: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 160"><rect width="300" height="90" fill="#bae6fd"/><rect y="90" width="300" height="70" fill="#86efac"/><circle cx="240" cy="40" r="16" fill="#facc15"/><path d="M20 90 L60 62 L95 90 Z" fill="#64748b"/><line x1="0" y1="90" x2="300" y2="90" stroke="#dc2626" stroke-width="4" stroke-dasharray="10 6"/></svg>')}`, x: 312, y: 170, m: 420 };

// roza vânturilor, în centrul tablei
const RV = [
  { k: 'busola', e: '🧭', x: 312, y: 200, m: 90 },
  { k: 'N', w: 'N', x: 312, y: 60, m: 50, l: 'Nord' },
  { k: 'S', w: 'S', x: 312, y: 345, m: 50, l: 'Sud' },
  { k: 'E', w: 'E', x: 470, y: 200, m: 50, l: 'Est' },
  { k: 'V', w: 'V', x: 154, y: 200, m: 50, l: 'Vest' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi, exploratorul. Azi învățăm să ne orientăm, ca adevărații călători!' },
  { c: 'C', poza: 'gandeste', t: 'Adică să știu încotro merg și să nu mă rătăcesc?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, privește în jur. Tot ce cuprindem cu privirea, de jur împrejurul nostru, se numește orizont.', s: { obiecte: [ORIZONT] } },
  { c: 'B', poza: 'arata', t: 'Departe, pare că cerul atinge pământul. Acea linie se numește linia orizontului. Oricât am merge, ea se mută odată cu noi.', s: { obiecte: [{ ...ORIZONT, lumina: true }, { k: 'lo', w: 'linia orizontului', box: true, bg: '#fecaca', m: 24, x: 312, y: 330 }] } },
  { c: 'B', q: { text: 'Cum se numește linia unde pare că cerul atinge pământul?', rostit: 'Cum se numește linia unde pare că cerul atinge pământul?', var: ['linia orizontului', 'ecuatorul', 'granița'], corect: 'linia orizontului', bine: 'Corect! Este linia orizontului.', rau: 'Linia unde pare că cerul atinge pământul este linia orizontului.' }, s: { obiecte: [ORIZONT] } },
  { c: 'B', poza: 'arata', t: 'Ca să ne orientăm în orizont, folosim punctele cardinale. Sunt patru: Nord, Sud, Est și Vest.', s: { obiecte: RV } },
  { c: 'B', poza: 'arata', t: 'Soarele ne ajută: dimineața răsare la Est, iar seara apune la Vest.', s: { obiecte: [...cu(RV, ['E', 'V'], { lumina: true }), { k: 'rasare', e: '🌅', x: 570, y: 200, m: 60 }, { k: 'apune', e: '🌇', x: 60, y: 200, m: 60 }] } },
  { c: 'B', q: { text: 'Unde răsare Soarele?', var: ['la Est', 'la Vest', 'la Nord'], corect: 'la Est', bine: 'Corect! Soarele răsare la Est.', rau: 'Dimineața, Soarele răsare la Est.' }, s: { obiecte: RV } },
  { c: 'B', poza: 'arata', t: 'La amiază, când Soarele e cel mai sus, umbra noastră arată spre Nord.', s: { obiecte: cu(RV, 'N', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iar busola ne arată mereu Nordul: acul ei se întoarce singur spre Nord.', s: { obiecte: cu(RV, ['busola', 'N'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce instrument ne arată Nordul?', var: ['busola', 'ceasul', 'rigla'], corect: 'busola', bine: 'Bravo! Busola arată mereu Nordul.', rau: 'Busola este instrumentul care arată Nordul.' }, s: { obiecte: RV } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe hartă, Nordul este mereu sus, Sudul jos, Estul în dreapta și Vestul în stânga.', s: { obiecte: [...RV.slice(1), { k: 'harta', e: '🗺️', x: 312, y: 200, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Deci pe hartă, sus e Nord și jos e Sud!' },
  { c: 'B', q: { text: 'Pe hartă, ce punct cardinal este în dreapta?', var: ['Est', 'Vest', 'Sud'], corect: 'Est', bine: 'Perfect! În dreapta este Estul.', rau: 'Pe hartă, Estul este în dreapta, iar Vestul în stânga.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte orizontul și punctele cardinale, și nu te vei rătăci niciodată!', s: { obiecte: [], card: { titlu: '⭐ Punctele cardinale', randuri: ['Nord (N) – sus pe hartă, Sud (S) – jos', 'Est (E) – dreapta, Vest (V) – stânga', 'Soarele răsare la Est și apune la Vest'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pe hartă: N sus, S jos, E dreapta, V stânga. Soarele răsare la Est.' });
  return [
    e('Soarele apune la...', 'Vest', ['Est', 'Nord']),
    e('Câte puncte cardinale sunt?', '4', ['2', '8']),
    e('Pe hartă, sus este...', 'Nord', ['Sud', 'Est']),
    e('Pe hartă, în stânga este...', 'Vest', ['Est', 'Nord']),
    e('Acul busolei arată spre...', 'Nord', ['Sud', 'Vest']),
    e('Soarele răsare la...', 'Est', ['Vest', 'Sud']),
  ];
}
