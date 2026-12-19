// Istorie, clasa a IV-a (varianta Completă): Comunitatea locală și națională – tradiții, sărbători, religie, monumente ale
// eroilor, pe larg. Tradiția (obiceiuri, meșteșuguri, port popular – ia cu altiță), moștenirea comunității; tradiții
// românești în patrimoniul cultural imaterial UNESCO (Călușul, colindatul în ceată bărbătească, ceramica de Horezu,
// Mărțișorul); sărbători de familie, religioase și naționale (civile); 1 Decembrie și Adunarea de la Alba Iulia; religia
// și lăcașul de cult, prezentate descriptiv; libertatea credinței în Constituție; erou, monument, a comemora, moment de
// reculegere, Ziua Eroilor (de Înălțare); exersăm: sortăm sărbători, citim inscripția unui monument (1916–1918, 1941–1945)
// ca sursă istorică; capcane (nu orice zi liberă e religioasă; Paștele ortodox și cel catolic pot cădea în zile diferite;
// eroii nu sunt doar generali – Ecaterina Teodoroiu); aplicăm: Crucea Eroilor de pe Caraiman, Arcul de Triumf și
// Mormântul Ostașului Necunoscut, purtarea într-un lăcaș de cult al altei religii, mic proiect despre monumentul
// eroilor din localitate. Varianta De bază: cl4-traditii-eroi. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-traditii-eroi-complet', baza: 'cl4-traditii-eroi', titlu: 'Comunitatea: tradiții, sărbători, religie, monumente ale eroilor', icon: '🕯️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-comunitatea-traditii-eroi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 28, c: '#16a34a' });

