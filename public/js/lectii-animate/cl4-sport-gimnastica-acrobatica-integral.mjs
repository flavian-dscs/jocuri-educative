// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția de gimnastică acrobatică, elemente
// statice. Ce știm deja (cumpăna, semisfoara, podul de jos, lumânarea; elementul static și cel dinamic; regula de aur,
// asigurarea, încălzirea și echipamentul). Cumpăna pe un picior: baza de sprijin, intrarea ca un balansoar, menținerea,
// pe ambele picioare. Sfoara: mobilitatea, din semisfoară în sfoară, bazinul drept, ieșirea, pe ambele părți. Podul de
// jos cu brațele întinse și podul de sus (din stând, ținut de profesor, la scara fixă la început). Stând pe omoplați:
// intrarea și ieșirea prin rulare. Exersăm, capcane, aplicăm (legarea, criteriile, ce facem acasă); fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-gimnastica-acrobatica-integral', baza: 'cl4-sport-gimnastica-acrobatica', titlu: 'Gimnastică acrobatică: cumpăna, sfoara, podul de jos și podul de sus, stând pe omoplați', icon: '🤸', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cumpăna pe un picior', 'Sfoara', 'Podul de jos și podul de sus', 'Stând pe omoplați', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const ELEM = rand([['e1', '✈️', 'cumpăna'], ['e2', '🧘', 'sfoara'], ['e3', '🌉', 'podul'], ['e4', '🕯️', 'pe omoplați']], 130, { m: 80 });
const FOLOS = rand([['u1', '⚖️', 'echilibru'], ['u2', '🤸', 'mobilitate'], ['u3', '🧍', 'spate drept'], ['u4', '🦁', 'curaj']], 140, { m: 76 });
const STIUT = coloanaCuv([['k1', 'cumpăna pe un picior'], ['k2', 'semisfoara'], ['k3', 'podul de jos'], ['k4', 'stând pe omoplați (lumânarea)'], ['k5', 'NOI: sfoara și podul de sus']], 60, { m: 22, bg: '#e0f2fe' }, 64);
const FAZE = [...rand([['f1', '➡️', 'intrarea'], ['f2', '⏸️', 'menținerea'], ['f3', '⬅️', 'ieșirea']], 110, { m: 70 }), et('f4', 'STATIC: țin poziția nemișcat', 312, 250, '#bfdbfe', 21), et('f5', 'DINAMIC: corpul se mișcă tot timpul', 312, 315, '#fef9c3', 21)];
const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 120, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', cls: 'ingust', x: 312, y: 120, m: 90 },
  { k: 'acasa', e: '🛏️', l: 'nu acasă, nu pe pat', cls: 'ingust', tai: true, x: 484, y: 120, m: 90 },
  et('regula', 'doar la ora de sport, după încălzire', 312, 300, '#fecdd3', 22),
];
const INCALZ = coloanaCuv([['i1', 'alergare ușoară'], ['i2', 'umerii: rotiri înainte și înapoi'], ['i3', 'spatele: aplecări și arcuiri ușoare'], ['i4', 'șoldurile și picioarele: balansări'], ['i5', 'încheieturile mâinilor, gâtul: ușor'], ['i6', 'părul prins, fără brățări sau lănțișor']], 50, { m: 20, bg: '#fef9c3' }, 58);
const BAZA = [
  { k: 'b1', e: '🧍', l: 'pe două picioare: bază mare', cls: 'ingust', m: 90, x: 160, y: 130 },
  { k: 'b2', e: '🦩', l: 'pe un picior: bază mică', cls: 'ingust', m: 90, x: 464, y: 130 },
  et('b3', 'greutatea deasupra tălpii de sprijin', 312, 290, '#bfdbfe', 21),
];
const CUMP = coloanaCuv([['c1', 'piciorul de sprijin: întins'], ['c2', 'trunchiul coboară, piciorul liber urcă'], ['c3', 'trunchi și picior: aceeași linie'], ['c4', 'brațele lateral, privirea pe un punct'], ['c5', 'abdomenul strâns, vârful întins'], ['c6', 'pe un picior, apoi pe celălalt']], 50, { m: 21, bg: '#fde68a' }, 58);
const MOBIL = [
  { k: 'm0', e: '🤸', m: 100, x: 312, y: 100 },
  et('m1', 'MOBILITATE: cât de mult se mișcă încheieturile', 312, 215, '#bfdbfe', 20),
  et('m2', 'sfoara: șoldurile · podul: umerii și coloana', 312, 290, '#fef9c3', 20),
];
const SFOARA = coloanaCuv([['s1', 'pornesc din semisfoară'], ['s2', 'întind și piciorul din spate'], ['s3', 'bazinul drept, cu fața înainte'], ['s4', 'genunchiul din față: în sus; cel din spate: în jos'], ['s5', 'palmele pe saltea, de o parte și de alta'], ['s6', 'cobor încet, până simt întinderea']], 50, { m: 20, bg: '#fef9c3' }, 58);
const PODJ = coloanaCuv([['p1', '1. culcat, tălpile aproape de bazin'], ['p2', '2. palmele lângă urechi, degetele spre umeri'], ['p3', '3. împing deodată în palme și tălpi'], ['p4', '4. brațele întinse, umerii peste palme'], ['p5', '5. ies: bărbia în piept, cobor pe omoplați']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const PODS = coloanaCuv([['q1', '1. stând depărtat, brațele sus'], ['q2', '2. bazinul împinge ușor înainte'], ['q3', '3. arcuiesc spatele, capul pe spate'], ['q4', '4. cobor încet, palmele pe saltea'], ['q5', 'profesorul mă ține cu o mână sub spate']], 60, { m: 21, bg: '#fde68a' }, 64);
const SCARA = [{ k: 'sc', e: '🪜', l: 'scara fixă', m: 120, x: 170, y: 160 }, et('sc1', 'spatele la scară, la un pas', 440, 100, '#fef9c3', 20), et('sc2', 'mâinile coboară șipcă cu șipcă', 440, 170, '#fef9c3', 20), et('sc3', 'profesorul e lângă mine', 440, 240, '#fef9c3', 20)];
const OMO = coloanaCuv([['o1', 'intru prin rulare înapoi, din așezat'], ['o2', 'picioarele și bazinul spre tavan'], ['o3', 'palmele la spate, coatele pe saltea'], ['o4', 'umeri, șolduri, vârfuri: o linie'], ['o5', 'capul drept, privirea la picioare'], ['o6', 'ies prin rulare înainte, în ghemuit']], 50, { m: 20, bg: '#e0f2fe' }, 58);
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția de gimnastică acrobatică: cumpăna pe un picior, sfoara, podul de jos, podul de sus și stând pe omoplați.', s: { obiecte: ELEM } },
  { c: 'C', poza: 'gandeste', t: 'La ce ne folosesc, dacă nu vrem să fim gimnaști?' },
  { c: 'B', poza: 'arata', t: 'Ne învață echilibrul și controlul corpului, ne fac mai mobili, ne întăresc spatele pentru o ținută dreaptă și ne dau curaj. Iar mișcările frumoase și controlate fac plăcere.', s: { obiecte: FOLOS } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Anul trecut ai învățat cumpăna pe un picior, semisfoara, podul de jos și stând pe omoplați, numit și lumânarea. Azi le facem mai frumos și învățăm două elemente noi: sfoara și podul de sus.', s: { obiecte: STIUT } },
  { c: 'B', poza: 'arata', t: 'Toate sunt elemente statice. Au trei faze: intrarea în poziție, menținerea ei nemișcată câteva secunde și ieșirea ușoară. Opusul lor sunt elementele dinamice, ca rostogolirea, în care corpul se mișcă tot timpul.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: elementele acrobatice se fac doar la ora de sport, pe saltea, după încălzire, cu profesorul lângă noi. Profesorul ne asigură, adică ne sprijină cu mâinile în momentul greu. Acasă nu le facem singuri, nici pe pat, nici pe covor.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Încălzirea pregătește exact ce lucrează azi: umerii, spatele, șoldurile, picioarele și încheieturile mâinilor. Gâtul îl mișcăm ușor, fără rotiri bruște. Părul lung îl prindem, iar brățările și lănțișorul le scoatem.', s: { obiecte: INCALZ } },
  { c: 'B', q: { text: 'Ce face profesorul când ne asigură?', var: ['ne sprijină cu mâinile', 'ne cronometrează', 'ne fotografiază'], corect: 'ne sprijină cu mâinile', bine: 'Corect! Mâinile profesorului ne țin în momentul greu.', rau: 'Asigurarea înseamnă că profesorul ne sprijină cu mâinile, ca să nu ne lovim.' }, s: { obiecte: lum(SIGUR, 'prof') } },
  { c: 'B', q: { text: 'Rostogolirea este un element...', var: ['dinamic', 'static'], corect: 'dinamic', bine: 'Bravo! La rostogolire corpul se mișcă tot timpul.', rau: 'La rostogolire corpul nu stă nicio clipă pe loc, deci elementul e dinamic. Cumpăna sau podul sunt statice.' }, s: { obiecte: FAZE } },

  // Cumpăna pe un picior
  { cap: 2, c: 'B', poza: 'arata', t: 'Cumpăna pe un picior e un element de echilibru. Partea pe care stăm se numește baza de sprijin. Pe două picioare baza e mare, pe un picior e mică. Stăm în echilibru când greutatea corpului rămâne deasupra tălpii de sprijin.', s: { obiecte: BAZA } },
  { c: 'B', poza: 'arata', t: 'Intrăm în cumpănă ca un balansoar: piciorul de sprijin e întins, trunchiul coboară înainte cât urcă piciorul liber înapoi, până ajung pe aceeași linie.', s: { obiecte: lum(CUMP, ['c1', 'c2', 'c3']) } },
  { c: 'B', poza: 'arata', t: 'Brațele stau lateral, privirea stă pe un punct fix, puțin în față, iar abdomenul e strâns. Vârful piciorului liber e întins. La clasa a patra ținem cumpăna nemișcat câteva secunde, numărate în gând.', s: { obiecte: lum(CUMP, ['c4', 'c5']) } },
  { c: 'B', poza: 'arata', t: 'O lucrăm pe un picior și apoi pe celălalt, ca ambele părți ale corpului să lucreze la fel. Ieșim tot ca un balansoar, înapoi în stând.', s: { obiecte: lum(CUMP, 'c6') } },
  { c: 'C', poza: 'gandeste', t: 'De ce țin brațele lateral? Nu pot să le țin pe lângă corp?' },
  { c: 'B', poza: 'arata', t: 'Brațele lateral sunt ca prăjina unui echilibrist: ne ajută să ne îndreptăm când ne clătinăm. Lipite de corp, nu mai ajută.', s: { obiecte: lum(CUMP, 'c4') } },
  { c: 'B', q: { text: 'De ce e mai greu echilibrul pe un picior?', var: ['baza de sprijin e mai mică', 'piciorul e mai greu', 'saltelele sunt moi'], corect: 'baza de sprijin e mai mică', bine: 'Bravo! O singură talpă e o bază mică.', rau: 'Pe un picior, baza de sprijin e mică, o singură talpă. De aceea echilibrul e mai greu.' }, s: { obiecte: BAZA } },
  { c: 'B', q: { text: 'La cumpăna pe un picior, privirea stă...', var: ['pe un punct fix, puțin în față', 'pe piciorul de sprijin', 'pe colegi'], corect: 'pe un punct fix, puțin în față', bine: 'Corect! Privirea fixă ne ține echilibrul.', rau: 'Privirea în jos apleacă tot corpul. Ne uităm la un punct fix, puțin în față.' }, s: { obiecte: CUMP } },

  // Sfoara
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru sfoară și pentru pod avem nevoie de mobilitate. Mobilitatea înseamnă cât de mult se pot mișca încheieturile corpului. Sfoara cere mobilitate în șolduri, iar podul, în umeri și în coloana vertebrală.', s: { obiecte: MOBIL } },
  { c: 'B', poza: 'arata', t: 'Sfoara pornește din semisfoară, pe care o știi. Acum se întinde și piciorul din spate, deci ambele picioare sunt întinse: unul înainte, celălalt înapoi. Palmele ne sprijină pe saltea, de o parte și de alta.', s: { obiecte: lum(SFOARA, ['s1', 's2', 's5']) } },
  { c: 'B', poza: 'arata', t: 'Bazinul stă drept, cu fața înainte. Genunchiul din față privește în sus, iar cel din spate, spre saltea. Coborâm încet, până simțim cum se întind mușchii, și rămânem acolo câteva secunde.', s: { obiecte: lum(SFOARA, ['s3', 's4', 's6']) } },
  { c: 'B', poza: 'arata', t: 'Ieșim sprijiniți pe palme: îndoim piciorul din spate și îl aducem înainte. Apoi lucrăm sfoara cu celălalt picior înainte. De obicei, o parte e mai ușoară; cealaltă primește mai multe repetări.' },
  { c: 'C', poza: 'gandeste', t: 'Eu nu ajung jos de tot. Înseamnă că nu pot face sfoara?' },
  { c: 'B', poza: 'arata', t: 'Poți, cu răbdare. Sfoara se învață în săptămâni și luni de exercițiu. Mușchii se lungesc puțin câte puțin, de la o oră la alta. Nu coborâm până doare și nu ne grăbim.', s: { obiecte: lum(SFOARA, 's6') } },
  { c: 'B', q: { text: 'La sfoară, bazinul stă...', var: ['drept, cu fața înainte', 'răsucit într-o parte', 'ridicat sus'], corect: 'drept, cu fața înainte', bine: 'Corect! Bazinul drept face sfoara corectă și sigură.', rau: 'La sfoară bazinul stă drept, cu fața înainte. Răsucit, sfoara pare mai jos, dar nu e corectă.' }, s: { obiecte: lum(SFOARA, 's3') } },
  { c: 'B', q: { text: 'Cât de jos coborâm în sfoară?', var: ['până simt întinderea, fără durere', 'până doare tare', 'cât îmi apasă un coleg'], corect: 'până simt întinderea, fără durere', bine: 'Bravo! Întinderea se simte, durerea nu e voie.', rau: 'Coborâm doar până simțim întinderea. Durerea ne spune să ne oprim.' }, s: { obiecte: SFOARA } },

  // Podul de jos și podul de sus
  { cap: 4, c: 'B', poza: 'arata', t: 'Podul de jos îl știi: din culcat pe spate, cu tălpile aproape de bazin și palmele lângă urechi, cu degetele spre umeri, împingem deodată în palme și în tălpi și ridicăm bazinul și spatele, ca un arc.', s: { obiecte: lum(PODJ, ['p1', 'p2', 'p3']) } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra întindem cât mai mult brațele, iar umerii vin deasupra palmelor. Capul stă între brațe. Ieșim cu bărbia în piept, coborând întâi pe omoplați, apoi pe tot spatele.', s: { obiecte: lum(PODJ, ['p4', 'p5']) } },
  { c: 'B', poza: 'arata', t: 'Podul de sus e nou: pornește din stând. Din stând depărtat, cu brațele sus, împingem ușor bazinul înainte și arcuim spatele înapoi. Capul merge pe spate, privirea caută salteaua, iar noi coborâm încet până când palmele ating salteaua.', s: { obiecte: lum(PODS, ['q1', 'q2', 'q3', 'q4']) } },
  { c: 'B', poza: 'arata', t: 'Podul de sus îl facem doar cu profesorul, care ne ține cu o mână sub spate și ne coboară încet. La început stăm cu spatele la scara fixă și coborâm cu mâinile pe ea, șipcă cu șipcă. Tot profesorul ne ajută să revenim în stând.', s: { obiecte: SCARA } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu pot încerca podul de sus singur, dacă îl știu pe cel de jos?' },
  { c: 'B', poza: 'arata', t: 'Pentru că la podul de sus cazi înapoi, de sus, fără să vezi unde ajung palmele. Fără mâna profesorului sub spate, capul ar putea atinge salteaua înaintea palmelor.', s: { obiecte: lum(PODS, 'q5') } },
  { c: 'B', q: { text: 'Ce deosebește podul de sus de podul de jos?', var: ['pornește din stând', 'pornește din culcat', 'se face fără palme'], corect: 'pornește din stând', bine: 'Bravo! Coborâm înapoi din stând, ținuți de profesor.', rau: 'Podul de jos pornește din culcat. Podul de sus pornește din stând, iar profesorul ne ține cât coborâm.' }, s: { obiecte: PODS } },
  { c: 'B', q: { text: 'Cum ieșim din podul de jos?', var: ['cu bărbia în piept, întâi pe omoplați', 'ne lăsăm să cădem', 'ne sprijinim pe creștet'], corect: 'cu bărbia în piept, întâi pe omoplați', bine: 'Corect! Încet, cu bărbia în piept, apoi pe tot spatele.', rau: 'Coborâm încet, cu bărbia în piept: întâi omoplații, apoi tot spatele. Nu cădem și nu ne sprijinim pe cap.' }, s: { obiecte: lum(PODJ, 'p5') } },

  // Stând pe omoplați
  { cap: 5, c: 'B', poza: 'arata', t: 'Stând pe omoplați: la clasa a patra intrăm prin rulare înapoi, din așezat. Ridicăm picioarele și bazinul spre tavan, palmele sprijină spatele, iar coatele stau pe saltea, apropiate.', s: { obiecte: lum(OMO, ['o1', 'o2', 'o3']) } },
  { c: 'B', poza: 'arata', t: 'Umerii, șoldurile și vârfurile picioarelor fac o linie, ca o lumânare. Capul stă drept, iar privirea merge spre picioare. Greutatea stă pe omoplați, nu pe gât.', s: { obiecte: lum(OMO, ['o4', 'o5']) } },
  { c: 'B', poza: 'arata', t: 'Ieșim rulând încet înainte, cu genunchii la piept, până în ghemuit. Din ghemuit putem trece mai departe, la alt element. Așa se leagă elementele între ele.', s: { obiecte: lum(OMO, 'o6') } },
  { c: 'B', q: { text: 'Pe ce stă greutatea la stând pe omoplați?', var: ['pe omoplați și pe brațe', 'pe cap și pe gât', 'pe palme și pe tălpi'], corect: 'pe omoplați și pe brațe', bine: 'Corect! Gâtul nu duce greutatea, iar capul rămâne drept.', rau: 'Greutatea stă pe omoplați, iar coatele și palmele sprijină spatele. Capul și gâtul nu duc greutatea.' }, s: { obiecte: OMO } },
  { c: 'B', q: { text: 'Cum ieșim din stând pe omoplați?', var: ['rulând încet înainte, în ghemuit', 'ne lăsăm să cădem', 'întoarcem capul și ne rostogolim'], corect: 'rulând încet înainte, în ghemuit', bine: 'Bravo! Genunchii la piept, rulare înceată, ghemuit.', rau: 'Ieșim rulând încet înainte, cu genunchii la piept, până în ghemuit. Nu cădem și nu întoarcem capul.' }, s: { obiecte: lum(OMO, 'o6') } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum spune-mi tu: cum ții cumpăna pe un picior, ca să nu te clatini?', s: { obiecte: CUMP } },
  { c: 'C', poza: 'gandeste', t: 'Mă uit în jos, la piciorul de sprijin, și îndoi puțin genunchiul.' },
  { c: 'B', poza: 'arata', t: 'Două corecturi. Privirea stă pe un punct fix, puțin în față, pentru că și corpul se apleacă după ea. Iar piciorul de sprijin rămâne întins. Strânge abdomenul și ține brațele lateral.', s: { obiecte: lum(CUMP, ['c1', 'c4']) } },
  { c: 'B', q: { text: 'La lumânare, Radu întoarce capul să vadă colegii. Ce îi spui?', var: ['capul stă drept, privirea la picioare', 'e bine, să se uite', 'să pună o pernă sub cap'], corect: 'capul stă drept, privirea la picioare', bine: 'Corect! Capul întors răsucește gâtul sub greutatea corpului.', rau: 'Capul stă drept, cu privirea la picioare. Întors, gâtul se răsucește sub greutatea corpului.' }, s: { obiecte: lum(OMO, 'o5') } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Capcanele sforii: arcuirile, adică mișcări repezi în sus și în jos, ca să coborâm mai jos; un coleg care ne apasă; bazinul răsucit. Toate pot întinde prea tare mușchii.', s: { obiecte: lum(GRES, ['g1', 'g2', 'g3']) } },
  { c: 'B', poza: 'arata', t: 'Capcanele podurilor și ale lumânării: sprijinul pe creștet la pod, podul de sus încercat singur sau cu aruncare bruscă înapoi, și capul întors într-o parte la lumânare. Toate pun în pericol gâtul și spatele.', s: { obiecte: lum(GRES, ['g4', 'g5', 'g6', 'g7']) } },
  { c: 'B', q: { text: 'Un coleg vrea să te apese pe umeri, ca să cobori mai jos în sfoară. Ce faci?', var: ['refuz politicos', 'îl las să apese', 'fac arcuiri'], corect: 'refuz politicos', bine: 'Corect! Coborâm încet, doar cât ne lasă corpul.', rau: 'Apăsarea și arcuirile pot răni mușchii. Refuzăm politicos și coborâm singuri, încet.' } },
  { c: 'B', q: { text: 'Fratele tău mai mare vrea să te învețe podul de sus acasă, pe covor. Ce îi spui?', var: ['podul de sus doar la sală, cu profesorul', 'bine, dar încet', 'doar pe pat'], corect: 'podul de sus doar la sală, cu profesorul', bine: 'Bravo! Podul de sus cere saltea și un profesor care știe să te țină.', rau: 'Podul de sus se face doar la ora de sport, pe saltea, cu profesorul care te ține. Nici pe covor, nici pe pat.' } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere, înțepături sau amețeală, ieși ușor din poziție și spune-i profesorului. Bei apă și faci o pauză. Un element nu se ține cu orice preț.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 110, l: 'pauză, apă, spun profesorului' }] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'La sală, profesorul ne poate cere o legare: salut, cumpăna, sfoara cât putem, stând pe omoplați prin rulare, rulare înainte, podul de jos și salut. Trecem de la un element la altul liniștit, fără pauze lungi.', s: { obiecte: LEGARE } },
  { c: 'B', poza: 'arata', t: 'Profesorul urmărește linia corpului, poziția nemișcată și intrarea și ieșirea controlate. Fiecare copil pornește de unde poate și crește de la o oră la alta.', s: { obiecte: CRIT } },
  { c: 'B', poza: 'arata', t: 'Acasă facem doar exerciții sigure: stăm într-un picior, cu mâna pe perete, stăm cu spatele drept, lipit de perete, sau facem întinderi ușoare, așezați. Podul, sfoara și lumânarea rămân pentru sală.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Ce exercițiu e potrivit acasă?', var: ['într-un picior, cu mâna pe perete', 'podul de sus pe covor', 'lumânarea pe pat'], corect: 'într-un picior, cu mâna pe perete', bine: 'Corect! Echilibrul se antrenează fără niciun risc.', rau: 'Podul și lumânarea se fac doar la sală, pe saltea, cu profesorul. Acasă stăm într-un picior, cu mâna pe perete.' }, s: { obiecte: ACASA } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Doar la ora de sport, pe saltea, după încălzire, cu profesorul.', 'Element static: intrarea, menținerea, ieșirea.', 'Cumpăna: trunchi și picior în linie, brațele lateral, privirea fixă.', 'Sfoara: ambele picioare întinse, bazinul drept, fără durere.', 'Podul de jos: din culcat; podul de sus: din stând, ținut de profesor.', 'Pe omoplați: intru și ies prin rulare; capul drept.', 'La durere sau amețeală mă opresc și spun.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['element static: poziție ținută nemișcat', 'a asigura: a sprijini cu mâinile', 'baza de sprijin: partea pe care stau', 'mobilitate: cât se mișcă încheieturile', 'arcuiri: mișcări repezi, în sus și în jos'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Elementele acrobatice se fac doar la ora de sport, pe saltea, după încălzire, cu profesorul care ne asigură.',
    'Un element static are trei faze: intrarea, menținerea nemișcată și ieșirea ușoară.',
    'Cumpăna pe un picior: trunchiul și piciorul liber în linie, brațele lateral, privirea pe un punct fix; pe ambele picioare.',
    'Sfoara: ambele picioare întinse, bazinul drept; coborâm încet, fără arcuiri, fără durere, pe ambele părți.',
    'Podul de jos pornește din culcat; podul de sus pornește din stând și se face doar ținut de profesor.',
    'Stând pe omoplați: intrăm prin rulare înapoi și ieșim prin rulare înainte; capul stă drept.',
    'La durere, înțepături sau amețeală ne oprim și îi spunem profesorului.',
  ],
  cuvinte: [
    { cuvant: 'element static', sens: 'poziție pe care o ținem nemișcat câteva secunde' },
    { cuvant: 'a asigura', sens: 'a sprijini cu mâinile pe cel care execută, ca să nu se lovească' },
    { cuvant: 'baza de sprijin', sens: 'partea corpului pe care stăm (tălpile, o talpă)' },
    { cuvant: 'mobilitate', sens: 'cât de mult se pot mișca încheieturile corpului' },
    { cuvant: 'arcuiri', sens: 'mișcări repezi în sus și în jos, de evitat la sfoară' },
  ],
  intrebari: [
    { q: 'Care sunt fazele unui element static?', r: 'Intrarea, menținerea și ieșirea.' },
    { q: 'Ce deosebește podul de sus de podul de jos?', r: 'Podul de sus pornește din stând (podul de jos, din culcat) și se face doar ținut de profesor.' },
    { q: 'Cum coborâm în sfoară?', r: 'Încet, cu bazinul drept, până simțim întinderea, fără arcuiri și fără durere.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Elementele acrobatice se fac doar la ora de sport, pe saltea, cu profesorul care asigură. Intrăm în poziție, o ținem nemișcată și ieșim ușor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Fazele unui element static sunt intrarea, menținerea și...', null, 'ieșirea', ['alergarea', 'săritura'], 'Intrăm, ținem nemișcat, ieșim ușor.'),
    e('La cumpăna pe un picior, brațele stau...', null, 'lateral', ['la spate', 'pe cap'], 'Brațele lateral, ca prăjina unui echilibrist.'),
    e('La sfoară, picioarele sunt...', null, 'amândouă întinse', ['amândouă îndoite', 'lipite unul de altul'], 'Unul întins înainte, celălalt întins înapoi.'),
    e('Podul de sus pornește din...', null, 'stând', ['culcat', 'ghemuit'], 'Din stând coborâm înapoi, ținuți de profesor.'),
    // mediu
    e('Partea corpului pe care stăm se numește...', null, 'baza de sprijin', ['linia corpului', 'priza'], 'Pe un picior, baza de sprijin e o singură talpă.'),
    e('Sfoara cere mobilitate mai ales în...', null, 'șolduri', ['urechi', 'degete'], 'Picioarele se depărtează din șolduri.'),
    e('La sfoară, genunchiul piciorului din spate privește...', null, 'spre saltea', ['în sus', 'spre tavan'], 'Genunchiul din față privește în sus, cel din spate, spre saltea.'),
    e('La podul de jos, umerii vin...', null, 'deasupra palmelor', ['pe saltea', 'lângă genunchi'], 'Brațele întinse aduc umerii deasupra palmelor.'),
    e('La început, podul de sus îl învățăm...', null, 'cu spatele la scara fixă', ['pe pat', 'sărind înapoi'], 'Mâinile coboară pe scară, șipcă cu șipcă, cu profesorul lângă noi.'),
    e('Cum intrăm în stând pe omoplați la clasa a patra?', null, 'prin rulare înapoi, din așezat', ['dintr-o săritură', 'din pod'], 'Rulăm înapoi și ridicăm picioarele spre tavan.'),
    // de gândire
    e('Maria se clatină la cumpănă și se uită în jos. Ce o ajută?', null, 'privirea pe un punct fix în față', ['să închidă ochii', 'să îndoaie genunchiul'], 'Privirea fixă ne ține în echilibru.'),
    e('Andrei face arcuiri ca să ajungă jos în sfoară. Ce îi spui?', null, 'să coboare încet, fără arcuiri', ['să facă arcuiri mai mari', 'să-l apese un coleg'], 'Arcuirile pot întinde prea tare mușchii.'),
    e('La pod, Ioana se sprijină pe creștet. Ce greșește?', null, 'capul nu trebuie să ducă greutatea', ['nimic, e corect', 'ar trebui să ridice un picior'], 'Împingem în palme, ca umerii să vină deasupra palmelor și capul să se ridice.'),
    e('Te ia amețeala la lumânare. Ce faci?', null, 'ies ușor și spun profesorului', ['mai țin puțin', 'tac și continui'], 'La amețeală ne oprim și spunem.'),
  ];
}
