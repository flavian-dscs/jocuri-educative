// Muzică și mișcare, clasa I: Sunete lungi și sunete scurte: jocul animalelor, mișcarea și șirurile de sunete. Profesor: Noti.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-lung-scurt', titlu: 'Lung și scurt: jocul animalelor', icon: '🐾', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['1-muzica-lung-scurt'] };
export const CAPITOLE = ['Pornim', 'Animalele cântă', 'Ne mișcăm', 'Șiruri de sunete', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că un sunet poate fi lung sau scurt. Azi ne jucăm jocul animalelor: ascultăm, ne mișcăm și facem șiruri de sunete.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Văcuța cântă lung: muuuu. Bufnița, noaptea, tot lung: uuuu.', s: { obiecte: rand([['vaca', '🐄', 'lung'], ['bufnita', '🦉', 'lung']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Rățușca are sunete scurte: mac, mac! La fel puiul: piu, piu, piu!', s: { obiecte: rand([['rata', '🦆', 'scurt'], ['pui', '🐤', 'scurt']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Văcuța face muuuu. Sunetul e...', rostit: 'Văcuța face muuuu. Sunetul este lung sau scurt?', var: ['lung', 'scurt'], corect: 'lung', bine: 'Corect! Muuuu ține mult.', rau: 'Muuuu ține mult: e un sunet lung.' }, s: { obiecte: [{ k: 'vaca', e: '🐄', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Puiul face piu, piu, piu. Sunetele sunt...', rostit: 'Puiul face piu, piu, piu. Sunetele sunt lungi sau scurte?', var: ['scurte', 'lungi'], corect: 'scurte', bine: 'Bravo! Fiecare piu se termină repede.', rau: 'Piu, piu, piu sunt sunete scurte.' }, s: { obiecte: [{ k: 'pui', e: '🐤', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ne mișcăm! La sunetul lung alunecăm încet, cu brațele deschise, ca o lebădă. La sunetul scurt sărim o dată pe loc, ca o vrăbiuță.', s: { obiecte: rand([['lebada', '🦢', 'lung: alunec'], ['vrabie', '🐦', 'scurt: sar']], 160, { m: 110 }) } },
  { c: 'C', poza: 'bucuros', t: 'Lung: alunec. Scurt: sar! Lung: alunec. Scurt: sar!' },
  { c: 'B', poza: 'bucuros', t: 'Iar când muzica se oprește, înghețăm ca statuile! Ne mișcăm cu grijă, fără să ne atingem colegii.' },
  { c: 'B', q: { text: 'La un sunet scurt, ce facem în joc?', var: ['sărim o dată', 'alunecăm încet', 'ne culcăm'], corect: 'sărim o dată', bine: 'Corect! Scurt și sprinten, ca vrăbiuța.', rau: 'La sunetul scurt sărim o dată pe loc.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Sunetele se pot pune în șir. Linia este un sunet lung, punctul este un sunet scurt. Uite: lung, scurt, scurt.', s: { obiecte: randCuv([['a', '━━'], ['b', '•'], ['c', '•']], 170, { m: 44 }) } },
  { c: 'B', poza: 'arata', t: 'Îl putem spune cu animalele: muuuu, mac, mac! Sau cu palmele: tragem mâna departe pentru cel lung, apoi batem de două ori, scurt.', s: { obiecte: [...randCuv([['a', '━━'], ['b', '•'], ['c', '•']], 110, { m: 44 }), ...rand([['vaca', '🐄'], ['r1', '🦆'], ['r2', '🦆']], 260, { m: 80 })] } },
  { c: 'B', q: { text: '━━ • •  Ce auzim?', rostit: 'Linie lungă, punct, punct. Ce auzim?', var: ['lung, scurt, scurt', 'scurt, scurt, lung', 'lung, lung, lung'], corect: 'lung, scurt, scurt', bine: 'Bravo! Linia e lungă, punctele sunt scurte.', rau: 'Linia e un sunet lung, iar punctele sunt sunete scurte: lung, scurt, scurt.' }, s: { obiecte: randCuv([['a', '━━'], ['b', '•'], ['c', '•']], 170, { m: 44 }) } },
  { c: 'B', q: { text: '• • ━━  Ce se potrivește?', rostit: 'Punct, punct, linie lungă. Ce se potrivește?', var: ['mac, mac, muuuu', 'muuuu, mac, mac', 'muuuu, muuuu'], corect: 'mac, mac, muuuu', bine: 'Corect! Întâi două sunete scurte, apoi unul lung.', rau: 'Două puncte înseamnă două sunete scurte, mac, mac, iar linia, la final, un sunet lung, muuuu.' }, s: { obiecte: randCuv([['b', '•'], ['c', '•'], ['a', '━━']], 170, { m: 44 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să inventez și eu un șir?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Alege linii și puncte, apoi cântă-le cu un animal preferat. Un coleg poate să ghicească șirul tău.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetul lung ține mult, ca o linie; sunetul scurt trece repede, ca un punct. Le putem pune în șiruri.', s: { obiecte: [], card: { titlu: '⭐ Lung și scurt', randuri: ['Lung ━━ : muuuu, alunec ca lebăda', 'Scurt • : mac, sar ca vrăbiuța', 'Șir: ━━ • •'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Linia este un sunet lung (muuuu), punctul este un sunet scurt (mac).' });
  return [
    e('🦉 Bufnița face uuuu. Sunetul e...', 'Bufnița face uuuu. Sunetul este lung sau scurt?', 'lung', ['scurt']),
    e('🦆 Rața face mac, mac. Sunetele sunt...', 'Rața face mac, mac. Sunetele sunt lungi sau scurte?', 'scurte', ['lungi']),
    e('În jocul animalelor, la sunetul lung...', null, 'alunecăm încet', ['sărim pe loc', 'batem din picior']),
    e('━━ ━━ •  Cum se citește?', 'Linie lungă, linie lungă, punct. Cum se citește?', 'lung, lung, scurt', ['scurt, lung, lung', 'scurt, scurt, scurt']),
    e('Punctul înseamnă un sunet...', null, 'scurt', ['lung']),
    e('Când muzica se oprește, noi...', null, 'înghețăm ca statuile', ['fugim', 'strigăm']),
  ];
}
