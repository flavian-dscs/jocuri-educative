// Educație nutrițională (opțional), clasa pregătitoare: Legumele și fructele. Ce e „de sezon”? Profesor: Labo.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-legume-fructe', titlu: 'Legumele și fructele. Ce e „de sezon”?', icon: '🥕', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-legume-si-fructe'] };
export const CAPITOLE = ['Pornim', 'Rădăcinoase', 'Fructe', 'De sezon', 'Regula'];

const RADACINI = [
  { k: 'morcov', e: '🥕', l: 'morcov', x: 156, y: 150, m: 90 },
  { k: 'sfecla', box: true, w: 'sfeclă', bg: '#880e4f', c: '#fff', x: 312, y: 150, m: 30 },
  { k: 'pastarnac', box: true, w: 'păstârnac', bg: '#f5f0dc', c: '#5d4037', x: 468, y: 150, m: 30 },
  { k: 'sol', box: true, w: 'cresc în pământ', bg: '#6d4c41', c: '#fff', x: 312, y: 270, m: 26 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre legume și fructe.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă „de sezon”?' },
  { c: 'B', poza: 'arata', t: 'Aflăm imediat! Mai întâi, cunoaștem legumele care cresc în pământ.', s: { obiecte: [{ k: 'cos', e: '🧺', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Morcovul, sfecla și păstârnacul cresc sub pământ. Ele se numesc rădăcinoase.', s: { obiecte: RADACINI } },
  { c: 'B', q: { text: 'Unde crește morcovul?', var: ['în pământ', 'în copac', 'în apă'], corect: 'în pământ', bine: 'Corect! Morcovul crește în pământ.', rau: 'Morcovul este o rădăcină, crește în pământ.' }, s: { obiecte: [{ k: 'morcov', e: '🥕', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fructele proaspete sunt gustoase și pline de vitamine. Iată merele și bananele!', s: { obiecte: rand([['mar', '🍎', 'măr'], ['banana', '🍌', 'banană']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Portocalele și lămâile sunt citrice. Afinele și fragii sunt fructe de pădure.', s: { obiecte: rand([['portocala', '🍊', 'portocală'], ['lamaie', '🍋', 'lămâie'], ['afine', '🫐', 'afine'], ['fragi', '🍓', 'fragi']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Portocala este...', var: ['un citric', 'o rădăcină', 'un lactat'], corect: 'un citric', bine: 'Bravo! Portocala este un citric.', rau: 'Portocala și lămâia sunt citrice.' }, s: { obiecte: [{ k: 'portocala', e: '🍊', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Fructele și legumele le spălăm bine înainte să le mâncăm.', s: { obiecte: rand([['apa', '🚰', 'apă curată'], ['mar', '🍎', 'măr spălat']], 150, { m: 100 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: '„De sezon” înseamnă că fructul sau leguma se coace acum, în anotimpul nostru.', s: { obiecte: rand([['vara', '☀️', 'vara'], ['toamna', '🍂', 'toamna']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Vara avem roșii, castraveți și cireșe.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 70, m: 60 }, ...rand([['rosie', '🍅', 'roșii'], ['castravete', '🥒', 'castraveți'], ['cirese', '🍒', 'cireșe']], 190, { m: 90 })] } },
  { c: 'B', poza: 'arata', t: 'Toamna avem mere și dovleci.', s: { obiecte: [{ k: 'frunza', e: '🍂', x: 312, y: 70, m: 60 }, ...rand([['mar', '🍎', 'mere'], ['dovleac', '🎃', 'dovleac']], 190, { m: 100 })] } },
  { c: 'C', poza: 'gandeste', t: 'Cireșele cresc și iarna?' },
  { c: 'B', poza: 'arata', t: 'Nu, cireșele se coc vara. Fructele de sezon sunt proaspete și gustoase.', s: { obiecte: [{ k: 'cirese', e: '🍒', l: 'vara', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Când se coc cireșele?', var: ['vara', 'iarna', 'toamna'], corect: 'vara', bine: 'Corect! Cireșele se coc vara.', rau: 'Cireșele sunt fructe de vară.' }, s: { obiecte: [{ k: 'cirese', e: '🍒', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Care legumă o culegem toamna?', var: ['dovleacul', 'castravetele', 'roșia'], corect: 'dovleacul', bine: 'Bravo! Dovleacul se culege toamna.', rau: 'Dovleacul este o legumă de toamnă.' }, s: { obiecte: rand([['dovleac', '🎃'], ['castravete', '🥒'], ['rosie', '🍅']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Desenează un coș cu un fruct de vară și un fruct de toamnă.', s: { obiecte: [{ k: 'cos', e: '🧺', x: 312, y: 150, m: 110 }, { k: 'creion', e: '🖍️', x: 470, y: 150, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez cireșe și un măr roșu!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Legume și fructe', randuri: ['Rădăcinoase: morcov, sfeclă, păstârnac', 'Fructe: mere, banane, citrice, afine', 'Vara: roșii, castraveți, cireșe', 'Toamna: mere, dovleac'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Rădăcinoasele cresc în pământ. Fructele de sezon se coc acum, în anotimpul nostru.' });
  return [
    e('🥕 Morcovul crește...', 'în pământ', ['în copac', 'în apă']),
    e('🍋 Lămâia este...', 'un citric', ['o rădăcină', 'un lactat']),
    e('🍒 Cireșele se coc...', 'vara', ['iarna', 'toamna']),
    e('🎃 Dovleacul îl culegem...', 'toamna', ['iarna', 'primăvara']),
    e('Care este o rădăcinoasă?', 'sfecla', ['banana', 'cireașa']),
    e('🫐 Afinele sunt...', 'fructe de pădure', ['citrice', 'rădăcinoase']),
    e('Un fruct „de sezon” se coace...', 'acum', ['niciodată', 'în frigider']),
    e('Înainte să mâncăm fructele, le...', 'spălăm', ['aruncăm', 'ascundem']),
    e('🍅 Roșiile se coc...', 'vara', ['iarna', 'noaptea']),
  ];
}
