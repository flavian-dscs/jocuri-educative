// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: afișul și biletul – a poster, a ticket, a digital poster;
// evenimente (a concert, a show, a football match, a film, a fair); întrebările What is it? Where is it? When is it?
// What time is it?; a.m. și p.m.; biletul: place, date, time, Gate, Row, Seat, Price; capcanele: p.m. înseamnă după-amiaza
// sau seara, Where și When, Gate / Row / Seat; aplicăm: afișul digital al târgului școlii, alegerea biletului potrivit,
// afișul nostru pentru o serbare. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-afisul-biletul-complet', baza: 'cl4-engleza-afisul-biletul', titlu: 'Posters and tickets: afișul și biletul', icon: '🎟️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-afisul-biletul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['SPRING SHOW. In the School Hall. On Friday, at five p.m. Songs, poems and dances!', 'The match is at City Stadium. It’s on Sunday, at five a.m', 'What is it? Where is it? When is it? What time is it?', 'SHOW · School Hall · Friday, five p.m', 'Where is the match? When is it?', 'It’s on Sunday, at five p.m', 'Where is the school fair?', 'On Saturday, at six p.m', 'SHOW · Friday, five p.m', 'What time is the match?', 'On Friday, at four p.m', 'Where is the concert?', 'In the School Garden', 'Posters and tickets', 'Where is the match?', 'In the School Hall', 'It’s a school show', 'SHOW · School Hall', 'What is the match?', 'Where is the film?', 'When is the show?', 'a football match', 'At City Stadium', 'At five o’clock', 'At Star Cinema', 'At eleven a.m', 'School Garden', 'City Stadium', 'In City Park', 'Where is it?', 'At five p.m', 'On Saturday', 'School Fair', 'What is it?', 'When is it?', 'eleven a.m', 'a concert', 'seven p.m', 'three p.m', 'Very good', 'Well done', 'a poster', 'a ticket', 'five p.m', 'nine a.m', 'nine p.m', 'a match', 'six p.m', 'ten a.m', 'two p.m', 'a fair', 'a film', 'a show', 'Hello', 'Price', 'Where', 'Gate', 'Seat', 'When', 'a.m', 'p.m', 'Row', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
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
  et('loc', 'School Garden', 312, 215, '#bbf7d0', 26), et('ex', 'games · cakes · music', 312, 290, '#fde68a', 22),
];
// două bilete: unul pentru film, unul pentru spectacol
const BILETE = [
  et('f1', '🎬 FILM', 160, 70, '#bfdbfe', 26), et('f2', 'Saturday · 11 a.m.', 160, 140, '#fffbea', 20), et('f3', 'Star Cinema · Seat 8', 160, 205, '#fffbea', 20),
  et('s1', '🎭 SHOW', 464, 70, '#fecdd3', 26), et('s2', 'Saturday · 5 p.m.', 464, 140, '#fffbea', 20), et('s3', 'Town Hall · Seat 21', 464, 205, '#fffbea', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre afișe și bilete. Aflăm ce eveniment este, unde și când are loc, pe ce poartă intrăm și unde stăm.', s: { obiecte: [ob('bilet', '🎟️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Duminică merg cu tata la un meci de fotbal! Am deja biletele.' },
  { c: 'B', poza: 'arata', t: 'Grozav! Atunci azi înveți să citești singur tot ce scrie pe ele.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Afișul se spune a poster, iar biletul, a ticket. Evenimentele pot fi: a concert; a show, un spectacol; a football match, un meci de fotbal; a film; sau a fair, un târg.', s: { obiecte: [ob('a', '🎵', 'a concert', 90, 140, 56), ob('b', '🎭', 'a show', 200, 140, 56), ob('c', '⚽', 'a football match', 312, 140, 56), ob('d', '🎬', 'a film', 424, 140, 56), ob('e', '🎪', 'a fair', 534, 140, 56)] } },
  { c: 'B', poza: 'arata', t: 'La orice afiș punem trei întrebări: What is it? Ce este? Where is it? Unde este? When is it? Când este? Iată un afiș.', s: { obiecte: AFIS, creta: [] } },
  { c: 'B', poza: 'arata', t: 'What is it? Este un concert. Where is it? In City Park. When is it? Sâmbătă, douăsprezece mai: On Saturday, at six p.m.', s: { obiecte: cu(AFIS, ['ce', 'loc', 'zi', 'ora'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce înseamnă a.m. și p.m.? Orele de la miezul nopții până la prânz sunt a.m.: dimineața. Cele de după prânz sunt p.m.: după-amiaza și seara. Deci six p.m. este ora optsprezece.', s: { obiecte: [et('am', '6 a.m. = 6:00', 200, 120, '#bfdbfe', 30), et('pm', '6 p.m. = 18:00', 424, 120, '#fde68a', 30)], creta: [] } },
  { c: 'B', q: { text: '9 a.m. înseamnă...', rostit: 'Pe un afiș scrie: nine a.m. Ce oră este?', var: ['ora nouă dimineața', 'ora nouă seara', 'ora nouăsprezece'], corect: 'ora nouă dimineața', bine: 'Very good! a.m. înseamnă înainte de prânz, dimineața.', rau: 'a.m. înseamnă dimineața. Ora nouă seara ar fi nine p.m..' } },
  { c: 'B', poza: 'arata', t: 'Pe bilet găsim și mai multe: locul, City Stadium; data și ora; poarta pe unde intrăm, Gate; rândul, Row; locul nostru, Seat; și prețul, Price.', s: { obiecte: BILET } },
  { c: 'B', q: { text: 'Pe bilet: Row 7, Seat 15. Pe ce rând stai?', rostit: 'Pe bilet scrie: Row șapte, Seat cincisprezece. Pe ce rând stai?', var: ['pe rândul șapte', 'pe rândul cincisprezece', 'pe rândul trei'], corect: 'pe rândul șapte', bine: 'Well done! Row este rândul: rândul șapte. Seat cincisprezece este scaunul tău.', rau: 'Row înseamnă rând, iar lângă el scrie șapte. Cincisprezece este scaunul, Seat.' }, s: { obiecte: cu(BILET, ['rand', 'loc2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să afli ora, întrebi și așa: What time is the match? Răspunsul: At five p.m. Sau: At five o’clock.', s: { obiecte: cu(BILET, 'zi', { lumina: true }), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Tu ai biletul la meci, iar eu sunt tatăl tău. Te întreb: Where is the match? When is it?', s: { obiecte: BILET } },
  { c: 'C', poza: 'gandeste', t: 'The match is at City Stadium. It’s on Sunday, at five a.m.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ora cinci dimineața ar fi prea devreme pentru un meci! Pe bilet scrie p.m., adică după-amiaza: It’s on Sunday, at five p.m.', s: { obiecte: cu(BILET, 'zi', { lumina: true }) } },
  { c: 'B', q: { text: 'Cât costă biletul la meci?', var: ['douăzeci de lei', 'cincisprezece lei', 'trei lei'], corect: 'douăzeci de lei', bine: 'Very good! Price înseamnă preț: douăzeci de lei.', rau: 'Prețul este lângă Price: douăzeci de lei. Trei este poarta, iar cincisprezece, locul.' }, s: { obiecte: cu(BILET, 'pret', { lumina: true }) } },
  { c: 'B', q: { text: 'Where is the concert?', rostit: 'Uită-te din nou la afișul concertului. Where is the concert?', var: ['In City Park.', 'At City Stadium.', 'On Saturday.'], corect: 'In City Park.', bine: 'Well done! La Where răspundem cu locul.', rau: 'Where întreabă locul. Concertul este In City Park. On Saturday răspunde la When.' }, s: { obiecte: AFIS } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: p.m. nu înseamnă noaptea târziu, ci orice oră după prânz. two p.m. este ora paisprezece, după-amiaza.', s: { obiecte: [et('a', '2 p.m. = 14:00', 312, 120, '#fde68a', 34)] } },
  { c: 'B', q: { text: 'Un spectacol începe la 7 p.m. Când pleci de acasă?', rostit: 'Un spectacol începe la seven p.m.. Când pleci de acasă?', var: ['seara, puțin înainte de ora nouăsprezece', 'dimineața, înainte de ora șapte', 'la prânz'], corect: 'seara, puțin înainte de ora nouăsprezece', bine: 'Yes! seven p.m. este ora nouăsprezece, seara.', rau: 'p.m. înseamnă după prânz. seven p.m. este ora nouăsprezece, seara.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Where și When se aseamănă. Where întreabă unde, iar răspunsul este un loc. When întreabă când, iar răspunsul este o zi sau o oră.', s: { obiecte: [et('a', 'Where? → In City Park.', 312, 100, '#bbf7d0', 28), et('b', 'When? → On Saturday.', 312, 200, '#bfdbfe', 28)] } },
  { c: 'B', q: { text: 'When is the show?', rostit: 'Care este răspunsul potrivit la When is the show?', var: ['On Friday, at four p.m.', 'In the School Hall.', 'It’s a school show.'], corect: 'On Friday, at four p.m.', bine: 'Very good! When cere ziua și ora.', rau: 'When întreabă când, deci răspundem cu ziua și ora: On Friday, at four p.m..' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pe bilet sunt trei cuvinte cu numere. Gate este poarta de la intrare. Row este rândul de scaune. Seat este scaunul tău.', s: { obiecte: [ob('a', '🚪', 'Gate: poarta', 130, 140, 70), ob('b', '💺💺💺', 'Row: rândul', 312, 140, 50), ob('c', '💺', 'Seat: scaunul', 494, 140, 70)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe tableta școlii a apărut un afiș digital: School Fair. Un târg al școlii! Citește-l cu mine.', s: { obiecte: TARG, creta: [] } },
  { c: 'B', q: { text: 'Where is the school fair?', rostit: 'Where is the school fair?', var: ['In the School Garden.', 'In the School Hall.', 'In City Park.'], corect: 'In the School Garden.', bine: 'Well done! Târgul este în grădina școlii.', rau: 'Pe afiș, locul este scris pe verde: School Garden, grădina școlii.' }, s: { obiecte: cu(TARG, 'loc', { lumina: true }) } },
  { c: 'B', q: { text: 'Până la ce oră ține târgul?', var: ['până la ora paisprezece', 'până la ora două noaptea', 'până la ora zece'], corect: 'până la ora paisprezece', bine: 'Very good! two p.m. este ora paisprezece.', rau: 'Pe afiș scrie de la ten a.m. la two p.m.. two p.m. este ora paisprezece.' }, s: { obiecte: cu(TARG, 'ora', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ana vrea să meargă sâmbătă după-amiaza. Uite două bilete: unul pentru un film, unul pentru un spectacol.', s: { obiecte: BILETE } },
  { c: 'B', q: { text: 'Care bilet este pentru sâmbătă după-amiaza?', var: ['biletul pentru spectacol', 'biletul pentru film'], corect: 'biletul pentru spectacol', bine: 'Yes! Spectacolul este la five p.m., după-amiaza.', rau: 'Filmul este la eleven a.m., dimineața. Spectacolul este la five p.m., după-amiaza.' }, s: { obiecte: BILETE } },
  { c: 'B', poza: 'arata', t: 'Acum faceți în clasă un afiș în engleză pentru serbarea voastră. Nu uitați cele trei răspunsuri: ce, unde și când.', s: { obiecte: [], creta: ['What? ___', 'Where? In the ___.', 'When? On ___, at ___ p.m.'], cretaY: 100 } },
  { c: 'C', poza: 'bucuros', t: 'Afișul nostru: SPRING SHOW. In the School Hall. On Friday, at five p.m. Songs, poems and dances!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Afișul vostru răspunde la toate întrebările. Oricine îl citește știe unde și când să vină.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre afișe și bilete.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Posters and tickets', randuri: ['a poster, a ticket · a concert, a show, a match, a fair', 'What is it? Where is it? When is it? What time is it?', 'a.m.: dimineața · p.m.: după-amiaza, seara', 'Gate: poarta · Row: rândul · Seat: scaunul · Price: prețul', 'Where cere un loc. When cere o zi sau o oră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'What is it? Ce este? Where is it? Unde? When is it? Când? A.m.: dimineața. P.m.: după-amiaza sau seara. Gate: poarta. Row: rândul. Seat: scaunul. Price: prețul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('A fair înseamnă...', 'Ce înseamnă a fair?', 'un târg', ['un film', 'un meci']),
    b('Price înseamnă...', 'Pe bilet, ce înseamnă Price?', 'prețul', ['poarta', 'rândul']),
    b('Row înseamnă...', 'Pe bilet, ce înseamnă Row?', 'rândul', ['scaunul', 'ora']),
    // mediu
    e('3 p.m. înseamnă...', 'Pe afiș scrie three p.m.. Ce oră este?', 'ora cincisprezece', ['ora trei dimineața', 'ora trei noaptea']),
    e('Where is the film?', 'Where is the film? Care este răspunsul potrivit?', 'At Star Cinema.', ['On Saturday.', 'At eleven a.m.']),
    e('Cum întrebi la ce oră este meciul?', null, 'What time is the match?', ['Where is the match?', 'What is the match?']),
    // de gândire
    e('Biletul: Gate 2, Row 4, Seat 9. Pe unde intri?', 'Pe bilet scrie: Gate doi, Row patru, Seat nouă. Pe unde intri?', 'pe poarta doi', ['pe poarta patru', 'pe poarta nouă'], 'Gate este poarta. Row este rândul, iar Seat este scaunul.'),
    e('Care afiș are toate informațiile?', null, 'SHOW · School Hall · Friday, five p.m.', ['SHOW · Friday, five p.m.', 'SHOW · School Hall'], 'Un afiș bun spune ce este, unde și când.'),
  ];
}
