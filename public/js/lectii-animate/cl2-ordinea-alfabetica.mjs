// Comunicare în limba română, clasa a II-a: ordinea alfabetică – ordonăm cuvinte și nume după prima literă,
// iar când prima literă e aceeași, după a doua literă; la ce folosește (dicționar, catalog, bibliotecă). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-ordinea-alfabetica', titlu: 'Ordinea alfabetică', icon: '🔠', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-alfabetul-ordinea-alfabetica'] };
export const CAPITOLE = ['Pornim', 'Prima literă', 'A doua literă', 'Ordonăm', 'Regula'];

// cuvinte așezate pe rând, în ordinea dată; deasupra fiecăruia, litera după care ordonăm
// items: [cheie, cuvânt, literă, emoji?]
const sir = (items, { lum = [], y = 230 } = {}) =>
  items.flatMap(([k, w, lit, e], i) => {
    const x = Math.round((624 * (i + 1)) / (items.length + 1));
    return [
      ...(e ? [{ k: `${k}e`, e, x, y: y - 150, m: 60 }] : []),
      { k: `${k}l`, w: lit, box: true, bg: '#fde68a', m: 30, x, y: y - 75, lumina: lum.includes(k) },
      { k, w, box: true, m: 28, x, y },
    ];
  });

const FRUCTE = [['pa', 'pară', 'P', '🍐'], ['ci', 'cireașă', 'C', '🍒'], ['ma', 'măr', 'M', '🍎']];
const B = [['bi', 'bilet', 'b i', '🎟️'], ['ba', 'bancă', 'b a', '🪑'], ['br', 'broască', 'b r', '🐸']];
const NUME = [['ra', 'Radu', 'R'], ['em', 'Emil', 'E m'], ['bn', 'Bianca', 'B'], ['el', 'Elena', 'E l']];
const ordonat = (lista, chei) => chei.map((k) => lista.find((x) => x[0] === k));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi alfabetul. Azi îl folosim ca să punem cuvintele în ordine alfabetică, ca în dicționar.' },
  { c: 'C', poza: 'gandeste', t: 'Adică după prima literă?' },
  { c: 'B', poza: 'bucuros', t: 'Întâi după prima literă, da. Dar azi aflăm și ce facem când două cuvinte încep cu aceeași literă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite trei cuvinte: pară, cireașă, măr. Ne uităm la prima literă a fiecăruia: literele P, C și M.', s: { obiecte: sir(FRUCTE) } },
  { c: 'B', poza: 'arata', t: 'În alfabet, litera C vine prima, apoi M, apoi P. Deci ordinea este: cireașă, măr, pară.', s: { obiecte: sir(ordonat(FRUCTE, ['ci', 'ma', 'pa']), { lum: ['ci', 'ma', 'pa'] }) } },
  { c: 'B', q: { text: 'Care cuvânt este primul în ordine alfabetică?', var: ['dovleac', 'roșie', 'ardei'], corect: 'ardei', bine: 'Bravo! Litera A este prima în alfabet.', rau: 'Ardei începe cu litera A, care e prima în alfabet. Apoi vin D și R.' }, s: { obiecte: [{ k: 'leg', e: '🫑🎃🍅', x: 312, y: 160, m: 90 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum: bilet, bancă, broască. Toate încep cu litera B! Atunci ne uităm la a doua literă.', s: { obiecte: sir(B) } },
  { c: 'B', poza: 'arata', t: 'A doua literă este, pe rând: litera I, litera A și litera R. În alfabet, A vine primul, apoi I, apoi R. Deci: bancă, bilet, broască.', s: { obiecte: sir(ordonat(B, ['ba', 'bi', 'br']), { lum: ['ba', 'bi', 'br'] }) } },
  { c: 'C', poza: 'bucuros', t: 'E ca la o cursă: dacă primii sunt la egalitate, decide al doilea!' },
  { c: 'B', q: { text: 'Care cuvânt este primul în ordine alfabetică: munte, mare sau minge?', var: ['mare', 'minge', 'munte'], corect: 'mare', bine: 'Corect! Toate încep cu M, iar a doua literă, A, vine prima.', rau: 'Toate încep cu M. Ne uităm la a doua literă: A, I, U. Litera A vine prima, deci mare.' }, s: { obiecte: [{ k: 'leg', e: '🏔️🌊⚽', x: 312, y: 160, m: 90 }] } },
  { c: 'B', q: { text: 'Care cuvânt este primul în ordine alfabetică: soare, sanie, stea?', var: ['sanie', 'soare', 'stea'], corect: 'sanie', bine: 'Bravo! A doua literă din sanie este A.', rau: 'Toate încep cu S. A doua literă: O, A, T. Litera A vine prima, deci sanie.' }, s: { obiecte: [{ k: 'leg', e: '☀️🛷⭐', x: 312, y: 160, m: 90 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ordonăm o listă de nume de colegi: Radu, Emil, Bianca, Elena.', s: { obiecte: sir(NUME) } },
  { c: 'B', poza: 'arata', t: 'Întâi după prima literă: literele B, E și R. Elena și Emil încep amândoi cu E, așa că ne uităm la a doua literă: L vine înaintea lui M. Lista corectă: Bianca, Elena, Emil, Radu.', s: { obiecte: sir(ordonat(NUME, ['bn', 'el', 'em', 'ra']), { lum: ['el', 'em'] }) } },
  { c: 'B', q: { text: 'Cine este primul în ordine alfabetică: Ioana, Ilie sau Tudor?', var: ['Ilie', 'Ioana', 'Tudor'], corect: 'Ilie', bine: 'Perfect! Ilie și Ioana încep cu I, dar L vine înaintea lui O.', rau: 'Ilie și Ioana încep cu I. A doua literă: L și O. Litera L vine prima, deci Ilie.' } },
  { c: 'B', poza: 'bucuros', t: 'La ce ne ajută? În dicționar, în catalog sau în lista de la bibliotecă găsim repede un cuvânt sau un nume.', s: { obiecte: [{ k: 'dic', e: '📖', x: 200, y: 170, m: 110, l: 'dicționarul' }, { k: 'bib', e: '📚', x: 424, y: 170, m: 110, l: 'biblioteca' }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum punem cuvintele în ordine alfabetică.', s: { obiecte: [], card: { titlu: '⭐ Ordinea alfabetică', randuri: ['Ne uităm la prima literă: cireașă, măr, pară.', 'Dacă prima e aceeași, ne uităm la a doua: bancă, bilet, broască.', 'Așa sunt așezate cuvintele în dicționar.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Compară prima literă. Dacă e aceeași, compară a doua literă.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care cuvânt este primul în ordine alfabetică?', 'creion', ['penar', 'ghiozdan']),
    e('Care cuvânt este ultimul în ordine alfabetică?', 'zebră', ['urs', 'vulpe']),
    e('Care cuvânt este primul în ordine alfabetică?', 'fazan', ['fluture', 'furnică']),
    e('Care cuvânt este primul în ordine alfabetică?', 'pește', ['pisică', 'porc']),
    e('Care cuvânt este primul în ordine alfabetică?', 'lapte', ['lămâie', 'lup'], 'Litera A vine înaintea literei Ă.'),
    e('La ce literă ne uităm când prima literă e aceeași?', 'la a doua', ['la ultima', 'la prima']),
  ];
}
