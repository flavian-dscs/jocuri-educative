// Matematică și explorarea mediului, clasa I: Ziua (24 de ore, părțile zilei; ieri, azi, mâine) și săptămâna (7 zile). Profesor: Cifo.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-ziua-saptamana', titlu: 'Ziua și săptămâna: cât durează?', icon: '📆', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-ziua-saptamana'] };
export const CAPITOLE = ['Pornim', 'Ziua', 'Ieri, azi, mâine', 'Săptămâna', 'Regula'];

const PARTI = rand([['d1', '🌅', 'dimineața'], ['d2', '☀️', 'amiaza'], ['d3', '🌤️', 'după-amiaza'], ['d4', '🌇', 'seara'], ['d5', '🌙', 'noaptea']], 140, { m: 64 });
const NUME = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
const ZILE = NUME.map((w, i) => ({ k: `z${i + 1}`, w, box: true, m: 24, x: i < 4 ? Math.round((624 * (i + 1)) / 5) : [156, 312, 468][i - 4], y: i < 4 ? 90 : 170, bg: i >= 5 ? '#fde68a' : '#bbf7d0' }));
const ZILE4 = (a, b, c, d) => [
  { k: 'r1', w: `ieri: ${a}`, box: true, m: 22, x: 165, y: 110 }, { k: 'r2', w: `azi: ${b}`, box: true, m: 22, x: 459, y: 110, bg: '#fde68a' },
  { k: 'r3', w: `mâine: ${c}`, box: true, m: 22, x: 165, y: 220 }, { k: 'r4', w: `poimâine: ${d}`, box: true, m: 22, x: 459, y: 220 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm cât durează o zi și cât durează o săptămână.' },
  { c: 'C', poza: 'gandeste', t: 'O zi ține de dimineață până seara?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu chiar. O zi întreagă cuprinde și partea luminoasă, și noaptea. Are douăzeci și patru de ore: în acest timp, limba mică a ceasului face două ture.', s: { obiecte: [{ k: 'sz', e: '☀️', x: 200, y: 140, m: 100 }, { k: 'sn', e: '🌙', x: 424, y: 140, m: 100 }], creta: ['1 zi = 24 de ore'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Părțile zilei vin mereu în aceeași ordine: dimineața, amiaza, după-amiaza, seara și noaptea.', s: { obiecte: PARTI, creta: [] } },
  { c: 'B', q: { text: 'Când luăm micul dejun?', var: ['dimineața', 'seara', 'noaptea'], corect: 'dimineața', bine: 'Bravo! Micul dejun este prima masă a zilei, dimineața.', rau: 'Micul dejun îl luăm dimineața, după ce ne trezim.' }, s: { obiecte: cu(PARTI, 'd1', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte ore are o zi?', var: [24, 12, 7], corect: 24, bine: 'Corect! O zi are douăzeci și patru de ore.', rau: 'O zi întreagă, cu tot cu noaptea, are douăzeci și patru de ore.' }, s: { obiecte: PARTI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ziua în care suntem acum se numește azi. Ziua dinainte a fost ieri. Ziua care urmează va fi mâine.', s: { obiecte: randCuv([['r1', 'ieri'], ['r2', 'azi'], ['r3', 'mâine']], 150).map((o) => (o.k === 'r2' ? { ...o, bg: '#fde68a', lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Dacă azi este miercuri, ieri a fost marți, iar mâine va fi joi. Poimâine, adică ziua de după mâine, va fi vineri.', s: { obiecte: ZILE4('marți', 'miercuri', 'joi', 'vineri') } },
  { c: 'B', q: { text: 'Azi este vineri. Ce zi a fost ieri?', var: ['joi', 'sâmbătă', 'miercuri'], corect: 'joi', bine: 'Bravo! Înainte de vineri vine joi.', rau: 'Ieri înseamnă ziua dinainte. Înainte de vineri este joi.' }, s: { obiecte: ZILE4('?', 'vineri', 'sâmbătă', 'duminică') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Șapte zile la rând fac o săptămână. Cinci sunt zile de școală, de luni până vineri. Două sunt zile libere: sâmbăta și duminica.', s: { obiecte: ZILE, creta: ['5 zile de școală + 2 zile libere = 7 zile'], cretaY: 260 } },
  { c: 'C', poza: 'gandeste', t: 'Și două săptămâni câte zile au?' },
  { c: 'B', poza: 'arata', t: 'Adunăm: șapte zile plus șapte zile fac paisprezece zile. O vacanță de două săptămâni ține paisprezece zile.', s: { creta: ['7 + 7 = 14 zile'] } },
  { c: 'B', q: { text: 'Câte zile de școală sunt de luni până vineri?', var: [5, 7, 2], corect: 5, bine: 'Corect! Luni, marți, miercuri, joi, vineri: cinci zile.', rau: 'Numărăm: luni, marți, miercuri, joi, vineri. Sunt cinci zile.' }, s: { obiecte: cu(ZILE, ['z1', 'z2', 'z3', 'z4', 'z5'], { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Bunica vine în vizită peste o săptămână. Peste câte zile vine?', var: [7, 5, 14], corect: 7, bine: 'Bravo! O săptămână are șapte zile.', rau: 'O săptămână înseamnă șapte zile.' }, s: { obiecte: [{ k: 'bn', e: '👵', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ziua are douăzeci și patru de ore, iar săptămâna are șapte zile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ziua și săptămâna', randuri: ['O zi are 24 de ore.', 'Ieri, azi, mâine, poimâine.', 'O săptămână are 7 zile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Luni, marți, miercuri, joi, vineri, sâmbătă, duminică. O zi are douăzeci și patru de ore.' });
  return [
    e('Azi este luni. Ce zi va fi mâine?', null, 'marți', ['duminică', 'miercuri']),
    e('Azi este joi. Ce zi a fost ieri?', null, 'miercuri', ['vineri', 'marți']),
    e('Câte zile are o săptămână?', null, 7, [5, 24]),
    e('Câte zile au 2 săptămâni?', 'Câte zile au două săptămâni?', 14, [7, 10]),
    e('Când ne culcăm?', null, 'seara', ['dimineața', 'la amiază']),
    e('Azi este sâmbătă. Ce zi va fi poimâine?', null, 'luni', ['duminică', 'marți']),
  ];
}
