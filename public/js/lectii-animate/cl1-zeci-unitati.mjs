// Matematică și explorarea mediului, clasa I: Zeci și unități (numerele de la 10 la 31). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-zeci-unitati', titlu: 'Zeci și unități: numerele până la 31', icon: '🔟', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: '1-matematica-numere-0-31', joc: '/games/matematica-aventurilor/', programa: ['1-matematica-numere-0-31'] };
export const CAPITOLE = ['Pornim', 'O zece', 'Încearcă tu', 'Regula'];

// zecile: cartonașe albastre „10”; unitățile: bile galbene
const numar = (p, zeci, unit, y = 120) => {
  const z = Array.from({ length: zeci }, (_, i) => ({ k: `${p}z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 40, x: 80 + i * 96, y }));
  const start = 80 + zeci * 96 + 10;
  const u = Array.from({ length: unit }, (_, i) => ({ k: `${p}u${i}`, e: '🟡', x: start + i * 50, y, m: 40 }));
  return [...z, ...u];
};
const creioane = (n, y = 110) => Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e: '✏️', x: 50 + i * 40 + (i >= 10 ? 30 : 0), y, m: 36 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm cum sunt făcute numerele mai mari decât zece.' },
  { c: 'C', poza: 'gandeste', t: 'Am treisprezece creioane. Cum le număr mai repede?', s: { obiecte: creioane(13) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem un pachet cu zece creioane. Zece unități formează un grup de zece!', s: { obiecte: creioane(13).map((o, i) => (i < 10 ? { ...o, lumina: true } : o)), creta: ['10 unități = 1 grup de zece'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pachetul de zece îl desenăm ca un cartonaș albastru. Creioanele rămase sunt unități: bile galbene.', s: { obiecte: numar('a', 1, 3), creta: ['1 zece și 3 unități'] } },
  { c: 'B', poza: 'arata', t: 'O zece și trei unități fac treisprezece. Cifra din stânga ne spune zecile, cifra din dreapta, unitățile.', s: { creta: ['1 zece și 3 unități', '!13 = 10 + 3'] } },
  { c: 'B', q: { text: 'Ce număr este?', rostit: 'Două zeci și cinci unități. Ce număr este?', var: [25, 52, 7], corect: 25, bine: 'Bravo! Două zeci și cinci unități fac douăzeci și cinci.', rau: 'Zecile se scriu primele: doi, apoi unitățile: cinci. Douăzeci și cinci.' }, s: { obiecte: numar('b', 2, 5), creta: ['? zeci și ? unități'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar treizeci cum arată? Are unități?', s: { obiecte: numar('c', 3, 0), creta: ['30 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Treizeci are trei zeci și zero unități. De aceea scriem un zero în dreapta.', s: { creta: ['!30 = 3 zeci + 0 unități'] } },
  { c: 'B', q: { text: 'Câte zeci are numărul 17?', rostit: 'Câte zeci are numărul șaptesprezece?', var: [1, 7, 17], corect: 1, bine: 'Corect! Șaptesprezece are o zece și șapte unități.', rau: 'Cifra din stânga ne spune zecile: unu. O zece și șapte unități.' }, s: { obiecte: numar('d', 1, 7), creta: ['17 = ? zeci + 7 unități'] } },
  { c: 'B', q: { text: 'Ce număr are 3 zeci și 1 unitate?', rostit: 'Ce număr are trei zeci și o unitate?', var: [13, 31, 30], corect: 31, bine: 'Perfect! Treizeci și unu.', rau: 'Trei zeci înseamnă treizeci, și încă o unitate: treizeci și unu.' }, s: { obiecte: numar('e', 3, 1), creta: ['3 zeci + 1 unitate = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi număr pachetele de zece, apoi unitățile rămase.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: în numerele de două cifre, prima cifră arată zecile, a doua arată unitățile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Zeci și unități', randuri: ['10 unități fac 1 zece.', 'Prima cifră: zecile. A doua: unitățile.', '24 = 2 zeci și 4 unități.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prima cifră arată zecile, a doua arată unitățile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('1 zece + 4 unități = ?', 'O zece și patru unități', 14, [41, 5]),
    e('2 zeci + 0 unități = ?', 'Două zeci și zero unități', 20, [2, 12]),
    e('Câte unități are 19?', 'Câte unități are numărul nouăsprezece?', 9, [1, 19]),
    e('Câte zeci are 28?', 'Câte zeci are numărul douăzeci și opt?', 2, [8, 28]),
    e('3 zeci + 1 unitate = ?', 'Trei zeci și o unitate', 31, [13, 4]),
    e('2 zeci + 6 unități = ?', 'Două zeci și șase unități', 26, [62, 8]),
  ];
}
