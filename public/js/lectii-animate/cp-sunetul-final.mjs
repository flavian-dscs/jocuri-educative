// Comunicare în limba română, clasa pregătitoare: Cu ce sunet se termină cuvântul? Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sunetul-final', titlu: 'Cu ce sunet se termină cuvântul?', icon: '🔚', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-sunetul-final'] };
export const CAPITOLE = ['Pornim', 'Ultimul sunet', 'La fel la sfârșit', 'Regula'];

// desenele pe un rând și, alături, litera sunetului final
const desene = (lista, y = 140, x0 = 150, pas = 150) => lista.map(([k, e]) => ({ k, e, y, m: 96 })).map((o, i) => ({ ...o, x: x0 + i * pas }));
const litera = (L, x = 520, y = 140, alt = {}) => ({ k: 'litera', w: L, box: true, m: 80, x, y, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să găsești primul sunet. Azi ascultăm cum se termină un cuvânt.' },
  { c: 'C', poza: 'gandeste', t: 'Adică ultimul sunet pe care îl spun?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Spunem cuvântul rar și ascultăm sfârșitul. Ascultă: pom. Pom se termină cu sunetul m.', s: { obiecte: [...desene([['pom', '🌳']], 140, 220), litera('M', 440)] } },
  { c: 'B', poza: 'arata', t: 'Ascultă și acum: cal. Cal se termină cu sunetul l.', s: { obiecte: [...desene([['cal', '🐴']], 140, 220), litera('L', 440)] } },
  { c: 'B', q: { text: 'Cu ce sunet se termină cuvântul „urs”?', rostit: 'Ascultă: urs. Cu ce sunet se termină?', var: ['S', 'U', 'R'], corect: 'S', bine: 'Corect! Urs se termină cu sunetul s.', rau: 'Ascultă din nou: urs. Ultimul sunet este s.' }, s: { obiecte: [...desene([['urs', '🐻']], 140, 220), litera('?', 440)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, două cuvinte se termină cu același sunet. Nas și urs se termină amândouă cu sunetul s.', s: { obiecte: [...desene([['nas', '👃'], ['urs', '🐻']]), litera('S', 520, 140, { lumina: true })] } },
  { c: 'C', poza: 'bucuros', t: 'Și ananas se termină cu s!', s: { obiecte: [...desene([['nas', '👃'], ['urs', '🐻'], ['ananas', '🍍']], 140, 110, 140), litera('S', 540, 140, { lumina: true })] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Nas, urs, ananas: toate se termină cu sunetul s.' },
  { c: 'B', q: { text: 'Care cuvânt se termină cu sunetul „m”?', rostit: 'Care cuvânt se termină cu sunetul m: pom, pisică sau pește?', var: ['🌳', '🐱', '🐟'], corect: '🌳', bine: 'Da! Pom se termină cu sunetul m.', rau: 'Pom se termină cu sunetul m. Pisică și pește se termină altfel.' }, s: { obiecte: [litera('M', 312, 140)] } },
  { c: 'B', q: { text: 'Cu ce sunet se termină cuvântul „lup”?', rostit: 'Ascultă: lup. Cu ce sunet se termină?', var: ['P', 'L', 'U'], corect: 'P', bine: 'Perfect! Lup se termină cu sunetul p.', rau: 'Ascultă rar: lup. Ultimul sunet este p.' }, s: { obiecte: [...desene([['lup', '🐺']], 140, 220), litera('?', 440)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: spunem cuvântul rar și ascultăm ultimul sunet.', s: { obiecte: [], card: { titlu: '⭐ Sunetul final', randuri: ['Spunem cuvântul rar.', 'Ascultăm ultimul sunet.', 'pom: m · cal: l · urs: s · lup: p'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, corect, alte) => ({ q: `Ultimul sunet? ${emoji} ${cuv}`, rostit: `Cu ce sunet se termină cuvântul ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă ultimul sunet.' });
  return [
    e('🐴', 'cal', 'L', ['C', 'A']),
    e('🌳', 'pom', 'M', ['P', 'O']),
    e('🐺', 'lup', 'P', ['L', 'U']),
    e('👃', 'nas', 'S', ['N', 'A']),
    e('🦊', 'vulpe', 'E', ['V', 'P']),
    e('🐸', 'broască', 'Ă', ['B', 'C']),
  ];
}
