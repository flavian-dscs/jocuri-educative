// Limba română, clasa a III-a: Substantivul (ce denumește, cum îl găsim în propoziție). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-substantivul', titlu: 'Substantivul: numele tuturor lucrurilor', icon: '📛', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: '3-romana-substantivul', programa: ['3-romana-substantivul'], joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Ce denumește', 'În propoziție', 'Regula'];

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
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum găsim substantivele într-o propoziție? Întrebăm: cine? sau ce? Bunicul udă florile. Cine udă? Bunicul. Ce udă? Florile.', s: { obiecte: [{ k: 'p', w: 'Bunicul udă florile.', box: true, m: 32, x: 312, y: 80 }, { k: 'b', w: 'cine? bunicul', box: true, bg: '#bfdbfe', m: 24, x: 180, y: 200 }, { k: 'f', w: 'ce? florile', box: true, bg: '#bfdbfe', m: 24, x: 444, y: 200 }] } },
  { c: 'B', poza: 'arata', t: 'Un substantiv poate numi un singur lucru sau mai multe: o floare, multe flori. Un copil, mulți copii. Tot substantive sunt.', s: { obiecte: [...desen([['f1', '🌷', 'o floare'], ['f2', '🌷🌷🌷', 'flori']], 90), ...desen([['c1', '🧒', 'un copil'], ['c2', '🧒🧒🧒', 'copii']], 240)].map((o) => ({ ...o, m: o.e ? 56 : 22, y: o.w ? o.y - 25 : o.y })) } },
  { c: 'C', poza: 'bucuros', t: 'Deci în propoziția Pisica bea lapte, pisica și laptele sunt substantive!' },
  { c: 'B', q: { text: 'Care e substantivul? „Vântul suflă tare.”', rostit: 'Care este substantivul din propoziția: Vântul suflă tare?', var: ['vântul', 'suflă', 'tare'], corect: 'vântul', bine: 'Corect! Ce suflă? Vântul. Vântul denumește un fenomen al naturii.', rau: 'Întrebăm: ce suflă? Vântul. Acesta este substantivul.' }, s: { obiecte: [{ k: 'p', w: 'Vântul suflă tare.', box: true, m: 32, x: 312, y: 90 }, { k: 'v', e: '🌬️', x: 312, y: 220, m: 110 }] } },
  { c: 'B', q: { text: 'Câte substantive sunt? „Ana citește o carte în parc.”', rostit: 'Câte substantive sunt în propoziția: Ana citește o carte în parc?', var: [2, 3, 4], corect: 3, bine: 'Perfect! Ana, carte și parc.', rau: 'Căutăm numele: Ana, carte, parc. Sunt trei substantive.' }, s: { obiecte: [{ k: 'p', w: 'Ana citește o carte în parc.', box: true, m: 30, x: 312, y: 150 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce este substantivul.', s: { obiecte: [], card: { titlu: '⭐ Substantivul', randuri: ['Denumește ființe, lucruri, fenomene ale naturii.', 'Îl găsim întrebând: cine? sau ce?', 'Numește unul sau mai mulți: floare, flori.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Substantivul este numele unei ființe, al unui lucru sau al unui fenomen.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care e substantiv?', 'Care cuvânt este substantiv?', 'floare', ['verde', 'cântă']),
    e('Substantivul din „Ploaia udă câmpul.”', 'Care cuvânt este substantiv în propoziția: Ploaia udă câmpul?', 'ploaia', ['udă']),
    e('Care e substantiv?', 'Care cuvânt este substantiv?', 'școală', ['învață', 'mare']),
    e('„vânt” denumește…', 'Ce denumește substantivul vânt?', 'un fenomen', ['o ființă', 'o acțiune']),
    e('Care e substantiv?', 'Care cuvânt este substantiv?', 'elev', ['scrie', 'harnic']),
    e('Câte substantive? „Copiii au mingi.”', 'Câte substantive sunt în propoziția: Copiii au mingi?', 2, [1, 3]),
  ];
}
