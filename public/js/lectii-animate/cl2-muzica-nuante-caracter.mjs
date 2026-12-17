// Muzică și mișcare, clasa a II-a: Interpretarea: trei nuanțe (forte, mezzoforte, piano); caracterul vesel sau trist
// vine din viteză și nuanță; același cântec își schimbă caracterul; alegem nuanța după cuvinte. Profesor: Noti.
import { randCuv, rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-nuante-caracter', titlu: 'Nuanțe și caracter: cum cântăm vesel sau trist', icon: '🎭', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-nuante-caracter'] };
export const CAPITOLE = ['Pornim', 'Trei nuanțe', 'Vesel sau trist', 'Alegem după cuvinte', 'Regula'];

const NUANTE = [
  { k: 'f', w: 'f  =  forte  =  tare', box: true, bg: '#fecdd3', m: 28, x: 312, y: 110 },
  { k: 'mf', w: 'mf  =  mezzoforte  =  mediu', box: true, bg: '#fde68a', m: 28, x: 312, y: 200 },
  { k: 'p', w: 'p  =  piano  =  încet', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 290 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi aflăm cum facem un cântec să sune vesel sau trist, alegând nuanța și viteza.', s: { obiecte: rand([['vesel', '😄'], ['trist', '😢']], 150, { m: 110 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja: forte înseamnă tare, iar piano înseamnă încet. Între ele e nuanța medie, numită mezzoforte. Se scrie scurt, cu literele m și f.', s: { obiecte: NUANTE } },
  { c: 'C', poza: 'gandeste', t: 'Mezzo? Ce înseamnă cuvântul acesta?' },
  { c: 'B', poza: 'bucuros', t: 'Mezzo e un cuvânt italienesc și înseamnă pe jumătate. Mezzoforte e pe jumătate tare, adică mediu, cam cum vorbim de obicei în clasă.', s: { obiecte: [...NUANTE.filter((o) => o.k !== 'mf'), { ...NUANTE[1], lumina: true }] } },
  { c: 'B', q: { text: 'Ce înseamnă mezzoforte?', var: ['mediu', 'foarte tare', 'foarte încet'], corect: 'mediu', bine: 'Corect! Pe jumătate tare, adică mediu.', rau: 'Mezzoforte înseamnă pe jumătate tare, adică mediu.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Caracterul vesel sau trist vine din mai multe lucruri deodată. Muzica veselă este de obicei mai repede, săltăreață și mai tare.', s: { obiecte: [{ k: 'vesel', e: '😄', x: 130, y: 190, m: 110 }, ...coloanaCuv([['r1', 'mai repede'], ['r2', 'săltăreață'], ['r3', 'mai tare: f']], 110, { bg: '#fde68a' }, 80, 400)] } },
  { c: 'B', poza: 'arata', t: 'Muzica tristă este de obicei mai rară, cu sunete legate, și mai încetă, ca pașii cuiva obosit.', s: { obiecte: [{ k: 'trist', e: '😢', x: 130, y: 190, m: 110 }, ...coloanaCuv([['r1', 'mai rară'], ['r2', 'sunete legate'], ['r3', 'mai încet: p']], 110, { bg: '#bfdbfe' }, 80, 400)] } },
  { c: 'B', q: { text: 'Vrem ca un cântec să sune trist. Cum îl cântăm?', var: ['rar și încet', 'repede și tare', 'sărind'], corect: 'rar și încet', bine: 'Bravo! Rar și încet, cu sunete legate.', rau: 'Ca să sune trist, cântăm mai rar și mai încet.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă o probă: același cântec, cântat repede și tare, pare vesel. Cântat rar și încet, devine liniștit, aproape trist.', s: { obiecte: rand([['vesel', '😄', 'repede și f'], ['trist', '😢', 'rar și p']], 150, { m: 110 }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci același cântec își poate schimba caracterul!' },
  { c: 'B', q: { text: 'Cântăm un cântec repede și forte. Cum sună?', var: ['vesel', 'trist', 'adormit'], corect: 'vesel', bine: 'Corect! Repede și tare sună vesel.', rau: 'Repede și forte, cântecul sună vesel.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un bun interpret alege nuanța după cuvinte. Un vers despre furtună îl cântăm forte. Un vers despre un pui care doarme îl cântăm piano.', s: { obiecte: rand([['furtuna', '⛈️', 'forte'], ['pui', '🐥', 'piano']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Când povestim ceva obișnuit, cântăm mezzoforte. Și chipul ne ajută: zâmbim la versul vesel și privim blând la versul liniștit.', s: { obiecte: randCuv([['n1', 'p'], ['n2', 'mf'], ['n3', 'f']], 150, { m: 40 }) } },
  { c: 'B', q: { text: 'Versul spune: pisoiul doarme pe cuptor. Ce nuanță alegem?', var: ['piano', 'forte'], corect: 'piano', bine: 'Corect! Încet, ca să nu-l trezim.', rau: 'Un vers despre somn îl cântăm piano, adică încet.' } },
  { c: 'B', q: { text: 'Versul spune: tună, fulgeră, vine furtuna! Ce nuanță alegem?', var: ['forte', 'piano', 'mezzoforte'], corect: 'forte', bine: 'Bravo! Furtuna se aude tare, deci forte.', rau: 'Furtuna e puternică, așa că alegem forte. Dar tare, fără să țipăm!' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: avem trei nuanțe, forte, mezzoforte și piano. Viteza și nuanța fac muzica veselă sau tristă, iar nuanța o alegem după cuvinte.', s: { obiecte: [], card: { titlu: '⭐ Nuanțe și caracter', randuri: ['f: tare; mf: mediu; p: încet', 'Vesel: mai repede și mai tare', 'Trist: mai rar și mai încet', 'Alegem nuanța după cuvinte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Forte e tare, mezzoforte e mediu, piano e încet. Muzica veselă e mai repede și mai tare, cea tristă mai rară și mai încetă.' });
  return [
    e('Pe note, mf înseamnă...', 'Pe note, literele m și f ce înseamnă?', 'mediu', ['foarte tare', 'încet']),
    e('Cuvântul mezzo înseamnă...', null, 'pe jumătate', ['de tot', 'deloc']),
    e('Muzica veselă este de obicei...', null, 'mai repede', ['mai rară', 'fără ritm']),
    e('Muzica tristă este de obicei...', null, 'mai încetă', ['mai tare', 'mai săltăreață']),
    e('⛈️ Un vers despre furtună îl cântăm...', 'Cum cântăm un vers despre furtună?', 'forte', ['piano']),
    e('Nuanța o alegem după...', null, 'cuvintele cântecului', ['culoarea hainelor', 'ora din ceas']),
  ];
}
