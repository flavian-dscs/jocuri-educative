// Limba și literatura română, clasa a IV-a (varianta Completă): datele destinatarului, pe larg – adresa ca o hartă
// (poșta o citește de jos în sus: cod și localitate, stradă, nume); termenii: expeditor, destinatar, adresă poștală,
// cod poștal; fața plicului (Expeditor: sus în stânga, Destinatar: jos în dreapta, timbrul sus în dreapta), datele
// expeditorului pe spatele plicului, ștampila poștei; adresa la bloc (bl., sc., et., ap.), la sat (comuna),
// în București (sectorul), în altă țară (numele țării pe ultimul rând, cu majuscule); exersăm: plicul pentru bunic
// și cartea poștală (de obicei fără expeditor); capcane: Pentru bunica în loc de nume, locurile inversate, codul cu
// cifre lipsă, datele personale date oricui; aplicăm: formularul digital (căsuțe, câmpuri obligatorii cu steluță),
// căsuța Către de la email și proba înainte de trimitere. Varianta De bază: cl4-cartea-postala-plicul.
// Toate numele și adresele sunt inventate. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-cartea-postala-plicul-complet', baza: 'cl4-cartea-postala-plicul', titlu: 'Cartea poștală și plicul: datele destinatarului', icon: '✉️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-cartea-postala-plicul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lum = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const st = (k, w, y, extra = {}) => ({ k, w, box: true, m: 15, x: 150, y, bg: '#f1f5f9', ...extra });
const dr = (k, w, y, extra = {}) => ({ k, w, box: true, m: 15, x: 445, y, bg: '#f1f5f9', ...extra });
const START = rand([['s1', '✉️', 'plicul'], ['s2', '📮', 'cartea poștală'], ['s3', '💻', 'formularul']], 170, { m: 90 });
const DRUM = coloanaCuv([
  ['r1', '1. 📍 codul poștal și localitatea: în ce oraș?'],
  ['r2', '2. 🏘️ strada, numărul, blocul: la ce casă?'],
  ['r3', '3. 🚪 numele și prenumele: cui îi dăm?'],
], 110, { m: 20, bg: '#e0f2fe' }, 90);
const TERMENI = coloanaCuv([
  ['t1', 'expeditorul: cel care trimite'],
  ['t2', 'destinatarul: cel care primește'],
  ['t3', 'adresa poștală: unde primește cineva scrisori'],
  ['t4', 'codul poștal: 6 cifre pentru zona exactă'],
], 70, { m: 21, bg: '#fde68a' }, 80);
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
const STAMPILA = [
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 30, x: 312, y: 120 },
  { k: 'stp', e: '⭕', x: 400, y: 145, m: 80 },
  { k: 'stw', w: 'ștampila: data și locul plecării', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 },
];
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
const VEDERE = [
  { k: 'vh1', w: 'mesajul', m: 16, c: '#fde68a', x: 150, y: 22 },
  { k: 'vh2', w: 'adresa', m: 16, c: '#fde68a', x: 445, y: 22 },
  st('v1', 'Mangalia, 9 iulie', 70),
  st('v2', 'Dragă bunicule,', 110),
  st('v3', 'Am văzut răsăritul', 150),
  st('v4', 'de pe plajă. Te pup!', 185),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 550, y: 70 },
  dr('d1', 'Petre Stoica', 175),
  dr('d2', 'str. Morii nr. 9', 210),
  dr('d3', 'sat Livezi, comuna Poienița, jud. Argeș', 245),
  dr('d4', 'Cod poștal 234567', 280),
];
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum scriem datele destinatarului: pe plic, pe cartea poștală și într-un formular de pe calculator. Ele sunt ca o hartă pentru poștă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ca o hartă? Adică adresa îi arată drumul?' },
  { c: 'B', poza: 'arata', t: 'Întocmai! Poșta citește adresa de jos în sus. Întâi codul poștal și localitatea, ca să știe în ce oraș o trimite. Acolo, poștașul citește strada și numărul. La ușă, numele îi spune cui o dă.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. Expeditorul trimite, destinatarul primește. Adresa poștală este locul unde cineva primește scrisori. Codul poștal are șase cifre și arată zona exactă.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Mihai îi trimite o scrisoare verișoarei lui, Carla. Cine este destinatarul?', rostit: null, var: ['Carla', 'Mihai', 'poștașul'], corect: 'Carla', bine: 'Bravo! Carla primește scrisoarea, deci ea este destinatarul. Mihai, care trimite, este expeditorul.', rau: 'Destinatarul este cel care primește. Scrisoarea ajunge la Carla, deci Carla este destinatarul.' }, s: { obiecte: lum(TERMENI, 't2') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată fața plicului trimis de Mihai. Timbrul stă sus, în dreapta. Expeditorul, sus, în stânga. Destinatarul, jos, în dreapta. Observă cuvintele Expeditor și Destinatar, scrise înaintea datelor.', s: { obiecte: lum(PLIC, ['e0', 'd0', 'tim']) } },
  { c: 'B', poza: 'arata', t: 'Unii scriu datele expeditorului pe spatele plicului, pe clapa care se lipește. Și așa e bine. Important e să existe: dacă scrisoarea nu poate fi dată, poșta o întoarce expeditorului.', s: { obiecte: SPATE } },
  { c: 'B', poza: 'arata', t: 'Pe timbru, poșta pune o ștampilă cu data și locul de unde a plecat scrisoarea. Ștampila arată că timbrul a fost folosit, așa că nu mai poate fi lipit pe altă scrisoare.', s: { obiecte: STAMPILA } },
  { c: 'B', poza: 'arata', t: 'Acum adresa destinatarului, rând cu rând. Carla stă la bloc, deci adresa are mai multe informații: strada și numărul, apoi blocul, scara, etajul și apartamentul. Toate, prescurtate, pe același rând.', s: { obiecte: lum(ADR, 'a2') } },
  { c: 'B', q: { text: 'Ce înseamnă prescurtarea „et.” din adresa Carlei?', rostit: 'Ce înseamnă prescurtarea e, t, cu punct, din adresa Carlei?', var: ['etajul', 'eticheta', 'echipa'], corect: 'etajul', bine: 'Corect! Carla stă la etajul patru. Așa poștașul știe până unde urcă.', rau: 'În adresă, această prescurtare înseamnă etajul. Carla stă la etajul patru.' }, s: { obiecte: lum(ADR, 'a5') } },
  { c: 'B', poza: 'arata', t: 'Dacă destinatarul locuiește la sat, scriem și comuna de care ține satul. Numele satului singur nu ajunge: în țară sunt multe sate cu același nume, în județe diferite.', s: { obiecte: lum(SAT, 'b3') } },
  { c: 'B', poza: 'arata', t: 'București nu ține de un județ: el este împărțit în șase sectoare. Acolo scriem București și sectorul. Iar când scriem în altă țară, adăugăm pe ultimul rând numele țării, cu litere mari.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Bunicul locuiește într-un sat. Ce trebuie să scriem în plus în adresă?', rostit: null, var: ['comuna', 'sectorul', 'etajul'], corect: 'comuna', bine: 'Bravo! Satul ține de o comună. Scriem satul, comuna și județul.', rau: 'Sectorul e pentru București, iar etajul pentru bloc. La sat scriem și comuna de care ține satul.' }, s: { obiecte: SAT } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum completezi tu un plic. Îi trimiți bunicului, Petre Stoica, o scrisoare de ziua lui. El locuiește pe strada Morii, numărul nouă, în satul Livezi, comuna Poienița, județul Argeș. Adresa este inventată.', s: { obiecte: PLIC2 } },
  { c: 'C', poza: 'gandeste', t: 'Jos, în dreapta. Pe primul rând: Petre Stoica. Pe al doilea: strada Morii, numărul nouă.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Continuă cu satul, comuna și județul, iar la sfârșit codul poștal. Dacă nu știi codul, îl cauți împreună cu un părinte, pe site-ul poștei.', s: { obiecte: lum(PLIC2B, ['d1', 'd2', 'd3', 'd4']) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: dacă nu știu codul, nu îl inventez, ci îl caut.' },
  { c: 'B', q: { text: 'Ce scrii sus, în stânga, pe plicul pentru bunic?', rostit: null, var: ['datele tale', 'datele bunicului', 'urarea de ziua lui'], corect: 'datele tale', bine: 'Corect! Tu ești expeditorul. Dacă scrisoarea nu ajunge, se întoarce la tine.', rau: 'Datele bunicului stau jos, în dreapta, iar urarea e în scrisoare. Sus, în stânga, scrii datele tale: ești expeditorul.' }, s: { obiecte: lum(PLIC2B, ['e0', 'e1', 'e2']) } },
  { c: 'B', poza: 'arata', t: 'Din vacanță, îi trimiți bunicului și o carte poștală. Adresa o scrii la fel, în aceeași ordine, în jumătatea din dreapta, sub timbru. Pe cartea poștală, de obicei, nu scriem adresa expeditorului.', s: { obiecte: VEDERE } },
  { c: 'B', q: { text: 'Ce are de obicei plicul și nu are cartea poștală?', rostit: null, var: ['datele expeditorului', 'timbrul', 'adresa destinatarului'], corect: 'datele expeditorului', bine: 'Bravo! Amândouă au timbru și adresa destinatarului. Datele expeditorului apar, de obicei, doar pe plic.', rau: 'Timbrul și adresa destinatarului sunt pe amândouă. Datele expeditorului apar, de obicei, doar pe plic.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scriem doar Pentru bunica. Poștașul nu știe cine este bunica ta! La destinatar scriem mereu numele și prenumele întregi.', s: { obiecte: BUNICA } },
  { c: 'B', q: { text: 'Care rând e corect pe plic, la destinatar?', rostit: null, var: ['Maria Ionescu', 'Pentru mătușa', 'Mătușei mele dragi'], corect: 'Maria Ionescu', bine: 'Corect! Numele și prenumele îi spun poștașului exact cui îi dă scrisoarea.', rau: 'Pentru mătușa nu îi spune nimic poștașului. Scriem numele și prenumele: Maria Ionescu.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: inversăm locurile. Dacă destinatarul ajunge sus, în stânga, iar expeditorul jos, în dreapta, poșta se încurcă. Scrisoarea poate ajunge chiar înapoi la noi.', s: { obiecte: INVERS } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: codul poștal greșit sau incomplet. Numără cifrele: trebuie să fie exact șase. O singură cifră schimbată poate trimite scrisoarea în alt oraș.', s: { obiecte: COD } },
  { c: 'B', q: { text: 'Care cod poștal are numărul corect de cifre?', rostit: null, var: ['123456', '12345', '1234'], corect: '123456', bine: 'Bravo! Are șase cifre. Celelalte au cifre lipsă și poșta nu le poate folosi.', rau: 'Numără cifrele. Codul poștal corect are exact șase cifre.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: datele personale date oricui. Numele întreg, adresa și telefonul le scrii pe plicurile tale și în formularele alese de părinți. Nu în jocuri, nu în concursuri necunoscute, nu unor străini.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'Un mesaj spune: Ai câștigat un premiu! Scrie-ne adresa ta. Ce faci?', rostit: null, var: ['arăt mesajul unui părinte', 'scriu adresa repede', 'trimit și telefonul'], corect: 'arăt mesajul unui părinte', bine: 'Corect! Un premiu care îți cere adresa poate fi o păcăleală. Un adult din familie verifică.', rau: 'Nu scrii nimic. Îi arăți mesajul unui părinte: datele personale nu se dau oricui.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum lucrăm în format digital. Împreună cu mama, îi trimiți bunicului o felicitare printr-un site. Formularul are căsuțe separate. Cele cu steluță sunt obligatorii: fără ele, nu poți trimite.', s: { obiecte: FORM } },
  { c: 'B', q: { text: 'Căsuța Județul are o steluță. Ce înseamnă?', rostit: null, var: ['trebuie completată', 'poate rămâne goală', 'e completată greșit'], corect: 'trebuie completată', bine: 'Bravo! Steluța arată un câmp obligatoriu. Fără județ, felicitarea nu poate pleca.', rau: 'Steluța arată un câmp obligatoriu: căsuța trebuie completată.' }, s: { obiecte: lum(FORM, ['c7', 'cs']) } },
  { c: 'B', poza: 'arata', t: 'La email, datele destinatarului înseamnă adresa lui de email, scrisă în căsuța Către. O literă greșită, și mesajul nu ajunge sau ajunge la altcineva. Despre email vom învăța mai multe într-o lecție viitoare.', s: { obiecte: EMAIL } },
  { c: 'B', poza: 'arata', t: 'Înainte de Trimite, facem proba. Citim fiecare căsuță cu voce tare, o comparăm cu adresa scrisă de bunic și numărăm cifrele codului poștal. Abia apoi trimitem.', s: { obiecte: PROBA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem datele destinatarului.', s: { obiecte: [], card: { titlu: '⭐ Datele destinatarului', randuri: ['Destinatarul jos în dreapta, expeditorul sus în stânga, timbrul sus în dreapta.', 'Numele întreg; strada, numărul, blocul; localitatea, județul; codul poștal.', 'La sat scriem comuna, în București sectorul, în altă țară numele țării.', 'Pe calculator: fiecare informație în căsuța ei, apoi facem proba.', 'Datele personale le dăm doar unde ne spun părinții.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Destinatarul jos în dreapta, expeditorul sus în stânga, timbrul sus în dreapta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Unde scriem datele destinatarului pe plic?', null, 'jos, în dreapta', ['sus, în stânga', 'pe timbru']),
    b('Cum se numește cel care trimite scrisoarea?', null, 'expeditorul', ['destinatarul', 'poștașul'], 'Expeditorul trimite, destinatarul primește.'),
    b('Câte cifre are codul poștal?', null, 6, [5, 7], 'Codul poștal are șase cifre.'),
    // mediu
    e('Ce înseamnă „sc.” într-o adresă?', 'Ce înseamnă prescurtarea s, c, cu punct, într-o adresă?', 'scara', ['strada', 'școala'], 'Un bloc poate avea mai multe intrări, numite scări.'),
    e('Destinatarul locuiește într-un sat. Ce adăugăm la adresă?', null, 'comuna', ['sectorul', 'numele țării'], 'Satul ține de o comună.'),
    e('Trimiți o scrisoare în Italia. Ce scrii pe ultimul rând?', null, 'numele țării', ['numele tău', 'data trimiterii'], 'Numele țării, cu litere mari, arată că scrisoarea pleacă peste graniță.'),
    // de gândire
    e('Pe plic scrie doar Pentru bunica, apoi adresa. Ce trebuie schimbat?', null, 'scriem numele întreg', ['scriem mai mare', 'adăugăm o floare'], 'Poștașul nu știe cine este bunica ta.'),
    e('Un concurs necunoscut de pe internet îți cere adresa și telefonul. Ce faci?', null, 'întreb un părinte', ['le scriu imediat', 'le trimit și colegilor'], 'Datele personale nu se dau oricui.'),
  ];
}
