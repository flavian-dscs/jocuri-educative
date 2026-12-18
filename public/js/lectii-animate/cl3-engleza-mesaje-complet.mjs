// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: mesaje scurte – părțile unui SMS (salutul Hi Tom,
// mesajul, rămas-bunul Bye); întrebări scurte în mesaje (Where are you? At home. What time? At five o’clock.);
// invitația Can you come to my house on Sunday? și răspunsurile Yes, I can! / Sorry, I can’t.; zilele săptămânii, cu
// literă mare și cu on; e-mailul: To, Subject, salutul, mesajul, încheierea; butoanele Send și Reply; Thanks și Please;
// capcanele: Let’s go sau Let’s play, I can sau I can’t, Subject scurt, verificăm To înainte de Send, siguranța (nu dăm
// adresa sau parola); aplicăm: e-mailul Anei și răspunsul Sarei. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-mesaje-complet', baza: 'cl3-engleza-mesaje', titlu: 'Hi! See you soon! Mesaje scurte', icon: '📱', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-mesaje-scurte'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hi Sara, my party is on Sunday at three o’clock. Can you come? We can play in the garden! Love, Ana.', 'Hi Ana, thanks! Yes, I can come. See you on Sunday! Love, Sara.', 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'Where are you? At home. What time? At five o’clock.', 'Hi! Can you come to the park on Saturday?', 'At four o’clock. Please bring your ball!', 'Sorry, I can’t. I’m with my grandma.', 'Can you come to my house on Sunday?', 'Hi Leo! Can you come on Sunday?', 'Hi Leo! Yes, I can! What time?', 'Hi Tom! Let’s go to the park!', 'OK! Thanks! See you at four!', 'on Sunday at three o’clock', 'Can you come on Monday?', 'Please bring your ball!', 'Let’s go to the park!', 'What is your address?', 'Hi Leo, how are you?', 'Let’s go to the park', 'Let’s play football!', 'Let’s play football', 'Football on Sunday', 'Movie on Saturday', 'My birthday party', 'At five o’clock.', 'Sorry, I can’t', 'Where are you?', 'Can you come?', 'on: on Sunday', 'See you soon!', 'To, Subject', 'Let’s play', 'What time?', 'Yes, I can', 'Love, Ana', 'Thank you', 'Very good', 'Well done', 'Bye, Ana', 'Bye, Tom', 'Let’s go', 'At home', 'Hi Sara', 'I can’t', 'Subject', 'Hi Leo', 'Hi Tom', 'Please', 'Sunday', 'Thanks', 'Hello', 'I can', 'Reply', 'Where', 'Send', 'Yes', 'To'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TELEFON = { k: 'tel', e: '📱', x: 70, y: 80, m: 80 };
// bulele mesajelor: verde pentru cel care scrie, albastru pentru răspuns
const bula = (k, w, x, y, bg = '#dcfce7') => ({ k, w, box: true, bg, m: 22, x, y });
const raspuns = (k, w, x, y) => bula(k, w, x, y, '#dbeafe');
const buton = (k, w, l, x, y = 150, alt = {}) => ({ k, w, l, box: true, bg: '#bfdbfe', m: 34, x, y, ...alt });
const bun = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#bbf7d0', m: 30, x: 312, y, ...alt });
const gresit = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fecdd3', tai: true, m: 30, x: 312, y, ...alt });
// e-mailul Anei și răspunsul Sarei (texte originale)
const ANA = ['To: Sara', 'Subject: My birthday party', 'Hi Sara,', "My party is on Sunday at three o'clock.", 'Can you come? We can play in the garden!', 'Love, Ana'];
const SARA = ['To: Ana', 'Subject: My birthday party', 'Hi Ana,', 'Thanks! Yes, I can come.', 'See you on Sunday!', 'Love, Sara'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre mesaje scurte în engleză. Citim mesaje, le răspundem și scriem chiar un e-mail întreg.', s: { obiecte: [{ k: 'tel', e: '📱', x: 200, y: 150, m: 120 }, { k: 'mail', e: '📧', x: 424, y: 150, m: 120 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Hi Tom! Let’s go to the park! Asta știu să scriu!', s: { obiecte: [TELEFON, bula('m1', "Hi Tom! Let's go to the park!", 340, 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Prin mesaje ne înțelegem cu prietenii: unde ne întâlnim, la ce oră și ce aducem. Azi învățăm să întrebăm, să răspundem politicos și să scriem un e-mail.', s: { obiecte: [{ k: 'loc', e: '📍', l: 'unde?', x: 130, y: 150, m: 90 }, { k: 'ora', e: '⏰', l: 'la ce oră?', x: 312, y: 150, m: 90 }, { k: 'minge', e: '⚽', l: 'ce aducem?', x: 494, y: 150, m: 90 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un mesaj scurt are trei părți. Întâi salutul: Hi Tom. Apoi ce vrem să spunem. La final, rămas-bunul și numele: Bye, Ana.', s: { obiecte: [TELEFON, bula('m1', 'Hi Tom!', 340, 70), bula('m2', "Let's go to the park at five.", 340, 150), bula('m3', 'Bye, Ana', 340, 230)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'În mesaje punem des întrebări scurte. Where are you? înseamnă unde ești? What time? înseamnă la ce oră? Prietenul răspunde tot scurt: At home. At five o’clock.', s: { obiecte: [TELEFON, bula('m1', 'Where are you?', 260, 70), raspuns('m2', 'At home.', 450, 140), bula('m3', 'What time?', 260, 210), raspuns('m4', "At five o'clock.", 450, 280)], creta: [] } },
  { c: 'B', q: { text: 'Where are you? înseamnă...', rostit: 'Ce înseamnă Where are you?', var: ['Unde ești?', 'Cine ești?', 'Ce faci?'], corect: 'Unde ești?', bine: 'Very good! Where înseamnă unde. Răspundem cu locul: At home, acasă.', rau: 'Where înseamnă unde. Where are you? Unde ești?' }, s: { obiecte: [TELEFON, bula('m1', 'Where are you?', 312, 150)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când vrem să invităm pe cineva, întrebăm: Can you come to my house on Sunday? Adică: poți să vii la mine duminică?', s: { obiecte: [TELEFON, bula('m1', 'Can you come to my house', 340, 100), bula('m1b', 'on Sunday?', 340, 150)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Răspunsul poate fi da: Yes, I can! Sau nu, dar politicos: Sorry, I can’t. I’m with my grandma. Adică: îmi pare rău, nu pot, sunt cu bunica.', s: { obiecte: [TELEFON, bula('m1', 'Can you come to my house', 340, 70), bula('m1b', 'on Sunday?', 340, 115), raspuns('m2', 'Yes, I can!', 250, 200), raspuns('m3', "Sorry, I can't. I'm with my grandma.", 380, 270)], creta: [] } },
  { c: 'B', q: { text: 'Can you come? Prietenul tău nu poate. Ce scrie?', rostit: 'Can you come? Prietenul tău nu poate. Ce scrie?', var: ['Sorry, I can’t.', 'Yes, I can!', 'See you soon!'], corect: 'Sorry, I can’t.', bine: 'Well done! Sorry, I can’t: îmi pare rău, nu pot. Așa refuzăm politicos.', rau: 'Când nu putem, scriem politicos: Sorry, I can’t. Yes, I can înseamnă că poate.' } },
  { c: 'B', poza: 'arata', t: 'Zilele săptămânii se scriu mereu cu literă mare. Ascultă: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Înaintea lor spunem on: on Sunday.', s: { obiecte: [], creta: ['Monday, Tuesday, Wednesday,', 'Thursday, Friday,', 'Saturday, Sunday', 'on Sunday'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Un e-mail are mai multe rânduri. La To: scriem cui trimitem, adică destinatarul. La Subject: scriem subiectul. Apoi urmează salutul, mesajul și încheierea cu numele nostru.', s: { obiecte: [{ k: 'mail', e: '📧', x: 560, y: 60, m: 64 }], creta: ['To: Leo', 'Subject: Football', 'Hi Leo,', '. . . . . . . . . .', 'Bye, Tom'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Pe ecran găsim două butoane importante. Send înseamnă trimite. Reply înseamnă răspunde. Le apăsăm doar după ce am citit din nou mesajul.', s: { obiecte: [buton('send', 'Send', 'trimite', 200), buton('reply', 'Reply', 'răspunde', 424)], creta: [] } },
  { c: 'B', q: { text: 'Ce buton apeși ca să răspunzi la un e-mail?', var: ['Reply', 'Send', 'Subject'], corect: 'Reply', bine: 'Very good! Reply înseamnă răspunde. Send folosim când trimitem un mesaj nou.', rau: 'Ca să răspundem, apăsăm Reply. Send înseamnă trimite, iar Subject este subiectul.' }, s: { obiecte: [buton('send', 'Send', '?', 200), buton('reply', 'Reply', '?', 424)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Leo îți scrie: Hi! Can you come to the park on Saturday? Răspunde-i că poți.', s: { obiecte: [TELEFON, bula('m1', 'Hi! Can you come to the park', 340, 90), bula('m1b', 'on Saturday? Leo', 340, 140)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Hi Leo! Yes, I can! What time?', s: { obiecte: [TELEFON, bula('m1', 'Hi! Can you come to the park', 340, 70), bula('m1b', 'on Saturday? Leo', 340, 115), raspuns('m2', 'Hi Leo! Yes, I can! What time?', 360, 200)], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Excelent: ai răspuns și ai pus o întrebare. Leo scrie înapoi: At four o’clock. Please bring your ball! Adică: la ora patru. Te rog, adu-ți mingea!', s: { obiecte: [TELEFON, raspuns('m2', 'Hi Leo! Yes, I can! What time?', 360, 70), bula('m3', "At four o'clock.", 340, 150), bula('m3b', 'Please bring your ball!', 340, 200)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'OK! Thanks! See you at four!', s: { obiecte: [TELEFON, bula('m3', "At four o'clock.", 340, 70), bula('m3b', 'Please bring your ball!', 340, 120), raspuns('m4', 'OK! Thanks! See you at four!', 360, 210)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Thanks este forma scurtă și prietenoasă pentru Thank you. Iar Please înseamnă te rog. În mesaje le folosim des.', s: { obiecte: [bun('t1', 'Thanks! = Thank you!', 120), bun('t2', 'Please = te rog', 220)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Acum scriu un e-mail. La To: scriu Leo. La Subject: scriu Hi Leo, how are you?', s: { obiecte: [{ k: 'mail', e: '📧', x: 560, y: 60, m: 64 }], creta: ['To: Leo', 'Subject: Hi Leo, how are you?'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Aproape! La Subject scriem pe scurt despre ce este mesajul, de exemplu: Football on Sunday. Salutul Hi Leo vine mai jos, la începutul mesajului.', s: { obiecte: [gresit('g1', 'Subject: Hi Leo, how are you?', 100, { m: 26 }), bun('g2', 'Subject: Football on Sunday', 210, { m: 26 })], creta: [] } },
  { c: 'B', q: { text: 'Îl inviți pe Leo la film, sâmbătă. Ce scrii la Subject?', rostit: 'Îl inviți pe Leo la film, sâmbătă. Ce scrii la Subject?', var: ['Movie on Saturday', 'Hi Leo', 'Bye, Tom'], corect: 'Movie on Saturday', bine: 'Very good! Subiectul spune pe scurt despre ce e mesajul: un film, sâmbătă.', rau: 'La Subject scriem despre ce e mesajul: Movie on Saturday. Hi Leo este salutul.' }, s: { obiecte: [{ k: 'mail', e: '📧', x: 312, y: 150, m: 120 }], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Let’s go și Let’s play. Let’s go înseamnă hai să mergem: Let’s go to the park. Let’s play înseamnă hai să ne jucăm: Let’s play football.', s: { obiecte: [{ k: 'parc', e: '🌳', l: "Let's go to the park.", x: 170, y: 150, m: 100 }, { k: 'minge', e: '⚽', l: "Let's play football.", x: 454, y: 150, m: 100 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: I can și I can’t. Doar câteva litere fac diferența! I can înseamnă pot. I can’t înseamnă nu pot.', s: { obiecte: [bun('c1', 'I can = pot', 110), { k: 'c2', w: "I can't = nu pot", box: true, bg: '#fde68a', m: 30, x: 312, y: 220 }], creta: [] } },
  { c: 'B', q: { text: 'Tom scrie: Yes, I can! Vine Tom?', rostit: 'Tom scrie: Yes, I can! Vine Tom?', var: ['da, vine', 'nu, nu vine'], corect: 'da, vine', bine: 'Well done! I can înseamnă pot, deci Tom vine.', rau: 'Tom scrie I can, adică pot. Dacă nu putea, scria I can’t.' }, s: { obiecte: [TELEFON, raspuns('m1', 'Yes, I can!', 312, 150)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: verificăm rândul To înainte să apăsăm Send. Dacă scriem greșit numele, mesajul ajunge la altcineva!', s: { obiecte: [{ k: 'mail', e: '📧', x: 560, y: 60, m: 64 }, buton('send', 'Send', 'abia la final', 312, 260)], creta: ['To: Leo  ✓'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A patra capcană este siguranța. Nu trimitem niciodată adresa, parola sau poze cuiva pe care nu-l cunoaștem. Nu deschidem mesaje ciudate și îi spunem unui adult.', s: { obiecte: [{ k: 'scut', e: '🛡️', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', q: { text: '❓ Un necunoscut îți scrie: What is your address? Ce faci?', rostit: 'Un necunoscut îți scrie: What is your address? Ce faci?', var: ['spun unui adult', 'îi scriu adresa', 'îi trimit o poză'], corect: 'spun unui adult', bine: 'Very good! Adresa e o informație personală. Arătăm mesajul unui adult de încredere.', rau: 'Nu scriem adresa unui necunoscut. Arătăm mesajul unui adult de încredere.' }, s: { obiecte: [{ k: 'scut', e: '🛡️', x: 312, y: 150, m: 130 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ana îi scrie un e-mail verișoarei ei, Sara. Citește-l cu mine: Hi Sara, my party is on Sunday at three o’clock. Can you come? We can play in the garden! Love, Ana.', s: { obiecte: [{ k: 'mail', e: '📧', x: 570, y: 50, m: 56 }], creta: ANA, cretaY: 50 } },
  { c: 'B', q: { text: 'Ce a scris Ana la Subject?', rostit: 'Ce a scris Ana la Subject?', var: ['My birthday party', 'Hi Sara', 'Love, Ana'], corect: 'My birthday party', bine: 'Very good! Subiectul spune despre ce e e-mailul: petrecerea Anei.', rau: 'Subiectul este pe rândul Subject: My birthday party. Hi Sara este salutul.' } },
  { c: 'B', q: { text: 'Când este petrecerea Anei?', var: ['duminică, la trei', 'sâmbătă, la cinci', 'duminică, la cinci'], corect: 'duminică, la trei', bine: 'Yes! on Sunday at three o’clock: duminică, la ora trei.', rau: 'Ana scrie: on Sunday at three o’clock. Adică duminică, la ora trei.' } },
  { c: 'B', poza: 'arata', t: 'Sara apasă Reply și răspunde: Hi Ana, thanks! Yes, I can come. See you on Sunday! Love, Sara.', s: { obiecte: [{ k: 'mail', e: '📧', x: 570, y: 50, m: 56 }], creta: SARA, cretaY: 50 } },
  { c: 'C', poza: 'bucuros', t: 'Ce bine! Pot să scriu și eu mesaje în engleză prietenilor mei!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt regulile mesajelor. Cu ele poți scrie oricărui prieten, în engleză!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Mesaje scurte', randuri: ['Hi Leo! Can you come on Sunday?', 'Yes, I can! sau Sorry, I can’t.', 'Where are you? At home. What time? At five o’clock.', 'E-mail: To, Subject, salutul, mesajul, încheierea. Apoi Send.', 'Nu trimitem adresa sau parola unor necunoscuți.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Where are you: unde ești. Can you come: poți să vii. Yes, I can: da, pot. Sorry, I can’t: îmi pare rău, nu pot. Send: trimite. Reply: răspunde. Thanks: mulțumesc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Thanks! înseamnă...', 'Ce înseamnă Thanks?', 'Mulțumesc!', ['Te rog!', 'Pa!'], 'Thanks este forma scurtă pentru Thank you.'),
    b('Send înseamnă...', 'Ce înseamnă Send?', 'trimite', ['răspunde', 'subiect'], 'Send trimite mesajul. Reply înseamnă răspunde.'),
    b('Sunday înseamnă...', 'Ce înseamnă Sunday?', 'duminică', ['sâmbătă', 'luni'], 'Saturday este sâmbătă, iar Sunday este duminică.'),
    // mediu
    e('Where are you? Ești acasă. Ce scrii?', 'Where are you? Ești acasă. Ce scrii?', 'At home.', ['At five o’clock.', 'Yes, I can.'], 'Where întreabă locul. Acasă se spune at home.'),
    e('Cum spui: hai să jucăm fotbal?', null, 'Let’s play football!', ['Let’s go to the park!', 'Sorry, I can’t.'], 'Let’s play: hai să ne jucăm. Let’s go: hai să mergem.'),
    e('Can you come on Monday? Tu poți să vii. Ce răspunzi?', 'Can you come on Monday? Tu poți să vii. Ce răspunzi?', 'Yes, I can!', ['Sorry, I can’t.', 'At home.'], 'Când putem, răspundem: Yes, I can!'),
    // de gândire
    e('⚽ Leo scrie: Please bring your ball! Ce faci?', 'Leo scrie: Please bring your ball! Ce faci?', 'aduc mingea', ['cumpăr o minge', 'nu mă duc'], 'Please înseamnă te rog, iar bring înseamnă adu.'),
    e('Ce verifici înainte să apeși Send?', 'Ce verifici înainte să apeși Send?', 'rândul To', ['butonul Reply', 'ora de acum'], 'La To scrie cui trimitem. Dacă numele e greșit, mesajul ajunge la altcineva.'),
  ];
}
