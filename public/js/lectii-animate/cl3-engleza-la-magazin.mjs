// Limba modernă 1 (engleză), clasa a III-a: La magazin: cerem un produs (Can I help you? Can I have some bread, please? Here you are. Anything else? Have you got any bananas? Sorry, no.). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-la-magazin', titlu: 'At the shop: cerem un produs', icon: '🛒', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-la-magazin'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Can I have some cheese, please?', 'Can I have some bread, please?', 'Anything else? No, thank you.', 'Can I have some milk, please?', 'Good morning! Can I help you?', 'Here you are. Anything else?', 'A bottle of juice, please', 'Have you got any bananas?', 'Here you are. Thank you!', 'Have you got any apples', 'No, thank you. Goodbye!', 'OK, thank you. Goodbye!', 'Here you are, bananas.', 'Yes, some milk, please', 'Here you are, milk.', 'the shop assistant', 'Two apples, please', 'Can I help you?', 'I like bananas.', 'Anything else?', 'Can I help you', 'Anything else', 'Good morning!', 'Here you are.', 'No, thank you', 'Here you are', 'At the shop', 'Can I have', 'Thank you!', 'Sorry, no', 'Thank you', 'Very good', 'Well done', 'apples', 'cheese', 'please', 'bread', 'Hello', 'juice', 'milk', 'shop', 'some', 'Yes'];
export const CAPITOLE = ['Pornim', 'În magazin', 'Cerem politicos', 'Dialogul', 'Regula'];

