// Limba modernă 1 (engleză), clasa a III-a: Cât costă? Prețuri și bani (pounds; How much is it? It's three pounds. How much are the apples? cheap, expensive; Here's your change.). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-cat-costa', titlu: 'How much is it? Prețuri și bani', icon: '💷', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-cat-costa'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['How much is the book? Here you are!', 'How much is it? It’s three pounds.', 'Here you are. Here’s your change.', 'Here’s your change: three pounds.', 'Thank you. Here’s your change.', 'How much is the teddy bear?', 'How much are the apples?', 'How much is the ball?', 'How much is the book?', 'Here’s your change', 'It’s seven pounds.', 'It’s twelve pounds', 'It’s three pounds', 'What time is it?', 'Can I help you?', 'How many balls?', 'How much is it?', 'It’s expensive!', 'How much is it', 'How old is it?', 'It’s expensive', 'Here you are.', 'twelve pounds', 'twenty pounds', 'fifty pounds', 'Here you are', 'seven pounds', 'three pounds', 'five pounds', 'four pounds', 'It’s cheap!', 'ten pounds', 'two pounds', 'expensive', 'How much?', 'one pound', 'Very good', 'Well done', 'How many', 'How much', 'change', 'cheap', 'Hello', 'five', 'are', 'Yes', 'is'];
export const CAPITOLE = ['Pornim', 'Banii', 'How much?', 'Plătim', 'Regula'];

