// Istorie, clasa a IV-a (varianta Integrală): Carol I și independența. Carol Davila — toată lecția de la școală, spusă
// concis. Ce știm deja: Unirea din 1859, Cuza pleacă în 1866; țara ascultă încă de Imperiul Otoman și plătește tribut.
// Venirea lui Carol: de ce un prinț străin (sprijinul Europei, fără certuri pentru tron), familia Hohenzollern, călătoria pe
// ascuns pe Dunăre (1866), constituția din 1866. Independența: ce înseamnă; 9 mai 1877, Mihail Kogălniceanu în Parlament;
// armata trece Dunărea, Carol în fruntea ei; dorobanții („curcanii”), Grivița, Plevna; Nicolae Grigorescu, „Peneș Curcanul”
// (Alecsandri); 1878: independența recunoscută, Dobrogea revine României. Regele Carol I: regatul din 1881, coroana de oțel;
// cea mai lungă domnie (48 de ani); modernizarea: căi ferate, podul de la Cernavodă (Anghel Saligny), Castelul Peleș.
// Carol Davila: medic venit din Franța (1853), școala de medicină (1857), îngrijirea soldaților în 1877, Crucea Roșie, Ana
// Davila și azilul Elena Doamna. Exersăm: axa 1850 – 1900, durata domniei, sortăm. Capcane: cei doi Caroli, proclamată ≠
// recunoscută, domnitor apoi rege. Fără descrieri de lupte. Varianta De bază: cl4-istorie-carol-independenta-davila.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-carol-independenta-davila-integral', baza: 'cl4-istorie-carol-independenta-davila', titlu: 'Carol I și independența. Carol Davila', icon: '👑', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-carol-independenta-davila'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Venirea lui Carol', 'Războiul de Independență', 'Regele Carol I', 'Medicul Carol Davila', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '👑', 'Carol I', 200, 140, 100), ob('s2', '🩺', 'Carol Davila', 430, 140, 100), et('s3', 'doi Caroli: regele și medicul', 312, 290, '#fde68a', 21)];
const CUZA = [ob('u1', '🤝', '1859: Unirea, sub Cuza', 170, 130, 90), ob('u2', '👋', '1866: Cuza pleacă', 460, 130, 90), et('u3', 'țara unită caută un nou conducător', 312, 290, '#fffbea', 19)];
const OTOMAN = [ob('o1', '🏰', 'Imperiul Otoman', 170, 130, 90), ob('o2', '💰', 'tributul', 460, 130, 90), et('o3', 'țara nu era încă pe deplin liberă', 312, 290, '#fecaca', 20)];

// Venirea lui Carol
const DECE = [ob('w1', '🤝', 'sprijinul Europei', 170, 130, 90), ob('w2', '🚫', 'fără certuri pentru tron', 460, 130, 90), et('w3', 'de ce un prinț dintr-o familie străină', 312, 290, '#fffbea', 19)];
const CAROL = [ob('c1', '🇩🇪', 'familia Hohenzollern', 112, 130, 80), ob('c2', '🚢', 'pe Dunăre, pe ascuns, 1866', 312, 130, 80), ob('c3', '👑', 'domnitor la 27 de ani', 512, 130, 80), et('c4', 'Carol vine în România', 312, 290, '#fde68a', 22)];
const CONST = [ob('k0', '📜', 'constituția, 1866', 170, 130, 90), ob('k01', '✋', 'Carol jură s-o respecte', 460, 130, 90), et('k02', 'CONSTITUȚIE: legea cea mai importantă a statului', 312, 290, '#bbf7d0', 17)];

