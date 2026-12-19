// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): siguranța (ac gros de canava, cu vârf bont, pernița
// de ace, foarfecă cu vârf rotund, un adult lângă copil); începutul cusăturii (ața cât brațul, nodul, prima împunsătură de
// pe dos, fața și dosul) și sfârșitul ei (capătul ascuns pe dos); punctul înainte, punctul înapoi, punctul în cruciuliță;
// exersăm: brăduțul în cruciuliță, cu firele de deasupra înclinate în aceeași parte; capcane (ața prea lungă, ața trasă prea
// tare, punctul înapoi fără întoarcere); aplicăm: țesutul pe rama de carton – urzeala, bătătura, rândurile țesute invers,
// bătătura lăsată în arc. Varianta De bază: cl2-arte-coasere-tesut. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-coasere-tesut-complet', baza: 'cl2-arte-coasere-tesut', titlu: 'Puncte de coasere și țesutul cu fire', icon: '🧵', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-puncte-coasere-tesut'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const linie = (k, w, y, l) => ({ k, w, l, x: 312, y, m: 40, c: '#b91c1c' });
const SIGURANTA = rand([['ac', '🪡', 'ac gros, cu vârf bont'], ['adult', '🧑‍🏫', 'un adult lângă noi'], ['foarfeca', '✂️', 'foarfecă cu vârf rotund']], 150, { m: 80 });
const INCEPUT = coloanaCuv([['i1', '1. Ața: cel mult cât brațul'], ['i2', '2. Un adult ne ajută la urechea acului'], ['i3', '3. Facem un nod la capăt'], ['i4', '4. Prima împunsătură: de pe dos spre față']], 80, { m: 22 }, 72);
const P1 = linie('p1', '—  —  —  —  —', 80, 'punctul înainte');
const P2 = linie('p2', '——————————', 180, 'punctul înapoi');
const P3 = linie('p3', 'X X X X X', 280, 'punctul în cruciuliță');
// brăduțul în cruciuliță: 1, 3 și 5 cruciulițe pe rânduri
const BRAD = [
  { k: 'b1', w: 'X', m: 40, c: '#15803d', x: 312, y: 70 },
  { k: 'b2', w: 'X X X', m: 40, c: '#15803d', x: 312, y: 130 },
  { k: 'b3', w: 'X X X X X', m: 40, c: '#15803d', x: 312, y: 190 },
  { k: 'b4', w: 'X', m: 40, c: '#92400e', x: 312, y: 250, l: 'trunchiul' },
];
const CAPCANE = coloanaCuv([['k1', 'ața prea lungă se încurcă'], ['k2', 'ața trasă tare încrețește pânza'], ['k3', 'la punctul înapoi uităm să ne întoarcem']], 100, { m: 22, bg: '#fee2e2' }, 90);
const TESUT = [
  ...rand([['rama', '🖼️', 'rama de carton'], ['lana', '🧶', 'fire de lână']], 90, { m: 80 }),
  ...coloanaCuv([['u', 'urzeala: firele întinse de sus până jos'], ['bt', 'bătătura: firul trecut pe sus și pe jos']], 240, { m: 22, bg: '#fde68a' }, 70),
];
const RANDURI = coloanaCuv([['rd1', 'rândul 1: sus, jos, sus, jos'], ['rd2', 'rândul 2: jos, sus, jos, sus'], ['rd3', 'rândul 3: din nou ca primul']], 100, { m: 24 }, 90);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi coasem și țesem pe larg. Învățăm cum începem și cum terminăm o cusătură, trei puncte de coasere și cum țesem pe o ramă.' },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Folosim un ac gros de canava, cu vârful bont și ureche mare. Lângă noi stă mereu un adult. Ața o tăiem cu o foarfecă cu vârf rotund.', s: { obiecte: SIGURANTA } },
  { c: 'B', poza: 'arata', t: 'Acul nu-l punem în gură și nu-l lăsăm pe masă sau pe scaun. Când nu coasem, îl înfigem în pernița de ace. La sfârșit, verificăm cu adultul că toate acele sunt la locul lor.' },
  { c: 'B', q: { text: 'Ce fel de ac folosim la școală?', var: ['gros, cu vârf bont', 'subțire și ascuțit', 'un cui'], corect: 'gros, cu vârf bont', bine: 'Corect! Acul de canava are vârful bont, ca să nu ne înțepăm, și urechea mare, ca ața să intre ușor.', rau: 'Copiii cos cu un ac gros de canava, cu vârful bont. El trece prin găurile pânzei, dar nu ne înțeapă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Coasem pe canava, o pânză rară, cu găurele, sau pe un carton găurit de un adult. Tăiem o ață cel mult cât brațul nostru, ca să nu se încurce. La capătul ei facem un nod.', s: { obiecte: INCEPUT } },
  { c: 'B', poza: 'arata', t: 'Lucrarea are o față și un dos. Fața este partea frumoasă, cea care se vede. Prima împunsătură o facem de pe dos spre față, așa că nodul rămâne pe dos.', s: { obiecte: cu(INCEPUT, 'i4', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde rămâne nodul de la începutul cusăturii?', var: ['pe dos', 'pe față', 'în ac'], corect: 'pe dos', bine: 'Bravo! Prima împunsătură pornește de pe dos, deci nodul rămâne ascuns acolo.', rau: 'Începem de pe dos spre față. Așa nodul rămâne pe dos, unde nu se vede.' } },
  { c: 'B', poza: 'arata', t: 'Punctul înainte: acul intră și iese pe rând, mergând mereu înainte. Pe față apar liniuțe cu spații între ele, ca o linie punctată.', s: { obiecte: [P1] } },
  { c: 'B', poza: 'arata', t: 'Liniuțele și spațiile le facem la fel de lungi. Cu punctul înainte conturăm repede un desen simplu: o inimă, un pește sau o casă.' },
  { c: 'B', poza: 'arata', t: 'Punctul înapoi: ieșim cu acul puțin mai în față, apoi ne întoarcem și intrăm în capătul împunsăturii de dinainte. Pe față iese o linie plină, fără spații. Ține foarte bine.', s: { obiecte: [P1, P2] } },
  { c: 'B', q: { text: 'Vrem o cusătură care ține bine, fără spații. Ce punct alegem?', var: ['punctul înapoi', 'punctul înainte'], corect: 'punctul înapoi', bine: 'Corect! Ne întoarcem mereu în capătul împunsăturii, așa că nu rămân spații.', rau: 'Punctul înainte lasă spații. Linia plină și rezistentă o face punctul înapoi.' }, s: { obiecte: cu([P1, P2], 'p2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Punctul în cruciuliță: o împunsătură înclinată, apoi alta peste ea, înclinată invers. Iese un X. Așa sunt cusute multe ii și ștergare românești.', s: { obiecte: [P1, P2, P3] } },
  { c: 'B', poza: 'arata', t: 'Cum terminăm? Ducem acul pe dos și îl trecem de câteva ori pe sub cusăturile făcute. Apoi tăiem ața. Așa capătul stă ascuns, iar cusătura nu se desface.' },
  { c: 'B', q: { text: 'Cum oprim cusătura, ca să nu se desfacă?', var: ['ascundem capătul pe dos', 'tragem tare de ață', 'lăsăm ața liberă'], corect: 'ascundem capătul pe dos', bine: 'Corect! Capătul trecut pe sub cusături, pe dos, ține cusătura și nu se vede.', rau: 'Ața lăsată liberă se desface, iar cea trasă tare strânge pânza. Ascundem capătul pe dos, pe sub cusături.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Coasem împreună un brăduț în cruciuliță. Fiecare X ocupă un pătrățel al canavalei. Rândul de jos are cinci cruciulițe, cel din mijloc trei, iar sus stă una singură.', s: { obiecte: BRAD } },
  { c: 'C', poza: 'gandeste', t: 'Cruciulițele mele arată diferit. La unele, firul de deasupra merge într-o parte, la altele în cealaltă.', s: { obiecte: cu(BRAD, 'b3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bine că ai observat! Regula este: toate firele de deasupra merg în aceeași parte. Facem întâi liniuțele înclinate ale rândului, apoi ne întoarcem și le acoperim pe toate.' },
  { c: 'B', q: { text: 'Cum stau firele de deasupra la cruciulițe?', var: ['toate în aceeași parte', 'fiecare altfel'], corect: 'toate în aceeași parte', bine: 'Bravo! Când toate firele de deasupra sunt înclinate la fel, lucrarea arată ordonată.', rau: 'Firele de deasupra merg toate în aceeași parte. Așa cruciulițele arată la fel și lucrarea e ordonată.' } },
  { c: 'C', poza: 'bucuros', t: 'Am terminat brăduțul și am ascuns capătul aței pe dos!', s: { obiecte: [{ k: 'bradF', e: '🌲', l: 'brăduțul în cruciuliță', x: 312, y: 160, m: 130 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ața prea lungă. Se încurcă și face noduri. O tăiem cel mult cât brațul. Când se termină, o ascundem pe dos și începem cu o ață nouă.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: tragem prea tare de ață. Pânza se strânge și se încrețește. Tragem ușor, până când ața stă culcată pe pânză.', s: { obiecte: cu(CAPCANE, 'k2', { lumina: true }) } },
  { c: 'B', q: { text: 'Pânza s-a strâns și s-a încrețit. Ce am făcut?', var: ['am tras prea tare', 'am folosit ac bont', 'am făcut un nod'], corect: 'am tras prea tare', bine: 'Corect! Ața trasă tare strânge pânza. O tragem ușor, doar până se așază.', rau: 'Pânza se încrețește când tragem prea tare de ață. Acul bont și nodul nu o strâng.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: la punctul înapoi uităm să ne întoarcem. Atunci iese punctul înainte, cu spații. Intrăm mereu în capătul împunsăturii de dinainte.', s: { obiecte: cu(CAPCANE, 'k3', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum țesem, ca bunicile la războiul de țesut. Rama noastră este un carton tare, cu crestături sus și jos. Un adult ne ajută să întindem firele de sus până jos. Ele se numesc urzeala.', s: { obiecte: cu(TESUT, 'u', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Firul pe care îl trecem de-a curmezișul se numește bătătura. Îl trecem pe deasupra unui fir de urzeală, apoi pe dedesubt, și tot așa, până la capăt.', s: { obiecte: cu(TESUT, 'bt', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La rândul următor facem invers. Unde firul a trecut pe deasupra, acum trece pe dedesubt. Așa rândurile se prind unele de altele și țesătura se ține.', s: { obiecte: RANDURI } },
  { c: 'B', q: { text: 'În primul rând, bătătura a trecut pe deasupra primului fir. În al doilea rând trece...', var: ['pe dedesubt', 'tot pe deasupra'], corect: 'pe dedesubt', bine: 'Bravo! Fiecare rând nou face invers decât cel de dinainte.', rau: 'Rândul nou face invers: unde a fost sus, acum e jos. Altfel rândurile nu se prind.' }, s: { obiecte: cu(RANDURI, 'rd2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu tragem tare de bătătură, altfel țesătura se strânge la mijloc. Lăsăm firul puțin în arc, apoi împingem rândul în jos cu degetele, ca țesătura să fie deasă.' },
  { c: 'C', poza: 'bucuros', t: 'Am țesut un covoraș cu dungi roșii și galbene, pentru căsuța păpușii!', s: { obiecte: [{ k: 'covor', e: '🧶', l: 'covorașul țesut', x: 312, y: 160, m: 130 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre cusut și țesut.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Coasem și țesem', randuri: ['Ac bont, nod pe dos, un adult lângă mine', 'Înainte: cu spații · Înapoi: linie plină', 'Cruciulița: X, cu firele de sus la fel', 'Urzeala e întinsă, bătătura trece prin ea', 'Rândul nou se țese invers'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Punctul înainte lasă spații, punctul înapoi face linie plină, cruciulița face X. Urzeala e întinsă pe ramă, bătătura trece printre fire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Punctul care face liniuțe cu spații este punctul...', null, 'înainte', ['înapoi', 'în cruciuliță']),
    b('🪡 Acul cu care cos copiii are vârful...', 'Ce fel de vârf are acul cu care cos copiii?', 'bont', ['ascuțit', 'tăios'], 'Acul de canava are vârful bont, ca să nu ne înțepăm.'),
    b('Firele întinse pe rama de țesut se numesc...', null, 'urzeală', ['bătătură', 'nasturi']),
    // mediu
    e('Prima împunsătură o facem de pe dos, ca nodul să rămână...', null, 'pe dos', ['pe față', 'în ac'], 'Nodul stă ascuns pe partea care nu se vede.'),
    e('Ca să nu se încurce, ața o tăiem cel mult cât...', null, 'brațul', ['două brațe', 'toată sala'], 'Ața scurtă nu se încurcă și nu face noduri.'),
    e('La cruciuliță, firele de deasupra merg...', null, 'în aceeași parte', ['în toate părțile', 'în cerc'], 'Toate firele de deasupra se înclină la fel.'),
    // de gândire
    e('Pânza s-a încrețit. Am tras de ață prea...', null, 'tare', ['ușor', 'puțin'], 'Ața trasă tare strânge pânza.'),
    e('🧶 Al doilea rând de bătătură, față de primul, trece...', 'Cum trece al doilea rând de bătătură, față de primul?', 'invers', ['la fel', 'pe margine'], 'Unde primul rând a trecut pe sus, al doilea trece pe jos.'),
  ];
}
