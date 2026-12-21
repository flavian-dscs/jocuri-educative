// Istorie, clasa a IV-a (varianta Completă): Așezări și construcții dacice, grecești și romane, pe larg. Dacii: dave,
// cetăți pe înălțimi în Munții Orăștiei (Costești, Blidaru, Piatra Roșie, Sarmizegetusa Regia), zidul dacic (două fețe din
// blocuri de piatră, umplute cu pământ și piatră, legate cu bârne), sanctuarele, conductele de apă din lut ars. Grecii:
// Histria, Tomis, Callatis – port, ziduri, temple, piață; negoț cu dacii; poetul roman Ovidiu, trimis să trăiască la Tomis.
// Romanii: după anul 106 – Ulpia Traiana Sarmizegetusa (amfiteatru), Apulum, Napoca, Porolissum; castre, drumuri, terme;
// podul de la Drobeta (Apolodor din Damasc, anii 103–105); monumentul de la Adamclisi. Exersăm: sortăm construcțiile;
// capcane: Sarmizegetusa Regia ≠ Ulpia Traiana Sarmizegetusa; Histria e grecească, nu romană. Aplicăm: fișa unui sit.
// Varianta De bază: cl4-istorie-asezari-dacice-grecesti-romane. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-asezari-dacice-grecesti-romane-complet', baza: 'cl4-istorie-asezari-dacice-grecesti-romane', titlu: 'Așezări dacice, grecești și romane', icon: '🏺', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-asezari-dacice-grecesti-romane'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// Pornim
const TREI = [ob('p1', '⛰️', 'dacii: cetăți pe munți', 112, 130, 80), ob('p2', '🏺', 'grecii: orașe la mare', 312, 130, 80), ob('p3', '🛣️', 'romanii: drumuri și poduri', 512, 130, 80), et('p4', 'urme din Antichitate, la noi', 312, 290, '#fde68a', 22)];

// Descoperim
const DACI = [ob('d1', '⛰️', 'Costești', 90, 130, 70), ob('d2', '⛰️', 'Blidaru', 236, 130, 70), ob('d3', '⛰️', 'Piatra Roșie', 388, 130, 70), ob('d4', '👑', 'Sarmizegetusa Regia', 535, 130, 70), et('d5', 'cetățile dacice din Munții Orăștiei', 312, 290, '#bbf7d0', 21)];
const ZID = [et('z1', '🧱 față de piatră', 160, 90, '#e5e7eb', 19), et('z2', '🟫 pământ și pietre', 312, 150, '#fde68a', 19), et('z3', '🧱 față de piatră', 464, 90, '#e5e7eb', 19), et('z4', '🪵 bârne care leagă zidul', 312, 210, '#fffbea', 19), et('z5', 'zidul dacic', 312, 300, '#bbf7d0', 24)];
const REGIA = [ob('g1', '☀️', 'sanctuarul rotund', 112, 130, 80), ob('g2', '🏺', 'conducte de apă din lut ars', 312, 130, 80), ob('g3', '🔨', 'ateliere de fierari', 512, 130, 80), et('g4', 'Sarmizegetusa Regia, capitala lui Decebal', 312, 290, '#fde68a', 20)];
const GRECI = [ob('h1', '🏛️', 'Histria', 112, 150, 80), ob('h2', '⚓', 'Tomis: azi Constanța', 312, 150, 80), ob('h3', '🌊', 'Callatis: azi Mangalia', 512, 150, 80), et('h4', 'orașe grecești pe țărmul Mării Negre', 312, 290, '#bfdbfe', 21)];
const ORAS = [ob('o1', '⚓', 'port', 90, 130, 70), ob('o2', '🧱', 'ziduri de apărare', 236, 130, 70), ob('o3', '🏛️', 'temple', 388, 130, 70), ob('o4', '🛒', 'piața orașului', 535, 130, 70), et('o5', 'un oraș grecesc', 312, 290, '#bfdbfe', 22)];
const OVIDIU = [ob('v1', '📜', 'Ovidiu, poet roman', 170, 130, 90), ob('v2', '⚓', 'a trăit la Tomis', 460, 130, 90), et('v3', 'statuia lui e azi în Constanța', 312, 290, '#fde68a', 21)];
const ROMANI = [ob('r1', '🏛️', 'Ulpia Traiana Sarmizegetusa', 90, 130, 70), ob('r2', '🏰', 'Apulum: Alba Iulia', 236, 130, 70), ob('r3', '🏘️', 'Napoca: Cluj', 388, 130, 70), ob('r4', '🚪', 'Porolissum: lângă Zalău', 535, 130, 70), et('r5', 'Dacia romană, după anul 106', 312, 290, '#fecaca', 21)];
const CONSTR = [ob('c1', '🛡️', 'castrul', 90, 130, 70), ob('c2', '🛣️', 'drumul pietruit', 236, 130, 70), ob('c3', '♨️', 'termele: băi publice', 388, 130, 70), ob('c4', '🏟️', 'amfiteatrul', 535, 130, 70), et('c5', 'construcții romane', 312, 290, '#fecaca', 22)];
const POD = [ob('b1', '🌉', 'podul de la Drobeta', 170, 130, 90), ob('b2', '👷', 'Apolodor din Damasc', 460, 130, 90), et('b3', 'anii 103 – 105, peste Dunăre', 312, 290, '#bbf7d0', 22)];

