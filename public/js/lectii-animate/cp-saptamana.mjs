// Matematică și explorarea mediului, clasa pregătitoare: Zilele săptămânii (denumire, ordonare, orarul săptămânal). Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cp-saptamana', titlu: 'Zilele săptămânii', icon: '📅', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-zilele-saptamanii'] };
export const CAPITOLE = ['Pornim', 'Cele 7 zile', 'Înainte și după', 'Orarul', 'Regula'];

const NUME = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
const ZILE = NUME.map((w, i) => ({ k: `z${i + 1}`, w, box: true, m: 24, x: i < 4 ? Math.round((624 * (i + 1)) / 5) : [156, 312, 468][i - 4], y: i < 4 ? 110 : 200, bg: i >= 5 ? '#fde68a' : null }));
const fara = (i) => cu(ZILE, `z${i}`, { w: '?', bg: '#fecaca' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm zilele săptămânii. O săptămână are șapte zile.' },
  { c: 'C', poza: 'gandeste', t: 'Șapte zile? Care sunt?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Luni, marți, miercuri, joi, vineri, sâmbătă și duminică. Le spunem mereu în aceeași ordine.', s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'De luni până vineri mergem la școală. Sâmbăta și duminica sunt zile libere: ele formează sfârșitul de săptămână.', s: { obiecte: cu(ZILE, ['z6', 'z7'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte zile are o săptămână?', var: [5, 7, 10], corect: 7, bine: 'Bravo! O săptămână are șapte zile.', rau: 'Numără zilele de pe tablă: sunt șapte.' }, s: { obiecte: ZILE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'După luni vine marți. Înainte de vineri este joi. Ca la numere: fiecare zi are o zi înainte și una după.', s: { obiecte: cu(ZILE, ['z1', 'z2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce zi vine după miercuri?', var: ['joi', 'marți', 'vineri'], corect: 'joi', bine: 'Corect! După miercuri vine joi.', rau: 'Luni, marți, miercuri, joi: după miercuri vine joi.' }, s: { obiecte: fara(4) } },
  { c: 'B', q: { text: 'Ce zi este înainte de duminică?', var: ['sâmbătă', 'luni', 'vineri'], corect: 'sâmbătă', bine: 'Perfect! Înainte de duminică este sâmbătă.', rau: 'Sâmbătă, apoi duminică: înainte de duminică e sâmbătă.' }, s: { obiecte: fara(6) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem face un orar: ce facem în fiecare zi. Luni avem sport, miercuri desen, iar vineri muzică.', s: { obiecte: [
    { k: 'o1', w: 'luni', box: true, m: 26, x: 230, y: 90 }, { k: 'e1', e: '⚽', x: 390, y: 90, m: 54 },
    { k: 'o2', w: 'miercuri', box: true, m: 26, x: 230, y: 170 }, { k: 'e2', e: '🎨', x: 390, y: 170, m: 54 },
    { k: 'o3', w: 'vineri', box: true, m: 26, x: 230, y: 250 }, { k: 'e3', e: '🎵', x: 390, y: 250, m: 54 }] } },
  { c: 'C', poza: 'bucuros', t: 'Iar duminică merg în parc cu familia!' },
  { c: 'B', q: { text: 'Azi este luni. Ce zi va fi mâine?', var: ['marți', 'duminică', 'miercuri'], corect: 'marți', bine: 'Bravo! După luni vine marți.', rau: 'Mâine înseamnă ziua de după: după luni vine marți.' }, s: { obiecte: [{ k: 'a1', w: 'azi: luni', box: true, m: 30, x: 200, y: 150 }, { k: 'a2', w: 'mâine: ?', box: true, m: 30, x: 430, y: 150, bg: '#fecaca' }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: săptămâna are șapte zile, de luni până duminică. Sâmbăta și duminica sunt libere.', s: { obiecte: [], card: { titlu: '⭐ Săptămâna', randuri: ['luni, marți, miercuri, joi,', 'vineri, sâmbătă, duminică', 'Sâmbăta și duminica: zile libere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Luni, marți, miercuri, joi, vineri, sâmbătă, duminică.' });
  return [
    e('Ce zi vine după luni?', 'marți', ['joi', 'duminică']),
    e('Ce zi vine după joi?', 'vineri', ['miercuri', 'sâmbătă']),
    e('Ce zi este înainte de marți?', 'luni', ['miercuri', 'vineri']),
    e('🎒 Care este prima zi de școală din săptămână?', 'luni', ['sâmbătă', 'joi']),
    e('Care zi este liberă?', 'duminică', ['marți', 'joi']),
    e('Câte zile are o săptămână?', 7, [6, 5]),
  ];
}
