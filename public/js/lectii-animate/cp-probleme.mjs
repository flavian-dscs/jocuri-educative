// Matematică și explorarea mediului, clasa pregătitoare: Probleme simple de adunare și scădere cu 1–5 unități, cu obiecte. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-probleme', titlu: 'Povești cu numere: probleme simple', icon: '🧮', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-probleme-1-5'] };
export const CAPITOLE = ['Pornim', 'Vin mai multe', 'Rămân mai puține', 'Regula'];

// obiectele poveștii: `n` la început; `noi` vin (luminate) sau `pleaca` (tăiate)
const scena = (e, n, { noi = 0, pleaca = 0, y = 110 } = {}) => Array.from({ length: n + noi }, (_, i) => ({ k: `o${i}`, e, x: 70 + (i % 9) * 60, y: y + Math.floor(i / 9) * 70, m: 50, lumina: i >= n, tai: i >= n + noi - pleaca && pleaca > 0 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme: povești mici cu numere!' },
  { c: 'C', poza: 'gandeste', t: 'Probleme? Sper că nu sunt grele!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă povestea: Pe o creangă stau patru vrăbiuțe. Mai vin două. Câte vrăbiuțe sunt acum pe creangă?', s: { obiecte: scena('🐦', 4, { noi: 2 }) } },
  { c: 'B', poza: 'arata', t: 'Au venit mai multe, deci adunăm: patru plus doi fac șase. Sunt șase vrăbiuțe.', s: { creta: ['4 + 2 = 6'], cretaY: 280 } },
  { c: 'B', q: { text: 'În coș sunt 7 mere. Mai punem 3. Câte mere sunt?', rostit: 'În coș sunt șapte mere. Mai punem trei. Câte mere sunt acum?', var: [9, 10, 11], corect: 10, bine: 'Bravo! Șapte plus trei fac zece mere.', rau: 'Punem mai multe, deci adunăm: șapte plus trei fac zece.' }, s: { obiecte: scena('🍎', 7, { noi: 3 }), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Altă poveste: Pe lac înoată nouă rățuște. Trei pleacă. Câte rățuște rămân?', s: { obiecte: scena('🦆', 9, { pleaca: 3 }).map((o) => ({ ...o, lumina: false })) } },
  { c: 'B', poza: 'arata', t: 'Unele pleacă, deci rămân mai puține: scădem. Nouă minus trei fac șase. Rămân șase rățuște.', s: { creta: ['9 − 3 = 6'], cretaY: 280 } },
  { c: 'B', q: { text: 'Ai 12 baloane. Se sparg 2. Câte îți rămân?', rostit: 'Ai doisprezece baloane. Se sparg două. Câte baloane îți rămân?', var: [10, 11, 14], corect: 10, bine: 'Corect! Doisprezece minus doi fac zece.', rau: 'Se sparg, deci rămân mai puține: doisprezece minus doi fac zece.' }, s: { obiecte: scena('🎈', 12, { pleaca: 2 }).map((o) => ({ ...o, lumina: false })), creta: [] } },
  { c: 'B', q: { text: 'Pe raft sunt 20 de cărți. Mai aducem 5. Câte cărți sunt?', rostit: 'Pe raft sunt douăzeci de cărți. Mai aducem cinci. Câte cărți sunt acum pe raft?', var: [15, 24, 25], corect: 25, bine: 'Perfect! Douăzeci plus cinci fac douăzeci și cinci.', rau: 'Aducem mai multe, deci adunăm: douăzeci plus cinci fac douăzeci și cinci.' }, s: { obiecte: [{ k: 'raft', e: '📚', x: 312, y: 140, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm povestea și ne întrebăm: sunt mai multe sau mai puține?', s: { obiecte: [], creta: [], card: { titlu: '⭐ Problemele', randuri: ['Ascultăm povestea cu atenție.', 'Vin, punem, primim: adunăm.', 'Pleacă, se sparg, mâncăm: scădem.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dacă vin mai multe, aduni. Dacă pleacă sau se termină, scazi.' });
  return [
    e('🐱 5 pisoi. Mai vin 3. Câți sunt?', 'Sunt cinci pisoi. Mai vin trei. Câți pisoi sunt acum?', 8, [7, 2]),
    e('🍬 10 bomboane. Mănânci 4. Câte rămân?', 'Ai zece bomboane. Mănânci patru. Câte bomboane rămân?', 6, [14, 5]),
    e('🌷 15 flori. Mai înfloresc 2. Câte sunt?', 'În grădină sunt cincisprezece flori. Mai înfloresc două. Câte flori sunt acum?', 17, [13, 16]),
    e('🚗 8 mașinuțe. Dai 5. Câte rămân?', 'Ai opt mașinuțe. Îi dai fratelui cinci. Câte mașinuțe îți rămân?', 3, [13, 4]),
    e('🧒 20 de copii. Mai vin 4. Câți sunt?', 'În clasă sunt douăzeci de copii. Mai vin patru. Câți copii sunt acum?', 24, [16, 23]),
  ];
}
