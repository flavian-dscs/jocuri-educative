// Limba modernă 1 (engleză), clasa a IV-a: Afișul și biletul: unde și când are loc evenimentul (a poster, a ticket; What is it?
// Where is it? When is it?; CONCERT – Saturday, 12 May, 6 p.m., City Park; am și p.m.; biletul la meci: Football match, City
// Stadium, Gate 3, Seat 15, 5 o’clock; afișul digital al unui spectacol școlar). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-afisul-biletul', titlu: 'Posters and tickets: afișul și biletul', icon: '🎟️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-afisul-biletul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['What is it? A school show. Where is it? In the School Hall. When is it? On Friday, at four p.m.!', 'What is it? Where is it? When is it?', 'On Sunday, at five o’clock', 'When is the school show?', 'On Saturday, at six p.m', 'What time is the match?', 'On Friday, at four p.m', 'Where is the concert?', 'Sunday, five o’clock', 'Posters and tickets', 'Where is the show?', 'What is the show?', 'When is the show?', 'a football match', 'At seven o’clock', 'At three o’clock', 'At five o’clock', 'At the stadium', 'a school show', 'At the school', 'City Stadium', 'In City Park', 'Where is it?', 'What is it?', 'When is it?', 'City Park', 'eight p.m', 'Very good', 'Well done', 'a poster', 'a ticket', 'four p.m', 'six p.m', 'a show', 'Friday', 'Hello', 'Gate', 'hall', 'Seat', 'show', 'a.m', 'p.m', 'Row'];
export const CAPITOLE = ['Pornim', 'Afișul', 'Biletul', 'Afișul digital', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const AFIS = [
  ob('note', '🎵', '', 312, 45, 50), et('ce', 'CONCERT', 312, 110, '#fecdd3', 40),
  et('zi', 'Saturday, 12 May', 312, 185, '#fffbea', 28), et('ora', '6 p.m.', 312, 245, '#fffbea', 28), et('loc', 'City Park', 312, 305, '#bbf7d0', 28),
];
const BILET = [
  ob('minge', '⚽', '', 100, 60, 50), et('ce', 'FOOTBALL MATCH', 330, 60, '#bfdbfe', 30),
  et('loc', 'City Stadium', 200, 140, '#bbf7d0', 24), et('zi', 'Sunday, 5 o’clock', 460, 140, '#fffbea', 24),
  et('poarta', 'Gate 3', 160, 230, '#fde68a', 26), et('rand', 'Row 7', 312, 230, '#fde68a', 26), et('loc2', 'Seat 15', 464, 230, '#fde68a', 26),
];
const DIGITAL = [
  ob('tableta', '📱', '', 80, 70, 60), et('ce', 'SCHOOL SHOW', 340, 70, '#fecdd3', 32),
  et('zi', 'Friday, 3 June', 312, 160, '#fffbea', 26), et('ora', '4 p.m.', 312, 225, '#fffbea', 26), et('loc', 'School Hall', 312, 290, '#bbf7d0', 26),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi citim un afiș și un bilet în engleză. Aflăm ce eveniment este, unde are loc și când.', s: { obiecte: [ob('bilet', '🎟️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să merg la un concert! Dar de unde știu când începe?' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Afișul se spune a poster. Pe un afiș găsim trei lucruri importante: ce eveniment este, unde are loc și când. Uite un afiș.', s: { obiecte: AFIS, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi întrebăm: What is it? Ce este? Cu litere mari scrie: CONCERT. Este un concert.', s: { obiecte: AFIS.map((o) => (o.k === 'ce' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Apoi: Where is it? Unde este? Răspunsul este locul: In City Park. În parcul orașului.', s: { obiecte: AFIS.map((o) => (o.k === 'loc' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Și: When is it? Când este? Sâmbătă, douăsprezece mai: On Saturday, at six p.m. p.m. înseamnă după-amiaza sau seara, iar a.m. înseamnă dimineața.', s: { obiecte: AFIS.map((o) => (['zi', 'ora'].includes(o.k) ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Where is the concert?', rostit: 'Where is the concert? Uită-te pe afiș.', var: ['In City Park.', 'At the school.', 'At the stadium.'], corect: 'In City Park.', bine: 'Very good! Concertul este în parcul orașului: In City Park.', rau: 'Pe afiș, locul este scris jos, pe verde: City Park.' }, s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'La ce oră începe concertul?', var: ['la ora șase seara', 'la ora șase dimineața', 'la ora douăsprezece'], corect: 'la ora șase seara', bine: 'Well done! six p.m. înseamnă ora șase seara.', rau: 'Pe afiș scrie six p.m.. p.m. înseamnă după-amiaza sau seara. Douăsprezece este data: douăsprezece mai.' } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Biletul de intrare se spune a ticket. Uite un bilet la un meci de fotbal, a football match. Meciul este la City Stadium, stadionul orașului, duminică, la ora cinci.', s: { obiecte: BILET, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe bilet mai găsim pe unde intrăm și unde stăm. Poarta este Gate, rândul este Row, iar locul tău, scaunul, este Seat.', s: { obiecte: BILET.map((o) => (['poarta', 'rand', 'loc2'].includes(o.k) ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Pe ce poartă intri la meci?', var: ['poarta trei', 'poarta cincisprezece', 'poarta șapte'], corect: 'poarta trei', bine: 'Very good! Gate înseamnă poartă: poarta trei.', rau: 'Poarta este Gate, iar pe bilet scrie Gate trei. Cincisprezece este locul, Seat.' }, s: { obiecte: BILET } },
  { c: 'B', q: { text: 'What time is the match?', rostit: 'What time is the match?', var: ['At five o’clock.', 'At three o’clock.', 'At seven o’clock.'], corect: 'At five o’clock.', bine: 'Well done! Meciul începe la ora cinci.', rau: 'Pe bilet scrie: Sunday, five o’clock. Meciul este la ora cinci.' } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Multe afișe sunt acum digitale, pe ecranul unei tablete sau pe site-ul școlii. Le citim la fel: ce, unde și când. Iată un spectacol școlar: a school show.', s: { obiecte: DIGITAL } },
  { c: 'B', poza: 'arata', t: 'show înseamnă spectacol, iar hall înseamnă sală. Spectacolul este vineri, trei iunie, la ora patru după-amiaza, în sala școlii.', s: { obiecte: DIGITAL.map((o) => (o.k === 'loc' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'When is the school show?', rostit: 'When is the school show?', var: ['On Friday, at four p.m.', 'On Saturday, at six p.m.', 'On Sunday, at five o’clock.'], corect: 'On Friday, at four p.m.', bine: 'Very good! Vineri, la ora patru după-amiaza.', rau: 'Pe afișul digital scrie: Friday, la four p.m.. Adică vineri, la patru după-amiaza.' }, s: { obiecte: DIGITAL } },
  { c: 'C', poza: 'bucuros', t: 'What is it? A school show. Where is it? In the School Hall. When is it? On Friday, at four p.m.!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei întrebări pentru orice afiș sau bilet.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Posters and tickets', randuri: ['a poster: afiș · a ticket: bilet', 'What is it? Where is it? When is it?', 'On Saturday, at six p.m. · p.m.: după-amiaza, seara · a.m.: dimineața', 'Gate: poarta · Row: rândul · Seat: locul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'A poster: afiș. A ticket: bilet. What is it? Ce este? Where is it? Unde este? When is it? Când este? P.m.: după-amiaza sau seara. A.m.: dimineața. Gate: poartă. Seat: loc.' });
  return [
    e('A ticket înseamnă...', 'Ce înseamnă a ticket?', 'un bilet', ['un afiș', 'un concert']),
    e('Where is it? înseamnă...', 'Ce înseamnă Where is it?', 'Unde este?', ['Când este?', 'Ce este?']),
    e('Pe afiș: 8 . Când este?', 'Pe afiș scrie: eight p.m.. Când este evenimentul?', 'la ora opt seara', ['la ora opt dimineața', 'pe opt mai']),
    e('Seat înseamnă...', 'Pe bilet, ce înseamnă Seat?', 'locul, scaunul', ['poarta', 'prețul']),
    e('Cum întrebi când are loc spectacolul?', null, 'When is the show?', ['Where is the show?', 'What is the show?']),
    e('A show înseamnă...', 'Ce înseamnă a show?', 'un spectacol', ['o sală', 'un meci']),
  ];
}
