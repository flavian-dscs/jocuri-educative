// Limba și literatura română, clasa a IV-a (varianta Completă): instrucțiunile de folosire, pe larg – textul funcțional;
// termenii (a pune în funcțiune, comutatorul, compartimentul bateriilor, avertismentul); părțile foii: denumirea și vârsta
// recomandată (de ce „nu sub 3 ani”), conținutul cutiei, desenul cu legendă, avertismentele (bateriile noi cu cele vechi,
// lumina în ochi, bateriile uzate la colectare), pașii numerotați, „apasă scurt” și „ține apăsat”, verificarea rezultatului;
// capcane: sărim la pași, bateriile invers, aruncăm foaia, apăsăm la întâmplare în loc să citim „Probleme și soluții”
// (problema, cauza posibilă, ce faci); aplicăm pe un aparat nou: cronometrul (numărătoarea inversă, aducerea la zero).
// Varianta De bază: cl4-instructiunile-de-folosire. Instrucțiuni originale („Proiectorul de stele”, „Cronometrul”), de
// Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-instructiunile-de-folosire-complet', baza: 'cl4-instructiunile-de-folosire', titlu: 'Instrucțiunile de folosire', icon: '📄', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-instructiunile-de-folosire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const FUNCTIONAL = [
  ...rand([['x1', '📄', 'instrucțiuni'], ['x2', '🧁', 'rețetă'], ['x3', '🗓️', 'orar']], 120, { m: 80 }),
  { k: 'fw', w: 'Textul funcțional: ne ajută să facem ceva', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 },
];
const TERMENI = coloanaCuv([
  ['t1', 'a pune în funcțiune: a face aparatul să meargă'],
  ['t2', 'comutatorul: butonul cu pozițiile PORNIT și OPRIT'],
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
const BATERII = [
  { k: 'b1', e: '🔋', x: 200, y: 120, m: 100 }, { k: 'b2', e: '🔋', x: 424, y: 120, m: 100 },
  { k: 'bn', w: 'nouă', box: true, bg: '#bbf7d0', m: 20, x: 200, y: 210 },
  { k: 'bv', w: 'veche', box: true, bg: '#fecdd3', m: 20, x: 424, y: 210 },
  { k: 'bw', w: 'Toate noi, puse plus la plus, minus la minus.', box: true, m: 20, x: 312, y: 310 },
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const celula = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 15, x, y });
const TABEL = [
  { k: 'tt', w: 'Probleme și soluții', x: 312, y: 28, m: 22, c: '#fde68a' },
  celula('h1', 'Problema', 110, 90, '#bfdbfe'), celula('h2', 'Cauza posibilă', 312, 90, '#bfdbfe'), celula('h3', 'Ce faci', 514, 90, '#bfdbfe'),
  celula('a1', 'nu se aprinde', 110, 170), celula('a2', 'baterii puse invers', 312, 170), celula('a3', 'le întorci, cu un adult', 514, 170),
  celula('b1', 'stelele sunt neclare', 110, 250), celula('b2', 'lentila e murdară', 312, 250), celula('b3', 'o ștergi cu o cârpă uscată', 514, 250),
  celula('c1', 'stelele nu se rotesc', 110, 330), celula('c2', 'ai apăsat scurt', 312, 330), celula('c3', 'ții apăsat 2 secunde', 514, 330),
];
const randT = (r) => cu(TABEL, [r + '1', r + '2', r + '3'], { lumina: true, bg: '#fde68a' });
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să punem în funcțiune o jucărie sau un aparat simplu, cu ajutorul instrucțiunilor de folosire. Le găsești în cutia aproape oricărui lucru nou.' },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am învățat să ascult instrucțiuni. Acum e altceva?' },
  { c: 'B', poza: 'arata', t: 'Acum le citim singuri, pe hârtie. Instrucțiunile de folosire sunt un text funcțional, adică un text care ne ajută să facem ceva în viața de zi cu zi. Așa sunt și rețeta sau orarul.', s: { obiecte: FUNCTIONAL } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. A pune în funcțiune înseamnă a face aparatul să meargă. Comutatorul este butonul cu două poziții, pornit și oprit. Avertismentul ne spune ce e periculos și cum ne ferim.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce înseamnă a pune în funcțiune o jucărie?', rostit: null, var: ['a o face să meargă', 'a o împacheta', 'a o desena'], corect: 'a o face să meargă', bine: 'Corect! Punerea în funcțiune este momentul în care jucăria începe să meargă, după ce am făcut toți pașii.', rau: 'A pune în funcțiune înseamnă a face jucăria sau aparatul să meargă.' }, s: { obiecte: lumina(TERMENI, 't1') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai primit un proiector de stele: o lampă mică ce arată stele pe tavan. Înainte să-l atingi, citim toată foaia cu instrucțiuni, de sus până jos.', s: { obiecte: PROIECTOR } },
  { c: 'B', poza: 'arata', t: 'Sus sunt denumirea și vârsta recomandată: de la șase ani. Dedesubt scrie că nu e potrivit pentru copiii sub trei ani, pentru că are piese mici. Un bebeluș le-ar putea înghiți.', s: { obiecte: lumina(FOAIA, ['f1', 'f2']) } },
  { c: 'B', poza: 'arata', t: 'Urmează ce conține cutia: proiectorul, două discuri cu imagini, unul cu stele și unul cu planete, și foaia. Verificăm imediat că nu lipsește nimic.', s: { obiecte: lumina(FOAIA, 'f3') } },
  { c: 'B', poza: 'arata', t: 'Apoi vine desenul. Fiecare parte are un număr, iar legenda este lista care spune ce înseamnă fiecare număr. Unu este butonul, doi, lentila prin care iese lumina, trei, capacul bateriilor, iar patru, comutatorul.', s: { obiecte: DESEN } },
  { c: 'B', q: { text: 'Pe desen, cum afli ce parte are numărul 3?', rostit: 'Pe desen, cum afli ce parte are numărul trei?', var: ['caut în legendă', 'ghicesc', 'întreb vânzătorul'], corect: 'caut în legendă', bine: 'Corect! Legenda leagă numerele de pe desen de numele părților. Trei este capacul bateriilor.', rau: 'Legenda este lista de lângă desen. Acolo afli că numărul trei este capacul bateriilor.' }, s: { obiecte: lumina(DESEN, ['n3', 'g3']) } },
  { c: 'B', poza: 'arata', t: 'Apoi avertismentele. Bateriile le schimbă doar un adult. Nu amesteca baterii noi cu baterii vechi. Nu privi direct în lumina proiectorului. Iar bateriile uzate nu se aruncă la gunoi.', s: { obiecte: AVERT } },
  { c: 'B', q: { text: 'Unde ducem bateriile uzate?', rostit: null, var: ['la punctul de colectare', 'la coșul de gunoi', 'în sertarul cu jucării'], corect: 'la punctul de colectare', bine: 'Bravo! Bateriile au în ele substanțe care fac rău naturii. La punctul de colectare sunt reciclate.', rau: 'Bateriile uzate nu se aruncă la gunoi, pentru că fac rău naturii. Le ducem la punctul de colectare.' }, s: { obiecte: lumina(AVERT, 'a4') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pașii. Unu: cu un adult, deschide capacul bateriilor. Doi: pune trei baterii, cu plusul la plus și minusul la minus. Trei: închide capacul până face clic.', s: { obiecte: pas(['p1', 'p2', 'p3']) } },
  { c: 'C', poza: 'gandeste', t: 'Am pus bateriile și am închis capacul. Acum apăs butonul?' },
  { c: 'B', poza: 'arata', t: 'Uită-te la pasul patru: întâi mutăm comutatorul pe pornit. Abia la pasul cinci apăsăm butonul. Dacă sari un pas, proiectorul nu se aprinde și crezi că s-a stricat.', s: { obiecte: pas('p4') } },
  { c: 'B', poza: 'arata', t: 'Pașii cinci și șase folosesc același buton, dar în două feluri. Apasă scurt: se schimbă culoarea luminii. Ține apăsat două secunde: stelele încep să se rotească.', s: { obiecte: pas(['p5', 'p6']) } },
  { c: 'B', q: { text: 'Ce înseamnă să ții apăsat butonul?', rostit: null, var: ['îl apăs și nu-i dau drumul', 'îl apăs de două ori repede', 'îl ating o dată, ușor'], corect: 'îl apăs și nu-i dau drumul', bine: 'Corect! Ții degetul pe buton, aici două secunde. Apăsarea scurtă face altceva.', rau: 'A ține apăsat înseamnă a ține degetul pe buton, fără să-i dai drumul, aici două secunde.' } },
  { c: 'B', q: { text: 'Vrei ca stelele să se rotească. Ce faci?', rostit: null, var: ['țin apăsat butonul', 'apăs scurt butonul', 'scot un disc'], corect: 'țin apăsat butonul', bine: 'Bravo! Pasul șase: ții apăsat butonul două secunde. Dacă apeși scurt, doar schimbi culoarea.', rau: 'Apăsarea scurtă schimbă culoarea. Ca stelele să se rotească, ții apăsat butonul două secunde.' }, s: { obiecte: pas('p6') } },
  { c: 'B', poza: 'bucuros', t: 'Ultimul pas este verificarea. Stingem lumina din cameră și privim tavanul. Dacă vedem stelele, am pus proiectorul în funcțiune. Instrucțiunile au fost urmate corect.', s: { obiecte: pas('p7') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: sărim direct la pași. Cine nu citește vârsta, conținutul cutiei și avertismentele poate pierde piese sau poate face ceva periculos.', s: { obiecte: capcana('🏃', 'Sar direct la pași', '#fecdd3') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: bateriile puse invers sau amestecate, noi cu vechi. Toate bateriile trebuie să fie noi, iar semnele lor să fie în dreptul acelorași semne din compartiment.', s: { obiecte: BATERII } },
  { c: 'B', q: { text: 'Proiectorul nu se aprinde. Tabelul spune: baterii puse invers. Ce faci?', rostit: null, var: ['le întorc, cu un adult', 'cer alt proiector', 'apăs mai tare'], corect: 'le întorc, cu un adult', bine: 'Corect! Cauza e simplă, deci și soluția: cu un adult, întoarcem bateriile, plus la plus și minus la minus.', rau: 'Tabelul spune și ce faci: întorci bateriile, cu ajutorul unui adult, ca semnele să se potrivească.' }, s: { obiecte: randT('a') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: aruncăm foaia. Peste o lună vrei să schimbi discul și nu mai știi cum. Foaia cu instrucțiuni se păstrează în cutie, lângă aparat.', s: { obiecte: capcana('🗑️', 'Arunc foaia cu instrucțiuni', '#fecdd3') } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: când ceva nu merge, apăsăm la întâmplare. Mai bine căutăm partea Probleme și soluții. Tabelul are trei coloane: problema, cauza posibilă și ce faci.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Stelele de pe tavan sunt neclare. Ce faci, după tabel?', rostit: null, var: ['șterg lentila cu o cârpă uscată', 'spăl proiectorul cu apă', 'îl scutur tare'], corect: 'șterg lentila cu o cârpă uscată', bine: 'Bravo! Lentila murdară face stelele neclare. O cârpă uscată o curăță. Apa ar strica aparatul.', rau: 'Al doilea rând din tabel: lentila e murdară, o ștergi cu o cârpă uscată. Apa ar strica aparatul.' }, s: { obiecte: randT('b') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici pe un aparat nou: un cronometru. El numără invers timpul și sună la final. Vrei să citești cu voce tare cinci minute în fiecare seară. Citește instrucțiunile lui.', s: { obiecte: CRONO('00:00') } },
  { c: 'C', poza: 'gandeste', t: 'Apăs de cinci ori butonul minute, ca pe ecran să apară cinci minute. Apoi apăs butonul de pornire.', s: { obiecte: lumina(CRONO('05:00'), ['k1', 'k3']) } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Nu ai avut nevoie de secunde, pentru că ai vrut minute întregi. Când sună, apeși același buton și te oprești din citit.', s: { obiecte: lumina(CRONO('05:00'), 'k4') } },
  { c: 'B', q: { text: 'Ai apăsat o dată în plus și pe ecran scrie 06:00. Cum aduci ecranul la zero?', rostit: 'Ai apăsat o dată în plus, iar pe ecran apar șase minute. Cum aduci ecranul la zero?', var: ['apăs împreună minute și secunde', 'scot bateria', 'apăs pornire'], corect: 'apăs împreună minute și secunde', bine: 'Bravo! Ai găsit răspunsul în instrucțiuni, nu ai apăsat la întâmplare. Apoi pui iar cinci minute.', rau: 'Ultimul rând din instrucțiuni spune: la zero, apeși împreună minute și secunde. Apoi pui iar cinci minute.' }, s: { obiecte: lumina(CRONO('06:00'), 'k5') } },
  { c: 'B', poza: 'arata', t: 'Ai pus în funcțiune un aparat pe care nu-l mai văzuseși, doar citind. Așa vei face cu orice jucărie sau aparat nou: citești tot, urmezi pașii și verifici rezultatul.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum folosim instrucțiunile de folosire.', s: { obiecte: [], card: { titlu: '⭐ Instrucțiunile de folosire', randuri: ['Citesc toată foaia înainte să încep.', 'Verific vârsta, cutia, desenul cu legenda.', 'Respect avertismentele; bateriile, cu un adult.', 'Fac pașii în ordine și verific rezultatul.', 'Nu merge? Caut la Probleme și soluții.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citim toată foaia, respectăm avertismentele și facem pașii în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este comutatorul?', null, 'butonul cu pornit și oprit', ['locul bateriilor', 'o lentilă'], 'Comutatorul are două poziții: pornit și oprit.'),
    b('Unde afli ce înseamnă numerele de pe desen?', null, 'în legendă', ['pe cutie', 'în avertismente'], 'Legenda este lista de lângă desen.'),
    b('Cine schimbă bateriile?', null, 'un adult', ['un frățior mic', 'nimeni'], 'Avertismentul spune: bateriile le schimbă doar un adult.'),
    // mediu
    e('Unde duci bateriile uzate?', null, 'la punctul de colectare', ['la gunoi', 'în sertar'], 'Bateriile uzate fac rău naturii, așa că se reciclează.'),
    e('Ce înseamnă avertismentul: Nu este potrivit pentru copiii sub 3 ani?', 'Ce înseamnă avertismentul: nu este potrivit pentru copiii sub trei ani?', 'are piese mici, periculoase', ['e prea scump', 'e prea greu'], 'Bebelușii pot înghiți piesele mici.'),
    e('Ce înseamnă apasă scurt?', null, 'apăs o dată, repede', ['țin degetul pe buton', 'nu apăs deloc'], 'Apăsarea scurtă este diferită de ține apăsat.'),
    // de gândire
    e('Proiectorul nu se aprinde. Ce faci întâi?', null, 'caut la Probleme și soluții', ['îl scutur tare', 'îl arunc'], 'Tabelul arată problema, cauza posibilă și ce faci.'),
    e('Ai pus o baterie nouă lângă una veche. Ce spune avertismentul?', null, 'nu le amestec', ['e foarte bine așa', 'pun mai multe vechi'], 'Toate bateriile trebuie să fie noi.'),
  ];
}
