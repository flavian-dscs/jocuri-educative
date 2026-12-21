// Muzică și mișcare, clasa a IV-a (varianta Completă): Muzica povestește, pe larg – „Carnavalul animalelor”, de Camille
// Saint-Saëns (paisprezece părți; leul, găinile și cocoșii, broaștele țestoase, elefantul, cangurii, acvariul, cucul,
// păsările, lebăda; a lăsat să fie publicată în timpul vieții doar Lebăda); cum imită instrumentele animalele (înălțime,
// tempo, timbru); mișcarea pe muzică (lebăda grațioasă, elefantul și ursul greoi); baletul, poantele; Piotr Ilici
// Ceaikovski: „Spărgătorul de nuci” (Clara, Țara Dulciurilor, Zâna Bomboanelor și celesta, Valsul florilor, dansurile
// ciocolatei, cafelei și ceaiului) și „Lacul lebedelor”; desenele animate cu muzică; părerea personală, argumentată;
// capcane: instrumentele imită, nu înregistrează; același dans cu caracter diferit; baletul nu e operă; aplicăm:
// „Carnavalul clasei”, cu statui. Varianta De bază: cl4-muzica-muzica-si-miscarea. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-muzica-si-miscarea-complet', baza: 'cl4-muzica-muzica-si-miscarea', titlu: 'Muzica povestește: Carnavalul animalelor și baletul', icon: '🦢', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-muzica-si-miscarea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
const fisa = (emoji, nume, randuri, bg = GALBEN) => [ob('fe', emoji, '', 120, 160, 110), et('fn', nume, 120, 275, bg, 24), ...randuri.map((r, i) => ALBT(`fr${i}`, r, 420, 110 + i * 60, 20))];
const ANIMALE = [ob('a1', '🦁', 'leul', 90, 110, 60), ob('a2', '🐔', 'găinile', 235, 110, 60), ob('a3', '🐢', 'țestoasele', 380, 110, 60), ob('a4', '🐘', 'elefantul', 525, 110, 60), ob('a5', '🦘', 'cangurii', 90, 235, 60), ob('a6', '🐠', 'acvariul', 235, 235, 60), ob('a7', '🐦', 'păsările', 380, 235, 60), ob('a8', '🦢', 'lebăda', 525, 235, 60)];
// Fișa de ascultare pentru o parte
const ascult = (titlu, v) => [et('at', titlu, 312, 50, GALBEN, 24), ...[['Tempo', v[0]], ['Înălțime', v[1]], ['Instrument', v[2]], ['Mișcarea noastră', v[3]]].flatMap(([a, b], i) => [et(`a${i}a`, a, 160, 115 + i * 62, ALBASTRU, 20), et(`a${i}b`, b, 440, 115 + i * 62, b === '?' ? '#fffbea' : VERDE, 20)])];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi muzica ne spune povești fără cuvinte. Ascultăm un carnaval de animale făcute din sunete și o poveste dansată, apoi ne mișcăm și noi pe muzică.', s: { obiecte: ANIMALE } },
  { c: 'C', poza: 'gandeste', t: 'Cum poate muzica să arate un animal, dacă nu-l vedem?' },
  { c: 'B', poza: 'arata', t: 'Prin felul în care sună. Un animal mare și greu primește sunete joase și rare. Unul mic și iute primește sunete înalte și repezi. Iar fiecare instrument are timbrul lui, care se potrivește cu un anumit animal.', s: { obiecte: [et('r1', 'mare, greu → jos, rar', 312, 120, ROZ, 24), et('r2', 'mic, iute → sus, repede', 312, 210, ALBASTRU, 24)] } },
  { c: 'B', q: { text: 'Ce sunete s-ar potrivi unui șoricel care fuge?', var: ['înalte și repezi', 'joase și rare', 'joase și lungi'], corect: 'înalte și repezi', bine: 'Corect! Un animal mic și iute primește sunete înalte și repezi.', rau: 'Un șoricel e mic și fuge repede. I se potrivesc sunete înalte și repezi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Compozitorul francez Camille Saint-Saëns a scris Carnavalul animalelor, o lucrare în paisprezece părți. A scris-o în glumă, pentru o petrecere între prieteni, și a lăsat să fie publicată în timpul vieții lui doar una dintre părți: Lebăda.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Leul deschide carnavalul cu un marș mândru, iar pianele și coardele îi imită răgetul. Găinile și cocoșii ciugulesc în note scurte și repetate. Iar broaștele țestoase dansează o melodie de dans foarte rapidă, dar cântată foarte, foarte lent. Ce glumă!', s: { obiecte: [ob('l', '🦁', 'marș mândru', 120, 150, 80), ob('g', '🐔', 'note scurte', 312, 150, 80), ob('t', '🐢', 'dans rapid, cântat lent', 504, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'Elefantul e cântat de contrabas: un vals greoi și caraghios. Cangurii sar prin note scurte la pian. Acvariul sună sclipitor și unduit, ca apa în lumină. Cucul e imitat de clarinet, cu două sunete, iar păsările, de flaut, cu triluri iuți.', s: { obiecte: [ob('e', '🐘', 'contrabasul', 90, 150, 70), ob('c', '🦘', 'pianul: sărituri', 235, 150, 70), ob('cu', '🐦', 'clarinetul: cu-cu', 380, 150, 70), ob('p', '🕊️', 'flautul: triluri', 525, 150, 70)] } },
  { c: 'B', poza: 'arata', t: 'Lebăda este cântată de violoncel, însoțit de pian. Melodia e lentă, lină și duioasă, ca o lebădă care alunecă pe apă. Este cea mai cunoscută parte a carnavalului.', s: { obiecte: fisa('🦢', 'lebăda', ['violoncelul și pianul', 'lent, lin, duios', 'alunecă pe apă'], ALBASTRU) } },
  { c: 'B', q: { text: 'Ce instrument imită cucul în Carnavalul animalelor?', var: ['clarinetul', 'contrabasul', 'toba'], corect: 'clarinetul', bine: 'Bravo! Clarinetul repetă cele două sunete: cu-cu.', rau: 'Cucul e imitat de clarinet, care repetă două sunete, de sus în jos: cu-cu.' } },
  { c: 'B', poza: 'arata', t: 'Baletul este un spectacol în care povestea se spune numai prin dans și muzică, fără cuvinte. Balerinele dansează adesea pe vârfuri, cu pantofi speciali, numiți poante. Orchestra cântă în fața scenei.', s: { obiecte: [ob('b', '🩰', 'poantele', 200, 160, 100), et('bt', 'balet = dans + muzică, fără cuvinte', 430, 160, GALBEN, 18)] } },
  { c: 'B', poza: 'arata', t: 'Compozitorul rus Piotr Ilici Ceaikovski a scris baletul Spărgătorul de nuci. De Crăciun, fetița Clara primește un spărgător de nuci în formă de soldățel. Noaptea, jucăriile prind viață, iar spărgătorul devine prinț și o duce în Țara Dulciurilor.', s: { obiecte: [ob('s1', '🎄', 'Crăciunul', 120, 150, 80), ob('s2', '💂', 'spărgătorul', 312, 150, 80), ob('s3', '🍬', 'Țara Dulciurilor', 504, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'În Țara Dulciurilor, fiecare dans are numele unei bunătăți: ciocolata, cafeaua, ceaiul. Zâna Bomboanelor dansează pe sunetele celestei, un instrument cu clape care sună ca niște clopoței. Iar Valsul florilor se leagănă pe trei timpi.', s: { obiecte: [ob('z', '🧚', 'Zâna Bomboanelor', 140, 160, 90), et('cl', 'celesta: clopoței', 430, 120, ALBASTRU, 20), et('vf', 'Valsul florilor: 3 timpi', 430, 200, VERDE, 20)] } },
  { c: 'B', poza: 'arata', t: 'Tot Ceaikovski a scris și baletul Lacul lebedelor. Acolo, balerinele mișcă brațele ca pe niște aripi. Iar multe desene animate folosesc muzică clasică: muzica ne arată dacă personajul aleargă, se furișează sau cade.', s: { obiecte: [ob('lb', '🦢', 'Lacul lebedelor', 200, 160, 100), ob('da', '📺', 'desene animate', 424, 160, 90)] } },
  { c: 'B', q: { text: 'Ce instrument cântă muzica Zânei Bomboanelor?', var: ['celesta', 'contrabasul', 'trompeta'], corect: 'celesta', bine: 'Corect! Celesta sună ca niște clopoței fermecați.', rau: 'Muzica Zânei Bomboanelor o cântă celesta, un instrument cu clape cu sunet de clopoței.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Completăm o fișă de ascultare pentru elefant: tempoul, înălțimea, instrumentul și mișcarea noastră. Ascultă și gândește-te.', s: { obiecte: ascult('🐘 Elefantul', ['?', '?', '?', '?']) } },
  { c: 'B', q: { text: 'Muzica elefantului are sunete...', var: ['joase', 'înalte', 'sclipitoare'], corect: 'joase', bine: 'Bravo! Contrabasul cântă jos, potrivit pentru un animal greu.', rau: 'Elefantul e cântat de contrabas, deci sunetele sunt joase.' }, s: { obiecte: ascult('🐘 Elefantul', ['?', 'joase', '?', '?']) } },
  { c: 'B', poza: 'arata', t: 'Fișa completă: un vals greoi și apăsat, sunete joase, contrabasul. Iar noi ne mișcăm cu pași mari și grei, legănându-ne ca un elefant sau ca un urs.', s: { obiecte: ascult('🐘 Elefantul', ['vals greoi', 'joase', 'contrabasul', 'pași mari, grei']) } },
  { c: 'B', poza: 'arata', t: 'Acum fișa lebedei. Tempo lent, sunete line, violoncelul cu pianul. Iar noi plutim: brațele ca niște aripi, pași mici și ușori, pe vârfuri.', s: { obiecte: ascult('🦢 Lebăda', ['lent', 'line, duioase', 'violoncelul', 'brațe ca aripi']) } },
  { c: 'C', poza: 'bucuros', t: 'Am fost elefant, apoi lebădă. Ce diferență! Unul face bum, bum, celălalt plutește.' },
  { c: 'B', q: { text: 'Ce mișcare se potrivește cu muzica cangurilor, cu sărituri la pian?', var: ['sărituri mici și ușoare', 'pași grei și rari', 'stăm nemișcați'], corect: 'sărituri mici și ușoare', bine: 'Corect! Muzica sare, sărim și noi.', rau: 'Pianul face salturi scurte, ca un cangur. Mișcarea potrivită: sărituri mici și ușoare.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: în Carnavalul animalelor nu se aud animale adevărate, înregistrate. Instrumentele le imită, prin înălțime, tempo și timbru.' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: același fel de dans poate avea caractere diferite. Valsul florilor e grațios, iar valsul elefantului e greoi. Amândouă sunt valsuri, pe trei timpi!', s: { obiecte: [ob('f', '🌸', 'vals grațios', 200, 160, 90), ob('e', '🐘', 'vals greoi', 424, 160, 90)] } },
  { c: 'C', poza: 'gandeste', t: 'Baletul e ca opera, doar că dansează?' },
  { c: 'B', poza: 'bucuros', t: 'Aceasta e a treia capcană. La operă, personajele cântă cu vocea. La balet, nimeni nu vorbește și nu cântă: povestea o spun dansatorii, iar muzica o cântă orchestra.' },
  { c: 'B', q: { text: 'Prin ce se deosebește baletul de operă?', var: ['la balet nu se cântă cu vocea', 'la balet nu este muzică', 'la operă nu este orchestră'], corect: 'la balet nu se cântă cu vocea', bine: 'Bravo! La balet, povestea o spun dansul și orchestra.', rau: 'Și baletul, și opera au orchestră. Doar că la balet nimeni nu cântă cu vocea: povestea se dansează.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să nu încurcăm compozitorii. Camille Saint-Saëns a scris Carnavalul animalelor. Piotr Ilici Ceaikovski a scris Spărgătorul de nuci și Lacul lebedelor.', s: { obiecte: [et('c1', 'Saint-Saëns: Carnavalul animalelor', 312, 120, GALBEN, 22), et('c2', 'Ceaikovski: Spărgătorul de nuci, Lacul lebedelor', 312, 210, ALBASTRU, 20)] } },
  { c: 'B', poza: 'arata', t: 'Și o ultimă idee: despre ce simți când asculți nu există răspuns greșit. Dar spune și de ce: Mi-a plăcut lebăda pentru că melodia e lină și m-a liniștit. Așa, părerea ta se sprijină pe ce ai auzit.', s: { obiecte: [ob('p', '💬', 'Mi-a plăcut... pentru că...', 312, 160, 100)] } },
  { c: 'B', q: { text: 'Lacul lebedelor este un balet de...', var: ['Ceaikovski', 'Saint-Saëns', 'Ivanovici'], corect: 'Ceaikovski', bine: 'Corect! Ceaikovski a scris Lacul lebedelor și Spărgătorul de nuci.', rau: 'Saint-Saëns a scris o lebădă în Carnavalul animalelor, dar baletul Lacul lebedelor este al lui Ceaikovski.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem Carnavalul clasei! Ne împărțim în grupe: leii, elefanții, cangurii și lebedele. Când se aude muzica grupei tale, intri în scenă cu mișcările animalului.', s: { obiecte: [ob('g1', '🦁', 'leii', 90, 150, 70), ob('g2', '🐘', 'elefanții', 235, 150, 70), ob('g3', '🦘', 'cangurii', 380, 150, 70), ob('g4', '🦢', 'lebedele', 525, 150, 70)] } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de la jocul statuilor: când muzica se oprește, încremenești în poza animalului tău. Leul mândru, elefantul cu trompa ridicată, cangurul gata de salt, lebăda cu aripile deschise.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am încremenit ca o lebădă, pe un picior. Dar m-am clătinat puțin!' },
  { c: 'B', q: { text: 'În Carnavalul clasei, când intră grupa ta?', var: ['când se aude muzica animalului tău', 'oricând vrei', 'numai la sfârșit'], corect: 'când se aude muzica animalului tău', bine: 'Corect! Ascultăm muzica și o recunoaștem după tempo, înălțime și instrument.', rau: 'Fiecare grupă intră când recunoaște muzica animalului ei.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum povestește muzica.', s: { obiecte: [], card: { titlu: '⭐ Muzica povestește', randuri: ['Carnavalul animalelor, de Camille Saint-Saëns: paisprezece părți.', 'Elefantul: contrabasul, greoi. Lebăda: violoncelul, lin. Cucul: clarinetul.', 'Baletul spune povestea prin dans și muzică, fără cuvinte.', 'Ceaikovski: Spărgătorul de nuci și Lacul lebedelor.', 'Părerea mea: ce simt și de ce, după ce am auzit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Carnavalul animalelor e de Saint-Saëns. Spărgătorul de nuci și Lacul lebedelor sunt de Ceaikovski. Baletul spune povestea prin dans, fără cuvinte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte părți are Carnavalul animalelor?', null, 'paisprezece', ['trei', 'o sută']),
    e('Lebăda e cântată de...', null, 'violoncel și pian', ['trompetă și tobă', 'contrabas și clarinet']),
    e('Elefantul dansează...', null, 'un vals greoi', ['o samba rapidă', 'o horă']),
    e('Păsările sunt imitate de...', null, 'flaut', ['contrabas', 'tubă']),
    e('La balet, povestea o spun...', null, 'dansatorii, pe muzica orchestrei', ['cântăreții, cu vocea', 'un povestitor']),
    e('În Spărgătorul de nuci, Clara ajunge în...', null, 'Țara Dulciurilor', ['Țara Gheții', 'Carnavalul animalelor']),
    e('Celesta sună ca...', null, 'niște clopoței', ['o tobă mare', 'un contrabas']),
    e('Valsul florilor este pe...', null, 'trei timpi', ['doi timpi', 'patru timpi']),
    e('Când spui părerea despre o muzică, e bine să spui și...', null, 'de ce, după ce ai auzit', ['cine a cântat mai tare', 'nimic altceva']),
  ];
}
