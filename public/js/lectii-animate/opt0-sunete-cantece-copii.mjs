// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Cântece pentru copii: folclor, colinde, muzică din desene animate. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-cantece-copii', titlu: 'Cântece pentru copii: folclor, colinde, muzică din desene animate', icon: '🎶', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-cantecele-copiilor'] };
export const CAPITOLE = ['Pornim', 'Folclorul copiilor', 'Colindele', 'Desene și teatru', 'Învățăm un cântec', 'Regula'];

const FELURI = rand([['folclor', '🐌', 'folclorul copiilor'], ['colinde', '❄️', 'colinde'], ['desene', '📺', 'desene animate'], ['papusi', '🎭', 'teatru de păpuși']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm cântece pentru copii. Sunt de mai multe feluri.', s: { obiecte: FELURI } },
  { c: 'C', poza: 'gandeste', t: 'Ce fel de cântece există?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele sunt foarte vechi. Copiii le-au cântat la joacă de pe vremea bunicilor. Le spunem folclorul copiilor.', s: { obiecte: cu(FELURI, 'folclor', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Așa este „Melc, melc, codobelc”, pe care copiii îl cântă melcului ca să scoată coarnele.', s: { obiecte: [{ k: 'melc', e: '🐌', l: 'Melc, melc, codobelc', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Tot din folclorul copiilor sunt și numărătorile. Cu ele alegem cine începe jocul.' },
  { c: 'B', q: { text: 'Cântecele vechi de joacă ale copiilor se numesc...', var: ['folclorul copiilor', 'colinde', 'reclame'], corect: 'folclorul copiilor', bine: 'Corect! Le cântau și bunicii când erau mici.', rau: 'Cântecele vechi de joacă se numesc folclorul copiilor.' }, s: { obiecte: [{ k: 'melc', e: '🐌', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Colindele sunt cântece vechi de iarnă. De sărbători, copiii merg cu colindul din casă în casă și primesc colaci, mere și nuci.', s: { obiecte: rand([['zapada', '❄️'], ['casa', '🏠'], ['mere', '🍎']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Iarna trecută am colindat cu fratele meu la bunici!' },
  { c: 'B', q: { text: 'Când cântăm colinde?', var: ['iarna, de sărbători', 'vara, la mare', 'la ora de sport'], corect: 'iarna, de sărbători', bine: 'Bravo! Colindele sunt cântece de iarnă.', rau: 'Colindele le cântăm iarna, de sărbători.' }, s: { obiecte: [{ k: 'zapada', e: '❄️', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Muzica se aude și în desene animate, la teatrul de păpuși, la spectacole și în filme. Ea ne spune dacă e o clipă veselă sau una liniștită.', s: { obiecte: cu(FELURI, ['desene', 'papusi'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde mai auzim muzică pentru copii?', var: ['la teatrul de păpuși', 'în frigider', 'în sertar'], corect: 'la teatrul de păpuși', bine: 'Corect! Și în desene animate și în filme.', rau: 'Muzică auzim la teatrul de păpuși, în desene animate și în filme.' }, s: { obiecte: [{ k: 'papusi', e: '🎭', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Cum învățăm un cântec pe de rost? Întâi îl ascultăm. Apoi îl cântăm pe bucăți mici, din nou și din nou.', s: { obiecte: rand([['ascult', '👂', 'ascult'], ['repet', '🔁', 'repet'], ['cant', '🎤', 'cânt']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'La urmă le legăm, și cântecul întreg rămâne în minte. Ne ajută și mișcările care arată cuvintele.' },
  { c: 'B', q: { text: 'Cum învățăm un cântec nou?', var: ['ascultăm și repetăm pe bucăți', 'îl cântăm o singură dată', 'nu-l ascultăm'], corect: 'ascultăm și repetăm pe bucăți', bine: 'Bravo! Așa îl ținem minte.', rau: 'Întâi ascultăm, apoi repetăm pe bucăți mici.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, întreabă un bunic sau un părinte ce cântec cântau la joacă. Învățați-l împreună!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: avem cântece de joacă, colinde și muzică din desene, teatru și filme. Le învățăm ascultând și repetând.', s: { obiecte: [], card: { titlu: '⭐ Cântecele copiilor', randuri: ['🐌 Folclorul copiilor', '❄️ Colindele, iarna', '📺 Desene, teatru, filme'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Folclorul copiilor are cântece de joacă vechi; colindele sunt cântece de iarnă.' });
  return [
    e('🐌 „Melc, melc, codobelc” este...', 'Melc, melc, codobelc este...', 'un cântec de joacă', ['o colindă', 'un film']),
    e('❄️ Colindele le cântăm...', 'Colindele le cântăm...', 'iarna', ['vara', 'toamna']),
    e('Cu numărătorile alegem...', null, 'cine începe jocul', ['ce mâncăm', 'ce haine purtăm']),
    e('📺 Unde mai e muzică pentru copii?', 'Unde mai e muzică pentru copii?', 'în desene animate', ['în frigider', 'în sertar']),
    e('Folclorul copiilor are cântece...', null, 'vechi, de joacă', ['de ieri', 'fără cuvinte']),
    e('Un cântec nou îl învățăm...', null, 'pe bucăți', ['dintr-odată', 'fără să-l ascultăm']),
    e('Întâi cântecul îl...', null, 'ascultăm', ['uităm', 'ștergem']),
    e('🍎 La colindat, copiii primesc...', 'La colindat, copiii primesc...', 'mere și colaci', ['teme', 'note']),
  ];
}
