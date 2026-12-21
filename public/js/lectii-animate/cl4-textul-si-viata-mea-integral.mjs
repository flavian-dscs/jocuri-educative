// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre legăturile dintre text și
// experiențele proprii – ce știm deja (ce face și ce simte personajul, aflat din text); termenii (experiența proprie,
// a asocia, elementul din text); ce putem lega (o întâmplare, un sentiment, felul de a fi al unui personaj, un loc,
// un obiect, o problemă) și cuvintele care pornesc legătura („Asta îmi amintește de…”, „Și eu…”, „La fel ca…”,
// „Spre deosebire de…”); legătura în trei pași („În text…”, „Asta îmi amintește de…”, „De aceea înțeleg…”);
// legătura de adâncime și legătura de suprafață; asemănări și deosebiri (tabelul, diagrama cu două cercuri);
// „Dacă aș fi în locul personajului…” și ce învăț din text pentru viața mea; jurnalul cu două coloane (citatul din
// text și gândul meu); capcane (povestea mea acoperă textul, personajul simte exact ca mine, legătura fără element din
// text); alegem noi ce amintiri povestim și vorbim cu un adult de încredere; aplicăm pe un text nou; legături cu alte
// texte și cu lumea. Programa: CS 3.2 „asocierea elementelor descoperite în textul citit cu experiențe proprii”.
// Texte originale: „Avionul de hârtie” și „Partida pierdută”, de Bipo.
// Variantele De bază și Completă: cl4-textul-si-viata-mea(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-textul-si-viata-mea-integral', baza: 'cl4-textul-si-viata-mea', titlu: 'Textul și viața mea: legături cu experiențele proprii', icon: '🔗', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-textul-si-viata-mea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce înseamnă să asociez', 'Ce putem lega', 'Legătura în trei pași', 'Asemănări și deosebiri', 'În locul personajului', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_A = '#bfdbfe', C_V = '#bbf7d0', C_G = '#fde68a', C_R = '#fecdd3', C_C = '#e0f2fe';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const cutie = (k, w, x, y, bg = C_G, m = 20, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const emoji = (e, x = 312, y = 100, m = 90, k = 'em') => ({ k, e, x, y, m });
const ob = (k, e, l, x, y = 140, m = 60) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });

const titlu = { k: 'tt', w: 'Avionul de hârtie', x: 312, y: 34, m: 26, c: C_G };
const A1 = [titlu, ...coloanaCuv([
  ['a0', 'Sergiu s-a mutat cu părinții într-un oraș nou.'],
  ['a1', 'Prietenul lui cel mai bun, Andrei, rămăsese departe.'],
  ['a2', 'În prima zi la noua școală, s-a așezat în ultima bancă'],
  ['a3', 'și n-a vorbit cu nimeni. Se gândea numai la Andrei.'],
], 100, { m: 17 }, 62), emoji('🏙️', 312, 340, 50, 'oras')];
const A2 = [titlu, ...coloanaCuv([
  ['a4', 'În pauză, un băiat cu ochelari s-a apropiat de el:'],
  ['a5', '– Mă cheamă Ionuț. Tu știi să faci avioane din hârtie?'],
  ['a6', 'Sergiu a îndoit o foaie, iar avionul a zburat până la catedră.'],
  ['a7', 'Toată clasa a vrut apoi să învețe de la el.'],
  ['a8', 'Seara, i-a scris lui Andrei: „Mi-e dor de tine,'],
  ['a9', 'dar aici am găsit un prieten nou.”'],
], 84, { m: 16 }, 50)];

