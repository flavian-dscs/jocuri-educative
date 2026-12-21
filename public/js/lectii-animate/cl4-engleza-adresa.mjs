// Limba modernă 1 (engleză), clasa a IV-a: Unde locuiești? Adresa (Where do you live? I live in Sibiu. I live in a flat.;
// address, street; What’s your address? I live at twelve Green Street.; numărul înaintea străzii; dialogul pentru o invitație;
// siguranța: adresa adevărată nu se dă străinilor și nu se scrie online; toate adresele din lecție sunt inventate). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-adresa', titlu: 'Where do you live? Adresa', icon: '📮', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-adresa'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Mia: Where do you live, Tom? Tom: I live in a house. Mia: What’s your address? Tom: It’s twelve Green Street. Come at three o’clock!', 'What’s your address? I live at twelve Green Street', 'I live at twelve Green Street. Come to my party!', 'Where do you live? I live in a flat in Sibiu', 'My address is twelve Green Street', 'I live in a house with a garden', 'I live at twelve Green Street', 'It’s twelve Green Street', 'What’s your address?', 'I live in a village', 'seventy Rose Street', 'twelve Green Street', 'Park Street twenty', 'twelve Park Street', 'twenty Park Street', 'Where do you live?', 'Where is the park?', 'I like my village', 'I live in a house', 'Rose Street seven', 'seven Rose Street', 'What’s your name?', 'How old are you?', 'I live in a flat', 'I live in Sibiu', 'Green Street', 'Park Street', 'Rose Street', 'Very good', 'Well done', 'a house', 'address', 'street', 'twelve', 'Hello', 'Where', 'live', 'Yes'];
export const CAPITOLE = ['Pornim', 'Unde locuiești?', 'Adresa', 'Dialogul', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// adresa inventată a lui Tom, scrisă pe un plic
const PLIC = [ob('plic', '✉️', '', 312, 80, 90), et('a1', 'Tom Brown', 312, 170, '#fffbea', 26), et('a2', '12 Green Street', 312, 230, '#fffbea', 26), et('a3', 'Sunnytown', 312, 290, '#fffbea', 26)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm să întrebăm unde locuiește cineva și să spunem o adresă, în engleză.', s: { obiecte: [ob('casa', '🏘️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi știu adresa pe de rost! Mama m-a învățat-o.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! E bine s-o știi, ca s-o poți spune unui polițist dacă te rătăcești. Dar azi lucrăm doar cu adrese inventate, ale unor personaje inventate.' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să afli unde locuiește cineva, întrebi: Where do you live? Unde locuiești? Răspunsul poate fi orașul: I live in Sibiu. Sau: I live in a village. Locuiesc într-un sat.', s: { obiecte: [ob('oras', '🏙️', 'a town', 200, 120, 100), ob('sat', '🏡', 'a village', 424, 120, 100)], creta: ['Where do you live?', 'I live in Sibiu.'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Putem spune și în ce fel de locuință stăm: I live in a flat. Sau: I live in a house with a garden.', s: { obiecte: [ob('bloc', '🏢', 'a flat', 200, 120, 100), ob('casa', '🏡', 'a house', 424, 120, 100)], creta: ['I live in a flat.', 'I live in a house with a garden.'], cretaY: 240 } },
  { c: 'B', q: { text: 'Where do you live? înseamnă...', rostit: 'Ce înseamnă Where do you live?', var: ['Unde locuiești?', 'Cum te cheamă?', 'Câți ani ai?'], corect: 'Unde locuiești?', bine: 'Very good! Where înseamnă unde, iar live înseamnă a locui.', rau: 'Where do you live? înseamnă Unde locuiești? Where înseamnă unde.' } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Adresa se spune address. Ea are un număr, o stradă și un oraș. Strada se spune street. Uite adresa lui Tom, un băiat inventat.', s: { obiecte: PLIC, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție la ordine! În engleză, numărul stă înaintea străzii: twelve Green Street. La noi spunem invers: strada Verde, numărul doisprezece.', s: { obiecte: [et('en', '12 Green Street', 312, 100, '#bbf7d0', 32), et('ro', 'Strada Verde nr. 12', 312, 210, '#fde68a', 28)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli adresa cuiva, întrebi: What’s your address? Tom răspunde: My address is twelve Green Street. Sau, mai scurt: I live at twelve Green Street.', s: { obiecte: PLIC, creta: [] } },
  { c: 'B', q: { text: '🏠 7 Rose Street. Cum citești adresa?', rostit: 'Pe casă scrie: numărul șapte, Rose Street. Cum citești adresa în engleză?', var: ['seven Rose Street', 'Rose Street seven', 'seventy Rose Street'], corect: 'seven Rose Street', bine: 'Well done! Întâi numărul, apoi strada: seven Rose Street.', rau: 'În engleză, numărul stă înaintea străzii: seven Rose Street.' }, s: { obiecte: [et('adr', '7 Rose Street', 312, 150, '#bbf7d0', 36)] } },
  { c: 'B', q: { text: 'Cum întrebi care este adresa cuiva?', var: ['What’s your address?', 'What’s your name?', 'How old are you?'], corect: 'What’s your address?', bine: 'Very good! address înseamnă adresă.', rau: 'Pentru adresă întrebăm: What’s your address? Celelalte întreabă numele și vârsta.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Acum ceva foarte important! Adresa ta adevărată o știu familia, prietenii apropiați și școala. Nu o spui oamenilor pe care nu-i cunoști și nu o scrii pe internet: nici în jocuri, nici în mesaje.', s: { obiecte: [ob('lacat', '🔒', '', 200, 140, 110), ob('net', '🌐', 'online: nu!', 424, 140, 100)], creta: [] } },
  { c: 'B', q: { text: 'Într-un joc online, un necunoscut te întreabă: What’s your address?', rostit: 'Într-un joc online, un necunoscut te întreabă: What’s your address? Ce faci?', var: ['Nu îi spun și le povestesc părinților.', 'Îi scriu adresa mea.', 'Îi scriu adresa unui prieten.'], corect: 'Nu îi spun și le povestesc părinților.', bine: 'Foarte bine! Adresa nu se dă necunoscuților și nu se scrie online. Părinții te ajută.', rau: 'Adresa ta sau a prietenilor nu se dă necunoscuților și nu se scrie online. Nu răspunzi și le spui părinților.' } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Tom își invită colega, pe Mia, la ziua lui. Ascultă dialogul. Mia: Where do you live, Tom? Tom: I live in a house. Mia: What’s your address? Tom: It’s twelve Green Street. Come at three o’clock!', s: { obiecte: [ob('tom', '👦', 'Tom', 575, 40, 44)], creta: ['— Where do you live, Tom?', '— I live in a house.', '— What’s your address?', '— It’s 12 Green Street.', '   Come at three o’clock!'], cretaY: 70 } },
  { c: 'B', q: { text: 'Unde locuiește Tom?', var: ['într-o casă', 'într-un apartament'], corect: 'într-o casă', bine: 'Yes! Tom spune: I live in a house.', rau: 'Tom spune: I live in a house. a house este o casă.' } },
  { c: 'B', q: { text: 'La ce număr locuiește Tom, pe Green Street?', var: ['doisprezece', 'douăzeci', 'trei'], corect: 'doisprezece', bine: 'Well done! twelve Green Street: numărul doisprezece.', rau: 'Tom spune: It’s twelve Green Street. twelve înseamnă doisprezece. Trei este ora petrecerii.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum eu sunt Tom: I live at twelve Green Street. Come to my party!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte întrebările, ordinea din adresă și regula de siguranță.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Where do you live?', randuri: ['Where do you live? I live in a flat in Sibiu.', 'What’s your address? I live at twelve Green Street.', 'Numărul stă înaintea străzii: seven Rose Street.', 'Adresa adevărată nu se dă străinilor și nu se scrie online.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Where do you live? Unde locuiești? What’s your address? Care e adresa ta? Street înseamnă stradă. Numărul stă înaintea străzii. Adresa adevărată nu se dă străinilor.' });
  return [
    e('Street înseamnă...', 'Ce înseamnă street?', 'stradă', ['oraș', 'casă']),
    e('Address înseamnă...', 'Ce înseamnă address?', 'adresă', ['oraș', 'nume']),
    e('Cum spui: Locuiesc într-un sat.', 'Cum spui în engleză: Locuiesc într-un sat.', 'I live in a village.', ['I live in a flat.', 'I like my village.']),
    e('🏠 20 Park Street. Cum citești?', 'Pe casă scrie: numărul douăzeci, Park Street. Cum citești în engleză?', 'twenty Park Street', ['Park Street twenty', 'twelve Park Street']),
    e('Cum întrebi unde locuiește cineva?', null, 'Where do you live?', ['What’s your name?', 'Where is the park?']),
    e('Cui poți spune adresa ta adevărată?', null, 'unui polițist, dacă te-ai rătăcit', ['unui necunoscut dintr-un joc online', 'oricui o cere pe internet']),
  ];
}
