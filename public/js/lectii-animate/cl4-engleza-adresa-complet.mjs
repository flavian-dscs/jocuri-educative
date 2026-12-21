// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: unde locuim și adresa – Where do you live? I live in Sibiu.;
// a town, a city, a village; I live in a flat / in a house with a garden; near the park; adresa (address: number, street,
// town), What’s your address? I live at twelve Green Street.; Street și Road; capcanele: numărul înaintea străzii,
// Where do you live? sau Where are you?, address scris cu dd și ss; aplicăm: invitația lui Tom, plicul pentru un personaj
// inventat; siguranța: adresa adevărată nu se dă străinilor și nu se scrie online. Toate adresele sunt inventate. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-adresa-complet', baza: 'cl4-engleza-adresa', titlu: 'Where do you live? Adresa', icon: '📮', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-adresa'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Come to my party! Saturday, at three o’clock. My address: twelve Green Street, Sunnytown', 'Where do you live? I live in a flat in Sibiu, near the park', 'I live in Sunnytown. I live in a house near the park', 'Name: Spark. Address: nine Castle Road, Dragontown', 'What’s your address? I live at twelve Green Street', 'My address is Green Street twelve', 'My address is twelve Green Street', 'I live in a house near the park', 'I live in a house with a garden', 'I live at twelve Green Street', 'Hi! Where do you live?', 'I live near the park', 'We live in a village', 'What’s your address?', 'Green Street twelve', 'I live in a village', 'I’m fine, thank you', 'twelve Green Street', 'fifteen Oak Street', 'I live in a street', 'Oak Street fifteen', 'thirteen Hill Road', 'Where do you live?', 'eight Rose Street', 'Rose Street eight', 'Street Rose eight', 'We live in a city', 'We live in a flat', 'fifty Oak Street', 'Hill Road thirty', 'I live in a city', 'I live in a flat', 'thirty Hill Road', 'I live in Sibiu', 'My name is Tom', 'Where are you?', 'I’m at school', 'Green Street', 'Oak Street', 'a village', 'Hill Road', 'Very good', 'Well done', 'address', 'fifteen', 'village', 'a city', 'a town', 'addres', 'adress', 'number', 'street', 'Street', 'Hello', 'house', 'near', 'Road', 'town', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// adresa inventată a lui Tom, cu părțile ei
const PLIC = [ob('plic', '✉️', '', 312, 70, 80), et('a1', 'Tom Brown', 312, 150, '#fffbea', 26), et('a2', '12', 230, 210, '#bbf7d0', 26), et('a3', 'Green Street', 370, 210, '#bfdbfe', 26), et('a4', 'Sunnytown', 312, 270, '#fde68a', 26)];
const PARTI = [et('p1', 'number', 100, 340, '#bbf7d0', 18), et('p2', 'street', 312, 340, '#bfdbfe', 18), et('p3', 'town', 524, 340, '#fde68a', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre locul unde locuim. Întrebăm unde stă cineva, spunem o adresă în engleză și învățăm cum ne păstrăm adresa în siguranță.', s: { obiecte: [ob('casa', '🏘️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi știu adresa pe de rost! Mama m-a învățat-o.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Dacă te rătăcești, o poți spune unui polițist. Dar azi, în lecție, folosim doar adrese inventate, ale unor personaje inventate.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întrebarea este: Where do you live? Unde locuiești? Poți răspunde cu numele locului: I live in Sibiu. Sau cu felul locului: un oraș mic este a town, un oraș mare este a city, iar un sat este a village.', s: { obiecte: [ob('oras', '🏘️', 'a town', 120, 130, 90), ob('city', '🏙️', 'a city', 312, 130, 90), ob('sat', '🏡', 'a village', 504, 130, 90)], creta: ['Where do you live?'], cretaY: 250 } },
  { c: 'B', q: { text: '🏡 Bunicii stau la țară. Ce spun ei?', rostit: 'Bunicii stau la țară, într-un sat. Ce spun ei?', var: ['We live in a village.', 'We live in a city.', 'We live in a flat.'], corect: 'We live in a village.', bine: 'Very good! Satul este a village.', rau: 'Un sat se spune a village. a city este un oraș mare.' } },
  { c: 'B', poza: 'arata', t: 'Spunem și în ce fel de locuință stăm: I live in a flat. I live in a house with a garden. Și ce este aproape: I live near the park. near înseamnă aproape de.', s: { obiecte: [ob('bloc', '🏢', 'a flat', 140, 120, 90), ob('casa', '🏡', 'a house', 312, 120, 90), ob('parc', '🌳', 'near the park', 484, 120, 90)], creta: ['I live in a flat near the park.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Adresa se spune address. Ea are trei părți: numărul, number, strada, street, și orașul, town. Uite adresa lui Tom, un băiat inventat.', s: { obiecte: [...PLIC, ...PARTI], creta: [] } },
  { c: 'B', poza: 'arata', t: 'În engleză, numărul stă înaintea străzii. Citim: twelve Green Street. La noi este invers: strada Verde, numărul doisprezece.', s: { obiecte: cu([...PLIC, ...PARTI], ['a2', 'a3'], { lumina: true }) } },
  { c: 'B', q: { text: '🏠 15 Oak Street. Cum citești adresa?', rostit: 'Pe casă scrie: numărul cincisprezece, Oak Street. Cum citești adresa în engleză?', var: ['fifteen Oak Street', 'Oak Street fifteen', 'fifty Oak Street'], corect: 'fifteen Oak Street', bine: 'Well done! Întâi numărul, fifteen, apoi strada.', rau: 'Numărul stă înaintea străzii, iar cincisprezece este fifteen: fifteen Oak Street.' }, s: { obiecte: [et('adr', '15 Oak Street', 312, 150, '#bbf7d0', 36)] } },
  { c: 'B', poza: 'arata', t: 'Unele străzi se termină cu Street, altele cu Road. Amândouă înseamnă stradă, drum: Green Street, Hill Road.', s: { obiecte: [et('s1', 'Green Street', 200, 130, '#bfdbfe', 30), et('s2', 'Hill Road', 424, 130, '#bfdbfe', 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli adresa cuiva, întrebi: What’s your address? Tom răspunde: My address is twelve Green Street. Sau, mai scurt: I live at twelve Green Street.', s: { obiecte: PLIC, creta: [] } },
  { c: 'B', q: { text: 'What’s your address? înseamnă...', rostit: 'Ce înseamnă What’s your address?', var: ['Care este adresa ta?', 'Unde ești acum?', 'Cum se numește orașul tău?'], corect: 'Care este adresa ta?', bine: 'Very good! address înseamnă adresă.', rau: 'What’s your address? înseamnă Care este adresa ta?' } },
  { c: 'B', poza: 'arata', t: 'Acum regula de siguranță. Adresa ta adevărată o știu familia, prietenii apropiați și școala. Nu o spui oamenilor pe care nu-i cunoști și nu o scrii pe internet: nici în jocuri, nici în mesaje, nici pe bloguri.', s: { obiecte: [ob('lacat', '🔒', '', 200, 140, 110), ob('net', '🌐', 'online: nu!', 424, 140, 100)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm un dialog. Eu sunt Mia, colega ta nouă. Hi! Where do you live? Răspunde ca Tom.', s: { obiecte: [ob('mia', '👧', 'Mia', 200, 140, 100), ob('tom', '👦', 'Tom', 424, 140, 100)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'I live in Sunnytown. I live in a house near the park.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum te întreb adresa: What’s your address?' },
  { c: 'C', poza: 'gandeste', t: 'My address is Green Street twelve.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Doar ordinea: numărul stă înainte. Corect este: My address is twelve Green Street.', s: { obiecte: [et('rau', 'Green Street 12', 312, 100, '#fecaca', 32, { tai: true }), et('bine', '12 Green Street ✔', 312, 210, '#bbf7d0', 32)] } },
  { c: 'B', q: { text: 'Mia: Where do you live? Tom: ...', rostit: 'Mia întreabă: Where do you live? Ce răspunde Tom?', var: ['I live in a house near the park.', 'I’m fine, thank you.', 'My name is Tom.'], corect: 'I live in a house near the park.', bine: 'Well done! Mia a întrebat unde locuiește, iar Tom spune unde.', rau: 'Mia întreabă unde locuiește. Răspunsul potrivit este: I live in a house near the park.' }, s: { obiecte: [ob('mia', '👧', 'Mia', 200, 140, 100), ob('tom', '👦', 'Tom', 424, 140, 100)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană este ordinea, pe care ai văzut-o: în engleză, numărul stă înaintea străzii. twelve Green Street, nu Green Street twelve.', s: { obiecte: [et('bine', '12 Green Street ✔', 312, 100, '#bbf7d0', 32), et('rau', 'Green Street 12', 312, 200, '#fecaca', 32, { tai: true })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Where do you live? înseamnă unde locuiești. Dar Where are you? înseamnă unde ești acum. La a doua, răspunzi, de exemplu: I’m at school.', s: { obiecte: [et('l', 'Where do you live? → I live in Sibiu.', 312, 110, '#bfdbfe', 24), et('a', 'Where are you? → I’m at school.', 312, 210, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Mama te sună: Where are you?', rostit: 'Mama te sună și întreabă: Where are you? Ești la școală. Ce răspunzi?', var: ['I’m at school.', 'I live in Sibiu.', 'My address is twelve Green Street.'], corect: 'I’m at school.', bine: 'Very good! Mama vrea să știe unde ești acum.', rau: 'Where are you? întreabă unde ești acum, nu unde locuiești. Răspunzi: I’m at school.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e la scris. În română, adresă are un singur D și un singur S. În engleză, address are doi de D și doi de S.', s: { obiecte: [et('ro', 'adresă', 200, 130, '#fde68a', 34), et('en', 'aDDreSS', 424, 130, '#bbf7d0', 34)] } },
  { c: 'B', q: { text: 'Cum se scrie corect, în engleză?', var: ['address', 'adress', 'addres'], corect: 'address', bine: 'Yes! Doi de D și doi de S: address.', rau: 'În engleză scriem cu doi de D și doi de S: address.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Tom i-a dat Miei o invitație la ziua lui. Citește-o cu mine: Come to my party! Saturday, at three o’clock. My address: twelve Green Street, Sunnytown.', s: { obiecte: [ob('balon', '🎈', '', 570, 50, 50)], creta: ['Come to my party!', 'Saturday, at 3 o’clock', 'My address:', '12 Green Street, Sunnytown'], cretaY: 80 } },
  { c: 'B', q: { text: 'Pe ce stradă locuiește Tom?', var: ['Green Street', 'Hill Road', 'Oak Street'], corect: 'Green Street', bine: 'Very good! Tom locuiește pe Green Street, la numărul doisprezece.', rau: 'Pe invitație scrie: twelve Green Street.' } },
  { c: 'B', q: { text: 'Mia îi dă invitația mamei. De ce?', var: ['Ca s-o ducă mama la adresa lui Tom.', 'Ca s-o pună mama pe internet.', 'Ca să i-o dea unui străin.'], corect: 'Ca s-o ducă mama la adresa lui Tom.', bine: 'Foarte bine! Părinții știu unde merge copilul și o duc la petrecere.', rau: 'Adresa unui prieten nu se pune pe internet și nu se dă străinilor. Mia o arată mamei, ca s-o ducă la petrecere.' } },
  { c: 'B', poza: 'arata', t: 'Acum scrie și tu un plic, pentru un personaj inventat. Inventează-i numele, numărul casei, strada și orașul. Nu folosi adresa ta adevărată!', s: { obiecte: [ob('plic', '✉️', '', 312, 60, 70)], creta: ['Name: ___', '___ (number) ___ Street', 'Town: ___'], cretaY: 130 } },
  { c: 'C', poza: 'bucuros', t: 'Am inventat un dragon! Name: Spark. Address: nine Castle Road, Dragontown.' },
  { c: 'B', poza: 'bucuros', t: 'Grozav! Numărul este înaintea străzii, iar orașul la sfârșit. Și dragonul tău are o adresă de poveste, nu una adevărată!' },
  { c: 'B', q: { text: 'Un băiat pe care nu-l cunoști îți scrie pe telefon: Where do you live?', rostit: 'Un băiat pe care nu-l cunoști îți scrie pe telefon: Where do you live? Ce faci?', var: ['Nu îi spun și le arăt părinților mesajul.', 'Îi scriu strada și numărul.', 'Îi trimit o poză cu casa mea.'], corect: 'Nu îi spun și le arăt părinților mesajul.', bine: 'Foarte bine! Necunoscuților nu le spui unde locuiești. Părinții te ajută.', rau: 'Unui necunoscut nu-i dai adresa și nici poze cu casa. Nu răspunzi și le arăți părinților mesajul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată ce am învățat despre locuință și adresă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Where do you live?', randuri: ['Where do you live? I live in a flat in Sibiu, near the park.', 'a town · a city · a village', 'What’s your address? I live at twelve Green Street.', 'Numărul stă înaintea străzii. Scriem address cu doi de D și doi de S.', 'Adresa adevărată nu se dă străinilor și nu se scrie online.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Where do you live? Unde locuiești? What’s your address? Care e adresa ta? Numărul stă înaintea străzii: twelve Green Street. Adresa adevărată nu se dă străinilor și nu se scrie online.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Village înseamnă...', 'Ce înseamnă village?', 'sat', ['oraș mare', 'stradă']),
    b('Near înseamnă...', 'Ce înseamnă near?', 'aproape de', ['departe de', 'sub']),
    b('Strada se spune...', 'Cum spui în engleză: strada?', 'street', ['town', 'house']),
    // mediu
    e('🏠 30 Hill Road. Cum citești?', 'Pe casă scrie: numărul treizeci, Hill Road. Cum citești în engleză?', 'thirty Hill Road', ['Hill Road thirty', 'thirteen Hill Road'], 'Numărul stă înainte. Treizeci este thirty, iar treisprezece este thirteen.'),
    e('Cum spui: Locuiesc într-un oraș mare.', 'Cum spui în engleză: Locuiesc într-un oraș mare.', 'I live in a city.', ['I live in a village.', 'I live in a street.']),
    e('Where are you? înseamnă...', 'Ce înseamnă Where are you?', 'Unde ești acum?', ['Unde locuiești?', 'Care e adresa ta?'], 'Where are you? întreabă unde ești acum. Where do you live? întreabă unde locuiești.'),
    // de gândire
    e('Care adresă e scrisă corect, în engleză?', null, 'eight Rose Street', ['Rose Street eight', 'Street Rose eight'], 'În engleză, numărul stă înaintea străzii.'),
    e('Unde NU scrii adresa ta adevărată?', null, 'într-un joc online', ['pe plicul scris cu părinții', 'pe fișa de la școală, cu doamna învățătoare'], 'Adresa adevărată nu se scrie pe internet și nu se dă străinilor.'),
  ];
}
