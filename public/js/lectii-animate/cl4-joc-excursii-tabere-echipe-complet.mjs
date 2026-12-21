// Joc și mișcare, clasa a IV-a (varianta Completă): jocuri pentru excursii, drumeții și tabere – regulile grupului
// (zona stabilită, adultul aproape, colegul de drum, semnalul de adunare); jocul potrivit locului (pajiștea, poiana,
// terenul taberei; fără joacă lângă apă, drum sau pante abrupte); echipe stabile (nume, culoare, steag, strigătură,
// punctaj pe zile, fair-play între echipe); jocuri adaptate pentru afară: Ancorăm corabia la mal (o pătură pe iarbă),
// Naveta spațială (pietricele), Calculatoarele (cartonașe), vânătoarea de comori; echipamentul de drumeție (încălțări
// purtate dinainte, haine în straturi, pelerină, șapcă, apă) și materialele de joc ușoare; ofertele școlii și ale
// comunității (concursuri școlare, cros, ziua sportului, serbări sportive, cercuri, cluburi și centre de inițiere
// sportivă, activități turistice cu adulți); capcane (plecarea din grup, joaca lângă apă, uitarea apei, pantofii noi,
// rivalitatea dintre echipe, natura stricată); aplicăm: punctajul echipelor pe trei zile și orele de sport dintr-o
// lună (calcul). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-excursii-tabere-echipe-complet', baza: 'cl4-joc-excursii-tabere-echipe', titlu: 'Jocuri pentru excursii și tabere; echipamente; sportul în comunitate', icon: '⛺', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-excursii-tabere-echipe'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ex', '🥾', 'drumeții'], ['tb', '⛺', 'tabere'], ['com', '🏅', 'sport în comunitate']], 170, { m: 90 });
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
const ECHIP = [
  ob('i1', '👟', 'încălțări purtate dinainte', 100, 120, 64), ob('i2', '🧥', 'haine în straturi, pelerină', 250, 120, 64), ob('i3', '🧢', 'șapcă', 390, 120, 64), ob('i4', '💧', 'apă', 530, 120, 64),
  ob('m1', '🏐', 'minge moale', 100, 270, 54), ob('m2', '🪢', 'coardă', 250, 270, 54), ob('m3', '🧣', 'eșarfe colorate', 390, 270, 54), ob('m4', '📯', 'fluier', 530, 270, 54),
];
const CORABIA = [
  { k: 'mal', w: '┃', c: '#22c55e', m: 140, x: 150, y: 200, l: 'malul' },
  ob('ech', '🧑‍🤝‍🧑', '', 70, 200, 70),
  { k: 'fr', w: '〰〰〰〰〰', c: '#92400e', m: 26, x: 290, y: 200 },
  ob('cor', '⛵', 'corabia: o pătură cu rucsacuri ușoare', 460, 200, 80),
  { k: 'iarba', w: '🌿 🌿 🌿 🌿', m: 28, x: 460, y: 300 },
];
const COMORI = [
  ob('h', '🗺️', 'indiciul 1', 90, 280, 50), ob('i2', '🌲', 'indiciul 2', 240, 160, 50), ob('i3', '🪨', 'indiciul 3', 400, 260, 50), ob('c', '🎁', 'comoara', 550, 120, 60),
  { k: 'drum', w: '· · · · · · · · · · · · · ·', c: '#ffffff', m: 22, x: 312, y: 210 },
];
const COMUN = coloanaCuv([['c1', '🏃 crosul școlii, ziua sportului'], ['c2', '👨‍👩‍👧 serbări sportive cu familiile'], ['c3', '🏊 cercuri și cluburi sportive'], ['c4', '🤸 centre de inițiere sportivă'], ['c5', '🥾 drumeții organizate, cu adulți']], 70, { m: 21, bg: '#bfdbfe' }, 60);
const GRESELI = coloanaCuv([['x1', '❌ plec din grup fără să spun'], ['x2', '❌ mă joc lângă apă'], ['x3', '❌ uit apa și șapca'], ['x4', '❌ încălț pantofi noi'], ['x5', '❌ echipele devin dușmane'], ['x6', '❌ rup crengi pentru joc']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Jocurile nu se termină la ora de sport! Azi aflăm pe larg ce jucăm în excursii, drumeții și tabere, ce echipament ne trebuie și ce ocazii de sport găsim în școală și în localitatea noastră.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La vară merg în tabără. Dar acolo nu e sală de sport. Ce jucăm?' },
  { c: 'B', poza: 'arata', t: 'Afară e cea mai mare sală de sport! Doar că are alte reguli. Le aflăm acum, una câte una.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Regulile grupului: ne jucăm doar în zona stabilită de adulți. Un adult e mereu aproape. Fiecare are un coleg de drum și știe mereu unde e el. Iar la semnalul de adunare, de exemplu un fluier lung, venim imediat.', s: { obiecte: GRUP } },
  { c: 'B', q: { text: 'În tabără se aude semnalul de adunare. Ce faci?', var: ['vin imediat, cu colegul de drum', 'termin întâi jocul meu', 'mă ascund, ca să mai stau'], corect: 'vin imediat, cu colegul de drum', bine: 'Corect! Adulții numără copiii și știu că toți sunt bine.', rau: 'Semnalul de adunare e important: adulții trebuie să știe că toți sunt bine. Venim imediat, cu colegul de drum.' } },
  { c: 'B', poza: 'arata', t: 'Alegem locul potrivit pentru joc: o pajiște, o poiană sau terenul taberei, fără gropi și fără pietre mari. Nu ne jucăm lângă apă, lângă drum sau lângă pante abrupte.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'În tabără formăm echipe stabile, care rămân aceleași toate zilele. Fiecare echipă își alege un nume, o culoare, un steag și o strigătură. Punctele se adună zi de zi, iar la final premiem și echipa cea mai prietenoasă.', s: { obiecte: ECHIPE } },
  { c: 'B', q: { text: 'Ce înseamnă o echipă stabilă?', var: ['rămâne aceeași toate zilele', 'se schimbă la fiecare joc', 'are un singur jucător'], corect: 'rămâne aceeași toate zilele', bine: 'Corect! Colegii învață să lucreze bine împreună.', rau: 'Echipa stabilă nu se schimbă de la un joc la altul. Rămâne aceeași toată tabăra.' } },
  { c: 'B', poza: 'arata', t: 'Echipamentul de drumeție: încălțări închise și comode, purtate dinainte, haine în straturi, pe care le putem da jos sau îmbrăca, o pelerină de ploaie, o șapcă, apă și o gustare.', s: { obiecte: cu(ECHIP, ['i1', 'i2', 'i3', 'i4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Materialele de joc trebuie să fie ușoare și să încapă în rucsac: o minge moale, o coardă, eșarfe colorate pentru echipe și un fluier pentru semnale.', s: { obiecte: cu(ECHIP, ['m1', 'm2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Iar pelerina o pun deasupra în rucsac, ca s-o scot repede dacă începe ploaia!' },
  { c: 'B', q: { text: 'De ce ne îmbrăcăm în straturi la drumeție?', var: ['ca să dăm jos sau să punem o haină, după vreme', 'ca să fim mai grei', 'ca să arătăm mai bine'], corect: 'ca să dăm jos sau să punem o haină, după vreme', bine: 'Corect! Dimineața e răcoare, la prânz e cald, iar straturile ne ajută.', rau: 'Vremea se schimbă în timpul zilei. Cu haine în straturi, dăm jos sau punem o haină, după nevoie.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul joc între echipe stabile: Ancorăm corabia la mal, pe iarbă. Corabia e o pătură cu câteva rucsacuri ușoare pe ea. Echipa o trage cu o frânghie până trece de linia malului, fără să cadă încărcătura.', s: { obiecte: CORABIA } },
  { c: 'B', poza: 'arata', t: 'Naveta spațială și Calculatoarele le adaptăm și ele: în loc de cuburi folosim pietricele, în loc de tablă, cartonașe cu exerciții. Cercurile le desenăm cu un băț pe pământ sau le marcăm cu eșarfe.' },
  { c: 'B', q: { text: 'În tabără nu avem cuburi pentru Naveta spațială. Ce folosim?', var: ['pietricele', 'nimic, nu mai jucăm', 'crengi rupte din copaci'], corect: 'pietricele', bine: 'Corect! Adaptăm jocul cu ce găsim, fără să stricăm natura.', rau: 'Nu renunțăm și nu rupem crengi. Folosim pietricele, iar la final le punem la loc.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea joc: vânătoarea de comori. Profesorii ascund un obiect și pregătesc indicii. Echipa merge împreună de la un indiciu la altul, fără să se despartă, iar cine ajunge primul îi așteaptă pe ceilalți.', s: { obiecte: COMORI } },
  { c: 'B', poza: 'arata', t: 'Indiciile pot fi ghicitori sau mici exerciții: Mergi douăzeci de pași spre bradul cel mai înalt. Așa folosim și ce am învățat la matematică și la științe.', s: { obiecte: cu(COMORI, 'i2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și la final toate echipele sărbătoresc împreună, nu doar cea care a găsit comoara!' },
  { c: 'B', q: { text: 'Un coleg din echipă a obosit pe drum. Ce face echipa?', var: ['îl așteaptă și merge în ritmul lui', 'îl lasă în urmă', 'râde de el'], corect: 'îl așteaptă și merge în ritmul lui', bine: 'Bravo! Echipa ajunge împreună sau deloc.', rau: 'În natură nu lăsăm pe nimeni în urmă. Echipa îl așteaptă și merge în ritmul lui.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: plec din grup fără să spun nimănui, ca să văd ceva. Ne putem rătăci ușor. A doua: mă joc lângă apă, chiar dacă pare puțin adâncă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și dacă vremea se strică, dacă tună sau se apropie furtuna, oprim jocul și mergem imediat cu adulții la adăpost. Nu ne adăpostim sub un copac singuratic.' },
  { c: 'B', poza: 'arata', t: 'A treia: uit apa și șapca, iar la soare obosesc repede și mă doare capul. A patra: încalț pantofi noi, nepurtați, și după o oră am bășici.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vezi o floare frumoasă puțin mai departe de grup. Ce faci?', var: ['îi spun adultului și merg doar cu permisiunea lui', 'fug repede acolo, fără să spun', 'nu spun nimănui'], corect: 'îi spun adultului și merg doar cu permisiunea lui', bine: 'Corect! Adultul trebuie să știe mereu unde ești.', rau: 'Plecarea din grup fără să spunem e periculoasă. Îi spunem adultului și mergem doar cu permisiunea lui.' } },
  { c: 'B', poza: 'arata', t: 'A cincea: echipele stabile ajung să se vadă ca dușmani. Ne întrecem în joc, dar în afara jocului suntem toți colegi de tabără. A șasea: rupem crengi sau smulgem plante pentru joc. Natura nu e un material de joc.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta a pierdut la Ancorăm corabia. Ce faci seara, la foc?', var: ['stau cu toți colegii, ca prieteni', 'nu vorbesc cu echipa care a câștigat', 'le stric steagul'], corect: 'stau cu toți colegii, ca prieteni', bine: 'Bravo! Întrecerea rămâne în joc, prietenia rămâne pentru totdeauna.', rau: 'Supărarea și răzbunarea strică tabăra pentru toți. După joc, suntem din nou colegi și prieteni.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să socotim punctajul în tabără. Vulpițele au primit în prima zi douăsprezece puncte, în a doua cincisprezece, iar în a treia nouă puncte.', s: { obiecte: ECHIPE, creta: ['ziua 1: 12 puncte', 'ziua 2: 15 puncte', 'ziua 3: 9 puncte'], cretaY: 40 } },
  { c: 'B', q: { text: 'Câte puncte au Vulpițele în total?', rostit: 'Douăsprezece, cincisprezece și nouă puncte. Câte puncte au Vulpițele în total?', var: [36, 27, 33], corect: 36, bine: 'Corect! Doisprezece plus cincisprezece fac douăzeci și șapte, plus nouă fac treizeci și șase.', rau: 'Adunăm pe rând: doisprezece plus cincisprezece fac douăzeci și șapte, iar douăzeci și șapte plus nouă fac treizeci și șase.' } },
  { c: 'B', poza: 'arata', t: 'Acum, sportul în comunitate. Școala și localitatea oferă concursuri școlare, ca un cros sau o zi a sportului, serbări sportive cu familiile, cercuri și cluburi sportive, centre unde copiii încep un sport nou și drumeții organizate cu adulți.', s: { obiecte: COMUN, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli ce poți face, întreabă-ți profesorul, părinții sau citește afișele de la școală. Alege un sport care îți place, nu doar unul la care câștigi.', s: { obiecte: cu(COMUN, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ana merge la un cerc de atletism de 2 ori pe săptămână, câte o oră. Câte ore face în 4 săptămâni?', rostit: 'Ana merge la un cerc de atletism de două ori pe săptămână, câte o oră. Câte ore face în patru săptămâni?', var: [8, 6, 4], corect: 8, bine: 'Corect! Două ore pe săptămână, de patru ori, fac opt ore.', rau: 'Ana face două ore pe săptămână. În patru săptămâni: patru ori doi fac opt ore.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă înscriu la crosul școlii. Nu doar ca să câștig, ci ca să alerg alături de colegi!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne jucăm în excursii și tabere și unde ne mișcăm în comunitate.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Excursii, tabere, comunitate', randuri: ['Zona stabilită, adultul aproape, colegul de drum', 'Departe de apă, drum și pante abrupte', 'Echipe stabile: întrecere în joc, prietenie după', 'Încălțări purtate, haine în straturi, apă, șapcă', 'Adaptăm jocurile fără să stricăm natura', 'Concursuri, serbări, cluburi: participăm cu bucurie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În excursii și tabere ne jucăm în zona stabilită, cu un adult aproape și cu un coleg de drum, departe de apă și de drum. Echipele stabile rămân aceleași toată tabăra. Ne echipăm cu încălțări purtate, haine în straturi, apă și șapcă. În comunitate găsim concursuri, serbări și cluburi sportive.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În excursie ne jucăm...', null, 'în zona stabilită de adulți', ['unde vrem, singuri', 'lângă drum']),
    b('Într-o drumeție luăm încălțări...', null, 'purtate dinainte, comode', ['noi, nepurtate', 'de plajă']),
    b('🧣 Eșarfele colorate ne ajută să...', 'La ce ne ajută eșarfele colorate?', 'recunoaștem echipele', ['ne ascundem', 'alergăm mai repede']),
    // mediu
    e('Echipa stabilă din tabără...', null, 'rămâne aceeași toate zilele', ['se schimbă la fiecare joc', 'are un singur copil'], 'Echipa stabilă nu se schimbă de la un joc la altul.'),
    e('Nu ne jucăm...', null, 'lângă apă', ['pe pajiște', 'pe terenul taberei'], 'Lângă apă, drum sau pante abrupte nu ne jucăm.'),
    e('Pentru Naveta spațială în tabără, în loc de cuburi folosim...', null, 'pietricele', ['crengi rupte', 'flori smulse'], 'Adaptăm jocul fără să stricăm natura, iar la final punem pietricelele la loc.'),
    // de gândire
    e('Bufnițele: 14, 11 și 16 puncte în trei zile. Câte puncte au?', 'Bufnițele au avut paisprezece, unsprezece și șaisprezece puncte în trei zile. Câte puncte au în total?', 41, [31, 40], 'Paisprezece plus unsprezece fac douăzeci și cinci, plus șaisprezece fac patruzeci și unu.'),
    e('Un cros are 600 m, iar o tură de pistă are 200 m. Câte ture?', 'Un cros are șase sute de metri, iar o tură de pistă are două sute de metri. Câte ture sunt?', 3, [4, 2], 'Șase sute împărțit la două sute fac trei ture.'),
    e('Înot de 3 ori pe săptămână, câte o oră. Câte ore în 2 săptămâni?', 'Merg la înot de trei ori pe săptămână, câte o oră. Câte ore fac în două săptămâni?', 6, [5, 3], 'Trei ore pe săptămână, de două ori, fac șase ore.'),
  ];
}
