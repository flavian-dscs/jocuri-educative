// Educație pentru sănătate (opțional), clasa a III-a: Medicamentele – folosire corectă și abuz (uzul și abuzul de substanțe: medicamente). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-medicamente', titlu: 'Medicamentele: folosire și abuz', icon: '💊', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-medicamente'] };
export const CAPITOLE = ['Pornim', 'Ce sunt medicamentele', 'Folosirea corectă', 'Abuzul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const FELURI = rand([['ta', '💊', 'tablete'], ['si', '🧴', 'sirop'], ['cr', '🩹', 'creme'], ['pi', '💧', 'picături']], 150, { m: 85 });
const CINE = rand([['me', '🩺', 'medicul'], ['fa', '⚕️', 'farmacistul'], ['pa', '👩', 'părintele']], 150, { m: 95 });
const CUTIE = coloanaCuv([['c1', '🏷️ numele medicamentului'], ['c2', '📄 prospectul: cum se folosește'], ['c3', '📅 termenul de valabilitate']], 90, { m: 22, bg: '#bfdbfe' }, 80);
const ABUZ = coloanaCuv([['a1', '➕ mai mult decât a spus medicul'], ['a2', '🚫 fără să fii bolnav'], ['a3', '🙅 medicamentele altcuiva'], ['a4', '🤫 pe ascuns, fără un adult']], 70, { m: 22, bg: '#fecdd3' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. În mine stau și câteva medicamente. Azi aflăm cum se folosesc ele corect și de ce pot fi periculoase dacă le folosim greșit.' },
  { c: 'C', poza: 'gandeste', t: 'Când am avut răceală, mama mi-a dat un sirop și m-am făcut bine. Deci medicamentele sunt bune, nu?' },
  { c: 'B', poza: 'arata', t: 'Medicamentele ne ajută când suntem bolnavi, dar numai dacă sunt folosite corect. Folosite greșit, ele pot face rău.', s: { obiecte: [{ k: 'med', e: '💊', x: 200, y: 150, m: 110 }, et('aj', 'corect: ne ajută', 200, 290, '#bbf7d0'), { k: 'av', e: '⚠️', x: 424, y: 150, m: 110 }, et('ra', 'greșit: ne fac rău', 424, 290, '#fecdd3')] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Medicamentele sunt substanțe care tratează bolile sau ne ușurează durerea. Pot fi tablete, siropuri, creme sau picături.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Ce medicament îți trebuie și cât să iei hotărăște medicul. Farmacistul ți-l dă și îți explică, iar părintele are grijă să-l iei la timp.', s: { obiecte: CINE } },
  { c: 'B', q: { text: 'Cine hotărăște ce medicament ia un copil bolnav?', var: ['medicul', 'colegul de bancă', 'copilul singur'], corect: 'medicul', bine: 'Corect! Medicul știe ce medicament și cât îți trebuie.', rau: 'Copiii nu aleg singuri medicamentele. Medicul hotărăște, iar părintele ți le dă.' }, s: { obiecte: CINE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima regulă: iei medicamente doar când ți le dă părintele sau alt adult care are grijă de tine. Niciodată {singur}, pe ascuns.', s: { obiecte: [{ k: 'ad', e: '👩', x: 200, y: 150, m: 110 }, { k: 'me', e: '💊', x: 424, y: 150, m: 90 }, et('r1', 'doar de la un adult de încredere', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Pe fiecare cutie scrie numele medicamentului și termenul de valabilitate. Înăuntru este prospectul, o foaie care arată cum se folosește. Adulții le citesc cu atenție.', s: { obiecte: CUTIE } },
  { c: 'B', poza: 'arata', t: 'Medicamentul se ia exact cât a spus medicul. Nu mai mult, nu mai des. Mai mult medicament nu te vindecă mai repede. Din contră, îți poate face rău.', s: { obiecte: [et('ex', 'exact cât a spus medicul', 312, 120, '#bfdbfe', 28), et('nu', 'nu mai mult, nu mai des', 312, 230, '#fecdd3', 28)] } },
  { c: 'B', q: { text: 'Ai luat siropul, dar încă te doare gâtul. Ce faci?', var: ['îi spun părintelui', 'mai beau o lingură, fără să întreb', 'iau o tabletă din sertar'], corect: 'îi spun părintelui', bine: 'Bravo! Părintele știe ce e de făcut și, la nevoie, întreabă medicul.', rau: 'Mai mult medicament poate face rău. Spunem unui adult, iar el întreabă medicul.' } },
  { c: 'C', poza: 'gandeste', t: 'Unele tablete sunt colorate și seamănă cu bomboanele. Și siropul are gust de căpșuni!' },
  { c: 'B', poza: 'arata', t: 'Așa e, dar medicamentele nu sunt bomboane! Nu gusta niciodată tablete găsite prin casă sau pe stradă. Spune imediat unui adult unde le-ai văzut.', s: { obiecte: [{ k: 'bo', e: '🍬', x: 200, y: 150, m: 100 }, { k: 'ne', e: '≠', x: 312, y: 150, m: 70 }, { k: 'ta', e: '💊', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Găsești pe jos niște tablete colorate. Ce faci?', var: ['nu le ating și chem un adult', 'le gust, poate sunt bomboane', 'le iau la școală să le arăt'], corect: 'nu le ating și chem un adult', bine: 'Perfect! Așa te păzești pe tine și pe ceilalți.', rau: 'Tabletele necunoscute pot fi periculoase. Nu le atingem și chemăm un adult.' } },
  { c: 'B', poza: 'arata', t: 'Acasă, medicamentele stau într-un loc sus sau încuiat, departe de frații mai mici. Iar pe cele expirate nu le mai folosim: un adult se ocupă de ele.', s: { obiecte: rand([['du', '🗄️', 'loc sus, încuiat'], ['fr', '👶', 'departe de cei mici'], ['ex', '📅', 'expirate: nu le folosim']], 150, { m: 90 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Abuzul de medicamente înseamnă să le folosești greșit: mai mult decât a spus medicul, fără să fii bolnav, să iei medicamentele altcuiva sau să le iei pe ascuns.', s: { obiecte: ABUZ, creta: ['!abuzul de medicamente'], cretaY: 10 } },
  { c: 'B', poza: 'arata', t: 'Medicamentul unui prieten sau al unui frate a fost ales pentru boala lui și pentru corpul lui. Pe tine te poate îmbolnăvi. De aceea nu împrumutăm medicamente.', s: { obiecte: cu(ABUZ, 'a3', { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Un coleg îți oferă tableta lui pentru durere de cap. Ce faci?', var: ['refuz și spun unui adult', 'o iau, că e de la un prieten', 'iau două, ca să treacă repede'], corect: 'refuz și spun unui adult', bine: 'Corect! Medicamentele altcuiva nu sunt pentru tine.', rau: 'Medicamentul unui coleg poate să-ți facă rău. Refuzi politicos și îi spui învățătorului sau părintelui.' }, s: { obiecte: ABUZ } },
  { c: 'B', poza: 'arata', t: 'Nici vitaminele nu se iau oricât. Și ele se iau doar când ți le dă un părinte, la sfatul medicului.', s: { obiecte: [{ k: 'vi', e: '💊', x: 312, y: 140, m: 120 }, et('vt', 'vitaminele: tot de la un adult', 312, 290, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Multe boli ușoare trec mai repede și cu odihnă, apă, somn, hrană bună și aer curat. Iar ca să nu ne îmbolnăvim des, ne spălăm pe mâini și ne mișcăm.', s: { obiecte: rand([['od', '😴', 'odihnă'], ['ap', '💧', 'apă'], ['ma', '🧼', 'mâini curate'], ['mi', '⚽', 'mișcare']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce este abuzul de medicamente?', var: ['să iei medicamente fără rost sau prea multe', 'să le iei cum a spus medicul', 'să citești prospectul cu un adult'], corect: 'să iei medicamente fără rost sau prea multe', bine: 'Bravo! Abuzul înseamnă să folosești medicamentele greșit.', rau: 'Când urmăm sfatul medicului, folosim corect medicamentele. Abuzul înseamnă să le iei prea multe sau fără să fie nevoie.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un părinte, privește o cutie de medicamente. Găsiți numele, termenul de valabilitate și prospectul. Apoi verificați împreună dacă medicamentele din casă stau într-un loc sigur.', s: { obiecte: CUTIE } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit termenul de valabilitate pe cutie! Și am mutat împreună cu tata trusa de medicamente pe raftul de sus, departe de sora mea mică.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile medicamentelor!', s: { obiecte: [], card: { titlu: '⭐ Medicamentele', randuri: ['Le iau doar de la un adult de încredere', 'Exact cât a spus medicul', 'Nu iau medicamentele altcuiva', 'Medicamentele nu sunt bomboane', 'Stau într-un loc sus, sigur'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Medicamentele le dă un adult, exact cum a spus medicul. Nu le luăm singuri.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Medicamentele ne ajută când...', 'sunt folosite corect', ['luăm cât mai multe', 'le luăm pe ascuns']),
    e('Ce medicament îți trebuie hotărăște...', 'medicul', ['un coleg', 'reclama de la televizor']),
    e('Foaia din cutie care arată cum se folosește medicamentul este...', 'prospectul', ['rețeta de prăjituri', 'biletul de voie'], 'Prospectul arată cum și cât se folosește medicamentul.'),
    e('Data până la care medicamentul e bun se numește...', 'termen de valabilitate', ['ziua de naștere', 'ora de somn']),
    e('Dacă iei mai mult medicament...', 'îți poate face rău', ['te vindeci imediat', 'nu se întâmplă nimic'], 'Mai mult nu înseamnă mai bine. Se ia exact cât a spus medicul.'),
    e('Tabletele colorate găsite pe jos...', 'nu le atingem și chemăm un adult', ['le gustăm', 'le dăm colegilor']),
    e('Medicamentele unui prieten...', 'nu sunt pentru mine', ['le pot lua oricând', 'sunt mai bune'], 'Fiecare medicament e ales pentru o anumită persoană.'),
    e('Acasă, medicamentele stau...', 'într-un loc sus, sigur', ['pe masă, la îndemână', 'în ghiozdan']),
    e('Medicamentele expirate...', 'nu le mai folosim', ['le luăm oricum', 'le dăm colegilor'], 'După termenul de valabilitate, medicamentul nu se mai folosește. Un adult se ocupă de el.'),
    e('Abuzul de medicamente înseamnă să le iei...', 'fără rost sau prea multe', ['cum a spus medicul', 'cu un adult']),
  ];
}
