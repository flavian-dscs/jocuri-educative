// Limba și literatura română, clasa a IV-a (varianta Integrală): jurnalul de lectură – toată lecția, spusă concis.
// Ce știm deja: părțile cărții (coperta, foaia de titlu, cuprinsul; autorul, ilustratorul, editura). Ce este jurnalul
// de lectură (caiet personal, ținut carte după carte) și cum se deosebește de fișa cărții; pagina în trei părți.
// Despre carte și despre poveste: datele cărții, data lecturii, personaje principale și secundare, locul și timpul,
// rezumatul (întâmplările principale, în ordine, cu cuvintele mele). Despre mine: citatul (exact, între ghilimele, cu
// pagina), cuvintele noi cu sensul lor, părerea argumentată (ce mi-a plăcut și de ce, ce am simțit, ce am învățat),
// desenul, nota, recomandarea. Cărțile lungi (însemnări pe zile, întrebări și predicții) și cărțile de informare (ce am
// aflat nou); lista cărților mele. Capcane; aplicăm: o pagină amestecată. Programa: CS 4.4, CS 3.6.
// Exemple: „Rățușca cea urâtă”, de H. C. Andersen, „Aventurile lui Pinocchio”, de Carlo Collodi, și „Punguța cu doi
// bani”, de Ion Creangă (domeniul public; rezumatele și traducerea citatului sunt ale lui Bipo); cartea despre animale
// este inventată. Variantele De bază și Completă: cl4-jurnalul-de-lectura(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-jurnalul-de-lectura-integral', baza: 'cl4-jurnalul-de-lectura', titlu: 'Jurnalul de lectură', icon: '📓', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-jurnalul-de-lectura'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este jurnalul de lectură', 'Despre carte și despre poveste', 'Despre mine', 'Cărți lungi și cărți de informare', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const antet = (w) => ({ k: 'hp', w, x: 312, y: 30, m: 22, c: '#fde68a' });
const CARTE = [
  { k: 'cc', e: '📕', x: 110, y: 100, m: 80 }, { k: 'cf', e: '📄', x: 312, y: 100, m: 80 }, { k: 'cp', e: '📑', x: 514, y: 100, m: 80 },
  { k: 'c1', w: 'coperta', l: 'titlul, autorul', box: true, bg: '#bfdbfe', m: 22, x: 110, y: 200 },
  { k: 'c2', w: 'foaia de titlu', l: 'și ilustratorul, editura, anul', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 200 },
  { k: 'c3', w: 'cuprinsul', l: 'capitolele și paginile', box: true, bg: '#bfdbfe', m: 22, x: 514, y: 200 },
];
const OAMENI = coloanaCuv([
  ['o1', 'autorul: cel care a scris cartea'],
  ['o2', 'ilustratorul: cel care a făcut desenele'],
  ['o3', 'editura: cea care a publicat cartea'],
], 110, { m: 21, bg: '#e0f2fe' }, 80);
const FISA_JURNAL = [
  { k: 'fe', e: '🗂️', x: 160, y: 110, m: 90 },
  { k: 'je', e: '📓', x: 464, y: 110, m: 90 },
  { k: 'fw', w: 'fișa cărții', l: 'doar datele cărții', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 250 },
  { k: 'jw', w: 'jurnalul de lectură', l: 'datele + ce gândesc eu', box: true, bg: '#fde68a', m: 22, x: 464, y: 250 },
];
const coloana = (x, bg, cap, itemi, pref) => [
  { k: pref + 'h', w: cap, box: true, bg, m: 20, x, y: 60 },
  ...itemi.map((w, i) => ({ k: pref + i, w, box: true, m: 17, x, y: 125 + i * 50 })),
];
const TREI = [
  ...coloana(110, '#bfdbfe', 'Despre carte', ['titlul', 'autorul', 'ilustratorul', 'editura', 'data lecturii'], 'ca'),
  ...coloana(312, '#bbf7d0', 'Despre poveste', ['personajele', 'locul și timpul', 'rezumatul'], 'po'),
  ...coloana(514, '#fecdd3', 'Despre mine', ['citatul', 'cuvinte noi', 'părerea mea', 'desenul', 'nota, recomandarea'], 'mi'),
];
const PAGINA = [antet('📓 Rățușca cea urâtă'), ...coloanaCuv([
  ['r1', 'Autorul: Hans Christian Andersen, din Danemarca'],
  ['r2', 'Ilustratorul și editura: de pe foaia de titlu'],
  ['r3', 'Am citit-o: 2–3 decembrie'],
  ['r4', 'Personajul principal: puiul cel urât'],
  ['r5', 'Personaje secundare: mama rață, rațele, lebedele'],
  ['r6', 'Locul și timpul: la țară, de vara până în primăvară'],
], 85, { m: 17, bg: '#e0f2fe' }, 52)];
const REZUMAT = [antet('📓 Rezumatul'), ...coloanaCuv([
  ['z1', 'La început: un pui mare și cenușiu e batjocorit de toți.'],
  ['z2', 'Apoi: fuge de acasă și trece singur prin iarna grea.'],
  ['z3', 'La sfârșit: se vede în apă; a devenit o lebădă frumoasă.'],
], 110, { m: 17, bg: '#bbf7d0' }, 80)];
const DESPRE_MINE = [antet('📓 Despre mine'), ...coloanaCuv([
  ['c1', 'Citatul: „Nu contează că te-ai născut într-o curte de rațe,'],
  ['c2', 'dacă ai fost într-un ou de lebădă.” (pagina 23)'],
  ['c3', 'Cuvinte noi: batjocorit = luat în râs cu răutate'],
  ['c4', 'Am simțit: tristețe, apoi bucurie.'],
  ['c5', 'Am învățat: nu judecăm pe nimeni după cum arată.'],
  ['c6', 'Recomand: celor care s-au simțit singuri. ⭐⭐⭐⭐⭐'],
], 80, { m: 17, bg: '#fce7f3' }, 50)];
const PARERE = [antet('📓 Părerea mea'), ...coloanaCuv([
  ['p1', 'Mi-a plăcut … / Nu mi-a plăcut …, pentru că …'],
  ['p2', 'Am simțit … când …'],
  ['p3', 'M-a mirat …'],
  ['p4', 'Am învățat că …'],
], 100, { m: 20, bg: '#fef9c3' }, 70)];
const ZILE = [antet('📓 Aventurile lui Pinocchio, de Carlo Collodi'), ...coloanaCuv([
  ['d1', '📅 5 decembrie, 20 de pagini'],
  ['d2', 'Geppetto cioplește o păpușă de lemn care vorbește.'],
  ['d3', 'Mă întreb: ce boacăne va face Pinocchio?'],
  ['d4', '📅 6 decembrie, 25 de pagini'],
  ['d5', 'Pinocchio spune o minciună, iar nasul îi crește.'],
  ['d6', 'Cred că va învăța să nu mai mintă, pentru că …'],
], 80, { m: 17, bg: '#e0f2fe' }, 52)];
const INFO = [antet('📓 Animalele mărilor (carte de informare)'), ...coloanaCuv([
  ['n1', 'Tema: animalele care trăiesc în mări și oceane'],
  ['n2', 'Am aflat: balena albastră este cel mai mare animal.'],
  ['n3', 'Am aflat: caracatița are opt brațe.'],
  ['n4', 'Aș vrea să mai aflu: cum dorm peștii?'],
], 100, { m: 18, bg: '#e0f2fe' }, 66)];
const LISTA = [
  { k: 'lt', w: '📚 Cărțile mele', box: true, bg: '#fde68a', m: 26, x: 312, y: 60 },
  ...coloanaCuv([
    ['l1', 'Rățușca cea urâtă ⭐⭐⭐⭐⭐'],
    ['l2', 'Animalele mărilor ⭐⭐⭐⭐'],
    ['l3', 'Aventurile lui Pinocchio: o citesc acum 📖'],
  ], 150, { m: 20, bg: '#e0f2fe' }, 70),
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const AMESTEC = [
  antet('📓 Punguța cu doi bani – notițele lui Matei'),
  ...coloanaCuv([
    ['a1', 'Ion Creangă'],
    ['a2', 'cocoșul, boierul, moșul și baba'],
    ['a3', 'Mi-a plăcut cocoșul, pentru că nu renunță.'],
    ['a4', 'Cocoșul găsește o punguță, boierul i-o ia, iar el o cere înapoi.'],
    ['a5', 'hazna = loc unde se țin banii (vistierie)'],
  ], 85, { m: 17, bg: '#f1f5f9' }, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre jurnalul de lectură: ce este, ce scriem în el, cum îl ținem la cărțile lungi și la cărțile de informare.', s: { obiecte: [{ k: 'je', e: '📓', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să mai scriu despre o carte pe care am citit-o deja?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, scriind, te gândești mai bine la ce ai citit. Peste un an, jurnalul îți amintește fiecare carte. Și îți arată cât ai crescut ca cititor.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja despre o carte. Pe copertă găsim titlul și autorul. Pe foaia de titlu, una dintre primele pagini, mai găsim ilustratorul, editura și anul. Cuprinsul arată capitolele și paginile lor.', s: { obiecte: CARTE } },
  { c: 'B', poza: 'arata', t: 'Autorul a scris cartea. Ilustratorul a făcut desenele. Editura este cea care a publicat cartea, adică a pregătit-o și a scos-o la tipar.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Unde cauți ilustratorul și editura unei cărți?', var: ['pe foaia de titlu', 'la ultimul capitol', 'în cuprins'], corect: 'pe foaia de titlu', bine: 'Corect! Foaia de titlu, de la începutul cărții, are toate datele ei.', rau: 'Cuprinsul arată capitolele. Datele cărții, ca ilustratorul și editura, sunt pe foaia de titlu.' }, s: { obiecte: lumina(CARTE, 'c2') } },
  { c: 'B', q: { text: 'Cine a făcut desenele dintr-o carte?', var: ['ilustratorul', 'autorul', 'editura'], corect: 'ilustratorul', bine: 'Bravo! Ilustratorul face desenele. Uneori, autorul și ilustratorul sunt aceeași persoană.', rau: 'Autorul scrie textul, iar editura publică. Desenele le face ilustratorul.' }, s: { obiecte: lumina(OAMENI, 'o2') } },

  // Ce este jurnalul de lectură
  { cap: 2, c: 'B', poza: 'arata', t: 'Jurnalul de lectură este caietul tău personal, în care notezi fiecare carte citită: datele ei, despre ce este și ce ai gândit tu. Îl ții în timp, carte după carte.', s: { obiecte: [{ k: 'je', e: '📓', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Poate ai completat fișe pentru cărți. Fișa cărții are doar datele cărții. Jurnalul are și gândurile tale: ce ai simțit, ce te-a mirat, ce ai învățat.', s: { obiecte: FISA_JURNAL } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare carte scriem o pagină cu trei părți. Despre carte: datele ei. Despre poveste: personajele, locul, timpul și rezumatul. Despre mine: citatul, cuvintele noi, părerea, desenul, nota și recomandarea.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ce are jurnalul de lectură în plus față de fișa cărții?', var: ['gândurile și părerea mea', 'titlul cărții', 'numele autorului'], corect: 'gândurile și părerea mea', bine: 'Corect! Titlul și autorul apar în amândouă. Jurnalul are în plus ce gândești tu.', rau: 'Titlul și autorul sunt și pe fișă. Jurnalul are în plus gândurile și părerea ta.' }, s: { obiecte: lumina(FISA_JURNAL, 'jw') } },
  { c: 'B', q: { text: 'În ce parte a paginii scrii personajele?', var: ['despre poveste', 'despre carte', 'despre mine'], corect: 'despre poveste', bine: 'Bravo! Personajele, locul, timpul și rezumatul țin de poveste.', rau: 'Personajele trăiesc în poveste, deci le scriem la partea despre poveste.' }, s: { obiecte: lumina(TREI, 'po0') } },

  // Despre carte și despre poveste
  { cap: 3, c: 'B', poza: 'arata', t: 'Completăm o pagină împreună. Am citit Rățușca cea urâtă, de Hans Christian Andersen, un scriitor din Danemarca. Datele le luăm de pe copertă și de pe foaia de titlu. Notăm și zilele în care am citit.', s: { obiecte: lumina(PAGINA, ['r1', 'r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Personajul principal este cel despre care e povestea: puiul cel urât. Personajele secundare apar mai rar și îl ajută sau îl încurcă: mama rață, celelalte rațe, lebedele.', s: { obiecte: lumina(PAGINA, ['r4', 'r5']) } },
  { c: 'B', q: { text: 'Cine este personajul principal în Rățușca cea urâtă?', var: ['puiul cel urât', 'mama rață', 'Andersen'], corect: 'puiul cel urât', bine: 'Corect! Toată povestea urmărește drumul puiului. Andersen este autorul.', rau: 'Andersen este autorul, iar mama rață apare doar uneori. Povestea e despre puiul cel urât.' }, s: { obiecte: lumina(PAGINA, 'r4') } },
  { c: 'B', poza: 'arata', t: 'Locul și timpul: povestea începe vara, la țară, și se încheie în primăvara următoare. Acum, rezumatul. El spune pe scurt întâmplările principale, în ordinea lor, cu cuvintele noastre.', s: { obiecte: lumina(PAGINA, 'r6') } },
  { c: 'B', poza: 'arata', t: 'Un truc: răspunde la trei întrebări. Ce se întâmplă la început? Apoi? La sfârșit? Un pui cenușiu e batjocorit de toți. Fuge și trece singur prin iarnă. Primăvara vede că a devenit lebădă.', s: { obiecte: REZUMAT } },
  { c: 'B', q: { text: 'Care propoziție este doar un amănunt, nu o întâmplare principală?', var: ['Era o zi frumoasă de vară.', 'Puiul fuge de acasă.', 'Puiul devine lebădă.'], corect: 'Era o zi frumoasă de vară.', bine: 'Bravo! Fără vremea frumoasă, povestea are tot sens. Fără fuga puiului sau fără final, nu.', rau: 'Fuga puiului și transformarea în lebădă sunt întâmplări principale. Vremea frumoasă e doar un amănunt.' } },
  { c: 'B', q: { text: 'Ce înseamnă să scrii rezumatul cu cuvintele tale?', var: ['spun pe scurt, în felul meu', 'copiez fraze din carte', 'scriu doar titlul'], corect: 'spun pe scurt, în felul meu', bine: 'Corect! Când povestești cu cuvintele tale, arăți că ai înțeles.', rau: 'Rezumatul nu se copiază. Spui pe scurt, cu cuvintele tale, ce s-a întâmplat.' }, s: { obiecte: REZUMAT } },

  // Despre mine
  { cap: 4, c: 'B', poza: 'arata', t: 'Partea despre mine începe cu citatul: fragmentul care te-a atins cel mai mult. Îl copiezi exact, îl pui între ghilimele și notezi pagina, ca să-l găsești din nou.', s: { obiecte: lumina(DESPRE_MINE, ['c1', 'c2']) } },
  { c: 'C', poza: 'gandeste', t: 'Ce fragment aleg? Pe cel mai lung?' },
  { c: 'B', poza: 'arata', t: 'Nu lungimea contează, ci ce înseamnă pentru tine. Apoi notezi cuvintele noi și sensul lor, aflat din text sau din dicționar. De exemplu, batjocorit înseamnă luat în râs cu răutate.', s: { obiecte: lumina(DESPRE_MINE, 'c3') } },
  { c: 'B', q: { text: 'Cum scriem citatul în jurnal?', var: ['exact, între ghilimele', 'cu alte cuvinte', 'fără niciun semn'], corect: 'exact, între ghilimele', bine: 'Bravo! Ghilimelele arată că sunt cuvintele autorului, nu ale noastre.', rau: 'Citatul se copiază exact și se pune între ghilimele, ca să se vadă că sunt cuvintele autorului.' }, s: { obiecte: lumina(DESPRE_MINE, ['c1', 'c2']) } },
  { c: 'B', poza: 'arata', t: 'Urmează părerea ta. Nu ajunge să scrii frumoasă. Spui ce ți-a plăcut sau nu și de ce, ce ai simțit și când, ce te-a mirat, ce ai învățat. Motivul vine după pentru că.', s: { obiecte: PARERE } },
  { c: 'C', poza: 'gandeste', t: 'Am simțit tristețe când rățușca era alungată de toți. Am învățat că nu judecăm pe nimeni după cum arată.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Poți desena și scena preferată. La sfârșit dai o notă, cu stele, și scrii recomandarea: cui i-ar plăcea cartea și de ce.', s: { obiecte: lumina(DESPRE_MINE, ['c4', 'c5', 'c6']) } },
  { c: 'B', q: { text: 'Care părere este argumentată?', var: ['Mi-a plăcut, pentru că rățușca nu renunță.', 'A fost frumoasă.', 'Mi-a plăcut mult de tot.'], corect: 'Mi-a plăcut, pentru că rățușca nu renunță.', bine: 'Corect! O părere argumentată are un motiv, aici după pentru că.', rau: 'A argumenta înseamnă a da un motiv. Doar prima părere spune de ce: pentru că rățușca nu renunță.' }, s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Ce scrii la recomandare?', var: ['cui i-ar plăcea cartea și de ce', 'prețul cărții', 'câte pagini are'], corect: 'cui i-ar plăcea cartea și de ce', bine: 'Bravo! Recomandarea îi ajută pe alții să aleagă o carte potrivită.', rau: 'Recomandarea spune cui i-ar plăcea cartea și de ce. Așa îi ajuți pe alții să aleagă.' }, s: { obiecte: lumina(DESPRE_MINE, 'c6') } },

  // Cărți lungi și cărți de informare
  { cap: 5, c: 'B', poza: 'arata', t: 'O carte lungă nu se citește într-o zi. Atunci scriem însemnări pe zile. Matei citește Aventurile lui Pinocchio, de Carlo Collodi. Notează data, câte pagini a citit și ce s-a întâmplat.', s: { obiecte: lumina(ZILE, ['d1', 'd2']) } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul zilei notează o întrebare sau o predicție: ce cred că se va întâmpla și de ce. A doua zi verifică dacă a avut dreptate.', s: { obiecte: lumina(ZILE, ['d3', 'd5', 'd6']) } },
  { c: 'B', q: { text: 'Ce poate nota Matei la sfârșitul unei zile de lectură?', var: ['o întrebare sau o predicție', 'finalul, ghicit la noroc', 'paginile necitite'], corect: 'o întrebare sau o predicție', bine: 'Corect! Ele îl fac curios să citească mai departe.', rau: 'Ce n-a citit încă nu poate povesti. Dar poate nota o întrebare sau o predicție, pe care o verifică a doua zi.' }, s: { obiecte: lumina(ZILE, ['d3', 'd6']) } },
  { c: 'B', poza: 'arata', t: 'Nu citim doar povești. Citim și cărți de informare: enciclopedii, atlase, reviste pentru copii. Ele nu au personaje și întâmplări, ci informații despre lumea reală.', s: { obiecte: [{ k: 'ie', e: '🐋', x: 200, y: 160, m: 110 }, { k: 'ia', e: '🌍', x: 424, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'În jurnal scriem titlul, autorul, tema cărții, ce am aflat nou și ce am vrea să mai aflăm. De exemplu: balena albastră este cel mai mare animal de pe Pământ.', s: { obiecte: INFO } },
  { c: 'B', q: { text: 'La o carte de informare, ce scrii în locul rezumatului poveștii?', var: ['ce am aflat nou', 'personajul principal', 'finalul poveștii'], corect: 'ce am aflat nou', bine: 'Bravo! O carte de informare nu are personaje, ci informații. Notezi ce ai aflat.', rau: 'Cartea de informare nu spune o poveste. Notezi tema și ce ai aflat nou din ea.' }, s: { obiecte: lumina(INFO, ['n2', 'n3']) } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul jurnalului ții lista cărților tale, cu nota fiecăreia. Cărți noi găsești la biblioteca școlii sau a orașului. Când lista crește, vezi cât de mult ai citit.', s: { obiecte: LISTA } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: confundăm autorul cu personajul. Autorul este un om real, care a scris cartea. Personajele trăiesc doar în poveste, chiar dacă titlul poartă numele lor.', s: { obiecte: capcana('✍️', 'Autorul: Rățușca', '#fecdd3') } },
  { c: 'B', q: { text: 'Ana a scris la autor: Pinocchio. Ce a greșit?', var: ['Pinocchio e personaj', 'nimic', 'a scris data greșit'], corect: 'Pinocchio e personaj', bine: 'Corect! Pinocchio e personajul principal. Autorul este Carlo Collodi.', rau: 'Pinocchio trăiește doar în poveste, e personaj. Autorul este Carlo Collodi.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: rezumatul prea lung sau copiat. Dacă povestești fiecare amănunt, nu mai e rezumat. Dacă îl copiezi de la altcineva, nu mai arată ce ai înțeles tu.', s: { obiecte: capcana('📋', 'Copiat de la altcineva', '#fecdd3') } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: părerea fără motiv. Poți scrie că o carte nu ți-a plăcut, dacă spui de ce. O părere sinceră și argumentată valorează mai mult decât o laudă goală.', s: { obiecte: capcana('💭', 'Nu mi-a plăcut finalul, pentru că …', '#bbf7d0') } },
  { c: 'B', q: { text: 'Ce lipsește din părerea: „Nu mi-a plăcut cartea.”?', rostit: 'Ce lipsește din părerea: Nu mi-a plăcut cartea?', var: ['motivul', 'titlul', 'nimic'], corect: 'motivul', bine: 'Bravo! Ai voie să nu-ți placă, dar spui de ce, după pentru că.', rau: 'Părerea are nevoie de un motiv: Nu mi-a plăcut cartea, pentru că …' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum aplici. Matei a citit Punguța cu doi bani, de Ion Creangă. Notițele lui sunt amestecate. Le punem la locul lor, în cele trei părți.', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'În ce parte scrie Matei: Ion Creangă?', var: ['despre carte', 'despre poveste', 'despre mine'], corect: 'despre carte', bine: 'Corect! Ion Creangă este autorul, iar autorul ține de datele cărții.', rau: 'Ion Creangă este autorul. Numele autorului ține de datele cărții, deci merge la despre carte.' }, s: { obiecte: lumina(AMESTEC, 'a1') } },
  { c: 'B', q: { text: 'Ce este rândul: Cocoșul găsește o punguță, boierul i-o ia, iar el o cere înapoi?', var: ['începutul rezumatului', 'un citat', 'părerea lui Matei'], corect: 'începutul rezumatului', bine: 'Bravo! Sunt întâmplări principale, spuse pe scurt, cu cuvintele lui Matei.', rau: 'Nu e între ghilimele și nu spune ce crede Matei. Sunt întâmplările principale: rezumatul.' }, s: { obiecte: lumina(AMESTEC, 'a4') } },
  { c: 'B', q: { text: 'Unde scrie Matei: Mi-a plăcut cocoșul, pentru că nu renunță?', var: ['despre mine', 'despre carte', 'la personaje'], corect: 'despre mine', bine: 'Corect! E părerea lui, și are și motivul.', rau: 'Este părerea lui Matei, cu motivul după pentru că. Merge la despre mine.' }, s: { obiecte: lumina(AMESTEC, 'a3') } },
  { c: 'C', poza: 'bucuros', t: 'Știu și restul! Personajele merg la despre poveste, iar cuvântul nou, cu sensul lui, la despre mine.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ține minte: jurnalul e al tău. Scrii sincer, cu cuvintele tale, și îl continui cu fiecare carte nouă.', s: { obiecte: lumina(AMESTEC, ['a2', 'a5']) } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Jurnalul de lectură: caietul meu cu cărțile citite și cu ce am gândit despre ele.', 'Despre carte: titlul, autorul, ilustratorul, editura, data lecturii.', 'Despre poveste: personajele principale și secundare, locul, timpul, rezumatul.', 'Rezumatul: întâmplările principale, în ordine, pe scurt, cu cuvintele mele.', 'Despre mine: citatul între ghilimele, cuvintele noi, părerea cu pentru că, nota, recomandarea.', 'Carte lungă: însemnări pe zile, cu întrebări și predicții.', 'Carte de informare: tema și ce am aflat nou.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['editura: cea care publică o carte', 'rezumatul: întâmplările principale, pe scurt', 'citatul: un fragment copiat exact din carte', 'părerea argumentată: părerea cu un motiv', 'predicția: ce cred că se va întâmpla mai departe'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Jurnalul de lectură este caietul personal în care notez cărțile citite și ce am gândit despre ele.',
    'Despre carte: titlul, autorul, ilustratorul, editura și data lecturii (de pe copertă și foaia de titlu).',
    'Despre poveste: personajul principal, personajele secundare, locul, timpul și rezumatul.',
    'Rezumatul spune pe scurt întâmplările principale, în ordine, cu cuvintele mele: la început, apoi, la sfârșit.',
    'Citatul se copiază exact, între ghilimele, cu pagina.',
    'Părerea argumentată are un motiv: „Mi-a plăcut…, pentru că…”. Adaug ce am simțit, ce am învățat, nota și recomandarea.',
    'La o carte lungă scriu însemnări pe zile, cu întrebări și predicții.',
    'La o carte de informare notez tema, ce am aflat nou și ce aș vrea să mai aflu.',
  ],
  cuvinte: [
    { cuvant: 'autor', sens: 'omul care a scris cartea' },
    { cuvant: 'ilustrator', sens: 'cel care a făcut desenele cărții' },
    { cuvant: 'editură', sens: 'cea care publică o carte' },
    { cuvant: 'rezumat', sens: 'întâmplările principale, spuse pe scurt' },
    { cuvant: 'citat', sens: 'un fragment copiat exact din carte, între ghilimele' },
    { cuvant: 'predicție', sens: 'ce cred că se va întâmpla mai departe' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei părți ale unei pagini de jurnal de lectură?', r: 'despre carte, despre poveste, despre mine' },
    { q: 'Cum scriem un citat în jurnal?', r: 'exact, între ghilimele, cu pagina' },
    { q: 'Completează părerea: „Mi-a plăcut cartea, …”', r: 'pentru că… (un motiv)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pagina de jurnal are trei părți: despre carte, despre poveste și despre mine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este jurnalul de lectură?', null, 'caietul cu cărțile citite și părerea mea', ['o carte de povești', 'caietul de teme'], 'În jurnal notez cărțile citite și ce am gândit despre ele.'),
    e('Cine a scris o carte?', null, 'autorul', ['ilustratorul', 'cititorul'], 'Autorul scrie, ilustratorul desenează.'),
    e('Unde găsești titlul și autorul?', null, 'pe copertă', ['în cuprins', 'la ultimul rând'], 'Coperta și foaia de titlu au datele cărții.'),
    e('În ce parte a jurnalului scriem părerea?', null, 'despre mine', ['despre carte', 'despre poveste']),
    // mediu
    e('Ce este rezumatul?', null, 'întâmplările principale, pe scurt', ['toată povestea, cuvânt cu cuvânt', 'părerea mea'], 'Rezumatul păstrează doar întâmplările principale.'),
    e('Ce semne punem la începutul și la sfârșitul unui citat?', null, 'ghilimelele', ['parantezele', 'semnul întrebării'], 'Ghilimelele arată că sunt cuvintele autorului.'),
    e('Cine este un personaj secundar în Rățușca cea urâtă?', null, 'mama rață', ['puiul cel urât', 'Andersen'], 'Personajele secundare apar mai rar decât cel principal.'),
    e('Care propoziție este un amănunt, nu o întâmplare principală?', null, 'Rățușca avea pene cenușii.', ['Rățușca devine lebădă.', 'Rățușca fuge de acasă.'], 'Fără amănunte, povestea are tot sens.'),
    e('Ce este editura?', null, 'cea care publică cartea', ['cel care a făcut desenele', 'personajul principal'], 'Numele editurii este pe foaia de titlu.'),
    // de gândire
    e('Mihai a scris la autor: Pinocchio. Ce a greșit?', null, 'a scris personajul la autor', ['nimic', 'a scris titlul greșit'], 'Autorul este omul care a scris cartea: Carlo Collodi.'),
    e('Care părere este cea mai potrivită într-un jurnal?', null, 'Nu mi-a plăcut finalul, pentru că a fost grăbit.', ['A fost frumoasă.', 'Nu știu.'], 'O părere bună e sinceră și are un motiv.'),
    e('Citești o carte lungă. Ce notezi după o zi de lectură?', null, 'ce am citit și o predicție', ['finalul cărții', 'nimic până la sfârșit'], 'La cărțile lungi scriem însemnări pe zile.'),
    e('Ai citit un atlas despre planete. Ce scrii în jurnal?', null, 'ce am aflat nou', ['personajul principal', 'rezumatul poveștii'], 'O carte de informare nu are personaje, ci informații.'),
    e('Un coleg nu știe ce carte să citească. Cum îl ajută jurnalul tău?', null, 'îi recomand o carte notată', ['îi dau jurnalul de copiat', 'nu îl ajută deloc'], 'Notele și recomandările te ajută să-i spui ce carte i s-ar potrivi.'),
  ];
}
