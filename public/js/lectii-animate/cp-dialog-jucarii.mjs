// Comunicare în limba română, clasa pregătitoare: Dialog despre jocuri și jucării (vorbim pe rând, întrebăm, răspundem, cerem politicos). Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-dialog-jucarii', titlu: 'Dialog despre jocuri și jucării', icon: '🧸', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-dialog-jocuri-jucarii'] };
export const CAPITOLE = ['Pornim', 'Pe rând', 'Jucăriile', 'Politicos', 'Regula'];

const JUCARII = rand([['urs', '🧸', 'ursulețul'], ['min', '⚽', 'mingea'], ['mas', '🚗', 'mașinuța'], ['pap', '🪆', 'păpușa']], 140, { m: 78 });
const BULE = [
  { k: 'v1', w: 'Eu vorbesc.', box: true, m: 28, x: 180, y: 150, bg: '#fef9c3' },
  { k: 'v2', w: 'Tu asculți.', box: true, m: 28, x: 444, y: 250, bg: '#dbeafe' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi stăm de vorbă despre jocuri și jucării.' },
  { c: 'C', poza: 'bucuros', t: 'Ce bine! Eu am o mulțime de jucării!' },
  { c: 'B', poza: 'arata', t: 'Când doi sau mai mulți copii vorbesc între ei, purtăm un dialog. Unul întreabă, celălalt răspunde.', s: { obiecte: [{ k: 'd', e: '🗣️', x: 230, y: 160, m: 100 }, { k: 'd2', e: '👂', x: 400, y: 160, m: 90 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Într-un dialog vorbim pe rând: când vorbește unul, celălalt ascultă și se uită la el. Apoi schimbăm.', s: { obiecte: BULE } },
  { c: 'B', q: { text: 'Colegul îți povestește ceva. Ce faci?', rostit: 'Colegul îți povestește ceva. Ce faci?', var: ['îl ascult', 'vorbesc peste el', 'plec'], corect: 'îl ascult', bine: 'Bravo! Îl ascult și aștept să-mi vină rândul.', rau: 'Când vorbește colegul, îl ascultăm. Apoi ne vine rândul nostru.' }, s: { obiecte: BULE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să vorbim! Eu întreb: Cu ce jucărie îți place să te joci?', s: { obiecte: JUCARII } },
  { c: 'C', poza: 'bucuros', t: 'Îmi place să mă joc cu mingea, pentru că alerg cu ea în curte!', s: { obiecte: JUCARII.map((o) => (o.k === 'min' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'bucuros', t: 'Ai răspuns cu o propoziție întreagă și ai spus și de ce. Așa răspundem frumos!', s: { obiecte: JUCARII.map((o) => (o.k === 'min' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Care răspuns e întreg și frumos? Întrebarea: Cu ce te joci?', rostit: 'Care răspuns e întreg și frumos? Întrebarea este: cu ce te joci?', var: ['Mă joc cu păpușa.', 'Păpușa.', 'Nu știu.'], corect: 'Mă joc cu păpușa.', bine: 'Corect! Mă joc cu păpușa este o propoziție întreagă.', rau: 'Răspundem cu o propoziție întreagă: Mă joc cu păpușa.' }, s: { obiecte: JUCARII } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar dacă vreau mașinuța unui coleg?', s: { obiecte: [{ k: 'mas', e: '🚗', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'O ceri politicos: Îmi împrumuți, te rog, mașinuța? Iar când o primești, spui: Mulțumesc!', s: { obiecte: [{ k: 'mas', e: '🚗', x: 312, y: 120, m: 90 }, { k: 'p1', w: 'te rog', box: true, m: 30, x: 210, y: 260, bg: '#bbf7d0' }, { k: 'p2', w: 'mulțumesc', box: true, m: 30, x: 420, y: 260, bg: '#bbf7d0' }] } },
  { c: 'B', q: { text: 'Cum ceri o jucărie?', rostit: 'Cum ceri o jucărie de la un coleg?', var: ['Dă-mi-o!', 'Îmi împrumuți, te rog?', 'O iau eu.'], corect: 'Îmi împrumuți, te rog?', bine: 'Bravo! Cerem politicos, cu te rog.', rau: 'Cerem politicos: Îmi împrumuți, te rog?' }, s: { obiecte: [{ k: 'mas', e: '🚗', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Colegul ți-a dat mingea. Ce spui?', rostit: 'Colegul ți-a dat mingea. Ce spui?', var: ['Mulțumesc!', 'Nimic.', 'Alta!'], corect: 'Mulțumesc!', bine: 'Corect! Spunem mulțumesc.', rau: 'Când primim ceva, spunem: Mulțumesc!' }, s: { obiecte: [{ k: 'min', e: '⚽', x: 312, y: 150, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în dialog vorbim pe rând, ascultăm, răspundem cu propoziții întregi și cerem politicos.', s: { obiecte: [], card: { titlu: '⭐ Dialogul', randuri: ['Vorbim pe rând și ascultăm.', 'Răspundem cu propoziții întregi.', 'Spunem: te rog, mulțumesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'În dialog vorbim pe rând, frumos și politicos.' });
  return [
    e('Ce facem când vorbește colegul?', 'ascultăm', ['strigăm', 'ne întoarcem']),
    e('Care e un răspuns întreg?', 'Îmi place trenulețul.', ['Trenulețul.', 'Hm.']),
    e('Ce cuvinte spunem când cerem ceva?', 'te rog', ['dă-mi', 'repede']),
    e('Ce spunem după ce primim o jucărie?', 'mulțumesc', ['gata', 'alta']),
    e('Cum ne uităm la cel care vorbește?', 'îl privim', ['ne uităm pe geam', 'închidem ochii']),
    e('Vrei să te joci cu un coleg. Ce întrebi?', 'Vrei să ne jucăm?', ['Pleacă!', 'Al meu!']),
  ];
}
