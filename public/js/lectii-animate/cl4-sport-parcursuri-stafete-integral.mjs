// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre parcursuri aplicative și ștafete pe
// echipe. Ce știm deja (cele trei familii de deprinderi, numele deprinderilor de stabilitate, pozițiile fundamentale).
// Deprinderile de stabilitate (îndoire, întindere, răsucire, întoarcere, balansare) cu obiecte și cu partener; posturile
// ortostatice și baza de sprijin; rostogolirile ca stație (doar pe saltea, cu profesorul); starturile din poziții
// diferite; construirea unui parcurs aplicativ; ștafeta și întrecerea pe echipe (reguli, roluri, arbitru, punctaj,
// fair-play). Capcane; aplicăm (o întrecere cu punctaj); fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-parcursuri-stafete-integral', baza: 'cl4-sport-parcursuri-stafete', titlu: 'Parcursuri aplicative și ștafete pe echipe', icon: '🏁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-parcursuri-stafete'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Stabilitatea cu obiecte', 'Stabilitatea cu partener', 'Posturi, rostogoliri, starturi', 'Parcursul aplicativ', 'Ștafeta pe echipe', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const START = rand([['s1', '🏁', 'parcursuri'], ['s2', '🤝', 'echipe'], ['s3', '🏅', 'întreceri']], 140, { m: 90 });
const FAM = coloanaCuv([['f1', 'LOCOMOȚIE: mers, alergare, săritură, târâre'], ['f2', 'MANIPULARE: aruncare, prindere, lovire'], ['f3', 'STABILITATE: îmi controlez corpul']], 100, { m: 21, bg: '#fde68a' }, 85);
const STAB = coloanaCuv([['d1', 'Îndoirea: ne aplecăm'], ['d2', 'Întinderea: ne lungim în sus'], ['d3', 'Răsucirea: se rotește trunchiul'], ['d4', 'Întoarcerea: se rotește tot corpul'], ['d5', 'Balansarea: ca un pendul']], 60, { m: 21, bg: '#e0f2fe' }, 62);
const POZ = [
  et('pf', 'Poziții fundamentale', 312, 70, '#fde68a', 22),
  ...[['p1', 'stând', 70], ['p2', 'pe genunchi', 188], ['p3', 'șezând', 308], ['p4', 'culcat', 420], ['p5', 'atârnat', 540]].map(([k, w, x]) => et(k, w, x, 140, '#fef9c3', 20)),
  et('pd', 'din ele: poziții derivate', 312, 240, '#bbf7d0', 22),
  et('px', 'ghemuit, stând depărtat, culcat facial', 312, 300, '#dcfce7', 20),
];
const OBIECT = coloanaCuv([
  ['o1', '🏐 îndoire: duc mingea la vârfuri'],
  ['o2', '🏐 întindere: mingea sus, deasupra capului'],
  ['o3', '🏐 răsucire: dau mingea lateral'],
  ['o4', '🔄 întoarcere: tot corpul, cu mingea'],
  ['o5', '🏐 balansare: mingea ca un pendul'],
], 50, { m: 20, bg: '#e0f2fe' }, 64);
const UNELTE = rand([['u1', '🏐', 'mingea'], ['u2', '📏', 'bastonul'], ['u3', '⭕', 'cercul']], 140, { m: 80 });
const PARTENER = [
  ...rand([['p1', '🧍', 'spate în spate'], ['p2', '🤝', 'față în față'], ['p3', '👫', 'umăr lângă umăr']], 100, { m: 80, cls: 'ingust' }),
  et('p4', 'spate în spate: mingea prin răsucire', 312, 220, '#bbf7d0', 20),
  et('p5', 'față în față: ne îndoim ținându-ne de mâini', 312, 275, '#bbf7d0', 20),
  et('p6', 'umăr lângă umăr: balansăm brațele', 312, 330, '#bbf7d0', 20),
];
const POSTURI = [
  et('pt', 'Posturi ortostatice: în picioare, corpul drept', 312, 40, '#ffffff', 20),
  ...rand([['s1', '🧍', 'stând'], ['s2', '🙆', 'stând depărtat'], ['s3', '🩰', 'pe vârfuri'], ['s4', '🦩', 'pe un picior']], 150, { m: 70, cls: 'ingust' }),
  et('bz', 'sprijin mai mic → echilibru mai greu', 312, 300, '#fef9c3', 20),
];
const ROST = coloanaCuv([['r1', '🟦 doar pe saltea'], ['r2', '🧑‍🏫 cu profesorul lângă stație'], ['r3', 'bărbia în piept, corpul ghemuit'], ['r4', 'niciodată acasă, singuri']], 80, { m: 22, bg: '#fef9c3' }, 66);
const STARTURI = [...rand([['t1', '🧍', 'din picioare'], ['t2', '🧎', 'din ghemuit'], ['t3', '🧘', 'din șezând'], ['t4', '🛌', 'din culcat']], 120, { m: 70, cls: 'ingust' }), et('t5', 'la semnal: mă ridic iute și pornesc', 312, 290, '#bfdbfe', 21)];
const CONSTR = coloanaCuv([['c1', 'stații din toate cele trei familii'], ['c2', 'loc liber între stații'], ['c3', 'fiecare echipă pe culoarul ei'], ['c4', 'saltele la rostogoliri'], ['c5', 'ocolim jalonul pe aceeași parte']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const PARCURS = coloanaCuv([['q1', '1. start din șezând, la fluier'], ['q2', '2. slalom printre jaloane'], ['q3', '3. pe linie, pe vârfuri, mingea sus'], ['q4', '4. rostogolire pe saltea'], ['q5', '5. aruncare la țintă, apoi predarea']], 60, { m: 21, bg: '#fde68a' }, 64);
const FELURI = coloanaCuv([['w1', 'ștafeta simplă: atingerea palmei'], ['w2', 'ștafeta cu obiect: din mână în mână'], ['w3', 'ștafeta în suveică: față în față'], ['w4', 'ștafeta-parcurs: cu stații']], 80, { m: 21, bg: '#fde68a' }, 66);
const REGULI = coloanaCuv([['r1', 'echipe egale, ture egale'], ['r2', 'pornesc după predare'], ['r3', 'obiectul: din mână în mână'], ['r4', 'stație sărită: o refac'], ['r5', 'respectăm decizia arbitrului']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const ROLURI = [
  ...rand([['a1', '🧑‍⚖️', 'arbitrul'], ['a2', '🧢', 'căpitanul'], ['a3', '📋', 'cel care notează']], 110, { m: 80, cls: 'ingust' }),
  et('a4', 'rolurile se schimbă de la o oră la alta', 312, 280, '#bfdbfe', 20),
];
const CAPC = coloanaCuv([['g1', '✖ pornesc înainte de predare'], ['g2', '✖ arunc obiectul spre coleg'], ['g3', '✖ tai drumul pe lângă jalon'], ['g4', '✖ sar o stație ca să câștig'], ['g5', '✖ mă cert cu arbitrul'], ['g6', '✖ mă rostogolesc fără saltea']], 45, { m: 20, bg: '#fecdd3' }, 56);
const PUNCT = coloanaCuv([['l1', 'Locul 1: 4 puncte'], ['l2', 'Locul 2: 3 puncte'], ['l3', 'Locul 3: 2 puncte'], ['l4', 'Locul 4: 1 punct'], ['pen', 'Fiecare penalizare: minus 1 punct']], 60, { m: 22, bg: '#f1f5f9' }, 60);
const REZ = coloanaCuv([['z1', 'Roșii: locul 1, 2 penalizări'], ['z2', 'Albaștrii: locul 2, nicio penalizare'], ['z3', 'Verzii: locul 3, nicio penalizare'], ['z4', 'Galbenii: locul 4, 1 penalizare']], 80, { m: 21, bg: '#f1f5f9' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre parcursuri aplicative și ștafete pe echipe: ce mișcări punem în ele, cum le facem cu obiecte și cu partener, din ce poziții pornim și cum ne întrecem corect.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce facem întreceri pe echipe, nu fiecare pentru el?' },
  { c: 'B', poza: 'arata', t: 'Pe echipe învățăm mai mult: să fim rapizi și îndemânatici, dar și să ne ajutăm, să respectăm regulile și să ne bucurăm împreună. Iar parcursul pune la lucru tot corpul.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Deprinderile sunt de trei familii. Locomoția ne deplasează: mers, alergare, săritură, târâre. Manipularea lucrează cu un obiect: aruncare, prindere, lovire. Stabilitatea ne controlează corpul.', s: { obiecte: FAM } },
  { c: 'B', poza: 'arata', t: 'Deprinderile de stabilitate au nume exacte: îndoirea, întinderea, răsucirea, întoarcerea și balansarea.', s: { obiecte: STAB } },
  { c: 'B', poza: 'arata', t: 'Mai știm pozițiile fundamentale: stând, pe genunchi, șezând, culcat și atârnat. Din ele se formează pozițiile derivate, de exemplu ghemuit, stând depărtat sau culcat facial.', s: { obiecte: POZ } },
  { c: 'B', q: { text: 'Mersul pe o bârnă joasă, cu brațele lateral, exersează mai ales...', var: ['stabilitatea', 'manipularea', 'aruncarea'], corect: 'stabilitatea', bine: 'Corect! Greul e să-ți ții echilibrul.', rau: 'Te deplasezi, dar greul e echilibrul. De aceea stația ține de stabilitate.' }, s: { obiecte: FAM } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: facem stabilitatea cu obiecte și cu partener, învățăm posturile ortostatice și starturile, construim parcursuri și organizăm întreceri drepte.' },

  // Stabilitatea cu obiecte
  { cap: 2, c: 'B', poza: 'arata', t: 'Stabilitatea cu obiecte. Folosim mingea, bastonul sau cercul.', s: { obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Îndoirea: ținem mingea cu ambele mâini și o ducem până la vârfuri, cu genunchii întinși sau ușor îndoiți. Întinderea: o ridicăm sus, deasupra capului, chiar pe vârfuri.', s: { obiecte: lum(OBIECT, ['o1', 'o2']) } },
  { c: 'B', poza: 'arata', t: 'Răsucirea: dăm mingea lateral, cu picioarele pe loc; se rotește doar trunchiul. Întoarcerea: tot corpul își schimbă direcția, cu mingea în mâini. Balansarea: mingea sau bastonul se mișcă înainte și înapoi, ca un pendul.', s: { obiecte: lum(OBIECT, ['o3', 'o4', 'o5']) } },
  { c: 'C', poza: 'gandeste', t: 'Cum deosebesc răsucirea de întoarcere?' },
  { c: 'B', poza: 'arata', t: 'Uită-te la picioare. Dacă stau pe loc și se rotește doar trunchiul, e răsucire. Dacă se mută și picioarele, iar tot corpul privește în altă direcție, e întoarcere.', s: { obiecte: lum(STAB, ['d3', 'd4']) } },
  { c: 'B', q: { text: 'Coloana stă unul în spatele altuia. Dai mingea printre picioare celui din spate. Ce mișcare faci?', var: ['îndoire', 'întindere', 'balansare'], corect: 'îndoire', bine: 'Bravo! Te apleci ca să dai mingea printre picioare.', rau: 'Printre picioare ne aplecăm, deci facem o îndoire. Pe deasupra capului ar fi întindere.' }, s: { obiecte: lum(OBIECT, 'o1') } },
  { c: 'B', q: { text: 'Bastonul se mișcă înainte și înapoi, ca un pendul. Ce mișcare este?', var: ['balansare', 'răsucire', 'întoarcere'], corect: 'balansare', bine: 'Corect! Ca un pendul înseamnă balansare.', rau: 'Mișcarea înainte și înapoi, ca a unui pendul, se numește balansare.' }, s: { obiecte: lum(OBIECT, 'o5') } },

  // Stabilitatea cu partener
  { cap: 3, c: 'B', poza: 'arata', t: 'Stabilitatea cu partener. Spate în spate, ne dăm mingea prin răsucire, o dată pe dreapta, o dată pe stânga.', s: { obiecte: lum(PARTENER, ['p1', 'p4']) } },
  { c: 'B', poza: 'arata', t: 'Față în față, ne ținem de mâini și ne îndoim împreună, încet. Umăr lângă umăr, balansăm brațele în același ritm.', s: { obiecte: lum(PARTENER, ['p2', 'p3', 'p5', 'p6']) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă partenerul meu e mai rapid?' },
  { c: 'B', poza: 'arata', t: 'Atunci vă potriviți ritmul: vă priviți, numărați cu voce tare și nu trageți unul de altul. Exercițiile cu partener ne învață să cooperăm, adică să lucrăm împreună spre același scop.' },
  { c: 'B', q: { text: 'Stai spate în spate cu colegul și îi dai mingea pe lângă șold. Ce mișcare faci?', var: ['răsucire', 'întoarcere', 'întindere'], corect: 'răsucire', bine: 'Corect! Trunchiul se rotește, picioarele stau pe loc.', rau: 'Picioarele stau pe loc, iar trunchiul se rotește: e o răsucire.' }, s: { obiecte: lum(PARTENER, 'p4') } },

  // Posturi, rostogoliri, starturi
  { cap: 4, c: 'B', poza: 'arata', t: 'Un cuvânt nou: postura ortostatică, adică poziția în picioare, cu corpul drept. Exemple: stând, stând depărtat, stând pe vârfuri, stând pe un picior.', s: { obiecte: POSTURI } },
  { c: 'B', poza: 'arata', t: 'Partea pe care ne sprijinim se numește bază de sprijin. Stând depărtat, baza e mare și echilibrul e ușor. Pe un picior, pe vârf, baza e mică și echilibrul e greu.', s: { obiecte: lum(POSTURI, 'bz') } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă: stai pe un picior, cu brațele lateral, cât numeri încet până la zece, apoi schimbă piciorul. Lângă tine să fie loc liber și un perete de care te poți sprijini.', s: { obiecte: lum(POSTURI, 's4') } },
  { c: 'B', q: { text: 'În care postură echilibrul e cel mai ușor?', var: ['stând depărtat', 'pe un picior', 'pe vârfuri'], corect: 'stând depărtat', bine: 'Bravo! Baza de sprijin e mare.', rau: 'Cu picioarele depărtate, baza de sprijin e mare, deci echilibrul e cel mai ușor.' }, s: { obiecte: POSTURI } },
  { c: 'B', poza: 'arata', t: 'Rostogolirile pot fi o stație de parcurs. Ele se fac doar la ora de sport, pe saltea, cu profesorul lângă stație, cu bărbia în piept și corpul ghemuit.', s: { obiecte: ROST } },
  { c: 'C', poza: 'gandeste', t: 'Pot să exersez rostogolirea acasă, pe pat?' },
  { c: 'B', poza: 'arata', t: 'Nu. Patul nu e o saltea de sport, iar fără profesor te poți lovi la gât sau la cap. Acasă exersezi doar echilibrul pe loc, lângă un perete.', s: { obiecte: lum(ROST, 'r4') } },
  { c: 'B', poza: 'arata', t: 'Starturile: ștafeta poate porni din picioare, din ghemuit, din șezând sau din culcat. La semnal ne ridicăm cât mai iute și pornim. Așa antrenăm reacția, ridicarea rapidă și echilibrul.', s: { obiecte: STARTURI } },
  { c: 'B', q: { text: 'Care este o postură ortostatică?', var: ['stând pe vârfuri', 'șezând', 'culcat'], corect: 'stând pe vârfuri', bine: 'Corect! E o poziție în picioare, cu corpul drept.', rau: 'Ortostatic înseamnă în picioare. Șezând și culcat nu sunt posturi ortostatice.' }, s: { obiecte: POSTURI } },

  // Parcursul aplicativ
  { cap: 5, c: 'B', poza: 'arata', t: 'Un parcurs aplicativ este un traseu cu mai multe stații, în care folosim deprinderile învățate. Îl numim aplicativ pentru că aplicăm, adică folosim, ce știm deja.', s: { obiecte: PARCURS } },
  { c: 'B', poza: 'arata', t: 'Cum îl construim? Punem stații din toate cele trei familii, lăsăm loc liber între ele, fiecare echipă are culoarul ei, iar la rostogoliri sunt saltele. Jalonul de întoarcere îl ocolim toți pe aceeași parte.', s: { obiecte: CONSTR } },
  { c: 'B', q: { text: 'La stația a doua faci slalom printre jaloane. Ce familie de deprinderi exersezi?', var: ['locomoția', 'manipularea', 'stabilitatea'], corect: 'locomoția', bine: 'Bravo! Alergi printre jaloane, deci te deplasezi.', rau: 'Slalomul e alergare printre jaloane, adică deplasare: locomoție.' }, s: { obiecte: lum(PARCURS, 'q2') } },
  { c: 'B', q: { text: 'La stația a treia mergi pe linie, pe vârfuri, cu mingea sus. Ce exersezi?', var: ['echilibrul și întinderea', 'aruncarea și prinderea', 'târârea'], corect: 'echilibrul și întinderea', bine: 'Corect! Pe vârfuri, cu mingea sus, lucrezi stabilitatea.', rau: 'Pe vârfuri, pe linie, cu mingea sus, lucrezi echilibrul și întinderea, adică stabilitatea.' }, s: { obiecte: lum(PARCURS, 'q3') } },

  // Ștafeta pe echipe
  { cap: 6, c: 'B', poza: 'arata', t: 'Ștafeta este o întrecere pe echipe în care copiii aleargă pe rând, iar fiecare preia ștafeta de la colegul dinainte. Știi deja ștafeta simplă, cu obiect și în suveică. Acum facem și ștafete-parcurs, cu stații.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Regulile: echipe egale și ture egale. Pornim doar după predare: atingerea palmei sau obiectul dat în mână. Stația sărită se reface, iar decizia arbitrului se respectă.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Într-o întrecere avem și roluri: arbitrul urmărește regulile, căpitanul își organizează echipa și o încurajează, iar un coleg notează rezultatele. Rolurile se schimbă, ca fiecare să le încerce pe toate.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Fair-play înseamnă joc corect: respectăm regulile, colegii și adversarii, recunoaștem greșelile și ne felicităm la final, oricine ar câștiga.' },
  { c: 'B', q: { text: 'Echipa ta are cinci copii, celelalte câte șase. Cum facem întrecerea dreaptă?', var: ['un coleg mai aleargă o tură', 'echipa mică pleacă prima', 'nu schimbăm nimic'], corect: 'un coleg mai aleargă o tură', bine: 'Corect! Toate echipele fac același număr de ture.', rau: 'Toate echipele trebuie să facă același număr de ture. În echipa mai mică, un coleg aleargă de două ori.' }, s: { obiecte: lum(REGULI, 'r1') } },
  { c: 'B', q: { text: 'Ce face căpitanul echipei?', var: ['își organizează și încurajează echipa', 'decide penalizările', 'aleargă în locul tuturor'], corect: 'își organizează și încurajează echipa', bine: 'Bravo! Penalizările le decide arbitrul.', rau: 'Căpitanul organizează și încurajează echipa. Penalizările le dă arbitrul.' }, s: { obiecte: lum(ROLURI, 'a2') } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Capcanele ștafetei: pornim înainte de predare, aruncăm obiectul spre coleg în loc să-l dăm în mână sau tăiem drumul pe lângă jalon.', s: { obiecte: lum(CAPC, ['g1', 'g2', 'g3']) } },
  { c: 'B', poza: 'arata', t: 'Alte capcane: sărim o stație ca să câștigăm, ne certăm cu arbitrul sau ne rostogolim fără saltea. Iar dacă amețim sau ne doare ceva, ne oprim și spunem profesorului: sănătatea vine întâi.', s: { obiecte: lum(CAPC, ['g4', 'g5', 'g6']) } },
  { c: 'B', q: { text: 'Colegul îți aruncă mingea de la câțiva pași. E o predare corectă?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Obiectul se dă din mână în mână.', rau: 'Nu e corect. Obiectul aruncat poate cădea sau poate lovi pe cineva.' } },
  { c: 'B', q: { text: 'Arbitrul spune că ai pornit înainte de predare. Ce faci?', var: ['mă întorc și repornesc', 'mă cert cu el', 'continui oricum'], corect: 'mă întorc și repornesc', bine: 'Bravo! Respectăm decizia arbitrului.', rau: 'Decizia arbitrului se respectă. Ne întoarcem și pornim corect.' }, s: { obiecte: lum(CAPC, 'g5') } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! Organizăm o întrecere în clasă, cu patru echipe egale, formate prin numărătoare. Stabilim un punctaj doar pentru clasa noastră: locul întâi, patru puncte, al doilea, trei, al treilea, două, al patrulea, unul. Fiecare penalizare scade un punct.', s: { obiecte: PUNCT } },
  { c: 'B', poza: 'arata', t: 'Rezultatele: Roșii au sosit primii, cu două penalizări. Albaștrii, pe locul al doilea, fără penalizări. Verzii, pe locul al treilea, tot fără penalizări. Galbenii, pe locul al patrulea, cu o penalizare.', s: { obiecte: REZ } },
  { c: 'B', q: { text: 'Cine câștigă întrecerea?', var: ['Albaștrii', 'Roșii', 'Verzii'], corect: 'Albaștrii', bine: 'Corect! Albaștrii au trei puncte, Roșii doar două. Câștigă echipa rapidă și corectă.', rau: 'Roșii au patru minus două, adică două puncte. Albaștrii au trei puncte, fără penalizări, deci câștigă.' }, s: { obiecte: REZ } },
  { c: 'B', poza: 'bucuros', t: 'La final, echipele își dau mâna și se felicită. Echipa care a pierdut nu caută un vinovat, ci se gândește ce poate face mai bine data viitoare.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Trei familii: locomoție, manipulare, stabilitate.', 'Stabilitatea: îndoire, întindere, răsucire, întoarcere, balansare.', 'Le facem cu obiecte și cu partener, în același ritm.', 'Postura ortostatică: în picioare, cu corpul drept.', 'Rostogoliri doar pe saltea, cu profesorul.', 'Starturi din picioare, ghemuit, șezând, culcat.', 'Ștafeta: pornesc după predare, refac stația sărită, respect arbitrul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['ortostatic: în picioare, cu corpul drept', 'bază de sprijin: partea pe care ne sprijinim', 'parcurs aplicativ: traseu cu stații', 'ștafetă: întrecere în care alergăm pe rând', 'penalizare: punct scăzut pentru o greșeală', 'fair-play: joc corect, cu respect'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Deprinderile sunt de trei familii: locomoție (ne deplasăm), manipulare (lucrăm cu un obiect), stabilitate (ne controlăm corpul).',
    'Deprinderile de stabilitate: îndoirea, întinderea, răsucirea (se rotește trunchiul), întoarcerea (se rotește tot corpul), balansarea (ca un pendul).',
    'Le facem și cu obiecte (minge, baston, cerc) și cu partener, potrivindu-ne ritmul.',
    'Postura ortostatică este poziția în picioare, cu corpul drept. Cu cât baza de sprijin e mai mică, cu atât echilibrul e mai greu.',
    'Rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul.',
    'Starturile pot fi din picioare, din ghemuit, din șezând sau din culcat.',
    'Parcursul aplicativ are stații din toate familiile, loc liber între ele și culoare separate.',
    'La ștafetă: echipe și ture egale, pornim după predare, refacem stația sărită, respectăm arbitrul și ne felicităm la final.',
  ],
  cuvinte: [
    { cuvant: 'ortostatic', sens: 'în picioare, cu corpul drept' },
    { cuvant: 'bază de sprijin', sens: 'partea corpului pe care ne sprijinim' },
    { cuvant: 'parcurs aplicativ', sens: 'traseu cu stații în care folosim deprinderile învățate' },
    { cuvant: 'ștafetă', sens: 'întrecere pe echipe în care alergăm pe rând' },
    { cuvant: 'penalizare', sens: 'punct scăzut pentru o greșeală' },
    { cuvant: 'fair-play', sens: 'joc corect, cu respect pentru reguli și pentru ceilalți' },
  ],
  intrebari: [
    { q: 'Prin ce se deosebește răsucirea de întoarcere?', r: 'La răsucire se rotește doar trunchiul; la întoarcere se rotește tot corpul.' },
    { q: 'Ce este o postură ortostatică? Dă un exemplu.', r: 'Poziția în picioare, cu corpul drept; de exemplu, stând pe vârfuri.' },
    { q: 'Când pornești la ștafetă?', r: 'După predare: când colegul îmi atinge palma sau îmi dă obiectul în mână.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Răsucirea rotește trunchiul, întoarcerea tot corpul, balansarea e ca un pendul. Ortostatic înseamnă în picioare, cu corpul drept. La ștafetă pornim după predare și respectăm regulile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Alergarea și săritura sunt deprinderi de...', null, 'locomoție', ['manipulare', 'stabilitate'], 'Ne deplasăm, deci e locomoție.'),
    e('Ridici mingea sus, deasupra capului. Ce mișcare faci?', null, 'întindere', ['îndoire', 'răsucire'], 'Ne lungim corpul în sus: întindere.'),
    e('Postura ortostatică înseamnă...', null, 'în picioare, cu corpul drept', ['culcat pe spate', 'șezând'], 'Ortostatic: în picioare.'),
    e('La ștafetă, obiectul se dă...', null, 'din mână în mână', ['aruncat de departe', 'rostogolit pe jos'], 'Obiectul aruncat poate cădea sau lovi pe cineva.'),
    // mediu
    e('Mingea se mișcă înainte și înapoi, ca un pendul. Aceasta este...', null, 'balansarea', ['întoarcerea', 'întinderea'], 'Ca un pendul: balansare.'),
    e('Tot corpul își schimbă direcția, cu mingea în mâini. Aceasta este...', null, 'întoarcerea', ['răsucirea', 'îndoirea'], 'La întoarcere se rotește tot corpul.'),
    e('În ce postură echilibrul e cel mai greu?', null, 'pe un picior', ['stând depărtat', 'stând'], 'Baza de sprijin mică face echilibrul greu.'),
    e('Rostogolirile din parcurs se fac...', null, 'pe saltea, cu profesorul', ['pe podeaua goală', 'acasă, pe pat'], 'Doar la ora de sport, pe saltea.'),
    e('Cine decide penalizările într-o întrecere?', null, 'arbitrul', ['căpitanul', 'oricine vrea'], 'Arbitrul urmărește regulile, iar noi îi respectăm decizia.'),
    e('Un parcurs aplicativ bun are stații din...', null, 'toate cele trei familii', ['doar alergare', 'doar aruncări'], 'Locomoție, manipulare și stabilitate.'),
    // de gândire
    e('O echipă a sosit pe locul 2 (3 puncte) și are 1 penalizare. Câte puncte are?', 'O echipă a sosit pe locul al doilea, cu trei puncte, și are o penalizare. Câte puncte are?', 2, [3, 4], 'Fiecare penalizare scade un punct: trei minus unu fac două.'),
    e('24 de copii fac 4 echipe egale. Câți copii are fiecare echipă?', 'Douăzeci și patru de copii fac patru echipe egale. Câți copii are fiecare echipă?', 6, [4, 8], 'Douăzeci și patru împărțit la patru fac șase.'),
    e('Colegul a sărit o stație și echipa ta a sosit prima. Ce e corect?', null, 'spunem arbitrului', ['tăcem, am câștigat', 'acuzăm altă echipă'], 'Fair-play înseamnă să câștigi corect.'),
    e('Partenerul tău e mai rapid la exercițiul spate în spate. Ce faceți?', null, 'ne potrivim ritmul', ['fiecare merge cum vrea', 'renunțăm'], 'Cu partener, ne privim, numărăm împreună și ne potrivim ritmul.'),
  ];
}
