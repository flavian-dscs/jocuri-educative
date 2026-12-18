// Limba și literatura română, clasa a III-a: sunt de acord sau nu cu faptele personajelor – judecăm fapta, nu
// persoana; „Sunt de acord cu…, pentru că…”, „Nu sunt de acord…, pentru că…”; motivul îl luăm din text;
// păreri diferite despre aceeași faptă, ascultate cu respect; ce ne învață textul. Merge mai departe de
// cl2-parerea-mea (fapt și părere). Text original: „Geamul magaziei”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-parerea-mea', titlu: 'Sunt de acord sau nu? Părerea despre fapte', icon: '⚖️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-parerea-mea'] };
export const CAPITOLE = ['Pornim', 'Fapta, nu persoana', 'Cu motive din text', 'Păreri diferite', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Geamul magaziei', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'În pauză, Tudor a lovit mingea prea tare.'],
    ['r1', 'Mingea a spart geamul magaziei școlii.'],
    ['r2', 'Colegii lui au fugit care încotro.'],
    ['r3', 'Tudor a rămas și i-a spus paznicului adevărul.'],
    ['r4', 'Andrei i-a șoptit: Puteai să taci, nu te-a văzut nimeni!'],
    ['r5', 'Tudor a răspuns: Am greșit eu, așa că repar eu.'],
    ['r6', 'A doua zi, a adus bani din pușculiță pentru geam.'],
  ], 80, { m: 17 }, 45),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const FORMULE = [
  { k: 'f1', w: 'Sunt de acord cu fapta lui…, pentru că…', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 120 },
  { k: 'f2', w: 'Nu sunt de acord cu…, pentru că…', box: true, bg: '#fecaca', m: 22, x: 312, y: 230 },
];
const DOUA = [
  { k: 'p1', e: '🧒', x: 140, y: 90, m: 80 },
  { k: 'p2', e: '👧', x: 484, y: 90, m: 80 },
  { k: 'o1', w: 'Bine a făcut că a plătit.', box: true, bg: '#bfdbfe', m: 18, x: 150, y: 230 },
  { k: 'o2', w: 'Ajungea să-și ceară iertare.', box: true, bg: '#fde68a', m: 18, x: 474, y: 230 },
  { k: 'r', w: 'Amândoi au motive.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 340 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să spui o părere cu motive. Azi spunem dacă suntem de acord sau nu cu faptele personajelor dintr-un text.' },
  { c: 'C', poza: 'gandeste', t: 'Adică judecăm personajele?' },
  { c: 'B', poza: 'arata', t: 'Judecăm faptele lor. Ascultă: Geamul magaziei. În pauză, Tudor a lovit mingea prea tare. Mingea a spart geamul magaziei școlii. Colegii lui au fugit care încotro. Tudor a rămas și i-a spus paznicului adevărul. Andrei i-a șoptit: Puteai să taci, nu te-a văzut nimeni! Tudor a răspuns: Am greșit eu, așa că repar eu. A doua zi, a adus bani din pușculiță pentru geam.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Am deja o părere despre Tudor!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când spunem părerea, vorbim despre faptă, nu despre persoană. Spunem: Nu e bine că au fugit. Nu spunem: Colegii sunt răi. Oricine poate greși și se poate îndrepta.', s: { obiecte: lumina('r2') } },
  { c: 'B', poza: 'arata', t: 'Folosim două formule, pe care le vezi pe tablă: Sunt de acord și Nu sunt de acord. După ele vine mereu pentru că și motivul nostru.', s: { obiecte: FORMULE } },
  { c: 'B', q: { text: 'Care părere vorbește despre faptă, frumos?', rostit: null, var: ['Nu trebuiau să fugă.', 'Colegii sunt răi.', 'Nu-mi pasă.'], corect: 'Nu trebuiau să fugă.', bine: 'Bravo! Ai judecat fapta, fără să jignești pe nimeni.', rau: 'Spunem ce credem despre faptă: Nu e bine că au fugit. Nu jignim persoanele.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O părere e puternică dacă motivul vine din text. De exemplu: Sunt de acord cu fapta lui Tudor, pentru că a spus adevărul, deși nu-l văzuse nimeni.', s: { obiecte: lumina('r3') } },
  { c: 'B', q: { text: 'Care motiv pentru părerea despre Tudor vine din text?', rostit: null, var: ['a recunoscut greșeala', 'are o minge nouă', 'e cel mai înalt'], corect: 'a recunoscut greșeala', bine: 'Corect! Textul spune că Tudor a rămas și a spus adevărul.', rau: 'Căutăm motivul în text: Tudor a rămas și a spus adevărul.' }, s: { obiecte: lumina(['r3', 'r5']) } },
  { c: 'B', q: { text: 'Andrei a zis: Puteai să taci! Ești de acord cu sfatul lui?', rostit: null, var: ['nu, adevărul contează', 'da, nu-l vedea nimeni'], corect: 'nu, adevărul contează', bine: 'Bravo! Adevărul contează chiar și când nu ne vede nimeni.', rau: 'Gândește-te: Tudor a făcut paguba. E corect să spunem adevărul chiar dacă nu ne vede nimeni.' }, s: { obiecte: lumina('r4') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori, colegii au păreri diferite. Unul crede că Tudor a făcut bine că a plătit din pușculiță. Altul crede că ajungea să-și ceară iertare. Amândoi pot avea dreptate, dacă își spun motivele.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Eu cred că a făcut bine că a plătit, pentru că așa a reparat paguba.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine spus! Când auzim altă părere, ascultăm până la capăt, nu întrerupem și răspundem politicos: Înțeleg ce spui, dar eu cred altfel. Apoi spunem motivul.', s: { obiecte: [{ k: 'r', w: 'Înțeleg ce spui, dar eu cred altfel.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 180 }] } },
  { c: 'B', q: { text: 'Colegul are altă părere decât tine. Ce spui?', rostit: null, var: ['Înțeleg, dar cred altfel.', 'Greșești și gata!', 'Taci!'], corect: 'Înțeleg, dar cred altfel.', bine: 'Bravo! Așa spui ce gândești și îl respecți pe celălalt.', rau: 'Răspundem politicos: Înțeleg ce spui, dar eu cred altfel. Apoi spunem motivul.' } },
  { c: 'B', q: { text: 'Ce ne învață textul Geamul magaziei?', rostit: null, var: ['să ne recunoaștem greșelile', 'să fugim de necazuri', 'să nu jucăm fotbal'], corect: 'să ne recunoaștem greșelile', bine: 'Perfect! Cine își recunoaște greșeala și o repară câștigă încrederea celorlalți.', rau: 'Tudor și-a recunoscut greșeala și a reparat-o. Asta ne învață textul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum spunem dacă suntem de acord.', s: { obiecte: [], card: { titlu: '⭐ Sunt de acord sau nu?', randuri: ['Judecăm fapta, nu persoana.', 'Spunem: Sunt de acord sau Nu sunt de acord, pentru că…', 'Motivul îl luăm din text.', 'Ascultăm și respectăm alte păreri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spunem părerea despre faptă și o susținem cu un motiv din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce judecăm când spunem o părere despre un personaj?', null, 'fapta lui', ['numele lui', 'hainele lui']),
    e('Cu ce cuvinte începem motivul?', null, 'pentru că', ['și gata', 'nu știu']),
    e('De unde luăm motivul pentru părerea noastră?', null, 'din text', ['din altă poveste', 'de nicăieri']),
    e('Ursul a mâncat toată mierea, fără să împartă. Ești de acord cu fapta lui?', null, 'nu, trebuia să împartă', ['da, a făcut bine'], 'Gândește-te la ceilalți, care au rămas fără miere.'),
    e('Colegul nu este de acord cu tine. Ce faci?', null, 'îl las să termine', ['îl întrerup', 'râd de el']),
    e('Care răspuns este politicos?', null, 'Eu cred altfel.', ['Habar n-ai!', 'Ce prostie!'], 'Spunem ce credem fără să jignim.'),
  ];
}