const RAFT = rand([['paine', '🍞', 'bread'], ['lapte', '🥛', 'milk'], ['branza', '🧀', 'cheese'], ['mere', '🍎', 'apples'], ['suc', '🧃', 'juice']], 140, { m: 70 });
const VANZATOR = { k: 'vanzator', e: '🧑‍💼', l: 'shop assistant', x: 140, y: 90, m: 90 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi mergem la cumpărături în engleză: intrăm într-un magazin și cerem politicos ce ne trebuie.' },
  { c: 'C', poza: 'bucuros', t: 'Mie îmi place să merg la magazin cu bunica!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Magazinul se spune shop. Vânzătorul, the shop assistant, ne întâmpină: Good morning! Can I help you? Adică: bună dimineața, vă pot ajuta?', s: { obiecte: [VANZATOR, { k: 'shop', e: '🏪', l: 'shop', x: 450, y: 110, m: 110 }], creta: ['Good morning!', 'Can I help you?'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Pe rafturi vedem: bread, pâine; milk, lapte; cheese, brânză; apples, mere; și juice, suc.', s: { creta: [], obiecte: RAFT } },
  { c: 'B', q: { text: '🧀 Ce înseamnă cheese?', rostit: 'Ce înseamnă cheese?', var: ['brânză', 'pâine', 'lapte'], corect: 'brânză', bine: 'Very good! cheese este brânza.', rau: 'cheese înseamnă brânză. Pâinea este bread, iar laptele, milk.' }, s: { obiecte: [{ k: 'branza', e: '🧀', l: '', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să cerem ceva, spunem: Can I have some bread, please? Pot să primesc niște pâine, vă rog? Cuvântul please nu lipsește niciodată!', s: { obiecte: RAFT.map((o) => (o.k === 'paine' ? { ...o, lumina: true } : o)), creta: ['Can I have some bread, please?'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Vânzătorul ne dă pâinea și spune: Here you are. Adică: poftim. Noi răspundem: Thank you.', s: { obiecte: [VANZATOR, { k: 'paine', e: '🍞', x: 312, y: 110, m: 90 }], creta: ['Here you are.', 'Thank you!'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Putem cere și mai scurt: Two apples, please. Două mere, vă rog. Sau: A bottle of juice, please. O sticlă de suc, vă rog.', s: { obiecte: rand([['mere', '🍎🍎', 'two apples'], ['suc', '🧃', 'a bottle of juice']], 120, { m: 90 }), creta: ['Two apples, please.', 'A bottle of juice, please.'], cretaY: 270 } },
  { c: 'C', poza: 'bucuros', t: 'Can I have some cheese, please?' },
  { c: 'B', q: { text: '🍞 Vrei pâine. Ce spui?', rostit: 'Vrei pâine. Ce spui?', var: ['Can I have some bread, please?', 'Here you are.', 'Can I help you?'], corect: 'Can I have some bread, please?', bine: 'Well done! Și nu uităm de please.', rau: 'Cel care cumpără spune: Can I have some bread, please? Celelalte le spune vânzătorul.' }, s: { obiecte: [{ k: 'paine', e: '🍞', x: 312, y: 150, m: 130 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uite un dialog întreg, la brutărie. Vânzătorul: Good morning! Can I help you? Cumpărătorul: Can I have some bread, please? Vânzătorul: Here you are. Anything else? Cumpărătorul: No, thank you. Goodbye!', s: { obiecte: [{ k: 'paine', e: '🥐', x: 560, y: 60, m: 70 }], creta: ['— Good morning! Can I help you?', '— Can I have some bread, please?', '— Here you are. Anything else?', '— No, thank you. Goodbye!'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Anything else? înseamnă: altceva? Dacă nu mai vrem nimic, spunem: No, thank you. Dacă mai vrem ceva: Yes, some milk, please.' },
  { c: 'B', poza: 'arata', t: 'Uneori un produs lipsește. Întrebăm: Have you got any bananas? Aveți banane? Vânzătorul răspunde: Sorry, no. Îmi pare rău, nu avem.', s: { obiecte: [VANZATOR, { k: 'banane', e: '🍌', x: 420, y: 110, m: 100, tai: true }], creta: ['Have you got any bananas?', 'Sorry, no.'], cretaY: 270 } },
  { c: 'C', poza: 'gandeste', t: 'Atunci spun frumos: OK, thank you. Goodbye!' },
  { c: 'B', q: { text: 'Vânzătorul spune: Here you are. Ce îi răspunzi?', rostit: 'Vânzătorul îți dă pâinea și spune: Here you are. Ce îi răspunzi?', var: ['Thank you!', 'Can I help you?', 'Good morning!'], corect: 'Thank you!', bine: 'Yes! Mulțumim mereu.', rau: 'Când primim ceva, spunem: Thank you!' }, s: { obiecte: [VANZATOR, { k: 'paine', e: '🍞', x: 312, y: 150, m: 110 }], creta: [] } },
  { c: 'B', q: { text: 'Anything else? înseamnă...', rostit: 'Ce înseamnă Anything else?', var: ['Altceva?', 'Cât costă?', 'Vă pot ajuta?'], corect: 'Altceva?', bine: 'Very good! Vânzătorul vrea să știe dacă mai dorim ceva.', rau: 'Anything else? înseamnă: altceva? Mai doriți ceva?' }, s: { obiecte: [] } },
  { c: 'B', q: { text: '🍌 Vrei să afli dacă au banane. Ce întrebi?', rostit: 'Vrei să afli dacă au banane. Ce întrebi?', var: ['Have you got any bananas?', 'Here you are, bananas.', 'I like bananas.'], corect: 'Have you got any bananas?', bine: 'Well done! Aveți banane?', rau: 'Întrebăm: Have you got any bananas? Adică: aveți banane?' }, s: { obiecte: [{ k: 'banane', e: '🍌', x: 312, y: 150, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cerem cu Can I have, spunem mereu please și thank you. Vânzătorul ne întreabă Can I help you? și apoi Anything else?', s: { obiecte: [], card: { titlu: '⭐ At the shop', randuri: ['Can I help you?', 'Can I have some bread, please?', 'Here you are. Thank you!', 'Anything else? No, thank you.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Can I help you: vă pot ajuta? Can I have some bread, please: pot să primesc niște pâine, vă rog? Here you are: poftim. Anything else: altceva? Have you got any apples: aveți mere?' });
  return [
    e('Can I help you? înseamnă...', 'Ce înseamnă Can I help you?', 'Vă pot ajuta?', ['Pot să primesc?', 'Altceva?']),
    e('🥛 Vrei lapte. Ce spui?', 'Vrei lapte. Ce spui?', 'Can I have some milk, please?', ['Can I have some cheese, please?', 'Here you are, milk.']),
    e('Bread înseamnă...', 'Ce înseamnă bread?', 'pâine', ['brânză', 'suc']),
    e('Here you are. înseamnă...', 'Ce înseamnă Here you are?', 'Poftim.', ['Mulțumesc.', 'La revedere.']),
    e('Have you got any apples? înseamnă...', 'Ce înseamnă Have you got any apples?', 'Aveți mere?', ['Vreți mere?', 'Câte mere?']),
    e('Cuvântul care face cererea politicoasă:', 'Care cuvânt face cererea politicoasă?', 'please', ['shop', 'some']),
  ];
}
