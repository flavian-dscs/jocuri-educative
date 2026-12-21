// Istorie, clasa a IV-a (varianta Integrală): Așezări și construcții dacice, grecești și romane. Orașele grecești de la
// Marea Neagră — toată lecția de la școală, spusă concis. Ce știm deja: geto-dacii, strămoșii noștri; grecii, corăbieri și
// negustori; romanii, războaiele cu dacii (101–102, 105–106), Dacia provincie romană; arheologia și izvoarele. Dacii: sate,
// dave (Sucidava, Buridava), cetăți pe înălțimi în Munții Orăștiei (Costești, Blidaru, Piatra Roșie, Bănița, Căpâlna,
// Sarmizegetusa Regia), zidul dacic (două fețe de blocuri de piatră, umplutură, bârne). Sarmizegetusa Regia: capitala lui
// Decebal, la peste 1 000 m, zona sacră cu sanctuare (rotunde și dreptunghiulare), drumul pavat, conducte din lut ars,
// ateliere. Grecii: colonii (Histria – cel mai vechi oraș de pe teritoriul României, întemeiată de coloniști din Milet;
// Tomis – Constanța; Callatis – Mangalia), port, ziduri, temple, agora, monede, negoț cu dacii; Histria azi, lângă lacul
// Sinoe; poetul Ovidiu la Tomis. Romanii: după 106, Ulpia Traiana Sarmizegetusa (capitala: for, amfiteatru), Apulum,
// Napoca, Porolissum, Potaissa, Drobeta; castrul, drumul pietruit, termele, apeductul; podul lui Apolodor din Damasc
// (103–105); Tropaeum Traiani (Adamclisi, 109); Columna lui Traian (Roma); limba latină. Exersăm: sortăm, nume vechi și noi.
// Capcane: două Sarmizegetuse; Histria e grecească; Columna e la Roma. Aplicăm: fișa unui sit, regulile vizitei.
// Varianta De bază: cl4-istorie-asezari-dacice-grecesti-romane. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-asezari-dacice-grecesti-romane-integral', baza: 'cl4-istorie-asezari-dacice-grecesti-romane', titlu: 'Așezări dacice, grecești și romane', icon: '🏺', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-asezari-dacice-grecesti-romane'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Așezările dacilor', 'Sarmizegetusa Regia', 'Orașele grecești de la Marea Neagră', 'Orașe și construcții romane', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

// Pornim și Ce știm deja
const TREI = [ob('p1', '⛰️', 'dacii: cetăți pe munți', 112, 130, 80), ob('p2', '🏺', 'grecii: orașe la mare', 312, 130, 80), ob('p3', '🛣️', 'romanii: orașe, drumuri, poduri', 512, 130, 80), et('p4', 'urme din Antichitate, la noi', 312, 290, '#fde68a', 22)];
const POPOARE = [ob('w1', '🛡️', 'geto-dacii: strămoșii noștri', 112, 130, 80), ob('w2', '⛵', 'grecii: corăbieri, negustori', 312, 130, 80), ob('w3', '🦅', 'romanii: Imperiul Roman', 512, 130, 80), et('w4', '106: Dacia devine provincie romană', 312, 290, '#fecaca', 21)];
const ARHEO = [ob('z1', '⛏️', 'arheologii sapă cu grijă', 170, 130, 90), ob('z2', '🏺', 'ziduri, vase, unelte, monede', 460, 130, 90), et('z3', 'SIT ARHEOLOGIC: locul unde se fac săpături', 312, 290, '#bbf7d0', 19)];

