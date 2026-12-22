// Opțional „De-a arhitectura”, clasa a III-a: Localitatea mea – repere în localitate, orientarea cu harta (vederea de sus,
// legenda, nordul, traseul) și alcătuirea localității: spațiu construit, spațiu public, spațiu verde. Profesor: Penso.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-localitatea', titlu: 'Localitatea mea: repere, orientare și alcătuire', icon: '🗺️', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-repere-alcatuirea-localitatii'] };
export const CAPITOLE = ['Pornim', 'Repere', 'Harta', 'Alcătuirea localității', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const REPERE = [{ k: 'ceas', e: '🕰️', l: 'turnul cu ceas', x: 110, y: 140, m: 80 }, { k: 'fant', e: '⛲', l: 'fântâna din piață', x: 260, y: 140, m: 80 }, { k: 'pod', e: '🌉', l: 'podul', x: 400, y: 140, m: 80 }, { k: 'copac', e: '🌳', l: 'stejarul bătrân', x: 530, y: 140, m: 80 }];
const HARTA = [
  et('n', '⬆ N', 580, 30, '#ffffff', 22),
  { k: 'casa', e: '🏠', l: 'casa', x: 90, y: 300, m: 60 },
  { k: 'drum', w: '· · · · · · · · ·', x: 230, y: 300, m: 28, c: '#fde68a' },
  { k: 'parc', e: '🌳', l: 'parc', x: 360, y: 300, m: 60 },
  { k: 'drum2', w: '⋮', x: 470, y: 225, m: 40, c: '#fde68a' },
  { k: 'fant', e: '⛲', l: 'piața', x: 470, y: 150, m: 60 },
  { k: 'scoala', e: '🏫', l: 'școala', x: 310, y: 80, m: 60 },
];
const LEGENDA = [et('l1', '🟩 parc, spațiu verde', 170, 90, '#ffffff', 22), et('l2', '⬜ clădiri', 454, 90, '#ffffff', 22), et('l3', '⬛ străzi', 170, 180, '#ffffff', 22), et('l4', '🟦 apă, râu', 454, 180, '#ffffff', 22)];
const ALCATUIRE = [
  et('constr', 'spațiu construit', 110, 70, '#fde68a', 22), { k: 'c', e: '🏘️', x: 110, y: 170, m: 90 },
  et('public', 'spațiu public', 312, 70, '#bfdbfe', 22), { k: 'p', e: '⛲', x: 312, y: 170, m: 90 },
  et('verde', 'spațiu verde', 514, 70, '#bbf7d0', 22), { k: 'v', e: '🌳', x: 514, y: 170, m: 90 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi pictăm o hartă! Învățăm să ne orientăm în localitatea noastră și să vedem din ce este alcătuită.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu drumul spre școală, dar nu știu să-l explic altcuiva.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru asta avem nevoie de repere. Un reper este un loc ușor de recunoscut, după care ne orientăm: un turn cu ceas, o fântână în piață, un pod sau un copac bătrân.', s: { obiecte: REPERE } },
  { c: 'B', poza: 'arata', t: 'Cu repere, un drum se explică ușor. De exemplu: ieși din casă, mergi până la pod, treci podul, apoi faci la dreapta la fântână. Școala e lângă turnul cu ceas.' },
  { c: 'B', q: { text: 'Care dintre acestea este un reper bun?', var: ['turnul cu ceas din centru', 'o mașină parcată', 'un nor pe cer'], corect: 'turnul cu ceas din centru', bine: 'Corect! Turnul stă mereu pe loc și se vede de departe.', rau: 'Mașina pleacă, norul trece. Un reper bun stă pe loc și se recunoaște ușor, ca turnul cu ceas.' }, s: { obiecte: REPERE } },
  { c: 'C', poza: 'gandeste', t: 'Pentru mine, un reper e brutăria care miroase a pâine caldă!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Uneori ne ajută și un miros sau un sunet, ca mirosul de pâine sau clopoțelul școlii. Cel mai sigur rămân însă clădirile și locurile care se văd de departe.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Harta este desenul unui loc văzut de sus, micșorat la scară, ca planul unei clădiri. Pe ea vedem străzile, clădirile, parcurile și apele.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Pe o hartă, nordul este de obicei sus. Așa știm cum s-o întoarcem. Săgeata cu litera N ne arată nordul.', s: { obiecte: cu(HARTA, 'n', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă nordul e sus, atunci sudul e jos, estul e la dreapta, iar vestul e la stânga. Acestea sunt punctele cardinale.', s: { obiecte: [et('pn', 'N', 312, 50, '#ffffff', 30), et('ps', 'S', 312, 300, '#ffffff', 30), et('pe', 'E', 500, 175, '#ffffff', 30), et('pv', 'V', 124, 175, '#ffffff', 30), { k: 'roza', e: '🧭', x: 312, y: 175, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să înțelegem harta, citim legenda. Legenda explică semnele: verdele arată parcurile, albastrul arată apa, iar alte semne arată clădirile și străzile.', s: { obiecte: LEGENDA } },
  { c: 'B', q: { text: 'Ce ne explică legenda unei hărți?', var: ['ce înseamnă semnele și culorile', 'o poveste cu zâne', 'cât e ceasul'], corect: 'ce înseamnă semnele și culorile', bine: 'Bravo! Legenda e cheia hărții.', rau: 'Legenda unei hărți nu e o poveste. Ea explică ce înseamnă semnele și culorile.' }, s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'Pe hartă putem urmări un traseu. Uite: de acasă trecem pe lângă parc, ajungem în piață, la fântână, apoi mergem spre școală.', s: { obiecte: cu(HARTA, ['casa', 'drum', 'parc', 'drum2', 'fant', 'scoala'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe cele mai multe hărți, nordul este...', var: ['sus', 'jos', 'în mijloc'], corect: 'sus', bine: 'Corect! Nordul e sus, iar sudul e jos.', rau: 'Pe cele mai multe hărți, nordul este sus. Săgeata cu litera N ne ajută.' }, s: { obiecte: HARTA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, din ce este alcătuită o localitate. Spațiul construit cuprinde clădirile: case, blocuri, școli, magazine.', s: { obiecte: cu(ALCATUIRE, ['constr', 'c'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Spațiul public este al tuturor: străzile, trotuarele, piețele, parcurile. Oricine poate trece pe acolo. Spațiul verde înseamnă parcurile, grădinile, aleile cu copaci și pădurile din apropiere.', s: { obiecte: cu(ALCATUIRE, ['public', 'p', 'verde', 'v'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci parcul este și spațiu public, și spațiu verde?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Parcul e al tuturor și e plin de verdeață. Curtea casei tale, în schimb, este un spațiu privat: e doar al familiei tale.', s: { obiecte: [{ k: 'parc', e: '🌳', l: 'parc: public și verde', x: 200, y: 160, m: 110 }, { k: 'curte', e: '🏡', l: 'curtea: privată', x: 430, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Piața din centrul orașului este un spațiu...', var: ['public', 'privat', 'secret'], corect: 'public', bine: 'Bravo! Piața este a tuturor locuitorilor.', rau: 'În piață poate merge oricine. Este un spațiu public.' }, s: { obiecte: ALCATUIRE } },
  { c: 'B', q: { text: 'Care este un spațiu verde?', var: ['grădina publică', 'parcarea', 'blocul'], corect: 'grădina publică', bine: 'Corect! Grădinile și parcurile sunt spații verzi.', rau: 'Parcarea și blocul sunt construite. Grădina publică este un spațiu verde.' } },
  { c: 'B', poza: 'arata', t: 'Acum fă-ți propria hartă! Desenează drumul de acasă până la școală, văzut de sus. Pune pe ea cel puțin trei repere și o legendă cu semnele tale.', s: { obiecte: [{ k: 'har', e: '🗺️', x: 312, y: 280, m: 100 }], creta: ['Harta mea:', '3 repere + legendă + N'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Colorează cu verde spațiile verzi și cu galben spațiile publice. Apoi arată-le părinților harta și explică-le traseul, ca un adevărat ghid.' },
  { c: 'C', poza: 'bucuros', t: 'Reperele mele sunt podul, brutăria și stejarul bătrân. Și pun săgeata nordului sus!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne orientăm în localitate!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Localitatea mea', randuri: ['Reperele: locuri ușor de recunoscut.', 'Harta: văzută de sus, cu nordul sus și cu legendă.', 'Localitatea are spațiu construit, spațiu public și spațiu verde.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Reperele ne ajută să ne orientăm. Harta are nordul sus și o legendă.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un reper este...', 'un loc ușor de recunoscut', ['o mașină care trece', 'un drum oarecare']),
    e('Harta arată un loc văzut...', 'de sus', ['din față', 'de dedesubt']),
    e('Pe hartă, nordul este de obicei...', 'sus', ['jos', 'în stânga']),
    e('Ce citim ca să înțelegem semnele de pe hartă?', 'legenda', ['titlul unei povești', 'ceasul']),
    e('Parcul este un spațiu...', 'verde și public', ['privat', 'construit și închis'], 'Parcul e al tuturor și e plin de verdeață.'),
    e('Curtea casei tale este un spațiu...', 'privat', ['public', 'al tuturor trecătorilor'], 'Curtea e doar a familiei tale.'),
    e('Blocurile și școlile fac parte din spațiul...', 'construit', ['verde', 'acvatic'], 'Clădirile formează spațiul construit.'),
    e('Pe hartă, culoarea albastră arată de obicei...', 'apa', ['clădirile', 'pădurea'], 'Legenda ne spune ce înseamnă fiecare culoare.'),
    e('Drumul de acasă la școală, desenat pe hartă, este un...', 'traseu', ['reper', 'acoperiș'], 'Traseul este drumul pe care îl urmăm.'),
  ];
}
