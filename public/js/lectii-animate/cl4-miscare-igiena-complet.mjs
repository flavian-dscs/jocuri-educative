// Științe ale naturii, clasa a IV-a (varianta Completă): Omul – menținerea stării de sănătate: mișcarea și regulile de
// igienă, pe larg – stilul de viață sănătos; ce se întâmplă în corp la efort (inima, respirația, transpirația); felurile
// mișcării (rezistență, forță, flexibilitate) și intensitatea (moderată, intensă, testul vorbirii); cel puțin o oră pe zi;
// microbii și cum trec de la om la om; placa bacteriană și caria; exersăm: pașii spălatului pe mâini, tehnica periajului,
// postura în bancă și la calculator, ghiozdanul; capcanele („nu sunt bun la sport”, mișcarea doar duminica, guma în locul
// periuței, ecranul ca odihnă); aplicăm: verificăm jurnalul de sănătate al lui Matei (minute de mișcare, ore de somn,
// ecrane, dinți) și găsim schimbări mici. Ton încurajator, fără sfaturi medicale. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-miscare-igiena-complet', baza: 'cl4-miscare-igiena', titlu: 'Mișcarea și regulile de igienă pentru o viață sănătoasă', icon: '🏃', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-miscare-igiena'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const STIL = [ob('s1', '🏃', 'mișcare', 90, 130, 80), ob('s2', '😴', 'odihnă', 240, 130, 80), ob('s3', '🧼', 'igienă', 390, 130, 80), ob('s4', '🥗', 'hrană echilibrată', 540, 130, 80), et('s5', 'stil de viață sănătos = obiceiuri mici, zi de zi', 312, 300, '#bbf7d0', 21)];
const EFORT = [
  ob('f0', '🏃', '', 110, 190, 110),
  ...coloanaCuv([['f1', '❤️ inima bate mai repede'], ['f2', '🫁 respirăm mai repede și mai adânc'], ['f3', '💦 pielea transpiră: corpul se răcorește'], ['f4', '💪 mușchii primesc mai mult sânge']], 85, { m: 20, bg: '#fecdd3' }, 72, 390),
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
const MICROBI = [
  ob('m0', '🦠', 'microbii: viețuitoare foarte mici', 312, 70, 80),
  ...coloanaCuv([['m1', '🤲 prin mâini'], ['m2', '🤧 prin picăturile de la strănut și tuse'], ['m3', '🍶 prin obiectele folosite de mai mulți']], 190, { m: 21, bg: '#fecdd3' }, 65),
];
const ARME = coloanaCuv([['a1', '🧼 mâini spălate cu apă și săpun'], ['a2', '💪 strănut în cot sau în șervețel'], ['a3', '🪥 obiecte personale, neîmprumutate'], ['a4', '🪟 aer proaspăt în cameră și în clasă']], 80, { m: 21, bg: '#bbf7d0' }, 75);
const CARIE = [ob('c1', '🍬', 'resturi dulci', 110, 140, 80), { k: 'c2', w: '➜', x: 210, y: 140, m: 44, c: '#16a34a' }, ob('c3', '🦠', 'placa bacteriană', 312, 140, 80), { k: 'c4', w: '➜', x: 414, y: 140, m: 44, c: '#16a34a' }, ob('c5', '🦷', 'caria', 514, 140, 80), et('c6', 'Periatul ia placa înainte să facă rău.', 312, 310, '#bbf7d0', 21)];
const PASI_MAINI = [
  ...coloanaCuv([['p1', '1. udăm mâinile'], ['p2', '2. punem săpun'], ['p3', '3. frecăm palmele și dosul mâinilor']], 70, { m: 20, bg: '#bfdbfe' }, 60, 312),
  ...coloanaCuv([['p4', '4. printre degete și la unghii'], ['p5', '5. clătim bine'], ['p6', '6. ștergem cu prosopul nostru']], 250, { m: 20, bg: '#bbf7d0' }, 60, 312),
];
const PERIAJ = [ob('r1', '🪥', '', 120, 140, 100), et('r2', 'periuța înclinată spre gingie', 410, 60, '#bbf7d0', 19), et('r3', 'mișcări mici, dinte cu dinte', 410, 125, '#bbf7d0', 19), et('r4', 'fața din afară, dinăuntru, de mestecat', 410, 190, '#bbf7d0', 17), et('r5', 'cam 2 minute ⏳', 410, 255, '#fde68a', 20), et('r6', 'periuța nouă când perii se îndoaie', 312, 345, '#f8fafc', 19)];
const POSTURA = [
  et('h1', 'ÎN BANCĂ', 170, 50, '#bfdbfe', 22), et('h2', 'LA CALCULATOR', 454, 50, '#bfdbfe', 22),
  ...coloanaCuv([['b1', 'spatele sprijinit'], ['b2', 'tălpile pe podea'], ['b3', 'caietul nu prea aproape']], 120, { m: 19, bg: '#f8fafc' }, 62, 170),
  ...coloanaCuv([['l1', 'ecranul la nivelul ochilor'], ['l2', 'la distanța unui braț'], ['l3', 'ne ridicăm des']], 120, { m: 19, bg: '#f8fafc' }, 62, 454),
  et('h3', 'Corpul nu e făcut să stea ore în șir nemișcat.', 312, 340, '#fde68a', 19),
];
const GHIOZDAN = [ob('g1', '🎒', '', 140, 150, 120), et('g2', 'îl pregătim seara: doar cărțile zilei', 410, 80, '#bbf7d0', 18), et('g3', 'lucrurile grele lângă spate', 410, 150, '#bbf7d0', 18), et('g4', 'pe ambii umeri, bretele strânse', 410, 220, '#bbf7d0', 18)];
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
const JURNAL_MISCARE = { obiecte: cu(JURNAL, ['j1b'], { lumina: true }), creta: ['15 min + 30 min + 20 min = 65 min'], cretaY: 355 };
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg ce face mișcarea în corpul nostru, cum ne ferim de microbi prin igienă și cum ne împărțim ziua între mișcare, ecrane și somn.', s: { obiecte: STIL } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că de sănătate se ocupă doctorii.' },
  { c: 'B', poza: 'arata', t: 'Doctorii ne ajută când suntem bolnavi. Dar sănătatea o construim și noi, zi de zi, prin obiceiuri mici: ne mișcăm, ne odihnim, ne spălăm, mâncăm echilibrat. Toate la un loc se numesc stil de viață sănătos.', s: { obiecte: cu(STIL, ['s5'], { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când alergi, corpul se schimbă. Inima bate mai repede și trimite mai mult sânge la mușchi. Respirăm mai repede și mai adânc, iar pielea transpiră, ca să răcorească corpul.', s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Încearcă după câteva sărituri: pune mâna pe piept și simți inima bătând mai repede. Mișcarea făcută des e ca un antrenament pentru inimă și plămâni: devin mai puternici.', s: { obiecte: cu(EFORT, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce transpirăm când alergăm?', var: ['ca să ne răcorim', 'ca să ne încălzim', 'ca să obosim'], corect: 'ca să ne răcorim', bine: 'Bravo! La efort, corpul se încălzește. Transpirația se usucă pe piele și îl răcorește.', rau: 'La efort corpul se încălzește, iar transpirația îl răcorește. De aceea după sport facem duș și ne schimbăm tricoul.' }, s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Mișcarea are mai multe feluri. Cea de rezistență, ca înotul, alergarea sau bicicleta, lucrează inima și plămânii. Cea de forță, ca cățăratul și săriturile, întărește mușchii și oasele. Cea de flexibilitate, ca întinderile și dansul, ne face mlădioși.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Contează și cât de tare te miști. La mișcarea moderată poți vorbi, dar nu poți cânta. La cea intensă abia mai spui câteva cuvinte. Copiii au nevoie zilnic de cel puțin o oră de mișcare moderată sau intensă.', s: { obiecte: INTENS } },
  { c: 'B', q: { text: 'Mergi pe bicicletă și poți vorbi, dar nu poți cânta. Ce fel de mișcare faci?', var: ['moderată', 'intensă', 'nu e mișcare'], corect: 'moderată', bine: 'Corect! Asta e testul vorbirii: dacă poți vorbi, dar nu poți cânta, mișcarea e moderată.', rau: 'La mișcarea intensă abia spui câteva cuvinte. Dacă poți vorbi, dar nu poți cânta, mișcarea e moderată.' }, s: { obiecte: INTENS } },
  { c: 'B', poza: 'arata', t: 'Acum, igiena. În jur trăiesc microbi, viețuitoare atât de mici încât îi vedem doar la microscop. Mulți nu ne fac nimic, unii chiar ne ajută, dar alții ne pot îmbolnăvi. Ei trec de la om la om prin mâini, prin picăturile de la strănut și prin obiecte.', s: { obiecte: MICROBI } },
  { c: 'B', poza: 'arata', t: 'Împotriva microbilor care îmbolnăvesc avem câteva arme simple: mâini spălate cu apă și săpun, strănutul în cot, obiecte personale pe care nu le împrumutăm și aer proaspăt în cameră.', s: { obiecte: ARME } },
  { c: 'B', poza: 'arata', t: 'Și în gură trăiesc microbi. Din resturile de mâncare dulce rămase pe dinți, ei fac un strat lipicios, numit placă bacteriană. Dacă nu e periată, placa poate găuri încet dintele: așa apare caria.', s: { obiecte: CARIE } },
  { c: 'B', q: { text: 'Cum se numește stratul lipicios de microbi de pe dinți?', var: ['placa bacteriană', 'smalțul', 'gingia'], corect: 'placa bacteriană', bine: 'Bravo! Placa bacteriană se formează în fiecare zi, de aceea o periem în fiecare zi.', rau: 'Smalțul este învelișul tare al dintelui, iar gingia îl ține pe loc. Stratul lipicios de microbi se numește placă bacteriană.' }, s: { obiecte: CARIE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm spălatul pe mâini ca la carte. Udăm mâinile, punem săpun, frecăm palmele și dosul mâinilor, apoi printre degete și la unghii. Clătim bine și ne ștergem cu prosopul nostru, curat.', s: { obiecte: PASI_MAINI } },
  { c: 'C', poza: 'gandeste', t: 'Și cât frec? Număr încet în gând până la douăzeci, în timp ce frec cu săpun!' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! Cam douăzeci de secunde de frecat cu săpun. Unghiile scurte și curate ne ajută, pentru că sub ele se ascund ușor murdăria și microbii.', s: { obiecte: cu(PASI_MAINI, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum dinții. Ținem periuța înclinată spre gingie și facem mișcări mici, dinte cu dinte: pe fața din afară, pe cea dinăuntru și pe cea cu care mestecăm. Durează cam două minute; o clepsidră te ajută să le măsori.', s: { obiecte: PERIAJ } },
  { c: 'B', q: { text: 'Cât durează periatul dinților?', var: ['cam două minute', 'zece secunde', 'o jumătate de oră'], corect: 'cam două minute', bine: 'Corect! Cam două minute, de două ori pe zi, ca să ajungem la toate fețele tuturor dinților.', rau: 'În zece secunde nu ajungem la toți dinții. Periatul durează cam două minute.' }, s: { obiecte: PERIAJ } },
  { c: 'B', poza: 'arata', t: 'Verificăm și postura. În bancă: spatele sprijinit, tălpile pe podea, caietul nu prea aproape de ochi. La calculator: ecranul cam la nivelul ochilor, la distanța unui braț. Și ne ridicăm des, ca să ne dezmorțim.', s: { obiecte: POSTURA } },
  { c: 'B', poza: 'arata', t: 'Ghiozdanul devine greu dacă îl umplem cu tot ce avem. Îl pregătim seara, doar cu ce trebuie a doua zi. Punem lucrurile grele lângă spate și îl purtăm pe ambii umeri, cu bretelele strânse.', s: { obiecte: GHIOZDAN } },
  { c: 'B', q: { text: 'Unde așezăm în ghiozdan cărțile cele mai grele?', var: ['lângă spate', 'în buzunarul din față', 'deasupra tuturor'], corect: 'lângă spate', bine: 'Bravo! Lângă spate, greutatea stă aproape de corp și ghiozdanul nu te trage înapoi.', rau: 'În față, greutatea te trage înapoi și spatele se încovoaie. Cărțile grele stau lângă spate.' }, s: { obiecte: GHIOZDAN } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu sunt bun la sport, deci mișcarea nu e pentru mine. Nu e adevărat! Orice mișcare contează: dansul prin cameră, plimbarea cu câinele, joaca în parc, ajutorul în grădină. Nu trebuie să câștigi, ci să te miști cu plăcere.', s: { obiecte: ORICE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: dacă fac multă mișcare duminica, nu mai trebuie în restul săptămânii. Corpul are nevoie de mișcare în fiecare zi. Puțin, zi de zi, e mai bine decât foarte mult o singură dată.', s: { obiecte: DUMINICA } },
  { c: 'B', q: { text: 'Ce e mai bine pentru corp?', var: ['puțină mișcare zilnic', 'multă doar duminica'], corect: 'puțină mișcare zilnic', bine: 'Corect! Mișcarea zilnică întărește corpul pas cu pas, fără să-l suprasolicite într-o singură zi.', rau: 'Cinci ore o dată pe săptămână obosesc corpul și nu-l antrenează. Mai bine cam o oră în fiecare zi.' }, s: { obiecte: DUMINICA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: guma de mestecat ține locul periuței. Guma poate da un gust proaspăt, dar placa lipicioasă se ia doar prin periat. Periuța rămâne de neînlocuit, dimineața și seara.', s: { obiecte: GUMA } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ecranul e odihnă. La ecran, ochii lucrează fără pauză, iar corpul stă nemișcat. Joaca pe ecran rămâne la cel mult cam două ore pe zi, cu pauze în care privim departe și ne mișcăm.', s: { obiecte: ECRAN } },
  { c: 'B', q: { text: 'Ai stat o oră la calculator. Ce faci?', var: ['o pauză cu mișcare', 'mai stai o oră', 'te apropii de ecran'], corect: 'o pauză cu mișcare', bine: 'Bravo! O pauză cu mișcare dezmorțește corpul și odihnește ochii.', rau: 'Încă o oră la ecran obosește ochii și corpul. După o oră, ne ridicăm și ne mișcăm puțin.' }, s: { obiecte: ECRAN } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Iată jurnalul de sănătate al lui Matei pentru o zi de marți. Îl verificăm ca niște cercetători: mișcarea, ecranele, somnul și dinții.', s: { obiecte: JURNAL } },
  { c: 'B', poza: 'arata', t: 'Întâi mișcarea. Adunăm minutele: cincisprezece plus treizeci plus douăzeci.', s: JURNAL_MISCARE },
  { c: 'C', poza: 'bucuros', t: 'Fac șaizeci și cinci de minute, adică o oră și cinci minute. La mișcare, Matei stă bine!' },
  { c: 'B', q: { text: 'Matei se culcă la ora 22 și 30 și se trezește la ora 7. Câte ore doarme?', rostit: 'Matei se culcă la zece și jumătate seara și se trezește la șapte dimineața. Câte ore doarme?', var: ['opt ore și jumătate', 'zece ore', 'șapte ore'], corect: 'opt ore și jumătate', bine: 'Corect! O oră și jumătate până la miezul nopții, apoi șapte ore. Opt ore și jumătate e mai puțin decât cele cam zece ore de care are nevoie.', rau: 'Numărăm: o oră și jumătate până la miezul nopții, apoi șapte ore. În total, opt ore și jumătate, prea puțin pentru un copil.' }, s: { obiecte: JURNAL, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ce mai observăm? Trei ore de jocuri pe ecran sunt mai mult decât cele cam două ore. Iar dinții sunt periați doar dimineața, așa că placa rămâne pe ei toată noaptea.', s: { obiecte: JURNAL_ROSU } },
  { c: 'B', q: { text: 'Ce schimbare îl ajută pe Matei să doarmă destul?', var: ['se culcă mai devreme', 'mai mult ecran seara', 'cina mai târziu'], corect: 'se culcă mai devreme', bine: 'Bravo! Dacă lasă ecranul mai devreme și se culcă la nouă, doarme cam zece ore.', rau: 'Ecranul seara și cina târzie amână somnul. Matei are nevoie să se culce mai devreme.' }, s: { obiecte: JURNAL_ROSU } },
  { c: 'B', poza: 'bucuros', t: 'Iată jurnalul de miercuri, după sfaturile tale. Matei n-a schimbat totul deodată, ci câteva lucruri mici. Așa se construiește un obicei: pas cu pas, fără grabă.', s: { obiecte: JURNAL_BUN } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat azi despre mișcare și igienă.', s: { obiecte: [], card: { titlu: '⭐ Mișcare și igienă', randuri: ['Zilnic, cel puțin o oră de mișcare moderată sau intensă.', 'Mișcarea: de rezistență, de forță, de flexibilitate.', 'Microbii trec prin mâini, strănut și obiecte: ne spălăm cu săpun.', 'Periem placa bacteriană de două ori pe zi, cam două minute.', 'Somn destul, postură bună, ecrane cu măsură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne mișcăm zilnic cel puțin o oră, ne spălăm pe mâini și pe dinți, dormim destul și folosim ecranele cu măsură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cât timp de mișcare îi trebuie zilnic unui copil?', null, 'cel puțin o oră', ['zece minute', 'o oră pe săptămână'], 'Copiii au nevoie de cel puțin o oră de mișcare în fiecare zi.'),
    b('Cât timp frecăm mâinile cu săpun?', null, 'cam douăzeci de secunde', ['o secundă', 'o oră'], 'Cam douăzeci de secunde: numărăm încet până la douăzeci.'),
    b('Ce obiect nu se împrumută?', null, 'periuța de dinți', ['o carte', 'o minge'], 'Periuța, prosopul, pieptenele și sticla de apă sunt obiecte personale.'),
    // mediu
    e('Alergarea de durată este o mișcare de...', null, 'rezistență', ['flexibilitate', 'forță'], 'Mișcarea de rezistență, ca alergarea sau înotul, lucrează inima și plămânii.'),
    e('Întinderile dezvoltă mai ales...', null, 'flexibilitatea', ['forța', 'rezistența'], 'Întinderile, dansul și gimnastica ne fac corpul mlădios: flexibil.'),
    e('Ce poate face placa bacteriană nepericată?', null, 'carii', ['dinți mai albi', 'dinți mai tari'], 'Microbii din placă pot găuri încet dintele: așa apare caria.'),
    // de gândire
    e('Ana face 20 min de dans, 25 min de alergat și 10 min de plimbare. A făcut o oră de mișcare?', 'Ana face douăzeci de minute de dans, douăzeci și cinci de minute de alergat și zece minute de plimbare. A făcut o oră de mișcare?', 'nu, puțin mai puțin', ['da, mai mult', 'da, exact o oră'], 'Douăzeci plus douăzeci și cinci plus zece fac cincizeci și cinci de minute: cu cinci minute mai puțin de o oră.'),
    e('Un copil se joacă pe tabletă 3 ore pe zi și nu iese afară. Ce sfat îi dai?', 'Un copil se joacă pe tabletă trei ore pe zi și nu iese afară. Ce sfat îi dai?', 'mai multă joacă afară', ['mai mult ecran', 'tableta și noaptea'], 'Joaca pe ecran: cel mult cam două ore pe zi. Timpul rămas e bun pentru mișcare afară.'),
  ];
}
