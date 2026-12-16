// Limba română, clasa a III-a: Substantivul. Substantive comune și proprii. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-substantivul', titlu: 'Substantivul: numele tuturor lucrurilor', icon: '📛', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: '3-romana-substantivul', joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Ce denumește', 'Comune și proprii', 'Regula'];

const desen = (lista, y = 110) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y, m: 80 }, { k: `${k}w`, w, box: true, bg: '#bfdbfe', m: 26, x, y: y + 95 }];
});

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem cea mai mare familie de cuvinte: substantivele.' },
  { c: 'C', poza: 'gandeste', t: 'Substantive? Ce cuvânt lung!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Substantivele sunt numele a tot ce ne înconjoară. Denumesc ființe: copil, pisică, fluture.', s: { obiecte: desen([['co', '🧒', 'copil'], ['pi', '🐈', 'pisică'], ['fl', '🦋', 'fluture']]) } },
  { c: 'B', poza: 'arata', t: 'Denumesc lucruri: carte, bancă, minge. Și fenomene ale naturii: ploaie, zăpadă, curcubeu.', s: { obiecte: [...desen([['ca', '📕', 'carte'], ['ba', '🪑', 'bancă'], ['mi', '⚽', 'minge']], 80), ...desen([['pl', '🌧️', 'ploaie'], ['za', '❄️', 'zăpadă'], ['cu', '🌈', 'curcubeu']], 250)].map((o) => ({ ...o, m: o.e ? 56 : 22, y: o.w ? o.y - 25 : o.y })) } },
  { c: 'B', q: { text: 'Care cuvânt este substantiv?', var: ['masă', 'aleargă', 'frumos'], corect: 'masă', bine: 'Bravo! Masă denumește un lucru.', rau: 'Masă este numele unui lucru. Aleargă arată o acțiune, frumos o însușire.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Substantivele sunt de două feluri. Cele comune denumesc orice obiect dintr-un grup: oraș, râu, câine. Se scriu cu literă mică.', s: { obiecte: desen([['or', '🏙️', 'oraș'], ['ra', '🏞️', 'râu'], ['ca', '🐕', 'câine']]) } },
  { c: 'B', poza: 'arata', t: 'Cele proprii denumesc un anumit obiect, cu numele lui: Cluj, Dunărea, Azorel. Se scriu cu literă mare.', s: { obiecte: desen([['or', '🏙️', 'Cluj'], ['ra', '🏞️', 'Dunărea'], ['ca', '🐕', 'Azorel']]).map((o) => (o.w ? { ...o, bg: '#fde68a' } : o)) } },
  { c: 'C', poza: 'bucuros', t: 'Deci fată este substantiv comun, iar Maria este substantiv propriu!' },
  { c: 'B', q: { text: 'Care este substantiv propriu?', rostit: 'Care dintre aceste cuvinte este substantiv propriu?', var: ['munte', 'Carpați', 'pădure'], corect: 'Carpați', bine: 'Corect! Carpați este numele unor munți anume.', rau: 'Carpați este numele propriu al munților noștri, scris cu literă mare.' }, s: { obiecte: [{ k: 'mt', e: '🏔️', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: 'Câte substantive sunt? „Ana citește o carte în parc.”', rostit: 'Câte substantive sunt în propoziția: Ana citește o carte în parc?', var: [2, 3, 4], corect: 3, bine: 'Perfect! Ana, carte și parc.', rau: 'Căutăm numele: Ana, carte, parc. Sunt trei substantive.' }, s: { obiecte: [{ k: 'p', w: 'Ana citește o carte în parc.', box: true, m: 30, x: 312, y: 150 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce este substantivul.', s: { obiecte: [], card: { titlu: '⭐ Substantivul', randuri: ['Denumește ființe, lucruri, fenomene ale naturii.', 'Comun: copil, oraș (literă mică).', 'Propriu: Maria, Iași (literă mare).'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Substantivul este numele unei ființe, al unui lucru sau al unui fenomen.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care e substantiv?', 'Care cuvânt este substantiv?', 'floare', ['verde', 'cântă']),
    e('Care e substantiv propriu?', 'Care cuvânt este substantiv propriu?', 'Mureș', ['râu', 'apă']),
    e('Care e substantiv comun?', 'Care cuvânt este substantiv comun?', 'școală', ['Ion', 'Brașov']),
    e('„vânt” denumește…', 'Ce denumește substantivul vânt?', 'un fenomen', ['o ființă', 'o acțiune']),
    e('Care e substantiv?', 'Care cuvânt este substantiv?', 'elev', ['scrie', 'harnic']),
    e('„Bucegi” este…', 'Bucegi este substantiv comun sau propriu?', 'propriu', ['comun']),
  ];
}
