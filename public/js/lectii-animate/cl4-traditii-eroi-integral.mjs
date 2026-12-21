// Istorie, clasa a IV-a (varianta Integrală): Comunitatea — tradiții, sărbători, religie, monumente ale eroilor; toată
// lecția de la școală, spusă concis. Ce știm deja: comunitatea locală și națională, sărbătorile familiei. Tradiția
// (transmisă din generație în generație): obiceiuri (colindul, Plugușorul, Sorcova, Mărțișorul), meșteșuguri (olăritul,
// țesutul), portul popular (ia cu altiță); patrimoniul cultural imaterial UNESCO (Călușul, Doina, colindatul în ceată
// bărbătească, ceramica de Horezu, Mărțișorul). Sărbătorile: de familie, religioase, naționale sau civile (1 Decembrie și
// Adunarea de la Alba Iulia, 1918; 24 Ianuarie, Unirea Principatelor, 1859; 1 Iunie). Religia și lăcașurile de cult,
// prezentate descriptiv; bisericile de lemn din Maramureș și mănăstirile pictate din Bucovina ca patrimoniu; libertatea
// credinței în Constituție. Eroii: erou, monument, a comemora; Primul Război Mondial (România: 1916–1918), Ecaterina
// Teodoroiu, Mausoleul de la Mărășești, Crucea Eroilor de pe Caraiman, Arcul de Triumf, Mormântul Ostașului Necunoscut;
// Ziua Eroilor (de Înălțare). Exersăm: sortăm sărbători, citim un monument; capcane. Fără descrieri de lupte.
// Varianta De bază: cl4-traditii-eroi. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-traditii-eroi-integral', baza: 'cl4-traditii-eroi', titlu: 'Comunitatea: tradiții, sărbători, religie, monumente ale eroilor', icon: '🕯️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-comunitatea-traditii-eroi'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Tradițiile', 'Sărbătorile', 'Religia și lăcașurile de cult', 'Eroii și monumentele', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 28, c: '#16a34a' });

// Pornim, Ce știm deja
const DETECTIV = [ob('d1', '🎶', 'tradiții', 90, 150, 76), ob('d2', '🎄', 'sărbători', 240, 150, 76), ob('d3', '⛪', 'lăcașuri de cult', 390, 150, 76), ob('d4', '🏛️', 'monumente', 540, 150, 76)];
const STIM = [ob('k1', '🎂', 'sărbătorile familiei', 170, 130, 90), ob('k2', '🏘️', 'comunitatea', 450, 130, 90), et('k3', 'acum: ce păstrează comunitatea din trecut', 312, 290, '#fde68a', 19)];

// Tradițiile
const LANT = [
  ob('l1', '👴', 'străbunicii', 80, 140, 70), sag('ls1', 160, 140), ob('l2', '👵', 'bunicii', 240, 140, 70), sag('ls2', 320, 140),
  ob('l3', '👩', 'părinții', 400, 140, 70), sag('ls3', 480, 140), ob('l4', '🧒', 'tu', 560, 140, 70),
  et('l5', 'TRADIȚIA: transmisă din generație în generație', 312, 300, '#fde68a', 18),
];
const FELURI = [
  ob('f1', '🎶', 'obiceiuri', 112, 120, 84), ob('f2', '🏺', 'meșteșuguri', 312, 120, 84), ob('f3', '👚', 'port popular', 512, 120, 84),
  et('f4', 'colindul, Plugușorul', 112, 260, '#e5e7eb', 16), et('f5', 'olăritul, țesutul', 312, 260, '#e5e7eb', 16), et('f6', 'ia cu altiță', 512, 260, '#e5e7eb', 16),
];
const IARNA = [ob('i1', '🌟', 'colindul', 90, 120, 64), ob('i2', '🐂', 'Plugușorul', 240, 120, 64), ob('i3', '🌸', 'Sorcova', 390, 120, 64), ob('i4', '🐐', 'Capra', 540, 120, 64), et('i5', 'obiceiuri de iarnă: urări de bine, belșug și sănătate', 312, 280, '#fde68a', 17)];
const UNESCO = [
  et('u0', 'Patrimoniul cultural imaterial UNESCO', 312, 45, '#bfdbfe', 20),
  et('u1', '💃 Călușul', 150, 130, '#e5e7eb', 20), et('u2', '🎶 Doina', 450, 130, '#e5e7eb', 20),
  et('u3', '🎶 colindatul în ceată bărbătească', 312, 205, '#e5e7eb', 18),
  et('u4', '🏺 ceramica de Horezu', 150, 280, '#e5e7eb', 19), et('u5', '🌼 Mărțișorul', 450, 280, '#e5e7eb', 20),
];

