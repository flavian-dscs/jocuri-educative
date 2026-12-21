// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): Where do you live? Adresa — toată lecția de la școală,
// spusă concis. Ce știm deja: What’s your name?, numerele (one–twenty, twenty, thirty, forty, fifty, twenty-five).
// Unde locuiești: Where do you live? I live in Sibiu. I live in Romania.; a town, a city, a village; a flat, a house;
// near the park. Adresa: address (number, street, town), numărul înaintea străzii (twelve Green Street), Street și Road;
// What’s your address? My address is... / I live at...; thirteen sau thirty, fifteen sau fifty. Spunem pe litere: How do
// you spell it? G, R, E, E, N. Dialogul complet (Mia și Tom) și dialogul copilului. Siguranța: adresa adevărată nu se dă
// străinilor și nu se scrie online; dacă te rătăcești, o spui unui polițist. Capcane: ordinea, Where do you live? /
// Where are you? / Where are you from?, in Sibiu dar at twelve Green Street, address cu dd și ss. Aplicăm: invitația lui
// Tom, plicul pentru un personaj inventat. Toate adresele sunt inventate.
// Variantele De bază și Completă: cl4-engleza-adresa(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-adresa-integral', baza: 'cl4-engleza-adresa', titlu: 'Where do you live? Adresa', icon: '📮', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-adresa'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Mia: Where do you live? Tom: I live in a house near the park. Mia: What’s your address? Tom: It’s twelve Green Street. Mia: How do you spell Green? Tom: G, R, E, E, N. Mia: Thank you!', 'Come to my party! Saturday, at three o’clock. My address: twelve Green Street, Sunnytown', 'Where do you live? I live in Sibiu, in a flat near the park', 'I live in Sunnytown. I live in a house near the park', 'Name: Spark. Address: nine Castle Road, Dragontown', 'What’s your address? I live at twelve Green Street', 'How do you spell it? G, R, E, E, N', 'My address is Green Street twelve', 'My address is twelve Green Street', 'What’s your name? My name is Tom', 'I live in a house near the park', 'I live in a house with a garden', 'I live ... twelve Green Street', 'I live at twelve Green Street', 'twenty, thirty, forty, fifty', 'It’s twelve Green Street', 'Hi! Where do you live?', 'How do you spell Hill?', 'How do you spell Rose?', 'I live near the school', 'How do you spell Oak?', 'Green: G, R, E, E, N', 'How do you spell it?', 'I live near the park', 'We live in a village', 'What’s your address?', 'A, B, C, D, E, F, G', 'Green Street twelve', 'I live in a village', 'twelve Green Street', 'Where are you from?', 'fifteen Oak Street', 'I live in a street', 'Oak Street fifteen', 'thirteen Hill Road', 'Where do you live?', 'eight Rose Street', 'I live at Romania', 'I live in Romania', 'Rose Street eight', 'Street Rose eight', 'We live in a city', 'We live in a flat', 'What’s your name?', 'fifty Oak Street', 'Hill Road thirty', 'I live ... Sibiu', 'I live in a city', 'I live in a flat', 'I’m from Romania', 'thirty Hill Road', 'I live in Sibiu', 'Where are you?', 'I’m at school', 'Green Street', 'twenty-five', 'H, E, L, L', 'H, I, L, L', 'Oak Street', 'R, O, S, E', 'R, O, Z, E', 'a country', 'a village', 'Hill Road', 'Very good', 'Well done', 'in Sibiu', 'thirteen', 'A, O, K', 'address', 'country', 'fifteen', 'H, I, L', 'O, A, K', 'O, K, A', 'R, O, S', 'village', 'a city', 'a town', 'addres', 'adress', 'number', 'street', 'Street', 'thirty', 'twelve', 'twenty', 'fifty', 'Hello', 'house', 'city', 'Hill', 'near', 'road', 'Road', 'teen', 'town', 'Oak', 'one', 'two', 'Yes', 'at', 'in'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Unde locuiești', 'Adresa și numerele', 'Spunem pe litere', 'Dialogul', 'Siguranța', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// adresa inventată a lui Tom, cu părțile ei
const PLIC = [ob('plic', '✉️', '', 312, 70, 80), et('a1', 'Tom Brown', 312, 150, '#fffbea', 26), et('a2', '12', 230, 210, '#bbf7d0', 26), et('a3', 'Green Street', 370, 210, '#bfdbfe', 26), et('a4', 'Sunnytown', 312, 270, '#fde68a', 26)];
const PARTI = [et('p1', 'number', 100, 340, '#bbf7d0', 18), et('p2', 'street', 312, 340, '#bfdbfe', 18), et('p3', 'town', 524, 340, '#fde68a', 18)];
const DIALOG = ['Mia: Where do you live?', 'Tom: I live in a house near the park.', 'Mia: What’s your address?', 'Tom: It’s 12 Green Street.', 'Mia: How do you spell Green?', 'Tom: G, R, E, E, N.', 'Mia: Thank you!'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre locul unde locuim: întrebăm unde stă cineva, spunem o adresă, o spunem pe litere și învățăm cum ne păstrăm adresa în siguranță.', s: { obiecte: [ob('casa', '🏘️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi știu adresa pe de rost! Mama m-a învățat-o.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Dacă te rătăcești, o poți spune unui polițist. Dar azi, în lecție, folosim doar adrese inventate, ale unor personaje inventate.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Te prezinți așa: What’s your name? My name is Tom. Și știi numerele de la one la twenty.', s: { obiecte: [], creta: ['What’s your name? My name is Tom.', 'one, two, three ... ten', 'eleven, twelve ... twenty'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'În adrese apar și numere mai mari. Zecile: twenty, thirty, forty, fifty. Numerele dintre ele le legăm: twenty-five, douăzeci și cinci.', s: { obiecte: [et('n1', '20 twenty', 160, 110, '#bbf7d0', 24), et('n2', '30 thirty', 464, 110, '#bbf7d0', 24), et('n3', '40 forty', 160, 190, '#bbf7d0', 24), et('n4', '50 fifty', 464, 190, '#bbf7d0', 24), et('n5', '25 twenty-five', 312, 280, '#fde68a', 26)], creta: [] } },
  { c: 'B', q: { text: 'Twelve înseamnă...', rostit: 'Ce înseamnă twelve?', var: ['doisprezece', 'douăzeci', 'doi'], corect: 'doisprezece', bine: 'Very good! twelve este doisprezece. Douăzeci este twenty.', rau: 'twelve înseamnă doisprezece. Douăzeci este twenty, iar doi este two.' } },

  // Unde locuiești
  { cap: 2, c: 'B', poza: 'arata', t: 'Întrebarea este: Where do you live? Unde locuiești? Răspunzi cu numele localității: I live in Sibiu. Sau cu țara: I live in Romania. Țara se spune country.', s: { obiecte: [ob('ro', '🇷🇴', 'Romania', 312, 100, 90)], creta: ['Where do you live?', 'I live in Sibiu.', 'I live in Romania.'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Poți spune și felul localității: un oraș mic este a town, un oraș mare este a city, iar un sat este a village. Bucureștiul, capitala, este a city.', s: { obiecte: [ob('oras', '🏘️', 'a town', 120, 140, 90), ob('city', '🏙️', 'a city', 312, 140, 90), ob('sat', '🏡', 'a village', 504, 140, 90)], creta: [] } },
  { c: 'B', q: { text: '🏡 Bunicii stau la țară. Ce spun ei?', rostit: 'Bunicii stau la țară, într-un sat. Ce spun ei?', var: ['We live in a village.', 'We live in a city.', 'We live in a flat.'], corect: 'We live in a village.', bine: 'Very good! Satul este a village.', rau: 'Un sat se spune a village. a city este un oraș mare.' } },
  { c: 'B', poza: 'arata', t: 'Spui și în ce fel de locuință stai: I live in a flat. I live in a house with a garden. Și ce este aproape: I live near the park. near înseamnă aproape de.', s: { obiecte: [ob('bloc', '🏢', 'a flat', 140, 120, 90), ob('casa', '🏡', 'a house', 312, 120, 90), ob('parc', '🌳', 'near the park', 484, 120, 90)], creta: ['I live in a flat near the park.'], cretaY: 250 } },
  { c: 'B', q: { text: 'I live near the school. Ce înseamnă?', rostit: 'I live near the school. Ce înseamnă?', var: ['Locuiesc aproape de școală.', 'Locuiesc departe de școală.', 'Sunt la școală.'], corect: 'Locuiesc aproape de școală.', bine: 'Well done! near înseamnă aproape de.', rau: 'near înseamnă aproape de: Locuiesc aproape de școală.' } },

  // Adresa și numerele
  { cap: 3, c: 'B', poza: 'arata', t: 'Adresa se spune address. Ea are trei părți: numărul, number, strada, street, și localitatea, town. Uite adresa lui Tom, un băiat inventat.', s: { obiecte: [...PLIC, ...PARTI], creta: [] } },
  { c: 'B', poza: 'arata', t: 'În engleză, numărul stă înaintea străzii. Citim: twelve Green Street. La noi e invers: strada Verde, numărul doisprezece.', s: { obiecte: cu([...PLIC, ...PARTI], ['a2', 'a3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele străzi se termină cu Street, altele cu Road. Amândouă înseamnă stradă, drum: Green Street, Hill Road.', s: { obiecte: [et('s1', 'Green Street', 200, 130, '#bfdbfe', 30), et('s2', 'Hill Road', 424, 130, '#bfdbfe', 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli adresa cuiva, întrebi: What’s your address? Care este adresa ta? Tom răspunde: My address is twelve Green Street. Sau, mai scurt: I live at twelve Green Street.', s: { obiecte: PLIC, creta: [] } },
  { c: 'B', q: { text: '🏠 15 Oak Street. Cum citești adresa?', rostit: 'Pe casă scrie: numărul cincisprezece, Oak Street. Cum citești adresa în engleză?', var: ['fifteen Oak Street', 'Oak Street fifteen', 'fifty Oak Street'], corect: 'fifteen Oak Street', bine: 'Well done! Întâi numărul, fifteen, apoi strada.', rau: 'Numărul stă înaintea străzii, iar cincisprezece este fifteen: fifteen Oak Street.' }, s: { obiecte: [et('adr', '15 Oak Street', 312, 150, '#bbf7d0', 36)] } },
  { c: 'B', poza: 'arata', t: 'Atenție la numerele care sună asemănător! thirteen înseamnă treisprezece, iar thirty, treizeci. fifteen înseamnă cincisprezece, iar fifty, cincizeci. Cele care se termină cu teen se spun apăsat la sfârșit: thirteen.', s: { obiecte: [et('a', '13 thirteen', 160, 110, '#bbf7d0', 26), et('b', '30 thirty', 464, 110, '#bfdbfe', 26), et('c', '15 fifteen', 160, 210, '#bbf7d0', 26), et('d', '50 fifty', 464, 210, '#bfdbfe', 26)], creta: [] } },
  { c: 'B', q: { text: '🏠 30 Hill Road. Cum citești?', rostit: 'Pe casă scrie: numărul treizeci, Hill Road. Cum citești în engleză?', var: ['thirty Hill Road', 'thirteen Hill Road', 'Hill Road thirty'], corect: 'thirty Hill Road', bine: 'Very good! Treizeci este thirty. thirteen este treisprezece.', rau: 'Treizeci este thirty, și stă înaintea străzii: thirty Hill Road.' }, s: { obiecte: [et('adr', '30 Hill Road', 312, 150, '#bbf7d0', 36)] } },
  { c: 'B', q: { text: 'What’s your address? înseamnă...', rostit: 'Ce înseamnă What’s your address?', var: ['Care este adresa ta?', 'Unde ești acum?', 'Cum te numești?'], corect: 'Care este adresa ta?', bine: 'Very good! address înseamnă adresă.', rau: 'What’s your address? înseamnă Care este adresa ta?' } },

  // Spunem pe litere
  { cap: 4, c: 'B', poza: 'arata', t: 'Când cineva nu știe cum se scrie un nume, te întreabă: How do you spell it? Cum se scrie? Tu îl spui pe litere, în engleză: Green: G, R, E, E, N.', s: { obiecte: [et('g', 'G · R · E · E · N', 312, 120, '#bfdbfe', 36)], creta: ['How do you spell it?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Unele litere au alt nume în engleză. Litera A se citește ei, litera E se citește i, iar litera I se citește ai. Ascultă alfabetul de la început: A, B, C, D, E, F, G.', s: { obiecte: [et('a', 'A = ei', 130, 130, '#fde68a', 30), et('e', 'E = i', 312, 130, '#fde68a', 30), et('i', 'I = ai', 494, 130, '#fde68a', 30)], creta: ['A B C D E F G'], cretaY: 240 } },
  { c: 'B', q: { text: 'How do you spell Oak?', rostit: 'How do you spell Oak?', var: ['O, A, K', 'O, K, A', 'A, O, K'], corect: 'O, A, K', bine: 'Well done! Oak se scrie O, A, K.', rau: 'Ne uităm la cuvânt literă cu literă: O, A, K.' }, s: { obiecte: [et('o', 'Oak Street', 312, 150, '#bfdbfe', 36)] } },
  { c: 'B', q: { text: 'How do you spell Hill?', rostit: 'How do you spell Hill?', var: ['H, I, L, L', 'H, I, L', 'H, E, L, L'], corect: 'H, I, L, L', bine: 'Very good! Ai spus ambele litere L: H, I, L, L.', rau: 'Hill are doi de L la sfârșit: H, I, L, L.' }, s: { obiecte: [et('h', 'Hill Road', 312, 150, '#bfdbfe', 36)] } },

  // Dialogul
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum ascultă un dialog întreg. Mia: Where do you live? Tom: I live in a house near the park. Mia: What’s your address? Tom: It’s twelve Green Street. Mia: How do you spell Green? Tom: G, R, E, E, N. Mia: Thank you!', s: { obiecte: [], creta: DIALOG, cretaY: 40 } },
  { c: 'B', q: { text: 'Unde locuiește Tom?', var: ['într-o casă, aproape de parc', 'într-un apartament, la bloc', 'la școală'], corect: 'într-o casă, aproape de parc', bine: 'Yes! I live in a house near the park.', rau: 'Tom spune: I live in a house near the park. Adică într-o casă, aproape de parc.' }, s: { obiecte: [], creta: DIALOG, cretaY: 40 } },
  { c: 'B', q: { text: 'La ce număr locuiește Tom?', var: ['12', '20', '2'], corect: '12', bine: 'Well done! twelve înseamnă doisprezece.', rau: 'Tom spune: It’s twelve Green Street. twelve înseamnă doisprezece.' }, s: { obiecte: [], creta: DIALOG, cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău. Eu sunt Mia, colega ta nouă. Hi! Where do you live? Răspunde ca Tom.', s: { obiecte: [ob('mia', '👧', 'Mia', 200, 140, 100), ob('tom', '👦', 'Tom', 424, 140, 100)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'I live in Sunnytown. I live in a house near the park.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum te întreb adresa: What’s your address?' },
  { c: 'C', poza: 'gandeste', t: 'My address is Green Street twelve.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Doar ordinea: numărul stă înainte. Corect este: My address is twelve Green Street.', s: { obiecte: [et('rau', 'Green Street 12', 312, 100, '#fecaca', 32, { tai: true }), et('bine', '12 Green Street ✔', 312, 210, '#bbf7d0', 32)] } },

  // Siguranța
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum regula de siguranță. Adresa ta adevărată o știu familia, prietenii apropiați și școala. Nu o spui oamenilor pe care nu-i cunoști și nu o scrii pe internet: nici în jocuri, nici în mesaje, nici sub poze.', s: { obiecte: [ob('lacat', '🔒', '', 200, 140, 110), ob('net', '🌐', 'online: nu!', 424, 140, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă te rătăcești, nu pleci cu un necunoscut. Rămâi într-un loc cu lume și îi spui adresa și numele părinților unui polițist. De aceea e bine să-ți știi adresa pe de rost.', s: { obiecte: [ob('pol', '👮', 'polițistul te ajută', 312, 150, 110)], creta: [] } },
  { c: 'B', q: { text: 'Un băiat pe care nu-l cunoști îți scrie într-un joc: What’s your address?', rostit: 'Un băiat pe care nu-l cunoști îți scrie într-un joc: What’s your address? Ce faci?', var: ['Nu îi spun și le arăt părinților mesajul.', 'Îi scriu strada și numărul.', 'Îi trimit o poză cu casa mea.'], corect: 'Nu îi spun și le arăt părinților mesajul.', bine: 'Foarte bine! Necunoscuților nu le spui unde locuiești. Părinții te ajută.', rau: 'Unui necunoscut nu-i dai adresa și nici poze cu casa. Nu răspunzi și le arăți părinților mesajul.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană este ordinea, pe care ai văzut-o: în engleză, numărul stă înaintea străzii. twelve Green Street, nu Green Street twelve.', s: { obiecte: [et('bine', '12 Green Street ✔', 312, 100, '#bbf7d0', 32), et('rau', 'Green Street 12', 312, 200, '#fecaca', 32, { tai: true })] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: trei întrebări care seamănă. Where do you live? întreabă unde locuiești. Where are you? întreabă unde ești acum: I’m at school. Iar Where are you from? întreabă de unde ești: I’m from Romania.', s: { obiecte: [et('l', 'Where do you live? → I live in Sibiu.', 312, 90, '#bfdbfe', 22), et('a', 'Where are you? → I’m at school.', 312, 180, '#fde68a', 22), et('f', 'Where are you from? → I’m from Romania.', 312, 270, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: in sau at. Pentru localitate sau țară spunem in: I live in Sibiu. Pentru adresa exactă spunem at: I live at twelve Green Street.', s: { obiecte: [et('in', 'in Sibiu · in Romania', 312, 110, '#bfdbfe', 28), et('at', 'at 12 Green Street', 312, 210, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană e la scris. În română, adresă are un singur D și un singur S. În engleză, address are doi de D și doi de S.', s: { obiecte: [et('ro', 'adresă', 200, 130, '#fde68a', 34), et('en', 'aDDreSS', 424, 130, '#bbf7d0', 34)] } },
  { c: 'B', q: { text: 'Mama te sună: Where are you?', rostit: 'Mama te sună și întreabă: Where are you? Ești la școală. Ce răspunzi?', var: ['I’m at school.', 'I live in Sibiu.', 'I’m from Romania.'], corect: 'I’m at school.', bine: 'Very good! Mama vrea să știe unde ești acum.', rau: 'Where are you? întreabă unde ești acum. Răspunzi: I’m at school.' } },
  { c: 'B', q: { text: 'I live ... 12 Green Street.', rostit: 'Completează: I live ... twelve Green Street. Alegi in sau at?', var: ['at', 'in'], corect: 'at', bine: 'Yes! Pentru adresa exactă spunem at: I live at twelve Green Street.', rau: 'Pentru adresa exactă, cu număr și stradă, spunem at. in merge cu localitatea: in Sibiu.' } },
  { c: 'B', q: { text: 'Cum se scrie corect, în engleză?', var: ['address', 'adress', 'addres'], corect: 'address', bine: 'Yes! Doi de D și doi de S: address.', rau: 'În engleză scriem cu doi de D și doi de S: address.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Tom i-a dat Miei o invitație la ziua lui. Citește-o cu mine: Come to my party! Saturday, at three o’clock. My address: twelve Green Street, Sunnytown.', s: { obiecte: [ob('balon', '🎈', '', 570, 50, 50)], creta: ['Come to my party!', 'Saturday, at 3 o’clock', 'My address:', '12 Green Street, Sunnytown'], cretaY: 80 } },
  { c: 'B', q: { text: 'Mia îi dă invitația mamei. De ce?', var: ['Ca s-o ducă mama la adresa lui Tom.', 'Ca s-o pună mama pe internet.', 'Ca să i-o dea unui străin.'], corect: 'Ca s-o ducă mama la adresa lui Tom.', bine: 'Foarte bine! Părinții știu unde merge copilul și o duc la petrecere.', rau: 'Adresa unui prieten nu se pune pe internet și nu se dă străinilor. Mia o arată mamei, ca s-o ducă la petrecere.' } },
  { c: 'B', poza: 'arata', t: 'Acum scrie și tu un plic, pentru un personaj inventat. Inventează-i numele, numărul casei, strada și localitatea. Nu folosi adresa ta adevărată!', s: { obiecte: [ob('plic', '✉️', '', 312, 60, 70)], creta: ['Name: ___', '___ (number) ___ Street', 'Town: ___'], cretaY: 130 } },
  { c: 'C', poza: 'bucuros', t: 'Am inventat un dragon! Name: Spark. Address: nine Castle Road, Dragontown.' },
  { c: 'B', poza: 'bucuros', t: 'Grozav! Numărul este înaintea străzii, iar localitatea la sfârșit. Și dragonul tău are o adresă de poveste, nu una adevărată!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Where do you live? I live in Sibiu, in a flat near the park.', 'a town · a city · a village · a country', 'What’s your address? I live at twelve Green Street.', 'Numărul stă înaintea străzii: twelve Green Street.', 'How do you spell it? G, R, E, E, N.', 'Scriem address cu doi de D și doi de S.', 'Adresa adevărată nu se dă străinilor și nu se scrie online.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['address: adresă · street, road: stradă', 'number: număr · near: aproape de', 'town: oraș mic · city: oraș mare · village: sat', 'thirteen: treisprezece · thirty: treizeci'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Where do you live? = Unde locuiești? – I live in Sibiu. I live in a flat near the park.',
    'a town = oraș mic; a city = oraș mare; a village = sat; a country = țară.',
    'What’s your address? = Care este adresa ta? – I live at 12 Green Street.',
    'În engleză, numărul stă înaintea străzii: 12 Green Street (twelve Green Street).',
    'How do you spell it? = Cum se scrie? Răspundem pe litere: G, R, E, E, N.',
    'Where are you? = Unde ești acum? Where are you from? = De unde ești? – I’m from Romania.',
    'in + localitatea (in Sibiu); at + adresa exactă (at 12 Green Street). Address se scrie cu dd și ss.',
    'Adresa adevărată nu se dă străinilor și nu se scrie pe internet.',
  ],
  cuvinte: [
    { cuvant: 'address', sens: 'adresă' },
    { cuvant: 'street / road', sens: 'stradă, drum' },
    { cuvant: 'near', sens: 'aproape de' },
    { cuvant: 'village', sens: 'sat' },
    { cuvant: 'city', sens: 'oraș mare' },
    { cuvant: 'spell', sens: 'a spune pe litere cum se scrie' },
  ],
  intrebari: [
    { q: 'Cum întrebi în engleză care este adresa cuiva?', r: 'What’s your address?' },
    { q: 'Cum citești adresa 15 Oak Street?', r: 'fifteen Oak Street' },
    { q: 'Ce răspunzi la Where are you? dacă ești la școală?', r: 'I’m at school.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Where do you live? Unde locuiești? What’s your address? Care e adresa ta? Numărul stă înaintea străzii: twelve Green Street. Adresa adevărată nu se dă străinilor și nu se scrie online.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Village înseamnă...', 'Ce înseamnă village?', 'sat', ['oraș mare', 'stradă']),
    e('Near înseamnă...', 'Ce înseamnă near?', 'aproape de', ['departe de', 'sub']),
    e('Strada se spune...', 'Cum spui în engleză: strada?', 'street', ['town', 'house']),
    e('Where do you live? înseamnă...', 'Ce înseamnă Where do you live?', 'Unde locuiești?', ['Cum te numești?', 'Câți ani ai?']),
    // mediu
    e('🏠 30 Hill Road. Cum citești?', 'Pe casă scrie: numărul treizeci, Hill Road. Cum citești în engleză?', 'thirty Hill Road', ['Hill Road thirty', 'thirteen Hill Road'], 'Numărul stă înainte. Treizeci este thirty, iar treisprezece este thirteen.'),
    e('Cum spui: Locuiesc într-un oraș mare.', 'Cum spui în engleză: Locuiesc într-un oraș mare.', 'I live in a city.', ['I live in a village.', 'I live in a street.']),
    e('Where are you? înseamnă...', 'Ce înseamnă Where are you?', 'Unde ești acum?', ['Unde locuiești?', 'Care e adresa ta?'], 'Where are you? întreabă unde ești acum. Where do you live? întreabă unde locuiești.'),
    e('Cum întrebi cum se scrie un nume?', null, 'How do you spell it?', ['Where do you live?', 'What’s your name?'], 'Spell înseamnă a spune pe litere.'),
    e('Where are you from? Ești din România.', 'Where are you from? Ești din România. Ce răspunzi?', 'I’m from Romania.', ['I live at Romania.', 'I’m at school.'], 'Where are you from? întreabă de unde ești.'),
    // de gândire
    e('Care adresă e scrisă corect, în engleză?', null, 'eight Rose Street', ['Rose Street eight', 'Street Rose eight'], 'În engleză, numărul stă înaintea străzii.'),
    e('I live ... Sibiu.', 'Completează: I live ... Sibiu. Alegi in sau at?', 'in', ['at'], 'Pentru localitate spunem in. Pentru adresa exactă spunem at.'),
    e('How do you spell Rose?', 'How do you spell Rose?', 'R, O, S, E', ['R, O, S', 'R, O, Z, E'], 'Spunem fiecare literă, în ordine.'),
    e('Unde NU scrii adresa ta adevărată?', null, 'într-un joc online', ['pe plicul scris cu părinții', 'pe fișa de la școală, cu doamna învățătoare'], 'Adresa adevărată nu se scrie pe internet și nu se dă străinilor.'),
  ];
}