// Războiul de Independență
const INDEP = [ob('i1', '⛓️', 'înainte: ascultă de Imperiul Otoman', 170, 130, 90), ob('i2', '🕊️', 'apoi: țară liberă', 460, 130, 90), et('i3', 'INDEPENDENȚĂ: țara se conduce singură', 312, 290, '#bbf7d0', 20)];
const MAI = [ob('m1', '🏛️', 'Parlamentul, 9 mai 1877', 170, 120, 90), ob('m2', '📜', 'Mihail Kogălniceanu', 460, 120, 90), et('m3', '„Suntem independenți,', 312, 255, '#fffbea', 18), et('m4', 'suntem națiune de sine stătătoare!”', 312, 305, '#fffbea', 18)];
const ARMATA = [ob('a1', '🌊', 'armata trece Dunărea', 112, 130, 80), ob('a2', '🎖️', 'dorobanții', 312, 130, 80), ob('a3', '👑', 'Carol, în fruntea armatei', 512, 130, 80), et('a4', 'Grivița și Plevna: curaj care a uimit Europa', 312, 290, '#fde68a', 18)];
const SURSE = [ob('b1', '🪶', 'pene de curcan la căciulă', 112, 130, 80), ob('b2', '📜', 'Alecsandri: „Peneș Curcanul”', 312, 130, 80), ob('b3', '🖼️', 'tablourile lui Nicolae Grigorescu', 512, 130, 80), et('b4', 'DOROBANȚ: oștean venit de la sat', 312, 290, '#fffbea', 19)];
const RECUNOSC = [ob('r1', '📜', '1878: recunoscută de Europa', 170, 130, 90), ob('r2', '🌊', 'Dobrogea revine României', 460, 130, 90), et('r3', 'ieșire la Marea Neagră', 312, 290, '#bbf7d0', 22)];

// Regele Carol I
const REGAT = [ob('g1', '👑', '1881: regatul României', 170, 130, 90), ob('g2', '⚙️', 'coroana de oțel, dintr-un tun de la Plevna', 460, 130, 90), et('g3', 'Carol I, primul rege al României', 312, 290, '#fde68a', 21)];
const MODERN = [ob('n1', '🚂', 'căi ferate', 90, 130, 70), ob('n2', '⚓', 'porturi', 236, 130, 70), ob('n3', '🏫', 'școli', 388, 130, 70), ob('n4', '🏥', 'spitale', 535, 130, 70), et('n5', '48 de ani de domnie: cea mai lungă', 312, 290, '#fffbea', 20)];
const CONSTR = [ob('k1', '🌉', 'podul de la Cernavodă', 170, 120, 90), ob('k2', '🏰', 'Castelul Peleș, Sinaia', 460, 120, 90), et('k3', 'podul: inginerul Anghel Saligny', 312, 260, '#fffbea', 19), et('k4', 'Peleș: printre primele castele cu lumină electrică', 312, 312, '#fffbea', 16)];

// Medicul Carol Davila
const DAVILA = [ob('d1', '🇫🇷', 'venit din Franța, 1853', 112, 130, 80), ob('d2', '🏥', 'spitale organizate', 312, 130, 80), ob('d3', '🎓', 'școala de medicină, 1857', 512, 130, 80), et('d4', 'Carol Davila, medic', 312, 290, '#fde68a', 22)];
const DAVILA2 = [ob('e1', '🚑', 'îngrijirea soldaților, 1877', 170, 130, 90), ob('e2', '➕', 'Crucea Roșie', 460, 130, 90), et('e3', 'CRUCEA ROȘIE: ajută oamenii aflați la necaz', 312, 290, '#bbf7d0', 18)];
const AZIL = [ob('f1', '👩', 'Ana Davila', 170, 130, 90), ob('f2', '👧', 'azilul Elena Doamna', 460, 130, 90), et('f3', 'casă și învățătură pentru fetițele fără părinți', 312, 290, '#fffbea', 17)];

