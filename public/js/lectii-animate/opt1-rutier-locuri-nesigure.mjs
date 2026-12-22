// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Când strada nu e sigură – lipsa trecerilor de pietoni,
// marcaje șterse, indicatoare lipsă, semafoare care nu funcționează și comportamentul potrivit în fiecare caz. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-locuri-nesigure', titlu: 'Când strada nu e sigură', icon: '⚠️', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-locuri-nesigure'] };
export const CAPITOLE = ['Pornim', 'Fără trecere', 'Marcaje și indicatoare', 'Semafor stricat', 'Regula'];

const ZEBRA_STEARSA = { k: 'zebra', box: true, w: '▯ ▮ ▯ ▯ ▮ ▯', bg: '#455a64', c: '#b0bec5', l: 'dungi șterse', x: 312, y: 170, m: 50 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm ce facem când pe stradă ceva lipsește sau nu funcționează.' },
  { c: 'C', poza: 'gandeste', t: 'Adică ce poate să lipsească?' },
  { c: 'B', poza: 'arata', t: 'Uneori nu există trecere de pietoni. Alteori, dungile zebrei s-au șters, lipsește un indicator sau semaforul nu merge. Ce facem atunci?', s: { obiecte: [{ k: 'semn', e: '⚠️', x: 312, y: 170, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când nu vezi nicio trecere de pietoni, nu traversa oriunde. Mergi pe trotuar până la cea mai apropiată trecere, chiar dacă durează puțin mai mult.', s: { obiecte: [{ k: 'om', e: '🚶', x: 110, y: 270, m: 70 }, { k: 'drum', w: '→ → → →', x: 280, y: 270, m: 34, c: '#fef9c3' }, { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 500, y: 170, m: 44 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă trecerea este foarte departe, traversezi doar împreună cu un adult, într-un loc de unde se vede bine în ambele părți, departe de curbe și de mașini parcate. Mergeți drept, pe drumul cel mai scurt.', s: { obiecte: [{ k: 'adult', e: '👩‍👧', x: 312, y: 260, m: 80 }, { k: 'ochi', e: '👀', x: 312, y: 120, m: 80 }] } },
  { c: 'B', q: { text: 'Pe strada ta nu vezi nicio trecere de pietoni. Ce faci?', var: ['caut cea mai apropiată trecere', 'traversez în fugă', 'traversez din curbă'], corect: 'caut cea mai apropiată trecere', bine: 'Corect! Mergem până la cea mai apropiată trecere de pietoni.', rau: 'În fugă sau din curbă nu ne văd șoferii. Căutăm cea mai apropiată trecere de pietoni.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, vopseaua zebrei s-a șters și dungile abia se mai văd. Dar indicatorul albastru ne arată că acolo este tot o trecere de pietoni.', s: { obiecte: [ZEBRA_STEARSA, { k: 'ind', box: true, w: '🚶', bg: '#1565c0', c: '#fff', l: 'trecere', x: 530, y: 110, m: 50 }] } },
  { c: 'B', poza: 'arata', t: 'Unii șoferi văd mai greu o trecere ștearsă. De aceea, ne asigurăm de două ori și traversăm doar după ce mașinile au oprit.', s: { obiecte: [ZEBRA_STEARSA, { k: 'masina', e: '🚗', x: 110, y: 170, m: 70 }, { k: 'ochi', e: '👀', x: 312, y: 290, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Și când lipsește un indicator, șoferii observă mai greu trecerea. Atunci suntem și mai atenți. Dacă nu știi sigur pe unde să treci, întreabă un adult.', s: { obiecte: [{ k: 'stalp', w: '❓', x: 220, y: 150, m: 90 }, { k: 'adult', e: '🧑', x: 420, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Dungile zebrei sunt șterse. Cum traversezi?', var: ['mă asigur de două ori', 'fug fără să mă uit', 'mă opresc în mijlocul străzii'], corect: 'mă asigur de două ori', bine: 'Bravo! Pe o trecere ștearsă suntem și mai atenți.', rau: 'Șoferii văd mai greu o trecere ștearsă. Ne asigurăm de două ori și așteptăm să oprească mașinile.' }, s: { obiecte: [ZEBRA_STEARSA] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Semaforul poate fi stins sau, la mașini, poate clipi doar galbenul. Atunci nu ne mai ajută cu culorile.', s: { obiecte: [{ k: 'sem', e: '🚦', l: 'nu funcționează', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Ne oprim pe trotuar, ne uităm la stânga, la dreapta și iar la stânga, și trecem doar când drumul e liber sau mașinile au oprit. Dacă acolo este un polițist, ascultăm de semnele lui.', s: { obiecte: [{ k: 'sem', e: '🚦', x: 160, y: 170, m: 100 }, { k: 'ochi', e: '👀', x: 312, y: 170, m: 80 }, { k: 'pol', e: '👮', x: 470, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Semaforul nu funcționează, iar un polițist dirijează circulația. Pe cine asculți?', var: ['pe polițist', 'semaforul stins', 'pe nimeni'], corect: 'pe polițist', bine: 'Corect! Semnele polițistului sunt mai importante decât semaforul.', rau: 'Semaforul stins nu ne poate spune nimic. Ascultăm de polițist.' }, s: { obiecte: [{ k: 'pol', e: '👮', x: 312, y: 170, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și cine repară semaforul?' },
  { c: 'B', poza: 'arata', t: 'Spune-le părinților sau la școală ce ai văzut. Adulții pot anunța poliția sau primăria, care se ocupă de reparații.', s: { obiecte: [{ k: 'vorbesc', e: '🗣️', x: 220, y: 170, m: 100 }, { k: 'repar', e: '🔧', x: 420, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Ai văzut un semafor stricat. Ce faci?', var: ['spun unui adult', 'mă joc cu el', 'nu spun nimănui'], corect: 'spun unui adult', bine: 'Bravo! Un adult poate anunța pe cine trebuie, ca să fie reparat.', rau: 'Dacă nu spunem nimănui, semaforul rămâne stricat. Îi spunem unui adult.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: pe drumul spre școală, cu un părinte, caută un loc unde ceva lipsește: o trecere, un indicator sau dungi care nu se mai văd. Desenează locul și spune ce ai face acolo.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 200, y: 170, m: 100 }, { k: 'creion', e: '✏️', x: 420, y: 170, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Știu ce să fac chiar și când strada nu e perfectă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce facem când strada nu e sigură!', s: { obiecte: [], card: { titlu: '⭐ Strada nesigură', randuri: ['Fără trecere: caut cea mai apropiată', 'Zebră ștearsă: mă asigur de două ori', 'Semafor stins: mă opresc, mă uit, trec cu grijă', 'Polițistul: îl ascult pe el', 'Ceva stricat: spun unui adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Când ceva lipsește sau e stricat, suntem și mai atenți, trecem cu un adult și anunțăm un adult.' });
  return [
    e('Nu vezi nicio trecere de pietoni. Ce faci?', 'caut cea mai apropiată', ['traversez oriunde', 'fug peste stradă']),
    e('Pe o zebră ștearsă, șoferii o văd...', 'mai greu', ['mai bine', 'la fel de bine']),
    e('Pe o trecere ștearsă, tu...', 'te asiguri de două ori', ['alergi', 'te oprești în mijloc']),
    e('Semaforul e stins. Tu...', 'te oprești și te uiți atent', ['treci fără să te uiți', 'te joci pe trecere']),
    e('Semaforul e stricat și e acolo un polițist. Asculți de...', 'polițist', ['semafor', 'nimeni']),
    e('Ai văzut un semafor stricat. Spui...', 'unui adult', ['nimănui', 'doar pisicii']),
    e('Dacă nu știi pe unde să treci, ...', 'întrebi un adult', ['ghicești', 'treci oriunde']),
    e('Unde nu traversăm niciodată?', 'în curbă', ['pe trecerea de pietoni', 'la semafor, pe verde']),
    e('Lipsește un indicator. Ce faci?', 'mă uit și mai cu grijă', ['mă grăbesc', 'nu mă mai uit']),
  ];
}
