// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: la magazin – felurile de magazine (the bakery, the fruit shop,
// the toy shop); produse noi (water, eggs, biscuits, oranges) și ambalajele (a bottle of water, a carton of milk, a loaf of
// bread, a packet of biscuits); cererea foarte politicoasă: I’d like…, please; Anything else? No, that’s all, thank you;
// capcanele: Can I help you? (vânzătorul) sau Can I have…? (cumpărătorul), some bread, nu a bread, any în întrebare
// (Have you got any eggs? Sorry, we haven’t got any eggs); aplicăm: lista de cumpărături și dialogul de la magazin. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-la-magazin-complet', baza: 'cl3-engleza-la-magazin', titlu: 'At the shop: cerem un produs', icon: '🛒', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-la-magazin'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['a carton of milk, six eggs, a kilo of apples', 'I’d like a carton of milk, please', 'I’d like a kilo of apples, please', 'Sorry, we haven’t got any bananas', 'Sorry, we haven’t got any oranges', 'Yes, a bottle of biscuits, please', 'Yes, a packet of biscuits, please', 'I’d like a loaf of bread, please', 'Sorry, we haven’t got any eggs', 'Can I have some bread, please', 'A bottle of biscuits, please', 'A packet of biscuits, please', 'Can I have some milk, please', 'I’d like some bread, please', 'A loaf of biscuits, please', 'bottle: a bottle of water', 'Can I have a milk, please', 'No, that’s all, thank you', 'A carton of milk, please', 'A packet of milk, please', 'Have you got any bananas', 'I’d like a bread, please', 'A loaf of milk, please', 'I like a bread, please', 'Have you got any eggs', 'a packet of biscuits', 'Can I have some eggs', 'a bottle of water', 'a carton of water', 'a packet of water', 'at the fruit shop', 'a carton of milk', 'Six eggs, please', 'a loaf of bread', 'a shopping list', 'at the toy shop', 'the corner shop', 'Can I help you', 'the fruit shop', 'Anything else', 'at the bakery', 'OK, thank you', 'Good morning', 'Here you are', 'some bananas', 'the toy shop', 'Yes, we have', 'At the shop', 'Can I have', 'some bread', 'That’s all', 'the bakery', 'some milk', 'Very good', 'Well done', 'a bottle', 'biscuits', 'How many', 'I’d like', 'six eggs', 'a bread', 'bananas', 'Goodbye', 'oranges', 'a milk', 'apples', 'bakery', 'bottle', 'carton', 'packet', 'Hello', 'water', 'eggs', 'loaf', 'any', 'Six', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const cart = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 24, x, y, ...alt });
const VANZATOR = ob('vanzator', '🧑‍💼', 'shop assistant', 110, 90, 80);
const LISTA = ['My shopping list:', '– a carton of milk', '– six eggs', '– a kilo of apples', '– some bananas'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre magazin. Învățăm să cerem foarte politicos, să spunem cât vrem dintr-un produs și să citim o listă de cumpărături.', s: { obiecte: [ob('titlu', '🛒', '', 312, 130, 120)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja să cer: Can I have some bread, please?' },
  { c: 'B', poza: 'arata', t: 'Exact! Azi mama ne dă o listă de cumpărături, a shopping list. Până la sfârșitul lecției cumpărăm tot de pe ea, vorbind doar în engleză.', s: { obiecte: [ob('lista', '📝', 'shopping list', 220, 140, 110), ob('cos', '🧺', '', 420, 140, 100)], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt mai multe feluri de magazine. La the bakery găsim pâine și cornuri. La the fruit shop găsim fructe și legume. La the toy shop găsim jucării.', s: { obiecte: [ob('bakery', '🥖', 'the bakery', 120, 140, 90), ob('fruit', '🍎', 'the fruit shop', 312, 140, 90), ob('toy', '🧸', 'the toy shop', 504, 140, 90)], creta: [] } },
  { c: 'B', q: { text: 'Unde cumperi pâine?', var: ['at the bakery', 'at the fruit shop', 'at the toy shop'], corect: 'at the bakery', bine: 'Very good! the bakery este brutăria, unde se face pâinea.', rau: 'Pâinea o cumpărăm de la brutărie, the bakery. La the fruit shop sunt fructe.' }, s: { obiecte: [ob('paine', '🍞', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe rafturi sunt și produse noi: water, apă; eggs, ouă; biscuits, biscuiți; oranges, portocale.', s: { obiecte: [ob('apa', '💧', 'water', 100, 140), ob('oua', '🥚', 'eggs', 240, 140), ob('biscuiti', '🍪', 'biscuits', 384, 140), ob('portocale', '🍊', 'oranges', 524, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Multe produse vin într-un ambalaj. a bottle of water este o sticlă de apă. a carton of milk este o cutie de lapte.', s: { obiecte: [ob('apa', '💧', 'a bottle of water', 200, 140, 100), ob('lapte', '🥛', 'a carton of milk', 424, 140, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O pâine întreagă se spune a loaf of bread. Biscuiții vin într-un pachet: a packet of biscuits. Iar ouăle le cerem pe număr: six eggs.', s: { obiecte: [ob('paine', '🍞', 'a loaf of bread', 120, 140, 90), ob('biscuiti', '🍪', 'a packet of biscuits', 312, 140, 90), ob('oua', '🥚', 'six eggs', 504, 140, 90)], creta: [] } },
  { c: 'B', q: { text: '💧 O sticlă de apă se spune...', rostit: 'Cum spui în engleză: o sticlă de apă?', var: ['a bottle of water', 'a carton of water', 'a packet of water'], corect: 'a bottle of water', bine: 'Well done! bottle înseamnă sticlă: a bottle of water.', rau: 'Sticla se spune bottle: a bottle of water. carton este cutia, iar packet, pachetul.' }, s: { obiecte: [ob('apa', '💧', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când cerem, putem spune Can I have, sau și mai politicos, I’d like. I’d like a loaf of bread, please. Adică: aș dori o pâine, vă rog.', s: { obiecte: [ob('paine', '🍞', '', 312, 80, 90)], creta: ['Can I have a loaf of bread, please?', "I'd like a loaf of bread, please."], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Vânzătorul ne întreabă apoi: Anything else? Dacă mai vrem ceva, spunem: Yes, a packet of biscuits, please. Dacă nu, spunem: No, that’s all, thank you. That’s all înseamnă asta e tot.', s: { obiecte: [VANZATOR], creta: ['Anything else?', 'Yes, a packet of biscuits, please.', "No, that's all, thank you."], cretaY: 190 } },
  { c: 'B', q: { text: 'Vânzătorul întreabă: Anything else? Nu mai vrei nimic.', rostit: 'Vânzătorul întreabă: Anything else? Tu nu mai vrei nimic. Ce răspunzi?', var: ['No, that’s all, thank you.', 'Can I help you?', 'Here you are.'], corect: 'No, that’s all, thank you.', bine: 'Very good! That’s all, asta e tot, și mulțumim.', rau: 'Când nu mai vrem nimic, spunem: No, that’s all, thank you.' }, s: { obiecte: [VANZATOR, ob('cos', '🧺', '', 400, 150, 110)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu ești cumpărătorul, {nume}. Suntem la brutărie. Vânzătorul spune: Good morning! Can I help you? Cere o pâine întreagă, cu I’d like.', s: { obiecte: [VANZATOR, ob('bakery', '🥖', 'the bakery', 420, 120, 100)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Good morning! I’d like a loaf of bread, please.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Here you are. Anything else? Acum cere și un pachet de biscuiți.', s: { obiecte: [VANZATOR, ob('paine', '🍞', 'a loaf of bread', 300, 140, 90), ob('biscuiti', '🍪', '?', 480, 140, 90)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Yes, a bottle of biscuits, please.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Biscuiții nu stau într-o sticlă, ci într-un pachet: a packet of biscuits. Sticla, a bottle, este pentru apă sau suc.', s: { obiecte: [cart('gresit', 'a bottle of biscuits', 312, 100, { tai: true }), cart('corect', 'a packet of biscuits', 312, 190, { bg: '#bbf7d0', lumina: true }), ob('biscuiti', '🍪', '', 312, 290, 70)], creta: [] } },
  { c: 'B', q: { text: '🥛 Vrei o cutie de lapte.', rostit: 'Vrei o cutie de lapte. Ce spui?', var: ['A carton of milk, please.', 'A loaf of milk, please.', 'A packet of milk, please.'], corect: 'A carton of milk, please.', bine: 'Well done! Laptele vine într-o cutie: a carton of milk.', rau: 'Cutia de lapte se spune a carton of milk. loaf este doar pentru pâine.' }, s: { obiecte: [ob('lapte', '🥛', '', 312, 150, 130)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cine ce spune. Vânzătorul întreabă: Can I help you? Cumpărătorul cere: Can I have some milk, please? Seamănă, dar Can I help you înseamnă vă pot ajuta.', s: { obiecte: [ob('vanzator', '🧑‍💼', 'vânzătorul', 170, 90, 80), ob('client', '🧒', 'cumpărătorul', 454, 90, 80), cart('v1', 'Can I help you?', 170, 230, { bg: '#bfdbfe' }), cart('c1', 'Can I have…?', 454, 230, { bg: '#fde68a' })], creta: [] } },
  { c: 'B', q: { text: 'Cine spune: Can I help you?', var: ['vânzătorul', 'cumpărătorul'], corect: 'vânzătorul', bine: 'Yes! Vânzătorul se oferă să ne ajute: Can I help you?', rau: 'Can I help you? înseamnă vă pot ajuta? O spune vânzătorul, nu cumpărătorul.' }, s: { obiecte: [ob('vanzator', '🧑‍💼', 'vânzătorul', 170, 140, 100), ob('client', '🧒', 'cumpărătorul', 454, 140, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pâinea, laptele și apa nu le numărăm. Nu spunem a bread. Spunem some bread, adică niște pâine, sau a loaf of bread, o pâine întreagă.', s: { obiecte: [cart('gresit', 'a bread', 312, 70, { tai: true }), cart('corect', 'some bread', 200, 170, { bg: '#bbf7d0' }), cart('corect2', 'a loaf of bread', 440, 170, { bg: '#bbf7d0' }), ob('paine', '🍞', '', 312, 280, 70)], creta: [] } },
  { c: 'B', q: { text: 'Care cerere e corectă?', var: ['Can I have some milk, please?', 'Can I have a milk, please?'], corect: 'Can I have some milk, please?', bine: 'Very good! Laptele nu se numără, deci spunem some milk.', rau: 'Nu spunem a milk. Spunem some milk sau a carton of milk.' }, s: { obiecte: [ob('lapte', '🥛', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în întrebare folosim any. Have you got any eggs? Aveți ouă? Vânzătorul răspunde: Yes, we have. Sau: Sorry, we haven’t got any eggs.', s: { obiecte: [VANZATOR, ob('oua', '🥚🥚', '', 420, 90, 70)], creta: ['Have you got any eggs?', 'Yes, we have.', "Sorry, we haven't got any eggs."], cretaY: 200 } },
  { c: 'B', q: { text: '🥚 Vânzătorul nu mai are ouă. Ce spune?', rostit: 'Vânzătorul nu mai are ouă. Ce spune?', var: ['Sorry, we haven’t got any eggs.', 'Yes, we have. Here you are.', 'Can I have some eggs?'], corect: 'Sorry, we haven’t got any eggs.', bine: 'Well done! Sorry, we haven’t got any eggs: îmi pare rău, nu avem ouă.', rau: 'Când nu are, vânzătorul spune: Sorry, we haven’t got any eggs.' }, s: { obiecte: [VANZATOR, ob('oua', '🥚', '', 420, 150, 100, { tai: true })], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum citim lista mamei. Pe ea scrie: a carton of milk, six eggs, a kilo of apples și some bananas. Mergem întâi la magazinul din colț, the corner shop.', s: { obiecte: [ob('lista', '📝', '', 560, 60, 60)], creta: LISTA, cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Ascultă începutul dialogului. Vânzătorul: Good morning! Can I help you? Copilul: I’d like a carton of milk, please. Vânzătorul: Here you are. Anything else?', s: { obiecte: [ob('shop', '🏪', '', 575, 45, 50)], creta: ['— Good morning! Can I help you?', "— I'd like a carton of milk, please.", '— Here you are. Anything else?'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Și continuarea. Copilul: Have you got any eggs? Vânzătorul: Yes, we have. How many? Copilul: Six eggs, please.', s: { obiecte: [], creta: ['— Good morning! Can I help you?', "— I'd like a carton of milk, please.", '— Here you are. Anything else?', '— Have you got any eggs?', '— Yes, we have. How many?', '— Six eggs, please.'], cretaY: 40 } },
  { c: 'B', q: { text: 'Câte ouă cere copilul?', var: ['șase', 'două', 'zece'], corect: 'șase', bine: 'Very good! Six eggs, please: șase ouă.', rau: 'Copilul spune: Six eggs, please. Six înseamnă șase.' } },
  { c: 'B', poza: 'arata', t: 'Apoi mergem la the fruit shop. Copilul cere: I’d like a kilo of apples, please. Have you got any bananas? Vânzătorul răspunde: Sorry, we haven’t got any bananas.', s: { obiecte: [ob('fruit', '🍎', 'a kilo of apples', 200, 140, 100), ob('banane', '🍌', 'bananas', 424, 140, 100, { tai: true })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'OK, thank you. Goodbye! Mama se bucură și fără banane.' },
  { c: 'B', q: { text: '📝 Ce nu am găsit de pe listă?', rostit: 'Ce nu am găsit de pe lista de cumpărături?', var: ['bananas', 'apples', 'eggs'], corect: 'bananas', bine: 'Yes! Vânzătorul a spus: Sorry, we haven’t got any bananas.', rau: 'Am cumpărat lapte, ouă și mere, dar nu și banane: Sorry, we haven’t got any bananas.' }, s: { obiecte: [ob('lista', '📝', '', 560, 60, 60)], creta: LISTA, cretaY: 80 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată regulile cumpărăturilor în engleză. Cu ele te descurci în orice magazin!', s: { obiecte: [], creta: [], card: { titlu: '⭐ At the shop', randuri: ['Vânzătorul: Can I help you? Anything else?', 'Cumpărătorul: I’d like a loaf of bread, please.', 'a bottle of water · a carton of milk · a packet of biscuits', 'some bread, nu a bread · Have you got any eggs?', 'No, that’s all, thank you. Goodbye!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'I’d like a loaf of bread, please: aș dori o pâine, vă rog. A bottle: o sticlă, a carton: o cutie, a packet: un pachet. That’s all: asta e tot.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Bakery înseamnă...', 'Ce înseamnă bakery?', 'brutărie', ['magazin de jucării', 'piață']),
    b('Water înseamnă...', 'Ce înseamnă water?', 'apă', ['lapte', 'suc']),
    b('A loaf of bread înseamnă...', 'Ce înseamnă a loaf of bread?', 'o pâine', ['o sticlă de lapte', 'un pachet de biscuiți']),
    // mediu
    e('🍪 Vrei un pachet de biscuiți.', 'Vrei un pachet de biscuiți. Ce spui?', 'A packet of biscuits, please.', ['A bottle of biscuits, please.', 'A loaf of biscuits, please.'], 'Biscuiții vin într-un pachet: a packet of biscuits.'),
    e('That’s all înseamnă...', 'Ce înseamnă that’s all?', 'asta e tot', ['altceva?', 'poftim']),
    e('Cine spune: Anything else?', null, 'vânzătorul', ['cumpărătorul'], 'Vânzătorul întreabă dacă mai dorim ceva: Anything else?'),
    // de gândire
    e('Care cerere e corectă?', null, 'I’d like some bread, please.', ['I’d like a bread, please.', 'I like a bread, please.'], 'Pâinea nu se numără: spunem some bread sau a loaf of bread. I’d like înseamnă aș dori.'),
    e('Vânzătorul spune: Sorry, we haven’t got any oranges.', 'Vânzătorul spune: Sorry, we haven’t got any oranges. Ce înseamnă?', 'Nu au portocale.', ['Au multe portocale.', 'Portocalele sunt scumpe.'], 'Sorry înseamnă îmi pare rău, iar we haven’t got any înseamnă nu avem deloc.'),
  ];
}
