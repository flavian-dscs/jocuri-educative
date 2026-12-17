// Muzică și mișcare, clasa a II-a: Marcăm timpii egali cu pași, bancă și bețișoare; timpi rari sau repezi, dar mereu egali; palmele bat ritmul, picioarele bat timpii. Profesor: Noti.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-marcam-ritmul', titlu: 'Marcăm ritmul și timpii', icon: '👣', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-marcam-ritmul'] };
export const CAPITOLE = ['Pornim', 'Timpii egali', 'Rar sau repede', 'Ritm și timpi deodată', 'Regula'];

const TIMPI = randCuv([['t1', '1'], ['t2', '2'], ['t3', '3'], ['t4', '4']], 230, { m: 34, l: '👣' });
const PALME = randCuv([['s1', 'Melc,'], ['s2', 'melc,'], ['s3', 'co-do'], ['s4', 'belc!']], 120, { m: 28, l: '👏' });
const PALME2 = PALME.map((o) => (o.k === 's3' ? { ...o, l: '👏👏' } : o));
const PASI_T = randCuv([['t1', '1'], ['t2', '2'], ['t3', '3'], ['t4', '4']], 280, { m: 30, l: '👣' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja să bați din palme ritmul versului și bătaia egală. Azi marcăm timpii cu tot corpul: cu pașii, pe bancă, cu bețișoarele, și chiar ritmul și timpii deodată!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bătaia egală a cântecului e făcută din timpi. Un timp este o bătaie. Timpii sunt egali: niciunul nu se grăbește, niciunul nu întârzie.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 100, m: 90 }, ...TIMPI] } },
  { c: 'B', poza: 'arata', t: 'Timpii îi putem marca în multe feluri: un pas pe loc, o bătaie ușoară pe bancă, o lovitură cu două bețișoare sau o atingere pe genunchi.', s: { obiecte: [...rand([['m1', '🦶', 'pas'], ['m2', '🪵', 'bancă'], ['m3', '🥢', 'bețișoare'], ['m4', '🦵', 'genunchi']], 140, { m: 64 }), ...TIMPI.map((o) => ({ ...o, y: 300 }))] } },
  { c: 'B', q: { text: 'Cum sunt timpii unui cântec?', var: ['egali', 'când lungi, când scurți', 'tot mai repezi'], corect: 'egali', bine: 'Corect! Timpii merg mereu la fel, ca ceasul.', rau: 'Timpii sunt egali: merg mereu la fel, ca tic-tacul ceasului.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Timpii pot fi rari sau repezi. Într-un cântec de leagăn, timpii sunt rari, ca legănatul unui pătuț. Într-un cântec de joacă, timpii sunt repezi, ca pașii când alergăm.', s: { obiecte: [{ k: 'ceas', e: '🧸', x: 170, y: 120, m: 90, l: 'leagăn: rar' }, { k: 'joaca', e: '🏃', x: 454, y: 120, m: 90, l: 'joacă: repede' }, ...TIMPI.map((o) => ({ ...o, y: 300 }))] } },
  { c: 'B', poza: 'arata', t: 'Dar oricât de rari sau de repezi ar fi, într-un cântec timpii rămân egali între ei. Cine marchează timpii nu se grăbește și nu încetinește la jumătatea cântecului.' },
  { c: 'C', poza: 'bucuros', t: 'La cântecul de leagăn mă legăn încet, iar la cel de joacă bat repede pe genunchi!' },
  { c: 'B', q: { text: 'Într-un cântec de leagăn, timpii sunt...', var: ['rari', 'foarte repezi', 'lipsă'], corect: 'rari', bine: 'Bravo! Rari și liniștiți, ca legănatul.', rau: 'În cântecul de leagăn timpii sunt rari, liniștiți.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum o provocare! Picioarele pășesc pe loc timpii egali, iar palmele bat ritmul versului: Melc, melc, co-do-belc!', s: { obiecte: [...PALME, ...PASI_T] } },
  { c: 'B', poza: 'arata', t: 'Ai observat? La co-do, palmele bat de două ori pe un singur pas. Palmele bat de cinci ori, dar picioarele pășesc doar de patru ori.', s: { obiecte: cu([...PALME2, ...PASI_T], ['s3', 't3'], { bg: '#fde68a', lumina: true }) } },
  { c: 'B', q: { text: 'În versul melc, melc, co-do-belc, câți pași facem pe timpi?', var: ['patru', 'cinci', 'trei'], corect: 'patru', bine: 'Corect! Patru timpi, chiar dacă palmele bat de cinci ori.', rau: 'Picioarele pășesc patru timpi. Doar palmele bat de cinci ori, pentru că la co-do bat de două ori.' } },
  { c: 'C', poza: 'gandeste', t: 'Mi se încurcă mâinile cu picioarele!' },
  { c: 'B', poza: 'bucuros', t: 'E normal la început. Pornește doar cu pașii, apoi adaugă palmele. Sau lucrăm pe grupe: o grupă pășește timpii, alta bate ritmul, apoi schimbăm.' },
  { c: 'B', poza: 'arata', t: 'Și un joc: când muzica se oprește, înghețăm ca statuile, dar numărăm timpii în gând. Când pornește, intrăm exact pe timp, fără să ne grăbim.', s: { obiecte: [{ k: 'ceas', e: '🗿', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Palmele bat ritmul versului. Ce marchează picioarele?', var: ['timpii egali', 'pauza finală', 'nimic'], corect: 'timpii egali', bine: 'Bravo! Picioarele țin bătaia egală, ca un ceas.', rau: 'Picioarele marchează timpii egali, iar palmele bat ritmul versului.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: timpii sunt egali și îi marcăm cu pași, pe bancă sau cu bețișoare. Palmele pot bate ritmul, iar picioarele timpii.', s: { obiecte: [], card: { titlu: '⭐ Marcăm timpii', randuri: ['Timpii sunt egali, ca pașii la marș', 'Îi marcăm cu pași, pe bancă sau cu bețișoare', 'Rari sau repezi, timpii rămân egali', 'Palmele bat ritmul, picioarele bat timpii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Timpii sunt bătăile egale ale cântecului. Îi marcăm cu pași, pe bancă sau cu bețișoare. Palmele pot bate ritmul versului, iar picioarele timpii.' });
  return [
    e('O bătaie egală a cântecului se numește...', null, 'timp', ['strofă', 'pauză lungă']),
    e('Timpii unui cântec sunt...', null, 'egali', ['tot mai repezi', 'tot mai rari']),
    e('Într-un cântec vesel de joacă, timpii sunt de obicei...', null, 'mai repezi', ['foarte rari', 'inegali']),
    e('Cu ce NU marcăm timpii?', 'Cu ce nu marcăm timpii?', 'cu un strigăt', ['cu pași', 'cu bețișoare', 'pe bancă']),
    e('Câte bătăi din palme are versul „Melc, melc, codobelc”?', 'Câte bătăi din palme are versul: Melc, melc, codobelc?', 'cinci', ['patru', 'trei']),
    e('Când muzica se oprește, timpii îi numărăm...', null, 'în gând', ['cu voce tare', 'deloc']),
  ];
}
