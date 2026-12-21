// Științe ale naturii, clasa a IV-a (varianta Integrală): Amestecuri și separarea amestecurilor — toată lecția de la școală,
// spusă concis. Ce știm deja: stările materialelor (solid, lichid, gaz) și însușirile lor (mărime, greutate, atracția
// magnetului, se dizolvă sau nu). Amestecul și componentele lui (își păstrează însușirile); felurile de amestecuri (solid cu
// solid, solid cu lichid, lichid cu lichid, aerul — amestec de gaze); amestecuri în care vedem sau nu componentele; uleiul
// și apa nu se amestecă. Metodele de separare: trierea, cernerea (după mărime), decantarea (sedimentarea și turnarea),
// filtrarea (filtrul, filtratul), evaporarea (salinele) și distilarea (capacul rece), separarea cu magnetul (fier, oțel,
// nichel, cobalt; nu aluminiul și cuprul). Exersăm: predicția și rezultatul în tabel, ordinea metodelor. Capcane: filtrarea
// nu scoate sarea, apa filtrată nu e potabilă, decantarea cere răbdare. Aplicăm: cutia cu patru componente, strecurătoarea,
// stația de tratare a apei, reciclarea. Varianta De bază: cl4-amestecuri. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-amestecuri-integral', baza: 'cl4-amestecuri', titlu: 'Amestecuri și separarea amestecurilor', icon: '🧪', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-amestecuri'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este un amestec', 'Trierea și cernerea', 'Decantarea, filtrarea, evaporarea', 'Separarea cu magnetul', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