// Exersăm
const SORT = [et('x1', 'Histria', 112, 50, '#ffffff', 18), et('x2', 'Blidaru', 312, 50, '#ffffff', 18), et('x3', 'castrul de la Porolissum', 512, 50, '#ffffff', 17), et('x4', 'Callatis', 112, 110, '#ffffff', 18), et('x5', 'Sarmizegetusa Regia', 312, 110, '#ffffff', 18), et('x6', 'podul de la Drobeta', 512, 110, '#ffffff', 17), et('x7', 'DACI', 112, 240, '#bbf7d0', 22), et('x8', 'GRECI', 312, 240, '#bfdbfe', 22), et('x9', 'ROMANI', 512, 240, '#fecaca', 22)];

// Capcane
const DOUA = [ob('k1', '⛰️', 'Sarmizegetusa Regia: dacică, pe munte', 170, 130, 90), ob('k2', '🏛️', 'Ulpia Traiana Sarmizegetusa: romană, în Țara Hațegului', 460, 130, 90), et('k3', 'două locuri diferite!', 312, 290, '#fecaca', 24)];

// Aplicăm
const FISA = [et('f1', '📋 Fișa unui sit', 312, 40, '#fde68a', 21), et('f2', 'Cine l-a construit?', 312, 100, '#ffffff', 19), et('f3', 'Unde se află?', 312, 150, '#ffffff', 19), et('f4', 'Ce construcții avea?', 312, 200, '#ffffff', 19), et('f5', 'Ce se vede și azi?', 312, 250, '#ffffff', 19), et('f6', 'cercetăm ca arheologii', 312, 320, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi pornim într-o călătorie în Antichitate, pe pământul țării noastre: urcăm la cetățile dacilor, coborâm la orașele grecilor de lângă mare și mergem pe drumurile romanilor.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Și de unde știm cum arătau, dacă au trecut atâția ani?' },
  { c: 'B', poza: 'arata', t: 'Arheologii sapă cu grijă și scot la lumină ziduri, temelii, vase și unelte. Din ele aflăm cum își construiau oamenii de atunci casele, cetățile și orașele.' },
  { c: 'B', q: { text: 'Cine scoate la lumină urmele vechilor așezări?', var: ['arheologii', 'pompierii', 'bucătarii'], corect: 'arheologii', bine: 'Corect! Arheologii cercetează urmele lăsate în pământ.', rau: 'Urmele din pământ sunt scoase la lumină de arheologi.' }, s: { obiecte: TREI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Dacii locuiau în sate și în așezări mai mari, numite dave. Pentru apărare, au ridicat cetăți pe înălțimi. Cele mai cunoscute sunt în Munții Orăștiei: Costești, Blidaru, Piatra Roșie și Sarmizegetusa Regia, capitala regelui Decebal.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'Zidul dacic era foarte puternic. Avea două fețe din blocuri mari de piatră, potrivite cu grijă. Între ele se punea pământ amestecat cu pietre, iar bârne de lemn legau zidul ca să nu se desfacă.', s: { obiecte: ZID } },
  { c: 'B', q: { text: 'Ce se punea între cele două fețe de piatră ale zidului dacic?', var: ['pământ amestecat cu pietre', 'apă', 'nisip de mare'], corect: 'pământ amestecat cu pietre', bine: 'Bravo! Iar bârnele de lemn legau totul.', rau: 'Între fețele de piatră se punea pământ amestecat cu pietre, legat cu bârne de lemn.' }, s: { obiecte: ZID } },
  { c: 'B', poza: 'arata', t: 'La Sarmizegetusa Regia erau sanctuare, locurile sfinte ale dacilor. Unul dintre ele este rotund, ca un soare de piatră. Apa era adusă prin conducte din lut ars, iar fierarii lucrau în ateliere unelte și obiecte de fier.', s: { obiecte: REGIA } },
  { c: 'B', poza: 'arata', t: 'Pe țărmul Mării Negre, corăbierii greci au întemeiat orașe: Histria, Tomis, care azi este Constanța, și Callatis, care azi este Mangalia. Histria este cel mai vechi oraș de pe pământul României, întemeiat acum mai bine de două mii șase sute de ani.', s: { obiecte: GRECI } },
  { c: 'B', poza: 'arata', t: 'Un oraș grecesc avea port pentru corăbii, ziduri de apărare, temple și o piață, unde oamenii se întâlneau și făceau negoț. Grecii le aduceau dacilor vin, ulei de măsline și vase de lut, iar dacii le dădeau grâu, miere și ceară.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, la Tomis a trăit poetul roman Ovidiu, trimis de împărat departe de Roma. Ovidiu a scris despre locurile și oamenii de aici. Statuia lui se află azi în centrul vechi al Constanței.', s: { obiecte: OVIDIU } },
  { c: 'B', q: { text: 'Ce poet roman a trăit la Tomis?', var: ['Ovidiu', 'Decebal', 'Apolodor'], corect: 'Ovidiu', bine: 'Corect! Statuia lui Ovidiu e azi în Constanța.', rau: 'Decebal era regele dacilor, iar Apolodor arhitect. La Tomis a trăit poetul Ovidiu.' }, s: { obiecte: OVIDIU } },
  { c: 'B', poza: 'arata', t: 'După anul o sută șase, o mare parte din Dacia a devenit provincie romană. Romanii au construit orașe noi: Ulpia Traiana Sarmizegetusa, capitala Daciei romane, cu un amfiteatru pentru spectacole, Apulum, azi Alba Iulia, Napoca, azi Cluj, și Porolissum, lângă Zalău.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'Soldații romani locuiau în castre, tabere întărite, cu ziduri și patru porți. Romanii legau orașele prin drumuri pietruite și construiau terme, adică băi publice, unde oamenii se spălau și se întâlneau.', s: { obiecte: CONSTR } },
  { c: 'B', poza: 'arata', t: 'Între anii o sută trei și o sută cinci, la Drobeta, arhitectul Apolodor din Damasc a construit un pod uriaș peste Dunăre, lung de peste un kilometru, cu stâlpi de piatră și arcuri de lemn. Și azi se văd pe mal urmele stâlpilor lui.', s: { obiecte: POD } },
  { c: 'B', q: { text: 'Câți ani a durat construirea podului (103 – 105)?', rostit: 'Câți ani a durat construirea podului, de la anul o sută trei până la anul o sută cinci?', var: [2, 5, 3], corect: 2, bine: 'Bravo! O sută cinci minus o sută trei fac doi ani. Foarte repede, pentru un pod atât de mare!', rau: 'Scădem: o sută cinci minus o sută trei fac doi ani.' }, s: { obiecte: POD } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortăm construcțiile: ale dacilor, ale grecilor și ale romanilor.', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Blidaru și Sarmizegetusa Regia sunt dacice. Histria și Callatis sunt grecești. Castrul și podul sunt romane.' },
  { c: 'B', q: { text: 'Al cui oraș era Callatis?', var: ['al grecilor', 'al dacilor', 'al romanilor'], corect: 'al grecilor', bine: 'Corect! Callatis, azi Mangalia, a fost întemeiat de greci.', rau: 'Callatis este pe țărmul mării și a fost întemeiat de greci.' }, s: { obiecte: cu(SORT, ['x4', 'x8'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce construcție este romană?', var: ['castrul de la Porolissum', 'cetatea Blidaru', 'orașul Histria'], corect: 'castrul de la Porolissum', bine: 'Bravo! Castrele erau taberele întărite ale soldaților romani.', rau: 'Blidaru e dacică, Histria e grecească. Castrul de la Porolissum este roman.' }, s: { obiecte: cu(SORT, ['x3', 'x9'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce munți sunt cetățile dacice Costești și Piatra Roșie?', var: ['Munții Orăștiei', 'Munții Bucegi', 'Munții Rodnei'], corect: 'Munții Orăștiei', bine: 'Corect! Toate cetățile acestea sunt în Munții Orăștiei.', rau: 'Cetățile dacice cele mai cunoscute sunt în Munții Orăștiei.' }, s: { obiecte: DACI } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: există două Sarmizegetuse! Sarmizegetusa Regia era capitala dacilor, sus pe munte. Ulpia Traiana Sarmizegetusa este orașul construit de romani, mai târziu, jos, în Țara Hațegului, la câteva zeci de kilometri de ea.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Care Sarmizegetusa era capitala lui Decebal?', var: ['Sarmizegetusa Regia', 'Ulpia Traiana Sarmizegetusa'], corect: 'Sarmizegetusa Regia', bine: 'Bravo! Ulpia Traiana a fost construită mai târziu, de romani.', rau: 'Capitala dacilor era Sarmizegetusa Regia, pe munte. Ulpia Traiana este orașul roman.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Histria nu este un oraș roman. A fost întemeiată de greci, cu mult înainte ca romanii să vină pe aceste locuri. Romanii au stăpânit-o abia mai târziu.', s: { obiecte: cu(GRECI, 'h1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a întemeiat orașul Histria?', var: ['grecii', 'romanii', 'dacii'], corect: 'grecii', bine: 'Corect! Romanii au venit mult mai târziu.', rau: 'Histria a fost întemeiată de corăbierii greci, cu mult înaintea romanilor.' }, s: { obiecte: GRECI } },
  { c: 'B', poza: 'arata', t: 'Și a treia: numele vechi nu s-au pierdut de tot. Orașul Napoca a lăsat numele său în numele de azi, Cluj-Napoca, iar Drobeta, în numele orașului Drobeta-Turnu Severin.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău să fii arheolog. Alege un sit: o cetate dacică, un oraș grecesc sau un oraș roman. Completează fișa: cine l-a construit, unde se află, ce construcții avea și ce se vede și azi.', s: { obiecte: FISA } },
  { c: 'C', poza: 'bucuros', t: 'Eu aleg Histria: au construit-o grecii, e lângă mare, avea port, temple și ziduri, iar azi se văd ruinele zidurilor!' },
  { c: 'B', q: { text: 'Pentru fișa podului de la Drobeta, ce scrii la „Cine l-a construit?”', var: ['Apolodor din Damasc, pentru romani', 'regele Decebal', 'corăbierii greci'], corect: 'Apolodor din Damasc, pentru romani', bine: 'Foarte bine! Fișa ta e completă și corectă.', rau: 'Podul a fost construit de arhitectul Apolodor din Damasc, pentru romani.' }, s: { obiecte: FISA } },
  { c: 'B', poza: 'arata', t: 'Când vizitezi un sit, mergi doar pe aleile marcate, nu muta pietrele și nu lua nimic acasă. Fiecare piatră e o pagină din cartea istoriei.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre așezările din Antichitate.', s: { obiecte: [], card: { titlu: '⭐ Așezări dacice, grecești și romane', randuri: ['Dacii: dave și cetăți pe înălțimi, în Munții Orăștiei.', 'Sarmizegetusa Regia: capitala lui Decebal, cu sanctuare.', 'Grecii: Histria, Tomis, Callatis; Histria e cel mai vechi oraș.', 'Romanii: Ulpia Traiana Sarmizegetusa, Apulum, Napoca, castre, drumuri.', 'Podul de la Drobeta: Apolodor din Damasc, peste Dunăre.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dacii au ridicat cetăți, grecii orașe la mare, iar romanii orașe, castre, drumuri și poduri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numea o așezare mare a dacilor?', null, 'dava', ['castru', 'port'], 'Așezările dacice se numeau dave.'),
    b('Cum se numește azi orașul grecesc Tomis?', null, 'Constanța', ['Mangalia', 'Tulcea'], 'Tomis este azi Constanța.'),
    b('Ce erau termele romane?', null, 'băi publice', ['cetăți dacice', 'corăbii'], 'Termele erau băile publice ale romanilor.'),
    // mediu
    e('Unde se află orașul roman Apulum?', null, 'la Alba Iulia', ['la Iași', 'la Constanța'], 'Apulum este azi Alba Iulia.'),
    e('Ce lega zidul dacic, ca să nu se desfacă?', null, 'bârne de lemn', ['frânghii', 'cuie de aur'], 'Bârnele de lemn legau cele două fețe ale zidului.'),
    e('Peste ce râu a fost construit podul de la Drobeta?', null, 'Dunăre', ['Olt', 'Mureș'], 'Podul lui Apolodor trecea peste Dunăre.'),
    // de gândire
    e('Cine a ajuns primul pe aceste locuri: corăbierii greci sau soldații romani?', null, 'corăbierii greci', ['soldații romani'], 'Histria a fost întemeiată cu mult înainte de venirea romanilor.'),
    e('De ce își construiau dacii cetățile pe înălțimi?', null, 'vedeau departe și se apărau mai ușor', ['era mai cald sus', 'nu aveau voie în câmpie'], 'De sus vezi cine vine și te aperi mai ușor.'),
  ];
}