const bani = (k, w, x, y, m = 30) => ({ k, w, box: true, bg: '#bbf7d0', m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi aflăm cât costă lucrurile, în engleză, și plătim la un magazin de jucării.' },
  { c: 'C', poza: 'bucuros', t: 'Știu deja numerele în engleză, până la o sută! Îmi vor fi de folos.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Azi suntem în vizită în Anglia. Acolo, banii se numesc lire. O liră se spune one pound. Mai multe lire: two pounds, ten pounds.', s: { obiecte: [bani('l1', '£1', 156, 120), bani('l2', '£2', 312, 120), bani('l10', '£10', 468, 120)], creta: ['one pound', 'two pounds, ten pounds'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Semnul lirei arată ca litera L, cu o liniuță. La noi, în România, plătim cu lei, dar azi socotim în lire!', s: { creta: [], obiecte: [{ k: 'semn', w: '£', box: true, bg: '#bbf7d0', m: 90, x: 200, y: 150 }, { k: 'ro', w: '10 LEI', box: true, bg: '#fecdd3', m: 34, x: 440, y: 150 }] } },
  { c: 'B', q: { text: '£5 = ?', rostit: 'Cum spui în engleză: cinci lire?', var: ['five pounds', 'fifty pounds', 'four pounds'], corect: 'five pounds', bine: 'Very good! five pounds, cinci lire.', rau: 'Cinci este five, deci spunem five pounds.' }, s: { obiecte: [bani('l5', '£5', 312, 150, 60)], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: "Ca să afli prețul, întrebi: How much is it? Cât costă? Vânzătorul răspunde: It’s three pounds. Costă trei lire.", s: { obiecte: [{ k: 'minge', e: '🏀', x: 230, y: 130, m: 110 }, bani('p', '£3', 420, 130, 40)], creta: ['How much is it?', "It's three pounds."], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Putem spune și ce anume: How much is the ball? Cât costă mingea? Pentru mai multe lucruri folosim are: How much are the apples?', s: { obiecte: rand([['minge', '🏀', 'the ball'], ['mere', '🍎🍎🍎', 'the apples']], 120, { m: 80 }), creta: ['How much is the ball?', 'How much are the apples?'], cretaY: 280 } },
  { c: 'C', poza: 'gandeste', t: 'How much is the teddy bear?', s: { obiecte: [{ k: 'urs', e: '🧸', x: 230, y: 140, m: 120 }, bani('p', '£12', 420, 140, 40)], creta: [] } },
  { c: 'B', poza: 'arata', t: "It’s twelve pounds. Cam scump! Scump se spune expensive. Ieftin se spune cheap.", s: { obiecte: [{ k: 'urs', e: '🧸', x: 230, y: 140, m: 120 }, bani('p', '£12', 420, 140, 40)], creta: ["It's twelve pounds.", 'cheap or expensive?'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: "Mingea mică costă o liră: It’s cheap! Bicicleta costă o sută de lire: It’s expensive!", s: { obiecte: [{ k: 'minge', e: '⚽', x: 170, y: 110, m: 90 }, bani('p1', '£1', 170, 220), { k: 'bici', e: '🚲', x: 454, y: 110, m: 100 }, bani('p100', '£100', 454, 220)], creta: ['cheap', 'expensive'] , cretaY: 300 } },
  { c: 'B', q: { text: '🚲 £100. Bicicleta este...', rostit: 'Bicicleta costă o sută de lire. Este cheap sau expensive?', var: ['expensive', 'cheap'], corect: 'expensive', bine: "Yes! O sută de lire e mult: It’s expensive.", rau: 'O sută de lire e mult, deci bicicleta e scumpă: expensive.' }, s: { obiecte: [{ k: 'bici', e: '🚲', x: 312, y: 130, m: 130 }, bani('p100', '£100', 312, 260, 40)], creta: [] } },
  { c: 'B', q: { text: 'Cum întrebi cât costă mingea?', var: ['How much is the ball?', 'How many balls?', 'Can I help you?'], corect: 'How much is the ball?', bine: 'Well done! How much întreabă prețul.', rau: 'How many întreabă câte sunt. Pentru preț întrebăm: How much is the ball?' }, s: { obiecte: [{ k: 'minge', e: '🏀', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La casă, dăm banii și spunem: Here you are. Dacă dăm mai mult decât costă, primim rest. Restul se spune change: Here’s your change.', s: { obiecte: [{ k: 'casa', e: '🧾', x: 312, y: 110, m: 100 }], creta: ['Here you are.', "Here's your change."], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Uite: cartea costă șapte lire. Noi dăm o bancnotă de zece lire. Cât rest primim?', s: { obiecte: [{ k: 'carte', e: '📘', x: 200, y: 130, m: 110 }, bani('p7', '£7', 200, 250), bani('l10', '£10', 440, 150, 50)], creta: [] } },
  { c: 'B', q: { text: 'Cartea: £7. Dai £10. Cât primești rest?', rostit: 'Cartea costă seven pounds. Dai ten pounds. Cât primești rest?', var: ['three pounds', 'seven pounds', 'two pounds'], corect: 'three pounds', bine: "Very good! Zece minus șapte fac trei. Here’s your change: three pounds.", rau: 'Zece minus șapte fac trei. Restul este three pounds.' } },
  { c: 'B', poza: 'arata', t: "Hai să citim tot dialogul. Cumpărătorul: How much is the book? Vânzătorul: It’s seven pounds. Cumpărătorul: Here you are. Vânzătorul: Thank you. Here’s your change.", s: { obiecte: [{ k: 'carte', e: '📘', x: 560, y: 60, m: 70 }], creta: ['— How much is the book?', "— It's seven pounds.", '— Here you are.', "— Thank you. Here's your change."], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Acum eu sunt cumpărătorul: How much is the book? Here you are!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: întrebăm prețul cu How much. Folosim is pentru un lucru și are pentru mai multe. Iar la casă primim restul, change.', s: { creta: [], obiecte: [], card: { titlu: '⭐ How much?', randuri: ["How much is it? It’s three pounds.", 'How much are the apples?', 'cheap: ieftin · expensive: scump', "Here you are. Here’s your change."] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'How much is it înseamnă cât costă. Pound înseamnă liră. Cheap: ieftin, expensive: scump. Change: restul. Pentru un lucru spunem is, pentru mai multe spunem are.' });
  return [
    e('How much is it? înseamnă...', 'Ce înseamnă How much is it?', 'Cât costă?', ['Câte sunt?', 'Cât este ceasul?']),
    e('£20 = ?', 'Cum spui în engleză: douăzeci de lire?', 'twenty pounds', ['twelve pounds', 'two pounds']),
    e('Expensive înseamnă...', 'Ce înseamnă expensive?', 'scump', ['ieftin', 'rest']),
    e('Change, la casă, înseamnă...', 'La casă, ce înseamnă change?', 'restul', ['prețul', 'punga']),
    e('Vrei să afli prețul unei jucării.', 'Vrei să afli prețul unei jucării. Ce întrebi?', 'How much is it?', ['How old is it?', 'What time is it?']),
    e('How much ... the apples?', 'Vrei să afli cât costă merele. Alegi is sau are?', 'are', ['is']),
  ];
}
