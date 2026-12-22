// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Semaforul de la trecerea de pietoni – omulețul roșu
// și verde, verdele care clipește, butonul; simulare „Ce faci dacă semaforul este defect?”. Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-semaforul', titlu: 'Semaforul de la trecerea de pietoni', icon: '🚦', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-semaforul-pietoni'] };
export const CAPITOLE = ['Pornim', 'Culorile', 'Verdele clipește', 'Semaforul defect', 'Regula'];

const PIETONI = [
  { k: 'rosu', box: true, w: '🧍', bg: '#c62828', c: '#fff', l: 'stai', x: 200, y: 100, m: 60 },
  { k: 'verde', box: true, w: '🚶', bg: '#2e7d32', c: '#fff', l: 'treci', x: 200, y: 240, m: 60 },
  { k: 'om', e: '🧒', x: 430, y: 170, m: 110 },
];
const STINS = [
  { k: 'rosu', box: true, w: '🧍', bg: '#424242', c: '#757575', l: 'stins', x: 200, y: 100, m: 60 },
  { k: 'verde', box: true, w: '🚶', bg: '#424242', c: '#757575', l: 'stins', x: 200, y: 240, m: 60 },
  { k: 'om', e: '🧒', x: 430, y: 170, m: 110 },
];
const ASIGURARE = [{ k: 'ochi', e: '👀', x: 312, y: 120, m: 90 }, { k: 's1', w: '1. stânga', box: true, m: 24, x: 156, y: 260 }, { k: 's2', w: '2. dreapta', box: true, m: 24, x: 312, y: 260 }, { k: 's3', w: '3. iar stânga', box: true, m: 24, x: 468, y: 260 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi îți arăt cum vorbesc semafoarele cu pietonii.' },
  { c: 'C', poza: 'gandeste', t: 'Semaforul are trei culori: roșu, galben și verde, nu?', s: { obiecte: [{ k: 'sm', e: '🚦', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Acela este semaforul pentru mașini. Pentru pietoni este un semafor mai mic, cu numai două culori, roșu și verde. Pe el este desenat un omuleț.', s: { obiecte: [{ k: 'sm', e: '🚦', l: 'pentru mașini', x: 470, y: 170, m: 130 }, { ...PIETONI[0], x: 160 }, { ...PIETONI[1], x: 160 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când se aprinde omulețul roșu, care stă pe loc, pietonii stau pe trotuar și așteaptă.', s: { obiecte: cu(PIETONI, 'rosu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când se aprinde omulețul verde, care merge, putem traversa. Dar mai întâi ne uităm dacă mașinile au oprit.', s: { obiecte: cu(PIETONI, 'verde', { lumina: true }) } },
  { c: 'B', q: { text: 'Omulețul roșu este aprins. Ce faci?', var: ['stau pe trotuar și aștept', 'traversez repede', 'alerg pe trecere'], corect: 'stau pe trotuar și aștept', bine: 'Bravo! La roșu așteptăm pe trotuar.', rau: 'Omulețul roșu ne spune să stăm. Așteptăm pe trotuar până se face verde.' }, s: { obiecte: cu(PIETONI, 'rosu', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'La unele semafoare am văzut un buton.', s: { obiecte: [{ k: 'buton', e: '🔘', x: 260, y: 170, m: 90 }, { k: 'deget', e: '👆', x: 380, y: 200, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Da! La unele treceri apeși butonul și aștepți. După puțin timp, se aprinde verdele pentru pietoni.' },
  { c: 'B', q: { text: 'Omulețul verde s-a aprins. Ce faci întâi?', var: ['mă uit dacă mașinile au oprit', 'alerg fără să mă uit', 'mă uit în telefon'], corect: 'mă uit dacă mașinile au oprit', bine: 'Corect! Chiar și la verde, ne asigurăm că mașinile au oprit.', rau: 'Verdele ne dă voie să trecem, dar întâi ne asigurăm că mașinile au oprit.' }, s: { obiecte: cu(PIETONI, 'verde', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, omulețul verde începe să clipească. Asta înseamnă că verdele se termină curând.', s: { obiecte: cu(PIETONI, 'verde', { cls: 'pulseaza' }) } },
  { c: 'B', poza: 'arata', t: 'Dacă ești încă pe trotuar, nu mai pornești și aștepți următorul verde. Dacă ești deja pe trecere, mergi mai departe, liniștit, până pe trotuar.' },
  { c: 'B', q: { text: 'Omulețul verde clipește, iar tu ești încă pe trotuar. Ce faci?', var: ['aștept următorul verde', 'fug să prind verdele', 'pornesc repede'], corect: 'aștept următorul verde', bine: 'Perfect! Nu pornim pe verdele care clipește.', rau: 'Verdele care clipește se termină curând. Rămânem pe trotuar și așteptăm următorul verde.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă semaforul e stricat? Dacă nu se aprinde nimic?', s: { obiecte: STINS } },
  { c: 'B', poza: 'arata', t: 'Se poate întâmpla. Semaforul poate fi stins sau, la mașini, poate clipi doar galbenul. Atunci semaforul nu ne mai ajută cu culorile.' },
  { c: 'B', poza: 'arata', t: 'Ne oprim pe trotuar, la marginea trecerii, și ne uităm cu mare atenție: la stânga, la dreapta și iar la stânga.', s: { obiecte: ASIGURARE } },
  { c: 'B', poza: 'arata', t: 'Traversăm pe zebră doar când nu vine nicio mașină sau când mașinile au oprit de tot. Cel mai bine, traversăm de mână cu un adult.', s: { obiecte: [{ k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 170, m: 50 }, { k: 'om', e: '👩‍👧', x: 312, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă la intersecție este un polițist care dirijează circulația, ascultăm de semnele lui. Semnele polițistului sunt mai importante decât semaforul.', s: { obiecte: [{ k: 'pol', e: '👮', x: 312, y: 170, m: 130 }] } },
  { c: 'B', q: { text: 'Semaforul pentru pietoni este stins. Ce faci?', var: ['mă opresc, mă uit și trec cu grijă', 'trec repede, fără să mă uit', 'mă joc pe trecere'], corect: 'mă opresc, mă uit și trec cu grijă', bine: 'Bravo! Când semaforul nu merge, ne asigurăm de mai multe ori și trecem cu grijă.', rau: 'Fără semafor trebuie să fim și mai atenți. Ne oprim, ne uităm stânga, dreapta, stânga și trecem cu grijă.' }, s: { obiecte: STINS } },
  { c: 'B', poza: 'arata', t: 'Dacă vezi un semafor stricat, spune-i unui adult. El poate anunța poliția sau primăria, ca semaforul să fie reparat.' },
  { c: 'B', poza: 'arata', t: 'Activitate: jucați în clasă jocul „Semaforul”. Un copil ridică un cartonaș roșu sau verde. La roșu, toți stau. La verde, toți merg pe loc. Când nu e niciun cartonaș, toți se opresc și se uită: stânga, dreapta, stânga!', s: { obiecte: [{ k: 'cr', e: '🟥', l: 'stăm', x: 200, y: 170, m: 100 }, { k: 'cv', e: '🟩', l: 'mergem pe loc', x: 424, y: 170, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce îți spune semaforul!', s: { obiecte: [], card: { titlu: '⭐ Semaforul pietonului', randuri: ['Omulețul roșu – stau pe trotuar', 'Omulețul verde – trec, după ce mă asigur', 'Verdele clipește – nu mai pornesc', 'Semafor stins – mă opresc, mă uit, trec cu grijă', 'Polițistul – îl ascult întâi pe el'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Roșu: stai. Verde: treci, după ce te asiguri. Verdele clipește: aștepți. Semafor stins: te oprești, te uiți și treci cu grijă.' });
  return [
    e('Omulețul roșu înseamnă...', 'stai', ['treci', 'alergi']),
    e('Omulețul verde înseamnă...', 'poți trece, cu grijă', ['stai', 'alergi']),
    e('Semaforul pentru pietoni are...', 'două culori', ['trei culori', 'cinci culori']),
    e('Verdele clipește și ești pe trotuar. Ce faci?', 'aștept', ['fug', 'pornesc']),
    e('Ești deja pe trecere și verdele clipește. Ce faci?', 'merg liniștit până pe trotuar', ['mă întorc în fugă', 'mă opresc în mijloc']),
    e('Semaforul este stins. Cum traversezi?', 'mă uit atent și trec cu grijă', ['trec fără să mă uit', 'nu mai traversez niciodată']),
    e('Pe cine asculți întâi: polițistul sau semaforul?', 'polițistul', ['semaforul', 'pe nimeni']),
    e('Ai văzut un semafor stricat. Cui spui?', 'unui adult', ['nimănui', 'unui câine']),
    e('La verde, înainte să pășești, ...', 'te uiți dacă mașinile au oprit', ['închizi ochii', 'te uiți în telefon']),
  ];
}
