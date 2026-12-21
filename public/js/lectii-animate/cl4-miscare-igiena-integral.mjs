// Științe ale naturii, clasa a IV-a (varianta Integrală): Omul – menținerea stării de sănătate: mișcarea și regulile de
// igienă, toată lecția de la școală, spusă concis. Ce știm deja: oasele, mușchii, inima și plămânii lucrează împreună;
// stilul de viață sănătos. Mișcarea și corpul (ce se întâmplă la efort, ce câștigăm, grija în timpul efortului: încălzirea,
// apa, echipamentul, oprirea la durere). Felurile mișcării (rezistență, forță, flexibilitate), intensitatea și testul
// vorbirii, cel puțin o oră pe zi, adunată din bucăți. Odihna și somnul (cam zece ore, ore regulate, fără ecran înainte de
// somn). Igiena corpului (microbii și cum trec, spălatul pe mâini – când și cum –, dinții: placa bacteriană, caria,
// periajul, dentistul; dușul, hainele, unghiile, obiectele personale). Igiena la școală și acasă (aerisirea, strănutul în
// cot, postura, ghiozdanul, ecranele, aerul fără fum de țigară). Capcane („nu sunt bun la sport”, mișcarea doar duminica,
// guma în locul periuței, ecranul ca odihnă). Aplicăm: jurnalul de sănătate al lui Matei. Ton încurajator, fără sfaturi
// medicale. Varianta De bază: cl4-miscare-igiena. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-miscare-igiena-integral', baza: 'cl4-miscare-igiena', titlu: 'Mișcarea și regulile de igienă pentru o viață sănătoasă', icon: '🏃', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-miscare-igiena'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Mișcarea și corpul', 'Felurile mișcării', 'Odihna și somnul', 'Igiena corpului', 'Igiena la școală și acasă', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// ---------- tabla ----------
const STIL = [ob('s1', '🏃', 'mișcare', 90, 130, 80), ob('s2', '😴', 'odihnă', 240, 130, 80), ob('s3', '🧼', 'igienă', 390, 130, 80), ob('s4', '🥗', 'hrană echilibrată', 540, 130, 80), et('s5', 'stil de viață sănătos = obiceiuri mici, zi de zi', 312, 300, '#bbf7d0', 21)];
const CORP = [ob('k1', '🦴', 'oasele: susțin', 110, 130, 76), ob('k2', '💪', 'mușchii: mișcă', 250, 130, 76), ob('k3', '❤️', 'inima: pompează sângele', 390, 130, 76), ob('k4', '🫁', 'plămânii: aerul', 530, 130, 76), et('k5', 'lucrează împreună când ne mișcăm', 312, 300, '#fde68a', 21)];
const EFORT = [
  ob('f0', '🏃', '', 110, 190, 110),
  ...coloanaCuv([['f1', '❤️ inima bate mai repede'], ['f2', '🫁 respirăm mai repede și mai adânc'], ['f3', '💦 transpirăm: corpul se răcorește'], ['f4', '💪 mușchii primesc mai mult sânge']], 85, { m: 20, bg: '#fecdd3' }, 72, 390),
];
const CASTIG = [
  ob('b1', '❤️', 'inimă și plămâni puternici', 90, 120, 64), ob('b2', '🦴', 'mușchi și oase tari', 240, 120, 64), ob('b3', '😴', 'somn mai bun', 390, 120, 64), ob('b4', '😊', 'atenți și bine dispuși', 540, 120, 64),
  et('b5', 'Mișcarea zilnică ne face mai sănătoși.', 312, 290, '#bbf7d0', 22),
];
const GRIJA = [
  ob('r1', '🤸', 'ne încălzim înainte', 90, 120, 64), ob('r2', '💧', 'bem apă', 240, 120, 64), ob('r3', '⛑️', 'cască pe bicicletă', 390, 120, 64), ob('r4', '✋', 'durere? ne oprim', 540, 120, 64),
  et('r5', 'și spunem unui adult', 312, 290, '#fde68a', 22),
];
const TIPURI = [
  et('t1', 'REZISTENȚĂ', 110, 60, '#bfdbfe', 20), et('t2', 'FORȚĂ', 312, 60, '#fecdd3', 20), et('t3', 'FLEXIBILITATE', 514, 60, '#bbf7d0', 20),
  ob('u1', '🏊', 'înot, alergare, bicicletă', 110, 170, 76), ob('u2', '🧗', 'cățărat, sărituri', 312, 170, 76), ob('u3', '🤸', 'întinderi, dans, gimnastică', 514, 170, 76),
  et('v1', 'inima, plămânii', 110, 320, '#f8fafc', 18), et('v2', 'mușchii, oasele', 312, 320, '#f8fafc', 18), et('v3', 'un corp mlădios', 514, 320, '#f8fafc', 18),
];
const INTENS = [
  et('i1', 'MODERATĂ', 170, 60, '#fde68a', 24), et('i2', 'INTENSĂ', 454, 60, '#fecdd3', 24),
  ob('i3', '🚲', 'poți vorbi, dar nu poți cânta', 170, 170, 84), ob('i4', '⚽', 'abia spui câteva cuvinte', 454, 170, 84),
  et('i5', 'zilnic: cel puțin o oră, moderată sau intensă', 312, 330, '#bbf7d0', 20),
];
const ORA = [ob('o1', '🚶', 'drumul: 15 min', 110, 120, 76), ob('o2', '🛝', 'joaca: 20 min', 312, 120, 76), ob('o3', '🚲', 'bicicleta: 25 min', 514, 120, 76), et('o4', '15 + 20 + 25 = 60 de minute = o oră', 312, 290, '#bbf7d0', 22)];
const SOMN = [ob('z1', '🌙', 'cam 10 ore pe noapte', 130, 130, 90), ob('z2', '⏰', 'ore cam aceleași', 312, 130, 90), ob('z3', '📵', 'fără ecran cu o oră înainte', 494, 130, 90), et('z4', 'În somn, corpul se reface și crește.', 312, 300, '#bfdbfe', 22)];
const MICROBI = [
  ob('m0', '🦠', 'microbii: foarte mici', 312, 70, 80),
  ...coloanaCuv([['m1', '🤲 prin mâini'], ['m2', '🤧 prin picăturile de la strănut și tuse'], ['m3', '🍶 prin obiectele folosite de mai mulți']], 190, { m: 21, bg: '#fecdd3' }, 65),
];
const CAND = coloanaCuv([['c1', '🍽️ înainte de masă'], ['c2', '🚽 după toaletă'], ['c3', '🌳 după joaca afară'], ['c4', '🐕 după ce mângâiem animale'], ['c5', '🤧 după ce ne suflăm nasul']], 55, { m: 21, bg: '#bfdbfe' }, 66);
const PASI_MAINI = [
  ...coloanaCuv([['p1', '1. udăm mâinile'], ['p2', '2. punem săpun'], ['p3', '3. frecăm palmele și dosul mâinilor']], 70, { m: 20, bg: '#bfdbfe' }, 60),
  ...coloanaCuv([['p4', '4. printre degete și la unghii'], ['p5', '5. clătim bine'], ['p6', '6. ștergem cu prosopul nostru']], 250, { m: 20, bg: '#bbf7d0' }, 60),
];
const CARIE = [ob('c1', '🍬', 'resturi dulci', 110, 140, 80), { k: 'c2', w: '➜', x: 210, y: 140, m: 44, c: '#16a34a' }, ob('c3', '🦠', 'placa bacteriană', 312, 140, 80), { k: 'c4', w: '➜', x: 414, y: 140, m: 44, c: '#16a34a' }, ob('c5', '🦷', 'caria', 514, 140, 80), et('c6', 'Periatul ia placa înainte să facă rău.', 312, 310, '#bbf7d0', 21)];
const PERIAJ = [ob('r1', '🪥', '', 120, 140, 100), et('r2', 'dimineața și seara', 410, 60, '#fde68a', 19), et('r3', 'cam 2 minute ⏳', 410, 125, '#fde68a', 19), et('r4', 'toate fețele dinților', 410, 190, '#bbf7d0', 19), et('r5', 'la dentist: regulat', 410, 255, '#bbf7d0', 19), et('r6', 'periuța nouă când perii se îndoaie', 312, 345, '#f8fafc', 19)];
const CORP_CURAT = [ob('d1', '🚿', 'duș: des, după sport', 110, 120, 70), ob('d2', '👕', 'haine curate', 250, 120, 70), ob('d3', '💅', 'unghii scurte', 390, 120, 70), ob('d4', '🧦', 'șosete schimbate', 530, 120, 70), et('d5', 'obiecte personale: periuță, prosop, pieptene', 312, 290, '#fecdd3', 20)];
const SCOALA = [ob('a1', '🪟', 'aerisim în pauze', 110, 120, 76), ob('a2', '💪', 'strănut în cot', 312, 120, 76), ob('a3', '🧽', 'bancă și toaletă curate', 514, 120, 76), et('a4', 'La școală, igiena e treaba tuturor.', 312, 290, '#bbf7d0', 22)];
const POSTURA = [
  et('h1', 'ÎN BANCĂ', 170, 50, '#bfdbfe', 22), et('h2', 'LA CALCULATOR', 454, 50, '#bfdbfe', 22),
  ...coloanaCuv([['b1', 'spatele sprijinit'], ['b2', 'tălpile pe podea'], ['b3', 'caietul nu prea aproape']], 120, { m: 19, bg: '#f8fafc' }, 62, 170),
  ...coloanaCuv([['l1', 'ecranul la nivelul ochilor'], ['l2', 'la distanța unui braț'], ['l3', 'ne ridicăm des']], 120, { m: 19, bg: '#f8fafc' }, 62, 454),
  et('h3', 'Postura: felul în care ne ținem corpul', 312, 340, '#fde68a', 19),
];
const GHIOZDAN = [ob('g1', '🎒', '', 140, 150, 120), et('g2', 'doar cărțile zilei', 410, 80, '#bbf7d0', 19), et('g3', 'lucrurile grele lângă spate', 410, 150, '#bbf7d0', 19), et('g4', 'pe ambii umeri', 410, 220, '#bbf7d0', 19)];
const FUM = [ob('fm1', '🚭', 'fumul de țigară: dăunează', 170, 130, 100), ob('fm2', '🌳', 'aer curat, afară', 454, 130, 100), et('fm3', 'Fumul face rău plămânilor, și celor din jur.', 312, 300, '#fecdd3', 20)];
const ORICE = [ob('o1', '💃', 'dans', 100, 130, 76), ob('o2', '🐕', 'plimbare cu câinele', 240, 130, 76), ob('o3', '🛝', 'joacă în parc', 384, 130, 76), ob('o4', '🌱', 'grădinărit', 524, 130, 76), et('o5', 'Orice mișcare contează!', 312, 300, '#bbf7d0', 26)];
const DUMINICA = [et('d1', '🗓️ luni–sâmbătă: nimic, duminică: 5 ore', 312, 100, '#fecdd3', 20), et('d2', '🗓️ în fiecare zi: cam o oră', 312, 200, '#bbf7d0', 22), et('d3', 'puțin zilnic e mai bine decât mult o dată', 312, 310, '#fde68a', 20)];
const GUMA = [ob('k1', '🫧', 'guma de mestecat', 170, 130, 90), ob('k2', '🪥', 'periuța', 454, 130, 90), et('k3', 'Doar periatul ia placa bacteriană.', 312, 300, '#bbf7d0', 22)];
const ECRAN = [ob('e1', '💻', 'ochii lucrează', 170, 110, 90), ob('e2', '🪑', 'corpul stă', 454, 110, 90), et('e3', 'Ecranul nu este odihnă.', 312, 230, '#fecdd3', 24), et('e4', 'joaca pe ecran: cel mult cam 2 ore pe zi, cu pauze', 312, 320, '#bbf7d0', 18)];
const rd = (k, ce, cat, i, bg = '#ffffff') => [et(`${k}a`, ce, 140, 75 + i * 72, '#fde68a', 20), et(`${k}b`, cat, 410, 75 + i * 72, bg, 18)];
const JURNAL = [
  et('j0', 'Jurnalul lui Matei, marți', 312, 25, '#bfdbfe', 18),
  ...rd('j1', '🏃 mișcare', 'drum 15 min, sport 30 min, joacă 20 min', 0),
  ...rd('j2', '📱 ecrane', '3 ore de jocuri', 1),
  ...rd('j3', '😴 somn', 'culcare la 22 și 30, trezire la 7', 2),
  ...rd('j4', '🪥 dinți', 'doar dimineața', 3),
];
const JURNAL_ROSU = cu(JURNAL, ['j2b', 'j3b', 'j4b'], { bg: '#fecdd3' });
const JURNAL_BUN = [
  et('j0', 'Jurnalul lui Matei, miercuri', 312, 25, '#bbf7d0', 18),
  ...rd('j1', '🏃 mișcare', 'drum, sport, joacă: peste o oră', 0, '#bbf7d0'),
  ...rd('j2', '📱 ecrane', 'o oră, cu pauze', 1, '#bbf7d0'),
  ...rd('j3', '😴 somn', 'culcare la ora 21, trezire la ora 7', 2, '#bbf7d0'),
  ...rd('j4', '🪥 dinți', 'dimineața și seara', 3, '#bbf7d0'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre mișcare și igienă: ce face mișcarea în corp, de câtă mișcare și de cât somn avem nevoie și cum ne ferim de microbi, acasă și la școală.', s: { obiecte: STIL } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că de sănătate se ocupă doctorii.' },
  { c: 'B', poza: 'arata', t: 'Doctorii ne ajută când suntem bolnavi. Dar sănătatea o construim și noi, zi de zi, prin obiceiuri mici: ne mișcăm, ne odihnim, ne spălăm, mâncăm echilibrat. Toate la un loc se numesc stil de viață sănătos.', s: { obiecte: cu(STIL, 's5', { lumina: true }) } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că, atunci când ne mișcăm, lucrează mai multe părți ale corpului împreună. Oasele ne susțin, mușchii le pun în mișcare, inima pompează sângele, iar plămânii iau aerul.', s: { obiecte: CORP } },
  { c: 'B', q: { text: 'Ce organ pompează sângele în tot corpul?', var: ['inima', 'plămânii', 'stomacul'], corect: 'inima', bine: 'Corect! Inima pompează sângele, iar la efort bate mai repede.', rau: 'Plămânii iau aerul, stomacul digeră hrana. Inima pompează sângele în tot corpul.' }, s: { obiecte: cu(CORP, 'k3', { lumina: true }) } },

  // Mișcarea și corpul
  { cap: 2, c: 'B', poza: 'arata', t: 'Când alergi, corpul se schimbă. Inima bate mai repede și trimite mai mult sânge la mușchi. Respiri mai repede și mai adânc, iar pielea transpiră, ca să răcorească corpul.', s: { obiecte: EFORT } },
  { c: 'B', q: { text: 'De ce transpirăm când alergăm?', var: ['ca să ne răcorim', 'ca să ne încălzim', 'ca să obosim'], corect: 'ca să ne răcorim', bine: 'Bravo! La efort corpul se încălzește. Transpirația se usucă pe piele și îl răcorește.', rau: 'La efort corpul se încălzește, iar transpirația îl răcorește. De aceea, după sport, facem duș.' }, s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Mișcarea făcută des e un antrenament pentru tot corpul. Inima și plămânii devin mai puternici, mușchii și oasele se întăresc. În plus, dormim mai bine, suntem mai atenți la ore și mai bine dispuși.', s: { obiecte: CASTIG } },
  { c: 'B', poza: 'arata', t: 'Când ne mișcăm mult, avem grijă de noi. Ne încălzim înainte de efort, bem apă și purtăm echipament potrivit, de exemplu casca pe bicicletă. Dacă ne doare ceva sau respirăm foarte greu, ne oprim și spunem unui adult.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'Ce facem înainte de un efort mare, ca o alergare?', var: ['ne încălzim', 'mâncăm mult', 'stăm nemișcați'], corect: 'ne încălzim', bine: 'Corect! Câteva mișcări ușoare pregătesc mușchii și inima pentru efort.', rau: 'O masă mare sau statul nemișcat nu ne pregătesc. Înainte de efort ne încălzim cu mișcări ușoare.' }, s: { obiecte: GRIJA } },

  // Felurile mișcării
  { cap: 3, c: 'B', poza: 'arata', t: 'Mișcarea are mai multe feluri. Cea de rezistență, ca înotul, alergarea sau bicicleta, lucrează inima și plămânii. Cea de forță, ca cățăratul și săriturile, întărește mușchii și oasele. Cea de flexibilitate, ca întinderile și dansul, ne face mlădioși.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Contează și cât de tare te miști. La mișcarea moderată poți vorbi, dar nu poți cânta. La cea intensă abia mai spui câteva cuvinte. Acesta este testul vorbirii.', s: { obiecte: INTENS } },
  { c: 'B', poza: 'arata', t: 'Copiii au nevoie de cel puțin o oră de mișcare în fiecare zi. Nu trebuie făcută deodată: cincisprezece minute de drum pe jos, douăzeci de minute de joacă și douăzeci și cinci de minute pe bicicletă fac împreună o oră.', s: { obiecte: ORA } },
  { c: 'B', q: { text: 'Mergi pe bicicletă și poți vorbi, dar nu poți cânta. Ce fel de mișcare faci?', var: ['moderată', 'intensă', 'nu e mișcare'], corect: 'moderată', bine: 'Corect! Dacă poți vorbi, dar nu poți cânta, mișcarea e moderată.', rau: 'La mișcarea intensă abia spui câteva cuvinte. Dacă poți vorbi, dar nu poți cânta, mișcarea e moderată.' }, s: { obiecte: INTENS } },
  { c: 'B', q: { text: 'Alergarea de durată este o mișcare de...', rostit: 'Alergarea de durată ce fel de mișcare este?', var: ['rezistență', 'flexibilitate', 'forță'], corect: 'rezistență', bine: 'Bravo! Alergarea de durată lucrează inima și plămânii: e mișcare de rezistență.', rau: 'Întinderile țin de flexibilitate, cățăratul de forță. Alergarea de durată e mișcare de rezistență.' }, s: { obiecte: TIPURI } },

  // Odihna și somnul
  { cap: 4, c: 'B', poza: 'arata', t: 'Mișcarea și odihna merg mână în mână. În somn, corpul se reface după o zi plină și chiar crește. La vârsta ta ai nevoie de cam zece ore de somn pe noapte.', s: { obiecte: SOMN } },
  { c: 'B', poza: 'arata', t: 'Ne culcăm și ne trezim la ore cam aceleași, chiar și în vacanță. Cu o oră înainte de somn lăsăm ecranele deoparte: lumina lor ne ține treji.', s: { obiecte: cu(SOMN, ['z2', 'z3'], { lumina: true }) } },
  { c: 'B', q: { text: 'De cam câte ore de somn are nevoie un copil de vârsta ta?', var: ['cam zece ore', 'cam cinci ore', 'cam cincisprezece ore'], corect: 'cam zece ore', bine: 'Corect! Cam zece ore pe noapte, ca să te refaci și să crești.', rau: 'Cinci ore e mult prea puțin. Un copil de vârsta ta are nevoie de cam zece ore de somn.' }, s: { obiecte: SOMN } },
  { c: 'B', q: { text: 'Ce facem cu o oră înainte de culcare?', var: ['lăsăm ecranele deoparte', 'ne jucăm pe tabletă', 'facem sport intens'], corect: 'lăsăm ecranele deoparte', bine: 'Bravo! Fără ecrane, adormim mai ușor și dormim mai bine.', rau: 'Lumina ecranelor ne ține treji. Cu o oră înainte de somn le lăsăm deoparte.' }, s: { obiecte: SOMN } },

  // Igiena corpului
  { cap: 5, c: 'B', poza: 'arata', t: 'Igiena înseamnă grija pentru curățenia corpului și a lucrurilor noastre. În jur trăiesc microbi, viețuitoare atât de mici încât îi vedem doar la microscop. Unii ne pot îmbolnăvi. Ei trec de la om la om prin mâini, prin picăturile de la strănut și prin obiecte.', s: { obiecte: MICROBI } },
  { c: 'B', poza: 'arata', t: 'De aceea ne spălăm pe mâini înainte de masă, după toaletă, după joaca afară, după ce mângâiem animale și după ce ne suflăm nasul.', s: { obiecte: CAND } },
  { c: 'B', poza: 'arata', t: 'Cum ne spălăm? Udăm mâinile, punem săpun, frecăm palmele și dosul mâinilor, apoi printre degete și la unghii, cam douăzeci de secunde. Clătim bine și ne ștergem cu prosopul nostru.', s: { obiecte: PASI_MAINI } },
  { c: 'B', q: { text: 'Cât timp frecăm mâinile cu săpun?', var: ['cam douăzeci de secunde', 'o secundă', 'o oră'], corect: 'cam douăzeci de secunde', bine: 'Bravo! Poți număra încet în gând până la douăzeci.', rau: 'Într-o secundă săpunul nu ajunge peste tot. Frecăm cam douăzeci de secunde.' }, s: { obiecte: PASI_MAINI } },
  { c: 'B', poza: 'arata', t: 'Și în gură trăiesc microbi. Din resturile de mâncare dulce rămase pe dinți, ei fac un strat lipicios, numit placă bacteriană. Dacă nu e periată, placa poate găuri încet dintele: așa apare caria.', s: { obiecte: CARIE } },
  { c: 'B', poza: 'arata', t: 'Periem dinții de două ori pe zi, dimineața și seara, cam două minute, pe toate fețele. Schimbăm periuța când perii se îndoaie. La dentist mergem regulat, chiar dacă nu ne doare nimic.', s: { obiecte: PERIAJ } },
  { c: 'B', q: { text: 'Cum se numește stratul lipicios de microbi de pe dinți?', var: ['placa bacteriană', 'smalțul', 'gingia'], corect: 'placa bacteriană', bine: 'Corect! Placa se formează în fiecare zi, de aceea o periem în fiecare zi.', rau: 'Smalțul este învelișul tare al dintelui, iar gingia îl ține pe loc. Stratul de microbi se numește placă bacteriană.' }, s: { obiecte: CARIE } },
  { c: 'B', poza: 'arata', t: 'Corpul îl spălăm des, la duș sau în cadă, și mereu după ce am transpirat. Purtăm haine și șosete curate și tăiem unghiile scurt. Periuța, prosopul și pieptenele sunt obiecte personale: nu le împrumutăm.', s: { obiecte: CORP_CURAT } },
  { c: 'B', q: { text: 'Ce obiect nu se împrumută?', var: ['periuța de dinți', 'o carte', 'o minge'], corect: 'periuța de dinți', bine: 'Bravo! Odată cu periuța ar trece și microbii de la unul la altul.', rau: 'Cartea și mingea se pot împrumuta. Periuța, prosopul și pieptenele sunt obiecte personale.' }, s: { obiecte: CORP_CURAT } },

  // Igiena la școală și acasă
  { cap: 6, c: 'B', poza: 'arata', t: 'La școală suntem mulți, așa că igiena e treaba tuturor. Aerisim clasa în pauze, strănutăm și tușim în cot sau într-un șervețel, ținem banca curată și lăsăm toaleta așa cum am vrea s-o găsim.', s: { obiecte: SCOALA } },
  { c: 'B', q: { text: 'Îți vine să strănuți în clasă. Ce faci?', var: ['strănut în cot', 'strănut în palmă', 'strănut spre coleg'], corect: 'strănut în cot', bine: 'Corect! Cotul sau șervețelul opresc picăturile cu microbi.', rau: 'În palmă, microbii ajung apoi pe tot ce atingi. Strănutăm în cot sau într-un șervețel.' }, s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Postura este felul în care ne ținem corpul. În bancă: spatele sprijinit, tălpile pe podea, caietul nu prea aproape de ochi. La calculator: ecranul la nivelul ochilor, la distanța unui braț. Și ne ridicăm des.', s: { obiecte: POSTURA } },
  { c: 'B', poza: 'arata', t: 'Ghiozdanul îl pregătim seara, doar cu cărțile zilei. Lucrurile grele le punem lângă spate și îl purtăm pe ambii umeri.', s: { obiecte: GHIOZDAN } },
  { c: 'B', poza: 'arata', t: 'Acasă, aerisim camera în fiecare zi. Plămânii au nevoie de aer curat. Fumul de țigară dăunează plămânilor, și celor care fumează, și celor din jur.', s: { obiecte: FUM } },
  { c: 'B', q: { text: 'Unde așezăm în ghiozdan cărțile cele mai grele?', var: ['lângă spate', 'în buzunarul din față', 'deasupra tuturor'], corect: 'lângă spate', bine: 'Bravo! Lângă spate, greutatea stă aproape de corp și ghiozdanul nu te trage înapoi.', rau: 'În față, greutatea te trage înapoi și spatele se încovoaie. Cărțile grele stau lângă spate.' }, s: { obiecte: GHIOZDAN } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu sunt bun la sport, deci mișcarea nu e pentru mine. Nu e adevărat! Orice mișcare contează: dansul, plimbarea cu câinele, joaca în parc, grădinăritul. Nu trebuie să câștigi, ci să te miști cu plăcere.', s: { obiecte: ORICE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: dacă fac multă mișcare duminica, nu mai trebuie în restul săptămânii. Corpul are nevoie de mișcare în fiecare zi. Puțin, zi de zi, e mai bine decât foarte mult o singură dată.', s: { obiecte: DUMINICA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: guma de mestecat ține locul periuței. Guma poate da un gust proaspăt, dar placa lipicioasă se ia doar prin periat.', s: { obiecte: GUMA } },
  { c: 'B', q: { text: 'Poate guma de mestecat să țină locul periuței?', var: ['nu, doar periatul ia placa', 'da, oricând', 'da, dacă e mentolată'], corect: 'nu, doar periatul ia placa', bine: 'Corect! Periuța rămâne de neînlocuit, dimineața și seara.', rau: 'Guma dă doar un gust proaspăt. Placa bacteriană se ia numai prin periat.' }, s: { obiecte: GUMA } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ecranul e odihnă. La ecran, ochii lucrează fără pauză, iar corpul stă nemișcat. Joaca pe ecran rămâne la cel mult cam două ore pe zi, cu pauze în care ne mișcăm.', s: { obiecte: ECRAN } },
  { c: 'B', q: { text: 'Ai stat o oră la calculator. Ce faci?', var: ['o pauză cu mișcare', 'mai stai o oră', 'te apropii de ecran'], corect: 'o pauză cu mișcare', bine: 'Bravo! O pauză cu mișcare dezmorțește corpul și odihnește ochii.', rau: 'Încă o oră la ecran obosește ochii și corpul. După o oră, ne ridicăm și ne mișcăm puțin.' }, s: { obiecte: ECRAN } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată jurnalul de sănătate al lui Matei pentru o zi de marți. Îl verificăm ca niște cercetători. Întâi mișcarea: cincisprezece minute, plus treizeci, plus douăzeci.', s: { obiecte: cu(JURNAL, 'j1b', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Fac șaizeci și cinci de minute, adică o oră și cinci minute. La mișcare, Matei stă bine!' },
  { c: 'B', q: { text: 'Matei se culcă la ora 22 și 30 și se trezește la ora 7. Câte ore doarme?', rostit: 'Matei se culcă la zece și jumătate seara și se trezește la șapte dimineața. Câte ore doarme?', var: ['opt ore și jumătate', 'zece ore', 'șapte ore'], corect: 'opt ore și jumătate', bine: 'Corect! O oră și jumătate până la miezul nopții, apoi șapte ore. E mai puțin decât cele cam zece ore de care are nevoie.', rau: 'Numărăm: o oră și jumătate până la miezul nopții, apoi șapte ore. În total, opt ore și jumătate, prea puțin.' }, s: { obiecte: cu(JURNAL, 'j3b', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce mai observăm? Trei ore de jocuri pe ecran sunt prea multe, iar dinții sunt periați doar dimineața. Matei nu trebuie să schimbe totul deodată, ci câteva lucruri mici.', s: { obiecte: JURNAL_ROSU } },
  { c: 'B', poza: 'bucuros', t: 'Iată jurnalul lui de miercuri: mișcare destulă, o oră de ecran cu pauze, culcare la ora nouă și dinți periați și seara. Așa se construiește un obicei: pas cu pas.', s: { obiecte: JURNAL_BUN } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Zilnic, cel puțin o oră de mișcare, adunată din mai multe bucăți.', 'Mișcarea: de rezistență, de forță, de flexibilitate.', 'Ne încălzim înainte de efort, bem apă, ne oprim la durere.', 'Cam zece ore de somn, la ore cam aceleași.', 'Mâinile: cu apă și săpun, cam douăzeci de secunde.', 'Dinții: dimineața și seara, cam două minute.', 'Strănut în cot, aer curat, postură bună, ecrane cu măsură.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['igienă: grija pentru curățenia corpului și a lucrurilor', 'microbi: viețuitoare foarte mici; unii ne îmbolnăvesc', 'placă bacteriană: stratul lipicios de microbi de pe dinți', 'carie: gaura făcută în dinte de microbi', 'postură: felul în care ne ținem corpul', 'flexibilitate: un corp mlădios'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Stilul de viață sănătos: mișcare, odihnă, igienă și hrană echilibrată, zi de zi.',
    'Copiii au nevoie zilnic de cel puțin o oră de mișcare; ea se poate aduna din mai multe bucăți.',
    'Mișcarea poate fi de rezistență (înot, alergare), de forță (cățărat, sărituri) sau de flexibilitate (întinderi, dans).',
    'La efort: ne încălzim înainte, bem apă, purtăm echipament potrivit și ne oprim dacă ne doare ceva.',
    'Un copil are nevoie de cam 10 ore de somn pe noapte; fără ecrane cu o oră înainte de somn.',
    'Ne spălăm pe mâini cu apă și săpun (cam 20 de secunde) înainte de masă, după toaletă, după joacă și după animale.',
    'Periem dinții dimineața și seara, cam 2 minute; placa bacteriană nepericată produce carii.',
    'Strănutăm în cot, aerisim camera, nu împrumutăm obiectele personale, stăm drept în bancă.',
  ],
  cuvinte: [
    { cuvant: 'igienă', sens: 'grija pentru curățenia corpului și a lucrurilor noastre' },
    { cuvant: 'microbi', sens: 'viețuitoare foarte mici, văzute doar la microscop; unii ne îmbolnăvesc' },
    { cuvant: 'placă bacteriană', sens: 'stratul lipicios de microbi de pe dinți' },
    { cuvant: 'carie', sens: 'gaura făcută încet în dinte de microbii din placă' },
    { cuvant: 'postură', sens: 'felul în care ne ținem corpul' },
  ],
  intrebari: [
    { q: 'Câtă mișcare îi trebuie zilnic unui copil?', r: 'Cel puțin o oră.' },
    { q: 'Când ne spălăm pe mâini?', r: 'Înainte de masă, după toaletă, după joaca afară, după animale, după ce ne suflăm nasul.' },
    { q: 'De ce periem dinții seara?', r: 'Ca să luăm placa bacteriană; altfel ea rămâne toată noaptea pe dinți și poate face carii.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne mișcăm zilnic cel puțin o oră, ne spălăm pe mâini și pe dinți, dormim destul și folosim ecranele cu măsură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cât timp de mișcare îi trebuie zilnic unui copil?', null, 'cel puțin o oră', ['zece minute', 'o oră pe săptămână'], 'Copiii au nevoie de cel puțin o oră de mișcare în fiecare zi.'),
    e('Cât timp frecăm mâinile cu săpun?', null, 'cam douăzeci de secunde', ['o secundă', 'o oră'], 'Cam douăzeci de secunde: numărăm încet până la douăzeci.'),
    e('Ce obiect nu se împrumută?', null, 'prosopul', ['o carte', 'o minge'], 'Periuța, prosopul, pieptenele și sticla de apă sunt obiecte personale.'),
    e('De câte ori pe zi periem dinții?', null, 'de două ori', ['o dată pe săptămână', 'niciodată seara'], 'Dimineața și seara, cam două minute.'),
    // mediu
    e('Întinderile dezvoltă mai ales...', null, 'flexibilitatea', ['forța', 'rezistența'], 'Întinderile, dansul și gimnastica ne fac corpul mlădios: flexibil.'),
    e('Cățăratul și săriturile sunt mișcări de...', null, 'forță', ['flexibilitate', 'odihnă'], 'Mișcările de forță întăresc mușchii și oasele.'),
    e('Ce poate face placa bacteriană nepericată?', null, 'carii', ['dinți mai albi', 'dinți mai tari'], 'Microbii din placă pot găuri încet dintele: așa apare caria.'),
    e('Cu cât timp înainte de somn lăsăm ecranele?', null, 'cu o oră', ['cu un minut', 'nu le lăsăm'], 'Lumina ecranelor ne ține treji, așa că le lăsăm cu o oră înainte de somn.'),
    e('Ce purtăm pe cap când mergem cu bicicleta?', null, 'casca', ['șapca', 'nimic'], 'Casca ne apără capul dacă alunecăm sau cădem.'),
    e('Ce facem în clasă, în pauze, pentru aer curat?', null, 'aerisim', ['închidem ușa', 'stingem lumina'], 'Aerul proaspăt ne ajută să ne concentrăm și scade numărul de microbi.'),
    // de gândire
    e('Ana face 20 min de dans, 25 min de alergat și 10 min de plimbare. A făcut o oră de mișcare?', 'Ana face douăzeci de minute de dans, douăzeci și cinci de minute de alergat și zece minute de plimbare. A făcut o oră de mișcare?', 'nu, puțin mai puțin', ['da, mai mult', 'da, exact o oră'], 'Douăzeci plus douăzeci și cinci plus zece fac cincizeci și cinci de minute: cu cinci minute mai puțin de o oră.'),
    e('Un copil se culcă la 23 și se trezește la 7. Doarme destul?', 'Un copil se culcă la ora douăzeci și trei și se trezește la ora șapte. Doarme destul?', 'nu, doar opt ore', ['da, zece ore', 'da, prea mult'], 'De la ora douăzeci și trei la ora șapte sunt opt ore, mai puțin decât cele cam zece de care are nevoie.'),
    e('Faci mișcare doar duminica, cinci ore. E bine?', null, 'nu, e mai bine puțin în fiecare zi', ['da, e destul', 'da, e cel mai bine'], 'Corpul are nevoie de mișcare zilnică. Cinci ore o dată obosesc, nu antrenează.'),
    e('Un coleg are guma de mestecat și spune că nu se mai spală pe dinți. Ce îi spui?', null, 'doar periatul ia placa', ['are dreptate', 'guma albește dinții'], 'Guma dă un gust proaspăt, dar placa bacteriană se ia doar cu periuța.'),
  ];
}
