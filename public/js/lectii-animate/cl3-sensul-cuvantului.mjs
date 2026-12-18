// Limba și literatura română, clasa a III-a: aflăm sensul unui cuvânt nou din mesaj – indiciile din propoziție
// (strachină, flămând), explicația cu „adică” (stână), indiciul prin opus sau prin exemplu; același cuvânt cu
// înțelesuri diferite după mesaj (a prinde, a bate); dicționarul (ordine alfabetică, explicația) și folosirea
// cuvântului nou într-o propoziție a noastră. Merge mai departe de cl2-aceeasi-forma și cl2-sinonime. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sensul-cuvantului', titlu: 'Ce înseamnă cuvântul? Indiciile din mesaj', icon: '🕵️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-sensul-cuvantului'] };
export const CAPITOLE = ['Pornim', 'Indiciile', 'Mai multe înțelesuri', 'Dicționarul', 'Regula'];

const prop = (w, y = 110, alt = {}) => ({ k: 'pr', w, box: true, m: 24, x: 312, y, ...alt });
const cuvant = (w, y = 250) => ({ k: 'cv', w, box: true, bg: '#fde68a', m: 30, x: 312, y });
const PRINDE = coloanaCuv([
  ['a', 'Radu a prins mingea.'],
  ['b', 'Am prins trenul în ultima clipă.'],
  ['c', 'Bunica a prins o răceală.'],
], 90, { m: 22 }, 90);
const SENSURI = [
  ...PRINDE.map((o) => ({ ...o, x: 210 })),
  { k: 'sa', w: 'a apucat', box: true, bg: '#bbf7d0', m: 20, x: 500, y: 90 },
  { k: 'sb', w: 'a ajuns la timp', box: true, bg: '#bbf7d0', m: 20, x: 500, y: 180 },
  { k: 'sc', w: 's-a îmbolnăvit', box: true, bg: '#bbf7d0', m: 20, x: 500, y: 270 },
];
const DICTIONAR = [
  { k: 'dic', e: '📖', x: 312, y: 90, m: 100 },
  { k: 'd1', w: 'STRACHINĂ – farfurie adâncă, de lut.', box: true, bg: '#fef3c7', m: 22, x: 312, y: 230 },
  { k: 'd2', w: 'STRĂBUN – bunicul bunicilor noștri.', box: true, bg: '#fef3c7', m: 22, x: 312, y: 300 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devenim detectivi de cuvinte. Aflăm ce înseamnă un cuvânt nou, fără să ne oprim din citit.' },
  { c: 'C', poza: 'gandeste', t: 'Când dau de un cuvânt pe care nu-l știu, mă încurc și nu mai înțeleg nimic.' },
  { c: 'B', poza: 'bucuros', t: 'Nu e nevoie să te încurci! Cuvintele din jurul lui îți lasă indicii, ca urmele unui detectiv.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: Bunica a pus pe masă o strachină cu ciorbă fierbinte. Ce poate fi o strachină? Ciorba o punem într-o farfurie adâncă. Deci strachina este o farfurie adâncă, de lut.', s: { obiecte: [prop('Bunica a pus pe masă o strachină cu ciorbă.'), cuvant('strachină = farfurie adâncă'), { k: 'em', e: '🥣', x: 312, y: 350, m: 60 }] } },
  { c: 'B', q: { text: '„Câinele era flămând. Nu mâncase nimic de dimineață.” Ce înseamnă flămând?', rostit: 'Câinele era flămând. Nu mâncase nimic de dimineață. Ce înseamnă flămând?', var: ['foarte înfometat', 'foarte obosit', 'foarte vesel'], corect: 'foarte înfometat', bine: 'Bravo! Indiciul a fost: nu mâncase nimic de dimineață.', rau: 'Propoziția a doua ne ajută: nu mâncase nimic. Flămând înseamnă foarte înfometat.' }, s: { obiecte: [prop('Câinele era flămând. Nu mâncase nimic.'), { k: 'em', e: '🐕', x: 312, y: 260, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori textul ne explică singur cuvântul, cu ajutorul lui adică. Ciobanul a urcat la stână, adică la locul de la munte unde se face brânza.', s: { obiecte: [prop('Ciobanul a urcat la stână, adică la locul', 90), { k: 'pr2', w: 'de la munte unde se face brânza.', box: true, m: 24, x: 312, y: 150 }, { k: 'em', e: '🐑🧀', x: 312, y: 280, m: 80 }] } },
  { c: 'B', q: { text: 'Ce este stâna?', rostit: null, var: ['unde se face brânza', 'o casă de vacanță', 'un vârf de munte'], corect: 'unde se face brânza', bine: 'Corect! Cuvântul adică ne-a dat explicația.', rau: 'După cuvântul adică vine explicația: locul de la munte unde se face brânza.' } },
  { c: 'B', q: { text: '„Pisica era zburdalnică: nu stătea o clipă locului.” Ce înseamnă zburdalnică?', rostit: 'Pisica era zburdalnică: nu stătea o clipă locului. Ce înseamnă zburdalnică?', var: ['neastâmpărată', 'leneșă', 'supărată'], corect: 'neastâmpărată', bine: 'Perfect! Cine nu stă o clipă locului este neastâmpărat, zburdalnic.', rau: 'Indiciul este: nu stătea o clipă locului. Zburdalnică înseamnă neastâmpărată, jucăușă.' }, s: { obiecte: [prop('Pisica era zburdalnică: nu stătea locului.'), { k: 'em', e: '🐈', x: 312, y: 260, m: 100 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Același cuvânt își poate schimba înțelesul după mesaj. Ascultă: Radu a prins mingea. Am prins trenul în ultima clipă. Bunica a prins o răceală.', s: { obiecte: PRINDE } },
  { c: 'C', poza: 'gandeste', t: 'În fiecare propoziție, a prins înseamnă altceva! Mingea a apucat-o, trenul l-a ajuns la timp, iar răceala…' },
  { c: 'B', poza: 'arata', t: 'Bunica s-a îmbolnăvit! Vezi? Restul propoziției ne spune ce înțeles are cuvântul.', s: { obiecte: SENSURI } },
  { c: 'B', q: { text: '„Afară bate vântul.” Ce înseamnă aici „bate”?', rostit: 'Afară bate vântul. Ce înseamnă aici cuvântul bate?', var: ['suflă', 'lovește', 'câștigă'], corect: 'suflă', bine: 'Bravo! Vântul bate, adică suflă.', rau: 'Când vorbim despre vânt, bate înseamnă suflă.' }, s: { obiecte: [prop('Afară bate vântul.'), { k: 'em', e: '🌬️', x: 312, y: 260, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când indiciile nu ajung, deschidem dicționarul. Cuvintele sunt așezate în ordine alfabetică, iar lângă fiecare scrie ce înseamnă.', s: { obiecte: DICTIONAR } },
  { c: 'B', q: { text: 'Unde găsim sigur înțelesul unui cuvânt?', rostit: null, var: ['în dicționar', 'în orar', 'în cuprins'], corect: 'în dicționar', bine: 'Bravo! Dicționarul explică înțelesul cuvintelor.', rau: 'Dicționarul este cartea care explică înțelesul cuvintelor.' }, s: { obiecte: cu(DICTIONAR, 'dic', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci întâi caut indicii, apoi verific în dicționar dacă am ghicit bine!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și ca să nu-l uiți, folosește cuvântul nou într-o propoziție a ta. De exemplu: Seara, bunicul mi-a pus supa într-o strachină pictată.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm ce înseamnă un cuvânt.', s: { obiecte: [], card: { titlu: '⭐ Sensul cuvântului', randuri: ['Căutăm indicii în cuvintele din jur.', 'Adică ne aduce explicația.', 'Același cuvânt poate avea înțelesuri diferite.', 'Verificăm în dicționar și folosim cuvântul nou.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută indicii în cuvintele din jur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Drumețul era istovit după urcușul lung. Ce înseamnă istovit?', null, 'foarte obosit', ['foarte vesel', 'foarte flămând']),
    e('Fântâna era secată, adică nu mai avea apă. Ce înseamnă secată?', null, 'fără apă', ['plină', 'nouă'], 'După adică vine explicația.'),
    e('Iepurele a zbughit-o în tufiș, cât ai clipi. Ce a făcut iepurele?', null, 'a fugit repede', ['a dormit', 'a mâncat']),
    e('Mama a prins rufele pe sârmă. Ce înseamnă aici a prins?', null, 'a agățat', ['a ajuns la timp', 's-a îmbolnăvit'], 'Restul propoziției ne arată înțelesul.'),
    e('Unde verificăm înțelesul unui cuvânt?', null, 'în dicționar', ['în orar', 'pe hartă']),
    e('Ceasul din turn a bătut ora prânzului. Ce înseamnă aici a bătut?', null, 'a sunat', ['a lovit pe cineva', 'a câștigat']),
  ];
}
