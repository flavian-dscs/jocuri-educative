// Istorie, clasa a IV-a (varianta Completă): Ferdinand și Marea Unire, pe larg. Ferdinand I (rege 1914 – 1927), nepotul
// lui Carol I, „cel Loial” și „Întregitorul”, regina Maria; promisiunea făcută soldaților: pământ și dreptul de vot; anul
// 1918: Sfatul Țării la Chișinău (Basarabia, 27 martie), Congresul de la Cernăuți (Bucovina, 28 noiembrie), Marea Adunare
// Națională de la Alba Iulia (1 decembrie: Transilvania, Banatul, Crișana, Maramureșul; peste o sută de mii de oameni;
// Vasile Goldiș citește hotărârea; drepturi pentru toate popoarele care trăiesc acolo); România Mare; încoronarea din 1922;
// exersăm: axa lunilor anului 1918, harta; capcane: 1 Decembrie ≠ 24 Ianuarie, Marea Unire nu a fost într-o singură zi,
// încoronarea abia în 1922, unirea au hotărât-o oamenii; aplicăm: 1 Decembrie la școală, tricolorul.
// Varianta De bază: cl4-istorie-ferdinand-marea-unire. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-ferdinand-marea-unire-complet', baza: 'cl4-istorie-ferdinand-marea-unire', titlu: 'Ferdinand și Marea Unire', icon: '🇷🇴', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-ferdinand-marea-unire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t, 15)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '👑', 'regele Ferdinand', 200, 140, 100), ob('s2', '🇷🇴', 'Marea Unire', 430, 140, 100), et('s3', '1918: toți românii, într-o singură țară', 312, 290, '#fde68a', 20)];
const MARE = (lum = []) => [et('m1', 'Transilvania', 250, 80, '#fde68a', 19), et('m2', 'Bucovina', 440, 45, '#bbf7d0', 19), et('m3', 'Basarabia', 550, 120, '#bbf7d0', 19), et('m4', 'Moldova', 420, 120, '#bbf7d0', 19), et('m5', 'Țara Românească', 320, 190, '#bfdbfe', 19), et('m6', 'Dobrogea', 520, 210, '#bfdbfe', 19), et('m7', 'Banat', 110, 150, '#fde68a', 19), et('m8', 'ROMÂNIA MARE', 312, 300, '#fecaca', 26)]
  .map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o));

// Descoperim
const FERDINAND = [ob('f1', '👴', 'nepotul lui Carol I', 112, 130, 80), ob('f2', '👑', 'rege: 1914 – 1927', 312, 130, 80), ob('f3', '👸', 'soția lui: regina Maria', 512, 130, 80), et('f4', 'Ferdinand I', 312, 290, '#fde68a', 24)];
const LOIAL = [ob('l1', '🇩🇪', 'familia lui: germană', 170, 130, 90), ob('l2', '🇷🇴', 'a ales binele României', 460, 130, 90), et('l3', 'Ferdinand „cel Loial”', 312, 290, '#bbf7d0', 24)];
const PROMISIUNE = [ob('p1', '🌾', 'pământ pentru țărani', 170, 130, 90), ob('p2', '🗳️', 'dreptul de vot', 460, 130, 90), et('p3', 'promisiunea regelui pentru soldați, ținută după război', 312, 290, '#fffbea', 17)];
const BASARABIA = [ob('b1', '🏛️', 'Sfatul Țării, Chișinău', 170, 130, 90), ob('b2', '📅', '27 martie 1918', 460, 130, 90), et('b3', 'Basarabia votează unirea cu România', 312, 290, '#bbf7d0', 20)];
const BUCOVINA = [ob('c1', '🏛️', 'Congresul, Cernăuți', 170, 130, 90), ob('c2', '📅', '28 noiembrie 1918', 460, 130, 90), et('c3', 'Bucovina hotărăște unirea cu România', 312, 290, '#bbf7d0', 20)];
const ALBA = [ob('a1', '🏰', 'Alba Iulia', 112, 130, 80), ob('a2', '👥', 'peste o sută de mii de oameni', 312, 130, 80), ob('a3', '📜', 'Vasile Goldiș citește hotărârea', 512, 130, 80), et('a4', '1 decembrie 1918: Marea Adunare Națională', 312, 290, '#fde68a', 19)];
const DREPTURI = [ob('d1', '📜', 'hotărârea de la Alba Iulia', 170, 130, 90), ob('d2', '🤝', 'drepturi pentru toate popoarele', 460, 130, 90), et('d3', 'maghiari, sași, șvabi, evrei... din Transilvania', 312, 290, '#bbf7d0', 18)];
const INCORONARE = [ob('i1', '👑', 'Ferdinand și Maria', 170, 130, 90), ob('i2', '⛪', 'Alba Iulia, 1922', 460, 130, 90), et('i3', 'Ferdinand „Întregitorul”', 312, 290, '#fffbea', 22)];