// Sărbătorile
const TABEL = [
  et('t1', 'de familie', 110, 50, '#bbf7d0', 19), et('t2', 'religioase', 312, 50, '#fde68a', 19), et('t3', 'naționale (civile)', 512, 50, '#bfdbfe', 19),
  ob('tf1', '🎂', 'ziua de naștere', 110, 150, 60), ob('tf2', '📛', 'onomastica', 110, 260, 60),
  ob('tr1', '🎄', 'Crăciunul', 312, 150, 60), ob('tr2', '🥚', 'Paștele', 312, 260, 60),
  ob('tn1', '🇷🇴', 'Ziua Națională', 512, 150, 60), ob('tn2', '🎖️', 'Ziua Eroilor', 512, 260, 60),
];
const NATIONALE = [et('n1', '1 Decembrie: Ziua Națională (Marea Unire, 1918)', 312, 70, '#bfdbfe', 18), et('n2', '24 Ianuarie: Unirea Principatelor (1859)', 312, 150, '#bfdbfe', 18), et('n3', '1 Iunie: Ziua Copilului', 312, 230, '#bbf7d0', 18), et('n4', 'sărbători ale tuturor cetățenilor', 312, 310, '#fde68a', 19)];
const UNIRE = [ob('un1', '🏰', 'Alba Iulia', 312, 110, 100), et('un2', '1 Decembrie 1918: Adunarea de la Alba Iulia', 312, 250, '#bfdbfe', 19), et('un3', 'Marea Unire: Ziua Națională', 312, 320, '#fde68a', 19)];

// Religia
const LACASURI = [
  ob('la1', '⛪', 'biserica: creștinii', 112, 130, 86), ob('la2', '🕌', 'moscheea: musulmanii', 312, 130, 86), ob('la3', '🕍', 'sinagoga: evreii', 512, 130, 86),
  et('la4', 'LĂCAȘ DE CULT: locul unde se adună credincioșii să se roage', 312, 300, '#fde68a', 17),
];
const CREDINTE = [
  et('cr1', 'ortodocși (cei mai mulți)', 160, 70, '#e5e7eb', 18), et('cr2', 'romano-catolici', 460, 70, '#e5e7eb', 18),
  et('cr3', 'greco-catolici, reformați și alți creștini', 312, 150, '#e5e7eb', 18),
  et('cr4', 'musulmani (mai ales în Dobrogea)', 200, 230, '#e5e7eb', 18), et('cr5', 'evrei', 480, 230, '#e5e7eb', 18),
  et('cr6', 'și oameni care nu urmează nicio religie', 312, 310, '#bbf7d0', 18),
];
const PATRIMONIU = [ob('pa1', '⛪', 'bisericile de lemn, Maramureș', 170, 130, 100), ob('pa2', '🎨', 'mănăstirile pictate, Bucovina', 450, 130, 100), et('pa3', 'monumente UNESCO, păstrate de secole', 312, 290, '#fde68a', 19)];
const LIBERTATE = [ob('lb1', '📜', 'Constituția României', 180, 150, 100), et('lb2', 'libertatea credinței: fiecare alege', 430, 150, '#bbf7d0', 19), ob('lb3', '🤝', 'respect', 312, 300, 60)];

