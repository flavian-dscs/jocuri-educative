// Matematică și explorarea mediului, clasa a II-a: Sănătatea – alimentația sănătoasă (grupele de alimente, farfuria sănătoasă, piramida alimentelor, apa, mesele zilei). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-alimentatie-sanatoasa', titlu: 'Alimentația sănătoasă: farfuria echilibrată', icon: '🥗', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-alimentatie-sanatoasa'] };
export const CAPITOLE = ['Pornim', 'Grupele de alimente', 'Farfuria sănătoasă', 'Apa și mesele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const GRUPE = rand([['g1', '🍞', 'cereale'], ['g2', '🥦', 'legume'], ['g3', '🍎', 'fructe'], ['g4', '🥛', 'lactate'], ['g5', '🍗', 'carne, ouă']], 150, { m: 64 });
const FARFURIA = [
  et('p1', '🥦 🍎 1/2 legume și fructe', 190, 200, '#bbf7d0', 22),
  et('p2', '🍞 1/4 cereale', 460, 140, '#fde68a', 22),
  et('p3', '🍗 🐟 1/4 carne, pește, ouă', 460, 260, '#fecdd3', 22),
];
const PIRAMIDA = [
  { k: 'r1', e: '🍬', x: 280, y: 70, m: 44 },
  { k: 'r2', e: '🥛', x: 240, y: 150, m: 44 }, { k: 'r3', e: '🍗', x: 320, y: 150, m: 44 },
  { k: 'r4', e: '🍎', x: 200, y: 230, m: 44 }, { k: 'r5', e: '🥦', x: 280, y: 230, m: 44 }, { k: 'r6', e: '🥕', x: 360, y: 230, m: 44 },
  { k: 'r7', e: '🍞', x: 160, y: 310, m: 44 }, { k: 'r8', e: '🍚', x: 240, y: 310, m: 44 }, { k: 'r9', e: '🍝', x: 320, y: 310, m: 44 }, { k: 'r10', e: '🥣', x: 400, y: 310, m: 44 },
  et('pv', 'foarte puțin', 530, 70, '#fecaca', 20),
  et('pb', 'des', 530, 310, '#bbf7d0', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că hrana ne dă energie. Azi aflăm cum alcătuim o masă sănătoasă.' },
  { c: 'C', poza: 'gandeste', t: 'Adică ce să pun în farfurie?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Alimentele se împart în grupe. Fiecare grupă îi dă corpului altceva de care are nevoie.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Pâinea, orezul și pastele sunt cereale: ne dau energie pentru joacă și învățat. Fructele și legumele ne dau vitamine, care ne ajută să fim sănătoși.', s: { obiecte: GRUPE.map((o) => (['g1', 'g2', 'g3'].includes(o.k) ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Laptele, brânza și iaurtul fac oasele și dinții tari. Carnea, peștele, ouăle și fasolea îi ajută pe mușchi să crească.', s: { obiecte: GRUPE.map((o) => (['g4', 'g5'].includes(o.k) ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Ce aliment face oasele și dinții tari?', var: ['laptele', 'bomboana', 'sucul'], corect: 'laptele', bine: 'Bravo! Laptele, brânza și iaurtul ne întăresc oasele și dinții.', rau: 'Laptele și brânza fac oasele și dinții tari. Bomboana le strică dinților.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată farfuria sănătoasă. Jumătate din ea o umplem cu legume și fructe. Un sfert e pentru cereale, iar un sfert pentru carne, pește, ouă sau fasole.', s: { obiecte: FARFURIA } },
  { c: 'B', q: { text: 'Ce umple jumătate din farfuria sănătoasă?', var: ['legumele și fructele', 'dulciurile', 'pâinea'], corect: 'legumele și fructele', bine: 'Corect! Legumele și fructele ocupă jumătate din farfurie.', rau: 'Jumătate din farfurie e pentru legume și fructe. Pâinea are doar un sfert.' } },
  { c: 'B', poza: 'arata', t: 'Mai există și piramida alimentelor. Jos, la bază, stă ce mâncăm des: cerealele. Deasupra, fructele și legumele, apoi laptele și carnea. În vârf stă ce mâncăm foarte puțin: dulciurile.', s: { obiecte: PIRAMIDA } },
  { c: 'B', q: { text: 'Ce stă în vârful piramidei alimentelor?', var: ['dulciurile', 'legumele', 'pâinea'], corect: 'dulciurile', bine: 'Bravo! În vârf, unde e loc puțin, stă ce mâncăm cel mai puțin: dulciurile.', rau: 'În vârful piramidei sunt dulciurile, pentru că le mâncăm foarte puțin.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci pot mânca o prăjitură, dar nu în fiecare zi?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dulciurile nu sunt interzise, dar le mâncăm rar și puțin. Un fruct dulce este o gustare mai bună.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Corpul nostru are nevoie de apă în fiecare zi. Bem mai multe pahare de apă pe zi, mai ales când facem sport sau când e cald.', s: { obiecte: rand([['a1', '💧'], ['a2', '💧'], ['a3', '💧'], ['a4', '💧'], ['a5', '💧']], 150, { m: 64 }), creta: ['Bem apă de mai multe ori pe zi.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Avem trei mese pe zi: micul dejun, prânzul și cina. Între ele luăm câte o gustare mică, de exemplu un fruct sau un iaurt.', s: { obiecte: [et('m1', '🌅 micul dejun', 130, 130), et('m2', '☀️ prânzul', 312, 130), et('m3', '🌙 cina', 494, 130), et('m4', 'gustare: un fruct, un iaurt', 312, 260, '#bbf7d0')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Micul dejun este foarte important. După o noapte de somn, corpul are nevoie de energie ca să înceapă ziua cu putere.', s: { obiecte: [{ k: 'mic', e: '🥣', l: 'micul dejun', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce bem cel mai des peste zi?', var: ['apă', 'suc acidulat', 'cafea'], corect: 'apă', bine: 'Corect! Apa ne potolește setea cel mai bine.', rau: 'Cel mai des bem apă. Sucurile au mult zahăr, iar cafeaua nu e pentru copii.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: o masă sănătoasă are de toate, cu multe legume și fructe. Bem apă și mâncăm dulciuri rar.', s: { obiecte: [], card: { titlu: '⭐ Alimentația sănătoasă', randuri: ['Jumătate din farfurie: legume și fructe.', 'Cereale pentru energie, lapte pentru oase.', 'Bem apă; dulciurile, rar și puțin.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Jumătate din farfurie: legume și fructe. Cerealele dau energie, laptele întărește oasele, carnea și ouăle ajută mușchii.' });
  return [
    e('Ce ne dau fructele și legumele?', 'vitamine', ['zahăr mult', 'grăsimi']),
    e('Din ce grupă face parte orezul?', 'cereale', ['lactate', 'fructe']),
    e('Ce aliment ajută mușchii să crească?', 'ouăle', ['acadeaua', 'chipsurile']),
    e('Cât din farfurie umplem cu legume și fructe?', 'jumătate', ['un sfert', 'nimic']),
    e('Ce masă ne dă energie dimineața?', 'micul dejun', ['cina', 'gustarea de seară']),
    e('Care este o gustare sănătoasă?', 'un iaurt', ['o ciocolată mare', 'un suc dulce']),
  ];
}