const TERMENI = coloanaCuv([
  ['m1', '🧒 experiența proprie: ce am trăit eu'],
  ['m2', '🔗 a asocia: a lega în gând două lucruri'],
  ['m3', '📖 elementul din text: ce leg din text'],
], 90, { m: 21, bg: C_C }, 100);
const ELEMENTE = [
  ob('el1', '🎬', 'o întâmplare', 80, 110), ob('el2', '💛', 'un sentiment', 196, 110), ob('el3', '🧑', 'un personaj', 312, 110),
  ob('el4', '🏫', 'un loc', 428, 110), ob('el5', '✈️', 'un obiect', 544, 110),
  cutie('el6', 'Ce element din text îmi amintește de ceva trăit?', 312, 280, C_G, 19),
];
const INCEPUTURI = coloanaCuv([
  ['in1', 'Asta îmi amintește de …'],
  ['in2', 'Și eu …'],
  ['in3', 'La fel ca personajul, …'],
  ['in4', 'Spre deosebire de personaj, …'],
], 80, { m: 22, bg: C_V }, 74);
const TREI = (a, b, c) => [
  cutie('t1', a, 312, 70, C_A, 18, '1. elementul din text'),
  cutie('t2', b, 312, 190, C_V, 18, '2. amintirea mea'),
  cutie('t3', c, 312, 310, C_G, 18, '3. ce înțeleg mai bine'),
];
const TREI_GOL = TREI('În text, …', 'Asta îmi amintește de …', 'De aceea înțeleg …');
const RADU = TREI('În text, Sergiu stă singur în ultima bancă.', 'Asta îmi amintește de prima mea zi în tabără.', 'De aceea înțeleg cât de străin se simțea.');
const ADANC = [
  emoji('🌊', 110, 110, 70, 'ad1'), cutie('ad2', 'De adâncime: sentimentul, problema, alegerea', 360, 110, C_V, 18),
  emoji('🫧', 110, 270, 70, 'ad3'), cutie('ad4', 'De suprafață: un nume, un obiect, o culoare', 360, 270, C_C, 18),
];
const TABEL = [
  cutie('h1', 'La fel', 170, 60, C_V, 24), cutie('h2', 'Diferit', 454, 60, C_R, 24),
  cutie('a1', 'm-am mutat într-o casă nouă', 170, 150, '#fff', 16), cutie('a2', 'eu am rămas la aceeași școală', 454, 150, '#fff', 16),
  cutie('b1', 'mi-a fost dor de cineva', 170, 230, '#fff', 16), cutie('b2', 'mie mi-a fost dor de bunici', 454, 230, '#fff', 16),
  cutie('c1', 'am găsit un prieten nou', 170, 310, '#fff', 16), cutie('c2', 'eu l-am găsit la fotbal', 454, 310, '#fff', 16),
];
const CERCURI = [
  { k: 'o1', e: '⭕', x: 230, y: 170, m: 230 }, { k: 'o2', e: '⭕', x: 394, y: 170, m: 230 },
  cutie('o3', 'Sergiu', 150, 40, C_A, 20), cutie('o4', 'eu', 474, 40, C_V, 20),
  cutie('o5', 'oraș nou', 150, 170, '#fff', 15), cutie('o6', 'dor', 312, 150, C_G, 17), cutie('o7', 'prieten nou', 312, 200, C_G, 15), cutie('o8', 'aceeași școală', 474, 170, '#fff', 15),
  cutie('o9', 'la mijloc: ce e la fel', 312, 340, C_G, 18),
];
const JURNAL = [
  cutie('j0', 'Jurnalul cu două coloane', 312, 40, C_G, 24),
  cutie('j1', 'Din text', 160, 110, C_A, 22), cutie('j2', 'Gândul meu', 464, 110, C_V, 22),
  cutie('j3', '„Mi-e dor de tine, dar aici am găsit un prieten nou.”', 160, 220, '#fff', 14),
  cutie('j4', 'Mi-amintesc de vara la bunici: dor și bucurie deodată.', 464, 220, '#fff', 14),
];
const capcana = (e, w, bg = C_R) => [emoji(e, 312, 110, 90, 'cpe'), cutie('cpw', w, 312, 260, bg, 19)];
const titluP = { k: 'tp', w: 'Partida pierdută', x: 312, y: 40, m: 26, c: C_G };
const P = [titluP, ...coloanaCuv([
  ['p0', 'La concursul de șah, Ilinca a pierdut prima partidă.'],
  ['p1', 'A plâns puțin, în spatele sălii, ca să n-o vadă nimeni.'],
  ['p2', 'Antrenorul i-a spus: – Din fiecare partidă pierdută'],
  ['p3', 'înveți o mutare nouă.'],
  ['p4', 'La partida următoare, Ilinca a zâmbit și a câștigat.'],
], 100, { m: 16 }, 58), emoji('♟️', 560, 370, 40, 'pa')];
const TREI_LEG = [
  ob('l1', '🧒', 'text și viața mea', 110, 130, 70), ob('l2', '📚', 'text și alt text', 312, 130, 70), ob('l3', '🌍', 'text și lumea', 514, 130, 70),
  cutie('l4', 'Toate ne ajută să înțelegem mai bine textul.', 312, 290, C_G, 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre legăturile dintre un text și viața ta: ce putem lega, cum facem o legătură bună și cum ne ajută ea să înțelegem mai bine ce citim.', s: { obiecte: [emoji('🔗', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori, când citesc, îmi spun: asta mi s-a întâmplat și mie!' },
  { c: 'B', poza: 'arata', t: 'Exact despre asta vorbim azi. Când legi ce citești de ce ai trăit, textul devine mai aproape de tine, iar personajele par prieteni pe care îi înțelegi.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Știi să afli ce face un personaj și ce simte el, din gesturile, vorbele și faptele lui. Azi adăugăm ceva nou: amintirile tale.', s: { obiecte: [ob('w1', '🏃', 'ce face', 160, 150, 80), ob('w2', '💛', 'ce simte', 464, 150, 80)] } },
  { c: 'B', q: { text: 'Un personaj își mușcă buzele și privește în pământ. Ce simte, probabil?', var: ['rușine sau tristețe', 'bucurie mare', 'nimic'], corect: 'rușine sau tristețe', bine: 'Corect! Gesturile ne arată ce simte personajul, chiar dacă textul nu spune pe nume.', rau: 'Privirea în pământ și buzele mușcate nu arată bucurie. Arată rușine sau tristețe.' } },

  // Ce înseamnă să asociez
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată termenii lecției. Experiența proprie este ce ai trăit chiar tu. A asocia înseamnă a lega în gând două lucruri. Noi asociem un element din text cu o experiență proprie.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Care dintre acestea este o experiență proprie?', var: ['excursia mea la munte', 'capitala Franței', 'tabla înmulțirii'], corect: 'excursia mea la munte', bine: 'Corect! Excursia ai trăit-o tu: ai văzut, ai auzit, ai simțit. Celelalte sunt lucruri învățate.', rau: 'Capitala Franței și tabla înmulțirii le înveți. O experiență proprie este trăită de tine, ca o excursie la munte.' }, s: { obiecte: cu(TERMENI, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ascultă un text scris de mine, Avionul de hârtie. Sergiu s-a mutat cu părinții într-un oraș nou. Prietenul lui cel mai bun, Andrei, rămăsese departe. În prima zi la noua școală, s-a așezat în ultima bancă și n-a vorbit cu nimeni. Se gândea numai la Andrei.', s: { obiecte: A1 } },
  { c: 'B', poza: 'arata', t: 'În pauză, un băiat cu ochelari s-a apropiat de el: Mă cheamă Ionuț. Tu știi să faci avioane din hârtie? Sergiu a îndoit o foaie, iar avionul a zburat până la catedră. Toată clasa a vrut apoi să învețe de la el. Seara, i-a scris lui Andrei: Mi-e dor de tine, dar aici am găsit un prieten nou.', s: { obiecte: A2 } },
  { c: 'C', poza: 'bucuros', t: 'Și eu am schimbat clasa anul trecut! Știu cum e să nu cunoști pe nimeni.' },
  { c: 'B', poza: 'bucuros', t: 'Vezi? Tocmai ai asociat ceva din text cu o experiență proprie. Asta e prima legătură a lecției noastre.' },

  // Ce putem lega
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce putem lega din text? O întâmplare, ca mutarea. Un sentiment, ca dorul de Andrei. Felul de a fi al unui personaj, ca prietenia lui Ionuț. Un loc, ca ultima bancă. Sau un obiect, ca avionul de hârtie.', s: { obiecte: ELEMENTE } },
  { c: 'B', q: { text: '„Și mie mi-a fost dor de un prieten care s-a mutat.” Ce element din text a legat elevul?', rostit: 'Și mie mi-a fost dor de un prieten care s-a mutat. Ce element din text a legat elevul?', var: ['un sentiment', 'un obiect', 'un loc'], corect: 'un sentiment', bine: 'Bravo! Dorul este un sentiment. A legat dorul lui Sergiu de dorul pe care l-a simțit el însuși.', rau: 'Dorul nu e nici obiect, nici loc. Este un sentiment, același pe care îl are Sergiu.' }, s: { obiecte: cu(ELEMENTE, 'el2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Legătura pornește cu câteva cuvinte potrivite. Asta îmi amintește de. Și eu. La fel ca personajul. Spre deosebire de personaj.', s: { obiecte: INCEPUTURI } },
  { c: 'B', q: { text: 'Ce cuvinte folosim când ceva din viața noastră e diferit de text?', var: ['Spre deosebire de personaj', 'La fel ca personajul', 'Și eu'], corect: 'Spre deosebire de personaj', bine: 'Corect! Spre deosebire de arată o deosebire.', rau: 'Cuvintele la fel ca și cuvintele și eu arată ce e asemănător. Pentru ce e diferit spunem: spre deosebire de personaj.' }, s: { obiecte: cu(INCEPUTURI, 'in4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Spre deosebire de Sergiu, eu nu m-am mutat niciodată. Atunci n-am nicio legătură cu textul?' },
  { c: 'B', poza: 'arata', t: 'Ba da! Poate n-ai trăit mutarea, dar ai simțit dor de cineva sau ai fost nou într-un loc: într-o tabără, la un cerc, la un sport. Căutăm ce se potrivește, nu aceeași întâmplare.', s: { obiecte: cu(ELEMENTE, 'el2', { lumina: true }) } },

  // Legătura în trei pași
  { cap: 4, c: 'B', poza: 'arata', t: 'O legătură completă are trei pași. Întâi numim elementul din text: În text. Apoi spunem amintirea: Asta îmi amintește de. La final, ce înțelegem mai bine: De aceea înțeleg.', s: { obiecte: TREI_GOL } },
  { c: 'B', poza: 'arata', t: 'Uite cum a făcut Radu, un elev de clasa a patra. În text, Sergiu stă singur în ultima bancă. Asta îmi amintește de prima mea zi în tabără. De aceea înțeleg cât de străin se simțea.', s: { obiecte: RADU } },
  { c: 'B', q: { text: 'Mihai a spus elementul din text și amintirea lui, apoi s-a oprit. Ce pas lipsește?', var: ['ce înțeleg mai bine', 'amintirea mea', 'elementul din text'], corect: 'ce înțeleg mai bine', bine: 'Corect! Al treilea pas, De aceea înțeleg, întoarce legătura la text. Fără el, rămâne doar o poveste despre noi.', rau: 'Mihai are deja elementul și amintirea. Lipsește al treilea pas: De aceea înțeleg.' }, s: { obiecte: cu(TREI_GOL, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Legăturile nu sunt toate la fel de bune. O legătură de adâncime atinge sentimentul, problema sau alegerea personajului. Una de suprafață se oprește la un nume, un obiect sau o culoare. Nu e greșită, dar ne ajută mai puțin.', s: { obiecte: ADANC } },
  { c: 'B', q: { text: 'Care legătură este de adâncime?', var: ['Și eu m-am simțit singur printre străini.', 'Și eu am un coleg Ionuț.', 'Și eu am ochelari.'], corect: 'Și eu m-am simțit singur printre străini.', bine: 'Bravo! Ea atinge chiar ce simte Sergiu, adică problema lui din text.', rau: 'Numele colegului și ochelarii sunt doar amănunte. Singurătatea printre străini este chiar ce simte Sergiu.' }, s: { obiecte: ADANC } },
  { c: 'C', poza: 'bucuros', t: 'În text, toată clasa vrea să învețe de la Sergiu. Asta îmi amintește de ziua când i-am învățat pe colegi un joc nou. De aceea înțeleg că Sergiu s-a simțit, în sfârșit, acasă.', s: { obiecte: lumina(A2, 'a7') } },

  // Asemănări și deosebiri
  { cap: 5, c: 'B', poza: 'arata', t: 'Când facem o legătură, comparăm. Căutăm asemănările, adică ce e la fel, și deosebirile, adică ce e diferit. Le putem așeza într-un tabel cu două coloane, ca acesta, făcut de Dan.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Sergiu și-a găsit un prieten la școală, Dan la fotbal. Ce este aceasta?', var: ['o deosebire', 'o asemănare'], corect: 'o deosebire', bine: 'Corect! Amândoi și-au găsit un prieten, dar în locuri diferite. Locul diferit face din aceasta o deosebire.', rau: 'Locurile sunt diferite: școala și fotbalul. Ce e diferit se numește deosebire.' }, s: { obiecte: cu(TABEL, 'c2', { lumina: true, bg: C_R }) } },
  { c: 'B', poza: 'arata', t: 'Le mai putem așeza în două cercuri care se suprapun. În cercul din stânga scriem ce ține doar de personaj, în cel din dreapta, ce ține doar de mine. La mijloc, unde cercurile se întâlnesc, scriem ce e la fel.', s: { obiecte: CERCURI } },
  { c: 'B', q: { text: 'Unde scriem, în cele două cercuri, ce avem la fel cu personajul?', var: ['la mijloc, unde se întâlnesc', 'doar în cercul personajului', 'sub cercuri'], corect: 'la mijloc, unde se întâlnesc', bine: 'Bravo! Partea comună a cercurilor este pentru asemănări.', rau: 'Fiecare cerc are ce e doar al lui. Ce e la fel stă la mijloc, unde cercurile se întâlnesc.' }, s: { obiecte: cu(CERCURI, ['o6', 'o7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Comparația ne ajută să vedem că oamenii trec prin lucruri asemănătoare, chiar dacă viețile lor sunt diferite. Așa îi înțelegem mai bine și pe personaje, și pe colegii noștri.' },

  // În locul personajului
  { cap: 6, c: 'B', poza: 'arata', t: 'Putem să ne punem și în locul personajului: Dacă aș fi în locul lui Sergiu, aș… Ca să răspundem bine, pornim de la ce trăiește el în text, nu doar de la ce ne-ar plăcea nouă.', s: { obiecte: [cutie('ln1', 'Dacă aș fi în locul lui …,', 312, 120, C_G, 24), cutie('ln2', 'aș … , pentru că în text …', 312, 220, C_V, 24)] } },
  { c: 'B', q: { text: 'Care răspuns pornește de la text?', var: ['Aș vorbi cu Ionuț, pentru că el a venit primul spre mine.', 'Aș pleca acasă, pentru că nu-mi place școala.', 'Aș face o prăjitură.'], corect: 'Aș vorbi cu Ionuț, pentru că el a venit primul spre mine.', bine: 'Corect! Răspunsul se sprijină pe ce se întâmplă în text.', rau: 'Celelalte răspunsuri nu au legătură cu ce trăiește Sergiu. Ionuț vine spre el: asta e în text.' } },
  { c: 'B', poza: 'arata', t: 'Ne mai întrebăm: ce învăț eu din text pentru viața mea? Din Avionul de hârtie, putem învăța că și într-un loc nou ne putem găsi prieteni, mai ales dacă facem primul pas, ca Ionuț.', s: { obiecte: lumina(A2, ['a4', 'a5']) } },
  { c: 'B', poza: 'arata', t: 'Ca să nu uităm legăturile, folosim jurnalul cu două coloane. În stânga scriem un citat din text. În dreapta, gândul sau amintirea noastră.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Ce scriem în coloana din stânga a jurnalului?', var: ['un citat din text', 'amintirea mea', 'numele meu'], corect: 'un citat din text', bine: 'Bravo! Citatul din stânga ne arată de unde a pornit gândul din dreapta.', rau: 'În dreapta scriem amintirea și gândul nostru. În stânga punem un citat din text.' }, s: { obiecte: cu(JURNAL, ['j1', 'j3'], { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: povestea mea acoperă textul. Pornești de la Sergiu și ajungi să povestești toată vacanța ta. O legătură bună se întoarce mereu la text.', s: { obiecte: capcana('🏖️', 'Am plecat la mare, apoi la bunici, apoi…') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: crezi că personajul simte exact ca tine. Poate ție nu ți-ar fi greu într-o școală nouă. Asta nu înseamnă că lui Sergiu nu i-a fost. Textul spune clar că stătea singur și nu vorbea.', s: { obiecte: lumina(A1, ['a2', 'a3']) } },
  { c: 'B', q: { text: 'Ioanei îi place să cunoască oameni noi. Ce poate spune despre Sergiu?', var: ['Lui i-a fost greu, textul o arată.', 'Nici lui nu i-a fost greu.', 'Sergiu s-a prefăcut.'], corect: 'Lui i-a fost greu, textul o arată.', bine: 'Bravo! Ce simte personajul aflăm din text, nu din ce simțim noi.', rau: 'Ce simte Sergiu aflăm din text: stătea singur și nu vorbea cu nimeni. Lui i-a fost greu.' }, s: { obiecte: lumina(A1, ['a2', 'a3']) } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: legătura fără element din text. Dacă spui Asta îmi amintește de pisica mea, dar în text nu e nimic despre animale, legătura nu se sprijină pe nimic.', s: { obiecte: capcana('🐈', 'Asta îmi amintește de pisica mea.') } },
  { c: 'B', poza: 'arata', t: 'Și ceva despre tine. Tu alegi ce amintire spui cu voce tare. Una tristă sau foarte personală o poți păstra în gând, iar legătura te ajută la fel. Dacă o amintire te apasă, vorbește cu un adult în care ai încredere.', s: { obiecte: capcana('🤝', 'Eu aleg ce povestesc.', C_V) } },
  { c: 'B', q: { text: 'Un text îți amintește de ceva trist, despre care nu vrei să vorbești. Ce faci?', var: ['păstrez amintirea pentru mine', 'trebuie s-o spun tuturor', 'nu mai citesc nimic'], corect: 'păstrez amintirea pentru mine', bine: 'Așa e! Legătura te ajută să înțelegi textul și în gând. Iar dacă amintirea te apasă, poți vorbi cu un adult de încredere.', rau: 'Nimeni nu te poate obliga să spui orice amintire și nici nu trebuie să te oprești din citit. O poți păstra pentru tine.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm pe un text nou, Partida pierdută. La concursul de șah, Ilinca a pierdut prima partidă. A plâns puțin, în spatele sălii, ca să n-o vadă nimeni. Antrenorul i-a spus: Din fiecare partidă pierdută înveți o mutare nouă. La partida următoare, Ilinca a zâmbit și a câștigat.', s: { obiecte: P } },
  { c: 'C', poza: 'gandeste', t: 'În text, Ilinca plânge după ce pierde. Asta îmi amintește de meciul de baschet pierdut de echipa mea. De aceea înțeleg de ce s-a ascuns: îi era greu să arate că e tristă.', s: { obiecte: lumina(P, 'p1') } },
  { c: 'B', q: { text: 'Ce a înțeles mai bine elevul, prin legătura lui?', var: ['de ce s-a ascuns Ilinca', 'regulile șahului', 'cum arată sala'], corect: 'de ce s-a ascuns Ilinca', bine: 'Bravo! Amintirea meciului pierdut l-a ajutat să înțeleagă ce simțea Ilinca.', rau: 'Legătura cu meciul pierdut îl ajută să înțeleagă sentimentul Ilincăi și de ce s-a ascuns.' }, s: { obiecte: lumina(P, 'p1') } },
  { c: 'B', poza: 'arata', t: 'Pe lângă legătura cu viața ta, poți face legături cu alte texte citite sau cu lumea din jur. Ilinca te poate duce cu gândul la alt personaj care n-a renunțat sau la sportivii care pierd și apoi câștigă.', s: { obiecte: TREI_LEG } },
  { c: 'B', q: { text: 'Mă gândesc la sportivii care pierd un meci și se antrenează pentru următorul. Ce fel de legătură fac?', var: ['text și lumea', 'text și viața mea', 'text și alt text'], corect: 'text și lumea', bine: 'Corect! Te-ai gândit la ce se întâmplă în lumea din jur.', rau: 'Sportivii nu sunt amintirea ta și nici alt text citit. Sunt din lumea din jur: legătura text și lumea.' }, s: { obiecte: cu(TREI_LEG, 'l3', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Asociez un element din text cu o experiență proprie.', 'Elementul: o întâmplare, un sentiment, un personaj, un loc, un obiect.', 'Trei pași: în text, asta îmi amintește de, de aceea înțeleg.', 'Legătura de adâncime atinge sentimentul sau problema.', 'Compar: asemănări și deosebiri, în tabel sau în cercuri.', 'Ce simte personajul aflu din text, nu din ce simt eu.', 'Eu aleg ce amintiri povestesc.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Experiența proprie: ce am trăit eu.', 'A asocia: a lega în gând două lucruri.', 'Asemănarea: ce e la fel.', 'Deosebirea: ce e diferit.', 'Jurnalul cu două coloane: citatul și gândul meu.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Experiența proprie este ce am trăit eu. A asocia înseamnă a lega în gând două lucruri.',
    'Pot lega din text o întâmplare, un sentiment, felul de a fi al unui personaj, un loc sau un obiect.',
    'Legătura are trei pași: „În text…”, „Asta îmi amintește de…”, „De aceea înțeleg…”.',
    'Legătura de adâncime atinge sentimentul, problema sau alegerea personajului; cea de suprafață, doar un nume sau un obiect.',
    'Compar viața mea cu textul: asemănări („La fel ca…”) și deosebiri („Spre deosebire de…”).',
    'Ce simte personajul aflu din text, nu din ce simt eu. Legătura se întoarce mereu la text.',
    'Pot face legături și cu alte texte citite și cu lumea din jur.',
    'Eu aleg ce amintiri povestesc. Dacă o amintire mă apasă, vorbesc cu un adult de încredere.',
  ],
  cuvinte: [
    { cuvant: 'experiență proprie', sens: 'ceva trăit chiar de mine' },
    { cuvant: 'a asocia', sens: 'a lega în gând două lucruri' },
    { cuvant: 'asemănare', sens: 'ce e la fel' },
    { cuvant: 'deosebire', sens: 'ce e diferit' },
    { cuvant: 'jurnal cu două coloane', sens: 'în stânga un citat din text, în dreapta gândul meu' },
  ],
  intrebari: [
    { q: 'Care sunt cei trei pași ai unei legături între text și viața mea?', r: '„În text…”, „Asta îmi amintește de…”, „De aceea înțeleg…”' },
    { q: '„Și eu am o bicicletă roșie, ca personajul.” Este o legătură de adâncime sau de suprafață?', r: 'de suprafață (un obiect, nu un sentiment sau o problemă)' },
    { q: 'Ce cuvinte folosești ca să arăți o deosebire?', r: '„Spre deosebire de…”' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Legătura pornește de la un element din text și ne ajută să înțelegem textul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă a asocia?', null, 'a lega în gând două lucruri', ['a citi foarte repede', 'a copia textul']),
    e('Care este o experiență proprie?', null, 'ziua când am învățat să înot', ['harta Europei', 'tabla împărțirii'], 'Experiența proprie este trăită chiar de tine.'),
    e('Cu ce cuvinte spunem ce înțelegem mai bine după legătură?', null, 'De aceea înțeleg', ['A fost odată', 'Sfârșit'], 'Al treilea pas întoarce legătura la text.'),
    e('Ce cuvinte arată o asemănare?', null, 'la fel ca', ['spre deosebire de', 'dar'], 'Asemănarea arată ce e la fel.'),
    // mediu
    e('Ce cuvinte arată o deosebire?', null, 'spre deosebire de', ['la fel ca', 'și eu'], 'Deosebirea arată ce e diferit.'),
    e('În text, Mihnea își caută cățelul pierdut. Care este o legătură de adâncime?', null, 'Și eu am fost trist după o pierdere.', ['Și eu am o lesă albastră.', 'Și vecinul meu e Mihnea.'], 'Legătura de adâncime atinge sentimentul personajului.'),
    e('În două cercuri care se suprapun, unde scriem asemănările?', null, 'la mijloc', ['în stânga', 'în afara cercurilor'], 'Partea comună e pentru ce e la fel.'),
    e('Ce scriem în coloana din dreapta a jurnalului cu două coloane?', null, 'gândul sau amintirea mea', ['un citat din text', 'titlul cărții']),
    e('Bogdan pornește de la text, dar apoi povestește doar despre vacanța lui. În ce capcană a căzut?', null, 'nu se mai întoarce la text', ['a citit prea încet', 'a ales un text greu'], 'O legătură bună se întoarce mereu la text.'),
    // de gândire
    e('Ție nu-ți e frică de întuneric. Personajul tremură într-o cameră întunecată. Ce simte personajul?', null, 'frică, așa arată textul', ['nimic, ca mine', 'bucurie'], 'Ce simte personajul aflăm din text, nu din ce simțim noi.'),
    e('O carte despre un copil care hrănește câini fără stăpân te face să te gândești la animalele fără stăpân din multe orașe. Ce legătură faci?', null, 'text și lumea', ['text și viața mea', 'text și alt text'], 'Când te gândești la ce se întâmplă în jurul nostru, legi textul de lume.'),
    e('Personajul din carte îmi amintește de Pinocchio, din altă carte. Ce legătură fac?', null, 'text și alt text', ['text și lumea', 'text și viața mea'], 'Ai legat textul de o altă carte citită.'),
    e('„Asta îmi amintește de pisica mea.” În text nu e niciun animal. Ce lipsește?', 'Asta îmi amintește de pisica mea. În text nu e niciun animal. Ce lipsește?', 'elementul din text', ['amintirea', 'nimic'], 'Legătura trebuie să pornească de la ceva din text.'),
    e('Un text îți amintește de ceva trist. Ce poți face?', null, 'păstrez amintirea pentru mine', ['trebuie s-o spun tuturor', 'nu mai citesc nimic'], 'Tu alegi ce povestești; poți vorbi cu un adult de încredere.'),
  ];
}
