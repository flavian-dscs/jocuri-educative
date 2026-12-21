// Educație civică, clasa a IV-a (varianta Integrală): Solidaritatea și lipsa de solidaritate — toată lecția de la școală,
// spusă concis. Ce știm deja: valorile morale și perechile lor; altruismul. Ce este solidaritatea: definiția (ne unim și
// ne sprijinim, mai ales la greu; problema unuia devine a tuturor), grupul solidar ca un zid, diferența față de un simplu
// ajutor, „Unirea face puterea”, povestea mănunchiului de nuiele. Cercurile solidarității: familie, clasă, vecini,
// comunitate (donații după o inundație sau un incendiu), între țări. Lipsa de solidaritate: nepăsarea (indiferența),
// egoismul, dezbinarea. Exersăm: sortăm fapte; capcane: solidaritatea nu acoperă o faptă rea, „sunt prea mic”, solidari
// și cu necunoscuții; aplicăm: cutia cu cărți. Întâmplare originală: „Piciorul în ghips”.
// Varianta De bază: cl4-civica-solidaritate. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-solidaritate-integral', baza: 'cl4-civica-solidaritate', titlu: 'Solidaritatea', icon: '🫂', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-solidaritate'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este solidaritatea', 'Unde suntem solidari', 'Lipsa de solidaritate', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim
const START = [ob('s1', '🫂', 'solidaritatea', 312, 130, 130), et('s2', 'Unul pentru toți și toți pentru unul!', 312, 290, '#fde68a', 22)];
const MIHNEA = [ob('m', '🧒', 'Mihnea', 140, 150, 100), ob('g', '🦵', 'piciorul în ghips', 312, 150, 80), ob('c', '🏠', 'trei săptămâni acasă', 484, 150, 80)];
const CLASA = [
  ob('m', '🧒', 'Mihnea', 312, 170, 90),
  ob('t', '📒', 'temele, zilnic', 110, 90, 60), ob('l', '📞', 'lecția, explicată', 514, 90, 60),
  ob('f', '💌', 'o felicitare', 110, 260, 60), ob('r', '🎒', 'ghiozdanul, dus', 514, 260, 60),
];

// Ce știm deja
const VALORI = [
  et('v0', 'VALORI MORALE și opusul lor', 312, 40, '#fffbea', 22),
  et('v1', 'binele ↔ răul', 312, 100, '#e5e7eb', 21), et('v2', 'altruismul ↔ egoismul', 312, 155, '#e5e7eb', 21),
  et('v3', 'cinstea ↔ necinstea', 312, 210, '#e5e7eb', 21), et('v4', 'respectul ↔ lipsa de respect', 312, 265, '#e5e7eb', 21),
  et('v5', 'SOLIDARITATEA ↔ lipsa de solidaritate', 312, 325, '#bbf7d0', 21),
];

// Ce este solidaritatea
const DEF = [
  et('d1', 'SOLIDARITATEA: ne unim și ne sprijinim,', 312, 60, '#bbf7d0', 21),
  et('d2', 'mai ales când cineva are greutăți.', 312, 115, '#bbf7d0', 21),
  et('d3', 'Problema unuia devine problema tuturor.', 312, 190, '#fffbea', 20),
  ob('d4', '🧑‍🤝‍🧑', '', 312, 280, 80),
];
const ZID = [ob('z1', '🧱', 'un grup solidar', 200, 140, 110), et('z2', 'solid = strâns unit', 440, 110, '#fde68a', 22), et('z3', 'o cărămidă se clatină,', 440, 180, '#fffbea', 18), et('z4', 'celelalte o țin', 440, 220, '#fffbea', 18)];
const AJUTOR = [et('a1', 'AJUTOR: un om, o dată', 312, 110, '#bfdbfe', 26), et('a2', 'SOLIDARITATE: un grup, cât e nevoie', 312, 220, '#bbf7d0', 24)];
const NUIELE = [ob('n1', '🥢', 'o nuia se rupe ușor', 160, 130, 90), ob('n2', '🪵', 'mănunchiul nu se rupe', 464, 130, 90), et('n3', 'Unirea face puterea.', 312, 290, '#fde68a', 26)];

