// Matematică și explorarea mediului, clasa I: Leul și banul; monedele (1, 5, 10, 50 de bani) și bancnotele (1, 5, 10, 50, 100 de lei); 1 leu = 100 de bani. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl1-leul-banul', titlu: 'Leul și banul: monede și bancnote', icon: '💰', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-leul-banul'] };
export const CAPITOLE = ['Pornim', 'Bancnotele', 'Monedele', 'Numărăm banii', 'Regula'];

// bancnotele: 1, 5, 10 lei cu helperul comun; 50 de lei (galbenă) și 100 de lei (albastră) le desenăm aici
const CULORI_MARI = { 50: '#fde68a', 100: '#bfdbfe' };
const bancnota = (k, v, x, y, m = 26) => (v <= 10 ? nota(k, v, x, y, m) : { k, w: `${v} LEI`, box: true, bg: CULORI_MARI[v], m, x, y });
// monedele: o monedă cu valoarea scrisă dedesubt
const moneda = (k, v, x, y, m = 56) => ({ k, e: '🪙', l: v === 1 ? '1 ban' : v === 50 ? '50 de bani' : `${v} bani`, x, y, m });
const BANCNOTE = [bancnota('n1', 1, 130, 100, 28), bancnota('n5', 5, 312, 100, 28), bancnota('n10', 10, 494, 100, 28), bancnota('n50', 50, 210, 220, 34), bancnota('n100', 100, 414, 220, 34)];
const MONEDE = [moneda('m1', 1, 120, 150), moneda('m5', 5, 248, 150), moneda('m10', 10, 376, 150), moneda('m50', 50, 504, 150)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cunoaștem toți banii noștri: bancnotele de lei și monedele de bani.' },
  { c: 'C', poza: 'gandeste', t: 'Știu bancnotele de un leu, cinci lei și zece lei. Mai sunt și altele?', s: { obiecte: BANCNOTE.slice(0, 3) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Mai avem bancnota galbenă de cincizeci de lei și bancnota albastră de o sută de lei.', s: { obiecte: BANCNOTE.map((o) => (o.k === 'n50' || o.k === 'n100' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Care bancnotă valorează cel mai mult?', var: ['100 lei', '50 lei', '10 lei'], corect: '100 lei', bine: 'Bravo! Bancnota de o sută de lei valorează cel mai mult.', rau: 'O sută este cel mai mare număr: bancnota de o sută de lei valorează cel mai mult.' }, s: { obiecte: BANCNOTE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Leul are și o parte mai mică, numită ban. Un leu are o sută de bani. Banii sunt monede rotunde, din metal.', s: { obiecte: [bancnota('n1', 1, 312, 110, 34)], creta: ['1 leu = 100 de bani'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Avem monede de un ban, de cinci bani, de zece bani și de cincizeci de bani.', s: { obiecte: MONEDE, creta: [] } },
  { c: 'B', q: { text: 'Câți bani are un leu?', var: [100, 10, 50], corect: 100, bine: 'Corect! Un leu are o sută de bani.', rau: 'Un leu are o sută de bani.' } },
  { c: 'B', poza: 'arata', t: 'Două monede de cincizeci de bani fac un leu, pentru că cincizeci plus cincizeci fac o sută.', s: { obiecte: [moneda('m50', 50, 150, 120), moneda('m50b', 50, 280, 120), { k: 'eg', w: '=', m: 44, x: 380, y: 120, c: '#fff' }, bancnota('n1', 1, 490, 120, 30)], creta: ['50 de bani + 50 de bani = 1 leu'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câte monede de 10 bani fac 50 de bani?', rostit: 'Câte monede de zece bani fac cincizeci de bani?', var: [5, 10, 2], corect: 5, bine: 'Bravo! Zece, douăzeci, treizeci, patruzeci, cincizeci: cinci monede.', rau: 'Numărăm din zece în zece: zece, douăzeci, treizeci, patruzeci, cincizeci. Sunt cinci monede.' }, s: { obiecte: MONEDE, creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Numărăm banii pornind de la bancnota cea mai mare. Cincizeci, apoi șaizeci, apoi șaizeci și cinci: avem șaizeci și cinci de lei.', s: { obiecte: [bancnota('n50', 50, 140, 120, 30), bancnota('n10', 10, 330, 120, 30), bancnota('n5', 5, 500, 120, 30)], creta: ['50 + 10 + 5 = 65 de lei'], cretaY: 250 } },
  { c: 'B', q: { text: 'Câți lei sunt?', rostit: 'O bancnotă de cincizeci de lei și două de zece lei. Câți lei sunt?', var: [70, 60, 52], corect: 70, bine: 'Corect! Cincizeci, șaizeci, șaptezeci: șaptezeci de lei.', rau: 'Pornim de la cincizeci și adăugăm câte zece: șaizeci, șaptezeci.' }, s: { obiecte: [bancnota('n50', 50, 140, 120, 30), bancnota('n10', 10, 330, 120, 30), bancnota('n10b', 10, 500, 120, 30)], creta: [] } },
  { c: 'B', q: { text: 'Ce bancnote fac împreună 100 de lei?', rostit: 'Ce bancnote fac împreună o sută de lei?', var: ['50 lei + 50 lei', '50 lei + 10 lei', '10 lei + 10 lei'], corect: '50 lei + 50 lei', bine: 'Bravo! Cincizeci plus cincizeci fac o sută de lei.', rau: 'Cincizeci plus cincizeci fac o sută. Două bancnote de cincizeci de lei fac o sută de lei.' }, s: { obiecte: [bancnota('n100', 100, 312, 140, 40)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! În pușculița mea pun și monede, și bancnote.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: banii noștri sunt leul și banul. Un leu are o sută de bani.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Leul și banul', randuri: ['Bancnote: 1, 5, 10, 50, 100 de lei', 'Monede: 1, 5, 10, 50 de bani', 'Un leu are 100 de bani.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un leu are o sută de bani. Numărăm banii pornind de la valoarea cea mai mare.' });
  return [
    e('Câți bani are un leu?', null, 100, [10, 50]),
    e('Câte monede de 50 de bani fac 1 leu?', 'Câte monede de cincizeci de bani fac un leu?', 2, [5, 50]),
    e('50 lei + 50 lei = ? lei', 'Cincizeci de lei plus cincizeci de lei. Câți lei fac?', 100, [55, 10]),
    e('Care este moneda cea mai mică?', null, '1 ban', ['10 bani', '50 de bani']),
    e('10 bani + 10 bani + 5 bani = ? bani', 'Zece bani plus zece bani plus cinci bani. Câți bani fac?', 25, [20, 35]),
    e('50 lei + 10 lei + 10 lei + 1 leu = ? lei', 'Cincizeci de lei, plus zece lei, plus zece lei, plus un leu. Câți lei fac?', 71, [61, 70]),
  ];
}
