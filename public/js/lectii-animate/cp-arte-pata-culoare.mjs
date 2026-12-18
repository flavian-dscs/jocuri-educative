// Arte vizuale și abilități practice, clasa pregătitoare: Pata de culoare: cu pensula, cu degetul, prin stropire și suflare. Profesor: Penso.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-pata-culoare', titlu: 'Pata de culoare', icon: '🎨', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-pata-de-culoare'] };
export const CAPITOLE = ['Pornim', 'Pensula și degetul', 'Stropim și suflăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi ne jucăm cu pata de culoare. O pată poate deveni un fluture, un nor sau un pește!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu pensula plină de culoare atingem foaia și facem o pată. Mai multe pete pot face o floare.', s: { obiecte: rand([['pensula', '🖌️'], ['floare', '🌼']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Putem picta și cu degetul! Înmuiem vârful degetului în culoare și facem buline: buburuze, mere, struguri.', s: { obiecte: rand([['buburuza', '🐞'], ['mar', '🍎'], ['strugure', '🍇']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Cu degetul fac o omidă din multe buline verzi!' },
  { c: 'B', q: { text: 'Cu ce putem picta în afară de pensulă?', var: ['cu degetul', 'cu nasul', 'cu pantoful'], corect: 'cu degetul', bine: 'Corect! Pictura cu degetul e foarte distractivă.', rau: 'Putem picta și cu degetul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prin stropire: lovim ușor pensula și cad picături mici, ca o ploaie de culoare. Lucrăm cu grijă, pe o foaie pusă pe ziar.', s: { obiecte: [{ k: 'd', e: '💦', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Prin suflare: punem o picătură de culoare și suflăm cu un pai. Culoarea fuge și face crengi ca de copac.', s: { obiecte: rand([['pai', '🥤'], ['copac', '🌳']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cu ce suflăm în picătura de culoare?', var: ['cu un pai', 'cu o lingură', 'cu o carte'], corect: 'cu un pai', bine: 'Bravo! Paiul împinge culoarea pe foaie.', rau: 'Suflăm culoarea cu un pai.' } },
  { c: 'B', q: { text: 'Pe ce punem foaia când stropim cu culoare?', var: ['pe un ziar', 'pe pat', 'pe covor'], corect: 'pe un ziar', bine: 'Corect! Ziarul păstrează masa curată.', rau: 'Punem un ziar dedesubt, ca să nu murdărim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: pata de culoare se face în multe feluri. Privește-o atent și ghicește ce poate deveni!', s: { obiecte: [], card: { titlu: '⭐ Pata de culoare', randuri: ['Cu pensula și cu degetul', 'Prin stropire', 'Prin suflare, cu paiul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pata se face cu pensula, cu degetul, prin stropire sau suflând cu paiul.' });
  return [
    e('🐞 Bulinele buburuzei le facem ușor cu...', 'Bulinele buburuzei le facem ușor cu ce?', 'degetul', ['cotul', 'cartea']),
    e('Picături mici de culoare, ca ploaia, facem prin...', null, 'stropire', ['dormire', 'citire']),
    e('🌳 Suflând culoarea cu paiul, obținem...', 'Suflând culoarea cu paiul, ce obținem?', 'crengi de copac', ['litere', 'cifre']),
    e('Pensula o umplem cu...', null, 'culoare', ['nisip', 'supă']),
    e('Ca să nu murdărim masa, punem dedesubt...', null, 'un ziar', ['o pernă', 'un ghiozdan']),
  ];
}
