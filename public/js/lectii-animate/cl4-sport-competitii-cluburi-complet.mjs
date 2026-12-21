// Educație fizică, clasa a IV-a (varianta Aprofundată): Competițiile sportive școlare și cluburile din apropiere. Ce
// face dintr-o întrecere o competiție (regulament, arbitri, clasament, premii, festivitatea); competițiile școlare și
// etapele lor; un calendar al competițiilor și al serbărilor (exemplu); marile competiții: campionatele, Jocurile
// Olimpice (inelele, deviza, flacăra) și Paralimpice; sursele informațiilor sportive; cum citim un clasament (trei
// puncte la victorie, unul la egal, ca exemplu de turneu); cum comentăm (fapte și păreri, cu respect); spectatorul
// corect; cluburile din apropiere: cum afli, ce întrebi, acordul părinților și adeverința medicului; capcane; aplicăm.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-competitii-cluburi-complet', baza: 'cl4-sport-competitii-cluburi', titlu: 'Competiții sportive școlare și cluburile din apropiere', icon: '🏆', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-competitii-cluburi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y, m = 80) => ({ k, e, l, x, y, m, cls: 'ingust' });
const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ELEMENTE = [ob('re', '📜', 'regulament', 104, 110), ob('ar', '🧑‍⚖️', 'arbitri', 260, 110), ob('cs', '📊', 'clasament', 416, 110), ob('pr', '🏅', 'premii', 520, 250), ob('fe', '🎉', 'festivitatea', 208, 250)];
const ETAPE = coloanaCuv([['e1', '🏫 etapa pe școală'], ['e2', '🏘️ etapa locală'], ['e3', '🗺️ etapa județeană'], ['e4', '🏅 etapa națională, după caz']], 70, { m: 22, bg: '#e0f2fe' }, 70);
const CALENDAR = coloanaCuv([['c1', '🍂 toamna: crosul școlii'], ['c2', '❄️ iarna: șah, tenis de masă'], ['c3', '🌷 primăvara: atletism, minifotbal'], ['c4', '🎭 iunie: serbarea, cu dansuri']], 70, { m: 21, bg: '#fef9c3' }, 68);
const INELE = [et('in', '🔵 🟡 ⚫ 🟢 🔴', 312, 130, '#f8fafc', 40), et('dev', 'Mai repede, mai sus, mai puternic – împreună', 312, 250, '#fef9c3', 18)];
const SURSE = [ob('tv', '📺', 'emisiuni sportive', 104, 120), ob('ra', '📻', 'radio', 208, 240), ob('zi', '📰', 'ziare', 312, 120), ob('av', '📌', 'avizierul școlii', 416, 240), ob('in', '💻', 'internet, cu părinții', 520, 120)];
const CLASAMENT = coloanaCuv([['t0', 'Turneul clasei (exemplu): câte 3 meciuri'], ['t1', '1. Șoimii – 7 puncte'], ['t2', '2. Delfinii – 4 puncte'], ['t3', '3. Lupii – 3 puncte'], ['t4', '4. Vulturii – 2 puncte'], ['t5', 'victorie 3 · egal 1 · înfrângere 0']], 40, { m: 20, bg: '#e0f2fe' }, 54);
const LOCURI = [ob('cl', '🏅', 'clubul sportiv școlar', 130, 110), ob('pa', '🎨', 'palatul copiilor', 312, 110), ob('ba', '🏊', 'bazinul', 494, 110), ob('pt', '⛸️', 'patinoarul', 208, 250), ob('sa', '🏀', 'sala de sport', 416, 250)];
const INTREB = coloanaCuv([['q1', 'Ce sporturi au?'], ['q2', 'De la ce vârstă primesc copii?'], ['q3', 'În ce zile și la ce oră?'], ['q4', 'Ce acte și ce echipament trebuie?']], 80, { m: 22, bg: '#fef9c3' }, 66);
const SPECTATOR = coloanaCuv([['s1', '👏 aplaud ambele echipe'], ['s2', '🙊 nu jignesc pe nimeni'], ['s3', '💺 stau la locul meu'], ['s4', '🗑️ las curat după mine']], 80, { m: 22, bg: '#dcfce7' }, 66);
const GRESELI = coloanaCuv([['x1', '❌ cred orice zvon'], ['x2', '❌ comentez cu jigniri'], ['x3', '❌ fluier și strig din tribună'], ['x4', '❌ aleg clubul doar după prieteni'], ['x5', '❌ renunț după un antrenament']], 60, { m: 20, bg: '#fee2e2' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Te-ai întrecut de multe ori cu colegii la ora de sport. Azi aflăm cum e organizată o competiție adevărată, ce competiții au școlile, cum urmărim și comentăm marile competiții și cum găsim un club sportiv aproape de casă.', s: { obiecte: [ob('cupa', '🏆', '', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'O ștafetă la ora de sport nu e tot o competiție?' },
  { c: 'B', poza: 'arata', t: 'E o întrecere, și e foarte bună! O competiție e o întrecere mai mare, organizată dinainte, cu mai multe echipe, cu reguli scrise și cu premii.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice competiție are un regulament, adică regulile scrise, are arbitri care le aplică și un clasament, adică ordinea participanților. La final sunt premii, iar festivitatea de premiere îi sărbătorește pe toți.', s: { obiecte: ELEMENTE } },
  { c: 'B', poza: 'arata', t: 'Competițiile școlare încep cu etapa pe școală. Cei mai buni merg la etapa locală, apoi la cea județeană, iar la unele sporturi există și o etapă națională.', s: { obiecte: ETAPE } },
  { c: 'B', q: { text: 'Ce este clasamentul?', var: ['ordinea participanților', 'regulile scrise', 'lista arbitrilor'], corect: 'ordinea participanților', bine: 'Corect! Clasamentul arată cine e primul, al doilea și așa mai departe.', rau: 'Regulile scrise formează regulamentul. Clasamentul arată ordinea participanților.' } },
  { c: 'B', poza: 'arata', t: 'Calendarul competițiilor arată când are loc fiecare întrecere. Iată un exemplu de calendar al unei școli. Tot în calendar apar și serbările, unde clasele prezintă dansuri sau exerciții de gimnastică.', s: { obiecte: CALENDAR } },
  { c: 'B', poza: 'arata', t: 'Pe lângă competițiile școlare, există campionate ale orașului, naționale, europene și mondiale. Cele mai cunoscute sunt Jocurile Olimpice, de vară și de iarnă. Fiecare are loc o dată la patru ani, iar între cele de vară și cele de iarnă sunt doi ani.', s: { obiecte: [ob('med', '🏅', 'Jocurile Olimpice', 312, 160, 120)] } },
  { c: 'B', poza: 'arata', t: 'Simbolul olimpic are cinci inele unite: albastru, galben, negru, verde și roșu. Ele arată cele cinci continente, unite prin sport. Deviza olimpică este: Mai repede, mai sus, mai puternic, împreună.', s: { obiecte: INELE } },
  { c: 'B', poza: 'arata', t: 'Flacăra olimpică se aprinde la Olimpia, în Grecia, unde aveau loc Jocurile Olimpice din Antichitate. După Jocurile Olimpice urmează Jocurile Paralimpice, la care concurează sportivii cu dizabilități.', s: { obiecte: [ob('fl', '🔥', 'flacăra olimpică', 200, 150, 100), ob('par', '♿', 'Jocurile Paralimpice', 424, 150, 100)] } },
  { c: 'B', q: { text: 'Câte inele are simbolul olimpic?', var: ['cinci', 'patru', 'șapte'], corect: 'cinci', bine: 'Bravo! Cinci inele, pentru cele cinci continente.', rau: 'Simbolul olimpic are cinci inele, câte unul pentru fiecare continent.' } },
  { c: 'B', poza: 'arata', t: 'Informațiile sportive le găsim la emisiunile sportive de la televizor și radio, în ziare, pe avizierul școlii și pe internet, împreună cu părinții. Cele mai sigure sunt site-urile oficiale ale școlii, ale clubului sau ale competiției.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Comentăm un eveniment sportiv când îl povestim. Un comentariu bun spune întâi faptele: ce competiție a fost, cine a jucat, scorul. Apoi spune părerea noastră, cu respect pentru ambele echipe.', s: { obiecte: [], creta: ['fapt: se poate verifica (scorul)', 'părere: ce credem noi (frumos, greu)'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care propoziție este o părere?', var: ['Portarul a apărat minunat.', 'Meciul s-a terminat 2 – 2.', 'Au jucat clasele a IV-a A și B.'], corect: 'Portarul a apărat minunat.', bine: 'Corect! Minunat spune ce credem noi, deci e o părere.', rau: 'Scorul și echipele se pot verifica: sunt fapte. Minunat spune ce credem noi: e o părere.' } },
  { c: 'B', poza: 'arata', t: 'Când urmărim un meci din tribună, suntem spectatori. Spectatorul corect aplaudă ambele echipe, nu jignește jucătorii sau arbitrii, stă la locul lui și lasă curat după el.', s: { creta: [], obiecte: SPECTATOR } },
  { c: 'B', poza: 'arata', t: 'Ca să te antrenezi regulat, poți merge la un club sportiv școlar, la palatul copiilor, la un bazin, la un patinoar sau la o sală de sport. Afli ce este aproape de tine de la profesorul de sport, de la avizier sau căutând împreună cu părinții.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Împreună cu părinții, întrebați: ce sporturi au, de la ce vârstă primesc copii, când sunt antrenamentele și ce trebuie. De obicei trebuie acordul părinților și o adeverință de la medic că poți face sport.', s: { obiecte: INTREB } },
  { c: 'B', q: { text: 'De ce îți trebuie o adeverință de la medic pentru club?', var: ['ca să știm că poți face efort în siguranță', 'ca să primești o medalie', 'ca să nu mai mergi la școală'], corect: 'ca să știm că poți face efort în siguranță', bine: 'Corect! Medicul verifică dacă inima și corpul tău sunt pregătite pentru antrenamente.', rau: 'Medicul confirmă că poți face efort în siguranță, la antrenamente regulate.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să citim un clasament. La turneul clasei, din exemplul nostru, patru echipe au jucat fiecare câte trei meciuri. O victorie aduce trei puncte, un egal un punct, iar o înfrângere zero puncte. Așa e și la multe turnee de fotbal.', s: { obiecte: CLASAMENT } },
  { c: 'B', q: { text: 'Delfinii au o victorie, un egal și o înfrângere. Câte puncte au?', var: ['4', '2', '3'], corect: '4', bine: 'Bravo! Trei puncte pentru victorie și unul pentru egal fac patru.', rau: 'Victoria aduce trei puncte, egalul unul, înfrângerea zero. Trei plus unu fac patru.' }, s: { obiecte: cu(CLASAMENT, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fii tu comentator. Povestește meciul în câteva propoziții: ce s-a jucat, cine, scorul, momentul cel mai frumos și un gest de fair-play.' },
  { c: 'C', poza: 'bucuros', t: 'Ieri, la cupa școlii, clasa noastră a jucat minifotbal cu a patra B. A fost trei la doi. Cel mai frumos a fost golul din final. Iar la sfârșit ne-am strâns toți mâna.' },
  { c: 'B', q: { text: 'Ce a făcut bine colegul în comentariu?', var: ['a spus faptele, apoi ce i-a plăcut', 'a jignit echipa care a pierdut', 'a spus doar o părere'], corect: 'a spus faptele, apoi ce i-a plăcut', bine: 'Corect! Fapte, apoi o părere spusă frumos, plus un gest de fair-play.', rau: 'Comentariul lui începe cu faptele: competiția, echipele, scorul. Apoi spune ce i-a plăcut, fără să jignească pe nimeni.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Unii cred orice zvon auzit în pauză, fără să verifice la o sursă sigură. Alții comentează meciurile cu jigniri la adresa jucătorilor sau a arbitrilor.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unii spectatori fluieră și strigă la adversari. Iar la club, unii aleg sportul doar pentru că merge prietenul lor, sau renunță după primul antrenament greu.', s: { obiecte: cu(GRESELI, ['x3', 'x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg spune în pauză că s-a anulat crosul. Ce faci?', var: ['verific la profesor sau la avizier', 'le spun tuturor imediat', 'nu mai merg la cros'], corect: 'verific la profesor sau la avizier', bine: 'Bravo! O informație se verifică la o sursă sigură.', rau: 'Poate fi doar un zvon. Verifici la profesorul de sport sau la avizierul școlii.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă primul antrenament chiar a fost greu?' },
  { c: 'B', poza: 'bucuros', t: 'La început e greu pentru toată lumea. Corpul se obișnuiește în câteva săptămâni. Dacă tot nu-ți place, vorbești cu părinții și cu antrenorul și încerci alt sport.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ioana iubește apa și vrea să învețe să înoate bine. Ea și mama ei caută ce locuri de sport sunt în oraș.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Unde îi recomanzi Ioanei să întrebe întâi?', var: ['la bazinul din oraș', 'la patinoar', 'la clubul de șah'], corect: 'la bazinul din oraș', bine: 'Corect! La bazin află dacă există grupe de înot pentru copii și când sunt antrenamentele.', rau: 'Pentru înot, Ioana caută un bazin. Acolo întreabă de grupele pentru copii și de program.' }, s: { obiecte: cu(LOCURI, 'ba', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fă-ți calendarul tău sportiv. Notează în el competițiile școlii, serbările și antrenamentele. Lasă și timp pentru teme, odihnă și joacă.', s: { obiecte: CALENDAR } },
  { c: 'B', poza: 'bucuros', t: 'Iar când mergi cu familia la un meci, fii un spectator corect: aplaudă ambele echipe și bucură-te de joc!', s: { obiecte: SPECTATOR } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre competiții, informații sportive și cluburi.', s: { obiecte: [], card: { titlu: '⭐ Competiții și cluburi', randuri: ['Competiția: regulament, arbitri, clasament, premii', 'Etape școlare: școală, localitate, județ, uneori țara', 'Jocurile Olimpice: o dată la patru ani, cinci inele', 'Informațiile se verifică la surse sigure', 'Comentăm: faptele, apoi părerea, cu respect', 'Clubul: cu părinții, cu adeverința medicului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O competiție are regulament, arbitri, clasament și premii. Etapele școlare: școala, localitatea, județul, uneori țara. Faptele se pot verifica, părerile spun ce credem. Clubul îl alegi cu părinții.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Regulile scrise ale unei competiții se numesc...', null, 'regulament', ['clasament', 'calendar']),
    b('Jocurile Olimpice de iarnă au loc...', null, 'o dată la patru ani', ['în fiecare an', 'o dată la doi ani']),
    b('Unde se aprinde flacăra olimpică?', null, 'la Olimpia, în Grecia', ['în fiecare școală', 'la Polul Nord']),
    // mediu
    e('Simbolul olimpic are inele de culoare albastră, galbenă, neagră, verde și...', null, 'roșie', ['mov', 'portocalie'], 'Cele cinci inele sunt albastru, galben, negru, verde și roșu.'),
    e('Care este o sursă sigură pentru programul crosului?', null, 'avizierul școlii', ['un zvon din pauză', 'o ghicitoare']),
    e('Un spectator corect...', null, 'aplaudă ambele echipe', ['fluieră adversarii', 'aruncă pe teren']),
    e('„Am câștigat cu 5 – 3.” Este...', 'Am câștigat cu cinci la trei. Este un fapt sau o părere?', 'un fapt', ['o părere'], 'Scorul se poate verifica, deci este un fapt.'),
    // de gândire
    e('Victorie: 3 puncte, egal: 1 punct. Două victorii și un egal fac...', 'O victorie aduce trei puncte, un egal un punct. Două victorii și un egal câte puncte fac?', '7 puncte', ['3 puncte', '5 puncte'], 'Două victorii: trei plus trei fac șase. Plus unu pentru egal fac șapte.'),
    e('Ce trebuie de obicei la înscrierea într-un club?', null, 'acordul părinților și adeverința medicului', ['o medalie', 'un tricou de campion']),
    e('Primul antrenament a fost greu. Ce e bine să faci?', null, 'mai încerc câteva săptămâni', ['renunț imediat', 'mă cert cu antrenorul'], 'La început e greu pentru toți. Corpul se obișnuiește. Dacă tot nu-ți place, vorbești cu părinții.'),
  ];
}
