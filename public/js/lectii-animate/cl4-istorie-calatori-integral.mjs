// Istorie, clasa a IV-a (varianta Integrală): Cunoașterea lumii prin călători — toată lecția de la școală, spusă concis.
// Ce știm deja: călător, explorator, expediție; de ce plecau oamenii la drum (negoț – mătase și mirodenii, Drumul
// Mătăsii, curiozitate, misiuni); busola, harta, jurnalul. Marco Polo (Veneția → China, 1271 – 1295, Kublai Han, bani
// de hârtie, cartea „Milionul”). Columb (Genova, regii Spaniei, 1492, Santa Maria, Pinta, Niña, 12 octombrie, America,
// „indieni”). Magellan (1519, cinci corăbii, strâmtoarea Magellan, Pacificul, Victoria, Elcano, 1522, primul ocol al
// Pământului). Călători din țara noastră: Nicolae Milescu Spătarul (China), Badea Cârțan (Roma, Columna lui Traian, cărți
// românești), Emil Racoviță (Antarctica, Belgica, biospeologia, institutul de la Cluj), Alexander Csoma de Kőrös (Tibet,
// dicționarul tibetan–englez). Secolul XX: Amundsen (Polul Sud, 1911), Everest (1953), Gagarin (1961), Luna (1969), primul
// român în spațiu (1981, fără nume: persoană în viață). Exersăm: axa timpului, secolul. Capcane: America nu era „nouă”
// pentru cei care trăiau acolo, Amerigo Vespucci, ocolul încheiat de marinarii lui Magellan, Antarctica nu e Polul Sud.
// Varianta De bază: cl4-istorie-calatori. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-calatori-integral', baza: 'cl4-istorie-calatori', titlu: 'Cunoașterea lumii prin călători', icon: '🧭', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-calatori'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Marco Polo', 'Columb și America', 'Magellan și ocolul Pământului', 'Călători din țara noastră', 'Exploratori ai secolului XX', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const SAGEATA = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#86efac' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '🧭', 'busola', 160, 150, 110), ob('s2', '🗺️', 'harta lumii', 464, 150, 110)];
const DE_CE = [ob('w1', '🧵', 'negoț: mătase', 112, 130, 80), ob('w2', '🌶️', 'mirodenii', 312, 130, 80), ob('w3', '🔎', 'curiozitate', 512, 130, 80), et('w4', 'au plecat ca să schimbe, să afle, să cunoască', 312, 290, '#fde68a', 18)];
const CUVINTE = [
  et('cw1', 'CĂLĂTOR: pleacă la drum spre locuri îndepărtate', 312, 80, '#ffffff', 18),
  et('cw2', 'EXPLORATOR: cercetează locuri necunoscute', 312, 160, '#ffffff', 18),
  et('cw3', 'EXPEDIȚIE: călătorie pregătită, cu un scop', 312, 240, '#bbf7d0', 18),
];
const DRUM = [ob('dr1', '🏯', 'China: mătase', 112, 130, 80), ob('dr2', '🐫', 'Drumul Mătăsii', 312, 130, 80), ob('dr3', '🌶️', 'India: piper, scorțișoară', 512, 130, 80), et('dr4', 'mărfuri rare și foarte scumpe în Europa', 312, 290, '#fffbea', 19)];
const UNELTE = [ob('u1', '🧭', 'busola: arată nordul', 112, 130, 80), ob('u2', '🗺️', 'harta', 312, 130, 80), ob('u3', '📔', 'jurnalul', 512, 130, 80), et('u4', 'ce îi ajuta pe călători', 312, 290, '#bbf7d0', 20)];

// Marco Polo
const POLO = [ob('p1', '🏙️', 'Veneția', 100, 130, 80), SAGEATA('p2', 220, 130), ob('p3', '🏜️', 'deșerturi și munți', 330, 130, 80), SAGEATA('p4', 440, 130), ob('p5', '🏯', 'China', 540, 130, 80), et('p6', 'Marco Polo: plecat în 1271, întors în 1295', 312, 290, '#fde68a', 19)];
const MINUNI = [ob('m1', '💴', 'bani de hârtie', 90, 130, 66), ob('m2', '🐎', 'poștă cu cai de schimb', 240, 130, 66), ob('m3', '🪨', 'pietre negre care ard', 390, 130, 66), ob('m4', '🏙️', 'orașe uriașe', 540, 130, 66), et('m5', 'la curtea lui Kublai Han', 312, 290, '#fffbea', 20)];
const CARTEA = [ob('c1', '📖', '„Milionul”', 160, 140, 100), ob('c2', '🌏', 'Asia, pentru europeni', 464, 140, 100), et('c3', 'după 24 de ani, înapoi la Veneția', 312, 300, '#fde68a', 19)];

