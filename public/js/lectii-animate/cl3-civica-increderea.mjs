// Educație civică, clasa a III-a: Încrederea în sine și în ceilalți – punctele tari, cuvântul „încă”, greșelile ca
// pași spre reușită, cererea de ajutor; pe cine ne putem baza, cum câștigăm încrederea (prin fapte), cum se pierde,
// prudența față de necunoscuți (și pe internet), adulții de încredere. Profesor: Bali.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-increderea', titlu: 'Încrederea în sine și în ceilalți', icon: '💪', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-increderea'] };
export const CAPITOLE = ['Pornim', 'Încrederea în mine', 'Învăț din greșeli', 'Încrederea în ceilalți', 'Regula'];

const PUNCTE = [
  { k: 'pt', w: 'Punctele mele tari', box: true, bg: '#fde68a', m: 26, x: 312, y: 50 },
  ...coloanaCuv([['p1', '⭐ ...'], ['p2', '⭐ ...'], ['p3', '⭐ ...']], 130, { m: 24, bg: '#fef9c3' }, 75),
];
const TURN = [
  { k: 't1', w: 'mă țin de cuvânt', box: true, bg: '#fdba74', m: 18, x: 200, y: 330 },
  { k: 't2', w: 'înapoiez ce împrumut', box: true, bg: '#fdba74', m: 18, x: 200, y: 270 },
  { k: 't3', w: 'spun adevărul', box: true, bg: '#fdba74', m: 18, x: 200, y: 210 },
  { k: 't4', w: 'păstrez secretele bune', box: true, bg: '#fdba74', m: 18, x: 200, y: 150 },
  { k: 'tt', e: '🧱', l: 'încrederea se clădește încet', x: 470, y: 150, m: 80 },
  { k: 'tm', w: 'o minciună o poate dărâma', box: true, bg: '#fecaca', m: 18, x: 470, y: 300 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre încredere: încrederea în tine și încrederea în ceilalți.', s: { obiecte: [{ k: 'incr', e: '🤝', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori am impresia că nu pot face nimic bine.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mulți copii simt asta din când în când. Și mulți adulți! Încrederea în sine înseamnă să știi ce poți face, să crezi că poți învăța ce încă nu știi și să încerci, chiar dacă nu-ți iese din prima.', s: { obiecte: rand([['stiu', '💪', 'știu ce pot'], ['invat', '🌱', 'pot învăța'], ['incerc', '🚀', 'încerc']], 170, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Fă un exercițiu cu mine. Gândește-te la trei lucruri pe care le faci bine. Poate desenezi frumos, poate alergi repede, poate știi să-ți asculți prietenii. Acestea sunt punctele tale tari.', s: { obiecte: PUNCTE } },
  { c: 'C', poza: 'bucuros', t: 'Eu construiesc lucruri din cuburi, am grijă de cățelul meu și citesc repede!' },
  { c: 'B', poza: 'arata', t: 'Vezi? Iar când nu știi ceva, adaugă un cuvânt mic: încă. Nu spui: Nu știu să înot. Spui: Încă nu știu să înot. Cuvântul încă îți amintește că poți învăța.', s: { obiecte: [{ k: 'nu', w: 'Nu știu să înot.', box: true, bg: '#fecaca', m: 28, tai: true, x: 312, y: 110 }, { k: 'inca', w: 'Încă nu știu să înot.', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 250, lumina: true }] } },
  { c: 'B', q: { text: 'Care propoziție arată încredere în sine?', var: ['încă nu știu, dar învăț', 'n-o să reușesc niciodată', 'nu pot și gata'], corect: 'încă nu știu, dar învăț', bine: 'Bravo! Cuvântul încă lasă ușa deschisă spre reușită.', rau: 'Niciodată și gata închid ușa. Cine are încredere spune: Încă nu știu, dar învăț.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Greșelile nu înseamnă că nu ești în stare. Sunt pași spre reușită. Nimeni nu învață bicicleta fără să cadă de câteva ori. Important e să te ridici și să te întrebi: Ce pot face altfel data viitoare?', s: { obiecte: [{ k: 'bici', e: '🚲', x: 312, y: 150, m: 130 }, { k: 'altfel', w: 'Ce pot face altfel data viitoare?', box: true, bg: '#fde68a', m: 22, x: 312, y: 310 }] } },
  { c: 'B', q: { text: 'Ai greșit trei exerciții la lucrare. Ce te ajută?', var: ['caut unde am greșit', 'nu mai încerc', 'rup foaia'], corect: 'caut unde am greșit', bine: 'Corect! Așa greșeala devine o lecție, iar data viitoare îți iese.', rau: 'Dacă renunți sau rupi foaia, nu înveți nimic. Cauți unde ai greșit și încerci din nou.' } },
  { c: 'B', poza: 'arata', t: 'Încrederea în sine nu înseamnă să crezi că știi totul. Cine are încredere în el cere ajutor fără rușine: Mă ajuți, te rog, să înțeleg?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, încrederea în ceilalți. Ai încredere într-un prieten când știi că se ține de cuvânt, că îți spune adevărul și că nu râde de tine când greșești.', s: { obiecte: randCuv([['c1', 'se ține de cuvânt'], ['c2', 'spune adevărul'], ['c3', 'nu râde de mine']], 170, { m: 22, bg: '#bfdbfe' }) } },
  { c: 'C', poza: 'gandeste', t: 'Și cum câștig eu încrederea celorlalți?' },
  { c: 'B', poza: 'arata', t: 'La fel, prin fapte, zi de zi. Te ții de promisiuni, înapoiezi la timp ce ai împrumutat, păstrezi secretele frumoase. Încrederea se clădește încet, ca un turn din cărămizi, și se poate dărâma repede, cu o singură minciună.', s: { obiecte: TURN } },
  { c: 'B', q: { text: 'Cum câștigi încrederea unui prieten?', var: ['mă țin de cuvânt', 'îi spun secretele altora', 'uit de promisiuni'], corect: 'mă țin de cuvânt', bine: 'Exact! Fiecare promisiune ținută mai pune o cărămidă la turnul încrederii.', rau: 'Secretele altora spuse mai departe și promisiunile uitate dărâmă încrederea. Ne ținem de cuvânt.' } },
  { c: 'B', poza: 'arata', t: 'Dar nu avem încredere în oricine. Unui necunoscut nu-i spunem adresa, nu plecăm cu el și nu-i deschidem ușa, oricât de prietenos ar părea. La fel și pe internet, unde nu știi cine scrie de fapt.', s: { obiecte: rand([['usa', '🚪', 'nu deschid'], ['adresa', '🏠', 'nu spun adresa'], ['net', '💻', 'atenție pe internet']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Într-un joc online, cineva necunoscut îți cere adresa. Ce faci?', var: ['nu i-o dau și le spun părinților', 'i-o dau', 'îi dau și numărul de telefon'], corect: 'nu i-o dau și le spun părinților', bine: 'Corect! Datele tale nu se dau necunoscuților, iar părinții trebuie să afle.', rau: 'Adresa și telefonul nu se dau niciodată necunoscuților. Refuzi și le spui părinților.' } },
  { c: 'B', poza: 'arata', t: 'Avem însă adulți de încredere: părinții, bunicii, doamna învățătoare, consilierul școlar. Pe ei îi căutăm când avem o problemă sau când ceva ne sperie.', s: { obiecte: rand([['par', '👨‍👩‍👧', 'părinții'], ['bun', '👵', 'bunicii'], ['inv', '👩‍🏫', 'învățătoarea'], ['cons', '🧑‍💼', 'consilierul']], 160, { m: 76 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele două fețe ale încrederii.', s: { obiecte: [], card: { titlu: '⭐ Încrederea', randuri: ['Îmi cunosc punctele tari și pot învăța ce încă nu știu.', 'Greșelile sunt pași spre reușită.', 'Câștig încrederea altora prin fapte.', 'Nu am încredere în necunoscuți, nici pe internet.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Încrederea în sine vine din ce știm și din curajul de a învăța. Încrederea altora o câștigăm prin fapte.' });
  return [
    e('Ce cuvânt mic te ajută când nu știi ceva?', null, 'încă', ['niciodată', 'deloc']),
    e('Greșelile sunt...', null, 'pași spre reușită', ['motiv să renunț', 'o rușine']),
    e('Ai încredere într-un prieten care...', null, 'se ține de cuvânt', ['te minte', 'râde de tine']),
    e('Încrederea se poate pierde repede printr-o...', null, 'minciună', ['întrebare', 'glumă bună']),
    e('Un necunoscut te cheamă să mergi cu el. Ce faci?', null, 'refuz și spun unui adult', ['merg', 'îi dau adresa']),
    e('Cine are încredere în sine...', null, 'cere ajutor fără rușine', ['nu întreabă niciodată', 'crede că știe tot']),
  ];
}
