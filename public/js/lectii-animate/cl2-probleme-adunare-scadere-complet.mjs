// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Probleme cu adunări și scăderi până la 1000, pe larg:
// părțile unei probleme (enunțul cu datele, întrebarea), planul de rezolvare, cuvintele-cheie, suma și diferența,
// comparația „cu cât mai mult / mai puțin”, probleme cu două și trei operații, proba prin operația inversă,
// capcanele („mai mult decât” care cere scădere, așezarea cifrelor, oprirea la jumătatea drumului, răspunsul fără nume),
// o problemă din viața clasei. Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-probleme-adunare-scadere-complet', baza: 'cl2-probleme-adunare-scadere', titlu: 'Probleme cu adunări și scăderi', icon: '🧩', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-probleme-adunare-scadere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const VERDE = '#bbf7d0', ROSU = '#fecaca', GALBEN = '#fde68a', ALBASTRU = '#bfdbfe';
// o problemă scrisă pe cartonașe: datele (galben) și întrebarea (albastru)
const ENUNT = coloanaCuv([
  ['e0', 'Pe un raft sunt 125 de cărți.'],
  ['e1', 'Se mai aduc 40 de cărți.'],
  ['e2', 'Câte cărți sunt acum pe raft?'],
], 70, { m: 28 }, 95).map((o, i) => ({ ...o, bg: i < 2 ? GALBEN : ALBASTRU, l: i < 2 ? 'ce știm' : 'întrebarea' }));
// planul de rezolvare, pas cu pas
const PLAN = coloanaCuv([
  ['p0', 'Citim cu atenție problema.'],
  ['p1', 'Ce știm? Ce aflăm?'],
  ['p2', 'Rezolvăm, pas cu pas.'],
  ['p3', 'Facem proba și scriem răspunsul.'],
], 60, { m: 28, bg: ALBASTRU }, 85);
// cuvintele-cheie: în stânga adunăm, în dreapta scădem
const ADUN = coloanaCuv([['a0', 'în total'], ['a1', 'împreună'], ['a2', 'se mai adaugă'], ['a3', 'cu 50 mai mult']], 60, { bg: VERDE, m: 26 }, 62, 165);
const SCAD = coloanaCuv([['s0', 'rămân'], ['s1', 'se iau, se vând'], ['s2', 'cu 50 mai puțin'], ['s3', 'cu cât mai mult?']], 60, { bg: ROSU, m: 26 }, 62, 459);
const TITLU_A = { k: 'ta', w: '+ adunăm', m: 30, c: '#86efac', x: 165, y: 320 };
const TITLU_S = { k: 'ts', w: '− scădem', m: 30, c: '#fca5a5', x: 459, y: 320 };
// povestea unei probleme, pe cartonașe, de la stânga la dreapta
const poveste = (lista, lum = []) => lista.map(([e, w, bg], i, a) => ({ k: `pv${i}`, w: `${e} ${w}`, box: true, bg, m: 28, x: Math.round((624 * (i + 1)) / (a.length + 1)), y: 80, lumina: lum.includes(i) }));
const EXCURSIE = [['💰', '450 de lei', GALBEN], ['➕', '280 de lei', VERDE], ['🚌', '− 600 de lei', ROSU]];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm pe larg probleme cu adunări și scăderi, cu numere până la o mie. Învățăm și un plan care ne ajută la orice problemă.' },
  { c: 'C', poza: 'gandeste', t: 'Și un exercițiu are numere. Prin ce e diferită o problemă?' },
  { c: 'B', poza: 'arata', t: 'O problemă spune o mică întâmplare cu numere. Are două părți. Enunțul ne spune ce știm, adică datele. Întrebarea ne spune ce trebuie să aflăm.', s: { obiecte: ENUNT, creta: [] } },
  { c: 'B', q: { text: 'Câte date are problema de pe tablă?', rostit: 'Datele sunt numerele pe care le știm. Câte date are problema de pe tablă?', var: [2, 3, 1], corect: 2, bine: 'Corect! Datele sunt o sută douăzeci și cinci de cărți și patruzeci de cărți. Întrebarea ne cere câte cărți sunt acum.', rau: 'Datele sunt numerele cunoscute: o sută douăzeci și cinci și patruzeci. Sunt două date. Ultima propoziție este întrebarea.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice problemă o rezolvăm după un plan. Citim cu atenție. Căutăm ce știm și ce aflăm. Rezolvăm pas cu pas. La sfârșit facem proba și scriem răspunsul.', s: { obiecte: PLAN, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unele cuvinte ne arată operația. În total, împreună, se mai adaugă, cu atât mai mult: adunăm. Rezultatul adunării se numește sumă sau total.', s: { obiecte: [...ADUN, TITLU_A], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La o școală învață două sute patruzeci și cinci de fete și două sute treizeci și șase de băieți. Câți elevi sunt în total?', s: { obiecte: [{ k: 'fete', e: '👧', l: '245 de fete', m: 70, x: 190, y: 90 }, { k: 'baieti', e: '👦', l: '236 de băieți', m: 70, x: 434, y: 90 }], creta: ['245 + 236 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '245 + 236 = ?', rostit: 'În total înseamnă că adunăm. Două sute patruzeci și cinci plus două sute treizeci și șase. Cât fac?', var: [481, 471, 581], corect: 481, bine: 'Bravo! Cinci plus șase fac unsprezece: scriem unu și ținem minte o zece. Patru plus trei plus unu fac opt zeci. Două sute plus două sute fac patru sute. În total sunt patru sute optzeci și unu de elevi.', rau: 'Cinci plus șase fac unsprezece: scriem unu și ținem minte o zece. La zeci: patru plus trei plus unu fac opt. La sute: patru. Suma este patru sute optzeci și unu.' } },
  { c: 'B', poza: 'arata', t: 'Alte cuvinte ne arată că scădem: rămân, se iau, se vând, cu atât mai puțin. Rezultatul scăderii se numește diferență sau rest.', s: { obiecte: [...SCAD, TITLU_S], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un brutar a copt trei sute cincizeci de covrigi. Până la prânz a vândut o sută optzeci. Câți covrigi i-au rămas?', s: { obiecte: [{ k: 'covrigi', e: '🥨', l: 'a copt 350, a vândut 180', m: 80, x: 312, y: 90 }], creta: ['350 − 180 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '350 − 180 = ?', rostit: 'Au rămas, deci scădem. Trei sute cincizeci minus o sută optzeci. Cât fac?', var: [170, 230, 530], corect: 170, bine: 'Corect! Trei sute cincizeci minus o sută fac două sute cincizeci. Apoi minus optzeci fac o sută șaptezeci de covrigi.', rau: 'Scădem pe bucăți: trei sute cincizeci minus o sută fac două sute cincizeci, apoi minus optzeci fac o sută șaptezeci. Diferența este o sută șaptezeci.' } },
  { c: 'B', poza: 'arata', t: 'Când comparăm două numere, întrebăm cu cât e unul mai mare sau mai mic. Atunci scădem: din numărul mare, pe cel mic. Pe raftul de sus sunt două sute zece cărți, iar pe cel de jos o sută șaizeci.', s: { obiecte: [{ k: 'sus', e: '📚', l: 'sus: 210 cărți', m: 70, x: 190, y: 90 }, { k: 'jos', e: '📚', l: 'jos: 160 de cărți', m: 70, x: 434, y: 90 }], creta: ['210 − 160 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: 'Cu câte cărți sunt mai puține jos?', rostit: 'Cu câte cărți sunt mai puține pe raftul de jos?', var: [50, 370, 150], corect: 50, bine: 'Bravo! Două sute zece minus o sută șaizeci egal cincizeci. Jos sunt cu cincizeci mai puține, iar sus, cu cincizeci mai multe.', rau: 'Comparăm, deci scădem: două sute zece minus o sută șaizeci egal cincizeci. Și la cu cât mai multe, și la cu cât mai puține, răspunsul este cincizeci.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o problemă cu două operații. Într-o livadă sunt două sute treizeci de meri. Peri sunt cu nouăzeci mai puțini. Câți pomi sunt în livadă în total?', s: { obiecte: [{ k: 'meri', e: '🍎', l: '230 de meri', m: 70, x: 190, y: 80 }, { k: 'peri', e: '🍐', l: 'peri: cu 90 mai puțini', m: 70, x: 434, y: 80 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Facem planul. Întrebarea cere toți pomii, dar nu știm câți peri sunt. Deci întâi aflăm perii, apoi totalul. Tu calculezi, eu scriu.', s: { creta: ['1. Câți peri sunt?', '2. Câți pomi sunt în total?'], cretaY: 190 } },
  { c: 'C', poza: 'gandeste', t: 'Cu nouăzeci mai puțini, deci scad. Două sute treizeci minus nouăzeci egal o sută patruzeci. Răspunsul este o sută patruzeci de pomi!', s: { creta: ['1. Câți peri sunt?', '230 − 90 = 140', '2. Câți pomi sunt în total?'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Perii i-ai calculat corect, dar te-ai oprit la jumătatea drumului! Întrebarea cere toți pomii: și merii, și perii. Mai facem un pas.' },
  { c: 'B', q: { text: '230 + 140 = ?', rostit: 'Al doilea pas: două sute treizeci de meri plus o sută patruzeci de peri. Câți pomi sunt în total?', var: [370, 140, 360], corect: 370, bine: 'Bravo! Două sute treizeci plus o sută patruzeci egal trei sute șaptezeci de pomi.', rau: 'Adunăm merii și perii: două sute plus o sută fac trei sute, treizeci plus patruzeci fac șaptezeci. Trei sute șaptezeci de pomi.' } },
  { c: 'B', poza: 'bucuros', t: 'Acum facem proba, cu operația inversă. Adunarea o verificăm prin scădere: trei sute șaptezeci minus două sute treizeci trebuie să dea perii, o sută patruzeci. Iese! Răspuns: în livadă sunt trei sute șaptezeci de pomi.', s: { obiecte: [], creta: ['230 − 90 = 140', '230 + 140 = 370', 'Proba: 370 − 230 = 140', '!R: 370 de pomi'], cretaY: 90 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvintele mai mult nu înseamnă mereu că adunăm. Citim toată propoziția! Ana are o sută cincizeci de timbre, cu patruzeci mai multe decât Dan. Câte timbre are Dan?', s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana: 150 de timbre', m: 70, x: 190, y: 90 }, { k: 'dan', e: '👦', l: 'Dan: ?', m: 70, x: 434, y: 90 }], creta: ['Ana are cu 40 mai multe decât Dan.'], cretaY: 250 } },
  { c: 'B', q: { text: 'Câte timbre are Dan?', rostit: 'Ana are mai multe timbre, deci Dan are mai puține. Câte timbre are Dan?', var: [110, 190, 40], corect: 110, bine: 'Exact! Dacă Ana are cu patruzeci mai multe, Dan are cu patruzeci mai puține. O sută cincizeci minus patruzeci egal o sută zece.', rau: 'Ana are mai multe, deci Dan are mai puține. Scădem: o sută cincizeci minus patruzeci egal o sută zece timbre.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: așezarea numerelor. Unitățile le adunăm cu unități, zecile cu zeci. Trei sute cinci plus patruzeci și doi: patruzeci și doi nu are sute!', s: { obiecte: [], creta: ['305 + 42 = ?', 'unități: 5 + 2 = 7', 'zeci: 0 + 4 = 4', 'sute: 3', '!305 + 42 = 347'], cretaY: 50 } },
  { c: 'B', q: { text: '468 − 25 = ?', rostit: 'Patru sute șaizeci și opt minus douăzeci și cinci. Atenție la unități și la zeci! Cât fac?', var: [443, 218, 453], corect: 443, bine: 'Perfect! Opt minus cinci fac trei, șase minus doi fac patru, iar sutele rămân patru. Patru sute patruzeci și trei.', rau: 'Douăzeci și cinci are două zeci și cinci unități. Opt minus cinci fac trei, șase minus doi fac patru, sutele rămân patru: patru sute patruzeci și trei.' }, s: { creta: ['468 − 25 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: răspunsul fără nume. Nu scriem doar un număr, ci și ce am aflat. Apoi verificăm dacă are sens: covrigii rămași nu pot fi mai mulți decât cei copți!', s: { creta: ['R: 370 de pomi', 'R: 110 timbre', 'R: 170 de covrigi'], cretaY: 120 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din viața clasei. Clasa noastră are patru sute cincizeci de lei pentru o excursie. Părinții mai dau două sute optzeci de lei. Autocarul costă șase sute de lei. Câți lei rămân pentru înghețată?', s: { obiecte: poveste(EXCURSIE), creta: [] } },
  { c: 'B', q: { text: '450 + 280 − 600 = ?', rostit: 'Întâi aflăm câți lei are clasa în total, apoi scădem prețul autocarului. Câți lei rămân?', var: [130, 730, 170], corect: 130, bine: 'Bravo! Patru sute cincizeci plus două sute optzeci egal șapte sute treizeci de lei. Șapte sute treizeci minus șase sute egal o sută treizeci de lei pentru înghețată.', rau: 'Primul pas: patru sute cincizeci plus două sute optzeci egal șapte sute treizeci. Al doilea pas: șapte sute treizeci minus șase sute egal o sută treizeci de lei.' }, s: { obiecte: poveste(EXCURSIE, [0, 1, 2]), creta: ['450 + 280 = ?', '… − 600 = ?'], cretaY: 190 } },
  { c: 'B', poza: 'bucuros', t: 'Facem și proba: o sută treizeci de lei rămași plus șase sute de lei dați pe autocar fac șapte sute treizeci, adică toți banii. Răspuns: rămân o sută treizeci de lei.', s: { creta: ['450 + 280 = 730', '730 − 600 = 130', 'Proba: 130 + 600 = 730', '!R: 130 de lei'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Citesc cu atenție, fac planul, calculez pas cu pas, fac proba și scriu răspunsul.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum rezolvăm o problemă cu adunări și scăderi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Probleme cu adunări și scăderi', randuri: ['Problema are enunț, cu datele, și întrebare.', 'În total, împreună, cu atât mai mult: adunăm.', 'Rămân, cu atât mai puțin, cu cât mai mult: scădem.', 'Pas cu pas: aflăm întâi ce lipsește, apoi ce se cere.', 'Proba: adunarea o verificăm prin scădere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută cuvintele-cheie. În total, împreună, cu atât mai mult: adunăm. Rămân, cu atât mai puțin, cu cât mai mult: scădem.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ai 300 de lei și cheltui 120. Câți lei îți rămân?', 'Ai trei sute de lei și cheltui o sută douăzeci. Câți lei îți rămân?', 180, [420, 220]),
    b('🐑 O turmă are 256 de oi. Se mai nasc 32 de miei. Câte animale sunt acum?', 'O turmă are două sute cincizeci și șase de oi. Se mai nasc treizeci și doi de miei. Câte animale sunt acum în turmă?', 288, [224, 258]),
    b('Cum se numește rezultatul adunării?', null, 'suma', ['diferența', 'produsul'], 'Rezultatul adunării se numește sumă sau total. Rezultatul scăderii se numește diferență.'),
    // mediu
    e('Pe un raft sunt 340 de cărți, pe altul 190. Cu câte sunt mai multe pe primul?', 'Pe un raft sunt trei sute patruzeci de cărți, iar pe altul o sută nouăzeci. Cu câte cărți sunt mai multe pe primul raft?', 150, [530, 250], 'Când comparăm două numere, scădem: din cel mare, pe cel mic.'),
    e('🚆 În tren sunt 320 de călători. Coboară 150, apoi urcă 210. Câți sunt acum?', 'Într-un tren sunt trei sute douăzeci de călători. La o gară coboară o sută cincizeci, apoi urcă două sute zece. Câți călători sunt acum în tren?', 380, [260, 680], 'Mergi pas cu pas: întâi scazi cei care coboară, apoi aduni cei care urcă.'),
    e('Mihai are 180 de bile, cu 50 mai multe decât Radu. Câte bile are Radu?', 'Mihai are o sută optzeci de bile, cu cincizeci mai multe decât Radu. Câte bile are Radu?', 130, [230, 50], 'Mihai are mai multe, deci Radu are mai puține. Atenție: aici scădem!'),
    // de gândire
    e('🍞 Un magazin avea 500 de pâini. A vândut 230 dimineața și 190 seara. Câte pâini au rămas?', 'Un magazin avea cinci sute de pâini. A vândut două sute treizeci dimineața și o sută nouăzeci seara. Câte pâini au rămas?', 80, [270, 420], 'Scade pe rând pâinile vândute dimineața, apoi pe cele vândute seara.'),
    e('Care este proba pentru 615 − 240 = 375?', 'Care este proba pentru scăderea: șase sute cincisprezece minus două sute patruzeci egal trei sute șaptezeci și cinci?', '375 + 240 = 615', ['615 + 240 = 855', '375 − 240 = 135'], 'Scăderea o verificăm prin adunare: diferența plus ce am scăzut trebuie să dea numărul de la început.'),
  ];
}
