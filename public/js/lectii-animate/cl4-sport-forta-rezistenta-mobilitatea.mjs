// Educație fizică, clasa a IV-a: forța, rezistența și mobilitatea, mai departe decât la clasa a III-a. Forța dinamică,
// segmentară și generală; forța explozivă; rezistența generală la efort aerob și mixt; rezistența musculară locală;
// mobilitatea coloanei și a șoldurilor (articulațiile coxo-femurale); stabilitatea umărului, cotului, genunchiului și
// gleznei; elasticitatea musculară, cu întinderi pe fond muzical; siguranța (fără greutăți mari, expirăm la efort,
// fără arcuiri, oprire la durere). Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-forta-rezistenta-mobilitatea', titlu: 'Forța, rezistența (aerobă și musculară) și mobilitatea pe muzică', icon: '💪', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-forta-rezistenta-mobilitatea'] };
export const CAPITOLE = ['Pornim', 'Feluri de forță', 'Feluri de rezistență', 'Mobilitatea și stabilitatea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const TREI = [
  ...randCuv([['t1', 'forța'], ['t2', 'rezistența'], ['t3', 'mobilitatea']], 80, { m: 26, bg: '#fde68a' }),
  ...rand([['u1', '💪', 'puternic'], ['u2', '🫁', 'rezistent'], ['u3', '🤸', 'mlădios']], 220, { m: 80 }),
];
const FORTA = [
  et('f1', 'forța dinamică: mușchii lucrează în mișcare', 312, 45, '#ffffff', 20),
  ob('f2', '🦵', 'segmentară: o parte a corpului', 160, 165, 80),
  ob('f3', '🐻', 'generală: tot corpul', 464, 165, 80),
  et('f4', 'genuflexiuni · flotări la perete', 160, 300, '#bfdbfe', 17),
  et('f5', 'mersul ursului, pe brațe și picioare', 464, 300, '#bfdbfe', 17),
];
const EXPLOZIV = [
  et('x1', 'forța explozivă: forță mare, foarte repede', 312, 45, '#fde68a', 20),
  ...rand([['x2', '🦘', 'săritura de pe loc'], ['x3', '⬆️', 'săritura în sus'], ['x4', '🏐', 'aruncarea mingii']], 160, { m: 76, cls: 'ingust' }),
  et('x5', 'puține repetări, odihnit, pauze', 312, 300, '#bbf7d0', 21),
];
const REZ = [
  ob('r1', '🗣️', 'aerobă: lung, ușor', 110, 120, 76),
  ob('r2', '🔀', 'mixtă: rapid, apoi ușor', 312, 120, 76),
  ob('r3', '🦵', 'musculară: multe repetări', 514, 120, 76),
  et('r4', 'alergare ușoară · jocuri · planșa, genuflexiuni', 312, 300, '#bfdbfe', 19),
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
const SIGURANTA = coloanaCuv([
  ['g1', 'fără greutăți mari: greutatea corpului'],
  ['g2', 'expir la efort, nu țin aerul'],
  ['g3', 'întinderi lente, fără arcuiri'],
  ['g4', 'doare sau amețesc: mă opresc, spun'],
], 70, { m: 21, bg: '#fecdd3' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. Știi deja că forța, rezistența și mobilitatea fac corpul puternic, rezistent și mlădios. Azi aflăm feluri noi de forță și de rezistență și facem mobilitate pe muzică.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Feluri de forță? Nu e doar una?' },
  { c: 'B', poza: 'arata', t: 'Sunt mai multe! Mușchii pot lucra încet sau foarte repede, o singură parte a corpului sau tot corpul. Le descoperim pe rând.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Forța dinamică înseamnă că mușchii lucrează în mișcare, ca la genuflexiuni. Când lucrează o singură parte a corpului, de exemplu picioarele, forța e segmentară. Când lucrează tot corpul, ca la mersul ursului, pe brațe și picioare, forța e generală.', s: { obiecte: FORTA } },
  { c: 'B', q: { text: 'Mergi ca ursul, sprijinit pe palme și pe tălpi. Ce forță lucrezi?', var: ['generală', 'segmentară'], corect: 'generală', bine: 'Corect! Lucrează brațele, picioarele, burta și spatele, adică tot corpul.', rau: 'La mersul ursului nu lucrează doar o parte. Lucrează tot corpul, deci forța e generală.' }, s: { obiecte: cu(FORTA, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Forța explozivă înseamnă o forță mare, făcută foarte repede: săritura de pe loc, săritura în sus, aruncarea mingii. E forța împreună cu viteza. O lucrăm odihniți, cu puține repetări și cu pauze.', s: { obiecte: EXPLOZIV } },
  { c: 'B', q: { text: 'Sari cât mai sus, dintr-odată. Ce fel de forță folosești?', var: ['explozivă', 'generală, lentă', 'deloc forță'], corect: 'explozivă', bine: 'Bravo! Forță mare, într-o clipă: e forță explozivă.', rau: 'Săritura cere multă forță într-un timp foarte scurt. Asta e forța explozivă.' }, s: { obiecte: cu(EXPLOZIV, 'x3', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rezistența aerobă: un efort lung și ușor, în care respiri destul aer și poți vorbi. Rezistența mixtă: alternezi porțiuni mai rapide, când gâfâi, cu porțiuni ușoare, când te refaci, ca în jocurile cu mingea.', s: { obiecte: REZ } },
  { c: 'B', poza: 'arata', t: 'Rezistența musculară locală înseamnă că un grup de mușchi lucrează mult timp fără să obosească repede: multe genuflexiuni ușoare sau planșa ținută. Forța arată cât de puternic e mușchiul, iar rezistența, cât timp rezistă.', s: { obiecte: cu(REZ, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Alergi ușor mult timp și poți vorbi cu colegul. Ce rezistență lucrezi?', var: ['aerobă', 'mixtă', 'explozivă'], corect: 'aerobă', bine: 'Corect! Efort lung și ușor, cu destul aer: rezistență aerobă.', rau: 'Dacă poți vorbi, respiri destul aer. Efortul lung și ușor lucrează rezistența aerobă.' }, s: { obiecte: cu(REZ, 'r1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și inima ce face la efort?' },
  { c: 'B', poza: 'arata', t: 'Bate mai repede, ca să ducă mai mult sânge mușchilor. După efort, pulsul revine treptat, în câteva minute. Cu antrenament, revine tot mai repede.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mobilitatea coloanei: aplecări înainte, extensii, înclinări în lateral și răsuciri, toate lente. Mobilitatea șoldurilor: articulația coxo-femurală leagă coapsa de bazin. O lucrăm cu „fluturele” sau prin balansarea piciorului, ținându-ne de un perete.', s: { obiecte: MOB } },
  { c: 'B', poza: 'arata', t: 'Încheieturile trebuie să fie și mobile, și stabile. Stabilitatea înseamnă că mușchii din jur țin umărul, cotul, genunchiul și glezna la locul lor. O lucrăm stând într-un picior, cu flotări la perete și ținând genunchiul spre vârful piciorului.', s: { obiecte: cu(MOB, ['m3', 'm4', 'm5', 'm6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Articulația coxo-femurală este articulația...', var: ['șoldului', 'cotului', 'gleznei'], corect: 'șoldului', bine: 'Corect! Ea leagă coapsa de bazin.', rau: 'Cuvântul ne spune: leagă coapsa de bazin. E articulația șoldului.' }, s: { obiecte: cu(MOB, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Elasticitatea înseamnă că mușchiul se poate lungi și revine. Facem întinderi lente, fără arcuiri, cu mușchii încălziți. Pe muzică e mai frumos: muzică vioaie la încălzire și la aerobic, muzică lentă la întinderi. Numărăm pe opt timpi.', s: { obiecte: MUZICA } },
  { c: 'B', q: { text: 'Ce muzică alegi pentru întinderi?', var: ['lentă, liniștită', 'foarte rapidă'], corect: 'lentă, liniștită', bine: 'Bravo! Întinderile se fac lent, deci și muzica e lentă.', rau: 'La muzica rapidă ne grăbim și ne arcuim. Întinderile cer muzică lentă.' }, s: { obiecte: cu(MUZICA, 'z2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța: fără greutăți mari, ne folosim de greutatea corpului. Expirăm la efort. Întinderile sunt lente, fără arcuiri. Dacă doare sau amețim, ne oprim și spunem unui adult.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Cum faci o întindere corectă?', var: ['lent, fără arcuiri', 'cu arcuiri rapide', 'cu mușchii reci'], corect: 'lent, fără arcuiri', bine: 'Corect! Mușchiul se lungește încet și în siguranță.', rau: 'Arcuirile și mușchii reci pot întinde prea tare mușchiul. Întinderea e lentă, fără arcuiri.' }, s: { obiecte: SIGURANTA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte felurile de forță, de rezistență și de mobilitate.', s: { obiecte: [], card: { titlu: '⭐ Forța, rezistența, mobilitatea', randuri: ['Forța: dinamică, segmentară sau generală; explozivă: mare și rapidă.', 'Rezistența aerobă: lung, ușor; mixtă: alternez ritmul.', 'Rezistența musculară: mușchiul lucrează mult fără să obosească.', 'Mobilitate: coloana și șoldurile; stabilitate: umăr, cot, genunchi, gleznă.', 'Întinderi lente pe muzică, fără arcuiri; expir la efort.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Forța poate fi segmentară, generală sau explozivă. Rezistența poate fi aerobă, mixtă sau musculară locală. Mobilitatea se lucrează lent, fără arcuiri, iar stabilitatea ține încheieturile la locul lor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Genuflexiunile lucrează mai ales forța...', null, 'picioarelor', ['brațelor', 'gâtului'], 'La genuflexiune lucrează coapsele și fesele.'),
    e('Forța mare, făcută foarte repede, se numește...', null, 'explozivă', ['statică', 'aerobă'], 'Explozivă înseamnă puternică și rapidă, ca o săritură.'),
    e('Efortul lung și ușor, în care poți vorbi, este...', null, 'aerob', ['exploziv', 'mixt'], 'Respiri destul aer: efortul e aerob.'),
    e('Un meci de minifotbal, cu sprinturi și pauze, lucrează rezistența...', null, 'mixtă', ['aerobă, doar', 'explozivă'], 'Alternezi porțiuni rapide cu porțiuni ușoare: rezistență mixtă.'),
    e('Articulația coxo-femurală leagă coapsa de...', null, 'bazin', ['genunchi', 'gleznă'], 'Coxo-femurală înseamnă între bazin și coapsă.'),
    e('Când expiri la genuflexiune?', null, 'când urc', ['când cobor', 'niciodată'], 'Expirăm la partea grea, adică la ridicare.'),
    e('Simți durere la un exercițiu. Ce faci?', null, 'mă opresc și spun unui adult', ['continui', 'grăbesc ritmul'], 'Durerea înseamnă oprire.'),
  ];
}
