// Educație fizică, clasa a II-a: Jocuri sportive, un pas mai departe: formarea echipelor egale; reguli noi la minifotbal (autul), minibaschet (punctele, dublul dribling), minihandbal (trei secunde); badminton, tenis de câmp și tenis de masă – reguli de bază. Profesor: Iepu.
import { rand, randCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-jocuri-sportive', titlu: 'Jocuri sportive: echipe și reguli', icon: '⚽', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['2-educatie-fizica-jocuri-sportive'] };
export const CAPITOLE = ['Pornim', 'Formăm echipele', 'Fotbal, baschet, handbal', 'Badminton și tenis', 'Regula'];

const NUMARAM = randCuv([['n1', '1'], ['n2', '2'], ['n3', '1'], ['n4', '2'], ['n5', '1'], ['n6', '2']], 130, { m: 34 }).map((o, i) => ({ ...o, bg: i % 2 ? '#bfdbfe' : '#fecdd3' }));
const MINGE = rand([['fot', '⚽', 'minifotbal'], ['bas', '🏀', 'minibaschet'], ['han', '🤾', 'minihandbal']], 120, { m: 90 });
const RACHETA = rand([['bad', '🏸', 'badminton'], ['tenis', '🎾', 'tenis de câmp'], ['masa', '🏓', 'tenis de masă']], 120, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce e driblingul, cine prinde mingea cu mâna la fotbal și câți pași facem cu mingea la handbal. Azi învățăm reguli noi și jucăm cu racheta.', s: { obiecte: [{ k: 'd', e: '⚽', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de joc formăm echipele. Ca să fie corect, ne numărăm din unu în doi: cei cu unu într-o echipă, cei cu doi în cealaltă. Așa echipele ies egale.', s: { obiecte: NUMARAM } },
  { c: 'B', poza: 'arata', t: 'Fiecare echipă poartă maiouri de altă culoare, ca să ne recunoaștem colegii. Apoi alegem un căpitan și stabilim cine e portar.', s: { obiecte: rand([['ro', '🟥', 'echipa roșie'], ['al', '🟦', 'echipa albastră']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau să fiu în echipă doar cu prietenii mei?' },
  { c: 'B', poza: 'bucuros', t: 'La sport ne jucăm cu toți colegii. Echipele se schimbă de la un joc la altul și așa ne facem prieteni noi.' },
  { c: 'B', q: { text: 'Cum formăm două echipe egale?', var: ['ne numărăm unu, doi', 'alegem doar prietenii', 'alege cel mai mare'], corect: 'ne numărăm unu, doi', bine: 'Corect! Așa echipele ies egale și nimeni nu rămâne pe dinafară.', rau: 'Ne numărăm din unu în doi, iar echipele ies egale.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La minifotbal, când mingea iese peste linia laterală, o repunem din aut: cu ambele mâini, de deasupra capului, cu ambele picioare pe pământ.', s: { obiecte: cu(MINGE, 'fot', { lumina: true }), creta: ['Autul: cu ambele mâini, de deasupra capului'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'La minibaschet, un coș din joc valorează două puncte, iar o aruncare liberă, un punct. Dacă ai oprit driblingul, nu ai voie să driblezi din nou: pasezi sau arunci la coș.', s: { obiecte: cu(MINGE, 'bas', { lumina: true }), creta: ['Coș din joc: 2 puncte · aruncare liberă: 1 punct'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'La minihandbal ținem mingea în mână cel mult trei secunde, apoi o pasăm, aruncăm la poartă sau driblăm. Așa jocul merge repede.', s: { obiecte: cu(MINGE, 'han', { lumina: true }), creta: ['Cu mingea în mână: cel mult 3 secunde'], cretaY: 290 } },
  { c: 'B', q: { text: 'Cum repunem mingea din aut la fotbal?', var: ['cu ambele mâini', 'cu piciorul', 'cu capul'], corect: 'cu ambele mâini', bine: 'Bravo! De deasupra capului, cu picioarele pe pământ.', rau: 'Autul se execută cu ambele mâini, de deasupra capului.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Câte puncte valorează un coș din joc la minibaschet?', var: ['două', 'cinci', 'zece'], corect: 'două', bine: 'Corect! Iar aruncarea liberă valorează un punct.', rau: 'Un coș din joc valorează două puncte.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La badminton fluturașul nu are voie să cadă pe jos în terenul nostru. Îl lovim înainte să atingă podeaua și îl trimitem peste fileu.', s: { creta: [], obiecte: cu(RACHETA, 'bad', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Serviciul la badminton se face de jos: lovim fluturașul sub nivelul taliei și îl trimitem în diagonală, în terenul adversarului.' },
  { c: 'B', poza: 'arata', t: 'La tenisul de câmp mingea are voie să sară o singură dată în terenul nostru, apoi o lovim. La tenisul de masă mingea sare o dată pe partea fiecărui jucător.', s: { obiecte: cu(RACHETA, 'tenis', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă trimitem mingea în afara terenului sau pe lângă masă, punctul e al adversarului. De aceea lovim cu grijă, nu doar tare.', s: { obiecte: RACHETA } },
  { c: 'C', poza: 'bucuros', t: 'Deci la tenis las mingea să sară o dată, apoi o lovesc peste fileu!' },
  { c: 'B', q: { text: 'De câte ori poate sări mingea în terenul tău la tenis?', var: ['o singură dată', 'de trei ori', 'de zece ori'], corect: 'o singură dată', bine: 'Bravo! După o săritură o lovim peste fileu.', rau: 'La tenis mingea poate sări o singură dată în terenul tău.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: formăm echipe egale, repunem mingea din aut cu ambele mâini, la baschet coșul valorează două puncte, iar la badminton și tenis trimitem mingea peste fileu, în teren.', s: { obiecte: [], card: { titlu: '⭐ Echipe și reguli', randuri: ['Echipe egale, maiouri colorate', 'Fotbal: autul cu ambele mâini', 'Handbal: cel mult 3 secunde cu mingea', 'Tenis: mingea sare o singură dată'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Formăm echipe egale numărându-ne din unu în doi. Autul se execută cu ambele mâini. Un coș din joc valorează două puncte. La handbal ținem mingea cel mult trei secunde. La tenis mingea sare o singură dată în terenul nostru.' });
  return [
    e('Ca echipele să fie egale, ne numărăm...', null, 'din unu în doi', ['după înălțime', 'după prieteni']),
    e('⚽ Autul la fotbal se execută cu...', 'Cu ce se execută autul la fotbal?', 'ambele mâini', ['un picior', 'genunchiul']),
    e('🏀 O aruncare liberă la baschet valorează...', 'Câte puncte valorează o aruncare liberă la baschet?', 'un punct', ['două puncte', 'zece puncte']),
    e('La handbal ținem mingea în mână cel mult...', null, 'trei secunde', ['un minut', 'zece secunde']),
    e('🏸 La badminton fluturașul nu are voie să...', 'Ce nu are voie să facă fluturașul la badminton?', 'cadă pe jos', ['treacă fileul', 'zboare']),
    e('Am trimis mingea în afara terenului. Punctul este...', null, 'al adversarului', ['al meu', 'al arbitrului']),
  ];
}
