// Matematică și explorarea mediului, clasa I: Proprietățile adunării (schimbăm ordinea termenilor, grupăm termenii, adunăm cu 0). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-proprietati-adunare', titlu: 'Trucurile adunării: ordinea, gruparea și zero', icon: '🪄', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-proprietati-adunare'] };
export const CAPITOLE = ['Pornim', 'Schimbăm ordinea', 'Grupăm termenii', 'Adunăm cu zero', 'Regula'];

// 3 mere roșii și 5 mere verzi, pe un rând; `verziInainte` = întâi cele verzi (aceleași chei: merele se mută)
const mere = (verziInainte = false) => {
  const rosii = Array.from({ length: 3 }, (_, i) => ({ k: `r${i}`, e: '🍎', m: 44 }));
  const verzi = Array.from({ length: 5 }, (_, i) => ({ k: `v${i}`, e: '🍏', m: 44 }));
  const sirul = verziInainte ? [...verzi, ...rosii] : [...rosii, ...verzi];
  return sirul.map((o, i) => ({ ...o, x: Math.round(312 + (i - 3.5) * 62) + (verziInainte ? (i >= 5 ? 20 : 0) : (i >= 3 ? 20 : 0)), y: 90 }));
};
// termenii pe cartonașe; cei din `grup` sunt luminați
const termeni = (lista, grup = []) => lista.flatMap((n, i) => [
  ...(i ? [{ k: `p${i}`, w: '+', m: 44, c: '#fff', x: 152 + i * 160 - 80, y: 92 }] : []),
  { k: `t${i}`, w: String(n), box: true, m: 44, x: 152 + i * 160, y: 100, bg: grup.includes(i) ? '#fde68a' : '#fffbea', lumina: grup.includes(i) },
]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi descoperim trei trucuri ale adunării. Ne ajută să socotim mai repede.' },
  { c: 'C', poza: 'gandeste', t: 'Trucuri? Ca la magician?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape! Uite: trei mere roșii și cinci mere verzi fac opt mere.', s: { obiecte: mere(), creta: ['3 + 5 = 8'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Acum le mutăm: întâi cele cinci verzi, apoi cele trei roșii. Tot opt mere!', s: { obiecte: mere(true), creta: ['3 + 5 = 8', '5 + 3 = 8'] } },
  { c: 'B', poza: 'arata', t: 'Dacă schimbăm ordinea termenilor, suma rămâne aceeași.', s: { creta: ['3 + 5 = 8', '5 + 3 = 8', '!3 + 5 = 5 + 3'] } },
  { c: 'B', q: { text: '2 + 9 = 9 + ?', rostit: 'Doi plus nouă egal nouă plus cât?', var: [2, 9, 11], corect: 2, bine: 'Bravo! Am schimbat doar ordinea, deci lipsește doi.', rau: 'Termenii sunt doi și nouă. Am schimbat ordinea, deci al doilea termen este doi.' }, s: { obiecte: [], creta: ['2 + 9 = 9 + ?'], cretaY: 150 } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă am trei numere? Șapte plus doi plus opt?', s: { obiecte: termeni([7, 2, 8]), creta: ['7 + 2 + 8 = ?'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Putem aduna întâi ultimii doi termeni. Doi plus opt fac zece. Apoi, șapte plus zece fac șaptesprezece.', s: { obiecte: termeni([7, 2, 8], [1, 2]), creta: ['2 + 8 = 10', '!7 + 10 = 17'] } },
  { c: 'B', poza: 'arata', t: 'Dacă adunăm întâi șapte plus doi, obținem tot șaptesprezece. Oricum grupăm termenii, suma este aceeași. Alegem calea mai ușoară!', s: { obiecte: termeni([7, 2, 8], [0, 1]), creta: ['7 + 2 = 9', '!9 + 8 = 17'] } },
  { c: 'B', q: { text: '5 + 6 + 4: ce grupăm întâi?', rostit: 'Cinci plus șase plus patru. Ce doi termeni grupăm întâi, ca să facem zece?', var: ['6 și 4', '5 și 6'], corect: '6 și 4', bine: 'Super! Șase plus patru fac zece, apoi cinci plus zece fac cincisprezece.', rau: 'Șase plus patru fac zece, iar cu zece se adună ușor: cinci plus zece fac cincisprezece.' }, s: { obiecte: termeni([5, 6, 4]), creta: ['5 + 6 + 4 = ?'] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă adun zero?', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Zero înseamnă nimic. Dacă ai patru bomboane și mai primești zero bomboane, ai tot patru.', s: { obiecte: Array.from({ length: 4 }, (_, i) => ({ k: `b${i}`, e: '🍬', m: 48, x: 186 + i * 84, y: 100 })), creta: ['4 + 0 = 4', '0 + 4 = 4'], cretaY: 200 } },
  { c: 'B', q: { text: '9 + 0 = ?', rostit: 'Nouă plus zero. Cât face?', var: [9, 0, 10], corect: 9, bine: 'Corect! Adunat cu zero, numărul rămâne același.', rau: 'Zero nu adaugă nimic. Nouă plus zero fac tot nouă.' }, s: { obiecte: [], creta: ['9 + 0 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '0 + 37 = ?', rostit: 'Zero plus treizeci și șapte. Cât face?', var: [37, 0, 38], corect: 37, bine: 'Bravo! Și la numerele mari, zero nu schimbă nimic.', rau: 'Zero nu adaugă nimic: rezultatul este treizeci și șapte.' }, s: { creta: ['0 + 37 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pot schimba ordinea, pot grupa termenii, iar zero nu schimbă nimic.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei trucuri ale adunării.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Trucurile adunării', randuri: ['Schimbăm ordinea: 3 + 5 = 5 + 3.', 'Grupăm termenii: 7 + 2 + 8, întâi 2 + 8 = 10.', 'Adunăm cu zero: 4 + 0 = 4.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('4 + 6 = 6 + ?', 'Patru plus șase egal șase plus cât?', 4, [6, 10], 'Dacă schimbăm ordinea termenilor, suma rămâne aceeași.'),
    e('6 + 3 = ? + 6', 'Șase plus trei egal cât plus șase?', 3, [6, 9], 'Dacă schimbăm ordinea termenilor, suma rămâne aceeași.'),
    e('15 + 0 = ?', 'Cincisprezece plus zero. Cât face?', 15, [0, 16], 'Adunat cu zero, numărul rămâne același.'),
    e('? + 5 = 5', 'Ce număr adunat cu cinci dă tot cinci?', 0, [5, 1], 'Doar zero nu schimbă numărul.'),
    e('3 + 7 + 5 = ?', 'Trei plus șapte plus cinci. Cât face?', 15, [14, 16], 'Grupează întâi 3 și 7: fac 10.'),
    e('8 + 1 + 9 = ?', 'Opt plus unu plus nouă. Cât face?', 18, [17, 19], 'Grupează întâi 1 și 9: fac 10.'),
  ];
}