const CUTIA = [
  ob('cu1', '🏖️', 'nisip', 90, 140, 70), ob('cu2', '🧂', 'sare', 240, 140, 70), ob('cu3', '⚙️', 'pilitură de fier', 390, 140, 70), ob('cu4', '🪨', 'pietricele', 530, 140, 70),
  et('cu5', '📦 toate într-o cutie: le separăm!', 312, 300, '#fde68a', 24),
];
const STARI = [
  ob('st1', '🧊', 'solid: are formă proprie', 110, 130, 80), ob('st2', '💧', 'lichid: ia forma vasului', 312, 130, 80), ob('st3', '💨', 'gaz: se împrăștie', 514, 130, 80),
  et('st4', 'însușiri: mărime · greutate · culoare · atras de magnet', 312, 300, '#f8fafc', 17),
];
const COMPONENTE = [
  et('co1', 'AMESTEC = două sau mai multe materiale puse împreună', 312, 60, '#fde68a', 19),
  et('co2', 'fiecare material = un COMPONENT', 312, 140, '#bbf7d0', 22),
  et('co3', 'componentele își păstrează însușirile', 312, 220, '#f8fafc', 20),
  et('co4', 'fasolea rămâne mare · pilitura rămâne atrasă de magnet', 312, 290, '#f8fafc', 17),
];
const FELURI = [
  ob('fe1', '🪨', 'solid cu solid: nisip și pietriș', 90, 130, 64), ob('fe2', '🏖️', 'solid cu lichid: nisip și apă', 240, 130, 64), ob('fe3', '🧃', 'lichid cu lichid: suc și apă', 390, 130, 64), ob('fe4', '💨', 'gaze: aerul', 530, 130, 64),
  et('fe5', 'amestecurile sunt peste tot în jurul nostru', 312, 310, '#fde68a', 20),
];
const VAZ = [
  ob('vz1', '🥗', 'salata de fructe: le vedem', 160, 130, 90), ob('vz2', '🌊', 'apa sărată: nu le vedem', 464, 130, 90),
  et('vz3', 'Unele componente nu se văd, dar sunt acolo.', 312, 300, '#fde68a', 21),
];
const ULEI = [
  et('u0', 'paharul, după un minut', 312, 40, '#f8fafc', 20),
  et('u1', '🟡 ulei 🟡 ulei 🟡', 312, 120, '#fde68a', 26),
  et('u2', '💧 apă 💧 apă 💧', 312, 200, '#93c5fd', 26),
  et('u3', 'uleiul urcă deasupra; îl luăm cu lingurița', 312, 310, '#f8fafc', 20),
];
const REGULI = [
  et('r0', '🔬 REGULILE LABORATORULUI', 312, 50, '#fde68a', 24),
  et('r1', 'Lucrăm doar cu un adult.', 312, 130, '#fecaca', 22),
  et('r2', 'Nu gustăm nimic, nici ce pare sare.', 312, 200, '#fecaca', 22),
  et('r3', 'Nu ducem mâinile la ochi: pilitura înțeapă.', 312, 270, '#fecaca', 20),
  et('r4', 'La final, ne spălăm pe mâini.', 312, 340, '#fecaca', 22),
];
const TRIERE = [
  et('tr0', 'TRIEREA: alegem cu mâna sau cu penseta', 312, 50, '#fde68a', 22),
  ob('tr1', '🫘', 'fasolea de pietricele', 170, 170, 90),
  ob('tr2', '🔘', 'nasturii după culoare', 454, 170, 90),
  et('tr3', 'bună când bucățile sunt mari și puține', 312, 320, '#f8fafc', 19),
];
const SITE = [
  et('sc0', 'CERNEREA, cu sita', 312, 40, '#fde68a', 26),
  ob('sc1', '🌾', 'făina trece, cocoloașele rămân', 170, 150, 90),
  ob('sc2', '🪨', 'nisipul trece, pietrișul rămâne', 454, 150, 90),
  et('sc3', 'sita deasă (găuri mici) oprește bucăți mai mici', 312, 310, '#f8fafc', 19),
];
const DECANTARE = [
  ob('dc1', '🫙', 'apă tulbure cu nisip', 110, 140, 80),
  ob('dc2', '⏳', '1. sedimentarea: nisipul se așază', 312, 140, 80),
  ob('dc3', '🫗', '2. turnăm încet apa de deasupra', 514, 140, 80),
  et('dc4', 'DECANTAREA', 312, 310, '#fde68a', 26),
];
const FILTRU = [
  et('fl0', 'FILTRAREA', 312, 40, '#fde68a', 26),
  et('fl1', 'filtre: hârtie de filtru · tifon · vată · strat de nisip', 312, 110, '#f8fafc', 17),
  et('fl2', 'pe filtru rămân bucățelele solide', 312, 200, '#fde68a', 22),
  et('fl3', 'lichidul care trece: FILTRATUL', 312, 280, '#93c5fd', 22),
];
const EVAP = [
  ob('ev1', '🍽️', 'apă sărată pe farfurie', 110, 130, 80), ob('ev2', '☀️', 'apa se evaporă', 312, 130, 80), ob('ev3', '💎', 'rămân cristale de sare', 514, 130, 80),
  et('ev4', 'EVAPORAREA: așa se obține sarea în saline', 312, 300, '#fde68a', 20),
];
const DISTILARE = [
  ob('ds1', '♨️', 'apa sărată se încălzește', 110, 130, 80), ob('ds2', '🥶', 'vaporii ating capacul rece', 312, 130, 80), ob('ds3', '💧', 'picură apă curată', 514, 130, 80),
  et('ds4', 'DISTILAREA: păstrăm și apa, și sarea', 312, 300, '#bfdbfe', 21),
];
const MAGNET = [
  ob('mp1', '🧲', 'magnetul, într-o pungă', 110, 140, 80),
  ob('mp2', '⚙️', 'pilitura se prinde de pungă', 312, 140, 80),
  ob('mp3', '🛍️', 'scoatem magnetul: pilitura cade', 514, 140, 80),
  et('mp4', 'atrase: fierul, oțelul, nichelul, cobaltul', 312, 310, '#f8fafc', 19),
];
const METALE = [
  ob('mt1', '🔩', 'șurubul de oțel: atras', 110, 150, 80), ob('mt2', '🥫', 'doza de aluminiu: nu', 312, 150, 80), ob('mt3', '🪙', 'firul de cupru: nu', 514, 150, 80),
  et('mt4', 'Nu orice metal e atras de magnet.', 312, 310, '#fecaca', 22),
];
const H = [et('h1', 'amestecul', 90, 50, '#e9d5ff', 17), et('h2', 'metoda', 240, 50, '#e9d5ff', 17), et('h3', 'predicția', 390, 50, '#e9d5ff', 17), et('h4', 'rezultatul', 540, 50, '#e9d5ff', 17)];
const TABEL = [...H, et('t1', 'apă + piper', 90, 130, '#f8fafc', 16), et('t2', 'filtrare', 240, 130, '#f8fafc', 16)];
const TABEL_P = [...TABEL, et('t3', 'trece prin filtru', 390, 130, '#f8fafc', 15)];
const TABEL_R = [...TABEL_P, et('t4', 'rămâne pe hârtie', 540, 130, '#bbf7d0', 15), et('t5', 'Comparăm predicția cu rezultatul.', 312, 300, '#fde68a', 20)];
const TREI = [
  ob('tz1', '🏖️', 'nisip', 110, 130, 80), ob('tz2', '🫘', 'fasole', 312, 130, 80), ob('tz3', '⚙️', 'pilitură de fier', 514, 130, 80),
  et('tz4', 'Ce metode alegi și în ce ordine?', 312, 300, '#e9d5ff', 22),
];
const TREI_REZ = [
  ob('tz1', '🏖️', 'nisip: rămâne la urmă', 110, 130, 80), ob('tz2', '🫘', 'fasole: sita', 312, 130, 80), ob('tz3', '⚙️', 'pilitură: magnetul', 514, 130, 80),
  et('tz4', 'Pentru fiecare component: însușirea care îl deosebește.', 312, 300, '#bbf7d0', 19),
];
const SARAT = [ob('sr1', '🌊', 'apa de mare', 130, 150, 90), { k: 'srs', w: '➜ filtru ➜', x: 312, y: 150, m: 26, c: '#2563eb' }, ob('sr2', '🧂', 'filtratul: tot sărat', 494, 150, 90), et('sr3', 'Filtrarea NU scoate sarea.', 312, 310, '#fecaca', 24)];
const MICROBI = [ob('mb1', '💧', 'apa filtrată, limpede', 170, 150, 90), ob('mb2', '🦠', 'microbii trec prin filtru', 454, 150, 80), et('mb3', 'Apa filtrată acasă NU e de băut.', 312, 310, '#fecaca', 22)];
const RABDARE = [ob('rb1', '🫗', 'turnat repede', 170, 150, 90), ob('rb2', '🌪️', 'nisipul se ridică din nou', 454, 150, 90), et('rb3', 'Decantarea cere timp și mișcări încete.', 312, 310, '#fecaca', 22)];
const PLAN = [
  et('pl0', '📦 PLANUL: patru pași', 312, 40, '#fde68a', 24),
  et('pl1', '1. sita: oprește pietricelele', 312, 105, '#f8fafc', 20),
  et('pl2', '2. magnetul în pungă: ia pilitura', 312, 170, '#f8fafc', 20),
  et('pl3', '3. apă + filtrare: nisipul rămâne pe hârtie', 312, 235, '#f8fafc', 20),
  et('pl4', '4. evaporare: sarea rămâne pe farfurie', 312, 300, '#f8fafc', 20),
];
const VIATA = [
  ob('vi1', '🍝', 'strecurătoarea', 110, 130, 84), ob('vi2', '🏭', 'stația de tratare', 312, 130, 84), ob('vi3', '♻️', 'reciclarea', 514, 130, 84),
  et('vi4', 'Metodele de separare lucrează în jurul nostru.', 312, 300, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre amestecuri: ce sunt, din ce sunt făcute și cum le despărțim, cu metodele cercetătorilor.', s: { obiecte: CUTIA } },
  { c: 'C', poza: 'gandeste', t: 'În cutia asta s-au amestecat nisip, sare, pilitură de fier și pietricele. Le mai putem despărți?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Până la sfârșitul lecției le despărțim pe toate. Dar mai întâi, să ne amintim ce știm despre materiale.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Materialele pot fi solide, lichide sau gazoase. Solidele au formă proprie. Lichidele curg și iau forma vasului. Gazele se împrăștie în tot spațiul.', s: { obiecte: STARI } },
  { c: 'B', poza: 'arata', t: 'Fiecare material are însușirile lui: mărimea bucăților, greutatea, culoarea. Unele sunt atrase de magnet, altele nu. Sarea și zahărul se dizolvă în apă, nisipul nu.', s: { obiecte: cu(STARI, 'st4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este un lichid?', var: ['uleiul', 'nisipul', 'aerul'], corect: 'uleiul', bine: 'Corect! Uleiul curge și ia forma vasului.', rau: 'Nisipul e solid, iar aerul e un gaz. Uleiul curge și ia forma vasului: e lichid.' }, s: { obiecte: STARI } },
  { c: 'B', q: { text: 'Care obiect este atras de magnet?', var: ['un cui de fier', 'o bucată de lemn', 'o pietricică'], corect: 'un cui de fier', bine: 'Bravo! Fierul este atras de magnet. Lemnul și piatra nu.', rau: 'Lemnul și pietricica nu sunt atrase de magnet. Cuiul de fier este.' } },

  // Ce este un amestec
  { cap: 2, c: 'B', poza: 'arata', t: 'Când punem împreună două sau mai multe materiale, obținem un amestec. Fiecare material din amestec se numește component.', s: { obiecte: cu(COMPONENTE, ['co1', 'co2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În amestec, componentele nu se schimbă: își păstrează însușirile. Fasolea rămâne mare, nisipul rămâne mărunt, iar pilitura rămâne atrasă de magnet. Tocmai aceste însușiri ne ajută să le separăm.', s: { obiecte: cu(COMPONENTE, ['co3', 'co4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Amestecăm solide cu solide, ca nisipul cu pietrișul. Solide cu lichide, ca nisipul cu apa. Lichide cu lichide, ca sucul cu apa. Chiar și aerul pe care îl respirăm este un amestec de gaze.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'La unele amestecuri vedem componentele: în salata de fructe recunoaștem fiecare fruct. La altele nu le vedem. În apa sărată și în aer, componentele nu se văd, dar sunt acolo.', s: { obiecte: VAZ } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă pun ulei în apă? Se amestecă?' },
  { c: 'B', poza: 'arata', t: 'Uleiul și apa nu se amestecă. Le poți agita cât vrei: după un minut, uleiul urcă deasupra, într-un strat separat. Îl putem lua cu o linguriță.', s: { obiecte: ULEI } },
  { c: 'B', q: { text: 'Cum se numesc materialele care formează un amestec?', var: ['componente', 'filtrate', 'cristale'], corect: 'componente', bine: 'Corect! Fiecare material din amestec este un component.', rau: 'Filtratul și cristalele apar la separare. Materialele din amestec se numesc componente.' }, s: { obiecte: COMPONENTE } },
  { c: 'B', q: { text: 'În care amestec NU vedem componentele?', var: ['apa sărată', 'salata de fructe', 'nisipul cu pietriș'], corect: 'apa sărată', bine: 'Bravo! Sarea din apă nu se vede, dar este acolo.', rau: 'În salată și în nisipul cu pietriș vedem bucățile. În apa sărată, sarea nu se mai vede.' }, s: { obiecte: VAZ } },
  { c: 'B', q: { text: 'Ce este aerul?', var: ['un amestec de gaze', 'un singur gaz', 'un lichid'], corect: 'un amestec de gaze', bine: 'Corect! Aerul este un amestec de gaze, pe care nu le vedem.', rau: 'Aerul nu este un singur gaz și nici lichid. El este un amestec de gaze.' }, s: { obiecte: FELURI } },

  // Trierea și cernerea
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum separăm. Înainte de experimente, regulile: lucrăm doar cu un adult, nu gustăm nimic, nu ducem mâinile la ochi și ne spălăm pe mâini la final.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Cea mai simplă metodă este trierea: alegem componentele cu mâna sau cu o pensetă. Așa curățăm fasolea de pietricele. E bună când bucățile sunt mari și puține.', s: { obiecte: TRIERE } },
  { c: 'B', poza: 'arata', t: 'Cernerea folosește o sită. Sita lasă să treacă bucățile mai mici decât găurile ei și le oprește pe cele mai mari. Așa cernem făina sau nisipul.', s: { obiecte: SITE } },
  { c: 'C', poza: 'gandeste', t: 'De ce rămân cocoloașele în sită, iar făina trece?' },
  { c: 'B', poza: 'arata', t: 'Pentru că cocoloașele sunt mai mari decât găurile sitei. Cernerea desparte componentele după mărime. O sită deasă, cu găuri mici, oprește bucăți mai mici.', s: { obiecte: cu(SITE, 'sc3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum curățăm lintea de câteva pietricele?', var: ['prin triere', 'prin evaporare', 'cu magnetul'], corect: 'prin triere', bine: 'Bravo! Pietricelele sunt puține și se văd: le alegem cu mâna.', rau: 'Pietricelele nu sunt atrase de magnet și nu se evaporă. Le alegem cu mâna: trierea.' }, s: { obiecte: TRIERE } },
  { c: 'B', q: { text: 'Ce însușire a componentelor folosește sita?', var: ['mărimea', 'culoarea', 'mirosul'], corect: 'mărimea', bine: 'Corect! Sita desparte bucățile după mărime.', rau: 'Sitei nu-i pasă de culoare sau de miros. Ea oprește bucățile mai mari decât găurile ei.' }, s: { obiecte: SITE } },

  // Decantarea, filtrarea, evaporarea
  { cap: 4, c: 'B', poza: 'arata', t: 'Decantarea are doi pași. Întâi lăsăm apa tulbure liniștită, iar nisipul, mai greu, se așază la fund: aceasta este sedimentarea. Apoi turnăm încet apa de deasupra în alt vas.', s: { obiecte: DECANTARE } },
  { c: 'B', q: { text: 'Cum se numește așezarea nisipului la fundul vasului?', var: ['sedimentare', 'evaporare', 'cernere'], corect: 'sedimentare', bine: 'Corect! Sedimentarea este primul pas al decantării.', rau: 'Când nisipul se așază singur la fund, spunem sedimentare. E primul pas al decantării.' }, s: { obiecte: cu(DECANTARE, 'dc2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Filtrarea: turnăm amestecul printr-un filtru. Filtrul poate fi hârtie de filtru, tifon, vată sau un strat de nisip. Bucățelele solide rămân pe filtru. Lichidul care trece se numește filtrat.', s: { obiecte: FILTRU } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă filtrez apa sărată? Rămâne sarea pe filtru?' },
  { c: 'B', poza: 'arata', t: 'Nu. Sarea dizolvată trece prin filtru, împreună cu apa. O scoatem prin evaporare: lăsăm apa sărată pe o farfurie, la soare. Apa se evaporă, iar sarea rămâne. Așa se obține sarea în saline, din apa mării.', s: { obiecte: EVAP } },
  { c: 'B', poza: 'arata', t: 'Dacă vrem să păstrăm și apa, încălzim apa sărată și ținem deasupra un capac rece. Vaporii se transformă din nou în apă pe capac și picură apă curată. Aceasta este distilarea.', s: { obiecte: DISTILARE } },
  { c: 'B', q: { text: 'Ce rămâne pe hârtia de filtru?', var: ['bucățelele solide', 'sarea dizolvată', 'apa'], corect: 'bucățelele solide', bine: 'Bravo! Bucățelele solide rămân pe filtru, iar lichidul trece.', rau: 'Apa și sarea dizolvată trec prin filtru. Pe hârtie rămân doar bucățelele solide.' }, s: { obiecte: FILTRU } },
  { c: 'B', q: { text: 'Cum scoatem sarea din apa sărată?', var: ['prin evaporare', 'prin filtrare', 'cu sita'], corect: 'prin evaporare', bine: 'Corect! Apa pleacă în aer, iar sarea rămâne pe farfurie.', rau: 'Sarea dizolvată trece și prin filtru, și prin sită. Doar evaporarea o lasă în urmă.' }, s: { obiecte: EVAP } },

  // Separarea cu magnetul
  { cap: 5, c: 'B', poza: 'arata', t: 'Magnetul atrage fierul, oțelul, nichelul și cobaltul. Un truc de cercetător: punem magnetul într-o pungă. Pilitura se prinde de pungă, iar când scoatem magnetul, ea cade singură într-un vas.', s: { obiecte: MAGNET } },
  { c: 'B', poza: 'arata', t: 'Atenție: nu orice metal e atras de magnet. Șurubul de oțel este atras, dar doza de aluminiu și firul de cupru nu.', s: { obiecte: METALE } },
  { c: 'B', q: { text: 'Ce scoate magnetul dintr-un amestec cu nisip?', var: ['pilitura de fier', 'sarea', 'pietricelele'], corect: 'pilitura de fier', bine: 'Bravo! Fierul este atras de magnet, nisipul rămâne pe loc.', rau: 'Sarea și pietricelele nu sunt atrase de magnet. Pilitura de fier este.' }, s: { obiecte: MAGNET } },
  { c: 'B', q: { text: 'Care obiect NU este atras de magnet?', var: ['doza de aluminiu', 'cuiul de fier', 'agrafa de oțel'], corect: 'doza de aluminiu', bine: 'Corect! Aluminiul este metal, dar nu e atras de magnet.', rau: 'Fierul și oțelul sunt atrase. Aluminiul, deși e metal, nu este atras.' }, s: { obiecte: METALE } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Cercetătorii fac întâi o predicție: spun ce cred că se va întâmpla și de ce. Apoi fac experimentul și compară, într-un tabel. Apă cu piper măcinat, trecută prin hârtie de filtru. Ce prezici?', s: { obiecte: TABEL } },
  { c: 'C', poza: 'gandeste', t: 'Piperul măcinat e foarte mărunt. Cred că trece prin filtru, împreună cu apa.', s: { obiecte: TABEL_P } },
  { c: 'B', poza: 'arata', t: 'O predicție cu un motiv, foarte bine! Rezultatul: piperul rămâne pe hârtie. Bucățelele de piper sunt mici, dar găurile hârtiei de filtru sunt și mai mici.', s: { obiecte: TABEL_R } },
  { c: 'B', poza: 'arata', t: 'Altă probă: nisip, fasole și pilitură de fier. Ce metode alegi și în ce ordine?', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Scot fasolea cu sita, pentru că e mare. Apoi trec magnetul în pungă peste nisip și iau pilitura. Rămâne nisipul.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Pentru fiecare component ai ales însușirea care îl deosebește: fasolea e mare, pilitura e atrasă de magnet.', s: { obiecte: TREI_REZ } },
  { c: 'B', q: { text: 'Avem apă cu nisip și sare. Care este ordinea bună?', var: ['filtrare, apoi evaporare', 'evaporare, apoi filtrare', 'cernere, apoi magnet'], corect: 'filtrare, apoi evaporare', bine: 'Bravo! Nisipul rămâne pe filtru, apoi sarea rămâne pe farfurie.', rau: 'Întâi filtrăm, ca nisipul să rămână pe hârtie. Apoi evaporăm filtratul și rămâne sarea.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: filtrarea nu scoate sarea. Filtratul apei de mare este tot sărat.', s: { obiecte: SARAT } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa filtrată acasă nu e de băut. Microbii sunt atât de mici încât trec prin filtru. Apa potabilă e curățată în stații speciale și verificată.', s: { obiecte: MICROBI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: decantarea cere răbdare. Dacă turnăm repede sau clătinăm vasul, nisipul se ridică din nou și apa se tulbură.', s: { obiecte: RABDARE } },
  { c: 'B', q: { text: 'Apa dintr-o baltă iese limpede după filtrare. O putem bea?', var: ['nu, poate avea microbi', 'da, e curată', 'da, dacă e rece'], corect: 'nu, poate avea microbi', bine: 'Corect! Microbii trec prin filtru. Bem doar apă potabilă.', rau: 'Limpede nu înseamnă curată: microbii trec prin filtru. Nu bem apa filtrată acasă.' }, s: { obiecte: MICROBI } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum misiunea de la început. Sita oprește pietricelele. Magnetul în pungă ia pilitura. Punem nisipul cu sare în apă, amestecăm și filtrăm. La sfârșit, lăsăm filtratul să se evaporeze.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'De ce punem nisipul cu sare în apă, înainte de filtrare?', var: ['ca sarea să treacă prin filtru', 'ca nisipul să se dizolve', 'ca sarea să fie atrasă'], corect: 'ca sarea să treacă prin filtru', bine: 'Corect! Sarea se dizolvă și trece cu apa, iar nisipul rămâne pe hârtie.', rau: 'Nisipul nu se dizolvă, iar sarea nu e atrasă de magnet. În apă, sarea trece prin filtru, iar nisipul rămâne.' }, s: { obiecte: cu(PLAN, 'pl3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Metodele acestea lucrează și în jurul tău. Strecurătoarea separă pastele de apă. La stația de tratare, apa trece prin bazine de decantare și prin filtre de nisip. La reciclare, magneți mari ridică obiectele de oțel.', s: { obiecte: VIATA } },
  { c: 'B', q: { text: 'Strecori pastele fierte. Cu ce metodă seamănă?', var: ['filtrarea', 'evaporarea', 'magnetul'], corect: 'filtrarea', bine: 'Bravo! Apa trece prin găuri, iar pastele rămân, ca pe un filtru.', rau: 'Strecurătoarea lasă apa să treacă și oprește pastele. Așa lucrează un filtru.' }, s: { obiecte: cu(VIATA, 'vi1', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Amestecul: două sau mai multe materiale puse împreună.', 'Componentele își păstrează însușirile.', 'Trierea: alegem cu mâna. Cernerea: sita, după mărime.', 'Decantarea: lăsăm să se așeze, turnăm încet.', 'Filtrarea oprește bucățelele solide. Lichidul trecut este filtratul.', 'Evaporarea lasă sarea în urmă. Magnetul scoate fierul și oțelul.', 'Filtrarea nu scoate sarea. Apa filtrată acasă nu e de băut.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['amestec: materiale puse împreună', 'component: un material din amestec', 'sedimentare: așezarea bucăților grele la fund', 'decantare: lăsăm să se așeze, apoi turnăm încet', 'filtrat: lichidul trecut prin filtru', 'distilare: obținem apă curată din vapori'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Amestecul este format din două sau mai multe materiale puse împreună, numite componente.',
    'În amestec, componentele își păstrează însușirile: mărimea, greutatea, atracția magnetului.',
    'La unele amestecuri vedem componentele (salata), la altele nu (apa sărată, aerul). Uleiul și apa nu se amestecă.',
    'Trierea: alegem cu mâna. Cernerea: sita oprește bucățile mari. Decantarea: sedimentarea, apoi turnăm încet lichidul.',
    'Filtrarea oprește bucățelele solide; lichidul trecut prin filtru se numește filtrat.',
    'Evaporarea lasă sarea în urmă. Distilarea ne dă și apă curată, din vapori.',
    'Magnetul atrage fierul, oțelul, nichelul și cobaltul, dar nu aluminiul și cuprul.',
    'Filtrarea nu scoate sarea, iar apa filtrată acasă nu e de băut.',
  ],
  cuvinte: [
    { cuvant: 'amestec', sens: 'două sau mai multe materiale puse împreună' },
    { cuvant: 'component', sens: 'fiecare material dintr-un amestec' },
    { cuvant: 'sedimentare', sens: 'așezarea bucăților mai grele la fundul vasului' },
    { cuvant: 'decantare', sens: 'lăsăm amestecul să se așeze, apoi turnăm încet lichidul' },
    { cuvant: 'filtrat', sens: 'lichidul care a trecut prin filtru' },
    { cuvant: 'distilare', sens: 'obținerea apei curate din vaporii răciți' },
  ],
  intrebari: [
    { q: 'Ce este un amestec?', r: 'Două sau mai multe materiale puse împreună; fiecare se numește component.' },
    { q: 'Numește patru metode de separare a amestecurilor.', r: 'Trierea, cernerea, decantarea, filtrarea (și evaporarea, magnetul).' },
    { q: 'Cum separi nisipul și sarea dintr-un pahar cu apă?', r: 'Filtrez: nisipul rămâne pe hârtie. Apoi las filtratul la evaporat: rămâne sarea.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem metoda după însușirea care deosebește componentele: mărimea, greutatea, atracția magnetului sau faptul că apa se evaporă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numesc părțile unui amestec?', null, 'componente', ['filtrate', 'cristale'], 'Fiecare material dintr-un amestec este un component.'),
    e('Ce metodă folosim pentru făina cu cocoloașe?', null, 'cernerea', ['evaporarea', 'magnetul'], 'Sita oprește cocoloașele, iar făina fină trece.'),
    e('Turnăm ulei în apă. Unde ajunge uleiul?', null, 'deasupra apei', ['la fundul vasului', 'în toată apa'], 'Uleiul nu se amestecă cu apa și urcă deasupra ei.'),
    e('Care este un amestec în care vedem componentele?', null, 'salata de fructe', ['apa sărată', 'aerul'], 'În salată recunoaștem fiecare fruct. Sarea din apă și gazele din aer nu se văd.'),
    // mediu
    e('Cum se numește lichidul care a trecut prin filtru?', null, 'filtrat', ['component', 'sediment'], 'Ce trece prin filtru este filtratul. Bucățelele solide rămân pe filtru.'),
    e('Decantarea: întâi lăsăm să se așeze, apoi...', null, 'turnăm încet lichidul', ['agităm tare', 'adăugăm sare'], 'După sedimentare, turnăm încet lichidul de deasupra, fără să clătinăm vasul.'),
    e('Ce poate separa un magnet dintr-un amestec?', null, 'oțelul', ['aluminiul', 'cuprul'], 'Magnetul atrage fierul, oțelul, nichelul și cobaltul. Aluminiul și cuprul nu sunt atrase.'),
    e('Cum alegem fasolea bună de cea stricată?', null, 'prin triere', ['prin cernere', 'prin filtrare'], 'Bucățile sunt mari și se văd: le alegem cu mâna.'),
    e('Cum se obține sarea în saline, din apa mării?', null, 'prin evaporare', ['prin filtrare', 'cu magnetul'], 'Apa mării se evaporă la soare, iar sarea rămâne.'),
    // de gândire
    e('Filtrăm apă sărată. Rămâne sarea pe hârtia de filtru?', null, 'nu, trece cu apa', ['da, toată', 'doar jumătate'], 'Sarea dizolvată trece prin filtru împreună cu apa. O scoatem prin evaporare.'),
    e('Nisip, sare și apă: care este ordinea bună?', null, 'filtrare, apoi evaporare', ['evaporare, apoi filtrare', 'cernere, apoi magnet'], 'Întâi filtrăm: nisipul rămâne pe hârtie. Apoi evaporăm filtratul: sarea rămâne pe farfurie.'),
    e('De ce nu bem apa filtrată acasă, chiar dacă e limpede?', null, 'microbii trec prin filtru', ['are prea multă sare', 'e prea rece'], 'Microbii sunt foarte mici și trec prin hârtie, vată sau nisip.'),
    e('Vrem să păstrăm și apa curată, și sarea. Ce metodă folosim?', null, 'distilarea', ['filtrarea', 'cernerea'], 'Vaporii se răcesc pe un capac rece și picură apă curată, iar sarea rămâne în vas.'),
  ];
}
