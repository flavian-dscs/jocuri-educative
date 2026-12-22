// Opțional „Start în aventura cunoașterii Universului”, clasa I: Surse de lumină (naturale și artificiale)
// și poluarea luminoasă – cauze și efecte, ce putem face. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-lumina-poluare', titlu: 'Surse de lumină și poluarea luminoasă', icon: '💡', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-surse-de-lumina-poluare'] };
export const CAPITOLE = ['Pornim', 'Surse naturale', 'Surse artificiale', 'Prea multă lumină', 'Ce putem face', 'Regula'];

const NATURALE = rand([['soare', '☀️', 'Soarele'], ['stele', '⭐', 'stelele'], ['fulger', '⚡', 'fulgerul'], ['foc', '🔥', 'focul']], 150, { m: 80 });
const ARTIFICIALE = rand([['bec', '💡', 'becul'], ['lanterna', '🔦', 'lanterna'], ['lumanare', '🕯️', 'lumânarea'], ['ecran', '📺', 'ecranul']], 150, { m: 80 });
const ORAS = [
  { k: 'oras', e: '🏙️', l: 'orașul', x: 170, y: 200, m: 130 },
  { k: 'stea1', e: '⭐', x: 170, y: 50, m: 30 },
  { k: 'sat', e: '🏡', l: 'la țară', x: 460, y: 220, m: 100 },
  { k: 'stea2', e: '✨⭐✨', x: 460, y: 50, m: 36 }, { k: 'stea3', e: '⭐✨⭐', x: 460, y: 110, m: 36 },
];
const FELINARE = [
  { k: 'f1', e: '💡', l: 'spre cer', x: 180, y: 160, m: 80 }, { k: 's1', w: '↑ ↑', x: 180, y: 70, m: 40, c: '#fca5a5' },
  { k: 'f2', e: '💡', l: 'spre drum', x: 440, y: 140, m: 80 }, { k: 's2', w: '↓ ↓', x: 440, y: 240, m: 40, c: '#86efac' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre lumină: de unde vine și când este prea multă.' },
  { c: 'C', poza: 'gandeste', t: 'Lumina vine de la bec, nu?', s: { obiecte: [{ k: 'bec', e: '💡', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Și de la bec, dar nu numai! Tot ce dă lumină se numește sursă de lumină.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele surse de lumină sunt naturale. Ele nu au fost făcute de oameni: Soarele, stelele, fulgerul și focul.', s: { obiecte: NATURALE } },
  { c: 'B', poza: 'arata', t: 'Există și vietăți care luminează! Licuriciul este o insectă mică, a cărei burtică strălucește noaptea, ca o lanternă.', s: { obiecte: [{ k: 'licurici', e: '✨', l: 'licuriciul', x: 312, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și Luna? Ea luminează noaptea.', s: { obiecte: [{ k: 'luna', e: '🌕', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Luna nu este o sursă de lumină. Ea doar trimite spre noi lumina primită de la Soare.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 120, y: 150, m: 90 }, { k: 'luna', e: '🌕', x: 400, y: 150, m: 100 }, { k: 'sag', w: '→', x: 260, y: 150, m: 50, c: '#fef08a' }] } },
  { c: 'B', q: { text: 'Care este o sursă naturală de lumină?', var: ['Soarele', 'becul', 'lanterna'], corect: 'Soarele', bine: 'Corect! Soarele este o sursă naturală de lumină.', rau: 'Becul și lanterna sunt făcute de oameni. Soarele este o sursă naturală.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alte surse de lumină sunt făcute de oameni. Ele sunt surse artificiale: becul, lanterna, lumânarea, ecranul.', s: { obiecte: ARTIFICIALE } },
  { c: 'B', poza: 'arata', t: 'Cu ele vedem seara, când citim, când ne jucăm sau când mergem pe stradă. Sunt foarte folositoare!' },
  { c: 'B', poza: 'arata', t: 'Atenție: un bec aprins se poate încinge, iar cu focul nu ne jucăm niciodată!', s: { obiecte: [{ k: 'foc', e: '🔥', x: 312, y: 150, m: 110, tai: true }] } },
  { c: 'B', q: { text: 'Care este o sursă artificială de lumină?', var: ['lanterna', 'licuriciul', 'fulgerul'], corect: 'lanterna', bine: 'Bravo! Lanterna este făcută de oameni.', rau: 'Licuriciul și fulgerul sunt din natură. Lanterna este făcută de oameni, deci e artificială.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Noaptea, în orașe, ard foarte multe lumini: felinare, reclame luminoase, ferestre. Unele trimit lumina în sus, spre cer.', s: { obiecte: [{ k: 'oras', e: '🏙️', x: 312, y: 190, m: 160 }, { k: 'sus', w: '↑ ↑ ↑', x: 312, y: 50, m: 40, c: '#fde68a' }] } },
  { c: 'B', poza: 'arata', t: 'Când este prea multă lumină noaptea, spunem că avem poluare luminoasă. Cerul nu se mai întunecă de tot.', s: { creta: ['poluare luminoasă'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce nu e bine?', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'În oraș, din cauza luminilor, vedem doar câteva stele. La țară, departe de lumini, cerul e plin de stele!', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'Și multe animale se încurcă. Unele păsări care zboară noaptea se rătăcesc, iar insectele se adună în jurul becurilor.', s: { obiecte: rand([['pasare', '🐦'], ['bec', '💡'], ['molie', '🦋']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Nici nouă nu ne prinde bine. Somnul este mai odihnitor într-o cameră întunecată.', s: { obiecte: [{ k: 'somn', e: '😴', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'De ce nu vedem multe stele în oraș?', var: ['din cauza luminilor de noapte', 'stelele dorm', 'stelele sunt doar la țară'], corect: 'din cauza luminilor de noapte', bine: 'Corect! Luminile orașului ne împiedică să vedem stelele.', rau: 'Stelele sunt mereu pe cer, și deasupra orașului. Luminile orașului ne împiedică să le vedem.' }, s: { obiecte: ORAS } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Și noi putem ajuta! Stingem lumina când ieșim din cameră și nu lăsăm becurile aprinse degeaba.', s: { obiecte: [{ k: 'mana', e: '👆', l: 'sting lumina', x: 220, y: 150, m: 90 }, { k: 'bec', e: '💡', x: 400, y: 150, m: 90, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Felinarele bune luminează în jos, spre drum, nu spre cer. Așa vedem drumul, dar și stelele.', s: { obiecte: FELINARE } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: seara, cu un adult, stingeți luminile din cameră și priviți pe fereastră. Câte lumini vezi afară? Câte stele vezi pe cer?', s: { obiecte: [{ k: 'fereastra', e: '🪟', x: 312, y: 160, m: 140 }] } },
  { c: 'B', q: { text: 'Ce facem când ieșim din cameră?', var: ['stingem lumina', 'aprindem toate becurile', 'lăsăm lumina aprinsă'], corect: 'stingem lumina', bine: 'Perfect! Așa nu risipim lumina și ajutăm natura.', rau: 'Lumina aprinsă degeaba nu ajută pe nimeni. Când ieșim din cameră, stingem lumina.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre lumină!', s: { obiecte: [], card: { titlu: '⭐ Lumina', randuri: ['Surse naturale: Soarele, stelele, fulgerul, focul.', 'Surse artificiale: becul, lanterna, lumânarea.', 'Prea multă lumină noaptea este poluare luminoasă.', 'Sting lumina când nu am nevoie de ea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Sursele naturale vin din natură, cele artificiale sunt făcute de oameni. Prea multă lumină noaptea înseamnă poluare luminoasă.' });
  return [
    e('Becul este o sursă de lumină...', 'artificială', ['naturală']),
    e('Stelele sunt o sursă de lumină...', 'naturală', ['artificială']),
    e('Ce insectă strălucește noaptea?', 'licuriciul', ['albina', 'furnica']),
    e('Luna strălucește cu lumina...', 'Soarelui', ['ei', 'felinarelor']),
    e('Prea multă lumină noaptea se numește...', 'poluare luminoasă', ['curcubeu', 'eclipsă']),
    e('Unde vedem mai multe stele?', 'la țară', ['în centrul orașului']),
    e('Un felinar bun luminează...', 'în jos, spre drum', ['în sus, spre cer']),
    e('Ce se adună noaptea în jurul becurilor?', 'insectele', ['peștii', 'urșii']),
    e('Ce facem cu focul?', 'nu ne jucăm cu el', ['ne jucăm cu el', 'îl ținem în mână']),
  ];
}
