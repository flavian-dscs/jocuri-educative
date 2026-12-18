// Comunicare în limba română, clasa a II-a: Textul – titlul (și un titlu potrivit), autorul (sub titlu sau la
// sfârșitul textului), alineatele (fiecare, o parte a întâmplării; pauza mai lungă la citire) și așezarea în
// pagină: povestea pe rânduri pline, poezia pe versuri și strofe, ilustrația. Text original: „Barca de hârtie”,
// de Mara Ionescu (autoare inventată). Continuă lecția din clasa I (cl1-titlu-autor-alineat). Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-textul-asezare', titlu: 'Textul: titlu, autor, alineate și așezarea în pagină', icon: '⛵', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-titlu-autor-alineate'] };
export const CAPITOLE = ['Pornim', 'Titlul și autorul', 'Alineatele', 'Așezarea în pagină', 'Regula'];

// fiecare alineat are două rânduri (tabla nu desparte singură rândurile lungi)
const ALINEATE = [
  ['După ploaie, Luca a făcut o barcă din hârtie.', 'A pus-o pe apa din șanț.'],
  ['Barca a plutit repede, printre frunze și pietre.', 'Luca a alergat după ea.'],
  ['La colțul străzii, barca s-a oprit într-o baltă.', 'Luca a zâmbit: era cea mai bună corabie!'],
];
// textul pe pagină: titlul sus, alineatele, iar numele autorului jos, în dreapta
const TEXT = [
  { k: 'titlu', w: 'Barca de hârtie', x: 312, y: 40, m: 30, c: '#fde68a' },
  ...ALINEATE.flatMap(([r1, r2], i) => [
    { k: `a${i}`, w: r1, box: true, m: 16, x: 312, y: 100 + i * 90 },
    { k: `a${i}b`, w: r2, box: true, m: 16, x: 312, y: 135 + i * 90 },
  ]),
  { k: 'autor', w: 'Mara Ionescu', x: 500, y: 378, m: 20, c: '#e2e8f0' },
];
const AL = (i) => [`a${i}`, `a${i}b`];
// două pagini desenate cu linii: povestea (rânduri pline, alineate) și poezia (versuri scurte, două strofe)
const L = '▬▬▬▬▬▬▬▬▬';
const POVESTE = [
  { k: 'pt', w: 'Povestea', x: 160, y: 40, m: 24, c: '#fde68a' },
  ...[0, 1, 2].flatMap((i) => [
    { k: `pv${i}a`, w: L.slice(1), x: 172, y: 100 + i * 95, m: 16, c: '#e2e8f0' },
    { k: `pv${i}b`, w: L, x: 160, y: 130 + i * 95, m: 16, c: '#e2e8f0' },
  ]),
];
const POEZIA = [
  { k: 'zt', w: 'Poezia', x: 464, y: 40, m: 24, c: '#fde68a' },
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ k: `pz${i}`, w: '▬▬▬▬', x: 464, y: 95 + i * 30 + (i > 3 ? 30 : 0), m: 16, c: '#e2e8f0' })),
];
const PAGINI = [...POVESTE, { k: 'cotor', w: '│', x: 312, y: 200, m: 200, c: '#94a3b8' }, ...POEZIA];
const VERSURI = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `pz${i}`);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja ce sunt titlul, autorul și alineatul. Azi vedem cum este așezat un text în pagină și cum ne ajută asta să citim.' },
  { c: 'B', poza: 'arata', t: 'Ascultă textul Barca de hârtie. După ploaie, Luca a făcut o barcă din hârtie. A pus-o pe apa din șanț. Barca a plutit repede, printre frunze și pietre. Luca a alergat după ea. La colțul străzii, barca s-a oprit într-o baltă. Luca a zâmbit: era cea mai bună corabie!', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Și eu vreau să fac o barcă de hârtie!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Titlul stă sus, la mijloc. Dar unde e autorul? De data asta, numele lui nu e sub titlu, ci jos, în dreapta, la sfârșitul textului.', s: { obiecte: cu(TEXT, ['titlu', 'autor'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a scris textul?', rostit: null, var: ['Mara Ionescu', 'Luca', 'Bipo'], corect: 'Mara Ionescu', bine: 'Bravo! Numele autoarei e la sfârșit: Mara Ionescu. Luca este personajul.', rau: 'Luca este personajul. Textul l-a scris Mara Ionescu, al cărei nume e jos, în dreapta.' } },
  { c: 'B', poza: 'arata', t: 'Titlul ne spune despre ce este textul. Un titlu bun e scurt și se potrivește cu întâmplarea.', s: { obiecte: cu(TEXT, 'titlu', { lumina: true }) } },
  { c: 'B', q: { text: 'Care ar fi alt titlu potrivit pentru text?', rostit: null, var: ['Corabia lui Luca', 'Iarna la munte', 'Pisica Miți'], corect: 'Corabia lui Luca', bine: 'Corect! Textul este despre barca lui Luca, care pentru el era o corabie.', rau: 'Textul vorbește despre barca lui Luca. Titlul potrivit este: Corabia lui Luca.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Textul are trei alineate. Fiecare începe pe rând nou, puțin mai la dreapta, și ne spune o altă parte a întâmplării.', s: { obiecte: cu(TEXT, [...AL(0), ...AL(1), ...AL(2)], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ne spune al treilea alineat?', rostit: null, var: ['barca se oprește', 'Luca face barca', 'începe ploaia'], corect: 'barca se oprește', bine: 'Bravo! În al treilea alineat, barca se oprește într-o baltă.', rau: 'Al treilea alineat spune: barca s-a oprit într-o baltă.' }, s: { obiecte: cu(TEXT, AL(2), { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când citim cu voce tare, la sfârșitul unui alineat facem o pauză mai lungă. Așa, cine ne ascultă înțelege că urmează ceva nou.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu toate textele se așază la fel. Povestea este scrisă pe rânduri pline, cu alineate. Poezia este scrisă pe rânduri scurte, numite versuri, grupate în strofe.', s: { obiecte: PAGINI } },
  { c: 'B', q: { text: 'Cum recunoaștem o poezie după așezarea în pagină?', rostit: null, var: ['are versuri scurte', 'are rânduri pline', 'are un titlu'], corect: 'are versuri scurte', bine: 'Bravo! Poezia are rânduri scurte, versuri, grupate în strofe.', rau: 'Și povestea, și poezia au titlu. Dar doar poezia are versuri scurte, grupate în strofe.' }, s: { obiecte: cu(PAGINI, VERSURI, { lumina: true, c: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Pe pagină mai găsim ilustrația, adică desenul care ne arată ceva din text. Uneori, sub text sunt și întrebări sau exerciții.', s: { obiecte: [{ k: 'il', e: '🌧️⛵', x: 312, y: 110, m: 90 }, { k: 'ill', w: 'ilustrația', box: true, m: 26, x: 312, y: 220 }, { k: 'intr', w: 'Întrebări: 1. … 2. …', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 320 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă mă uit la pagină, pot ghici dacă e poveste sau poezie!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Așezarea în pagină ne dă primul indiciu, chiar înainte să citim.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum este așezat un text în pagină.', s: { obiecte: [], card: { titlu: '⭐ Textul în pagină', randuri: ['Titlul: sus, la mijloc. Autorul: sub titlu sau la sfârșit.', 'Alineatul: rând nou, mai la dreapta, o parte nouă.', 'Povestea: rânduri pline. Poezia: versuri și strofe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te la textul Barca de hârtie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde mai poate fi scris numele autorului, în afară de sub titlu?', null, 'la sfârșitul textului', ['în mijlocul textului', 'în ilustrație']),
    e('Cum începe un alineat nou?', null, 'pe rând nou', ['la sfârșitul rândului', 'cu un desen'], 'Alineatul începe pe rând nou, puțin mai la dreapta.'),
    e('Cum se numesc rândurile scurte ale unei poezii?', null, 'versuri', ['alineate', 'capitole'], 'Poezia are versuri, grupate în strofe.'),
    e('Ana plantează o lalea și o udă, iar floarea crește. Ce titlu se potrivește?', null, 'Laleaua Anei', ['Zăpada', 'Mingea pierdută'], 'Titlul ne spune despre ce este textul.'),
    e('Ce ne arată ilustrația?', null, 'ceva din text', ['numele autorului', 'numărul paginii']),
    e('La sfârșitul unui alineat, când citim cu voce tare, facem…', 'La sfârșitul unui alineat, când citim cu voce tare, ce facem?', 'o pauză mai lungă', ['nicio pauză', 'un salt'], 'Pauza ne arată că urmează ceva nou.'),
  ];
}
