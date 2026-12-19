// Limba și literatura română, clasa a IV-a (varianta Completă): jurnalul de lectură, pe larg – fișa cărții și jurnalul
// (personal, ținut carte după carte); termenii (autorul, ilustratorul, rezumatul, citatul); pagina în trei părți (despre
// carte, despre poveste, despre mine); personaje principale și secundare; rezumatul cu cuvintele mele, în ordinea
// întâmplărilor; citatul copiat exact, între ghilimele, cu pagina; cuvintele noi cu sensul lor; părerea argumentată
// (ce am simțit, ce m-a mirat, ce am învățat), nota și recomandarea; capcane: autorul confundat cu personajul, rezumatul
// prea lung sau copiat, părerea fără motiv; aplicăm: jurnalul pe zile la o carte lungă (cu întrebări și predicții) și
// lista cărților mele. Varianta De bază: cl4-jurnalul-de-lectura. Exemple: „Rățușca cea urâtă”, de H. C. Andersen, și
// „Aventurile lui Pinocchio”, de Carlo Collodi (domeniul public; rezumatele și traducerea citatului sunt ale lui Bipo).
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-jurnalul-de-lectura-complet', baza: 'cl4-jurnalul-de-lectura', titlu: 'Jurnalul de lectură', icon: '📓', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-jurnalul-de-lectura'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const FISA_JURNAL = [
  { k: 'fe', e: '🗂️', x: 160, y: 110, m: 90 },
  { k: 'je', e: '📓', x: 464, y: 110, m: 90 },
  { k: 'fw', w: 'fișa cărții', l: 'doar datele cărții', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 250 },
  { k: 'jw', w: 'jurnalul de lectură', l: 'datele + ce gândesc eu', box: true, bg: '#fde68a', m: 22, x: 464, y: 250 },
];
const TERMENI = coloanaCuv([
  ['t1', 'autorul: cel care a scris cartea'],
  ['t2', 'ilustratorul: cel care a făcut desenele'],
  ['t3', 'rezumatul: întâmplările principale, pe scurt'],
  ['t4', 'citatul: un fragment copiat exact din carte'],
], 80, { m: 20, bg: '#e0f2fe' }, 76);
const coloana = (x, bg, cap, itemi, pref) => [
  { k: pref + 'h', w: cap, box: true, bg, m: 20, x, y: 60 },
  ...itemi.map((w, i) => ({ k: pref + i, w, box: true, m: 17, x, y: 130 + i * 62 })),
];
const TREI = [
  ...coloana(110, '#bfdbfe', 'Despre carte', ['titlul', 'autorul', 'ilustratorul', 'data lecturii'], 'ca'),
  ...coloana(312, '#bbf7d0', 'Despre poveste', ['personajele', 'locul și timpul', 'rezumatul'], 'po'),
  ...coloana(514, '#fecdd3', 'Despre mine', ['citatul preferat', 'cuvinte noi', 'părerea mea', 'recomandarea'], 'mi'),
];
const antet = (w) => ({ k: 'hp', w, x: 312, y: 30, m: 22, c: '#fde68a' });
const PAGINA = [antet('📓 Rățușca cea urâtă'), ...coloanaCuv([
  ['r1', 'Autorul: Hans Christian Andersen, din Danemarca'],
  ['r2', 'Ilustratorul: îl găsesc pe copertă sau pe prima pagină'],
  ['r3', 'Am citit-o: 2–3 decembrie'],
  ['r4', 'Personajul principal: puiul cel urât'],
  ['r5', 'Personaje secundare: mama rață, rațele, lebedele'],
  ['r6', 'Locul și timpul: la țară, de vara până în primăvara următoare'],
], 85, { m: 17, bg: '#e0f2fe' }, 52)];
const REZUMAT = [antet('📓 Rezumatul'), ...coloanaCuv([
  ['z1', 'Un pui de rață, mare și cenușiu, e batjocorit de toți.'],
  ['z2', 'Fuge de acasă și trece singur prin iarna grea.'],
  ['z3', 'Primăvara se vede în apă: a devenit o lebădă frumoasă.'],
], 110, { m: 18, bg: '#bbf7d0' }, 80)];
const DESPRE_MINE = [antet('📓 Despre mine'), ...coloanaCuv([
  ['c1', 'Citatul: „Nu contează că te-ai născut într-o curte de rațe,'],
  ['c2', 'dacă ai fost într-un ou de lebădă.” (pagina 23)'],
  ['c3', 'Cuvinte noi: batjocorit = luat în râs cu răutate'],
  ['c4', 'Am simțit: tristețe, apoi bucurie.'],
  ['c5', 'Am învățat: nu judecăm pe nimeni după cum arată.'],
  ['c6', 'Recomand: celor care s-au simțit singuri. ⭐⭐⭐⭐⭐'],
], 80, { m: 17, bg: '#fce7f3' }, 50)];
const PARERE = [antet('📓 Părerea mea'), ...coloanaCuv([
  ['o1', 'Mi-a plăcut … / Nu mi-a plăcut …, pentru că …'],
  ['o2', 'Am simțit … când …'],
  ['o3', 'M-a mirat …'],
  ['o4', 'Am învățat că …'],
], 100, { m: 20, bg: '#fef9c3' }, 70)];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const ZILE = [antet('📓 Aventurile lui Pinocchio, de Carlo Collodi'), ...coloanaCuv([
  ['d1', '📅 5 decembrie, 20 de pagini'],
  ['d2', 'Geppetto cioplește o păpușă de lemn care vorbește.'],
  ['d3', 'Mă întreb: ce boacăne va face Pinocchio?'],
  ['d4', '📅 6 decembrie, 25 de pagini'],
  ['d5', 'Pinocchio spune o minciună, iar nasul îi crește.'],
  ['d6', 'Cred că va învăța să nu mai mintă, pentru că …'],
], 80, { m: 17, bg: '#e0f2fe' }, 52)];
const zile = (chei) => cu(ZILE, chei, { lumina: true, bg: '#fde68a' });
const LISTA = [
  { k: 'lt', w: '📚 Cărțile mele', box: true, bg: '#fde68a', m: 26, x: 312, y: 60 },
  ...coloanaCuv([
    ['l1', 'Ursul păcălit de vulpe ⭐⭐⭐⭐'],
    ['l2', 'Rățușca cea urâtă ⭐⭐⭐⭐⭐'],
    ['l3', 'Aventurile lui Pinocchio: o citesc acum 📖'],
  ], 150, { m: 20, bg: '#e0f2fe' }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum ținem un jurnal de lectură. Un cititor bun nu doar citește, ci se și gândește la ce a citit.', s: { obiecte: [{ k: 'je', e: '📓', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am mai completat fișe pentru cărți. Jurnalul de lectură e același lucru?' },
  { c: 'B', poza: 'arata', t: 'Seamănă, dar nu e la fel. Fișa cărții are doar datele cărții. Jurnalul de lectură e personal: scrii și ce ai simțit, ce te-a mirat, ce ai învățat. Îl ții în timp, carte după carte.', s: { obiecte: FISA_JURNAL } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. Autorul a scris cartea, iar ilustratorul a făcut desenele. Rezumatul spune pe scurt întâmplările principale. Citatul este un fragment copiat exact din carte.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Cine a făcut desenele dintr-o carte?', rostit: null, var: ['ilustratorul', 'autorul', 'personajul'], corect: 'ilustratorul', bine: 'Corect! Ilustratorul face ilustrațiile, adică desenele. Uneori, autorul și ilustratorul sunt aceeași persoană.', rau: 'Autorul scrie textul. Desenele le face ilustratorul. Uneori, același om face și una, și alta.' }, s: { obiecte: lumina(TERMENI, 't2') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O pagină de jurnal are trei părți. Despre carte: titlul, autorul, ilustratorul, data. Despre poveste: personajele, locul și timpul, rezumatul. Despre mine: citatul preferat, cuvintele noi, părerea și recomandarea.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Completăm o pagină împreună. Am citit Rățușca cea urâtă, de Hans Christian Andersen, un scriitor din Danemarca. Datele cărții le găsim pe copertă și pe prima pagină. Notăm și zilele în care am citit-o.', s: { obiecte: lumina(PAGINA, ['r1', 'r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Personajul principal este cel despre care e povestea: puiul cel urât. Personajele secundare apar mai rar și îl ajută sau îl încurcă: mama rață, celelalte rațe, lebedele.', s: { obiecte: lumina(PAGINA, ['r4', 'r5']) } },
  { c: 'B', q: { text: 'Cine este personajul principal în Rățușca cea urâtă?', rostit: null, var: ['puiul cel urât', 'mama rață', 'Andersen'], corect: 'puiul cel urât', bine: 'Corect! Toată povestea urmărește drumul puiului. Mama rață apare doar din când în când, iar Andersen este autorul.', rau: 'Andersen este autorul, iar mama rață apare doar uneori. Povestea e despre puiul cel urât: el e personajul principal.' }, s: { obiecte: lumina(PAGINA, 'r4') } },
  { c: 'B', poza: 'arata', t: 'Locul și timpul: povestea începe vara, la țară, și se încheie în primăvara următoare. Acum, rezumatul. Îl scriem cu cuvintele noastre și în ordinea întâmplărilor.', s: { obiecte: lumina(PAGINA, 'r6') } },
  { c: 'B', poza: 'arata', t: 'Un pui de rață, mare și cenușiu, e batjocorit de toți. Fuge de acasă și trece singur prin iarna grea. Primăvara se vede în apă și descoperă că a devenit o lebădă frumoasă.', s: { obiecte: REZUMAT } },
  { c: 'B', q: { text: 'Ce înseamnă să scrii rezumatul cu cuvintele tale?', rostit: null, var: ['spun pe scurt, în felul meu', 'copiez fraze din carte', 'scriu doar titlul'], corect: 'spun pe scurt, în felul meu', bine: 'Bravo! Când povestești cu cuvintele tale, arăți că ai înțeles. Copiatul arată doar că știi să scrii.', rau: 'Rezumatul nu se copiază. Spui pe scurt, cu cuvintele tale, ce s-a întâmplat. Așa arăți că ai înțeles.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Partea despre mine începe cu citatul, fragmentul care te-a atins cel mai mult. Îl copiezi exact, îl pui între ghilimele și notezi pagina, ca să-l găsești din nou.', s: { obiecte: lumina(DESPRE_MINE, ['c1', 'c2']) } },
  { c: 'C', poza: 'gandeste', t: 'Ce fragment aleg? Pe cel mai lung?' },
  { c: 'B', poza: 'arata', t: 'Nu lungimea contează, ci ce înseamnă pentru tine. Eu am ales: Nu contează că te-ai născut într-o curte de rațe, dacă ai fost într-un ou de lebădă. Apoi notez cuvintele noi: batjocorit înseamnă luat în râs cu răutate.', s: { obiecte: lumina(DESPRE_MINE, ['c1', 'c2', 'c3']) } },
  { c: 'B', poza: 'arata', t: 'Urmează părerea mea. Nu ajunge să scrii frumoasă sau urâtă. Spui ce ți-a plăcut sau nu și de ce, ce ai simțit și când, ce te-a mirat, ce ai învățat.', s: { obiecte: PARERE } },
  { c: 'C', poza: 'gandeste', t: 'Am simțit tristețe când rățușca era alungată de toți. Am învățat că nu judecăm pe nimeni după cum arată.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus ce ai simțit și ce ai învățat. La sfârșit vine recomandarea: cui i-ar plăcea cartea. Eu o recomand celor care s-au simțit vreodată singuri și îi dau cinci stele.', s: { obiecte: lumina(DESPRE_MINE, ['c4', 'c5', 'c6']) } },
  { c: 'B', q: { text: 'Care părere este argumentată?', rostit: null, var: ['Mi-a plăcut, pentru că rățușca nu renunță.', 'A fost frumoasă.', 'Mi-a plăcut mult de tot.'], corect: 'Mi-a plăcut, pentru că rățușca nu renunță.', bine: 'Corect! O părere argumentată are un motiv, aici după pentru că. Celelalte spun doar ce simți, nu și de ce.', rau: 'A argumenta înseamnă a da un motiv. Doar prima părere spune de ce: pentru că rățușca nu renunță.' } },
  { c: 'B', q: { text: 'Cum scriem citatul în jurnal?', rostit: null, var: ['exact, între ghilimele', 'cu alte cuvinte', 'fără niciun semn'], corect: 'exact, între ghilimele', bine: 'Bravo! Ghilimelele arată că aceste cuvinte sunt ale autorului, nu ale noastre. Iar pagina ne ajută să-l regăsim.', rau: 'Citatul se copiază exact și se pune între ghilimele, ca să se vadă că sunt cuvintele autorului.' }, s: { obiecte: lumina(DESPRE_MINE, ['c1', 'c2']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: confundăm autorul cu personajul. Autorul este un om real, care a scris cartea. Personajele trăiesc doar în poveste, chiar dacă povestea poartă numele lor.', s: { obiecte: capcana('✍️', 'Autorul: Rățușca', '#fecdd3') } },
  { c: 'B', q: { text: 'Ana a scris la autor: Rățușca. Ce a greșit?', rostit: null, var: ['Rățușca e personaj', 'nimic', 'a scris data greșit'], corect: 'Rățușca e personaj', bine: 'Corect! Rățușca e personajul principal. Autorul este Hans Christian Andersen, omul care a scris povestea.', rau: 'Rățușca trăiește doar în poveste, e personaj. Autorul este Hans Christian Andersen.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: rezumatul prea lung. Dacă povestești fiecare amănunt, nu mai e rezumat. Păstrăm doar întâmplările fără de care povestea n-ar avea sens.', s: { obiecte: capcana('📜', 'Rezumatul: trei, patru propoziții', '#fde68a') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: rezumatul copiat de pe internet sau de la un coleg. Jurnalul e al tău. Dacă îl copiezi, nu mai arată ce ai înțeles tu, iar cuvintele nu sunt ale tale.', s: { obiecte: capcana('📋', 'Copiat de la altcineva', '#fecdd3') } },
  { c: 'B', q: { text: 'Care propoziție este doar un amănunt, nu o întâmplare principală?', rostit: null, var: ['Era o zi frumoasă de vară.', 'Puiul fuge de acasă.', 'Puiul devine lebădă.'], corect: 'Era o zi frumoasă de vară.', bine: 'Bravo! Fără vremea frumoasă, povestea are tot sens. Fără fuga puiului sau fără finalul cu lebăda, nu.', rau: 'Fuga puiului și transformarea în lebădă sunt întâmplări principale. Vremea frumoasă este doar un amănunt.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: părerea fără motiv. Poți scrie că o carte nu ți-a plăcut, dacă spui de ce. O părere sinceră și argumentată valorează mai mult decât o laudă goală.', s: { obiecte: capcana('💭', 'Nu mi-a plăcut finalul, pentru că …', '#bbf7d0') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O carte lungă nu se citește într-o zi. Atunci jurnalul are însemnări pe zile. Matei citește Aventurile lui Pinocchio, de Carlo Collodi. În prima zi notează data, câte pagini a citit și ce s-a întâmplat.', s: { obiecte: zile(['d1', 'd2']) } },
  { c: 'B', poza: 'arata', t: 'Apoi notează o întrebare: ce boacăne va face Pinocchio? A doua zi află că Pinocchio spune o minciună, iar nasul îi crește. Atunci face o predicție, cu cred că și pentru că.', s: { obiecte: zile(['d3', 'd5', 'd6']) } },
  { c: 'B', q: { text: 'Ce poate nota Matei la sfârșitul unei zile de lectură?', rostit: null, var: ['o întrebare sau o predicție', 'finalul, ghicit la noroc', 'paginile necitite'], corect: 'o întrebare sau o predicție', bine: 'Corect! Întrebările și predicțiile îl fac curios să citească mai departe, iar a doua zi verifică dacă a avut dreptate.', rau: 'Ce nu a citit încă nu poate povesti. Dar poate nota o întrebare sau o predicție, pe care o verifică a doua zi.' } },
  { c: 'C', poza: 'gandeste', t: 'Și când termin toată cartea, ce fac cu însemnările?' },
  { c: 'B', poza: 'arata', t: 'Atunci scrii pagina întreagă: despre carte, despre poveste și despre tine. Însemnările te ajută la rezumat. Apoi adaugi titlul în lista cărților tale. Când lista crește, vezi cât de mult ai citit.', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'Un coleg nu știe ce carte să citească. Cum îl ajută jurnalul tău?', rostit: null, var: ['îi recomand o carte notată', 'îi dau jurnalul de copiat', 'nu îl ajută deloc'], corect: 'îi recomand o carte notată', bine: 'Bravo! În jurnal ai notele și recomandările tale. Poți să-i spui ce carte i s-ar potrivi și de ce.', rau: 'Jurnalul nu se copiază. Dar notele și recomandările din el te ajută să-i spui colegului ce carte i s-ar potrivi.' }, s: { obiecte: lumina(LISTA, 'l2') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ținem un jurnal de lectură.', s: { obiecte: [], card: { titlu: '⭐ Jurnalul de lectură', randuri: ['Despre carte: titlul, autorul, ilustratorul, data.', 'Despre poveste: personaje, loc, timp, rezumat.', 'Despre mine: citatul, cuvinte noi, părerea argumentată.', 'Rezumatul îl scriu pe scurt, cu cuvintele mele.', 'La o carte lungă, scriu însemnări pe zile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pagina de jurnal are trei părți: despre carte, despre poveste și despre mine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cine a făcut desenele dintr-o carte?', null, 'ilustratorul', ['autorul', 'cititorul'], 'Autorul scrie, ilustratorul desenează.'),
    b('În ce parte a jurnalului scriem personajele?', null, 'despre poveste', ['despre carte', 'despre mine']),
    b('Ce este rezumatul?', null, 'întâmplările principale, pe scurt', ['toată povestea, cuvânt cu cuvânt', 'părerea mea'], 'Rezumatul păstrează doar întâmplările principale.'),
    // mediu
    e('Ce este un citat?', null, 'un fragment copiat exact', ['o părere despre carte', 'un cuvânt nou'], 'Citatul se copiază exact din carte.'),
    e('Ce semne punem la începutul și la sfârșitul unui citat?', null, 'ghilimelele', ['parantezele', 'semnul întrebării'], 'Ghilimelele arată că sunt cuvintele autorului.'),
    e('Care propoziție este un amănunt, nu o întâmplare principală?', null, 'Rățușca avea pene cenușii.', ['Rățușca devine lebădă.', 'Rățușca fuge de acasă.'], 'Fără amănunte, povestea are tot sens.'),
    // de gândire
    e('Mihai a scris la autor: Pinocchio. Ce a greșit?', null, 'a scris personajul la autor', ['nimic', 'a scris titlul greșit'], 'Autorul este omul care a scris cartea: Carlo Collodi.'),
    e('Care părere este cea mai potrivită într-un jurnal?', null, 'Nu mi-a plăcut finalul, pentru că a fost grăbit.', ['A fost frumoasă.', 'Nu știu.'], 'O părere bună e sinceră și are un motiv.'),
  ];
}
