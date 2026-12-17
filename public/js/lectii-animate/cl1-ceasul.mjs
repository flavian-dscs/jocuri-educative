// Matematică și explorarea mediului, clasa I: Ceasul (ora fixă și jumătatea de oră). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-ceasul', titlu: 'Ceasul: ora fixă și jumătate', icon: '🕒', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: '1-matematica-masurari-1', joc: '/games/matematica-aventurilor/', programa: ['1-matematica-ceasul-ora-fixa', '1-matematica-ceasul-jumatate'] };
export const CAPITOLE = ['Pornim', 'Ora fixă', 'Și jumătate', 'Regula'];

// un ceas desenat (SVG): limba mică (orele) roșie și scurtă, limba mare (minutele) albastră și lungă
const ceas = (ora, min = 0) => {
  const a = ((ora % 12) + min / 60) * 30 * (Math.PI / 180), b = min * 6 * (Math.PI / 180);
  const cifre = Array.from({ length: 12 }, (_, i) => { const u = (i + 1) * 30 * (Math.PI / 180); return `<text x="${100 + 72 * Math.sin(u)}" y="${107 - 72 * Math.cos(u)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i + 1}</text>`; }).join('');
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#f59e0b" stroke-width="8"/>${cifre}<line x1="100" y1="100" x2="${100 + 70 * Math.sin(b)}" y2="${100 - 70 * Math.cos(b)}" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="100" y1="100" x2="${100 + 45 * Math.sin(a)}" y2="${100 - 45 * Math.cos(a)}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#1e293b"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const pe = (ora, min = 0, x = 312, alt = {}) => ({ k: `c${x}`, img: ceas(ora, min), x, y: 165, m: 230, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să citim ceasul, ca să știm când e ora de școală și ora de joacă.' },
  { c: 'C', poza: 'gandeste', t: 'Ceasul are două limbi. De ce?', s: { obiecte: [pe(3)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Limba mică și roșie arată ora. Limba mare și albastră arată minutele.', s: { obiecte: [pe(3), { k: 'l1', w: 'mică: ora', box: true, bg: '#fecaca', m: 22, x: 90, y: 330 }, { k: 'l2', w: 'mare: minutele', box: true, bg: '#bfdbfe', m: 22, x: 520, y: 330 }] } },
  { c: 'B', poza: 'arata', t: 'Când limba mare stă sus, la doisprezece, avem o oră fixă. Limba mică arată spre trei, deci este ora trei.', s: { obiecte: [pe(3)], creta: ['ora 3'], cretaY: 340 } },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['ora 7', 'ora 12', 'ora 6'], corect: 'ora 7', bine: 'Bravo! Limba mare e la doisprezece, limba mică la șapte: ora șapte.', rau: 'Limba mică, cea roșie, arată spre șapte: este ora șapte.' }, s: { obiecte: [pe(7)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'La ora șapte mă trezesc și iau micul dejun!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum limba mare a coborât jos, la șase. A făcut o jumătate de tur, deci a trecut o jumătate de oră.', s: { obiecte: [pe(8, 30)], creta: ['8 și jumătate'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Limba mică a trecut de opt și merge spre nouă. Spunem: ora opt și jumătate.' },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['4 și jumătate', 'ora 6', 'ora 4'], corect: '4 și jumătate', bine: 'Corect! Este patru și jumătate.', rau: 'Limba mare e jos, la șase: jumătate. Limba mică a trecut de patru: patru și jumătate.' }, s: { obiecte: [pe(4, 30)], creta: [] } },
  { c: 'B', q: { text: 'Care ceas arată ora 2?', rostit: 'Care ceas arată ora două?', var: ['primul', 'al doilea'], corect: 'al doilea', bine: 'Perfect! Al doilea ceas arată ora două fixă.', rau: 'La ora fixă, limba mare stă sus, la doisprezece. Este al doilea ceas.' }, s: { obiecte: [pe(2, 30, 170, { m: 190 }), pe(2, 0, 454, { m: 190 }), { k: 'n1', w: 'primul', box: true, m: 22, x: 170, y: 330 }, { k: 'n2', w: 'al doilea', box: true, m: 22, x: 454, y: 330 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cum citim ceasul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ceasul', randuri: ['Limba mică arată ora, limba mare minutele.', 'Limba mare sus, la 12: oră fixă.', 'Limba mare jos, la 6: și jumătate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Limba mare sus: oră fixă. Limba mare jos: și jumătate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🕘 Cât arată ceasul?', 'Cât arată ceasul?', 'ora 9', ['ora 12', 'ora 3']),
    e('🕐 Cât arată ceasul?', 'Cât arată ceasul?', 'ora 1', ['ora 12', 'ora 6']),
    e('🕠 Cât arată ceasul?', 'Cât arată ceasul?', '5 și jumătate', ['ora 6', 'ora 5']),
    e('O săptămână are … zile', 'O săptămână are câte zile?', 7, [5, 10]),
    e('O zi are … ore', 'O zi are câte ore?', 24, [12, 10]),
    e('🕛 Cât arată ceasul?', 'Cât arată ceasul?', 'ora 12', ['ora 6', 'ora 1']),
  ];
}
