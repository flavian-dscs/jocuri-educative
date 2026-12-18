// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: descriem o persoană – ordinea unei descrieri (înălțimea,
// părul, ochii, firea); păr straight sau curly și ordinea cuvintelor (lungimea, forma, culoarea, apoi hair: short curly
// brown hair); glasses, a big smile; fire noi: friendly, shy, sporty; întrebări cu răspuns scurt: Is she tall? Yes, she is.
// No, she isn’t. Has he got glasses? Yes, he has. No, he hasn’t.; capcanele: He’s tall, dar He’s got blue eyes; hair fără S,
// eyes cu S; red hair este păr roșcat; aplicăm: jocul Who is it?, textul unui coleg și planul pentru propria descriere.
// Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-descriem-complet', baza: 'cl3-engleza-descriem', titlu: 'My best friend: descriem o persoană', icon: '🧑‍🤝‍🧑', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-descriem-o-persoana'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['He’s got short curly brown hair and blue eyes', 'She’s got long curly brown hair and blue eyes', 'He’s got short black hair and green eyes', 'He’s got black short hair and glasses', 'He’s got blue eyes, He’s got glasses', 'She’s tall and she’s got green eyes', 'She’s tall and she’s green eyes', 'He’s tall and he’s got glasses', 'She’s got tall and green eyes', 'He’s got curly short hairs', 'She’s got short curly hair', 'He’s got short curly hair', 'Short straight black hair', 'He’s friendly and sporty', 'has: Has he got glasses', 'She’s got long red hair', 'He’s got long red hair', 'He’s got straight hair', 'He’s tall and friendly', 'My best friend is Radu', 'He’s short curly hair', 'He’s sporty and funny', 'He’s tall, He’s funny', 'Long curly brown hair', 'My best friend is Dan', 'She’s got a big smile', 'Has he got blue eyes', 'She’s got curly hair', 'She’s got green eyes', 'Has Ben got glasses', 'She’s got blue eyes', 'Has he got glasses', 'short curly hairs', 'curly short hair', 'has: Yes, he has', 'He’s got glasses', 'is: No, he isn’t', 'long black hairs', 'She’s green eyes', 'short black hair', 'short curly hair', 'black long hair', 'got: She’s tall', 'long black hair', 'My best friend', 'No, she hasn’t', 'She’s got tall', 'long red hair', 'No, he hasn’t', 'No, she isn’t', 'Is Ben short', 'No, he isn’t', 'Yes, she has', 'Is she tall', 'kind, funny', 'She’s short', 'Yes, he has', 'Yes, she is', 'brown hair', 'curly hair', 'Has he got', 'He’s short', 'long hairs', 'She’s tall', 'Yes, he is', 'blue eyes', 'He’s tall', 'long hair', 'She’s got', 'Very good', 'Well done', 'Who is it', 'friendly', 'He’s got', 'red hair', 'straight', 'glasses', 'clever', 'sporty', 'curly', 'Hello', 'Is he', 'short', 'blue', 'eyes', 'hair', 'He’s', 'tall', 'shy', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const cart = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 24, x, y, ...alt });
// Ben, pentru exersat
const BEN = [ob('ben', '👦🏻', 'Ben', 160, 150, 120), ...['tall', 'short black hair', 'glasses', 'brown eyes'].map((w, i) => cart(`ben${i}`, w, 440, 70 + i * 70))];
// jocul Who is it?: trei copii, fiecare cu trăsăturile lui
const COPII = [['mia', '👧🏻', 'Mia', ['short', 'long red hair', 'green eyes']], ['leo', '👦🏼', 'Leo', ['tall', 'short blonde hair', 'blue eyes']], ['sara', '👧🏾', 'Sara', ['tall', 'short curly hair', 'brown eyes']]];
const JOC = COPII.flatMap(([k, e, nume, tr], i) => [ob(k, e, nume, 110 + i * 202, 70, 64), ...tr.map((w, j) => cart(`${k}${j}`, w, 110 + i * 202, 170 + j * 52, { m: 18 }))]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre cum descriem o persoană. Învățăm cuvinte noi pentru păr și pentru fire, punem întrebări și jucăm Who is it?, adică Cine este?', s: { obiecte: [ob('titlu', '🧑‍🤝‍🧑', '', 312, 130, 120)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja: He’s tall. She’s got blue eyes!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! O descriere bună are o ordine. Întâi spunem înălțimea, apoi părul și ochii, iar la sfârșit cum este persoana ca fire.', s: { obiecte: [cart('o1', '1. 📏 tall, short', 312, 70), cart('o2', '2. 💇 hair', 312, 140), cart('o3', '3. 👀 eyes', 312, 210), cart('o4', '4. 💛 kind, funny', 312, 280)], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Părul poate fi drept sau creț. Drept se spune straight, iar creț se spune curly. She’s got curly hair. He’s got straight hair.', s: { obiecte: [ob('cret', '👩‍🦱', 'curly hair', 200, 140, 110), ob('drept', '👱', 'straight hair', 424, 140, 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când spunem mai multe despre păr, păstrăm o ordine: întâi lungimea, apoi forma, apoi culoarea, iar la sfârșit hair. Long curly brown hair. Short straight black hair.', s: { obiecte: [], creta: ['lungimea + forma + culoarea + hair', 'long curly brown hair', 'short straight black hair'], cretaY: 100 } },
  { c: 'B', q: { text: 'Păr scurt și creț se spune...', rostit: 'Cum spui în engleză: păr scurt și creț?', var: ['short curly hair', 'curly short hair', 'short curly hairs'], corect: 'short curly hair', bine: 'Very good! Întâi lungimea, short, apoi forma, curly, apoi hair.', rau: 'Ordinea este: lungimea, apoi forma, apoi hair, fără S: short curly hair.' }, s: { obiecte: [ob('cret', '👩‍🦱', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem spune și ce poartă cineva sau cum zâmbește. He’s got glasses: are ochelari. She’s got a big smile: are un zâmbet mare.', s: { obiecte: [ob('ochelari', '👓', 'glasses', 200, 140, 110), ob('zambet', '😁', 'a big smile', 424, 140, 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru fire avem cuvinte noi: friendly, prietenos; shy, timid; sporty, sportiv. Le știi deja pe kind, funny și clever.', s: { obiecte: [ob('f1', '🤝', 'friendly', 120, 100, 70), ob('f2', '🙈', 'shy', 312, 100, 70), ob('f3', '⚽', 'sporty', 504, 100, 70), ob('f4', '🤗', 'kind', 120, 250, 60), ob('f5', '😂', 'funny', 312, 250, 60), ob('f6', '🧠', 'clever', 504, 250, 60)], creta: [] } },
  { c: 'B', q: { text: '⚽ Colegul tău aleargă, înoată și joacă fotbal. Este...', rostit: 'Colegul tău aleargă, înoată și joacă fotbal. Cum este el?', var: ['sporty', 'shy', 'clever'], corect: 'sporty', bine: 'Yes! sporty înseamnă sportiv: îi place mișcarea.', rau: 'Cine face mult sport este sporty, sportiv. shy înseamnă timid.' }, s: { obiecte: [ob('sport', '🏃', '', 312, 150, 130)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să afli cum este cineva, poți întreba: Is she tall? Este înaltă? Răspunsul scurt este Yes, she is, sau No, she isn’t.', s: { obiecte: [ob('fata', '👧', '', 312, 80, 90)], creta: ['Is she tall?', 'Yes, she is.', "No, she isn't."], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Despre păr, ochi sau ochelari întrebăm cu has: Has he got glasses? Are ochelari? Răspundem: Yes, he has. Sau: No, he hasn’t.', s: { obiecte: [ob('ochelari', '👓', '', 312, 80, 90)], creta: ['Has he got glasses?', 'Yes, he has.', "No, he hasn't."], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Uite-l pe Ben. Spune în engleză cum arată.', s: { obiecte: BEN, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'He’s tall. He’s got black short hair and glasses.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Doar ordinea: întâi lungimea, apoi culoarea. Corect este short black hair. Restul e perfect: He’s tall and he’s got glasses.', s: { obiecte: [cart('gresit', 'black short hair', 312, 100, { tai: true }), cart('corect', 'short black hair', 312, 200, { bg: '#bbf7d0', lumina: true })], creta: [] } },
  { c: 'B', q: { text: 'Has Ben got glasses?', rostit: 'Has Ben got glasses? Uită-te la Ben.', var: ['Yes, he has.', 'No, he hasn’t.', 'Yes, he is.'], corect: 'Yes, he has.', bine: 'Well done! Ben poartă ochelari: Yes, he has.', rau: 'Ben are ochelari, iar la Has he got răspundem cu has: Yes, he has.' }, s: { obiecte: BEN, creta: [] } },
  { c: 'B', q: { text: 'Is Ben short?', var: ['No, he isn’t.', 'Yes, he is.', 'No, he hasn’t.'], corect: 'No, he isn’t.', bine: 'Very good! Ben este tall, înalt, deci No, he isn’t.', rau: 'Ben este înalt, nu scund. La Is he răspundem cu is: No, he isn’t.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: He’s sau He’s got. Cu He’s spunem cum este cineva: He’s tall, He’s funny. Cu He’s got spunem ce are: He’s got blue eyes, He’s got glasses.', s: { obiecte: [cart('is', "He's = he is", 170, 70, { bg: '#bfdbfe' }), cart('has', "He's got = he has got", 454, 70, { bg: '#fde68a' }), cart('is1', 'tall, funny', 170, 160), cart('has1', 'blue eyes, glasses', 454, 160)], creta: [] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['She’s got green eyes.', 'She’s green eyes.', 'She’s got tall.'], corect: 'She’s got green eyes.', bine: 'Yes! Ochii sunt ceva ce are, deci She’s got green eyes.', rau: 'Ochii îi are, deci spunem She’s got green eyes. Iar tall merge fără got: She’s tall.' }, s: { obiecte: [ob('ochi', '👀', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: hair nu primește S. Spunem long hair, nu long hairs. Dar ochii sunt doi, deci eyes are mereu S: blue eyes.', s: { obiecte: [cart('h1', 'long hairs', 170, 90, { tai: true }), cart('h2', 'long hair', 170, 190, { bg: '#bbf7d0' }), cart('e1', 'blue eyes', 454, 190, { bg: '#bbf7d0' }), ob('ochi', '👀', '', 454, 90, 70)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: culorile părului. red hair nu înseamnă păr roșu ca roșia, ci păr roșcat. Iar brown hair este părul șaten, castaniu.', s: { obiecte: [ob('rosu', '👩‍🦰', 'red hair: roșcat', 200, 140, 110), ob('saten', '👩🏽', 'brown hair: șaten', 424, 140, 110)], creta: [] } },
  { c: 'B', q: { text: 'Red hair înseamnă...', rostit: 'Ce înseamnă red hair?', var: ['păr roșcat', 'păr negru', 'ochi roșii'], corect: 'păr roșcat', bine: 'Very good! red hair este părul roșcat.', rau: 'red hair înseamnă păr roșcat. Ochii sunt eyes, nu hair.' }, s: { obiecte: [ob('rosu', '👩‍🦰', '', 312, 150, 130)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Jucăm Who is it? Pe tablă sunt trei copii: Mia, Leo și Sara. Eu descriu pe cineva, iar tu ghicești cine este.', s: { obiecte: JOC, creta: [] } },
  { c: 'B', q: { text: 'She’s tall. She’s got short curly hair. Who is it?', var: ['Sara', 'Mia', 'Leo'], corect: 'Sara', bine: 'Well done! Sara este înaltă și are părul scurt și creț.', rau: 'Este o fată înaltă, cu părul scurt și creț: Sara. Mia este scundă, iar Leo este băiat.' } },
  { c: 'B', q: { text: 'Care descriere este pentru Mia?', var: ['She’s got long red hair.', 'She’s got short curly hair.', 'He’s got long red hair.'], corect: 'She’s got long red hair.', bine: 'Very good! Mia este fată și are părul lung și roșcat.', rau: 'Mia este fată, deci She’s got, iar părul ei este lung și roșcat: long red hair.' } },
  { c: 'B', poza: 'arata', t: 'Acum ascultă ce a scris Leo despre cel mai bun prieten al lui: My best friend is Dan. He’s short. He’s got short curly brown hair and blue eyes. He’s sporty and funny.', s: { obiecte: [ob('dan', '👦', 'Dan', 570, 40, 46)], creta: ['My best friend is Dan.', "He's short.", "He's got short curly brown hair", 'and blue eyes.', "He's sporty and funny."], cretaY: 100 } },
  { c: 'B', q: { text: 'Ce fel de ochi are Dan?', var: ['albaștri', 'căprui', 'verzi'], corect: 'albaștri', bine: 'Very good! blue eyes: ochi albaștri.', rau: 'Leo scrie: He’s got short curly brown hair and blue eyes. blue înseamnă albastru.' } },
  { c: 'B', poza: 'arata', t: 'Acum poți scrie și tu! Folosește planul de pe tablă și completează spațiile cu cuvinte despre prietenul tău sau prietena ta.', s: { obiecte: [], creta: ['My best friend is ___.', "He's / She's ___.", "He's / She's got ___ hair", 'and ___ eyes.', "He's / She's ___ and ___."], cretaY: 70 } },
  { c: 'C', poza: 'bucuros', t: 'My best friend is Radu. He’s tall and friendly. He’s got short black hair and green eyes.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai păstrat ordinea și ai spus și cum este Radu ca fire. Acasă poți descrie la fel pe cineva din familie.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată regulile, pe scurt. Cu ele poți descrie pe oricine, în engleză!', s: { obiecte: [], creta: [], card: { titlu: '⭐ My best friend', randuri: ['He’s tall. She’s short. He’s friendly and sporty.', 'She’s got long curly brown hair and blue eyes.', 'Întâi lungimea, apoi forma și culoarea: short black hair.', 'Is she tall? Yes, she is. No, she isn’t.', 'Has he got glasses? Yes, he has. No, he hasn’t.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'He’s tall: cum este. He’s got blue eyes: ce are. Ordinea la păr: lungimea, forma, culoarea, apoi hair. Is she tall? Yes, she is. Has he got glasses? Yes, he has.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Curly hair înseamnă...', 'Ce înseamnă curly hair?', 'păr creț', ['păr drept', 'păr scurt']),
    b('Glasses înseamnă...', 'Ce înseamnă glasses?', 'ochelari', ['ochi', 'păr']),
    b('Shy înseamnă...', 'Ce înseamnă shy?', 'timid', ['prietenos', 'sportiv']),
    // mediu
    e('Păr lung și negru se spune...', 'Cum spui în engleză: păr lung și negru?', 'long black hair', ['black long hair', 'long black hairs'], 'Întâi lungimea, apoi culoarea, iar hair rămâne fără S.'),
    e('Is she tall? Răspunzi da.', null, 'Yes, she is.', ['Yes, she has.', 'Yes, he is.'], 'La Is she răspundem cu is: Yes, she is.'),
    e('Has he got blue eyes? Răspunzi nu.', null, 'No, he hasn’t.', ['No, he isn’t.', 'No, she hasn’t.'], 'La Has he got răspundem cu has: No, he hasn’t.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'He’s got short curly hair.', ['He’s short curly hair.', 'He’s got curly short hairs.'], 'Părul îl are, deci He’s got. Întâi lungimea, apoi forma, iar hair fără S.'),
    e('👧 Prietena ta e înaltă și are ochi verzi.', 'Prietena ta e înaltă și are ochi verzi. Ce spui?', 'She’s tall and she’s got green eyes.', ['She’s got tall and green eyes.', 'She’s tall and she’s green eyes.'], 'Înălțimea o spunem cu She’s, iar ochii cu She’s got.'),
  ];
}