// Exersăm: axa lunilor anului 1918
const X1 = 40, P1 = 50, x1 = (luna) => Math.round(X1 + (luna - 1) * P1);
const AXA = { k: 'axa', img: axaImg(['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'nov', 'dec'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const BA = (l = false) => pe('ba', '🏛️', 'Basarabia', x1(3), l), BU = (l = false) => pe('bu', '🏛️', 'Bucovina', x1(11) - 10, l, 150), TR = (l = false) => pe('tr', '🏰', 'Transilvania', x1(12) - 12, l);
const T1918 = et('t0', 'anul 1918, lună cu lună', 312, 40, '#fde68a', 20);

// Capcane și Aplicăm
const DOUA_ZILE = [et('z1', '24 ianuarie: Unirea Principatelor (1859)', 312, 100, '#fffbea', 19), et('z2', '1 decembrie: Marea Unire (1918) – Ziua Națională', 312, 170, '#bbf7d0', 19), et('z3', 'două sărbători diferite', 312, 270, '#fecaca', 22)];
const TRICOLOR = [ob('r1', '🟦', 'albastru', 170, 130, 80), ob('r2', '🟨', 'galben', 312, 130, 80), ob('r3', '🟥', 'roșu', 454, 130, 80), et('r4', 'tricolorul: albastru lângă lance', 312, 290, '#fde68a', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi ajungem la cel mai important an din istoria României moderne: o mie nouă sute optsprezece, anul Marii Uniri. Și îl cunoaștem pe regele care a condus atunci țara, Ferdinand.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am învățat deja despre unirea lui Mihai și despre Unirea Principatelor. Ce a fost diferit acum?' },
  { c: 'B', poza: 'arata', t: 'Acum s-au unit cu România toate ținuturile locuite de români care erau încă despărțite de ea: Basarabia, Bucovina, Transilvania, Banatul, Crișana și Maramureșul. Iar unirea a rămas până azi. Așa s-a născut România Mare.', s: { obiecte: MARE(['m1', 'm2', 'm3', 'm7']) } },
  { c: 'B', q: { text: 'Cum s-a numit țara după unirea din 1918?', rostit: 'Cum s-a numit țara după unirea din o mie nouă sute optsprezece?', var: ['România Mare', 'Țara Românească', 'Principatele Unite'], corect: 'România Mare', bine: 'Corect! După Marea Unire, țara a fost numită România Mare.', rau: 'Țara Românească e mult mai veche. După Marea Unire, țara a fost numită România Mare.' }, s: { obiecte: MARE(['m8']) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ferdinand era nepotul regelui Carol I. A devenit rege în o mie nouă sute paisprezece și a domnit până în o mie nouă sute douăzeci și șapte. Soția lui a fost regina Maria, mama răniților.', s: { obiecte: FERDINAND } },
  { c: 'B', poza: 'arata', t: 'Familia lui Ferdinand era germană, iar Germania era în tabăra cealaltă a războiului. Ferdinand a ales totuși binele României și a hotărât ca țara să lupte pentru unire. De aceea i se spune Ferdinand cel Loial.', s: { obiecte: LOIAL } },
  { c: 'B', poza: 'arata', t: 'În anii grei ai războiului, regele le-a promis soldaților, mulți dintre ei țărani, că vor primi pământ și dreptul de a vota. După război, promisiunea a fost ținută.', s: { obiecte: PROMISIUNE } },
  { c: 'B', q: { text: 'Ce le-a promis regele Ferdinand soldaților?', var: ['pământ și dreptul de vot', 'castele și corăbii', 'o călătorie în America'], corect: 'pământ și dreptul de vot', bine: 'Bravo! Iar după război, promisiunea a fost ținută.', rau: 'Regele le-a promis soldaților pământ și dreptul de a vota, iar promisiunea a fost ținută după război.' }, s: { obiecte: PROMISIUNE } },
  { c: 'B', poza: 'arata', t: 'Unirea s-a făcut pas cu pas, prin hotărârea oamenilor din fiecare ținut. Primul a fost Basarabia. Pe douăzeci și șapte martie o mie nouă sute optsprezece, la Chișinău, adunarea numită Sfatul Țării a votat unirea cu România.', s: { obiecte: BASARABIA } },
  { c: 'B', poza: 'arata', t: 'Pe douăzeci și opt noiembrie, la Cernăuți, un congres al Bucovinei a hotărât și el unirea cu România.', s: { obiecte: BUCOVINA } },
  { c: 'B', poza: 'arata', t: 'Pe întâi decembrie, la Alba Iulia, a avut loc Marea Adunare Națională. Au venit peste o sută de mii de oameni, cu steaguri tricolore. Vasile Goldiș a citit hotărârea: Transilvania, Banatul, Crișana și Maramureșul se unesc cu România.', s: { obiecte: ALBA } },
  { c: 'B', q: { text: 'Ce adunare a votat unirea Basarabiei?', var: ['Sfatul Țării', 'Parlamentul de la București', 'breasla croitorilor'], corect: 'Sfatul Țării', bine: 'Corect! Sfatul Țării, la Chișinău, pe douăzeci și șapte martie.', rau: 'Unirea Basarabiei a fost votată de Sfatul Țării, la Chișinău.' }, s: { obiecte: BASARABIA } },
  { c: 'B', poza: 'arata', t: 'Hotărârea de la Alba Iulia promitea drepturi și libertate pentru toate popoarele care trăiau în Transilvania: maghiari, sași, șvabi, evrei și alții. Noua țară trebuia să fie casa tuturor.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'În o mie nouă sute douăzeci și doi, Ferdinand și Maria au fost încoronați la Alba Iulia, ca regi ai României Mari. Pentru că în vremea lui țara s-a întregit, Ferdinand este numit și Întregitorul.', s: { obiecte: INCORONARE } },
  { c: 'B', q: { text: 'Ce promitea hotărârea de la Alba Iulia pentru popoarele din Transilvania?', var: ['drepturi și libertate pentru toate', 'să plece din țară', 'să vorbească o singură limbă'], corect: 'drepturi și libertate pentru toate', bine: 'Bravo! România Mare trebuia să fie casa tuturor celor care trăiau în ea.', rau: 'Hotărârea de la Alba Iulia promitea drepturi și libertate pentru toate popoarele din Transilvania.' }, s: { obiecte: DREPTURI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm unirile anului o mie nouă sute optsprezece pe o axă a lunilor. Basarabia, în martie, stă aproape de început.', s: { obiecte: [AXA, T1918, ...BA(true)] } },
  { c: 'C', poza: 'gandeste', t: 'Bucovina vine în noiembrie, iar Transilvania în decembrie, chiar la sfârșitul anului!', s: { obiecte: [AXA, T1918, ...BA(), ...BU(true), ...TR(true)] } },
  { c: 'B', q: { text: 'Care unire a avut loc ultima în anul 1918?', rostit: 'Care unire a avut loc ultima în anul o mie nouă sute optsprezece?', var: ['a Transilvaniei', 'a Basarabiei', 'a Bucovinei'], corect: 'a Transilvaniei', bine: 'Corect! Pe întâi decembrie, la Alba Iulia, chiar la sfârșitul anului.', rau: 'Ordinea: Basarabia în martie, Bucovina în noiembrie, Transilvania în decembrie. Ultima a fost Transilvania.' }, s: { obiecte: [AXA, T1918, ...BA(), ...BU(), ...TR(true)] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la Marea Unire (1918) până la încoronare (1922)?', rostit: 'Câți ani au trecut de la Marea Unire, din o mie nouă sute optsprezece, până la încoronare, din o mie nouă sute douăzeci și doi?', var: [4, 14, 2], corect: 4, bine: 'Bravo! O mie nouă sute douăzeci și doi minus o mie nouă sute optsprezece fac patru ani.', rau: 'Scădem: o mie nouă sute douăzeci și doi minus o mie nouă sute optsprezece fac patru ani.' }, s: { obiecte: INCORONARE } },
  { c: 'B', q: { text: 'Pe hartă, care ținut este la est de Moldova?', var: ['Basarabia', 'Banatul', 'Transilvania'], corect: 'Basarabia', bine: 'Corect! Basarabia este la est de Moldova, dincolo de râul Prut.', rau: 'Banatul e în vest, iar Transilvania în centru. La est de Moldova, dincolo de Prut, este Basarabia.' }, s: { obiecte: MARE(['m3', 'm4']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu încurcăm cele două sărbători ale unirii. Pe douăzeci și patru ianuarie sărbătorim Unirea Principatelor, din o mie opt sute cincizeci și nouă. Pe întâi decembrie sărbătorim Marea Unire, Ziua Națională.', s: { obiecte: DOUA_ZILE } },
  { c: 'B', q: { text: 'Ziua Națională a României este pe:', var: ['întâi decembrie', 'douăzeci și patru ianuarie', 'nouă mai'], corect: 'întâi decembrie', bine: 'Bravo! Întâi decembrie, ziua Marii Uniri.', rau: 'Douăzeci și patru ianuarie e Unirea Principatelor. Ziua Națională este pe întâi decembrie.' }, s: { obiecte: DOUA_ZILE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Marea Unire nu s-a făcut într-o singură zi. A fost un drum de un an întreg, cu trei hotărâri: în martie, în noiembrie și în decembrie. Întâi decembrie este doar ultima și cea mai mare dintre ele.', s: { obiecte: [AXA, T1918, ...BA(), ...BU(), ...TR()] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unirea nu a fost hotărâtă doar de rege. Au hotărât-o adunările oamenilor din fiecare ținut. Iar regele a fost încoronat abia în o mie nouă sute douăzeci și doi, nu în o mie nouă sute optsprezece.', s: { obiecte: ALBA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'De întâi decembrie, în toată țara se arborează tricolorul: albastru, galben și roșu, cu albastrul lângă lance. La școală se fac serbări, se cântă și se joacă hora.', s: { obiecte: TRICOLOR } },
  { c: 'B', q: { text: 'Ce culoare a tricolorului stă lângă lance?', var: ['albastru', 'galben', 'roșu'], corect: 'albastru', bine: 'Corect! Albastru lângă lance, apoi galben și roșu.', rau: 'Ordinea este albastru, galben, roșu, cu albastrul lângă lance.' }, s: { obiecte: cu(TRICOLOR, 'r1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Anul acesta, la serbare, eu o să spun povestea celor o sută de mii de oameni de la Alba Iulia!' },
  { c: 'B', poza: 'arata', t: 'Minunat! Și dacă ajungi la Alba Iulia, poți vizita Sala Unirii, unde s-a votat unirea, și catedrala în care au fost încoronați Ferdinand și Maria.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Ferdinand și Marea Unire.', s: { obiecte: [], card: { titlu: '⭐ Ferdinand și Marea Unire', randuri: ['Ferdinand I: rege 1914 – 1927, „cel Loial”, „Întregitorul”.', '27 martie 1918: Basarabia (Chișinău). 28 noiembrie: Bucovina (Cernăuți).', '1 decembrie 1918: Alba Iulia, peste o sută de mii de oameni.', 'Hotărârea de la Alba Iulia: drepturi pentru toate popoarele.', '1 Decembrie: Ziua Națională; 1922: încoronarea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Marea Unire: o mie nouă sute optsprezece; Alba Iulia, întâi decembrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce an a avut loc Marea Unire?', null, 1918, [1859, 1877], 'Marea Unire a fost în o mie nouă sute optsprezece.'),
    b('Cine era regele României în 1918?', 'Cine era regele României în o mie nouă sute optsprezece?', 'Ferdinand I', ['Carol I', 'Alexandru Ioan Cuza'], 'Ferdinand a fost rege din o mie nouă sute paisprezece.'),
    b('În ce oraș au venit peste o sută de mii de oameni pe 1 decembrie 1918?', 'În ce oraș au venit peste o sută de mii de oameni pe întâi decembrie o mie nouă sute optsprezece?', 'Alba Iulia', ['Iași', 'Constanța'], 'Marea Adunare Națională a fost la Alba Iulia.'),
    // mediu
    e('Unde s-a votat unirea Basarabiei?', null, 'la Chișinău', ['la Cernăuți', 'la Sibiu'], 'Sfatul Țării, la Chișinău.'),
    e('Cine a citit hotărârea Unirii la Alba Iulia?', null, 'Vasile Goldiș', ['Vasile Alecsandri', 'Mihail Kogălniceanu'], 'Vasile Goldiș a citit hotărârea.'),
    e('În ce an au fost încoronați Ferdinand și Maria?', null, 1922, [1918, 1914], 'În o mie nouă sute douăzeci și doi, la Alba Iulia.'),
    // de gândire
    e('De ce i se spune lui Ferdinand „Întregitorul”?', null, 'în vremea lui, țara s-a întregit', ['a construit Peleșul', 'a domnit cel mai mult'], 'Atunci s-au unit toate ținuturile românești.'),
    e('Cine a hotărât unirea fiecărui ținut?', null, 'adunările oamenilor de acolo', ['doar regele', 'un singur om'], 'Sfatul Țării, Congresul de la Cernăuți, Marea Adunare de la Alba Iulia.'),
  ];
}