// Columb
const COLUMB = [ob('c1', '⛵', 'Santa Maria', 112, 130, 80), ob('c2', '⛵', 'Pinta', 312, 130, 80), ob('c3', '⛵', 'Niña', 512, 130, 80), et('c4', 'august 1492: din Spania spre vest, peste Atlantic', 312, 290, '#fde68a', 18)];
const USCAT = [ob('c5', '🏝️', 'insule din America', 160, 140, 100), ob('c6', '🇮🇳', 'India? Nu!', 464, 140, 90), et('c7', '12 octombrie 1492: „Pământ!”', 312, 300, '#bbf7d0', 20)];

// Magellan
const MAGELLAN = [ob('g1', '🇪🇸', 'Spania, 1519', 112, 130, 80), ob('g2', '🌊', 'strâmtoarea Magellan', 312, 130, 80), ob('g3', '🌏', 'Oceanul Pacific', 512, 130, 80), et('g4', 'cinci corăbii pornite spre vest', 312, 290, '#fde68a', 20)];
const VICTORIA = [ob('v1', '⛵', 'corabia Victoria', 160, 130, 90), ob('v2', '🌍', 'în jurul Pământului', 464, 130, 100), et('v3', '1522: primul ocol al Pământului', 312, 290, '#bbf7d0', 20)];

// Călători din țara noastră
const MILESCU = [ob('n1', '📜', 'Nicolae Milescu Spătarul', 112, 130, 80), ob('n2', '❄️', 'prin Siberia', 312, 130, 80), ob('n3', '🏯', 'până în China', 512, 130, 80), et('n4', 'SPĂTAR: mare dregător la curtea domnului', 312, 290, '#fde68a', 19)];
const CARTAN = [ob('b1', '🐑', 'Badea Cârțan', 112, 130, 80), ob('b2', '🏛️', 'Columna lui Traian, Roma', 312, 130, 80), ob('b3', '📚', 'cărți românești', 512, 130, 80), et('b4', 'pe jos, din Țara Făgărașului până la Roma', 312, 290, '#fde68a', 18)];
const RACOVITA = [ob('r1', '🔬', 'Emil Racoviță', 112, 130, 80), ob('r2', '🐧', 'Antarctica, nava Belgica', 312, 130, 80), ob('r3', '🦇', 'viața din peșteri', 512, 130, 80), et('r4', 'primul român ajuns în Antarctica', 312, 270, '#bfdbfe', 20), et('r5', 'Cluj: primul institut de speologie din lume', 312, 320, '#fffbea', 17)];
const CSOMA = [ob('k1', '🎒', 'Csoma de Kőrös', 160, 130, 90), ob('k2', '🏔️', 'Tibet', 464, 130, 90), et('k3', 'primul dicționar tibetan–englez', 312, 290, '#fde68a', 20)];

// Secolul XX
const POL_EV = [ob('x1', '🧊', 'Polul Sud: Amundsen, 1911', 160, 130, 90), ob('x2', '🏔️', 'Everest, 1953', 464, 130, 90), et('x3', 'exploratori ai secolului al XX-lea', 312, 290, '#bfdbfe', 20)];
const SPATIU = [ob('y1', '🚀', 'primul om în spațiu, 1961', 112, 130, 80), ob('y2', '🌕', 'primii oameni pe Lună, 1969', 312, 130, 80), ob('y3', '🛰️', 'primul român în spațiu, 1981', 512, 130, 80), et('y4', 'explorarea a trecut dincolo de Pământ', 312, 290, '#bfdbfe', 19)];

