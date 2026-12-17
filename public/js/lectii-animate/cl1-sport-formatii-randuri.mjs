// Educație fizică, clasa I: Formații: linie pe un rând și pe două rânduri, coloană câte unul; alinierea și distanța. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-formatii-randuri', titlu: 'Pe un rând, pe două rânduri, în coloană', icon: '📏', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['1-educatie-fizica-formatii-randuri'] };
export const CAPITOLE = ['Pornim', 'Linia pe un rând', 'Pe două rânduri', 'Coloana câte unul', 'Regula'];

// o linie de copii, de la cel mai înalt la cel mai scund (tălpile pe aceeași linie)
const linie = (y = 230, lum = false) => [110, 98, 88, 78, 70].map((m, i) => ({ k: `c${i}`, e: '🧍', m, x: 104 + i * 104, y: y - Math.round(m / 2), lumina: lum }));
// două rânduri: copiii cu „doi” trec în spatele colegilor cu „unu”
const douaRanduri = [
  ...rand([['c0', '🧍', '1'], ['c2', '🧍', '1'], ['c4', '🧍', '1']], 230, { m: 80 }),
  ...rand([['c1', '🧍', '2'], ['c3', '🧍', '2'], ['c5', '🧍', '2']], 110, { m: 80 }),
];
// coloana câte unul, cu distanța de un braț între copii
const coloana = [0, 1, 2, 3].map((i) => ({ k: `c${i}`, e: '🧍', m: 70, x: 312, y: 60 + i * 85 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm să ne aliniem frumos, ca adevărații sportivi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La începutul orei ne adunăm în linie pe un rând, în ordinea înălțimii. Stăm umăr lângă umăr, cu fața spre profesor.', s: { obiecte: linie(), creta: ['Linie pe un rând'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'La comanda „La dreapta, aliniați!” întoarcem capul spre dreapta și ne potrivim locul, până când linia e dreaptă ca o riglă. La comanda „Fix!” privim din nou înainte.', s: { obiecte: linie(230, true), creta: ['La dreapta, aliniați!   …   Fix!'], cretaY: 320 } },
  { c: 'B', q: { text: 'La comanda „Fix!”, unde privim?', rostit: 'La comanda Fix, unde privim?', var: ['înainte', 'spre dreapta', 'în jos'], corect: 'înainte', bine: 'Corect! Capul revine și privim înainte.', rau: 'La comanda Fix, capul revine și privim înainte.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Din linie pe un rând putem face două rânduri. Întâi numărăm pe rând: unu, doi, unu, doi.', s: { obiecte: rand([['c0', '🧍', '1'], ['c1', '🧍', '2'], ['c2', '🧍', '1'], ['c3', '🧍', '2'], ['c4', '🧍', '1'], ['c5', '🧍', '2']], 200, { m: 80 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cei cu unu rămân pe loc. Cei cu doi fac un pas înapoi și unul în lateral, ca să ajungă exact în spatele unui coleg.', s: { obiecte: douaRanduri } },
  { c: 'C', poza: 'gandeste', t: 'Deci cei din rândul al doilea văd doar ceafa colegului din față?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Fiecare stă în spatele unui coleg, iar rândurile sunt drepte și egale.' },
  { c: 'B', q: { text: 'La numărătoarea unu, doi, cine face pasul înapoi?', var: ['cei cu doi', 'cei cu unu', 'toată lumea'], corect: 'cei cu doi', bine: 'Bravo! Cei cu unu rămân pe loc.', rau: 'Pasul înapoi îl fac cei care au spus doi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În coloană câte unul stăm unul în spatele altuia, la distanța unui braț. Întindem brațul înainte și abia atingem umărul colegului.', s: { obiecte: coloana } },
  { c: 'B', poza: 'arata', t: 'Când mergem în coloană, păstrăm distanța și pasul colegului din față. Așa nu călcăm pe nimeni pe călcâie.' },
  { c: 'B', q: { text: 'Ce distanță păstrăm în coloană?', var: ['un braț', 'un pas de uriaș', 'deloc'], corect: 'un braț', bine: 'Corect! Brațul întins ne arată distanța.', rau: 'În coloană păstrăm distanța de un braț.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să exersez acasă, cu jucăriile mele?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Așază-le în linie pe un rând, apoi pe două rânduri, apoi în coloană.', s: { obiecte: rand([['j1', '🧸'], ['j2', '🚗'], ['j3', '🦖'], ['j4', '🪀']], 180, { m: 70 }) } },
  { c: 'B', q: { text: 'Pe două rânduri, unde stă copilul din rândul al doilea?', var: ['în spatele unui coleg', 'în fața rândului', 'oriunde'], corect: 'în spatele unui coleg', bine: 'Bravo! Exact în spatele lui.', rau: 'Copilul din rândul al doilea stă exact în spatele unui coleg.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în linie ne aliniem, pe două rânduri numărăm unu, doi, iar în coloană păstrăm un braț distanță.', s: { obiecte: [], card: { titlu: '⭐ Formațiile', randuri: ['Linie: aliniați! … fix!', 'Două rânduri: 1, 2', 'Coloană: un braț distanță'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În linie ne aliniem și privim înainte la „Fix!”. Pe două rânduri, cei cu doi trec în spate. În coloană stăm la un braț distanță.' });
  return [
    e('În linie pe un rând ne așezăm în ordinea...', null, 'înălțimii', ['culorii hainelor', 'prenumelui']),
    e('📏 La comanda „Fix!”, privim...', 'La comanda Fix, unde privim?', 'înainte', ['spre dreapta', 'în sus']),
    e('La numărătoarea unu, doi, pasul înapoi îl fac...', null, 'cei cu doi', ['cei cu unu', 'toți']),
    e('În coloană, între noi păstrăm distanța de un...', null, 'braț', ['deget', 'teren']),
    e('Unul în spatele altuia, pe un singur șir, este...', null, 'coloana câte unul', ['linia', 'cercul']),
    e('La „La dreapta, aliniați!”, capul se întoarce spre...', 'La comanda la dreapta, aliniați, spre ce parte se întoarce capul?', 'dreapta', ['stânga', 'tavan']),
  ];
}
