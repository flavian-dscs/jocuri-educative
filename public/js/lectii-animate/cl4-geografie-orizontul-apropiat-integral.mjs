// Geografie, clasa a IV-a (varianta Integrală): Orizontul apropiat — toată lecția de la școală, spusă concis.
// Ce știm deja: poziția față de noi (în față, în spate, la stânga, la dreapta), unitățile de lungime (metrul, kilometrul).
// Clasa și școala (încăperile școlii, orientarea în clasă); cartierul, satul, localitatea, adresa. Orientarea după repere
// (reperul bun nu se mută; descrierea unui traseu). Orientarea după punctele cardinale (cele patru puncte și cele
// intermediare; nordul sus pe plan; Soarele: est dimineața, sud la amiază, vest seara; umbra de la amiază arată nordul;
// busola). Distanțele (pași, metri, kilometri; pasul de copil ≈ jumătate de metru; timpul de mers; drumul pe străzi și
// linia dreaptă). Exersăm pe planul Văii Florilor (localitate inventată) și capcane; siguranța pe drum.
// Varianta De bază: cl4-geografie-orizontul-apropiat. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-orizontul-apropiat-integral', baza: 'cl4-geografie-orizontul-apropiat', titlu: 'Clasa, școala, cartierul, localitatea: orientare și distanțe', icon: '🏫', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-orizontul-apropiat'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Clasa și școala', 'Cartierul, satul, localitatea', 'Orientarea după repere', 'Orientarea după punctele cardinale', 'Distanțele', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 30, c: '#fde68a' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

const START = [ob('s1', '🌍', '', 312, 150, 130), et('s2', 'Orizontul apropiat', 312, 290, '#fde68a', 26)];
const POZITII = [ob('eu', '🧒', 'eu', 312, 180, 64), et('p1', 'în față', 312, 60, '#bbf7d0', 20), et('p2', 'în spate', 312, 305, '#bbf7d0', 20), et('p3', 'la stânga', 130, 180, '#bfdbfe', 20), et('p4', 'la dreapta', 494, 180, '#bfdbfe', 20)];
const UNIT = [et('u1', '1 km = 1 000 m', 312, 100, '#fde68a', 26), et('u2', '1 m = 100 cm', 312, 180, '#fffbea', 24), ALB('u3', 'metrul, centimetrul, kilometrul', 312, 270, 19)];

