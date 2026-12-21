// Istorie, clasa a IV-a (varianta Integrală): Ferdinand și Marea Unire — toată lecția de la școală, spusă concis.
// Ce știm deja: unirea lui Mihai (1600), Unirea Principatelor (1859), Dobrogea (1878); ținuturile românești din
// Austro-Ungaria și din Imperiul Rus; România intră în război (1916) pentru unire. Ferdinand I: nepotul lui Carol I, rege
// 1914 – 1927, „cel Loial”; promisiunea pentru soldați (pământ și vot); regina Maria („mama răniților”, la conferința de pace
// de la Paris, 1919). Anul 1918: Basarabia (între Prut și Nistru; Sfatul Țării, Chișinău, 27 martie), Bucovina (Congresul
// General, Cernăuți, 28 noiembrie), Transilvania, Banatul, Crișana și Maramureșul (Marea Adunare Națională, Alba Iulia,
// 1 decembrie: peste o sută de mii de oameni, Sala Unirii, Vasile Goldiș citește hotărârea; drepturi pentru toate popoarele).
// România Mare; tratatele de pace; încoronarea de la Alba Iulia (1922), „Întregitorul”; promisiunile ținute; 1 Decembrie –
// Ziua Națională. Exersăm: axa lunilor anului 1918, harta. Capcane: 1 Decembrie ≠ 24 Ianuarie, unirea nu s-a făcut într-o
// zi, au hotărât-o oamenii, încoronarea abia în 1922. Varianta De bază: cl4-istorie-ferdinand-marea-unire. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-ferdinand-marea-unire-integral', baza: 'cl4-istorie-ferdinand-marea-unire', titlu: 'Ferdinand și Marea Unire', icon: '🇷🇴', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-ferdinand-marea-unire'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Regele Ferdinand și regina Maria', 'Basarabia și Bucovina', 'Alba Iulia, 1 Decembrie 1918', 'România Mare', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t, 15)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '👑', 'regele Ferdinand', 200, 140, 100), ob('s2', '🇷🇴', 'Marea Unire', 430, 140, 100), et('s3', '1918: toți românii, într-o singură țară', 312, 290, '#fde68a', 20)];
const MARE = (lum = []) => [et('m1', 'Transilvania', 250, 80, '#fde68a', 19), et('m2', 'Bucovina', 440, 45, '#bbf7d0', 19), et('m3', 'Basarabia', 550, 120, '#bbf7d0', 19), et('m4', 'Moldova', 420, 120, '#bbf7d0', 19), et('m5', 'Țara Românească', 320, 190, '#bfdbfe', 19), et('m6', 'Dobrogea', 520, 210, '#bfdbfe', 19), et('m7', 'Banat', 110, 150, '#fde68a', 19), et('m8', 'ROMÂNIA MARE', 312, 300, '#fecaca', 26)]
  .map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o));
const UNIRI = [et('u1', '1600: Mihai Viteazul unește trei țări (câteva luni)', 312, 70, '#fffbea', 17), et('u2', '1859: Cuza – Moldova și Țara Românească', 312, 130, '#fffbea', 17), et('u3', '1878: Dobrogea revine României', 312, 190, '#fffbea', 17), et('u4', 'mai rămăseseră ținuturi despărțite', 312, 290, '#fecaca', 20)];
const DESPARTITI = [et('d1', 'Austro-Ungaria: Transilvania, Banatul,', 312, 70, '#fffbea', 18), et('d2', 'Crișana, Maramureșul, Bucovina', 312, 115, '#fffbea', 18), et('d3', 'Imperiul Rus: Basarabia', 312, 175, '#fffbea', 18), et('d4', '1916: România intră în război, pentru unire', 312, 285, '#fde68a', 18)];

