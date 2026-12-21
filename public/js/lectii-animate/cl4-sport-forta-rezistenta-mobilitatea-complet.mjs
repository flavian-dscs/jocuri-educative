// Educație fizică, clasa a IV-a (varianta Aprofundată): forța, rezistența și mobilitatea, mai departe decât la clasa a
// III-a. Forța dinamică (mușchii lucrează în mișcare) și cea statică; segmentară și generală; forța explozivă (forță cu
// viteză); forța cu rezistența și cu îndemânarea. Rezistența generală aerobă (proba vorbirii) și mixtă (alternarea
// ritmului); rezistența musculară locală (deosebirea față de forță). Mobilitatea coloanei (aplecări, extensii, înclinări,
// răsuciri) și a șoldurilor (articulația coxo-femurală); stabilitatea umărului, cotului, genunchiului și gleznei;
// elasticitatea musculară, întinderile pe fond muzical, pe opt timpi. Exersăm pe loc; capcane; aplicăm: circuitul pe
// muzică de la ora de sport și ce facem acasă. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-forta-rezistenta-mobilitatea-complet', baza: 'cl4-sport-forta-rezistenta-mobilitatea', titlu: 'Forța, rezistența (aerobă și musculară) și mobilitatea pe muzică', icon: '💪', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-forta-rezistenta-mobilitatea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const TREI = [
  ...randCuv([['t1', 'forța'], ['t2', 'rezistența'], ['t3', 'mobilitatea']], 80, { m: 26, bg: '#fde68a' }),
  ...rand([['u1', '💪', 'puternic'], ['u2', '🫁', 'rezistent'], ['u3', '🤸', 'mlădios']], 220, { m: 80 }),
];
const SERII = [et('s1', '1 repetare = o executare', 312, 90, '#ffffff', 22), et('s2', '1 serie = repetări fără pauză', 312, 160, '#ffffff', 22), et('s3', '3 serii × 8 genuflexiuni = 24', 312, 250, '#fde68a', 24)];
const DINAMIC = [
  ob('d1', '🏋️', 'dinamică: mușchii lucrează în mișcare', 170, 130, 84),
  ob('d2', '🧱', 'statică: țin o poziție nemișcat', 454, 130, 84),
  et('d3', 'genuflexiuni, flotări', 170, 290, '#bfdbfe', 19),
  et('d4', 'planșa ținută', 454, 290, '#bfdbfe', 19),
];
const FORTA = [
  ob('f2', '🦵', 'segmentară: o parte a corpului', 160, 130, 80),
  ob('f3', '🐻', 'generală: tot corpul', 464, 130, 80),
  et('f4', 'genuflexiuni · flotări la perete', 160, 280, '#bfdbfe', 17),
  et('f5', 'mersul ursului, pe brațe și picioare', 464, 280, '#bfdbfe', 17),
];
const EXPLOZIV = [
  et('x1', 'forța explozivă: forță mare, foarte repede', 312, 45, '#fde68a', 20),
  ...rand([['x2', '🦘', 'săritura de pe loc'], ['x3', '⬆️', 'săritura în sus'], ['x4', '🏐', 'aruncarea mingii']], 160, { m: 76, cls: 'ingust' }),
  et('x5', 'puține repetări, odihnit, pauze lungi', 312, 300, '#bbf7d0', 21),
];
const REGIM = coloanaCuv([
  ['k1', 'forță + viteză = forță explozivă'],
  ['k2', 'forță + rezistență = multe repetări'],
  ['k3', 'forță + îndemânare = aruncare precisă'],
], 90, { m: 22, bg: '#bfdbfe' }, 80);
const REZ = [
  ob('r1', '🗣️', 'aerobă: lung, ușor', 110, 120, 76),
  ob('r2', '🔀', 'mixtă: rapid, apoi ușor', 312, 120, 76),
  ob('r3', '🦵', 'musculară: multe repetări', 514, 120, 76),
  et('r4', 'pot vorbi = ritm aerob potrivit', 312, 290, '#bbf7d0', 21),
];
const MOB = [
  et('m1', 'coloana: aplecări, extensii, înclinări, răsuciri', 312, 50, '#bfdbfe', 19),
  et('m2', 'șoldul (articulația coxo-femurală)', 312, 110, '#bfdbfe', 19),
  et('m3', 'stabilitate: umăr, cot, genunchi, gleznă', 312, 190, '#bbf7d0', 19),
  ...rand([['m4', '🦩', 'într-un picior'], ['m5', '🧱', 'flotări la perete'], ['m6', '🦵', 'genunchiul spre vârf']], 280, { m: 56, cls: 'ingust' }),
];
const MUZICA = [
  ob('z1', '🎵', 'vioaie: încălzire, aerobic', 170, 120, 90), ob('z2', '🎶', 'lentă: întinderi', 454, 120, 90),
  et('z3', 'numărăm pe opt timpi: 1 2 3 4 5 6 7 8', 312, 270, '#fde68a', 20),
  et('z4', 'lent, fără arcuiri, cu mușchii încălziți', 312, 325, '#bbf7d0', 20),
];
const PE_LOC = coloanaCuv([
  ['p1', '1. înclinări laterale lente: 8 timpi'],
  ['p2', '2. genuflexiuni, expir la urcare'],
  ['p3', '3. într-un picior, lângă perete'],
], 90, { m: 21, bg: '#bbf7d0' }, 80);
const CAPCANE = coloanaCuv([
  ['c1', 'greutăți mari, ca ganterele părinților'],
  ['c2', 'îmi țin respirația la efort'],
  ['c3', 'sărituri explozive, multe, obosit'],
  ['c4', 'pornesc alergarea prea tare'],
  ['c5', 'arcuiri, cu mușchii reci'],
  ['c6', 'continui deși doare'],
], 45, { m: 21, bg: '#fecdd3' }, 54);
const CIRCUIT = [
  et('cc', 'Circuitul pe muzică, la ora de sport', 312, 30, '#ffffff', 21),
  ...coloanaCuv([
    ['q1', '1. alergare ușoară, muzică vioaie'],
    ['q2', '2. sărituri pe ambele picioare'],
    ['q3', '3. planșa pe saltea'],
    ['q4', '4. mersul ursului'],
    ['q5', '5. întinderi lente, muzică liniștită'],
  ], 85, { m: 20, bg: '#fde68a' }, 54),
];
const ACASA = coloanaCuv([
  ['h1', 'cu acordul părinților'],
  ['h2', 'genuflexiuni, flotări la perete'],
  ['h3', 'echilibru lângă perete'],
  ['h4', 'înclinări și întinderi lente, pe muzică'],
  ['h5', 'joacă afară, pentru rezistență'],
], 60, { m: 21, bg: '#bfdbfe' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. Știi deja că forța, rezistența și mobilitatea fac corpul puternic, rezistent și mlădios. Azi aflăm feluri noi de forță și de rezistență, cum ne ținem încheieturile stabile și cum facem mobilitate pe muzică.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Ne amintim: o repetare înseamnă o executare a exercițiului. O serie e un grup de repetări făcute fără pauză. Trei serii de câte opt genuflexiuni fac douăzeci și patru, cu pauze scurte între serii.', s: { obiecte: SERII } },
  { c: 'B', q: { text: 'Ce este o serie?', var: ['un grup de repetări fără pauză', 'o singură executare', 'o pauză lungă'], corect: 'un grup de repetări fără pauză', bine: 'Corect! Între serii facem o pauză scurtă.', rau: 'O singură executare e o repetare. Seria e un grup de repetări făcute fără pauză.' }, s: { obiecte: SERII } },
  { c: 'C', poza: 'gandeste', t: 'Dar forța e forță. Ce feluri noi pot să fie?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Forța dinamică înseamnă că mușchii lucrează în mișcare: se scurtează și se lungesc, ca la genuflexiuni și la flotări. Profesorii îi mai spun forță izotonică. Când ținem o poziție nemișcați, ca la planșă, mușchii lucrează static.', s: { obiecte: DINAMIC } },
  { c: 'B', poza: 'arata', t: 'Când lucrează o singură parte a corpului, de exemplu brațele sau picioarele, forța e segmentară. Când lucrează tot corpul, ca la mersul ursului, pe palme și pe tălpi, forța e generală.', s: { obiecte: FORTA } },
  { c: 'B', q: { text: 'Mergi ca ursul, sprijinit pe palme și pe tălpi. Ce forță lucrezi?', var: ['generală', 'segmentară'], corect: 'generală', bine: 'Corect! Lucrează brațele, picioarele, burta și spatele, adică tot corpul.', rau: 'La mersul ursului nu lucrează doar o parte. Lucrează tot corpul, deci forța e generală.' }, s: { obiecte: cu(FORTA, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Forța explozivă înseamnă o forță mare, făcută foarte repede: săritura de pe loc, săritura în sus, aruncarea mingii. O lucrăm odihniți, cu puține repetări și cu pauze lungi, ca fiecare săritură să fie la fel de puternică.', s: { obiecte: EXPLOZIV } },
  { c: 'B', poza: 'arata', t: 'Forța lucrează și împreună cu celelalte calități. Forța cu viteza dă forța explozivă. Forța cu rezistența înseamnă multe repetări. Forța cu îndemânarea înseamnă o aruncare puternică și precisă.', s: { obiecte: REGIM } },
  { c: 'B', q: { text: 'Sari cât mai sus, dintr-odată. Ce fel de forță folosești?', var: ['explozivă', 'statică', 'deloc forță'], corect: 'explozivă', bine: 'Bravo! Forță mare, într-o clipă: e forță explozivă.', rau: 'Săritura cere multă forță într-un timp foarte scurt. Asta e forța explozivă.' }, s: { obiecte: cu(EXPLOZIV, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rezistența generală aerobă: un efort lung și ușor, în care respiri destul aer. Proba vorbirii te ajută: dacă poți vorbi în timp ce alergi, ritmul e potrivit.', s: { obiecte: cu(REZ, ['r1', 'r4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rezistența mixtă: alternezi porțiuni mai rapide, când gâfâi, cu porțiuni ușoare, când te refaci. Așa se întâmplă în jocurile cu mingea: sprintezi după minge, apoi alergi ușor înapoi.', s: { obiecte: cu(REZ, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'Un meci de minifotbal, cu sprinturi și alergare ușoară, lucrează rezistența...', var: ['mixtă', 'aerobă, doar', 'explozivă'], corect: 'mixtă', bine: 'Corect! Ritmul se schimbă mereu: rapid, apoi ușor.', rau: 'În joc alternezi sprinturile cu alergarea ușoară. Asta e rezistența mixtă.' }, s: { obiecte: REZ } },
  { c: 'B', poza: 'arata', t: 'Rezistența musculară locală înseamnă că un grup de mușchi lucrează mult timp fără să obosească repede: multe genuflexiuni ușoare sau planșa ținută. Forța arată cât de puternic e mușchiul, iar rezistența musculară, cât timp rezistă.', s: { obiecte: cu(REZ, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ții planșa cât mai mult, fără să cobori. Ce antrenezi?', var: ['rezistența musculară', 'forța explozivă', 'viteza'], corect: 'rezistența musculară', bine: 'Bravo! Mușchii burții și ai spatelui lucrează mult timp.', rau: 'Nu e o mișcare rapidă și nici o săritură. Mușchii rezistă mult timp: e rezistența musculară.' }, s: { obiecte: REZ } },
  { c: 'B', poza: 'arata', t: 'Mobilitatea coloanei: aplecări înainte, extensii, înclinări în lateral și răsuciri, toate lente. Mobilitatea șoldurilor: articulația coxo-femurală leagă coapsa de bazin. O lucrăm cu „fluturele” sau prin balansarea piciorului, cu mâna sprijinită de perete.', s: { obiecte: cu(MOB, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încheieturile trebuie să fie și mobile, și stabile. Stabilitatea înseamnă că mușchii din jur țin umărul, cotul, genunchiul și glezna la locul lor. O lucrăm stând într-un picior, cu flotări la perete și ținând genunchiul spre vârful piciorului.', s: { obiecte: cu(MOB, ['m3', 'm4', 'm5', 'm6'], { lumina: true }) } },
  { c: 'B', q: { text: 'La genuflexiune, încotro trebuie să privească genunchii?', var: ['spre vârful picioarelor', 'spre interior', 'spre exterior'], corect: 'spre vârful picioarelor', bine: 'Corect! Așa genunchiul rămâne stabil și protejat.', rau: 'Genunchii strânși spre interior sau răsuciți nu sunt stabili. Ei merg pe direcția vârfurilor.' }, s: { obiecte: cu(MOB, 'm6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Elasticitatea înseamnă că mușchiul se poate lungi și revine. Facem întinderi lente, fără arcuiri, cu mușchii încălziți. Pe muzică e mai frumos: muzică vioaie la încălzire și la aerobic, muzică lentă la întinderi. Numărăm pe opt timpi.', s: { obiecte: MUZICA } },
  { c: 'B', q: { text: 'Ce muzică alegi pentru întinderi?', var: ['lentă, liniștită', 'foarte rapidă'], corect: 'lentă, liniștită', bine: 'Bravo! Întinderile se fac lent, deci și muzica e lentă.', rau: 'La muzica rapidă ne grăbim și ne arcuim. Întinderile cer muzică lentă.' }, s: { obiecte: cu(MUZICA, 'z2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ridică-te, cu loc liber în jur, și pune o melodie liniștită. Fă înclinări laterale lente: patru timpi spre dreapta, patru timpi spre stânga. Apoi genuflexiuni, expirând la urcare. La sfârșit, stai într-un picior lângă perete.', s: { obiecte: PE_LOC } },
  { c: 'C', poza: 'gandeste', t: 'La înclinări am numărat repede și m-am arcuit de câteva ori.' },
  { c: 'B', poza: 'arata', t: 'Încetinește după muzică. Cobori ușor până simți o întindere plăcută, nu durere, și ții. Arcuirile smucesc mușchiul, iar el se strânge în loc să se lungească.', s: { obiecte: cu(PE_LOC, 'p1', { lumina: true }) } },
  { c: 'B', q: { text: 'Faci 3 serii de câte 8 genuflexiuni. Câte genuflexiuni faci în total?', rostit: 'Faci trei serii de câte opt genuflexiuni. Câte genuflexiuni faci în total?', var: [24, 11, 38], corect: 24, bine: 'Corect! Trei ori opt fac douăzeci și patru.', rau: 'Înmulțim: trei serii ori opt repetări fac douăzeci și patru.' }, s: { obiecte: cu(PE_LOC, 'p2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum stai într-un picior, cu mâna aproape de perete. Simți cum mușchii din jurul gleznei lucrează mereu, puțin câte puțin? Ei îți fac glezna stabilă.', s: { obiecte: cu(PE_LOC, 'p3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Glezna mea tremură puțin, dar am rezistat!' },
  { c: 'B', poza: 'bucuros', t: 'Asta e stabilitatea în lucru. Schimbă și pe celălalt picior, ca să lucreze amândouă la fel.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: greutăți mari, ca ganterele părinților. Oasele și încheieturile tale încă cresc. A doua: ne ținem respirația la efort, în loc să expirăm.', s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: facem multe sărituri explozive, obosiți; săriturile devin slabe și greșite. A patra: pornim alergarea prea tare și ne oprim după puțin timp, cu junghi.', s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să alergi mult timp. Cum pornești?', var: ['într-un ritm ușor, în care pot vorbi', 'cât pot de repede', 'cu sărituri'], corect: 'într-un ritm ușor, în care pot vorbi', bine: 'Bravo! Ritmul ușor te ține mult timp în alergare.', rau: 'Pornirea prea tare te obosește repede. Alegi ritmul în care poți vorbi.' } },
  { c: 'B', poza: 'arata', t: 'A cincea: întinderi cu arcuiri sau cu mușchii reci. A șasea: continuăm deși doare. Durerea sau amețeala înseamnă oprire: ne oprim și spunem unui adult.', s: { obiecte: cu(CAPCANE, ['c5', 'c6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Sora mai mare îți oferă ganterele ei grele. Ce faci?', var: ['le refuz, lucrez cu greutatea corpului', 'le ridic de multe ori', 'le iau pe amândouă deodată'], corect: 'le refuz, lucrez cu greutatea corpului', bine: 'Corect! La vârsta ta, greutatea corpului e destulă.', rau: 'Oasele și încheieturile tale încă cresc. Greutățile mari le pot răni.' }, s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un circuit pe muzică, după încălzire. Citim fiecare stație și ne întrebăm: ce calitate lucrează?', s: { obiecte: CIRCUIT } },
  { c: 'B', q: { text: 'La stația cu săriturile pe ambele picioare, ce forță lucrezi?', var: ['explozivă', 'statică', 'deloc forță'], corect: 'explozivă', bine: 'Bravo! Săriturile cer forță mare, într-o clipă.', rau: 'Săritura e o mișcare puternică și rapidă. Forța e explozivă.' }, s: { obiecte: cu(CIRCUIT, 'q2', { lumina: true }) } },
  { c: 'B', q: { text: 'La ultima stație, cu întinderi lente, ce lucrezi?', var: ['mobilitatea și elasticitatea', 'forța explozivă', 'viteza de reacție'], corect: 'mobilitatea și elasticitatea', bine: 'Corect! Mușchii se lungesc lent, iar încheieturile se mișcă larg.', rau: 'Întinderile lente lucrează mobilitatea încheieturilor și elasticitatea mușchilor.' }, s: { obiecte: cu(CIRCUIT, 'q5', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și acasă ce pot face?' },
  { c: 'B', poza: 'arata', t: 'Acasă, cu acordul părinților: genuflexiuni, flotări la perete, echilibru lângă perete, înclinări și întinderi lente, pe muzică. Pentru rezistență, joacă-te mult afară. Exercițiile pe saltea le facem la oră, cu profesorul.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'bucuros', t: 'Notează-ți câte genuflexiuni corecte faci azi. Peste o lună, te compari cu tine, nu cu colegii. Fiecare crește în ritmul lui!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte felurile de forță, de rezistență și de mobilitate.', s: { obiecte: [], card: { titlu: '⭐ Forța, rezistența, mobilitatea', randuri: ['Forța dinamică: mușchii lucrează în mișcare; segmentară sau generală.', 'Forța explozivă: mare și rapidă; puține repetări, odihnit.', 'Rezistența aerobă: lung, ușor; mixtă: alternez ritmul.', 'Rezistența musculară: mușchiul lucrează mult fără să obosească.', 'Mobilitate: coloana și șoldurile; stabilitate: umăr, cot, genunchi, gleznă.', 'Întinderi lente pe muzică, fără arcuiri; expir la efort.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Forța poate fi segmentară, generală sau explozivă. Rezistența poate fi aerobă, mixtă sau musculară locală. Mobilitatea se lucrează lent, fără arcuiri, iar stabilitatea ține încheieturile la locul lor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Forța mare, făcută foarte repede, se numește...', null, 'explozivă', ['statică', 'aerobă'], 'Explozivă înseamnă puternică și rapidă, ca o săritură.'),
    b('Efortul lung și ușor, în care poți vorbi, este...', null, 'aerob', ['exploziv', 'mixt'], 'Respiri destul aer: efortul e aerob.'),
    b('Articulația coxo-femurală este articulația...', null, 'șoldului', ['cotului', 'umărului'], 'Ea leagă coapsa de bazin.'),
    // mediu
    e('Flotările la perete lucrează mai ales...', null, 'brațele și pieptul', ['picioarele', 'gâtul'], 'Când împingi din perete, lucrează brațele și pieptul.'),
    e('Genuflexiunile lucrează forța...', null, 'segmentară, a picioarelor', ['generală, a întregului corp', 'explozivă'], 'Lucrează mai ales o parte a corpului: picioarele.'),
    e('Ce înseamnă o articulație stabilă?', null, 'mușchii o țin la locul ei', ['se mișcă oricum', 'nu se mișcă deloc'], 'Stabilitatea vine de la mușchii din jurul încheieturii.'),
    e('Când expiri la genuflexiune?', null, 'când urc', ['când cobor', 'niciodată'], 'Expirăm la partea grea, adică la ridicare.'),
    // de gândire
    e('Faci 4 serii de câte 6 genuflexiuni. Câte faci în total?', 'Faci patru serii de câte șase genuflexiuni. Câte faci în total?', 24, [10, 46], 'Înmulțim numărul de serii cu numărul de repetări.'),
    e('Andrei face multe sărituri, obosit, și sare tot mai jos. Ce îi spui?', null, 'să facă pauză; puține sărituri, odihnit', ['să sară și mai mult', 'să nu mai sară niciodată'], 'Forța explozivă se lucrează odihnit, cu puține repetări.'),
    e('Care e diferența dintre forță și rezistența musculară?', null, 'forța: cât de puternic; rezistența: cât timp', ['sunt același lucru', 'forța: cât timp; rezistența: cât de puternic'], 'Forța arată puterea mușchiului, rezistența arată cât timp lucrează fără să obosească.'),
  ];
}
