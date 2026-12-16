// Comunicare în limba română, clasa pregătitoare: Primul sunet din cuvânt (a, o, u, e). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-primul-sunet', titlu: 'Cu ce sunet începe cuvântul?', icon: '🔤', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-sunetul-initial'] };
export const CAPITOLE = ['Pornim', 'Ascultăm', 'Încearcă tu', 'Regula'];

// desenele pe un rând și, alături, litera sunetului
const desene = (lista, y = 140, x0 = 150, pas = 150) => lista.map(([k, e], i) => ({ k, e, x: x0 + i * pas, y, m: 96 }));
const litera = (L, x = 520, y = 140, alt = {}) => ({ k: 'litera', w: L, box: true, m: 80, x, y, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ascultăm foarte atent cum începe un cuvânt.' },
  { c: 'C', poza: 'gandeste', t: 'Cum începe? Adică primul lucru pe care îl spun?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact, primul sunet! Ascultă: avion. Avion începe cu sunetul a.', s: { obiecte: [...desene([['avion', '✈️', 'avion']]), litera('A')] } },
  { c: 'B', poza: 'arata', t: 'Ascultă și acum: albină. Și albina începe tot cu sunetul a.', s: { obiecte: [...desene([['avion', '✈️', 'avion'], ['albina', '🐝', 'albină']]), litera('A', 520, 140, { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul ou începe cu sunetul o. La fel și oaia: o, oaie.', s: { obiecte: [...desene([['ou', '🥚', 'ou'], ['oaie', '🐑', 'oaie']]), litera('O')] } },
  { c: 'B', q: { text: 'Cu ce sunet începe cuvântul „urs”?', rostit: 'Ascultați: urs. Cu ce sunet începe?', var: ['U', 'A', 'O'], corect: 'U', bine: 'Corect! Urs începe cu sunetul u.', rau: 'Ascultă din nou: urs. Primul sunet este u.' }, s: { obiecte: [...desene([['urs', '🐻', 'urs']], 140, 220), litera('?', 440)] } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Și elefantul începe cu e!', s: { obiecte: [...desene([['elefant', '🐘', 'elefant']], 140, 220), litera('E', 440)] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Elefant începe cu sunetul e.' },
  { c: 'B', q: { text: 'Care cuvânt începe cu sunetul „o”?', rostit: 'Care cuvânt începe cu sunetul o: ou, măr sau casă?', var: ['🥚', '🍎', '🏠'], corect: '🥚', bine: 'Da! Ou începe cu sunetul o.', rau: 'Ou începe cu sunetul o. Măr și casă încep cu alte sunete.' }, s: { obiecte: [litera('O', 312, 140)] } },
  { c: 'B', q: { text: 'Cu ce sunet începe cuvântul „umbrelă”?', rostit: 'Ascultați: umbrelă. Cu ce sunet începe?', var: ['U', 'E', 'A'], corect: 'U', bine: 'Perfect! Umbrelă începe cu sunetul u, ca urs.', rau: 'Ascultă rar: umbrelă. Primul sunet este u, ca la urs.' }, s: { obiecte: [...desene([['umbrela', '☂️', 'umbrelă']], 140, 220), litera('?', 440)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: spunem cuvântul rar și ascultăm primul sunet.', s: { obiecte: [], card: { titlu: '⭐ Primul sunet', randuri: ['Spunem cuvântul rar.', 'Ascultăm primul sunet.', 'a: avion · o: ou · u: urs · e: elefant'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, corect, alte) => ({ q: `Primul sunet? ${emoji} ${cuv}`, rostit: `Cu ce sunet începe cuvântul ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă primul sunet.' });
  return [
    e('🦔', 'arici', 'A', ['O', 'U']),
    e('👂', 'ureche', 'U', ['E', 'A']),
    e('🚁', 'elicopter', 'E', ['A', 'O']),
    e('🪞', 'oglindă', 'O', ['U', 'E']),
    e('🍍', 'ananas', 'A', ['E', 'U']),
    e('🥚', 'ou', 'O', ['A', 'U']),
  ];
}
