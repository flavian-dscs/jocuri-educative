// Istorie, clasa a IV-a (varianta Completă): Cunoașterea lumii prin călători, pe larg. De ce plecau oamenii la drum
// (negoț – mătase și mirodenii, curiozitate, cunoaștere) și ce îi ajuta (busola, harta, jurnalul); Marco Polo (Veneția →
// China, 1271 – 1295, „Milionul”); Columb (1492, trei corăbii: Santa Maria, Pinta, Niña, America); Magellan (1519,
// strâmtoarea Magellan, Pacificul, corabia Victoria, 1522); călători români și din România: Nicolae Milescu Spătarul
// (China), Badea Cârțan (Roma, cărți românești duse în Transilvania), Emil Racoviță (Antarctica, viața din peșteri),
// Alexander Csoma de Kőrös (Tibet, primul dicționar tibetan–englez); exploratori ai secolului XX (Amundsen la Polul Sud,
// 1911; primii oameni pe Lună, 1969; primul zbor al unui român în spațiu, 1981); exersăm: axa timpului a călătoriilor;
// capcane: în America trăiau deja oameni, numele Americii (Amerigo Vespucci), ocolul încheiat de marinarii lui Magellan,
// Antarctica nu înseamnă Polul Sud; aplicăm: jurnalul de călătorie al clasei. Varianta De bază: cl4-istorie-calatori.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-calatori-complet', baza: 'cl4-istorie-calatori', titlu: 'Cunoașterea lumii prin călători', icon: '🧭', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-calatori'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const SAGEATA = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#86efac' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '🧭', 'busola', 200, 150, 110), ob('s2', '🗺️', 'harta lumii', 430, 150, 110)];
const DE_CE = [ob('w1', '🧵', 'negoț: mătase', 112, 130, 80), ob('w2', '🌶️', 'mirodenii', 312, 130, 80), ob('w3', '🔎', 'curiozitate', 512, 130, 80), et('w4', 'au plecat ca să schimbe, să afle, să cunoască', 312, 290, '#fde68a', 18)];
const UNELTE = [ob('u1', '🧭', 'busola: arată nordul', 112, 130, 80), ob('u2', '🗺️', 'harta', 312, 130, 80), ob('u3', '📔', 'jurnalul', 512, 130, 80), et('u4', 'ce îi ajuta pe călători', 312, 290, '#bbf7d0', 20)];

