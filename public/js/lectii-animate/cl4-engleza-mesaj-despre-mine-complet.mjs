// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: un mesaj despre mine (autoportret) pentru un prieten nou –
// părțile mesajului: salutul, numele, vârsta și țara, cum arăt (I’ve got ... eyes and ... hair. I’m tall.), familia
// (I’ve got a sister.), ce îmi place (I love ... I like ... I can ...), întrebarea (What about you?), încheierea (Write
// soon! Bye); capcanele: I’m / I’ve got, ordinea brown eyes, I cu literă mare, datele care nu se scriu (adresa, școala,
// telefonul, pozele); aplicăm: răspundem la mesajul lui Sam și verificăm un mesaj înainte de trimitere. Persoanele sunt
// inventate. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-mesaj-despre-mine-complet', baza: 'cl4-engleza-mesaj-despre-mine', titlu: 'All about me: un mesaj pentru un prieten nou', icon: '✉️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-mesaj-despre-mine'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hi, Sam! My name is Radu. I’m ten. I’ve got blue eyes and short hair. I love drawing and I can ride a bike. What about you? Write soon! Bye, Radu', 'Hi, Dan! I’m Sam. I’m nine. I’ve got green eyes and long red hair. I’ve got a dog. His name is Max. I love music and I can play the piano', 'Hi, Sam! My name is Ioana. I’m ten. I’ve got green eyes. I can swim. Write soon!', 'Hi, Sam! I’m Dan. I’m ten. I love pizza. What about you? Bye, Dan', 'I’ve got brown eyes and short hair. I’ve got a sister', 'Hi! I’m Ana. I’m ten. I love books. Write soon!', 'Hi! I’m Ana. My address is eight Rose Street', 'I’ve got brown eyes and short hair. I’m tall', 'I’ve got a little sister. Her name is Ema', 'My name is Dan. I’m ten. I’m from Romania', 'I love pizza and football. I can swim', 'I’ve got a sister. I’ve got blue eyes', 'I’ve got green eyes and long red hair', 'What’s your address? Send me a photo!', 'Hi! I’m Ana. Here is my phone number', 'I’ve got brown eyes and short hair', 'My favourite animal is the dolphin', 'What about you? Write soon! Bye', 'What’s your favourite animal?', 'green eyes and long red hair', 'I love music and I can sing', 'I love pizza. I can swim', 'I’ve got a little sister', 'I’m ten. I’ve got a cat', 'I’ve got ten. I’m a cat', 'I’m ten. I’m got a cat', 'I’m nine. I love cats', 'Write soon! Bye, Ema', 'I’ve got black hair', 'I’ve got brown eyes', 'I’ve got eyes brown', 'I’ve got green eyes', 'I’ve got hair black', 'My phone number is', 'Hi, Sam! Bye, Dan', 'I’ve got a sister', 'I’m Dan. I’m ten', 'I’m from Romania', 'I’ve got... eyes', 'I love football', 'What about you?', 'Write soon! Bye', 'I’m black hair', 'I’m brown eyes', 'I’ve got a cat', 'I’ve got a dog', 'My name is Dan', 'I’ve got tall', 'All about me', 'I can a cat', 'Write soon!', 'black hair', 'brown eyes', 'I can swim', 'I can tall', 'short hair', 'blue eyes', 'I... swim', 'I’m a cat', 'long hair', 'Very good', 'Well done', 'Bye, Dan', 'Hi, Sam!', 'I’m tall', 'I’ve got', 'I’m ten', 'green', 'Hello', 'long', 'tall', 'can', 'got', 'I’m', 'Yes', 'is', 'I'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 22, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// mesajul lui Dan, pe bucăți colorate
const MESAJ = [
  et('m1', 'Hi, Sam!', 312, 30, '#bfdbfe'),
  et('m2', 'My name is Dan. I’m ten. I’m from Romania.', 312, 85, '#bbf7d0'),
  et('m3', 'I’ve got brown eyes and short hair. I’m tall.', 312, 140, '#fde68a'),
  et('m4', 'I’ve got a little sister. Her name is Ema.', 312, 195, '#fecdd3'),
  et('m5', 'I love pizza and football. I can swim.', 312, 250, '#e9d5ff'),
  et('m6', 'What about you? Write soon! Bye, Dan', 312, 310, '#bfdbfe'),
];
// mesajul lui Sam, la care răspundem
const SAM = [
  ob('sam', '👧', 'Sam', 560, 40, 46),
  et('s1', 'Hi, Dan! I’m Sam. I’m nine.', 290, 50, '#fffbea'),
  et('s2', 'I’ve got green eyes and long red hair.', 290, 115, '#fffbea'),
  et('s3', 'I’ve got a dog. His name is Max.', 290, 180, '#fffbea'),
  et('s4', 'I love music and I can play the piano.', 290, 245, '#fffbea'),
  et('s5', 'What’s your favourite animal? Bye, Sam', 290, 310, '#fffbea'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre mesajul în care te prezinți unui prieten nou. Învățăm toate părțile lui și scriem un răspuns adevărat.', s: { obiecte: [ob('scrisoare', '✉️', '', 220, 150, 120), ob('glob', '🌍', '', 420, 150, 100)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Învățătoarea ne-a dat câte un prieten de corespondență dintr-o școală din Anglia. Al meu se numește Sam!' },
  { c: 'B', poza: 'arata', t: 'Minunat! Un mesaj despre tine este ca un autoportret din cuvinte. Prietenul tău nu te-a văzut niciodată, dar după mesaj își va face o idee despre tine.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite mesajul lui Dan, un băiat inventat. Fiecare culoare este o parte a mesajului. Albastrul de sus este salutul: Hi, Sam!', s: { obiecte: cu(MESAJ, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Partea verde spune cine este: My name is Dan. I’m ten. I’m from Romania. Numele, vârsta și țara.', s: { obiecte: cu(MESAJ, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Partea galbenă spune cum arată: I’ve got brown eyes and short hair. I’m tall. Are ochi căprui, păr scurt și este înalt.', s: { obiecte: cu(MESAJ, 'm3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Partea roz vorbește despre familie: I’ve got a little sister. Her name is Ema. Are o surioară, pe Ema.', s: { obiecte: cu(MESAJ, 'm4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Partea mov spune ce îi place și ce știe să facă: I love pizza and football. I can swim. Îi plac pizza și fotbalul și știe să înoate.', s: { obiecte: cu(MESAJ, 'm5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ultima parte: o întrebare pentru prieten, What about you?, apoi rugămintea Write soon! și semnătura: Bye, Dan.', s: { obiecte: cu(MESAJ, 'm6', { lumina: true }) } },
  { c: 'B', poza: 'gandeste', t: 'Observă ce lipsește din mesaj: adresa, numele școlii, numărul de telefon, pozele. Dan nu le scrie, iar mesajul îl trimite prin învățătoare. Așa este sigur.', s: { obiecte: MESAJ } },

  // Exersăm împreună
  { cap: 2, c: 'B', q: { text: 'Ce parte a mesajului este: I’ve got brown eyes and short hair?', rostit: 'Ce parte a mesajului este: I’ve got brown eyes and short hair?', var: ['cum arată Dan', 'familia lui Dan', 'încheierea'], corect: 'cum arată Dan', bine: 'Very good! Ochii și părul arată cum este Dan.', rau: 'brown eyes și short hair descriu cum arată Dan: ochi căprui, păr scurt.' }, s: { obiecte: cu(MESAJ, 'm3', { lumina: true }) } },
  { c: 'B', q: { text: 'Are Dan frați? Ce scrie el?', rostit: 'Are Dan frați? Ce scrie el?', var: ['I’ve got a little sister.', 'I’ve got a dog.', 'I’m from Romania.'], corect: 'I’ve got a little sister.', bine: 'Well done! Are o surioară, pe Ema.', rau: 'Dan scrie: I’ve got a little sister. Her name is Ema. Are o surioară.' }, s: { obiecte: cu(MESAJ, 'm4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum pune părțile în ordine. Pe tablă sunt amestecate.', s: { obiecte: [], creta: ['Write soon! Bye, Ema', 'Hi, Sam!', 'I’m nine. I love cats.'], cretaY: 110 } },
  { c: 'B', q: { text: 'Ce scrii primul?', rostit: 'Ce scrii primul în mesaj?', var: ['Hi, Sam!', 'I’m nine. I love cats.', 'Write soon! Bye, Ema'], corect: 'Hi, Sam!', bine: 'Yes! Mai întâi salutul, apoi despre tine, la final rugămintea și semnătura.', rau: 'Un mesaj începe mereu cu salutul: Hi, Sam! Semnătura stă la final.' } },
  { c: 'B', q: { text: 'I’ve got ___ eyes. (Am ochi verzi.)', rostit: 'Completează: am ochi verzi, I’ve got... eyes.', var: ['green', 'long', 'tall'], corect: 'green', bine: 'Very good! I’ve got green eyes.', rau: 'Verde se spune green: I’ve got green eyes.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'I ___ swim. (Știu să înot.)', rostit: 'Completează: știu să înot, I... swim.', var: ['can', 'is', 'got'], corect: 'can', bine: 'Well done! I can swim. Știu să înot.', rau: 'Ce știm să facem spunem cu can: I can swim.' } },
  { c: 'C', poza: 'bucuros', t: 'Hi, Sam! My name is Ioana. I’m ten. I’ve got green eyes. I can swim. Write soon!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'gandeste', t: 'Prima capcană: I’m sau I’ve got? Vârsta o spunem cu I’m: I’m ten. Ce avem spunem cu I’ve got: I’ve got a sister. I’ve got blue eyes.', s: { obiecte: [et('v', 'I’m ten. I’m tall.', 180, 150, '#bbf7d0', 24), et('a', 'I’ve got blue eyes.', 440, 150, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['I’m ten. I’ve got a cat.', 'I’ve got ten. I’m a cat.', 'I’m ten. I’m got a cat.'], corect: 'I’m ten. I’ve got a cat.', bine: 'Very good! Vârsta cu I’m, ce ai cu I’ve got.', rau: 'Vârsta: I’m ten. Ce ai: I’ve got a cat.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: în engleză, culoarea stă înaintea cuvântului. Noi spunem ochi căprui, ei spun brown eyes. Noi spunem păr lung, ei spun long hair.', s: { obiecte: [et('ro', 'ochi căprui', 200, 150, '#fde68a', 26), et('en', 'brown eyes', 424, 150, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Cum scrii: am păr negru?', rostit: 'Cum scrii: am păr negru?', var: ['I’ve got black hair.', 'I’ve got hair black.', 'I’m black hair.'], corect: 'I’ve got black hair.', bine: 'Well done! Culoarea stă înainte: black hair.', rau: 'Culoarea stă înaintea cuvântului: I’ve got black hair.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: când vorbești despre tine, cuvântul I, adică eu, se scrie mereu cu literă mare, chiar și în mijlocul propoziției: I love music and I can sing.', s: { obiecte: [et('i', 'I love music and I can sing.', 312, 150, '#bfdbfe', 28)] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană, cea mai importantă: chiar dacă prietenul pare foarte drăguț, nu scrii adresa, școala, telefonul și nu trimiți poze. Dacă cineva le cere, le spui imediat părinților.', s: { obiecte: [ob('lacat', '🔒', '', 200, 140, 110), ob('parinti', '👨‍👩‍👧', 'spune părinților', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Un prieten nou îți scrie: What’s your address? Send me a photo! Ce faci?', rostit: 'Un prieten nou îți scrie: What’s your address? Send me a photo! Ce faci?', var: ['Nu trimit nimic și le spun părinților.', 'Îi trimit adresa, că e prietenul meu.', 'Îi trimit doar o poză.'], corect: 'Nu trimit nimic și le spun părinților.', bine: 'Foarte bine! Adresa și pozele nu se trimit. Părinții sau învățătoarea te ajută.', rau: 'Adresa și pozele nu le trimiți nimănui pe internet. Nu răspunzi și le spui părinților.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'A sosit răspunsul lui Sam! Sam este o fată inventată. Citește-l: Hi, Dan! I’m Sam. I’m nine. I’ve got green eyes and long red hair. I’ve got a dog. His name is Max. I love music and I can play the piano.', s: { obiecte: SAM } },
  { c: 'B', q: { text: 'Cum arată Sam?', rostit: 'Cum arată Sam?', var: ['Are ochi verzi și păr lung, roșcat.', 'Are ochi căprui și păr scurt.', 'Are ochi albaștri și păr negru.'], corect: 'Are ochi verzi și păr lung, roșcat.', bine: 'Very good! green eyes and long red hair.', rau: 'Sam scrie: I’ve got green eyes and long red hair. Ochi verzi, păr lung și roșcat.' }, s: { obiecte: cu(SAM, 's2', { lumina: true }) } },
  { c: 'B', q: { text: 'What’s your favourite animal? Ce îi răspunde Dan?', rostit: 'Sam întreabă: What’s your favourite animal? Ce răspunde Dan?', var: ['My favourite animal is the dolphin.', 'My name is Dan.', 'I’m from Romania.'], corect: 'My favourite animal is the dolphin.', bine: 'Well done! Răspunsul spune animalul preferat.', rau: 'Sam întreabă de animalul preferat. Răspunsul: My favourite animal is the dolphin.' }, s: { obiecte: cu(SAM, 's5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum scrie-ți propriul mesaj. Folosește tiparul de pe tablă și completează cu datele tale, fără adresă și fără telefon.', s: { obiecte: [], creta: ['Hi, ___! My name is ___. I’m ___.', 'I’ve got ___ eyes and ___ hair.', 'I love ___. I can ___.', 'What about you? Write soon!'], cretaY: 80 } },
  { c: 'B', q: { text: 'Înainte să trimiți, verifici. Care mesaj este bun de trimis?', var: ['Hi! I’m Ana. I’m ten. I love books. Write soon!', 'Hi! I’m Ana. My address is eight Rose Street.', 'Hi! I’m Ana. Here is my phone number.'], corect: 'Hi! I’m Ana. I’m ten. I love books. Write soon!', bine: 'Very good! Mesajul spune despre tine, dar nu are adresă sau telefon.', rau: 'Mesajele cu adresă sau telefon nu se trimit. Primul este cel bun.' }, s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Mesajul meu: Hi, Sam! My name is Radu. I’m ten. I’ve got blue eyes and short hair. I love drawing and I can ride a bike. What about you? Write soon! Bye, Radu' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Mesajul tău are toate părțile și este sigur. Sam se va bucura să-l citească.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre mesajul despre mine.', s: { obiecte: [], creta: [], card: { titlu: '⭐ All about me', randuri: ['Hi, Sam! · My name is Dan. I’m ten. I’m from Romania.', 'I’ve got brown eyes and short hair. I’ve got a sister.', 'I love pizza. I can swim. · What about you? Write soon! Bye', 'Vârsta cu I’m, ce ai cu I’ve got. Culoarea stă înainte: blue eyes.', 'Fără adresă, școală, telefon sau poze. Trimiți doar cu învățătoarea sau cu părinții.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Salutul: Hi! Despre tine: My name is... I’m ten. I’ve got brown eyes. I love... I can... Finalul: What about you? Write soon! Bye. Vârsta cu I’m, ce ai cu I’ve got. Fără adresă și telefon.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Write soon! înseamnă...', 'Ce înseamnă Write soon!?', 'Scrie-mi curând!', ['Scrie frumos!', 'Citește repede!']),
    b('I can swim înseamnă...', 'Ce înseamnă I can swim?', 'Știu să înot.', ['Îmi place să mănânc.', 'Am o soră.']),
    b('Cu ce încheiem mesajul?', null, 'Write soon! Bye', ['Hi, Sam!', 'I’m ten.']),
    // mediu
    e('Am o pisică:', 'Cum scrii: am o pisică?', 'I’ve got a cat.', ['I’m a cat.', 'I can a cat.']),
    e('Am ochi căprui:', 'Cum scrii: am ochi căprui?', 'I’ve got brown eyes.', ['I’ve got eyes brown.', 'I’m brown eyes.']),
    e('Sunt înalt:', 'Cum scrii: sunt înalt?', 'I’m tall.', ['I’ve got tall.', 'I can tall.']),
    // de gândire
    e('Care propoziție NU o scrii unui prieten nou?', null, 'My phone number is...', ['I love football.', 'I’ve got a sister.'], 'Adresa, școala, telefonul și pozele nu se trimit.'),
    e('Care mesaj are toate părțile?', null, 'Hi, Sam! I’m Dan. I’m ten. I love pizza. What about you? Bye, Dan', ['I’m Dan. I’m ten.', 'Hi, Sam! Bye, Dan'], 'Un mesaj are salut, ceva despre tine, o întrebare și încheiere.'),
  ];
}
