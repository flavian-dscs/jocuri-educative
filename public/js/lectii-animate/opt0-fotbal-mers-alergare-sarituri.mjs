// Ora de fotbal (opțional), clasa pregătitoare: Mersul, alergarea și săriturile micului fotbalist: mers pe vârfuri,
// ghemuit, cu pas fandat și cu pas adăugat; alergare în tempo uniform moderat, accelerată, cu ocolire de obstacole și cu
// schimbare de direcție; sărituri pe loc, de pe loc în lungime, peste obstacole, de pe un picior pe două și de pe două
// pe un picior. Profesor: Iepu.
import { FINAL, cu, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-mers-alergare-sarituri', titlu: 'Mersul, alergarea și săriturile micului fotbalist', icon: '🏃', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-mers-alergare-sarituri'] };
export const CAPITOLE = ['Pornim', 'Mersul', 'Alergarea', 'Săriturile', 'Regula'];

const MERS = randCuv([['v', 'pe vârfuri'], ['g', 'ghemuit'], ['f', 'pas fandat'], ['a', 'pas adăugat']], 160, { m: 24 });
const ALERG = randCuv([['u', 'ușor, la fel'], ['r', 'tot mai repede'], ['o', 'ocolim jaloane'], ['d', 'schimbăm direcția']], 160, { m: 22 });
const JALOANE = [
  ...[0, 1, 2, 3].map((i) => ({ k: `j${i}`, e: '🔺', m: 46, x: 140 + i * 120, y: 200 })),
  { k: 'copil', e: '🏃', m: 60, x: 70, y: 140 },
  { k: 'drum', w: '〰 ocolim fiecare jalon', c: '#ffffff', m: 20, x: 312, y: 300 },
];
const SARITURI = randCuv([['p', 'pe loc'], ['l', 'în lungime'], ['o', 'peste obstacol'], ['12', '1 picior → 2'], ['21', '2 picioare → 1']], 160, { m: 20 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un fotbalist merge, aleargă și sare bine. Azi vedem cum.', s: { obiecte: rand([['mers', '🚶'], ['fuga', '🏃'], ['salt', '🤸']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de toate: privim înainte și păstrăm distanța față de colegi.' },

  // Mersul
  { cap: 1, c: 'B', poza: 'arata', t: 'Mersul pe vârfuri: ridicăm călcâiele și pășim ușor, ca o pisică.', s: { obiecte: cu(MERS, 'v', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mersul ghemuit: îndoim genunchii, coborâm și pășim mic, cu spatele drept.', s: { obiecte: cu(MERS, 'g', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul fandat: facem un pas mare înainte și îndoim genunchiul din față.', s: { obiecte: cu(MERS, 'f', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul adăugat: pășim într-o parte, apoi celălalt picior vine lângă el.', s: { obiecte: cu(MERS, 'a', { lumina: true }) } },
  { c: 'B', q: { text: 'La mersul pe vârfuri, călcâiele sunt...', var: ['ridicate', 'lipite de sol', 'în mâini'], corect: 'ridicate', bine: 'Corect! Pășim ușor, pe vârfuri.', rau: 'Pe vârfuri, călcâiele sunt ridicate.' }, s: { obiecte: cu(MERS, 'v', { lumina: true }) } },

  // Alergarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergăm ușor, mereu la fel de repede. Așa putem alerga mult fără să obosim.', s: { obiecte: cu(ALERG, 'u', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alergarea accelerată: pornim încet și alergăm tot mai repede.', s: { obiecte: cu(ALERG, 'r', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alergăm printre jaloane. Le ocolim, fără să le dărâmăm.', s: { obiecte: JALOANE } },
  { c: 'B', poza: 'arata', t: 'La semnul profesorului, schimbăm direcția: ne oprim puțin și plecăm în altă parte.', s: { obiecte: cu(ALERG, 'd', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să ocolesc jaloanele?' },
  { c: 'B', poza: 'arata', t: 'În joc, în loc de jaloane sunt colegi. Îi ocolim, nu ne ciocnim de ei.' },
  { c: 'B', q: { text: 'Alergi printre jaloane. Ce faci?', var: ['le ocolesc', 'le dărâm', 'sar pe ele'], corect: 'le ocolesc', bine: 'Bravo! Le ocolim cu grijă.', rau: 'Jaloanele le ocolim, fără să le dărâmăm.' }, s: { obiecte: JALOANE } },

  // Săriturile
  { cap: 3, c: 'B', poza: 'arata', t: 'Sărim pe loc, sărim în lungime și sărim peste un obstacol mic.', s: { obiecte: cu(SARITURI, ['p', 'l', 'o'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La săritura în lungime, pornim de pe loc, cu ambele picioare, și balansăm brațele înainte.', s: { obiecte: cu(SARITURI, 'l', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai sărim de pe un picior pe două. Sau de pe două picioare pe unul.', s: { obiecte: cu(SARITURI, ['12', '21'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aterizăm ușor, pe vârfuri, cu genunchii puțin îndoiți. Așa nu ne doare.', s: { obiecte: [{ k: 'ater', w: 'aterizăm ușor: genunchii îndoiți', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 160 }] } },
  { c: 'B', q: { text: 'Cum aterizăm după săritură?', var: ['ușor, cu genunchii îndoiți', 'cu picioarele țepene', 'pe spate'], corect: 'ușor, cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți ne apără.', rau: 'Aterizăm ușor, cu genunchii puțin îndoiți.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se mișcă micul fotbalist!', s: { obiecte: [], card: { titlu: '⭐ Mers, alergare, sărituri', randuri: ['Mers: pe vârfuri, ghemuit, fandat, adăugat', 'Alergare: ușor, mai repede, printre jaloane', 'La semnal schimbăm direcția', 'Aterizăm ușor, cu genunchii îndoiți', 'Privim înainte, păstrăm distanța'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Mergem pe vârfuri, ghemuit, fandat sau adăugat. Alergăm ușor sau tot mai repede, ocolim jaloanele. Aterizăm ușor, cu genunchii îndoiți.' });
  return [
    e('La mersul ghemuit, genunchii sunt...', 'îndoiți', ['întinși', 'ridicați la cer']),
    e('Pasul fandat este un pas...', 'mare înainte', ['mic înapoi', 'pe loc']),
    e('🔺 Jaloanele le...', 'ocolim', ['dărâmăm', 'aruncăm']),
    e('Alergarea accelerată e tot mai...', 'repede', ['înceată', 'liniștită']),
    e('🤸 După săritură aterizăm...', 'ușor', ['pe burtă', 'pe spate']),
    e('Când alergăm, privim...', 'înainte', ['în sus', 'înapoi']),
  ];
}
