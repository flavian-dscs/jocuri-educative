// Comunicare în limba română, clasa I: povestim o întâmplare trăită – când, unde, cu cine, ce s-a întâmplat
// în ordine (mai întâi, apoi, după aceea, la sfârșit) și cum ne-am simțit. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-povestim-intamplari', titlu: 'Povestim o întâmplare trăită', icon: '🗨️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-povestim-intamplari-traite'] };
export const CAPITOLE = ['Pornim', 'Când, unde, cu cine', 'În ordine', 'Cum m-am simțit', 'Regula'];

const INTREBARI = coloanaCuv([['i1', 'Când?'], ['i2', 'Unde?'], ['i3', 'Cu cine?'], ['i4', 'Ce s-a întâmplat?'], ['i5', 'Cum m-am simțit?']], 70, { m: 24 }, 66);
const ZIUA = rand([['z1', '🐔', '1. mai întâi'], ['z2', '🍎', '2. apoi'], ['z3', '🥧', '3. la sfârșit']], 170, { m: 100 });
const lumina = (lista, k) => lista.map((o) => (o.k === k ? { ...o, lumina: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să povestim o întâmplare trăită, adică ceva ce ni s-a întâmplat chiar nouă.' },
  { c: 'C', poza: 'bucuros', t: 'Pot să povestesc despre duminica trecută, la bunici?' },
  { c: 'B', poza: 'bucuros', t: 'Desigur! Mai întâi îți arăt câteva întrebări care te ajută să nu uiți nimic.', s: { obiecte: INTREBARI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu când și unde: Duminică am fost la bunici, la țară. Apoi spunem cu cine: Am mers cu mama și cu fratele meu.', s: { obiecte: lumina(lumina(lumina(INTREBARI, 'i1'), 'i2'), 'i3') } },
  { c: 'B', q: { text: 'Ce cuvânt spune când s-a întâmplat?', var: ['duminică', 'la țară', 'cu mama'], corect: 'duminică', bine: 'Bravo! Duminică ne spune când.', rau: 'Când? Duminică. La țară ne spune unde, iar cu mama, cu cine.' }, s: { obiecte: [{ k: 'em', e: '📅', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Duminică am mers la bunici, la țară, cu mama și cu sora mea.', s: { obiecte: [{ k: 'em', e: '🏡👵👴', x: 312, y: 160, m: 100 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Apoi spunem ce s-a întâmplat, în ordine. Ne ajută cuvintele: mai întâi, apoi, după aceea, la sfârșit.', s: { obiecte: ZIUA } },
  { c: 'C', poza: 'bucuros', t: 'Mai întâi am hrănit găinile. Apoi am cules mere cu bunicul. La sfârșit, bunica ne-a făcut plăcintă.', s: { obiecte: ZIUA.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', q: { text: 'Ce s-a întâmplat la sfârșit?', var: ['am mâncat plăcintă', 'am hrănit găinile', 'am cules mere'], corect: 'am mâncat plăcintă', bine: 'Corect! La sfârșit a venit plăcinta bunicii.', rau: 'La sfârșit, bunica a făcut plăcintă. Găinile și merele au fost mai înainte.' }, s: { obiecte: lumina(ZIUA, 'z3') } },
  { c: 'B', q: { text: 'Ce cuvinte ne ajută să povestim în ordine?', var: ['apoi, după aceea', 'te rog', 'bună ziua'], corect: 'apoi, după aceea', bine: 'Bravo! Ele leagă întâmplările una de alta.', rau: 'Cuvintele mai întâi, apoi, după aceea și la sfârșit ne ajută să povestim în ordine.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O povestire e mai frumoasă când spunem și cum ne-am simțit: M-am bucurat. Am râs mult. M-am speriat puțin.', s: { obiecte: rand([['s1', '😊', 'm-am bucurat'], ['s2', '😂', 'am râs'], ['s3', '😮', 'm-am speriat']], 170, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'M-am bucurat mult, pentru că plăcinta bunicii este cea mai bună!' },
  { c: 'B', q: { text: 'Ce propoziție spune cum te-ai simțit?', var: ['M-am bucurat mult.', 'Am mers cu trenul.', 'Era duminică.'], corect: 'M-am bucurat mult.', bine: 'Perfect! Ne spune ce ai simțit.', rau: 'M-am bucurat mult ne spune cum te-ai simțit.' } },
  { c: 'B', poza: 'arata', t: 'Când povestim ceva trăit, vorbim despre noi: eu am mers, eu am văzut. Și spunem doar ce s-a întâmplat cu adevărat.', s: { obiecte: [{ k: 'em', e: '🙋', x: 312, y: 150, m: 120 }, { k: 'fr', w: 'Eu am mers… Eu am văzut…', box: true, m: 26, x: 312, y: 290 }] } },
  { c: 'B', poza: 'bucuros', t: 'Acum povestește tu cuiva din familie ce ai făcut ieri. Nu uita de întrebările ajutătoare!', s: { obiecte: INTREBARI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum povestim o întâmplare trăită.', s: { obiecte: [], card: { titlu: '⭐ Povestim o întâmplare', randuri: ['Când, unde și cu cine?', 'Ce s-a întâmplat: mai întâi, apoi, la sfârșit.', 'Cum m-am simțit?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spunem când, unde, cu cine, ce s-a întâmplat în ordine și cum ne-am simțit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce cuvânt spune unde?', null, 'la mare', ['ieri', 'cu tata']),
    e('Ce cuvinte spun cu cine?', null, 'cu bunicul', ['sâmbătă', 'în parc']),
    e('Cu ce cuvinte începem povestirea?', null, 'Mai întâi', ['La sfârșit', 'Apoi']),
    e('Cu ce cuvinte încheiem povestirea?', null, 'La sfârșit', ['Mai întâi', 'Apoi']),
    e('Ce spune cum te-ai simțit?', null, 'Am râs mult.', ['Era vară.', 'Am mers cu mașina.']),
    e('O întâmplare trăită este…', 'O întâmplare trăită este…', 'ce mi s-a întâmplat', ['o poveste inventată', 'un desen animat']),
  ];
}