// Regele Ferdinand și regina Maria
const FERDINAND = [ob('f1', '👴', 'nepotul lui Carol I', 112, 130, 80), ob('f2', '👑', 'rege: 1914 – 1927', 312, 130, 80), ob('f3', '👸', 'soția lui: regina Maria', 512, 130, 80), et('f4', 'Ferdinand I', 312, 290, '#fde68a', 24)];
const LOIAL = [ob('l1', '🇩🇪', 'familia lui: germană', 170, 130, 90), ob('l2', '🇷🇴', 'a ales binele României', 460, 130, 90), et('l3', 'Ferdinand „cel Loial”', 312, 270, '#bbf7d0', 24), et('l4', 'LOIAL: credincios, care nu trădează', 312, 320, '#fffbea', 18)];
const PROMISIUNE = [ob('p1', '🌾', 'pământ pentru țărani', 170, 130, 90), ob('p2', '🗳️', 'dreptul de vot', 460, 130, 90), et('p3', 'promisiunea regelui pentru soldați', 312, 290, '#fffbea', 20)];
const MARIA = [ob('q1', '🏥', '„mama răniților”', 170, 130, 90), ob('q2', '🇫🇷', '1919: la Paris, pentru România', 460, 130, 90), et('q3', 'regina Maria', 312, 290, '#fde68a', 24)];

// Basarabia și Bucovina
const BASARABIA = [ob('b1', '🏛️', 'Sfatul Țării, Chișinău', 170, 120, 90), ob('b2', '📅', '27 martie 1918', 460, 120, 90), et('b3', 'Basarabia votează unirea cu România', 312, 260, '#bbf7d0', 20), et('b4', 'Basarabia: între Prut și Nistru', 312, 312, '#fffbea', 18)];
const BUCOVINA = [ob('c1', '🏛️', 'Congresul General, Cernăuți', 170, 120, 90), ob('c2', '📅', '28 noiembrie 1918', 460, 120, 90), et('c3', 'Bucovina hotărăște unirea cu România', 312, 260, '#bbf7d0', 20), et('c4', 'Bucovina: în nordul Moldovei', 312, 312, '#fffbea', 18)];

// Alba Iulia
const ALBA = [ob('a1', '🏰', 'Alba Iulia', 112, 130, 80), ob('a2', '👥', 'peste o sută de mii de oameni', 312, 130, 80), ob('a3', '🇷🇴', 'steaguri tricolore', 512, 130, 80), et('a4', '1 decembrie 1918: Marea Adunare Națională', 312, 290, '#fde68a', 19)];
const HOTARARE = [ob('h1', '🏛️', 'Sala Unirii: votul delegaților', 170, 120, 90), ob('h2', '📜', 'Vasile Goldiș citește hotărârea', 460, 120, 90), et('h3', 'Transilvania, Banatul, Crișana, Maramureșul', 312, 260, '#bbf7d0', 18), et('h4', 'se unesc cu România', 312, 310, '#bbf7d0', 20)];
const DREPTURI = [ob('d5', '📜', 'hotărârea de la Alba Iulia', 170, 130, 90), ob('d6', '🤝', 'drepturi pentru toate popoarele', 460, 130, 90), et('d7', 'maghiari, sași, șvabi, evrei și alții', 312, 290, '#bbf7d0', 19)];
const NATIONALA = [et('n1', '1 DECEMBRIE', 312, 110, '#fde68a', 34), et('n2', 'Ziua Națională a României', 312, 200, '#bbf7d0', 24)];

// România Mare
const INCORONARE = [ob('i1', '👑', 'Ferdinand și Maria', 170, 130, 90), ob('i2', '🏰', 'Alba Iulia, 1922', 460, 130, 90), et('i3', 'Ferdinand „Întregitorul”', 312, 270, '#fffbea', 22), et('i4', 'A ÎNTREGI: a face întreg, a completa', 312, 320, '#fffbea', 18)];
const TINUTE = [ob('t1', '🌾', 'țăranii primesc pământ', 170, 130, 90), ob('t2', '🗳️', 'bărbații primesc dreptul de vot', 460, 130, 90), et('t3', 'promisiunile au fost ținute', 312, 290, '#bbf7d0', 22)];

