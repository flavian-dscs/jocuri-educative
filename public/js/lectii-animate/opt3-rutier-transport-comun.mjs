// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: Mijloacele de transport în comun
// (autobuz, troleibuz, tramvai, metrou, tren, microbuzul școlar), cum ajung copiii la școală și semnele stației. Profesor: Semi.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-transport-comun', titlu: 'Mijloacele de transport în comun', icon: '🚌', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-mijloace-transport-comun'] };
export const CAPITOLE = ['Pornim', 'Ce mijloace există', 'Drumul spre școală', 'Stația și semnele ei', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const MIJLOACE = rand([['bus', '🚌', 'autobuz'], ['tram', '🚊', 'tramvai'], ['metro', '🚇', 'metrou']], 170, { m: 100 });
const RUTIER = rand([['bus', '🚌', 'autobuz'], ['mic', '🚐', 'microbuz'], ['troli', '🚎', 'troleibuz']], 150, { m: 100 });
const STATIE = { k: 'ind', w: '🚌 STAȚIE', box: true, bg: '#1565c0', c: '#fff', m: 34, x: 312, y: 110 };
const ZIGZAG = { k: 'zz', w: '╱╲╱╲╱╲╱╲╱╲', box: true, bg: '#455a64', c: '#facc15', m: 34, x: 312, y: 250 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi vorbim despre mijloacele de transport în comun, cu care călătoresc mulți oameni în același timp.', s: { obiecte: MIJLOACE } },
  { c: 'C', poza: 'gandeste', t: 'Eu merg la școală cu autobuzul, împreună cu bunica. Asta înseamnă transport în comun?' },
  { c: 'B', poza: 'arata', t: 'Da! Transportul în comun este pentru toți călătorii. Fiecare are un bilet sau un abonament. Vehiculul merge pe un traseu știut și oprește în stații.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 180, y: 170, m: 130 }, et('t1', 'pentru toți călătorii', 450, 90, '#bfdbfe'), et('t2', 'bilet sau abonament', 450, 170, '#fde68a'), et('t3', 'traseu și stații', 450, 250, '#bbf7d0')] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Autobuzul și microbuzul merg pe străzi, la fel ca mașinile. Troleibuzul seamănă cu autobuzul, dar are două brațe lungi, prinse de firele electrice de deasupra străzii.', s: { obiecte: RUTIER } },
  { c: 'B', poza: 'arata', t: 'Tramvaiul merge pe șine, așezate chiar în stradă. Metroul merge tot pe șine, de cele mai multe ori prin tuneluri, pe sub pământ.', s: { obiecte: [{ k: 'tram', e: '🚊', x: 180, y: 140, m: 110 }, et('st', 'merge pe șine, în stradă', 180, 270, '#fde68a'), { k: 'metro', e: '🚇', x: 450, y: 140, m: 110 }, et('sm', 'merge pe sub pământ', 450, 270, '#bfdbfe')] } },
  { c: 'C', poza: 'gandeste', t: 'Am observat că tramvaiul și metroul nu scot fum. De ce?' },
  { c: 'B', poza: 'arata', t: 'Pentru că merg cu curent electric, la fel ca troleibuzul. Acum există și autobuze electrice. Ele nu scot fum pe stradă, așa că aerul din oraș e mai curat.', s: { obiecte: [{ k: 'fulger', e: '⚡', x: 312, y: 80, m: 80 }, ...rand([['tram', '🚊', 'tramvai'], ['troli', '🚎', 'troleibuz'], ['metro', '🚇', 'metrou']], 220, { m: 90 })] } },
  { c: 'B', q: { text: 'Care mijloc de transport merge pe șine, chiar pe stradă?', var: ['tramvaiul', 'autobuzul', 'microbuzul'], corect: 'tramvaiul', bine: 'Corect! Tramvaiul merge pe șine, așezate în stradă.', rau: 'Autobuzul și microbuzul au roți cu cauciucuri și merg pe asfalt. Pe șine, în stradă, merge tramvaiul.' }, s: { obiecte: MIJLOACE } },
  { c: 'C', poza: 'gandeste', t: 'Dar trenul? Și el este transport în comun?' },
  { c: 'B', poza: 'arata', t: 'Da. Trenul duce mulți călători deodată, între orașe și sate. Merge pe calea ferată și oprește în gări.', s: { obiecte: [{ k: 'tren', e: '🚆', x: 312, y: 150, m: 130 }, et('gara', 'oprește în gări', 312, 290, '#fde68a', 26)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Copiii ajung la școală în mai multe feluri: pe jos, cu mașina familiei, cu autobuzul, cu tramvaiul, cu metroul sau cu microbuzul școlar.', s: { obiecte: [{ k: 'scoala', e: '🏫', x: 312, y: 80, m: 90 }, ...rand([['jos', '🚶', 'pe jos'], ['auto', '🚗', 'mașina'], ['bus', '🚌', 'autobuzul'], ['tram', '🚊', 'tramvaiul'], ['mic', '🚐', 'microbuzul']], 240, { m: 70 })] } },
  { c: 'B', poza: 'arata', t: 'În multe sate, copiii merg la școală cu microbuzul școlar. El este, de obicei, galben, ca să fie văzut ușor. Pe el, un semn arată că transportă copii, iar ceilalți șoferi sunt mai atenți.', s: { obiecte: [{ k: 'mic', e: '🚐', x: 220, y: 170, m: 140 }, et('galben', 'de obicei galben', 450, 120, '#fde047', 24), et('semn', 'semn: transport copii', 450, 220, '#ffffff', 24)] } },
  { c: 'B', q: { text: 'De ce este microbuzul școlar, de obicei, galben?', var: ['ca să fie văzut ușor', 'pentru că e mai rapid', 'ca să nu se murdărească'], corect: 'ca să fie văzut ușor', bine: 'Bravo! Culoarea galbenă se vede de departe, iar șoferii sunt atenți.', rau: 'Culoarea nu îl face mai rapid. Galbenul se vede ușor, de departe, și asta îi ajută pe ceilalți șoferi să fie atenți.' }, s: { obiecte: [{ k: 'mic', e: '🚐', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar cum recunosc locul unde oprește autobuzul?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Autobuzul, troleibuzul și tramvaiul opresc în stații. Stația are un indicator albastru, cu desenul vehiculului care oprește acolo.', s: { obiecte: [STATIE, { k: 'om', e: '🧍', x: 160, y: 260, m: 90 }, { k: 'bus', e: '🚌', x: 440, y: 260, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Pe asfalt, în dreptul stației, poate fi un marcaj galben în zigzag. El arată că acolo nu au voie să staționeze mașinile, ca autobuzul să poată opri lângă trotuar.', s: { obiecte: [STATIE, ZIGZAG] } },
  { c: 'B', q: { text: 'Ce arată indicatorul albastru cu desenul unui autobuz?', var: ['stația de autobuz', 'un loc de joacă', 'o parcare'], corect: 'stația de autobuz', bine: 'Corect! Acolo opresc autobuzele și acolo așteptăm.', rau: 'Indicatorul albastru cu autobuzul arată stația, locul unde oprește autobuzul și unde așteaptă călătorii.' }, s: { obiecte: [STATIE] } },
  { c: 'B', poza: 'arata', t: 'Intrarea la metrou are, de obicei, un semn mare, cu litera M. Iar unele stații de tramvai sunt pe un refugiu, în mijlocul străzii. La ele ajungem doar pe trecerea de pietoni.', s: { obiecte: [et('m', 'M', 180, 140, '#1565c0', 60, '#fff'), et('mt', 'metrou', 180, 260, '#bfdbfe'), { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 450, y: 200, m: 40 }, { k: 'tram', e: '🚊', x: 450, y: 90, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Pe drumul spre școală mai vedem un indicator important: un triunghi cu margine roșie și doi copii desenați. El le spune șoferilor: „Atenție, copii!” Șoferii încetinesc și sunt mai atenți.', s: { obiecte: [{ k: 'trg', e: '🚸', x: 200, y: 150, m: 120 }, et('atc', 'Atenție, copii!', 200, 290, '#fde68a', 24), { k: 'scoala', e: '🏫', x: 450, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Stația de tramvai este în mijlocul străzii. Cum ajungi la ea?', var: ['pe trecerea de pietoni', 'printre mașini', 'pe șine'], corect: 'pe trecerea de pietoni', bine: 'Perfect! La refugiul din mijlocul străzii ajungem doar pe trecerea de pietoni.', rau: 'Printre mașini sau pe șine nu este sigur. Mergem doar pe trecerea de pietoni.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează drumul tău de acasă până la școală. Desenează mijlocul de transport pe care îl folosești, stația și indicatorul ei. Apoi povestește colegilor cum ajungi la școală.', s: { obiecte: [{ k: 'creion', e: '🖍️', x: 200, y: 170, m: 100 }, { k: 'foaie', e: '🗺️', x: 420, y: 170, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez autobuzul, stația cu indicatorul albastru și trecerea de pietoni din fața școlii!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre transportul în comun!', s: { obiecte: [], card: { titlu: '⭐ Transportul în comun', randuri: ['Autobuz, troleibuz, tramvai, metrou, tren', 'Microbuzul școlar duce copiii la școală', 'Stația are un indicator albastru', 'Marcajul galben în zigzag arată stația', 'La stația din mijlocul străzii – doar pe trecere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Autobuzul, troleibuzul, tramvaiul, metroul și trenul duc mulți călători deodată. Ei urcă și coboară în stații.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă transport în comun?', 'vehicule pentru toți călătorii', ['mașina familiei', 'bicicleta mea']),
    e('Ce mijloc de transport merge mai ales pe sub pământ?', 'metroul', ['tramvaiul', 'microbuzul']),
    e('Troleibuzul primește curent de la...', 'firele de deasupra străzii', ['o baterie de jucărie', 'soare']),
    e('Tramvaiul merge pe...', 'șine', ['apă', 'trotuar']),
    e('Cu ce merg la școală mulți copii de la sat?', 'cu microbuzul școlar', ['cu metroul', 'cu avionul'], 'În multe sate, copiii merg la școală cu microbuzul școlar, de obicei galben.'),
    e('Unde oprește autobuzul ca să urce călătorii?', 'în stație', ['oriunde îi cerem', 'în parcare'], 'Autobuzul oprește în stații, marcate cu un indicator albastru.'),
    e('Ce culoare are indicatorul stației de autobuz?', 'albastru', ['roșu', 'verde'], 'Stația are un indicator albastru, cu desenul vehiculului.'),
    e('Marcajul galben în zigzag de pe asfalt arată...', 'locul unde oprește autobuzul', ['o pistă de alergare', 'un loc de parcare'], 'Marcajul galben în zigzag arată stația. Acolo mașinile nu staționează.'),
    e('Trenul oprește în...', 'gări', ['curți', 'parcuri'], 'Trenul merge pe calea ferată și oprește în gări.'),
  ];
}
