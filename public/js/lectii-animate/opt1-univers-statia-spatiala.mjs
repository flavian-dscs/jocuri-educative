// Opțional „Start în aventura cunoașterii Universului”, clasa I: Stația Spațială Internațională – o casă și un laborator
// în jurul Pământului, viața la bord, brațul robotic, experimentele, cum o vedem de pe Pământ. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-statia-spatiala', titlu: 'Stația Spațială Internațională', icon: '🛰️', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-statia-spatiala'] };
export const CAPITOLE = ['Pornim', 'O casă în spațiu', 'Viața la bord', 'Roboți și experimente', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', c) => ({ k, w, box: true, m: 22, x, y, bg, ...(c ? { c } : {}) });
const STATIA = [
  { k: 'glob', e: '🌍', x: 312, y: 250, m: 170 },
  { k: 'statia', e: '🛰️', l: 'Stația Spațială', x: 312, y: 70, m: 90 },
];
const MODULE = [
  et('m1', 'modul', 150, 160, '#e2e8f0'), et('m2', 'modul', 260, 160, '#e2e8f0'), et('m3', 'modul', 370, 160, '#e2e8f0'), et('m4', 'modul', 480, 160, '#e2e8f0'),
  { k: 'pan1', w: '▦', x: 205, y: 80, m: 60, c: '#60a5fa' }, { k: 'pan2', w: '▦', x: 425, y: 80, m: 60, c: '#60a5fa' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vizităm o casă care zboară în jurul Pământului: Stația Spațială Internațională.', s: { obiecte: STATIA } },
  { c: 'C', poza: 'gandeste', t: 'O casă în spațiu? Cine locuiește acolo?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În stație trăiesc și lucrează astronauți din mai multe țări. De aceea se numește internațională.', s: { obiecte: [...STATIA, { k: 'echipa', e: '🧑‍🚀🧑‍🚀🧑‍🚀', x: 312, y: 170, m: 50 }] } },
  { c: 'B', poza: 'arata', t: 'Stația a fost construită din bucăți mari, numite module. Ele au fost duse în spațiu cu rachete și navete și au fost unite acolo, una câte una.', s: { obiecte: MODULE } },
  { c: 'B', poza: 'arata', t: 'Stația este cam cât un teren de fotbal. Are panouri solare uriașe, care prind lumina Soarelui și dau curent electric.', s: { obiecte: [...MODULE.map((o) => (o.k.startsWith('pan') ? { ...o, lumina: true } : o)), { k: 'soare', e: '☀️', x: 560, y: 60, m: 60 }, { k: 'teren', e: '🏟️', l: 'cam cât un teren', x: 312, y: 280, m: 60 }] } },
  { c: 'B', q: { text: 'De ce se numește stația „internațională”?', var: ['lucrează acolo oameni din mai multe țări', 'este foarte mare', 'are panouri solare'], corect: 'lucrează acolo oameni din mai multe țări', bine: 'Corect! Internațională înseamnă: a mai multor țări.', rau: 'Stația e mare și are panouri solare, dar numele vine de la oamenii din mai multe țări care lucrează împreună acolo.' } },
  { c: 'B', poza: 'arata', t: 'Stația zboară foarte repede în jurul Pământului. Astronauții văd de mai multe ori pe zi cum răsare și cum apune Soarele!', s: { obiecte: [...STATIA, { k: 'rot', w: '↻', x: 312, y: 250, m: 230, c: '#fef9c3' }] } },
  { c: 'B', q: { text: 'Ce primește stația de la panourile solare?', var: ['curent electric', 'apă', 'mâncare'], corect: 'curent electric', bine: 'Bravo! Panourile solare transformă lumina în curent electric.', rau: 'Apa și mâncarea vin de pe Pământ, cu navele. Panourile solare dau curent electric.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La bord, astronauții plutesc. Ca să treacă dintr-un modul în altul, se țin de mânere.', s: { obiecte: [{ k: 'astro', e: '🧑‍🚀', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Au o zi plină: fac experimente, repară aparate, fac sport și vorbesc cu echipa de pe Pământ.', s: { obiecte: rand([['exp', '🔬', 'experimente'], ['rep', '🔧', 'reparații'], ['sport', '🏋️', 'sport'], ['vorba', '🎧', 'legătura']], 160, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'Apa este foarte prețioasă acolo. O mare parte din ea se curăță și se folosește din nou.', s: { obiecte: [{ k: 'apa', e: '💧', x: 220, y: 160, m: 90 }, { k: 'rec', e: '♻️', x: 400, y: 160, m: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și ce face un astronaut când îi este dor de casă?' },
  { c: 'B', poza: 'arata', t: 'Vorbește cu familia prin legături video și privește Pământul pe fereastră. Este o priveliște minunată!', s: { obiecte: [{ k: 'fereastra', e: '🪟', x: 220, y: 160, m: 110 }, { k: 'glob', e: '🌍', x: 420, y: 160, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Stația are și un braț robotic lung. El prinde navele care aduc provizii și mută piese mari pe dinafara stației.', s: { obiecte: [{ k: 'brat', e: '🦾', l: 'brațul robotic', x: 220, y: 160, m: 110 }, { k: 'nava', e: '📦', l: 'provizii', x: 440, y: 160, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'În stație, cercetătorii cresc plante, studiază cum se schimbă corpul în spațiu și fac multe alte experimente.', s: { obiecte: rand([['planta', '🌱', 'plante'], ['corp', '🧑‍🚀', 'corpul'], ['lupa', '🔬', 'experimente']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'La ce folosește brațul robotic al stației?', var: ['prinde navele și mută piese mari', 'gătește mâncarea', 'spală vasele'], corect: 'prinde navele și mută piese mari', bine: 'Corect! Brațul robotic e un ajutor puternic pentru astronauți.', rau: 'Brațul robotic nu gătește și nu spală. El prinde navele cu provizii și mută piese mari.' } },
  { c: 'B', poza: 'arata', t: 'Poți vedea stația de pe Pământ! Seara, pe cerul senin, arată ca o stea foarte strălucitoare, care se mișcă repede și nu clipește.', s: { obiecte: [{ k: 'cer', e: '🌃', x: 312, y: 200, m: 160 }, { k: 'punct', e: '✨', x: 200, y: 60, m: 40 }, { k: 'sag', w: '→', x: 290, y: 60, m: 40, c: '#fef9c3' }] } },
  { c: 'B', poza: 'arata', t: 'Roagă un adult să afle când trece stația pe deasupra locului unde stai. Apoi priviți cerul împreună!' },
  { c: 'B', q: { text: 'Cum arată stația văzută noaptea, de pe Pământ?', var: ['ca o stea strălucitoare care se mișcă', 'ca un nor mare', 'ca un curcubeu'], corect: 'ca o stea strălucitoare care se mișcă', bine: 'Bravo! Este un punct luminos care trece repede pe cer.', rau: 'Stația e prea departe ca să o vedem mare. Pare o stea strălucitoare care se mișcă repede.' } },
  { c: 'C', poza: 'bucuros', t: 'O să le fac cu mâna astronauților când trece!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre stația spațială!', s: { obiecte: [], card: { titlu: '⭐ Stația Spațială', randuri: ['O casă și un laborator care zboară în jurul Pământului.', 'Aici lucrează astronauți din mai multe țări.', 'Are panouri solare și un braț robotic.', 'Seara o vedem ca pe o stea care se mișcă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Stația Spațială Internațională zboară în jurul Pământului. Acolo lucrează astronauți din mai multe țări.' });
  return [
    e('Stația Spațială Internațională zboară în jurul...', 'Pământului', ['Soarelui', 'Lunii']),
    e('Bucățile mari ale stației se numesc...', 'module', ['trepte', 'cratere']),
    e('Stația este cam cât...', 'un teren de fotbal', ['o cutie de chibrituri', 'un oraș întreg']),
    e('Cum se mișcă astronauții prin stație?', 'plutesc și se țin de mânere', ['merg pe bicicletă', 'aleargă pe podea']),
    e('Ce se face cu apa în stație?', 'se curăță și se folosește din nou', ['se aruncă', 'se îngheață']),
    e('Cine prinde navele cu provizii?', 'brațul robotic', ['un pescar', 'o pasăre']),
    e('Ce cresc cercetătorii în stație?', 'plante', ['copaci uriași', 'pești mari']),
    e('Seara, stația pe cer...', 'se mișcă repede și nu clipește', ['stă pe loc', 'face zgomot']),
    e('Astronauții vorbesc cu familia prin...', 'legături video', ['scrisori cu porumbei', 'semne cu fum']),
  ];
}
