// Opțional „Comunicare relațională”, clasa a IV-a: Apoziție / opoziție – diferențiere, punct de vedere, vizualizare;
// consensul – integrarea poziției celuilalt: 1+1=3 (eu, tu și relația noastră). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-consensul', titlu: 'Apoziție, opoziție și consens: regula 1+1=3', icon: '🤝', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-consensul-1-plus-1-egal-3'] };
export const CAPITOLE = ['Pornim', 'Opoziția', 'Apoziția', 'Consensul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const OPOZ = [
  { k: 'a', e: '🧒', l: 'Andrei: cântec!', x: 120, y: 140, m: 90 },
  { k: 's1', e: '⬅️', x: 230, y: 140, m: 50 },
  { k: 'vs', w: 'contra', box: true, bg: '#fecdd3', m: 26, x: 312, y: 140 },
  { k: 's2', e: '➡️', x: 394, y: 140, m: 50 },
  { k: 'e', e: '👧', l: 'Elena: scenetă!', x: 504, y: 140, m: 90 },
];
const APOZ = [
  { k: 'a', e: '🧒', l: 'Andrei', x: 200, y: 110, m: 80 },
  { k: 'e', e: '👧', l: 'Elena', x: 424, y: 110, m: 80 },
  et('ia', '🎵 un cântec ne unește', 200, 250, '#bfdbfe', 21),
  et('ie', '🎭 o scenetă e amuzantă', 424, 250, '#fde68a', 21),
];
const CIFRA = [
  { k: 'a', e: '🧒', l: 'E un șase!', x: 312, y: 50, m: 60 },
  { k: 'c', w: '6', box: true, bg: '#ffffff', m: 70, x: 312, y: 170 },
  { k: 'e', e: '👧', l: 'E un nouă!', x: 312, y: 290, m: 60 },
];
const TREI = [
  et('eu', '🧒 1: eu', 110, 110, '#bfdbfe', 26),
  et('plus', '+', 215, 110, '#ffffff', 30),
  et('tu', '👧 1: tu', 320, 110, '#fde68a', 26),
  et('eg', '=', 420, 110, '#ffffff', 30),
  et('noi', '🤝 3', 520, 110, '#bbf7d0', 30),
  et('expl', 'eu, tu și relația noastră', 312, 240, '#bbf7d0', 26),
];
const DRUM = coloanaCuv([['d1', '1. Fiecare spune ce vrea și de ce'], ['d2', '2. Ne ascultăm, fără să atacăm'], ['d3', '3. Căutăm ce e bun în ambele idei'], ['d4', '4. Construim o idee nouă, a noastră']], 60, { m: 22, bg: '#bfdbfe' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm cum doi oameni cu păreri diferite pot ajunge la o idee mai bună decât a fiecăruia. Este regula unu plus unu egal trei.' },
  { c: 'C', poza: 'gandeste', t: 'Unu plus unu egal trei? La matematică așa ceva e greșit!' },
  { c: 'B', poza: 'bucuros', t: 'La matematică, da. În relații, însă, se poate. Vei vedea la final de ce. Întâi, să vedem cum stau două păreri una față de alta.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru serbare, Andrei vrea ca clasa să cânte. Elena vrea să jucăm o scenetă. Ei pot sta în opoziție: eu contra ta. Fiecare trage de partea lui, ca la funie.', s: { obiecte: OPOZ } },
  { c: 'B', poza: 'arata', t: 'În opoziție, fiecare vrea să câștige: Cântecul e mai bun! Ba nu, sceneta! La final, unul câștigă și celălalt pierde. Sau se supără amândoi.', s: { obiecte: cu(OPOZ, 'vs', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă opoziția?', var: ['eu contra ta: unul câștigă, altul pierde', 'punem ideile una lângă alta', 'construim o idee comună'], corect: 'eu contra ta: unul câștigă, altul pierde', bine: 'Corect! Opoziția pune părerile una împotriva celeilalte.', rau: 'A pune ideile alături este apoziție, iar ideea comună este consens. Opoziția înseamnă: eu contra ta.' }, s: { obiecte: OPOZ } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Apoziția e altceva. Înseamnă să pun părerea mea lângă părerea ta, nu împotriva ei. Le privim pe amândouă, una lângă alta.', s: { obiecte: APOZ } },
  { c: 'B', poza: 'arata', t: 'Uite: pe jos e scrisă o cifră. Andrei stă într-o parte și spune: E un șase! Elena stă în partea cealaltă și spune: E un nouă! Amândoi au dreptate, din locul lor.', s: { obiecte: CIFRA } },
  { c: 'C', poza: 'gandeste', t: 'Deci fiecare vede altfel, după locul în care stă.' },
  { c: 'B', poza: 'arata', t: 'Exact! Asta e punctul de vedere: locul din care privesc. Ca să-l înțeleg pe celălalt, mă mut pentru o clipă în locul lui și mă uit de acolo.', s: { obiecte: cu(CIFRA, 'c', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este un punct de vedere?', var: ['locul din care privesc o situație', 'o regulă pentru toți', 'o greșeală'], corect: 'locul din care privesc o situație', bine: 'Bravo! Fiecare are un punct de vedere, după locul din care privește.', rau: 'Punctul de vedere nu e o greșeală. E locul din care privesc o situație.' }, s: { obiecte: CIFRA } },
  { c: 'B', poza: 'arata', t: 'În apoziție, fiecare își spune părerea, iar celălalt ascultă fără să o atace. Eu cred că un cântec ne-ar uni pe toți. Eu cred că o scenetă ar fi mai amuzantă.', s: { obiecte: cu(APOZ, ['ia', 'ie'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție arată apoziție?', var: ['Ideea ta e alta decât a mea. Hai să le punem alături.', 'Ideea ta e proastă!', 'Doar eu am dreptate.'], corect: 'Ideea ta e alta decât a mea. Hai să le punem alături.', bine: 'Perfect! Ai pus ideile una lângă alta, fără să ataci.', rau: 'Celelalte atacă ideea celuilalt: asta e opoziție. Apoziția pune ideile alături.' }, s: { obiecte: APOZ } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Consensul înseamnă să ajungem la o soluție pe care o acceptăm amândoi, din toată inima. Nimeni nu câștigă împotriva celuilalt. Integrez poziția celuilalt, adică îi fac loc în soluție.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Andrei și Elena caută împreună. Ce-ar fi o scenetă care se termină cu un cântec? Ideea nouă e mai bogată decât fiecare idee singură.', s: { obiecte: [{ k: 'm', e: '🎭', x: 230, y: 140, m: 100 }, { k: 'p', e: '➕', x: 312, y: 140, m: 50 }, { k: 'n', e: '🎵', x: 394, y: 140, m: 100 }, et('id', 'o scenetă care se termină cu un cântec', 312, 280, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Aceasta este regula unu plus unu egal trei. Unu sunt eu, unu ești tu, iar trei înseamnă eu, tu și relația noastră. Ideea comună adaugă ceva ce nu avea niciunul singur.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Deci și relația dintre noi contează, ca un al treilea membru al echipei.' },
  { c: 'B', q: { text: 'În regula 1+1=3, ce înseamnă trei?', rostit: 'În regula unu plus unu egal trei, ce înseamnă trei?', var: ['eu, tu și relația noastră', 'doar eu', 'doar tu'], corect: 'eu, tu și relația noastră', bine: 'Minunat! Când lucrăm împreună, relația noastră aduce ceva în plus.', rau: 'Trei nu înseamnă doar unul dintre noi. Înseamnă eu, tu și relația noastră.' }, s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Drumul spre consens: fiecare spune ce vrea și de ce. Ne ascultăm. Căutăm ce e bun în ambele idei. Construim o idee nouă. Apoi verificăm: suntem amândoi mulțumiți?', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Ana vrea o excursie la munte, iar Mihai vrea să meargă la un lac. Care este o soluție de consens?', var: ['un lac de munte, cu drumeție pe traseu', 'doar munte, cum vrea Ana', 'nicio excursie'], corect: 'un lac de munte, cu drumeție pe traseu', bine: 'Bravo! Soluția îi cuprinde pe amândoi.', rau: 'Dacă alegem doar ce vrea unul, e tot opoziție. Consensul face loc ambelor idei.' }, s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Activitate: data viitoare când nu ești de acord cu cineva din familie, încearcă jocul șase sau nouă. Spune ce vezi tu, ascultă ce vede celălalt, apoi căutați împreună o idee a treia.', s: { obiecte: CIFRA } },
  { c: 'C', poza: 'bucuros', t: 'Eu și fratele meu ne certăm mereu pe ce film vedem. Data viitoare căutăm o idee a treia!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: punem ideile alături, nu una împotriva alteia, și construim împreună.', s: { obiecte: [], card: { titlu: '⭐ Apoziție și consens', randuri: ['⚔️ Opoziție: eu contra ta', '🤲 Apoziție: ideea mea lângă ideea ta', '👀 Fiecare vede din punctul lui de vedere', '🤝 1 + 1 = 3: eu, tu și relația noastră'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Opoziție: eu contra ta. Apoziție: ideile alături. Consens: o idee nouă, bună pentru amândoi: unu plus unu egal trei.' });
  return [
    e('Eu contra ta este...', 'opoziție', ['apoziție', 'consens']),
    e('Ideea mea lângă ideea ta este...', 'apoziție', ['opoziție', 'ceartă']),
    e('O soluție acceptată de amândoi din toată inima este...', 'consensul', ['opoziția', 'cearta']),
    e('Locul din care privesc o situație este...', 'punctul de vedere', ['punctul de la final', 'o regulă']),
    e('Unul vede un șase, altul un nouă. Cine are dreptate?', 'amândoi, din locul lor', ['doar primul', 'niciunul']),
    e('În 1+1=3, al treilea este...', 'relația noastră', ['un străin', 'un premiu'], 'În unu plus unu egal trei, al treilea este...'),
    e('A integra poziția celuilalt înseamnă...', 'a-i face loc în soluție', ['a o ignora', 'a o critica']),
    e('În apoziție, celălalt ascultă...', 'fără să atace', ['și strigă', 'și râde']),
    e('După ce găsim o soluție, verificăm dacă...', 'suntem amândoi mulțumiți', ['am câștigat eu', 'celălalt a pierdut']),
  ];
}
