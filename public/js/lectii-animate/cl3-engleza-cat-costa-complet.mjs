// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: prețuri și bani – one pound, two pounds (pluralul cu S),
// semnul £ scris înainte, citit după (five pounds); pence, coins și notes; prețuri cu lire și bănuți (two pounds fifty);
// How much is the kite? It’s six pounds. How much are the crayons? They’re four pounds (sunglasses, mereu la plural);
// capcanele: How much sau How many, one pound fără S, fifteen sau fifty; aplicăm: lista de prețuri de la târgul școlii,
// totalul (That’s eight pounds, please), restul (Here’s your change), cheap și too expensive. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-cat-costa-complet', baza: 'cl3-engleza-cat-costa', titlu: 'How much is it? Prețuri și bani', icon: '💷', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-cat-costa'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['pounds: five pounds, twenty pounds', 'Here’s your change: five pounds', 'Here’s your change, two pounds', 'That’s twelve pounds, please', 'They’re: They’re four pounds', 'How much are the sunglasses', 'That’s eight pounds, please', 'That’s seven pounds, please', 'The crayons are four pounds', 'How much is the sunglasses', 'six pounds plus two pounds', 'How much are the cupcakes', 'How many: How many kites', 'How much are the crayons', 'How much is the cupcakes', 'How much is the lemonade', 'The yo-yo is two pounds', 'The kite is six pounds', 'They’re fifteen pounds', 'two pounds, ten pounds', 'How much is the yo-yo', 'One pound, two pounds', 'They’re too expensive', 'How much is the kite', 'It’s fourteen pounds', 'six: It’s six pounds', 'They’re forty pounds', 'three pounds fifteen', 'How many sunglasses', 'How old is the kite', 'They’re four pounds', 'Here’s your change', 'It’s eleven pounds', 'They’re six pounds', 'thirty-five pounds', 'three pounds fifty', 'How many cupcakes', 'It’s fifty pounds', 'It’s sixty pounds', 'one pounds twenty', 'one pound twenty', 'two pounds fifty', 'It’s one pounds', 'It’s six pounds', 'It’s two pounds', 'fifteen pounds', 'How many kites', 'How much is it', 'It’s one pound', 'the sunglasses', 'twelve pounds', 'twenty pounds', 'a price list', 'fifty pounds', 'Here you are', 'How much are', 'seven pounds', 'the cupcakes', 'three pounds', 'twelve pence', 'twenty pence', 'fifty pence', 'five pounds', 'four pounds', 'nine pounds', 'one hundred', 'It’s cheap', 'six pounds', 'sunglasses', 'ten pounds', 'two pounds', 'one pound', 'Very good', 'Well done', 'How many', 'How much', 'fifteen', 'pounds', 'twelve', 'cheap', 'coins', 'fifty', 'Hello', 'notes', 'Oh no', 'pence', 'yo-yo', 'coin', 'It’s', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// banii și prețurile: cartonașe verzi
const bani = (k, w, x, y, m = 30, alt = {}) => ({ k, w, box: true, bg: '#bbf7d0', m, x, y, ...alt });
const lucru = (k, e, l, x, y, m = 90, alt = {}) => ({ k, e, l, x, y, m, ...alt });
// lista de prețuri de la târg
const PRETURI = [['kite', '🪁', 'kite', '£6'], ['yoyo', '🪀', 'yo-yo', '£2'], ['crayons', '🖍️', 'crayons', '£4'], ['cupcakes', '🧁', 'cupcakes', '£3'], ['lemonade', '🍋', 'lemonade', '£1']];
const LISTA = [
  { k: 'lista', w: 'PRICE LIST', box: true, bg: '#fde68a', m: 26, x: 312, y: 40 },
  ...PRETURI.flatMap(([k, e, w, p], i) => [
    { k: `n-${k}`, w: `${e}  ${w}`, box: true, m: 24, x: 250, y: 100 + i * 56 },
    bani(`p-${k}`, p, 430, 100 + i * 56, 24),
  ]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre prețuri și bani în engleză. Aflăm cât costă lucrurile, citim o listă de prețuri și socotim restul.', s: { obiecte: [{ k: 'titlu', e: '💷', x: 312, y: 120, m: 120 }, { k: 'drum', w: 'How much is it?', box: true, m: 34, x: 312, y: 280 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu numerele până la one hundred! Și mai știu o întrebare: How much is it?' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Azi le folosim pe amândouă la un târg, într-o școală din Anglia. Avem în buzunar zece lire și vrem să le cheltuim cu grijă.', s: { obiecte: [lucru('targ', '🎪', 'târgul școlii', 200, 140, 110), bani('l10', '£10', 440, 140, 50)], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'În Anglia, banii se numesc lire. O liră este one pound. Când sunt mai multe, adăugăm litera S: two pounds, ten pounds.', s: { obiecte: [bani('l1', '£1', 140, 130, 40, { l: 'one pound' }), bani('l2', '£2', 312, 130, 40, { l: 'two pounds' }), bani('l10', '£10', 484, 130, 40, { l: 'ten pounds' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe etichetă, semnul lirei stă înaintea numărului. Când citim, spunem întâi numărul, apoi cuvântul pounds: five pounds, twenty pounds.', s: { obiecte: [{ k: 'semn', w: '£', box: true, bg: '#bbf7d0', m: 80, x: 312, y: 100 }], creta: ['£5 → five pounds', '£20 → twenty pounds'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'O liră are o sută de bănuți, care se numesc pence. Moneda de cincizeci de bănuți se citește fifty pence, iar cea de douăzeci, twenty pence.', s: { obiecte: [bani('c50', '50p', 200, 110, 40, { bg: '#e5e7eb', l: 'fifty pence' }), bani('c20', '20p', 424, 110, 40, { bg: '#e5e7eb', l: 'twenty pence' })], creta: ['£1 = 100p'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Banii de metal se numesc coins, monede. Banii de hârtie se numesc notes, bancnote. În Anglia, o liră este o monedă, iar cinci lire sunt o bancnotă.', s: { obiecte: [lucru('coins', '🪙', 'coins', 200, 130, 100), lucru('notes', '💷', 'notes', 424, 130, 100)], creta: ['£1 – a coin', '£5 – a note'], cretaY: 270 } },
  { c: 'B', q: { text: '£12 = ?', rostit: 'Cum spui în engleză: douăsprezece lire?', var: ['twelve pounds', 'twenty pounds', 'twelve pence'], corect: 'twelve pounds', bine: 'Very good! Întâi numărul, twelve, apoi pounds, cu litera S.', rau: 'Douăsprezece lire se spune twelve pounds. twelve pence ar fi doar doisprezece bănuți.' }, s: { obiecte: [bani('l12', '£12', 312, 150, 70)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unele prețuri au și lire, și bănuți. Două lire și cincizeci de bănuți se citesc simplu: two pounds fifty. Cuvântul pence nu se mai spune la sfârșit.', s: { obiecte: [bani('e1', '£2.50', 200, 100, 44), bani('e2', '£1.20', 424, 100, 44)], creta: ['£2.50 → two pounds fifty', '£1.20 → one pound twenty'], cretaY: 220 } },
  { c: 'B', q: { text: '£3.50 = ?', rostit: 'Cum citești prețul: trei lire și cincizeci de bănuți?', var: ['three pounds fifty', 'thirty-five pounds', 'three pounds fifteen'], corect: 'three pounds fifty', bine: 'Well done! Întâi lirele, three pounds, apoi bănuții, fifty.', rau: 'Citim întâi lirele, apoi bănuții: three pounds fifty.' }, s: { obiecte: [bani('e3', '£3.50', 312, 150, 70)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli prețul unui singur lucru, întrebi: How much is the kite? Cât costă zmeul? Vânzătorul răspunde: It’s six pounds.', s: { obiecte: [lucru('kite', '🪁', 'the kite', 220, 110, 100), bani('p-kite', '£6', 420, 110, 44)], creta: ['How much is the kite?', "It's six pounds."], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru mai multe lucruri, întrebi: How much are the crayons? Cât costă creioanele colorate? Răspunsul începe cu They’re: They’re four pounds.', s: { obiecte: [lucru('crayons', '🖍️🖍️🖍️', 'the crayons', 220, 110, 70), bani('p-crayons', '£4', 420, 110, 44)], creta: ['How much are the crayons?', "They're four pounds."], cretaY: 250 } },
  { c: 'B', q: { text: '🧁 Vrei să afli cât costă brioșele, the cupcakes.', rostit: 'Vrei să afli cât costă brioșele, the cupcakes. Ce întrebi?', var: ['How much are the cupcakes?', 'How much is the cupcakes?', 'How many cupcakes?'], corect: 'How much are the cupcakes?', bine: 'Very good! Sunt mai multe brioșe, deci întrebăm How much are.', rau: 'Brioșele sunt mai multe, deci întrebăm: How much are the cupcakes? How many întreabă câte sunt, nu cât costă.' }, s: { obiecte: [lucru('cupcakes', '🧁🧁🧁', 'the cupcakes', 312, 150, 80)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu ești cumpărătorul, {nume}. Pe masă e un yo-yo de două lire. Întreabă cât costă.', s: { obiecte: [lucru('yoyo', '🪀', 'the yo-yo', 220, 140, 110), bani('p-yoyo', '£2', 420, 140, 44)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'How much is the yo-yo?' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! It’s two pounds. Acum întreabă cât costă ochelarii de soare, the sunglasses.', s: { obiecte: [lucru('ochelari', '🕶️', 'the sunglasses', 220, 140, 110), bani('p-ochelari', '£15', 420, 140, 44)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'How much is the sunglasses?' },
  { c: 'B', poza: 'arata', t: 'Aproape! În engleză, sunglasses este mereu la plural, ca pantalonii la noi. Deci întrebăm: How much are the sunglasses? Vânzătorul spune: They’re fifteen pounds.', s: { obiecte: [lucru('ochelari', '🕶️', 'the sunglasses', 220, 110, 100), bani('p-ochelari', '£15', 420, 110, 44)], creta: ['How much are the sunglasses?', "They're fifteen pounds."], cretaY: 250 } },
  { c: 'B', q: { text: '🪁 £6. Ce spune vânzătorul?', rostit: 'Zmeul costă șase lire. Ce spune vânzătorul?', var: ['It’s six pounds.', 'It’s sixty pounds.', 'They’re six pounds.'], corect: 'It’s six pounds.', bine: 'Well done! Un singur zmeu, deci It’s, și șase lire: six pounds.', rau: 'E un singur zmeu, deci spunem It’s, iar șase se spune six: It’s six pounds.' }, s: { obiecte: [lucru('kite', '🪁', 'the kite', 220, 150, 110), bani('p-kite', '£6', 420, 150, 50)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: How much și How many. How much is the kite? întreabă cât costă zmeul. How many kites? întreabă câte zmee sunt.', s: { obiecte: [lucru('kite', '🪁🪁🪁', '', 312, 80, 70)], creta: ['How much is the kite? → £6', 'How many kites? → 3'], cretaY: 200 } },
  { c: 'B', q: { text: 'Vrei să știi câte zmee are vânzătorul. Ce întrebi?', var: ['How many kites?', 'How much is the kite?', 'How old is the kite?'], corect: 'How many kites?', bine: 'Very good! How many întreabă câte sunt.', rau: 'Pentru câte sunt, întrebăm How many: How many kites? How much întreabă prețul.' }, s: { obiecte: [lucru('kite', '🪁🪁🪁', '', 312, 150, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la o singură liră nu punem S. Spunem one pound, dar two pounds. La fel la bănuți: one pound twenty, dar two pounds fifty.', s: { obiecte: [bani('l1', '£1', 200, 110, 44, { l: 'one pound' }), bani('l2', '£2', 424, 110, 44, { l: 'two pounds' })], creta: ['one pound ✔   one pounds ✘'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e pentru urechi: fifteen și fifty. Cincisprezece lire au finalul lung: fifteen pounds. Cincizeci de lire au finalul scurt: fifty pounds. Aici o greșeală costă mult!', s: { obiecte: [bani('p15', '£15', 200, 130, 50, { bg: '#bfdbfe', l: 'fif-TEEN pounds' }), bani('p50', '£50', 424, 130, 50, { bg: '#fecdd3', l: 'FIF-ty pounds' })], creta: [] } },
  { c: 'B', q: { text: 'Auzi: It’s fifty pounds. Cât costă?', rostit: 'Ascultă: It’s fifty pounds. Cât costă?', var: ['cincizeci de lire', 'cincisprezece lire', 'cinci lire'], corect: 'cincizeci de lire', bine: 'Yes! fifty are finalul scurt: cincizeci de lire. E scump!', rau: 'fifty înseamnă cincizeci. Cincisprezece ar fi fifteen, cu finalul lung.' }, s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 120 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La târg, fiecare masă are o listă de prețuri, a price list. Citim: The kite is six pounds. The yo-yo is two pounds. The crayons are four pounds.', s: { obiecte: LISTA, creta: [] } },
  { c: 'B', q: { text: 'How much is the lemonade?', rostit: 'How much is the lemonade? Uită-te pe lista de prețuri.', var: ['It’s one pound.', 'It’s one pounds.', 'It’s eleven pounds.'], corect: 'It’s one pound.', bine: 'Very good! O singură liră, fără S: one pound.', rau: 'Pe listă scrie o liră: It’s one pound. La o singură liră nu punem S.' }, s: { obiecte: LISTA.map((o) => (o.k.endsWith('lemonade') ? { ...o, lumina: true } : o)), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cumpărăm zmeul și un yo-yo. Socotim: six pounds plus two pounds fac opt lire. Vânzătorul spune totalul: That’s eight pounds, please.', s: { obiecte: [lucru('kite', '🪁', '£6', 200, 80, 70), lucru('yoyo', '🪀', '£2', 424, 80, 70)], creta: ['£6 + £2 = £8', "That's eight pounds, please."], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Dăm bancnota de zece lire și spunem: Here you are. Zece minus opt fac doi, deci primim restul: Here’s your change, two pounds.', s: { obiecte: [bani('l10', '£10', 200, 80, 44), bani('rest', '£2', 424, 80, 44, { lumina: true, l: 'change' })], creta: ['£10 − £8 = £2', "Here's your change: two pounds."], cretaY: 200 } },
  { c: 'B', q: { text: '🖍️ £4 + 🧁 £3. Ce spune vânzătorul?', rostit: 'Iei creioanele de four pounds și brioșele de three pounds. Ce spune vânzătorul?', var: ['That’s seven pounds, please.', 'That’s eight pounds, please.', 'That’s twelve pounds, please.'], corect: 'That’s seven pounds, please.', bine: 'Well done! Patru și cu trei fac șapte: seven pounds.', rau: 'Patru lire și cu trei lire fac șapte lire: That’s seven pounds, please.' }, s: { obiecte: [lucru('crayons', '🖍️', '£4', 200, 140, 90), lucru('cupcakes', '🧁', '£3', 424, 140, 90)], creta: [] } },
  { c: 'B', q: { text: 'Ai £10. Cumperi 🪀 £2 și 🧁 £3. Cât rest primești?', rostit: 'Ai ten pounds. Cumperi un yo-yo de two pounds și brioșele de three pounds. Cât rest primești?', var: ['five pounds', 'fifteen pounds', 'four pounds'], corect: 'five pounds', bine: 'Very good! Două și cu trei fac cinci, iar zece minus cinci fac cinci. Here’s your change: five pounds.', rau: 'Plătești cinci lire în total, iar zece minus cinci fac cinci: five pounds.' }, s: { obiecte: [bani('l10', '£10', 312, 60, 40), lucru('yoyo', '🪀', '£2', 200, 180, 80), lucru('cupcakes', '🧁', '£3', 424, 180, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Limonada costă doar o liră: It’s cheap! Dar ochelarii de soare costă cincisprezece lire, iar noi avem zece. Spunem: Oh no! They’re too expensive! Sunt prea scumpi.', s: { obiecte: [lucru('lemonade', '🍋', 'cheap', 200, 110, 90), bani('p-lemonade', '£1', 200, 230, 30), lucru('ochelari', '🕶️', 'too expensive', 424, 110, 90), bani('p-ochelari', '£15', 424, 230, 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum citim un dialog întreg de la târg. Copilul plătește creioanele cu zece lire și primește șase lire rest.', s: { obiecte: [{ k: 'crayons', e: '🖍️', x: 570, y: 50, m: 60 }], creta: ['— Hello! How much are the crayons?', "— They're four pounds.", '— Here you are.', "— Thank you. Here's your change: six pounds."], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Acum sunt eu cumpărătorul: Hello! How much are the crayons? Here you are!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată ce am învățat despre prețuri. Cu aceste propoziții poți cumpăra orice, la orice târg din Anglia!', s: { obiecte: [], creta: [], card: { titlu: '⭐ How much is it?', randuri: ['one pound, two pounds · fifty pence · two pounds fifty', 'How much is the kite? It’s six pounds.', 'How much are the crayons? They’re four pounds.', 'How much: cât costă · How many: câte sunt', 'That’s eight pounds, please. Here’s your change.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'One pound, two pounds: la mai multe lire punem S. How much is pentru un lucru, How much are pentru mai multe. Here’s your change înseamnă iată restul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('£50 = ?', 'Cum spui în engleză: cincizeci de lire?', 'fifty pounds', ['fifteen pounds', 'five pounds']),
    b('Coin înseamnă...', 'Ce înseamnă coin?', 'monedă', ['bancnotă', 'rest']),
    b('Cheap înseamnă...', 'Ce înseamnă cheap?', 'ieftin', ['scump', 'preț']),
    // mediu
    e('🕶️ Vrei să afli cât costă ochelarii de soare.', 'Vrei să afli cât costă ochelarii de soare. Ce întrebi?', 'How much are the sunglasses?', ['How much is the sunglasses?', 'How many sunglasses?'], 'Sunglasses este mereu la plural, deci întrebăm cu How much are.'),
    e('£1.20 = ?', 'Cum citești prețul: o liră și douăzeci de bănuți?', 'one pound twenty', ['one pounds twenty', 'twelve pounds'], 'Întâi lirele, apoi bănuții. La o singură liră spunem pound, fără S.'),
    e('🖍️ Creioanele costă £4. Ce spune vânzătorul?', 'Creioanele colorate costă patru lire. Ce spune vânzătorul?', 'They’re four pounds.', ['It’s fourteen pounds.', 'They’re forty pounds.'], 'Creioanele sunt mai multe, deci They’re. Patru se spune four.'),
    // de gândire
    e('🪁 £6 + 🧁 £3. Plătești cu £10. Cât rest primești?', 'Zmeul costă six pounds, iar brioșele three pounds. Plătești cu ten pounds. Cât rest primești?', 'one pound', ['nine pounds', 'three pounds'], 'Șase și cu trei fac nouă. Zece minus nouă fac unu: one pound, fără S.'),
    e('Ce sumă e mai mare?', null, 'fifteen pounds', ['fifty pence'], 'Fifteen pounds înseamnă cincisprezece lire. Fifty pence sunt doar cincizeci de bănuți, adică o jumătate de liră.'),
  ];
}
