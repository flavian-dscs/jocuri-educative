// Ora de fotbal (opțional), clasa I: Jocul portarului – prinderea mingii (mingea de sus, cu mâinile ca o inimioară;
// mingea de jos, cu palmele ca o lopățică, strânsă la piept), repunerea mingii cu mâna (rostogolită sau aruncată spre
// un coleg liber) și boxarea mingii (cu pumnii, sus și departe, în lateral). Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-portarul', titlu: 'Jocul portarului', icon: '🧤', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-portarul'] };
export const CAPITOLE = ['Pornim', 'Prinderea', 'Repunerea', 'Boxarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['prind', '🧤', 'prinderea'], ['repun', '🎳', 'repunerea'], ['box', '👊', 'boxarea']], 170, { m: 90 });
const PORTAR = [
  ob('poarta', '🥅', '', 312, 150, 200),
  ob('portar', '🧍', 'portarul', 312, 190, 80),
  et('careu', 'în careul lui poate prinde mingea cu mâna', 312, 330, '#bfdbfe', 19),
];
const PRINDERE = [
  ob('sus', '👐', 'mingea de sus: mâinile ca o inimioară', 170, 160, 90),
  ob('jos', '🤲', 'mingea de jos: palmele ca o lopățică', 454, 160, 90),
  et('piept', 'apoi o strâng la piept', 312, 320, '#bbf7d0', 21),
];
const REPUNERE = [
  ob('portar', '🧤', 'portarul', 110, 190, 80),
  { k: 'drum', w: '→ → →', c: '#ffffff', m: 26, x: 280, y: 230 },
  ob('coleg', '🧒', 'colegul liber', 480, 190, 80),
  et('r1', 'rostogolită pe jos, ca la popice', 312, 310, '#fde68a', 19),
  et('r2', 'aruncată cu o mână, spre coleg', 312, 360, '#fde68a', 19),
];
const BOX = [
  ob('minge', '⚽', '', 312, 70, 50),
  ob('pumni', '👊', 'pumnii strânși', 312, 170, 80),
  { k: 'drum', w: '↗ sus, departe, în lateral', c: '#ffffff', m: 22, x: 312, y: 260 },
  et('cand', 'când mingea e sus și greu de prins', 312, 330, '#bfdbfe', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi devenim portari! Portarul apără poarta echipei lui.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Portarul este singurul jucător care poate prinde mingea cu mâna. Dar numai în careul lui, în fața porții.', s: { obiecte: PORTAR } },
  { c: 'B', poza: 'arata', t: 'Portarul poartă mănuși și un tricou de altă culoare. Stă cu genunchii puțin îndoiți, cu mâinile în față, gata de prindere.' },
  { c: 'B', q: { text: 'Unde poate portarul prinde mingea cu mâna?', var: ['în careul lui', 'oriunde pe teren', 'în careul adversarului'], corect: 'în careul lui', bine: 'Corect! Doar în careul din fața porții lui.', rau: 'Portarul prinde mingea cu mâna doar în careul lui.' } },

  // Prinderea
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea vine sus, la piept sau la cap. Ducem mâinile în față. Degetele mari stau aproape unul de altul, ca o inimioară.', s: { obiecte: cu(PRINDERE, 'sus', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea vine pe jos. Ne aplecăm, cu picioarele apropiate. Palmele stau ca o lopățică, cu degetele în jos.', s: { obiecte: cu(PRINDERE, 'jos', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După prindere, strângem mingea la piept. Așa nu ne scapă.', s: { obiecte: cu(PRINDERE, 'piept', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum stau mâinile pentru mingea de sus?', var: ['ca o inimioară, degetele mari aproape', 'larg depărtate', 'la spate'], corect: 'ca o inimioară, degetele mari aproape', bine: 'Bravo! Așa mingea nu trece printre mâini.', rau: 'Pentru mingea de sus, mâinile fac o inimioară, cu degetele mari aproape.' } },
  { c: 'B', q: { text: 'Ce faci cu mingea după ce ai prins-o?', var: ['o strâng la piept', 'o scap pe jos', 'o arunc în sus'], corect: 'o strâng la piept', bine: 'Corect! La piept, mingea e în siguranță.', rau: 'După prindere, strângem mingea la piept.' } },

  // Repunerea
  { cap: 2, c: 'B', poza: 'arata', t: 'Portarul a prins mingea. Acum o repune în joc. Se uită după un coleg liber, care nu are adversar lângă el.', s: { obiecte: REPUNERE } },
  { c: 'B', poza: 'arata', t: 'Mingea poate fi rostogolită pe jos, ca la popice. Sau poate fi aruncată cu o mână, spre colegul liber.', s: { obiecte: cu(REPUNERE, ['r1', 'r2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și o dau spre adversar?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Mingea merge mereu la un coleg liber. Așa echipa pornește în atac.' },
  { c: 'B', q: { text: 'Cui dă portarul mingea la repunere?', var: ['unui coleg liber', 'unui adversar', 'arbitrului'], corect: 'unui coleg liber', bine: 'Corect! Colegul liber poate porni atacul.', rau: 'Portarul repune mingea spre un coleg liber.' } },

  // Boxarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori mingea e sus și greu de prins, iar în jur sunt mulți jucători. Atunci portarul o boxează.', s: { obiecte: BOX } },
  { c: 'B', poza: 'arata', t: 'Boxarea înseamnă că lovim mingea cu pumnii strânși, cu unul sau cu amândoi. O trimitem sus, departe și în lateral, nu înapoi spre poartă.', s: { obiecte: cu(BOX, ['pumni', 'drum'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce boxează portarul mingea?', var: ['cu pumnii strânși', 'cu capul', 'cu genunchiul'], corect: 'cu pumnii strânși', bine: 'Bravo! Cu pumnii, sus și departe.', rau: 'Boxarea se face cu pumnii strânși.' } },
  { c: 'B', poza: 'arata', t: 'Siguranța: portarul strigă „a mea!”, ca toți să știe. Jucătorii nu lovesc cu piciorul mingea din mâinile portarului.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face un portar bun.', s: { obiecte: [], card: { titlu: '⭐ Jocul portarului', randuri: ['Prinde mingea cu mâna doar în careul lui', 'Sus: mâinile ca o inimioară', 'Jos: palmele ca o lopățică', 'Repune mingea la un coleg liber', 'Boxează cu pumnii, sus și în lateral'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portarul prinde mingea cu mâna în careul lui: sus, cu mâinile ca o inimioară; jos, cu palmele ca o lopățică. O repune la un coleg liber și o boxează cu pumnii când e greu de prins.' });
  return [
    e('🧤 Portarul apără...', 'Ce apără portarul?', 'poarta', ['banca', 'tribuna']),
    e('Mingea de jos o prindem cu palmele ca o...', null, 'lopățică', ['umbrelă', 'furculiță']),
    e('După prindere, mingea stă...', null, 'strânsă la piept', ['pe jos', 'pe cap']),
    e('🎳 La repunere, mingea poate fi...', 'La repunere, cum poate fi trimisă mingea?', 'rostogolită spre un coleg', ['ascunsă', 'dată adversarului']),
    e('Boxarea trimite mingea...', null, 'sus, departe, în lateral', ['în poarta noastră', 'pe jos, lângă noi']),
    e('Ca să știe colegii că prinde, portarul strigă...', null, '„a mea!”', ['„la revedere!”', '„stop joc!”']),
  ];
}
