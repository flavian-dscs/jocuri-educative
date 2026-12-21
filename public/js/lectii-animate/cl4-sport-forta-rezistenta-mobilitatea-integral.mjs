// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre forță, rezistență și mobilitate.
// Ce știm deja (forța și grupele de mușchi, rezistența și pulsul, proba vorbirii, mobilitatea și articulațiile,
// repetările și seriile). Forța dinamică (izotonică) și statică; segmentară (pe grupe de mușchi) și generală; forța
// explozivă; forța în regimul celorlalte calități. Rezistența generală la efort aerob și mixt; rezistența musculară
// locală și deosebirea ei de forță; inima și revenirea pulsului. Mobilitatea coloanei vertebrale și a șoldurilor
// (articulațiile coxo-femurale); stabilitatea umărului, cotului, genunchiului și gleznei. Elasticitatea musculară,
// întinderile corecte, exercițiile pe fond muzical, pe opt timpi. Capcane; aplicăm: circuitul pe muzică și
// antrenamentul sigur de acasă; fișa. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-forta-rezistenta-mobilitatea-integral', baza: 'cl4-sport-forta-rezistenta-mobilitatea', titlu: 'Forța, rezistența (aerobă și musculară) și mobilitatea pe muzică', icon: '💪', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-forta-rezistenta-mobilitatea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Forța dinamică: segmentară și generală', 'Forța explozivă și forța cu alte calități', 'Rezistența: aerobă, mixtă, musculară', 'Mobilitatea și stabilitatea', 'Elasticitatea, pe muzică', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [ob('s1', '💪', null, 160, 140, 100), ob('s2', '🫁', null, 312, 140, 100), ob('s3', '🤸', null, 464, 140, 100), et('s4', 'puternic · rezistent · mlădios', 312, 290, '#fde68a', 22)];
const STIUTE = [
  et('t1', 'forța: mușchii împing, trag, ridică', 312, 50, '#bfdbfe', 20),
  et('t2', 'rezistența: efort lung; pulsul, proba vorbirii', 312, 115, '#bfdbfe', 20),
  et('t3', 'mobilitatea: mișcări ample în articulații', 312, 180, '#bfdbfe', 20),
  et('t4', '1 repetare = o executare', 312, 255, '#ffffff', 20),
  et('t5', '1 serie = repetări fără pauză', 312, 315, '#ffffff', 20),
];
const DINAMIC = [
  ob('d1', '🏋️', 'dinamică: mușchii lucrează în mișcare', 170, 130, 84),
  ob('d2', '🧱', 'statică: țin o poziție nemișcat', 454, 130, 84),
  et('d3', 'genuflexiuni, flotări', 170, 290, '#bfdbfe', 19),
  et('d4', 'planșa ținută', 454, 290, '#bfdbfe', 19),
];
const GRUPE = coloanaCuv([
  ['g1', 'picioarele: genuflexiuni'],
  ['g2', 'brațele și pieptul: flotări la perete'],
  ['g3', 'burta: abdomene, pe saltea, la oră'],
  ['g4', 'spatele: avionul, pe saltea, la oră'],
], 70, { m: 21, bg: '#bfdbfe' }, 70);
const GENERALA = [
  ...rand([['n1', '🐻', 'mersul ursului'], ['n2', '🐛', 'târârea, la sală'], ['n3', '🧗', 'cățărarea, la sală']], 130, { m: 76 }),
  et('n4', 'forța generală: lucrează tot corpul', 312, 290, '#fde68a', 21),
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
const FORTA_REZ = [
  et('v1', 'forța: cât de puternic e mușchiul', 312, 110, '#fde68a', 22),
  et('v2', 'rezistența musculară: cât timp rezistă', 312, 190, '#bbf7d0', 22),
  et('v3', 'o săritură înaltă ≠ multe genuflexiuni ușoare', 312, 290, '#ffffff', 19),
];
const COLOANA = [
  et('l0', 'mobilitatea coloanei', 312, 40, '#ffffff', 22),
  ...rand([['l1', '🙇', 'aplecare înainte'], ['l2', '🐈', 'extensie: pisica'], ['l3', '↔️', 'înclinare laterală'], ['l4', '🔄', 'răsucire']], 150, { m: 62, cls: 'ingust' }),
  et('l5', 'toate lente, fără smucituri', 312, 300, '#bbf7d0', 21),
];
const SOLD = [
  ob('o1', '🦋', 'fluturele, din șezând', 160, 130, 84),
  ob('o2', '🦵', 'balansarea piciorului, la perete', 464, 130, 84),
  et('o3', 'articulația coxo-femurală = șoldul', 312, 290, '#fde68a', 21),
  et('o4', 'leagă coapsa de bazin', 312, 340, '#ffffff', 18),
];
const STABIL = [
  et('b0', 'stabilitate: mușchii țin articulația la locul ei', 312, 45, '#bbf7d0', 19),
  ...rand([['b1', '🦩', 'glezna, genunchiul: într-un picior'], ['b2', '🧱', 'umărul, cotul: flotări la perete'], ['b3', '🦵', 'genunchiul spre vârful piciorului']], 170, { m: 70, cls: 'ingust' }),
];
const MUZICA = [
  ob('z1', '🎵', 'vioaie: încălzire, aerobic', 170, 120, 90), ob('z2', '🎶', 'lentă: întinderi', 454, 120, 90),
  et('z3', 'numărăm pe opt timpi: 1 2 3 4 5 6 7 8', 312, 270, '#fde68a', 20),
  et('z4', 'lent, fără arcuiri, cu mușchii încălziți', 312, 325, '#bbf7d0', 20),
];
const INTINDERE = coloanaCuv([
  ['i1', 'după încălzire sau la finalul orei'],
  ['i2', 'cobor lent, până la o întindere plăcută'],
  ['i3', 'țin nemișcat, respir liniștit'],
  ['i4', 'fără arcuiri, fără durere'],
], 80, { m: 21, bg: '#bbf7d0' }, 72);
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. Azi facem toată lecția despre forță, rezistență și mobilitate: felurile noi de forță și de rezistență, cum ne ținem încheieturile stabile și cum facem întinderi pe muzică.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La ce-mi folosesc toate trei, în afară de ora de sport?' },
  { c: 'B', poza: 'arata', t: 'Forța te ajută să cari ghiozdanul și să sari peste o băltoacă. Rezistența, să te joci mult afară fără să obosești repede. Mobilitatea, să te apleci ușor după o minge rostogolită sub bancă.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Forța e capacitatea mușchilor de a învinge o greutate: ei împing, trag, ridică. La vârsta ta, greutatea pe care o ridicăm este propriul corp.', s: { obiecte: cu(STIUTE, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rezistența e capacitatea de a face un efort mult timp, fără să obosești repede. La efort, pulsul crește. Proba vorbirii ne arată ritmul bun: dacă poți vorbi, alergi potrivit.', s: { obiecte: cu(STIUTE, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mobilitatea e capacitatea articulațiilor de a face mișcări ample. O lucrăm cu întinderi lente. Mai știm că o repetare e o executare, iar o serie e un grup de repetări fără pauză.', s: { obiecte: cu(STIUTE, ['t3', 't4', 't5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Faci 3 serii de câte 8 genuflexiuni. Câte genuflexiuni faci în total?', rostit: 'Faci trei serii de câte opt genuflexiuni. Câte genuflexiuni faci în total?', var: [24, 11, 38], corect: 24, bine: 'Corect! Trei ori opt fac douăzeci și patru.', rau: 'Înmulțim: trei serii ori opt repetări fac douăzeci și patru.' }, s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: forța dinamică și explozivă, rezistența aerobă, mixtă și musculară, stabilitatea încheieturilor și întinderile pe muzică.' },

  // Forța dinamică: segmentară și generală
  { cap: 2, c: 'B', poza: 'arata', t: 'Forța dinamică înseamnă că mușchii lucrează în mișcare: se scurtează și se lungesc, ca la genuflexiuni și la flotări. Profesorii îi mai spun forță izotonică. Când ținem o poziție nemișcați, ca la planșă, mușchii lucrează static.', s: { obiecte: DINAMIC } },
  { c: 'B', poza: 'arata', t: 'Forța segmentară lucrează o singură parte a corpului, adică un segment. Picioarele, cu genuflexiuni. Brațele și pieptul, cu flotări la perete. Burta și spatele, cu abdomene și cu avionul, pe saltea, la oră.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Forța generală lucrează tot corpul deodată: mersul ursului, pe palme și pe tălpi, târârea pe sub obstacole sau cățărarea pe scara fixă, la sală, cu profesorul.', s: { obiecte: GENERALA } },
  { c: 'B', q: { text: 'Mergi ca ursul, sprijinit pe palme și pe tălpi. Ce forță lucrezi?', var: ['generală', 'segmentară'], corect: 'generală', bine: 'Corect! Lucrează brațele, picioarele, burta și spatele, adică tot corpul.', rau: 'La mersul ursului nu lucrează doar o parte. Lucrează tot corpul, deci forța e generală.' }, s: { obiecte: cu(GENERALA, 'n1', { lumina: true }) } },
  { c: 'B', q: { text: 'Flotările la perete lucrează mai ales...', var: ['brațele și pieptul', 'picioarele', 'tot corpul la fel'], corect: 'brațele și pieptul', bine: 'Bravo! E forță segmentară, a brațelor și a pieptului.', rau: 'Când împingi din perete, lucrează mai ales brațele și pieptul.' }, s: { obiecte: cu(GRUPE, 'g2', { lumina: true }) } },

  // Forța explozivă și forța cu alte calități
  { cap: 3, c: 'B', poza: 'arata', t: 'Forța explozivă înseamnă o forță mare, făcută foarte repede: săritura de pe loc, săritura în sus, aruncarea mingii. Mușchii lucrează dintr-odată, ca un arc care se destinde.', s: { obiecte: EXPLOZIV } },
  { c: 'B', poza: 'arata', t: 'O lucrăm odihniți, imediat după încălzire, cu puține repetări și cu pauze lungi, ca fiecare săritură să fie la fel de puternică. Aterizăm pe ambele picioare, cu genunchii îndoiți.', s: { obiecte: cu(EXPLOZIV, 'x5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Forța lucrează și împreună cu celelalte calități. Forța cu viteza dă forța explozivă. Forța cu rezistența înseamnă multe repetări. Forța cu îndemânarea înseamnă o aruncare puternică și precisă.', s: { obiecte: REGIM } },
  { c: 'B', q: { text: 'Sari cât mai sus, dintr-odată. Ce fel de forță folosești?', var: ['explozivă', 'statică', 'deloc forță'], corect: 'explozivă', bine: 'Bravo! Forță mare, într-o clipă: e forță explozivă.', rau: 'Săritura cere multă forță într-un timp foarte scurt. Asta e forța explozivă.' }, s: { obiecte: EXPLOZIV } },
  { c: 'B', q: { text: 'Arunci mingea departe și nimerești ținta. Forța lucrează cu...', var: ['îndemânarea', 'mobilitatea', 'rezistența aerobă'], corect: 'îndemânarea', bine: 'Corect! Departe cere forță, iar ținta cere îndemânare.', rau: 'Nimerirea țintei arată precizia, adică îndemânarea. Forța se combină aici cu îndemânarea.' }, s: { obiecte: cu(REGIM, 'k3', { lumina: true }) } },

  // Rezistența: aerobă, mixtă, musculară
  { cap: 4, c: 'B', poza: 'arata', t: 'Rezistența generală aerobă: un efort lung și ușor, în care respiri destul aer. Cuvântul aerob vine de la aer. Exemple: alergarea ușoară, mersul pe bicicletă, înotul cu un adult, jocurile lungi.', s: { obiecte: cu(REZ, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Proba vorbirii ne arată ritmul aerob: dacă poți vorbi în timp ce alergi, ritmul e potrivit. Dacă gâfâi și nu mai poți vorbi, încetinești.', s: { obiecte: cu(REZ, ['r1', 'r4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rezistența mixtă: alternezi porțiuni mai rapide, când gâfâi, cu porțiuni ușoare, când te refaci. Așa se întâmplă în jocurile cu mingea: sprintezi după minge, apoi alergi ușor înapoi.', s: { obiecte: cu(REZ, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'Un meci de minifotbal, cu sprinturi și alergare ușoară, lucrează rezistența...', var: ['mixtă', 'aerobă, doar', 'explozivă'], corect: 'mixtă', bine: 'Corect! Ritmul se schimbă mereu: rapid, apoi ușor.', rau: 'În joc alternezi sprinturile cu alergarea ușoară. Asta e rezistența mixtă.' }, s: { obiecte: REZ } },
  { c: 'B', poza: 'arata', t: 'Rezistența musculară locală înseamnă că un grup de mușchi lucrează mult timp fără să obosească repede: multe genuflexiuni ușoare, la rând, sau planșa ținută.', s: { obiecte: cu(REZ, 'r3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu o confunda cu forța. Forța arată cât de puternic e mușchiul, ca la o săritură înaltă. Rezistența musculară arată cât timp rezistă, ca la multe genuflexiuni ușoare.', s: { obiecte: FORTA_REZ } },
  { c: 'C', poza: 'gandeste', t: 'Și inima ce face la efortul lung?' },
  { c: 'B', poza: 'arata', t: 'Bate mai repede, ca să ducă mai mult sânge mușchilor. După efort, pulsul revine treptat, în câteva minute. Cu antrenament, inima se întărește și pulsul revine tot mai repede.' },
  { c: 'B', q: { text: 'Ții planșa cât mai mult, fără să cobori. Ce antrenezi?', var: ['rezistența musculară', 'forța explozivă', 'viteza'], corect: 'rezistența musculară', bine: 'Bravo! Mușchii burții și ai spatelui lucrează mult timp.', rau: 'Nu e o mișcare rapidă și nici o săritură. Mușchii rezistă mult timp: e rezistența musculară.' }, s: { obiecte: FORTA_REZ } },

  // Mobilitatea și stabilitatea
  { cap: 5, c: 'B', poza: 'arata', t: 'Coloana vertebrală se mișcă în patru feluri: aplecare înainte, extensie, adică arcuirea ușoară înapoi, ca la pisică, înclinare în lateral și răsucire. Toate le facem lent, fără smucituri.', s: { obiecte: COLOANA } },
  { c: 'B', poza: 'arata', t: 'Articulația coxo-femurală e articulația șoldului: leagă coapsa de bazin. Mobilitatea ei o lucrăm cu „fluturele”, din șezând, și prin balansarea piciorului înainte și înapoi, cu mâna sprijinită de perete.', s: { obiecte: SOLD } },
  { c: 'B', q: { text: 'Articulația coxo-femurală este articulația...', var: ['șoldului', 'cotului', 'gleznei'], corect: 'șoldului', bine: 'Corect! Ea leagă coapsa de bazin.', rau: 'Cuvântul ne spune: leagă coapsa de bazin. E articulația șoldului.' }, s: { obiecte: cu(SOLD, 'o3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Articulațiile trebuie să fie și mobile, și stabile. Stabilitatea înseamnă că mușchii din jur țin umărul, cotul, genunchiul și glezna la locul lor, ca să nu se răsucească greșit la o aterizare sau la o întoarcere.', s: { obiecte: cu(STABIL, 'b0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Glezna și genunchiul devin stabile când stăm într-un picior. Umărul și cotul, prin flotări la perete. Iar la genuflexiuni și la aterizare, genunchiul merge spre vârful piciorului, nu spre interior.', s: { obiecte: STABIL } },
  { c: 'B', q: { text: 'La genuflexiune, încotro trebuie să privească genunchii?', var: ['spre vârful picioarelor', 'spre interior', 'spre exterior'], corect: 'spre vârful picioarelor', bine: 'Corect! Așa genunchiul rămâne stabil și protejat.', rau: 'Genunchii strânși spre interior sau răsuciți nu sunt stabili. Ei merg pe direcția vârfurilor.' }, s: { obiecte: cu(STABIL, 'b3', { lumina: true }) } },

  // Elasticitatea, pe muzică
  { cap: 6, c: 'B', poza: 'arata', t: 'Elasticitatea înseamnă că mușchiul se poate lungi și apoi revine, ca un elastic. Mușchii elastici lasă articulațiile să se miște larg și se rănesc mai greu.', s: { obiecte: INTINDERE } },
  { c: 'B', poza: 'arata', t: 'Întinderea corectă: după încălzire sau la finalul orei. Cobori lent, până la o întindere plăcută, nu până la durere. Ții nemișcat și respiri liniștit. Fără arcuiri.', s: { obiecte: cu(INTINDERE, ['i2', 'i3', 'i4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe muzică e mai frumos. Muzica vioaie e pentru încălzire și pentru aerobic, muzica lentă pentru întinderi. Numărăm pe opt timpi, ca la dans: o mișcare durează patru sau opt timpi.', s: { obiecte: MUZICA } },
  { c: 'B', poza: 'arata', t: 'Ridică-te, cu loc liber în jur, și pune o melodie liniștită. Fă înclinări laterale lente: patru timpi spre dreapta, patru timpi spre stânga. Repetă de câteva ori.', s: { obiecte: cu(MUZICA, 'z3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Am numărat repede și m-am arcuit de câteva ori.' },
  { c: 'B', poza: 'arata', t: 'Încetinește după muzică. Arcuirile smucesc mușchiul, iar el se strânge în loc să se lungească. Lent și ținut, așa se lungește.', s: { obiecte: cu(MUZICA, 'z4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce muzică alegi pentru întinderi?', var: ['lentă, liniștită', 'foarte rapidă'], corect: 'lentă, liniștită', bine: 'Bravo! Întinderile se fac lent, deci și muzica e lentă.', rau: 'La muzica rapidă ne grăbim și ne arcuim. Întinderile cer muzică lentă.' }, s: { obiecte: cu(MUZICA, 'z2', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: greutăți mari, ca ganterele părinților; oasele și încheieturile tale încă cresc. A doua: ne ținem respirația; expirăm la efort. A treia: multe sărituri explozive, obosiți.', s: { obiecte: cu(CAPCANE, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: pornim alergarea prea tare și ne oprim repede, cu junghi. A cincea: întinderi cu arcuiri sau cu mușchii reci. A șasea: continuăm deși doare. Durerea sau amețeala înseamnă oprire și un adult anunțat.', s: { obiecte: cu(CAPCANE, ['c4', 'c5', 'c6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Sora mai mare îți oferă ganterele ei grele. Ce faci?', var: ['le refuz, lucrez cu greutatea corpului', 'le ridic de multe ori', 'le iau pe amândouă deodată'], corect: 'le refuz, lucrez cu greutatea corpului', bine: 'Corect! La vârsta ta, greutatea corpului e destulă.', rau: 'Oasele și încheieturile tale încă cresc. Greutățile mari le pot răni.' }, s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să alergi mult timp. Cum pornești?', var: ['într-un ritm ușor, în care pot vorbi', 'cât pot de repede', 'cu sărituri'], corect: 'într-un ritm ușor, în care pot vorbi', bine: 'Bravo! Ritmul ușor te ține mult timp în alergare.', rau: 'Pornirea prea tare te obosește repede. Alegi ritmul în care poți vorbi.' }, s: { obiecte: cu(CAPCANE, 'c4', { lumina: true }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un circuit pe muzică, după încălzire. Citim fiecare stație și ne întrebăm: ce calitate lucrează?', s: { obiecte: CIRCUIT } },
  { c: 'B', q: { text: 'La stația cu săriturile pe ambele picioare, ce forță lucrezi?', var: ['explozivă', 'statică', 'deloc forță'], corect: 'explozivă', bine: 'Bravo! Săriturile cer forță mare, într-o clipă.', rau: 'Săritura e o mișcare puternică și rapidă. Forța e explozivă.' }, s: { obiecte: cu(CIRCUIT, 'q2', { lumina: true }) } },
  { c: 'B', q: { text: 'Prima stație e alergarea ușoară, pe muzică vioaie. Ce lucrează?', var: ['rezistența aerobă', 'forța explozivă', 'mobilitatea șoldului'], corect: 'rezistența aerobă', bine: 'Corect! Efort ușor, continuu, în care poți vorbi.', rau: 'Alergarea ușoară, în care poți vorbi, lucrează rezistența aerobă.' }, s: { obiecte: cu(CIRCUIT, 'q1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și acasă ce pot face?' },
  { c: 'B', poza: 'arata', t: 'Acasă, cu acordul părinților: genuflexiuni, flotări la perete, echilibru lângă perete, înclinări și întinderi lente, pe muzică. Pentru rezistență, joacă-te mult afară. Exercițiile pe saltea și cățărarea le facem la oră, cu profesorul.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'bucuros', t: 'Notează-ți câte genuflexiuni corecte faci azi. Peste o lună, te compari cu tine, nu cu colegii. Fiecare crește în ritmul lui!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Forța dinamică: mușchii lucrează în mișcare; segmentară sau generală.', 'Forța explozivă: mare și rapidă; puține repetări, odihnit.', 'Rezistența aerobă: lung, ușor, pot vorbi; mixtă: alternez ritmul.', 'Rezistența musculară: mușchiul lucrează mult timp fără să obosească.', 'Mobilitatea: coloana în patru feluri și șoldul (coxo-femurală).', 'Stabilitatea: mușchii țin umărul, cotul, genunchiul, glezna la loc.', 'Întinderi lente pe muzică, fără arcuiri; expir la efort; fără greutăți mari.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['forță dinamică: mușchii lucrează în mișcare', 'forță explozivă: forță mare, foarte repede', 'efort aerob: lung, ușor, cu aer destul', 'efort mixt: rapid, apoi ușor, pe rând', 'coxo-femurală: articulația șoldului', 'elasticitate: mușchiul se lungește și revine'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Forța dinamică (izotonică): mușchii lucrează în mișcare. Segmentară: o parte a corpului; generală: tot corpul.',
    'Forța explozivă: forță mare, făcută foarte repede (sărituri, aruncări). Se lucrează odihnit, cu puține repetări.',
    'Rezistența aerobă: efort lung și ușor, în care poți vorbi. Rezistența mixtă: porțiuni rapide alternate cu porțiuni ușoare.',
    'Rezistența musculară locală: un grup de mușchi lucrează mult timp fără să obosească. Forța arată cât de puternic e mușchiul.',
    'Mobilitatea coloanei: aplecare, extensie, înclinare, răsucire. Articulația coxo-femurală este articulația șoldului.',
    'Stabilitatea: mușchii țin umărul, cotul, genunchiul și glezna la locul lor. La genuflexiune, genunchii merg spre vârfuri.',
    'Elasticitatea: întinderi lente, după încălzire, fără arcuiri și fără durere; pe muzică lentă, numărând pe opt timpi.',
    'Siguranța: fără greutăți mari, expirăm la efort, ne oprim dacă doare sau amețim.',
  ],
  cuvinte: [
    { cuvant: 'forță dinamică', sens: 'forța în care mușchii lucrează în mișcare (se mai numește izotonică)' },
    { cuvant: 'forță explozivă', sens: 'forță mare, făcută într-un timp foarte scurt' },
    { cuvant: 'efort aerob', sens: 'efort lung și ușor, în care respirăm destul aer' },
    { cuvant: 'efort mixt', sens: 'efort în care alternăm porțiuni rapide cu porțiuni ușoare' },
    { cuvant: 'articulația coxo-femurală', sens: 'articulația șoldului, care leagă coapsa de bazin' },
    { cuvant: 'elasticitate', sens: 'însușirea mușchiului de a se lungi și de a reveni' },
  ],
  intrebari: [
    { q: 'Ce este forța explozivă? Dă un exemplu.', r: 'O forță mare, făcută foarte repede; de exemplu săritura în sus.' },
    { q: 'Cum știi că alergi într-un ritm aerob?', r: 'Pot vorbi în timp ce alerg (proba vorbirii).' },
    { q: 'Cum faci o întindere corectă?', r: 'După încălzire, lent, până la o întindere plăcută, ținut, fără arcuiri.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Forța poate fi segmentară, generală sau explozivă. Rezistența poate fi aerobă, mixtă sau musculară locală. Mobilitatea se lucrează lent, fără arcuiri, iar stabilitatea ține încheieturile la locul lor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Forța mare, făcută foarte repede, se numește...', null, 'explozivă', ['statică', 'aerobă'], 'Explozivă înseamnă puternică și rapidă, ca o săritură.'),
    e('Efortul lung și ușor, în care poți vorbi, este...', null, 'aerob', ['exploziv', 'mixt'], 'Respiri destul aer: efortul e aerob.'),
    e('Articulația coxo-femurală este articulația...', null, 'șoldului', ['cotului', 'umărului'], 'Ea leagă coapsa de bazin.'),
    e('Ce muzică se potrivește la încălzire?', null, 'vioaie', ['foarte lentă', 'deloc'], 'Muzica vioaie ne pune în mișcare; cea lentă e pentru întinderi.'),
    // mediu
    e('Genuflexiunile lucrează forța...', null, 'segmentară, a picioarelor', ['generală, a întregului corp', 'explozivă'], 'Lucrează mai ales o parte a corpului: picioarele.'),
    e('Când mușchii lucrează în mișcare, forța este...', null, 'dinamică', ['statică', 'aerobă'], 'Dinamic înseamnă în mișcare.'),
    e('Un meci de minihandbal lucrează rezistența...', null, 'mixtă', ['doar aerobă', 'explozivă'], 'Alternezi sprinturile cu alergarea ușoară.'),
    e('Ce înseamnă o articulație stabilă?', null, 'mușchii o țin la locul ei', ['se mișcă oricum', 'nu se mișcă deloc'], 'Stabilitatea vine de la mușchii din jurul articulației.'),
    e('Cum se numește arcuirea ușoară a spatelui înapoi?', null, 'extensie', ['răsucire', 'înclinare laterală'], 'Extensia e opusul aplecării înainte.'),
    e('Când expiri la genuflexiune?', null, 'când urc', ['când cobor', 'niciodată'], 'Expirăm la partea grea, adică la ridicare.'),
    // de gândire
    e('Faci 4 serii de câte 6 genuflexiuni. Câte faci în total?', 'Faci patru serii de câte șase genuflexiuni. Câte faci în total?', 24, [10, 46], 'Înmulțim numărul de serii cu numărul de repetări.'),
    e('Andrei face multe sărituri, obosit, și sare tot mai jos. Ce îi spui?', null, 'să facă pauză; puține sărituri, odihnit', ['să sară și mai mult', 'să nu mai sară niciodată'], 'Forța explozivă se lucrează odihnit, cu puține repetări.'),
    e('Care e diferența dintre forță și rezistența musculară?', null, 'forța: cât de puternic; rezistența: cât timp', ['sunt același lucru', 'forța: cât timp; rezistența: cât de puternic'], 'Forța arată puterea mușchiului, rezistența arată cât timp lucrează fără să obosească.'),
    e('La o întindere simți durere. Ce faci?', null, 'revin puțin, până la o întindere plăcută', ['împing mai tare', 'fac arcuiri'], 'Întinderea corectă e plăcută, nu dureroasă.'),
  ];
}