// Așezările dacilor
const SAT = [ob('a1', '🛖', 'sate: case din lemn și lut', 112, 130, 80), ob('a2', '🏘️', 'dave: așezări mai mari', 312, 130, 80), ob('a3', '⛰️', 'cetăți pe înălțimi', 512, 130, 80), et('a4', 'Sucidava, Buridava: nume terminate în -dava', 312, 290, '#fffbea', 19)];
const DACI = [ob('d1', '⛰️', 'Costești', 90, 130, 70), ob('d2', '⛰️', 'Blidaru', 236, 130, 70), ob('d3', '⛰️', 'Piatra Roșie', 388, 130, 70), ob('d4', '👑', 'Sarmizegetusa Regia', 535, 130, 70), et('d5', 'cetățile dacice din Munții Orăștiei', 312, 290, '#bbf7d0', 21)];
const ZID = [et('z4', '🧱 față de piatră', 160, 90, '#e5e7eb', 19), et('z5', '🟫 pământ și pietre', 312, 150, '#fde68a', 19), et('z6', '🧱 față de piatră', 464, 90, '#e5e7eb', 19), et('z7', '🪵 bârne care leagă zidul', 312, 210, '#fffbea', 19), et('z8', 'zidul dacic', 312, 300, '#bbf7d0', 24)];

// Sarmizegetusa Regia
const REGIA = [ob('g1', '👑', 'capitala lui Decebal', 112, 130, 80), ob('g2', '⛰️', 'la peste o mie de metri', 312, 130, 80), ob('g3', '🛤️', 'drum pavat cu piatră', 512, 130, 80), et('g4', 'Sarmizegetusa Regia, în Munții Orăștiei', 312, 290, '#fde68a', 20)];
const SACRA = [ob('s1', '☀️', 'sanctuare rotunde', 112, 130, 80), ob('s2', '🏛️', 'sanctuare cu stâlpi', 312, 130, 80), ob('s3', '🪨', 'Soarele de andezit', 512, 130, 80), et('s4', 'SANCTUAR: loc sfânt', 312, 290, '#bbf7d0', 22)];
const MESTERI = [ob('m1', '🏺', 'conducte de apă din lut ars', 170, 130, 90), ob('m2', '🔨', 'ateliere de fierari', 460, 130, 90), et('m3', 'dacii erau meșteri pricepuți', 312, 290, '#fffbea', 22)];

// Orașele grecești
const GRECI = [ob('h1', '🏛️', 'Histria', 112, 150, 80), ob('h2', '⚓', 'Tomis: azi Constanța', 312, 150, 80), ob('h3', '🌊', 'Callatis: azi Mangalia', 512, 150, 80), et('h4', 'colonii grecești pe țărmul Mării Negre', 312, 290, '#bfdbfe', 21)];
const COLONIE = [ob('c1', '⛵', 'corăbieri din orașul Milet', 170, 130, 90), ob('c2', '🏛️', 'Histria: acum peste 2600 de ani', 460, 130, 90), et('c3', 'COLONIE: oraș întemeiat de oameni veniți de departe', 312, 290, '#fde68a', 18)];
const ORAS = [ob('o1', '⚓', 'port', 90, 130, 70), ob('o2', '🧱', 'ziduri de apărare', 236, 130, 70), ob('o3', '🏛️', 'temple', 388, 130, 70), ob('o4', '🛒', 'agora: piața', 535, 130, 70), et('o5', 'un oraș grecesc', 312, 290, '#bfdbfe', 22)];
const NEGOT = [ob('n1', '🍷', 'grecii: vin, ulei, vase pictate', 170, 130, 90), ob('n2', '🌾', 'dacii: grâu, miere, ceară', 460, 130, 90), et('n3', 'NEGOȚ: schimb de mărfuri; monede grecești', 312, 290, '#fde68a', 19)];
const OVIDIU = [ob('v1', '📜', 'Ovidiu, poet roman', 170, 130, 90), ob('v2', '⚓', 'a trăit la Tomis', 460, 130, 90), et('v3', 'a scris despre locurile și oamenii de aici', 312, 290, '#fde68a', 20)];

