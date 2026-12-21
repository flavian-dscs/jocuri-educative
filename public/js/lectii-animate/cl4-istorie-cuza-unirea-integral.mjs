// Istorie, clasa a IV-a (varianta Integrală): Alexandru Ioan Cuza și Unirea — toată lecția de la școală, spusă concis.
// Ce știm deja: unirea lui Mihai (1600); principatele Moldova și Țara Românească, cu aceeași limbă; tributul către Imperiul
// Otoman, marile puteri; Transilvania în Imperiul Austriac. Drumul spre Unire: pașoptiștii, divanurile ad-hoc (1857),
// „Hora Unirii” (Vasile Alecsandri), marile puteri cer doi domni. Dubla alegere: Cuza, colonel din Moldova; 5 ianuarie 1859
// la Iași, 24 ianuarie 1859 la București; Principatele Unite. România cea nouă: Mihail Kogălniceanu; 1862: un guvern, o
// adunare, capitala București, numele România. Reformele: pământ pentru țărani și legea școlii (1864: școala primară
// obligatorie și gratuită), universitățile din Iași (1860) și București (1864), alte legi; 1866: Cuza părăsește domnia,
// Unirea rămâne. Exersăm: axa 1855 – 1870, intervale, secolul. Capcane: Mica Unire ≠ Marea Unire, un singur om ales de
// două ori, Cuza domn nu rege, de ce 24 ianuarie. Varianta De bază: cl4-istorie-cuza-unirea. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cuza-unirea-integral', baza: 'cl4-istorie-cuza-unirea', titlu: 'Alexandru Ioan Cuza și Unirea', icon: '🤝', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cuza-unirea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Drumul spre Unire', 'Dubla alegere', 'România cea nouă', 'Reformele lui Cuza', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '🤝', 'Unirea Principatelor', 200, 140, 100), ob('s2', '🎩', 'Alexandru Ioan Cuza', 430, 140, 100), et('s3', '24 ianuarie 1859', 312, 290, '#fde68a', 24)];
const MIHAI = [ob('h1', '⚔️', '1600: Mihai Viteazul', 170, 130, 90), ob('h2', '⏳', 'unirea a durat câteva luni', 460, 130, 90), et('h3', 'prima unire a celor trei țări', 312, 290, '#fffbea', 20)];
const DOUA = [et('d1', 'Moldova', 200, 110, '#bbf7d0', 24), et('d2', 'Țara Românească', 440, 110, '#bfdbfe', 24), et('d3', 'aceeași limbă, aceleași obiceiuri', 312, 200, '#ffffff', 20), et('d4', 'PRINCIPAT: țară condusă de un domn (principe)', 312, 270, '#fffbea', 17), et('d5', 'Transilvania: în Imperiul Austriac', 312, 320, '#fecaca', 17)];
const PUTERI0 = [ob('p1', '💰', 'tribut către Imperiul Otoman', 170, 130, 90), ob('p2', '🌍', 'marile puteri ale Europei', 460, 130, 90), et('p3', 'principatele nu hotărau singure', 312, 290, '#fecaca', 20)];

// Drumul spre Unire
const PASOPT = [ob('w0', '🧑‍🎓', 'pașoptiștii, 1848', 170, 130, 90), ob('w01', '💭', 'visul: o singură țară', 460, 130, 90), et('w02', 'PAȘOPTIȘTI: cei care au cerut schimbări în 1848', 312, 290, '#fffbea', 17)];
const DORINTA = [ob('w1', '🏛️', 'divanurile ad-hoc, 1857', 170, 120, 90), ob('w2', '💃', 'Alecsandri: „Hora Unirii”', 460, 120, 90), et('w3', 'un singur stat, cu numele România', 312, 260, '#fde68a', 20), et('w4', '„Hai să dăm mână cu mână...”', 312, 315, '#fffbea', 18)];
const PUTERI = [ob('q1', '🌍', 'marile puteri', 170, 130, 90), ob('q2', '✌️', 'doi domni, două guverne', 460, 130, 90), et('q3', 'regula: fiecare țară își alege domnul', 312, 290, '#fecaca', 19)];

