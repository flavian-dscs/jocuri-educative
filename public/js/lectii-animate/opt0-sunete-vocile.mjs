// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Vocea fiecăruia sună altfel: timbrul vocal. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-vocile', titlu: 'Vocea fiecăruia sună altfel: timbrul vocal', icon: '🗣️', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-vocile-oamenilor'] };
export const CAPITOLE = ['Pornim', 'Voci diferite', 'Cine vorbește?', 'Jocul vocilor', 'Regula'];

const FAMILIE = rand([['mama', '👩', 'mama'], ['tata', '👨', 'tata'], ['bunica', '👵', 'bunica'], ['copil', '🧒', 'copilul']], 150, { m: 90 });
const VOCI = rand([['barbat', '👨', 'voce groasă'], ['femeie', '👩', 'voce subțire'], ['copil', '🧒', 'voce de copil']], 150, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi descoperim un lucru minunat: vocea fiecărui om sună altfel.', s: { obiecte: [{ k: 'voce', e: '🗣️', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum adică altfel? Toți spunem aceleași cuvinte.' },
  { c: 'B', poza: 'arata', t: 'Da, dar fiecare voce are culoarea ei. Așa o recunoști pe mama la telefon, chiar dacă nu o vezi.', s: { obiecte: [{ k: 'tel', e: '📞', x: 220, y: 150, m: 100 }, { k: 'mama', e: '👩', x: 404, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Această culoare a vocii are un nume: timbrul vocii.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: tații și bunicii au de obicei voci mai groase. Mamele au voci mai subțiri. Copiii au voci mici și subțiri.', s: { obiecte: VOCI } },
  { c: 'C', poza: 'bucuros', t: 'Bunicul meu vorbește gros, ca un urs blând!' },
  { c: 'B', q: { text: 'Cine are de obicei vocea mai groasă?', var: ['tata', 'un copil mic'], corect: 'tata', bine: 'Corect! Vocea tatălui este de obicei mai groasă.', rau: 'Copiii mici au voci subțiri. Vocea tatălui este de obicei mai groasă.' }, s: { obiecte: cu(VOCI, 'barbat', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dar nicio voce nu seamănă perfect cu alta. Chiar și doi frați au voci puțin diferite.', s: { obiecte: rand([['frate', '👦'], ['sora', '👧']], 150, { m: 110 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe cei din familie îi recunoaștem după voce, fără să ne uităm. Urechea noastră este foarte isteață.', s: { obiecte: FAMILIE } },
  { c: 'B', q: { text: 'Cum o recunoști pe mama la telefon?', var: ['după voce', 'după haine', 'după pantofi'], corect: 'după voce', bine: 'Bravo! O recunoști după timbrul vocii.', rau: 'La telefon nu o vezi. O recunoști după voce.' }, s: { obiecte: cu(FAMILIE, 'mama', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește culoarea vocii?', var: ['timbrul', 'ritmul', 'culoarea ochilor'], corect: 'timbrul', bine: 'Corect! Culoarea vocii se numește timbru.', rau: 'Culoarea vocii are un nume special: timbrul.' }, s: { obiecte: [{ k: 'voce', e: '🗣️', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai la jocul vocilor! Un copil închide ochii. Un coleg spune încet: Bună dimineața!', s: { obiecte: [{ k: 'ochi', e: '🙈', x: 220, y: 150, m: 110 }, { k: 'coleg', e: '🧒', l: 'Bună dimineața!', x: 404, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Cel cu ochii închiși ghicește cine a vorbit. Apoi schimbăm rolurile.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am ghicit-o pe Ana! Are o voce veselă și subțire.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acasă, poți juca la fel cu familia ta: ghicește cine te strigă.' },
  { c: 'B', q: { text: 'În jocul vocilor, ghicim colegul...', var: ['după voce', 'după ghiozdan', 'după pantofi'], corect: 'după voce', bine: 'Corect! Ochii sunt închiși, ascultăm doar vocea.', rau: 'Cu ochii închiși nu vedem nimic. Ghicim după voce.' }, s: { obiecte: [{ k: 'ochi', e: '🙈', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare om are vocea lui. Timbrul ne ajută să știm cine vorbește.', s: { obiecte: [], card: { titlu: '⭐ Timbrul vocii', randuri: ['Fiecare voce sună altfel', 'Groasă, subțire, de copil', 'Recunosc oamenii după voce'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare om are vocea lui. Culoarea vocii se numește timbru.' });
  return [
    e('Culoarea vocii se numește...', null, 'timbru', ['ritm', 'cântec']),
    e('📞 Pe bunica la telefon o recunosc după...', 'Pe bunica la telefon o recunosc după...', 'voce', ['păr', 'haine']),
    e('👨 Vocea bunicului este de obicei...', 'Vocea bunicului este de obicei...', 'groasă', ['ca de pisoi', 'de bebeluș']),
    e('🧒 Copiii au de obicei voci...', 'Copiii au de obicei voci...', 'subțiri', ['groase', 'de tunet']),
    e('Două voci sună la fel?', null, 'nu, sunt diferite', ['da, mereu', 'nu au sunet']),
    e('🙈 Cu ochii închiși, colegul îl ghicim după...', 'Cu ochii închiși, colegul îl ghicim după...', 'voce', ['tricou', 'ghiozdan']),
    e('Cine vorbește în casă, aflu ascultând...', null, 'vocea', ['ușa', 'fereastra']),
    e('Fiecare om are o voce...', null, 'doar a lui', ['la fel cu toți', 'de împrumut']),
  ];
}
