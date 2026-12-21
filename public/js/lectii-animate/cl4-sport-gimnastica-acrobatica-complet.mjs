// Educație fizică, clasa a IV-a (varianta Aprofundată): gimnastică acrobatică, elemente statice. Ce știm de la clasa a
// III-a; regula de aur și asigurarea; încălzirea și echipamentul; elementul static (intrare, menținere, ieșire); baza de
// sprijin și echilibrul la cumpăna pe un picior (intrarea ca un balansoar, pe ambele picioare); mobilitatea; sfoara
// (din semisfoară, ambele picioare întinse, bazinul drept, ieșirea); podul de jos cu brațele întinse; podul de sus (din
// stând, cu profesorul, pe scara fixă la început); stând pe omoplați cu intrare și ieșire prin rulare; exersăm cu
// corecturi; capcanele; oprirea la durere sau amețeală; aplicăm: o legare, ce urmărește profesorul, ce facem acasă.
// Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-gimnastica-acrobatica-complet', baza: 'cl4-sport-gimnastica-acrobatica', titlu: 'Gimnastică acrobatică: cumpăna, sfoara, podul de jos și podul de sus, stând pe omoplați', icon: '🤸', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const ELEM = rand([['e1', '✈️', 'cumpăna'], ['e2', '🧘', 'sfoara'], ['e3', '🌉', 'podul'], ['e4', '🕯️', 'pe omoplați']], 130, { m: 80 });
const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 120, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', cls: 'ingust', x: 312, y: 120, m: 90 },
  { k: 'acasa', e: '🛏️', l: 'nu acasă, nu pe pat', cls: 'ingust', tai: true, x: 484, y: 120, m: 90 },
  et('regula', 'doar la ora de sport, după încălzire', 312, 300, '#fecdd3', 22),
];
const INCALZ = coloanaCuv([['i1', 'alergare ușoară'], ['i2', 'umerii: rotiri înainte și înapoi'], ['i3', 'spatele: aplecări și arcuiri ușoare'], ['i4', 'șoldurile și picioarele: balansări'], ['i5', 'încheieturile mâinilor, gâtul: ușor'], ['i6', 'părul prins, fără brățări sau lănțișor']], 50, { m: 20, bg: '#fef9c3' }, 58);
const FAZE = [...rand([['f1', '➡️', 'intrarea'], ['f2', '⏸️', 'menținerea'], ['f3', '⬅️', 'ieșirea']], 130, { m: 70 }), et('f4', 'element static: îl țin nemișcat', 312, 290, '#bfdbfe', 22)];
const BAZA = [
  { k: 'b1', e: '🧍', l: 'pe două picioare: bază mare', cls: 'ingust', m: 90, x: 160, y: 130 },
  { k: 'b2', e: '🦩', l: 'pe un picior: bază mică', cls: 'ingust', m: 90, x: 464, y: 130 },
  et('b3', 'greutatea deasupra tălpii de sprijin', 312, 290, '#bfdbfe', 21),
];
const CUMP = coloanaCuv([['k1', 'piciorul de sprijin: întins'], ['k2', 'trunchiul coboară, piciorul liber urcă'], ['k3', 'trunchi și picior: aceeași linie'], ['k4', 'brațele lateral, privirea pe un punct'], ['k5', 'pe un picior, apoi pe celălalt']], 60, { m: 21, bg: '#fde68a' }, 64);
const SFOARA = coloanaCuv([['s1', 'pornesc din semisfoară'], ['s2', 'ambele picioare întinse'], ['s3', 'bazinul drept, cu fața înainte'], ['s4', 'palmele pe saltea, de o parte și de alta'], ['s5', 'cobor încet, până simt întinderea']], 60, { m: 21, bg: '#fef9c3' }, 64);
const PODJ = coloanaCuv([['p1', '1. culcat, tălpile aproape de bazin'], ['p2', '2. palmele lângă urechi, degetele spre umeri'], ['p3', '3. împing deodată în palme și tălpi'], ['p4', '4. brațele întinse, umerii peste palme'], ['p5', '5. ies: bărbia în piept, cobor pe omoplați']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const PODS = coloanaCuv([['q1', '1. stând depărtat, brațele sus'], ['q2', '2. bazinul împinge ușor înainte'], ['q3', '3. arcuiesc spatele, capul pe spate'], ['q4', '4. cobor încet, palmele pe saltea'], ['q5', 'profesorul mă ține cu o mână sub spate']], 60, { m: 21, bg: '#fde68a' }, 64);
const OMO = coloanaCuv([['o1', 'intru prin rulare înapoi, din așezat'], ['o2', 'picioarele și bazinul spre tavan'], ['o3', 'palmele la spate, coatele pe saltea'], ['o4', 'capul drept, privirea la picioare'], ['o5', 'ies prin rulare înainte, în ghemuit']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const GRES = coloanaCuv([
  ['g1', '✖ arcuiri ca să cobor mai jos'], ['g2', '✖ un coleg care apasă'], ['g3', '✖ bazinul răsucit la sfoară'],
  ['g4', '✖ sprijin pe creștet la pod'], ['g5', '✖ podul de sus încercat singur'], ['g6', '✖ mă arunc înapoi, brusc'],
  ['g7', '✖ capul întors la lumânare'],
], 40, { m: 20, bg: '#fecdd3' }, 50);
const LEGARE = coloanaCuv([['n1', '1. Salut'], ['n2', '2. Cumpăna pe un picior'], ['n3', '3. Sfoara, cât pot'], ['n4', '4. Stând pe omoplați, prin rulare'], ['n5', '5. Rulare înainte, apoi podul de jos'], ['n6', '6. Salut']], 50, { m: 22, bg: '#e0f2fe' }, 58);
const CRIT = coloanaCuv([['r1', 'linia corpului'], ['r2', 'poziția nemișcată'], ['r3', 'intrarea și ieșirea controlate']], 110, { m: 24, bg: '#bbf7d0' }, 90);
const ACASA = coloanaCuv([['a1', '🦩 într-un picior, mâna pe perete'], ['a2', '🧍 spatele drept, lipit de perete'], ['a3', '🪑 întinderi ușoare, așezat'], ['a4', '🚫 podul, sfoara, lumânarea: doar la sală']], 80, { m: 22, bg: '#bfdbfe' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi lucrăm pe larg elementele acrobatice statice: cumpăna pe un picior, sfoara, podul de jos, podul de sus și stând pe omoplați. Două dintre ele sunt noi: sfoara și podul de sus.', s: { obiecte: ELEM } },
  { c: 'B', poza: 'arata', t: 'Ce știm deja? Anul trecut ai învățat cumpăna, semisfoara, podul de jos și lumânarea, adică stând pe omoplați. Azi le facem mai frumos și mai sigur.' },
  { c: 'B', poza: 'arata', t: 'Regula de aur: elementele acrobatice se fac doar la ora de sport, pe saltea, după încălzire, cu profesorul lângă noi. Profesorul ne asigură, adică ne sprijină cu mâinile în momentul greu. Acasă nu le facem singuri.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Încălzirea pregătește exact ce lucrează azi: umerii, spatele, șoldurile, picioarele și încheieturile mâinilor. Gâtul îl mișcăm ușor, fără rotiri bruște. Părul lung îl prindem, iar brățările și lănțișorul le scoatem.', s: { obiecte: INCALZ } },
  { c: 'B', q: { text: 'Ce face profesorul când ne asigură?', var: ['ne sprijină cu mâinile', 'ne cronometrează', 'ne fotografiază'], corect: 'ne sprijină cu mâinile', bine: 'Corect! Mâinile profesorului ne țin în momentul greu.', rau: 'Asigurarea înseamnă că profesorul ne sprijină cu mâinile, ca să nu ne lovim.' }, s: { obiecte: lum(SIGUR, 'prof') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Toate aceste elemente sunt statice. Au trei faze: intrarea în poziție, menținerea ei nemișcată câteva secunde și ieșirea ușoară. Opusul lor sunt elementele dinamice, ca rostogolirea.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Cumpăna pe un picior e un element de echilibru. Partea pe care stăm se numește baza de sprijin. Pe două picioare baza e mare, pe un picior e mică. Stăm în echilibru când greutatea corpului rămâne deasupra tălpii de sprijin.', s: { obiecte: BAZA } },
  { c: 'B', poza: 'arata', t: 'Intrăm în cumpănă ca un balansoar: trunchiul coboară înainte cât urcă piciorul liber înapoi, până ajung pe aceeași linie. Piciorul de sprijin e întins, brațele stau lateral, iar privirea, pe un punct fix.', s: { obiecte: lum(CUMP, ['k1', 'k2', 'k3', 'k4']) } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra o ținem nemișcat câteva secunde, numărate în gând, pe un picior și apoi pe celălalt. Ieșim tot ca un balansoar, înapoi în stând.', s: { obiecte: lum(CUMP, 'k5') } },
  { c: 'B', q: { text: 'De ce e mai greu echilibrul pe un picior?', var: ['baza de sprijin e mai mică', 'piciorul e mai greu', 'saltelele sunt moi'], corect: 'baza de sprijin e mai mică', bine: 'Bravo! O singură talpă e o bază mică, iar greutatea trebuie să stea chiar deasupra ei.', rau: 'Pe un picior, baza de sprijin e mică, o singură talpă. De aceea echilibrul e mai greu.' }, s: { obiecte: BAZA } },
  { c: 'B', poza: 'arata', t: 'Pentru sfoară și pentru pod avem nevoie de mobilitate. Mobilitatea înseamnă cât de mult se pot mișca încheieturile corpului. Sfoara cere mobilitate în șolduri, iar podul, în umeri și în coloana vertebrală.' },
  { c: 'B', poza: 'arata', t: 'Sfoara pornește din semisfoară. Acum se întinde și piciorul din spate, deci ambele picioare sunt întinse: unul înainte, celălalt înapoi. Bazinul coboară încet spre saltea, cu fața înainte, iar palmele ne sprijină pe saltea, de o parte și de alta.', s: { obiecte: SFOARA } },
  { c: 'B', poza: 'arata', t: 'Genunchiul din față privește în sus, iar cel din spate, spre saltea. Ieșim sprijiniți pe palme: îndoim piciorul din spate și îl aducem înainte. Apoi lucrăm sfoara cu celălalt picior înainte.', s: { obiecte: lum(SFOARA, ['s2', 's3']) } },
  { c: 'C', poza: 'gandeste', t: 'Eu nu ajung jos de tot. Înseamnă că nu pot face sfoara?' },
  { c: 'B', poza: 'arata', t: 'Poți, cu răbdare. Sfoara se învață în săptămâni și luni. Cobori doar până simți cum se întind mușchii, nu până doare, și rămâi acolo câteva secunde. De la o oră la alta, ajungi tot mai jos.', s: { obiecte: lum(SFOARA, 's5') } },
  { c: 'B', q: { text: 'La sfoară, bazinul stă...', var: ['drept, cu fața înainte', 'răsucit într-o parte', 'ridicat sus'], corect: 'drept, cu fața înainte', bine: 'Corect! Bazinul drept face sfoara corectă și sigură.', rau: 'La sfoară bazinul stă drept, cu fața înainte. Răsucit, sfoara pare mai jos, dar nu e corectă.' }, s: { obiecte: lum(SFOARA, 's3') } },
  { c: 'B', poza: 'arata', t: 'Podul de jos îl știi: din culcat, cu tălpile aproape de bazin și palmele lângă urechi, împingem deodată în palme și în tălpi. La clasa a patra întindem cât mai mult brațele, iar umerii vin deasupra palmelor. Ieșim cu bărbia în piept, coborând întâi pe omoplați.', s: { obiecte: PODJ } },
  { c: 'B', poza: 'arata', t: 'Podul de sus e nou: pornește din stând. Din stând depărtat, cu brațele sus, împingem ușor bazinul înainte și arcuim spatele înapoi. Capul merge pe spate, privirea caută salteaua, iar noi coborâm încet până când palmele ating salteaua.', s: { obiecte: lum(PODS, ['q1', 'q2', 'q3', 'q4']) } },
  { c: 'B', poza: 'arata', t: 'Podul de sus îl facem doar cu profesorul, care ne ține cu o mână sub spate și ne coboară încet. La început, stăm cu spatele la scara fixă și coborâm cu mâinile pe ea, șipcă cu șipcă. Tot profesorul ne ajută să revenim în stând.', s: { obiecte: lum(PODS, 'q5') } },
  { c: 'B', q: { text: 'Ce deosebește podul de sus de podul de jos?', var: ['pornește din stând', 'pornește din culcat', 'se face fără palme'], corect: 'pornește din stând', bine: 'Bravo! Coborâm înapoi din stând, ținuți de profesor.', rau: 'Podul de jos pornește din culcat. Podul de sus pornește din stând, iar profesorul ne ține cât coborâm.' }, s: { obiecte: PODS } },
  { c: 'B', poza: 'arata', t: 'Stând pe omoplați: la clasa a patra intrăm prin rulare înapoi, din așezat. Ridicăm picioarele și bazinul spre tavan, palmele sprijină spatele, iar coatele stau pe saltea, apropiate. Corpul e drept, de la umeri până la vârfuri.', s: { obiecte: lum(OMO, ['o1', 'o2', 'o3']) } },
  { c: 'B', poza: 'arata', t: 'Capul stă drept, iar privirea merge spre picioare. Ieșim rulând încet înainte, cu genunchii la piept, până în ghemuit. Așa, stând pe omoplați se poate lega de alte elemente.', s: { obiecte: lum(OMO, ['o4', 'o5']) } },
  { c: 'B', q: { text: 'Cum ieșim din stând pe omoplați?', var: ['rulând încet înainte, în ghemuit', 'ne lăsăm să cădem', 'întoarcem capul și ne rostogolim'], corect: 'rulând încet înainte, în ghemuit', bine: 'Corect! Genunchii la piept, rulare înceată, ghemuit.', rau: 'Ieșim rulând încet înainte, cu genunchii la piept, până în ghemuit. Nu cădem și nu întoarcem capul.' }, s: { obiecte: OMO } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spune-mi tu: cum ții cumpăna pe un picior, ca să nu te clatini?', s: { obiecte: CUMP } },
  { c: 'C', poza: 'gandeste', t: 'Mă uit în jos, la piciorul de sprijin, și îndoi puțin genunchiul.' },
  { c: 'B', poza: 'arata', t: 'Două corecturi. Privirea stă pe un punct fix, puțin în față, nu în jos, pentru că și corpul se apleacă după ea. Iar piciorul de sprijin rămâne întins. Strânge mușchii abdomenului și ține brațele lateral.', s: { obiecte: lum(CUMP, ['k1', 'k4']) } },
  { c: 'C', poza: 'gandeste', t: 'Și la podul de sus mă las repede pe spate, ca să ajung mai ușor jos.' },
  { c: 'B', poza: 'arata', t: 'Nu. Coborârea e încetă și controlată, cu profesorul care te ține. Dacă te lași brusc, palmele nu prind salteaua la timp și capul poate atinge salteaua înaintea lor.', s: { obiecte: lum(PODS, ['q4', 'q5']) } },
  { c: 'B', q: { text: 'La cumpăna pe un picior, privirea stă...', var: ['pe un punct fix, puțin în față', 'pe piciorul de sprijin', 'pe colegi'], corect: 'pe un punct fix, puțin în față', bine: 'Bravo! Privirea fixă ne ține echilibrul.', rau: 'Privirea în jos apleacă tot corpul. Ne uităm la un punct fix, puțin în față.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele sforii: arcuirile, adică mișcări repezi în sus și în jos, ca să coborâm mai jos; un coleg care ne apasă; bazinul răsucit. Toate pot întinde prea tare mușchii.', s: { obiecte: lum(GRES, ['g1', 'g2', 'g3']) } },
  { c: 'B', poza: 'arata', t: 'Capcanele podurilor și ale lumânării: sprijinul pe creștet la pod, podul de sus încercat singur sau cu aruncare bruscă înapoi, și capul întors într-o parte la lumânare. Toate pun în pericol gâtul și spatele.', s: { obiecte: lum(GRES, ['g4', 'g5', 'g6', 'g7']) } },
  { c: 'B', q: { text: 'Un coleg vrea să te apese pe umeri, ca să cobori mai jos în sfoară. Ce faci?', var: ['refuz politicos', 'îl las să apese', 'fac arcuiri'], corect: 'refuz politicos', bine: 'Corect! Coborâm încet, doar cât ne lasă corpul.', rau: 'Apăsarea și arcuirile pot răni mușchii. Refuzăm politicos și coborâm singuri, încet.' } },
  { c: 'B', q: { text: 'Fratele tău mai mare vrea să te învețe podul de sus acasă, pe covor. Ce îi spui?', var: ['podul de sus doar la sală, cu profesorul', 'bine, dar încet', 'doar pe pat'], corect: 'podul de sus doar la sală, cu profesorul', bine: 'Bravo! Podul de sus cere saltea și un profesor care știe să te țină.', rau: 'Podul de sus se face doar la ora de sport, pe saltea, cu profesorul care te ține. Nici pe covor, nici pe pat.' } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere, înțepături sau amețeală, ieși ușor din poziție și spune-i profesorului. Bei apă și faci o pauză. Un element nu se ține cu orice preț.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 110, l: 'pauză, apă, spun profesorului' }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La sală, profesorul ne poate cere o legare: salut, cumpăna, sfoara cât putem, stând pe omoplați prin rulare, rulare înainte, podul de jos și salut. Trecem de la un element la altul liniștit, fără pauze lungi.', s: { obiecte: LEGARE } },
  { c: 'B', poza: 'arata', t: 'Profesorul urmărește linia corpului, poziția nemișcată și intrarea și ieșirea controlate. Fiecare copil pornește de unde poate și crește de la o oră la alta.', s: { obiecte: CRIT } },
  { c: 'C', poza: 'gandeste', t: 'Și acasă ce pot exersa?' },
  { c: 'B', poza: 'arata', t: 'Doar exerciții sigure: stai într-un picior, cu mâna pe perete, stai cu spatele drept, lipit de perete, sau faci întinderi ușoare, așezat. Podul, sfoara și lumânarea rămân pentru sală.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Ce exercițiu e potrivit acasă?', var: ['într-un picior, cu mâna pe perete', 'podul de sus pe covor', 'lumânarea pe pat'], corect: 'într-un picior, cu mâna pe perete', bine: 'Corect! Echilibrul se antrenează fără niciun risc.', rau: 'Podul și lumânarea se fac doar la sală, pe saltea, cu profesorul. Acasă stăm într-un picior, cu mâna pe perete.' }, s: { obiecte: ACASA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte elementele acrobatice statice.', s: { obiecte: [], card: { titlu: '⭐ Gimnastica acrobatică', randuri: ['Doar la ora de sport, pe saltea, cu profesorul', 'Element static: intru, țin nemișcat, ies ușor', 'Cumpăna: trunchi și picior în linie, privirea fixă', 'Sfoara: ambele picioare întinse, bazinul drept', 'Podul de sus: din stând, ținut de profesor', 'Pe omoplați: intru și ies prin rulare, capul drept'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Elementele acrobatice se fac doar la ora de sport, pe saltea, cu profesorul care asigură. Intrăm în poziție, o ținem nemișcată și ieșim ușor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fazele unui element static sunt intrarea, menținerea și...', null, 'ieșirea', ['alergarea', 'săritura'], 'Intrăm, ținem nemișcat, ieșim ușor.'),
    b('La sfoară, picioarele sunt...', null, 'amândouă întinse', ['amândouă îndoite', 'lipite unul de altul'], 'Unul întins înainte, celălalt întins înapoi.'),
    b('Podul de sus pornește din...', null, 'stând', ['culcat', 'ghemuit'], 'Din stând coborâm înapoi, ținuți de profesor.'),
    // mediu
    e('Partea corpului pe care stăm se numește...', null, 'baza de sprijin', ['linia corpului', 'priza'], 'Pe un picior, baza de sprijin e o singură talpă.'),
    e('Sfoara cere mobilitate mai ales în...', null, 'șolduri', ['urechi', 'degete'], 'Picioarele se depărtează din șolduri.'),
    e('La podul de jos, umerii vin...', null, 'deasupra palmelor', ['pe saltea', 'lângă genunchi'], 'Brațele întinse aduc umerii deasupra palmelor.'),
    e('La stând pe omoplați, coatele stau...', null, 'pe saltea, apropiate', ['în aer', 'pe genunchi'], 'Coatele și palmele sprijină spatele.'),
    e('Cum intrăm în stând pe omoplați la clasa a patra?', null, 'prin rulare înapoi, din așezat', ['dintr-o săritură', 'din pod'], 'Rulăm înapoi și ridicăm picioarele spre tavan.'),
    // de gândire
    e('Maria se clatină la cumpănă și se uită în jos. Ce o ajută?', null, 'privirea pe un punct fix în față', ['să închidă ochii', 'să îndoaie genunchiul'], 'Privirea fixă ne ține în echilibru.'),
    e('Andrei face arcuiri ca să ajungă jos în sfoară. Ce îi spui?', null, 'să coboare încet, fără arcuiri', ['să facă arcuiri mai mari', 'să-l apese un coleg'], 'Arcuirile pot întinde prea tare mușchii.'),
  ];
}
