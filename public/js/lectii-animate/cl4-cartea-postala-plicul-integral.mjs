// Limba și literatura română, clasa a IV-a (varianta Integrală): cartea poștală și plicul, datele destinatarului –
// toată lecția, spusă concis. Ce știm deja: cartea poștală (fața cu imagine; spatele: mesajul în stânga, adresa și
// timbrul în dreapta) și părțile mesajului (localitatea și data, adresarea, conținutul, încheierea, semnătura).
// Termenii: expeditor, destinatar, adresă poștală, cod poștal; drumul scrisorii, timbrul și ștampila. Plicul: timbrul
// sus în dreapta, destinatarul jos în dreapta, expeditorul sus în stânga sau pe spate (scrisoarea se poate întoarce).
// Adresa destinatarului, rând cu rând: numele și prenumele; strada, numărul, blocul, scara, etajul, apartamentul;
// localitatea și județul (la sat și comuna; în București sectorul; în altă țară numele țării); codul poștal, șase
// cifre. Exersăm: plicul și cartea poștală pentru bunic. Formatul digital: formularul cu căsuțe și câmpuri
// obligatorii, căsuța „Către” de la email, proba înainte de „Trimite”. Capcane: „Pentru bunica”, locurile inversate,
// codul incomplet, datele personale date oricui. Programa: „Textul: carte poștală”; CS 4.2. Toate numele și adresele
// sunt inventate. Variantele De bază și Completă: cl4-cartea-postala-plicul(-complet). Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-cartea-postala-plicul-integral', baza: 'cl4-cartea-postala-plicul', titlu: 'Cartea poștală și plicul: datele destinatarului', icon: '✉️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-cartea-postala-plicul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Expeditorul și destinatarul', 'Plicul', 'Adresa destinatarului', 'Exersăm împreună', 'În format digital', 'Capcane', 'Fișa lecției'];

