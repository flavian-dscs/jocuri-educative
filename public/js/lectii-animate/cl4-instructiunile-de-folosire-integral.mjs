// Limba și literatura română, clasa a IV-a (varianta Integrală): instrucțiunile de folosire – toată lecția, spusă concis.
// Ce știm deja: textul funcțional (instrucțiuni, rețetă, orar). Termenii: a pune în funcțiune, comutatorul,
// compartimentul bateriilor, avertismentul, legenda. Părțile foii: denumirea, vârsta recomandată (de ce „nu sub 3 ani”),
// conținutul cutiei, desenul cu legendă; avertismentele (bateriile cu un adult, plus la plus, nu amestecăm noi cu vechi,
// lumina în ochi, bateriile uzate la colectare); pașii numerotați și limba lor (verbe care cer, câte o acțiune pe rând,
// cuvinte de ordine), „apasă scurt” și „ține apăsat”, verificarea rezultatului; „Probleme și soluții” (problema, cauza
// posibilă, ce faci), oprirea și păstrarea foii. Capcane: sărim la pași, sărim un pas, apăsăm la întâmplare, aruncăm
// foaia. Aplicăm: cronometrul (numărătoarea inversă, aducerea la zero) și scriem noi instrucțiuni pentru o lampă.
// Programa: CS 3.1. Instrucțiuni originale („Proiectorul de stele”, „Cronometrul”), de Bipo.
// Variantele De bază și Completă: cl4-instructiunile-de-folosire(-complet). Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-instructiunile-de-folosire-integral', baza: 'cl4-instructiunile-de-folosire', titlu: 'Instrucțiunile de folosire', icon: '📄', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-instructiunile-de-folosire'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Părțile foii cu instrucțiuni', 'Avertismentele', 'Pașii și cuvintele lor', 'Probleme și soluții', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const FUNCTIONAL = [
  ...rand([['x1', '📄', 'instrucțiuni'], ['x2', '🧁', 'rețetă'], ['x3', '🗓️', 'orar']], 120, { m: 80 }),
  { k: 'fw', w: 'Textul funcțional: ne ajută să facem ceva', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 },
];
const TERMENI = coloanaCuv([
  ['t1', 'a pune în funcțiune: a face aparatul să meargă'],
  ['t2', 'comutatorul: butonul cu PORNIT și OPRIT'],
  ['t3', 'compartimentul bateriilor: locul bateriilor'],
  ['t4', 'avertismentul: ce e periculos și cum ne ferim'],
], 80, { m: 19, bg: '#e0f2fe' }, 76);
const PROIECTOR = [
  { k: 'cer', e: '✨', x: 312, y: 60, m: 70 },
  { k: 'pr', e: '🔦', x: 312, y: 170, m: 110 },
  { k: 'pw', w: 'Proiectorul de stele', box: true, bg: '#fde68a', m: 28, x: 312, y: 300 },
];
const FOAIA = [
  { k: 'ft', w: 'Proiectorul de stele', x: 312, y: 30, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['f1', '🎂 Vârsta recomandată: de la 6 ani'],
    ['f2', '⚠️ Nu este potrivit pentru copiii sub 3 ani: conține piese mici.'],
    ['f3', '📦 Cutia conține: proiectorul, 2 discuri (stele, planete), foaia'],
  ], 110, { m: 17, bg: '#e0f2fe' }, 80),
];
const tag = (k, w, x, y) => ({ k, w, box: true, bg: '#fde68a', m: 22, x, y });
const DESEN = [
  { k: 'pr', e: '🔦', x: 170, y: 200, m: 140 },
  tag('n1', '1', 80, 110), tag('n2', '2', 290, 130), tag('n3', '3', 170, 330), tag('n4', '4', 290, 270),
  { k: 'lg', w: 'Legenda', box: true, bg: '#bfdbfe', m: 22, x: 470, y: 60 },
  ...coloanaCuv([
    ['g1', '1 = butonul'],
    ['g2', '2 = lentila'],
    ['g3', '3 = capacul bateriilor'],
    ['g4', '4 = comutatorul'],
  ], 130, { m: 18 }, 65, 470),
];
const AVERT = [
  { k: 'at', e: '⚠️', x: 312, y: 55, m: 70 },
  ...coloanaCuv([
    ['a1', 'Bateriile le schimbă doar un adult.'],
    ['a2', 'Nu amesteca baterii noi cu baterii vechi.'],
    ['a3', 'Nu privi direct în lumina proiectorului.'],
    ['a4', '♻️ Bateriile uzate se duc la punctul de colectare.'],
  ], 135, { m: 19, bg: '#fecdd3' }, 65),
];
const BATERII = [
  { k: 'b1', e: '🔋', x: 200, y: 110, m: 100 }, { k: 'b2', e: '🔋', x: 424, y: 110, m: 100 },
  { k: 'bn', w: '+ la +', box: true, bg: '#bbf7d0', m: 22, x: 200, y: 210 },
  { k: 'bv', w: '− la −', box: true, bg: '#bbf7d0', m: 22, x: 424, y: 210 },
  { k: 'bw', w: 'Toate noi, puse după semnele din compartiment.', box: true, m: 19, x: 312, y: 310 },
];
const PASII = [
  { k: 'pt', w: 'Punerea în funcțiune', x: 312, y: 25, m: 22, c: '#fde68a' },
  ...coloanaCuv([
    ['p1', '1. Cu un adult, deschide capacul bateriilor (3).'],
    ['p2', '2. Pune 3 baterii: + la +, − la −.'],
    ['p3', '3. Închide capacul până face clic.'],
    ['p4', '4. Mută comutatorul (4) pe PORNIT.'],
    ['p5', '5. Apasă scurt butonul (1): se schimbă culoarea.'],
    ['p6', '6. Ține apăsat butonul 2 secunde: stelele se rotesc.'],
    ['p7', '7. Stinge lumina din cameră și privește tavanul.'],
  ], 70, { m: 16, bg: '#e0f2fe' }, 48),
];
const pas = (chei) => lumina(PASII, chei);
const VERBE = [
  { k: 'vt', w: 'Pașii: verbe care cer, câte o acțiune pe rând', x: 312, y: 35, m: 20, c: '#fde68a' },
  ...rand([['v1', '👉', 'deschide'], ['v2', '🔋', 'pune'], ['v3', '🔘', 'apasă'], ['v4', '👀', 'privește']], 130, { m: 60 }),
  { k: 'vo', w: 'mai întâi → apoi → după aceea → la final', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 290 },
];
const celula = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 15, x, y });
const TABEL = [
  { k: 'tt', w: 'Probleme și soluții', x: 312, y: 28, m: 22, c: '#fde68a' },
  celula('h1', 'Problema', 110, 90, '#bfdbfe'), celula('h2', 'Cauza posibilă', 312, 90, '#bfdbfe'), celula('h3', 'Ce faci', 514, 90, '#bfdbfe'),
  celula('a1', 'nu se aprinde', 110, 170), celula('a2', 'baterii puse invers', 312, 170), celula('a3', 'le întorci, cu un adult', 514, 170),
  celula('b1', 'stelele sunt neclare', 110, 250), celula('b2', 'lentila e murdară', 312, 250), celula('b3', 'o ștergi cu o cârpă uscată', 514, 250),
  celula('c1', 'stelele nu se rotesc', 110, 330), celula('c2', 'ai apăsat scurt', 312, 330), celula('c3', 'ții apăsat 2 secunde', 514, 330),
];
const randT = (r) => cu(TABEL, [r + '1', r + '2', r + '3'], { lumina: true, bg: '#fde68a' });
const PASTRARE = coloanaCuv([
  ['s1', '🔘 După folosire: comutatorul pe OPRIT.'],
  ['s2', '🧽 Curățăm doar cu o cârpă uscată.'],
  ['s3', '🔋 Nu îl folosim mult timp? Un adult scoate bateriile.'],
  ['s4', '📦 Foaia cu instrucțiuni stă în cutie.'],
], 90, { m: 19, bg: '#e0f2fe' }, 70);
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const ecran = (w) => ({ k: 'ecran', w, box: true, bg: '#111827', c: '#4ade80', m: 40, x: 330, y: 60 });
const CRONO = (w) => [
  { k: 'crono', e: '⏲️', x: 160, y: 60, m: 70 }, ecran(w),
  ...coloanaCuv([
    ['k1', '1. Apasă MINUTE: fiecare apăsare adaugă un minut.'],
    ['k2', '2. Apasă SECUNDE: fiecare apăsare adaugă 10 secunde.'],
    ['k3', '3. Apasă PORNIRE / OPRIRE: începe numărătoarea inversă.'],
    ['k4', '4. Când sună, apasă PORNIRE / OPRIRE.'],
    ['k5', 'La zero: apasă împreună MINUTE și SECUNDE.'],
  ], 150, { m: 16, bg: '#e0f2fe' }, 52),
];
const LAMPA = [
  { k: 'lt', w: 'Lampa de citit – instrucțiuni', x: 312, y: 30, m: 22, c: '#fde68a' },
  { k: 'le', e: '💡', x: 70, y: 110, m: 60 },
  ...coloanaCuv([
    ['l1', '1. Mută comutatorul pe PORNIT.'],
    ['l2', '2. Apasă scurt butonul: lampa se aprinde.'],
    ['l3', '3. Ține apăsat butonul: lumina devine mai puternică.'],
    ['l4', '4. După citit, mută comutatorul pe OPRIT.'],
    ['l5', '⚠️ Nu atinge becul cald.'],
  ], 95, { m: 17, bg: '#e0f2fe' }, 55, 340),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre instrucțiunile de folosire: cum le citim, cum punem în funcțiune o jucărie sau un aparat simplu și chiar cum scriem instrucțiuni.', s: { obiecte: [{ k: 'em', e: '📄', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu, de obicei, apăs pe toate butoanele până merge ceva.' },
  { c: 'B', poza: 'arata', t: 'Așa poți strica aparatul sau te poți lovi. Instrucțiunile sunt scrise de cei care au făcut aparatul. Ele spun cum îl folosim corect și în siguranță.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că unele texte nu spun o poveste, ci ne ajută să facem ceva. Ele se numesc texte funcționale. Așa sunt instrucțiunile, rețeta sau orarul.', s: { obiecte: FUNCTIONAL } },
  { c: 'B', poza: 'arata', t: 'Iată cuvintele lecției. A pune în funcțiune înseamnă a face aparatul să meargă. Comutatorul are două poziții: pornit și oprit. Avertismentul spune ce e periculos și cum ne ferim.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce înseamnă a pune în funcțiune o jucărie?', var: ['a o face să meargă', 'a o împacheta', 'a o desena'], corect: 'a o face să meargă', bine: 'Corect! Punerea în funcțiune e momentul în care jucăria începe să meargă.', rau: 'A pune în funcțiune înseamnă a face jucăria sau aparatul să meargă.' }, s: { obiecte: lumina(TERMENI, 't1') } },
  { c: 'B', q: { text: 'Care dintre aceste texte este un text funcțional?', var: ['instrucțiunile unui joc', 'o poezie despre toamnă', 'un basm'], corect: 'instrucțiunile unui joc', bine: 'Bravo! Instrucțiunile te ajută să faci ceva: să joci jocul corect.', rau: 'Poezia și basmul sunt texte literare. Instrucțiunile te ajută să faci ceva, deci sunt un text funcțional.' }, s: { obiecte: FUNCTIONAL } },

  // Părțile foii cu instrucțiuni
  { cap: 2, c: 'B', poza: 'arata', t: 'Ai primit un proiector de stele: o lampă mică ce arată stele pe tavan. Înainte să-l atingi, citim toată foaia cu instrucțiuni, de sus până jos.', s: { obiecte: PROIECTOR } },
  { c: 'B', poza: 'arata', t: 'Sus sunt denumirea și vârsta recomandată: de la șase ani. Dedesubt scrie că nu e potrivit pentru copiii sub trei ani, pentru că are piese mici, pe care un bebeluș le-ar putea înghiți.', s: { obiecte: lumina(FOAIA, ['f1', 'f2']) } },
  { c: 'B', poza: 'arata', t: 'Urmează ce conține cutia: proiectorul, două discuri cu imagini și foaia. Verificăm imediat că nu lipsește nimic.', s: { obiecte: lumina(FOAIA, 'f3') } },
  { c: 'B', poza: 'arata', t: 'Apoi vine desenul. Fiecare parte are un număr, iar legenda spune ce înseamnă fiecare număr. Unu este butonul, doi, lentila, trei, capacul bateriilor, iar patru, comutatorul.', s: { obiecte: DESEN } },
  { c: 'B', q: { text: 'Pe desen, cum afli ce parte are numărul 3?', rostit: 'Pe desen, cum afli ce parte are numărul trei?', var: ['caut în legendă', 'ghicesc', 'întreb vânzătorul'], corect: 'caut în legendă', bine: 'Corect! Legenda leagă numerele de numele părților. Trei este capacul bateriilor.', rau: 'Legenda este lista de lângă desen. Acolo afli că numărul trei este capacul bateriilor.' }, s: { obiecte: lumina(DESEN, ['n3', 'g3']) } },
  { c: 'B', q: { text: 'De ce nu este potrivit proiectorul pentru copiii sub 3 ani?', rostit: 'De ce nu este potrivit proiectorul pentru copiii sub trei ani?', var: ['are piese mici', 'e prea scump', 'face prea multă lumină'], corect: 'are piese mici', bine: 'Bravo! Piesele mici pot fi înghițite de cei foarte mici.', rau: 'Foaia spune: conține piese mici. Un bebeluș le-ar putea înghiți.' }, s: { obiecte: lumina(FOAIA, 'f2') } },

  // Avertismentele
  { cap: 3, c: 'B', poza: 'arata', t: 'Partea cu semnul atenție o citim cu cea mai mare grijă. Bateriile le schimbă doar un adult. Nu amesteca baterii noi cu baterii vechi. Nu privi direct în lumină.', s: { obiecte: AVERT } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu am voie să pun o baterie veche lângă una nouă?' },
  { c: 'B', poza: 'arata', t: 'Bateria veche se descarcă prima și poate să curgă. Lichidul din ea strică aparatul și nu e bun pentru piele. De aceea le punem pe toate noi.' },
  { c: 'B', poza: 'arata', t: 'Pe baterie e desenat plusul la un capăt și minusul la celălalt. Aceleași semne sunt în compartiment. Le punem plus la plus și minus la minus, altfel aparatul nu pornește.', s: { obiecte: BATERII } },
  { c: 'B', q: { text: 'Unde ducem bateriile uzate?', var: ['la punctul de colectare', 'la coșul de gunoi', 'în sertarul cu jucării'], corect: 'la punctul de colectare', bine: 'Bravo! Bateriile au substanțe care fac rău naturii. La colectare sunt reciclate.', rau: 'Bateriile uzate fac rău naturii, deci nu se aruncă la gunoi. Le ducem la punctul de colectare.' }, s: { obiecte: lumina(AVERT, 'a4') } },
  { c: 'B', q: { text: 'Care rând este un avertisment?', var: ['Nu privi direct în lumină.', 'Cutia conține două discuri.', 'Lentila are numărul doi.'], corect: 'Nu privi direct în lumină.', bine: 'Corect! Avertismentul spune ce e periculos și cum ne ferim.', rau: 'Celelalte rânduri doar informează. Avertismentul ne ferește de un pericol: Nu privi direct în lumină.' }, s: { obiecte: lumina(AVERT, 'a3') } },

  // Pașii și cuvintele lor
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pașii, numerotați. Unu: cu un adult, deschide capacul bateriilor. Doi: pune trei baterii, plus la plus și minus la minus. Trei: închide capacul până face clic.', s: { obiecte: pas(['p1', 'p2', 'p3']) } },
  { c: 'C', poza: 'gandeste', t: 'Am pus bateriile și am închis capacul. Acum apăs butonul?' },
  { c: 'B', poza: 'arata', t: 'Uită-te la pasul patru: întâi mutăm comutatorul pe pornit. Abia la pasul cinci apăsăm butonul. Dacă sari un pas, proiectorul nu se aprinde și crezi că s-a stricat.', s: { obiecte: pas('p4') } },
  { c: 'B', poza: 'arata', t: 'Observă cum sunt scriși pașii. Fiecare are un verb care cere ceva: deschide, pune, apasă. Fiecare rând are o singură acțiune. În loc de numere, putem folosi cuvinte de ordine: mai întâi, apoi, după aceea, la final.', s: { obiecte: VERBE } },
  { c: 'B', q: { text: 'În pasul „Închide capacul până face clic”, care cuvânt îți spune ce să faci?', rostit: 'În pasul: Închide capacul până face clic, care cuvânt îți spune ce să faci?', var: ['închide', 'capacul', 'clic'], corect: 'închide', bine: 'Bravo! Închide este verbul care cere acțiunea.', rau: 'Capacul este lucrul, iar clic e sunetul. Verbul care cere acțiunea este închide.' }, s: { obiecte: pas('p3') } },
  { c: 'B', poza: 'arata', t: 'Pașii cinci și șase folosesc același buton, în două feluri. Apasă scurt: se schimbă culoarea. Ține apăsat două secunde: stelele încep să se rotească.', s: { obiecte: pas(['p5', 'p6']) } },
  { c: 'B', q: { text: 'Ce înseamnă să ții apăsat butonul?', var: ['îl apăs și nu-i dau drumul', 'îl apăs de două ori repede', 'îl ating o dată, ușor'], corect: 'îl apăs și nu-i dau drumul', bine: 'Corect! Ții degetul pe buton, aici două secunde.', rau: 'A ține apăsat înseamnă a ține degetul pe buton, fără să-i dai drumul.' } },
  { c: 'B', q: { text: 'Vrei ca stelele să se rotească. Ce faci?', var: ['țin apăsat butonul', 'apăs scurt butonul', 'scot un disc'], corect: 'țin apăsat butonul', bine: 'Bravo! Pasul șase: ții apăsat două secunde. Apăsarea scurtă doar schimbă culoarea.', rau: 'Apăsarea scurtă schimbă culoarea. Ca stelele să se rotească, ții apăsat butonul două secunde.' }, s: { obiecte: pas('p6') } },
  { c: 'B', poza: 'bucuros', t: 'Ultimul pas este verificarea. Stingem lumina și privim tavanul. Dacă vedem stelele, am pus proiectorul în funcțiune: instrucțiunile au fost urmate corect.', s: { obiecte: pas('p7') } },

  // Probleme și soluții
  { cap: 5, c: 'B', poza: 'arata', t: 'Dacă ceva nu merge, nu apăsăm la întâmplare. Căutăm la sfârșitul foii partea Probleme și soluții. Tabelul are trei coloane: problema, cauza posibilă și ce faci.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Proiectorul nu se aprinde. Tabelul spune: baterii puse invers. Ce faci?', var: ['le întorc, cu un adult', 'cer alt proiector', 'apăs mai tare'], corect: 'le întorc, cu un adult', bine: 'Corect! Cu un adult, întoarcem bateriile, plus la plus și minus la minus.', rau: 'Tabelul spune și ce faci: întorci bateriile, cu ajutorul unui adult.' }, s: { obiecte: randT('a') } },
  { c: 'B', q: { text: 'Stelele de pe tavan sunt neclare. Ce faci, după tabel?', var: ['șterg lentila cu o cârpă uscată', 'spăl proiectorul cu apă', 'îl scutur tare'], corect: 'șterg lentila cu o cârpă uscată', bine: 'Bravo! Lentila murdară face stelele neclare. Apa ar strica aparatul.', rau: 'Al doilea rând din tabel: lentila e murdară, o ștergi cu o cârpă uscată.' }, s: { obiecte: randT('b') } },
  { c: 'B', poza: 'arata', t: 'Instrucțiunile spun și ce facem după joacă. Mutăm comutatorul pe oprit, ca bateriile să nu se descarce. Curățăm doar cu o cârpă uscată. Iar foaia o păstrăm în cutie.', s: { obiecte: PASTRARE } },
  { c: 'C', poza: 'bucuros', t: 'Deci foaia nu se aruncă! Peste o lună poate nu mai știu cum se schimbă discul.' },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: sărim direct la pași. Cine nu citește vârsta, conținutul cutiei și avertismentele poate pierde piese sau poate face ceva periculos.', s: { obiecte: capcana('🏃', 'Sar direct la pași') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: sărim un pas sau schimbăm ordinea. Pașii sunt numerotați tocmai ca să-i facem unul după altul.', s: { obiecte: capcana('🔢', 'Fac pașii la întâmplare') } },
  { c: 'B', q: { text: 'Dan a pus bateriile și a apăsat butonul, dar proiectorul nu se aprinde. Ce pas a sărit?', var: ['comutatorul pe pornit', 'stingerea luminii', 'citirea legendei'], corect: 'comutatorul pe pornit', bine: 'Bravo! Fără pasul patru, butonul nu are ce aprinde.', rau: 'Înainte de buton vine pasul patru: comutatorul pe pornit. Dan l-a sărit.' }, s: { obiecte: pas(['p4', 'p5']) } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: apăsăm la întâmplare când ceva nu merge, în loc să citim tabelul. A patra: aruncăm foaia. Și una, și alta ne lasă fără ajutor.', s: { obiecte: capcana('🗑️', 'Arunc foaia cu instrucțiuni') } },
  { c: 'B', q: { text: 'Stelele nu se rotesc. Ce faci întâi?', var: ['caut problema în tabel', 'apăs toate butoanele', 'arunc proiectorul'], corect: 'caut problema în tabel', bine: 'Corect! Tabelul spune: ai apăsat scurt; ții apăsat două secunde.', rau: 'Întâi cauți în tabel. Acolo scrie: ai apăsat scurt, deci ții apăsat două secunde.' }, s: { obiecte: randT('c') } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Aplici pe un aparat nou: un cronometru. El numără invers timpul și sună la final. Vrei să citești cu voce tare cinci minute. Citește instrucțiunile lui.', s: { obiecte: CRONO('00:00') } },
  { c: 'C', poza: 'gandeste', t: 'Apăs de cinci ori butonul minute, ca pe ecran să apară cinci minute. Apoi apăs butonul de pornire.', s: { obiecte: lumina(CRONO('05:00'), ['k1', 'k3']) } },
  { c: 'B', q: { text: 'Ai apăsat o dată în plus și pe ecran scrie 06:00. Cum aduci ecranul la zero?', rostit: 'Ai apăsat o dată în plus, iar pe ecran apar șase minute. Cum aduci ecranul la zero?', var: ['apăs împreună minute și secunde', 'scot bateria', 'apăs pornire'], corect: 'apăs împreună minute și secunde', bine: 'Bravo! Ai găsit răspunsul în instrucțiuni, nu ai apăsat la întâmplare.', rau: 'Ultimul rând spune: la zero, apeși împreună minute și secunde. Apoi pui iar cinci minute.' }, s: { obiecte: lumina(CRONO('06:00'), 'k5') } },
  { c: 'B', poza: 'arata', t: 'Acum scrii tu instrucțiuni, pentru frățiorul tău, la lampa de citit. Pui un titlu, pașii numerotați, fiecare cu un verb care cere, și un avertisment.', s: { obiecte: LAMPA } },
  { c: 'B', q: { text: 'Care rând este un pas bine scris?', var: ['Apasă scurt butonul.', 'Butonul e rotund și frumos.', 'Eu am o lampă de citit.'], corect: 'Apasă scurt butonul.', bine: 'Corect! Începe cu un verb care cere și are o singură acțiune.', rau: 'Un pas spune ce să faci, cu un verb care cere: Apasă scurt butonul. Celelalte doar descriu.' }, s: { obiecte: lumina(LAMPA, 'l2') } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum știi să citești instrucțiunile și să le scrii. Cu orice aparat nou faci la fel: citești tot, respecți avertismentele, urmezi pașii și verifici rezultatul.', s: { obiecte: lumina(LAMPA, ['l4', 'l5']) } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Instrucțiunile de folosire sunt un text funcțional: ne ajută să facem ceva.', 'Citesc toată foaia înainte să încep: vârsta, cutia, desenul cu legenda.', 'Respect avertismentele; bateriile le schimbă un adult, plus la plus.', 'Fac pașii numerotați în ordine; fiecare pas are un verb care cere.', 'Apasă scurt nu e totuna cu ține apăsat.', 'Verific rezultatul; dacă nu merge, caut la Probleme și soluții.', 'După folosire: opresc aparatul și păstrez foaia.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['a pune în funcțiune: a face aparatul să meargă', 'comutatorul: butonul cu pornit și oprit', 'legenda: lista care explică numerele de pe desen', 'avertismentul: ce e periculos și cum ne ferim', 'punctul de colectare: locul unde ducem bateriile uzate'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Instrucțiunile de folosire sunt un text funcțional: ne spun cum folosim corect și în siguranță o jucărie sau un aparat.',
    'Citim toată foaia înainte să începem: denumirea, vârsta recomandată, ce conține cutia, desenul cu legenda.',
    'Avertismentele ne feresc de pericole. Bateriile le schimbă un adult: + la +, − la −, fără baterii vechi lângă cele noi.',
    'Facem pașii numerotați în ordine, fără să sărim vreunul. Fiecare pas are un verb care cere: deschide, pune, apasă.',
    '„Apasă scurt” înseamnă o apăsare rapidă; „ține apăsat” înseamnă că nu dăm drumul butonului.',
    'La final verificăm rezultatul. Dacă nu merge, căutăm în tabelul „Probleme și soluții”.',
    'După folosire, oprim aparatul și păstrăm foaia cu instrucțiuni. Bateriile uzate merg la punctul de colectare.',
  ],
  cuvinte: [
    { cuvant: 'a pune în funcțiune', sens: 'a face un aparat să meargă' },
    { cuvant: 'comutator', sens: 'butonul cu două poziții: pornit și oprit' },
    { cuvant: 'legendă', sens: 'lista care spune ce înseamnă numerele sau semnele de pe desen' },
    { cuvant: 'avertisment', sens: 'rândul care spune ce e periculos și cum ne ferim' },
    { cuvant: 'compartimentul bateriilor', sens: 'locul în care se pun bateriile' },
  ],
  intrebari: [
    { q: 'Ce citim înainte de pași?', r: 'vârsta, conținutul cutiei, desenul cu legenda și avertismentele' },
    { q: 'Cum punem bateriile?', r: 'cu un adult, plus la plus și minus la minus, toate noi' },
    { q: 'Ce faci dacă aparatul nu merge?', r: 'caut problema în tabelul „Probleme și soluții”' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citim toată foaia, respectăm avertismentele și facem pașii în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este comutatorul?', null, 'butonul cu pornit și oprit', ['locul bateriilor', 'o lentilă'], 'Comutatorul are două poziții: pornit și oprit.'),
    e('Unde afli ce înseamnă numerele de pe desen?', null, 'în legendă', ['pe cutie', 'în avertismente'], 'Legenda este lista de lângă desen.'),
    e('Cine schimbă bateriile?', null, 'un adult', ['un frățior mic', 'nimeni'], 'Avertismentul spune: bateriile le schimbă doar un adult.'),
    e('Când citim instrucțiunile?', null, 'înainte să folosim aparatul', ['după ce s-a stricat', 'niciodată'], 'Citim toată foaia înainte să începem.'),
    // mediu
    e('Unde duci bateriile uzate?', null, 'la punctul de colectare', ['la gunoi', 'în sertar'], 'Bateriile uzate fac rău naturii, așa că se reciclează.'),
    e('Ce înseamnă avertismentul: Nu este potrivit pentru copiii sub 3 ani?', 'Ce înseamnă avertismentul: nu este potrivit pentru copiii sub trei ani?', 'are piese mici, periculoase', ['e prea scump', 'e prea greu'], 'Bebelușii pot înghiți piesele mici.'),
    e('Ce înseamnă apasă scurt?', null, 'apăs o dată, repede', ['țin degetul pe buton', 'nu apăs deloc'], 'Apăsarea scurtă este diferită de ține apăsat.'),
    e('Cum începe de obicei un pas din instrucțiuni?', null, 'cu un verb care cere', ['cu un nume de persoană', 'cu o întrebare'], 'De exemplu: Deschide, Pune, Apasă.'),
    e('Care cuvinte de ordine pot înlocui numerele pașilor?', null, 'mai întâi, apoi, la final', ['ieri, azi, mâine', 'sus, jos, lângă'], 'Cuvintele de ordine arată care pas vine întâi și care la urmă.'),
    // de gândire
    e('Proiectorul nu se aprinde. Ce faci întâi?', null, 'caut la Probleme și soluții', ['îl scutur tare', 'îl arunc'], 'Tabelul arată problema, cauza posibilă și ce faci.'),
    e('Ai pus o baterie nouă lângă una veche. Ce spune avertismentul?', null, 'nu le amestec', ['e foarte bine așa', 'pun mai multe vechi'], 'Toate bateriile trebuie să fie noi.'),
    e('Ai terminat joaca. Ce faci cu aparatul?', null, 'mut comutatorul pe oprit', ['îl las pornit', 'scot lentila'], 'Altfel bateriile se descarcă.'),
    e('Care rând este un pas, nu o descriere?', null, 'Mută comutatorul pe pornit.', ['Comutatorul este albastru.', 'Lampa mea e nouă.'], 'Pasul spune ce să faci, cu un verb care cere.'),
  ];
}