// cercurile orizontului apropiat, unul în altul
const CERCURI = { k: 'cercuri', img: svg(['#fde68a', '#bbf7d0', '#bfdbfe', '#fecaca'].map((c, i) => `<ellipse cx="300" cy="160" rx="${280 - i * 68}" ry="${150 - i * 36}" fill="${c}" stroke="#1f2937" stroke-width="2"/>`).join('') + ['localitatea', 'cartierul sau satul', 'școala', 'clasa'].map((t, i) => `<text x="300" y="${i === 3 ? 167 : 40 + i * 36}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1f2937">${t}</text>`).join(''), 600, 320), x: 312, y: 180, m: 560, h: 300 };
// clasa văzută de copil: tabla în față
const CLASA = [
  ob('tabla', '🟩', 'în față: tabla', 312, 60, 56), ob('eu', '🧒', 'eu', 312, 185, 60), ob('fer', '🪟', 'la stânga: fereastra', 120, 185, 50),
  ob('usa', '🚪', 'la dreapta: ușa', 504, 185, 50), ob('dul', '🗄️', 'în spate: dulapul', 312, 300, 50),
];
const SCOALA = [
  ob('c1', '🪑', 'sălile de clasă', 112, 100, 56), ob('c2', '📚', 'biblioteca', 312, 100, 56), ob('c3', '👩‍🏫', 'cancelaria', 512, 100, 56),
  ob('c4', '🏀', 'sala de sport', 112, 250, 56), ob('c5', '🩺', 'cabinetul medical', 312, 250, 56), ob('c6', '🌳', 'curtea școlii', 512, 250, 56),
];
const ORAS_SAT = [
  et('o0', 'CARTIERUL (la oraș)', 160, 40, '#bfdbfe', 20), ob('o1', '🏢', 'blocuri, străzi', 90, 140, 54), ob('o2', '🏪', 'magazine', 230, 140, 54), ob('o3', '🌳', 'parcuri, școli', 160, 265, 54),
  et('s0', 'SATUL', 464, 40, '#bbf7d0', 20), ob('s1', '🏡', 'case cu curți', 394, 140, 54), ob('s2', '🛤️', 'ulițe', 534, 140, 54), ob('s3', '🌽', 'grădini, câmpuri', 464, 265, 54),
];
const ADRESA = [et('a0', '✉️ Adresa', 312, 50, '#e0f2fe', 24), et('a1', 'Localitatea: Valea Florilor', 312, 115, '#ffffff', 20), et('a2', 'Strada Teilor, numărul 7', 312, 175, '#ffffff', 20), et('a3', 'la bloc: blocul, scara, apartamentul', 312, 235, '#ffffff', 19), et('a4', 'Județul: …', 312, 295, '#ffffff', 20)];
const REPERE = [
  ob('r1', '🌉', 'podul', 90, 110, 56), ob('r2', '🏛️', 'primăria', 240, 110, 56), ob('r3', '⛲', 'fântâna', 390, 110, 56), ob('r4', '🌳', 'stejarul bătrân', 540, 110, 56),
  ob('x1', '🚗', 'o mașină parcată', 160, 260, 50), ob('x2', '☁️', 'un nor', 312, 260, 50), ob('x3', '🐕', 'un câine', 464, 260, 50),
];
const TRASEU = [ob('t1', '🏠', 'casa', 70, 160, 58), sag('a1', 150, 160), ob('t2', '⛲', 'fântâna', 230, 160, 58), sag('a2', 310, 160), ob('t3', '🌉', 'podul', 390, 160, 58), sag('a3', 470, 160), ob('t4', '🏫', 'școala', 550, 160, 58), ALB('t5', 'pornesc de la … trec pe lângă … ajung la …', 312, 290, 18)];
const ROZA = [
  ob('bus', '🧭', '', 312, 175, 70),
  et('N', 'NORD', 312, 45, '#fecaca', 20), et('S', 'SUD', 312, 305, '#fde68a', 20), et('E', 'EST', 520, 175, '#fde68a', 20), et('V', 'VEST', 104, 175, '#fde68a', 20),
  et('NE', 'nord-est', 470, 85, '#ffffff', 16), et('NV', 'nord-vest', 154, 85, '#ffffff', 16), et('SE', 'sud-est', 470, 265, '#ffffff', 16), et('SV', 'sud-vest', 154, 265, '#ffffff', 16),
];
const SOARE = [ob('d1', '🌅', 'dimineața: la est', 112, 110, 60), ob('d2', '☀️', 'la amiază: la sud', 312, 110, 60), ob('d3', '🌇', 'seara: la vest', 512, 110, 60), et('d4', 'la amiază, umbra noastră arată spre nord', 312, 240, '#fde68a', 19), et('d5', '🧭 busola: acul arată mereu nordul', 312, 300, '#bfdbfe', 19)];
// Valea Florilor, în jurul școlii (nordul sus)
const VF = [
  ob('sc', '🏫', 'școala', 312, 175, 60), ob('pa', '🌳', 'parcul', 312, 55, 48), ob('pr', '🏛️', 'primăria', 312, 290, 48),
  ob('po', '🌉', 'podul', 500, 175, 48), ob('ma', '🏪', 'magazinul', 124, 175, 48), ob('casa', '🏠', 'casa Anei', 500, 290, 48),
  et('n', 'N ↑', 575, 40, '#bfdbfe', 20),
];
const UNITATI = [ob('u1', '👣', 'pasul', 110, 110, 60), ob('u2', '📏', 'metrul', 312, 110, 60), ob('u3', '🛣️', 'kilometrul', 514, 110, 60)];
const MERS = [ob('m1', '🚶', 'pe jos', 110, 120, 60), ob('m2', '🚲', 'cu bicicleta', 312, 120, 60), ob('m3', '🚌', 'cu autobuzul', 514, 120, 60), et('m4', 'aceeași distanță, timpi diferiți', 312, 270, '#fde68a', 20)];
// drumul pe străzi și linia dreaptă (desen 600 × 260)
const OCOL = { k: 'ocol', img: svg('<polyline points="60,210 60,60 540,60 540,210" fill="none" stroke="#fde68a" stroke-width="8" stroke-dasharray="14 9" stroke-linejoin="round"/><line x1="60" y1="210" x2="540" y2="210" stroke="#86efac" stroke-width="6"/><rect x="200" y="90" width="200" height="100" rx="10" fill="#94a3b8"/><text x="300" y="148" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1f2937">blocuri, curți</text>', 600, 260), x: 312, y: 160, m: 580, h: 250 };
const SIGURANTA = [et('g1', '🚸 traversez doar pe trecerea de pietoni', 312, 60, '#bbf7d0', 19), et('g2', '👀 mă asigur: stânga, dreapta, iar stânga', 312, 120, '#bbf7d0', 19), et('g3', '🏠 îmi știu adresa', 312, 180, '#bfdbfe', 19), et('g4', '📞 știu telefonul părinților', 312, 240, '#bfdbfe', 19), et('g5', '🙅 nu plec cu persoane necunoscute', 312, 300, '#fecaca', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi parcurgem toată lecția despre orizontul apropiat: clasa, școala, cartierul sau satul, localitatea, cum ne orientăm și cum apreciem distanțele.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Orizont? Adică linia aceea unde cerul pare că atinge pământul?' },
  { c: 'B', poza: 'bucuros', t: 'Aceea este linia orizontului. Locurile pe care le vedem și le străbatem în fiecare zi formează orizontul apropiat. Hai să le cercetăm ca un geograf!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja să spui unde se află ceva față de tine: în față, în spate, la stânga sau la dreapta. Mai spunem sus, jos, lângă, între.', s: { obiecte: POZITII } },
  { c: 'B', q: { text: 'Colegul stă în banca din fața ta. Unde ești tu față de el?', var: ['în spatele lui', 'în fața lui', 'la stânga lui'], corect: 'în spatele lui', bine: 'Corect! Dacă el e în fața ta, tu ești în spatele lui.', rau: 'Poziția se schimbă după cine privește. Dacă el e în fața ta, tu ești în spatele lui.' }, s: { obiecte: POZITII } },
  { c: 'B', poza: 'arata', t: 'La matematică ai învățat unitățile de lungime. Metrul are o sută de centimetri, iar kilometrul are o mie de metri. Le folosim azi pentru distanțe.', s: { obiecte: UNIT } },
  { c: 'B', q: { text: 'Câți metri are un kilometru?', var: ['1 000', '100', '10'], corect: '1 000', bine: 'Bravo! Un kilometru are o mie de metri.', rau: 'O sută de centimetri fac un metru, iar o mie de metri fac un kilometru.' }, s: { obiecte: UNIT } },

  // Clasa și școala
  { cap: 2, c: 'B', poza: 'arata', t: 'Orizontul apropiat seamănă cu niște cercuri, unul în altul. Clasa este în școală, școala este în cartier sau în sat, iar acestea sunt în localitate.', s: { obiecte: [CERCURI] } },
  { c: 'B', poza: 'arata', t: 'Clasa este încăperea în care învățăm. Are pereți, o ușă, ferestre, o tablă, o catedră, bănci și dulapuri. În clasă ne orientăm față de noi: în față e tabla, în spate dulapul, la stânga fereastra, la dreapta ușa.', s: { obiecte: CLASA } },
  { c: 'B', q: { text: 'Stai cu fața la tablă. Unde este ușa?', var: ['la dreapta ta', 'la stânga ta', 'în spatele tău'], corect: 'la dreapta ta', bine: 'Corect! Cu fața la tablă, ușa e la dreapta ta.', rau: 'Uită-te la desen: în stânga e fereastra, în spate dulapul. Ușa e la dreapta ta.' }, s: { obiecte: cu(CLASA, 'usa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Școala are mai multe săli de clasă, coridoare, o bibliotecă și o cancelarie, unde se adună profesorii. Adesea are o sală de sport, un cabinet medical și o curte.', s: { obiecte: SCOALA } },
  { c: 'B', q: { text: 'Cum se numește încăperea din școală unde se adună profesorii?', var: ['cancelaria', 'biblioteca', 'sala de sport'], corect: 'cancelaria', bine: 'Bravo! În cancelarie se adună profesorii, în pauze.', rau: 'La bibliotecă împrumutăm cărți, iar în sala de sport facem mișcare. Profesorii se adună în cancelarie.' }, s: { obiecte: cu(SCOALA, 'c3', { lumina: true }) } },

  // Cartierul, satul, localitatea
  { cap: 3, c: 'B', poza: 'arata', t: 'Școala se află într-un cartier sau într-un sat. Cartierul este o parte a unui oraș, cu străzi, blocuri sau case, magazine, parcuri și școli. Satul are ulițe, case cu curți, grădini și câmpuri în jur.', s: { obiecte: ORAS_SAT } },
  { c: 'B', poza: 'arata', t: 'Satul sau orașul în care locuim este localitatea noastră. Fiecare localitate are un nume. Un oraș are mai multe cartiere. Localitatea se află într-un județ.', s: { obiecte: [CERCURI] } },
  { c: 'B', poza: 'arata', t: 'Ca să ne găsească oricine casa, avem o adresă: localitatea, strada și numărul. La bloc se adaugă blocul, scara și apartamentul. Învață-ți adresa pe de rost!', s: { obiecte: ADRESA } },
  { c: 'B', q: { text: 'Care dintre acestea cuprinde cel mai mult loc?', var: ['localitatea', 'cartierul', 'școala'], corect: 'localitatea', bine: 'Corect! Localitatea cuprinde toate cartierele, cu școlile și casele lor.', rau: 'Școala e într-un cartier, iar cartierul e o parte a localității. Localitatea cuprinde cel mai mult loc.' }, s: { obiecte: [CERCURI] } },
  { c: 'B', q: { text: 'Ce NU face parte dintr-o adresă?', var: ['culoarea casei', 'numele străzii', 'numărul casei'], corect: 'culoarea casei', bine: 'Bravo! Casa se poate vopsi oricând, dar strada și numărul rămân.', rau: 'Adresa are localitatea, strada și numărul. Culoarea casei nu face parte din adresă.' }, s: { obiecte: ADRESA } },

  // Orientarea după repere
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să nu ne rătăcim, ne orientăm după repere. Un reper este un obiect ușor de recunoscut, care nu se mută din loc: un pod, o clădire, o fântână, un copac mare.', s: { obiecte: REPERE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci o mașină parcată nu e un reper bun. Mâine poate fi în altă parte!' },
  { c: 'B', q: { text: 'Care este un reper bun pentru drumul spre școală?', var: ['fântâna din colțul străzii', 'o mașină parcată', 'un câine din curte'], corect: 'fântâna din colțul străzii', bine: 'Corect! Fântâna stă mereu în același loc.', rau: 'Mașina pleacă, iar câinele aleargă. Un reper bun nu se mută: fântâna rămâne acolo.' }, s: { obiecte: cu(REPERE, ['x1', 'x2', 'x3'], { tai: true }) } },
  { c: 'B', poza: 'arata', t: 'Drumul de la un loc la altul se numește traseu. Îl descriem cu repere: pornesc de acasă, trec pe lângă fântână, apoi peste pod și ajung la școală.', s: { obiecte: TRASEU } },
  { c: 'B', q: { text: 'Pe traseul din desen, ce reper întâlnim imediat după fântână?', var: ['podul', 'școala', 'casa'], corect: 'podul', bine: 'Bravo! Casa, fântâna, podul, apoi școala.', rau: 'Urmărește săgețile: casa, fântâna, podul și, la sfârșit, școala. După fântână vine podul.' }, s: { obiecte: cu(TRASEU, 't3', { lumina: true }) } },

  // Orientarea după punctele cardinale
  { cap: 5, c: 'B', poza: 'arata', t: 'Reperele le cunoaște doar cine a mai fost pe acolo. Punctele cardinale le înțelege oricine. Sunt patru: nordul, sudul, estul și vestul. Între ele sunt punctele intermediare: nord-est, sud-est, sud-vest și nord-vest.', s: { obiecte: ROZA } },
  { c: 'B', poza: 'arata', t: 'Pe plan și pe hartă, nordul este sus, sudul jos, estul în dreapta și vestul în stânga. Iată Valea Florilor, o localitate inventată: parcul este la nord de școală, primăria la sud, podul la est și magazinul la vest.', s: { obiecte: VF } },
  { c: 'B', poza: 'arata', t: 'Afară aflăm punctele cardinale după Soare. Dimineața, Soarele e la est, la amiază e la sud, iar seara, la vest. La amiază, umbra noastră arată spre nord. Busola ne ajută oricând: acul ei arată mereu nordul.', s: { obiecte: SOARE } },
  { c: 'B', q: { text: 'Pe planul Văii Florilor, ce se află la vest de școală?', var: ['magazinul', 'podul', 'parcul'], corect: 'magazinul', bine: 'Corect! Vestul e în stânga: acolo este magazinul.', rau: 'Pe plan, nordul e sus, iar vestul e în stânga. În stânga școlii este magazinul.' }, s: { obiecte: VF } },
  { c: 'B', q: { text: 'La amiază, umbra ta arată spre:', var: ['nord', 'sud', 'est'], corect: 'nord', bine: 'Bravo! Soarele e la sud, așa că umbra cade spre nord.', rau: 'La amiază, Soarele e la sud. Umbra cade în partea opusă, adică spre nord.' }, s: { obiecte: cu(SOARE, 'd4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atenție! Stânga și dreapta se schimbă când ne întoarcem. Punctele cardinale nu se schimbă: nordul rămâne nord, oricum ne-am întoarce. De aceea, pe hărți folosim punctele cardinale.', s: { obiecte: CLASA } },
  { c: 'B', q: { text: 'Te întorci cu spatele la tablă. Unde este acum ușa?', var: ['la stânga ta', 'la dreapta ta', 'în fața ta'], corect: 'la stânga ta', bine: 'Corect! Când te întorci, stânga și dreapta își schimbă locul.', rau: 'Cu fața la tablă, ușa era la dreapta. Când te întorci, ea ajunge la stânga ta.' }, s: { obiecte: cu(CLASA, 'usa', { lumina: true }) } },

  // Distanțele
  { cap: 6, c: 'B', poza: 'arata', t: 'Distanța arată cât de departe este un loc de altul. Distanțele mici, ca lungimea clasei, le măsurăm în pași sau în metri. Distanțele mari, de exemplu până în localitatea vecină, le măsurăm în kilometri.', s: { obiecte: UNITATI, creta: ['pasul unui copil ≈ ½ m', '1 km = 1 000 m'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Pasul unui copil are cam jumătate de metru. Doi pași fac cam un metru. Un copil a numărat șaisprezece pași de la ușă la fereastră: clasa are cam opt metri.', s: { creta: ['2 pași ≈ 1 m', '16 pași ≈ 8 m'], cretaY: 220 } },
  { c: 'B', q: { text: 'Coridorul are 40 de pași de copil. Cam câți metri are?', rostit: 'Coridorul are patruzeci de pași de copil. Cam câți metri are?', var: [20, 40, 80], corect: 20, bine: 'Corect! Doi pași fac cam un metru, deci patruzeci de pași fac cam douăzeci de metri.', rau: 'Doi pași de copil fac cam un metru. Patruzeci de pași fac deci cam douăzeci de metri.' } },
  { c: 'B', poza: 'arata', t: 'Distanța o spunem și prin timpul de mers. Pe jos, un kilometru se parcurge în cam un sfert de oră. Timpul depinde însă de cum mergem: pe jos, cu bicicleta sau cu autobuzul.', s: { obiecte: MERS, creta: ['1 km pe jos ≈ 15 minute'], cretaY: 200 } },
  { c: 'B', q: { text: 'Doi copii locuiesc la fel de departe de școală. Unul merge pe jos, altul cu bicicleta. Cine ajunge primul?', var: ['cel cu bicicleta', 'cel care merge pe jos', 'ajung deodată'], corect: 'cel cu bicicleta', bine: 'Bravo! Distanța e aceeași, dar bicicleta merge mai repede.', rau: 'Drumul e la fel de lung pentru amândoi, dar bicicleta e mai rapidă decât pașii.' } },
  { c: 'B', poza: 'arata', t: 'Drumul pe străzi este, de obicei, mai lung decât linia dreaptă. Pe linia verde nu putem merge, pentru că sunt blocuri și curți în cale. Mergem pe drumul galben, pe străzi.', s: { obiecte: [OCOL, ob('a', '🏠', '', 75, 285, 40), ob('b', '🏫', '', 549, 285, 40)], creta: [] } },
  { c: 'B', q: { text: 'Matei merge 900 m până la școală, iar Ioana 400 m. Cine locuiește mai aproape?', rostit: 'Matei merge nouă sute de metri până la școală, iar Ioana patru sute de metri. Cine locuiește mai aproape?', var: ['Ioana', 'Matei'], corect: 'Ioana', bine: 'Corect! Patru sute de metri e mai puțin decât nouă sute.', rau: 'Mai aproape înseamnă o distanță mai mică. Patru sute de metri e mai puțin decât nouă sute: Ioana e mai aproape.' } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Exersăm pe planul Văii Florilor. Ana iese din casă, merge spre nord până la pod, apoi o ia spre vest și ajunge la școală.', s: { obiecte: cu(VF, ['casa', 'po', 'sc'], { lumina: true }) } },
  { c: 'B', q: { text: 'În ce direcție merge Ana de la pod până la școală?', var: ['spre vest', 'spre est', 'spre sud'], corect: 'spre vest', bine: 'Bravo! Școala e în stânga podului pe plan, adică la vest.', rau: 'Pe plan, vestul e în stânga. Școala e în stânga podului, deci Ana merge spre vest.' }, s: { obiecte: cu(VF, ['po', 'sc'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă număr eu pașii pe coridor, și tata la fel, ne iese același număr?' },
  { c: 'B', poza: 'arata', t: 'Nu! Aceasta e o capcană. Pasul unui adult este mai lung decât al unui copil, deci tata face mai puțini pași. Pentru măsurători exacte folosim metrul, care e la fel pentru toți.', s: { obiecte: [ob('k1', '🧒', 'pași mici: mai mulți', 200, 150, 80), ob('k2', '🧍', 'pași mari: mai puțini', 424, 150, 90)] } },
  { c: 'B', q: { text: 'Un kilometru pe jos durează cam 15 minute. Cam cât durează 2 km?', rostit: 'Un kilometru pe jos durează cam cincisprezece minute. Cam cât durează doi kilometri?', var: ['cam 30 de minute', 'cam 15 minute', 'cam 2 ore'], corect: 'cam 30 de minute', bine: 'Corect! Cincisprezece plus cincisprezece fac treizeci de minute.', rau: 'Doi kilometri înseamnă un kilometru și încă unul: cincisprezece minute plus cincisprezece, adică cam treizeci.' } },
  { c: 'B', poza: 'arata', t: 'Pe drumul spre școală avem grijă. Traversăm doar pe trecerea de pietoni, după ce ne asigurăm. Ne știm adresa și numărul de telefon al părinților și nu plecăm cu persoane necunoscute.', s: { obiecte: SIGURANTA } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la drumul tău, {nume}. Alege trei repere de pe el, spune în ce direcție mergi, cam cât de departe e școala și cât faci până acolo.', s: { obiecte: [ob('r1', '🏠', 'acasă', 80, 170, 54), sag('s1', 160, 170), ob('r2', '❓', 'reperul 1', 240, 170, 48), sag('s2', 312, 170), ob('r3', '❓', 'reperul 2', 384, 170, 48), sag('s3', 460, 170), ob('r4', '🏫', 'școala', 545, 170, 54)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu trec pe lângă primărie și pe lângă un tei bătrân, spre nord. Fac cam zece minute și mă opresc mereu la trecerea de pietoni!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre orizontul apropiat.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Orizontul apropiat: clasa, școala, cartierul sau satul, localitatea.', 'Adresa: localitatea, strada, numărul.', 'Reperul: un obiect ușor de recunoscut, care nu se mută.', 'Punctele cardinale: nord, sud, est, vest; pe plan, nordul e sus.', 'Soarele: dimineața la est, la amiază la sud, seara la vest.', 'Stânga și dreapta se schimbă când ne întoarcem; punctele cardinale, nu.', 'Distanțele: în pași, metri, kilometri sau în timp de mers.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['orizont apropiat: locurile pe care le vedem și le străbatem zilnic', 'localitate: satul sau orașul în care locuim', 'cartier: o parte a unui oraș', 'reper: obiect fix, ușor de recunoscut', 'traseu: drumul de la un loc la altul', 'distanță: cât de departe e un loc de altul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Orizontul apropiat cuprinde locurile pe care le vedem și le străbatem zilnic: clasa, școala, cartierul sau satul, localitatea.',
    'Localitatea este satul sau orașul în care locuim. Adresa: localitatea, strada, numărul (la bloc: blocul, scara, apartamentul).',
    'Ne orientăm după repere: obiecte ușor de recunoscut, care nu se mută (un pod, o clădire, o fântână, un copac mare).',
    'Punctele cardinale: nord, sud, est, vest; intermediare: nord-est, sud-est, sud-vest, nord-vest. Pe plan, nordul este sus.',
    'Soarele: dimineața la est, la amiază la sud, seara la vest. La amiază, umbra arată spre nord. Acul busolei arată nordul.',
    'Stânga și dreapta se schimbă când ne întoarcem; punctele cardinale rămân aceleași.',
    'Distanțele: în pași (pasul unui copil ≈ ½ m), metri, kilometri (1 km = 1 000 m) sau în timp de mers (1 km pe jos ≈ 15 minute).',
  ],
  cuvinte: [
    { cuvant: 'orizont apropiat', sens: 'locurile pe care le vedem și le străbatem zilnic' },
    { cuvant: 'localitate', sens: 'satul sau orașul în care locuim' },
    { cuvant: 'cartier', sens: 'o parte a unui oraș' },
    { cuvant: 'reper', sens: 'obiect fix, ușor de recunoscut, după care ne orientăm' },
    { cuvant: 'traseu', sens: 'drumul de la un loc la altul' },
    { cuvant: 'distanță', sens: 'cât de departe este un loc de altul' },
  ],
  intrebari: [
    { q: 'Ce cuprinde orizontul apropiat?', r: 'Clasa, școala, cartierul sau satul și localitatea: locurile pe care le vedem zilnic.' },
    { q: 'De ce o mașină parcată nu este un reper bun?', r: 'Pentru că se mută din loc; reperul bun rămâne mereu în același loc.' },
    { q: 'În ce unități măsurăm distanțele?', r: 'În pași, în metri, în kilometri sau în timp de mers.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Orizontul apropiat: clasa, școala, cartierul sau satul, localitatea. Reperele nu se mută. Pe plan, nordul e sus.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Satul sau orașul în care locuim se numește:', null, 'localitate', ['cartier', 'clasă'], 'Localitatea este satul sau orașul nostru.'),
    e('Care este cel mai mic „cerc” al orizontului apropiat?', null, 'clasa', ['școala', 'localitatea'], 'Clasa e în școală, școala e în localitate.'),
    e('Care este un reper bun?', null, 'un copac mare din parc', ['o bicicletă lăsată pe stradă', 'un nor'], 'Reperul bun stă mereu în același loc.'),
    e('Pe un plan, nordul este:', null, 'sus', ['jos', 'în stânga'], 'Pe plan și pe hartă, nordul este sus.'),
    // mediu
    e('Pe plan, estul este:', null, 'în dreapta', ['în stânga', 'jos'], 'Nordul e sus, sudul jos, estul în dreapta, vestul în stânga.'),
    e('Dimineața, Soarele se află spre:', null, 'est', ['vest', 'nord'], 'Soarele răsare la est și apune la vest.'),
    e('Ce arată mereu acul busolei?', null, 'nordul', ['sudul', 'școala'], 'Acul busolei arată mereu spre nord.'),
    e('Distanța până în localitatea vecină o măsurăm în:', null, 'kilometri', ['centimetri', 'pași'], 'Distanțele mari le măsurăm în kilometri.'),
    e('Ce face parte dintr-o adresă?', null, 'strada și numărul', ['culoarea gardului', 'numele câinelui'], 'Adresa: localitatea, strada și numărul.'),
    // de gândire
    e('Clasa are 20 de pași de copil. Cam câți metri are?', 'Clasa are douăzeci de pași de copil. Cam câți metri are?', 10, [20, 40], 'Doi pași de copil fac cam un metru.'),
    e('Te întorci cu spatele la ușă. Punctul cardinal nord:', null, 'rămâne același', ['se mută la sud', 'dispare'], 'Punctele cardinale nu se schimbă când ne întoarcem.'),
    e('De ce drumul pe străzi e mai lung decât linia dreaptă?', null, 'ocolim clădirile', ['străzile se mișcă', 'pașii se micșorează'], 'Clădirile și curțile ne obligă să ocolim.'),
    e('Tata și un copil numără pașii pe același coridor. Cine numără mai mulți pași?', null, 'copilul', ['tata', 'numără la fel'], 'Pasul copilului e mai scurt, deci face mai mulți pași.'),
    e('Distanța până la bunici: 3 km pe jos. Cam cât durează drumul?', 'Distanța până la bunici: trei kilometri pe jos. Cam cât durează drumul?', 'cam 45 de minute', ['cam 5 minute', 'cam 3 ore'], 'Un kilometru pe jos durează cam un sfert de oră; trei kilometri, de trei ori mai mult.'),
  ];
}
