// Educație fizică, clasa a III-a (varianta Completă): Îndemânarea ca și calitate motrică (alături de viteză, forță,
// rezistență, mobilitate); coordonarea între segmente și coordonarea ochi–mână, ochi–picior; ambidextria, partea
// dominantă și cea nedominantă, cum afli piciorul dominant; echilibrul static și dinamic, baza de sprijin, corpul mai
// jos e mai stabil, cele trei ajutoare (ochii, urechea internă, mușchii); exersăm cu corecturi; capcanele (privirea
// în jos, brațele lipite, graba, locurile înalte); echilibrul pe înălțime doar la sală, cu profesorul care asigură;
// aplicăm: un parcurs de îndemânare, antrenament sigur acasă, pe podea, și progresul față de tine însuți.
// Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-indemanarea-echilibrul-complet', baza: 'cl3-sport-indemanarea-echilibrul', titlu: 'Îndemânarea: coordonare, ambidextrie, echilibru', icon: '🤹', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-indemanarea-echilibrul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const TREI = randCuv([['t1', 'coordonarea'], ['t2', 'ambidextria'], ['t3', 'echilibrul']], 60, { m: 20, bg: '#fde68a' });
const CAL = coloanaCuv([['q1', 'viteza'], ['q2', 'forța'], ['q3', 'rezistența'], ['q4', 'mobilitatea'], ['q5', 'îndemânarea']], 70, { m: 24, bg: '#e0f2fe' }, 62);
const UNDE = rand([['u1', '⚽', 'prinzi mingea'], ['u2', '🪢', 'sari coarda'], ['u3', '✍️', 'scrii frumos']], 160, { m: 80 });
const SALA = [
  et('sa', 'La sală: banca de gimnastică, cu profesorul', 312, 110, '#bbf7d0', 20),
  et('ac', 'Acasă: doar pe podea, lângă perete', 312, 210, '#bfdbfe', 20),
  et('nu', 'Nu: scaune, paturi, borduri, garduri', 312, 310, '#fecdd3', 20),
];
const COORD = [{ k: 'st', e: '🪢', x: 200, y: 200, m: 100, l: 'mâinile rotesc' }, { k: 'dr', e: '🦘', x: 424, y: 200, m: 100, l: 'picioarele sar' }];
const OCHI = [{ k: 'st', e: '👀', x: 200, y: 200, m: 100, l: 'ochii urmăresc' }, { k: 'dr', e: '🤲', x: 424, y: 200, m: 100, l: 'mâinile prind' }];
const DOM = [et('d1', 'partea dominantă: lucrează ușor', 312, 170, '#bbf7d0', 22), et('d2', 'partea nedominantă: are nevoie de antrenament', 312, 250, '#fde68a', 20), { k: 'minge', e: '⚽', x: 312, y: 335, m: 60 }];
const ECH = [et('e1', 'STATIC: pe loc, fără să cad', 290, 170, '#bfdbfe', 22), { k: 'e1i', e: '🦩', m: 60, x: 560, y: 170 }, et('e2', 'DINAMIC: în mișcare, fără să cad', 290, 280, '#bbf7d0', 22), { k: 'e2i', e: '🚲', m: 60, x: 560, y: 280 }];
const BAZA = coloanaCuv([['b1', 'pe două tălpi depărtate: ușor'], ['b2', 'într-un picior: mai greu'], ['b3', 'pe vârful unui picior: cel mai greu']], 90, { m: 22 }, 80);
const AJUT = rand([['a1', '👀', 'ochii'], ['a2', '👂', 'urechea internă'], ['a3', '💪', 'mușchii']], 150, { m: 90 });
const PALME = coloanaCuv([['x1', 'o palmă la fiecare pas'], ['x2', 'o palmă la fiecare al treilea pas'], ['x3', 'număr: unu, doi, TREI!']], 100, { m: 24, bg: '#ffffff' }, 90);
const AMB = [{ k: 'st', e: '🤚', x: 200, y: 150, m: 100, l: 'stânga: 10 aruncări' }, { k: 'dr', e: '✋', x: 424, y: 150, m: 100, l: 'dreapta: 5 aruncări' }, { k: 'gh', e: '🧦', x: 312, y: 310, m: 60, l: 'minge din șosete' }];
const CAPC = coloanaCuv([['g1', '✖ privesc în jos'], ['g2', '✖ brațele lipite de corp'], ['g3', '✖ mă grăbesc'], ['g4', '✖ exersez pe locuri înalte']], 80, { m: 22, bg: '#fecdd3' }, 72);
const BANCA = [{ k: 'banca', e: '🪵', x: 312, y: 110, m: 100, l: 'banca de gimnastică întoarsă' }, et('bs1', 'câte unul, profesorul alături', 312, 260, '#bbf7d0', 22), et('bs2', 'saltele de o parte și de alta', 312, 330, '#bbf7d0', 22)];
const PARCURS = coloanaCuv([['r1', '🔶 slalom printre jaloane'], ['r2', '🪵 pe bancă, cu săculețul pe cap'], ['r3', '🎯 la țintă, cu mâna nedominantă']], 100, { m: 22, bg: '#e0f2fe' }, 90);
const ACASA = coloanaCuv([['h1', '📏 o linie din bandă, pe podea'], ['h2', '🧦 o minge din șosete'], ['h3', '🧱 un perete pentru echilibru'], ['h4', '⏱️ zece minute pe zi']], 80, { m: 22, bg: '#bfdbfe' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg îndemânarea, adică priceperea de a face mișcările precis, ușor și la momentul potrivit. O descoperim în trei părți: coordonarea, ambidextria și echilibrul.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Îndemânarea este una dintre calitățile motrice, alături de viteză, forță, rezistență și mobilitate. Un copil îndemânatic învață repede o mișcare nouă și se descurcă și atunci când situația se schimbă.', s: { obiecte: lum(CAL, 'q5') } },
  { c: 'C', poza: 'gandeste', t: 'Și unde am nevoie de îndemânare, în afară de ora de sport?' },
  { c: 'B', poza: 'arata', t: 'Peste tot: când prinzi o minge, când sari coarda, când cobori scările cu ghiozdanul în spate sau când scrii frumos. Jonglerii, gimnastele și portarii o antrenează zilnic.', s: { obiecte: UNDE } },
  { c: 'B', poza: 'arata', t: 'O regulă de siguranță: echilibrul pe înălțime, cum e mersul pe banca de gimnastică, se exersează doar la sală, cu profesorul lângă noi, care ne asigură ținându-ne de mână. Acasă lucrăm doar pe podea, lângă un perete, niciodată pe scaune sau pe pat.', s: { obiecte: SALA } },
  { c: 'B', q: { text: 'Care dintre acestea este o calitate motrică?', var: ['îndemânarea', 'cititul', 'desenul'], corect: 'îndemânarea', bine: 'Corect! Îndemânarea stă alături de viteză, forță, rezistență și mobilitate.', rau: 'Calitățile motrice sunt calitățile mișcării: viteza, forța, rezistența, mobilitatea și îndemânarea.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Coordonarea înseamnă că mai multe părți ale corpului lucrează împreună, în ordinea și în ritmul potrivit. La săritura cu coarda, mâinile rotesc coarda, iar picioarele sar exact când trece pe sub ele.', s: { obiecte: [...lum(TREI, 't1'), ...COORD] } },
  { c: 'B', poza: 'arata', t: 'Există și coordonarea dintre ochi și mână sau dintre ochi și picior. Ochii urmăresc mingea, iar mâna ajunge la ea la momentul potrivit. Așa prindem, aruncăm la țintă sau lovim mingea.', s: { obiecte: [...TREI, ...OCHI] } },
  { c: 'B', q: { text: 'Prinzi o minge aruncată de un coleg. Ce lucrează împreună?', var: ['ochii și mâinile', 'urechile și nasul', 'doar picioarele'], corect: 'ochii și mâinile', bine: 'Bravo! Ochii urmăresc mingea, iar mâinile o prind la momentul potrivit.', rau: 'La prindere lucrează împreună ochii, care urmăresc mingea, și mâinile, care o prind.' } },
  { c: 'B', poza: 'arata', t: 'Ambidextria înseamnă să folosim bine ambele mâini și ambele picioare. Partea cu care lucrăm mai ușor se numește partea dominantă. Cealaltă, partea nedominantă, are nevoie de mai mult antrenament.', s: { obiecte: [...lum(TREI, 't2'), ...DOM] } },
  { c: 'B', poza: 'arata', t: 'Afli care e piciorul tău dominant așa: cineva îți rostogolește încet o minge, iar tu o lovești fără să te gândești. Piciorul ales este, de obicei, cel dominant. În jocurile cu mingea e un avantaj să lovești bine cu ambele.' },
  { c: 'B', q: { text: 'Scrii cu mâna dreaptă. Care mână e nedominantă?', var: ['stânga', 'dreapta'], corect: 'stânga', bine: 'Corect! Mâna stângă are nevoie de mai mult antrenament.', rau: 'Mâna cu care scrii este cea dominantă. Deci mâna stângă e nedominantă.' } },
  { c: 'B', poza: 'arata', t: 'Echilibrul static: rămânem nemișcați fără să cădem, ca atunci când stăm într-un picior. Echilibrul dinamic: nu cădem în timp ce ne mișcăm, ca la mersul pe o linie sau pe bicicletă.', s: { obiecte: [...lum(TREI, 't3'), ...ECH] } },
  { c: 'B', poza: 'arata', t: 'Baza de sprijin este locul pe care se sprijină corpul. Cu cât e mai mare, cu atât stăm mai stabil. Pe două tălpi depărtate e ușor, într-un picior e mai greu, iar pe vârful unui picior e cel mai greu.', s: { obiecte: BAZA } },
  { c: 'B', poza: 'arata', t: 'Contează și cât de jos stă corpul. Cu genunchii îndoiți, corpul e mai stabil decât ridicat pe vârfuri. De aceea, când ne dezechilibrăm, îndoim genunchii și coborâm puțin.', s: { obiecte: lum(BAZA, 'b1'), creta: ['corpul mai jos = mai stabil'], cretaY: 350 } },
  { c: 'B', q: { text: 'În care poziție e cel mai ușor echilibrul?', var: ['pe tălpi depărtate', 'pe vârful unui picior', 'într-un picior'], corect: 'pe tălpi depărtate', bine: 'Bravo! Baza de sprijin e mare, deci corpul e stabil.', rau: 'Cu cât baza de sprijin e mai mare, cu atât e mai ușor. Pe tălpi depărtate, baza e cea mai mare.' } },
  { c: 'B', poza: 'arata', t: 'Trei ajutoare ne țin în echilibru: ochii, urechea internă, care simte când ne înclinăm, și mușchii, care corectează poziția. Când închidem ochii, lucrează doar celelalte două, de aceea e mai greu.', s: { obiecte: AJUT, creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm coordonarea. Mergi pe loc și bate din palme la fiecare pas, apoi doar la fiecare al treilea pas. Spune-mi cum a mers.', s: { obiecte: lum(PALME, ['x1', 'x2']) } },
  { c: 'C', poza: 'gandeste', t: 'La fiecare pas a fost ușor. La al treilea pas am încurcat numărătoarea.' },
  { c: 'B', poza: 'arata', t: 'E normal. Numără cu voce tare, unu, doi, trei, și bate din palme pe trei. După câteva încercări nu mai ai nevoie să numeri, pentru că creierul a învățat mișcarea.', s: { obiecte: lum(PALME, 'x3') } },
  { c: 'C', poza: 'gandeste', t: 'Am aruncat mingea din șosete de zece ori cu dreapta și doar de două ori cu stânga.' },
  { c: 'B', poza: 'arata', t: 'Invers e mai bine: mâna nedominantă primește mai multe repetări. Arunci de zece ori cu stânga și de cinci ori cu dreapta. Așa cele două mâini se apropie una de cealaltă.', s: { obiecte: AMB } },
  { c: 'B', q: { text: 'Ce mână primește mai multe repetări la antrenamentul de ambidextrie?', var: ['cea nedominantă', 'cea dominantă', 'niciuna'], corect: 'cea nedominantă', bine: 'Corect! Partea nedominantă are cel mai mult de învățat.', rau: 'Antrenăm mai mult partea nedominantă, ca să se apropie de cea dominantă.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele echilibrului. Prima: privim în jos, la picioare, iar corpul se apleacă după privire. A doua: ținem brațele lipite de corp, deși brațele lateral sunt ca prăjina unui echilibrist.', s: { obiecte: lum(CAPC, ['g1', 'g2']) } },
  { c: 'B', poza: 'arata', t: 'A treia: graba. Îndemânarea se învață întâi încet și corect, abia apoi mai repede. A patra: exersăm echilibrul pe locuri înalte sau care se clatină, pe scaun, pe pat, pe borduri sau pe garduri. Acolo o cădere ne rănește.', s: { obiecte: lum(CAPC, ['g3', 'g4']) } },
  { c: 'B', q: { text: 'Unde exersezi acasă mersul pe linie?', var: ['pe o linie pe podea', 'pe bordura trotuarului', 'pe marginea patului'], corect: 'pe o linie pe podea', bine: 'Bravo! Pe podea, dacă pierzi echilibrul, doar pui piciorul jos.', rau: 'Bordurile și marginea patului sunt înalte sau se clatină. Acasă mergem pe o linie trasă pe podea.' } },
  { c: 'B', poza: 'arata', t: 'La sală, mersul pe banca de gimnastică întoarsă îl facem câte unul, cu profesorul alături, care ne asigură ținându-ne de mână. Dacă ne dezechilibrăm, coborâm cu un pas pe saltea și nu ne agățăm de colegi.', s: { obiecte: BANCA } },
  { c: 'B', q: { text: 'Te dezechilibrezi pe banca de gimnastică. Ce faci?', var: ['cobor cu un pas', 'mă agăț de coleg', 'sar departe'], corect: 'cobor cu un pas', bine: 'Corect! Un pas jos, pe saltea, apoi reiei de unde ai rămas.', rau: 'Coborâm cu un pas pe saltea. Dacă ne agățăm de un coleg, putem cădea amândoi.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La sală facem un parcurs de îndemânare cu trei stații: slalom printre jaloane, mers pe bancă cu un săculeț pe cap, apoi aruncare la țintă cu mâna nedominantă. Fiecare stație antrenează altceva.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'Ce antrenează mersul pe bancă, cu săculețul pe cap?', var: ['echilibrul dinamic', 'echilibrul static', 'forța'], corect: 'echilibrul dinamic', bine: 'Bravo! Ne mișcăm și nu cădem: echilibru dinamic. Săculețul ne ajută să ținem capul drept.', rau: 'Ne deplasăm și păstrăm echilibrul, deci este echilibru dinamic.' }, s: { obiecte: lum(PARCURS, 'r2') } },
  { c: 'B', poza: 'arata', t: 'Acasă îți faci un antrenament sigur, pe podea: o linie din bandă, lipită de un adult, o minge din șosete pentru aruncări și un perete pentru echilibrul într-un picior. Ajung zece minute pe zi.', s: { obiecte: ACASA } },
  { c: 'C', poza: 'bucuros', t: 'Îmi notez în fiecare zi câte secunde stau într-un picior!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Te compari doar cu tine de ieri, nu cu colegii. Dacă amețești sau te doare ceva, te oprești, bei apă și spui unui adult.', s: { obiecte: [{ k: 'jur', e: '📒', x: 312, y: 150, m: 110, l: 'luni 15 s · marți 18 s · miercuri 20 s' }] } },
  { c: 'B', q: { text: 'Cu cine îți compari progresul la echilibru?', var: ['cu mine, de ieri', 'cu cel mai bun coleg', 'cu un campion'], corect: 'cu mine, de ieri', bine: 'Corect! Fiecare crește în ritmul lui, iar progresul tău contează.', rau: 'Te compari doar cu tine de ieri. Fiecare copil progresează în ritmul lui.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă îndemânarea.', s: { obiecte: [], card: { titlu: '⭐ Îndemânarea', randuri: ['Coordonarea: părțile corpului lucrează împreună, în ritm', 'Ambidextria: antrenăm mai mult partea nedominantă', 'Echilibrul: static pe loc, dinamic în mișcare', 'Baza de sprijin mare și corpul jos: mai stabil', 'Pe înălțime doar la sală, cu profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Coordonarea înseamnă că părțile corpului lucrează împreună. Ambidextria înseamnă ambele mâini și ambele picioare. Echilibrul static e pe loc, cel dinamic e în mișcare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Îndemânarea, viteza și forța sunt...', null, 'calități motrice', ['jocuri de masă', 'sporturi de iarnă'], 'Calitățile motrice sunt viteza, forța, rezistența, mobilitatea și îndemânarea.'),
    b('Partea corpului cu care lucrăm mai ușor se numește...', null, 'dominantă', ['nedominantă', 'statică'], 'Partea dominantă lucrează ușor, cea nedominantă are nevoie de antrenament.'),
    b('Mersul pe o linie, fără să cazi, este echilibru...', null, 'dinamic', ['static'], 'Ne mișcăm și nu cădem, deci echilibrul este dinamic.'),
    // mediu
    e('Când e cel mai greu să stai în echilibru?', null, 'pe vârful unui picior', ['pe ambele tălpi', 'cu genunchii îndoiți'], 'Cu cât baza de sprijin e mai mică, cu atât echilibrul e mai greu.'),
    e('Sari coarda: mâinile rotesc, picioarele sar. Ce antrenezi?', null, 'coordonarea', ['ambidextria', 'mobilitatea'], 'Mâinile și picioarele lucrează împreună, în ritm: asta e coordonarea.'),
    e('De ce e mai greu echilibrul cu ochii închiși?', null, 'ochii nu mai ajută', ['urechile obosesc', 'picioarele se răcesc'], 'Ochii, urechea internă și mușchii ne țin în echilibru. Fără ochi, lucrează doar ceilalți doi.'),
    // de gândire
    e('Te-ai dezechilibrat în picioare. Ce faci ca să fii mai stabil?', null, 'îndoi genunchii', ['mă ridic pe vârfuri', 'închid ochii'], 'Corpul mai jos e mai stabil, așa că îndoim genunchii.'),
    e('Vrei să exersezi echilibrul acasă. Ce alegi?', null, 'o linie pe podea', ['marginea patului', 'un scaun'], 'Acasă exersăm doar pe podea, lângă un perete. Patul și scaunul nu sunt locuri sigure.'),
  ];
}
