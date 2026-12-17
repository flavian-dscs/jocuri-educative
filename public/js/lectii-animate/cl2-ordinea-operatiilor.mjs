// Matematică și explorarea mediului, clasa a II-a: Ordinea efectuării operațiilor (întâi înmulțirea și împărțirea, apoi adunarea și scăderea; de la stânga la dreapta; parantezele doar pomenite). Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl2-ordinea-operatiilor', titlu: 'Ordinea efectuării operațiilor', icon: '🔢', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-ordinea-operatiilor'] };
export const CAPITOLE = ['Pornim', 'Întâi înmulțirea', 'De la stânga la dreapta', 'Încearcă tu', 'Regula'];

// doi lei în buzunar și trei pungi cu câte patru lei
const BANI = [
  nota('n1', 1, 70, 80, 22), nota('n2', 1, 170, 80, 22),
  ...[0, 1, 2].map((i) => ({ k: `p${i}`, e: '💰', l: '4 lei', m: 60, x: 320 + i * 110, y: 76 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm în ce ordine calculăm, când într-un exercițiu sunt mai multe operații.' },
  { c: 'C', poza: 'gandeste', t: 'Doi plus trei ori patru. Fac întâi doi plus trei? Atunci ies douăzeci.', s: { creta: ['2 + 3 × 4 = ?'], cretaY: 250 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să vedem cu bani. Ai doi lei în buzunar și primești trei pungi, în fiecare câte patru lei.', s: { obiecte: BANI } },
  { c: 'B', q: { text: 'Câți lei ai în total?', var: [14, 20, 9], corect: 14, bine: 'Bravo! Trei pungi cu câte patru lei fac doisprezece lei. Plus cei doi lei, paisprezece.', rau: 'Trei pungi cu câte patru lei fac doisprezece lei. Cu cei doi lei din buzunar, paisprezece.' } },
  { c: 'B', poza: 'arata', t: 'Vezi? Întâi am făcut înmulțirea, apoi adunarea. Asta e regula: înmulțirea și împărțirea se fac înaintea adunării și scăderii.', s: { creta: ['2 + 3 × 4', '= 2 + 12', '!= 14'], cretaY: 170 } },
  { c: 'B', q: { text: '20 − 12 : 3. Ce facem întâi?', rostit: 'Douăzeci minus doisprezece împărțit la trei. Ce operație facem întâi?', var: ['împărțirea', 'scăderea'], corect: 'împărțirea', bine: 'Corect! Doisprezece împărțit la trei egal patru.', rau: 'Împărțirea se face înaintea scăderii: doisprezece împărțit la trei egal patru.' }, s: { obiecte: [], creta: ['20 − 12 : 3 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Apoi douăzeci minus patru egal șaisprezece.', s: { creta: ['20 − 12 : 3', '= 20 − 4', '!= 16'], cretaY: 100 } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă am doar adunări și scăderi? Zece minus patru plus trei.', s: { creta: ['10 − 4 + 3 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Atunci le facem pe rând, de la stânga la dreapta, cum citim. Întâi zece minus patru egal șase, apoi șase plus trei egal nouă.', s: { creta: ['10 − 4 + 3', '= 6 + 3', '!= 9'], cretaY: 100 } },
  { c: 'B', q: { text: '15 − 5 − 3 = ?', rostit: 'Cincisprezece minus cinci minus trei. Cât fac?', var: [7, 13, 17], corect: 7, bine: 'Perfect! Cincisprezece minus cinci egal zece, apoi zece minus trei egal șapte.', rau: 'De la stânga la dreapta: cincisprezece minus cinci egal zece, apoi zece minus trei egal șapte.' }, s: { creta: ['15 − 5 − 3 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Uneori vei vedea și paranteze rotunde. Ce este în paranteză se calculează primul: doi plus trei, în paranteză, ori patru egal douăzeci.', s: { creta: ['(2 + 3) × 4', '= 5 × 4', '!= 20'], cretaY: 100 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Caută întâi înmulțirile și împărțirile.', s: { creta: [] } },
  { c: 'B', q: { text: '5 × 2 + 4 × 3 = ?', rostit: 'Cinci ori doi plus patru ori trei. Cât fac?', var: [22, 42, 20], corect: 22, bine: 'Bravo! Zece plus doisprezece egal douăzeci și doi.', rau: 'Întâi înmulțirile: cinci ori doi egal zece, patru ori trei egal doisprezece. Apoi zece plus doisprezece egal douăzeci și doi.' }, s: { creta: ['5 × 2 + 4 × 3 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '30 − 4 × 5 = ?', rostit: 'Treizeci minus patru ori cinci. Cât fac?', var: [10, 130, 26], corect: 10, bine: 'Corect! Patru ori cinci egal douăzeci, iar treizeci minus douăzeci egal zece.', rau: 'Întâi înmulțirea: patru ori cinci egal douăzeci. Apoi treizeci minus douăzeci egal zece.' }, s: { creta: ['30 − 4 × 5 = ?'] } },
  { c: 'B', q: { text: '8 + 16 : 4 = ?', rostit: 'Opt plus șaisprezece împărțit la patru. Cât fac?', var: [12, 6, 4], corect: 12, bine: 'Perfect! Șaisprezece împărțit la patru egal patru, iar opt plus patru egal doisprezece.', rau: 'Întâi împărțirea: șaisprezece împărțit la patru egal patru. Apoi opt plus patru egal doisprezece.' }, s: { creta: ['8 + 16 : 4 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi înmulțirea și împărțirea, apoi adunarea și scăderea.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ordinea operațiilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordinea operațiilor', randuri: ['Întâi înmulțirea și împărțirea, apoi adunarea și scăderea.', 'Operațiile de același fel: de la stânga la dreapta.', 'Exemplu: 2 + 3 × 4 = 2 + 12 = 14.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fă întâi înmulțirile și împărțirile, apoi adunările și scăderile, de la stânga la dreapta.' });
  return [
    e('3 + 2 × 5 = ?', 'Trei plus doi ori cinci. Cât fac?', 13, [25, 10]),
    e('18 − 10 : 2 = ?', 'Optsprezece minus zece împărțit la doi. Cât fac?', 13, [4, 8]),
    e('7 × 3 − 1 = ?', 'Șapte ori trei minus unu. Cât fac?', 20, [14, 21]),
    e('12 − 5 + 2 = ?', 'Doisprezece minus cinci plus doi. Cât fac?', 9, [5, 19]),
    e('4 × 5 + 6 : 3 = ?', 'Patru ori cinci plus șase împărțit la trei. Cât fac?', 22, [10, 18]),
    e('9 + 8 : 2. Ce facem întâi?', 'Nouă plus opt împărțit la doi. Ce operație facem întâi?', 'împărțirea', ['adunarea']),
  ];
}
