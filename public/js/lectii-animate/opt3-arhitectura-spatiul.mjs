// Opțional „De-a arhitectura”, clasa a III-a: Spațiul în arhitectură – plin și gol, interior și exterior (ușa, fereastra,
// prispa, balconul), proporție, simetrie-asimetrie, armonie; machete pentru vederea în spațiu. Profesor: Penso.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-spatiul', titlu: 'Spațiul în arhitectură: plin și gol, interior și exterior', icon: '🧊', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-spatiul-in-arhitectura'] };
export const CAPITOLE = ['Pornim', 'Plin și gol', 'Interior și exterior', 'Simetrie și armonie', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CANA = [{ k: 'cana', e: '☕', x: 200, y: 150, m: 150 }, et('plin', 'plin: pereții', 440, 110, '#fecdd3', 24), et('gol', 'gol: locul pentru ceai', 440, 200, '#bfdbfe', 24)];
const CAMERA = [
  { k: 'zid', w: '▢', x: 312, y: 175, m: 300, c: '#fde68a' },
  et('p', 'plin: zidurile', 312, 40, '#fecdd3', 22), et('g', 'gol: camera', 312, 175, '#bfdbfe', 24),
];
const LEGATURI = [{ k: 'usa', e: '🚪', l: 'ușa', x: 130, y: 150, m: 90 }, { k: 'fer', e: '🪟', l: 'fereastra', x: 312, y: 150, m: 90 }, { k: 'balcon', e: '🏡', l: 'prispa, terasa', x: 494, y: 150, m: 90 }];
const SIMETRIE = [{ k: 'flut', e: '🦋', x: 160, y: 150, m: 130 }, { k: 'pal', e: '🏛️', x: 440, y: 150, m: 130 }, { k: 'axa', w: '┆', x: 440, y: 150, m: 150, c: '#fde68a' }, { k: 'axa2', w: '┆', x: 160, y: 150, m: 150, c: '#fde68a' }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Un sculptor lucrează cu piatra, un pictor cu culorile. Arhitectul lucrează cu ceva ce nu se vede, dar se simte: spațiul.' },
  { c: 'C', poza: 'gandeste', t: 'Spațiul? Ca acolo unde zboară rachetele?' },
  { c: 'B', poza: 'bucuros', t: 'Nu chiar! În arhitectură, spațiul este locul în care ne mișcăm, ne jucăm și trăim: camera, holul, curtea, piața. Hai să vedem cum îl construim.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite o cană. Pereții ei sunt plinul. Dar folosim cana pentru golul din ea, unde punem ceaiul. Fără gol, cana n-ar fi bună de nimic.', s: { obiecte: CANA } },
  { c: 'B', poza: 'arata', t: 'La fel e și cu o clădire. Zidurile, stâlpii și acoperișul sunt plinul. Camerele, holurile și curțile dintre ele sunt golul. Noi trăim în gol!', s: { obiecte: CAMERA } },
  { c: 'B', q: { text: 'Într-o clădire, ce este golul?', var: ['camera în care stăm', 'zidul de cărămidă', 'acoperișul'], corect: 'camera în care stăm', bine: 'Corect! Golul e spațiul dintre ziduri, cel în care trăim.', rau: 'Zidul și acoperișul sunt plinul. Golul este camera în care stăm.' }, s: { obiecte: CAMERA } },
  { c: 'B', poza: 'arata', t: 'Arhitectul așază plinurile ca să modeleze golurile. Un perete mutat puțin face o cameră mai largă sau mai strâmtă. Un tavan mai înalt face camera să pară mai mare.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Spațiul din interiorul clădirii se numește interior. Tot ce e afară, adică strada, curtea și grădina, este exteriorul.', s: { obiecte: [et('in', 'interior', 180, 100, '#fde68a', 30), { k: 'casa', e: '🛋️', x: 180, y: 220, m: 100 }, et('ex', 'exterior', 444, 100, '#bbf7d0', 30), { k: 'gr', e: '🌳', x: 444, y: 220, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Interiorul și exteriorul se leagă prin uși și ferestre. Pe ușă trecem noi, iar pe fereastră intră lumina și aerul și privim afară.', s: { obiecte: LEGATURI } },
  { c: 'B', poza: 'arata', t: 'Unele locuri sunt la mijloc, nici chiar înăuntru, nici chiar afară. Prispa caselor vechi de la sat sau o terasă acoperită au acoperiș deasupra, dar sunt deschise spre curte.', s: { obiecte: cu(LEGATURI, 'balcon', { lumina: true }) } },
  { c: 'B', q: { text: 'Prin ce intră lumina în interior?', var: ['prin fereastră', 'prin zid', 'prin podea'], corect: 'prin fereastră', bine: 'Bravo! Fereastra leagă interiorul de exterior și aduce lumină.', rau: 'Zidul și podeaua sunt plinuri. Lumina intră prin fereastră.' }, s: { obiecte: LEGATURI } },
  { c: 'C', poza: 'bucuros', t: 'Clasa noastră este interiorul, iar curtea școlii este exteriorul!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar fereastra clasei e ca un tablou viu: prin ea vezi exteriorul schimbându-se în fiecare anotimp.' },
  { c: 'B', q: { text: 'Prispa casei este un loc...', var: ['între interior și exterior', 'doar în interior', 'sub pământ'], corect: 'între interior și exterior', bine: 'Corect! Are acoperiș, dar e deschisă spre curte.', rau: 'Prispa are acoperiș, dar e deschisă spre curte: e un loc între interior și exterior.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, trei cuvinte de artist. Primul este simetria. O formă e simetrică dacă, trasând o linie prin mijloc, cele două părți arată ca în oglindă. Uite fluturele și fațada acestei clădiri.', s: { obiecte: SIMETRIE } },
  { c: 'B', poza: 'arata', t: 'Când părțile sunt diferite, spunem că forma este asimetrică. O casă cu ușa într-o parte și cu un turn în cealaltă poate fi asimetrică, dar tot frumoasă și echilibrată.', s: { obiecte: [{ k: 'asim', e: '🏰', x: 312, y: 150, m: 170 }] } },
  { c: 'B', q: { text: 'O fațadă este simetrică dacă...', var: ['cele două jumătăți arată ca în oglindă', 'are multe culori', 'are un singur etaj'], corect: 'cele două jumătăți arată ca în oglindă', bine: 'Perfect! Ca aripile unui fluture.', rau: 'Culorile și etajele nu contează aici. Simetric înseamnă că cele două jumătăți arată ca în oglindă.' }, s: { obiecte: SIMETRIE } },
  { c: 'B', poza: 'arata', t: 'Al doilea cuvânt este proporția: mărimile părților se potrivesc între ele. O ușă uriașă la o casă mică ar arăta ciudat. Al treilea cuvânt este armonia: toate părțile se potrivesc și nimic nu deranjează privirea.', s: { obiecte: [et('pr', 'proporție', 180, 140, '#fde68a', 30), et('ar', 'armonie', 444, 140, '#bbf7d0', 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Cum pot să văd spațiul, dacă nu se vede?' },
  { c: 'B', poza: 'arata', t: 'Cu o machetă! Ia o cutie de pantofi fără capac. Fă o gaură mică într-o latură, cât să privești prin ea, ca un omuleț. Apoi așază înăuntru pereți din carton și mută-i.', s: { obiecte: [{ k: 'cutie', e: '📦', x: 220, y: 160, m: 140 }, { k: 'ochi', e: '👁️', l: 'privești prin gaură', x: 450, y: 160, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Vezi cum se schimbă spațiul? Cu pereții apropiați, pare strâmt. Dacă decupezi, cu ajutorul unui adult, o fereastră în cutie, intră lumina și totul pare mai larg.' },
  { c: 'C', poza: 'bucuros', t: 'Fac macheta acasă și le arăt colegilor camera cea mai luminoasă!' },
  { c: 'B', q: { text: 'Ce înseamnă armonie?', var: ['toate părțile se potrivesc', 'toate părțile sunt roșii', 'clădirea e foarte înaltă'], corect: 'toate părțile se potrivesc', bine: 'Bravo! În armonie, nimic nu deranjează privirea.', rau: 'Culoarea sau înălțimea singure nu fac armonia. Armonie înseamnă că toate părțile se potrivesc.' }, s: { obiecte: [et('ar', 'armonie', 312, 150, '#bbf7d0', 40)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum lucrează arhitectul cu spațiul!', s: { obiecte: [], card: { titlu: '⭐ Spațiul', randuri: ['Plinul: zidurile. Golul: spațiul în care trăim.', 'Ușile și ferestrele leagă interiorul de exterior.', 'Simetrie, proporție, armonie: părți bine potrivite.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Plinul: zidurile. Golul: camerele. Ușa și fereastra leagă interiorul de exterior.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Într-o clădire, zidurile sunt...', 'plinul', ['golul', 'exteriorul']),
    e('Camera în care ne jucăm este...', 'golul', ['plinul', 'acoperișul']),
    e('Grădina din fața casei este...', 'exteriorul', ['interiorul', 'plinul'], 'Tot ce e afară din clădire este exteriorul.'),
    e('Ce leagă interiorul de exterior?', 'ușa și fereastra', ['tavanul', 'podeaua']),
    e('Fluturele are aripile...', 'simetrice', ['asimetrice', 'pătrate'], 'Cele două aripi arată ca în oglindă: sunt simetrice.'),
    e('O casă cu un turn doar într-o parte este...', 'asimetrică', ['simetrică', 'fără fațadă'], 'Când părțile sunt diferite, forma e asimetrică.'),
    e('O ușă uriașă la o casă mică nu are...', 'proporții bune', ['culori', 'clanță'], 'Proporția: mărimile părților se potrivesc între ele.'),
    e('Cu ce poți vedea mai bine spațiul unei camere?', 'cu o machetă', ['cu un termometru', 'cu un cântar'], 'Privește printr-o gaură în macheta din cutie.'),
    e('Prispa și terasa acoperită sunt locuri...', 'între interior și exterior', ['sub pământ', 'fără acoperiș și fără pereți'], 'Au acoperiș, dar sunt deschise spre afară.'),
  ];
}
