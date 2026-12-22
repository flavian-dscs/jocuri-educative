// Educație pentru sănătate (opțional), clasa I: Alimente variate pentru un corp sănătos – vitamine și iod. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-tipuri-alimente', titlu: 'Alimente variate pentru un corp sănătos: vitamine și iod', icon: '🥕', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-tipuri-alimente'] };
export const CAPITOLE = ['Pornim', 'Tipuri de alimente', 'Vitaminele', 'Iodul', 'Regula'];

const eticheta = (k, w, bg, y = 50) => ({ k, w, box: true, bg, c: '#fff', x: 312, y, m: 30 });
const PLANTE = [eticheta('t', 'din plante', '#43a047'), ...rand([['morcov', '🥕'], ['mar', '🍎'], ['paine', '🍞'], ['orez', '🍚'], ['fasole', '🫘']], 180, { m: 80 })];
const ANIMALE = [eticheta('t', 'de la animale', '#1e88e5'), ...rand([['lapte', '🥛'], ['branza', '🧀'], ['ou', '🥚'], ['carne', '🍗'], ['peste', '🐟']], 180, { m: 80 })];
const CURCUBEU = rand([['rosie', '🍅', 'roșu'], ['morcov', '🥕', 'portocaliu'], ['banana', '🍌', 'galben'], ['broccoli', '🥦', 'verde'], ['struguri', '🍇', 'mov']], 170, { m: 80 });
const IOD = rand([['peste', '🐟', 'pește'], ['lapte', '🥛', 'lapte'], ['ou', '🥚', 'ouă'], ['sare', '🧂', 'sare iodată']], 170, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi aflăm de ce e bine să mâncăm alimente variate, adică de mai multe feluri.', s: { obiecte: [{ k: 'farfurie', e: '🍽️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu aș mânca în fiecare zi doar paste. Nu e bine?' },
  { c: 'B', poza: 'arata', t: 'Pastele sunt bune. Dar niciun aliment nu are, singur, tot ce îi trebuie corpului. De aceea mâncăm în fiecare zi alimente diferite.', s: { obiecte: [{ k: 'paste', e: '🍝', x: 200, y: 160, m: 110 }, { k: 'plus', w: '+', x: 312, y: 160, m: 60, c: '#fef9c3' }, { k: 'altele', e: '🥗', x: 424, y: 160, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele alimente vin de la plante: legumele, fructele, fasolea și cerealele, adică grâul din care se face pâinea, orezul și porumbul.', s: { obiecte: PLANTE } },
  { c: 'B', poza: 'arata', t: 'Alte alimente vin de la animale: laptele, brânza, ouăle, carnea și peștele.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Pâinea și cerealele ne dau energie. Laptele și brânza ajută oasele și dinții. Carnea, peștele, ouăle și fasolea ne ajută să creștem.', s: { obiecte: rand([['paine', '🍞', 'energie'], ['lapte', '🥛', 'oase și dinți'], ['ou', '🥚', 'creștere']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Care aliment vine de la plante?', var: ['morcovul', 'oul', 'brânza'], corect: 'morcovul', bine: 'Corect! Morcovul crește în pământ, e o plantă.', rau: 'Morcovul crește în grădină, deci vine de la plante. Oul și brânza vin de la animale.' }, s: { obiecte: rand([['morcov', '🥕'], ['ou', '🥚'], ['branza', '🧀']], 170, { m: 100 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Legumele și fructele sunt pline de vitamine. Vitaminele sunt ajutoare mici, pe care nu le vedem, dar care ne țin sănătoși.', s: { obiecte: CURCUBEU, creta: ['!vitamine'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Vitaminele ne ajută să creștem, să vedem bine și să avem pielea sănătoasă. Ele ajută și corpul să lupte cu microbii.', s: { obiecte: rand([['crestere', '📏', 'creștem'], ['ochi', '👀', 'vedem bine'], ['scut', '🛡️', 'luptăm cu microbii']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare culoare de legumă sau fruct aduce ceva bun. De aceea, „mâncăm curcubeul”: roșu, portocaliu, galben, verde și mov.', s: { obiecte: CURCUBEU.map((o) => ({ ...o, lumina: true })) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă iau vitaminele din pastile?' },
  { c: 'B', poza: 'arata', t: 'Vitaminele le luăm cel mai bine din mâncare. Pastile cu vitamine iei doar dacă spune medicul și doar dacă ți le dă un adult.', s: { obiecte: [{ k: 'mancare', e: '🥗', x: 200, y: 170, m: 110 }, { k: 'medic', e: '🩺', x: 424, y: 170, m: 100 }], creta: [] } },
  { c: 'B', q: { text: 'Unde găsim multe vitamine?', var: ['în legume și fructe', 'în bomboane', 'în sucul acidulat'], corect: 'în legume și fructe', bine: 'Bravo! Legumele și fructele sunt pline de vitamine.', rau: 'Cele mai multe vitamine le găsim în legume și fructe.' }, s: { obiecte: CURCUBEU } },
  { c: 'B', q: { text: 'De ce mâncăm legume și fructe de culori diferite?', var: ['ca să luăm vitamine diferite', 'doar ca să arate frumos', 'culoarea nu contează deloc'], corect: 'ca să luăm vitamine diferite', bine: 'Exact! Fiecare culoare aduce altceva bun.', rau: 'Culorile diferite aduc vitamine diferite. De aceea „mâncăm curcubeul”.' }, s: { obiecte: CURCUBEU } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Corpul mai are nevoie de ceva, într-o cantitate foarte mică, dar important: iodul. Iodul ne ajută să creștem și să învățăm bine.', s: { obiecte: [{ k: 'iod', w: 'iod', box: true, bg: '#6a1b9a', c: '#fff', x: 312, y: 160, m: 50 }] } },
  { c: 'B', poza: 'arata', t: 'Iodul se găsește în pește și în alte alimente din mare. Îl găsim și în lapte, în ouă și în sarea iodată.', s: { obiecte: IOD } },
  { c: 'B', poza: 'arata', t: 'Sarea iodată este sare de bucătărie în care s-a pus iod. Pe pachet scrie „sare iodată”. Dar sare punem puțină în mâncare!', s: { obiecte: [{ k: 'sare', e: '🧂', x: 312, y: 130, m: 110 }, { k: 'pachet', w: 'SARE IODATĂ', box: true, bg: '#fff', c: '#1565c0', x: 312, y: 260, m: 34 }] } },
  { c: 'B', q: { text: 'Unde găsim iod?', var: ['în pește și în sarea iodată', 'în bomboane', 'în prăjituri'], corect: 'în pește și în sarea iodată', bine: 'Corect! Peștele și sarea iodată ne dau iod.', rau: 'Iodul se găsește în pește, în alimentele din mare, în lapte, în ouă și în sarea iodată.' }, s: { obiecte: IOD } },
  { c: 'B', q: { text: 'Ce sare folosim în bucătărie?', var: ['sare iodată, puțină', 'cât mai multă sare'], corect: 'sare iodată, puțină', bine: 'Bravo! Sare iodată, dar în cantitate mică.', rau: 'Folosim sare iodată, dar puțină. Prea multă sare nu e bună pentru corp.' }, s: { obiecte: [{ k: 'sare', e: '🧂', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: la prânz, numără câte culori are farfuria ta. Sau desenează o farfurie cu legume și fructe în toate culorile curcubeului.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 230, y: 160, m: 110 }, { k: 'creion', e: '🖍️', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mâine pun în farfurie ceva roșu, ceva verde și ceva portocaliu!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula farfuriei colorate!', s: { obiecte: [], card: { titlu: '⭐ Alimente variate', randuri: ['Mănânc de toate, în fiecare zi', 'Legume și fructe colorate – vitamine', 'Pește, lapte, ouă, sare iodată – iod', 'Pastile doar când spune medicul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mâncăm de toate: legume și fructe colorate pentru vitamine, pește, lapte, ouă și sare iodată pentru iod.' });
  return [
    e('🥚 Oul vine...', 'de la animale', ['de la plante', 'din pământ']),
    e('🍎 Mărul vine...', 'de la plante', ['de la animale', 'din mare']),
    e('Multe vitamine găsim în...', 'legume și fructe', ['bomboane', 'suc acidulat']),
    e('🐟 Peștele ne dă și...', 'iod', ['zahăr', 'sare multă']),
    e('🧂 Pe pachetul de sare bună scrie...', '„sare iodată”', ['„bomboane”', '„sare dulce”']),
    e('De ce mâncăm alimente variate?', 'niciun aliment nu are tot ce ne trebuie', ['ca să mâncăm doar dulciuri', 'nu e nevoie']),
    e('Pastile cu vitamine iau...', 'doar dacă spune medicul', ['oricând vreau', 'în loc de fructe']),
    e('🥛 Laptele și brânza ajută...', 'oasele și dinții', ['doar părul', 'nimic']),
  ];
}
