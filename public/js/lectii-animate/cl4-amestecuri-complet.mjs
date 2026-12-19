// Științe ale naturii, clasa a IV-a (varianta Completă): Amestecuri și separarea lor, pe larg. Amestecul și componentele
// lui (fiecare își păstrează însușirile: mărime, greutate, atracția magnetului, se evaporă sau nu); regulile laboratorului;
// amestecuri în care vedem sau nu componentele; uleiul și apa nu se amestecă; metodele: trierea, cernerea, decantarea
// (sedimentarea și turnarea; uleiul luat cu lingurița, pâlnia de separare), filtrarea (hârtie, tifon, vată, nisip;
// filtratul), evaporarea și distilarea (capacul rece), magnetul în pungă; exersăm: tabelul predicție–rezultat (piperul
// în apă), ordinea metodelor pentru nisip, fasole și pilitură; capcanele (filtrarea nu scoate sarea, apa filtrată nu e
// potabilă, magnetul nu atrage aluminiul și cuprul, decantarea cere răbdare); aplicăm: cutia cu nisip, sare, pilitură și
// pietricele separată în patru pași, strecurătoarea, stația de tratare, centrul de reciclare. Sarea apare doar ca
// exemplu; dizolvarea are lecția ei. Varianta De bază: cl4-amestecuri. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-amestecuri-complet', baza: 'cl4-amestecuri', titlu: 'Amestecuri și separarea amestecurilor', icon: '🧪', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-amestecuri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CUTIA = [
  ...rand([['cu1', '🏖️', 'nisip'], ['cu2', '🧂', 'sare'], ['cu3', '⚙️', 'pilitură de fier'], ['cu4', '🪨', 'pietricele']], 140, { m: 70 }),
  et('cu5', '📦 toate într-o cutie: le separăm!', 312, 300, '#fde68a', 24),
];
const COMPONENTE = [
  et('co1', 'AMESTEC = două sau mai multe materiale puse împreună', 312, 60, '#fde68a', 19),
  et('co2', 'fiecare parte = un COMPONENT', 312, 140, '#bbf7d0', 22),
  et('co3', 'își păstrează însușirile:', 312, 220, '#f8fafc', 20),
  et('co4', 'mărimea · greutatea · atras de magnet · se evaporă sau nu', 312, 290, '#f8fafc', 17),
];
const REGULI = [
  et('r0', '🔬 REGULILE LABORATORULUI', 312, 50, '#fde68a', 24),
  et('r1', 'Lucrăm doar cu un adult.', 312, 130, '#fecaca', 22),
  et('r2', 'Nu gustăm nimic, nici ce pare sare.', 312, 200, '#fecaca', 22),
  et('r3', 'Nu ducem mâinile la ochi: pilitura înțeapă.', 312, 270, '#fecaca', 20),
  et('r4', 'La final, ne spălăm pe mâini.', 312, 340, '#fecaca', 22),
];
const PESTE_TOT = [
  ...rand([['pt1', '🥗', 'salata de fructe'], ['pt2', '🪴', 'pământul'], ['pt3', '💨', 'aerul'], ['pt4', '🌊', 'apa mării']], 140, { m: 70 }),
  et('pt5', 'La unele vedem componentele, la altele nu.', 312, 300, '#fde68a', 22),
];
const ULEI = [
  et('u1', '🟡 ulei 🟡 ulei 🟡', 312, 90, '#fde68a', 26),
  et('u2', '💧 apă 💧 apă 💧', 312, 170, '#93c5fd', 26),
  ob('u3', '🥄', 'luăm uleiul cu lingurița', 170, 290, 60),
  ob('u4', '💉', 'sau cu o seringă fără ac', 454, 290, 60),
];
const TRIERE = [
  et('tr0', 'TRIEREA: alegem cu mâna sau cu penseta', 312, 50, '#fde68a', 22),
  ob('tr1', '🫘', 'fasolea de pietricele', 170, 170, 90),
  ob('tr2', '🔘', 'nasturii după culoare', 454, 170, 90),
  et('tr3', 'bună când componentele sunt mari și puține', 312, 320, '#f8fafc', 19),
];
const SITE = [
  et('sc0', 'CERNEREA', 312, 40, '#fde68a', 26),
  ob('sc1', '🌾', 'făina: cocoloașele rămân', 170, 150, 90),
  ob('sc2', '🪨', 'nisipul: pietrișul rămâne', 454, 150, 90),
  et('sc3', 'sita deasă (găuri mici) oprește bucăți mai mici', 312, 310, '#f8fafc', 19),
];
const DECANTARE = [
  et('dc0', 'DECANTAREA, în doi pași', 312, 40, '#fde68a', 24),
  ob('dc1', '⏳', '1. sedimentarea: nisipul la fund', 170, 160, 90),
  ob('dc2', '🫗', '2. turnăm încet lichidul', 454, 160, 90),
  et('dc3', 'în laborator: pâlnia de separare, cu robinet', 312, 320, '#f8fafc', 19),
];
const FILTRU = [
  et('fl0', 'FILTRAREA', 312, 40, '#fde68a', 26),
  et('fl1', 'filtre: hârtie de filtru · tifon · vată · strat de nisip', 312, 110, '#f8fafc', 17),
  et('fl2', 'pe filtru: bucățelele solide', 312, 200, '#fde68a', 22),
  et('fl3', 'trece prin filtru: FILTRATUL', 312, 280, '#93c5fd', 22),
];
const EVAP = [
  ...rand([['ev1', '🍽️', 'apă sărată pe farfurie'], ['ev2', '☀️', 'apa se evaporă'], ['ev3', '💎', 'rămân cristale de sare']], 120, { m: 80 }),
  et('ev4', 'capac rece deasupra: picură apă curată (distilare)', 312, 300, '#bfdbfe', 18),
];
const MAGNET = [
  ob('mp1', '🧲', 'magnetul, într-o pungă', 130, 140, 90),
  { k: 'mps', w: '➜', x: 260, y: 140, m: 40, c: '#2563eb' },
  ob('mp2', '⚙️', 'pilitura se prinde de pungă', 360, 140, 80),
  ob('mp3', '🛍️', 'scoatem magnetul: pilitura cade', 520, 140, 80),
  et('mp4', 'atrase: fierul, oțelul, nichelul, cobaltul', 312, 320, '#f8fafc', 19),
];
const H = [et('h1', 'amestecul', 90, 50, '#e9d5ff', 17), et('h2', 'metoda', 240, 50, '#e9d5ff', 17), et('h3', 'predicția', 390, 50, '#e9d5ff', 17), et('h4', 'rezultatul', 540, 50, '#e9d5ff', 17)];
const TABEL = [...H, et('t1', 'apă + piper', 90, 130, '#f8fafc', 16), et('t2', 'filtrare', 240, 130, '#f8fafc', 16)];
const TABEL_P = [...TABEL, et('t3', 'trece prin filtru', 390, 130, '#f8fafc', 15)];
const TABEL_R = [...TABEL_P, et('t4', 'rămâne pe hârtie', 540, 130, '#bbf7d0', 15), et('t5', 'Și bucățelele foarte mici pot fi oprite de filtru.', 312, 300, '#fde68a', 18)];
const TREI = [
  ...rand([['tz1', '🏖️', 'nisip'], ['tz2', '🫘', 'fasole'], ['tz3', '⚙️', 'pilitură de fier']], 130, { m: 80 }),
  et('tz4', 'Ce metode alegi și în ce ordine?', 312, 300, '#e9d5ff', 22),
];
const TREI_REZ = [
  ...rand([['tz1', '🏖️', 'nisip: rămâne la urmă'], ['tz2', '🫘', 'fasole: sita'], ['tz3', '⚙️', 'pilitură: magnetul']], 130, { m: 80 }),
  et('tz4', 'Pentru fiecare component: însușirea care îl deosebește.', 312, 300, '#bbf7d0', 19),
];
const SARAT = [ob('sr1', '🌊', 'apa de mare', 130, 150, 90), { k: 'srs', w: '➜ filtru ➜', x: 312, y: 150, m: 26, c: '#2563eb' }, ob('sr2', '🧂', 'filtratul: tot sărat', 494, 150, 90), et('sr3', 'Filtrarea NU scoate sarea.', 312, 310, '#fecaca', 24)];
const MICROBI = [ob('mb1', '💧', 'apa filtrată, limpede', 170, 150, 90), ob('mb2', '🦠', 'microbii trec prin filtru', 454, 150, 80), et('mb3', 'Apa filtrată acasă NU e de băut.', 312, 310, '#fecaca', 22)];
const METALE = [
  ob('mt1', '🔩', 'șurubul de oțel: atras', 130, 150, 80), ob('mt2', '🥫', 'doza de aluminiu: nu', 312, 150, 80), ob('mt3', '🪙', 'firul de cupru: nu', 494, 150, 80),
  et('mt4', 'Nu orice metal e atras de magnet.', 312, 310, '#fecaca', 22),
];
const RABDARE = [ob('rb1', '🫗', 'turnat repede', 170, 150, 90), ob('rb2', '🌪️', 'nisipul se ridică din nou', 454, 150, 90), et('rb3', 'Decantarea cere timp și mișcări încete.', 312, 310, '#fecaca', 22)];
const PLAN = [
  et('pl0', '📦 PLANUL: patru pași', 312, 40, '#fde68a', 24),
  et('pl1', '1. sita: oprește pietricelele', 312, 105, '#f8fafc', 20),
  et('pl2', '2. magnetul în pungă: ia pilitura', 312, 170, '#f8fafc', 20),
  et('pl3', '3. apă + filtrare: nisipul rămâne pe hârtie', 312, 235, '#f8fafc', 20),
  et('pl4', '4. evaporare: sarea rămâne pe farfurie', 312, 300, '#f8fafc', 20),
];
const VIATA = [
  ...rand([['vi1', '🍝', 'strecurătoarea'], ['vi2', '🏭', 'stația de tratare'], ['vi3', '♻️', 'centrul de reciclare']], 130, { m: 84 }),
  et('vi4', 'Metodele de separare lucrează și în jurul nostru.', 312, 300, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi avem o misiune: într-o cutie s-au amestecat nisip, sare, pilitură de fier și pietricele. Până la sfârșitul lecției le despărțim pe toate, cu metodele cercetătorilor.', s: { obiecte: CUTIA } },
  { c: 'C', poza: 'gandeste', t: 'Toate patru amestecate? Pare imposibil!' },
  { c: 'B', poza: 'arata', t: 'Nu e! Un amestec înseamnă două sau mai multe materiale puse împreună. Fiecare parte se numește component și își păstrează însușirile: mărimea, greutatea, dacă e atrasă de magnet, dacă se evaporă. Tocmai aceste însușiri ne ajută să le separăm.', s: { obiecte: COMPONENTE } },
  { c: 'B', poza: 'arata', t: 'Mai întâi, regulile laboratorului: lucrăm doar cu un adult și nu gustăm nimic, nici măcar ce pare sare. Nu ducem mâinile la ochi, pentru că pilitura de fier înțeapă. La final, ne spălăm pe mâini.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Ai pe masă un praf alb necunoscut. Cum afli dacă e sare?', var: ['întreb adultul', 'îl gust puțin', 'îl miros de aproape'], corect: 'întreb adultul', bine: 'Bravo! Un praf alb poate fi și altceva decât sare, poate chiar ceva periculos. Nu gustăm, întrebăm.', rau: 'În laborator nu gustăm și nu mirosim de aproape nimic necunoscut. Întrebăm adultul.' }, s: { obiecte: cu(REGULI, 'r2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Amestecurile sunt peste tot: salata de fructe, pământul din grădină, aerul, apa mării. În salată vedem fiecare fruct. În aer și în apa mării, componentele nu se văd, dar sunt acolo.', s: { obiecte: PESTE_TOT } },
  { c: 'B', poza: 'arata', t: 'Uleiul și apa nu se amestecă. Le poți agita cât vrei: după un minut, uleiul urcă deasupra, într-un strat separat. Ca să le despărțim, luăm stratul de ulei cu o linguriță sau cu o seringă fără ac.', s: { obiecte: ULEI } },
  { c: 'B', poza: 'arata', t: 'Cea mai simplă metodă este trierea: alegem componentele cu mâna sau cu o pensetă. Așa curățăm fasolea de pietricele sau sortăm nasturii după culoare. E bună când bucățile sunt mari și puține.', s: { obiecte: TRIERE } },
  { c: 'B', poza: 'arata', t: 'Cernerea folosește o sită. Ea lasă să treacă bucățile mai mici decât găurile ei și le oprește pe cele mai mari. O sită deasă, cu găuri mici, oprește bucăți mai mici. Cernerea folosește însușirea numită mărime.', s: { obiecte: SITE } },
  { c: 'B', poza: 'arata', t: 'Decantarea are doi pași. Întâi lăsăm amestecul liniștit, iar nisipul, mai greu, se așază la fund: aceasta este sedimentarea. Apoi turnăm încet lichidul de deasupra în alt vas. În laborator există chiar o pâlnie cu robinet, numită pâlnie de separare.', s: { obiecte: DECANTARE } },
  { c: 'B', q: { text: 'Cum se numește așezarea nisipului la fundul vasului?', var: ['sedimentare', 'evaporare', 'cernere'], corect: 'sedimentare', bine: 'Corect! Sedimentarea este primul pas al decantării. Apoi turnăm încet lichidul.', rau: 'Când nisipul se așază singur la fund, spunem sedimentare. E primul pas al decantării.' }, s: { obiecte: cu(DECANTARE, 'dc1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Filtrarea: turnăm amestecul printr-un filtru, care poate fi hârtie de filtru, tifon, vată sau un strat de nisip. Lichidul trece prin găurile foarte mici, iar bucățelele solide rămân pe filtru. Lichidul care a trecut se numește filtrat.', s: { obiecte: FILTRU } },
  { c: 'B', poza: 'arata', t: 'Evaporarea scoate un component care nu se vede, cum e sarea. Lăsăm apa sărată pe o farfurie largă, la soare: apa pleacă în aer, iar sarea rămâne. Dacă vrem să păstrăm și apa, punem deasupra un capac rece: vaporii se condensează pe el și picură apă curată. Aceasta este distilarea.', s: { obiecte: EVAP } },
  { c: 'B', poza: 'arata', t: 'Ultima metodă: magnetul. El atrage fierul, oțelul, nichelul și cobaltul. Un truc de cercetător: punem magnetul într-o pungă. Pilitura se prinde de pungă, iar când scoatem magnetul, ea cade singură într-un vas.', s: { obiecte: MAGNET } },
  { c: 'B', q: { text: 'De ce punem magnetul într-o pungă?', var: ['ca pilitura să cadă ușor', 'ca să fie mai puternic', 'ca să atragă și nisipul'], corect: 'ca pilitura să cadă ușor', bine: 'Bravo! Pilitura lipită direct de magnet se curăță greu. Din pungă cade singură.', rau: 'Punga nu face magnetul mai puternic. Ne ajută să desprindem ușor pilitura: scoatem magnetul și ea cade.' }, s: { obiecte: MAGNET } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Cercetătorii fac întâi o predicție: spun ce cred că se va întâmpla și de ce. Apoi fac experimentul și compară, într-un tabel. Primul amestec: apă cu piper măcinat, trecută prin hârtie de filtru. Ce prezici?', s: { obiecte: TABEL } },
  { c: 'C', poza: 'gandeste', t: 'Piperul măcinat e foarte mărunt. Cred că trece prin filtru, împreună cu apa.', s: { obiecte: TABEL_P } },
  { c: 'B', poza: 'arata', t: 'O predicție bună, cu un motiv! Rezultatul: piperul rămâne pe hârtie, iar filtratul curge limpede. Bucățelele de piper sunt mici, dar găurile hârtiei de filtru sunt și mai mici.', s: { obiecte: TABEL_R } },
  { c: 'B', poza: 'arata', t: 'A doua probă: un amestec de nisip, fasole și pilitură de fier. Ce metode alegi și în ce ordine?', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Scot întâi fasolea cu sita, pentru că e mare. Apoi trec magnetul în pungă peste nisip și iau pilitura. Rămâne nisipul.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Merge și invers: întâi magnetul, apoi sita. Important este să alegi pentru fiecare component însușirea care îl deosebește: fasolea e mare, pilitura e atrasă de magnet.', s: { obiecte: TREI_REZ } },
  { c: 'B', q: { text: 'Ce însușire a componentelor folosește sita?', var: ['mărimea', 'culoarea', 'mirosul'], corect: 'mărimea', bine: 'Corect! Sita desparte bucățile după mărime: cele mari rămân, cele mici trec.', rau: 'Sitei nu-i pasă de culoare sau de miros. Ea oprește bucățile mai mari decât găurile ei: folosește mărimea.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: filtrarea nu scoate sarea. Sarea din apă trece prin filtru împreună cu apa. Filtrul oprește doar bucățelele solide care plutesc în apă sau stau la fund.', s: { obiecte: SARAT } },
  { c: 'B', q: { text: 'Filtrăm apă de mare. Cum este filtratul?', var: ['tot sărat', 'apă dulce', 'apă distilată'], corect: 'tot sărat', bine: 'Bravo! Sarea trece prin filtru. Ca s-o scoatem, folosim evaporarea sau distilarea.', rau: 'Filtrul nu oprește sarea, așa că filtratul rămâne sărat. Sarea se separă prin evaporare.' }, s: { obiecte: SARAT } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa filtrată acasă nu e apă de băut. Microbii sunt atât de mici încât trec prin hârtie, prin vată și prin nisip. Apa potabilă e curățată în stații speciale și verificată.', s: { obiecte: MICROBI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu orice metal e atras de magnet. Șurubul de oțel este atras, dar doza de aluminiu și firul de cupru nu. Magnetul separă doar fierul, oțelul, nichelul și cobaltul.', s: { obiecte: METALE } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: decantarea cere răbdare. Dacă turnăm prea repede sau clătinăm vasul, nisipul de la fund se ridică din nou și apa iar se tulbură. Așteptăm, apoi turnăm încet, pe marginea vasului.', s: { obiecte: RABDARE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum misiunea de la început: nisip, sare, pilitură de fier și pietricele. Planul are patru pași: sita oprește pietricelele, magnetul în pungă ia pilitura, apoi punem nisipul cu sare în apă, amestecăm și filtrăm. La sfârșit, lăsăm filtratul la evaporat.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'La pasul trei, de ce punem nisipul cu sare în apă?', var: ['ca sarea să treacă prin filtru', 'ca nisipul să se topească', 'ca sarea să fie atrasă'], corect: 'ca sarea să treacă prin filtru', bine: 'Corect! Sarea pleacă împreună cu apa prin filtru, iar nisipul rămâne pe hârtie. Apoi evaporarea lasă sarea pe farfurie.', rau: 'Nisipul nu se topește, iar sarea nu e atrasă de magnet. În apă, sarea trece prin filtru, iar nisipul rămâne pe hârtie.' }, s: { obiecte: cu(PLAN, 'pl3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am reușit! Fiecare component a plecat pe drumul lui: pietricelele în sită, pilitura pe magnet, nisipul pe filtru și sarea pe farfurie.' },
  { c: 'B', poza: 'arata', t: 'Metodele acestea lucrează și în jurul tău. Strecurătoarea separă pastele de apă. La stația de tratare, apa trece prin site, bazine de decantare și filtre de nisip. La centrele de reciclare, magneți mari ridică dozele de oțel, iar cele de aluminiu rămân.', s: { obiecte: VIATA } },
  { c: 'B', q: { text: 'Strecori pastele fierte. Ce metodă seamănă cu ce faci?', var: ['filtrarea', 'evaporarea', 'magnetul'], corect: 'filtrarea', bine: 'Bravo! Apa trece prin găurile strecurătorii, iar pastele rămân, ca bucățelele solide pe un filtru.', rau: 'Strecurătoarea lasă apa să treacă și oprește pastele. Așa lucrează și un filtru: filtrarea.' }, s: { obiecte: cu(VIATA, 'vi1', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte metodele de separare și când folosim fiecare metodă.', s: { obiecte: [], card: { titlu: '⭐ Amestecuri și separare', randuri: ['Amestecul are componente, fiecare cu însușirile lui.', 'Trierea și cernerea: după mărime. Decantarea: lăsăm să se așeze, turnăm încet.', 'Filtrarea oprește bucățelele solide. Lichidul trecut este filtratul.', 'Evaporarea lasă sarea în urmă. Magnetul scoate fierul și oțelul.', 'Filtrarea nu scoate sarea, iar apa filtrată acasă nu e de băut.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem metoda după însușirea care deosebește componentele: mărimea, greutatea, atracția magnetului sau faptul că apa se evaporă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc părțile unui amestec?', null, 'componente', ['filtrate', 'cristale'], 'Fiecare material dintr-un amestec este un component.'),
    b('Ce metodă folosim pentru făina cu cocoloașe?', null, 'cernerea', ['evaporarea', 'magnetul'], 'Sita oprește cocoloașele, iar făina fină trece.'),
    b('Turnăm ulei în apă. Unde ajunge uleiul?', null, 'deasupra apei', ['la fundul vasului', 'în toată apa'], 'Uleiul nu se amestecă cu apa și urcă deasupra ei.'),
    // mediu
    e('Cum se numește lichidul care a trecut prin filtru?', null, 'filtrat', ['component', 'sediment'], 'Ce trece prin filtru este filtratul. Bucățelele solide rămân pe filtru.'),
    e('Decantarea: întâi lăsăm să se așeze, apoi...', null, 'turnăm încet lichidul', ['agităm tare', 'adăugăm sare'], 'După sedimentare, turnăm încet lichidul de deasupra, fără să clătinăm vasul.'),
    e('Ce poate separa un magnet dintr-un amestec?', null, 'oțelul', ['aluminiul', 'cuprul'], 'Magnetul atrage fierul, oțelul, nichelul și cobaltul. Aluminiul și cuprul nu sunt atrase.'),
    // de gândire
    e('Filtrăm apă sărată. Rămâne sarea pe hârtia de filtru?', null, 'nu, trece cu apa', ['da, toată', 'doar jumătate'], 'Sarea trece prin filtru împreună cu apa. O scoatem prin evaporare.'),
    e('Nisip, sare și apă: care este ordinea bună?', null, 'filtrare, apoi evaporare', ['evaporare, apoi filtrare', 'cernere, apoi magnet'], 'Întâi filtrăm: nisipul rămâne pe hârtie. Apoi evaporăm filtratul: sarea rămâne pe farfurie.'),
  ];
}
