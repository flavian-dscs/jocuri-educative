// Matematică, clasa a III-a: Tabla împărțirii: tabla înmulțirii folosită ca hartă, trucuri pentru împărțirile grele (la 2, 4, 8 prin înjumătățire; la 9; la 10), împărțitorul necunoscut. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabla-impartirii', titlu: 'Tabla împărțirii: hartă și trucuri', icon: '🗺️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabla-impartirii'] };
export const CAPITOLE = ['Pornim', 'Harta', 'Trucuri', 'Detectivi', 'Regula'];

// o bucată din tabla înmulțirii (rândurile și coloanele 5…9); `rand` = rândul luminat, `col` = coloana găsită
const N = [5, 6, 7, 8, 9];
const harta = (rand, col) => [
  { k: 'hx', w: '×', box: true, bg: '#e5e7eb', m: 24, x: 172, y: 55 },
  ...N.map((c, j) => ({ k: `hc${c}`, w: String(c), box: true, bg: c === col ? '#86efac' : '#bfdbfe', m: 24, x: 234 + j * 62, y: 55, lumina: c === col })),
  ...N.flatMap((r, i) => [
    { k: `hr${r}`, w: String(r), box: true, bg: r === rand ? '#fde68a' : '#bfdbfe', m: 24, x: 172, y: 103 + i * 48, lumina: r === rand && !col },
    ...N.map((c, j) => ({ k: `p${r}_${c}`, w: String(r * c), m: 24, x: 234 + j * 62, y: 103 + i * 48, c: r === rand ? (c === col ? '#86efac' : '#fde68a') : '#ffffff', box: r === rand && c === col, bg: r === rand && c === col ? '#14532d' : undefined, lumina: r === rand && c === col })),
  ]),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim campioni la tabla împărțirii. Învățăm trucuri pentru împărțirile cele mai grele.' },
  { c: 'C', poza: 'gandeste', t: 'Unele împărțiri le știu repede, dar la cincizeci și șase împărțit la opt mă încurc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Atunci folosim tabla înmulțirii ca pe o hartă. Căutăm rândul împărțitorului, adică rândul lui opt, și mergem pe el până găsim cincizeci și șase.', s: { obiecte: harta(8), creta: ['56 : 8 = ?'], cretaY: 335 } },
  { c: 'B', poza: 'arata', t: 'Cincizeci și șase stă în coloana lui șapte. Deci cincizeci și șase împărțit la opt egal șapte. Tabla împărțirii este tabla înmulțirii citită invers!', s: { obiecte: harta(8, 7), creta: ['!56 : 8 = 7'] } },
  { c: 'B', q: { text: '63 : 9 = ?', rostit: 'Șaizeci și trei împărțit la nouă. Caută șaizeci și trei pe rândul lui nouă. Cât fac?', var: [7, 6, 8], corect: 7, bine: 'Bravo! Șaizeci și trei stă în coloana lui șapte: nouă ori șapte egal șaizeci și trei.', rau: 'Pe rândul lui nouă, șaizeci și trei e în coloana lui șapte. Câtul este șapte.' }, s: { obiecte: harta(9), creta: ['63 : 9 = ?'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum trucurile. Împărțirea la doi înseamnă jumătatea. Împărțirea la patru înseamnă jumătatea jumătății. Treizeci și șase împărțit la patru: jumătatea lui este optsprezece, iar jumătatea lui optsprezece este nouă.', s: { obiecte: [], creta: ['36 : 4 = ?', '36 : 2 = 18', '!18 : 2 = 9'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'La împărțirea la opt, înjumătățim de trei ori. Patruzeci și opt, douăzeci și patru, doisprezece, șase. Deci patruzeci și opt împărțit la opt egal șase.', s: { creta: ['48 : 8 = ?', '48 → 24 → 12 → 6', '!48 : 8 = 6'] } },
  { c: 'B', q: { text: '72 : 8 = ?', rostit: 'Șaptezeci și doi împărțit la opt. Înjumătățește de trei ori. Cât fac?', var: [9, 8, 12], corect: 9, bine: 'Perfect! Șaptezeci și doi, treizeci și șase, optsprezece, nouă.', rau: 'Jumătatea lui șaptezeci și doi este treizeci și șase, apoi optsprezece, apoi nouă. Câtul este nouă.' }, s: { creta: ['72 : 8 = ?', '72 → … → … → ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Un truc pentru împărțirea la nouă: câtul este cu unu mai mare decât cifra zecilor. Cincizeci și patru împărțit la nouă: cifra zecilor este cinci, deci câtul este șase.', s: { creta: ['54 : 9 = 6', '27 : 9 = 3', '81 : 9 = 9'], cretaY: 100 } },
  { c: 'B', q: { text: '36 : 9 = ?', rostit: 'Treizeci și șase împărțit la nouă. Cât fac?', var: [4, 3, 5], corect: 4, bine: 'Corect! Cifra zecilor este trei, iar trei plus unu egal patru. Proba: patru ori nouă egal treizeci și șase.', rau: 'Cifra zecilor este trei, deci câtul este patru. Patru ori nouă egal treizeci și șase.' }, s: { creta: ['36 : 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Și cel mai ușor truc: la împărțirea la zece a zecilor întregi, tăiem zeroul de la sfârșit. Șaptezeci împărțit la zece egal șapte.', s: { creta: ['70 : 10 = 7', '40 : 10 = 4'], cretaY: 120 } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă lipsește împărțitorul? Patruzeci și doi împărțit la cât fac șase?', s: { creta: ['42 : ? = 6'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Îl aflăm tot printr-o împărțire: patruzeci și doi împărțit la șase egal șapte. Facem proba: patruzeci și doi împărțit la șapte egal șase. Corect!', s: { creta: ['42 : ? = 6', '? = 42 : 6', '!? = 7'], cretaY: 100 } },
  { c: 'B', q: { text: '45 : ? = 5', rostit: 'Patruzeci și cinci împărțit la ce număr dă cinci?', var: [9, 8, 40], corect: 9, bine: 'Bravo! Patruzeci și cinci împărțit la cinci egal nouă. Proba: patruzeci și cinci împărțit la nouă egal cinci.', rau: 'Împărțim patruzeci și cinci la cinci și obținem nouă. Acesta este împărțitorul ascuns.' }, s: { creta: ['45 : ? = 5'], cretaY: 150 } },
  { c: 'B', q: { text: '🌷 56 de flori în 7 vaze egale. Câte flori într-o vază?', rostit: 'Cincizeci și șase de flori se pun în mod egal în șapte vaze. Câte flori sunt într-o vază?', var: [8, 7, 9], corect: 8, bine: 'Corect! Cincizeci și șase împărțit la șapte egal opt flori.', rau: 'Șapte ori opt egal cincizeci și șase, deci în fiecare vază sunt opt flori.' }, s: { obiecte: [{ k: 'va', e: '💐', m: 90, x: 312, y: 120 }], creta: ['56 : 7 = ?'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Folosesc tabla ca pe o hartă, înjumătățesc la doi, patru și opt, iar la nouă mă uit la cifra zecilor.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile campionilor la împărțire.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tabla împărțirii', randuri: ['Căutăm deîmpărțitul pe rândul împărțitorului: 56 : 8 = 7.', 'La 2, 4 și 8 înjumătățim o dată, de două ori, de trei ori.', 'La 9, câtul este cifra zecilor plus 1: 54 : 9 = 6.', 'Împărțitorul lipsă îl aflăm tot prin împărțire.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Caută înmulțirea potrivită. La 2, 4 și 8 poți înjumătăți, iar la 9 uită-te la cifra zecilor.' });
  return [
    e('42 : 7 = ?', 'Patruzeci și doi împărțit la șapte. Cât fac?', 6, [7, 5]),
    e('64 : 8 = ?', 'Șaizeci și patru împărțit la opt. Cât fac?', 8, [6, 7]),
    e('28 : 4 = ?', 'Douăzeci și opt împărțit la patru. Cât fac?', 7, [6, 14]),
    e('54 : 6 = ?', 'Cincizeci și patru împărțit la șase. Cât fac?', 9, [8, 6]),
    e('30 : ? = 6', 'Treizeci împărțit la ce număr dă șase?', 5, [24, 6]),
    e('90 : 10 = ?', 'Nouăzeci împărțit la zece. Cât fac?', 9, [80, 10]),
  ];
}