// Eroii
const TERMENI = [
  et('te1', 'EROU: om care a făcut, cu mare curaj, ceva important pentru ceilalți', 312, 70, '#fde68a', 16),
  et('te2', 'MONUMENT: construcție care păstrează amintirea unor oameni sau fapte', 312, 170, '#bfdbfe', 16),
  et('te3', 'A COMEMORA: a-ți aminti cu respect de cei care nu mai trăiesc', 312, 270, '#bbf7d0', 16),
];
const RAZBOI = [ob('r1', '🎖️', 'Ecaterina Teodoroiu', 170, 130, 100), ob('r2', '🏛️', 'Mausoleul de la Mărășești', 450, 130, 100), et('r3', 'Primul Război Mondial: România, 1916–1918', 312, 280, '#e5e7eb', 18)];
const CARAIMAN = [ob('cm1', '⛰️', 'vârful Caraiman, Munții Bucegi', 180, 150, 110), ob('cm2', '✝️', 'Crucea Eroilor', 460, 140, 90), et('cm3', 'ridicată în anii 1926–1928', 312, 300, '#e5e7eb', 18)];
const BUCURESTI = [ob('bu1', '🏛️', 'Arcul de Triumf', 170, 140, 100), ob('bu2', '🕯️', 'Mormântul Ostașului Necunoscut', 450, 140, 90), et('bu3', 'București', 312, 300, '#bfdbfe', 20)];
const ZIUA_EROILOR = [ob('z1', '💐', 'coroane și flori', 112, 150, 84), ob('z2', '🤫', 'moment de reculegere', 312, 150, 84), ob('z3', '🎺', 'ceremonie', 512, 150, 84), et('z4', 'Ziua Eroilor: de Înălțare, la 40 de zile după Paștele ortodox', 312, 300, '#fde68a', 17)];

