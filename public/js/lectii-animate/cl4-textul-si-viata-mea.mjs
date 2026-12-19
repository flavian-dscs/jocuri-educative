// Limba și literatura română, clasa a IV-a: textul și viața mea – asociem un element din text (o întâmplare, un
// sentiment, un personaj, un loc) cu o experiență proprie („Asta îmi amintește de…”); comparăm: asemănări („Ca și
// personajul…”) și deosebiri („Spre deosebire de el…”); legătura bună ne ajută să înțelegem textul, cea slabă nu;
// alegem noi ce amintiri povestim. Merge mai departe de cl3-daca-as-fi-personajul (ce simt când citesc).
// Texte originale: „Bicicleta Irinei” și „Banca din spate”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-textul-si-viata-mea', titlu: 'Textul și viața mea: legături cu experiențele proprii', icon: '🔗', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-textul-si-viata-mea'] };
export const CAPITOLE = ['Pornim', 'Găsim legătura', 'Asemănări și deosebiri', 'Legătura ne ajută', 'Regula'];

const DEF = [
  { k: 'carte', e: '📖', x: 190, y: 110, m: 80 },
  { k: 'leg', e: '🔗', x: 312, y: 110, m: 60 },
  { k: 'eu', e: '🧒', x: 434, y: 110, m: 80 },
  { k: 'd1', w: 'Experiența proprie: ce am trăit chiar eu.', box: true, bg: '#fde68a', m: 22, x: 312, y: 240 },
  { k: 'd2', w: 'Legătura: textul îmi amintește de ea.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 310 },
];
const TEXT = [
  { k: 'titlu', w: 'Bicicleta Irinei', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Irina voia să meargă pe bicicletă fără roți ajutătoare.'],
    ['r1', 'La prima încercare, s-a clătinat și a căzut în iarbă.'],
    ['r2', 'Și-a șters genunchiul, a strâns din dinți și a urcat din nou.'],
    ['r3', 'Tata ținea șaua și alerga lângă ea, pe aleea din parc.'],
    ['r4', 'Deodată, Irina a privit înapoi: tata rămăsese departe, zâmbind.'],
    ['r5', 'Mergea singură! A râs atât de tare, că s-au speriat porumbeii.'],
  ], 85, { m: 17 }, 54),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const FORMULA = [
  { k: 'f1', w: 'În text…', l: 'elementul din text', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 80 },
  { k: 'f2', w: 'Asta îmi amintește de…', l: 'amintirea mea, pe scurt', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 200 },
  { k: 'f3', e: '🚲 ➜ 🏊', x: 312, y: 320, m: 56 },
];
const ELEMENTE = [
  { k: 'el1', e: '🎬', l: 'o întâmplare', x: 100, y: 120, m: 70 },
  { k: 'el2', e: '💛', l: 'un sentiment', x: 240, y: 120, m: 70 },
  { k: 'el3', e: '🧑', l: 'un personaj', x: 384, y: 120, m: 70 },
  { k: 'el4', e: '🏞️', l: 'un loc', x: 524, y: 120, m: 70 },
  { k: 'eltxt', w: 'Fiecare cititor leagă alt element.', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 },
];
const COMPAR = [
  { k: 'cm1', w: 'Ca și Irina, eu…', l: 'asemănarea', box: true, bg: '#bbf7d0', m: 26, x: 160, y: 110 },
  { k: 'cm2', w: 'Spre deosebire de Irina, eu…', l: 'deosebirea', box: true, bg: '#fecdd3', m: 22, x: 440, y: 110 },
  { k: 'cm3', w: 'am căzut și am încercat din nou', box: true, m: 17, x: 160, y: 250 },
  { k: 'cm4', w: 'am învățat să înot, cu mama', box: true, m: 17, x: 440, y: 250 },
];
const BANCA = [
  { k: 'titlu', w: 'Banca din spate', x: 312, y: 50, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['b0', 'Matei se mutase de curând într-un oraș nou.'],
    ['b1', 'În prima zi, stătea singur în ultima bancă'],
    ['b2', 'și număra minutele până la pauză.'],
  ], 130, { m: 18 }, 60),
  { k: 'bem', e: '🎒', x: 312, y: 340, m: 60 },
];
const BUNA = [
  { k: 'g1', w: 'Legătura bună: mă ajută să înțeleg personajul.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 110 },
  { k: 'g1b', w: 'Și eu mi-am dorit ceva greu și n-am renunțat.', m: 18, x: 312, y: 165 },
  { k: 'g2', w: 'Legătura slabă: nu mă ajută cu nimic.', box: true, bg: '#fecdd3', m: 20, x: 312, y: 255 },
  { k: 'g2b', w: 'Și eu am o bicicletă roșie.', m: 18, x: 312, y: 310 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi legăm ce citim de viața noastră. Vei vedea că un text se înțelege mai bine când găsești în el ceva trăit și de tine.' },
  { c: 'C', poza: 'gandeste', t: 'Viața mea? Dar eu nu sunt personaj într-o carte!' },
  { c: 'B', poza: 'arata', t: 'Nu ești, dar ai trăit deja multe. Experiența proprie este ceea ce ai trăit chiar tu. Când un text îți amintește de o experiență proprie, faci o legătură între text și viața ta.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Ascultă un text scris de mine, Bicicleta Irinei. Irina voia să meargă pe bicicletă fără roți ajutătoare. La prima încercare, s-a clătinat și a căzut în iarbă. Și-a șters genunchiul, a strâns din dinți și a urcat din nou.', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Tata ținea șaua și alerga lângă ea, pe aleea din parc. Deodată, Irina a privit înapoi: tata rămăsese departe, zâmbind. Mergea singură! A râs atât de tare, că s-au speriat porumbeii.', s: { obiecte: lumina(['r3', 'r4', 'r5']) } },
  { c: 'C', poza: 'bucuros', t: 'Știu cum e! Și eu am căzut de multe ori până am reușit ceva.' },

  // Găsim legătura
  { cap: 1, c: 'B', poza: 'arata', t: 'Tocmai ai făcut o legătură! O spunem așa: pornim de la ce scrie în text și adăugăm Asta îmi amintește de. Apoi povestim pe scurt amintirea noastră.', s: { obiecte: FORMULA } },
  { c: 'C', poza: 'gandeste', t: 'În text, Irina cade și urcă din nou. Asta îmi amintește de vara în care am învățat să înot. Am înghițit apă, dar am încercat iar.' },
  { c: 'B', q: { text: 'Care propoziție face o legătură cu viața ta?', rostit: null, var: ['Și eu am căzut când am învățat.', 'Irina merge prin parc.', 'Textul are șase rânduri.'], corect: 'Și eu am căzut când am învățat.', bine: 'Bravo! Aici cititorul vorbește despre ce a trăit el și leagă asta de căzătura Irinei.', rau: 'Celelalte propoziții spun doar ce scrie în text. Legătura aduce ceva din viața ta: și eu am căzut când am învățat.' }, s: { obiecte: lumina(['r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Legătura pornește mereu de la un element din text. Poate fi o întâmplare, un sentiment, un personaj sau un loc. Fiecare cititor leagă alt element, pentru că fiecare a trăit altceva.', s: { obiecte: ELEMENTE } },
  { c: 'B', q: { text: 'Ana spune: Și eu am râs așa când am urcat prima dată pe un munte. De ce element din text s-a legat?', rostit: null, var: ['de bucuria Irinei', 'de bicicletă', 'de porumbei'], corect: 'de bucuria Irinei', bine: 'Corect! Ana a legat un sentiment: bucuria de a reuși ceva greu. Pe munte sau pe bicicletă, bucuria e aceeași.', rau: 'Ana nu vorbește despre biciclete sau porumbei. Ea leagă râsul Irinei, adică bucuria de a reuși, de bucuria ei de pe munte.' }, s: { obiecte: lumina('r5') } },

  // Asemănări și deosebiri
  { cap: 2, c: 'B', poza: 'arata', t: 'Experiența ta nu e niciodată identică cu a personajului. De aceea comparăm. Spunem ce e la fel, cu Ca și Irina. Spunem ce e diferit, cu Spre deosebire de Irina.', s: { obiecte: COMPAR } },
  { c: 'C', poza: 'gandeste', t: 'Ca și Irina, am căzut și am încercat din nou. Spre deosebire de ea, eu am învățat să înot, cu mama, nu pe bicicletă cu tata.' },
  { c: 'B', q: { text: 'Mara a învățat singură să meargă pe role, fără ajutorul nimănui. Ce e diferit față de Irina?', rostit: null, var: ['Irina a avut ajutorul tatălui', 'amândouă au învățat ceva greu', 'amândouă s-au bucurat'], corect: 'Irina a avut ajutorul tatălui', bine: 'Bravo! Aceasta e o deosebire. Celelalte două sunt asemănări: și Mara, și Irina au învățat ceva greu și s-au bucurat.', rau: 'O deosebire arată ce e diferit. Mara a învățat fără ajutor, iar pe Irina a ajutat-o tata.' }, s: { obiecte: lumina('r3') } },

  // Legătura ne ajută
  { cap: 3, c: 'B', poza: 'arata', t: 'De ce facem legături? Pentru că ne ajută să înțelegem personajul. Cine a căzut și s-a ridicat știe cât curaj îți trebuie. De aceea înțelege de ce Irina a strâns din dinți.', s: { obiecte: lumina('r2') } },
  { c: 'B', poza: 'arata', t: 'Încă un exemplu, din alt text, Banca din spate. Matei se mutase de curând într-un oraș nou. În prima zi, stătea singur în ultima bancă și număra minutele până la pauză.', s: { obiecte: BANCA } },
  { c: 'B', q: { text: 'Ioana s-a mutat și ea anul trecut la altă școală. Ce poate înțelege mai bine decât alți cititori?', rostit: null, var: ['cât de singur se simte Matei', 'cum arată orașul nou', 'câte minute are pauza'], corect: 'cât de singur se simte Matei', bine: 'Corect! Ioana a trăit același lucru, așa că simte mai bine singurătatea lui Matei și înțelege de ce numără minutele.', rau: 'Experiența Ioanei o ajută să înțeleagă sentimentul lui Matei: cât de singur se simte într-o școală nouă.' } },
  { c: 'B', poza: 'arata', t: 'O legătură bună rămâne aproape de text și te ajută să-l înțelegi. Dacă spui doar că și tu ai o bicicletă roșie, legătura e slabă: nu afli nimic nou despre Irina.', s: { obiecte: BUNA } },
  { c: 'B', q: { text: 'Care legătură te ajută mai mult să înțelegi povestea Irinei?', rostit: null, var: ['Și eu am vrut tare ceva greu.', 'Și eu am fost într-un parc.', 'Și eu am văzut porumbei.'], corect: 'Și eu am vrut tare ceva greu.', bine: 'Bravo! Această legătură te duce la ce simte Irina: dorința de a reuși și curajul de a încerca din nou.', rau: 'Parcul și porumbeii sunt doar amănunte. Legătura bună atinge dorința și curajul Irinei: și eu am vrut tare ceva greu.' } },
  { c: 'B', poza: 'arata', t: 'Și ceva important: tu alegi ce povestești. Unele amintiri sunt doar ale tale. Le poți păstra în gând, iar legătura te ajută la fel de bine să înțelegi textul.' },
  { c: 'C', poza: 'bucuros', t: 'Atunci aleg amintirile pe care îmi place să le spun.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum legăm textul de viața noastră.', s: { obiecte: [], card: { titlu: '⭐ Textul și viața mea', randuri: ['Experiența proprie: ce am trăit eu.', 'Spun: Asta îmi amintește de…', 'Compar: ca și personajul, spre deosebire de el.', 'Legătura bună mă ajută să înțeleg textul.', 'Aleg eu ce amintiri povestesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legăm un element din text de ceva trăit chiar de noi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o experiență proprie?', null, 'ceva trăit chiar de mine', ['o carte nouă', 'un cuvânt greu']),
    e('Cu ce cuvinte pornim o legătură cu viața noastră?', null, 'Asta îmi amintește de', ['A fost odată', 'Sfârșit'], 'După aceste cuvinte, spunem pe scurt amintirea noastră.'),
    e('În text, Sara se teme de prima zi în tabără. Care este o legătură cu viața ta?', null, 'M-am temut și eu de ceva nou.', ['Tabăra e la munte.', 'Sara are un rucsac.'], 'Legătura aduce ceva trăit de tine.'),
    e('Ce cuvinte arată o deosebire față de personaj?', null, 'spre deosebire de el', ['ca și el', 'la fel ca el'], 'Deosebirea arată ce e diferit.'),
    e('De ce facem legături între text și viața noastră?', null, 'ca să înțelegem textul', ['ca să schimbăm textul', 'ca să citim mai repede'], 'Legătura bună ne ajută să înțelegem personajul.'),
    e('Nu vrei să povestești o amintire. Ce poți face?', null, 'o păstrezi pentru tine', ['trebuie s-o spui', 'renunți la lectură'], 'Tu alegi ce amintiri povestești.'),
  ];
}
