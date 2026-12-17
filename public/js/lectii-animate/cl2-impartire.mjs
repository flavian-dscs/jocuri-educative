// Matematică și explorarea mediului, clasa a II-a: Împărțirea în părți egale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-impartire', titlu: 'Împărțim frățește: părți egale', icon: '➗', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: '2-matematica-impartire-2', joc: '/games/matematica-aventurilor/', programa: ['2-matematica-impartirea-parti-egale', '2-matematica-proba-inmultirii-impartirii'] };
export const CAPITOLE = ['Pornim', 'Împărțim', 'Încearcă tu', 'Regula'];

// `n` obiecte împărțite la `copii` copii: fiecare copil are coloana lui
const COPII = ['👧', '👦', '🧒', '👩', '👨'];
const imparte = (n, copii, e, { gata = true } = {}) => {
  const dx = 624 / (copii + 1);
  const oameni = Array.from({ length: copii }, (_, c) => ({ k: `c${c}`, e: COPII[c], x: Math.round(dx * (c + 1)), y: 60, m: 70 }));
  const lucruri = gata
    ? Array.from({ length: n }, (_, i) => ({ k: `o${i}`, e, x: Math.round(dx * ((i % copii) + 1)), y: 130 + Math.floor(i / copii) * 40, m: 36 }))
    : Array.from({ length: n }, (_, i) => ({ k: `o${i}`, e, x: 70 + i * 40, y: 300, m: 36 }));
  return [...oameni, ...lucruri];
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să împărțim frățește, adică în părți egale.' },
  { c: 'C', poza: 'gandeste', t: 'Avem șase bomboane și suntem doi copii. Cum le împărțim ca să nu se supere nimeni?', s: { obiecte: imparte(6, 2, '🍬', { gata: false }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dăm pe rând câte una fiecăruia: una ție, una lui. Până se termină. Fiecare primește câte trei!', s: { obiecte: imparte(6, 2, '🍬'), creta: ['6 : 2 = 3'], cretaY: 285 } },
  { c: 'B', poza: 'arata', t: 'Scriem așa: șase împărțit la doi egal trei. Semnul împărțirii are două puncte.', s: { creta: ['!6 : 2 = 3'] } },
  { c: 'B', q: { text: '12 : 3 = ?', rostit: 'Douăsprezece mere, împărțite la trei copii. Câte primește fiecare?', var: [3, 4, 9], corect: 4, bine: 'Bravo! Fiecare copil primește câte patru mere.', rau: 'Dăm pe rând câte unul: fiecare ajunge la patru mere.' }, s: { obiecte: imparte(12, 3, '🍎'), creta: ['12 : 3 = ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și cum verific dacă am împărțit bine?', s: { obiecte: imparte(10, 5, '🍪'), creta: ['10 : 5 = 2'] } },
  { c: 'B', poza: 'bucuros', t: 'Cu înmulțirea! Cinci copii, câte doi biscuiți: cinci ori doi egal zece. Exact câți aveam!', s: { creta: ['10 : 5 = 2', '!5 × 2 = 10'] } },
  { c: 'B', q: { text: '8 : 2 = ?', rostit: 'Opt baloane, împărțite la doi copii. Câte primește fiecare?', var: [4, 6, 16], corect: 4, bine: 'Corect! Patru și cu patru fac opt.', rau: 'Doi copii, câte patru baloane: doi ori patru egal opt.' }, s: { obiecte: imparte(8, 2, '🎈'), creta: ['8 : 2 = ?'] } },
  { c: 'B', q: { text: '15 : 5 = ?', rostit: 'Cincisprezece creioane, împărțite la cinci copii. Câte primește fiecare?', var: [3, 5, 10], corect: 3, bine: 'Perfect! Cinci ori trei egal cincisprezece.', rau: 'Fiecare primește trei: cinci ori trei egal cincisprezece.' }, s: { obiecte: imparte(15, 5, '✏️'), creta: ['15 : 5 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă să împărțim.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea', randuri: ['Împărțim în părți egale, pe rând.', '6 : 2 = 3 (fiecare primește 3).', 'Verificăm cu înmulțirea: 2 × 3 = 6.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te: ce număr, înmulțit cu împărțitorul, dă numărul de la început?' });
  return [
    e('4 : 2 = ?', 'Patru împărțit la doi', 2, [1, 8]),
    e('9 : 3 = ?', 'Nouă împărțit la trei', 3, [6, 27]),
    e('20 : 5 = ?', 'Douăzeci împărțit la cinci', 4, [5, 15]),
    e('10 : 2 = ?', 'Zece împărțit la doi', 5, [8, 20]),
    e('6 🍬 la 3 copii', 'Șase bomboane la trei copii. Câte primește fiecare?', 2, [3, 9]),
    e('16 : 4 = ?', 'Șaisprezece împărțit la patru', 4, [12, 6]),
  ];
}