// Unde suntem solidari
const CERCURI = [
  et('c1', '🏠 în familie', 312, 45, '#dcfce7', 22), et('c2', '🏫 în clasă', 312, 105, '#dcfce7', 22), et('c3', '🏘️ între vecini', 312, 165, '#dcfce7', 22),
  et('c4', '🏙️ în comunitate', 312, 225, '#dcfce7', 22), et('c5', '🌍 între țări', 312, 285, '#dcfce7', 22),
];
const VECINI = [ob('v1', '👵', 'bunica bolnavă', 110, 140, 76), ob('v2', '❄️', 'zăpada vecinei', 312, 140, 76), ob('v3', '🛒', 'cumpărături pentru un bolnav', 514, 140, 76), et('v4', 'Fapte mici: nimeni nu e lăsat singur.', 312, 290, '#bbf7d0', 20)];
const SAT = [ob('s1', '🏘️', 'un sat inundat', 110, 130, 90), ob('s2', '💧', 'apă de băut', 260, 130, 70), ob('s3', '🧥', 'haine', 390, 130, 70), ob('s4', '🧹', 'ajutor la curățenie', 524, 130, 76), et('s5', 'DONAȚIE: dar pentru cei în nevoie', 312, 290, '#fde68a', 20)];
const TARI = [ob('t1', '🌍', 'între țări', 160, 130, 100), ob('t2', '🚑', 'salvatori și medici', 464, 130, 90), et('t3', 'nu trebuie să-i cunoști: e de ajuns că au nevoie', 312, 290, '#bbf7d0', 17)];

// Lipsa de solidaritate
const DOUA = [
  et('ts', 'SOLIDARITATE', 160, 50, '#bbf7d0', 22), et('tl', 'LIPSĂ DE SOLIDARITATE', 464, 50, '#fecaca', 18),
  et('s1', 'ne unim', 160, 130, '#dcfce7', 19), et('s2', 'problema ta e și a mea', 160, 195, '#dcfce7', 19), et('s3', 'rămânem alături', 160, 260, '#dcfce7', 19),
  et('l1', 'fiecare pentru el', 464, 130, '#fee2e2', 19), et('l2', 'nu e problema mea', 464, 195, '#fee2e2', 19), et('l3', 'plec când e greu', 464, 260, '#fee2e2', 19),
];
const FETE = [ob('f1', '🤷', 'nepăsarea', 110, 120, 80), ob('f2', '🙋', 'egoismul', 312, 120, 80), ob('f3', '💔', 'dezbinarea', 514, 120, 80),
  et('f4', 'NEPĂSARE (indiferență): nu-mi pasă de necazul lui', 312, 260, '#fecaca', 17), et('f5', 'DEZBINARE: grupul se ceartă și se rupe', 312, 310, '#fecaca', 17)];

// Exersăm
const FAPTE = [
  et('f1', 'Ne împărțim partea colegului bolnav.', 312, 70, '#fffbea', 20),
  et('f2', 'Mă mut de lângă copilul de care râd toți.', 312, 145, '#fffbea', 20),
  et('f3', 'Strângem cărți pentru o școală dintr-un sat.', 312, 220, '#fffbea', 20),
  et('f4', 'Nu e echipa mea, nu mă privește.', 312, 295, '#fffbea', 20),
];
const FAPTE_REZ = FAPTE.map((o) => ({ ...o, bg: ['f1', 'f3'].includes(o.k) ? '#bbf7d0' : '#fecaca' }));