// Exersăm: axa lunilor anului 1918
const X1 = 40, P1 = 50, x1 = (luna) => Math.round(X1 + (luna - 1) * P1);
const AXA = { k: 'axa', img: axaImg(['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'nov', 'dec'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const BA = (l = false) => pe('ba', '🏛️', 'Basarabia', x1(3), l), BU = (l = false) => pe('bu', '🏛️', 'Bucovina', x1(11) - 10, l, 150), TR = (l = false) => pe('tr', '🏰', 'Transilvania', x1(12) - 12, l);
const T1918 = et('t0', 'anul 1918, lună cu lună', 312, 40, '#fde68a', 20);

// Capcane
const DOUA_ZILE = [et('z1', '24 ianuarie: Unirea Principatelor (1859)', 312, 100, '#fffbea', 19), et('z2', '1 decembrie: Marea Unire (1918) – Ziua Națională', 312, 170, '#bbf7d0', 19), et('z3', 'două sărbători diferite', 312, 270, '#fecaca', 22)];
const PASI3 = [et('y1', 'martie: Basarabia', 312, 80, '#fffbea', 21), et('y2', 'noiembrie: Bucovina', 312, 140, '#fffbea', 21), et('y3', 'decembrie: Transilvania, Banatul...', 312, 200, '#fffbea', 21), et('y4', 'trei hotărâri, nu una singură', 312, 290, '#fecaca', 21)];
const OAMENII = [ob('o1', '👥', 'adunările oamenilor au hotărât', 170, 130, 90), ob('o2', '👑', 'încoronarea: abia în 1922', 460, 130, 90), et('o3', 'unirea au făcut-o oamenii', 312, 290, '#fecaca', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre anul o mie nouă sute optsprezece, anul Marii Uniri, și despre regele care a condus atunci țara, Ferdinand, alături de regina Maria.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am învățat deja despre unirea lui Mihai și despre Unirea Principatelor. Ce a fost diferit acum?' },
  { c: 'B', poza: 'arata', t: 'Acum s-au unit cu România toate ținuturile locuite de români care erau încă despărțite de ea. Și unirea a rămas până azi. Așa s-a născut România Mare.', s: { obiecte: MARE(['m8']) } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: în o mie șase sute, Mihai Viteazul a unit trei țări, pentru câteva luni. În o mie opt sute cincizeci și nouă, Cuza a unit Moldova și Țara Românească. Iar în o mie opt sute șaptezeci și opt, Dobrogea a revenit României.', s: { obiecte: UNIRI } },
  { c: 'B', poza: 'arata', t: 'Mai rămăseseră însă ținuturi despărțite. Transilvania, Banatul, Crișana, Maramureșul și Bucovina erau în Austro-Ungaria, iar Basarabia, în Imperiul Rus. De aceea, în o mie nouă sute șaisprezece, România a intrat în Primul Război Mondial.', s: { obiecte: DESPARTITI } },
  { c: 'B', q: { text: 'Ce a unit Cuza în 1859?', rostit: 'Ce a unit Cuza în o mie opt sute cincizeci și nouă?', var: ['Moldova și Țara Românească', 'toate ținuturile românești', 'Transilvania și Bucovina'], corect: 'Moldova și Țara Românească', bine: 'Corect! Transilvania și Bucovina s-au unit abia în o mie nouă sute optsprezece.', rau: 'Cuza a unit doar Moldova și Țara Românească. Celelalte ținuturi s-au unit în o mie nouă sute optsprezece.' }, s: { obiecte: UNIRI } },
  { c: 'B', q: { text: 'De ce a intrat România în Primul Război Mondial?', var: ['pentru unirea tuturor românilor', 'ca să cucerească Franța', 'ca să mute capitala'], corect: 'pentru unirea tuturor românilor', bine: 'Bravo! Visul acesta s-a împlinit în o mie nouă sute optsprezece.', rau: 'România a intrat în război ca să se unească cu ținuturile locuite de români.' }, s: { obiecte: DESPARTITI } },

  // Regele Ferdinand și regina Maria
  { cap: 2, c: 'B', poza: 'arata', t: 'Ferdinand era nepotul regelui Carol I. A devenit rege în o mie nouă sute paisprezece și a domnit până în o mie nouă sute douăzeci și șapte. Soția lui a fost regina Maria.', s: { obiecte: FERDINAND } },
  { c: 'B', poza: 'arata', t: 'Familia lui Ferdinand era germană, iar Germania era în tabăra cealaltă a războiului. Ferdinand a ales totuși binele României și a hotărât ca țara să lupte pentru unire. De aceea i se spune Ferdinand cel Loial.', s: { obiecte: LOIAL } },
  { c: 'B', q: { text: 'De ce i se spune lui Ferdinand „cel Loial”?', var: ['a ales binele României, nu al familiei lui', 'pentru că era foarte bătrân', 'pentru că a construit un castel'], corect: 'a ales binele României, nu al familiei lui', bine: 'Corect! A rămas credincios țării pe care o conducea.', rau: 'Ferdinand a fost loial României: a ales binele țării, chiar dacă familia lui era germană.' }, s: { obiecte: LOIAL } },
  { c: 'B', poza: 'arata', t: 'În anii grei ai războiului, regele le-a promis soldaților, mulți dintre ei țărani, că vor primi pământ și dreptul de a vota.', s: { obiecte: PROMISIUNE } },
  { c: 'B', poza: 'arata', t: 'Regina Maria a fost alături de soldați prin spitale: ei îi spuneau mama răniților. După război, în o mie nouă sute nouăsprezece, a mers la Paris, la conferința de pace, și a vorbit pentru drepturile României.', s: { obiecte: MARIA } },
  { c: 'B', q: { text: 'Ce le-a promis regele Ferdinand soldaților?', var: ['pământ și dreptul de vot', 'castele și corăbii', 'câte un cal de curse'], corect: 'pământ și dreptul de vot', bine: 'Bravo! Iar promisiunea a fost ținută după război.', rau: 'Regele le-a promis soldaților pământ și dreptul de a vota.' }, s: { obiecte: PROMISIUNE } },

  // Basarabia și Bucovina
  { cap: 3, c: 'B', poza: 'arata', t: 'Marea Unire s-a făcut pas cu pas, prin hotărârea oamenilor din fiecare ținut. Primul a fost Basarabia, ținutul dintre Prut și Nistru.', s: { obiecte: MARE(['m3']) } },
  { c: 'B', poza: 'arata', t: 'Pe douăzeci și șapte martie o mie nouă sute optsprezece, la Chișinău, adunarea numită Sfatul Țării a votat unirea Basarabiei cu România.', s: { obiecte: BASARABIA } },
  { c: 'B', q: { text: 'Ce adunare a votat unirea Basarabiei?', var: ['Sfatul Țării', 'Divanul ad-hoc', 'Casa Sfatului din Brașov'], corect: 'Sfatul Țării', bine: 'Corect! La Chișinău, pe douăzeci și șapte martie.', rau: 'Unirea Basarabiei a fost votată de Sfatul Țării, la Chișinău.' }, s: { obiecte: BASARABIA } },
  { c: 'B', poza: 'arata', t: 'A urmat Bucovina, în nordul Moldovei. Pe douăzeci și opt noiembrie, la Cernăuți, Congresul General al Bucovinei a hotărât unirea cu România.', s: { obiecte: BUCOVINA } },
  { c: 'B', q: { text: 'În ce oraș s-a hotărât unirea Bucovinei?', var: ['Cernăuți', 'Chișinău', 'Alba Iulia'], corect: 'Cernăuți', bine: 'Bravo! Chișinăul e legat de Basarabia, iar Alba Iulia de Transilvania.', rau: 'Chișinău: Basarabia. Alba Iulia: Transilvania. Bucovina și-a hotărât unirea la Cernăuți.' }, s: { obiecte: BUCOVINA } },
  { c: 'B', q: { text: 'Care ținut s-a unit primul cu România, în 1918?', rostit: 'Care ținut s-a unit primul cu România, în o mie nouă sute optsprezece?', var: ['Basarabia', 'Bucovina', 'Transilvania'], corect: 'Basarabia', bine: 'Corect! În martie, Basarabia a fost prima.', rau: 'Basarabia s-a unit prima, în martie. Au urmat Bucovina, în noiembrie, și Transilvania, în decembrie.' }, s: { obiecte: MARE(['m3']) } },

  // Alba Iulia, 1 Decembrie 1918
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe întâi decembrie o mie nouă sute optsprezece, la Alba Iulia, a avut loc Marea Adunare Națională. Au venit peste o sută de mii de oameni, cu trenul, cu căruța sau pe jos, cu steaguri tricolore.', s: { obiecte: ALBA } },
  { c: 'B', poza: 'arata', t: 'În Sala Unirii, delegații aleși de românii din toate colțurile au votat unirea. Vasile Goldiș a citit hotărârea: Transilvania, Banatul, Crișana și Maramureșul se unesc cu România.', s: { obiecte: HOTARARE } },
  { c: 'B', poza: 'arata', t: 'Hotărârea promitea drepturi și libertate pentru toate popoarele care trăiau acolo: maghiari, sași, șvabi, evrei și alții. Noua țară trebuia să fie casa tuturor.', s: { obiecte: DREPTURI } },
  { c: 'B', q: { text: 'Ce ținuturi s-au unit cu România la Alba Iulia?', var: ['Transilvania, Banatul, Crișana și Maramureșul', 'Moldova și Țara Românească', 'doar Dobrogea'], corect: 'Transilvania, Banatul, Crișana și Maramureșul', bine: 'Corect! Toate, prin hotărârea de la Alba Iulia.', rau: 'Moldova și Țara Românească se uniseră în o mie opt sute cincizeci și nouă. La Alba Iulia s-au unit Transilvania, Banatul, Crișana și Maramureșul.' }, s: { obiecte: HOTARARE } },
  { c: 'B', q: { text: 'Cine a citit hotărârea de unire la Alba Iulia?', var: ['Vasile Goldiș', 'Mihail Kogălniceanu', 'Vasile Alecsandri'], corect: 'Vasile Goldiș', bine: 'Bravo! Vasile Goldiș, în fața delegaților.', rau: 'Kogălniceanu a proclamat independența, iar Alecsandri a scris Hora Unirii. Hotărârea de la Alba Iulia a citit-o Vasile Goldiș.' }, s: { obiecte: HOTARARE } },
  { c: 'B', q: { text: 'Ce promitea hotărârea de la Alba Iulia pentru celelalte popoare din Transilvania?', var: ['drepturi și libertate', 'să plece din țară', 'nimic'], corect: 'drepturi și libertate', bine: 'Corect! Noua țară trebuia să fie casa tuturor.', rau: 'Hotărârea promitea drepturi și libertate pentru toate popoarele care trăiau acolo.' }, s: { obiecte: DREPTURI } },
  { c: 'C', poza: 'bucuros', t: 'Atunci de aceea e întâi decembrie Ziua Națională!' },
  { c: 'B', poza: 'arata', t: 'Exact! Din o mie nouă sute nouăzeci, întâi decembrie este Ziua Națională a României. Atunci se arborează tricolorul: albastru, galben și roșu, cu albastrul lângă lance.', s: { obiecte: NATIONALA } },

  // România Mare
  { cap: 5, c: 'B', poza: 'arata', t: 'Așa s-a născut România Mare, cu aproape toți românii într-o singură țară. După război, tratatele de pace au recunoscut noile granițe.', s: { obiecte: MARE(['m1', 'm2', 'm3', 'm7', 'm8']) } },
  { c: 'B', poza: 'arata', t: 'În o mie nouă sute douăzeci și doi, Ferdinand și Maria au fost încoronați la Alba Iulia, regi ai României Mari. Pentru că în vremea lui țara s-a întregit, Ferdinand este numit și Întregitorul.', s: { obiecte: INCORONARE } },
  { c: 'B', q: { text: 'De ce i se spune lui Ferdinand „Întregitorul”?', var: ['în vremea lui țara s-a întregit', 'a construit multe poduri', 'a fost primul rege'], corect: 'în vremea lui țara s-a întregit', bine: 'Bravo! A întregi înseamnă a face întreg.', rau: 'Primul rege a fost Carol I. Ferdinand e Întregitorul pentru că în vremea lui țara s-a întregit.' }, s: { obiecte: INCORONARE } },
  { c: 'B', poza: 'arata', t: 'Promisiunile regelui au fost ținute: țăranii au primit pământ, iar bărbații au primit dreptul de a vota.', s: { obiecte: TINUTE } },
  { c: 'B', q: { text: 'Unde au fost încoronați Ferdinand și Maria?', var: ['la Alba Iulia', 'la Iași', 'la Sinaia'], corect: 'la Alba Iulia', bine: 'Corect! În o mie nouă sute douăzeci și doi, în orașul unirii.', rau: 'Ferdinand și Maria au fost încoronați la Alba Iulia, în o mie nouă sute douăzeci și doi.' }, s: { obiecte: INCORONARE } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm unirile anului o mie nouă sute optsprezece pe o axă a lunilor. Basarabia, în martie, stă aproape de început.', s: { obiecte: [AXA, T1918, ...BA(true)] } },
  { c: 'C', poza: 'gandeste', t: 'Bucovina vine în noiembrie, iar Transilvania în decembrie, chiar la sfârșitul anului!', s: { obiecte: [AXA, T1918, ...BA(), ...BU(true), ...TR(true)] } },
  { c: 'B', q: { text: 'Care unire a avut loc ultima în anul 1918?', rostit: 'Care unire a avut loc ultima în anul o mie nouă sute optsprezece?', var: ['Transilvania, la Alba Iulia', 'Basarabia, la Chișinău', 'Bucovina, la Cernăuți'], corect: 'Transilvania, la Alba Iulia', bine: 'Corect! Întâi decembrie a încheiat anul unirii.', rau: 'Ordinea: Basarabia în martie, Bucovina în noiembrie, Transilvania pe întâi decembrie.' }, s: { obiecte: [AXA, T1918, ...BA(), ...BU(), ...TR(true)] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la Marea Unire (1918) până la încoronare (1922)?', rostit: 'Câți ani au trecut de la Marea Unire, din o mie nouă sute optsprezece, până la încoronare, din o mie nouă sute douăzeci și doi?', var: [4, 14, 2], corect: 4, bine: 'Bravo! O mie nouă sute douăzeci și doi minus o mie nouă sute optsprezece fac patru ani.', rau: 'Scădem: o mie nouă sute douăzeci și doi minus o mie nouă sute optsprezece fac patru ani.' } },
  { c: 'B', q: { text: 'Pe hartă, care ținut este la est de Moldova, dincolo de Prut?', var: ['Basarabia', 'Banatul', 'Dobrogea'], corect: 'Basarabia', bine: 'Corect! Basarabia este între Prut și Nistru.', rau: 'Banatul e la vest, iar Dobrogea, lângă mare. La est de Moldova, dincolo de Prut, este Basarabia.' }, s: { obiecte: MARE(['m3', 'm4']) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu încurcăm cele două sărbători ale unirii. Pe douăzeci și patru ianuarie sărbătorim Unirea Principatelor, din o mie opt sute cincizeci și nouă. Pe întâi decembrie sărbătorim Marea Unire, Ziua Națională.', s: { obiecte: DOUA_ZILE } },
  { c: 'B', q: { text: 'Ziua Națională a României este pe:', var: ['1 decembrie', '24 ianuarie', '9 mai'], corect: '1 decembrie', bine: 'Bravo! Întâi decembrie, ziua Marii Uniri.', rau: 'Douăzeci și patru ianuarie e Ziua Unirii Principatelor. Ziua Națională este întâi decembrie.' }, s: { obiecte: DOUA_ZILE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Marea Unire nu s-a făcut într-o singură zi. A fost un drum de un an întreg, cu trei hotărâri: în martie, în noiembrie și în decembrie. Întâi decembrie este ultima și cea mai mare dintre ele.', s: { obiecte: PASI3 } },
  { c: 'B', q: { text: 'Marea Unire s-a făcut:', var: ['prin mai multe hotărâri, de-a lungul anului 1918', 'într-o singură zi', 'în anul 1859'], corect: 'prin mai multe hotărâri, de-a lungul anului 1918', bine: 'Corect! Martie, noiembrie și decembrie.', rau: 'Au fost trei hotărâri, în martie, în noiembrie și în decembrie o mie nouă sute optsprezece.' }, s: { obiecte: PASI3 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unirea nu a fost hotărâtă doar de rege. Au hotărât-o adunările oamenilor din fiecare ținut. Iar regele a fost încoronat abia în o mie nouă sute douăzeci și doi, nu în o mie nouă sute optsprezece.', s: { obiecte: OAMENII } },
  { c: 'B', q: { text: 'Cine a hotărât unirea fiecărui ținut?', var: ['adunările oamenilor din acel ținut', 'doar regele', 'un singur general'], corect: 'adunările oamenilor din acel ținut', bine: 'Bravo! Unirea au făcut-o chiar oamenii.', rau: 'Unirea a fost hotărâtă de adunările oamenilor: Sfatul Țării, Congresul de la Cernăuți și Marea Adunare de la Alba Iulia.' }, s: { obiecte: OAMENII } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Ferdinand și Marea Unire.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ferdinand I, nepotul lui Carol I, rege 1914 – 1927; regina Maria.', '„Cel Loial”: a ales binele României. A promis pământ și vot.', '27 martie 1918: Basarabia (Sfatul Țării, Chișinău).', '28 noiembrie 1918: Bucovina (Congresul General, Cernăuți).', '1 decembrie 1918, Alba Iulia: Transilvania, Banatul, Crișana, Maramureșul.', 'S-a născut România Mare. 1922: încoronarea; Ferdinand „Întregitorul”.', '1 Decembrie: Ziua Națională a României.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['loial: credincios, care nu trădează', 'a întregi: a face întreg, a completa', 'delegat: om ales să-i reprezinte pe ceilalți', 'încoronare: ceremonia în care regele primește coroana', 'Ziua Națională: sărbătoarea întregii țări'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Ferdinand I, nepotul lui Carol I, a fost rege între 1914 și 1927; soția lui a fost regina Maria, „mama răniților”.',
    'I se spune „cel Loial” pentru că a ales binele României, deși familia lui era germană.',
    'Unirea s-a făcut în 1918, prin hotărârea oamenilor din fiecare ținut, în trei pași.',
    '27 martie 1918: Basarabia (Sfatul Țării, Chișinău). 28 noiembrie 1918: Bucovina (Cernăuți).',
    '1 decembrie 1918: la Alba Iulia, peste o sută de mii de oameni; Transilvania, Banatul, Crișana și Maramureșul se unesc cu România.',
    'Așa s-a născut România Mare. În 1922, Ferdinand și Maria au fost încoronați la Alba Iulia; Ferdinand este „Întregitorul”.',
    '1 Decembrie este Ziua Națională a României (24 ianuarie este Ziua Unirii Principatelor).',
  ],
  cuvinte: [
    { cuvant: 'loial', sens: 'credincios, care nu trădează' },
    { cuvant: 'a întregi', sens: 'a face întreg, a completa' },
    { cuvant: 'delegat', sens: 'om ales să-i reprezinte pe ceilalți' },
    { cuvant: 'încoronare', sens: 'ceremonia în care regele primește coroana' },
    { cuvant: 'Ziua Națională', sens: 'sărbătoarea întregii țări' },
  ],
  intrebari: [
    { q: 'Ce ținuturi s-au unit cu România în 1918?', r: 'Basarabia, Bucovina, Transilvania, Banatul, Crișana și Maramureșul.' },
    { q: 'Ce s-a petrecut la Alba Iulia pe 1 decembrie 1918?', r: 'Marea Adunare Națională a hotărât unirea Transilvaniei, Banatului, Crișanei și Maramureșului cu România.' },
    { q: 'De ce i se spune lui Ferdinand „Întregitorul”?', r: 'Pentru că în vremea lui țara s-a întregit: s-a născut România Mare.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Anul o mie nouă sute optsprezece: Basarabia, Bucovina, apoi Transilvania, pe întâi decembrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numea soția regelui Ferdinand?', null, 'regina Maria', ['regina Elena', 'Ana Davila'], 'Regina Maria, mama răniților.'),
    e('Ce zi este Ziua Națională a României?', null, '1 decembrie', ['24 ianuarie', '1 iunie'], 'Întâi decembrie, ziua Marii Uniri.'),
    e('În ce oraș s-a votat unirea Transilvaniei?', null, 'Alba Iulia', ['Iași', 'Constanța'], 'Marea Adunare Națională a avut loc la Alba Iulia.'),
    e('Al cui nepot era Ferdinand?', null, 'al lui Carol I', ['al lui Cuza', 'al lui Mihai Viteazul'], 'Ferdinand era nepotul regelui Carol I.'),
    // mediu
    e('Ce adunare a votat unirea Basarabiei?', null, 'Sfatul Țării', ['Congresul de la Cernăuți', 'divanul ad-hoc'], 'Sfatul Țării, la Chișinău.'),
    e('În ce oraș s-a hotărât unirea Bucovinei?', null, 'Cernăuți', ['Chișinău', 'Sibiu'], 'Congresul General al Bucovinei, la Cernăuți.'),
    e('Câți oameni au venit la Alba Iulia pe 1 decembrie 1918?', 'Câți oameni au venit la Alba Iulia pe întâi decembrie o mie nouă sute optsprezece?', 'peste o sută de mii', ['câteva sute', 'zece'], 'Au venit peste o sută de mii de oameni.'),
    e('Cine a citit hotărârea de la Alba Iulia?', null, 'Vasile Goldiș', ['Ion Creangă', 'Anghel Saligny'], 'Vasile Goldiș a citit hotărârea de unire.'),
    e('Când au fost încoronați Ferdinand și Maria?', null, 'în 1922', ['în 1918', 'în 1859'], 'La patru ani după Marea Unire, la Alba Iulia.'),
    e('Ce le-a promis regele soldaților?', null, 'pământ și dreptul de vot', ['castele', 'medalii de aur'], 'Promisiunea a fost ținută după război.'),
    // de gândire
    e('De ce i se spune lui Ferdinand „cel Loial”?', null, 'a ales binele României, nu al familiei lui', ['era foarte bogat', 'a domnit mult'], 'Familia lui era germană, dar el a ales România.'),
    e('Care este ordinea unirilor din 1918?', 'Care este ordinea unirilor din o mie nouă sute optsprezece?', 'Basarabia, Bucovina, Transilvania', ['Transilvania, Basarabia, Bucovina', 'Bucovina, Transilvania, Basarabia'], 'Martie, noiembrie, decembrie.'),
    e('Prin ce se deosebește Marea Unire de unirea lui Mihai?', null, 'a rămas până azi', ['a durat câteva luni', 'a cuprins doar Moldova'], 'Unirea lui Mihai a durat câteva luni; Marea Unire a rămas.'),
    e('Ce sărbătorim pe 24 ianuarie?', 'Ce sărbătorim pe douăzeci și patru ianuarie?', 'Unirea Principatelor', ['Marea Unire', 'Ziua Eroilor'], 'Marea Unire o sărbătorim pe întâi decembrie.'),
  ];
}
