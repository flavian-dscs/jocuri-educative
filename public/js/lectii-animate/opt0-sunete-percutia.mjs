// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Corpul meu e un instrument: palme, pași, degete. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-percutia', titlu: 'Corpul meu e un instrument: palme, pași, degete', icon: '👏', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-percutia-corporala'] };
export const CAPITOLE = ['Pornim', 'Sunetele corpului', 'Pașii pe ritm', 'Cântăm și batem', 'Regula'];

const CORP = rand([['palme', '👏', 'palme'], ['picioare', '🦶', 'picioare'], ['genunchi', '🦵', 'genunchi'], ['deget', '☝️', 'deget pe bancă']], 150, { m: 86 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știai că și corpul tău poate cânta, ca un instrument?', s: { obiecte: [{ k: 'copil', e: '🧒', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Corpul meu? Dar nu am nicio tobă!' },
  { c: 'B', poza: 'bucuros', t: 'Nu ai nevoie! Palmele, picioarele și degetele fac sunete. Hai să le descoperim.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Batem din palme: clap, clap. Batem ușor din picioare: tup, tup. Batem cu palmele pe genunchi: pac, pac.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Și cu degetul, sau cu creionul, pe bancă: tic, tic. Ușor, ca să nu stricăm nimic.', s: { obiecte: cu(CORP, 'deget', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce sunet fac palmele?', var: ['clap, clap', 'miau, miau', 'cucurigu'], corect: 'clap, clap', bine: 'Corect! Palmele fac clap, clap.', rau: 'Când batem din palme, se aude clap, clap.' }, s: { obiecte: cu(CORP, 'palme', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum batem din picioare?', var: ['ușor', 'cât putem de tare', 'în colegi'], corect: 'ușor', bine: 'Bravo! Batem ușor, ca să nu deranjăm pe nimeni.', rau: 'Batem ușor din picioare, ca să nu deranjăm vecinii sau colegii.' }, s: { obiecte: cu(CORP, 'picioare', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare cântec are un puls, ca inima sau ca un ceas: unu, doi, unu, doi. Pe puls putem merge pe loc.', s: { obiecte: [{ k: 'inima', e: '💓', x: 200, y: 140, m: 100 }, { k: 'pasi', e: '👣', x: 424, y: 140, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Pășim pe loc, egal, nici prea repede, nici prea încet: stâng, drept, stâng, drept.', s: { obiecte: [{ k: 'pasi', e: '👣', l: 'stâng, drept', x: 312, y: 150, m: 120, lumina: true }] } },
  { c: 'C', poza: 'bucuros', t: 'Merg ca un soldățel de jucărie, pe ritm!' },
  { c: 'B', q: { text: 'Pe pulsul cântecului pășim...', var: ['egal', 'cum vrem', 'în salturi mari'], corect: 'egal', bine: 'Corect! Pașii sunt egali, ca tic-tacul ceasului.', rau: 'Pe puls pășim egal, ca un ceas.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În cântecul „Dacă vesel se trăiește”, cântecul ne spune ce să facem: batem din palme, batem din picioare.', s: { obiecte: rand([['palme', '👏', 'clap, clap'], ['picioare', '🦶', 'tup, tup']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Ascultăm cuvintele cântecului și facem mișcarea exact când e rândul ei. Apoi ne oprim împreună.' },
  { c: 'B', q: { text: 'Când facem mișcarea din cântec?', var: ['când ne spune cântecul', 'oricând vrem', 'după ce se termină'], corect: 'când ne spune cântecul', bine: 'Bravo! Ascultăm și batem la momentul potrivit.', rau: 'Facem mișcarea atunci când ne spune cântecul.' } },
  { c: 'B', q: { text: 'Cu ce cântă corpul nostru?', var: ['cu palmele și picioarele', 'cu ghiozdanul', 'cu urechile'], corect: 'cu palmele și picioarele', bine: 'Corect! Corpul e un instrument.', rau: 'Corpul cântă cu palmele, picioarele, genunchii și degetele.' }, s: { obiecte: CORP } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, cântă un cântec preferat și bate din palme pe ritmul lui. Apoi încearcă pe genunchi.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: corpul meu e un instrument. Bat din palme, pășesc pe ritm și cânt ușor, fără să deranjez.', s: { obiecte: [], card: { titlu: '⭐ Corpul cântă', randuri: ['👏 Palme: clap. 🦶 Picioare: tup', 'Pășesc egal, pe ritm', 'Bat ușor, la momentul potrivit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Corpul e un instrument: palme, picioare, genunchi, degete. Batem ușor și pe ritm.' });
  return [
    e('👏 Palmele fac...', 'Palmele fac...', 'clap, clap', ['muuu', 'cling-cling']),
    e('🦶 Picioarele fac...', 'Picioarele fac...', 'tup, tup', ['cip-cip', 'miau']),
    e('☝️ Cu degetul pe bancă batem...', 'Cu degetul pe bancă batem...', 'ușor', ['cât de tare putem', 'în colegi']),
    e('👣 Pe ritmul cântecului pășim...', 'Pe ritmul cântecului pășim...', 'egal', ['în salturi', 'cum vrem']),
    e('Pulsul cântecului e ca...', null, 'tic-tacul ceasului', ['un strigăt', 'o tăcere']),
    e('Corpul nostru poate fi un...', null, 'instrument', ['ceas', 'scaun']),
    e('Mișcarea din cântec o facem...', null, 'când ne spune cântecul', ['oricând', 'niciodată']),
    e('🦵 Pe genunchi batem cu...', 'Pe genunchi batem cu...', 'palmele', ['capul', 'cartea']),
  ];
}
