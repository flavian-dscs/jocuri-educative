// Limba și literatura română, clasa a IV-a (varianta Completă): textul și viața mea, pe larg – termenii (experiența
// proprie, a asocia, elementul din text); ce putem asocia (întâmplare, sentiment, felul de a fi al personajului, loc,
// obiect); legătura în trei pași („În text…”, „Asta îmi amintește de…”, „De aceea înțeleg…”); tabelul asemănărilor și
// deosebirilor; legătura de adâncime și legătura de suprafață; capcane: povestea mea acoperă textul, personajul
// simte exact ca mine, legătura fără element din text; alegem noi ce povestim și vorbim cu un adult de încredere;
// aplicăm pe un text nou; legătura cu alt text și cu lumea. Varianta De bază: cl4-textul-si-viata-mea.
// Texte originale: „Compunerea lui Petru” și „Cireșul Anei”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-textul-si-viata-mea-complet', baza: 'cl4-textul-si-viata-mea', titlu: 'Textul și viața mea: legături cu experiențele proprii', icon: '🔗', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-textul-si-viata-mea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TERMENI = coloanaCuv([
  ['m1', 'experiența proprie: ce am trăit chiar eu'],
  ['m2', 'a asocia: a lega în gând două lucruri'],
  ['m3', 'elementul din text: de unde pornește legătura'],
], 100, { m: 21, bg: '#e0f2fe' }, 90);
const PETRU = [
  { k: 'titlu', w: 'Compunerea lui Petru', x: 312, y: 32, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['p0', 'Doamna învățătoare l-a chemat pe Petru să-și citească compunerea.'],
    ['p1', 'Foaia îi tremura în mâini, iar vocea i se pierdea pe la jumătate.'],
    ['p2', 'Din a doua bancă, Sorina i-a făcut semn cu degetul mare în sus.'],
    ['p3', 'Petru a respirat adânc și a citit mai departe, tot mai tare.'],
    ['p4', 'La sfârșit, colegii l-au aplaudat, iar el s-a mirat:'],
    ['p5', 'frica dispăruse pe drum, ca o umbră la amiază.'],
  ], 82, { m: 16 }, 54),
];
const lumina = (chei) => cu(PETRU, chei, { lumina: true, bg: '#fde68a' });
const ELEMENTE = [
  { k: 'el1', e: '🎬', l: 'o întâmplare', x: 80, y: 120, m: 60 },
  { k: 'el2', e: '💛', l: 'un sentiment', x: 196, y: 120, m: 60 },
  { k: 'el3', e: '🧑', l: 'felul de a fi', x: 312, y: 120, m: 60 },
  { k: 'el4', e: '🏫', l: 'un loc', x: 428, y: 120, m: 60 },
  { k: 'el5', e: '📄', l: 'un obiect', x: 544, y: 120, m: 60 },
  { k: 'eltxt', w: 'Ce element din text îmi amintește de ceva trăit?', box: true, bg: '#fde68a', m: 20, x: 312, y: 290 },
];
const pasi3 = (a, b, c) => [
  { k: 't1', w: a, l: 'elementul din text', box: true, bg: '#bfdbfe', m: 18, x: 312, y: 70 },
  { k: 't2', w: b, l: 'amintirea mea', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 190 },
  { k: 't3', w: c, l: 'ce înțeleg mai bine', box: true, bg: '#fde68a', m: 18, x: 312, y: 310 },
];
const TREI = pasi3('În text…', 'Asta îmi amintește de…', 'De aceea înțeleg…');
const RADU = pasi3('În text, foaia îi tremura lui Petru.', 'Asta îmi amintește de serbare, când mi-a tremurat vocea.', 'De aceea înțeleg cât curaj i-a trebuit.');
const TABEL = [
  { k: 'h1', w: 'La fel', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 60 },
  { k: 'h2', w: 'Diferit', box: true, bg: '#fecdd3', m: 24, x: 454, y: 60 },
  { k: 'a1', w: 'mi-a fost frică să vorbesc', box: true, m: 17, x: 170, y: 150 },
  { k: 'a2', w: 'eu am prezentat un proiect', box: true, m: 17, x: 454, y: 150 },
  { k: 'b1', w: 'cineva m-a încurajat', box: true, m: 17, x: 170, y: 230 },
  { k: 'b2', w: 'pe mine m-a încurajat mama', box: true, m: 17, x: 454, y: 230 },
  { k: 'c1', w: 'la final, m-am liniștit', box: true, m: 17, x: 170, y: 310 },
  { k: 'c2', w: 'eu n-am fost aplaudat', box: true, m: 17, x: 454, y: 310 },
];
const ADANC = [
  { k: 'ad1', e: '🌊', x: 110, y: 110, m: 70 },
  { k: 'ad2', w: 'De adâncime: sentimentul, problema, alegerea', box: true, bg: '#bbf7d0', m: 18, x: 360, y: 110 },
  { k: 'ad3', e: '🫧', x: 110, y: 270, m: 70 },
  { k: 'ad4', w: 'De suprafață: un nume, un obiect, o culoare', box: true, bg: '#e0f2fe', m: 18, x: 360, y: 270 },
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const ANA = [
  { k: 'titlu', w: 'Cireșul Anei', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['a0', 'Când s-a născut Ana, bunicul a sădit un cireș în fundul grădinii.'],
    ['a1', 'În fiecare vară, Ana se măsura lângă el, cu spatele lipit de trunchi.'],
    ['a2', 'Anul acesta, cireșul a făcut primele cireșe, roșii și lucioase.'],
    ['a3', 'Bunicul a ridicat-o pe Ana pe umeri, să culeagă prima mână.'],
    ['a4', '– Ați crescut amândoi frumos, a zâmbit el.'],
  ], 90, { m: 16 }, 62),
  { k: 'cires', e: '🍒', x: 560, y: 370, m: 40 },
];
const luminaA = (chei) => cu(ANA, chei, { lumina: true, bg: '#fde68a' });
const TREI_LEG = [
  { k: 'l1', e: '🧒', l: 'text și viața mea', x: 110, y: 130, m: 70 },
  { k: 'l2', e: '📚', l: 'text și alt text', x: 312, y: 130, m: 70 },
  { k: 'l3', e: '🌍', l: 'text și lumea', x: 514, y: 130, m: 70 },
  { k: 'l4', w: 'Toate ne ajută să înțelegem mai bine textul.', box: true, bg: '#fde68a', m: 20, x: 312, y: 290 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi aflăm pe larg cum se leagă un text de viața ta și cum te ajută această legătură să înțelegi mai bine ce citești.' },
  { c: 'C', poza: 'gandeste', t: 'Uneori, când citesc, îmi spun: asta mi s-a întâmplat și mie!' },
  { c: 'B', poza: 'arata', t: 'Exact despre asta vorbim. Iată termenii lecției. Experiența proprie este ce ai trăit chiar tu. A asocia înseamnă a lega în gând două lucruri. Noi asociem un element din text cu o experiență proprie.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Care dintre acestea este o experiență proprie?', rostit: null, var: ['excursia mea la munte', 'capitala Franței', 'tabla înmulțirii'], corect: 'excursia mea la munte', bine: 'Corect! Excursia ai trăit-o tu: ai văzut, ai auzit, ai simțit. Celelalte sunt lucruri învățate, nu trăite.', rau: 'Capitala Franței și tabla înmulțirii sunt lucruri pe care le înveți. O experiență proprie este trăită de tine, ca o excursie la munte.' }, s: { obiecte: cu(TERMENI, 'm1', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă un text scris de mine, Compunerea lui Petru. Doamna învățătoare l-a chemat pe Petru să-și citească compunerea. Foaia îi tremura în mâini, iar vocea i se pierdea pe la jumătate. Din a doua bancă, Sorina i-a făcut semn cu degetul mare în sus.', s: { obiecte: lumina(['p0', 'p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Petru a respirat adânc și a citit mai departe, tot mai tare. La sfârșit, colegii l-au aplaudat, iar el s-a mirat: frica dispăruse pe drum, ca o umbră la amiază.', s: { obiecte: lumina(['p3', 'p4', 'p5']) } },
  { c: 'B', poza: 'arata', t: 'Ce elemente din text putem asocia cu viața noastră? O întâmplare, un sentiment, felul de a fi al unui personaj, un loc sau un obiect. Fiecare cititor alege elementul care îi spune ceva.', s: { obiecte: ELEMENTE } },
  { c: 'B', poza: 'arata', t: 'O legătură completă are trei pași. Întâi numim elementul din text. Apoi spunem amintirea, cu Asta îmi amintește de. La final spunem ce înțelegem mai bine, cu De aceea înțeleg.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Uite cum a făcut Radu, un elev de clasa a patra. În text, foaia îi tremura lui Petru. Asta îmi amintește de serbare, când mi-a tremurat vocea la poezie. De aceea înțeleg cât curaj i-a trebuit lui Petru să continue.', s: { obiecte: RADU } },
  { c: 'B', q: { text: 'Mihai a spus elementul din text și amintirea lui, apoi s-a oprit. Ce pas lipsește?', rostit: null, var: ['ce înțeleg mai bine', 'amintirea mea', 'elementul din text'], corect: 'ce înțeleg mai bine', bine: 'Corect! Al treilea pas, De aceea înțeleg, întoarce legătura la text. Fără el, rămâne doar o poveste despre noi.', rau: 'Mihai are deja elementul și amintirea. Lipsește al treilea pas: De aceea înțeleg, adică ce află el în plus despre text.' }, s: { obiecte: cu(TREI, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când facem o legătură, comparăm. Căutăm asemănările, adică ce e la fel, și deosebirile, adică ce e diferit. Le putem așeza într-un tabel cu două coloane, ca acesta, făcut de Dan.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Pe Petru l-a încurajat o colegă, pe Dan l-a încurajat mama. Ce este aceasta?', rostit: null, var: ['o deosebire', 'o asemănare'], corect: 'o deosebire', bine: 'Corect! Amândoi au fost încurajați, dar de persoane diferite. Persoana diferită face din aceasta o deosebire.', rau: 'Persoanele care îi încurajează sunt diferite: o colegă și mama. Ce e diferit se numește deosebire.' }, s: { obiecte: cu(TABEL, 'b2', { lumina: true, bg: '#fecdd3' }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Alege un element din textul despre Petru și fă legătura în trei pași.', s: { obiecte: lumina(['p4', 'p5']) } },
  { c: 'C', poza: 'gandeste', t: 'În text, colegii l-au aplaudat pe Petru. Asta îmi amintește de ziua când am câștigat primul meu concurs de șah.' },
  { c: 'B', poza: 'arata', t: 'Ai numit elementul și amintirea. Lipsește însă al treilea pas: ce înțelegi mai bine despre Petru? Fără el, legătura rămâne doar o poveste despre tine.', s: { obiecte: cu(TREI, 't3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'De aceea înțeleg bucuria lui Petru. Când ai avut emoții mari, aplauzele de la final par și mai frumoase.' },
  { c: 'B', poza: 'bucuros', t: 'Acum legătura e completă! Observă că ai legat un sentiment, nu doar o întâmplare. Legăturile prin sentimente ne ajută cel mai mult să înțelegem personajele.' },
  { c: 'B', q: { text: 'Care legătură ajunge cel mai aproape de ce simte Petru?', rostit: null, var: ['Și mie mi-a fost frică să vorbesc.', 'Și eu am o colegă Sorina.', 'Și eu scriu compuneri.'], corect: 'Și mie mi-a fost frică să vorbesc.', bine: 'Bravo! Această legătură atinge chiar frica lui Petru, adică problema lui din text.', rau: 'Numele colegei și compunerile sunt doar amănunte. Frica de a vorbi în fața clasei este chiar ce simte Petru.' } },
  { c: 'B', poza: 'arata', t: 'Prima este o legătură de adâncime: atinge sentimentul, problema sau alegerea personajului. Celelalte sunt de suprafață: un nume sau un obiect la fel. Nu sunt greșite, dar ne ajută mai puțin.', s: { obiecte: ADANC } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: povestea mea acoperă textul. Pornești de la Petru și ajungi să povestești toată vacanța ta. O legătură bună se întoarce mereu la text.', s: { obiecte: capcana('🏖️', 'Am plecat la mare, apoi la bunici, apoi…') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: crezi că personajul simte exact ca tine. Poate ție nu ți-e frică să vorbești în fața clasei. Asta nu înseamnă că lui Petru nu i-a fost. Textul spune clar că foaia îi tremura.', s: { obiecte: lumina('p1') } },
  { c: 'B', q: { text: 'Ioana nu are emoții când citește în fața clasei. Ce poate spune despre Petru?', rostit: null, var: ['A avut emoții, textul o arată.', 'Nici lui nu i-a fost frică.', 'Petru s-a prefăcut.'], corect: 'A avut emoții, textul o arată.', bine: 'Bravo! Ioana nu se încurcă: ce simte personajul aflăm din text, nu din ce simțim noi.', rau: 'Ce simte Petru aflăm din text, nu din ce simte Ioana. Foaia tremura și vocea se pierdea: Petru a avut emoții.' }, s: { obiecte: lumina('p1') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: legătura fără element din text. Dacă spui Asta îmi amintește de pisica mea, dar în text nu e nimic despre animale, legătura nu se sprijină pe nimic.', s: { obiecte: capcana('🐈', 'Asta îmi amintește de pisica mea.') } },
  { c: 'B', poza: 'arata', t: 'Și ceva despre tine. Tu alegi ce amintire spui cu voce tare. Una tristă sau foarte personală o poți păstra în gând, iar legătura te ajută la fel. Dacă o amintire te apasă, vorbește cu un adult în care ai încredere.', s: { obiecte: capcana('🤝', 'Eu aleg ce povestesc.', '#bbf7d0') } },
  { c: 'B', q: { text: 'Un text îți amintește de ceva trist, despre care nu vrei să vorbești. Ce faci?', rostit: null, var: ['păstrez amintirea pentru mine', 'trebuie s-o spun tuturor', 'nu mai citesc nimic'], corect: 'păstrez amintirea pentru mine', bine: 'Așa e! Legătura te ajută să înțelegi textul și în gând. Iar dacă amintirea te apasă, poți vorbi cu un adult de încredere.', rau: 'Nimeni nu te poate obliga să spui orice amintire și nici nu trebuie să te oprești din citit. O poți păstra pentru tine.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm pe un text nou, Cireșul Anei. Când s-a născut Ana, bunicul a sădit un cireș în fundul grădinii. În fiecare vară, Ana se măsura lângă el, cu spatele lipit de trunchi.', s: { obiecte: luminaA(['a0', 'a1']) } },
  { c: 'B', poza: 'arata', t: 'Anul acesta, cireșul a făcut primele cireșe, roșii și lucioase. Bunicul a ridicat-o pe Ana pe umeri, să culeagă prima mână. Ați crescut amândoi frumos, a zâmbit el.', s: { obiecte: luminaA(['a2', 'a3', 'a4']) } },
  { c: 'C', poza: 'gandeste', t: 'În text, Ana se măsoară lângă cireș în fiecare vară. Asta îmi amintește de liniile de pe tocul ușii, unde mama îmi notează înălțimea. De aceea înțeleg că bunicul o privește cu drag cum crește.', s: { obiecte: luminaA('a1') } },
  { c: 'B', q: { text: 'Ce a înțeles mai bine elevul, prin legătura lui?', rostit: null, var: ['dragostea bunicului pentru Ana', 'cum se culeg cireșele', 'cât de înalt e cireșul'], corect: 'dragostea bunicului pentru Ana', bine: 'Bravo! Liniile de pe tocul ușii l-au ajutat să vadă în cireș un semn de dragoste, nu doar un pom.', rau: 'Legătura cu liniile de pe ușă îl ajută să înțeleagă grija și dragostea bunicului, care urmărește cum crește nepoata.' }, s: { obiecte: luminaA(['a0', 'a4']) } },
  { c: 'B', poza: 'arata', t: 'Pe lângă legătura cu viața ta, poți face legături cu alte texte citite sau cu lumea din jur. Un bunic care sădește un pom te poate duce cu gândul la altă poveste sau la copacii plantați în orașul tău.', s: { obiecte: TREI_LEG } },
  { c: 'B', q: { text: 'Am citit odată o poveste cu un bunic care sădea meri pentru nepoți. Ce fel de legătură fac?', rostit: null, var: ['text și alt text', 'text și viața mea', 'text și lumea'], corect: 'text și alt text', bine: 'Corect! Ai legat cireșul Anei de altă poveste citită. Așa vezi că bunicii din multe povești au grijă de viitorul nepoților.', rau: 'Bunicul cu merii vine dintr-o poveste citită, deci legi textul de alt text.' }, s: { obiecte: cu(TREI_LEG, 'l2', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum legăm textul de viața noastră.', s: { obiecte: [], card: { titlu: '⭐ Textul și viața mea', randuri: ['Asociez un element din text cu o experiență proprie.', 'Elementul: o întâmplare, un sentiment, un personaj, un loc.', 'Trei pași: în text, asta îmi amintește de, de aceea înțeleg.', 'Compar: asemănări și deosebiri.', 'Verific în text și aleg eu ce povestesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legătura pornește de la un element din text și ne ajută să înțelegem textul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă a asocia?', null, 'a lega în gând două lucruri', ['a citi foarte repede', 'a copia textul']),
    b('Care este o experiență proprie?', null, 'ziua când am învățat să înot', ['harta Europei', 'tabla împărțirii'], 'Experiența proprie este trăită chiar de tine.'),
    b('Cu ce cuvinte spunem ce înțelegem mai bine după legătură?', null, 'De aceea înțeleg', ['A fost odată', 'Sfârșit'], 'Al treilea pas întoarce legătura la text.'),
    // mediu
    e('Ce cuvinte arată o deosebire?', null, 'spre deosebire de', ['la fel ca', 'ca și'], 'Deosebirea arată ce e diferit.'),
    e('În text, Mihnea își caută cățelul pierdut. Care este o legătură de adâncime?', null, 'Și eu am fost trist după o pierdere.', ['Și eu am o lesă albastră.', 'Și vecinul meu e Mihnea.'], 'Legătura de adâncime atinge sentimentul personajului.'),
    e('Bogdan pornește de la text, dar apoi povestește doar despre vacanța lui. În ce capcană a căzut?', null, 'nu se mai întoarce la text', ['a citit prea încet', 'a ales un text greu'], 'O legătură bună se întoarce mereu la text.'),
    // de gândire
    e('Ție nu-ți e frică de întuneric. Personajul tremură într-o cameră întunecată. Ce simte personajul?', null, 'frică, așa arată textul', ['nimic, ca mine', 'bucurie'], 'Ce simte personajul aflăm din text, nu din ce simțim noi.'),
    e('O carte despre un copil care hrănește câini fără stăpân te face să te gândești la animalele fără stăpân din multe orașe. Ce legătură faci?', null, 'text și lumea', ['text și viața mea', 'text și alt text'], 'Când te gândești la ce se întâmplă în jurul nostru, legi textul de lume.'),
  ];
}
