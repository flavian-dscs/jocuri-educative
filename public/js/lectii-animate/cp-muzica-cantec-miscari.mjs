// Muzică și mișcare, clasa pregătitoare: Cântecul cu mișcări: facem ce spun versurile. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-cantec-miscari', titlu: 'Cântecul cu mișcări', icon: '🙌', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['0-muzica-cantecul-cu-miscari'] };
export const CAPITOLE = ['Pornim', 'Versurile ne spun', 'Exersăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Unele cântece ne spun ce să facem: să batem din palme, să sărim, să ne învârtim.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă versul: Bate din palme, unu, doi! Ce facem? Batem din palme de două ori.', s: { obiecte: [{ k: 'd', e: '👏', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Versul spune: Bate din picior! Ce facem?', var: ['batem din picior', 'ne culcăm', 'cântăm la pian'], corect: 'batem din picior', bine: 'Corect! Facem exact ce spune versul.', rau: 'Facem ce spune versul: batem din picior.' }, s: { obiecte: [{ k: 'd', e: '🦶', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Unele cântece ne pun să imităm animale: sărim ca iepurașul, zburăm ca păsărica, mergem ca ursul.', s: { obiecte: rand([['iepure', '🐰'], ['pasare', '🐦'], ['urs', '🐻']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu să merg legănat, ca ursul!' },
  { c: 'B', q: { text: 'Versul spune: Zboară păsărica! Ce mișcare facem?', var: ['fluturăm brațele', 'ne ascundem', 'stăm pe loc'], corect: 'fluturăm brațele', bine: 'Bravo! Brațele sunt aripile noastre.', rau: 'Ca păsărica, fluturăm brațele.' }, s: { obiecte: [{ k: 'd', e: '🐦', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mișcarea vine odată cu cuvântul, nici mai devreme, nici mai târziu. De aceea ascultăm cu atenție.' },
  { c: 'B', poza: 'arata', t: 'Și ne mișcăm cu grijă, ca să nu-i lovim pe colegii de lângă noi.' },
  { c: 'B', q: { text: 'Când facem mișcarea?', var: ['când o spune versul', 'oricând', 'la sfârșitul zilei'], corect: 'când o spune versul', bine: 'Corect! Mișcarea merge cu cuvântul.', rau: 'Facem mișcarea exact când o spune versul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm versul, facem mișcarea la timp și avem grijă de colegi.', s: { obiecte: [], card: { titlu: '⭐ Cântecul cu mișcări', randuri: ['Ascult versul', 'Fac mișcarea la timp', 'Am grijă de colegi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La cântecul cu mișcări facem exact ce spun versurile, la timpul potrivit.' });
  return [
    e('🐰 Sari ca iepurașul! Ce facem?', 'Sari ca iepurașul! Ce facem?', 'sărim', ['dormim', 'citim']),
    e('👏 Bate din palme! Ce facem?', 'Bate din palme! Ce facem?', 'batem din palme', ['plângem', 'mâncăm']),
    e('Învârte-te pe loc! Ce facem?', null, 'ne învârtim', ['ne așezăm', 'plecăm']),
    e('Când ne mișcăm, avem grijă de...', null, 'colegi', ['nori', 'pantofi']),
    e('🐻 Cum merge ursul?', 'Cum merge ursul?', 'legănat', ['în zbor', 'înot']),
  ];
}