// Capcane și Aplicăm
const GEAM = (da) => [ob('g1', '🪟', 'geamul spart', 180, 150, 100), da ? et('g2', 'Venim cu tine să spui adevărul.', 430, 150, '#bbf7d0', 19) : et('g2', 'Spuneți că n-am fost eu!', 430, 150, '#fecaca', 20)];
const CARAMIZI = [ob('k1', '🧱', '', 110, 150, 70), ob('k2', '🧱', '', 210, 150, 70), ob('k3', '🧱', '', 312, 150, 70), ob('k4', '🧱', '', 414, 150, 70), ob('k5', '🧱', '', 514, 150, 70), et('k6', 'Fiecare faptă mică e o cărămidă în zid.', 312, 280, '#bbf7d0', 20)];
const CARTI = [
  et('p1', '1. Anunțăm colegii și părinții.', 312, 70, '#fffbea', 21), et('p2', '2. Strângem cărți în stare bună.', 312, 140, '#fffbea', 21),
  et('p3', '3. Le sortăm pe vârste.', 312, 210, '#fffbea', 21), et('p4', '4. Le ducem împreună cu un adult.', 312, 280, '#fffbea', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre solidaritate: ce este, unde o întâlnim, cum arată lipsa ei și cum putem fi solidari chiar și noi, copiii.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Mihnea și-a fracturat piciorul la schi. Medicul i-a pus piciorul în ghips și i-a spus să stea acasă trei săptămâni. Mihnea era trist: rămânea în urmă cu lecțiile și îi era dor de colegi.', s: { obiecte: MIHNEA } },
  { c: 'B', poza: 'arata', t: 'Colegii s-au sfătuit. În fiecare zi, cineva i-a dus temele. Seara, altcineva îi explica lecția la telefon. Toți au semnat o felicitare. Iar când s-a întors, Sorina i-a dus ghiozdanul pe scări.', s: { obiecte: CLASA } },
  { c: 'C', poza: 'gandeste', t: 'Nu l-a ajutat doar un prieten, ci toată clasa, zi de zi. Are un nume felul acesta de a fi?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Are, și îl aflăm imediat. Întâi, ce știi deja. Valorile morale sunt lucrurile bune după care ne purtăm: binele, altruismul, cinstea, respectul. Fiecare are un opus. Solidaritatea este și ea o valoare morală, iar opusul ei este lipsa de solidaritate.', s: { obiecte: VALORI } },
  { c: 'B', q: { text: 'Ce este solidaritatea?', var: ['o valoare morală', 'o materie de la școală', 'un joc cu mingea'], corect: 'o valoare morală', bine: 'Corect! Ca binele, cinstea sau respectul, solidaritatea este o valoare morală.', rau: 'Solidaritatea nu e o materie și nici un joc. Este o valoare morală, ca cinstea și respectul.' }, s: { obiecte: cu(VALORI, 'v5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ai învățat și despre altruism: să te gândești și la binele altuia, nu doar la al tău. Solidaritatea merge mai departe: nu ajută doar un om, ci un grup întreg se unește.', s: { obiecte: cu(VALORI, 'v2', { lumina: true }) } },

  // Ce este solidaritatea
  { cap: 2, c: 'B', poza: 'arata', t: 'Solidaritatea înseamnă că oamenii unui grup se unesc și se sprijină unii pe alții, mai ales când cineva trece prin greutăți. Problema lui Mihnea a devenit problema întregii clase.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Cuvântul seamănă cu solid. Un grup solidar e strâns unit, ca un zid din cărămizi bine lipite. Dacă o cărămidă se clatină, celelalte o țin. De aici vine și vorba: Unul pentru toți și toți pentru unul!', s: { obiecte: ZID } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îl ajut o singură dată pe un coleg, sunt solidar?' },
  { c: 'B', poza: 'arata', t: 'E un lucru bun, dar e un simplu ajutor. Un ajutor îl poate da un singur om, o singură dată. Solidaritatea înseamnă un grup care rămâne alături cât timp durează greutatea. Clasa lui Mihnea a fost lângă el toate cele trei săptămâni.', s: { obiecte: AJUTOR } },
  { c: 'B', poza: 'arata', t: 'O poveste veche spune așa: un tată le-a dat fiilor lui câte o nuia, iar ei le-au rupt ușor. Apoi le-a dat un mănunchi de nuiele legate strâns. Pe acesta nu l-a putut rupe niciunul. Proverbul spune: Unirea face puterea.', s: { obiecte: NUIELE } },
  { c: 'B', q: { text: 'Ce ne învață povestea cu mănunchiul de nuiele?', var: ['împreună suntem mai puternici', 'nuielele se rup ușor', 'e mai bine să fii singur'], corect: 'împreună suntem mai puternici', bine: 'Bravo! O nuia singură se rupe, mănunchiul nu. Unirea face puterea.', rau: 'Povestea nu e despre nuiele, ci despre oameni. Singuri suntem slabi, împreună suntem puternici.' }, s: { obiecte: NUIELE } },
  { c: 'B', q: { text: 'Prin ce se deosebește solidaritatea de un simplu ajutor?', var: ['grupul rămâne alături cât e nevoie', 'durează doar o zi', 'se face numai pentru prieteni'], corect: 'grupul rămâne alături cât e nevoie', bine: 'Corect! Un ajutor poate fi dat o dată. Solidaritatea durează cât greutatea.', rau: 'Solidaritatea nu se termină după o zi și nu e doar pentru prieteni. Grupul rămâne alături cât e nevoie.' }, s: { obiecte: AJUTOR } },

  // Unde suntem solidari
  { cap: 3, c: 'B', poza: 'arata', t: 'Solidaritatea are mai multe cercuri: în familie, în clasă, între vecini, în comunitate, adică printre oamenii unei localități, și chiar între țări.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'În familie: când bunica e bolnavă, fiecare face câte ceva pentru ea. Între vecini: iarna, cineva dă zăpada și din fața ușii vecinei bătrâne, sau îi aduce cumpărăturile unui vecin bolnav.', s: { obiecte: VECINI } },
  { c: 'B', q: { text: 'Vecinul de la etaj e bolnav și nu poate ieși din casă. Ce poate face familia ta?', var: ['îi aducem cumpărăturile', 'nu ne privește', 'facem gălăgie la ușa lui'], corect: 'îi aducem cumpărăturile', bine: 'Corect! Între vecini, solidaritatea înseamnă că nimeni nu rămâne singur la greu.', rau: 'Nepăsarea îl lasă singur. Familia ta îl poate ajuta cu cumpărăturile până se face bine.' }, s: { obiecte: cu(VECINI, 'v3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În comunitate: când un sat a fost inundat, oameni din multe locuri au trimis apă de băut, haine și alimente. Alții au venit să ajute la curățenie. Darurile pentru cei aflați în nevoie se numesc donații.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Și între țări: după un cutremur mare, țările își trimit unele altora salvatori, medici și ajutoare. Pentru solidaritate nu trebuie să-i cunoști pe oameni. E de ajuns că au nevoie.', s: { obiecte: TARI } },
  { c: 'B', q: { text: 'Școala strânge haine pentru o familie care și-a pierdut casa într-un incendiu. Ce aduci?', var: ['o haină curată, în stare bună', 'o haină ruptă și murdară', 'nimic, nu e problema mea'], corect: 'o haină curată, în stare bună', bine: 'Corect! Dăruim lucruri pe care le-am purta și noi. Așa arătăm respect celor pe care îi ajutăm.', rau: 'O haină ruptă nu ajută, iar nepăsarea înseamnă lipsă de solidaritate. Aduci o haină curată, în stare bună.' }, s: { obiecte: cu(SAT, 's5', { lumina: true }) } },
  { c: 'B', q: { text: 'După un cutremur, mai multe țări trimit salvatori. În ce cerc al solidarității suntem?', var: ['între țări', 'în familie', 'în clasă'], corect: 'între țări', bine: 'Corect! Solidaritatea poate uni țări întregi.', rau: 'Când țările își trimit ajutoare, e solidaritate între țări.' }, s: { obiecte: cu(CERCURI, 'c5', { lumina: true }) } },

  // Lipsa de solidaritate
  { cap: 4, c: 'B', poza: 'arata', t: 'Opusul este lipsa de solidaritate. Fiecare se gândește doar la el. Spune: Nu e problema mea. Sau pleacă exact când e mai greu.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Lipsa de solidaritate are mai multe fețe. Nepăsarea, numită și indiferență: nu-ți pasă de necazul altuia. Egoismul: te gândești doar la tine. Și dezbinarea: grupul se ceartă și se rupe în bucăți.', s: { obiecte: FETE } },
  { c: 'B', poza: 'arata', t: 'Doi colegi ai lui Mihnea au spus: Nu e prietenul nostru, nu ne privește. Nu i-au făcut niciun rău, dar nici nu i-au fost alături.', s: { obiecte: cu(DOUA, 'l2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar ei doar își vedeau de treaba lor. E chiar atât de rău?' },
  { c: 'B', poza: 'arata', t: 'Lipsa de solidaritate nu rănește direct, dar lasă un om singur cu necazul lui. Și azi e Mihnea la greu, mâine poate fi oricine. Într-un grup solidar, fiecare știe că nu va fi lăsat singur.', s: { obiecte: cu(FETE, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cineva spune: Nu e prietenul meu, nu mă privește. Ce arată?', var: ['lipsă de solidaritate', 'solidaritate', 'curaj'], corect: 'lipsă de solidaritate', bine: 'Corect. Nu face rău, dar îl lasă singur. Solidaritatea nu e doar pentru prieteni.', rau: 'Când spui că nu te privește, lași omul singur cu necazul lui. Asta e lipsă de solidaritate.' } },
  { c: 'B', q: { text: 'Ce înseamnă nepăsarea?', var: ['să nu-ți pese de necazul altuia', 'să ajuți fără să ți se ceară', 'să fii atent la ceilalți'], corect: 'să nu-ți pese de necazul altuia', bine: 'Bravo! Nepăsarea, sau indiferența, este o față a lipsei de solidaritate.', rau: 'Nepăsarea este opusul grijii: nu-ți pasă de necazul altuia.' }, s: { obiecte: cu(FETE, 'f4', { lumina: true }) } },

  // Exersăm împreună
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Care arată solidaritate și care arată lipsa ei?', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și a treia sunt solidaritate. A patra, sigur nu. Dar a doua? Dacă toți râd de un copil și mă mut și eu, nu-i fac nimic rău.' },
  { c: 'B', poza: 'arata', t: 'E firesc să-ți fie teamă. Totuși, a doua este lipsă de solidaritate: copilul rămâne și mai singur. Poți să rămâi lângă el sau să ceri ajutorul unui adult. Și nu mai ești singur dacă mai convingi un coleg.', s: { obiecte: FAPTE_REZ } },
  { c: 'B', q: { text: 'Echipa a rămas în urmă cu proiectul, pentru că un coleg a fost bolnav. Ce e solidar?', var: ['ne împărțim partea lui', 'îl dăm afară din echipă', 'ne facem doar partea noastră'], corect: 'ne împărțim partea lui', bine: 'Corect! Echipa solidară își împarte greutatea. Data viitoare, poate tu vei avea nevoie de ea.', rau: 'Dacă fiecare face doar partea lui, proiectul iese pe jumătate. Solidar este să împărțim partea colegului.' } },
  { c: 'B', q: { text: 'Toată clasa râde de Dora, care s-a împiedicat. Ce e solidar?', var: ['o ajut să se ridice', 'râd și eu', 'mă prefac că n-am văzut'], corect: 'o ajut să se ridice', bine: 'Bravo! Când tu nu râzi, și alții se opresc. Dora vede că nu e singură.', rau: 'Râsul o rănește, iar prefăcătoria o lasă singură. Solidar este s-o ajuți să se ridice.' } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că solidaritatea înseamnă să acoperi o faptă rea. Victor a spart geamul cu mingea și le cere colegilor să spună că n-a fost el. Asta nu e solidaritate.', s: { obiecte: GEAM(false) } },
  { c: 'B', poza: 'arata', t: 'Solidar este să-l sprijini să spună adevărul: Hai, venim cu tine la doamna învățătoare. Îl ajuți să repare greșeala, nu s-o ascundă. Solidaritatea se face pentru bine, nu pentru rău.', s: { obiecte: GEAM(true) } },
  { c: 'B', q: { text: 'Un prieten a stricat ceva și îți cere să minți pentru el. Ce e cu adevărat solidar?', var: ['îl ajut să spună adevărul', 'mint pentru el', 'spun că am fost eu'], corect: 'îl ajut să spună adevărul', bine: 'Corect! Solidaritatea adevărată îl ajută să repare, nu să ascundă.', rau: 'Minciuna nu-l ajută, doar mută greutatea mai încolo. Solidar este să stai lângă el când spune adevărul.' }, s: { obiecte: GEAM(true) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Sunt prea mic, nu contez. Ba contezi! O carte dăruită, o felicitare, un telefon dat unui coleg bolnav. Multe fapte mici, puse laolaltă, fac un ajutor mare.', s: { obiecte: CARAMIZI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că ești solidar doar cu prietenii. Oamenii din satul inundat nu ne sunt prieteni și poate nu-i vom cunoaște niciodată. Și totuși, îi sprijinim.', s: { obiecte: TARI } },
  { c: 'B', q: { text: 'De ce ajutăm oameni pe care nu-i cunoaștem?', var: ['pentru că trec prin greutăți', 'ca să ne laude cineva', 'pentru că primim bani'], corect: 'pentru că trec prin greutăți', bine: 'Corect! Solidaritatea nu cere să fim prieteni. E de ajuns că cineva are nevoie.', rau: 'Nu pentru laude și nici pentru bani. Îi sprijinim pentru că trec prin greutăți.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum, un proiect pentru clasa ta: cutia cu cărți. O școală dintr-un sat are o bibliotecă mică. Iată pașii.', s: { obiecte: CARTI } },
  { c: 'C', poza: 'bucuros', t: 'Eu am trei cărți de povești pe care le-am citit de multe ori. Le dau cu drag!' },
  { c: 'B', q: { text: 'Ce cărți punem în cutie?', var: ['cărți întregi și curate', 'cărți rupte și mâzgălite', 'manualele școlii'], corect: 'cărți întregi și curate', bine: 'Bravo! Dăruim cărți pe care le-am citi și noi cu plăcere.', rau: 'Cărțile rupte nu ajută, iar manualele sunt ale școlii. Dăruim cărți întregi și curate.' }, s: { obiecte: cu(CARTI, 'p2', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Și Mihnea? Când i s-a scos ghipsul, a adus o prăjitură pentru toată clasa. Iar luna următoare, el a fost primul care a dus temele unei colege răcite. Solidaritatea se dă mai departe.', s: { obiecte: [ob('m', '🧒', 'Mihnea', 220, 160, 100), ob('p', '🍰', 'pentru toți', 400, 160, 90)] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre solidaritate.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Solidaritatea este o valoare morală.', 'Ne unim și ne sprijinim, mai ales când cineva are greutăți.', 'Ajutorul: un om, o dată. Solidaritatea: un grup, cât e nevoie.', 'Unul pentru toți și toți pentru unul! Unirea face puterea.', 'Cercuri: familie, clasă, vecini, comunitate, țări.', 'Lipsa de solidaritate: nepăsare, egoism, dezbinare.', 'Solidaritatea e pentru bine: nu ascunde o faptă rea.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['solidaritate: ne unim și ne sprijinim la greu', 'nepăsare (indiferență): nu-ți pasă de necazul altuia', 'donație: dar pentru cei aflați în nevoie', 'comunitate: oamenii care trăiesc în același loc', 'dezbinare: grupul se ceartă și se rupe'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Solidaritatea este o valoare morală: oamenii unui grup se unesc și se sprijină unii pe alții, mai ales când cineva are greutăți.',
    'Într-un grup solidar, problema unuia devine problema tuturor: „Unul pentru toți și toți pentru unul!”',
    'Un ajutor poate fi dat de un om, o dată; solidaritatea înseamnă un grup care rămâne alături cât timp durează greutatea.',
    'Suntem solidari în familie, în clasă, între vecini, în comunitate și chiar între țări (de exemplu, după un cutremur sau o inundație).',
    'Lipsa de solidaritate: nepăsarea (indiferența), egoismul, dezbinarea, „nu e problema mea”.',
    'Solidaritatea se face pentru bine: nu acoperim o faptă rea și nu mergem cu grupul când greșește.',
    'Și copiii pot fi solidari: multe fapte mici, puse laolaltă, fac un ajutor mare.',
  ],
  cuvinte: [
    { cuvant: 'solidaritate', sens: 'ne unim și ne sprijinim unii pe alții, mai ales la greu' },
    { cuvant: 'nepăsare (indiferență)', sens: 'nu-ți pasă de necazul altuia' },
    { cuvant: 'donație', sens: 'dar oferit celor aflați în nevoie' },
    { cuvant: 'comunitate', sens: 'oamenii care trăiesc în același loc' },
    { cuvant: 'dezbinare', sens: 'când un grup se ceartă și se rupe' },
  ],
  intrebari: [
    { q: 'Ce este solidaritatea?', r: 'O valoare morală: ne unim și ne sprijinim unii pe alții, mai ales când cineva are greutăți.' },
    { q: 'Dă un exemplu de lipsă de solidaritate.', r: 'Cineva spune „nu e problema mea” și îl lasă singur pe cel aflat la greu.' },
    { q: 'Este solidaritate să minți ca să-l acoperi pe un prieten?', r: 'Nu. Solidar este să-l ajuți să spună adevărul și să repare greșeala.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Solidaritatea înseamnă să ne unim și să ne sprijinim, mai ales când cineva are greutăți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Solidaritatea înseamnă:', null, 'ne sprijinim unii pe alții', ['fiecare pentru el', 'câștigă cel mai puternic']),
    e('Continuă vorba: Unul pentru toți și...', null, 'toți pentru unul', ['fiecare pentru el', 'nimeni pentru nimeni'], 'Unul pentru toți și toți pentru unul!'),
    e('Care vorbă arată lipsă de solidaritate?', null, 'Nu e problema mea.', ['Hai să te ajutăm!', 'Suntem alături de tine.'], 'Cine spune „nu e problema mea” îl lasă pe celălalt singur.'),
    e('Continuă proverbul: Unirea face...', null, 'puterea', ['gălăgie', 'ceartă'], 'Unirea face puterea: împreună suntem mai tari.'),
    // mediu
    e('Un coleg stă acasă cu piciorul în ghips. Cum ești solidar?', null, 'îi duc temele', ['îl uit', 'râd de ghips'], 'Îl ajuți să nu rămână în urmă și să nu se simtă singur.'),
    e('Un dar pentru oamenii aflați în nevoie se numește:', null, 'donație', ['amendă', 'concurs'], 'După o inundație se strâng donații: haine, apă, alimente.'),
    e('Iarna, dai zăpada și din fața ușii vecinei bătrâne. Ce arăți?', null, 'solidaritate', ['nepăsare', 'competiție'], 'Între vecini, solidaritatea înseamnă că nimeni nu e lăsat singur.'),
    e('Când nu-ți pasă de necazul altuia, aceasta este:', null, 'nepăsare', ['solidaritate', 'politețe'], 'Nepăsarea, sau indiferența, este o față a lipsei de solidaritate.'),
    e('Ce dăruim când se strâng haine pentru cei în nevoie?', null, 'haine curate, în stare bună', ['haine rupte', 'nimic'], 'Dăruim lucruri pe care le-am purta și noi.'),
    e('După un cutremur, țări din lume trimit salvatori. Ce arată?', null, 'solidaritate între țări', ['competiție', 'lipsă de solidaritate'], 'Solidaritatea are mai multe cercuri, până la țări întregi.'),
    // de gândire
    e('Prin ce se deosebește solidaritatea de un simplu ajutor?', null, 'grupul rămâne alături cât e nevoie', ['e mai scurtă', 'se face pe bani'], 'Un ajutor poate fi dat o dată. Solidaritatea durează cât greutatea.'),
    e('Un coleg îți cere să minți ca să nu afle nimeni ce a stricat. E solidaritate?', null, 'nu, solidar e să-l ajut să spună adevărul', ['da, așa fac prietenii'], 'Solidaritatea se face pentru bine, nu ca să ascundem răul.'),
    e('Ești doar un copil. Contează ajutorul tău?', null, 'da, faptele mici se adună', ['nu, doar adulții contează', 'doar dacă dau mult'], 'Fiecare faptă mică e o cărămidă în zidul solidarității.'),
    e('O clasă se ceartă și se împarte în tabere care nu-și mai vorbesc. Cum se numește?', null, 'dezbinare', ['solidaritate', 'cooperare'], 'Dezbinarea este opusul unui grup strâns unit.'),
  ];
}
