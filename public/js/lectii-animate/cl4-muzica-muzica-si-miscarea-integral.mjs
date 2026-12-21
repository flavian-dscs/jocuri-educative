// Muzică și mișcare, clasa a IV-a (varianta Integrală): Muzica povestește: Carnavalul animalelor și baletul — toată lecția
// de la școală, spusă concis. Ce știm deja: înălțimea, tempoul, timbrul și nuanțele, cu care muzica arată caractere.
// „Carnavalul animalelor”, de compozitorul francez Camille Saint-Saëns (paisprezece părți, scris în glumă; a lăsat să fie
// publicată în timpul vieții doar Lebăda): leul, găinile și cocoșii, broaștele țestoase, elefantul (contrabasul), cangurii,
// acvariul, cucul (clarinetul), păsările (flautul), lebăda (violoncelul și pianul). Ne mișcăm pe muzică: grația lebedei,
// pașii greoi ai ursului și ai elefantului; fișa de ascultare. Baletul (poveste prin dans și muzică, fără cuvinte;
// poantele; coregraful; orchestra); Piotr Ilici Ceaikovski: „Spărgătorul de nuci” (Clara, Țara Dulciurilor, Zâna
// Bomboanelor și celesta, Valsul florilor) și „Lacul lebedelor”. Desenele animate cu muzică; cum ne purtăm la spectacol;
// părerea personală, argumentată. Capcane. Aplicăm: „Carnavalul clasei”, cu statui.
// Varianta De bază: cl4-muzica-muzica-si-miscarea. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-muzica-si-miscarea-integral', baza: 'cl4-muzica-muzica-si-miscarea', titlu: 'Muzica povestește: Carnavalul animalelor și baletul', icon: '🦢', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-muzica-si-miscarea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Carnavalul animalelor', 'Ne mișcăm pe muzică', 'Baletul', 'Spărgătorul de nuci', 'Spectacole și desene animate', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
const fisa = (emoji, nume, randuri, bg = GALBEN) => [ob('fe', emoji, '', 120, 160, 110), et('fn', nume, 120, 275, bg, 24), ...randuri.map((r, i) => ALBT(`fr${i}`, r, 420, 110 + i * 60, 20))];
const ANIMALE = [ob('a1', '🦁', 'leul', 90, 110, 60), ob('a2', '🐔', 'găinile', 235, 110, 60), ob('a3', '🐢', 'țestoasele', 380, 110, 60), ob('a4', '🐘', 'elefantul', 525, 110, 60), ob('a5', '🦘', 'cangurii', 90, 235, 60), ob('a6', '🐠', 'acvariul', 235, 235, 60), ob('a7', '🐦', 'păsările', 380, 235, 60), ob('a8', '🦢', 'lebăda', 525, 235, 60)];
const REGULA = [et('r1', 'mare, greu → jos, rar', 312, 120, ROZ, 24), et('r2', 'mic, iute → sus, repede', 312, 210, ALBASTRU, 24)];
// Fișa de ascultare pentru o parte
const ascult = (titlu, v) => [et('at', titlu, 312, 50, GALBEN, 24), ...[['Tempo', v[0]], ['Înălțime', v[1]], ['Instrument', v[2]], ['Mișcarea noastră', v[3]]].flatMap(([a, b], i) => [et(`a${i}a`, a, 160, 115 + i * 62, ALBASTRU, 20), et(`a${i}b`, b, 440, 115 + i * 62, b === '?' ? '#fffbea' : VERDE, 20)])];
const URS_LEBADA = [ob('u', '🐻', 'ursul: pași grei, legănați', 180, 150, 100), ob('l', '🦢', 'lebăda: lin, ca pe apă', 444, 150, 100)];
const BALET = [ob('b', '🩰', 'poantele', 160, 150, 100), et('b1', 'povestea: prin dans și muzică', 430, 100, GALBEN, 18), et('b2', 'balerini și balerine', 430, 160, '#fffbea', 18), et('b3', 'coregraful: inventează pașii', 430, 220, '#fffbea', 18), et('b4', 'orchestra: în fața scenei', 430, 280, '#fffbea', 18)];
const SPARGATOR = [ob('s1', '🎄', 'Crăciunul', 120, 150, 80), ob('s2', '💂', 'spărgătorul', 312, 150, 80), ob('s3', '🍬', 'Țara Dulciurilor', 504, 150, 80)];
const DULCIURI = [ob('z', '🧚', 'Zâna Bomboanelor', 140, 160, 90), et('cl', 'celesta: clopoței', 430, 90, ALBASTRU, 20), et('cd', 'ciocolata, cafeaua, ceaiul', 430, 160, '#fffbea', 20), et('vf', 'Valsul florilor: 3 timpi', 430, 230, VERDE, 20)];
const COMPOZITORI = [et('c1', 'Saint-Saëns: Carnavalul animalelor', 312, 120, GALBEN, 22), et('c2', 'Ceaikovski: Spărgătorul de nuci, Lacul lebedelor', 312, 210, ALBASTRU, 20)];
const SALA = [ob('s1', '🤫', 'ascultăm în liniște', 120, 150, 80), ob('s2', '📵', 'telefonul oprit', 312, 150, 80), ob('s3', '👏', 'aplaudăm la sfârșit', 504, 150, 80)];
const DESENE = [ob('d', '📺', 'desene animate', 130, 150, 90), et('d1', 'aleargă: muzică repede', 420, 90, '#fffbea', 20), et('d2', 'se furișează: încet, pe vârfuri', 420, 160, '#fffbea', 20), et('d3', 'cade: sunetele coboară', 420, 230, '#fffbea', 20)];
const GRUPE = [ob('g1', '🦁', 'leii', 90, 150, 70), ob('g2', '🐘', 'elefanții', 235, 150, 70), ob('g3', '🦘', 'cangurii', 380, 150, 70), ob('g4', '🦢', 'lebedele', 525, 150, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi parcurgem toată lecția despre muzica ce spune povești: un carnaval de animale făcute din sunete, baletul, spectacolele și desenele animate. Și ne mișcăm și noi pe muzică.', s: { obiecte: ANIMALE } },
  { c: 'C', poza: 'gandeste', t: 'Cum poate muzica să arate un animal, dacă nu-l vedem?' },
  { c: 'B', poza: 'arata', t: 'Prin felul în care sună. Ca să înțelegem cum, ne amintim ce știm despre sunete.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunetele pot fi înalte sau joase, tempoul poate fi lent sau rapid, nuanța încetă sau tare, iar fiecare instrument are timbrul lui. Cu ele, muzica arată caractere: un animal mare și greu primește sunete joase și rare, unul mic și iute, sunete înalte și repezi.', s: { obiecte: REGULA } },
  { c: 'B', q: { text: 'Ce sunete s-ar potrivi unui șoricel care fuge?', var: ['înalte și repezi', 'joase și rare', 'joase și lungi'], corect: 'înalte și repezi', bine: 'Corect! Un animal mic și iute primește sunete înalte și repezi.', rau: 'Un șoricel e mic și fuge repede. I se potrivesc sunete înalte și repezi.' } },
  { c: 'B', q: { text: 'Ce sunete s-ar potrivi unui urs care merge greoi?', var: ['joase și rare', 'înalte și repezi', 'înalte și scurte'], corect: 'joase și rare', bine: 'Bravo! Un animal mare și greu primește sunete joase și rare.', rau: 'Ursul e mare și merge încet. I se potrivesc sunete joase și rare.' }, s: { obiecte: REGULA } },

  // Carnavalul animalelor
  { cap: 2, c: 'B', poza: 'arata', t: 'Compozitorul francez Camille Saint-Saëns a scris Carnavalul animalelor, o lucrare în paisprezece părți. A scris-o în glumă, pentru o petrecere între prieteni, și a lăsat să fie publicată în timpul vieții lui doar una dintre părți: Lebăda.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Leul deschide carnavalul cu un marș mândru, iar pianele și coardele îi imită răgetul. Găinile și cocoșii ciugulesc în note scurte și repetate.', s: { obiecte: [ob('l', '🦁', 'marș mândru', 180, 150, 90), ob('g', '🐔', 'note scurte, repetate', 444, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Broaștele țestoase dansează o melodie de dans foarte rapidă, dar cântată foarte, foarte lent. Ce glumă! Elefantul e cântat de contrabas: un vals greoi și caraghios.', s: { obiecte: [ob('t', '🐢', 'dans rapid, cântat lent', 180, 150, 90), ob('e', '🐘', 'contrabasul: vals greoi', 444, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Cangurii sar prin note scurte la pian. Acvariul sună sclipitor și unduit, ca apa în lumină. Cucul e imitat de clarinet, cu două sunete, iar păsările, de flaut, cu triluri iuți.', s: { obiecte: [ob('c', '🦘', 'pianul: sărituri', 90, 150, 70), ob('a', '🐠', 'acvariul: sclipitor', 235, 150, 70), ob('cu', '🐦', 'clarinetul: cu-cu', 380, 150, 70), ob('p', '🕊️', 'flautul: triluri', 525, 150, 70)] } },
  { c: 'B', q: { text: 'Ce instrument imită cucul în Carnavalul animalelor?', var: ['clarinetul', 'contrabasul', 'toba'], corect: 'clarinetul', bine: 'Bravo! Clarinetul repetă cele două sunete: cu-cu.', rau: 'Cucul e imitat de clarinet, care repetă două sunete, de sus în jos: cu-cu.' } },
  { c: 'B', poza: 'arata', t: 'Lebăda este cântată de violoncel, însoțit de pian. Melodia e lentă, lină și duioasă, ca o lebădă care alunecă pe apă. Este cea mai cunoscută parte a carnavalului.', s: { obiecte: fisa('🦢', 'lebăda', ['violoncelul și pianul', 'lent, lin, duios', 'alunecă pe apă'], ALBASTRU) } },
  { c: 'B', q: { text: 'Ce instrument cântă elefantul?', var: ['contrabasul', 'flautul', 'clarinetul'], corect: 'contrabasul', bine: 'Corect! Contrabasul sună jos, potrivit pentru un animal mare.', rau: 'Flautul și clarinetul sună mai sus. Elefantul greu e cântat de contrabas, care sună jos.' } },
  { c: 'B', q: { text: 'Cine a compus Carnavalul animalelor?', var: ['Camille Saint-Saëns', 'Piotr Ilici Ceaikovski', 'Iosif Ivanovici'], corect: 'Camille Saint-Saëns', bine: 'Bravo! Un compozitor francez, care a scris lucrarea în glumă.', rau: 'Carnavalul animalelor este al compozitorului francez Camille Saint-Saëns.' } },

  // Ne mișcăm pe muzică
  { cap: 3, c: 'B', poza: 'arata', t: 'Muzica ne pune în mișcare. Pe muzica lebedei plutim: brațele ca niște aripi, pași mici și ușori, pe vârfuri. Pe o muzică joasă și grea, mergem ca ursul: pași mari, apăsați, legănându-ne de pe un picior pe altul.', s: { obiecte: URS_LEBADA } },
  { c: 'C', poza: 'bucuros', t: 'Am fost urs, apoi lebădă. Ce diferență! Unul face bum, bum, celălalt plutește.' },
  { c: 'B', poza: 'arata', t: 'Ca să alegem mișcarea, completăm o fișă de ascultare: tempoul, înălțimea, instrumentul și mișcarea noastră. Iată elefantul.', s: { obiecte: ascult('🐘 Elefantul', ['?', '?', '?', '?']) } },
  { c: 'B', q: { text: 'Muzica elefantului are sunete...', var: ['joase', 'înalte', 'sclipitoare'], corect: 'joase', bine: 'Bravo! Contrabasul cântă jos, potrivit pentru un animal greu.', rau: 'Elefantul e cântat de contrabas, deci sunetele sunt joase.' }, s: { obiecte: ascult('🐘 Elefantul', ['?', 'joase', '?', '?']) } },
  { c: 'B', poza: 'arata', t: 'Fișa completă: un vals greoi și apăsat, sunete joase, contrabasul. Iar noi pășim mare și greu, ca un elefant sau ca un urs.', s: { obiecte: ascult('🐘 Elefantul', ['vals greoi', 'joase', 'contrabasul', 'pași mari, grei']) } },
  { c: 'B', poza: 'arata', t: 'Fișa lebedei: tempo lent, sunete line, violoncelul cu pianul. Iar mișcarea noastră e grațioasă: brațe ca aripi, pași mici.', s: { obiecte: ascult('🦢 Lebăda', ['lent', 'line, duioase', 'violoncelul', 'brațe ca aripi']) } },
  { c: 'B', q: { text: 'Ce mișcare se potrivește cu muzica cangurilor, cu sărituri la pian?', var: ['sărituri mici și ușoare', 'pași grei și rari', 'stăm nemișcați'], corect: 'sărituri mici și ușoare', bine: 'Corect! Muzica sare, sărim și noi.', rau: 'Pianul face salturi scurte, ca un cangur. Mișcarea potrivită: sărituri mici și ușoare.' } },

  // Baletul
  { cap: 4, c: 'B', poza: 'arata', t: 'Baletul este un spectacol în care povestea se spune numai prin dans și muzică, fără cuvinte. Dansatorii se numesc balerini și balerine. Balerinele dansează adesea pe vârfuri, cu pantofi speciali, numiți poante.', s: { obiecte: BALET } },
  { c: 'B', poza: 'arata', t: 'Pașii de dans îi inventează coregraful. Muzica o cântă orchestra, așezată în fața scenei, mai jos decât ea.', s: { obiecte: BALET } },
  { c: 'B', q: { text: 'Cum se numesc pantofii cu care balerinele dansează pe vârfuri?', var: ['poante', 'sandale', 'patine'], corect: 'poante', bine: 'Corect! Poantele le ajută să stea pe vârfuri.', rau: 'Pantofii speciali ai balerinelor, pentru dansul pe vârfuri, se numesc poante.' } },
  { c: 'B', q: { text: 'Cine inventează pașii de dans dintr-un balet?', var: ['coregraful', 'dirijorul', 'spectatorul'], corect: 'coregraful', bine: 'Bravo! Coregraful creează dansul, dirijorul conduce orchestra.', rau: 'Dirijorul conduce orchestra. Pașii de dans îi inventează coregraful.' } },

  // Spărgătorul de nuci
  { cap: 5, c: 'B', poza: 'arata', t: 'Compozitorul rus Piotr Ilici Ceaikovski a scris baletul Spărgătorul de nuci. De Crăciun, fetița Clara primește un spărgător de nuci în formă de soldățel. Noaptea, jucăriile prind viață, iar spărgătorul devine prinț și o duce în Țara Dulciurilor.', s: { obiecte: SPARGATOR } },
  { c: 'B', poza: 'arata', t: 'În Țara Dulciurilor, dansurile au nume de bunătăți: ciocolata, cafeaua, ceaiul. Zâna Bomboanelor dansează pe sunetele celestei, un instrument cu clape care sună ca niște clopoței. Iar Valsul florilor se leagănă pe trei timpi.', s: { obiecte: DULCIURI } },
  { c: 'B', q: { text: 'Ce instrument cântă muzica Zânei Bomboanelor?', var: ['celesta', 'contrabasul', 'trompeta'], corect: 'celesta', bine: 'Corect! Celesta sună ca niște clopoței fermecați.', rau: 'Muzica Zânei Bomboanelor o cântă celesta, un instrument cu clape cu sunet de clopoței.' }, s: { obiecte: DULCIURI } },
  { c: 'B', poza: 'arata', t: 'Tot Ceaikovski a scris și baletul Lacul lebedelor, despre o prințesă prefăcută în lebădă printr-o vrajă. Acolo, balerinele mișcă brațele ca pe niște aripi.', s: { obiecte: [ob('lb', '🦢', 'Lacul lebedelor', 200, 160, 100), et('lt', 'o prințesă prefăcută în lebădă', 430, 160, ALBASTRU, 18)] } },
  { c: 'B', q: { text: 'Unde ajunge Clara în Spărgătorul de nuci?', var: ['în Țara Dulciurilor', 'în Țara Gheții', 'la carnavalul animalelor'], corect: 'în Țara Dulciurilor', bine: 'Bravo! Acolo o întâmpină Zâna Bomboanelor.', rau: 'Spărgătorul devenit prinț o duce pe Clara în Țara Dulciurilor.' } },

  // Spectacole și desene animate
  { cap: 6, c: 'B', poza: 'arata', t: 'Multe desene animate folosesc muzica clasică. Ea ne arată ce face personajul: muzica repede când aleargă, sunete încete, pe vârfuri, când se furișează, sunete care coboară când cade.', s: { obiecte: DESENE } },
  { c: 'B', q: { text: 'În desenul animat, un personaj se furișează. Ce muzică se potrivește?', var: ['sunete încete, ca pe vârfuri', 'tobe puternice', 'un marș tare'], corect: 'sunete încete, ca pe vârfuri', bine: 'Corect! Muzica se furișează odată cu personajul.', rau: 'Tobele și marșul tare l-ar trăda. Se potrivesc sunete încete, ca pașii pe vârfuri.' } },
  { c: 'B', poza: 'arata', t: 'La un spectacol de muzică sau de balet ascultăm în liniște, cu telefonul oprit, și nu vorbim. Aplaudăm la sfârșit, ca mulțumire pentru artiști.', s: { obiecte: SALA } },
  { c: 'B', poza: 'arata', t: 'După spectacol, spunem ce am simțit. Nu există răspuns greșit, dar spunem și de ce: mi-a plăcut lebăda pentru că melodia e lină și m-a liniștit. Așa, părerea ta se sprijină pe ce ai auzit.', s: { obiecte: [ob('p', '💬', 'Mi-a plăcut... pentru că...', 312, 160, 100)] } },
  { c: 'B', q: { text: 'Când spui părerea despre o muzică, e bine să spui și...', var: ['de ce, după ce ai auzit', 'cine a cântat mai tare', 'nimic altceva'], corect: 'de ce, după ce ai auzit', bine: 'Bravo! O părere spusă cu un motiv e o părere bună.', rau: 'Părerea ta contează, dar spune și de ce: ce ai auzit în muzică.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: în Carnavalul animalelor nu se aud animale adevărate, înregistrate. Instrumentele le imită, prin înălțime, tempo și timbru.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'A doua: același fel de dans poate avea caractere diferite. Valsul florilor e grațios, iar valsul elefantului e greoi, deși amândouă sunt valsuri, pe trei timpi.', s: { obiecte: [ob('f', '🌸', 'vals grațios', 200, 160, 90), ob('e', '🐘', 'vals greoi', 424, 160, 90)] } },
  { c: 'C', poza: 'gandeste', t: 'Baletul e ca opera, doar că dansează?' },
  { c: 'B', poza: 'bucuros', t: 'Aceasta e a treia capcană. La operă, personajele cântă cu vocea. La balet, nimeni nu vorbește și nu cântă: povestea o spun dansatorii, iar muzica o cântă orchestra. A patra: nu încurcăm compozitorii.', s: { obiecte: COMPOZITORI } },
  { c: 'B', q: { text: 'Prin ce se deosebește baletul de operă?', var: ['la balet nu se cântă cu vocea', 'la balet nu este muzică', 'la operă nu este orchestră'], corect: 'la balet nu se cântă cu vocea', bine: 'Bravo! La balet, povestea o spun dansul și orchestra.', rau: 'Și baletul, și opera au orchestră. Doar că la balet nimeni nu cântă cu vocea: povestea se dansează.' } },
  { c: 'B', q: { text: 'Lacul lebedelor este un balet de...', var: ['Ceaikovski', 'Saint-Saëns', 'Ivanovici'], corect: 'Ceaikovski', bine: 'Corect! Ceaikovski a scris Lacul lebedelor și Spărgătorul de nuci.', rau: 'Saint-Saëns a scris o lebădă în Carnavalul animalelor, dar baletul Lacul lebedelor este al lui Ceaikovski.' }, s: { obiecte: COMPOZITORI } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Facem Carnavalul clasei! Ne împărțim în grupe: leii, elefanții, cangurii și lebedele. Când se aude muzica grupei tale, intri în scenă cu mișcările animalului.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de la jocul statuilor: când muzica se oprește, încremenești în poza animalului tău. Leul mândru, elefantul cu trompa ridicată, cangurul gata de salt, lebăda cu aripile deschise.', s: { obiecte: GRUPE } },
  { c: 'C', poza: 'bucuros', t: 'Eu am încremenit ca o lebădă, pe un picior. Dar m-am clătinat puțin!' },
  { c: 'B', q: { text: 'În Carnavalul clasei, când intră grupa ta?', var: ['când se aude muzica animalului tău', 'oricând vrei', 'numai la sfârșit'], corect: 'când se aude muzica animalului tău', bine: 'Corect! Ascultăm muzica și o recunoaștem după tempo, înălțime și instrument.', rau: 'Fiecare grupă intră când recunoaște muzica animalului ei.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Carnavalul animalelor, de Camille Saint-Saëns: paisprezece părți.', 'Elefantul: contrabasul, greoi. Lebăda: violoncelul, lin. Cucul: clarinetul.', 'Ne mișcăm după muzică: lebăda grațioasă, ursul greoi.', 'Baletul spune povestea prin dans și muzică, fără cuvinte.', 'Ceaikovski: Spărgătorul de nuci și Lacul lebedelor.', 'La spectacol ascultăm în liniște și aplaudăm la sfârșit.', 'Părerea mea: ce simt și de ce, după ce am auzit.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['balet: poveste spusă prin dans și muzică', 'poante: pantofii pentru dansul pe vârfuri', 'coregraf: cel care inventează pașii de dans', 'celesta: instrument cu clape, cu sunet de clopoței', 'compozitor: cel care scrie muzica'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Muzica poate povesti: animalele mari și grele primesc sunete joase și rare, cele mici și iuți, sunete înalte și repezi.',
    '„Carnavalul animalelor”, de compozitorul francez Camille Saint-Saëns, are paisprezece părți.',
    'Elefantul e cântat de contrabas (un vals greoi), lebăda de violoncel cu pian (lin, duios), cucul de clarinet, păsările de flaut.',
    'Ne mișcăm după muzică: grațios, ca lebăda; greoi, cu pași mari, ca ursul sau elefantul.',
    'Baletul spune o poveste prin dans și muzică, fără cuvinte. Balerinele dansează pe vârfuri, cu poante.',
    'Piotr Ilici Ceaikovski a scris baletele „Spărgătorul de nuci” (Clara, Țara Dulciurilor, Zâna Bomboanelor cu celesta) și „Lacul lebedelor”.',
    'La spectacol ascultăm în liniște. Părerea despre muzică o spunem cu un motiv: „Mi-a plăcut... pentru că...”.',
  ],
  cuvinte: [
    { cuvant: 'balet', sens: 'spectacol în care povestea se spune prin dans și muzică' },
    { cuvant: 'poante', sens: 'pantofii balerinelor pentru dansul pe vârfuri' },
    { cuvant: 'coregraf', sens: 'cel care inventează pașii de dans' },
    { cuvant: 'celestă', sens: 'instrument cu clape, cu sunet de clopoței' },
    { cuvant: 'compozitor', sens: 'cel care scrie muzica' },
  ],
  intrebari: [
    { q: 'Cine a compus „Carnavalul animalelor”?', r: 'Compozitorul francez Camille Saint-Saëns.' },
    { q: 'Ce instrument cântă lebăda din „Carnavalul animalelor”?', r: 'Violoncelul, însoțit de pian.' },
    { q: 'Prin ce se deosebește baletul de operă?', r: 'La balet nu se cântă cu vocea: povestea o spun dansatorii, pe muzica orchestrei.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Carnavalul animalelor e de Saint-Saëns. Spărgătorul de nuci și Lacul lebedelor sunt de Ceaikovski. Baletul spune povestea prin dans, fără cuvinte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Un animal mare și greu primește în muzică sunete...', null, 'joase și rare', ['înalte și repezi', 'sclipitoare'], 'Mare și greu: jos și rar. Mic și iute: sus și repede.'),
    e('Lebăda e cântată de...', null, 'violoncel și pian', ['trompetă și tobă', 'contrabas și clarinet']),
    e('Elefantul dansează...', null, 'un vals greoi', ['o samba rapidă', 'o horă']),
    e('Pantofii balerinelor pentru dansul pe vârfuri se numesc...', null, 'poante', ['sandale', 'ghete']),
    // mediu
    e('Câte părți are Carnavalul animalelor?', null, 'paisprezece', ['trei', 'o sută']),
    e('Păsările sunt imitate de...', null, 'flaut', ['contrabas', 'tubă']),
    e('La balet, povestea o spun...', null, 'dansatorii, pe muzica orchestrei', ['cântăreții, cu vocea', 'un povestitor']),
    e('În Spărgătorul de nuci, Clara ajunge în...', null, 'Țara Dulciurilor', ['Țara Gheții', 'Carnavalul animalelor']),
    e('Celesta sună ca...', null, 'niște clopoței', ['o tobă mare', 'un contrabas']),
    // de gândire
    e('Pe muzica lebedei ne mișcăm...', null, 'lin, cu brațele ca aripile', ['greoi, cu pași apăsați', 'cu sărituri mari'], 'Muzica lebedei e lentă și lină, deci și mișcarea e grațioasă.'),
    e('Cine inventează pașii de dans dintr-un balet?', null, 'coregraful', ['dirijorul', 'compozitorul'], 'Compozitorul scrie muzica, dirijorul conduce orchestra, coregraful creează dansul.'),
    e('Valsul florilor este pe...', null, 'trei timpi', ['doi timpi', 'patru timpi']),
    e('În Carnavalul animalelor, animalele se aud...', null, 'imitate de instrumente', ['înregistrate de-adevăratelea', 'imitate de cântăreți'], 'Nu sunt animale adevărate: instrumentele le imită.'),
    e('Când spui părerea despre o muzică, e bine să spui și...', null, 'de ce, după ce ai auzit', ['cine a cântat mai tare', 'nimic altceva']),
  ];
}