// Romanii
const ROMANI = [ob('r1', '🏛️', 'Ulpia Traiana Sarmizegetusa', 90, 130, 70), ob('r2', '🏰', 'Apulum: Alba Iulia', 236, 130, 70), ob('r3', '🏘️', 'Napoca: Cluj', 388, 130, 70), ob('r4', '🚪', 'Porolissum: lângă Zalău', 535, 130, 70), et('r5', 'orașe din Dacia romană, după anul 106', 312, 290, '#fecaca', 20)];
const CONSTR = [ob('k1', '🛡️', 'castrul: tabăra soldaților', 90, 130, 70), ob('k2', '🛣️', 'drumul pietruit', 236, 130, 70), ob('k3', '♨️', 'termele: băi publice', 388, 130, 70), ob('k4', '🏟️', 'amfiteatrul', 535, 130, 70), et('k5', 'construcții romane', 312, 290, '#fecaca', 22)];
const POD = [ob('b1', '🌉', 'podul de la Drobeta', 170, 130, 90), ob('b2', '👷', 'Apolodor din Damasc', 460, 130, 90), et('b3', 'anii 103 – 105, peste Dunăre', 312, 290, '#bbf7d0', 22)];
const TROFEU = [ob('t1', '🏛️', 'Tropaeum Traiani, Adamclisi', 170, 130, 90), ob('t2', '🗿', 'Columna lui Traian, la Roma', 460, 130, 90), et('t3', 'monumente ale victoriei romane, ridicate de Traian', 312, 290, '#fffbea', 18)];
const LATINA = [ob('l1', '🗣️', 'limba latină', 170, 130, 90), ob('l2', '🇷🇴', 'limba română', 460, 130, 90), { k: 'l3', w: '➜', x: 312, y: 130, m: 40, c: '#86efac' }, et('l4', 'dacii și romanii: poporul român', 312, 290, '#bbf7d0', 21)];

// Exersăm
const SORT = [et('x1', 'Histria', 112, 50, '#ffffff', 18), et('x2', 'Blidaru', 312, 50, '#ffffff', 18), et('x3', 'castrul de la Porolissum', 512, 50, '#ffffff', 17), et('x4', 'Callatis', 112, 110, '#ffffff', 18), et('x5', 'Sarmizegetusa Regia', 312, 110, '#ffffff', 18), et('x6', 'podul de la Drobeta', 512, 110, '#ffffff', 17), et('x7', 'DACI', 112, 240, '#bbf7d0', 22), et('x8', 'GRECI', 312, 240, '#bfdbfe', 22), et('x9', 'ROMANI', 512, 240, '#fecaca', 22)];
const NUME = [et('y1', 'Tomis → Constanța', 170, 60, '#bfdbfe', 19), et('y2', 'Callatis → Mangalia', 460, 60, '#bfdbfe', 19), et('y3', 'Apulum → Alba Iulia', 170, 130, '#fecaca', 19), et('y4', 'Napoca → Cluj-Napoca', 460, 130, '#fecaca', 19), et('y5', 'Drobeta → Drobeta-Turnu Severin', 312, 200, '#fecaca', 19), et('y6', 'nume vechi, orașe de azi', 312, 290, '#bbf7d0', 22)];

