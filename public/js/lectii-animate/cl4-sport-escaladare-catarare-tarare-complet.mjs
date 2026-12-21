// Educație fizică, clasa a IV-a (varianta Aprofundată): Escaladarea, cățărarea pe scara fixă și târârea – regula de aur
// și verificările; escaladarea prin apucare, sprijin și pășire și prin rulare pe partea din față a corpului, pe pași;
// cățărarea și coborârea pe banca înclinată; scara fixă din două în două trepte, deplasarea laterală pe scara alăturată,
// coborârea din două în două trepte; târârea pe bancă din culcat facial și dorsal (tracțiuni alternative și simultane,
// împingeri simultane și alternative), târârea joasă pe o latură; exersăm cu corecturi; capcanele; aplicăm: traseul de
// la sală și cățăratul în afara orei. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-escaladare-catarare-tarare-complet', baza: 'cl4-sport-escaladare-catarare-tarare', titlu: 'Escaladarea, cățărarea pe scara fixă și târârea', icon: '🧗', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-escaladare-catarare-tarare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const TREI = rand([['d1', '🧱', 'escaladarea'], ['d2', '🪜', 'cățărarea'], ['d3', '🦎', 'târârea']], 150, { m: 90 });
const VERIF = coloanaCuv([['v1', '✔ aparatul e stabil, banca bine prinsă'], ['v2', '✔ saltele dedesubt și după obstacol'], ['v3', '✔ profesorul e lângă aparat'], ['v4', '✔ palme uscate, șireturi legate'], ['v5', '✔ fără brățări, ceas sau lănțișor']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const APUCARE = coloanaCuv([['a1', '1. apuc marginea obstacolului'], ['a2', '2. mă sprijin pe palme, brațele întinse'], ['a3', '3. pășesc cu un picior pe obstacol'], ['a4', '4. trec dincolo și cobor pe saltea'], ['a5', 'aterizez cu genunchii îndoiți']], 60, { m: 21, bg: '#fde68a' }, 64);
const RULARE = coloanaCuv([['r1', '1. mă sprijin pe palme'], ['r2', '2. urc pieptul și burta pe obstacol'], ['r3', '3. corpul stă de-a lungul obstacolului'], ['r4', '4. mă rostogolesc încet, ca un buștean'], ['r5', '5. cobor pe saltea, ajutat de profesor']], 60, { m: 21, bg: '#fde68a' }, 64);
const BANCA = [
  { k: 'b', e: '📐', l: 'banca înclinată, prinsă de scară', m: 100, x: 312, y: 100 },
  et('b1', 'urc: pe palme și tălpi, țin marginile', 312, 230, '#bbf7d0', 21),
  et('b2', 'cobor: înapoi, picioarele spre jos', 312, 295, '#bbf7d0', 21),
];
const SCARA = [
  { k: 'scara', e: '🪜', m: 150, x: 160, y: 190 },
  et('c1', 'din două în două trepte', 440, 70, '#fef9c3', 20),
  et('c2', 'un singur membru odată', 440, 135, '#fef9c3', 20),
  et('c3', 'toată palma pe șipcă', 440, 200, '#fef9c3', 20),
  et('c4', 'lateral: întâi mâna și piciorul', 440, 265, '#fef9c3', 19),
  et('c5', 'cobor cu fața spre scară', 440, 330, '#fef9c3', 20),
];
const TARARE = coloanaCuv([
  ['t1', 'culcat facial (pe burtă) pe bancă'],
  ['t2', 'culcat dorsal (pe spate) pe bancă'],
  ['t3', 'tracțiune: mă trag cu brațele'],
  ['t4', 'împingere: mă împing cu picioarele'],
  ['t5', 'alternativ = pe rând · simultan = deodată'],
], 50, { m: 21, bg: '#e0f2fe' }, 64);
const LATURA = [
  { k: 'l', e: '🦎', m: 90, x: 160, y: 140, l: 'pe o latură' },
  et('l1', 'culcat pe o parte', 440, 80, '#e0f2fe', 21),
  et('l2', 'trag cu antebrațul de jos', 440, 150, '#e0f2fe', 21),
  et('l3', 'împing cu piciorul de sus', 440, 220, '#e0f2fe', 21),
  et('l4', 'capul jos, pe sub obstacol', 440, 290, '#e0f2fe', 21),
];
const CAPC = coloanaCuv([['g1', '✖ mut mâna și piciorul deodată'], ['g2', '✖ sar două trepte cu ambele picioare'], ['g3', '✖ urc mai sus de semnul profesorului'], ['g4', '✖ mă arunc peste obstacol, în grabă'], ['g5', '✖ ridic capul la târâre'], ['g6', '✖ urc lângă alt copil']], 45, { m: 20, bg: '#fecdd3' }, 56);
const TRASEU = coloanaCuv([['q1', '1. târâre pe bancă, culcat facial'], ['q2', '2. escaladarea lăzii prin rulare'], ['q3', '3. urcare pe banca înclinată'], ['q4', '4. deplasare laterală pe scară'], ['q5', '5. coborâre din două în două trepte']], 60, { m: 21, bg: '#fde68a' }, 64);
const NU = [...rand([['n1', '🚧', 'garduri'], ['n2', '🌳', 'copaci înalți'], ['n3', '🗄️', 'dulapuri']], 120, { m: 76, tai: true }), { k: 'da', e: '🛝', l: 'locul de joacă, cu un adult', m: 80, x: 312, y: 280 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg trei deprinderi pe care le știi deja, acum în variante mai grele: escaladarea, cățărarea și târârea. Avem un fel nou de escaladare, scara fixă din două în două trepte și târâri noi, pe bancă.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Anul trecut ai învățat trei feluri de târâre: ca pisoiul, ca șopârla și pe spate. Ai trecut peste ladă și ai urcat pe scara fixă cu trei puncte de sprijin. Pornim de acolo.' },
  { c: 'B', poza: 'arata', t: 'Regula de aur: toate acestea se fac doar la ora de sport, cu profesorul lângă noi. Înainte de traseu facem cinci verificări: aparatul e stabil, saltelele sunt la locul lor, profesorul e lângă aparat, palmele sunt uscate, iar brățările și ceasul sunt scoase.', s: { obiecte: VERIF } },
  { c: 'C', poza: 'gandeste', t: 'Și trebuie să ne încălzim și pentru cățărare?' },
  { c: 'B', poza: 'arata', t: 'Da. Brațele și palmele lucrează mult, așa că încălzim încheieturile mâinilor, coatele și umerii, apoi genunchii și gleznele. Mușchii încălziți țin mai bine și nu se întind greșit.' },
  { c: 'B', q: { text: 'De ce ne ștergem palmele înainte de cățărare?', var: ['ca să nu alunece', 'ca să fie curate pentru poză', 'nu e nevoie'], corect: 'ca să nu alunece', bine: 'Corect! Palmele transpirate alunecă pe șipcă sau pe marginea băncii.', rau: 'Palmele umede alunecă de pe șipcă. Le ștergem ca prinderea să fie sigură.' }, s: { obiecte: lum(VERIF, 'v4') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Escaladarea înseamnă trecerea peste un obstacol. Primul fel: prin apucare, sprijin și pășire. Apuci marginea, te sprijini pe palme, cu brațele întinse, pășești cu un picior pe obstacol, treci dincolo și cobori pe saltea, cu genunchii îndoiți.', s: { obiecte: APUCARE } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel e nou: escaladarea prin rulare pe partea din față a corpului. Te sprijini pe palme și urci pieptul și burta pe obstacol. Corpul stă de-a lungul obstacolului, ca un buștean așezat pe el.', s: { obiecte: lum(RULARE, ['r1', 'r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Apoi te rostogolești încet peste el, cu pieptul și burta lipite de obstacol, ținându-te cu mâinile, și cobori pe saltea. Profesorul stă alături și te ajută la coborâre.', s: { obiecte: lum(RULARE, ['r4', 'r5']) } },
  { c: 'C', poza: 'gandeste', t: 'Partea din față are și un nume de sport?' },
  { c: 'B', poza: 'arata', t: 'Da: partea anterioară. Pieptul și burta sunt partea anterioară, iar spatele este partea posterioară. Vei mai auzi aceste cuvinte la ora de sport.' },
  { c: 'B', q: { text: 'La escaladarea prin rulare, cum stă corpul pe obstacol?', var: ['de-a lungul lui, pe piept și burtă', 'în picioare, pe el', 'pe spate, de-a curmezișul'], corect: 'de-a lungul lui, pe piept și burtă', bine: 'Bravo! Ca un buștean întins pe obstacol, apoi rostogolit încet peste el.', rau: 'La rulare, pieptul și burta stau pe obstacol, iar corpul e de-a lungul lui, ca un buștean.' }, s: { obiecte: RULARE } },
  { c: 'B', poza: 'arata', t: 'Banca înclinată are un capăt prins de scara fixă, iar profesorul verifică întâi că stă bine. Urcăm pe palme și pe tălpi, ținând marginile. Coborâm înapoi, cu picioarele spre jos, tot ținând marginile, încet.', s: { obiecte: BANCA } },
  { c: 'B', poza: 'arata', t: 'Pe scara fixă urcăm acum din două în două trepte: fiecare mână și fiecare picior sar peste o șipcă. Mutăm în continuare un singur membru odată, iar mâna prinde șipca cu toată palma, cu degetul mare pe dedesubt.', s: { obiecte: lum(SCARA, ['c1', 'c2', 'c3']) } },
  { c: 'B', poza: 'arata', t: 'La semnul profesorului ne deplasăm lateral, pe scara alăturată. Întâi mâna și piciorul din partea spre care mergem, apoi celelalte două. Apoi coborâm din două în două trepte, cu fața spre scară, privind în jos, spre șipca următoare.', s: { obiecte: lum(SCARA, ['c4', 'c5']) } },
  { c: 'B', q: { text: 'Te deplasezi lateral spre dreapta pe scară. Ce muți întâi?', var: ['mâna și piciorul drept', 'mâna și piciorul stâng', 'ambele mâini deodată'], corect: 'mâna și piciorul drept', bine: 'Corect! Întâi partea spre care mergi, apoi cealaltă, pe rând.', rau: 'Spre dreapta, mutăm întâi mâna dreaptă și piciorul drept, unul câte unul, apoi pe cele din stânga.' }, s: { obiecte: lum(SCARA, 'c4') } },
  { c: 'B', poza: 'arata', t: 'Acum târârea pe bancă. Din culcat facial, adică pe burtă, apuci marginile băncii și te tragi cu brațele. Din culcat dorsal, adică pe spate, mâinile prind banca deasupra capului și te trag. Aceste mișcări se numesc tracțiuni.', s: { obiecte: lum(TARARE, ['t1', 't2', 't3']) } },
  { c: 'B', poza: 'arata', t: 'Picioarele ajută cu împingeri. Și tracțiunile, și împingerile pot fi alternative, adică pe rând, sau simultane, adică deodată, cu amândouă brațele sau cu amândouă picioarele.', s: { obiecte: lum(TARARE, ['t4', 't5']) } },
  { c: 'B', poza: 'arata', t: 'Târârea joasă pe o latură: te culci pe o parte, te tragi cu antebrațul de jos și împingi cu piciorul de sus, îndoit. Capul rămâne jos. Așa treci pe sub obstacole foarte joase, de exemplu o sfoară aproape de sol.', s: { obiecte: LATURA } },
  { c: 'B', q: { text: 'Pe bancă, te tragi cu ambele brațe deodată. Ce fel de tracțiune este?', var: ['simultană', 'alternativă', 'laterală'], corect: 'simultană', bine: 'Bravo! Deodată înseamnă simultan.', rau: 'Când brațele trag deodată, tracțiunea e simultană. Pe rând ar fi alternativă.' }, s: { obiecte: lum(TARARE, 't5') } },
  { c: 'B', q: { text: 'Ești culcat pe spate pe bancă. Unde prind mâinile banca?', var: ['deasupra capului', 'lângă genunchi', 'nu o prind'], corect: 'deasupra capului', bine: 'Corect! Mâinile prind banca deasupra capului și trag corpul înainte.', rau: 'Din culcat dorsal, mâinile prind banca deasupra capului, apoi trag.' }, s: { obiecte: lum(TARARE, 't2') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spune-mi tu cum urci pe scara fixă din două în două trepte.', s: { obiecte: SCARA } },
  { c: 'C', poza: 'gandeste', t: 'Mut mâna dreaptă și piciorul drept deodată, două trepte mai sus, apoi pe cele din stânga.' },
  { c: 'B', poza: 'arata', t: 'Așa ai rămâne doar pe două puncte de sprijin. Mută mâna, apoi piciorul, unul câte unul. În fiecare clipă, trei membre stau pe scară.', s: { obiecte: lum(SCARA, 'c2') } },
  { c: 'C', poza: 'gandeste', t: 'Iar la rulare peste ladă mă arunc repede, ca să termin primul.' },
  { c: 'B', poza: 'arata', t: 'Nu ne aruncăm peste obstacol. Rulăm încet, cu mâinile pe ladă, și coborâm pe saltea. Escaladarea nu e o întrecere de viteză.', s: { obiecte: lum(RULARE, 'r4') } },
  { c: 'B', q: { text: 'Câte membre stau pe scară în timp ce muți unul?', var: ['trei', 'două', 'unul'], corect: 'trei', bine: 'Bravo! Trei puncte de sprijin, mereu.', rau: 'Mutăm un singur membru, deci celelalte trei rămân pe scară.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele de pe scară: mutăm mâna și piciorul deodată, sărim două trepte cu ambele picioare sau urcăm mai sus de semnul profesorului.', s: { obiecte: lum(CAPC, ['g1', 'g2', 'g3']) } },
  { c: 'B', q: { text: 'Colegul vrea să urce mai sus de semnul profesorului. Ce îi spui?', var: ['să se oprească la semn', 'să urce repede', 'să sară de acolo'], corect: 'să se oprească la semn', bine: 'Corect! Mai sus de semn, profesorul nu-l mai poate ajuta.', rau: 'Urcăm doar până la semnul profesorului. Mai sus nu e sigur.' } },
  { c: 'B', poza: 'arata', t: 'Alte capcane: ne aruncăm peste obstacol, în grabă, ridicăm capul la târâre și lovim obstacolul, sau urcăm lângă alt copil. Pe aparat urcă un singur copil odată.', s: { obiecte: lum(CAPC, ['g4', 'g5', 'g6']) } },
  { c: 'B', q: { text: 'Treci pe sub o sfoară joasă și ridici capul. Ce se poate întâmpla?', var: ['ating sfoara', 'merg mai repede', 'nimic'], corect: 'ating sfoara', bine: 'Corect! La târâre capul și spatele rămân jos.', rau: 'Dacă ridici capul, atingi obstacolul. Capul rămâne jos, bărbia spre piept.' }, s: { obiecte: lum(CAPC, 'g5') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ora de sport facem un traseu cu toate mișcările de azi. Pornim câte unul, doar la semnalul profesorului.', s: { obiecte: TRASEU } },
  { c: 'B', q: { text: 'La prima stație ești pe burtă pe bancă. Cum se numește poziția?', var: ['culcat facial', 'culcat dorsal', 'pe o latură'], corect: 'culcat facial', bine: 'Bravo! Facial înseamnă cu fața în jos, pe burtă.', rau: 'Pe burtă stăm culcat facial. Pe spate ar fi culcat dorsal.' }, s: { obiecte: lum(TRASEU, 'q1') } },
  { c: 'B', q: { text: 'La ultima stație cobori pe scară. Cum?', var: ['din două în două trepte, cu fața spre scară', 'sărind de sus', 'cu spatele spre scară'], corect: 'din două în două trepte, cu fața spre scară', bine: 'Corect! Cu fața spre scară, un membru odată.', rau: 'Coborâm cu fața spre scară, din două în două trepte, cu trei puncte de sprijin.' }, s: { obiecte: lum(TRASEU, 'q5') } },
  { c: 'B', poza: 'arata', t: 'În afara orei nu ne cățărăm pe garduri, pe copaci înalți sau pe dulapuri. La locul de joacă, cu un adult aproape, folosim aparatele făcute pentru cățărat.', s: { obiecte: NU } },
  { c: 'B', poza: 'arata', t: 'Dacă la jumătatea scării ți se înmoaie brațele sau ți-e teamă, te oprești și îi spui profesorului. El te ajută să cobori încet. Și aceasta e o dovadă de curaj.', s: { obiecte: [{ k: 'aj', e: '🙋', m: 110, x: 312, y: 150, l: 'spun profesorului' }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat azi.', s: { obiecte: [], card: { titlu: '⭐ Escaladare, cățărare, târâre', randuri: ['Doar la sală, pe aparate verificate, cu profesorul.', 'Escaladare: prin apucare, sprijin și pășire sau prin rulare pe piept.', 'Scara fixă: din două în două trepte, un membru odată, până la semn.', 'Lateral: întâi mâna și piciorul din partea spre care merg.', 'Târâre: tracțiuni și împingeri, alternative sau simultane.', 'Cobor cu fața spre scară și nu sar de sus.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Escaladarea și cățărarea se fac doar la sală, cu profesorul. Pe scară mutăm un singur membru odată. Alternativ înseamnă pe rând, simultan înseamnă deodată. Facial: pe burtă, dorsal: pe spate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Trecerea peste o ladă de gimnastică se numește...', null, 'escaladare', ['târâre', 'cățărare'], 'Când trecem peste un obstacol, facem escaladare.'),
    b('Culcat dorsal înseamnă culcat...', null, 'pe spate', ['pe burtă', 'pe o parte'], 'Dorsal vine de la spate. Facial înseamnă pe burtă.'),
    b('Pe scara fixă urcă odată...', null, 'un singur copil', ['doi copii', 'toată echipa'], 'Pe aparat urcă un singur copil, iar ceilalți așteaptă semnalul.'),
    // mediu
    e('Împingerea cu picioarele pe rând este...', null, 'alternativă', ['simultană', 'laterală'], 'Pe rând înseamnă alternativ.'),
    e('La escaladarea prin rulare, pe obstacol stau...', null, 'pieptul și burta', ['spatele', 'genunchii'], 'Rulăm pe partea din față a corpului, numită partea anterioară.'),
    e('Cum prinzi șipca scării fixe?', null, 'cu toată palma', ['doar cu vârful degetelor', 'cu cotul'], 'Toată palma pe șipcă, iar degetul mare o prinde pe dedesubt.'),
    e('La târârea pe o latură, cu ce te tragi?', null, 'cu antebrațul de jos', ['cu bărbia', 'cu ambele picioare deodată'], 'Pe o parte, tragem cu antebrațul de jos și împingem cu piciorul de sus.'),
    // de gândire
    e('Andrei urcă pe scară mutând mâna și piciorul deodată. Ce îi spui?', null, 'să mute unul câte unul', ['să urce mai repede', 'să sară o treaptă'], 'Mutăm un singur membru odată, ca trei să rămână pe scară.'),
    e('Ai urcat până la semn și ți se înmoaie brațele. Ce faci?', null, 'spun profesorului și cobor încet', ['sar pe saltea', 'urc mai sus'], 'Ne oprim și cerem ajutor. Profesorul ne ajută să coborâm încet, cu fața spre scară.'),
  ];
}
