// Educație nutrițională (opțional), clasa pregătitoare: Mesele zilei: mic dejun, prânz, cină și gustări. Profesor: Labo.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-mesele-zilei', titlu: 'Mesele zilei: mic dejun, prânz, cină și gustări', icon: '🍽️', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-mesele-zilei'] };
export const CAPITOLE = ['Pornim', 'Cele trei mese', 'Gustările', 'Meniul și jurnalul', 'Regula'];

const MESE = rand([['dejun', '🌅', 'micul dejun'], ['pranz', '☀️', 'prânzul'], ['cina', '🌙', 'cina']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm care sunt mesele zilei.' },
  { c: 'C', poza: 'gandeste', t: 'Câte mese avem într-o zi?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem trei mese principale: micul dejun, prânzul și cina.', s: { obiecte: MESE } },
  { c: 'B', poza: 'arata', t: 'Micul dejun îl luăm dimineața. Ne dă energie pentru școală.', s: { obiecte: cu(MESE, 'dejun', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prânzul îl luăm la amiază. Este o masă bogată.', s: { obiecte: cu(MESE, 'pranz', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cina o luăm seara. Este mai ușoară decât prânzul.', s: { obiecte: cu(MESE, 'cina', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce masă luăm dimineața?', var: ['micul dejun', 'cina', 'prânzul'], corect: 'micul dejun', bine: 'Corect! Dimineața luăm micul dejun.', rau: 'Masa de dimineață se numește micul dejun.' }, s: { obiecte: [{ k: 'dejun', e: '🌅', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Între mese avem gustări mici: un fruct, un iaurt sau câteva legume.', s: { obiecte: rand([['mar', '🍎', 'fruct'], ['iaurt', '🥣', 'iaurt'], ['morcov', '🥕', 'legume']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să ronțăi ceva tot timpul?' },
  { c: 'B', poza: 'arata', t: 'Mai bine nu. Mâncăm la ore potrivite, cam la fel în fiecare zi. Așa ne e foame la masă.', s: { obiecte: [{ k: 'ceas', e: '🕗', l: 'ora mesei', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce este o gustare bună între mese?', var: ['un măr', 'un tort întreg', 'o pungă de bomboane'], corect: 'un măr', bine: 'Bravo! Un măr e o gustare bună.', rau: 'O gustare e mică și sănătoasă, ca un măr.' }, s: { obiecte: [{ k: 'mar', e: '🍎', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Când luăm cina?', var: ['seara', 'dimineața', 'la amiază'], corect: 'seara', bine: 'Corect! Cina o luăm seara.', rau: 'Cina este masa de seară.' }, s: { obiecte: [{ k: 'cina', e: '🌙', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Meniul este lista cu felurile de mâncare. La prânz avem felul întâi, felul doi și, uneori, desert.', s: { obiecte: coloanaCuv([['f1', '1. supă'], ['f2', '2. pui cu legume'], ['f3', '3. un fruct']], 90, {}, 80) } },
  { c: 'B', poza: 'arata', t: 'Supa o mâncăm cu lingura. Felul doi, cu furculița.', s: { obiecte: rand([['supa', '🍲', 'supă'], ['lingura', '🥄', 'lingură'], ['furculita', '🍴', 'furculiță']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Jurnalul alimentar este un caiet. În el desenăm ce am mâncat la fiecare masă.', s: { obiecte: [{ k: 'jurnal', e: '📓', l: 'jurnalul meu', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce desenăm în jurnalul alimentar?', var: ['ce am mâncat', 'jucăriile', 'vremea de afară'], corect: 'ce am mâncat', bine: 'Corect! Desenăm ce am mâncat.', rau: 'În jurnalul alimentar desenăm ce am mâncat.' }, s: { obiecte: [{ k: 'jurnal', e: '📓', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Fă-ți și tu un jurnal! Desenează azi ce ai mâncat la micul dejun, la prânz și la cină.', s: { obiecte: [{ k: 'jurnal', e: '📓', x: 200, y: 150, m: 100 }, { k: 'creion', e: '🖍️', x: 424, y: 150, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Azi desenez un ou la micul dejun și o supă la prânz!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Mesele zilei', randuri: ['Dimineața: micul dejun', 'La amiază: prânzul', 'Seara: cina', 'Între mese: gustări mici'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Dimineața: micul dejun. La amiază: prânzul. Seara: cina. Între ele: gustări mici.' });
  return [
    e('🌅 Dimineața luăm...', 'micul dejun', ['cina', 'prânzul']),
    e('🌙 Seara luăm...', 'cina', ['micul dejun', 'prânzul']),
    e('☀️ La amiază luăm...', 'prânzul', ['cina', 'micul dejun']),
    e('Câte mese principale avem?', 'trei', ['una', 'zece']),
    e('🍎 Între mese mâncăm...', 'o gustare mică', ['un tort întreg', 'o oală de supă']),
    e('🍲 Supa o mâncăm cu...', 'lingura', ['furculița', 'cuțitul']),
    e('📓 Jurnalul alimentar arată...', 'ce am mâncat', ['cum e vremea', 'ce jucării am']),
    e('Meniul este lista cu...', 'felurile de mâncare', ['jucăriile', 'colegii']),
    e('Micul dejun ne dă energie pentru...', 'ziua de școală', ['somnul de noapte', 'vise']),
  ];
}