// Exersăm: axa 1200 – 2000, pas de un secol
const X1 = 40, P1 = 72, x1 = (an) => Math.round(X1 + ((an - 1200) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['1200', '1300', '1400', '1500', '1600', '1700', '1800', '1900', '2000'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const POL = (l = false) => pe('polo', '🏯', '1271', x1(1271), l), COL = (l = false) => pe('col', '🏝️', '1492', x1(1492) - 8, l), MAG = (l = false) => pe('mag', '🌍', '1519', x1(1519) + 10, l, 150), RAC = (l = false) => pe('rac', '🐧', '1897', x1(1897), l);
const LEG = [et('l1', '1271: pleacă Marco Polo', 312, 36, '#fffbea', 16), et('l2', '1492: Columb pornește peste Atlantic', 312, 72, '#fffbea', 16), et('l3', '1519: pornesc corăbiile lui Magellan', 312, 108, '#fffbea', 16), et('l4', '1897: Racoviță pleacă spre Antarctica', 312, 144, '#fffbea', 16)];

// Capcane
const AMERICA = [ob('a1', '🏕️', 'popoare care trăiau deja acolo', 160, 130, 90), ob('a2', '🗺️', 'Amerigo Vespucci', 464, 130, 90), et('a3', 'America: „Lumea Nouă” doar pentru europeni', 312, 290, '#fecaca', 18)];
const POLI = [ob('o1', '🐧', 'Antarctica: un continent', 160, 130, 90), ob('o2', '📍', 'Polul Sud: un punct', 464, 130, 90), et('o3', 'la Polul Sud a ajuns primul Amundsen, 1911', 312, 290, '#bfdbfe', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre marii călători. Datorită lor, harta lumii a devenit tot mai mare și mai bogată.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce porneau oamenii în drumuri atât de lungi și de grele?' },
  { c: 'B', poza: 'arata', t: 'Din mai multe motive. Negustorii voiau mătase și mirodenii, aduse de foarte departe. Unii erau trimiși de conducătorii lor. Alții erau pur și simplu curioși și voiau să afle lucruri noi despre lume.', s: { obiecte: DE_CE } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Câteva cuvinte ale lecției. Călătorul pleacă la drum spre locuri îndepărtate. Exploratorul pornește să cerceteze locuri necunoscute. Expediția este o călătorie pregătită cu grijă, cu un scop.', s: { obiecte: CUVINTE } },
  { c: 'B', poza: 'arata', t: 'Mătasea venea din China, pe un drum lung de caravane, numit Drumul Mătăsii. Mirodeniile, ca piperul și scorțișoara, veneau din India și din insulele Asiei. În Europa erau rare și foarte scumpe.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Pe drum, călătorii foloseau busola, care arată mereu nordul, și hărțile vremii. Mulți țineau un jurnal, în care notau ce vedeau. Așa au ajuns poveștile lor până la noi.', s: { obiecte: UNELTE } },
  { c: 'B', q: { text: 'Ce instrument îi arăta călătorului unde este nordul?', var: ['busola', 'clepsidra', 'lupa'], corect: 'busola', bine: 'Corect! Acul busolei arată mereu spre nord, chiar și pe mare, departe de țărm.', rau: 'Clepsidra măsoară timpul, iar lupa mărește lucrurile. Nordul îl arată busola.' }, s: { obiecte: cu(UNELTE, 'u1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce erau mirodeniile?', var: ['condimente ca piperul și scorțișoara', 'stofe de mătase', 'corăbii mici'], corect: 'condimente ca piperul și scorțișoara', bine: 'Bravo! Mirodeniile erau condimente aduse din Asia.', rau: 'Mătasea era o stofă. Mirodeniile erau condimente, ca piperul și scorțișoara.' }, s: { obiecte: cu(DRUM, 'dr3', { lumina: true }) } },

  // Marco Polo
  { cap: 2, c: 'B', poza: 'arata', t: 'Marco Polo era un tânăr dintr-o familie de negustori din Veneția, în Italia. În o mie două sute șaptezeci și unu a plecat cu tatăl și cu unchiul său spre China, prin deșerturi și peste munți înalți.', s: { obiecte: POLO } },
  { c: 'B', poza: 'arata', t: 'A trăit mulți ani la curtea lui Kublai Han, conducătorul Chinei, care l-a trimis în multe locuri ale împărăției. A văzut bani de hârtie, o poștă cu cai de schimb, pietre negre care ardeau, adică cărbune, și orașe uriașe.', s: { obiecte: MINUNI } },
  { c: 'B', poza: 'arata', t: 'S-a întors la Veneția abia în o mie două sute nouăzeci și cinci, după douăzeci și patru de ani. Mai târziu și-a povestit călătoria unui scriitor, iar cartea s-a numit Milionul. Multă vreme, europenii au cunoscut Asia din această carte.', s: { obiecte: CARTEA } },
  { c: 'B', q: { text: 'Ce lucru nemaivăzut în Europa a întâlnit Marco Polo în China?', var: ['bani de hârtie', 'trenuri', 'telefoane'], corect: 'bani de hârtie', bine: 'Bravo! În Europa se plătea atunci cu monede, așa că banii de hârtie i s-au părut o minune.', rau: 'Trenurile și telefoanele au apărut după multe sute de ani. Marco Polo a văzut în China bani de hârtie.' }, s: { obiecte: cu(MINUNI, 'm1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește cartea cu poveștile lui Marco Polo?', var: ['Milionul', 'Amintiri din copilărie', 'Jurnalul Belgicăi'], corect: 'Milionul', bine: 'Corect! Din Milionul, europenii au aflat despre China.', rau: 'Amintiri din copilărie este a lui Ion Creangă. Poveștile lui Marco Polo sunt în cartea numită Milionul.' }, s: { obiecte: cu(CARTEA, 'c1', { lumina: true }) } },

  // Columb și America
  { cap: 3, c: 'B', poza: 'arata', t: 'Cristofor Columb, un marinar născut la Genova, în Italia, știa că Pământul este rotund. Credea că, navigând spre vest, va ajunge mai repede în India. Regii Spaniei i-au dat trei corăbii: Santa Maria, Pinta și Niña.', s: { obiecte: COLUMB } },
  { c: 'B', poza: 'arata', t: 'Au pornit în august o mie patru sute nouăzeci și doi, peste Oceanul Atlantic. Pe doisprezece octombrie, după mai bine de două luni, un marinar a strigat: Pământ! Ajunseseră pe insulele unui continent necunoscut europenilor: America.', s: { obiecte: USCAT } },
  { c: 'C', poza: 'gandeste', t: 'Și Columb știa că a ajuns pe alt continent?' },
  { c: 'B', poza: 'arata', t: 'Nu! A mai făcut încă trei călătorii, dar a crezut toată viața că ajunsese în Asia, lângă India. De aceea, locuitorii de acolo au fost numiți de europeni indieni.', s: { obiecte: cu(USCAT, 'c6', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte corăbii a avut Columb în prima călătorie?', var: [3, 5, 1], corect: 3, bine: 'Corect! Santa Maria, Pinta și Niña.', rau: 'Cinci corăbii a avut Magellan. Columb a avut trei: Santa Maria, Pinta și Niña.' }, s: { obiecte: COLUMB } },
  { c: 'B', q: { text: 'Unde credea Columb că a ajuns?', var: ['în India, în Asia', 'în Africa', 'la Polul Sud'], corect: 'în India, în Asia', bine: 'Bravo! De aceea, oamenii de acolo au fost numiți indieni.', rau: 'Columb plecase spre India și a crezut toată viața că acolo ajunsese.' }, s: { obiecte: USCAT } },

  // Magellan și ocolul Pământului
  { cap: 4, c: 'B', poza: 'arata', t: 'Ferdinand Magellan, un navigator portughez în slujba Spaniei, a pornit în o mie cinci sute nouăsprezece cu cinci corăbii, spre vest. A găsit o trecere îngustă pe la sudul Americii, numită azi strâmtoarea Magellan, și a intrat într-un ocean uriaș. L-a numit Pacific, adică liniștit.', s: { obiecte: MAGELLAN } },
  { c: 'B', poza: 'arata', t: 'Drumul a durat trei ani, cu furtuni, foame și boli. Magellan nu a mai ajuns acasă. Din cele cinci corăbii, doar Victoria s-a întors în Spania, în o mie cinci sute douăzeci și doi, condusă de Juan Sebastián Elcano.', s: { obiecte: VICTORIA } },
  { c: 'B', poza: 'arata', t: 'Marinarii plecaseră spre vest și se întorseseră acasă din est: făcuseră primul ocol al Pământului! Așa s-a dovedit, printr-o călătorie adevărată, că Pământul este rotund și că oceanele sunt legate între ele.', s: { obiecte: cu(VICTORIA, 'v2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte corăbii au pornit cu Magellan?', var: [5, 3, 1], corect: 5, bine: 'Corect! Au pornit cinci corăbii, dar s-a întors doar una: Victoria.', rau: 'Trei corăbii a avut Columb. Magellan a pornit cu cinci, iar s-a întors doar una, Victoria.' }, s: { obiecte: cu(MAGELLAN, 'g4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă numele Oceanului Pacific?', var: ['liniștit', 'furtunos', 'înghețat'], corect: 'liniștit', bine: 'Bravo! Magellan l-a numit așa pentru că l-a găsit liniștit.', rau: 'Magellan a numit oceanul Pacific, adică liniștit.' }, s: { obiecte: cu(MAGELLAN, 'g3', { lumina: true }) } },

  // Călători din țara noastră
  { cap: 5, c: 'B', poza: 'arata', t: 'Și țara noastră a avut călători de seamă. Nicolae Milescu a fost un om foarte învățat din Moldova, în secolul al șaptesprezecelea. A fost spătar, adică mare dregător la curtea domnului. Ca trimis al țarului Rusiei, a străbătut Siberia până în China și a scris despre tot ce a văzut.', s: { obiecte: MILESCU } },
  { c: 'B', poza: 'arata', t: 'Badea Cârțan, un cioban din Țara Făgărașului, a mers pe jos până la Roma, ca să vadă Columna lui Traian, cu dacii și romanii sculptați pe ea. Se spune că a dormit o noapte la picioarele ei.', s: { obiecte: CARTAN } },
  { c: 'B', poza: 'arata', t: 'Tot el ducea, pe ascuns, cărți românești în Transilvania, care pe atunci nu făcea parte din România, ca românii de acolo să poată citi în limba lor.', s: { obiecte: cu(CARTAN, 'b3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce a vrut să vadă Badea Cârțan la Roma?', var: ['Columna lui Traian', 'Turnul Eiffel', 'Marele Zid'], corect: 'Columna lui Traian', bine: 'Corect! Pe Columnă sunt sculptați dacii și romanii, strămoșii noștri.', rau: 'Turnul Eiffel e la Paris, iar Marele Zid în China. Badea Cârțan a mers la Columna lui Traian.' }, s: { obiecte: cu(CARTAN, 'b2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Emil Racoviță a fost un savant. Cu nava Belgica a ajuns în Antarctica, ținutul de gheață din jurul Polului Sud, unde nava a rămas prinsă în gheață o iarnă întreagă. A fost primul român ajuns acolo.', s: { obiecte: RACOVITA.slice(0, 2).concat(RACOVITA[3]) } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, Racoviță a cercetat viețuitoarele din peșteri și a întemeiat o știință nouă despre ele, biospeologia. La Cluj a înființat primul institut de speologie din lume.', s: { obiecte: RACOVITA } },
  { c: 'B', poza: 'arata', t: 'Alexander Csoma de Kőrös era un secui din Transilvania. A pornit spre Asia, în mare parte pe jos, ca să afle de unde au venit strămoșii ungurilor. A ajuns în Tibet, a învățat limba de acolo și a scris primul dicționar tibetan–englez.', s: { obiecte: CSOMA } },
  { c: 'B', q: { text: 'Cine a fost primul român ajuns în Antarctica?', var: ['Emil Racoviță', 'Badea Cârțan', 'Nicolae Milescu'], corect: 'Emil Racoviță', bine: 'Bravo! Racoviță a ajuns acolo cu nava Belgica.', rau: 'Badea Cârțan a mers la Roma, iar Milescu în China. În Antarctica a ajuns Emil Racoviță.' }, s: { obiecte: cu(RACOVITA, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce a scris Alexander Csoma de Kőrös?', var: ['primul dicționar tibetan–englez', 'cartea Milionul', 'jurnalul corabiei Victoria'], corect: 'primul dicționar tibetan–englez', bine: 'Corect! A învățat limba tibetană și a scris primul dicționar tibetan–englez.', rau: 'Milionul cuprinde poveștile lui Marco Polo. Csoma de Kőrös a scris primul dicționar tibetan–englez.' }, s: { obiecte: CSOMA } },

  // Exploratori ai secolului XX
  { cap: 6, c: 'B', poza: 'arata', t: 'În secolul al douăzecilea, exploratorii au ajuns în locurile cele mai greu de atins. Norvegianul Roald Amundsen a ajuns primul la Polul Sud, în o mie nouă sute unsprezece. În o mie nouă sute cincizeci și trei, primii oameni au urcat pe Everest, cel mai înalt munte de pe Pământ.', s: { obiecte: POL_EV } },
  { c: 'B', poza: 'arata', t: 'Apoi, explorarea a trecut dincolo de Pământ. În o mie nouă sute șaizeci și unu, Iuri Gagarin a fost primul om în spațiu. În o mie nouă sute șaizeci și nouă, primii oameni au pășit pe Lună. Iar în o mie nouă sute optzeci și unu, un român a zburat pentru prima oară în spațiu.', s: { obiecte: SPATIU } },
  { c: 'B', q: { text: 'Cine a ajuns primul la Polul Sud?', var: ['Roald Amundsen', 'Cristofor Columb', 'Emil Racoviță'], corect: 'Roald Amundsen', bine: 'Corect! Amundsen a ajuns la Polul Sud în o mie nouă sute unsprezece.', rau: 'Racoviță a cercetat Antarctica, dar nu a ajuns la pol. Primul la Polul Sud a fost Amundsen.' }, s: { obiecte: cu(POL_EV, 'x1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum așezăm călătoriile pe axa timpului. Între două liniuțe vecine este un secol. Încep cu Marco Polo, care a plecat în o mie două sute șaptezeci și unu.', s: { obiecte: [AXA, ...POL(true), LEG[0]] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug eu: Columb pornește în o mie patru sute nouăzeci și doi, iar Magellan în o mie cinci sute nouăsprezece. Sunt foarte aproape una de alta! Iar Racoviță pleacă spre Antarctica în o mie opt sute nouăzeci și șapte.', s: { obiecte: [AXA, ...POL(), ...COL(true), ...MAG(true), ...RAC(true), ...LEG] } },
  { c: 'B', q: { text: 'Care călătorie este cea mai veche?', var: ['a lui Marco Polo', 'a lui Columb', 'a lui Magellan'], corect: 'a lui Marco Polo', bine: 'Corect! Marco Polo stă cel mai la stânga pe axă.', rau: 'Cea mai veche întâmplare stă cel mai la stânga pe axă. Este plecarea lui Marco Polo, din o mie două sute șaptezeci și unu.' }, s: { obiecte: [AXA, ...POL(true), ...COL(), ...MAG(), ...RAC(), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la plecarea lui Columb (1492) până la plecarea lui Magellan (1519)?', rostit: 'Câți ani au trecut de la plecarea lui Columb, în o mie patru sute nouăzeci și doi, până la plecarea lui Magellan, în o mie cinci sute nouăsprezece?', var: [27, 37, 17], corect: 27, bine: 'Bravo! O mie cinci sute nouăsprezece minus o mie patru sute nouăzeci și doi fac douăzeci și șapte de ani.', rau: 'Scădem anul mai vechi din cel mai nou: o mie cinci sute nouăsprezece minus o mie patru sute nouăzeci și doi fac douăzeci și șapte.' }, s: { obiecte: [AXA, ...POL(), ...COL(true), ...MAG(true), ...RAC(), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1492 face parte din secolul:', rostit: 'Anul o mie patru sute nouăzeci și doi face parte din secolul:', var: ['al cincisprezecelea', 'al paisprezecelea', 'al șaisprezecelea'], corect: 'al cincisprezecelea', bine: 'Corect! Tăiem ultimele două cifre, rămâne paisprezece, adunăm unu: secolul al cincisprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne paisprezece. Adunăm unu și obținem secolul al cincisprezecelea.' }, s: { obiecte: [AXA, ...POL(), ...COL(true), ...MAG(), ...RAC(), ...LEG] } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: spunem adesea că Columb a descoperit America. Dar acolo trăiau de mii de ani multe popoare, cu orașele și obiceiurile lor! America era nouă doar pentru europeni, care au numit-o Lumea Nouă.', s: { obiecte: AMERICA } },
  { c: 'B', poza: 'arata', t: 'Și numele nu vine de la Columb. Un alt navigator, Amerigo Vespucci, a înțeles că acolo este un continent nou, nu India. Cei care desenau hărți au numit apoi continentul America, după numele lui.', s: { obiecte: cu(AMERICA, 'a2', { lumina: true }) } },
  { c: 'B', q: { text: 'După numele cui a fost numită America?', var: ['Amerigo Vespucci', 'Cristofor Columb', 'Marco Polo'], corect: 'Amerigo Vespucci', bine: 'Bravo! America poartă numele lui Amerigo Vespucci, care a înțeles că e un continent nou.', rau: 'Columb credea că ajunsese în India. Continentul a primit numele lui Amerigo Vespucci, care a înțeles că e un pământ nou.' }, s: { obiecte: cu(AMERICA, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Magellan a pornit primul ocol al Pământului, dar nu l-a încheiat. L-au încheiat marinarii lui, pe corabia Victoria. A treia capcană: Antarctica este un continent întreg, acoperit de gheață, iar Polul Sud este doar un punct în mijlocul lui. Racoviță a cercetat Antarctica, dar primul la Polul Sud a ajuns Amundsen.', s: { obiecte: POLI } },
  { c: 'B', q: { text: 'Cine a încheiat primul ocol al Pământului?', var: ['marinarii corabiei Victoria', 'Columb', 'Marco Polo'], corect: 'marinarii corabiei Victoria', bine: 'Corect! Magellan l-a început, iar marinarii Victoriei l-au încheiat, în o mie cinci sute douăzeci și doi.', rau: 'Columb și Marco Polo nu au înconjurat Pământul. Ocolul început de Magellan a fost încheiat de marinarii corabiei Victoria.' }, s: { obiecte: VICTORIA } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre marii călători.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Plecau la drum pentru negoț (mătase, mirodenii), din curiozitate sau trimiși de conducători.', 'Marco Polo: Veneția – China (1271 – 1295); cartea „Milionul”.', 'Columb, 1492: trei corăbii, spre vest; a ajuns în America, crezând că e India.', 'Magellan, 1519: strâmtoarea Magellan, Pacificul; Victoria, primul ocol al Pământului (1522).', 'Milescu (China), Badea Cârțan (Roma), Racoviță (Antarctica), Csoma de Kőrös (Tibet).', 'Secolul XX: Polul Sud (1911), Everest (1953), primul om în spațiu (1961), Luna (1969).', 'America era „nouă” doar pentru europeni; numele vine de la Amerigo Vespucci.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['explorator: cel care cercetează locuri necunoscute', 'expediție: călătorie pregătită, cu un scop', 'mirodenii: condimente, ca piperul și scorțișoara', 'strâmtoare: trecere îngustă de apă între două uscaturi', 'spătar: mare dregător la curtea domnului'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Oamenii porneau în călătorii pentru negoț (mătase, mirodenii), din curiozitate sau trimiși de conducători.',
    'Marco Polo, din Veneția, a ajuns în China (1271 – 1295) și a povestit totul în cartea „Milionul”.',
    'Cristofor Columb a pornit în 1492, cu trei corăbii, spre vest și a ajuns în America, crezând că e India.',
    'Corăbiile lui Magellan (1519) au făcut primul ocol al Pământului; s-a întors doar Victoria, în 1522.',
    'Călători din țara noastră: Nicolae Milescu (China), Badea Cârțan (Roma), Emil Racoviță (Antarctica), Csoma de Kőrös (Tibet).',
    'În secolul XX: Amundsen la Polul Sud (1911), primii oameni pe Everest (1953), în spațiu (1961) și pe Lună (1969).',
    'În America trăiau deja multe popoare; continentul poartă numele lui Amerigo Vespucci.',
  ],
  cuvinte: [
    { cuvant: 'explorator', sens: 'cel care cercetează locuri necunoscute' },
    { cuvant: 'expediție', sens: 'călătorie pregătită cu grijă, cu un scop' },
    { cuvant: 'mirodenii', sens: 'condimente aduse din Asia: piper, scorțișoară' },
    { cuvant: 'strâmtoare', sens: 'trecere îngustă de apă între două uscaturi' },
    { cuvant: 'spătar', sens: 'mare dregător la curtea domnului' },
  ],
  intrebari: [
    { q: 'Unde a ajuns Columb în 1492 și unde credea că a ajuns?', r: 'În America; credea că a ajuns în India.' },
    { q: 'Ce corabie a încheiat primul ocol al Pământului?', r: 'Victoria, din flota lui Magellan, în 1522.' },
    { q: 'Numește doi călători din țara noastră și locurile la care au ajuns.', r: 'De exemplu: Emil Racoviță – Antarctica; Badea Cârțan – Roma.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Marco Polo: China. Columb: America. Magellan: ocolul Pământului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Din ce oraș era Marco Polo?', null, 'Veneția', ['Roma', 'Lisabona'], 'Marco Polo era dintr-o familie de negustori din Veneția.'),
    e('Ce ocean a traversat Columb?', null, 'Oceanul Atlantic', ['Oceanul Pacific', 'Oceanul Indian'], 'Columb a pornit din Spania, spre vest, peste Atlantic.'),
    e('Ce continent a cercetat Emil Racoviță?', null, 'Antarctica', ['Africa', 'Europa'], 'Racoviță a ajuns în Antarctica, cu nava Belgica.'),
    e('Ce arată acul busolei?', null, 'nordul', ['ora', 'adâncimea apei'], 'Busola arată mereu nordul.'),
    // mediu
    e('Care era cea mai mare corabie a lui Columb?', null, 'Santa Maria', ['Victoria', 'Belgica'], 'Columb a avut trei corăbii: Santa Maria, Pinta și Niña.'),
    e('Ce înseamnă numele Oceanului Pacific?', null, 'liniștit', ['furtunos', 'înghețat'], 'Magellan l-a numit Pacific, adică liniștit.'),
    e('Unde a ajuns Alexander Csoma de Kőrös?', null, 'în Tibet', ['în America', 'la Polul Sud'], 'Csoma de Kőrös a ajuns în Tibet și a scris primul dicționar tibetan–englez.'),
    e('Până unde a ajuns Nicolae Milescu Spătarul?', null, 'până în China', ['până în America', 'până în Antarctica'], 'Trimis al țarului Rusiei, Milescu a străbătut Siberia până în China.'),
    e('Ce ducea Badea Cârțan în Transilvania?', null, 'cărți românești', ['mirodenii', 'hărți ale Americii'], 'Ducea pe ascuns cărți românești, ca românii de acolo să citească în limba lor.'),
    e('Ce știință a întemeiat Emil Racoviță?', null, 'biospeologia, despre viața din peșteri', ['astronomia', 'geografia hărților'], 'Racoviță a cercetat viețuitoarele din peșteri.'),
    // de gândire
    e('Corabia Victoria s-a întors în 1522. În ce secol?', 'Corabia Victoria s-a întors în o mie cinci sute douăzeci și doi. În ce secol?', 'al șaisprezecelea', ['al cincisprezecelea', 'al cincilea'], 'Tăiem ultimele două cifre: rămâne cincisprezece. Adunăm unu: al șaisprezecelea.'),
    e('De ce spunem că America era „nouă” doar pentru europeni?', null, 'acolo trăiau deja multe popoare', ['continentul abia apăruse', 'nu locuia nimeni acolo'], 'În America trăiau de mii de ani multe popoare. Doar europenii nu o cunoșteau.'),
    e('Ce a dovedit călătoria corabiei Victoria?', null, 'că Pământul poate fi înconjurat pe mare', ['că Pământul este plat', 'că America este India'], 'Marinarii au plecat spre vest și s-au întors din est.'),
    e('Câți ani a lipsit Marco Polo de acasă (1271 – 1295)?', 'Câți ani a lipsit Marco Polo de acasă, de la o mie două sute șaptezeci și unu la o mie două sute nouăzeci și cinci?', 24, [14, 34], 'O mie două sute nouăzeci și cinci minus o mie două sute șaptezeci și unu fac douăzeci și patru.'),
  ];
}
