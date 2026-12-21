// Educație fizică, clasa a IV-a: deprinderile de stabilitate (îndoire, întindere, răsucire, întoarcere, balansare) cu
// obiecte și cu partener; posturile ortostatice; rostogolirile ca stație (doar pe saltea, cu profesorul); starturile
// din poziții diferite; parcursurile aplicative și ștafetele ca întrecere pe echipe, cu reguli și fair-play. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-parcursuri-stafete', titlu: 'Parcursuri aplicative și ștafete pe echipe', icon: '🏁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-parcursuri-stafete'] };
export const CAPITOLE = ['Pornim', 'Stabilitatea', 'Posturi și starturi', 'Întrecerea pe echipe', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const FAM = coloanaCuv([['f1', 'LOCOMOȚIE: mă deplasez'], ['f2', 'MANIPULARE: lucrez cu un obiect'], ['f3', 'STABILITATE: îmi controlez corpul']], 100, { m: 23, bg: '#fde68a' }, 85);
const OBIECT = coloanaCuv([
  ['o1', '🏐 îndoire: duc mingea la vârfuri'],
  ['o2', '🏐 întindere: mingea sus, deasupra capului'],
  ['o3', '🏐 răsucire: dau mingea lateral'],
  ['o4', '🔄 întoarcere: tot corpul, cu mingea'],
  ['o5', '🏐 balansare: mingea ca un pendul'],
], 50, { m: 20, bg: '#e0f2fe' }, 64);
const PARTENER = [
  ...rand([['p1', '🧍', 'spate în spate'], ['p2', '🤝', 'față în față'], ['p3', '👫', 'umăr lângă umăr']], 110, { m: 80, cls: 'ingust' }),
  et('p4', 'potrivim ritmul cu partenerul', 312, 290, '#bbf7d0', 21),
];
const POSTURI = [
  et('pt', 'Posturi ortostatice: în picioare, corpul drept', 312, 40, '#ffffff', 20),
  ...rand([['s1', '🧍', 'stând'], ['s2', '🙆', 'stând depărtat'], ['s3', '🩰', 'pe vârfuri'], ['s4', '🦩', 'pe un picior']], 160, { m: 70, cls: 'ingust' }),
];
const STARTURI = rand([['t1', '🧍', 'din picioare'], ['t2', '🧎', 'din ghemuit'], ['t3', '🧘', 'din șezând'], ['t4', '🛌', 'din culcat']], 140, { m: 70, cls: 'ingust' });
const PARCURS = coloanaCuv([['q1', '1. start din șezând, la fluier'], ['q2', '2. slalom printre jaloane'], ['q3', '3. pe linie, pe vârfuri, mingea sus'], ['q4', '4. rostogolire pe saltea'], ['q5', '5. aruncare la țintă, apoi predarea']], 60, { m: 21, bg: '#fde68a' }, 64);
const REGULI = coloanaCuv([['r1', 'echipe egale, ture egale'], ['r2', 'pornesc după atingerea palmei'], ['r3', 'stație sărită: o refac'], ['r4', 'respectăm decizia arbitrului']], 80, { m: 22, bg: '#bbf7d0' }, 66);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat cele trei familii de deprinderi și numele mișcărilor de stabilitate. Azi le facem cu obiecte și cu partener, învățăm posturile ortostatice și starturile, apoi ne întrecem pe echipe.', s: { obiecte: [{ k: 'd', e: '🏁', m: 120, x: 312, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Să ne amintim: locomoția ne deplasează, manipularea lucrează cu un obiect, iar stabilitatea ne controlează corpul. Un parcurs bun le are pe toate trei.', s: { obiecte: FAM } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Stabilitatea cu obiecte: la îndoire ducem mingea până la vârfuri, la întindere o ridicăm sus, deasupra capului. La răsucire o dăm lateral, cu picioarele pe loc. La întoarcere se rotește tot corpul, iar la balansare mingea se mișcă înainte și înapoi, ca un pendul.', s: { obiecte: OBIECT } },
  { c: 'B', poza: 'arata', t: 'Și cu partener: spate în spate, ne dăm mingea prin răsucire, o dată pe dreapta, o dată pe stânga. Față în față, ne ținem de mâini și ne îndoim împreună. Umăr lângă umăr, balansăm brațele în același ritm.', s: { obiecte: PARTENER } },
  { c: 'B', q: { text: 'Stai spate în spate cu colegul și îi dai mingea pe lângă șold, cu picioarele pe loc. Ce mișcare faci?', var: ['răsucire', 'întoarcere', 'balansare'], corect: 'răsucire', bine: 'Corect! Se rotește doar trunchiul, picioarele stau pe loc.', rau: 'Când picioarele stau pe loc și se rotește trunchiul, facem o răsucire. La întoarcere se rotește tot corpul.' }, s: { obiecte: PARTENER } },
  { c: 'C', poza: 'gandeste', t: 'De ce e mai greu cu partener?' },
  { c: 'B', poza: 'arata', t: 'Pentru că trebuie să potrivești ritmul cu el: nici prea repede, nici prea încet. Îl privești, îl asculți și vă mișcați împreună. Așa învățăm și să cooperăm.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un cuvânt nou: postura ortostatică. Înseamnă poziția în picioare, cu corpul drept. De exemplu: stând, stând depărtat, stând pe vârfuri sau stând pe un picior. Cu cât sprijinul e mai mic, cu atât echilibrul e mai greu.', s: { obiecte: POSTURI } },
  { c: 'B', q: { text: 'Care dintre acestea este o postură ortostatică?', var: ['stând pe vârfuri', 'culcat pe spate', 'șezând'], corect: 'stând pe vârfuri', bine: 'Bravo! E o poziție în picioare, cu corpul drept.', rau: 'Ortostatic înseamnă în picioare, cu corpul drept. Culcat și șezând nu sunt în picioare.' }, s: { obiecte: POSTURI } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă: stai pe un picior, cu brațele lateral, cât numeri încet până la zece. Apoi schimbă piciorul. Lângă tine să fie loc liber și un perete de care te poți sprijini.', s: { obiecte: cu(POSTURI, 's4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Într-un parcurs pot fi și rostogoliri. Ele se fac doar la ora de sport, pe saltea, cu profesorul lângă noi, niciodată acasă singuri.' },
  { c: 'B', poza: 'arata', t: 'Ștafetele pot începe cu starturi diferite: din picioare, din ghemuit, din șezând sau din culcat. La semnal ne ridicăm cât mai iute și pornim.', s: { obiecte: STARTURI } },
  { c: 'B', q: { text: 'Unde facem rostogolirile dintr-un parcurs?', var: ['pe saltea, cu profesorul', 'pe podeaua goală', 'acasă, pe pat'], corect: 'pe saltea, cu profesorul', bine: 'Corect! Salteaua și profesorul ne țin în siguranță.', rau: 'Rostogolirile se fac doar pe saltea, la ora de sport, cu profesorul lângă noi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un parcurs aplicativ leagă mai multe stații, cu mișcări din toate familiile. Iată unul: start din șezând, slalom printre jaloane, mers pe o linie, pe vârfuri, cu mingea sus, o rostogolire pe saltea și o aruncare la țintă.', s: { obiecte: PARCURS } },
  { c: 'B', poza: 'arata', t: 'La ștafeta pe echipe, echipele sunt egale și fac același număr de ture. Fiecare echipă are culoarul ei. Următorul copil pornește doar după ce colegul îi atinge palma sau îi dă obiectul în mână.', s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când pornești la ștafetă?', var: ['după ce colegul îmi atinge palma', 'când colegul e aproape', 'când vreau eu'], corect: 'după ce colegul îmi atinge palma', bine: 'Bravo! Plecarea înainte de predare e o greșeală.', rau: 'Pornim doar după ce colegul ne atinge palma sau ne dă obiectul în mână.' }, s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Întrecerea are reguli: cine sare o stație se întoarce și o face, iar arbitrul, profesorul sau un coleg ales, decide. Îi respectăm decizia și ne încurajăm colegii.', s: { obiecte: cu(REGULI, ['r3', 'r4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă echipa mea pierde?' },
  { c: 'B', poza: 'arata', t: 'Felicitați echipa câștigătoare și vă dați mâna. Apoi discutați ce puteți face mai bine data viitoare, fără să căutați un vinovat.' },
  { c: 'B', q: { text: 'Un coleg din echipa ta sare o stație. Ce e corect?', var: ['se întoarce și o face', 'mergem mai departe', 'ne certăm cu arbitrul'], corect: 'se întoarce și o face', bine: 'Corect! Așa întrecerea rămâne dreaptă.', rau: 'Stația sărită se reface. Câștigăm doar dacă facem tot parcursul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne întrecem corect pe echipe.', s: { obiecte: [], card: { titlu: '⭐ Parcursuri și ștafete', randuri: ['Stabilitatea: îndoire, întindere, răsucire, întoarcere, balansare.', 'Le facem și cu obiecte și cu partener, în același ritm.', 'Postura ortostatică: în picioare, cu corpul drept.', 'Starturi: din picioare, ghemuit, șezând, culcat.', 'Pornesc după predare, refac stația sărită, respect arbitrul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Răsucirea rotește trunchiul, întoarcerea tot corpul, balansarea e ca un pendul. Ortostatic înseamnă în picioare, cu corpul drept. La ștafetă pornim după predare și respectăm regulile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ridici mingea sus, deasupra capului. Ce mișcare faci?', null, 'întindere', ['îndoire', 'răsucire'], 'Când ne lungim corpul în sus, facem o întindere.'),
    e('Postura ortostatică înseamnă...', null, 'în picioare, cu corpul drept', ['culcat pe spate', 'șezând pe saltea'], 'Ortostatic: în picioare, corpul vertical.'),
    e('Mingea se mișcă înainte și înapoi, ca un pendul. Aceasta este...', null, 'balansarea', ['întoarcerea', 'întinderea'], 'Balansarea seamănă cu mișcarea unui pendul.'),
    e('La ștafetă, următorul copil pornește...', null, 'după predare', ['înainte de predare', 'când vrea'], 'Pornim după ce colegul ne atinge palma sau ne dă obiectul.'),
    e('Rostogolirile din parcurs le facem...', null, 'pe saltea, cu profesorul', ['pe asfalt', 'singuri, acasă'], 'Rostogolirile se fac doar pe saltea, la ora de sport.'),
    e('Echipa ta a pierdut întrecerea. Ce faci?', null, 'felicit câștigătorii', ['mă supăr pe colegi', 'cer să se repete'], 'Fair-play: felicităm câștigătorii și ne gândim ce putem face mai bine.'),
    e('Care este un start dintr-o poziție joasă?', null, 'din culcat', ['din picioare', 'din alergare'], 'Din culcat sau din șezând ne ridicăm iute la semnal.'),
  ];
}
