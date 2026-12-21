// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): un mesaj despre mine (autoportret) pentru un prieten nou –
// toată lecția de la școală, spusă concis. Ce știm deja: Hi!, My name is…, I’m ten., culorile, I like… Părțile mesajului:
// salutul (Hi, Sam! / Dear Sam,), cine sunt (nume, vârstă, țară), cum arăt, familia, ce îmi place și ce știu să fac,
// întrebarea pentru prieten (What about you?), încheierea (Write soon! Bye / Best wishes) și semnătura. Cum arăt: eyes
// (blue, green, brown, grey), hair (long, short, curly, straight, blond, black, brown, red), tall, short, I’ve got glasses.
// Ce îmi place: I love…, I like…, I don’t like…, My favourite food is…, I can… / I can’t…, I’ve got a brother / a dog.
// Pe blog: o intrare simplă (titlu, salut, text) pe blogul clasei, cu învățătoarea. Capcane: I’m ten (nu „I’ve got ten
// years”), I’m / I’ve got, culoarea înainte (brown eyes), I cu literă mare, datele care nu se scriu. Aplicăm: răspundem
// lui Sam și verificăm mesajul înainte de trimitere. Persoanele sunt inventate.
// Variantele De bază și Completă: cl4-engleza-mesaj-despre-mine(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-mesaj-despre-mine-integral', baza: 'cl4-engleza-mesaj-despre-mine', titlu: 'All about me: un mesaj pentru un prieten nou', icon: '✉️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-mesaj-despre-mine'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hi, Sam! My name is Radu. I’m ten. I’ve got blue eyes and short hair. I love drawing and I can ride a bike. My favourite animal is the dolphin. What about you? Write soon! Bye, Radu', 'Hi, Dan! I’m Sam. I’m nine. I’ve got green eyes and long red hair. I’ve got a dog. His name is Max. I love music and I can play the piano', 'I’m Ioana and I’m ten. I’ve got curly blond hair and blue eyes. My favourite colour is purple. I can dance!', 'I’ve got brown eyes and short black hair. I’m tall and I’ve got glasses', 'I love drawing. I don’t like spiders. I can’t sing, but I can dance!', 'Hi, Sam! I’m Dan. I’m ten. I love pizza. What about you? Bye, Dan', 'Hi! I’m Ana. I’m ten. I love books. Write soon!', 'I love pizza. I don’t like spiders. I can swim', 'Hi! I’m Ana. My address is eight Rose Street', 'I’ve got brown eyes and short hair. I’m tall', 'I’ve got a little sister. Her name is Ema', 'My name is Dan. I’m ten. I’m from Romania', 'I’ve got a sister. I’ve got blue eyes', 'I’ve got green eyes and long red hair', 'What’s your address? Send me a photo!', 'Hi! I’m Ana. Here is my phone number', 'What about you? Write soon! Bye, Dan', 'My favourite animal is the dolphin', 'I’ve got a dog. His name is Max', 'My favourite colour is purple', 'What’s your favourite animal?', 'green eyes and long red hair', 'My favourite colour is green', 'i love music and i can sing', 'I love music and i can sing', 'I love music and I can sing', 'My favourite colour is blue', 'I’ve got long curly hair', 'I’m ten. I’ve got a cat', 'I’ve got ten. I’m a cat', 'My name is Dan. I’m ten', 'I’m ten. I’m got a cat', 'I’m nine. I love cats', 'I’ve got green colour', 'I don’t like spiders', 'Write soon! Bye, Ema', 'I’ve got black hair', 'I’ve got brown eyes', 'I’ve got eyes brown', 'I’ve got green eyes', 'I’ve got hair black', 'I’ve got a brother', 'I’ve got blue eyes', 'I’ve got ten years', 'My phone number is', 'See you at school!', 'Hello, everybody!', 'Hi, Sam! Bye, Dan', 'I can ride a bike', 'I’ve got a sister', 'I’m Dan. I’m ten', 'I’m from Romania', 'I’ve got glasses', 'I’ve got... eyes', 'I can’t spiders', 'I like football', 'I love football', 'What about you?', 'I like spiders', 'I’m black hair', 'I’m brown eyes', 'I’ve got a cat', 'My name is Dan', 'I’ve got tall', 'All about me', 'I can’t sing', 'I love pizza', 'My favourite', 'Best wishes', 'I can a cat', 'I can green', 'I like cats', 'Write soon!', 'black hair', 'brown eyes', 'curly hair', 'I can sing', 'I can swim', 'I can tall', 'I have ten', 'short hair', 'favourite', 'I... swim', 'I’m a cat', 'I’m short', 'long hair', 'Very good', 'Well done', 'Bye, Dan', 'Dear Sam', 'Hi, Sam!', 'I’m tall', 'I’ve got', 'red hair', 'straight', 'glasses', 'I can’t', 'I’m ten', 'Hello!', 'I like', 'purple', 'black', 'blond', 'brown', 'can’t', 'curly', 'green', 'Hello', 'short', 'blue', 'eyes', 'grey', 'hair', 'long', 'tall', 'Bye', 'can', 'got', 'Hi!', 'I’m', 'red', 'Yes', 'is', 'I'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Părțile mesajului', 'Cum arăt', 'Ce îmi place, ce știu', 'Pe blog', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
// intrarea de pe blogul clasei
const BLOG = [
  et('b0', '💻 Class 4A Blog', 312, 30, '#bfdbfe', 24),
  et('b1', 'ALL ABOUT ME', 312, 85, '#fde68a', 28),
  et('b2', 'Hello, everybody! I’m Ioana and I’m ten.', 312, 150, '#fffbea'),
  et('b3', 'I’ve got curly blond hair and blue eyes.', 312, 205, '#fffbea'),
  et('b4', 'My favourite colour is purple. I can dance!', 312, 260, '#fffbea'),
  et('b5', 'See you at school! Ioana', 312, 315, '#fffbea'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre mesajul în care te prezinți unui prieten nou: părțile lui, cum îți descrii înfățișarea, ce îți place, cum scrii pe un blog și ce nu scrii niciodată.', s: { obiecte: [ob('scrisoare', '✉️', '', 220, 150, 120), ob('glob', '🌍', '', 420, 150, 100)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Învățătoarea ne-a dat câte un prieten de corespondență dintr-o școală din Anglia. Al meu se numește Sam!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Minunat! Întâi, ce știi deja. Saluți: Hi! sau Hello! Te prezinți: My name is Dan. I’m ten. Știi culorile, ca blue, green, brown. Și spui ce îți place: I like cats.', s: { obiecte: [], creta: ['Hi! Hello!', 'My name is Dan. I’m ten.', 'blue · green · brown', 'I like cats.'], cretaY: 80 } },
  { c: 'B', q: { text: 'I’m ten înseamnă...', rostit: 'Ce înseamnă I’m ten?', var: ['Am zece ani.', 'Am zece frați.', 'Sunt în clasa a zecea.'], corect: 'Am zece ani.', bine: 'Very good! Vârsta o spunem cu I’m: I’m ten.', rau: 'I’m ten înseamnă Am zece ani.' } },
  { c: 'B', q: { text: 'I like cats înseamnă...', rostit: 'Ce înseamnă I like cats?', var: ['Îmi plac pisicile.', 'Am o pisică.', 'Sunt o pisică.'], corect: 'Îmi plac pisicile.', bine: 'Well done! I like înseamnă îmi place.', rau: 'I like cats înseamnă Îmi plac pisicile.' }, s: { creta: [] } },

  // Părțile mesajului
  { cap: 2, c: 'B', poza: 'arata', t: 'Uite mesajul lui Dan, un băiat inventat. Fiecare culoare este o parte. Sus este salutul: Hi, Sam! Mai poți scrie: Dear Sam, Dragă Sam.', s: { obiecte: cu(MESAJ, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Partea verde spune cine este: My name is Dan. I’m ten. I’m from Romania. Numele, vârsta și țara.', s: { obiecte: cu(MESAJ, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi cum arată, partea galbenă; familia, partea roz; și ce îi place și ce știe să facă, partea mov. Pe acestea le învățăm imediat, pe rând.', s: { obiecte: cu(MESAJ, ['m3', 'm4', 'm5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final: o întrebare pentru prieten, What about you?, Dar tu?; rugămintea Write soon!, Scrie-mi curând!; și semnătura: Bye, Dan. În loc de Bye poți scrie Best wishes, cele mai bune gânduri.', s: { obiecte: cu(MESAJ, 'm6', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce scrii primul în mesaj?', var: ['Hi, Sam!', 'I’m nine. I love cats.', 'Write soon! Bye, Ema'], corect: 'Hi, Sam!', bine: 'Yes! Mai întâi salutul, apoi despre tine, la final rugămintea și semnătura.', rau: 'Un mesaj începe mereu cu salutul: Hi, Sam! Semnătura stă la final.' }, s: { obiecte: MESAJ } },
  { c: 'B', q: { text: 'What about you? înseamnă...', rostit: 'Ce înseamnă What about you?', var: ['Dar tu?', 'Unde ești?', 'Cine ești?'], corect: 'Dar tu?', bine: 'Very good! Așa îl rogi pe prieten să-ți spună și el despre sine.', rau: 'What about you? înseamnă Dar tu? Îl întrebi pe prieten despre el.' } },
  { c: 'B', poza: 'gandeste', t: 'Observă ce lipsește din mesaj: adresa, numele școlii, numărul de telefon, pozele. Dan nu le scrie, iar mesajul îl trimite prin învățătoare. Așa este sigur.', s: { obiecte: MESAJ } },

  // Cum arăt
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum arăți? Ochii sunt eyes: blue, albaștri; green, verzi; brown, căprui; grey, gri. Spunem: I’ve got blue eyes. Am ochi albaștri.', s: { obiecte: [ob('a', '👁️', 'blue eyes', 90, 130, 60), ob('b', '👁️', 'green eyes', 237, 130, 60), ob('c', '👁️', 'brown eyes', 386, 130, 60), ob('d', '👁️', 'grey eyes', 534, 130, 60)], creta: ['I’ve got blue eyes.'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Părul este hair: long, lung; short, scurt; curly, creț; straight, drept. Și culoarea: blond, black, brown, castaniu, sau red, roșcat. I’ve got long curly hair.', s: { obiecte: [ob('a', '👩‍🦱', 'curly', 90, 130, 60), ob('b', '👱‍♀️', 'long, blond', 237, 130, 60), ob('c', '👦', 'short', 386, 130, 60), ob('d', '👩‍🦰', 'red', 534, 130, 60)], creta: ['I’ve got long curly hair.'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Despre înălțime spunem cu I’m: I’m tall. Sunt înalt. I’m short. Sunt scund. Iar dacă porți ochelari: I’ve got glasses.', s: { obiecte: [ob('a', '🦒', 'tall', 150, 130, 80), ob('b', '🐧', 'short', 312, 140, 60), ob('c', '👓', 'glasses', 474, 130, 70)], creta: [] } },
  { c: 'B', q: { text: 'Curly hair înseamnă...', rostit: 'Ce înseamnă curly hair?', var: ['păr creț', 'păr drept', 'păr scurt'], corect: 'păr creț', bine: 'Well done! curly înseamnă creț.', rau: 'curly hair înseamnă păr creț. Drept este straight, iar scurt, short.' } },
  { c: 'B', q: { text: 'I’ve got ___ eyes. (Am ochi verzi.)', rostit: 'Completează: am ochi verzi, I’ve got... eyes.', var: ['green', 'long', 'tall'], corect: 'green', bine: 'Very good! I’ve got green eyes.', rau: 'Verde se spune green: I’ve got green eyes.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu: I’ve got brown eyes and short black hair. I’m tall and I’ve got glasses.' },

  // Ce îmi place, ce știu
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce îți place? I love pizza. Ador pizza. I like football. Îmi place fotbalul. I don’t like spiders. Nu-mi plac păianjenii. Iar ce îți place cel mai mult: My favourite colour is blue. Culoarea mea preferată este albastrul.', s: { obiecte: [ob('a', '😍', 'I love', 130, 120, 70), ob('b', '🙂', 'I like', 312, 120, 70), ob('c', '🙁', 'I don’t like', 494, 120, 70)], creta: ['My favourite colour is blue.'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Ce știi să faci spui cu can: I can swim. Știu să înot. I can ride a bike. Știu să merg pe bicicletă. Ce nu știi încă: I can’t sing. Nu știu să cânt.', s: { obiecte: [ob('a', '🏊', 'I can swim.', 200, 130, 80), ob('b', '🎤', 'I can’t sing.', 424, 130, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și familia: I’ve got a brother. Am un frate. I’ve got a little sister. Her name is Ema. Iar despre animalul de companie: I’ve got a dog. His name is Max.', s: { obiecte: [ob('a', '👦', 'a brother', 130, 130, 70), ob('b', '👧', 'a little sister', 312, 130, 70), ob('c', '🐶', 'a dog', 494, 130, 70)] } },
  { c: 'B', q: { text: 'I ___ swim. (Știu să înot.)', rostit: 'Completează: știu să înot, I... swim.', var: ['can', 'is', 'got'], corect: 'can', bine: 'Well done! I can swim. Știu să înot.', rau: 'Ce știm să facem spunem cu can: I can swim.' } },
  { c: 'B', q: { text: 'Cum scrii: Culoarea mea preferată este verde.', rostit: 'Cum scrii: Culoarea mea preferată este verde.', var: ['My favourite colour is green.', 'I’ve got green colour.', 'I can green.'], corect: 'My favourite colour is green.', bine: 'Very good! favourite înseamnă preferat.', rau: 'Ce preferăm spunem cu My favourite: My favourite colour is green.' } },
  { c: 'B', q: { text: 'I can’t sing înseamnă...', rostit: 'Ce înseamnă I can’t sing?', var: ['Nu știu să cânt.', 'Știu să cânt.', 'Îmi place să cânt.'], corect: 'Nu știu să cânt.', bine: 'Yes! can’t înseamnă nu pot, nu știu.', rau: 'I can’t sing înseamnă Nu știu să cânt. I can sing ar fi Știu să cânt.' } },
  { c: 'C', poza: 'bucuros', t: 'I love drawing. I don’t like spiders. I can’t sing, but I can dance!' },

  // Pe blog
  { cap: 5, c: 'B', poza: 'arata', t: 'Un mesaj despre tine poate fi și o intrare pe blogul clasei, un jurnal pe internet făcut cu învățătoarea. Are un titlu, All about me, un salut pentru toți, Hello, everybody!, și câteva rânduri despre tine.', s: { obiecte: BLOG } },
  { c: 'B', poza: 'arata', t: 'Ioana scrie: I’m Ioana and I’m ten. I’ve got curly blond hair and blue eyes. My favourite colour is purple. I can dance! La final: See you at school! Ne vedem la școală! Pe blog nu pune poze și nici adresa.', s: { obiecte: cu(BLOG, ['b2', 'b3', 'b4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce culoare preferă Ioana?', var: ['mov', 'albastru', 'roșu'], corect: 'mov', bine: 'Well done! My favourite colour is purple: mov.', rau: 'Ioana scrie: My favourite colour is purple. purple înseamnă mov.' }, s: { obiecte: cu(BLOG, 'b4', { lumina: true }) } },
  { c: 'B', q: { text: 'See you at school! înseamnă...', rostit: 'Ce înseamnă See you at school!?', var: ['Ne vedem la școală!', 'Mergi la școală!', 'Școala e frumoasă!'], corect: 'Ne vedem la școală!', bine: 'Very good! Așa își ia Ioana rămas-bun pe blog.', rau: 'See you at school! înseamnă Ne vedem la școală!' }, s: { obiecte: cu(BLOG, 'b5', { lumina: true }) } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: la noi spunem „am zece ani”. În engleză nu folosim „am” și „ani”, ci spunem I’m ten. Pentru ce ai, ca frații sau ochii, folosim I’ve got: I’ve got a sister. I’ve got blue eyes.', s: { obiecte: [et('v', 'I’m ten. ✔', 180, 110, '#bbf7d0', 26), et('r', 'I’ve got ten years.', 440, 110, '#fecaca', 22, { tai: true }), et('a', 'I’ve got blue eyes.', 312, 220, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['I’m ten. I’ve got a cat.', 'I’ve got ten. I’m a cat.', 'I’m ten. I’m got a cat.'], corect: 'I’m ten. I’ve got a cat.', bine: 'Very good! Vârsta cu I’m, ce ai cu I’ve got.', rau: 'Vârsta: I’m ten. Ce ai: I’ve got a cat.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: în engleză, culoarea și felul părului stau înaintea cuvântului. Noi spunem ochi căprui, ei spun brown eyes. Noi spunem păr lung, ei spun long hair.', s: { obiecte: [et('ro', 'ochi căprui', 200, 150, '#fde68a', 26), et('en', 'brown eyes', 424, 150, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Cum scrii: am păr negru?', rostit: 'Cum scrii: am păr negru?', var: ['I’ve got black hair.', 'I’ve got hair black.', 'I’m black hair.'], corect: 'I’ve got black hair.', bine: 'Well done! Culoarea stă înainte: black hair.', rau: 'Culoarea stă înaintea cuvântului: I’ve got black hair.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: cuvântul I, adică eu, se scrie mereu cu literă mare, chiar și în mijlocul propoziției: I love music and I can sing. Iar short hair înseamnă păr scurt, dar I’m short înseamnă sunt scund.', s: { obiecte: [et('i', 'I love music and I can sing.', 312, 110, '#bfdbfe', 26), et('s', 'short hair ≠ I’m short', 312, 210, '#fde68a', 26)] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană, cea mai importantă: chiar dacă prietenul pare foarte drăguț, nu scrii adresa, școala, telefonul și nu trimiți poze. Dacă cineva le cere, le spui imediat părinților.', s: { obiecte: [ob('lacat', '🔒', '', 200, 140, 110), ob('parinti', '👨‍👩‍👧', 'spune părinților', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Un prieten nou îți scrie: What’s your address? Send me a photo! Ce faci?', rostit: 'Un prieten nou îți scrie: What’s your address? Send me a photo! Ce faci?', var: ['Nu trimit nimic și le spun părinților.', 'Îi trimit adresa, că e prietenul meu.', 'Îi trimit doar o poză.'], corect: 'Nu trimit nimic și le spun părinților.', bine: 'Foarte bine! Adresa și pozele nu se trimit. Părinții sau învățătoarea te ajută.', rau: 'Adresa și pozele nu le trimiți nimănui pe internet. Nu răspunzi și le spui părinților.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'A sosit răspunsul lui Sam! Sam este o fată inventată. Citește-l: Hi, Dan! I’m Sam. I’m nine. I’ve got green eyes and long red hair. I’ve got a dog. His name is Max. I love music and I can play the piano.', s: { obiecte: SAM } },
  { c: 'B', q: { text: 'Cum arată Sam?', var: ['Are ochi verzi și păr lung, roșcat.', 'Are ochi căprui și păr scurt.', 'Are ochi albaștri și păr negru.'], corect: 'Are ochi verzi și păr lung, roșcat.', bine: 'Very good! green eyes and long red hair.', rau: 'Sam scrie: I’ve got green eyes and long red hair. Ochi verzi, păr lung și roșcat.' }, s: { obiecte: cu(SAM, 's2', { lumina: true }) } },
  { c: 'B', q: { text: 'What’s your favourite animal? Ce îi răspunde Dan?', rostit: 'Sam întreabă: What’s your favourite animal? Ce răspunde Dan?', var: ['My favourite animal is the dolphin.', 'My name is Dan.', 'I’m from Romania.'], corect: 'My favourite animal is the dolphin.', bine: 'Well done! Răspunsul spune animalul preferat.', rau: 'Sam întreabă de animalul preferat. Răspunsul: My favourite animal is the dolphin.' }, s: { obiecte: cu(SAM, 's5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum scrie-ți propriul mesaj. Folosește tiparul de pe tablă și completează cu datele tale, fără adresă și fără telefon.', s: { obiecte: [], creta: ['Hi, ___! My name is ___. I’m ___.', 'I’ve got ___ eyes and ___ hair.', 'I love ___. I can ___.', 'What about you? Write soon! Bye, ___'], cretaY: 80 } },
  { c: 'B', q: { text: 'Înainte să trimiți, verifici. Care mesaj este bun de trimis?', var: ['Hi! I’m Ana. I’m ten. I love books. Write soon!', 'Hi! I’m Ana. My address is eight Rose Street.', 'Hi! I’m Ana. Here is my phone number.'], corect: 'Hi! I’m Ana. I’m ten. I love books. Write soon!', bine: 'Very good! Mesajul spune despre tine, dar nu are adresă sau telefon.', rau: 'Mesajele cu adresă sau telefon nu se trimit. Primul este cel bun.' }, s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Mesajul meu: Hi, Sam! My name is Radu. I’m ten. I’ve got blue eyes and short hair. I love drawing and I can ride a bike. My favourite animal is the dolphin. What about you? Write soon! Bye, Radu' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Mesajul tău are toate părțile și este sigur. Sam se va bucura să-l citească.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Salutul: Hi, Sam! sau Dear Sam,', 'My name is Dan. I’m ten. I’m from Romania.', 'I’ve got brown eyes and short hair. I’m tall.', 'I love pizza. I don’t like spiders. I can swim.', 'My favourite colour is blue. · I’ve got a sister.', 'Finalul: What about you? Write soon! Bye, Dan', 'Fără adresă, școală, telefon sau poze. Trimiți doar cu învățătoarea sau cu părinții.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['curly: creț · straight: drept · red hair: păr roșcat', 'tall: înalt · short: scund sau scurt · glasses: ochelari', 'favourite: preferat · I can’t: nu știu, nu pot', 'Write soon!: Scrie-mi curând! · Best wishes: cele mai bune gânduri'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Un mesaj are: salutul (Hi, Sam!), ceva despre mine, o întrebare (What about you?) și încheierea (Write soon! Bye, Dan).',
    'Despre mine: My name is Dan. I’m ten. I’m from Romania.',
    'Cum arăt: I’ve got brown eyes and long curly hair. I’m tall. (culoarea stă înainte: blue eyes)',
    'Ce îmi place: I love pizza. I like football. I don’t like spiders. My favourite colour is blue.',
    'Ce știu să fac: I can swim. Ce nu știu: I can’t sing.',
    'Vârsta cu I’m (I’m ten), ce am cu I’ve got (I’ve got a sister). I se scrie mereu cu literă mare.',
    'Nu scriu adresa, școala, telefonul și nu trimit poze. Mesajul îl trimit cu învățătoarea sau cu părinții.',
  ],
  cuvinte: [
    { cuvant: 'eyes', sens: 'ochi' },
    { cuvant: 'hair', sens: 'păr' },
    { cuvant: 'curly', sens: 'creț' },
    { cuvant: 'tall', sens: 'înalt' },
    { cuvant: 'favourite', sens: 'preferat' },
    { cuvant: 'Write soon!', sens: 'Scrie-mi curând!' },
  ],
  intrebari: [
    { q: 'Cum scrii: Am zece ani?', r: 'I’m ten.' },
    { q: 'Cum scrii: Am ochi albaștri?', r: 'I’ve got blue eyes.' },
    { q: 'Ce NU scrii într-un mesaj pentru un prieten nou?', r: 'Adresa, școala, telefonul, pozele.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Salutul: Hi! Despre tine: My name is... I’m ten. I’ve got brown eyes. I love... I can... Finalul: What about you? Write soon! Bye. Vârsta cu I’m, ce ai cu I’ve got. Fără adresă și telefon.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Write soon! înseamnă...', 'Ce înseamnă Write soon!?', 'Scrie-mi curând!', ['Scrie frumos!', 'Citește repede!']),
    e('I can swim înseamnă...', 'Ce înseamnă I can swim?', 'Știu să înot.', ['Îmi place să mănânc.', 'Am o soră.']),
    e('Cu ce începem mesajul?', null, 'Hi, Sam!', ['Write soon!', 'Bye, Dan']),
    e('Long hair înseamnă...', 'Ce înseamnă long hair?', 'păr lung', ['păr scurt', 'păr creț']),
    // mediu
    e('Am o pisică:', 'Cum scrii: am o pisică?', 'I’ve got a cat.', ['I’m a cat.', 'I can a cat.']),
    e('Am ochi căprui:', 'Cum scrii: am ochi căprui?', 'I’ve got brown eyes.', ['I’ve got eyes brown.', 'I’m brown eyes.']),
    e('Sunt înalt:', 'Cum scrii: sunt înalt?', 'I’m tall.', ['I’ve got tall.', 'I can tall.']),
    e('Favourite înseamnă...', 'Ce înseamnă favourite?', 'preferat', ['frumos', 'mare']),
    e('Nu-mi plac păianjenii:', 'Cum scrii: nu-mi plac păianjenii?', 'I don’t like spiders.', ['I like spiders.', 'I can’t spiders.']),
    // de gândire
    e('Am zece ani:', 'Cum scrii: am zece ani?', 'I’m ten.', ['I’ve got ten years.', 'I have ten.'], 'Vârsta o spunem cu I’m: I’m ten.'),
    e('Care propoziție NU o scrii unui prieten nou?', null, 'My phone number is...', ['I love football.', 'I’ve got a sister.'], 'Adresa, școala, telefonul și pozele nu se trimit.'),
    e('Care mesaj are toate părțile?', null, 'Hi, Sam! I’m Dan. I’m ten. I love pizza. What about you? Bye, Dan', ['I’m Dan. I’m ten.', 'Hi, Sam! Bye, Dan'], 'Un mesaj are salut, ceva despre tine, o întrebare și încheiere.'),
    e('Care propoziție este scrisă corect?', null, 'I love music and I can sing.', ['i love music and i can sing.', 'I love music and i can sing.'], 'Cuvântul I (eu) se scrie mereu cu literă mare.'),
  ];
}
