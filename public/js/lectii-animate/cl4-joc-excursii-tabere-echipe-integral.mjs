// Joc și mișcare, clasa a IV-a (varianta Integrală): jocuri pentru excursii, drumeții și tabere; echipamente; sportul
// în comunitate — toată lecția, spusă concis. Ce știm deja: jocurile pe echipe de la ora de sport, fair-play-ul,
// activitățile extracurriculare (în afara orelor). Jocurile de mișcare din timpul liber și regulile grupului (zona
// stabilită, adultul aproape, colegul de drum, semnalul de adunare, vremea rea), locul potrivit (pajiștea, poiana,
// terenul taberei; nu lângă apă, drum sau pante abrupte). Echipele stabile (nume, culoare, steag, strigătură, punctaj pe
// zile, fair-play între echipe). Jocuri între echipe stabile, adaptate pentru afară: Ancorăm corabia la mal (o pătură pe
// iarbă), Naveta spațială (pietricele), Calculatoarele (cartonașe), Infanteriștii (doar numit), vânătoarea de comori.
// Echipamentul de drumeție și materialele de joc ușoare. Ofertele școlii și ale comunității (concursuri școlare, crosul,
// ziua sportului, serbări sportive, cercuri și cluburi, centre de inițiere sportivă, activități turistice cu adulți).
// Capcane; aplicăm: punctajul pe trei zile, orele de sport dintr-o lună (calcul). Varianta De bază:
// cl4-joc-excursii-tabere-echipe. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-excursii-tabere-echipe-integral', baza: 'cl4-joc-excursii-tabere-echipe', titlu: 'Jocuri pentru excursii și tabere; echipamente; sportul în comunitate', icon: '⛺', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-excursii-tabere-echipe'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Jocuri în excursii și tabere', 'Echipele stabile', 'Jocuri adaptate pentru afară', 'Echipamentul', 'Sportul în comunitate', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ex', '🥾', 'drumeții'], ['tb', '⛺', 'tabere'], ['com', '🏅', 'sport în comunitate']], 170, { m: 90, cls: 'ingust' });
const EXTRA = [
  et('o', '🏫 la ora de sport: în sală, în curte', 312, 100, '#bfdbfe', 22),
  et('x', '🌳 extracurricular: excursii, tabere, concursuri', 312, 200, '#bbf7d0', 22),
];
const GRUP = coloanaCuv([['g1', '📍 ne jucăm în zona stabilită'], ['g2', '🧑‍🏫 un adult e mereu aproape'], ['g3', '🤝 am un coleg de drum'], ['g4', '📯 la semnal, ne adunăm']], 80, { m: 23, bg: '#dcfce7' }, 66);
const LOCURI = [
  et('da', '✅ pajiștea, poiana, terenul taberei', 312, 110, '#bbf7d0', 22),
  et('nu', '❌ lângă apă, drum sau pante abrupte', 312, 220, '#fecaca', 22),
];
const ECHIPE = [
  ob('e1', '🦊', 'Vulpițele: steag portocaliu', 120, 150, 80),
  ob('e2', '🦉', 'Bufnițele: steag albastru', 312, 150, 80),
  ob('e3', '🐿️', 'Veverițele: steag verde', 504, 150, 80),
  et('p', 'punctele se adună zi de zi', 312, 300, '#fde68a', 22),
];
const CORABIA = [
  { k: 'mal', w: '┃', c: '#22c55e', m: 140, x: 150, y: 200, l: 'malul' },
  ob('ech', '🧑‍🤝‍🧑', '', 70, 200, 70),
  { k: 'fr', w: '〰〰〰〰〰', c: '#92400e', m: 26, x: 290, y: 200 },
  ob('cor', '⛵', 'corabia: o pătură cu rucsacuri ușoare', 460, 200, 80),
  { k: 'iarba', w: '🌿 🌿 🌿 🌿', m: 28, x: 460, y: 300 },
];
const ADAPTARE = coloanaCuv([['a1', '🚀 Naveta spațială: pietricele în loc de cuburi'], ['a2', '🧮 Calculatoarele: exerciții pe cartonașe'], ['a3', '⭕ cercurile: desenate cu un băț sau din eșarfe'], ['a4', '🗺️ Vânătoarea de comori: cu indicii']], 80, { m: 20, bg: '#bbf7d0' }, 66);
const COMORI = [
  ob('h', '🗺️', 'indiciul 1', 90, 280, 50), ob('i2', '🌲', 'indiciul 2', 240, 160, 50), ob('i3', '🪨', 'indiciul 3', 400, 260, 50), ob('c', '🎁', 'comoara', 550, 120, 60),
  { k: 'drum', w: '· · · · · · · · · · · · · ·', c: '#ffffff', m: 22, x: 312, y: 210 },
];
const ECHIP = [
  ob('i1', '👟', 'încălțări purtate dinainte', 100, 120, 64), ob('i2', '🧥', 'haine în straturi, pelerină', 250, 120, 64), ob('i3', '🧢', 'șapcă', 390, 120, 64), ob('i4', '💧', 'apă', 530, 120, 64),
  ob('m1', '🏐', 'minge moale', 100, 270, 54), ob('m2', '🪢', 'coardă', 250, 270, 54), ob('m3', '🧣', 'eșarfe colorate', 390, 270, 54), ob('m4', '📯', 'fluier', 530, 270, 54),
].map((o) => ({ ...o, cls: 'ingust' }));
const COMUN = coloanaCuv([['c1', '🏃 concursuri școlare: crosul, ziua sportului'], ['c2', '👨‍👩‍👧 serbări sportive cu familiile'], ['c3', '🏊 cercuri și cluburi sportive'], ['c4', '🤸 centre de inițiere sportivă'], ['c5', '🥾 activități turistice, cu adulți']], 70, { m: 20, bg: '#bfdbfe' }, 60);
const GRESELI = coloanaCuv([['x1', '❌ plec din grup fără să spun'], ['x2', '❌ mă joc lângă apă'], ['x3', '❌ uit apa și șapca'], ['x4', '❌ încalț pantofi noi'], ['x5', '❌ echipele devin dușmane'], ['x6', '❌ rup crengi pentru joc']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Jocurile nu se termină la ora de sport! Azi învățăm toată lecția despre jocurile din excursii, drumeții și tabere, despre echipamentul potrivit și despre ocaziile de sport din școală și din localitatea noastră.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La vară merg în tabără. Dar acolo nu e sală de sport. Ce jucăm?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Afară e cea mai mare sală de sport! Ne amintim: știm multe jocuri pe echipe de la ora de sport și știm regulile de fair-play. Acum le ducem în afara școlii.' },
  { c: 'B', poza: 'arata', t: 'Activitățile din afara orelor de curs se numesc activități extracurriculare: excursiile, drumețiile, taberele, concursurile, serbările. Și acolo ne mișcăm și ne jucăm.', s: { obiecte: EXTRA } },
  { c: 'B', q: { text: 'Care este o activitate extracurriculară?', var: ['o tabără organizată de școală', 'ora de matematică', 'tema pentru acasă'], corect: 'o tabără organizată de școală', bine: 'Corect! Tabăra are loc în afara orelor de curs.', rau: 'Orele și temele țin de programul școlii. Extracurriculare sunt activitățile din afara orelor: excursii, tabere, concursuri.' }, s: { obiecte: EXTRA } },

  // Jocuri în excursii și tabere
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de orice joc afară, regulile grupului. Ne jucăm doar în zona stabilită de adulți. Un adult e mereu aproape. Fiecare are un coleg de drum și știe mereu unde e el. La semnalul de adunare, de exemplu un fluier lung, venim imediat.', s: { obiecte: GRUP } },
  { c: 'B', poza: 'arata', t: 'Alegem locul potrivit: o pajiște, o poiană sau terenul taberei, fără gropi și fără pietre mari. Nu ne jucăm lângă apă, lângă drum sau lângă pante abrupte.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Dacă vremea se strică, dacă tună sau se apropie furtuna, oprim jocul și mergem imediat cu adulții la adăpost. Nu ne adăpostim sub un copac singuratic.' },
  { c: 'B', poza: 'arata', t: 'Pe drum, la popasuri, când ne odihnim, alegem jocuri liniștite, cu ghicitori sau cu mingea pasată în cerc. Jocurile cu multă alergare le lăsăm pentru terenul taberei.' },
  { c: 'B', q: { text: 'În tabără se aude semnalul de adunare. Ce faci?', var: ['vin imediat, cu colegul de drum', 'termin întâi jocul meu', 'mă ascund, ca să mai stau'], corect: 'vin imediat, cu colegul de drum', bine: 'Corect! Adulții numără copiii și știu că toți sunt bine.', rau: 'Semnalul de adunare e important: adulții trebuie să știe că toți sunt bine. Venim imediat, cu colegul de drum.' }, s: { obiecte: cu(GRUP, 'g4', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde NU ne jucăm într-o excursie?', rostit: 'Unde nu ne jucăm într-o excursie?', var: ['lângă un râu', 'pe o pajiște', 'pe terenul taberei'], corect: 'lângă un râu', bine: 'Corect! Lângă apă jocul devine periculos.', rau: 'Pajiștea și terenul taberei sunt locuri bune. Lângă apă, drum sau pante abrupte nu ne jucăm.' }, s: { obiecte: LOCURI } },

  // Echipele stabile
  { cap: 3, c: 'B', poza: 'arata', t: 'În tabără formăm echipe stabile, adică echipe care rămân aceleași toate zilele. Fiecare echipă își alege un nume, o culoare, un steag și o strigătură.', s: { obiecte: ECHIPE } },
  { c: 'B', poza: 'arata', t: 'Strigătura este un vers scurt, strigat de toată echipa la începutul jocului, de exemplu: Vulpițe iuți, mereu unite! Ea ne dă curaj și ne unește.', s: { obiecte: cu(ECHIPE, 'e1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Punctele se adună zi de zi, de la un joc la altul. Iar la final premiem nu doar echipa cu cele mai multe puncte, ci și echipa cea mai prietenoasă.', s: { obiecte: cu(ECHIPE, 'p', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce să rămânem mereu în aceeași echipă? La școală ne amestecăm la fiecare joc.' },
  { c: 'B', poza: 'arata', t: 'Pentru că într-o echipă stabilă colegii se cunosc mai bine, învață să se ajute și să lucreze împreună. Iar în afara jocului, toate echipele rămân prieteni.' },
  { c: 'B', q: { text: 'Ce înseamnă o echipă stabilă?', var: ['rămâne aceeași toate zilele', 'se schimbă la fiecare joc', 'are un singur jucător'], corect: 'rămâne aceeași toate zilele', bine: 'Corect! Colegii învață să lucreze bine împreună.', rau: 'Echipa stabilă nu se schimbă de la un joc la altul. Rămâne aceeași toată tabăra.' } },
  { c: 'B', q: { text: 'Ce își alege o echipă stabilă din tabără?', var: ['un nume, o culoare, un steag și o strigătură', 'doar un arbitru', 'un alt profesor'], corect: 'un nume, o culoare, un steag și o strigătură', bine: 'Bravo! Așa echipa se recunoaște ușor.', rau: 'Echipa stabilă are semnele ei: nume, culoare, steag și strigătură.' }, s: { obiecte: ECHIPE } },

  // Jocuri adaptate pentru afară
  { cap: 4, c: 'B', poza: 'arata', t: 'Echipele stabile joacă jocuri cunoscute, adaptate pentru afară. Primul: Ancorăm corabia la mal. Corabia e o pătură cu câteva rucsacuri ușoare pe ea. Echipa o trage cu o frânghie până trece de linia malului, fără să cadă încărcătura.', s: { obiecte: CORABIA } },
  { c: 'B', poza: 'arata', t: 'Naveta spațială o jucăm cu pietricele în loc de cuburi: primul astronaut le pune în cercuri, următorul le culege. Calculatoarele le jucăm cu exerciții scrise pe cartonașe. Cercurile le desenăm cu un băț pe pământ sau le facem din eșarfe.', s: { obiecte: ADAPTARE } },
  { c: 'B', poza: 'arata', t: 'Tot între echipe stabile se joacă și Infanteriștii, cu regulile pe care vi le arată profesorul. Iar la final, pietricelele și tot ce am folosit din natură le punem la loc.' },
  { c: 'B', q: { text: 'În tabără nu avem cuburi pentru Naveta spațială. Ce folosim?', var: ['pietricele', 'nimic, nu mai jucăm', 'crengi rupte din copaci'], corect: 'pietricele', bine: 'Corect! Adaptăm jocul cu ce găsim, fără să stricăm natura.', rau: 'Nu renunțăm și nu rupem crengi. Folosim pietricele, iar la final le punem la loc.' }, s: { obiecte: cu(ADAPTARE, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un joc iubit în tabere: vânătoarea de comori. Profesorii ascund un obiect și pregătesc indicii: ghicitori sau mici exerciții, de exemplu: Mergi douăzeci de pași spre bradul cel mai înalt. Echipa merge împreună de la un indiciu la altul.', s: { obiecte: COMORI } },
  { c: 'C', poza: 'bucuros', t: 'Și la final toate echipele sărbătoresc împreună, nu doar cea care a găsit comoara!' },
  { c: 'B', q: { text: 'Un coleg din echipă a obosit pe drum. Ce face echipa?', var: ['îl așteaptă și merge în ritmul lui', 'îl lasă în urmă', 'râde de el'], corect: 'îl așteaptă și merge în ritmul lui', bine: 'Bravo! Echipa ajunge împreună sau deloc.', rau: 'În natură nu lăsăm pe nimeni în urmă. Echipa îl așteaptă și merge în ritmul lui.' } },

  // Echipamentul
  { cap: 5, c: 'B', poza: 'arata', t: 'Echipamentul de drumeție: încălțări închise și comode, purtate dinainte, haine în straturi, pe care le putem da jos sau îmbrăca, o pelerină de ploaie, o șapcă, apă și o gustare în rucsac.', s: { obiecte: cu(ECHIP, ['i1', 'i2', 'i3', 'i4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Materialele de joc trebuie să fie ușoare și să încapă în rucsac: o minge moale, o coardă, eșarfe colorate pentru echipe și un fluier pentru semnale.', s: { obiecte: cu(ECHIP, ['m1', 'm2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Iar pelerina o pun deasupra în rucsac, ca s-o scot repede dacă începe ploaia!' },
  { c: 'B', q: { text: 'De ce ne îmbrăcăm în straturi la drumeție?', var: ['ca să dăm jos sau să punem o haină, după vreme', 'ca să fim mai grei', 'ca să arătăm mai bine'], corect: 'ca să dăm jos sau să punem o haină, după vreme', bine: 'Corect! Dimineața e răcoare, la prânz e cald, iar straturile ne ajută.', rau: 'Vremea se schimbă în timpul zilei. Cu haine în straturi, dăm jos sau punem o haină, după nevoie.' } },
  { c: 'B', q: { text: 'Ce încălțări luăm într-o drumeție?', var: ['închise și comode, purtate dinainte', 'sandale de plajă', 'pantofi noi, nepurtați'], corect: 'închise și comode, purtate dinainte', bine: 'Corect! Picioarele rămân protejate și fără bășici.', rau: 'Sandalele nu protejează piciorul, iar pantofii noi pot face bășici. Luăm încălțări închise, comode, deja purtate.' }, s: { obiecte: cu(ECHIP, 'i1', { lumina: true }) } },

  // Sportul în comunitate
  { cap: 6, c: 'B', poza: 'arata', t: 'Școala și localitatea ne oferă multe ocazii de mișcare. Concursuri școlare, ca un cros sau o zi a sportului. Serbări sportive cu familiile. Cercuri și cluburi sportive pentru copii.', s: { obiecte: cu(COMUN, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Există și centre de inițiere sportivă, unde copiii încep un sport nou: înot, gimnastică, atletism, jocuri cu mingea. Și activități turistice, ca drumețiile organizate cu adulți.', s: { obiecte: cu(COMUN, ['c4', 'c5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să afli ce poți face, întreabă-ți profesorul, părinții sau citește afișele de la școală. Alege un sport care îți place, nu doar unul la care câștigi.' },
  { c: 'B', q: { text: 'Ce este un centru de inițiere sportivă?', var: ['un loc unde copiii încep un sport nou', 'un magazin de mingi', 'o sală de spectacole'], corect: 'un loc unde copiii încep un sport nou', bine: 'Corect! A te iniția înseamnă a începe să înveți ceva.', rau: 'Inițiere înseamnă început. La un centru de inițiere sportivă, copiii încep să învețe un sport.' }, s: { obiecte: cu(COMUN, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce participăm la o serbare sportivă?', var: ['pentru mișcare, bucurie și prieteni', 'doar ca să câștigăm medalii', 'ca să lipsim de la ore'], corect: 'pentru mișcare, bucurie și prieteni', bine: 'Corect! Medalia e un bonus, bucuria e pentru toți.', rau: 'Nu doar câștigătorii se bucură. Participăm pentru mișcare, bucurie și prieteni.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: plec din grup fără să spun nimănui, ca să văd ceva. Ne putem rătăci ușor. A doua: mă joc lângă apă, chiar dacă pare puțin adâncă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: uit apa și șapca, iar la soare obosesc repede și mă doare capul. A patra: încalț pantofi noi, nepurtați, și după o oră am bășici.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: echipele stabile ajung să se vadă ca dușmani. Ne întrecem în joc, dar în afara lui suntem toți colegi. A șasea: rupem crengi sau smulgem plante pentru joc. Natura nu e un material de joc.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vezi o floare frumoasă puțin mai departe de grup. Ce faci?', var: ['îi spun adultului și merg doar cu permisiunea lui', 'fug repede acolo, fără să spun', 'nu spun nimănui'], corect: 'îi spun adultului și merg doar cu permisiunea lui', bine: 'Corect! Adultul trebuie să știe mereu unde ești.', rau: 'Plecarea din grup fără să spunem e periculoasă. Îi spunem adultului și mergem doar cu permisiunea lui.' } },
  { c: 'B', q: { text: 'Echipa ta a pierdut la Ancorăm corabia. Ce faci seara, la foc?', var: ['stau cu toți colegii, ca prieteni', 'nu vorbesc cu echipa care a câștigat', 'le stric steagul'], corect: 'stau cu toți colegii, ca prieteni', bine: 'Bravo! Întrecerea rămâne în joc, prietenia rămâne pentru totdeauna.', rau: 'Supărarea și răzbunarea strică tabăra pentru toți. După joc, suntem din nou colegi și prieteni.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Să socotim punctajul în tabără. Vulpițele au primit în prima zi douăsprezece puncte, în a doua cincisprezece, iar în a treia nouă puncte.', s: { obiecte: ECHIPE, creta: ['ziua 1: 12 puncte', 'ziua 2: 15 puncte', 'ziua 3: 9 puncte'], cretaY: 40 } },
  { c: 'B', q: { text: 'Câte puncte au Vulpițele în total?', rostit: 'Douăsprezece, cincisprezece și nouă puncte. Câte puncte au Vulpițele în total?', var: [36, 27, 33], corect: 36, bine: 'Corect! Doisprezece plus cincisprezece fac douăzeci și șapte, plus nouă fac treizeci și șase.', rau: 'Adunăm pe rând: doisprezece plus cincisprezece fac douăzeci și șapte, iar douăzeci și șapte plus nouă fac treizeci și șase.' } },
  { c: 'B', q: { text: 'Ana merge la un cerc de atletism de 2 ori pe săptămână, câte o oră. Câte ore face în 4 săptămâni?', rostit: 'Ana merge la un cerc de atletism de două ori pe săptămână, câte o oră. Câte ore face în patru săptămâni?', var: [8, 6, 4], corect: 8, bine: 'Corect! Două ore pe săptămână, de patru ori, fac opt ore.', rau: 'Ana face două ore pe săptămână. În patru săptămâni: patru ori doi fac opt ore.' }, s: { obiecte: COMUN, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă înscriu la crosul școlii. Nu doar ca să câștig, ci ca să alerg alături de colegi!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre jocurile din excursii și tabere și despre sportul în comunitate.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Extracurricular: în afara orelor (excursii, tabere, concursuri)', 'Zona stabilită, adultul aproape, colegul de drum, semnalul de adunare', 'Departe de apă, drum și pante abrupte; la furtună, la adăpost', 'Echipe stabile: nume, culoare, steag, strigătură, puncte zi de zi', 'Jocuri adaptate: Corabia, Naveta spațială, Calculatoarele', 'Încălțări purtate, haine în straturi, pelerină, șapcă, apă', 'Concursuri, serbări, cluburi, centre de inițiere sportivă'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['extracurricular: în afara orelor de curs', 'drumeție: plimbare lungă, pe jos, în natură', 'echipă stabilă: rămâne aceeași toate zilele', 'inițiere: începutul învățării unui sport', 'strigătură: versul scurt strigat de echipă'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Activitățile extracurriculare au loc în afara orelor: excursii, drumeții, tabere, concursuri, serbări.',
    'Regulile grupului: ne jucăm în zona stabilită, cu un adult aproape și cu un coleg de drum; la semnalul de adunare venim imediat.',
    'Nu ne jucăm lângă apă, lângă drum sau lângă pante abrupte. La furtună mergem cu adulții la adăpost, nu sub un copac singuratic.',
    'Echipele stabile rămân aceleași toată tabăra și au nume, culoare, steag și strigătură; punctele se adună zi de zi.',
    'Jocurile cunoscute se adaptează pentru afară (Ancorăm corabia la mal, Naveta spațială, Calculatoarele, vânătoarea de comori), fără să stricăm natura.',
    'Echipamentul: încălțări închise, purtate dinainte, haine în straturi, pelerină, șapcă, apă; materiale de joc ușoare: minge moale, coardă, eșarfe, fluier.',
    'În comunitate: concursuri școlare, serbări sportive, cercuri și cluburi, centre de inițiere sportivă, drumeții organizate cu adulți.',
  ],
  cuvinte: [
    { cuvant: 'extracurricular', sens: 'care are loc în afara orelor de curs' },
    { cuvant: 'drumeție', sens: 'plimbare lungă, pe jos, în natură' },
    { cuvant: 'echipă stabilă', sens: 'echipă care rămâne aceeași toate zilele' },
    { cuvant: 'inițiere', sens: 'începutul învățării unui lucru nou, de exemplu un sport' },
  ],
  intrebari: [
    { q: 'Care sunt regulile grupului într-o excursie?', r: 'Ne jucăm în zona stabilită, cu un adult aproape, avem un coleg de drum și venim imediat la semnalul de adunare.' },
    { q: 'Ce echipament luăm într-o drumeție?', r: 'Încălțări închise, purtate dinainte, haine în straturi, pelerină, șapcă, apă și o gustare.' },
    { q: 'Numește trei ocazii de sport din școală sau din comunitate.', r: 'De exemplu: crosul școlii, serbarea sportivă, un club sportiv sau un centru de inițiere sportivă.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În excursii și tabere ne jucăm în zona stabilită, cu un adult aproape și cu un coleg de drum, departe de apă și de drum. Echipele stabile rămân aceleași toată tabăra. Ne echipăm cu încălțări purtate, haine în straturi, apă și șapcă. În comunitate găsim concursuri, serbări și cluburi sportive.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('În excursie ne jucăm...', null, 'în zona stabilită de adulți', ['unde vrem, singuri', 'lângă drum']),
    e('Într-o drumeție luăm încălțări...', null, 'purtate dinainte, comode', ['noi, nepurtate', 'de plajă']),
    e('🧣 Eșarfele colorate ne ajută să...', 'La ce ne ajută eșarfele colorate?', 'recunoaștem echipele', ['ne ascundem', 'alergăm mai repede']),
    e('Într-o drumeție, în rucsac nu trebuie să lipsească...', null, 'apa', ['jucăriile grele', 'tableta']),
    // mediu
    e('Echipa stabilă din tabără...', null, 'rămâne aceeași toate zilele', ['se schimbă la fiecare joc', 'are un singur copil'], 'Echipa stabilă nu se schimbă de la un joc la altul.'),
    e('O activitate extracurriculară are loc...', null, 'în afara orelor de curs', ['doar la ora de matematică', 'doar noaptea'], 'Excursiile, taberele și concursurile sunt activități extracurriculare.'),
    e('Pentru Naveta spațială în tabără, în loc de cuburi folosim...', null, 'pietricele', ['crengi rupte', 'flori smulse'], 'Adaptăm jocul fără să stricăm natura, iar la final punem pietricelele la loc.'),
    e('Începe o furtună în timpul jocului. Ce facem?', null, 'mergem cu adulții la adăpost', ['ne ascundem sub un copac singuratic', 'continuăm jocul'], 'La furtună oprim jocul și mergem imediat cu adulții la adăpost.'),
    e('La un centru de inițiere sportivă, copiii...', null, 'încep să învețe un sport nou', ['cumpără echipament', 'privesc meciuri'], 'Inițierea înseamnă începutul învățării unui sport.'),
    // de gândire
    e('Bufnițele: 14, 11 și 16 puncte în trei zile. Câte puncte au?', 'Bufnițele au avut paisprezece, unsprezece și șaisprezece puncte în trei zile. Câte puncte au în total?', 41, [31, 40], 'Paisprezece plus unsprezece fac douăzeci și cinci, plus șaisprezece fac patruzeci și unu.'),
    e('Un cros are 600 m, iar o tură de pistă are 200 m. Câte ture?', 'Un cros are șase sute de metri, iar o tură de pistă are două sute de metri. Câte ture sunt?', 3, [4, 2], 'Șase sute împărțit la două sute fac trei ture.'),
    e('Înot de 3 ori pe săptămână, câte o oră. Câte ore în 2 săptămâni?', 'Merg la înot de trei ori pe săptămână, câte o oră. Câte ore fac în două săptămâni?', 6, [5, 3], 'Trei ore pe săptămână, de două ori, fac șase ore.'),
    e('Echipa ta a pierdut în tabără. Ce faci după joc?', null, 'rămân prieten cu toți colegii', ['nu mai vorbesc cu câștigătorii', 'le stric steagul'], 'Întrecerea rămâne în joc; după joc suntem toți colegi de tabără.'),
  ];
}