// Descoperim
const POLO = [ob('p1', '🏙️', 'Veneția', 100, 130, 80), SAGEATA('p2', 220, 130), ob('p3', '🏜️', 'deșerturi și munți', 330, 130, 80), SAGEATA('p4', 440, 130), ob('p5', '🏯', 'China', 540, 130, 80), et('p6', 'Marco Polo: plecat în 1271, întors în 1295', 312, 290, '#fde68a', 19)];
const MINUNI = [ob('m1', '💴', 'bani de hârtie', 112, 130, 80), ob('m2', '🐎', 'poștă cu cai de schimb', 312, 130, 80), ob('m3', '🏙️', 'orașe uriașe', 512, 130, 80), et('m4', 'cartea lui: „Milionul”', 312, 290, '#fffbea', 20)];
const COLUMB = [ob('c1', '⛵', 'Santa Maria', 112, 130, 80), ob('c2', '⛵', 'Pinta', 312, 130, 80), ob('c3', '⛵', 'Niña', 512, 130, 80), et('c4', '1492: din Spania spre vest, peste Atlantic', 312, 290, '#fde68a', 19)];
const USCAT = [ob('c5', '🏝️', 'insule din America', 200, 140, 100), ob('c6', '🇮🇳', 'India? Nu!', 430, 140, 90), et('c7', '12 octombrie 1492: „Pământ!”', 312, 290, '#bbf7d0', 20)];
const MAGELLAN = [ob('g1', '🇪🇸', 'Spania, 1519', 112, 130, 80), ob('g2', '🌊', 'strâmtoarea Magellan', 312, 130, 80), ob('g3', '🌏', 'Oceanul Pacific', 512, 130, 80), et('g4', 'cinci corăbii pornite spre vest', 312, 290, '#fde68a', 20)];
const VICTORIA = [ob('v1', '⛵', 'corabia Victoria', 150, 130, 90), ob('v2', '🌍', 'în jurul Pământului', 470, 130, 100), et('v3', '1522: primul ocol al Pământului', 312, 290, '#bbf7d0', 20)];
const MILESCU = [ob('n1', '📜', 'Nicolae Milescu Spătarul', 170, 130, 90), ob('n2', '🏯', 'China', 460, 130, 90), et('n3', 'secolul al XVII-lea: trimis până în China', 312, 290, '#fde68a', 19)];
const CARTAN = [ob('b1', '🐑', 'Badea Cârțan', 112, 130, 80), ob('b2', '🏛️', 'Columna lui Traian, Roma', 312, 130, 80), ob('b3', '📚', 'cărți românești', 512, 130, 80), et('b4', 'pe jos, din Țara Făgărașului până la Roma', 312, 290, '#fde68a', 18)];
const RACOVITA = [ob('r1', '🔬', 'Emil Racoviță', 112, 130, 80), ob('r2', '🐧', 'Antarctica, nava Belgica', 312, 130, 80), ob('r3', '🦇', 'viața din peșteri', 512, 130, 80), et('r4', 'primul român ajuns în Antarctica', 312, 290, '#bfdbfe', 20)];
const CSOMA = [ob('k1', '🎒', 'Csoma de Kőrös', 170, 130, 90), ob('k2', '🏔️', 'Tibet', 460, 130, 90), et('k3', 'primul dicționar tibetan–englez', 312, 290, '#fde68a', 20)];
const SEC20 = [ob('x1', '🧊', 'Polul Sud, 1911', 112, 130, 80), ob('x2', '🌕', 'pe Lună, 1969', 312, 130, 80), ob('x3', '🚀', 'un român în spațiu, 1981', 512, 130, 80), et('x4', 'exploratori ai secolului al XX-lea', 312, 290, '#bfdbfe', 20)];

