// Educație fizică, clasa I: Jocuri cu mingea: minibaschet, minifotbal, minihandbal – regulile de bază. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-jocuri-cu-mingea', titlu: 'Minibaschet, minifotbal, minihandbal', icon: '🏀', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['1-educatie-fizica-jocuri-sportive-minge'] };
export const CAPITOLE = ['Pornim', 'Minibaschet', 'Minifotbal', 'Minihandbal', 'Regula'];

const JOCURI = rand([['bas', '🏀', 'minibaschet'], ['fot', '⚽', 'minifotbal'], ['han', '🤾', 'minihandbal']], 140, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm regulile a trei jocuri cu mingea: minibaschet, minifotbal și minihandbal.', s: { obiecte: JOCURI } },
  { c: 'B', poza: 'arata', t: 'Le jucăm pe terenul de sport sau la sală, în echipe, cu un arbitru. În casă doar învățăm regulile.' },
  { c: 'C', poza: 'gandeste', t: 'De ce se numesc mini?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că sunt pentru copii: terenul e mai mic, mingea e mai ușoară, coșul e mai jos, iar poarta e mai mică.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La minibaschet aruncăm mingea în coș. Ca să înaintăm, batem mingea de podea cu o mână. Asta se numește dribling.', s: { obiecte: cu(JOCURI, 'bas', { lumina: true }), creta: ['dribling = bat mingea de podea'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Dacă alergi ținând mingea în mâini, fără s-o bați de podea, e greșeală. Arbitrul fluieră, iar mingea trece la cealaltă echipă.' },
  { c: 'B', q: { text: 'Cum înaintăm cu mingea la baschet?', var: ['prin dribling', 'cu mingea în brațe', 'cu piciorul'], corect: 'prin dribling', bine: 'Corect! Batem mingea de podea cu o mână.', rau: 'La baschet înaintăm prin dribling: batem mingea de podea.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La minifotbal mingea se joacă cu piciorul. Cu mâna are voie doar portarul, în suprafața din fața porții lui.', s: { obiecte: cu(JOCURI, 'fot', { lumina: true }), creta: ['cu mâna: doar portarul'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Golul se marchează când mingea trece în întregime de linia porții, între bare și pe sub bara de sus.' },
  { c: 'B', q: { text: 'Cine are voie să prindă mingea cu mâna la fotbal?', var: ['portarul', 'oricine', 'nimeni'], corect: 'portarul', bine: 'Bravo! Doar portarul, în fața porții lui.', rau: 'La fotbal doar portarul are voie să prindă mingea cu mâna.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La minihandbal pasăm și aruncăm la poartă cu mâna. Cu mingea în mână facem cel mult trei pași, apoi pasăm, aruncăm sau driblăm.', s: { obiecte: cu(JOCURI, 'han', { lumina: true }), creta: ['cu mingea în mână: cel mult 3 pași'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'În fața porții e o zonă în formă de semicerc. Acolo intră doar portarul. Ceilalți jucători aruncă din afara ei.' },
  { c: 'C', poza: 'bucuros', t: 'Deci la handbal pasez repede, după cel mult trei pași!' },
  { c: 'B', q: { text: 'Câți pași poți face cu mingea în mână la handbal?', var: ['cel mult trei', 'zece', 'câți vreau'], corect: 'cel mult trei', bine: 'Corect! Apoi pasăm, aruncăm sau driblăm.', rau: 'La handbal faci cel mult trei pași cu mingea în mână.' } },
  { c: 'B', poza: 'arata', t: 'La toate trei jocurile ne oprim când fluieră arbitrul. Nu împingem și nu tragem colegii de tricou.', s: { creta: [], obiecte: JOCURI } },
  { c: 'B', q: { text: 'La care joc mingea se joacă cu piciorul?', var: ['minifotbal', 'minibaschet', 'minihandbal'], corect: 'minifotbal', bine: 'Bravo! La fotbal lovim mingea cu piciorul.', rau: 'Cu piciorul se joacă la minifotbal.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la baschet driblăm și aruncăm la coș, la fotbal jucăm cu piciorul, iar la handbal facem cel mult trei pași cu mingea în mână.', s: { obiecte: [], card: { titlu: '⭐ Jocuri cu mingea', randuri: ['Baschet: dribling și coș', 'Fotbal: cu piciorul; portarul, cu mâna', 'Handbal: cel mult 3 pași'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Baschet: dribling și aruncare la coș. Fotbal: cu piciorul, doar portarul cu mâna. Handbal: cu mâna, cel mult trei pași cu mingea.' });
  return [
    e('🏀 Mingea o aruncăm în coș la...', 'La ce joc aruncăm mingea în coș?', 'baschet', ['fotbal', 'handbal']),
    e('Bătutul mingii de podea cu o mână se numește...', null, 'dribling', ['gol', 'fluier']),
    e('⚽ La fotbal, cu mâna are voie doar...', 'La fotbal, cine are voie să joace mingea cu mâna?', 'portarul', ['căpitanul', 'atacantul']),
    e('La handbal, cu mingea în mână facem cel mult...', null, 'trei pași', ['zece pași', 'un salt']),
    e('Când fluieră arbitrul, noi...', null, 'ne oprim', ['fugim cu mingea', 'ne certăm']),
    e('Aceste jocuri le jucăm...', null, 'la sală, pe teren', ['în sufragerie', 'pe stradă']),
  ];
}