// Exersăm: axa 1850 – 1900, pas de un deceniu
const X1 = 40, P1 = 110, x1 = (an) => Math.round(X1 + ((an - 1850) / 10) * P1);
const AXA = { k: 'axa', img: axaImg(['1850', '1860', '1870', '1880', '1890', '1900'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const A57 = (l = false) => pe('a57', '🎓', '1857', x1(1857), l), A66 = (l = false) => pe('a66', '🚢', '1866', x1(1866), l), A77 = (l = false) => pe('a77', '🕊️', '1877', x1(1877) - 6, l), A81 = (l = false) => pe('a81', '👑', '1881', x1(1881) + 14, l, 150), A95 = (l = false) => pe('a95', '🌉', '1895', x1(1895), l);
const LEG = [et('l1', '1857: școala de medicină a lui Davila', 312, 36, '#fffbea', 15), et('l2', '1866: Carol vine în România', 312, 68, '#fffbea', 15), et('l3', '1877: independența', 312, 100, '#fffbea', 15)];
const SORT = [et('o1', 'Castelul Peleș', 160, 60, '#ffffff', 18), et('o2', 'Crucea Roșie', 460, 60, '#ffffff', 18), et('o3', 'coroana de oțel', 160, 120, '#ffffff', 18), et('o4', 'școala de medicină', 460, 120, '#ffffff', 18), et('o5', 'CAROL I', 160, 250, '#fde68a', 24), et('o6', 'CAROL DAVILA', 460, 250, '#bbf7d0', 24)];

// Capcane
const DOI_ANI = [et('p1', '1877: independența PROCLAMATĂ (de România)', 312, 100, '#fffbea', 19), et('p2', '1878: independența RECUNOSCUTĂ (de Europa)', 312, 170, '#fffbea', 19), et('p3', 'doi pași diferiți', 312, 270, '#fecaca', 22)];
const DOMN_REGE = [et('q1', '1866: Carol, DOMNITOR', 312, 100, '#fffbea', 21), et('q2', '1881: Carol I, REGE', 312, 170, '#fffbea', 21), et('q3', 'întâi domnitor, apoi rege', 312, 270, '#fecaca', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre regele Carol I, în vremea căruia România a devenit independentă, și despre medicul Carol Davila, care a vindecat și a ajutat mii de oameni.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Doi oameni cu același nume? O să-i încurc!' },
  { c: 'B', poza: 'arata', t: 'Ține minte așa: Carol I a fost regele, iar Carol Davila, medicul. Au trăit în aceeași vreme și amândoi au făcut mult pentru România.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: în o mie opt sute cincizeci și nouă, Moldova și Țara Românească s-au unit sub Alexandru Ioan Cuza. În o mie opt sute șaizeci și șase, Cuza a părăsit domnia, iar țara unită avea nevoie de un nou conducător.', s: { obiecte: CUZA } },
  { c: 'B', poza: 'arata', t: 'Țara nu era încă pe deplin liberă. Trebuia să asculte de Imperiul Otoman și să-i plătească tribut, adică bani în fiecare an.', s: { obiecte: OTOMAN } },
  { c: 'B', q: { text: 'Cine a condus țara unită înainte de Carol?', var: ['Alexandru Ioan Cuza', 'Mihai Viteazul', 'Ferdinand'], corect: 'Alexandru Ioan Cuza', bine: 'Corect! Cuza a domnit până în o mie opt sute șaizeci și șase.', rau: 'Înainte de Carol a domnit Alexandru Ioan Cuza, domnul Unirii.' }, s: { obiecte: CUZA } },
  { c: 'B', q: { text: 'De cine trebuia să asculte încă țara?', var: ['de Imperiul Otoman', 'de Franța', 'de nimeni'], corect: 'de Imperiul Otoman', bine: 'Bravo! Și îi plătea tribut în fiecare an.', rau: 'Țara trebuia încă să asculte de Imperiul Otoman și să-i plătească tribut.' }, s: { obiecte: OTOMAN } },

  // Venirea lui Carol
  { cap: 2, c: 'C', poza: 'gandeste', t: 'De ce au adus românii un prinț din altă țară?' },
  { c: 'B', poza: 'arata', t: 'Pentru două motive. Un prinț dintr-o familie domnitoare cunoscută aducea sprijinul Europei. Și, fiind străin, nu era de partea niciunei familii de boieri, așa că se terminau certurile pentru tron.', s: { obiecte: DECE } },
  { c: 'B', q: { text: 'De ce au adus românii un prinț străin?', var: ['pentru sprijinul Europei și ca să nu mai fie certuri', 'pentru că nu mai era nimeni în țară', 'pentru că știa să construiască poduri'], corect: 'pentru sprijinul Europei și ca să nu mai fie certuri', bine: 'Corect! Un prinț străin aducea sprijin și nu era de partea nimănui.', rau: 'Prințul străin aducea sprijinul Europei și punea capăt certurilor dintre boieri pentru tron.' }, s: { obiecte: DECE } },
  { c: 'B', poza: 'arata', t: 'Carol făcea parte din familia germană Hohenzollern. În o mie opt sute șaizeci și șase, a călătorit pe ascuns, cu un nume fals, pe Dunăre, până la Turnu Severin. De acolo a ajuns la București. Avea doar douăzeci și șapte de ani.', s: { obiecte: CAROL } },
  { c: 'B', poza: 'arata', t: 'Tot în o mie opt sute șaizeci și șase, țara a primit o constituție, adică legea cea mai importantă, care arată cum se conduce statul. Carol a jurat s-o respecte.', s: { obiecte: CONST } },
  { c: 'B', q: { text: 'Ce este o constituție?', var: ['legea cea mai importantă a statului', 'un castel regal', 'o poezie despre unire'], corect: 'legea cea mai importantă a statului', bine: 'Bravo! Constituția arată cum se conduce statul.', rau: 'Constituția este legea cea mai importantă: arată cum se conduce statul.' }, s: { obiecte: CONST } },

  // Războiul de Independență
  { cap: 3, c: 'B', poza: 'arata', t: 'Independent înseamnă liber, fără să asculte de altă țară. România voia să nu mai asculte de Imperiul Otoman și să nu-i mai plătească tribut.', s: { obiecte: INDEP } },
  { c: 'B', poza: 'arata', t: 'În o mie opt sute șaptezeci și șapte, între Rusia și Imperiul Otoman a început un război. Pe nouă mai, în Parlament, Mihail Kogălniceanu a spus: Suntem independenți, suntem națiune de sine stătătoare!', s: { obiecte: MAI } },
  { c: 'B', q: { text: 'Cine a anunțat independența în Parlament?', var: ['Mihail Kogălniceanu', 'Carol Davila', 'Vasile Alecsandri'], corect: 'Mihail Kogălniceanu', bine: 'Bravo! Kogălniceanu a rostit cuvintele: Suntem independenți!', rau: 'Davila era medic, iar Alecsandri, poet. Independența a fost anunțată în Parlament de Mihail Kogălniceanu.' }, s: { obiecte: MAI } },
  { c: 'B', poza: 'arata', t: 'Independența trebuia apărată. Armata română a trecut Dunărea și a luptat alături de armata rusă, iar Carol a fost chiar în fruntea armatei. La Grivița și la Plevna, curajul soldaților români a uimit toată Europa.', s: { obiecte: ARMATA } },
  { c: 'B', poza: 'arata', t: 'Mulți soldați erau dorobanți, oșteni veniți de la sate. Purtau pene de curcan la căciulă, de aceea li se spunea curcani. Vasile Alecsandri a scris despre ei poezia Peneș Curcanul, iar pictorul Nicolae Grigorescu i-a pictat.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Cum se numeau mulți dintre soldații români din 1877?', rostit: 'Cum se numeau mulți dintre soldații români din o mie opt sute șaptezeci și șapte?', var: ['dorobanți', 'cavaleri', 'gladiatori'], corect: 'dorobanți', bine: 'Corect! Dorobanții, numiți și curcani, după penele de la căciulă.', rau: 'Soldații veniți de la sate se numeau dorobanți. Li se spunea și curcani.' }, s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'În o mie opt sute șaptezeci și opt, marile puteri ale Europei au recunoscut independența României. Tot atunci, Dobrogea a revenit României, iar țara a avut din nou ieșire la Marea Neagră.', s: { obiecte: RECUNOSC } },
  { c: 'B', q: { text: 'Ce ținut a revenit României în 1878?', rostit: 'Ce ținut a revenit României în o mie opt sute șaptezeci și opt?', var: ['Dobrogea', 'Transilvania', 'Bucovina'], corect: 'Dobrogea', bine: 'Bravo! Cu Dobrogea, România a avut ieșire la Marea Neagră.', rau: 'Transilvania și Bucovina s-au unit abia în o mie nouă sute optsprezece. În o mie opt sute șaptezeci și opt a revenit Dobrogea.' }, s: { obiecte: RECUNOSC } },

  // Regele Carol I
  { cap: 4, c: 'B', poza: 'arata', t: 'În o mie opt sute optzeci și unu, România a devenit regat, iar Carol a devenit primul ei rege, Carol I. Coroana lui a fost făcută din oțelul unui tun de la Plevna, în amintirea curajului soldaților.', s: { obiecte: REGAT } },
  { c: 'B', q: { text: 'Din ce era făcută coroana regelui Carol I?', var: ['din oțel', 'din aur', 'din lemn'], corect: 'din oțel', bine: 'Corect! Oțelul unui tun de la Plevna amintea de curajul soldaților.', rau: 'Coroana lui Carol a fost făcută din oțel, nu din aur, în amintirea soldaților de la Plevna.' }, s: { obiecte: REGAT } },
  { c: 'B', poza: 'arata', t: 'Carol a domnit patruzeci și opt de ani, cea mai lungă domnie din istoria României. În vremea lui, țara s-a modernizat: s-au construit căi ferate, porturi, școli și spitale.', s: { obiecte: MODERN } },
  { c: 'B', poza: 'arata', t: 'Inginerul Anghel Saligny a construit podul de la Cernavodă, peste Dunăre, unul dintre cele mai lungi poduri din Europa de atunci. Iar la Sinaia, Carol a construit Castelul Peleș, unul dintre primele castele din Europa luminate cu electricitate.', s: { obiecte: CONSTR } },
  { c: 'B', q: { text: 'Cine a construit podul de la Cernavodă?', var: ['Anghel Saligny', 'Carol Davila', 'Nicolae Grigorescu'], corect: 'Anghel Saligny', bine: 'Bravo! Inginerul Anghel Saligny.', rau: 'Davila era medic, iar Grigorescu, pictor. Podul a fost construit de inginerul Anghel Saligny.' }, s: { obiecte: CONSTR } },
  { c: 'B', q: { text: 'În ce oraș se află Castelul Peleș?', var: ['Sinaia', 'Constanța', 'Iași'], corect: 'Sinaia', bine: 'Corect! Castelul Peleș este la Sinaia, în munți.', rau: 'Castelul Peleș, construit de Carol I, se află la Sinaia.' }, s: { obiecte: cu(CONSTR, 'k2', { lumina: true }) } },

  // Medicul Carol Davila
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, celălalt Carol. Carol Davila a venit din Franța în o mie opt sute cincizeci și trei, ca medic. A rămas în țară toată viața și a organizat spitalele și îngrijirea bolnavilor.', s: { obiecte: DAVILA } },
  { c: 'B', poza: 'arata', t: 'În o mie opt sute cincizeci și șapte, a deschis la București o școală de medicină, ca să se pregătească medici români. Azi, Universitatea de Medicină din București îi poartă numele.', s: { obiecte: cu(DAVILA, 'd3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce a deschis Carol Davila la București, în 1857?', rostit: 'Ce a deschis Carol Davila la București, în o mie opt sute cincizeci și șapte?', var: ['o școală de medicină', 'un castel', 'o cale ferată'], corect: 'o școală de medicină', bine: 'Corect! Acolo s-au pregătit medici români.', rau: 'Davila a deschis o școală de medicină, ca să se pregătească medici români.' }, s: { obiecte: DAVILA } },
  { c: 'B', poza: 'arata', t: 'În războiul de independență, Davila a condus îngrijirea soldaților bolnavi și răniți, cu medici, surori și căruțe-ambulanță. A ajutat și la crearea Crucii Roșii în România, care îi ajută pe oameni la necaz.', s: { obiecte: DAVILA2 } },
  { c: 'B', poza: 'arata', t: 'Împreună cu soția lui, Ana, a avut grijă de azilul Elena Doamna, un cămin unde fetițele rămase fără părinți primeau o casă și învățătură.', s: { obiecte: AZIL } },
  { c: 'B', q: { text: 'La crearea cărei organizații a ajutat Carol Davila?', var: ['Crucea Roșie', 'Liga Sfântă', 'breasla fierarilor'], corect: 'Crucea Roșie', bine: 'Bravo! Crucea Roșie ajută și azi oamenii aflați la necaz.', rau: 'Davila a ajutat la crearea Crucii Roșii în România.' }, s: { obiecte: DAVILA2 } },
  { c: 'B', q: { text: 'Ce era azilul Elena Doamna?', var: ['un cămin pentru fetițe fără părinți', 'un castel regal', 'o școală de soldați'], corect: 'un cămin pentru fetițe fără părinți', bine: 'Corect! Davila și soția lui, Ana, au avut grijă de el.', rau: 'Azilul Elena Doamna era un cămin pentru fetițele rămase fără părinți.' }, s: { obiecte: AZIL } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm pe axa timpului, cu pasul de un deceniu. Întâi școala de medicină a lui Davila, din o mie opt sute cincizeci și șapte, apoi venirea lui Carol, din o mie opt sute șaizeci și șase.', s: { obiecte: [AXA, ...A57(true), ...A66(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug independența, din o mie opt sute șaptezeci și șapte, regatul, din o mie opt sute optzeci și unu, și podul de la Cernavodă, terminat în o mie opt sute nouăzeci și cinci.', s: { obiecte: [AXA, ...A57(), ...A66(), ...A77(true), ...A81(true), ...A95(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la venirea lui Carol (1866) până la independență (1877)?', rostit: 'Câți ani au trecut de la venirea lui Carol, în o mie opt sute șaizeci și șase, până la independență, în o mie opt sute șaptezeci și șapte?', var: [11, 21, 7], corect: 11, bine: 'Corect! O mie opt sute șaptezeci și șapte minus o mie opt sute șaizeci și șase fac unsprezece ani.', rau: 'Scădem: o mie opt sute șaptezeci și șapte minus o mie opt sute șaizeci și șase fac unsprezece ani.' }, s: { obiecte: [AXA, ...A57(), ...A66(true), ...A77(true), ...A81(), ...A95(), ...LEG] } },
  { c: 'B', q: { text: 'Carol a domnit din 1866 până în 1914. Câți ani?', rostit: 'Carol a domnit din o mie opt sute șaizeci și șase până în o mie nouă sute paisprezece. Câți ani?', var: [48, 58, 38], corect: 48, bine: 'Bravo! Patruzeci și opt de ani: cea mai lungă domnie din istoria României.', rau: 'Scădem: o mie nouă sute paisprezece minus o mie opt sute șaizeci și șase fac patruzeci și opt.' } },
  { c: 'B', poza: 'arata', t: 'Acum sortăm: ce ține de regele Carol I și ce ține de medicul Carol Davila?', s: { obiecte: SORT } },
  { c: 'B', q: { text: 'Coroana de oțel ține de:', var: ['Carol I', 'Carol Davila'], corect: 'Carol I', bine: 'Corect! Carol I: Peleș și coroana de oțel. Davila: Crucea Roșie și școala de medicină.', rau: 'Coroana a fost a regelui Carol I. Davila e legat de Crucea Roșie și de școala de medicină.' }, s: { obiecte: cu(SORT, ['o3', 'o5'], { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu-i încurcăm pe cei doi Caroli. Carol I a fost regele, Carol Davila a fost medicul. Au trăit în aceeași vreme, dar au avut vieți foarte diferite.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: independența a fost proclamată în o mie opt sute șaptezeci și șapte, de România, și recunoscută în o mie opt sute șaptezeci și opt, de marile puteri. Sunt doi pași diferiți.', s: { obiecte: DOI_ANI } },
  { c: 'B', q: { text: 'În 1878, independența României a fost:', rostit: 'În o mie opt sute șaptezeci și opt, independența României a fost:', var: ['recunoscută de Europa', 'proclamată în Parlament', 'pierdută'], corect: 'recunoscută de Europa', bine: 'Bravo! Proclamată în o mie opt sute șaptezeci și șapte, recunoscută în o mie opt sute șaptezeci și opt.', rau: 'În Parlament a fost proclamată în o mie opt sute șaptezeci și șapte. În o mie opt sute șaptezeci și opt a fost recunoscută de Europa.' }, s: { obiecte: DOI_ANI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Carol nu a fost rege de la început. Din o mie opt sute șaizeci și șase a fost domnitor, iar rege a devenit abia în o mie opt sute optzeci și unu, după independență.', s: { obiecte: DOMN_REGE } },
  { c: 'B', q: { text: 'În 1866, Carol a venit în țară ca:', rostit: 'În o mie opt sute șaizeci și șase, Carol a venit în țară ca:', var: ['domnitor', 'rege'], corect: 'domnitor', bine: 'Corect! Rege a devenit abia în o mie opt sute optzeci și unu.', rau: 'Întâi a fost domnitor. Rege a devenit în o mie opt sute optzeci și unu.' }, s: { obiecte: DOMN_REGE } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Carol I, independență și Carol Davila.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['1866: Carol, prinț din familia Hohenzollern, devine domnitor; constituția.', '9 mai 1877: Kogălniceanu proclamă independența în Parlament.', 'Dorobanții, la Grivița și Plevna; Carol în fruntea armatei.', '1878: independența recunoscută; Dobrogea revine României.', '1881: regatul; Carol I, coroana de oțel; 48 de ani de domnie.', 'Căi ferate, podul de la Cernavodă (Anghel Saligny), Castelul Peleș.', 'Carol Davila: școala de medicină (1857), îngrijirea soldaților, Crucea Roșie.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['independență: țara se conduce singură', 'a proclama: a anunța public', 'constituție: legea cea mai importantă a statului', 'dorobanț: oștean venit de la sat', 'regat: țară condusă de un rege', 'azil: cămin pentru cei fără sprijin'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'În 1866, Carol, prinț din familia germană Hohenzollern, a devenit domnitor al României; tot atunci, țara a primit o constituție.',
    'Independența înseamnă că țara se conduce singură. A fost proclamată pe 9 mai 1877 de Mihail Kogălniceanu, în Parlament.',
    'Armata română, cu Carol în frunte și cu mulți dorobanți, a luptat cu mult curaj la Grivița și la Plevna.',
    'În 1878, marile puteri au recunoscut independența, iar Dobrogea a revenit României.',
    'În 1881, România a devenit regat; Carol I a fost încoronat cu o coroană de oțel. A domnit 48 de ani.',
    'În vremea lui Carol I s-au construit căi ferate, podul de la Cernavodă (Anghel Saligny) și Castelul Peleș.',
    'Carol Davila, medic venit din Franța: școala de medicină din București (1857), îngrijirea soldaților în 1877, Crucea Roșie.',
  ],
  cuvinte: [
    { cuvant: 'independență', sens: 'situația unei țări care se conduce singură' },
    { cuvant: 'a proclama', sens: 'a anunța public, oficial' },
    { cuvant: 'constituție', sens: 'legea cea mai importantă a unui stat' },
    { cuvant: 'dorobanț', sens: 'oștean venit de la sat' },
    { cuvant: 'regat', sens: 'țară condusă de un rege' },
  ],
  intrebari: [
    { q: 'Când a fost proclamată independența și de cine?', r: 'Pe 9 mai 1877, în Parlament, de Mihail Kogălniceanu.' },
    { q: 'Când a devenit România regat?', r: 'În 1881; Carol I a fost primul rege.' },
    { q: 'Ce a făcut Carol Davila pentru țară?', r: 'A deschis școala de medicină, a îngrijit soldații în 1877 și a ajutat la crearea Crucii Roșii.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Carol I: regele independenței. Carol Davila: medicul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce meserie a avut Carol Davila?', null, 'medic', ['inginer', 'pictor'], 'Carol Davila a fost medic.'),
    e('Unde se află Castelul Peleș?', null, 'la Sinaia', ['la Constanța', 'la Iași'], 'Castelul Peleș este la Sinaia.'),
    e('Ce înseamnă „independență”?', null, 'țara se conduce singură', ['țara plătește tribut', 'țara are un castel'], 'O țară independentă nu ascultă de altă țară.'),
    e('Din ce familie făcea parte Carol I?', null, 'Hohenzollern', ['Corvin', 'Basarab'], 'Carol venea din familia germană Hohenzollern.'),
    // mediu
    e('Cine a rostit în Parlament „Suntem independenți”?', null, 'Mihail Kogălniceanu', ['Carol Davila', 'Anghel Saligny'], 'Mihail Kogălniceanu, pe nouă mai o mie opt sute șaptezeci și șapte.'),
    e('Cum li se mai spunea dorobanților?', null, 'curcani', ['cavaleri', 'pașoptiști'], 'Purtau pene de curcan la căciulă.'),
    e('Ce ținut a revenit României după independență?', null, 'Dobrogea', ['Transilvania', 'Basarabia'], 'Dobrogea a revenit României în o mie opt sute șaptezeci și opt.'),
    e('Cine a pictat dorobanții din 1877?', 'Cine a pictat dorobanții din o mie opt sute șaptezeci și șapte?', 'Nicolae Grigorescu', ['Vasile Alecsandri', 'Carol Davila'], 'Pictorul Nicolae Grigorescu a fost alături de armată.'),
    e('Peste ce râu este podul de la Cernavodă?', null, 'Dunărea', ['Oltul', 'Mureșul'], 'Podul lui Anghel Saligny trece peste Dunăre.'),
    e('De ce era coroana lui Carol I din oțel?', null, 'în amintirea soldaților de la Plevna', ['aurul era prea scump', 'era mai ușoară'], 'Coroana a fost făcută din oțelul unui tun de la Plevna.'),
    // de gândire
    e('În ce ordine s-au petrecut?', null, 'proclamarea, recunoașterea, regatul', ['regatul, proclamarea, recunoașterea', 'recunoașterea, regatul, proclamarea'], 'O mie opt sute șaptezeci și șapte, o mie opt sute șaptezeci și opt, o mie opt sute optzeci și unu.'),
    e('De ce au adus românii un prinț străin?', null, 'pentru sprijinul Europei și ca să nu mai fie certuri', ['nu mai era nimeni în țară', 'știa să construiască poduri'], 'Un prinț străin nu era de partea niciunei familii de boieri.'),
    e('Cât a domnit Carol I?', null, 'patruzeci și opt de ani', ['opt ani', 'o sută de ani'], 'Din o mie opt sute șaizeci și șase până în o mie nouă sute paisprezece.'),
    e('Ce leagă Crucea Roșie de războiul din 1877?', 'Ce leagă Crucea Roșie de războiul din o mie opt sute șaptezeci și șapte?', 'îngrijirea soldaților bolnavi și răniți', ['construirea podurilor', 'pictarea tablourilor'], 'Davila a organizat îngrijirea soldaților.'),
  ];
}
