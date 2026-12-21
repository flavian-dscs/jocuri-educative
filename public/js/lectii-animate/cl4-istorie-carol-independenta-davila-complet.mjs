// Istorie, clasa a IV-a (varianta Completă): Carol I și independența; Carol Davila, pe larg. De ce un prinț străin
// (sprijinul Europei, fără certuri pentru tron); Carol de Hohenzollern vine în 1866, călătorind pe ascuns; independența:
// 9 mai 1877, Mihail Kogălniceanu în Parlament („Suntem independenți”), dorobanții la Plevna și Grivița, Carol în fruntea
// armatei, „Peneș Curcanul” (Alecsandri) și tablourile lui Nicolae Grigorescu; 1878: recunoașterea, Dobrogea; 1881:
// regatul, coroana de oțel; modernizarea (căi ferate, podul de la Cernavodă – Anghel Saligny, Peleș); Carol Davila: medic
// venit din Franța (1853), școala de medicină (1857), îngrijirea soldaților în 1877, Crucea Roșie, Ana Davila, azilul Elena
// Doamna; exersăm: axa 1850 – 1900, durata domniei; capcane: cei doi Caroli, proclamată ≠ recunoscută, domnitor apoi rege;
// aplicăm: Crucea Roșie azi și ce putem face noi. Fără descrieri de lupte.
// Varianta De bază: cl4-istorie-carol-independenta-davila. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-carol-independenta-davila-complet', baza: 'cl4-istorie-carol-independenta-davila', titlu: 'Carol I și independența. Carol Davila', icon: '👑', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-carol-independenta-davila'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '👑', 'Carol I', 200, 140, 100), ob('s2', '🩺', 'Carol Davila', 430, 140, 100), et('s3', 'doi Caroli, doi oameni importanți', 312, 290, '#fde68a', 20)];
const DECE = [ob('w1', '🤝', 'sprijinul Europei', 170, 130, 90), ob('w2', '🚫', 'fără certuri pentru tron', 460, 130, 90), et('w3', 'de ce un prinț dintr-o familie domnitoare străină', 312, 290, '#fffbea', 18)];

// Descoperim
const CAROL = [ob('c1', '🇩🇪', 'familia Hohenzollern', 112, 130, 80), ob('c2', '🚢', 'pe Dunăre, pe ascuns, 1866', 312, 130, 80), ob('c3', '👑', 'domnitor la 27 de ani', 512, 130, 80), et('c4', 'Carol vine în România', 312, 290, '#fde68a', 22)];
const INDEP = [ob('i1', '⛓️', 'înainte: ascultă de Imperiul Otoman', 170, 130, 90), ob('i2', '🕊️', 'apoi: țară liberă', 460, 130, 90), et('i3', 'INDEPENDENȚĂ = țara se conduce singură', 312, 290, '#bbf7d0', 20)];
const MAI = [ob('m1', '🏛️', 'Parlamentul, 9 mai 1877', 170, 130, 90), ob('m2', '📜', 'Mihail Kogălniceanu', 460, 130, 90), et('m3', '„Suntem independenți, suntem națiune de sine stătătoare!”', 312, 290, '#fffbea', 16)];
const ARMATA = [ob('a1', '🎖️', 'dorobanții', 112, 130, 80), ob('a2', '🏔️', 'Plevna, Grivița', 312, 130, 80), ob('a3', '👑', 'Carol, în fruntea armatei', 512, 130, 80), et('a4', 'curaj care a uimit Europa', 312, 290, '#fde68a', 21)];
const SURSE = [ob('b1', '📜', 'Alecsandri: „Peneș Curcanul”', 170, 130, 90), ob('b2', '🖼️', 'Nicolae Grigorescu: tablouri', 460, 130, 90), et('b3', 'poezii și picturi despre dorobanți', 312, 290, '#fffbea', 20)];
const RECUNOSC = [ob('r1', '📜', '1878: recunoscută de Europa', 112, 130, 80), ob('r2', '🌊', 'Dobrogea revine României', 312, 130, 80), ob('r3', '👑', '1881: regat; coroana de oțel', 512, 130, 80), et('r4', 'după independență', 312, 290, '#bbf7d0', 22)];
const CONSTR = [ob('k1', '🚂', 'căi ferate', 112, 130, 80), ob('k2', '🌉', 'podul de la Cernavodă: Anghel Saligny', 312, 130, 80), ob('k3', '🏰', 'Castelul Peleș, cu lumină electrică', 512, 130, 80), et('k4', 'o țară care se modernizează', 312, 290, '#fffbea', 21)];
const DAVILA = [ob('d1', '🇫🇷', 'venit din Franța, 1853', 112, 130, 80), ob('d2', '🏥', 'spitale organizate', 312, 130, 80), ob('d3', '🎓', 'școala de medicină, 1857', 512, 130, 80), et('d4', 'Carol Davila, medic', 312, 290, '#fde68a', 22)];
const DAVILA2 = [ob('e1', '🚑', 'îngrijirea soldaților, 1877', 112, 130, 80), ob('e2', '➕', 'Crucea Roșie', 312, 130, 80), ob('e3', '👧', 'azilul Elena Doamna, pentru fetițe', 512, 130, 80), et('e4', 'ajutat de soția lui, Ana Davila', 312, 290, '#bbf7d0', 20)];