// Exersăm, capcane
const INSCRIPTIE = [
  ob('i0', '🏛️', '', 110, 160, 110),
  et('i1', 'EROILOR DIN COMUNA VALEA MARE', 380, 70, '#e5e7eb', 18),
  et('i2', '1916–1918', 300, 150, '#e5e7eb', 22), et('i3', '1941–1945', 460, 150, '#e5e7eb', 22),
  et('i4', 'Ion Popa · Gheorghe Matei · Vasile Dinu …', 380, 230, '#e5e7eb', 17),
];
const SURSA = [...INSCRIPTIE, et('i5', 'monumentul este și o sursă istorică', 312, 320, '#bbf7d0', 19)];
const PROIECT = [
  ob('pr1', '📍', 'caut monumentul', 75, 140, 70), ob('pr2', '📝', 'notez numele', 230, 140, 70), ob('pr3', '👵', 'întreb bunicii', 385, 140, 70), ob('pr4', '💐', 'aduc o floare', 545, 140, 70),
  et('pr5', 'micul cercetător al comunității', 312, 300, '#fde68a', 20),
];
const CALENDAR = [ob('k1', '🗓️', 'calendarul ortodox', 170, 150, 90), ob('k2', '🗓️', 'calendarul catolic', 450, 150, 90), et('k3', 'Paștele: uneori aceeași zi, alteori zile diferite', 312, 300, '#fde68a', 18)];
const VIZITA = [ob('v1', '🤫', 'vorbesc încet', 112, 150, 80), ob('v2', '👕', 'haine potrivite', 312, 150, 80), ob('v3', '📷', 'întreb de poze', 512, 150, 80), et('v4', 'respect regulile locului', 312, 300, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre ce păstrează o comunitate din trecutul ei: tradițiile, sărbătorile, religia și monumentele eroilor.', s: { obiecte: DETECTIV } },
  { c: 'C', poza: 'gandeste', t: 'Bunica spune că, atunci când era mică, mergea cu colindul la fel ca mine. Cum s-a păstrat obiceiul atâta timp?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare generație l-a învățat de la cea dinainte. Asta este o tradiție, iar azi aflăm tot despre ea.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat că familia are sărbătorile ei și că oamenii din același loc formează o comunitate. O comunitate păstrează din trecut obiceiuri, sărbători, lăcașuri de cult și monumente.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Care dintre acestea este o sărbătoare de familie?', var: ['ziua de naștere a bunicului', 'Ziua Națională', 'Ziua Eroilor'], corect: 'ziua de naștere a bunicului', bine: 'Corect! O sărbătorim acasă, cu familia.', rau: 'Ziua Națională și Ziua Eroilor sunt ale întregii țări. Ziua de naștere a bunicului este o sărbătoare de familie.' }, s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce formează oamenii care trăiesc în același loc și se ajută?', var: ['o comunitate', 'un muzeu', 'un monument'], corect: 'o comunitate', bine: 'Bravo! Satul sau orașul tău este comunitatea ta locală.', rau: 'Oamenii care trăiesc în același loc, cu griji comune, formează o comunitate.' } },

  // Tradițiile
  { cap: 2, c: 'B', poza: 'arata', t: 'Tradiția este un obicei, o credință sau un meșteșug păstrat și transmis din generație în generație: de la străbunici la bunici, apoi la părinți și la tine. Tradițiile fac parte din moștenirea comunității.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Tradițiile sunt de mai multe feluri. Sunt obiceiuri legate de sărbători și de anotimpuri. Sunt meșteșuguri, ca olăritul, țesutul sau cusutul. Și este portul popular, adică hainele tradiționale ale fiecărei zone, ca ia cu altiță.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Iarna, copiii merg cu colindul. De Anul Nou merg cu Plugușorul și cu Sorcova, iar flăcăii, cu Capra. Toate aduc urări de bine, de belșug și de sănătate. Primăvara, pe întâi martie, ne dăruim mărțișoare.', s: { obiecte: IARNA } },
  { c: 'B', q: { text: 'Ce înseamnă că o tradiție se transmite din generație în generație?', var: ['cei mari îi învață pe cei mici', 'se cumpără din magazin', 'se inventează în fiecare an'], corect: 'cei mari îi învață pe cei mici', bine: 'Corect! Așa ajung obiceiurile de la străbunici până la tine.', rau: 'O tradiție nu se cumpără și nu se inventează din nou: cei mari îi învață pe cei mici.' }, s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Unele tradiții românești sunt atât de prețioase, încât UNESCO, o organizație a țărilor lumii, le-a trecut pe lista patrimoniului cultural imaterial al omenirii: Călușul, Doina, colindatul în ceată bărbătească, ceramica de Horezu și Mărțișorul.', s: { obiecte: UNESCO } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numește imaterial? Ceramica se poate atinge!' },
  { c: 'B', q: { text: 'Patrimoniul imaterial nu înseamnă vasele, ci:', var: ['priceperea și obiceiurile oamenilor', 'clădirile vechi', 'banii comunității'], corect: 'priceperea și obiceiurile oamenilor', bine: 'Bravo! Se păstrează meșteșugul de a face ceramica, nu doar vasele.', rau: 'Imaterial înseamnă ceva ce nu se poate atinge: priceperea meșterilor, cântecele, dansurile, obiceiurile.' }, s: { obiecte: cu(UNESCO, 'u4', { lumina: true }) } },

  // Sărbătorile
  { cap: 3, c: 'B', poza: 'arata', t: 'Sărbătorile sunt de trei feluri. Sărbătorile de familie sunt ziua de naștere sau onomastica. Sărbătorile religioase țin de credință, ca Paștele și Crăciunul. Sărbătorile naționale, numite și civile, sunt ale întregii țări.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Ziua Națională a României este pe întâi decembrie. În anul o mie nouă sute optsprezece, la Alba Iulia, o mare adunare a românilor din Transilvania a hotărât unirea cu România. De aceea îi spunem Marea Unire.', s: { obiecte: UNIRE } },
  { c: 'B', poza: 'arata', t: 'Pe douăzeci și patru ianuarie sărbătorim Unirea Principatelor, din o mie opt sute cincizeci și nouă, sub Alexandru Ioan Cuza. Iar pe întâi iunie, Ziua Copilului. Ele sunt sărbători ale tuturor cetățenilor.', s: { obiecte: NATIONALE } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 1 Decembrie?', rostit: 'Ce sărbătorim pe întâi decembrie?', var: ['Ziua Națională a României', 'Ziua Copilului', 'Mărțișorul'], corect: 'Ziua Națională a României', bine: 'Corect! Ne amintim de Marea Unire de la Alba Iulia.', rau: 'Ziua Copilului e pe întâi iunie, iar Mărțișorul pe întâi martie. Pe întâi decembrie este Ziua Națională.' }, s: { obiecte: UNIRE } },
  { c: 'B', q: { text: 'Ce unire sărbătorim pe 24 Ianuarie?', rostit: 'Ce unire sărbătorim pe douăzeci și patru ianuarie?', var: ['Unirea Principatelor, sub Cuza', 'Marea Unire', 'unirea lui Mihai Viteazul'], corect: 'Unirea Principatelor, sub Cuza', bine: 'Bravo! Moldova și Țara Românească s-au unit în o mie opt sute cincizeci și nouă.', rau: 'Marea Unire se sărbătorește pe întâi decembrie. Pe douăzeci și patru ianuarie sărbătorim Unirea Principatelor, sub Cuza.' }, s: { obiecte: NATIONALE } },

  // Religia și lăcașurile de cult
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, religia. Ea cuprinde credința în Dumnezeu, rugăciunile, sărbătorile și regulile unei comunități de credincioși. Locul în care credincioșii se adună să se roage se numește lăcaș de cult: biserica la creștini, moscheea la musulmani, sinagoga la evrei.', s: { obiecte: LACASURI } },
  { c: 'B', poza: 'arata', t: 'Cei mai mulți locuitori ai României sunt creștini ortodocși. Alături de ei trăiesc romano-catolici, greco-catolici, reformați și alți creștini, apoi musulmani, mai ales în Dobrogea, și evrei. Sunt și oameni care nu urmează nicio religie.', s: { obiecte: CREDINTE } },
  { c: 'B', q: { text: 'Ce este un lăcaș de cult?', var: ['locul unde se roagă credincioșii', 'un muzeu de arme', 'o școală de muzică'], corect: 'locul unde se roagă credincioșii', bine: 'Corect! Biserica, moscheea și sinagoga sunt lăcașuri de cult.', rau: 'Lăcașul de cult este locul în care credincioșii se adună să se roage.' }, s: { obiecte: LACASURI } },
  { c: 'B', poza: 'arata', t: 'Multe lăcașuri de cult vechi sunt și monumente de istorie și artă. Bisericile de lemn din Maramureș și mănăstirile cu picturi pe pereții de afară, din Bucovina, sunt pe lista patrimoniului mondial UNESCO.', s: { obiecte: PATRIMONIU } },
  { c: 'B', poza: 'arata', t: 'Constituția, legea cea mai importantă a țării, apără libertatea credinței. Fiecare om poate urma o religie sau poate să nu urmeze niciuna. Noi nu râdem de nimeni și nu ocolim pe nimeni din cauza credinței lui.', s: { obiecte: LIBERTATE } },
  { c: 'B', q: { text: 'Ce spune Constituția despre credință?', var: ['fiecare om își alege liber credința', 'toți trebuie să aibă aceeași religie', 'nimeni nu are voie să se roage'], corect: 'fiecare om își alege liber credința', bine: 'Bravo! Aceasta se numește libertatea credinței.', rau: 'Constituția apără libertatea credinței: fiecare om alege singur.' }, s: { obiecte: LIBERTATE } },

  // Eroii și monumentele
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, eroii. Un erou a făcut, cu mare curaj, ceva important pentru ceilalți. Un monument păstrează amintirea unor oameni sau fapte, iar a comemora înseamnă a-ți aminti cu respect de cei care nu mai trăiesc.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Mulți eroi ai României și-au apărat țara în Primul Război Mondial. România a participat la el între anii o mie nouă sute șaisprezece și o mie nouă sute optsprezece. Printre eroi a fost și o tânără din Gorj, Ecaterina Teodoroiu, numită eroina de la Jiu.', s: { obiecte: RAZBOI } },
  { c: 'B', poza: 'arata', t: 'La Mărășești se înalță un mausoleu, un monument mare care păstrează amintirea celor care au apărat țara în vara anului o mie nouă sute șaptesprezece. Iar în Munții Bucegi, pe vârful Caraiman, este Crucea Eroilor, care se vede de departe.', s: { obiecte: CARAIMAN } },
  { c: 'B', poza: 'arata', t: 'În București, de Ziua Națională, parada trece pe sub Arcul de Triumf. În Parcul Carol este Mormântul Ostașului Necunoscut: un soldat fără nume, care îi reprezintă pe toți eroii ale căror nume s-au pierdut.', s: { obiecte: BUCURESTI } },
  { c: 'B', poza: 'arata', t: 'Ziua Eroilor se ține în fiecare an de Înălțare, la patruzeci de zile după Paștele ortodox. Atunci, oamenii depun coroane și flori la monumente și păstrează un moment de reculegere, adică un minut de liniște.', s: { obiecte: ZIUA_EROILOR } },
  { c: 'B', q: { text: 'Ce înseamnă a comemora?', var: ['a-ți aminti cu respect de cei care nu mai trăiesc', 'a face o petrecere', 'a construi o casă'], corect: 'a-ți aminti cu respect de cei care nu mai trăiesc', bine: 'Corect! De Ziua Eroilor îi comemorăm pe eroi.', rau: 'A comemora înseamnă a-ți aminti cu respect de cei care nu mai trăiesc, cum facem de Ziua Eroilor.' }, s: { obiecte: cu(TERMENI, 'te3', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce este important Mormântul Ostașului Necunoscut?', var: ['îi reprezintă pe toți eroii fără nume', 'acolo este un rege', 'este o sală de spectacole'], corect: 'îi reprezintă pe toți eroii fără nume', bine: 'Bravo! Prin el îi cinstim pe toți cei ale căror nume nu le mai știm.', rau: 'Ostașul nu are nume tocmai ca să-i reprezinte pe toți eroii ale căror nume s-au pierdut.' }, s: { obiecte: BUCURESTI } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Hai să sortăm sărbători! Îți spun o zi, iar tu îmi spui în ce coloană o pui. Prima: ziua de naștere a bunicului.', s: { obiecte: TABEL } },
  { c: 'C', poza: 'gandeste', t: 'Este o sărbătoare de familie! O ținem noi, acasă, cu tortul bunicului.' },
  { c: 'B', q: { text: 'Paștele este o sărbătoare:', var: ['religioasă', 'de familie', 'civilă'], corect: 'religioasă', bine: 'Corect! Paștele ține de credința creștină.', rau: 'Paștele ține de credință, deci este o sărbătoare religioasă.' }, s: { obiecte: cu(TABEL, 'tr2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum citim un monument, ca istoricii. Sus scrie pentru cine a fost ridicat. Apoi sunt anii războaielor și, dedesubt, numele oamenilor din comună. Primii ani sunt ai Primului Război Mondial.', s: { obiecte: INSCRIPTIE } },
  { c: 'B', q: { text: 'Ce război amintesc anii 1941–1945 de pe monument?', rostit: 'Ce război amintesc anii o mie nouă sute patruzeci și unu până la o mie nouă sute patruzeci și cinci, de pe monument?', var: ['al Doilea Război Mondial', 'Primul Război Mondial', 'războiul lui Mihai Viteazul'], corect: 'al Doilea Război Mondial', bine: 'Bravo! Monumentul îi pomenește pe eroii din ambele războaie mondiale.', rau: 'Primul Război Mondial a fost mai devreme. Anii o mie nouă sute patruzeci și unu – o mie nouă sute patruzeci și cinci sunt ai celui de-al Doilea Război Mondial.' }, s: { obiecte: cu(INSCRIPTIE, 'i3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Un monument este și o sursă istorică: ne spune cine a plecat din comună, în ce războaie și cum își amintește comunitatea de ei. Caută monumentul din localitatea ta, notează numele și anii și întreabă-i pe bunici ce își amintesc.', s: { obiecte: PROIECT } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu orice zi de sărbătoare este religioasă. Întâi decembrie și Ziua Copilului sunt sărbători civile. Ele sunt ale tuturor, oricare le-ar fi credința.', s: { obiecte: NATIONALE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toți creștinii țin Paștele în aceeași zi. Ortodocșii și catolicii își calculează data după calendare diferite. În unii ani sărbătoresc împreună, în alții, la date diferite.', s: { obiecte: CALENDAR } },
  { c: 'B', q: { text: 'Prietenul tău catolic a sărbătorit Paștele cu o săptămână înaintea ta. De ce?', var: ['data se calculează diferit', 'a greșit calendarul', 'a vrut să fie primul'], corect: 'data se calculează diferit', bine: 'Corect! Nimeni n-a greșit: calendarele sunt diferite.', rau: 'Nu e o greșeală. Ortodocșii și catolicii calculează data Paștelui după calendare diferite.' }, s: { obiecte: CALENDAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: eroii nu sunt doar regi și generali. Cei mai mulți au fost oameni obișnuiți: țărani, meseriași, învățători. Iar când vizităm lăcașul de cult al altei religii, respectăm regulile locului: vorbim încet, ne îmbrăcăm potrivit și întrebăm înainte să facem fotografii.', s: { obiecte: VIZITA } },
  { c: 'B', q: { text: 'Cine poate fi un erou?', var: ['orice om care face ceva curajos pentru ceilalți', 'doar un rege', 'doar un om foarte bogat'], corect: 'orice om care face ceva curajos pentru ceilalți', bine: 'Bravo! Pe monumentele din sate sunt numele unor oameni obișnuiți.', rau: 'Eroii nu sunt doar regi sau generali. Orice om care face, cu curaj, ceva important pentru ceilalți poate fi un erou.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre tradiții, sărbători, religie și eroi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Tradiția: obicei transmis din generație în generație.', 'Obiceiuri, meșteșuguri, port popular; unele sunt patrimoniu UNESCO.', 'Sărbători: de familie, religioase, naționale (civile).', '1 Decembrie: Ziua Națională; 24 Ianuarie: Unirea Principatelor.', 'Lăcaș de cult: biserica, moscheea, sinagoga. Credința e liberă.', 'Erou, monument, a comemora; Ziua Eroilor: de Înălțare.', 'Monumentul eroilor este și o sursă istorică.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['tradiție: obicei păstrat din generație în generație', 'port popular: hainele tradiționale ale unei zone', 'lăcaș de cult: locul unde se roagă credincioșii', 'erou: om care face, cu curaj, ceva important pentru alții', 'monument: păstrează amintirea unor oameni sau fapte', 'a comemora: a-ți aminti cu respect'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Tradiția este un obicei, o credință sau un meșteșug transmis din generație în generație.',
    'Tradițiile: obiceiuri (colindul, Plugușorul, Mărțișorul), meșteșuguri (olăritul, țesutul), portul popular (ia).',
    'Călușul, Doina, colindatul în ceată bărbătească, ceramica de Horezu și Mărțișorul sunt patrimoniu UNESCO.',
    'Sărbătorile sunt de familie, religioase sau naționale (civile). 1 Decembrie este Ziua Națională (Marea Unire, 1918).',
    'Lăcașul de cult este locul unde se roagă credincioșii: biserica, moscheea, sinagoga. Constituția apără libertatea credinței.',
    'Eroul face, cu mare curaj, ceva important pentru ceilalți. Monumentele păstrează amintirea eroilor.',
    'Ziua Eroilor se ține de Înălțare; atunci comemorăm eroii, cu flori și un moment de reculegere.',
  ],
  cuvinte: [
    { cuvant: 'tradiție', sens: 'obicei păstrat din generație în generație' },
    { cuvant: 'port popular', sens: 'hainele tradiționale ale unei zone' },
    { cuvant: 'lăcaș de cult', sens: 'locul unde se adună credincioșii să se roage' },
    { cuvant: 'erou', sens: 'om care a făcut, cu mare curaj, ceva important pentru ceilalți' },
    { cuvant: 'monument', sens: 'construcție care păstrează amintirea unor oameni sau fapte' },
    { cuvant: 'a comemora', sens: 'a-ți aminti cu respect de cei care nu mai trăiesc' },
  ],
  intrebari: [
    { q: 'Ce fel de sărbători cunoști? Dă câte un exemplu.', r: 'De familie (ziua de naștere), religioase (Crăciunul), naționale (1 Decembrie).' },
    { q: 'Ce s-a hotărât la Alba Iulia, pe 1 Decembrie 1918?', r: 'Unirea Transilvaniei cu România: Marea Unire.' },
    { q: 'Ce facem de Ziua Eroilor?', r: 'Depunem flori la monumente și păstrăm un moment de reculegere.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este o tradiție?', null, 'un obicei păstrat din generație în generație', ['o modă de azi', 'o lege nouă'], 'Tradiția trece de la cei mari la cei mici.'),
    e('Cum se numește locul unde se roagă creștinii?', null, 'biserică', ['moschee', 'sinagogă'], 'Creștinii: biserica. Musulmanii: moscheea. Evreii: sinagoga.'),
    e('Când este Ziua Națională a României?', null, 'pe 1 Decembrie', ['pe 1 Iunie', 'pe 1 Martie'], 'Pe întâi decembrie sărbătorim Marea Unire.'),
    e('Ce este ia?', null, 'o cămașă a portului popular', ['un instrument', 'un dans'], 'Ia face parte din portul popular românesc.'),
    // mediu
    e('Ce obicei de Anul Nou aduce urări de belșug pentru anul care vine?', null, 'Plugușorul', ['Mărțișorul', 'Ziua Eroilor'], 'De Anul Nou, copiii merg cu Plugușorul și cu Sorcova.'),
    e('Ziua Copilului este o sărbătoare:', null, 'civilă', ['religioasă', 'de familie'], 'Este a tuturor copiilor, oricare le-ar fi credința.'),
    e('Unde s-a hotărât Marea Unire, în 1918?', 'Unde s-a hotărât Marea Unire, în o mie nouă sute optsprezece?', 'la Alba Iulia', ['la Iași', 'la Craiova'], 'Adunarea de la Alba Iulia a hotărât unirea Transilvaniei cu România.'),
    e('Ce meșteșug a fost trecut în patrimoniul UNESCO?', null, 'ceramica de Horezu', ['fabricarea mașinilor', 'construirea blocurilor'], 'Ceramica de Horezu este o tradiție a olarilor din Vâlcea.'),
    e('Ce este un moment de reculegere?', null, 'un minut de liniște, în amintirea cuiva', ['o pauză de joacă', 'un cântec vesel'], 'Păstrăm liniște ca să ne amintim cu respect de eroi.'),
    e('Cum era numită Ecaterina Teodoroiu?', null, 'eroina de la Jiu', ['regina munților', 'doamna Moldovei'], 'Ecaterina Teodoroiu, din Gorj, este numită eroina de la Jiu.'),
    // de gândire
    e('Ziua Eroilor se ține:', null, 'de Înălțare, după Paștele ortodox', ['mereu pe 1 ianuarie', 'de ziua fiecărui copil'], 'Ziua Eroilor este de Înălțare, la patruzeci de zile după Paștele ortodox.'),
    e('Cineva râde de credința unui coleg. Ce spune Constituția?', null, 'fiecare își alege liber credința', ['toți trebuie să creadă la fel', 'credința nu contează'], 'Constituția apără libertatea credinței; noi îi respectăm pe toți.'),
    e('Ce afli citind un monument al eroilor din comuna ta?', null, 'cine a plecat la război din comună', ['vremea de mâine', 'prețul pâinii'], 'Monumentul este o sursă istorică: are nume și ani.'),
    e('De ce este ceramica de Horezu patrimoniu imaterial?', null, 'se păstrează priceperea meșterilor', ['vasele nu se pot atinge', 'vasele nu mai există'], 'Patrimoniul imaterial este priceperea și obiceiurile oamenilor.'),
  ];
}
