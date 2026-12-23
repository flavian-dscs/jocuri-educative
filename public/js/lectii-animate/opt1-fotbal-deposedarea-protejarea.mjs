// Ora de fotbal (opțional), clasa I: Deposedarea de minge prin atac din față (privim mingea, alegem momentul, punem
// latul ferm pe minge, fără să lovim sau să împingem adversarul) și protejarea mingii cu corpul (corpul între adversar
// și minge, mingea pe piciorul mai departe de adversar, fără să ținem sau să împingem cu mâinile). Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-deposedarea-protejarea', titlu: 'Deposedarea și protejarea mingii', icon: '🛡️', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-deposedarea-protejarea'] };
export const CAPITOLE = ['Pornim', 'Atacul din față', 'Fără fault', 'Protejarea mingii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [et('t1', 'deposedarea: iau mingea de la adversar', 312, 120, '#bfdbfe', 20), et('t2', 'protejarea: îmi păstrez mingea', 312, 220, '#bbf7d0', 20), ob('minge', '⚽', '', 312, 320, 60)];
const ATAC = [
  ob('adv', '🔴', 'adversarul', 140, 190, 80), ob('minge', '⚽', '', 250, 220, 40),
  { k: 'sag', w: '← vin din față', c: '#ffffff', m: 22, x: 370, y: 170 },
  ob('eu', '🔵', 'eu', 480, 190, 80),
  et('p1', 'privesc mingea, nu adversarul', 312, 300, '#fde68a', 19),
  et('p2', 'pun latul ferm pe minge', 312, 350, '#fde68a', 19),
];
const FAULT = [
  ob('da', '✅', 'piciorul pe minge', 170, 160, 90),
  ob('nu1', '❌', 'nu lovim picioarele', 454, 110, 60),
  ob('nu2', '❌', 'nu împingem', 454, 200, 60),
  ob('nu3', '❌', 'nu atacăm din spate', 454, 290, 60),
];
const SCUT = [
  ob('adv', '🔴', 'adversarul', 120, 190, 80),
  ob('eu', '🔵', 'eu, între el și minge', 312, 190, 90),
  ob('minge', '⚽', 'mingea, pe piciorul mai departe', 480, 230, 44),
  et('gen', 'genunchii puțin îndoiți, corpul jos', 312, 340, '#bbf7d0', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm două lucruri: cum luăm mingea de la adversar și cum ne păstrăm mingea.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Când luăm mingea de la adversar, facem o deposedare. Când ne păstrăm mingea cu corpul, o protejăm.' },

  // Atacul din față
  { cap: 1, c: 'B', poza: 'arata', t: 'Deposedarea prin atac din față: adversarul vine cu mingea spre noi. Noi ne apropiem de el din față.', s: { obiecte: ATAC } },
  { c: 'B', poza: 'arata', t: 'Ne uităm la minge, nu la adversar. Stăm cu genunchii puțin îndoiți, gata să ne mișcăm.', s: { obiecte: cu(ATAC, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Așteptăm momentul bun: când mingea se îndepărtează puțin de piciorul lui. Atunci punem latul ferm pe minge și o luăm.', s: { obiecte: cu(ATAC, ['minge', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'La deposedare, la ce te uiți?', var: ['la minge', 'la cer', 'la tribună'], corect: 'la minge', bine: 'Corect! Mingea ne arată unde să punem piciorul.', rau: 'La deposedare ne uităm la minge.' } },
  { c: 'B', q: { text: 'Când e momentul bun să iei mingea?', var: ['când se depărtează de piciorul lui', 'când e lipită de piciorul lui', 'când el e la poartă'], corect: 'când se depărtează de piciorul lui', bine: 'Bravo! Atunci mingea e mai ușor de luat.', rau: 'Intervenim când mingea se depărtează puțin de piciorul adversarului.' } },

  // Fără fault
  { cap: 2, c: 'B', poza: 'arata', t: 'Lovim doar mingea, niciodată picioarele adversarului. Nu împingem și nu tragem de tricou. Altfel facem fault.', s: { obiecte: FAULT } },
  { c: 'B', poza: 'arata', t: 'Nu atacăm din spate și nu ne aruncăm pe jos. Ne putem lovi amândoi și ne doare.', s: { obiecte: cu(FAULT, ['nu1', 'nu2', 'nu3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu reușesc să iau mingea?' },
  { c: 'B', poza: 'bucuros', t: 'Nu-i nimic! Îl urmărești și încerci din nou, corect. Data viitoare reușești.' },
  { c: 'B', q: { text: 'Ce lovești când vrei să iei mingea?', var: ['doar mingea', 'picioarele adversarului', 'tricoul adversarului'], corect: 'doar mingea', bine: 'Corect! Așa jucăm cinstit.', rau: 'Lovim doar mingea. Altfel e fault și ne putem lovi.' } },

  // Protejarea mingii
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum mingea e a ta, iar un adversar vine s-o ia. Cum o păstrezi? O protejezi cu corpul!', s: { obiecte: SCUT } },
  { c: 'B', poza: 'arata', t: 'Pune corpul între adversar și minge. Ține mingea pe piciorul mai departe de el. Corpul tău e ca un scut.', s: { obiecte: cu(SCUT, ['eu', 'minge'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Genunchii sunt puțin îndoiți, ca să stai bine pe picioare. Nu ținem adversarul cu mâinile și nu îl împingem.', s: { obiecte: cu(SCUT, 'gen', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe care picior ții mingea când o protejezi?', var: ['pe cel mai departe de adversar', 'pe cel mai aproape de adversar', 'pe niciunul'], corect: 'pe cel mai departe de adversar', bine: 'Bravo! Corpul tău stă între el și minge.', rau: 'Mingea stă pe piciorul mai departe de adversar.' } },
  { c: 'B', q: { text: 'Poți ține adversarul cu mâinile?', var: ['nu, e fault', 'da, mereu', 'da, de tricou'], corect: 'nu, e fault', bine: 'Corect! Protejăm cu corpul, nu cu mâinile.', rau: 'Nu ținem și nu împingem cu mâinile. Asta e fault.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum luăm mingea și cum o păstrăm.', s: { obiecte: [], card: { titlu: '⭐ Deposedarea și protejarea', randuri: ['Atacăm din față și privim mingea', 'Punem latul ferm pe minge', 'Lovim doar mingea, nu adversarul', 'Corpul stă între adversar și minge', 'Fără mâini, fără împins'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La deposedare atacăm din față, privim mingea și punem latul ferm pe ea. La protejare, corpul stă între adversar și minge. Fără mâini, fără împins.' });
  return [
    e('Deposedarea înseamnă să...', null, 'iei mingea de la adversar', ['dai mingea adversarului', 'stai pe bancă']),
    e('Atacul pentru minge îl facem din...', null, 'față', ['spate', 'tribună']),
    e('La deposedare, piciorul stă ferm pe...', null, 'minge', ['piciorul adversarului', 'pământ, departe']),
    e('🛡️ Când protejezi mingea, corpul tău e ca un...', 'Când protejezi mingea, corpul tău e ca un ce?', 'scut', ['nor', 'covor']),
    e('Mingea protejată stă pe piciorul...', null, 'mai departe de adversar', ['mai aproape de adversar', 'adversarului']),
    e('Dacă împingi adversarul, faci...', null, 'fault', ['gol', 'o pasă']),
  ];
}