// Dubla alegere
const CUZA = [ob('c1', '🎖️', 'colonel din Moldova', 170, 130, 90), ob('c2', '🎩', 'cinstit și curajos', 460, 130, 90), et('c3', 'Alexandru Ioan Cuza', 312, 290, '#fde68a', 24)];
const ALEGERE = [ob('a1', '🗳️', 'Iași, 5 ianuarie 1859', 170, 130, 90), ob('a2', '🗳️', 'București, 24 ianuarie 1859', 460, 130, 90), et('a3', 'DUBLA ALEGERE: același domn, Cuza', 312, 290, '#bbf7d0', 21)];
const UNITE = [ob('u0', '🤝', 'un singur domn', 170, 130, 90), ob('u01', '🌍', 'marile puteri acceptă', 460, 130, 90), et('u02', 'PRINCIPATELE UNITE', 312, 290, '#bbf7d0', 24)];

// România cea nouă
const KOGA = [ob('k1', '🎩', 'Cuza', 170, 130, 90), ob('k2', '📜', 'Mihail Kogălniceanu, prim-ministru', 460, 130, 90), et('k3', 'împreună au pregătit marile schimbări', 312, 290, '#fffbea', 19)];
const ROMANIA = [ob('r1', '🏛️', 'un guvern, o adunare', 112, 130, 80), ob('r2', '🏙️', 'capitala: București', 312, 130, 80), ob('r3', '🇷🇴', 'numele: România', 512, 130, 80), et('r4', '1862: unirea deplină', 312, 290, '#fde68a', 22)];

// Reformele lui Cuza
const REF0 = [ob('f0', '🌾', 'țăranii primesc pământ', 170, 130, 90), ob('f01', '📜', '1864', 460, 130, 90), et('f02', 'REFORMĂ: schimbare mare, care modernizează țara', 312, 290, '#fffbea', 17)];
const REFORME = [ob('f1', '🏫', 'școala primară obligatorie și gratuită', 170, 130, 90), ob('f2', '👧', 'pentru băieți și fete', 460, 130, 90), et('f3', 'legea școlii, 1864', 312, 290, '#bbf7d0', 22)];
const UNIV = [ob('u1', '🎓', 'Iași, 1860', 200, 130, 100), ob('u2', '🎓', 'București, 1864', 430, 130, 100), et('u3', 'primele universități ale țării', 312, 290, '#fffbea', 20)];
const ALTE = [ob('l1', '⛪', 'pământurile mănăstirilor, la stat', 112, 130, 80), ob('l2', '⚖️', 'legi noi', 312, 130, 80), ob('l3', '🛡️', 'o armată a țării unite', 512, 130, 80), et('l4', 'o țară modernă', 312, 290, '#fde68a', 22)];
const PLECARE = [ob('e1', '👋', '1866: Cuza părăsește domnia', 170, 130, 90), ob('e2', '🤝', 'Unirea rămâne', 460, 130, 90), et('e3', 'după el vine domnitorul Carol', 312, 290, '#bbf7d0', 21)];

