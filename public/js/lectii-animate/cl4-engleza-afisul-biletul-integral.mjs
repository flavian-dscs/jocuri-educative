// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): afișul și biletul – toată lecția de la școală, spusă
// concis. Ce știm deja: zilele săptămânii, lunile, numerele, ora fixă (five o’clock). Evenimente, afișe, bilete: a poster,
// a digital poster, a ticket; a concert, a show, a football match, a film, a fair. Ce, unde, când: What is it? Where is it?
// When is it?; data citită the twelfth of May; on Saturday, at six p.m. Ora: o’clock, a.m. și p.m., from… to…, What time
// is it? Biletul: Gate, Row, Seat, Price, Free entry; What time is the match? At five o’clock. Capcane: p.m. după prânz,
// Where / When, Gate / Row / Seat, on (zile) / at (ore). Aplicăm: afișul digital al târgului școlii, alegerea biletului
// potrivit, afișul nostru pentru serbare. Evenimentele, locurile și persoanele sunt inventate.
// Variantele De bază și Completă: cl4-engleza-afisul-biletul(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-afisul-biletul-integral', baza: 'cl4-engleza-afisul-biletul', titlu: 'Posters and tickets: afișul și biletul', icon: '🎟️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-afisul-biletul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['SPRING SHOW. In the School Hall. On Friday, at five p.m. Songs, poems and dances! Free entry!', 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'The match is at City Stadium. It’s on Sunday, at five a.m', 'What is it? Where is it? When is it? What time is it?', 'SHOW · School Hall · Friday, five p.m', 'Where is the match? When is it?', 'Saturday, the twelfth of May', 'The concert is... six p.m', 'Where is the school fair?', 'from ten a.m. to two p.m', 'On Saturday, at six p.m', 'SHOW · Friday, five p.m', 'What time is the match?', 'On Friday, at ten a.m', 'The show is... Friday', 'In the School Garden', 'When is the concert?', 'Where is the match?', 'In the School Hall', 'It’s eight o’clock', 'SHOW · School Hall', 'the twelfth of May', 'What is the match?', 'Where is the film?', 'It’s five o’clock', 'When is the fair?', 'a digital poster', 'a football match', 'a football fair', 'a football show', 'At five o’clock', 'At Star Cinema', 'Football match', 'It’s a concert', 'the May twelve', 'At eleven a.m', 'School Garden', 'twelve May of', 'City Stadium', 'In City Park', 'Where is it?', 'at five p.m', 'At five p.m', 'It’s a fair', 'on Saturday', 'On Saturday', 'School Fair', 'What is it?', 'When is it?', 'at six p.m', 'eleven a.m', 'Free entry', 'a concert', 'eight a.m', 'eight p.m', 'on Friday', 'seven p.m', 'three a.m', 'three p.m', 'Very good', 'Well done', 'a poster', 'a ticket', 'five p.m', 'nine a.m', 'nine p.m', 'Saturday', 'a match', 'o’clock', 'six a.m', 'six p.m', 'ten a.m', 'ten p.m', 'two p.m', 'a fair', 'a film', 'a show', 'Friday', 'Sunday', 'Hello', 'Price', 'Where', 'from', 'Gate', 'June', 'Seat', 'When', 'a.m', 'May', 'p.m', 'Row', 'the', 'Yes', 'at', 'of', 'on', 'to'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Evenimente, afișe, bilete', 'Ce, unde, când', 'Ora: a.m. și p.m.', 'Biletul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const ING = { cls: 'ingust' };
const AFIS = [
  ob('note', '🎵', '', 312, 45, 50), et('ce', 'CONCERT', 312, 110, '#fecdd3', 40),
  et('zi', 'Saturday, 12 May', 312, 185, '#fffbea', 28), et('ora', '6 p.m.', 312, 245, '#fffbea', 28), et('loc', 'City Park', 312, 305, '#bbf7d0', 28),
];
const BILET = [
  ob('minge', '⚽', '', 90, 50, 46), et('ce', 'FOOTBALL MATCH', 330, 50, '#bfdbfe', 28),
  et('loc', 'City Stadium', 190, 125, '#bbf7d0', 22), et('zi', 'Sunday, 20 May · 5 p.m.', 450, 125, '#fffbea', 22),
  et('poarta', 'Gate 3', 120, 205, '#fde68a', 24), et('rand', 'Row 7', 260, 205, '#fde68a', 24), et('loc2', 'Seat 15', 400, 205, '#fde68a', 24), et('pret', 'Price: 20 lei', 540, 205, '#e5e7eb', 20),
];
// afișul digital al târgului școlii
const TARG = [
  ob('tableta', '📱', '', 70, 60, 54), et('ce', 'SCHOOL FAIR', 330, 60, '#fecdd3', 32),
  et('zi', 'Friday, 7 June', 210, 140, '#fffbea', 24), et('ora', '10 a.m. – 2 p.m.', 450, 140, '#fffbea', 24),
  et('loc', 'School Garden', 312, 215, '#bbf7d0', 26), et('ex', 'games · cakes · music · Free entry', 312, 290, '#fde68a', 20),
];
// două bilete: unul pentru film, unul pentru spectacol
const BILETE = [
  et('f1', '🎬 FILM', 160, 70, '#bfdbfe', 26), et('f2', 'Saturday · 11 a.m.', 160, 140, '#fffbea', 20), et('f3', 'Star Cinema · Seat 8', 160, 205, '#fffbea', 20),
  et('s1', '🎭 SHOW', 464, 70, '#fecdd3', 26), et('s2', 'Saturday · 5 p.m.', 464, 140, '#fffbea', 20), et('s3', 'Town Hall · Seat 21', 464, 205, '#fffbea', 20),
];
const CEAS = (ora, l, x) => ob(`c${x}`, ora, l, x, 130, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre afișe și bilete: ce eveniment este, unde și când are loc, cum citim ora și ce înseamnă fiecare rând de pe bilet.', s: { obiecte: [ob('afis', '📜', '', 220, 150, 120), ob('bilet', '🎟️', '', 420, 150, 120)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Duminică merg cu tata la un meci de fotbal! Am deja biletele.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Grozav! Întâi, ce știi deja. Zilele săptămânii: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Lunile anului, ca May, mai, sau June, iunie. Și ora fixă: It’s five o’clock. Este ora cinci.', s: { obiecte: [ob('cal', '📅', '', 130, 130, 90), ob('ceas', '🕔', '5 o’clock', 494, 130, 90)], creta: ['Monday · Tuesday · Wednesday · Thursday', 'Friday · Saturday · Sunday'], cretaY: 250 } },
  { c: 'B', q: { text: 'Saturday înseamnă...', rostit: 'Ce înseamnă Saturday?', var: ['sâmbătă', 'duminică', 'vineri'], corect: 'sâmbătă', bine: 'Very good! Saturday este sâmbătă, iar Sunday, duminică.', rau: 'Saturday este sâmbătă. Duminică este Sunday, iar vineri, Friday.' } },
  { c: 'B', q: { text: '🕗 It’s eight o’clock înseamnă...', rostit: 'Ce înseamnă It’s eight o’clock?', var: ['Este ora opt.', 'Sunt opt zile.', 'Este ora unu.'], corect: 'Este ora opt.', bine: 'Well done! o’clock arată ora fixă.', rau: 'It’s eight o’clock înseamnă Este ora opt. o’clock arată ora fixă.' }, s: { obiecte: [ob('ceas', '🕗', '', 312, 150, 120)], creta: [] } },

  // Evenimente, afișe, bilete
  { cap: 2, c: 'B', poza: 'arata', t: 'Afișul se spune a poster. Afișul de pe un ecran, de pe tabletă sau de pe site-ul școlii, este a digital poster. Biletul cu care intrăm este a ticket.', s: { obiecte: [ob('a', '📜', 'a poster', 130, 140, 90), ob('b', '📱', 'a digital poster', 312, 140, 90, ING), ob('c', '🎟️', 'a ticket', 494, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'Evenimentele pot fi: a concert; a show, un spectacol; a football match, un meci de fotbal; a film; sau a fair, un târg.', s: { obiecte: [ob('a', '🎵', 'a concert', 80, 140, 56), ob('b', '🎭', 'a show', 196, 140, 56), ob('c', '⚽', 'a football match', 312, 140, 56, ING), ob('d', '🎬', 'a film', 428, 140, 56), ob('e', '🎪', 'a fair', 544, 140, 56)] } },
  { c: 'B', q: { text: '🎪 A fair înseamnă...', rostit: 'Ce înseamnă a fair?', var: ['un târg', 'un film', 'un meci'], corect: 'un târg', bine: 'Very good! La a fair, un târg, găsim jocuri, dulciuri și muzică.', rau: 'a fair este un târg. Meciul este a match, iar filmul, a film.' } },
  { c: 'B', q: { text: '⚽ Un meci de fotbal se spune...', rostit: 'Cum spui în engleză: un meci de fotbal?', var: ['a football match', 'a football show', 'a football fair'], corect: 'a football match', bine: 'Well done! a match este un meci.', rau: 'Meciul se spune a match: a football match.' } },

  // Ce, unde, când
  { cap: 3, c: 'B', poza: 'arata', t: 'La orice afiș punem trei întrebări: What is it? Ce este? Where is it? Unde este? When is it? Când este? Iată un afiș.', s: { obiecte: AFIS, creta: [] } },
  { c: 'B', poza: 'arata', t: 'What is it? It’s a concert. Este un concert. Where is it? In City Park. În parcul orașului. Locul este scris pe verde.', s: { obiecte: cu(AFIS, ['ce', 'loc'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'When is it? Ziua și data: Saturday, the twelfth of May. Sâmbătă, douăsprezece mai. Data o citim așa, cu the și of. Iar ora: six p.m.', s: { obiecte: cu(AFIS, ['zi', 'ora'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când răspundem, spunem on înaintea zilei și at înaintea orei: On Saturday, at six p.m. Sâmbătă, la ora șase seara.', s: { obiecte: [et('a', 'on Saturday', 200, 150, '#bfdbfe', 30), et('b', 'at six p.m.', 424, 150, '#bbf7d0', 30)], creta: [] } },
  { c: 'B', q: { text: 'When is the concert?', rostit: 'When is the concert?', var: ['On Saturday, at six p.m.', 'In City Park.', 'It’s a concert.'], corect: 'On Saturday, at six p.m.', bine: 'Very good! When cere ziua și ora.', rau: 'When întreabă când, deci răspundem cu ziua și ora: On Saturday, at six p.m.' }, s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'The show is ___ Friday.', rostit: 'Completează: The show is... Friday. Alegi on sau at?', var: ['on', 'at'], corect: 'on', bine: 'Well done! Înaintea zilei spunem on: on Friday.', rau: 'Înaintea zilei spunem on: on Friday. at stă înaintea orei.' } },

  // Ora: a.m. și p.m.
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce înseamnă a.m. și p.m.? Orele de la miezul nopții până la prânz sunt a.m.: dimineața. Orele de după prânz sunt p.m.: după-amiaza și seara.', s: { obiecte: [CEAS('🌅', 'a.m.', 200), CEAS('🌇', 'p.m.', 424)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Deci six a.m. este ora șase dimineața, iar six p.m. este ora șase seara, adică ora optsprezece. Ceasul englezesc numără doar până la doisprezece.', s: { obiecte: [et('am', '6 a.m. = 6:00', 200, 130, '#bfdbfe', 30), et('pm', '6 p.m. = 18:00', 424, 130, '#fde68a', 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un eveniment care ține mai multe ore se scrie cu from și to: from ten a.m. to two p.m. De la zece dimineața până la două după-amiaza.', s: { obiecte: [et('a', 'from 10 a.m. to 2 p.m.', 312, 150, '#fffbea', 32)] } },
  { c: 'B', q: { text: '9 a.m. înseamnă...', rostit: 'Pe un afiș scrie: nine a.m. Ce oră este?', var: ['ora nouă dimineața', 'ora nouă seara', 'ora nouăsprezece'], corect: 'ora nouă dimineața', bine: 'Very good! a.m. înseamnă înainte de prânz, dimineața.', rau: 'a.m. înseamnă dimineața. Ora nouă seara ar fi nine p.m.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ora 15:00 se scrie...', rostit: 'Ora cincisprezece se scrie...', var: ['three p.m.', 'three a.m.', 'five p.m.'], corect: 'three p.m.', bine: 'Well done! Ora cincisprezece este ora trei după-amiaza: three p.m.', rau: 'După prânz numărăm din nou de la unu: ora cincisprezece este three p.m.' } },

  // Biletul
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum biletul la meci. Sus scrie ce este: Football match. Apoi locul, City Stadium, ziua, data și ora.', s: { obiecte: cu(BILET, ['ce', 'loc', 'zi'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai jos: Gate, poarta pe unde intrăm; Row, rândul de scaune; Seat, scaunul nostru; și Price, prețul.', s: { obiecte: cu(BILET, ['poarta', 'rand', 'loc2', 'pret'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să afli ora, întrebi: What time is the match? La ce oră este meciul? Răspunsul: At five p.m. sau At five o’clock.', s: { obiecte: cu(BILET, 'zi', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe unele afișe scrie Free entry. Înseamnă intrare liberă: nu ai nevoie de bilet și nu plătești nimic.', s: { obiecte: [et('a', 'Free entry', 312, 120, '#bbf7d0', 40), ob('b', '🚪', '', 312, 240, 70)] } },
  { c: 'B', q: { text: 'Pe bilet: Row 7, Seat 15. Pe ce rând stai?', rostit: 'Pe bilet scrie: Row șapte, Seat cincisprezece. Pe ce rând stai?', var: ['pe rândul șapte', 'pe rândul cincisprezece', 'pe rândul trei'], corect: 'pe rândul șapte', bine: 'Well done! Row este rândul: rândul șapte. Seat cincisprezece este scaunul tău.', rau: 'Row înseamnă rând, iar lângă el scrie șapte. Cincisprezece este scaunul, Seat.' }, s: { obiecte: cu(BILET, ['rand', 'loc2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cât costă biletul la meci?', var: ['douăzeci de lei', 'cincisprezece lei', 'trei lei'], corect: 'douăzeci de lei', bine: 'Very good! Price înseamnă preț: douăzeci de lei.', rau: 'Prețul este lângă Price: douăzeci de lei. Trei este poarta, iar cincisprezece, scaunul.' }, s: { obiecte: cu(BILET, 'pret', { lumina: true }) } },
  { c: 'B', q: { text: 'Free entry înseamnă...', rostit: 'Ce înseamnă Free entry?', var: ['intrare liberă', 'ieșire', 'bilet scump'], corect: 'intrare liberă', bine: 'Yes! Intri fără bilet și fără bani.', rau: 'Free entry înseamnă intrare liberă: nu plătești nimic.' } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Tu ai biletul la meci, iar eu sunt tatăl tău. Te întreb: Where is the match? When is it?', s: { obiecte: BILET } },
  { c: 'C', poza: 'gandeste', t: 'The match is at City Stadium. It’s on Sunday, at five a.m.' },
  { c: 'B', poza: 'gandeste', t: 'Prima capcană, chiar asta! Ora cinci dimineața ar fi prea devreme pentru un meci. Pe bilet scrie p.m., adică după-amiaza: at five p.m. Iar p.m. nu înseamnă noaptea târziu, ci orice oră după prânz.', s: { obiecte: cu(BILET, 'zi', { lumina: true }) } },
  { c: 'B', q: { text: 'Un spectacol începe la 7 p.m. Când pleci de acasă?', rostit: 'Un spectacol începe la seven p.m. Când pleci de acasă?', var: ['seara, puțin înainte de ora nouăsprezece', 'dimineața, înainte de ora șapte', 'la prânz'], corect: 'seara, puțin înainte de ora nouăsprezece', bine: 'Yes! seven p.m. este ora nouăsprezece, seara.', rau: 'p.m. înseamnă după prânz. seven p.m. este ora nouăsprezece, seara.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: Where și When se aseamănă. Where întreabă unde, iar răspunsul este un loc. When întreabă când, iar răspunsul este o zi sau o oră.', s: { obiecte: [et('a', 'Where? → In City Park.', 312, 100, '#bbf7d0', 28), et('b', 'When? → On Saturday.', 312, 200, '#bfdbfe', 28)] } },
  { c: 'B', q: { text: 'Where is the film?', rostit: 'Care este răspunsul potrivit la Where is the film?', var: ['At Star Cinema.', 'On Saturday.', 'At eleven a.m.'], corect: 'At Star Cinema.', bine: 'Very good! Where cere un loc.', rau: 'Where întreabă unde, deci răspundem cu un loc: At Star Cinema.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: pe bilet sunt trei cuvinte cu numere. Gate este poarta de la intrare. Row este rândul de scaune. Seat este scaunul tău. Le citim pe rând, ca să nu ne încurcăm.', s: { obiecte: [ob('a', '🚪', 'Gate: poarta', 130, 140, 70), ob('b', '💺💺💺', 'Row: rândul', 312, 140, 50), ob('c', '💺', 'Seat: scaunul', 494, 140, 70)] } },
  { c: 'B', q: { text: 'Biletul: Gate 2, Row 4, Seat 9. Pe unde intri?', rostit: 'Pe bilet scrie: Gate doi, Row patru, Seat nouă. Pe unde intri?', var: ['pe poarta doi', 'pe poarta patru', 'pe poarta nouă'], corect: 'pe poarta doi', bine: 'Well done! Gate este poarta: poarta doi.', rau: 'Gate este poarta, deci intri pe poarta doi. Patru este rândul, iar nouă, scaunul.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Pe tableta școlii a apărut un afiș digital: School Fair. Un târg al școlii! Citește-l cu mine.', s: { obiecte: TARG, creta: [] } },
  { c: 'B', q: { text: 'Where is the school fair?', rostit: 'Where is the school fair?', var: ['In the School Garden.', 'In the School Hall.', 'In City Park.'], corect: 'In the School Garden.', bine: 'Well done! Târgul este în grădina școlii.', rau: 'Pe afiș, locul este scris pe verde: School Garden, grădina școlii.' }, s: { obiecte: cu(TARG, 'loc', { lumina: true }) } },
  { c: 'B', q: { text: 'Până la ce oră ține târgul?', var: ['până la ora paisprezece', 'până la ora două noaptea', 'până la ora zece'], corect: 'până la ora paisprezece', bine: 'Very good! two p.m. este ora paisprezece.', rau: 'Pe afiș scrie de la ten a.m. la two p.m., adică ora paisprezece.' }, s: { obiecte: cu(TARG, 'ora', { lumina: true }) } },
  { c: 'B', q: { text: 'Trebuie să cumperi bilet la târg?', var: ['Nu, intrarea este liberă.', 'Da, costă douăzeci de lei.'], corect: 'Nu, intrarea este liberă.', bine: 'Yes! Pe afiș scrie Free entry.', rau: 'Uită-te jos pe afiș: Free entry, intrare liberă.' }, s: { obiecte: cu(TARG, 'ex', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ana vrea să meargă sâmbătă după-amiaza. Uite două bilete: unul pentru un film, unul pentru un spectacol.', s: { obiecte: BILETE } },
  { c: 'B', q: { text: 'Care bilet este pentru sâmbătă după-amiaza?', var: ['biletul pentru spectacol', 'biletul pentru film'], corect: 'biletul pentru spectacol', bine: 'Yes! Spectacolul este la five p.m., după-amiaza.', rau: 'Filmul este la eleven a.m., dimineața. Spectacolul este la five p.m., după-amiaza.' }, s: { obiecte: BILETE } },
  { c: 'B', poza: 'arata', t: 'Acum faceți în clasă un afiș în engleză pentru serbarea voastră. Nu uitați cele trei răspunsuri: ce, unde și când.', s: { obiecte: [], creta: ['What? ___', 'Where? In the ___.', 'When? On ___, at ___ p.m.'], cretaY: 100 } },
  { c: 'C', poza: 'bucuros', t: 'Afișul nostru: SPRING SHOW. In the School Hall. On Friday, at five p.m. Songs, poems and dances! Free entry!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Afișul vostru răspunde la toate întrebările. Oricine îl citește știe ce este, unde și când să vină.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['a poster, a digital poster, a ticket', 'a concert, a show, a football match, a film, a fair', 'What is it? Where is it? When is it? What time is it?', 'the twelfth of May · on Saturday, at six p.m.', 'a.m.: dimineața · p.m.: după-amiaza, seara', 'Gate: poarta · Row: rândul · Seat: scaunul · Price: prețul', 'Where cere un loc. When cere o zi sau o oră.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['a show: spectacol · a match: meci · a fair: târg', 'Free entry: intrare liberă', 'from ten a.m. to two p.m.: de la zece la paisprezece', 'What time is the match?: La ce oră este meciul?'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'A poster = un afiș (a digital poster = pe ecran). A ticket = un bilet.',
    'Evenimente: a concert, a show (spectacol), a football match (meci), a film, a fair (târg).',
    'Pe un afiș căutăm: What is it? (ce) Where is it? (unde) When is it? (când)',
    'On + ziua: on Saturday. At + ora: at 6 p.m. Data: 12 May = the twelfth of May.',
    'a.m. = de la miezul nopții până la prânz. p.m. = după prânz (6 p.m. = ora 18).',
    'Pe bilet: Gate (poarta), Row (rândul), Seat (scaunul), Price (prețul). Free entry = intrare liberă.',
    'What time is the match? – At five o’clock.',
  ],
  cuvinte: [
    { cuvant: 'a ticket', sens: 'un bilet' },
    { cuvant: 'a fair', sens: 'un târg' },
    { cuvant: 'Gate', sens: 'poarta de intrare' },
    { cuvant: 'Row', sens: 'rândul de scaune' },
    { cuvant: 'Seat', sens: 'scaunul, locul' },
    { cuvant: 'Free entry', sens: 'intrare liberă' },
  ],
  intrebari: [
    { q: 'Ce înseamnă 4 p.m.?', r: 'Ora patru după-amiaza (ora 16).' },
    { q: 'Ce răspunzi la Where is the concert?', r: 'Locul, de exemplu: In City Park.' },
    { q: 'Completează: The match is ___ Sunday, ___ five p.m.', r: 'on, at' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'What is it? Ce este? Where is it? Unde? When is it? Când? On + ziua, at + ora. A.m.: dimineața. P.m.: după-amiaza sau seara. Gate: poarta. Row: rândul. Seat: scaunul. Price: prețul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('A ticket înseamnă...', 'Ce înseamnă a ticket?', 'un bilet', ['un afiș', 'un târg']),
    e('Price înseamnă...', 'Pe bilet, ce înseamnă Price?', 'prețul', ['poarta', 'rândul']),
    e('Seat înseamnă...', 'Pe bilet, ce înseamnă Seat?', 'scaunul', ['rândul', 'ora']),
    e('Sunday înseamnă...', 'Ce înseamnă Sunday?', 'duminică', ['sâmbătă', 'luni']),
    // mediu
    e('3 p.m. înseamnă...', 'Pe afiș scrie three p.m. Ce oră este?', 'ora cincisprezece', ['ora trei dimineața', 'ora trei noaptea']),
    e('Cum întrebi la ce oră este meciul?', null, 'What time is the match?', ['Where is the match?', 'What is the match?']),
    e('The concert is ___ six p.m.', 'Completează: The concert is... six p.m. Alegi at sau on?', 'at', ['on'], 'Înaintea orei spunem at: at six p.m.'),
    e('When is the fair?', 'Care este răspunsul potrivit la When is the fair?', 'On Friday, at ten a.m.', ['In the School Garden.', 'It’s a fair.'], 'When cere ziua și ora.'),
    e('Free entry înseamnă...', 'Ce înseamnă Free entry?', 'intrare liberă', ['ieșire', 'bilet scump']),
    // de gândire
    e('Biletul: Gate 5, Row 2, Seat 11. Pe ce rând stai?', 'Pe bilet scrie: Gate cinci, Row doi, Seat unsprezece. Pe ce rând stai?', 'pe rândul doi', ['pe rândul cinci', 'pe rândul unsprezece'], 'Row este rândul. Gate este poarta, iar Seat este scaunul.'),
    e('Ora 20:00 se scrie...', 'Ora douăzeci se scrie...', 'eight p.m.', ['eight a.m.', 'ten p.m.'], 'După prânz numărăm din nou de la unu: ora douăzeci este eight p.m.'),
    e('Care afiș are toate informațiile?', null, 'SHOW · School Hall · Friday, five p.m.', ['SHOW · Friday, five p.m.', 'SHOW · School Hall'], 'Un afiș bun spune ce este, unde și când.'),
    e('12 May se citește...', 'Data doisprezece mai se citește în engleză...', 'the twelfth of May', ['twelve May of', 'the May twelve'], 'Data o citim cu the și of: the twelfth of May.'),
  ];
}
