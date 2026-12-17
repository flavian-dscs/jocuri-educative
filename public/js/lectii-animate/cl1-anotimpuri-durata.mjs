// Matematică și explorarea mediului, clasa I: Anotimpurile; fiecare are câte 3 luni; cât durează un anotimp. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-anotimpuri-durata', titlu: 'Anotimpurile: cât durează și ce luni au', icon: '🍂', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-anotimpuri-durata'] };
export const CAPITOLE = ['Pornim', 'Câte luni', 'Lunile lor', 'Cât durează', 'Regula'];

// patru coloane: anotimpul sus, cele trei luni ale lui dedesubt
const ANOT = [
  ['pr', '🌸', 'primăvara', ['martie', 'aprilie', 'mai'], '#bbf7d0'],
  ['va', '☀️', 'vara', ['iunie', 'iulie', 'august'], '#fde68a'],
  ['to', '🍂', 'toamna', ['septembrie', 'octombrie', 'noiembrie'], '#fed7aa'],
  ['ia', '⛄', 'iarna', ['decembrie', 'ianuarie', 'februarie'], '#bfdbfe'],
];
const X = [84, 240, 396, 552];
const coloane = (cate = 4, ascuns = null) => ANOT.slice(0, cate).flatMap(([k, e, l, luni, bg], i) => [
  { k, e, l, x: X[i], y: 60, m: 50 },
  ...luni.map((w, j) => ({ k: `${k}${j}`, w: ascuns === k ? '?' : w, box: true, m: 18, bg: ascuns === k ? '#fecaca' : bg, x: X[i], y: 150 + j * 56 })),
]);
const PATRU = rand(ANOT.map(([k, e, l]) => [k, e, l]), 130, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm ce luni are fiecare anotimp și cât durează un anotimp.' },
  { c: 'C', poza: 'bucuros', t: 'Știu anotimpurile: primăvara, vara, toamna și iarna!', s: { obiecte: PATRU } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bravo! Fiecare anotimp durează trei luni. Patru anotimpuri a câte trei luni fac douăsprezece luni: un an întreg.', s: { creta: ['3 + 3 + 3 + 3 = 12 luni'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte luni durează un anotimp?', var: [3, 4, 12], corect: 3, bine: 'Corect! Fiecare anotimp are trei luni.', rau: 'Fiecare anotimp are trei luni. Patru anotimpuri fac împreună douăsprezece luni.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Primăvara are lunile martie, aprilie și mai. Vara are lunile iunie, iulie și august.', s: { obiecte: coloane(2), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Toamna are septembrie, octombrie și noiembrie. Iarna are decembrie, ianuarie și februarie. Iarna începe într-un an și se termină în anul următor!', s: { obiecte: coloane(4) } },
  { c: 'B', q: { text: 'În ce anotimp este luna iulie?', var: ['vara', 'primăvara', 'toamna'], corect: 'vara', bine: 'Bravo! Iunie, iulie și august sunt lunile de vară.', rau: 'Vara are lunile iunie, iulie și august. Iulie este o lună de vară.' } },
  { c: 'B', q: { text: 'Care lună este o lună de iarnă?', var: ['ianuarie', 'martie', 'octombrie'], corect: 'ianuarie', bine: 'Corect! Iarna are decembrie, ianuarie și februarie.', rau: 'Martie este primăvara, octombrie este toamna. Ianuarie este o lună de iarnă.' }, s: { obiecte: coloane(4, 'ia') } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dacă vara are trei luni, cam câte zile ține vara?', s: { obiecte: [{ k: 'va', e: '☀️', l: 'vara', x: 312, y: 110, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'O lună are cam treizeci de zile. Treizeci plus treizeci plus treizeci fac nouăzeci. Așa că un anotimp ține cam nouăzeci de zile.', s: { creta: ['30 + 30 + 30 = 90 de zile'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ce durează mai mult?', var: ['un anotimp', 'o lună', 'o săptămână'], corect: 'un anotimp', bine: 'Bravo! Un anotimp are trei luni, deci durează mai mult decât o lună.', rau: 'Un anotimp are trei luni întregi: durează mai mult decât o lună sau o săptămână.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'Suntem în martie. Ce lună va fi peste trei luni?', var: ['iunie', 'mai', 'iulie'], corect: 'iunie', bine: 'Corect! Aprilie, mai, iunie: peste trei luni va fi iunie. Atunci începe vara.', rau: 'Numărăm lunile de după martie: aprilie, mai, iunie. Va fi iunie.' }, s: { obiecte: coloane(2) } },
  { c: 'C', poza: 'bucuros', t: 'Eu m-am născut în ianuarie, deci iarna!', s: { obiecte: [{ k: 'ia', e: '⛄', l: 'iarna', x: 312, y: 140, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare anotimp are câte trei luni, iar împreună fac un an.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Anotimpurile și lunile', randuri: ['Fiecare anotimp are 3 luni.', 'Primăvara începe în martie, vara în iunie.', 'Toamna începe în septembrie, iarna în decembrie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Primăvara: martie, aprilie, mai. Vara: iunie, iulie, august. Toamna: septembrie, octombrie, noiembrie. Iarna: decembrie, ianuarie, februarie.' });
  return [
    e('Câte luni are un anotimp?', null, 3, [4, 12]),
    e('În ce anotimp este luna octombrie?', null, 'toamna', ['vara', 'iarna']),
    e('Care lună este o lună de primăvară?', null, 'aprilie', ['august', 'decembrie']),
    e('Cu ce lună începe vara?', null, 'iunie', ['mai', 'iulie']),
    e('În ce anotimp este luna februarie?', null, 'iarna', ['primăvara', 'toamna']),
    e('Câte luni au 2 anotimpuri?', 'Câte luni au două anotimpuri?', 6, [3, 8]),
  ];
}