// Capcane și Aplicăm
const DOUA = [ob('q1', '⛰️', 'Sarmizegetusa Regia: dacică, pe munte', 170, 130, 90), ob('q2', '🏛️', 'Ulpia Traiana Sarmizegetusa: romană, în Țara Hațegului', 460, 130, 90), et('q3', 'două locuri diferite!', 312, 290, '#fecaca', 24)];
const FISA_SIT = [et('f1', '📋 Fișa unui sit', 312, 40, '#fde68a', 21), et('f2', 'Cine l-a construit?', 312, 100, '#ffffff', 19), et('f3', 'Unde se află?', 312, 150, '#ffffff', 19), et('f4', 'Ce construcții avea?', 312, 200, '#ffffff', 19), et('f5', 'Ce se vede și azi?', 312, 250, '#ffffff', 19), et('f6', 'cercetăm ca arheologii', 312, 320, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre așezările și construcțiile din Antichitate de pe pământul țării noastre: cetățile dacilor, orașele grecilor de lângă mare și orașele, drumurile și podurile romanilor.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Și de unde știm cum arătau, dacă au trecut peste două mii de ani?' },
  { c: 'B', poza: 'arata', t: 'Arheologii sapă cu grijă și scot la lumină ziduri, temelii, vase, unelte și monede. Locul unde se fac săpături se numește sit arheologic. Din aceste urme aflăm cum își construiau oamenii de atunci casele, cetățile și orașele.', s: { obiecte: ARHEO } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: pe pământul țării noastre trăiau geto-dacii, strămoșii noștri. Pe țărmul mării au venit corăbierii și negustorii greci. Iar după războaiele dintre daci și romani, din anul o sută șase, o mare parte din Dacia a devenit provincie romană.', s: { obiecte: POPOARE } },
  { c: 'B', q: { text: 'Cine sunt strămoșii noștri care trăiau aici în Antichitate?', var: ['geto-dacii', 'vikingii', 'egiptenii'], corect: 'geto-dacii', bine: 'Corect! Geto-dacii trăiau pe aceste locuri cu mult înaintea romanilor.', rau: 'Pe pământul țării noastre trăiau geto-dacii, strămoșii noștri.' }, s: { obiecte: POPOARE } },
  { c: 'B', q: { text: 'Cum se numește locul unde arheologii fac săpături?', var: ['sit arheologic', 'castru', 'agora'], corect: 'sit arheologic', bine: 'Bravo! Ai reținut un cuvânt nou.', rau: 'Castrul e tabăra romană, agora e piața grecească. Locul săpăturilor este situl arheologic.' }, s: { obiecte: ARHEO } },

  // Așezările dacilor
  { cap: 2, c: 'B', poza: 'arata', t: 'Cei mai mulți daci trăiau în sate, în case din lemn și lut. Așezările mai mari, unde lucrau meșteșugarii și veneau negustorii, se numeau dave. De aceea multe nume vechi se termină în dava, ca Sucidava sau Buridava.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Pentru apărare, dacii au ridicat cetăți pe înălțimi, de unde se vedea departe. Cele mai cunoscute sunt în Munții Orăștiei: Costești, Blidaru, Piatra Roșie, Bănița, Căpâlna și, cea mai importantă, Sarmizegetusa Regia.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'Zidul dacic era foarte puternic. Avea două fețe din blocuri mari de piatră, tăiate și potrivite cu grijă. Între ele se punea pământ amestecat cu pietre, iar bârne de lemn legau cele două fețe, ca zidul să nu se desfacă.', s: { obiecte: ZID } },
  { c: 'C', poza: 'gandeste', t: 'De ce își făceau cetățile tocmai sus, pe munte?' },
  { c: 'B', poza: 'arata', t: 'De sus, paznicii vedeau din timp cine vine, iar dușmanii urcau greu pantele. Cetățile din Munții Orăștiei formau împreună un sistem de apărare în jurul capitalei.', s: { obiecte: DACI } },
  { c: 'B', q: { text: 'Cum se numea o așezare mare a dacilor?', var: ['dava', 'castru', 'colonie'], corect: 'dava', bine: 'Corect! De aici vin nume ca Sucidava sau Buridava.', rau: 'Castrul e roman, colonia e grecească. Așezarea mare a dacilor se numea dava.' }, s: { obiecte: SAT } },
  { c: 'B', q: { text: 'Ce se punea între cele două fețe de piatră ale zidului dacic?', var: ['pământ amestecat cu pietre', 'apă', 'nisip de mare'], corect: 'pământ amestecat cu pietre', bine: 'Bravo! Iar bârnele de lemn legau totul.', rau: 'Între fețele de piatră se punea pământ amestecat cu pietre, legat cu bârne de lemn.' }, s: { obiecte: ZID } },

  // Sarmizegetusa Regia
  { cap: 3, c: 'B', poza: 'arata', t: 'Sarmizegetusa Regia a fost capitala regatului dac și cetatea regelui Decebal. Se află în Munții Orăștiei, la peste o mie de metri înălțime. Avea o cetate cu ziduri, iar pe terasele din jur locuiau oamenii.', s: { obiecte: REGIA } },
  { c: 'B', poza: 'arata', t: 'Un drum pavat cu piatră ducea spre zona sacră, unde erau sanctuarele, locurile sfinte ale dacilor. Unele sunt rotunde, altele dreptunghiulare, cu șiruri de stâlpi de piatră. Acolo se află și un disc mare de piatră, numit Soarele de andezit.', s: { obiecte: SACRA } },
  { c: 'B', poza: 'arata', t: 'Apa era adusă prin conducte din lut ars. Fierarii lucrau în ateliere unelte, arme și obiecte de fier. Toate acestea arată că dacii erau meșteri foarte pricepuți.', s: { obiecte: MESTERI } },
  { c: 'B', q: { text: 'Ce este un sanctuar?', var: ['un loc sfânt', 'o piață', 'o corabie'], corect: 'un loc sfânt', bine: 'Corect! Sanctuarele dacilor erau în zona sacră a Sarmizegetusei.', rau: 'Sanctuarul nu e o piață. Este un loc sfânt, cum erau cele din zona sacră a Sarmizegetusei Regia.' }, s: { obiecte: SACRA } },
  { c: 'B', q: { text: 'Al cui rege era capitala Sarmizegetusa Regia?', var: ['Decebal', 'Traian', 'Ovidiu'], corect: 'Decebal', bine: 'Bravo! Regia înseamnă regală: era cetatea regelui.', rau: 'Traian era împăratul roman, Ovidiu un poet. Sarmizegetusa Regia era capitala lui Decebal.' }, s: { obiecte: REGIA } },

  // Orașele grecești de la Marea Neagră
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum peste două mii șase sute de ani, corăbieri greci din orașul Milet au venit pe mare și au întemeiat Histria. O colonie este un oraș întemeiat de oameni veniți din altă țară. Histria este cel mai vechi oraș de pe teritoriul României.', s: { obiecte: COLONIE } },
  { c: 'B', poza: 'arata', t: 'Pe țărmul Mării Negre au apărut și alte colonii grecești: Tomis, care azi este Constanța, și Callatis, care azi este Mangalia.', s: { obiecte: GRECI } },
  { c: 'B', poza: 'arata', t: 'Un oraș grecesc avea port pentru corăbii, ziduri de apărare, temple pentru zei, case de piatră și o piață, numită agora, unde oamenii se întâlneau și făceau negoț. Orașele își băteau chiar monede proprii.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'Grecii făceau negoț cu dacii. Le aduceau vin, ulei de măsline, vase pictate și podoabe, iar dacii le dădeau grâu, miere, ceară și animale. Așa, dacii au cunoscut și monedele.', s: { obiecte: NEGOT } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, la Tomis a trăit poetul roman Ovidiu, trimis de împărat departe de Roma. El a scris despre locurile și oamenii de aici. Statuia lui se află azi în centrul vechi al Constanței.', s: { obiecte: OVIDIU } },
  { c: 'C', poza: 'gandeste', t: 'Și Histria mai e lângă mare și azi?' },
  { c: 'B', poza: 'arata', t: 'Portul ei s-a umplut, încet, cu nisip și mâl. Azi, ruinele Histriei sunt pe malul lacului Sinoe, iar lângă ele este un muzeu. Acolo poți vedea zidurile, temelia templelor și străzile vechiului oraș.', s: { obiecte: cu(GRECI, 'h1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este o colonie grecească?', var: ['un oraș întemeiat de greci veniți de departe', 'un sat dacic', 'o tabără de soldați romani'], corect: 'un oraș întemeiat de greci veniți de departe', bine: 'Corect! Ca Histria, Tomis și Callatis.', rau: 'Colonia este un oraș întemeiat de oameni veniți din altă țară, cum au fost grecii la Histria.' }, s: { obiecte: COLONIE } },
  { c: 'B', q: { text: 'Cum se numește azi orașul grecesc Callatis?', var: ['Mangalia', 'Constanța', 'Tulcea'], corect: 'Mangalia', bine: 'Bravo! Tomis este Constanța, iar Callatis este Mangalia.', rau: 'Tomis este Constanța. Callatis este azi Mangalia.' }, s: { obiecte: GRECI } },
  { c: 'B', q: { text: 'Ce le dădeau dacii grecilor, în schimbul vinului și al vaselor?', var: ['grâu, miere și ceară', 'corăbii', 'temple'], corect: 'grâu, miere și ceară', bine: 'Corect! Acesta era negoțul dintre daci și greci.', rau: 'Dacii le dădeau grecilor grâu, miere, ceară și animale.' }, s: { obiecte: NEGOT } },

  // Orașe și construcții romane
  { cap: 5, c: 'B', poza: 'arata', t: 'După anul o sută șase, romanii au construit în Dacia orașe noi. Capitala provinciei a fost Ulpia Traiana Sarmizegetusa, cu un for, adică o piață centrală, temple și un amfiteatru pentru spectacole. Alte orașe au fost Apulum, azi Alba Iulia, Napoca, azi Cluj, Potaissa, azi Turda, și Porolissum, lângă Zalău.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'Soldații romani locuiau în castre, tabere întărite, cu ziduri și patru porți. Romanii legau orașele prin drumuri pietruite, aduceau apă prin apeducte și construiau terme, adică băi publice, unde oamenii se spălau și se întâlneau.', s: { obiecte: CONSTR } },
  { c: 'B', poza: 'arata', t: 'Între anii o sută trei și o sută cinci, la Drobeta, arhitectul Apolodor din Damasc a construit pentru împăratul Traian un pod uriaș peste Dunăre, lung de peste un kilometru, cu stâlpi de piatră și arcuri de lemn. Și azi se văd pe mal urmele lui.', s: { obiecte: POD } },
  { c: 'B', poza: 'arata', t: 'După victorie, Traian a ridicat în Dobrogea, la Adamclisi, monumentul numit Tropaeum Traiani. La Roma a ridicat Columna lui Traian, o coloană înaltă pe care sunt sculptate scene din războaiele cu dacii. Ambele sunt izvoare istorice prețioase.', s: { obiecte: TROFEU } },
  { c: 'B', poza: 'arata', t: 'Dacii și romanii au trăit apoi împreună. Locuitorii provinciei au învățat limba latină, vorbită de romani. Din amestecul dacilor cu romanii s-a născut, în timp, poporul român, iar din latină s-a format limba română.', s: { obiecte: LATINA } },
  { c: 'B', q: { text: 'Ce erau termele romane?', var: ['băi publice', 'cetăți dacice', 'corăbii'], corect: 'băi publice', bine: 'Corect! La terme, oamenii se spălau și se întâlneau.', rau: 'Termele erau băile publice ale romanilor.' }, s: { obiecte: cu(CONSTR, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a construit podul de la Drobeta?', var: ['Apolodor din Damasc', 'regele Decebal', 'poetul Ovidiu'], corect: 'Apolodor din Damasc', bine: 'Bravo! L-a construit pentru împăratul Traian.', rau: 'Podul a fost construit de arhitectul Apolodor din Damasc, pentru împăratul Traian.' }, s: { obiecte: POD } },
  { c: 'B', q: { text: 'Care a fost capitala Daciei romane?', var: ['Ulpia Traiana Sarmizegetusa', 'Histria', 'Callatis'], corect: 'Ulpia Traiana Sarmizegetusa', bine: 'Corect! Orașul construit de romani, cu for și amfiteatru.', rau: 'Histria și Callatis sunt orașe grecești. Capitala Daciei romane a fost Ulpia Traiana Sarmizegetusa.' }, s: { obiecte: ROMANI } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum sortăm construcțiile: ale dacilor, ale grecilor și ale romanilor.', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Blidaru și Sarmizegetusa Regia sunt dacice. Histria și Callatis sunt grecești. Castrul de la Porolissum și podul de la Drobeta sunt romane.' },
  { c: 'B', q: { text: 'Ce construcție este romană?', var: ['castrul de la Porolissum', 'cetatea Blidaru', 'orașul Histria'], corect: 'castrul de la Porolissum', bine: 'Bravo! Castrele erau taberele întărite ale soldaților romani.', rau: 'Blidaru e dacică, Histria e grecească. Castrul de la Porolissum este roman.' }, s: { obiecte: cu(SORT, ['x3', 'x9'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Numele vechi nu s-au pierdut de tot. Unele orașe de azi stau chiar pe locul celor vechi, iar câteva le-au păstrat și numele.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Ce oraș de azi se afla pe locul orașului roman Apulum?', var: ['Alba Iulia', 'Mangalia', 'Iași'], corect: 'Alba Iulia', bine: 'Corect! Apulum este azi Alba Iulia.', rau: 'Mangalia era Callatis. Apulum este azi Alba Iulia.' }, s: { obiecte: cu(NUME, 'y3', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți ani a durat construirea podului (103 – 105)?', rostit: 'Câți ani a durat construirea podului, de la anul o sută trei până la anul o sută cinci?', var: [2, 5, 3], corect: 2, bine: 'Bravo! O sută cinci minus o sută trei fac doi ani. Foarte repede, pentru un pod atât de mare!', rau: 'Scădem: o sută cinci minus o sută trei fac doi ani.' }, s: { obiecte: POD } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: există două Sarmizegetuse! Sarmizegetusa Regia era capitala dacilor, sus pe munte. Ulpia Traiana Sarmizegetusa este orașul construit de romani, mai târziu, jos, în Țara Hațegului.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Care Sarmizegetusa era capitala lui Decebal?', var: ['Sarmizegetusa Regia', 'Ulpia Traiana Sarmizegetusa'], corect: 'Sarmizegetusa Regia', bine: 'Bravo! Ulpia Traiana a fost construită mai târziu, de romani.', rau: 'Capitala dacilor era Sarmizegetusa Regia, pe munte. Ulpia Traiana este orașul roman.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Histria nu este un oraș roman. A fost întemeiată de greci, cu sute de ani înainte ca romanii să vină pe aceste locuri. Romanii au stăpânit-o abia mai târziu.', s: { obiecte: cu(GRECI, 'h1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Columna lui Traian nu este în România, ci la Roma. În România, la Adamclisi, se află alt monument al lui Traian: Tropaeum Traiani.', s: { obiecte: TROFEU } },
  { c: 'B', q: { text: 'Unde se află Columna lui Traian?', var: ['la Roma', 'la Adamclisi', 'la Drobeta'], corect: 'la Roma', bine: 'Corect! La Adamclisi este Tropaeum Traiani.', rau: 'Columna lui Traian este la Roma. La Adamclisi se află Tropaeum Traiani.' }, s: { obiecte: TROFEU } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum e rândul tău să fii arheolog. Alege un sit: o cetate dacică, un oraș grecesc sau unul roman. Completează fișa: cine l-a construit, unde se află, ce construcții avea și ce se vede și azi.', s: { obiecte: FISA_SIT } },
  { c: 'C', poza: 'bucuros', t: 'Eu aleg Histria: au construit-o grecii, e lângă lacul Sinoe, avea port, temple, ziduri și agora, iar azi se văd ruinele!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Iar când vizitezi un sit, mergi doar pe aleile marcate, nu muta pietrele și nu lua nimic acasă. Fiecare piatră e o pagină din cartea istoriei.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre așezările dacice, grecești și romane.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Dacii: sate, dave și cetăți pe înălțimi, în Munții Orăștiei.', 'Zidul dacic: două fețe de piatră, umplute cu pământ, legate cu bârne.', 'Sarmizegetusa Regia: capitala lui Decebal, cu sanctuare.', 'Grecii: coloniile Histria, Tomis (Constanța), Callatis (Mangalia).', 'Histria: cel mai vechi oraș de pe teritoriul României.', 'Romanii, după 106: Ulpia Traiana Sarmizegetusa, Apulum, Napoca.', 'Castre, drumuri, terme; podul lui Apolodor de la Drobeta.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['dava: așezare mare a dacilor', 'sanctuar: loc sfânt', 'colonie: oraș întemeiat de oameni veniți de departe', 'agora: piața unui oraș grecesc', 'castru: tabăra întărită a soldaților romani', 'terme: băi publice romane'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Dacii locuiau în sate și în dave și au ridicat cetăți pe înălțimi, mai ales în Munții Orăștiei.',
    'Zidul dacic avea două fețe din blocuri de piatră, umplute cu pământ și pietre și legate cu bârne.',
    'Sarmizegetusa Regia a fost capitala lui Decebal, cu sanctuare, conducte de apă și ateliere.',
    'Grecii au întemeiat colonii pe țărmul Mării Negre: Histria, Tomis (Constanța) și Callatis (Mangalia).',
    'Histria este cel mai vechi oraș de pe teritoriul României.',
    'După anul 106, romanii au construit orașe (Ulpia Traiana Sarmizegetusa, Apulum, Napoca), castre, drumuri și terme.',
    'Apolodor din Damasc a construit podul de peste Dunăre de la Drobeta (103–105).',
  ],
  cuvinte: [
    { cuvant: 'dava', sens: 'așezare mare a dacilor' },
    { cuvant: 'sanctuar', sens: 'loc sfânt' },
    { cuvant: 'colonie', sens: 'oraș întemeiat de oameni veniți din altă țară' },
    { cuvant: 'agora', sens: 'piața unui oraș grecesc' },
    { cuvant: 'castru', sens: 'tabăra întărită a soldaților romani' },
    { cuvant: 'terme', sens: 'băi publice romane' },
  ],
  intrebari: [
    { q: 'Numește trei orașe grecești de pe țărmul Mării Negre.', r: 'Histria, Tomis (Constanța) și Callatis (Mangalia).' },
    { q: 'Care era capitala lui Decebal?', r: 'Sarmizegetusa Regia, în Munții Orăștiei.' },
    { q: 'Ce au construit romanii în Dacia?', r: 'Orașe, castre, drumuri pietruite, terme și podul de la Drobeta.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dacii au ridicat cetăți, grecii orașe la mare, iar romanii orașe, castre, drumuri și poduri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numea o așezare mare a dacilor?', null, 'dava', ['castru', 'port'], 'Așezările dacice mari se numeau dave.'),
    e('Cum se numește azi orașul grecesc Tomis?', null, 'Constanța', ['Mangalia', 'Tulcea'], 'Tomis este azi Constanța.'),
    e('Ce erau termele romane?', null, 'băi publice', ['cetăți dacice', 'corăbii'], 'Termele erau băile publice ale romanilor.'),
    e('În ce munți sunt cetățile dacice Costești și Blidaru?', null, 'Munții Orăștiei', ['Munții Bucegi', 'Munții Rodnei'], 'Cetățile dacice cele mai cunoscute sunt în Munții Orăștiei.'),
    // mediu
    e('Care este cel mai vechi oraș de pe teritoriul României?', null, 'Histria', ['Apulum', 'Napoca'], 'Histria a fost întemeiată de greci acum peste două mii șase sute de ani.'),
    e('Unde se află orașul roman Apulum?', null, 'la Alba Iulia', ['la Iași', 'la Constanța'], 'Apulum este azi Alba Iulia.'),
    e('Ce lega zidul dacic, ca să nu se desfacă?', null, 'bârne de lemn', ['frânghii', 'cuie de aur'], 'Bârnele de lemn legau cele două fețe ale zidului.'),
    e('Peste ce râu a fost construit podul de la Drobeta?', null, 'Dunăre', ['Olt', 'Mureș'], 'Podul lui Apolodor trecea peste Dunăre.'),
    e('Cum se numea piața unui oraș grecesc?', null, 'agora', ['forul', 'dava'], 'La greci, piața se numea agora; la romani, for.'),
    e('Ce poet roman a trăit la Tomis?', null, 'Ovidiu', ['Apolodor', 'Decebal'], 'Statuia poetului Ovidiu se află azi în Constanța.'),
    // de gândire
    e('Cine a ajuns primul pe aceste locuri: corăbierii greci sau soldații romani?', null, 'corăbierii greci', ['soldații romani'], 'Histria a fost întemeiată cu sute de ani înainte de venirea romanilor.'),
    e('De ce își construiau dacii cetățile pe înălțimi?', null, 'vedeau departe și se apărau mai ușor', ['era mai cald sus', 'nu aveau voie în câmpie'], 'De sus vezi cine vine și te aperi mai ușor.'),
    e('Ce monument al lui Traian se află în România, la Adamclisi?', null, 'Tropaeum Traiani', ['Columna lui Traian', 'Sarmizegetusa Regia'], 'Columna lui Traian este la Roma.'),
    e('Ce limbă s-a format din latina vorbită în Dacia romană?', null, 'limba română', ['limba greacă', 'limba engleză'], 'Din amestecul dacilor cu romanii s-au născut poporul român și limba română.'),
  ];
}