const DETECTIV = [ob('d1', '🔎', 'detectivi', 100, 150, 90), ob('d2', '🎶', 'obiceiuri', 250, 150, 76), ob('d3', '⛪', 'lăcașuri de cult', 400, 150, 76), ob('d4', '🏛️', 'monumente', 540, 150, 76)];
const LANT = [
  ob('l1', '👴', 'străbunicii', 80, 140, 70), sag('ls1', 160, 140), ob('l2', '👵', 'bunicii', 240, 140, 70), sag('ls2', 320, 140),
  ob('l3', '👩', 'părinții', 400, 140, 70), sag('ls3', 480, 140), ob('l4', '🧒', 'tu', 560, 140, 70),
  et('l5', 'tradiția: transmisă din generație în generație', 312, 300, '#fde68a', 18),
];
const FELURI = [
  ob('f1', '🎶', 'obiceiuri', 112, 120, 84), ob('f2', '🏺', 'meșteșuguri', 312, 120, 84), ob('f3', '👚', 'port popular', 512, 120, 84),
  et('f4', 'colindul, Plugușorul', 112, 260, '#e5e7eb', 16), et('f5', 'olăritul, țesutul', 312, 260, '#e5e7eb', 16), et('f6', 'ia cu altiță', 512, 260, '#e5e7eb', 16),
];
const UNESCO = [
  et('u0', 'Patrimoniul cultural imaterial UNESCO', 312, 50, '#bfdbfe', 20),
  et('u1', '💃 Călușul', 150, 150, '#e5e7eb', 20), et('u2', '🎶 colindatul în ceată bărbătească', 420, 150, '#e5e7eb', 18),
  et('u3', '🏺 ceramica de Horezu', 150, 250, '#e5e7eb', 20), et('u4', '🌼 Mărțișorul', 420, 250, '#e5e7eb', 20),
];
const TABEL = [
  et('t1', 'de familie', 110, 50, '#bbf7d0', 19), et('t2', 'religioase', 312, 50, '#fde68a', 19), et('t3', 'naționale (civile)', 512, 50, '#bfdbfe', 19),
  ob('tf1', '🎂', 'ziua de naștere', 110, 150, 60), ob('tf2', '📛', 'onomastica', 110, 260, 60),
  ob('tr1', '🎄', 'Crăciunul', 312, 150, 60), ob('tr2', '🥚', 'Paștele', 312, 260, 60),
  ob('tn1', '🇷🇴', 'Ziua Națională', 512, 150, 60), ob('tn2', '🎖️', 'Ziua Eroilor', 512, 260, 60),
];
const UNIRE = [ob('un1', '🏰', 'Alba Iulia', 312, 110, 100), et('un2', '1 Decembrie 1918: Adunarea de la Alba Iulia', 312, 250, '#bfdbfe', 19), et('un3', 'Marea Unire: Ziua Națională', 312, 320, '#fde68a', 19)];
const LACASURI = [
  ob('la1', '⛪', 'biserica: creștinii', 112, 130, 86), ob('la2', '🕌', 'moscheea: musulmanii', 312, 130, 86), ob('la3', '🕍', 'sinagoga: evreii', 512, 130, 86),
  et('la4', 'lăcaș de cult = locul unde se adună credincioșii să se roage', 312, 300, '#fde68a', 17),
];
const CREDINTE = [
  et('cr1', 'ortodocși (cei mai mulți)', 160, 70, '#e5e7eb', 18), et('cr2', 'romano-catolici', 460, 70, '#e5e7eb', 18),
  et('cr3', 'greco-catolici, reformați și alți creștini', 312, 150, '#e5e7eb', 18),
  et('cr4', 'musulmani (mai ales în Dobrogea)', 200, 230, '#e5e7eb', 18), et('cr5', 'evrei', 480, 230, '#e5e7eb', 18),
  et('cr6', 'și oameni care nu urmează nicio religie', 312, 310, '#bbf7d0', 18),
];
const LIBERTATE = [ob('lb1', '📜', 'Constituția României', 180, 150, 100), et('lb2', 'libertatea credinței: fiecare alege', 430, 150, '#bbf7d0', 19), ob('lb3', '🤝', 'respect', 312, 300, 60)];
const TERMENI = [
  et('te1', 'EROU: om care a făcut, cu mare curaj, ceva important pentru ceilalți', 312, 70, '#fde68a', 16),
  et('te2', 'MONUMENT: construcție care păstrează amintirea unor oameni sau fapte', 312, 170, '#bfdbfe', 16),
  et('te3', 'A COMEMORA: a-ți aminti cu respect de cei care nu mai trăiesc', 312, 270, '#bbf7d0', 16),
];
const ZIUA_EROILOR = [ob('z1', '💐', 'coroane și flori', 112, 150, 84), ob('z2', '🤫', 'moment de reculegere', 312, 150, 84), ob('z3', '🎺', 'ceremonie', 512, 150, 84), et('z4', 'Ziua Eroilor: de Înălțare, la 40 de zile după Paștele ortodox', 312, 300, '#fde68a', 17)];
const INSCRIPTIE = [
  ob('i0', '🏛️', '', 110, 160, 110),
  et('i1', 'EROILOR DIN COMUNA VALEA MARE', 380, 70, '#e5e7eb', 18),
  et('i2', '1916–1918', 300, 150, '#e5e7eb', 22), et('i3', '1941–1945', 460, 150, '#e5e7eb', 22),
  et('i4', 'Ion Popa · Gheorghe Matei · Vasile Dinu …', 380, 230, '#e5e7eb', 17),
];
const SURSA = [...INSCRIPTIE, et('i5', 'monumentul este și o sursă istorică', 312, 320, '#bbf7d0', 19)];
const CALENDAR = [ob('k1', '🗓️', 'calendarul ortodox', 170, 150, 90), ob('k2', '🗓️', 'calendarul catolic', 450, 150, 90), et('k3', 'Paștele: uneori aceeași zi, alteori zile diferite', 312, 300, '#fde68a', 18)];
const CIVILE = [ob('cv1', '🇷🇴', '1 Decembrie: Ziua Națională', 170, 150, 84), ob('cv2', '🧒', '1 iunie: Ziua Copilului', 450, 150, 84), et('cv3', 'sărbători civile: ale tuturor, oricare le-ar fi credința', 312, 300, '#bbf7d0', 18)];
const ECATERINA = [ob('ec1', '🎖️', 'Ecaterina Teodoroiu', 200, 140, 100), et('ec2', 'eroina de la Jiu', 460, 110, '#fde68a', 20), et('ec3', 'Primul Război Mondial', 460, 190, '#e5e7eb', 18)];
const CARAIMAN = [ob('cm1', '⛰️', 'vârful Caraiman, Munții Bucegi', 180, 150, 110), ob('cm2', '✝️', 'Crucea Eroilor', 460, 140, 90), et('cm3', 'ridicată în anii 1926–1928', 312, 300, '#e5e7eb', 18)];
const BUCURESTI = [ob('bu1', '🏛️', 'Arcul de Triumf', 170, 140, 100), ob('bu2', '🕯️', 'Mormântul Ostașului Necunoscut', 450, 140, 90), et('bu3', 'București', 312, 300, '#bfdbfe', 20)];
const VIZITA = [ob('v1', '🤫', 'vorbesc încet', 112, 150, 80), ob('v2', '👕', 'haine potrivite', 312, 150, 80), ob('v3', '📷', 'întreb de poze', 512, 150, 80), et('v4', 'respect regulile locului', 312, 300, '#bbf7d0', 20)];
const PROIECT = [
  ob('pr1', '📍', 'caut monumentul', 75, 140, 70), ob('pr2', '📝', 'notez numele', 230, 140, 70), ob('pr3', '👵', 'întreb bunicii', 385, 140, 70), ob('pr4', '💐', 'aduc o floare', 545, 140, 70),
  et('pr5', 'micul cercetător al comunității', 312, 300, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi suntem detectivi ai comunității. Căutăm urmele trecutului în obiceiuri, în sărbători, în lăcașurile de cult și pe monumente.', s: { obiecte: DETECTIV } },
  { c: 'C', poza: 'gandeste', t: 'Bunica spune că, atunci când era mică, mergea cu colindul la fel ca mine. Cum s-a păstrat obiceiul atâta timp?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare generație l-a învățat de la cea dinainte. Asta este o tradiție: un obicei, o credință sau un meșteșug păstrat și transmis din generație în generație. Tradițiile sunt o parte din moștenirea comunității.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'Ce înseamnă că o tradiție se transmite din generație în generație?', var: ['trece de la bunici la nepoți', 'se schimbă în fiecare an', 'o știe un singur om'], corect: 'trece de la bunici la nepoți', bine: 'Corect! Străbunicii au învățat-o bunicilor, bunicii părinților, iar părinții o învață copiilor.', rau: 'O tradiție trece de la o generație la alta: de la bunici la părinți, apoi la copii și la nepoți.' }, s: { obiecte: cu(LANT, 'l5', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Tradițiile sunt de mai multe feluri. Sunt obiceiuri legate de sărbători și de anotimpuri, ca colindul. Sunt meșteșuguri, ca olăritul sau țesutul. Și este portul popular, adică hainele tradiționale ale unei zone, ca ia cu altiță.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Unele tradiții românești sunt atât de prețioase, încât UNESCO, o organizație a țărilor lumii, le-a trecut pe lista patrimoniului cultural imaterial al omenirii. Printre ele sunt Călușul, colindatul în ceată bărbătească, ceramica de Horezu și Mărțișorul.', s: { obiecte: UNESCO } },
  { c: 'B', poza: 'arata', t: 'Și sărbătorile sunt de mai multe feluri. Sărbătorile de familie sunt ziua de naștere sau onomastica, adică ziua numelui. Sărbătorile religioase țin de credință, ca Paștele și Crăciunul. Sărbătorile naționale, numite și civile, sunt ale întregii țări.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Ziua Națională a României este pe întâi decembrie. În anul o mie nouă sute optsprezece, la Alba Iulia, o mare adunare a românilor din Transilvania a hotărât unirea cu România. De aceea îi spunem Marea Unire.', s: { obiecte: UNIRE } },
  { c: 'B', poza: 'arata', t: 'Acum, religia. Ea cuprinde credința în Dumnezeu, rugăciunile, sărbătorile și regulile unei comunități de credincioși. Locul în care credincioșii se adună să se roage se numește lăcaș de cult.', s: { obiecte: LACASURI } },
  { c: 'B', poza: 'arata', t: 'Cei mai mulți locuitori ai României sunt creștini ortodocși. Alături de ei trăiesc romano-catolici, greco-catolici, reformați și alți creștini, apoi musulmani, mai ales în Dobrogea, și evrei. Sunt și oameni care nu urmează nicio religie.', s: { obiecte: CREDINTE } },
  { c: 'B', q: { text: 'Ce este un lăcaș de cult?', var: ['locul unde se roagă credincioșii', 'un muzeu de istorie', 'o sală de festivități'], corect: 'locul unde se roagă credincioșii', bine: 'Bravo! Biserica, moscheea și sinagoga sunt lăcașuri de cult.', rau: 'Lăcașul de cult este locul unde se adună credincioșii să se roage: biserica, moscheea sau sinagoga.' }, s: { obiecte: cu(LACASURI, 'la4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Constituția, legea cea mai importantă a țării, apără libertatea credinței. Fiecare om poate urma o religie sau poate să nu urmeze niciuna. Iar noi nu râdem de nimeni și nu ocolim pe nimeni din cauza credinței lui.', s: { obiecte: LIBERTATE } },
  { c: 'B', poza: 'arata', t: 'Acum, eroii. Un erou a făcut, cu mare curaj, ceva important pentru ceilalți. Un monument păstrează amintirea unor oameni sau fapte, iar a comemora înseamnă a-ți aminti cu respect de cei care nu mai trăiesc.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Mulți eroi ai României au luptat în Primul Război Mondial, între anii o mie nouă sute paisprezece și o mie nouă sute optsprezece. România a intrat în război în anul o mie nouă sute șaisprezece.', s: { obiecte: [ob('pr', '🎖️', 'eroii', 312, 110, 100)], creta: ['Primul Război Mondial: 1914–1918', 'România intră în război: 1916'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Ziua Eroilor se ține în fiecare an în ziua Înălțării, o sărbătoare creștină care vine la patruzeci de zile după Paștele ortodox. Atunci, oamenii depun coroane și flori la monumente și păstrează un moment de reculegere.', s: { creta: [], obiecte: ZIUA_EROILOR } },
  { c: 'B', q: { text: 'Ce înseamnă a comemora?', var: ['a-ți aminti cu respect', 'a da o petrecere', 'a ridica o casă'], corect: 'a-ți aminti cu respect', bine: 'Corect! De Ziua Eroilor îi comemorăm pe cei care și-au dat viața pentru țară.', rau: 'A comemora înseamnă a-ți aminti cu respect de cei care nu mai trăiesc, cum facem de Ziua Eroilor.' }, s: { obiecte: cu(TERMENI, 'te3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să sortăm sărbători! Îți spun o zi, iar tu îmi spui în ce coloană o pui. Prima: ziua de naștere a bunicului.', s: { obiecte: TABEL } },
  { c: 'C', poza: 'gandeste', t: 'Este o sărbătoare de familie! O ținem noi, acasă, cu tortul bunicului.' },
  { c: 'B', q: { text: 'Paștele este o sărbătoare:', var: ['religioasă', 'națională', 'de familie'], corect: 'religioasă', bine: 'Bravo! La Paște, creștinii sărbătoresc Învierea lui Iisus. Îl petrecem în familie, dar sărbătoarea ține de credință.', rau: 'Paștele îl petrecem în familie, dar este o sărbătoare religioasă: creștinii sărbătoresc atunci Învierea lui Iisus.' }, s: { obiecte: cu(TABEL, 'tr2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum citim un monument, ca adevărați istorici. Sus scrie pentru cine a fost ridicat. Apoi sunt doi ani de început și de sfârșit, și dedesubt, numele oamenilor din comună.', s: { obiecte: INSCRIPTIE } },
  { c: 'C', poza: 'gandeste', t: 'Primii ani sunt ai Primului Război Mondial. Dar al doilea șir de ani ce înseamnă?' },
  { c: 'B', q: { text: 'Ce război amintesc anii 1941–1945 de pe monument?', rostit: 'Ce război amintesc anii o mie nouă sute patruzeci și unu până la o mie nouă sute patruzeci și cinci, de pe monument?', var: ['al Doilea Război Mondial', 'Primul Război Mondial', 'războaiele dacilor'], corect: 'al Doilea Război Mondial', bine: 'Corect! Monumentul păstrează amintirea eroilor comunei din ambele războaie mondiale.', rau: 'Primul Război Mondial a fost între anii o mie nouă sute paisprezece și o mie nouă sute optsprezece. Anii de la o mie nouă sute patruzeci și unu la o mie nouă sute patruzeci și cinci sunt ai celui de-al Doilea Război Mondial.' }, s: { obiecte: cu(INSCRIPTIE, 'i3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Ai citit monumentul ca un istoric! Un monument este și o sursă istorică: ne spune cine a plecat din comună, în ce războaie și cum își amintește comunitatea de ei.', s: { obiecte: SURSA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu orice zi de sărbătoare este religioasă. Întâi decembrie și Ziua Copilului, pe întâi iunie, sunt sărbători civile. Ele sunt ale tuturor, oricare le-ar fi credința.', s: { obiecte: CIVILE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toți credincioșii țin aceeași sărbătoare în aceeași zi. Ortodocșii și catolicii își calculează data Paștelui după calendare diferite. De aceea, în unii ani sărbătoresc în aceeași zi, iar în alții, la date diferite.', s: { obiecte: CALENDAR } },
  { c: 'B', q: { text: 'Prietenul tău catolic a sărbătorit Paștele cu o săptămână înaintea ta. De ce?', var: ['alt calendar', 'a greșit data', 'nu era Paștele'], corect: 'alt calendar', bine: 'Corect! Catolicii și ortodocșii calculează data Paștelui după calendare diferite. Fiecare a sărbătorit la data corectă pentru el.', rau: 'Nimeni nu a greșit. Catolicii și ortodocșii calculează data Paștelui după calendare diferite.' }, s: { obiecte: cu(CALENDAR, 'k3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: eroii nu sunt doar regi și generali. Cei mai mulți au fost oameni obișnuiți: țărani, meseriași, învățători. Printre ei, o tânără din Gorj, Ecaterina Teodoroiu, numită eroina de la Jiu, a luptat în Primul Război Mondial.', s: { obiecte: ECATERINA } },
  { c: 'B', q: { text: 'Cine poate fi un erou?', var: ['orice om cu fapte de curaj', 'doar un rege', 'doar un general'], corect: 'orice om cu fapte de curaj', bine: 'Bravo! Pe monumentele din sate sunt mai ales numele unor oameni obișnuiți, care au avut mult curaj.', rau: 'Erou poate fi orice om care face, cu mare curaj, ceva important pentru ceilalți. Cei mai mulți eroi au fost oameni obișnuiți.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pornim într-o excursie a amintirii. În Munții Bucegi, pe vârful Caraiman, se înalță Crucea Eroilor, ridicată acum aproape o sută de ani în amintirea eroilor din Primul Război Mondial. Se vede de departe, chiar din orașul Bușteni.', s: { obiecte: CARAIMAN } },
  { c: 'B', poza: 'arata', t: 'În București, de Ziua Națională, parada trece pe sub Arcul de Triumf. În Parcul Carol este Mormântul Ostașului Necunoscut: un soldat fără nume, care îi reprezintă pe toți eroii ale căror nume s-au pierdut.', s: { obiecte: BUCURESTI } },
  { c: 'B', q: { text: 'De ce este important Mormântul Ostașului Necunoscut?', var: ['îi reprezintă pe toți eroii', 'era al unui rege', 'e cel mai vechi'], corect: 'îi reprezintă pe toți eroii', bine: 'Corect! Prin el ne amintim și de eroii ale căror nume nu le mai cunoaștem.', rau: 'Ostașul necunoscut îi reprezintă pe toți eroii ale căror nume s-au pierdut. Așa nu este uitat niciunul.' }, s: { obiecte: cu(BUCURESTI, 'bu2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori vizităm cu clasa lăcașul de cult al unei alte religii. Ca vizitatori, respectăm regulile locului: vorbim încet, ne îmbrăcăm potrivit și întrebăm înainte să facem fotografii.', s: { obiecte: VIZITA } },
  { c: 'B', poza: 'arata', t: 'Acum poți fi și tu un mic cercetător al comunității. Găsește monumentul eroilor din localitatea ta, notează numele și anii scriși pe el, apoi întreabă-i pe bunici ce își amintesc. Iar de Ziua Eroilor poți duce o floare.', s: { obiecte: PROIECT } },
  { c: 'C', poza: 'bucuros', t: 'Și pot face o fișă despre o tradiție din familia mea, cu desene și cu ce povestește bunica!' },
  { c: 'B', q: { text: 'Vrei să afli ce eroi are localitatea ta. Ce faci mai întâi?', var: ['citesc monumentul eroilor', 'mă uit la desene animate', 'ghicesc niște nume'], corect: 'citesc monumentul eroilor', bine: 'Bravo! Monumentul este o sursă istorică. Apoi îi poți întreba pe bunici și poți căuta la biblioteca sau la muzeul local.', rau: 'Pe monumentul eroilor sunt scrise numele lor. El este o sursă istorică, de la care pornește cercetarea ta.' }, s: { obiecte: cu(PROIECT, 'pr2', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce păstrează o comunitate din trecutul ei.', s: { obiecte: [], card: { titlu: '⭐ Tradiții, sărbători, eroi', randuri: ['Tradiția: obicei transmis din generație în generație.', 'Sărbători de familie, religioase și naționale.', 'Lăcașul de cult: biserica, moscheea, sinagoga.', 'Fiecare om are dreptul la credința lui.', 'Pe eroi îi comemorăm la monumente, cu respect.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o tradiție?', null, 'obicei transmis de generații', ['o modă de o vară', 'o regulă de joc'], 'Tradiția este un obicei, o credință sau un meșteșug transmis din generație în generație.'),
    b('Lăcașul de cult al creștinilor este:', null, 'biserica', ['moscheea', 'sinagoga'], 'Creștinii se roagă în biserică, musulmanii în moschee, iar evreii în sinagogă.'),
    b('Ce sărbătorim pe 1 Decembrie?', 'Ce sărbătorim pe întâi decembrie?', 'Ziua Națională', ['Ziua Eroilor', 'Paștele'], 'Pe întâi decembrie este Ziua Națională a României, în amintirea Marii Uniri de la Alba Iulia.'),
    // mediu
    e('Ziua de naștere a bunicii este o sărbătoare:', null, 'de familie', ['religioasă', 'națională'], 'Zilele de naștere și onomasticile sunt sărbători de familie.'),
    e('Ce înseamnă a comemora?', null, 'a-ți aminti cu respect', ['a da o petrecere', 'a ridica o casă'], 'A comemora înseamnă a-ți aminti cu respect de cei care nu mai trăiesc.'),
    e('Care tradiție românească este în patrimoniul UNESCO?', null, 'Mărțișorul', ['Ziua Copilului', 'zilele orașului'], 'Mărțișorul, Călușul, colindatul în ceată bărbătească și ceramica de Horezu sunt în patrimoniul UNESCO.'),
    // de gândire
    e('Pe un monument scrie 1916–1918. Ce război amintește?', 'Pe un monument scrie: o mie nouă sute șaisprezece până la o mie nouă sute optsprezece. Ce război amintește?', 'Primul Război Mondial', ['al Doilea Război Mondial', 'războaiele dacilor'], 'România a luptat în Primul Război Mondial de la intrarea în război până la sfârșitul lui.'),
    e('Un coleg nu ține nicio sărbătoare religioasă. Ce este corect?', null, 'e dreptul lui', ['trebuie certat', 'nu are voie'], 'Constituția apără libertatea credinței: fiecare poate urma o religie sau niciuna.'),
  ];
}
