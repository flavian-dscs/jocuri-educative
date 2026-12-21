// Educație fizică, clasa a IV-a (varianta Aprofundată): Parcursuri aplicative și ștafete pe echipe – cele trei familii
// de deprinderi; deprinderile de stabilitate (îndoire, întindere, răsucire, întoarcere, balansare) cu obiecte și cu
// partener; posturile ortostatice și baza de sprijin; rostogolirile ca stație, doar pe saltea, cu profesorul; starturile
// din poziții diferite; cum se construiește un parcurs aplicativ; regulile ștafetei și ale întrecerii pe echipe
// (predarea, ture egale, stația sărită, arbitrul, punctajul); exersăm; capcanele; aplicăm: o întrecere cu punctaj și
// fair-play. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-parcursuri-stafete-complet', baza: 'cl4-sport-parcursuri-stafete', titlu: 'Parcursuri aplicative și ștafete pe echipe', icon: '🏁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-parcursuri-stafete'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const FAM = coloanaCuv([['f1', 'LOCOMOȚIE: mă deplasez'], ['f2', 'MANIPULARE: lucrez cu un obiect'], ['f3', 'STABILITATE: îmi controlez corpul']], 100, { m: 23, bg: '#fde68a' }, 85);
const OBIECT = coloanaCuv([
  ['o1', '🏐 îndoire: duc mingea la vârfuri'],
  ['o2', '🏐 întindere: mingea sus, deasupra capului'],
  ['o3', '🏐 răsucire: dau mingea lateral'],
  ['o4', '🔄 întoarcere: tot corpul, cu mingea'],
  ['o5', '🏐 balansare: mingea ca un pendul'],
], 50, { m: 20, bg: '#e0f2fe' }, 64);
const PARTENER = [
  ...rand([['p1', '🧍', 'spate în spate'], ['p2', '🤝', 'față în față'], ['p3', '👫', 'umăr lângă umăr']], 100, { m: 80, cls: 'ingust' }),
  et('p4', 'spate în spate: mingea prin răsucire', 312, 230, '#bbf7d0', 20),
  et('p5', 'față în față: ne îndoim ținându-ne de mâini', 312, 290, '#bbf7d0', 20),
];
const POSTURI = [
  et('pt', 'Posturi ortostatice: în picioare, corpul drept', 312, 40, '#ffffff', 20),
  ...rand([['s1', '🧍', 'stând'], ['s2', '🙆', 'stând depărtat'], ['s3', '🩰', 'pe vârfuri'], ['s4', '🦩', 'pe un picior']], 150, { m: 70, cls: 'ingust' }),
  et('bz', 'sprijin mai mic → echilibru mai greu', 312, 300, '#fef9c3', 20),
];
const STARTURI = [...rand([['t1', '🧍', 'din picioare'], ['t2', '🧎', 'din ghemuit'], ['t3', '🧘', 'din șezând'], ['t4', '🛌', 'din culcat']], 120, { m: 70, cls: 'ingust' }), et('t5', 'la semnal: mă ridic iute și pornesc', 312, 290, '#bfdbfe', 21)];
const CONSTR = coloanaCuv([['c1', 'stații din toate cele trei familii'], ['c2', 'loc liber între stații'], ['c3', 'fiecare echipă pe culoarul ei'], ['c4', 'saltele la rostogoliri'], ['c5', 'ocolim jalonul pe aceeași parte']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const REGULI = coloanaCuv([['r1', 'echipe egale, ture egale'], ['r2', 'pornesc după atingerea palmei'], ['r3', 'obiectul: din mână în mână'], ['r4', 'stație sărită: o refac'], ['r5', 'respectăm decizia arbitrului']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const PARCURS = coloanaCuv([['q1', '1. start din șezând, la fluier'], ['q2', '2. slalom printre jaloane'], ['q3', '3. pe linie, pe vârfuri, mingea sus'], ['q4', '4. rostogolire pe saltea'], ['q5', '5. aruncare la țintă, apoi predarea']], 60, { m: 21, bg: '#fde68a' }, 64);
const CAPC = coloanaCuv([['g1', '✖ pornesc înainte de predare'], ['g2', '✖ arunc obiectul spre coleg'], ['g3', '✖ tai drumul pe lângă jalon'], ['g4', '✖ sar o stație ca să câștig'], ['g5', '✖ mă cert cu arbitrul'], ['g6', '✖ mă rostogolesc fără saltea']], 45, { m: 20, bg: '#fecdd3' }, 56);
const PUNCT = coloanaCuv([['l1', 'Locul 1: 4 puncte'], ['l2', 'Locul 2: 3 puncte'], ['l3', 'Locul 3: 2 puncte'], ['l4', 'Locul 4: 1 punct'], ['pen', 'Fiecare penalizare: minus 1 punct']], 60, { m: 22, bg: '#f1f5f9' }, 60);
const REZ = coloanaCuv([['z1', 'Roșii: locul 1, 2 penalizări'], ['z2', 'Albaștrii: locul 2, nicio penalizare'], ['z3', 'Verzii: locul 3, nicio penalizare'], ['z4', 'Galbenii: locul 4, 1 penalizare']], 80, { m: 21, bg: '#f1f5f9' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg cum se face o întrecere pe echipe: ce mișcări punem în parcurs, cum le facem cu obiecte și cu partener, din ce poziții pornim și ce reguli respectăm.', s: { obiecte: [{ k: 'd', e: '🏁', m: 120, x: 312, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Ce știm deja? Deprinderile sunt de trei familii. Locomoția ne deplasează, manipularea lucrează cu un obiect, iar stabilitatea ne controlează corpul. Un parcurs bun le are pe toate trei.', s: { obiecte: FAM } },
  { c: 'C', poza: 'gandeste', t: 'Și ce e nou la clasa a patra?' },
  { c: 'B', poza: 'arata', t: 'Facem mișcările de stabilitate cu obiecte și cu partener, învățăm posturile ortostatice, starturi din poziții diferite și regulile unei întreceri drepte. Dar întâi, ca înainte de orice întrecere, ne încălzim.' },
  { c: 'B', q: { text: 'Aruncarea mingii la țintă face parte din familia...', var: ['manipulării', 'locomoției', 'stabilității'], corect: 'manipulării', bine: 'Corect! Lucrăm cu un obiect, mingea.', rau: 'Când lucrăm cu un obiect, cum e mingea, folosim manipularea.' }, s: { obiecte: lum(FAM, 'f2') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Deprinderile de stabilitate cu obiecte. Îndoirea: ținem mingea cu ambele mâini și o ducem până la vârfuri. Întinderea: o ridicăm sus, deasupra capului, chiar pe vârfuri. Răsucirea: o dăm lateral, cu picioarele pe loc.', s: { obiecte: lum(OBIECT, ['o1', 'o2', 'o3']) } },
  { c: 'B', poza: 'arata', t: 'Întoarcerea: tot corpul își schimbă direcția, cu mingea în mâini. Balansarea: mingea sau bastonul se mișcă înainte și înapoi, ca un pendul.', s: { obiecte: lum(OBIECT, ['o4', 'o5']) } },
  { c: 'B', q: { text: 'Coloana stă unul în spatele altuia. Dai mingea pe deasupra capului celui din spate. Ce mișcare faci?', var: ['întindere', 'îndoire', 'balansare'], corect: 'întindere', bine: 'Bravo! Ridici mingea sus, deci te întinzi.', rau: 'Pe deasupra capului ne lungim corpul în sus: e o întindere. Printre picioare ar fi îndoire.' }, s: { obiecte: lum(OBIECT, 'o2') } },
  { c: 'B', poza: 'arata', t: 'Cu partener: spate în spate, ne dăm mingea prin răsucire, o dată pe dreapta, o dată pe stânga. Față în față, ne ținem de mâini și ne îndoim împreună, încet. Umăr lângă umăr, balansăm brațele în același ritm.', s: { obiecte: PARTENER } },
  { c: 'B', poza: 'arata', t: 'Cu partener e mai greu, pentru că trebuie să potrivim ritmul. Îl privim, îl ascultăm și nu tragem de el. Așa învățăm să cooperăm.' },
  { c: 'B', q: { text: 'Stai spate în spate cu colegul și îi dai mingea pe lângă șold. Ce mișcare faci?', var: ['răsucire', 'întoarcere', 'întindere'], corect: 'răsucire', bine: 'Corect! Trunchiul se rotește, picioarele stau pe loc.', rau: 'Picioarele stau pe loc, iar trunchiul se rotește: e o răsucire. La întoarcere se rotește tot corpul.' }, s: { obiecte: lum(PARTENER, 'p4') } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt nou: postura ortostatică, adică poziția în picioare, cu corpul drept. Stând, stând depărtat, pe vârfuri, pe un picior. Partea pe care stăm se numește bază de sprijin. Cu cât e mai mică, cu atât echilibrul e mai greu.', s: { obiecte: POSTURI } },
  { c: 'B', q: { text: 'În care postură echilibrul e cel mai greu?', var: ['pe un picior, pe vârf', 'stând depărtat', 'stând, cu tălpile pe sol'], corect: 'pe un picior, pe vârf', bine: 'Bravo! Baza de sprijin e foarte mică.', rau: 'Cu cât sprijinul e mai mic, cu atât echilibrul e mai greu. Pe un picior, pe vârf, sprijinul e cel mai mic.' }, s: { obiecte: lum(POSTURI, 'bz') } },
  { c: 'B', poza: 'arata', t: 'Rostogolirile pot fi o stație de parcurs. Ele se fac doar la ora de sport, pe saltea, cu bărbia în piept și cu profesorul lângă noi. Niciodată acasă, singuri.' },
  { c: 'B', poza: 'arata', t: 'Starturile: ștafeta poate porni din picioare, din ghemuit, din șezând sau din culcat. La semnal ne ridicăm cât mai iute și pornim. Așa antrenăm reacția și echilibrul.', s: { obiecte: STARTURI } },
  { c: 'B', poza: 'arata', t: 'Cum construim un parcurs aplicativ? Punem stații din toate cele trei familii, lăsăm loc liber între ele, fiecare echipă are culoarul ei, iar la rostogoliri sunt saltele. Jalonul de întoarcere îl ocolim toți pe aceeași parte.', s: { obiecte: CONSTR } },
  { c: 'B', poza: 'arata', t: 'Regulile ștafetei: echipe egale și ture egale. Pornim doar după ce colegul ne atinge palma, iar obiectul îl dăm din mână în mână. Stația sărită se reface, iar decizia arbitrului se respectă.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Echipa ta are cinci copii, celelalte câte șase. Cum facem întrecerea dreaptă?', var: ['un coleg mai aleargă o tură', 'echipa mică pleacă prima', 'nu schimbăm nimic'], corect: 'un coleg mai aleargă o tură', bine: 'Corect! Toate echipele fac același număr de ture.', rau: 'Toate echipele trebuie să facă același număr de ture. În echipa mai mică, un coleg aleargă de două ori.' }, s: { obiecte: lum(REGULI, 'r1') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu. Construiește o stație de stabilitate cu partener pentru parcursul nostru.', s: { obiecte: PARTENER } },
  { c: 'C', poza: 'gandeste', t: 'Stăm spate în spate și ne dăm mingea cât mai repede, fiecare cum poate.' },
  { c: 'B', poza: 'arata', t: 'Ideea e bună, dar stabiliți un sens: o dată pe dreapta, o dată pe stânga, în același ritm. Altfel vă ciocniți mâinile și scăpați mingea. Întâi corect, apoi mai repede.', s: { obiecte: lum(PARTENER, 'p4') } },
  { c: 'C', poza: 'gandeste', t: 'Și pun o rostogolire la capăt, direct pe podea, ca să fie mai rapid.' },
  { c: 'B', poza: 'arata', t: 'Rostogolirea doar pe saltea, cu profesorul lângă stație. Podeaua tare ne poate lovi capul sau spatele.', s: { obiecte: lum(CONSTR, 'c4') } },
  { c: 'B', q: { text: 'Pornești din culcat, la fluier. Ce antrenezi în plus față de startul din picioare?', var: ['ridicarea iute și echilibrul', 'aruncarea', 'prinderea'], corect: 'ridicarea iute și echilibrul', bine: 'Bravo! Te ridici repede și pornești fără să cazi.', rau: 'Din culcat trebuie să te ridici iute și să rămâi în echilibru, apoi să pornești.' }, s: { obiecte: lum(STARTURI, 't4') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele ștafetei: pornim înainte de predare, aruncăm obiectul spre coleg în loc să-l dăm în mână sau tăiem drumul pe lângă jalon.', s: { obiecte: lum(CAPC, ['g1', 'g2', 'g3']) } },
  { c: 'B', q: { text: 'Colegul îți aruncă mingea de la câțiva pași. E o predare corectă?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Obiectul se dă din mână în mână.', rau: 'Nu e corect. Obiectul aruncat poate cădea sau poate lovi pe cineva. Îl dăm din mână în mână.' } },
  { c: 'B', poza: 'arata', t: 'Alte capcane: sărim o stație ca să câștigăm, ne certăm cu arbitrul sau ne rostogolim fără saltea. Iar dacă amețim sau ne doare ceva, ne oprim și spunem profesorului: sănătatea vine întâi.', s: { obiecte: lum(CAPC, ['g4', 'g5', 'g6']) } },
  { c: 'B', q: { text: 'Arbitrul spune că ai pornit înainte de predare. Ce faci?', var: ['mă întorc și repornesc', 'mă cert cu el', 'continui oricum'], corect: 'mă întorc și repornesc', bine: 'Bravo! Respectăm decizia arbitrului.', rau: 'Decizia arbitrului se respectă. Ne întoarcem și pornim corect.' }, s: { obiecte: lum(CAPC, 'g5') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Organizăm o întrecere în clasă, cu patru echipe egale și parcursul acesta. Echipele le facem prin numărătoare, nu după cine aleargă mai repede.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'La stația a treia mergi pe linie, pe vârfuri, cu mingea sus. Ce deprinderi exersezi?', var: ['echilibrul și întinderea', 'aruncarea și prinderea', 'târârea'], corect: 'echilibrul și întinderea', bine: 'Corect! Stai pe vârfuri și te întinzi cu mingea sus.', rau: 'Pe vârfuri, pe linie, cu mingea sus, lucrezi echilibrul și întinderea, adică stabilitatea.' }, s: { obiecte: lum(PARCURS, 'q3') } },
  { c: 'B', poza: 'arata', t: 'Punctajul îl stabilim noi, pentru clasa noastră: locul întâi primește patru puncte, al doilea trei, al treilea două, al patrulea unul. Fiecare penalizare, de exemplu o predare greșită, scade un punct.', s: { obiecte: PUNCT } },
  { c: 'B', poza: 'arata', t: 'Rezultatele: Roșii au sosit primii, cu două penalizări. Albaștrii, pe locul al doilea, fără penalizări. Verzii, pe locul al treilea, tot fără penalizări. Galbenii, pe locul al patrulea, cu o penalizare.', s: { obiecte: REZ } },
  { c: 'B', q: { text: 'Cine câștigă întrecerea?', var: ['Albaștrii', 'Roșii', 'Verzii'], corect: 'Albaștrii', bine: 'Corect! Albaștrii au trei puncte, Roșii doar două. Câștigă echipa rapidă și corectă.', rau: 'Roșii au patru minus două, adică două puncte. Albaștrii au trei puncte, fără penalizări, deci câștigă.' }, s: { obiecte: REZ } },
  { c: 'B', poza: 'bucuros', t: 'La final, echipele își dau mâna și se felicită. Câștigă toți cei care au respectat regulile și s-au încurajat.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce face un parcurs bun și o întrecere dreaptă.', s: { obiecte: [], card: { titlu: '⭐ Parcursuri și ștafete', randuri: ['Stabilitatea: îndoire, întindere, răsucire, întoarcere, balansare.', 'Cu obiecte și cu partener, în același ritm.', 'Postura ortostatică: în picioare, cu corpul drept.', 'Starturi din picioare, ghemuit, șezând, culcat.', 'Rostogoliri doar pe saltea, cu profesorul.', 'Pornesc după predare, refac stația sărită, respect arbitrul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Răsucirea rotește trunchiul, întoarcerea tot corpul, balansarea e ca un pendul. Ortostatic înseamnă în picioare, cu corpul drept. La ștafetă pornim după predare și respectăm regulile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ducerea mingii până la vârfuri este o...', null, 'îndoire', ['întindere', 'balansare'], 'Când ne aplecăm, facem o îndoire.'),
    b('Postura ortostatică înseamnă...', null, 'în picioare, cu corpul drept', ['culcat pe spate', 'șezând'], 'Ortostatic: în picioare, corpul vertical.'),
    b('La ștafetă, obiectul se dă...', null, 'din mână în mână', ['aruncat de departe', 'rostogolit pe jos'], 'Obiectul aruncat poate cădea sau lovi pe cineva.'),
    // mediu
    e('Tot corpul își schimbă direcția, cu mingea în mâini. Aceasta este...', null, 'întoarcerea', ['răsucirea', 'îndoirea'], 'La întoarcere se rotește tot corpul, cu tot cu picioare.'),
    e('În ce postură e echilibrul cel mai ușor?', null, 'stând depărtat', ['pe un picior', 'pe vârfuri'], 'Baza de sprijin mare face echilibrul ușor.'),
    e('Rostogolirile din parcurs se fac...', null, 'pe saltea, cu profesorul', ['pe podeaua goală', 'acasă, singur'], 'Doar la ora de sport, pe saltea.'),
    e('Un parcurs aplicativ bun are stații din...', null, 'toate cele trei familii', ['doar alergare', 'doar aruncări'], 'Locomoție, manipulare și stabilitate, toate trei.'),
    // de gândire
    e('O echipă a sosit pe locul 2 (3 puncte) și are 1 penalizare. Câte puncte are?', 'O echipă a sosit pe locul al doilea, cu trei puncte, și are o penalizare. Câte puncte are?', 2, [3, 4], 'Fiecare penalizare scade un punct: trei minus unu fac două.'),
    e('Colegul a sărit o stație și echipa ta a sosit prima. Ce e corect?', null, 'spunem arbitrului', ['tăcem, am câștigat', 'acuzăm altă echipă'], 'Fair-play înseamnă să câștigi corect. Stația sărită se penalizează.'),
  ];
}