const lum = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const st = (k, w, y, extra = {}) => ({ k, w, box: true, m: 15, x: 150, y, bg: '#f1f5f9', ...extra });
const dr = (k, w, y, extra = {}) => ({ k, w, box: true, m: 15, x: 445, y, bg: '#f1f5f9', ...extra });
const START = rand([['s1', '✉️', 'plicul'], ['s2', '📮', 'cartea poștală'], ['s3', '💻', 'formularul']], 170, { m: 90 });
const FATA = [
  { k: 'ft', w: 'fața cărții poștale', m: 18, c: '#fde68a', x: 160, y: 40 },
  { k: 'fi', e: '🏖️', x: 160, y: 170, m: 130 },
  { k: 'sp', w: 'spatele', m: 18, c: '#fde68a', x: 464, y: 40 },
  { k: 'sm', w: 'mesajul', l: 'în stânga', box: true, bg: '#e0f2fe', m: 20, x: 400, y: 170 },
  { k: 'sa', w: 'adresa', l: 'în dreapta', box: true, bg: '#bbf7d0', m: 20, x: 540, y: 200 },
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 14, x: 560, y: 110 },
];
const VEDERE = [
  { k: 'vh1', w: 'mesajul', m: 16, c: '#fde68a', x: 150, y: 22 },
  { k: 'vh2', w: 'adresa', m: 16, c: '#fde68a', x: 445, y: 22 },
  st('v1', 'Mangalia, 9 iulie', 70),
  st('v2', 'Dragă bunicule,', 110),
  st('v3', 'Am văzut răsăritul', 150),
  st('v4', 'de pe plajă. Te pup!', 185),
  st('v5', 'Ana', 225),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 550, y: 70 },
  dr('d1', 'Petre Stoica', 175),
  dr('d2', 'str. Morii nr. 9', 210),
  dr('d3', 'sat Livezi, comuna Poienița, jud. Argeș', 245),
  dr('d4', 'Cod poștal 234567', 280),
];
const TERMENI = coloanaCuv([
  ['t1', 'expeditorul: cel care trimite'],
  ['t2', 'destinatarul: cel care primește'],
  ['t3', 'adresa poștală: unde primește cineva scrisori'],
  ['t4', 'codul poștal: 6 cifre pentru zona exactă'],
], 70, { m: 21, bg: '#fde68a' }, 80);
const DRUM = [
  ...rand([['r1', '📮', 'cutia poștală'], ['r2', '🏤', 'oficiul poștal'], ['r3', '🚚', 'sortare după cod'], ['r4', '🚶', 'poștașul']], 120, { m: 60, cls: 'ingust' }),
  { k: 'rw', w: 'codul și localitatea → strada și numărul → numele', box: true, bg: '#e0f2fe', m: 18, x: 312, y: 290 },
];
const STAMPILA = [
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 30, x: 312, y: 120 },
  { k: 'stp', e: '⭕', x: 400, y: 145, m: 80 },
  { k: 'stw', w: 'ștampila: data și locul plecării', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 },
];
const PLIC = [
  { k: 'hp', w: 'fața plicului · adrese inventate', m: 15, c: '#fde68a', x: 312, y: 20 },
  st('e0', 'Expeditor:', 55, { bg: '#e0f2fe' }),
  st('e1', 'Mihai Radu', 88),
  st('e2', 'str. Lalelelor nr. 8', 121),
  st('e3', 'Sibiu, jud. Sibiu', 154),
  st('e4', 'Cod poștal 654321', 187),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 550, y: 70 },
  dr('d0', 'Destinatar:', 215, { bg: '#e0f2fe' }),
  dr('d1', 'Carla Marin', 250),
  dr('d2', 'str. Plopilor nr. 21, bl. C3, sc. 2, et. 4, ap. 37', 285, { m: 14 }),
  dr('d3', 'Brașov, jud. Brașov', 320),
  dr('d4', 'Cod poștal 123456', 355),
];
const SPATE = [
  { k: 'hs', w: 'spatele plicului', m: 18, c: '#fde68a', x: 312, y: 30 },
  { k: 'cl', e: '✉️', x: 312, y: 130, m: 110 },
  { k: 'sp', w: 'Expeditor: Mihai Radu, str. Lalelelor nr. 8, Sibiu, jud. Sibiu, 654321', box: true, bg: '#f1f5f9', m: 15, x: 312, y: 260 },
  { k: 'sl', w: 'pe clapa care se lipește', box: true, bg: '#e0f2fe', m: 18, x: 312, y: 320 },
];
const ORDINE = coloanaCuv([
  ['o1', '1. numele și prenumele'],
  ['o2', '2. strada, numărul (blocul, scara, etajul, apartamentul)'],
  ['o3', '3. localitatea și județul'],
  ['o4', '4. codul poștal'],
], 90, { m: 19, bg: '#e0f2fe' }, 70);
const ADR = [
  { k: 'ah', w: 'la bloc', m: 18, c: '#fde68a', x: 312, y: 22 },
  { k: 'a1', w: 'Carla Marin', box: true, m: 22, x: 312, y: 70 },
  { k: 'a2', w: 'str. Plopilor nr. 21, bl. C3, sc. 2, et. 4, ap. 37', box: true, m: 20, x: 312, y: 140 },
  { k: 'a3', w: 'Brașov, jud. Brașov', box: true, m: 22, x: 312, y: 210 },
  { k: 'a4', w: 'Cod poștal 123456', box: true, m: 22, x: 312, y: 280 },
  { k: 'a5', w: 'bl. = blocul  sc. = scara  et. = etajul  ap. = apartamentul', m: 16, c: '#e0f2fe', x: 312, y: 350 },
];
const SAT = [
  { k: 'ah', w: 'la sat', m: 18, c: '#fde68a', x: 312, y: 30 },
  { k: 'b1', w: 'Petre Stoica', box: true, m: 22, x: 312, y: 85 },
  { k: 'b2', w: 'str. Morii nr. 9', box: true, m: 22, x: 312, y: 150 },
  { k: 'b3', w: 'sat Livezi, comuna Poienița, jud. Argeș', box: true, m: 22, x: 312, y: 215 },
  { k: 'b4', w: 'Cod poștal 234567', box: true, m: 22, x: 312, y: 280 },
  { k: 'b5', w: 'adresă inventată', m: 15, c: '#e0f2fe', x: 312, y: 345 },
];
const LOCURI = [
  { k: 'ah', w: 'în București', m: 18, c: '#fde68a', x: 160, y: 60 },
  { k: 'bu', w: 'București, sectorul 3', box: true, bg: '#bfdbfe', m: 20, x: 160, y: 120 },
  { k: 'ah2', w: 'în altă țară', m: 18, c: '#fde68a', x: 464, y: 60 },
  { k: 'x1', w: 'numele și prenumele', box: true, m: 16, x: 464, y: 120 },
  { k: 'x2', w: 'strada și numărul', box: true, m: 16, x: 464, y: 160 },
  { k: 'x3', w: 'orașul și codul poștal', box: true, m: 16, x: 464, y: 200 },
  { k: 'x4', w: 'ITALIA', box: true, bg: '#fde68a', m: 22, x: 464, y: 250 },
  { k: 'sbu', e: '🏙️', x: 160, y: 230, m: 90 },
  { k: 'sx', e: '🌍', x: 464, y: 330, m: 60 },
];
const PLIC2 = [
  { k: 'hp', w: 'plicul tău · adrese inventate', m: 15, c: '#fde68a', x: 312, y: 20 },
  st('e0', 'Expeditor:', 55, { bg: '#e0f2fe' }),
  st('e1', 'numele tău', 88),
  st('e2', 'adresa ta', 121),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 550, y: 70 },
  dr('d0', 'Destinatar:', 215, { bg: '#e0f2fe' }),
  dr('d1', '?', 250), dr('d2', '?', 285), dr('d3', '?', 320), dr('d4', '?', 355),
];
const PLIC2B = cu(cu(cu(cu(PLIC2, 'd1', { w: 'Petre Stoica' }), 'd2', { w: 'str. Morii nr. 9' }), 'd3', { w: 'sat Livezi, comuna Poienița, jud. Argeș' }), 'd4', { w: 'Cod poștal 234567' });
const fc = (k, w, y, x = 312) => ({ k, w, box: true, m: 17, x, y, bg: '#ffffff' });
const FORM = [
  { k: 'fh', w: '💻 Trimite o felicitare · Destinatar', m: 20, c: '#fde68a', x: 312, y: 25 },
  fc('c1', 'Nume*: Stoica', 75, 180), fc('c2', 'Prenume*: Petre', 75, 440),
  fc('c3', 'Strada*: Morii', 125, 180), fc('c4', 'Nr.*: 9', 125, 440),
  fc('c5', 'Localitatea*: Livezi', 175, 180), fc('c6', 'Comuna: Poienița', 175, 440),
  fc('c7', 'Județul*: Argeș', 225, 180), fc('c8', 'Cod poștal*: 234567', 225, 440),
  { k: 'cs', w: '* = câmp obligatoriu', m: 16, c: '#fecaca', x: 312, y: 275 },
  { k: 'cb', w: 'Trimite', box: true, bg: '#86efac', m: 22, x: 312, y: 335 },
];
const EMAIL = [
  { k: 'mh', w: '💻 Mesaj nou', m: 22, c: '#fde68a', x: 312, y: 40 },
  { k: 'm1', w: 'Către: adresa de email a destinatarului', box: true, bg: '#ffffff', m: 19, x: 312, y: 110 },
  { k: 'm2', w: 'Subiect: La mulți ani, bunicule!', box: true, bg: '#ffffff', m: 19, x: 312, y: 170 },
  { k: 'm3', w: 'o literă greșită = mesajul nu ajunge', box: true, bg: '#fecaca', m: 19, x: 312, y: 270 },
];
const PROBA = coloanaCuv([
  ['p1', '✔ citesc fiecare căsuță cu voce tare'],
  ['p2', '✔ compar cu adresa scrisă de bunic'],
  ['p3', '✔ număr cifrele codului poștal: 6'],
  ['p4', '✔ abia apoi apăs Trimite'],
], 80, { m: 21, bg: '#bbf7d0' }, 75);
const BUNICA = [
  { k: 'n1', w: 'Pentru bunica', box: true, bg: '#fecaca', m: 30, x: 312, y: 110, tai: true },
  { k: 'n2', w: 'Elena Pop', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 250 },
];
const INVERS = [
  { k: 'hp', w: 'locuri inversate', m: 16, c: '#fecaca', x: 312, y: 20 },
  st('e0', 'Destinatar: Carla Marin', 70, { bg: '#fecaca' }),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 550, y: 70 },
  dr('d0', 'Expeditor: Mihai Radu', 300, { bg: '#fecaca' }),
  { k: 'iq', e: '❓', x: 312, y: 190, m: 80 },
];
const COD = [
  { k: 'k1', w: '12345', l: '5 cifre: lipsește una', box: true, bg: '#fecaca', m: 34, x: 312, y: 110, tai: true },
  { k: 'k2', w: '123456', l: '6 cifre', box: true, bg: '#bbf7d0', m: 34, x: 312, y: 260 },
];
const SIGUR = [
  { k: 'sl', e: '🔒', x: 312, y: 90, m: 90 },
  { k: 's1', w: 'Datele personale: numele întreg, adresa, telefonul.', box: true, bg: '#fde68a', m: 19, x: 312, y: 210 },
  { k: 's2', w: 'Nu în jocuri, nu în concursuri necunoscute, nu unor străini.', box: true, bg: '#fecaca', m: 17, x: 312, y: 275 },
  { k: 's3', w: 'Doar unde ne spun părinții, împreună cu ei.', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 340 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre cartea poștală și plic: cum scriem corect datele destinatarului, pe hârtie și pe calculator.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie scrise atât de corect? Poștașul nu se descurcă?' },
  { c: 'B', poza: 'arata', t: 'Poștașul nu te cunoaște pe tine și nici pe cel care primește. Se ghidează doar după ce ai scris. O singură greșeală, și scrisoarea ajunge la altcineva sau se pierde.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Cartea poștală are pe față o imagine. Spatele e împărțit în două: în stânga scriem mesajul, iar în dreapta lipim timbrul și scriem adresa.', s: { obiecte: FATA } },
  { c: 'B', poza: 'arata', t: 'Mesajul e scurt și are părțile lui: localitatea și data, formula de adresare, câteva rânduri despre ce ai văzut, încheierea și semnătura.', s: { obiecte: lum(VEDERE, ['v1', 'v2', 'v3', 'v4', 'v5']) } },
  { c: 'B', q: { text: 'În ce parte a cărții poștale scriem mesajul?', var: ['în jumătatea din stânga', 'în jumătatea din dreapta', 'pe imagine'], corect: 'în jumătatea din stânga', bine: 'Corect! Dreapta rămâne pentru timbru și adresă.', rau: 'Mesajul stă în stânga. Jumătatea din dreapta e pentru timbru și adresă.' }, s: { obiecte: lum(FATA, 'sm') } },
  { c: 'B', q: { text: 'Ce scriem primul, sus, în mesajul cărții poștale?', var: ['localitatea și data', 'semnătura', 'codul poștal'], corect: 'localitatea și data', bine: 'Bravo! Așa bunicul știe de unde și când i-ai scris.', rau: 'Mesajul începe cu localitatea și data: Mangalia, nouă iulie. Semnătura vine la sfârșit.' }, s: { obiecte: lum(VEDERE, 'v1') } },

  // Expeditorul și destinatarul
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată termenii lecției. Expeditorul trimite, destinatarul primește. Adresa poștală este locul unde cineva primește scrisori. Codul poștal are șase cifre și arată zona exactă.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Mihai îi trimite o scrisoare verișoarei lui, Carla. Cine este destinatarul?', var: ['Carla', 'Mihai', 'poștașul'], corect: 'Carla', bine: 'Bravo! Carla primește, deci ea este destinatarul. Mihai este expeditorul.', rau: 'Destinatarul este cel care primește. Scrisoarea ajunge la Carla, deci Carla este destinatarul.' }, s: { obiecte: lum(TERMENI, 't2') } },
  { c: 'B', poza: 'arata', t: 'Drumul scrisorii: o punem în cutia poștală sau o ducem la oficiul poștal. Acolo, scrisorile sunt sortate după codul poștal și localitate. Apoi poștașul caută strada și numărul, iar numele îi spune cui o dă.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Timbrul arată că am plătit drumul scrisorii. La poștă, pe timbru se pune o ștampilă, cu data și locul de unde a plecat. Așa, timbrul nu mai poate fi folosit a doua oară.', s: { obiecte: STAMPILA } },
  { c: 'B', q: { text: 'Ce arată timbrul lipit pe plic?', var: ['că drumul scrisorii e plătit', 'numele destinatarului', 'ziua de naștere a expeditorului'], corect: 'că drumul scrisorii e plătit', bine: 'Corect! Fără timbru, scrisoarea nu pleacă.', rau: 'Timbrul arată că drumul scrisorii a fost plătit. Numele destinatarului se scrie în adresă.' }, s: { obiecte: STAMPILA } },

  // Plicul
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe fața plicului, fiecare informație are locul ei. Timbrul, sus în dreapta. Expeditorul, sus în stânga. Destinatarul, jos în dreapta. Înaintea datelor scriem cuvintele Expeditor și Destinatar.', s: { obiecte: lum(PLIC, ['e0', 'd0', 'tim']) } },
  { c: 'B', q: { text: 'Unde scriem pe plic datele destinatarului?', var: ['jos, în dreapta', 'sus, în stânga', 'pe timbru'], corect: 'jos, în dreapta', bine: 'Corect! Acolo caută poștașul adresa.', rau: 'Sus, în stânga, stă expeditorul. Destinatarul stă jos, în dreapta.' }, s: { obiecte: lum(PLIC, ['d0', 'd1', 'd2', 'd3', 'd4']) } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce să scriu și adresa mea? Scrisoarea nu vine la mine.' },
  { c: 'B', poza: 'arata', t: 'Dacă poștașul nu poate da scrisoarea, de exemplu pentru că adresa e greșită, ea se întoarce la expeditor. Unii scriu datele expeditorului pe spatele plicului, pe clapă. Și așa e bine.', s: { obiecte: SPATE } },
  { c: 'B', q: { text: 'De ce scriem pe plic și datele expeditorului?', var: ['ca scrisoarea să se poată întoarce', 'ca să ocupăm locul', 'ca poștașul să ne viziteze'], corect: 'ca scrisoarea să se poată întoarce', bine: 'Bravo! Dacă nu poate fi dată, scrisoarea se întoarce la tine.', rau: 'Datele expeditorului ajută scrisoarea să se întoarcă, dacă nu poate fi dată destinatarului.' } },

  // Adresa destinatarului
  { cap: 4, c: 'B', poza: 'arata', t: 'Adresa destinatarului se scrie pe rânduri, într-o ordine fixă. Unu: numele și prenumele. Doi: strada și numărul. Trei: localitatea și județul. Patru: codul poștal.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'Carla stă la bloc. De aceea, pe rândul străzii adăugăm blocul, scara, etajul și apartamentul, prescurtate, cu punct. Așa poștașul găsește ușa potrivită.', s: { obiecte: lum(ADR, ['a2', 'a5']) } },
  { c: 'B', q: { text: 'Ce înseamnă prescurtarea „et.” din adresa Carlei?', rostit: 'Ce înseamnă prescurtarea e, t, cu punct, din adresa Carlei?', var: ['etajul', 'eticheta', 'echipa'], corect: 'etajul', bine: 'Corect! Carla stă la etajul patru.', rau: 'În adresă, această prescurtare înseamnă etajul. Carla stă la etajul patru.' }, s: { obiecte: lum(ADR, 'a5') } },
  { c: 'B', q: { text: 'Ce scriem pe primul rând al adresei?', var: ['numele și prenumele', 'codul poștal', 'județul'], corect: 'numele și prenumele', bine: 'Bravo! Primul rând spune cui îi dăm scrisoarea.', rau: 'Primul rând este numele și prenumele destinatarului. Codul poștal vine la sfârșit.' }, s: { obiecte: lum(ADR, 'a1') } },
  { c: 'B', poza: 'arata', t: 'Dacă destinatarul locuiește la sat, scriem și comuna de care ține satul. Numele satului singur nu ajunge: pot fi mai multe sate cu același nume.', s: { obiecte: lum(SAT, 'b3') } },
  { c: 'B', poza: 'arata', t: 'Bucureștiul nu ține de un județ: el are șase sectoare. Acolo scriem București și sectorul. Iar când scriem în altă țară, adăugăm pe ultimul rând numele țării, cu litere mari.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Bunicul locuiește într-un sat. Ce trebuie să scriem în plus în adresă?', var: ['comuna', 'sectorul', 'etajul'], corect: 'comuna', bine: 'Bravo! Scriem satul, comuna și județul.', rau: 'Sectorul e pentru București, iar etajul pentru bloc. La sat scriem și comuna.' }, s: { obiecte: SAT } },
  { c: 'B', q: { text: 'Trimiți o scrisoare în Italia. Ce scrii pe ultimul rând?', var: ['ITALIA', 'numele tău', 'data de azi'], corect: 'ITALIA', bine: 'Corect! Numele țării, cu litere mari, arată că scrisoarea pleacă peste graniță.', rau: 'Pe ultimul rând scriem numele țării, cu litere mari: ITALIA.' }, s: { obiecte: lum(LOCURI, 'x4') } },
  { c: 'B', poza: 'arata', t: 'Codul poștal are exact șase cifre. Dacă nu-l știi, nu-l inventezi: îl cauți împreună cu un părinte, pe site-ul poștei, după stradă și localitate.', s: { obiecte: lum(ADR, 'a4') } },

  // Exersăm împreună
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum completezi tu un plic. Îi trimiți bunicului, Petre Stoica, o scrisoare de ziua lui. El locuiește pe strada Morii, numărul nouă, în satul Livezi, comuna Poienița, județul Argeș.', s: { obiecte: PLIC2 } },
  { c: 'C', poza: 'gandeste', t: 'Jos, în dreapta. Pe primul rând: Petre Stoica. Pe al doilea: strada Morii, numărul nouă.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Continuă cu satul, comuna și județul, iar la sfârșit codul poștal.', s: { obiecte: lum(PLIC2B, ['d1', 'd2', 'd3', 'd4']) } },
  { c: 'B', q: { text: 'Ce scrii sus, în stânga, pe plicul pentru bunic?', var: ['datele tale', 'datele bunicului', 'urarea de ziua lui'], corect: 'datele tale', bine: 'Corect! Tu ești expeditorul.', rau: 'Datele bunicului stau jos, în dreapta, iar urarea e în scrisoare. Sus, în stânga, scrii datele tale.' }, s: { obiecte: lum(PLIC2B, ['e0', 'e1', 'e2']) } },
  { c: 'B', poza: 'arata', t: 'Din vacanță, îi trimiți bunicului și o carte poștală. Adresa o scrii la fel, în aceeași ordine, în jumătatea din dreapta, sub timbru. Pe cartea poștală, de obicei, nu scriem adresa expeditorului.', s: { obiecte: lum(VEDERE, ['d1', 'd2', 'd3', 'd4']) } },
  { c: 'B', q: { text: 'Ce are de obicei plicul și nu are cartea poștală?', var: ['datele expeditorului', 'timbrul', 'adresa destinatarului'], corect: 'datele expeditorului', bine: 'Bravo! Timbrul și adresa destinatarului sunt pe amândouă.', rau: 'Timbrul și adresa destinatarului sunt pe amândouă. Datele expeditorului apar, de obicei, doar pe plic.' } },

  // În format digital
  { cap: 6, c: 'B', poza: 'arata', t: 'Uneori trimitem o felicitare de pe calculator, împreună cu părinții. Completăm un formular cu căsuțe separate. Cele cu steluță sunt obligatorii: fără ele, nu poți trimite.', s: { obiecte: FORM } },
  { c: 'B', q: { text: 'În căsuța Prenume, ce scrii pentru bunicul Petre Stoica?', var: ['Petre', 'Stoica', 'Petre Stoica'], corect: 'Petre', bine: 'Corect! Prenumele este Petre, iar Stoica merge în căsuța Nume.', rau: 'Stoica este numele de familie. Prenumele este Petre.' }, s: { obiecte: lum(FORM, ['c1', 'c2']) } },
  { c: 'B', q: { text: 'Căsuța Județul are o steluță. Ce înseamnă?', var: ['trebuie completată', 'poate rămâne goală', 'e completată greșit'], corect: 'trebuie completată', bine: 'Bravo! Steluța arată un câmp obligatoriu.', rau: 'Steluța arată un câmp obligatoriu: căsuța trebuie completată.' }, s: { obiecte: lum(FORM, ['c7', 'cs']) } },
  { c: 'B', poza: 'arata', t: 'La email, datele destinatarului înseamnă adresa lui de email, scrisă în căsuța Către. În căsuța Subiect scriem pe scurt despre ce e mesajul. O literă greșită, și mesajul nu ajunge.', s: { obiecte: EMAIL } },
  { c: 'B', poza: 'arata', t: 'Înainte de Trimite, facem proba. Citim fiecare căsuță cu voce tare, o comparăm cu adresa scrisă de bunic și numărăm cifrele codului poștal. Abia apoi trimitem.', s: { obiecte: PROBA } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: scriem doar Pentru bunica. Poștașul nu știe cine este bunica ta! La destinatar scriem mereu numele și prenumele întregi.', s: { obiecte: BUNICA } },
  { c: 'B', q: { text: 'Care rând e corect pe plic, la destinatar?', var: ['Maria Ionescu', 'Pentru mătușa', 'Mătușei mele dragi'], corect: 'Maria Ionescu', bine: 'Corect! Numele și prenumele îi spun poștașului cui îi dă scrisoarea.', rau: 'Pentru mătușa nu îi spune nimic poștașului. Scriem numele și prenumele: Maria Ionescu.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: inversăm locurile. Dacă destinatarul ajunge sus, în stânga, iar expeditorul jos, în dreapta, poșta se încurcă. Scrisoarea poate ajunge chiar înapoi la noi.', s: { obiecte: INVERS } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: codul poștal greșit sau incomplet. Numără cifrele: trebuie să fie exact șase. O singură cifră schimbată poate trimite scrisoarea în alt oraș.', s: { obiecte: COD } },
  { c: 'B', q: { text: 'Care cod poștal are numărul corect de cifre?', var: ['123456', '12345', '1234'], corect: '123456', bine: 'Bravo! Are șase cifre.', rau: 'Numără cifrele. Codul poștal corect are exact șase cifre.' }, s: { obiecte: COD } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: datele personale date oricui. Numele întreg, adresa și telefonul le scrii pe plicurile tale și în formularele alese de părinți. Nu în jocuri, nu în concursuri necunoscute, nu unor străini.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'Un mesaj spune: Ai câștigat un premiu! Scrie-ne adresa ta. Ce faci?', var: ['arăt mesajul unui părinte', 'scriu adresa repede', 'trimit și telefonul'], corect: 'arăt mesajul unui părinte', bine: 'Corect! Un premiu care îți cere adresa poate fi o păcăleală.', rau: 'Nu scrii nimic. Îi arăți mesajul unui părinte: datele personale nu se dau oricui.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Expeditorul trimite; destinatarul primește.', 'Plicul: timbrul sus în dreapta, expeditorul sus în stânga, destinatarul jos în dreapta.', 'Cartea poștală: mesajul în stânga, adresa și timbrul în dreapta.', 'Adresa: numele și prenumele; strada, numărul, blocul; localitatea, județul; codul poștal.', 'La sat scriem comuna, în București sectorul, în altă țară numele țării.', 'Codul poștal are șase cifre; nu îl inventăm.', 'Pe calculator: fiecare informație în căsuța ei; facem proba înainte de Trimite.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['expeditorul: cel care trimite', 'destinatarul: cel care primește', 'adresa poștală: unde primește cineva scrisori', 'codul poștal: șase cifre pentru zona exactă', 'ștampila: semnul poștei pe timbru, cu data și locul', 'câmp obligatoriu: căsuța cu steluță, care trebuie completată'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Expeditorul este cel care trimite; destinatarul este cel care primește.',
    'Pe plic: timbrul sus în dreapta, datele expeditorului sus în stânga (sau pe spate), datele destinatarului jos în dreapta.',
    'Pe cartea poștală: mesajul în jumătatea din stânga; timbrul și adresa în jumătatea din dreapta.',
    'Adresa, rând cu rând: numele și prenumele; strada și numărul (bl., sc., et., ap.); localitatea și județul; codul poștal.',
    'La sat scriem și comuna; în București, sectorul; în altă țară, numele țării pe ultimul rând, cu litere mari.',
    'Codul poștal are exact 6 cifre. Dacă nu-l știm, îl căutăm cu un părinte, nu îl inventăm.',
    'În format digital, scriem fiecare informație în căsuța ei (cele cu * sunt obligatorii) și verificăm totul înainte de Trimite.',
    'Datele personale le dăm doar unde ne spun părinții, împreună cu ei.',
  ],
  cuvinte: [
    { cuvant: 'expeditor', sens: 'cel care trimite scrisoarea' },
    { cuvant: 'destinatar', sens: 'cel care primește scrisoarea' },
    { cuvant: 'adresă poștală', sens: 'locul unde cineva primește scrisori' },
    { cuvant: 'cod poștal', sens: 'șase cifre care arată poștei zona exactă' },
    { cuvant: 'ștampilă', sens: 'semnul poștei pus pe timbru, cu data și locul' },
    { cuvant: 'câmp obligatoriu', sens: 'căsuța dintr-un formular care trebuie completată (are *)' },
  ],
  intrebari: [
    { q: 'Unde scriem pe plic datele destinatarului?', r: 'jos, în dreapta' },
    { q: 'Ce scriem în adresă dacă destinatarul locuiește la sat?', r: 'satul, comuna și județul' },
    { q: 'Câte cifre are codul poștal?', r: 'șase' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Destinatarul jos în dreapta, expeditorul sus în stânga, timbrul sus în dreapta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Unde scriem datele destinatarului pe plic?', null, 'jos, în dreapta', ['sus, în stânga', 'pe timbru']),
    e('Cum se numește cel care trimite scrisoarea?', null, 'expeditorul', ['destinatarul', 'poștașul'], 'Expeditorul trimite, destinatarul primește.'),
    e('Câte cifre are codul poștal?', null, 6, [5, 7], 'Codul poștal are șase cifre.'),
    e('Unde lipim timbrul pe plic?', null, 'sus, în dreapta', ['jos, în stânga', 'pe spate'], 'Timbrul stă sus, în dreapta.'),
    // mediu
    e('Ce înseamnă „sc.” într-o adresă?', 'Ce înseamnă prescurtarea s, c, cu punct, într-o adresă?', 'scara', ['strada', 'școala'], 'Un bloc poate avea mai multe intrări, numite scări.'),
    e('Destinatarul locuiește într-un sat. Ce adăugăm la adresă?', null, 'comuna', ['sectorul', 'numele țării'], 'Satul ține de o comună.'),
    e('Trimiți o scrisoare în Italia. Ce scrii pe ultimul rând?', null, 'numele țării', ['numele tău', 'data trimiterii'], 'Numele țării, cu litere mari, arată că scrisoarea pleacă peste graniță.'),
    e('Ce scriem pe primul rând al adresei destinatarului?', null, 'numele și prenumele', ['codul poștal', 'județul'], 'Ordinea: nume, stradă, localitate, cod.'),
    e('Unde scriem mesajul pe cartea poștală?', null, 'în jumătatea din stânga', ['peste timbru', 'pe imagine'], 'Jumătatea din dreapta e pentru timbru și adresă.'),
    // de gândire
    e('Pe plic scrie doar Pentru bunica, apoi adresa. Ce trebuie schimbat?', null, 'scriem numele întreg', ['scriem mai mare', 'adăugăm o floare'], 'Poștașul nu știe cine este bunica ta.'),
    e('Un concurs necunoscut de pe internet îți cere adresa și telefonul. Ce faci?', null, 'întreb un părinte', ['le scriu imediat', 'le trimit și colegilor'], 'Datele personale nu se dau oricui.'),
    e('Într-un formular, ce înseamnă steluța de lângă o căsuță?', null, 'căsuța e obligatorie', ['căsuța e greșită', 'căsuța e ascunsă'], 'Fără câmpurile obligatorii, formularul nu pleacă.'),
    e('Nu știi codul poștal al bunicului. Ce faci?', null, 'îl caut cu un părinte', ['scriu șase cifre la întâmplare', 'îl las gol'], 'O cifră greșită poate trimite scrisoarea în alt oraș.'),
  ];
}
