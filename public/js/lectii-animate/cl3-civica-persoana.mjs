// Educație civică, clasa a III-a: Ce înseamnă să fim persoane? Persoana față de animal și lucru (gândește, simte,
// alege, face promisiuni), numele și certificatul de naștere, aceeași valoare și același respect pentru toți,
// răspunderea pentru propriile fapte. Profesor: Bali.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-persoana', titlu: 'Ce înseamnă să fim persoane?', icon: '🧑', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-ce-inseamna-persoana'] };
export const CAPITOLE = ['Pornim', 'Ce este o persoană', 'Cine sunt eu', 'Fiecare persoană contează', 'Regula'];

const TREI = rand([['copil', '🧒', 'copilul'], ['pisica', '🐈', 'pisica'], ['robot', '🤖', 'robotul']], 150, { m: 100 });
const PUTERI = rand([['gand', '🧠', 'gândește'], ['simt', '❤️', 'simte'], ['alege', '🧭', 'alege']], 120, { m: 90 });
const DOAR_OMUL = coloanaCuv([['o1', 'spune în cuvinte ce simte'], ['o2', 'face promisiuni'], ['o3', 'judecă binele și răul']], 160, { bg: '#bae6fd', m: 24 }, 70);
const CERTIFICAT = [
  { k: 'c0', w: 'CERTIFICAT DE NAȘTERE', box: true, bg: '#fde68a', m: 26, x: 312, y: 50 },
  ...coloanaCuv([['c1', 'Nume: Popescu'], ['c2', 'Prenume: Ilinca'], ['c3', 'Data nașterii: 5 mai 2017'], ['c4', 'Locul nașterii: Iași']], 125, { m: 22 }, 64),
];
const EU_SUNT = [
  { k: 'e0', w: 'Eu sunt...', box: true, bg: '#fbcfe8', m: 26, x: 312, y: 50 },
  ...coloanaCuv([['e1', '🎨 Ce îmi place: ...'], ['e2', '🚲 Ce știu să fac: ...'], ['e3', '🤝 Prietenii mei: ...'], ['e4', '🌟 Visul meu: ...']], 125, { m: 22, bg: '#fce7f3' }, 64),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. La educație civică pornim cu o întrebare mare: ce înseamnă să fim persoane?', s: { obiecte: [{ k: 'oameni', e: '🧑‍🤝‍🧑', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Persoană? Păi, o persoană e orice om, nu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai dreptate, persoana este omul. Dar uită-te la tablă: un copil, o pisică și un robot de jucărie. Toți trei se pot mișca. Sunt toți persoane?', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Care dintre ei este o persoană?', var: ['copilul', 'pisica', 'robotul'], corect: 'copilul', bine: 'Corect! Doar omul este persoană. Pisica este o ființă vie, iar robotul este un lucru.', rau: 'Pisica este o ființă vie, dar nu o persoană, iar robotul este doar un lucru. Persoana este copilul.' } },
  { c: 'B', poza: 'arata', t: 'Ce are omul în plus? Gândește: își pune întrebări și caută răspunsuri. Simte: se bucură, se întristează, îi pasă de alții. Și alege ce face, apoi răspunde pentru alegerile lui.', s: { obiecte: PUTERI } },
  { c: 'C', poza: 'gandeste', t: 'Dar și pisica mea simte. Toarce când e mulțumită și fuge când se sperie.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine observat! Animalele simt și ele, de aceea le ocrotim. Dar numai omul poate spune în cuvinte ce simte, poate face o promisiune și se poate întreba dacă o faptă e bună sau rea.', s: { obiecte: [...PUTERI.map((o) => ({ ...o, y: 70, m: 60 })), ...DOAR_OMUL] } },
  { c: 'B', q: { text: 'Ce poate face doar o persoană?', var: ['să facă o promisiune', 'să mănânce', 'să doarmă'], corect: 'să facă o promisiune', bine: 'Bravo! Toate viețuitoarele mănâncă și dorm, dar numai omul face promisiuni și se ține de ele.', rau: 'Mâncatul și somnul sunt pentru toate viețuitoarele. Numai omul face promisiuni.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare persoană are un nume. Când te-ai născut, numele tău a fost scris într-un document important: certificatul de naștere. Acolo apar numele, prenumele, data și locul nașterii.', s: { obiecte: CERTIFICAT } },
  { c: 'C', poza: 'bucuros', t: 'Deci prenumele e numele meu mic, iar numele e cel al familiei mele!' },
  { c: 'B', q: { text: 'Ce scrie în certificatul de naștere?', var: ['numele și locul nașterii', 'jucăria preferată', 'numele prietenilor'], corect: 'numele și locul nașterii', bine: 'Exact! Certificatul arată cine ești și unde și când te-ai născut.', rau: 'În certificatul de naștere scrie numele, prenumele, data și locul nașterii.' } },
  { c: 'B', poza: 'arata', t: 'Dar o persoană nu e doar un nume pe o hârtie. Te descriu și lucrurile care îți plac, ce știi să faci, prietenii tăi și visurile tale. Nimeni altcineva nu are exact aceleași răspunsuri.', s: { obiecte: EU_SUNT } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiindcă fiecare om este o persoană, toți oamenii au aceeași valoare. Un bebeluș, un bunic, un copil nou în clasă, un om bogat sau unul sărac: toți merită respect.', s: { obiecte: rand([['bebe', '👶', 'bebeluș'], ['bunic', '👴', 'bunic'], ['nou', '🧒', 'copil nou'], ['vecina', '👩‍🦽', 'vecina']], 160, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Chiar și un om pe care nu-l cunosc?' },
  { c: 'B', poza: 'arata', t: 'Da! Nu trebuie să cunoști pe cineva ca să te porți frumos cu el. Îl saluți, îl lași să treacă, nu râzi de el. Nu ne purtăm niciodată cu un om ca și cum ar fi un lucru: nu-l împingem din drum și nu-l folosim doar ca să obținem ce vrem.', s: { obiecte: randCuv([['sal', 'îl salut'], ['las', 'îl las să treacă'], ['rad', 'nu râd de el']], 170, { m: 26, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Un copil nou intră în clasă. Ce faci?', var: ['îl salut și mă prezint', 'mă prefac că nu-l văd', 'râd de hainele lui'], corect: 'îl salut și mă prezint', bine: 'Foarte frumos! Așa îi arăți că e o persoană binevenită în clasă.', rau: 'Copilul nou e o persoană la fel de valoroasă ca tine. Îl saluți și te prezinți.' } },
  { c: 'B', poza: 'arata', t: 'Încă ceva: o persoană răspunde pentru faptele ei. Dacă ai greșit, nu dai vina pe altul și nu fugi. Spui: Eu am greșit și repar.', s: { obiecte: [{ k: 'resp', e: '🙋', x: 312, y: 130, m: 110 }, { k: 'resp2', w: 'Răspund pentru faptele mele.', box: true, bg: '#fde68a', m: 28, x: 312, y: 290, lumina: true }] } },
  { c: 'B', q: { text: 'Ai vărsat din greșeală apă pe caietul colegului. Ce faci?', var: ['recunosc și îl ajut', 'spun că a fost altcineva', 'plec repede'], corect: 'recunosc și îl ajut', bine: 'Bravo! Recunoști ce ai făcut și repari cât poți. Așa face o persoană responsabilă.', rau: 'Nu dăm vina pe altul și nu fugim. Recunoaștem greșeala și ajutăm la uscarea caietului.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Să fiu persoană înseamnă să gândesc, să simt, să aleg și să-i respect pe ceilalți.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă să fim persoane.', s: { obiecte: [], card: { titlu: '⭐ Ce înseamnă să fim persoane', randuri: ['Persoana este omul: gândește, simte și alege.', 'Fiecare persoană are un nume și este unică.', 'Toate persoanele au aceeași valoare și merită respect.', 'O persoană răspunde pentru faptele ei.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Persoana este omul: gândește, simte, alege și răspunde pentru faptele ei. Toate persoanele merită respect.' });
  return [
    e('Care dintre acestea este o persoană?', null, 'vecinul meu', ['câinele vecinului', 'mașina vecinului']),
    e('Ce poate face doar omul?', null, 'să facă o promisiune', ['să alerge', 'să doarmă']),
    e('În ce document este trecut numele tău de la naștere?', null, 'certificatul de naștere', ['carnetul de note', 'biletul de autobuz']),
    e('Cine merită respect?', null, 'toate persoanele', ['doar prietenii', 'doar adulții']),
    e('Ai stricat din greșeală jucăria unui coleg. Ce faci?', null, 'recunosc și repar', ['o ascund', 'dau vina pe altul']),
    e('Ce înseamnă că o persoană alege?', null, 'hotărăște ce face', ['nu se gândește', 'face orice i se spune']),
  ];
}
