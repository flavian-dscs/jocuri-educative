// Muzică și mișcare, clasa pregătitoare: Ne mișcăm liber pe muzică. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-miscari-libere', titlu: 'Ne mișcăm liber pe muzică', icon: '🕺', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['0-muzica-miscari-libere'] };
export const CAPITOLE = ['Pornim', 'Ascultăm și ne mișcăm', 'Statuile', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi lăsăm muzica să ne miște. Nu există mișcări greșite, doar să ascultăm muzica!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Muzica repede ne face să sărim și să alergăm ușor pe loc. Muzica lentă ne face să ne legănăm, ca frunzele în vânt.', s: { obiecte: rand([['sari', '🐇', 'repede'], ['frunza', '🍃', 'lent']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Muzica e lentă și liniștită. Cum ne mișcăm?', var: ['ne legănăm ușor', 'sărim cât putem de sus', 'alergăm prin clasă'], corect: 'ne legănăm ușor', bine: 'Corect! Ca frunzele în vânt.', rau: 'Pe muzică lentă ne legănăm ușor.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu pe muzică lentă mă prefac că sunt un nor!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ne putem preface că suntem nori, păsări, valuri sau roboței.', s: { obiecte: rand([['nor', '☁️'], ['pasare', '🕊️'], ['val', '🌊'], ['robot', '🤖']], 150, { m: 80 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Jocul statuilor: ne mișcăm cât se aude muzica. Când muzica se oprește, înghețăm ca niște statui!', s: { obiecte: [{ k: 'd', e: '🗽', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem când muzica se oprește?', var: ['înghețăm ca statuile', 'continuăm să dansăm', 'plecăm acasă'], corect: 'înghețăm ca statuile', bine: 'Bravo! Ai ascultat cu atenție.', rau: 'Când muzica se oprește, înghețăm.' } },
  { c: 'B', poza: 'arata', t: 'Ne mișcăm în locul nostru, cu brațele departe de colegi, ca să nu ne ciocnim.' },
  { c: 'B', q: { text: 'Muzica e repede și veselă. Cum ne mișcăm?', var: ['săltăreț, repede', 'foarte încet', 'deloc'], corect: 'săltăreț, repede', bine: 'Corect! Mișcarea urmează muzica.', rau: 'Pe muzică repede ne mișcăm repede, săltăreț.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm muzica și o lăsăm să ne spună cum să ne mișcăm, având grijă de colegi.', s: { obiecte: [], card: { titlu: '⭐ Mișcarea liberă', randuri: ['Repede: sărim ușor', 'Lent: ne legănăm', 'Muzica se oprește: statuie!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe muzică repede ne mișcăm repede, pe muzică lentă ne legănăm. Când muzica tace, înghețăm.' });
  return [
    e('🍃 Pe muzică lentă ne mișcăm ca...', 'Pe muzică lentă ne mișcăm ca ce?', 'frunzele în vânt', ['o mașină de curse', 'o minge']),
    e('🗽 La jocul statuilor, când tace muzica...', 'La jocul statuilor, ce facem când tace muzica?', 'înghețăm', ['strigăm', 'fugim']),
    e('Ca să nu ne ciocnim, ținem brațele...', null, 'departe de colegi', ['peste colegi', 'în buzunarele lor']),
    e('Pe muzică repede ne mișcăm...', null, 'repede', ['foarte rar', 'deloc']),
    e('La mișcarea liberă, mișcările greșite...', null, 'nu există', ['sunt multe', 'se pedepsesc']),
  ];
}
