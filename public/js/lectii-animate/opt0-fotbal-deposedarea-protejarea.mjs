// Ora de fotbal (opțional), clasa pregătitoare: Deposedarea de minge (luăm mingea de la adversar doar cu piciorul,
// jucând mingea, fără împins, fără tras de tricou, fără lovit) și protejarea mingii (corpul între adversar și minge,
// mingea pe piciorul mai departe de adversar, brațele lângă corp, privim după un coleg liber). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-deposedarea-protejarea', titlu: 'Deposedarea de minge și protejarea mingii', icon: '🛡️', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-deposedarea-protejarea'] };
export const CAPITOLE = ['Pornim', 'Luăm mingea corect', 'Ce nu facem', 'Protejăm mingea', 'Regula'];

const DEPOSEDARE = coloanaCuv([['1', '1. mă apropii de adversar'], ['2', '2. privesc mingea'], ['3', '3. o iau cu piciorul, când e departe de el']], 100, {}, 75);
const NU = randCuv([['imp', '🚫 nu împing'], ['trag', '🚫 nu trag de tricou'], ['lov', '🚫 nu lovesc piciorul']], 160, { m: 20, bg: '#fecaca' });
const SCUT = [
  { k: 'adv', e: '🧒', l: 'adversarul', m: 70, x: 150, y: 180 },
  { k: 'eu', e: '🧍', l: 'eu, între el și minge', m: 80, x: 330, y: 180 },
  { k: 'minge', e: '⚽', m: 40, x: 450, y: 230 },
  { k: 'sfat', w: 'mingea pe piciorul mai departe de adversar', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 320 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La fotbal, fiecare echipă vrea mingea. Azi învățăm două lucruri.', s: { obiecte: rand([['lua', '🦶', 'luăm mingea'], ['scut', '🛡️', 'păzim mingea']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Deposedarea: luăm mingea de la adversar. Protejarea: păzim mingea noastră.' },

  // Luăm mingea corect
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne apropiem de adversarul care are mingea. Ne uităm la minge, nu la el.', s: { obiecte: cu(DEPOSEDARE, ['1', '2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Așteptăm momentul bun: când mingea se depărtează puțin de piciorul lui.' },
  { c: 'B', poza: 'arata', t: 'Atunci luăm mingea, doar cu piciorul. Atingem mingea, nu piciorul adversarului.', s: { obiecte: cu(DEPOSEDARE, '3', { lumina: true }) } },
  { c: 'B', q: { text: 'Când iei mingea de la adversar, ce atingi?', var: ['doar mingea', 'piciorul lui', 'tricoul lui'], corect: 'doar mingea', bine: 'Corect! Jucăm doar mingea.', rau: 'Atingem doar mingea, nu adversarul.' }, s: { obiecte: cu(DEPOSEDARE, '3', { lumina: true }) } },

  // Ce nu facem
  { cap: 2, c: 'B', poza: 'arata', t: 'Nu împingem. Nu tragem de tricou. Nu lovim piciorul adversarului.', s: { obiecte: NU } },
  { c: 'B', poza: 'arata', t: 'Altfel, ne putem lovi și ne doare. Asta se numește fault.', s: { obiecte: [...NU, { k: 'fault', w: 'FAULT', box: true, bg: '#fde68a', m: 26, x: 312, y: 280 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă îl împing puțin, iau mingea mai repede!' },
  { c: 'B', poza: 'arata', t: 'Nu e corect și e periculos. Un fotbalist bun ia mingea cu piciorul, fără să împingă.' },
  { c: 'B', q: { text: 'Vrei mingea adversarului. Ce e corect?', var: ['o iau cu piciorul', 'îl împing', 'îl trag de tricou'], corect: 'o iau cu piciorul', bine: 'Bravo! Fără împins, fără tras.', rau: 'Mingea o luăm doar cu piciorul. Nu împingem, nu tragem.' }, s: { obiecte: NU } },

  // Protejăm mingea
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum mingea e la noi. Adversarul vine să o ia. O protejăm.', s: { obiecte: SCUT } },
  { c: 'B', poza: 'arata', t: 'Ne punem corpul între adversar și minge. Corpul e ca un scut.', s: { obiecte: cu(SCUT, 'eu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ținem mingea pe piciorul mai departe de adversar.', s: { obiecte: cu(SCUT, ['minge', 'sfat'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stă corpul tău când protejezi mingea?', var: ['între adversar și minge', 'în spatele adversarului', 'departe de minge'], corect: 'între adversar și minge', bine: 'Corect! Corpul e scutul mingii.', rau: 'Ne punem corpul între adversar și minge.' }, s: { obiecte: SCUT } },
  { c: 'B', poza: 'arata', t: 'Brațele stau lângă corp. Nu împingem cu ele. Ne uităm după un coleg liber.' },
  { c: 'B', q: { text: 'Protejezi mingea. Ce faci cu brațele?', var: ['le țin lângă corp', 'împing cu ele', 'trag de adversar'], corect: 'le țin lângă corp', bine: 'Bravo! Protejăm mingea fără să împingem.', rau: 'Brațele stau lângă corp. Nu împingem cu ele.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum luăm și cum păzim mingea!', s: { obiecte: [], card: { titlu: '⭐ Luăm și păzim mingea', randuri: ['Privesc mingea, nu adversarul', 'Iau mingea doar cu piciorul', 'Nu împing, nu trag, nu lovesc', 'Corpul meu e între adversar și minge', 'Brațele lângă corp'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Luăm mingea doar cu piciorul, fără împins sau tras. Protejăm mingea cu corpul, între adversar și minge.' });
  return [
    e('🦶 Mingea de la adversar o luăm cu...', 'piciorul', ['mâinile', 'cotul']),
    e('Când luăm mingea, privim...', 'mingea', ['cerul', 'tribuna']),
    e('🚫 Tragem de tricoul adversarului?', 'nu', ['da']),
    e('🛡️ Când protejăm mingea, corpul e ca un...', 'scut', ['balon', 'nor']),
    e('Mingea o ținem pe piciorul mai...', 'departe de adversar', ['aproape de adversar', 'sus, în aer']),
    e('Împingerea adversarului este...', 'fault', ['gol', 'pasă']),
  ];
}
