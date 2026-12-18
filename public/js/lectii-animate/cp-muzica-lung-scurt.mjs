// Muzică și mișcare, clasa pregătitoare: Sunete lungi și sunete scurte. Profesor: Noti.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-lung-scurt', titlu: 'Sunete lungi și sunete scurte', icon: '〰️', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-lung-scurt'] };
export const CAPITOLE = ['Pornim', 'Lung și scurt', 'Le desenăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Sunetele pot fi lungi sau scurte. Hai să le ascultăm!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunetul lung ține mult, ca sirena vaporului: tuuuuu. Sunetul scurt se termină repede, ca picătura: pic!', s: { obiecte: rand([['vapor', '🚢', 'lung'], ['picatura', '💧', 'scurt']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Sirena vaporului face un sunet...', var: ['lung', 'scurt'], corect: 'lung', bine: 'Corect! Tuuuuu ține mult.', rau: 'Sirena vaporului ține mult: e un sunet lung.' }, s: { obiecte: [{ k: 'd', e: '🚢', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Bătaia în ușă, cioc, e un sunet...', var: ['scurt', 'lung'], corect: 'scurt', bine: 'Bravo! Cioc se termină repede.', rau: 'Cioc în ușă e un sunet scurt.' }, s: { obiecte: [{ k: 'd', e: '🚪', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și lupul la lună? Auuuu!' },
  { c: 'B', poza: 'bucuros', t: 'Un sunet foarte lung! Ai ascultat bine.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem desena sunetele: sunetul lung e o linie lungă, sunetul scurt e un punct.', s: { obiecte: randCuv([['l', '━━━ lung'], ['s', '• scurt']], 150) } },
  { c: 'B', poza: 'arata', t: 'Și le putem arăta cu mâna: pentru sunetul lung tragem mâna departe, pentru cel scurt batem o dată din palme.' },
  { c: 'B', q: { text: 'Cum desenăm un sunet scurt?', var: ['un punct', 'o linie lungă', 'un cerc mare'], corect: 'un punct', bine: 'Corect! Scurt ca un punct.', rau: 'Sunetul scurt îl desenăm ca un punct.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: sunetul lung ține mult, ca o linie; sunetul scurt trece repede, ca un punct.', s: { obiecte: [], card: { titlu: '⭐ Lung și scurt', randuri: ['Lung: ━━━ tuuuu', 'Scurt: • pic!', 'Arăt cu mâna'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sunetul lung ține mult (linie); sunetul scurt trece repede (punct).' });
  return [
    e('💧 Picătura face pic! Sunetul e...', 'Picătura face pic. Sunetul este lung sau scurt?', 'scurt', ['lung']),
    e('🐺 Lupul urlă: Auuuu! Sunetul e...', 'Lupul urlă: Auuuu! Sunetul este lung sau scurt?', 'lung', ['scurt']),
    e('━━━ Linia lungă arată un sunet...', 'Linia lungă arată un sunet lung sau scurt?', 'lung', ['scurt']),
    e('👏 O bătaie din palme este un sunet...', 'O bătaie din palme este un sunet lung sau scurt?', 'scurt', ['lung']),
    e('Sunetul lung ține...', null, 'mult', ['puțin', 'deloc']),
  ];
}
