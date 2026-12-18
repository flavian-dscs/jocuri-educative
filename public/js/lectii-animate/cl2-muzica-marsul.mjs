// Muzică și mișcare, clasa a II-a: Marșul și pasul cadențat: numărăm în doi (unu apăsat, doi ușor), pornim cu stângul,
// brațele merg invers decât picioarele, mărșăluim în coloană și pe loc, ne oprim toți odată. Profesor: Noti.
import { rand, randCuv, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-marsul', titlu: 'Marșul: pasul cadențat', icon: '🥁', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-marsul'] };
export const CAPITOLE = ['Pornim', 'Unu, doi', 'Pasul cadențat', 'În coloană', 'Regula'];

const BATAI = [
  { k: 'b1', w: 'UNU', box: true, bg: '#fecdd3', m: 38, x: 125, y: 150 },
  { k: 'b2', w: 'doi', box: true, bg: '#e5e7eb', m: 24, x: 250, y: 150 },
  { k: 'b3', w: 'UNU', box: true, bg: '#fecdd3', m: 38, x: 375, y: 150 },
  { k: 'b4', w: 'doi', box: true, bg: '#e5e7eb', m: 24, x: 500, y: 150 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi mergem în pas de marș, toți deodată, cu pasul cadențat!', s: { obiecte: rand([['toba', '🥁'], ['soldat', '💂'], ['pasi', '👣']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Marșul se numără în doi: unu, doi, unu, doi. Bătaia unu e mai apăsată, iar bătaia doi e mai ușoară.', s: { obiecte: BATAI } },
  { c: 'B', poza: 'arata', t: 'Toba ne ajută să ținem pasul: bum apăsat pe unu, bum mai ușor pe doi. Bătăile vin la distanțe egale, ca tic-tacul ceasului.', s: { obiecte: [...BATAI, { k: 'toba', e: '🥁', x: 312, y: 290, m: 90 }] } },
  { c: 'B', q: { text: 'Cum numărăm la marș?', var: ['unu, doi', 'unu, doi, trei', 'la întâmplare'], corect: 'unu, doi', bine: 'Corect! Unu apăsat, doi mai ușor.', rau: 'Marșul se numără în doi: unu, doi, unu, doi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasul cadențat înseamnă că toți pășim în același timp, pe bătăi egale. Pornim mereu cu piciorul stâng, pe bătaia unu.', s: { obiecte: coloanaCuv([['st', 'stâng  →  UNU'], ['dr', 'drept  →  doi']], 140, { m: 32 }, 100).map((o, i) => ({ ...o, bg: i ? '#e5e7eb' : '#fecdd3' })) } },
  { c: 'C', poza: 'gandeste', t: 'Deci piciorul stâng pe unu și piciorul drept pe doi?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Stâng, drept, stâng, drept. Așa, pașii tuturor sună ca un singur pas.', s: { obiecte: randCuv([['p1', 'stâng'], ['p2', 'drept'], ['p3', 'stâng'], ['p4', 'drept']], 150, { m: 28 }) } },
  { c: 'B', q: { text: 'Cu ce picior pornim marșul?', var: ['cu stângul', 'cu dreptul', 'cu amândouă'], corect: 'cu stângul', bine: 'Bravo! Stângul pornește, pe bătaia unu.', rau: 'Marșul îl pornim cu piciorul stâng, pe bătaia unu.' } },
  { c: 'B', poza: 'arata', t: 'Și brațele se mișcă. Când pășește piciorul stâng, vine înainte brațul drept. Brațele merg invers decât picioarele, ca atunci când mergi pe stradă.' },
  { c: 'B', q: { text: 'Pășim cu piciorul stâng. Ce braț vine înainte?', var: ['brațul drept', 'brațul stâng', 'niciunul'], corect: 'brațul drept', bine: 'Corect! Brațele merg invers decât picioarele.', rau: 'Când pășește stângul, vine înainte brațul drept.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mărșăluim în coloană, unul după altul. Păstrăm distanța față de colegul din față, ca să nu-l călcăm pe călcâie.', s: { obiecte: rand([['c1', '🧒'], ['c2', '👧'], ['c3', '👦'], ['c4', '🧑']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Putem mărșălui și pe loc: ridicăm genunchii, dar nu înaintăm. Când muzica se termină, ne oprim toți odată și alăturăm piciorul.' },
  { c: 'C', poza: 'bucuros', t: 'La serbare putem intra pe scenă în pas de marș!' },
  { c: 'B', poza: 'bucuros', t: 'Da! Marșul se aude la parade, la deschiderea serbărilor și de Ziua Națională, pe întâi decembrie.', s: { obiecte: rand([['steag', '🇷🇴'], ['toba', '🥁'], ['soldat', '💂']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'În coloană, de ce păstrăm distanța față de colegul din față?', var: ['să nu-l călcăm', 'să ajungem primii', 'să ne ascundem'], corect: 'să nu-l călcăm', bine: 'Corect! Așa mergem în siguranță, toți în pas.', rau: 'Păstrăm distanța ca să nu-l călcăm pe colegul din față.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la marș numărăm unu, doi, pornim cu stângul și pășim toți deodată, cu brațele invers decât picioarele.', s: { obiecte: [], card: { titlu: '⭐ Marșul', randuri: ['Numărăm în doi: UNU, doi', 'Pornim cu stângul, pe bătaia unu', 'Brațele merg invers decât picioarele', 'În coloană păstrăm distanța'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La marș numărăm unu, doi. Pornim cu piciorul stâng, pe bătaia unu, și pășim toți deodată.' });
  return [
    e('Marșul se numără...', null, 'unu, doi', ['unu, doi, trei', 'până la zece']),
    e('Pornim marșul cu piciorul...', null, 'stâng', ['drept']),
    e('La marș, bătaia unu este...', null, 'mai apăsată', ['mai ușoară', 'tăcută']),
    e('💂 Pasul cadențat înseamnă că pășim...', 'Ce înseamnă pasul cadențat? Pășim...', 'toți deodată', ['fiecare cum vrea', 'în salturi']),
    e('Pășim cu stângul. Vine înainte brațul...', null, 'drept', ['stâng']),
    e('🥁 Ce instrument ține pasul la marș?', 'Ce instrument ține pasul la marș?', 'toba', ['harpa', 'pianul']),
  ];
}