// Exersăm: axa 1200 – 2000, pas de un secol
const X1 = 40, P1 = 72, x1 = (an) => Math.round(X1 + ((an - 1200) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['1200', '1300', '1400', '1500', '1600', '1700', '1800', '1900', '2000'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const POL = (l = false) => pe('polo', '🏯', '1271', x1(1271), l), COL = (l = false) => pe('col', '🏝️', '1492', x1(1492), l), MAG = (l = false) => pe('mag', '🌍', '1519', x1(1519), l), RAC = (l = false) => pe('rac', '🐧', '1897', x1(1897), l);
const LEG = [et('l1', '1271: pleacă Marco Polo', 312, 36, '#fffbea', 16), et('l2', '1492: Columb pornește peste Atlantic', 312, 72, '#fffbea', 16), et('l3', '1519: pornesc corăbiile lui Magellan', 312, 108, '#fffbea', 16), et('l4', '1897: Racoviță pleacă spre Antarctica', 312, 144, '#fffbea', 16)];

// Capcane
const AMERICA = [ob('a1', '🏕️', 'popoare care trăiau deja acolo', 170, 130, 90), ob('a2', '🗺️', 'Amerigo Vespucci', 460, 130, 90), et('a3', 'America: „Lumea Nouă” doar pentru europeni', 312, 290, '#fecaca', 18)];
const POLI = [ob('o1', '🐧', 'Antarctica: un continent', 170, 130, 90), ob('o2', '📍', 'Polul Sud: un punct', 460, 130, 90), et('o3', 'la Polul Sud a ajuns primul Amundsen, 1911', 312, 290, '#bfdbfe', 18)];

// Aplicăm
const JURNAL = [ob('j1', '📅', 'data', 90, 130, 70), ob('j2', '📍', 'locul', 200, 130, 70), ob('j3', '👀', 'ce am văzut', 312, 130, 70), ob('j4', '✏️', 'un desen', 424, 130, 70), ob('j5', '❓', 'ce vreau să aflu', 535, 130, 70), et('j6', 'jurnalul de călătorie al clasei', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi călătorim cu oameni curajoși care au plecat spre locuri necunoscute. Datorită lor, harta lumii a devenit tot mai mare și mai bogată.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce porneau oamenii în drumuri atât de lungi și de grele?' },
  { c: 'B', poza: 'arata', t: 'Din mai multe motive. Negustorii voiau mătase și mirodenii, adică piper sau scorțișoară, aduse de foarte departe. Alții erau pur și simplu curioși sau voiau să afle lucruri noi despre lume.', s: { obiecte: DE_CE } },
  { c: 'B', poza: 'arata', t: 'Pe drum, călătorii foloseau busola, care arată mereu nordul, și hărțile vremii. Mulți țineau un jurnal, în care notau zi de zi ce vedeau. Așa au ajuns poveștile lor până la noi.', s: { obiecte: UNELTE } },
  { c: 'B', q: { text: 'Ce instrument îi arăta călătorului unde este nordul?', var: ['busola', 'clepsidra', 'lupa'], corect: 'busola', bine: 'Corect! Acul busolei arată mereu spre nord, chiar și pe mare, departe de țărm.', rau: 'Clepsidra măsoară timpul, iar lupa mărește lucrurile. Nordul îl arată busola.' }, s: { obiecte: cu(UNELTE, 'u1', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Marco Polo era un tânăr dintr-o familie de negustori din Veneția, în Italia. În o mie două sute șaptezeci și unu, a plecat cu tatăl și cu unchiul său spre China, prin deșerturi și peste munți înalți.', s: { obiecte: POLO } },
  { c: 'B', poza: 'arata', t: 'A trăit mulți ani la curtea marelui han, conducătorul Chinei. A văzut bani de hârtie, o poștă cu cai de schimb și orașe uriașe. S-a întors acasă abia în o mie două sute nouăzeci și cinci, iar poveștile lui au fost scrise în cartea numită Milionul.', s: { obiecte: MINUNI } },
  { c: 'B', q: { text: 'Ce lucru nemaivăzut în Europa a întâlnit Marco Polo în China?', var: ['bani de hârtie', 'trenuri', 'telefoane'], corect: 'bani de hârtie', bine: 'Bravo! În Europa se plătea atunci doar cu monede, așa că banii de hârtie i s-au părut o minune.', rau: 'Trenurile și telefoanele au apărut abia după multe sute de ani. Marco Polo a văzut în China bani de hârtie.' }, s: { obiecte: cu(MINUNI, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cristofor Columb, un marinar născut în Italia, credea că, navigând spre vest, va ajunge în India. Regii Spaniei i-au dat trei corăbii: Santa Maria, Pinta și Niña. În o mie patru sute nouăzeci și doi, au pornit peste Oceanul Atlantic.', s: { obiecte: COLUMB } },
  { c: 'B', poza: 'arata', t: 'Pe doisprezece octombrie, după mai bine de două luni pe ocean, un marinar a strigat: Pământ! Ajunseseră la insulele unui continent necunoscut europenilor, America. Columb a crezut toată viața că ajunsese în Asia.', s: { obiecte: USCAT } },
  { c: 'B', poza: 'arata', t: 'Ferdinand Magellan, un navigator portughez în slujba Spaniei, a pornit în o mie cinci sute nouăsprezece cu cinci corăbii. A găsit o trecere îngustă pe la sudul Americii, numită azi strâmtoarea Magellan, și a intrat într-un ocean uriaș. L-a numit Pacific, adică liniștit.', s: { obiecte: MAGELLAN } },
  { c: 'B', poza: 'arata', t: 'Drumul a durat trei ani. Din cele cinci corăbii, doar Victoria s-a întors în Spania, în o mie cinci sute douăzeci și doi. Marinarii ei plecaseră spre vest și reveniseră acasă din est: făcuseră primul ocol al Pământului!', s: { obiecte: VICTORIA } },
  { c: 'B', q: { text: 'Câte corăbii au pornit cu Magellan?', var: [5, 3, 1], corect: 5, bine: 'Corect! Au pornit cinci corăbii, dar s-a întors doar una: Victoria.', rau: 'Trei corăbii a avut Columb. Magellan a pornit cu cinci, iar s-a întors doar una, Victoria.' }, s: { obiecte: cu(MAGELLAN, 'g4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și românii au avut călători de seamă. Nicolae Milescu, numit Spătarul, a fost un om foarte învățat din Moldova. În secolul al șaptesprezecelea, a ajuns până în China, ca trimis al țarului Rusiei, și a scris despre tot ce a văzut.', s: { obiecte: MILESCU } },
  { c: 'B', poza: 'arata', t: 'Badea Cârțan, un cioban din Țara Făgărașului, a mers pe jos până la Roma, ca să vadă Columna lui Traian, cu dacii și romanii sculptați pe ea. Tot el ducea, pe ascuns, cărți românești copiilor din Transilvania, care pe atunci nu făcea parte din România.', s: { obiecte: CARTAN } },
  { c: 'B', poza: 'arata', t: 'Emil Racoviță a fost un savant. Cu nava Belgica, a ajuns în Antarctica, ținutul de gheață din jurul Polului Sud. A fost primul român ajuns acolo. Mai târziu a cercetat viețuitoarele din peșteri și a întemeiat o știință nouă despre ele.', s: { obiecte: RACOVITA } },
  { c: 'B', poza: 'arata', t: 'Alexander Csoma de Kőrös era un secui din Transilvania. A pornit spre Asia ca să afle de unde au venit strămoșii ungurilor. A ajuns în Tibet, a învățat limba de acolo și a scris primul dicționar tibetan–englez.', s: { obiecte: CSOMA } },
  { c: 'B', q: { text: 'Ce a scris Alexander Csoma de Kőrös?', var: ['primul dicționar tibetan–englez', 'cartea Milionul', 'jurnalul corabiei Victoria'], corect: 'primul dicționar tibetan–englez', bine: 'Bravo! A învățat limba tibetană și a scris primul dicționar tibetan–englez.', rau: 'Milionul cuprinde poveștile lui Marco Polo. Csoma de Kőrös a scris primul dicționar tibetan–englez.' }, s: { obiecte: CSOMA } },
  { c: 'B', poza: 'arata', t: 'În secolul al douăzecilea, exploratorii au ajuns și mai departe. Norvegianul Amundsen a ajuns primul la Polul Sud, în o mie nouă sute unsprezece. În o mie nouă sute șaizeci și nouă, primii oameni au pășit pe Lună, iar în o mie nouă sute optzeci și unu, un român a zburat pentru prima oară în spațiu.', s: { obiecte: SEC20 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum așezăm călătoriile pe axa timpului. Între două liniuțe vecine este un secol. Încep cu Marco Polo, care a plecat în o mie două sute șaptezeci și unu.', s: { obiecte: [AXA, ...POL(true), LEG[0]] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug eu: Columb pornește în o mie patru sute nouăzeci și doi, iar corăbiile lui Magellan, în o mie cinci sute nouăsprezece. Sunt foarte aproape una de alta!', s: { obiecte: [AXA, ...POL(), ...COL(true), ...MAG(true), ...LEG.slice(0, 3)] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Iar Emil Racoviță pleacă spre Antarctica în o mie opt sute nouăzeci și șapte, mult mai la dreapta, aproape de zilele noastre.', s: { obiecte: [AXA, ...POL(), ...COL(), ...MAG(), ...RAC(true), ...LEG] } },
  { c: 'B', q: { text: 'Care călătorie este cea mai veche?', var: ['a lui Marco Polo', 'a lui Columb', 'a lui Magellan'], corect: 'a lui Marco Polo', bine: 'Corect! Marco Polo stă cel mai la stânga pe axă: o mie două sute șaptezeci și unu.', rau: 'Cea mai veche întâmplare stă cel mai la stânga pe axă. Este plecarea lui Marco Polo, din o mie două sute șaptezeci și unu.' }, s: { obiecte: [AXA, ...POL(true), ...COL(), ...MAG(), ...RAC(), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la plecarea lui Columb (1492) până la plecarea lui Magellan (1519)?', rostit: 'Câți ani au trecut de la plecarea lui Columb, în o mie patru sute nouăzeci și doi, până la plecarea lui Magellan, în o mie cinci sute nouăsprezece?', var: [27, 37, 17], corect: 27, bine: 'Bravo! O mie cinci sute nouăsprezece minus o mie patru sute nouăzeci și doi fac douăzeci și șapte de ani.', rau: 'Scădem anul mai vechi din cel mai nou: o mie cinci sute nouăsprezece minus o mie patru sute nouăzeci și doi fac douăzeci și șapte.' }, s: { obiecte: [AXA, ...POL(), ...COL(true), ...MAG(true), ...RAC(), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1492 face parte din secolul:', rostit: 'Anul o mie patru sute nouăzeci și doi face parte din secolul:', var: ['al cincisprezecelea', 'al paisprezecelea', 'al șaisprezecelea'], corect: 'al cincisprezecelea', bine: 'Corect! Tăiem ultimele două cifre, rămâne paisprezece, adunăm unu: secolul al cincisprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne paisprezece. Adunăm unu și obținem secolul al cincisprezecelea.' }, s: { obiecte: [AXA, ...POL(), ...COL(true), ...MAG(), ...RAC(), ...LEG] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: spunem adesea că Columb a descoperit America. Dar acolo trăiau de mii de ani multe popoare! America era nouă doar pentru europeni. De aceea, europenii au numit-o Lumea Nouă.', s: { obiecte: AMERICA } },
  { c: 'B', poza: 'arata', t: 'Și numele nu vine de la Columb. Un alt navigator, Amerigo Vespucci, a înțeles că acolo este un continent nou, nu India. Cei care desenau hărți au numit apoi continentul America, după numele lui.', s: { obiecte: cu(AMERICA, 'a2', { lumina: true }) } },
  { c: 'B', q: { text: 'După numele cui a fost numită America?', var: ['Amerigo Vespucci', 'Cristofor Columb', 'Marco Polo'], corect: 'Amerigo Vespucci', bine: 'Bravo! America poartă numele lui Amerigo Vespucci, care a înțeles că e un continent nou.', rau: 'Columb credea că ajunsese în India. Continentul a primit numele lui Amerigo Vespucci, care a înțeles că e un pământ nou.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Magellan a pornit primul ocol al Pământului, dar nu a mai ajuns acasă. Drumul a fost încheiat de marinarii lui, pe corabia Victoria. Ocolul poartă însă și numele lui, pentru că el l-a gândit și l-a început.', s: { obiecte: VICTORIA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Antarctica este un continent întreg, acoperit de gheață, iar Polul Sud este doar un punct în mijlocul lui. Racoviță a cercetat Antarctica, dar primul om ajuns chiar la Polul Sud a fost Amundsen.', s: { obiecte: POLI } },
  { c: 'B', q: { text: 'Cine a încheiat primul ocol al Pământului?', var: ['marinarii corabiei Victoria', 'Columb', 'Marco Polo'], corect: 'marinarii corabiei Victoria', bine: 'Corect! Magellan l-a început, iar marinarii Victoriei l-au încheiat, în o mie cinci sute douăzeci și doi.', rau: 'Columb și Marco Polo nu au înconjurat Pământul. Ocolul început de Magellan a fost încheiat de marinarii corabiei Victoria.' }, s: { obiecte: VICTORIA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și voi puteți fi călători! La următoarea excursie a clasei, faceți un jurnal de călătorie, ca marii exploratori. Notați data și locul, ce ați văzut, faceți un desen și scrieți ce ați vrea să mai aflați.', s: { obiecte: JURNAL } },
  { c: 'C', poza: 'bucuros', t: 'Eu o să lipesc în jurnal și harta drumului, cu săgeți de la școală până la muzeu!' },
  { c: 'B', q: { text: 'Ce NU are rost să notezi în jurnalul de călătorie?', var: ['ce ai mâncat la micul dejun acasă', 'locul vizitat', 'ce ai văzut acolo'], corect: 'ce ai mâncat la micul dejun acasă', bine: 'Bravo! Jurnalul de călătorie păstrează ce ai descoperit pe drum, nu ce s-a întâmplat acasă.', rau: 'Locul și lucrurile văzute sunt chiar miezul jurnalului. Micul dejun de acasă nu ține de călătorie.' }, s: { obiecte: JURNAL } },
  { c: 'B', poza: 'arata', t: 'Așa au făcut și Marco Polo, și Racoviță: au privit cu atenție, au notat și au povestit. Fără jurnalele și cărțile lor, noi n-am fi aflat niciodată ce au descoperit.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre marii călători.', s: { obiecte: [], card: { titlu: '⭐ Călători care au făcut lumea cunoscută', randuri: ['Marco Polo: Veneția – China (1271 – 1295).', 'Columb, 1492: spre vest, a ajuns în America.', 'Magellan: corabia Victoria, primul ocol al Pământului (1522).', 'Milescu, Badea Cârțan, Racoviță, Csoma de Kőrös.', 'În America trăiau deja oameni: era „nouă” doar pentru europeni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Marco Polo: China. Columb: America. Magellan: ocolul Pământului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Din ce oraș era Marco Polo?', null, 'Veneția', ['Roma', 'Lisabona'], 'Marco Polo era dintr-o familie de negustori din Veneția.'),
    b('Ce ocean a traversat Columb?', null, 'Oceanul Atlantic', ['Oceanul Pacific', 'Oceanul Indian'], 'Columb a pornit din Spania, spre vest, peste Atlantic.'),
    b('Ce continent a cercetat Emil Racoviță?', null, 'Antarctica', ['Africa', 'Europa'], 'Racoviță a ajuns în Antarctica, cu nava Belgica.'),
    // mediu
    e('Care era corabia cea mai mare a lui Columb?', null, 'Santa Maria', ['Victoria', 'Belgica'], 'Columb a avut trei corăbii: Santa Maria, Pinta și Niña.'),
    e('Ce înseamnă numele Oceanului Pacific?', null, 'liniștit', ['furtunos', 'înghețat'], 'Magellan l-a numit Pacific, adică liniștit.'),
    e('Unde a ajuns Alexander Csoma de Kőrös?', null, 'în Tibet', ['în America', 'la Polul Sud'], 'Csoma de Kőrös a ajuns în Tibet și a scris primul dicționar tibetan–englez.'),
    // de gândire
    e('Corabia Victoria s-a întors în 1522. În ce secol?', 'Corabia Victoria s-a întors în o mie cinci sute douăzeci și doi. În ce secol?', 'al șaisprezecelea', ['al cincisprezecelea', 'al cincilea'], 'Tăiem ultimele două cifre: rămâne cincisprezece. Adunăm unu: al șaisprezecelea.'),
    e('De ce spunem că America era „nouă” doar pentru europeni?', null, 'acolo trăiau deja multe popoare', ['continentul abia apăruse', 'nu locuia nimeni acolo'], 'În America trăiau de mii de ani multe popoare. Doar europenii nu o cunoșteau.'),
  ];
}
