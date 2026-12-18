// Muzică și mișcare, clasa pregătitoare: Cântecele din folclorul copiilor: numărători și jocuri cu cântec. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-folclor-copii', titlu: 'Numărători și jocuri cu cântec', icon: '🔢', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['0-muzica-folclorul-copiilor'] };
export const CAPITOLE = ['Pornim', 'Numărătorile', 'Jocurile cu cântec', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Copiii de demult aveau cântece numai ale lor. Le cântau la joacă, și le cântăm și noi azi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Numărătoarea e o poezie cântată cu care alegem cine începe jocul. La fiecare silabă arătăm spre alt copil.', s: { obiecte: rand([['c1', '🧒'], ['c2', '👧'], ['c3', '👦'], ['c4', '🧒']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'De exemplu: Unu, doi, trei, patru, cinci, iepurașul sare aici! Copilul la care se oprește cântecul începe jocul.' },
  { c: 'C', poza: 'bucuros', t: 'Așa alegem cine se pune la ochi, la de-a v-ați ascunselea!' },
  { c: 'B', q: { text: 'La ce folosim numărătoarea?', var: ['să alegem cine începe', 'să ne certăm', 'să terminăm jocul'], corect: 'să alegem cine începe', bine: 'Corect! E un mod corect de a alege.', rau: 'Cu numărătoarea alegem cine începe jocul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Jocurile cu cântec se joacă în cerc, ținându-ne de mână. Cântăm și facem mișcările jocului.', s: { obiecte: [{ k: 'd', e: '⭕', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Cântecele acestea au versuri scurte, care se repetă, ca să le învețe ușor orice copil.' },
  { c: 'B', q: { text: 'Cum stăm de obicei la jocurile cu cântec?', var: ['în cerc, de mână', 'fiecare în colțul lui', 'în bancă'], corect: 'în cerc, de mână', bine: 'Bravo! Cercul ne ține împreună.', rau: 'Jocurile cu cântec se joacă în cerc, de mână.' } },
  { c: 'B', q: { text: 'La numărătoare, arătăm spre alt copil la fiecare...', var: ['silabă', 'oră', 'zi'], corect: 'silabă', bine: 'Corect! O silabă, un copil.', rau: 'La fiecare silabă arătăm spre alt copil.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: numărătorile și jocurile cu cântec sunt comori ale copiilor. Le cântăm și le dăm mai departe!', s: { obiecte: [], card: { titlu: '⭐ Folclorul copiilor', randuri: ['Numărătoarea: cine începe', 'Jocul cu cântec: în cerc', 'Versuri scurte, care se repetă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numărătoarea alege cine începe jocul; jocurile cu cântec se joacă în cerc, de mână.' });
  return [
    e('Poezia cântată care alege cine începe e o...', null, 'numărătoare', ['scrisoare', 'rețetă']),
    e('⭕ Jocurile cu cântec le jucăm în...', 'Jocurile cu cântec le jucăm în ce formație?', 'cerc', ['bancă', 'pat']),
    e('Versurile cântecelor copiilor sunt...', null, 'scurte', ['foarte lungi', 'fără cuvinte']),
    e('Cântecele copiilor de demult le...', null, 'dăm mai departe', ['uităm', 'aruncăm']),
    e('La numărătoare, ultimul copil...', null, 'începe jocul', ['pleacă acasă', 'doarme']),
  ];
}