// Exersăm: axa 1855 – 1870, pas de cinci ani
const X1 = 50, P1 = 170, x1 = (an) => Math.round(X1 + ((an - 1855) / 5) * P1);
const AXA = { k: 'axa', img: axaImg(['1855', '1860', '1865', '1870'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const E57 = (l = false) => pe('e57', '🏛️', '1857', x1(1857), l), E59 = (l = false) => pe('e59', '🤝', '1859', x1(1859), l), E62 = (l = false) => pe('e62', '🏙️', '1862', x1(1862), l), E64 = (l = false) => pe('e64', '🏫', '1864', x1(1864), l), E66 = (l = false) => pe('e66', '👋', '1866', x1(1866), l);
const LEG = [et('n1', '1857: divanurile ad-hoc cer unirea', 312, 36, '#fffbea', 15), et('n2', '1859: dubla alegere', 312, 68, '#fffbea', 15), et('n3', '1862: un guvern, capitala București', 312, 100, '#fffbea', 15), et('n4', '1864: legea școlii, pământ pentru țărani', 312, 132, '#fffbea', 15)];

// Capcane
const ALB = (w, y) => ({ k: 'alb' + y, w, x: 312, y, m: 17, c: '#ffffff' });
const DOUA_UNIRI = [et('m1', '1859: Unirea Principatelor („Mica Unire”)', 312, 80, '#bfdbfe', 19), ALB('Moldova + Țara Românească', 130), et('m2', '1918: Marea Unire', 312, 210, '#bbf7d0', 19), ALB('și Transilvania, Basarabia, Bucovina...', 260)];
const DOMN = [ob('g1', '🎩', 'Cuza: domn', 170, 130, 90), ob('g2', '👑', 'Carol I: primul rege, mai târziu', 460, 130, 90), et('g3', 'Cuza: DOMN, nu rege', 312, 290, '#fecaca', 22)];
const ZILE = [et('z1', '5 ianuarie: ales la Iași (Moldova)', 312, 90, '#fffbea', 19), et('z2', '24 ianuarie: ales și la București', 312, 150, '#fffbea', 19), et('z3', 'abia atunci unirea s-a împlinit', 312, 250, '#bbf7d0', 20), et('z4', '24 ianuarie: Ziua Unirii Principatelor', 312, 310, '#fde68a', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre Alexandru Ioan Cuza și Unirea Principatelor: cum s-au unit Moldova și Țara Românească, cum s-a născut numele România și ce schimbări a adus Cuza.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La școală, pe douăzeci și patru ianuarie, toți jucăm Hora Unirii. De ce atunci?' },
  { c: 'B', poza: 'arata', t: 'Pentru că pe douăzeci și patru ianuarie o mie opt sute cincizeci și nouă s-a făcut Unirea Principatelor. Iar hora, în care toți se țin de mână, e chiar semnul unirii.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: în o mie șase sute, Mihai Viteazul a unit pentru prima dată cele trei țări românești. Unirea lui a durat însă doar câteva luni.', s: { obiecte: MIHAI } },
  { c: 'B', poza: 'arata', t: 'Peste mai bine de două sute de ani, Moldova și Țara Românească erau tot două țări separate, fiecare cu domnul ei. Le spunem principate. Oamenii vorbeau aceeași limbă și aveau aceleași obiceiuri. Transilvania făcea parte atunci din Imperiul Austriac.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce erau principatele?', var: ['țări conduse de un domn', 'orașe cu ziduri', 'corăbii mari'], corect: 'țări conduse de un domn', bine: 'Corect! Moldova și Țara Românească erau principate, fiecare cu domnul ei.', rau: 'Principatele erau țări conduse de un domn, numit și principe.' }, s: { obiecte: cu(DOUA, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a unit primul cele trei țări românești, în 1600?', rostit: 'Cine a unit primul cele trei țări românești, în o mie șase sute?', var: ['Mihai Viteazul', 'Alexandru Ioan Cuza', 'Ștefan cel Mare'], corect: 'Mihai Viteazul', bine: 'Bravo! Cuza a venit mult mai târziu.', rau: 'Prima unire, în o mie șase sute, a fost a lui Mihai Viteazul.' }, s: { obiecte: MIHAI } },
  { c: 'B', poza: 'arata', t: 'Principatele nu hotărau singure tot. Plăteau încă tribut Imperiului Otoman, iar marile puteri ale Europei, țările cele mai puternice, se amestecau în treburile lor.', s: { obiecte: PUTERI0 } },

  // Drumul spre Unire
  { cap: 2, c: 'B', poza: 'arata', t: 'Ideea unirii era veche. Tinerii învățați care au cerut schimbări în o mie opt sute patruzeci și opt, numiți pașoptiști, visau la o singură țară a românilor.', s: { obiecte: PASOPT } },
  { c: 'B', poza: 'arata', t: 'În o mie opt sute cincizeci și șapte, în fiecare principat s-au ales adunări, numite divanuri ad-hoc. Amândouă au cerut unirea într-un singur stat, cu numele România.', s: { obiecte: DORINTA } },
  { c: 'B', poza: 'arata', t: 'Poetul Vasile Alecsandri a scris atunci Hora Unirii: Hai să dăm mână cu mână, cei cu inima română! Versurile s-au cântat în toată țara.', s: { obiecte: cu(DORINTA, 'w2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a scris „Hora Unirii”?', var: ['Vasile Alecsandri', 'Ion Creangă', 'Mihail Kogălniceanu'], corect: 'Vasile Alecsandri', bine: 'Corect! Poetul Vasile Alecsandri.', rau: 'Hora Unirii a fost scrisă de poetul Vasile Alecsandri.' }, s: { obiecte: DORINTA } },
  { c: 'B', poza: 'arata', t: 'Marile puteri au hotărât însă ca principatele să rămână două, fiecare cu domnul și guvernul ei. Le-au lăsat doar câteva lucruri în comun.', s: { obiecte: PUTERI } },
  { c: 'B', q: { text: 'Ce au cerut divanurile ad-hoc în 1857?', rostit: 'Ce au cerut divanurile ad-hoc în o mie opt sute cincizeci și șapte?', var: ['unirea într-un singur stat', 'despărțirea pentru totdeauna', 'mutarea capitalei la mare'], corect: 'unirea într-un singur stat', bine: 'Bravo! Și au cerut ca noul stat să se numească România.', rau: 'Adunările din ambele principate au cerut unirea într-un singur stat, numit România.' }, s: { obiecte: DORINTA } },
  { c: 'C', poza: 'gandeste', t: 'Și atunci cum s-au mai unit, dacă marile puteri ziceau că nu?' },

  // Dubla alegere
  { cap: 3, c: 'B', poza: 'arata', t: 'Românii au găsit o soluție isteață. Totul a pornit de la Alexandru Ioan Cuza, un colonel din Moldova, cinstit și curajos, care fusese și el printre pașoptiști.', s: { obiecte: CUZA } },
  { c: 'B', poza: 'arata', t: 'Pe cinci ianuarie o mie opt sute cincizeci și nouă, la Iași, adunarea Moldovei l-a ales domn. Pe douăzeci și patru ianuarie, la București, adunarea Țării Românești l-a ales tot pe el!', s: { obiecte: ALEGERE } },
  { c: 'B', poza: 'arata', t: 'Regula spunea doar că fiecare țară își alege domnul, nu că trebuie să fie doi oameni diferiți. Cu același domn, cele două țări erau unite. Aceasta este dubla alegere.', s: { obiecte: cu(ALEGERE, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce i se spune „dubla alegere”?', var: ['Cuza a fost ales în ambele țări', 's-au ales doi domni', 'alegerea s-a făcut de două ori la Iași'], corect: 'Cuza a fost ales în ambele țări', bine: 'Bravo! Același om a fost ales de două ori: în Moldova și în Țara Românească.', rau: 'Nu au fost doi domni. Același om, Cuza, a fost ales de ambele țări.' }, s: { obiecte: ALEGERE } },
  { c: 'B', q: { text: 'Unde a fost ales Cuza pe 24 ianuarie 1859?', rostit: 'Unde a fost ales Cuza pe douăzeci și patru ianuarie o mie opt sute cincizeci și nouă?', var: ['la București', 'la Iași', 'la Alba Iulia'], corect: 'la București', bine: 'Corect! La Iași fusese ales pe cinci ianuarie.', rau: 'Pe cinci ianuarie a fost ales la Iași, iar pe douăzeci și patru ianuarie, la București.' }, s: { obiecte: ALEGERE } },
  { c: 'B', poza: 'arata', t: 'Până la urmă, marile puteri au acceptat alegerea. Noul stat s-a numit la început Principatele Unite.', s: { obiecte: UNITE } },

  // România cea nouă
  { cap: 4, c: 'B', poza: 'arata', t: 'Cuza a avut sfetnici pricepuți. Cel mai cunoscut a fost Mihail Kogălniceanu, istoric și om politic, care i-a fost și prim-ministru.', s: { obiecte: KOGA } },
  { c: 'B', poza: 'arata', t: 'În o mie opt sute șaizeci și doi, unirea a devenit deplină: un singur guvern, o singură adunare și o singură capitală, București. Noul stat a început să fie numit România.', s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Ce s-a întâmplat în 1862?', rostit: 'Ce s-a întâmplat în o mie opt sute șaizeci și doi?', var: ['un singur guvern, capitala București', 'Marea Unire', 'prima alegere a lui Cuza'], corect: 'un singur guvern, capitala București', bine: 'Corect! Atunci unirea a devenit deplină.', rau: 'Cuza fusese ales în o mie opt sute cincizeci și nouă. În o mie opt sute șaizeci și doi, țara a avut un singur guvern și capitala la București.' }, s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Cine a fost cel mai cunoscut sfetnic al lui Cuza?', var: ['Mihail Kogălniceanu', 'Vasile Goldiș', 'Grigore Ureche'], corect: 'Mihail Kogălniceanu', bine: 'Bravo! Kogălniceanu i-a fost și prim-ministru.', rau: 'Sfetnicul cel mai cunoscut al lui Cuza a fost Mihail Kogălniceanu.' }, s: { obiecte: KOGA } },

  // Reformele lui Cuza
  { cap: 5, c: 'B', poza: 'arata', t: 'Cuza a făcut multe reforme, adică schimbări mari, care au modernizat țara. Prin legea din o mie opt sute șaizeci și patru, țăranii, care munceau pământul boierilor, au primit pământ al lor.', s: { obiecte: REF0 } },
  { c: 'B', poza: 'arata', t: 'Tot în o mie opt sute șaizeci și patru, legea școlii a hotărât ca școala primară să fie obligatorie și gratuită, pentru toți copiii, băieți și fete.', s: { obiecte: REFORME } },
  { c: 'B', poza: 'arata', t: 'S-au deschis și primele universități ale țării: la Iași, în o mie opt sute șaizeci, și la București, în o mie opt sute șaizeci și patru. Universitatea din Iași poartă azi numele lui Cuza.', s: { obiecte: UNIV } },
  { c: 'B', poza: 'arata', t: 'Au mai fost și alte schimbări: pământurile mănăstirilor au trecut în stăpânirea statului, s-au făcut legi noi și o singură armată pentru țara unită.', s: { obiecte: ALTE } },
  { c: 'B', q: { text: 'Ce a hotărât legea școlii din 1864?', rostit: 'Ce a hotărât legea școlii din o mie opt sute șaizeci și patru?', var: ['școala primară obligatorie și gratuită', 'școala doar pentru boieri', 'închiderea școlilor'], corect: 'școala primară obligatorie și gratuită', bine: 'Bravo! Pentru toți copiii, băieți și fete.', rau: 'Legea lui Cuza a deschis școala pentru toți: primară, obligatorie și gratuită.' }, s: { obiecte: REFORME } },
  { c: 'B', q: { text: 'Ce au primit țăranii prin reforma lui Cuza?', var: ['pământ', 'castele', 'corăbii'], corect: 'pământ', bine: 'Corect! Țăranii au primit pământ al lor.', rau: 'Țăranii munceau pământul boierilor. Prin reforma lui Cuza au primit pământ al lor.' }, s: { obiecte: REF0 } },
  { c: 'B', poza: 'arata', t: 'Nu toți au fost mulțumiți de schimbări. În o mie opt sute șaizeci și șase, Cuza a fost silit să părăsească domnia și a plecat din țară. Dar Unirea a rămas, iar după el a venit domnitorul Carol.', s: { obiecte: PLECARE } },
  { c: 'B', q: { text: 'Ce s-a întâmplat cu Unirea după plecarea lui Cuza?', var: ['a rămas', 's-a destrămat', 'a durat doar câteva luni'], corect: 'a rămas', bine: 'Corect! Spre deosebire de unirea lui Mihai, Unirea Principatelor a rămas.', rau: 'Unirea lui Mihai a durat câteva luni. Unirea Principatelor a rămas și după plecarea lui Cuza.' }, s: { obiecte: PLECARE } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului. Aici, între două liniuțe vecine sunt doar cinci ani. Începem cu divanurile ad-hoc, din o mie opt sute cincizeci și șapte, și dubla alegere, din o mie opt sute cincizeci și nouă.', s: { obiecte: [AXA, ...E57(true), ...E59(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu: guvernul unic, în o mie opt sute șaizeci și doi, și legea școlii, în o mie opt sute șaizeci și patru.', s: { obiecte: [AXA, ...E57(), ...E59(), ...E62(true), ...E64(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la dubla alegere (1859) până la legea școlii (1864)?', rostit: 'Câți ani au trecut de la dubla alegere, din o mie opt sute cincizeci și nouă, până la legea școlii, din o mie opt sute șaizeci și patru?', var: [5, 15, 3], corect: 5, bine: 'Corect! O mie opt sute șaizeci și patru minus o mie opt sute cincizeci și nouă fac cinci ani.', rau: 'Scădem: o mie opt sute șaizeci și patru minus o mie opt sute cincizeci și nouă fac cinci ani.' }, s: { obiecte: [AXA, ...E57(), ...E59(true), ...E62(), ...E64(true), ...LEG] } },
  { c: 'B', q: { text: 'Cât a domnit Cuza (1859 – 1866)?', rostit: 'Cât a domnit Cuza, de la o mie opt sute cincizeci și nouă până la o mie opt sute șaizeci și șase?', var: ['șapte ani', 'șaptezeci de ani', 'un an'], corect: 'șapte ani', bine: 'Bravo! Doar șapte ani, dar plini de schimbări importante.', rau: 'O mie opt sute șaizeci și șase minus o mie opt sute cincizeci și nouă fac șapte ani.' }, s: { obiecte: [AXA, ...E57(), ...E59(true), ...E62(), ...E64(), ...E66(true), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1859 face parte din secolul:', rostit: 'Anul o mie opt sute cincizeci și nouă face parte din secolul:', var: ['al nouăsprezecelea', 'al optsprezecelea', 'al douăzecilea'], corect: 'al nouăsprezecelea', bine: 'Corect! Tăiem ultimele două cifre, rămâne optsprezece, adunăm unu: secolul al nouăsprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne optsprezece. Adunăm unu și obținem secolul al nouăsprezecelea.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: Unirea Principatelor nu este Marea Unire. În o mie opt sute cincizeci și nouă s-au unit doar Moldova și Țara Românească. De aceea i se spune și Mica Unire. Transilvania s-a unit abia în o mie nouă sute optsprezece.', s: { obiecte: DOUA_UNIRI } },
  { c: 'B', q: { text: 'Transilvania a făcut parte din Unirea Principatelor din 1859?', rostit: 'Transilvania a făcut parte din Unirea Principatelor din o mie opt sute cincizeci și nouă?', var: ['nu, abia la Marea Unire', 'da, încă de atunci'], corect: 'nu, abia la Marea Unire', bine: 'Corect! Transilvania s-a unit în o mie nouă sute optsprezece.', rau: 'Unirea Principatelor a cuprins doar Moldova și Țara Românească. Transilvania s-a unit la Marea Unire, în o mie nouă sute optsprezece.' }, s: { obiecte: DOUA_UNIRI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la dubla alegere nu au fost aleși doi domni. A fost un singur om, Alexandru Ioan Cuza, ales de două ori. Și încă ceva: Cuza a fost domn, nu rege. Primul rege al României va fi Carol I, mai târziu.', s: { obiecte: DOMN } },
  { c: 'B', q: { text: 'Alexandru Ioan Cuza a fost:', var: ['domn', 'rege', 'împărat'], corect: 'domn', bine: 'Bravo! Primul rege al României a fost Carol I.', rau: 'Cuza a fost domn. Primul rege al României a fost Carol I.' }, s: { obiecte: DOMN } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Cuza a fost ales întâi pe cinci ianuarie, la Iași. Dar Ziua Unirii este douăzeci și patru ianuarie, pentru că abia atunci, la București, a fost ales în ambele țări.', s: { obiecte: ZILE } },
  { c: 'B', q: { text: 'De ce sărbătorim Unirea pe 24 ianuarie, nu pe 5 ianuarie?', rostit: 'De ce sărbătorim Unirea pe douăzeci și patru ianuarie, nu pe cinci ianuarie?', var: ['atunci a fost ales și la București', 'atunci s-a născut Cuza', 'atunci s-a scris Hora Unirii'], corect: 'atunci a fost ales și la București', bine: 'Corect! Abia atunci același domn conducea ambele țări.', rau: 'Pe cinci ianuarie fusese ales doar în Moldova. Pe douăzeci și patru ianuarie a fost ales și la București: atunci s-a împlinit unirea.' }, s: { obiecte: ZILE } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Cuza și Unire.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['1857: divanurile ad-hoc cer unirea; „Hora Unirii”, de Vasile Alecsandri.', '1859: dubla alegere – 5 ianuarie la Iași, 24 ianuarie la București.', 'Același domn pentru ambele țări: Alexandru Ioan Cuza.', '1862: un guvern, capitala București, numele România.', '1864: pământ pentru țărani; școala primară obligatorie și gratuită.', 'Universitățile din Iași (1860) și București (1864). Sfetnic: Kogălniceanu.', '1866: Cuza pleacă, Unirea rămâne. Mica Unire nu e Marea Unire.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['principat: țară condusă de un domn (principe)', 'pașoptiști: cei care au cerut schimbări în 1848', 'divan ad-hoc: adunare aleasă ca să spună ce vor oamenii', 'dubla alegere: același domn, ales în două țări', 'reformă: schimbare mare, care modernizează țara', 'mari puteri: cele mai puternice țări ale Europei'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Moldova și Țara Românească, două principate cu aceeași limbă și aceleași obiceiuri, își doreau unirea.',
    'În 1857, divanurile ad-hoc au cerut unirea într-un singur stat, numit România; Vasile Alecsandri a scris „Hora Unirii”.',
    'Dubla alegere: Alexandru Ioan Cuza a fost ales domn la Iași (5 ianuarie 1859) și la București (24 ianuarie 1859).',
    'În 1862, țara a avut un singur guvern și capitala la București; noul stat s-a numit România.',
    'Reformele lui Cuza (1864): țăranii au primit pământ, iar școala primară a devenit obligatorie și gratuită.',
    'S-au deschis universitățile din Iași (1860) și București (1864). Sfetnicul lui Cuza: Mihail Kogălniceanu.',
    'În 1866, Cuza a părăsit domnia, dar Unirea a rămas. 24 ianuarie este Ziua Unirii Principatelor.',
  ],
  cuvinte: [
    { cuvant: 'principat', sens: 'țară condusă de un domn (principe)' },
    { cuvant: 'pașoptiști', sens: 'cei care au cerut schimbări în anul 1848' },
    { cuvant: 'divan ad-hoc', sens: 'adunare aleasă ca să spună ce doresc oamenii' },
    { cuvant: 'dubla alegere', sens: 'alegerea aceluiași domn în ambele principate' },
    { cuvant: 'reformă', sens: 'schimbare mare, care modernizează o țară' },
  ],
  intrebari: [
    { q: 'Ce a fost dubla alegere?', r: 'Alegerea lui Cuza ca domn și în Moldova (5 ianuarie 1859), și în Țara Românească (24 ianuarie 1859).' },
    { q: 'Ce s-a schimbat în 1862?', r: 'Un singur guvern, capitala București și numele România.' },
    { q: 'Numește două reforme ale lui Cuza.', r: 'Pământ pentru țărani; școala primară obligatorie și gratuită (1864).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cuza: dubla alegere în o mie opt sute cincizeci și nouă; reformele din o mie opt sute șaizeci și patru.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cine a fost ales domn în ambele principate?', null, 'Alexandru Ioan Cuza', ['Mihai Viteazul', 'Ștefan cel Mare'], 'Alexandru Ioan Cuza a fost ales la Iași și la București.'),
    e('Cine a scris „Hora Unirii”?', null, 'Vasile Alecsandri', ['Ion Creangă', 'Mihai Eminescu'], 'Poetul Vasile Alecsandri a scris Hora Unirii.'),
    e('Care a devenit capitala țării unite?', null, 'București', ['Iași', 'Cluj'], 'Bucureștiul a devenit capitala în o mie opt sute șaizeci și doi.'),
    e('Ce principate s-au unit în 1859?', 'Ce principate s-au unit în o mie opt sute cincizeci și nouă?', 'Moldova și Țara Românească', ['Moldova și Transilvania', 'Banatul și Dobrogea'], 'Unirea Principatelor: Moldova și Țara Românească.'),
    // mediu
    e('Unde a fost ales Cuza prima dată, pe 5 ianuarie 1859?', 'Unde a fost ales Cuza prima dată, pe cinci ianuarie o mie opt sute cincizeci și nouă?', 'la Iași', ['la București', 'la Craiova'], 'Întâi la Iași, apoi la București.'),
    e('Cum se numea cel mai cunoscut sfetnic al lui Cuza?', null, 'Mihail Kogălniceanu', ['Nicolae Bălcescu', 'Grigore Ureche'], 'Mihail Kogălniceanu i-a fost și prim-ministru.'),
    e('Ce au primit țăranii în 1864?', 'Ce au primit țăranii în o mie opt sute șaizeci și patru?', 'pământ', ['castele', 'corăbii'], 'Prin reforma lui Cuza, țăranii au primit pământ.'),
    e('Ce universitate poartă numele lui Cuza?', null, 'cea din Iași', ['cea din Cluj', 'cea din Timișoara'], 'Universitatea din Iași se numește Alexandru Ioan Cuza.'),
    e('Cum se numeau adunările din 1857 care au cerut unirea?', 'Cum se numeau adunările din o mie opt sute cincizeci și șapte care au cerut unirea?', 'divanuri ad-hoc', ['bresle', 'obști'], 'Divanurile ad-hoc au cerut unirea și numele România.'),
    e('Cine a venit la conducerea țării după Cuza?', null, 'Carol', ['Mihai Viteazul', 'Ferdinand'], 'După Cuza a venit domnitorul Carol, viitorul rege Carol I.'),
    // de gândire
    e('De ce a fost isteață dubla alegere?', null, 'regula nu cerea doi oameni diferiți', ['marile puteri au cerut-o', 'Cuza avea un frate geamăn'], 'Regula spunea doar că fiecare țară își alege domnul.'),
    e('Care unire a fost prima, în timp?', null, 'Unirea Principatelor', ['Marea Unire'], 'O mie opt sute cincizeci și nouă e înainte de o mie nouă sute optsprezece.'),
    e('Prin ce se deosebește Unirea lui Cuza de unirea lui Mihai?', null, 'a rămas, nu a durat doar câteva luni', ['a cuprins și Transilvania', 'a fost mai veche'], 'Unirea lui Mihai a durat câteva luni; Unirea Principatelor a rămas.'),
    e('Cine putea merge gratuit la școala primară după legea din 1864?', 'Cine putea merge gratuit la școala primară după legea din o mie opt sute șaizeci și patru?', 'toți copiii, băieți și fete', ['doar copiii boierilor', 'doar băieții'], 'Școala primară a devenit obligatorie și gratuită pentru toți.'),
  ];
}