// Exersăm: axa 1850 – 1900, pas de un deceniu
const X1 = 40, P1 = 110, x1 = (an) => Math.round(X1 + ((an - 1850) / 10) * P1);
const AXA = { k: 'axa', img: axaImg(['1850', '1860', '1870', '1880', '1890', '1900'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const A57 = (l = false) => pe('a57', '🎓', '1857', x1(1857), l), A66 = (l = false) => pe('a66', '🚢', '1866', x1(1866), l), A77 = (l = false) => pe('a77', '🕊️', '1877', x1(1877) - 6, l), A81 = (l = false) => pe('a81', '👑', '1881', x1(1881) + 14, l, 150), A95 = (l = false) => pe('a95', '🌉', '1895', x1(1895), l);
const LEG = [et('l1', '1857: școala de medicină a lui Davila', 312, 36, '#fffbea', 15), et('l2', '1866: Carol vine în România', 312, 68, '#fffbea', 15), et('l3', '1877: independența', 312, 100, '#fffbea', 15)];
const SORT = [et('o1', 'Castelul Peleș', 160, 60, '#ffffff', 18), et('o2', 'Crucea Roșie', 460, 60, '#ffffff', 18), et('o3', 'regele independenței', 160, 120, '#ffffff', 18), et('o4', 'școala de medicină', 460, 120, '#ffffff', 18), et('o5', 'CAROL I', 160, 250, '#fde68a', 24), et('o6', 'CAROL DAVILA', 460, 250, '#bbf7d0', 24)];

// Capcane și Aplicăm
const DOI_ANI = [et('p1', '1877: independența PROCLAMATĂ (de România)', 312, 100, '#fffbea', 19), et('p2', '1878: independența RECUNOSCUTĂ (de Europa)', 312, 170, '#fffbea', 19), et('p3', 'doi pași diferiți', 312, 270, '#fecaca', 22)];
const AZI = [ob('z1', '➕', 'Crucea Roșie ajută și azi', 112, 130, 80), ob('z2', '🧸', 'strângem haine și jucării', 312, 130, 80), ob('z3', '🩹', 'învățăm primul ajutor', 512, 130, 80), et('z4', 'și noi putem ajuta', 312, 290, '#bbf7d0', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îi cunoaștem pe doi oameni cu același prenume: regele Carol I, în vremea căruia România a devenit independentă, și medicul Carol Davila, care a vindecat și a ajutat mii de oameni.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce au adus românii un prinț din altă țară?' },
  { c: 'B', poza: 'arata', t: 'Pentru două motive. Un prinț dintr-o familie domnitoare cunoscută aducea sprijinul Europei. Și, fiind străin, nu era de partea niciunei familii de boieri, așa că se terminau certurile pentru tron.', s: { obiecte: DECE } },
  { c: 'B', q: { text: 'De ce au adus românii un prinț străin?', var: ['pentru sprijinul Europei și ca să nu mai fie certuri', 'pentru că nu mai era nimeni în țară', 'pentru că știa să construiască poduri'], corect: 'pentru sprijinul Europei și ca să nu mai fie certuri', bine: 'Corect! Un prinț străin aducea sprijin și nu era de partea nimănui.', rau: 'Prințul străin aducea sprijinul Europei și punea capăt certurilor dintre boieri pentru tron.' }, s: { obiecte: DECE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Carol făcea parte din familia germană Hohenzollern. În o mie opt sute șaizeci și șase, a călătorit pe ascuns, cu un nume fals, până la Dunăre, iar de acolo a ajuns la București. Avea douăzeci și șapte de ani.', s: { obiecte: CAROL } },
  { c: 'B', poza: 'arata', t: 'România trebuia încă să asculte de Imperiul Otoman și să-i plătească bani. Pe nouă mai o mie opt sute șaptezeci și șapte, în Parlament, Mihail Kogălniceanu a spus: Suntem independenți, suntem națiune de sine stătătoare!', s: { obiecte: MAI } },
  { c: 'B', q: { text: 'Cine a anunțat independența în Parlament?', var: ['Mihail Kogălniceanu', 'Carol Davila', 'Vasile Alecsandri'], corect: 'Mihail Kogălniceanu', bine: 'Bravo! Mihail Kogălniceanu a rostit cuvintele: Suntem independenți!', rau: 'Davila era medic, iar Alecsandri, poet. Independența a fost anunțată în Parlament de Mihail Kogălniceanu.' }, s: { obiecte: MAI } },
  { c: 'B', poza: 'arata', t: 'Libertatea trebuia apărată. Soldații români, mulți dintre ei dorobanți veniți de la sate, au plecat la luptă, iar Carol a fost chiar în fruntea armatei. La Plevna și la Grivița, curajul lor a uimit toată Europa.', s: { obiecte: ARMATA } },
  { c: 'B', poza: 'arata', t: 'Despre acești eroi s-au scris poezii, ca Peneș Curcanul, de Vasile Alecsandri. Pictorul Nicolae Grigorescu a fost alături de armată și a pictat dorobanții. Poeziile și tablourile sunt și ele surse despre acea vreme.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'În o mie opt sute șaptezeci și opt, marile puteri ale Europei au recunoscut independența, iar Dobrogea a revenit României. În o mie opt sute optzeci și unu, România a devenit regat. Coroana lui Carol a fost făcută din oțel, în amintirea soldaților de la Plevna.', s: { obiecte: RECUNOSC } },
  { c: 'B', q: { text: 'Din ce era făcută coroana regelui Carol I?', var: ['din oțel', 'din aur', 'din lemn'], corect: 'din oțel', bine: 'Corect! Coroana de oțel amintea de curajul soldaților de la Plevna.', rau: 'Coroana lui Carol a fost făcută din oțel, nu din aur, în amintirea soldaților de la Plevna.' }, s: { obiecte: cu(RECUNOSC, 'r3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În cei patruzeci și opt de ani de domnie, țara s-a schimbat mult. S-au construit căi ferate și podul de la Cernavodă, peste Dunăre, proiectat de inginerul Anghel Saligny. La Sinaia, Carol a construit Castelul Peleș, unul dintre primele castele din Europa luminate cu electricitate.', s: { obiecte: CONSTR } },
  { c: 'B', poza: 'arata', t: 'Acum, celălalt Carol. Carol Davila a venit din Franța în o mie opt sute cincizeci și trei, ca medic. A organizat spitalele, iar în o mie opt sute cincizeci și șapte a deschis la București o școală de medicină, ca să se pregătească medici români.', s: { obiecte: DAVILA } },
  { c: 'B', poza: 'arata', t: 'În vremea războiului de independență, Davila a organizat îngrijirea soldaților bolnavi și răniți, cu medici, asistente și căruțe-ambulanță. A ajutat la crearea Crucii Roșii în România. Împreună cu soția lui, Ana, a avut grijă de azilul Elena Doamna, un cămin pentru fetițele rămase fără părinți.', s: { obiecte: DAVILA2 } },
  { c: 'B', q: { text: 'Ce era azilul Elena Doamna?', var: ['un cămin pentru fetițe fără părinți', 'un castel regal', 'o școală de soldați'], corect: 'un cămin pentru fetițe fără părinți', bine: 'Bravo! Davila și soția lui, Ana, au avut grijă de fetițele rămase fără părinți.', rau: 'Azilul Elena Doamna era un cămin pentru fetițele rămase fără părinți.' }, s: { obiecte: cu(DAVILA2, 'e3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm pe axa timpului, cu pasul de un deceniu. Întâi școala de medicină a lui Davila, din o mie opt sute cincizeci și șapte, apoi venirea lui Carol, din o mie opt sute șaizeci și șase.', s: { obiecte: [AXA, ...A57(true), ...A66(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug independența, din o mie opt sute șaptezeci și șapte, regatul, din o mie opt sute optzeci și unu, și podul de la Cernavodă, din o mie opt sute nouăzeci și cinci.', s: { obiecte: [AXA, ...A57(), ...A66(), ...A77(true), ...A81(true), ...A95(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la venirea lui Carol (1866) până la independență (1877)?', rostit: 'Câți ani au trecut de la venirea lui Carol, în o mie opt sute șaizeci și șase, până la independență, în o mie opt sute șaptezeci și șapte?', var: [11, 21, 7], corect: 11, bine: 'Corect! O mie opt sute șaptezeci și șapte minus o mie opt sute șaizeci și șase fac unsprezece ani.', rau: 'Scădem: o mie opt sute șaptezeci și șapte minus o mie opt sute șaizeci și șase fac unsprezece ani.' }, s: { obiecte: [AXA, ...A57(), ...A66(true), ...A77(true), ...A81(), ...A95(), ...LEG] } },
  { c: 'B', q: { text: 'Carol a domnit din 1866 până în 1914. Câți ani?', rostit: 'Carol a domnit din o mie opt sute șaizeci și șase până în o mie nouă sute paisprezece. Câți ani?', var: [48, 58, 38], corect: 48, bine: 'Bravo! O mie nouă sute paisprezece minus o mie opt sute șaizeci și șase fac patruzeci și opt de ani.', rau: 'Scădem: o mie nouă sute paisprezece minus o mie opt sute șaizeci și șase fac patruzeci și opt.' } },
  { c: 'B', poza: 'arata', t: 'Acum sortăm: ce ține de regele Carol I și ce ține de medicul Carol Davila?', s: { obiecte: SORT } },
  { c: 'B', q: { text: 'Crucea Roșie ține de:', var: ['Carol Davila', 'Carol I'], corect: 'Carol Davila', bine: 'Corect! Medicul Davila a ajutat la crearea Crucii Roșii în România.', rau: 'Crucea Roșie îngrijește oamenii, iar la crearea ei a ajutat medicul Carol Davila.' }, s: { obiecte: cu(SORT, 'o2', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu-i încurcăm pe cei doi Caroli. Carol I a fost regele, Carol Davila a fost medicul. Au trăit în aceeași vreme, dar au avut vieți foarte diferite.', s: { obiecte: SORT } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: independența a fost proclamată în o mie opt sute șaptezeci și șapte, de România, și recunoscută în o mie opt sute șaptezeci și opt, de marile puteri. Sunt doi pași diferiți.', s: { obiecte: DOI_ANI } },
  { c: 'B', q: { text: 'În 1878, independența României a fost:', rostit: 'În o mie opt sute șaptezeci și opt, independența României a fost:', var: ['recunoscută de Europa', 'proclamată în Parlament', 'pierdută'], corect: 'recunoscută de Europa', bine: 'Bravo! Proclamată în o mie opt sute șaptezeci și șapte, recunoscută în o mie opt sute șaptezeci și opt.', rau: 'În Parlament a fost proclamată în o mie opt sute șaptezeci și șapte. În o mie opt sute șaptezeci și opt a fost recunoscută de Europa.' }, s: { obiecte: DOI_ANI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Carol nu a fost rege de la început. Din o mie opt sute șaizeci și șase a fost domnitor, iar rege a devenit abia în o mie opt sute optzeci și unu, după independență.', s: { obiecte: RECUNOSC } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Crucea Roșie, la care a lucrat Davila, ajută și azi oamenii aflați în nevoie: după inundații, cutremure sau alte necazuri. Și copiii pot ajuta: la strângerea de haine și jucării sau învățând primul ajutor.', s: { obiecte: AZI } },
  { c: 'C', poza: 'bucuros', t: 'La școală am adus cărți și jucării pentru copiii dintr-un sat inundat!' },
  { c: 'B', q: { text: 'Ce poți face tu, ca Davila, pentru cei aflați în nevoie?', var: ['să ajut la o strângere de haine și jucării', 'să nu-mi pese', 'să râd de ei'], corect: 'să ajut la o strângere de haine și jucării', bine: 'Foarte bine! Fiecare ajutor contează, chiar și unul mic.', rau: 'Davila ne-a arătat că e important să-i ajutăm pe alții. Poți ajuta, de exemplu, la o strângere de haine și jucării.' }, s: { obiecte: cu(AZI, 'z2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și dacă ajungi la Sinaia, vizitează Castelul Peleș. Acolo îți vei aminti de regele care a domnit cel mai mult în istoria României.', s: { obiecte: CONSTR } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei doi Caroli.', s: { obiecte: [], card: { titlu: '⭐ Carol I, independența și Carol Davila', randuri: ['Carol I: domnitor din 1866, rege din 1881; 48 de ani de domnie.', '9 mai 1877: Kogălniceanu proclamă independența; dorobanții, la Plevna.', '1878: independența recunoscută; Dobrogea revine României.', 'Peleș, căi ferate, podul de la Cernavodă.', 'Carol Davila: școala de medicină, Crucea Roșie, azilul pentru fetițe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Carol I: regele independenței. Carol Davila: medicul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce meserie a avut Carol Davila?', null, 'medic', ['inginer', 'pictor'], 'Carol Davila a fost medic.'),
    b('Ce înseamnă „independent”?', null, 'liber, se conduce singur', ['bogat', 'foarte mare'], 'O țară independentă se conduce singură.'),
    b('Unde a construit Carol I Castelul Peleș?', null, 'la Sinaia', ['la Iași', 'la Brașov'], 'Castelul Peleș este la Sinaia.'),
    // mediu
    e('În ce an a devenit România regat?', null, 1881, [1866, 1877], 'În o mie opt sute optzeci și unu, Carol a devenit rege.'),
    e('Cine a pictat dorobanții din războiul de independență?', null, 'Nicolae Grigorescu', ['Anghel Saligny', 'Mihail Kogălniceanu'], 'Pictorul Nicolae Grigorescu a fost alături de armată.'),
    e('Cine a proiectat podul de la Cernavodă?', null, 'Anghel Saligny', ['Carol Davila', 'Vasile Alecsandri'], 'Inginerul Anghel Saligny a proiectat podul.'),
    // de gândire
    e('De ce a fost făcută coroana din oțel?', null, 'în amintirea soldaților de la Plevna', ['pentru că aurul se terminase', 'ca să fie mai ușoară'], 'Coroana de oțel amintea de curajul soldaților.'),
    e('Ce s-a întâmplat întâi?', null, 'proclamarea independenței', ['recunoașterea independenței'], 'Proclamată în o mie opt sute șaptezeci și șapte, recunoscută în o mie opt sute șaptezeci și opt.'),
  ];
}
