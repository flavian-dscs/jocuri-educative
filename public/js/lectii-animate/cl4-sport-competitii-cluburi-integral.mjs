// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre competițiile sportive școlare și
// cluburile din apropiere, spusă concis. Ce știm deja (întrecerile din ora de sport, rolurile, Jocurile Olimpice din
// Antichitate). Ce este o competiție: regulament, arbitri, clasament, premii, festivitatea de premiere. Competițiile
// școlare și etapele lor; calendarul competițiilor și al serbărilor cultural-artistice (exemplu), Ziua Olimpică.
// Marile competiții: campionate, Jocurile Olimpice (vară și iarnă, inelele, deviza, flacăra) și Paralimpice.
// Informațiile sportive: surse sigure, rezultatul, clasamentul (exemplu: trei puncte la victorie), programul;
// comentarea unui eveniment (fapte și păreri) și spectatorul corect. Cluburile și unitățile sportive din apropiere: cum
// afli, cu părinții, ce oferă, ce întrebi, acordul părinților și adeverința medicului, cum alegi. Capcane. Aplicăm.
// Variantele: cl4-sport-competitii-cluburi (De bază) și -complet (Aprofundată). Programa:
// 4-educatie-fizica-competitii-cluburi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-competitii-cluburi-integral', baza: 'cl4-sport-competitii-cluburi', titlu: 'Competiții sportive școlare și cluburile din apropiere', icon: '🏆', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-competitii-cluburi'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este o competiție', 'Competițiile școlare', 'Marile competiții', 'Informații și comentarii', 'Cluburile din apropiere', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y, m = 80) => ({ k, e, l, x, y, m, cls: 'ingust' });
const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const STIM = [ob('st', '🏃', 'ștafete și jocuri', 130, 140, 90), ob('ro', '🧑‍⚖️', 'roluri: arbitru, scorer', 312, 140, 90), ob('ol', '🏛️', 'Olimpia, în Antichitate', 494, 140, 90)];
const ELEMENTE = [ob('re', '📜', 'regulament', 104, 110), ob('ar', '🧑‍⚖️', 'arbitri', 260, 110), ob('cs', '📊', 'clasament', 416, 110), ob('pr', '🏅', 'premii', 520, 250), ob('fe', '🎉', 'festivitatea', 208, 250)];
const ETAPE = coloanaCuv([['e1', '🏫 etapa pe școală'], ['e2', '🏘️ etapa locală'], ['e3', '🗺️ etapa județeană'], ['e4', '🏅 etapa națională, după caz']], 70, { m: 22, bg: '#e0f2fe' }, 70);
const CALENDAR = coloanaCuv([['c1', '🍂 toamna: crosul școlii'], ['c2', '❄️ iarna: șah, tenis de masă'], ['c3', '🌷 primăvara: atletism, minifotbal'], ['c4', '🎭 iunie: serbarea, cu dansuri'], ['c5', '🏅 23 iunie: Ziua Olimpică']], 50, { m: 21, bg: '#fef9c3' }, 64);
const INELE = [et('in', '🔵 🟡 ⚫ 🟢 🔴', 312, 130, '#f8fafc', 40), et('dev', 'Mai repede, mai sus, mai puternic – împreună', 312, 250, '#fef9c3', 18)];
const SURSE = [ob('tv', '📺', 'emisiuni sportive', 104, 120), ob('ra', '📻', 'radio', 208, 240), ob('zi', '📰', 'ziare', 312, 120), ob('av', '📌', 'avizierul școlii', 416, 240), ob('in', '💻', 'internet, cu părinții', 520, 120)];
const CLASAMENT = coloanaCuv([['t0', 'Turneul clasei (exemplu): câte 3 meciuri'], ['t1', '1. Șoimii – 7 puncte'], ['t2', '2. Delfinii – 4 puncte'], ['t3', '3. Lupii – 3 puncte'], ['t4', '4. Vulturii – 2 puncte'], ['t5', 'victorie 3 · egal 1 · înfrângere 0']], 40, { m: 20, bg: '#e0f2fe' }, 54);
const COMENT = coloanaCuv([['m1', '1. Ce competiție și unde'], ['m2', '2. Cine a jucat'], ['m3', '3. Scorul sau rezultatul'], ['m4', '4. Momentul cel mai frumos'], ['m5', '5. Părerea mea, cu respect']], 60, { m: 21, bg: '#e0f2fe' }, 62);
const SPECTATOR = coloanaCuv([['s1', '👏 aplaud ambele echipe'], ['s2', '🙊 nu jignesc pe nimeni'], ['s3', '💺 stau la locul meu'], ['s4', '🗑️ las curat după mine']], 80, { m: 22, bg: '#dcfce7' }, 66);
const LOCURI = [ob('cl', '🏅', 'clubul sportiv școlar', 130, 110), ob('pa', '🎨', 'palatul copiilor', 312, 110), ob('ba', '🏊', 'bazinul', 494, 110), ob('pt', '⛸️', 'patinoarul', 208, 250), ob('sa', '🏀', 'sala de sport', 416, 250)];
const INTREB = coloanaCuv([['q1', 'Ce sporturi au?'], ['q2', 'De la ce vârstă primesc copii?'], ['q3', 'În ce zile și la ce oră?'], ['q4', 'Ce acte și ce echipament trebuie?']], 80, { m: 22, bg: '#fef9c3' }, 66);
const GRESELI = coloanaCuv([['x1', '❌ cred orice zvon'], ['x2', '❌ comentez cu jigniri'], ['x3', '❌ fluier și strig din tribună'], ['x4', '❌ aleg clubul doar după prieteni'], ['x5', '❌ prea multe activități, fără odihnă']], 60, { m: 20, bg: '#fee2e2' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre competițiile sportive: ce este o competiție, ce competiții au școlile, cum aflăm și cum comentăm știrile sportive și cum găsim, împreună cu părinții, un club sportiv aproape de casă.', s: { obiecte: [ob('cupa', '🏆', '', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci pot să particip și eu la o competiție adevărată?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Sigur! Și ai și făcut primii pași. La ora de sport te-ai întrecut în ștafete și jocuri, ai fost arbitru sau scorer și ai învățat să-ți feliciți adversarii. La istorie ai aflat că grecii antici organizau Jocurile Olimpice la Olimpia.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Unde aveau loc Jocurile Olimpice din Antichitate?', var: ['la Olimpia, în Grecia', 'la Roma', 'la Constanța'], corect: 'la Olimpia, în Grecia', bine: 'Corect! De la Olimpia vine și numele lor.', rau: 'Grecii antici organizau Jocurile Olimpice la Olimpia, de unde vine și numele lor.' } },
  { c: 'B', q: { text: 'Cine ține scorul într-un joc?', var: ['scorerul', 'starterul', 'spectatorul'], corect: 'scorerul', bine: 'Bravo! Scorerul notează punctele fiecărei echipe.', rau: 'Scorerul ține scorul. Starterul dă startul la alergări.' } },

  // Ce este o competiție
  { cap: 2, c: 'B', poza: 'arata', t: 'O competiție este o întrecere organizată dinainte, la care participă mai mulți sportivi sau mai multe echipe. Are un regulament, adică reguli scrise, și arbitri care le aplică.', s: { obiecte: cu(ELEMENTE, ['re', 'ar'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final se face clasamentul, adică ordinea participanților. Primii primesc premii, de obicei medalii sau diplome, la festivitatea de premiere. Acolo îi aplaudăm pe toți participanții.', s: { obiecte: ELEMENTE } },
  { c: 'C', poza: 'gandeste', t: 'Și cei care nu iau premiu au pierdut degeaba?' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! Au exersat, au cunoscut alți copii și au aflat ce mai au de învățat. Participarea este ea însăși un câștig.' },
  { c: 'B', q: { text: 'Ce este clasamentul?', var: ['ordinea participanților', 'regulile scrise', 'lista arbitrilor'], corect: 'ordinea participanților', bine: 'Corect! Clasamentul arată cine e primul, al doilea și așa mai departe.', rau: 'Regulile scrise formează regulamentul. Clasamentul arată ordinea participanților.' } },

  // Competițiile școlare
  { cap: 3, c: 'B', poza: 'arata', t: 'Competițiile școlare încep în școala ta, cu etapa pe școală. Cei mai buni merg la etapa locală, apoi la cea județeană, iar la unele sporturi există și o etapă națională.', s: { obiecte: ETAPE } },
  { c: 'B', poza: 'arata', t: 'La întrecerile clasei și ale școlii participă toți. La etapele mai mari merge echipa școlii, aleasă de profesor dintre copiii care se antrenează. Oricine se pregătește poate ajunge în ea.', s: { obiecte: cu(ETAPE, 'e1', { lumina: true }) } },
  { c: 'B', q: { text: 'Care etapă vine după etapa județeană, la unele sporturi?', var: ['etapa națională', 'etapa pe școală', 'etapa locală'], corect: 'etapa națională', bine: 'Bravo! Etapele urcă pas cu pas: școala, localitatea, județul, țara.', rau: 'Ordinea este: școala, localitatea, județul, iar la unele sporturi urmează etapa națională.' } },
  { c: 'B', poza: 'arata', t: 'Calendarul competițiilor spune când are loc fiecare întrecere, ce sport este și cine participă. Iată un exemplu de calendar al unei școli. Calendarul tău îl afli de la profesorul de sport și de la avizier.', s: { obiecte: CALENDAR } },
  { c: 'B', poza: 'arata', t: 'În calendar sunt și serbările cultural-artistice ale școlii, de exemplu de Ziua Copilului sau la sfârșitul anului. Acolo, clasele prezintă dansuri, momente de gimnastică ritmică sau de aerobică.', s: { obiecte: cu(CALENDAR, 'c4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe douăzeci și trei iunie este Ziua Olimpică. În multe locuri, copiii și adulții aleargă și se joacă împreună, ca să sărbătorească sportul.', s: { obiecte: cu(CALENDAR, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce poți prezenta la serbarea școlii?', var: ['un dans sau un moment de gimnastică', 'un meci de rugby în sala de festivități', 'nimic legat de sport'], corect: 'un dans sau un moment de gimnastică', bine: 'Corect! Dansurile și gimnastica ritmică se potrivesc foarte bine la serbări.', rau: 'La serbări, clasele prezintă dansuri, gimnastică ritmică sau aerobică.' } },

  // Marile competiții
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe lângă competițiile școlare, există campionate ale orașului, naționale, europene și mondiale. Cele mai cunoscute sunt Jocurile Olimpice, de vară și de iarnă. Fiecare are loc o dată la patru ani, iar între cele de vară și cele de iarnă sunt doi ani.', s: { obiecte: [ob('med', '🏅', 'Jocurile Olimpice', 312, 160, 120)] } },
  { c: 'B', poza: 'arata', t: 'Simbolul olimpic are cinci inele unite: albastru, galben, negru, verde și roșu, pe fond alb. Ele arată cele cinci continente, unite prin sport. Deviza olimpică este: Mai repede, mai sus, mai puternic, împreună.', s: { obiecte: INELE } },
  { c: 'B', poza: 'arata', t: 'Flacăra olimpică se aprinde la Olimpia, în Grecia. Apoi e purtată din mână în mână, cu o torță, până în orașul unde au loc Jocurile.', s: { obiecte: [ob('fl', '🔥', 'flacăra olimpică', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'După Jocurile Olimpice urmează Jocurile Paralimpice, de obicei în același oraș. La ele concurează sportivii cu dizabilități, de exemplu sportivi care folosesc un scaun rulant sau care nu văd.', s: { obiecte: [ob('par', '♿', 'Jocurile Paralimpice', 312, 160, 110)] } },
  { c: 'B', q: { text: 'Cât de des au loc Jocurile Olimpice de vară?', var: ['o dată la patru ani', 'în fiecare an', 'o dată la zece ani'], corect: 'o dată la patru ani', bine: 'Corect! La fel și cele de iarnă, tot o dată la patru ani.', rau: 'Jocurile Olimpice de vară au loc o dată la patru ani. La fel și cele de iarnă.' } },
  { c: 'B', q: { text: 'Ce arată cele cinci inele olimpice?', var: ['cele cinci continente, unite prin sport', 'cinci sporturi', 'cinci medalii'], corect: 'cele cinci continente, unite prin sport', bine: 'Bravo! Inelele unite arată prietenia dintre continente.', rau: 'Cele cinci inele arată cele cinci continente, unite prin sport.' }, s: { obiecte: INELE } },

  // Informații și comentarii
  { cap: 5, c: 'B', poza: 'arata', t: 'Informațiile sportive le găsim la emisiunile sportive de la televizor și radio, în ziare, pe avizierul școlii și pe internet, împreună cu părinții. Cele mai sigure sunt sursele oficiale: școala, clubul, organizatorii competiției.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Din ele aflăm trei lucruri: rezultatele, adică scorurile, clasamentul și programul, adică ce urmează și când.' },
  { c: 'B', poza: 'arata', t: 'Hai să citim un clasament. La turneul clasei, din exemplul nostru, patru echipe au jucat fiecare câte trei meciuri. O victorie aduce trei puncte, un egal un punct, iar o înfrângere zero puncte. Așa e și la multe turnee de fotbal.', s: { obiecte: CLASAMENT } },
  { c: 'B', q: { text: 'Șoimii au două victorii și un egal. Câte puncte au?', var: ['7', '3', '5'], corect: '7', bine: 'Corect! Trei plus trei plus unu fac șapte.', rau: 'Fiecare victorie aduce trei puncte, egalul unul. Trei plus trei plus unu fac șapte.' }, s: { obiecte: cu(CLASAMENT, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când povestim un eveniment sportiv, îl comentăm. Un comentariu bun spune întâi faptele: competiția, echipele, scorul. Faptele se pot verifica. Apoi spunem părerea noastră, adică ce credem, cu respect pentru ambele echipe.', s: { obiecte: COMENT } },
  { c: 'B', q: { text: 'Care propoziție este o părere?', var: ['Portarul a apărat minunat.', 'Meciul s-a terminat 2 – 2.', 'Au jucat clasele a IV-a A și B.'], corect: 'Portarul a apărat minunat.', bine: 'Bravo! Minunat spune ce credem noi, deci e o părere.', rau: 'Scorul și echipele se pot verifica: sunt fapte. Minunat spune ce credem noi: e o părere.' } },
  { c: 'B', poza: 'arata', t: 'Când urmărim un meci din tribună, suntem spectatori. Spectatorul corect aplaudă ambele echipe, nu jignește jucătorii sau arbitrii, stă la locul lui și lasă curat după el.', s: { obiecte: SPECTATOR } },
  { c: 'B', q: { text: 'Echipa adversă marchează un gol frumos. Ce face spectatorul corect?', var: ['aplaudă și golul frumos al adversarilor', 'fluieră adversarii', 'aruncă ceva pe teren'], corect: 'aplaudă și golul frumos al adversarilor', bine: 'Corect! Un gest frumos merită aplaudat, oricine l-ar face.', rau: 'Spectatorul corect respectă ambele echipe și aplaudă jocul frumos, oricine l-ar face.' } },

  // Cluburile din apropiere
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca să te antrenezi regulat, după școală, poți merge la o unitate sportivă: clubul sportiv școlar, palatul copiilor, un bazin, un patinoar sau o sală de sport. Acolo lucrezi cu un antrenor, într-o grupă de copii.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Cum afli ce este aproape de tine? Întrebi profesorul de sport, citești avizierul școlii sau cauți împreună cu părinții. Multe cluburi au zile în care poți veni să încerci un antrenament.', s: { obiecte: cu(LOCURI, ['cl', 'pa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu părinții, întrebați: ce sporturi au, de la ce vârstă primesc copii, în ce zile sunt antrenamentele și ce trebuie. De obicei, trebuie acordul părinților și o adeverință de la medic că poți face sport.', s: { obiecte: INTREB } },
  { c: 'C', poza: 'gandeste', t: 'Cum știu ce sport să aleg?' },
  { c: 'B', poza: 'bucuros', t: 'Alege ce îți place și ce se potrivește programului familiei. Poți încerca mai multe sporturi. Lasă timp și pentru teme, odihnă și joacă.' },
  { c: 'B', q: { text: 'De ce îți trebuie o adeverință de la medic pentru club?', var: ['ca să știm că poți face efort în siguranță', 'ca să primești o medalie', 'ca să nu mai mergi la școală'], corect: 'ca să știm că poți face efort în siguranță', bine: 'Corect! Medicul verifică dacă poți face antrenamente în siguranță.', rau: 'Medicul confirmă că poți face efort în siguranță, la antrenamente regulate.' } },
  { c: 'B', q: { text: 'Cu cine alegi clubul sportiv?', var: ['cu părinții', 'singur, cu un necunoscut de pe internet', 'cu primul trecător'], corect: 'cu părinții', bine: 'Bravo! Părinții te ajută să alegi și să te înscrii.', rau: 'Clubul îl alegi împreună cu părinții. Ei te ajută să afli tot ce trebuie.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Unii cred orice zvon auzit în pauză, fără să verifice. Alții comentează meciurile cu jigniri. Și unii spectatori fluieră și strigă la adversari.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La club, unii aleg sportul doar pentru că merge prietenul lor. Alții se înscriu la prea multe activități și nu mai au timp de odihnă.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg spune în pauză că s-a anulat crosul. Ce faci?', var: ['verific la profesor sau la avizier', 'le spun tuturor imediat', 'nu mai merg la cros'], corect: 'verific la profesor sau la avizier', bine: 'Bravo! O informație se verifică la o sursă sigură.', rau: 'Poate fi doar un zvon. Verifici la profesorul de sport sau la avizierul școlii.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ioana iubește apa și vrea să învețe să înoate bine. Ea și mama ei caută locurile de sport din oraș.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Unde îi recomanzi Ioanei să întrebe întâi?', var: ['la bazinul din oraș', 'la patinoar', 'la clubul de șah'], corect: 'la bazinul din oraș', bine: 'Corect! La bazin află dacă există grupe de înot pentru copii și când sunt antrenamentele.', rau: 'Pentru înot, Ioana caută un bazin. Acolo întreabă de grupele pentru copii și de program.' }, s: { obiecte: cu(LOCURI, 'ba', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fii tu comentator. Povestește un meci sau o întrecere pe care ai văzut-o, în cinci propoziții, ca pe tablă. Începe cu faptele și încheie cu părerea ta.', s: { obiecte: COMENT } },
  { c: 'B', poza: 'bucuros', t: 'Și fă-ți calendarul tău sportiv: competițiile școlii, serbările, antrenamentele. Iar când mergi cu familia la un meci, fii un spectator corect!', s: { obiecte: CALENDAR } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Competiția: regulament, arbitri, clasament, premii.', 'Etapele școlare: școală, localitate, județ, uneori etapa națională.', 'Calendarul competițiilor și al serbărilor: la profesor și la avizier.', 'Jocurile Olimpice: vară și iarnă, o dată la patru ani; cinci inele.', 'Jocurile Paralimpice: pentru sportivii cu dizabilități.', 'Comentariul: întâi faptele, apoi părerea, cu respect.', 'Clubul: îl alegi cu părinții; trebuie acordul lor și adeverința medicului.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['competiție: întrecere organizată, cu reguli și premii', 'regulament: regulile scrise ale competiției', 'clasament: ordinea participanților', 'etapă: o treaptă a competiției', 'spectator: cel care privește întrecerea', 'club sportiv: loc unde te antrenezi regulat'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O competiție este o întrecere organizată, cu regulament, arbitri, clasament și premii.',
    'Competițiile școlare au etape: pe școală, locală, județeană și, la unele sporturi, națională.',
    'Calendarul competițiilor și al serbărilor îl afli de la profesorul de sport și de la avizierul școlii.',
    'Jocurile Olimpice (de vară și de iarnă) au loc o dată la 4 ani. Simbolul: 5 inele, pentru cele 5 continente.',
    'Jocurile Paralimpice sunt competiția sportivilor cu dizabilități.',
    'Informațiile sportive se verifică la surse sigure. Comentăm întâi faptele, apoi părerea, cu respect.',
    'Spectatorul corect aplaudă ambele echipe și nu jignește pe nimeni.',
    'Clubul sportiv îl alegi cu părinții; de obicei trebuie acordul lor și o adeverință de la medic.',
  ],
  cuvinte: [
    { cuvant: 'competiție', sens: 'întrecere organizată, cu reguli, arbitri și premii' },
    { cuvant: 'regulament', sens: 'regulile scrise ale unei competiții' },
    { cuvant: 'clasament', sens: 'ordinea participanților la o competiție' },
    { cuvant: 'etapă', sens: 'o treaptă a competiției (școală, localitate, județ, țară)' },
    { cuvant: 'spectator', sens: 'persoana care privește o întrecere' },
    { cuvant: 'club sportiv', sens: 'loc unde copiii se antrenează regulat, cu un antrenor' },
  ],
  intrebari: [
    { q: 'Care sunt etapele competițiilor școlare?', r: 'Pe școală, locală, județeană și, la unele sporturi, națională.' },
    { q: 'Ce este un fapt și ce este o părere într-un comentariu?', r: 'Faptul se poate verifica (scorul); părerea spune ce credem noi (meci frumos).' },
    { q: 'Cum afli ce cluburi sportive sunt aproape de tine?', r: 'Întrebi profesorul de sport, citești avizierul și cauți împreună cu părinții.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O competiție are regulament, arbitri, clasament și premii. Etapele școlare: școală, localitate, județ, uneori țara. Faptele se pot verifica, părerile spun ce credem. Clubul îl alegi cu părinții.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Regulile scrise ale unei competiții se numesc...', null, 'regulament', ['clasament', 'calendar']),
    b('Ordinea participanților la final este...', null, 'clasamentul', ['regulamentul', 'avizierul']),
    b('Unde se aprinde flacăra olimpică?', null, 'la Olimpia, în Grecia', ['în fiecare școală', 'la Polul Nord']),
    b('Unde găsești antrenamente de înot?', null, 'la bazin', ['la patinoar', 'la avizier']),
    // mediu
    e('Prima etapă a competițiilor școlare este etapa...', null, 'pe școală', ['județeană', 'națională']),
    e('Jocurile Paralimpice sunt pentru...', null, 'sportivii cu dizabilități', ['arbitri', 'spectatori']),
    e('Inelele olimpice sunt albastru, galben, negru, verde și...', null, 'roșu', ['mov', 'portocaliu'], 'Cele cinci inele: albastru, galben, negru, verde și roșu.'),
    e('Ziua Olimpică se sărbătorește pe...', 'În ce zi se sărbătorește Ziua Olimpică?', '23 iunie', ['1 iunie', '1 decembrie'], 'Ziua Olimpică este pe douăzeci și trei iunie.'),
    e('„Meciul a fost foarte frumos.” Este...', 'Meciul a fost foarte frumos. Este un fapt sau o părere?', 'o părere', ['un fapt'], 'Frumos spune ce credem noi, deci este o părere.'),
    e('Un spectator corect...', null, 'aplaudă ambele echipe', ['fluieră adversarii', 'jignește arbitrul']),
    // de gândire
    e('Victorie: 3 puncte, egal: 1 punct. O victorie și două egaluri fac...', 'O victorie aduce trei puncte, un egal un punct. O victorie și două egaluri câte puncte fac?', '5 puncte', ['3 puncte', '7 puncte'], 'Victoria: trei puncte. Două egaluri: încă două. Trei plus doi fac cinci.'),
    e('Auzi în pauză că s-a schimbat ziua crosului. Ce faci?', null, 'verific la profesor sau la avizier', ['spun tuturor imediat', 'nu mai vin deloc'], 'Un zvon se verifică la o sursă sigură.'),
    e('Ce trebuie de obicei la înscrierea într-un club?', null, 'acordul părinților și adeverința medicului', ['o medalie', 'un tricou de campion']),
  ];
}
