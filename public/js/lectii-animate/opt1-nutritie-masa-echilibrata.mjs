// Educație nutrițională (opțional), clasa I: Masa echilibrată, jurnalul alimentar și mâncatul fără ecrane. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-masa-echilibrata', titlu: 'Masa echilibrată, jurnalul alimentar și mâncatul fără ecrane', icon: '🍽️', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-masa-echilibrata'] };
export const CAPITOLE = ['Pornim', 'Farfuria', 'Mesele zilei', 'Jurnalul', 'Fără ecrane', 'Regula'];

const FARFURIE = [
  { k: 'legume', box: true, w: '🥕 🥦 🍎 jumătate: legume, fructe', bg: '#43a047', c: '#fff', x: 312, y: 80, m: 28 },
  { k: 'cereale', box: true, w: '🍞 🍚 un sfert: cereale', bg: '#f9a825', c: '#333', x: 170, y: 180, m: 26 },
  { k: 'proteine', box: true, w: '🐟 🥚 🫘 un sfert: proteine', bg: '#1e88e5', c: '#fff', x: 454, y: 180, m: 26 },
  { k: 'apa', e: '💧', l: 'apă', x: 200, y: 290, m: 60 },
  { k: 'lapte', e: '🥛', l: 'lactate', x: 424, y: 290, m: 60 },
];
const MESE = rand([['mic', '🌅', 'micul dejun'], ['pranz', '☀️', 'prânzul'], ['cina', '🌙', 'cina']], 150, { m: 90 });
const JURNAL = [
  { k: 'titlu', box: true, w: '📔 Jurnalul meu – luni', bg: '#fff', c: '#333', x: 312, y: 60, m: 28 },
  { k: 'r1', box: true, w: '🌅 🥣 🍌 🥛', bg: '#fff8e1', c: '#333', x: 312, y: 140, m: 28 },
  { k: 'r2', box: true, w: '☀️ 🍲 🥗 🍞', bg: '#fff8e1', c: '#333', x: 312, y: 210, m: 28 },
  { k: 'r3', box: true, w: '🌙 🍳 🥒 🍅', bg: '#fff8e1', c: '#333', x: 312, y: 280, m: 28 },
];
const ECRANE = rand([['tel', '📱', 'telefon'], ['tab', '📲', 'tabletă'], ['tv', '📺', 'televizor'], ['lap', '💻', 'laptop']], 150, { m: 80, tai: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm cum arată o masă echilibrată și cum mâncăm cu atenție.', s: { obiecte: [{ k: 'f', e: '🍽️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Echilibrată? Ca atunci când merg pe bordură și nu cad?' },
  { c: 'B', poza: 'bucuros', t: 'Aproape! O masă echilibrată are din fiecare grupă câte puțin, în părți potrivite. Nimic prea mult, nimic lipsă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Imaginează-ți farfuria împărțită. Jumătate din ea sunt legume și fructe.', s: { obiecte: cu(FARFURIE, 'legume', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un sfert sunt cereale: pâine, orez sau paste. Celălalt sfert sunt proteine: pește, carne, ouă sau fasole.', s: { obiecte: cu(FARFURIE, ['cereale', 'proteine'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lângă farfurie, un pahar cu apă. Iar lactatele, ca laptele și iaurtul, le mâncăm și ele în fiecare zi.', s: { obiecte: cu(FARFURIE, ['apa', 'lapte'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ocupă jumătate din farfurie?', var: ['legumele și fructele', 'dulciurile', 'pâinea'], corect: 'legumele și fructele', bine: 'Bravo! Jumătate din farfurie e plină de culori: legume și fructe.', rau: 'Jumătate din farfurie sunt legumele și fructele. Pâinea ocupă doar un sfert.' }, s: { obiecte: FARFURIE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Într-o zi avem trei mese principale: micul dejun, prânzul și cina. Între ele, putem avea o gustare mică, de exemplu un fruct.', s: { obiecte: MESE } },
  { c: 'B', poza: 'arata', t: 'Micul dejun ne dă energie pentru școală. Pot fi fulgi de ovăz cu lapte și o banană, sau pâine cu brânză și roșii.', s: { obiecte: [...cu(MESE, 'mic', { lumina: true }), { k: 'ovaz', e: '🥣', x: 230, y: 290, m: 70 }, { k: 'banana', e: '🍌', x: 394, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'La prânz putem mânca o supă și o mâncare cu legume. Seara, cina e mai ușoară, ca să dormim bine.', s: { obiecte: cu(MESE, ['pranz', 'cina'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este prima masă a zilei?', var: ['micul dejun', 'cina', 'prânzul'], corect: 'micul dejun', bine: 'Corect! Micul dejun ne pornește ziua.', rau: 'Prima masă a zilei, dimineața, este micul dejun.' }, s: { obiecte: MESE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un jurnal alimentar este un caiet în care desenăm sau scriem ce am mâncat la fiecare masă.', s: { obiecte: JURNAL } },
  { c: 'B', poza: 'arata', t: 'Când ne uităm în jurnal, vedem dacă am mâncat din toate grupele și dacă am băut destulă apă.', s: { obiecte: cu(JURNAL, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu pot să desenez, chiar dacă nu scriu încă bine!' },
  { c: 'B', q: { text: 'Ce scriem sau desenăm în jurnalul alimentar?', var: ['ce am mâncat la fiecare masă', 'desene animate', 'numele colegilor'], corect: 'ce am mâncat la fiecare masă', bine: 'Bravo! Jurnalul ne arată ce am mâncat într-o zi.', rau: 'În jurnalul alimentar notăm ce am mâncat la fiecare masă.' }, s: { obiecte: JURNAL } },
  { cap: 4, c: 'B', poza: 'arata', t: 'La masă, lăsăm deoparte telefonul, tableta, televizorul și laptopul.', s: { obiecte: ECRANE } },
  { c: 'B', poza: 'arata', t: 'Când mâncăm fără ecrane, simțim gustul mâncării, mestecăm încet și observăm când ne-am săturat. Și putem vorbi cu familia.', s: { obiecte: rand([['gust', '😋', 'simt gustul'], ['incet', '🐢', 'mestec încet'], ['fam', '👨‍👩‍👧', 'vorbesc cu familia']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce facem cu tableta când stăm la masă?', var: ['o lăsăm deoparte', 'ne uităm la desene', 'o punem lângă farfurie, pornită'], corect: 'o lăsăm deoparte', bine: 'Perfect! La masă suntem atenți la mâncare și la cei de lângă noi.', rau: 'La masă lăsăm tableta deoparte, ca să simțim gustul mâncării și când ne-am săturat.' }, s: { obiecte: ECRANE } },
  { c: 'B', poza: 'arata', t: 'Activitate: mâine, fă-ți un jurnal alimentar. Împarte o foaie în trei: dimineață, prânz și seară. Desenează ce mănânci la fiecare masă.', s: { obiecte: JURNAL } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum arată o masă echilibrată!', s: { obiecte: [], card: { titlu: '⭐ Masa echilibrată', randuri: ['🥦 Jumătate: legume și fructe', '🍞 Un sfert cereale, 🐟 un sfert proteine', '🌅 ☀️ 🌙 Trei mese pe zi', '📵 La masă, fără ecrane'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Jumătate legume și fructe, un sfert cereale, un sfert proteine. Trei mese pe zi, fără ecrane.' });
  return [
    e('🥕 Jumătate din farfurie sunt...', 'legume și fructe', ['prăjituri', 'cartofi prăjiți']),
    e('🍚 Orezul ocupă în farfurie...', 'un sfert', ['toată farfuria', 'nimic']),
    e('🥚 Ouăle sunt în grupa...', 'proteinelor', ['dulciurilor', 'băuturilor']),
    e('🌙 Masa de seară se numește...', 'cina', ['micul dejun', 'pauza']),
    e('Câte mese principale avem pe zi?', 'trei', ['zece', 'una']),
    e('📔 Jurnalul alimentar ne arată...', 'ce am mâncat', ['ce vreme e', 'ce desene am văzut']),
    e('📺 La masă, televizorul...', 'e oprit', ['e pornit tare', 'stă în farfurie']),
    e('🐢 La masă mestecăm...', 'încet', ['cât mai repede', 'cu gura deschisă']),
    e('💧 Lângă farfurie punem...', 'un pahar cu apă', ['o tabletă', 'un suc energizant']),
  ];
}
