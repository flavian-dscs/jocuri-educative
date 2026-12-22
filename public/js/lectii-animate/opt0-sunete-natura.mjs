// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Sunetele din natură și glasurile animalelor. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-natura', titlu: 'Sunetele din natură și glasurile animalelor', icon: '🌳', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-sunetele-naturii'] };
export const CAPITOLE = ['Pornim', 'Sunetele naturii', 'Glasurile animalelor', 'Ascultăm', 'Regula'];

const NATURA = rand([['ploaia', '🌧️', 'pic-pic'], ['vantul', '🌬️', 'vâjjj'], ['tunetul', '⛈️', 'bum!'], ['paraul', '🏞️', 'susur']], 150, { m: 90 });
const ANIMALE = rand([['caine', '🐶', 'ham-ham'], ['pisica', '🐱', 'miau'], ['vaca', '🐮', 'muuu'], ['cocos', '🐓', 'cucurigu']], 150, { m: 90 });
const MAI_MULTE = rand([['oaia', '🐑', 'beee'], ['rata', '🦆', 'mac-mac'], ['albina', '🐝', 'bzzz'], ['broasca', '🐸', 'oac-oac']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm sunetele naturii și glasurile animalelor.', s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Natura face sunete?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Natura e plină de sunete. Trebuie doar să fim liniștiți și să ascultăm.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ploaia face pic-pic. Vântul face vâjjj. Tunetul bubuie. Pârâul susură încet.', s: { obiecte: NATURA } },
  { c: 'B', poza: 'arata', t: 'Și frunzele foșnesc când vântul le mișcă: fâșșș.', s: { obiecte: [{ k: 'frunze', e: '🍂', l: 'fâșșș', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cine face pic-pic?', var: ['ploaia', 'tunetul', 'vântul'], corect: 'ploaia', bine: 'Corect! Picăturile de ploaie fac pic-pic.', rau: 'Pic-pic fac picăturile de ploaie.' }, s: { obiecte: cu(NATURA, 'ploaia', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine bubuie tare pe cer?', var: ['tunetul', 'pârâul', 'frunzele'], corect: 'tunetul', bine: 'Bravo! Tunetul bubuie.', rau: 'Pe cer bubuie tunetul. Pârâul și frunzele sunt mai liniștite.' }, s: { obiecte: cu(NATURA, 'tunetul', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și animalele au glasul lor. Câinele latră: ham-ham. Pisica miaună: miau. Vaca muge: muuu. Cocoșul cântă: cucurigu!', s: { obiecte: ANIMALE } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu și altele! Oaia face beee, rața face mac-mac.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Albina bâzâie: bzzz. Broasca orăcăie: oac-oac.', s: { obiecte: MAI_MULTE } },
  { c: 'B', q: { text: 'Cine face mac-mac?', var: ['rața', 'oaia', 'albina'], corect: 'rața', bine: 'Corect! Rața face mac-mac.', rau: 'Mac-mac face rața. Oaia face beee.' }, s: { obiecte: cu(MAI_MULTE, 'rata', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum face vaca?', var: ['muuu', 'miau', 'ham-ham'], corect: 'muuu', bine: 'Bravo! Vaca muge: muuu.', rau: 'Vaca muge: muuu. Miau face pisica.' }, s: { obiecte: [{ k: 'vaca', e: '🐮', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un joc. Închide ochii și ascultă. Ce sunete auzi în camera ta sau afară, la fereastră?', s: { obiecte: [{ k: 'ochi', e: '🙈', x: 220, y: 150, m: 110 }, { k: 'ureche', e: '👂', x: 404, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu aud o pasăre care ciripește: cip-cirip!', s: { obiecte: [{ k: 'pasare', e: '🐦', l: 'cip-cirip', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai urechi de muzician. Acasă, ascultă trei sunete și spune-i unui adult ce ai auzit.' },
  { c: 'B', q: { text: 'Ce facem ca să auzim sunetele naturii?', var: ['stăm liniștiți și ascultăm', 'strigăm tare', 'ne astupăm urechile'], corect: 'stăm liniștiți și ascultăm', bine: 'Corect! În liniște auzim cele mai multe sunete.', rau: 'Ca să auzim, stăm liniștiți și ascultăm cu atenție.' }, s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: natura și animalele au glasul lor. Le recunoaștem când ascultăm atent.', s: { obiecte: [], card: { titlu: '⭐ Sunetele naturii', randuri: ['Ploaia: pic-pic. Vântul: vâjjj', 'Câinele: ham-ham. Pisica: miau', 'Stau liniștit și ascult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ascultă cu atenție: fiecare animal și fiecare sunet din natură are glasul lui.' });
  return [
    e('🐶 Câinele face...', 'Câinele face...', 'ham-ham', ['miau', 'muuu']),
    e('🐱 Pisica face...', 'Pisica face...', 'miau', ['beee', 'mac-mac']),
    e('🐓 Cocoșul face...', 'Cocoșul face...', 'cucurigu', ['oac-oac', 'bzzz']),
    e('🐑 Oaia face...', 'Oaia face...', 'beee', ['ham-ham', 'cucurigu']),
    e('🐝 Albina face...', 'Albina face...', 'bzzz', ['muuu', 'miau']),
    e('🐸 Broasca face...', 'Broasca face...', 'oac-oac', ['mac-mac', 'beee']),
    e('🌧️ Ploaia face...', 'Ploaia face...', 'pic-pic', ['ham-ham', 'cucurigu']),
    e('⛈️ Cine bubuie pe cer?', 'Cine bubuie pe cer?', 'tunetul', ['pârâul', 'albina']),
    e('Ca să auzim natura, stăm...', null, 'liniștiți', ['gălăgioși', 'cu urechile astupate']),
  ];
}
