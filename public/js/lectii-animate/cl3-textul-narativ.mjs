// Limba și literatura română, clasa a III-a: textul narativ – povestește o întâmplare, pas cu pas; îl deosebim
// de poezie (sentimente, versuri) și de textul informativ (fapte adevărate); acțiunea (ce se întâmplă), locul,
// timpul, personajele; povestitorul care spune „el, ea” sau chiar personajul care spune „eu”.
// Text original: „Zmeul fugar”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-textul-narativ', titlu: 'Textul narativ: ce se întâmplă, unde și când', icon: '🪁', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-textul-narativ'] };
export const CAPITOLE = ['Pornim', 'Ce este', 'Ce, unde, când', 'Cine povestește', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Zmeul fugar', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Într-o sâmbătă de toamnă, Matei a urcat cu zmeul pe deal.'],
    ['r1', 'Vântul bătea tare, iar zmeul a urcat sus, peste plopi.'],
    ['r2', 'Deodată, sfoara i-a scăpat din mână.'],
    ['r3', 'Zmeul a zburat până în curtea vecinei, doamna Elena.'],
    ['r4', 'Ea i l-a adus înapoi, împreună cu o cană de ceai cald.'],
  ], 95, { m: 17 }, 52),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const TIPURI = [
  { k: 't1', w: 'poezia', box: true, bg: '#fbcfe8', m: 24, x: 110, y: 70 },
  { k: 't2', w: 'textul informativ', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 70 },
  { k: 't3', w: 'textul narativ', box: true, bg: '#bbf7d0', m: 24, x: 514, y: 70 },
  { k: 'e1', e: '🎵', x: 110, y: 180, m: 70 }, { k: 'e2', e: '🔬', x: 312, y: 180, m: 70 }, { k: 'e3', e: '🪁', x: 514, y: 180, m: 70 },
  { k: 'd1', w: 'versuri, ce simte', box: true, m: 18, x: 110, y: 290 },
  { k: 'd2', w: 'fapte adevărate', box: true, m: 18, x: 312, y: 290 },
  { k: 'd3', w: 'o întâmplare', box: true, m: 18, x: 514, y: 290 },
];
const ELEMENTE = [
  ...rand([['mat', '👦', 'Matei'], ['zm', '🪁', 'zmeul'], ['ele', '👵', 'doamna Elena']], 90, { m: 70 }),
  { k: 'u', w: 'Unde? pe deal, în curtea vecinei', box: true, bg: '#bfdbfe', m: 20, x: 312, y: 240 },
  { k: 'c', w: 'Când? într-o sâmbătă de toamnă', box: true, bg: '#bfdbfe', m: 20, x: 312, y: 310 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem mai bine textul care ne spune o întâmplare: textul narativ.' },
  { c: 'C', poza: 'gandeste', t: 'Narativ? E un cuvânt nou pentru mine.' },
  { c: 'B', poza: 'arata', t: 'A nara înseamnă a povesti. Ascultă: Zmeul fugar. Într-o sâmbătă de toamnă, Matei a urcat cu zmeul pe deal. Vântul bătea tare, iar zmeul a urcat sus, peste plopi. Deodată, sfoara i-a scăpat din mână. Zmeul a zburat până în curtea vecinei, doamna Elena. Ea i l-a adus înapoi, împreună cu o cană de ceai cald.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Ce vecină bună! Și ceaiul cald, după vântul de pe deal!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Textul acesta ne povestește o întâmplare, pas cu pas. De aceea îl numim text narativ. Poezia ne arată ce simte cineva, iar textul informativ ne dă fapte adevărate.', s: { obiecte: TIPURI } },
  { c: 'B', q: { text: '„Într-o zi, un pui de rață s-a rătăcit în stuf.” Ce fel de text începe așa?', rostit: 'Într-o zi, un pui de rață s-a rătăcit în stuf. Ce fel de text începe așa?', var: ['text narativ', 'poezie', 'text informativ'], corect: 'text narativ', bine: 'Bravo! Începe o întâmplare cu un personaj. Este un text narativ.', rau: 'Puiul de rață se rătăcește: este o întâmplare. Deci este un text narativ.' }, s: { obiecte: cu(TIPURI, ['t3', 'e3', 'd3'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Tot ce se întâmplă în text se numește acțiune. Matei înalță zmeul, sfoara îi scapă, zmeul zboară, vecina i-l aduce.', s: { obiecte: lumina(['r0', 'r2', 'r3', 'r4']) } },
  { c: 'B', q: { text: 'Ce s-a întâmplat deodată?', rostit: null, var: ['i-a scăpat sfoara', 'a început ploaia', 's-a rupt zmeul'], corect: 'i-a scăpat sfoara', bine: 'Corect! Cuvântul deodată ne anunță ceva neașteptat.', rau: 'Al treilea rând spune: Deodată, sfoara i-a scăpat din mână.' }, s: { obiecte: lumina('r2') } },
  { c: 'B', poza: 'arata', t: 'Orice text narativ are personaje, un loc și un timp. Personajele sunt Matei și doamna Elena. Locul: pe deal, apoi în curtea vecinei. Timpul: într-o sâmbătă de toamnă.', s: { obiecte: ELEMENTE } },
  { c: 'B', q: { text: 'Unde a ajuns zmeul?', rostit: null, var: ['în curtea vecinei', 'pe acoperiș', 'în râu'], corect: 'în curtea vecinei', bine: 'Bravo! Zmeul a zburat până în curtea doamnei Elena.', rau: 'Al patrulea rând: Zmeul a zburat până în curtea vecinei.' }, s: { obiecte: lumina('r3') } },
  { c: 'B', q: { text: 'Când se petrece întâmplarea?', rostit: null, var: ['o sâmbătă de toamnă', 'o seară de iarnă', 'o zi de vară'], corect: 'o sâmbătă de toamnă', bine: 'Perfect! Primul rând ne spune timpul.', rau: 'Primul rând spune: Într-o sâmbătă de toamnă.' }, s: { obiecte: lumina('r0') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cineva ne spune întâmplarea: povestitorul. Aici povestitorul nu e personaj. El spune: Matei a urcat, ea i l-a adus.', s: { obiecte: [{ k: 'pov', e: '🗣️', x: 312, y: 120, m: 100 }, { k: 'pv', w: 'Matei a urcat cu zmeul.', box: true, m: 24, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori povestitorul este chiar personajul. Atunci spune eu: Am urcat cu zmeul pe deal. Deodată, mi-a scăpat sfoara!', s: { obiecte: [{ k: 'pov', e: '👦', x: 312, y: 120, m: 100 }, { k: 'pv', w: 'Am urcat cu zmeul pe deal.', box: true, bg: '#fde68a', m: 24, x: 312, y: 270 }] } },
  { c: 'C', poza: 'bucuros', t: 'Când povestesc ce am făcut în vacanță, eu sunt povestitorul și personajul!' },
  { c: 'B', q: { text: '„Am alergat după zmeu până la gard.” Cine povestește?', rostit: 'Am alergat după zmeu până la gard. Cine povestește?', var: ['chiar personajul', 'un povestitor din afară'], corect: 'chiar personajul', bine: 'Bravo! Cuvintele am alergat arată că personajul povestește despre el însuși.', rau: 'Am alergat înseamnă eu am alergat. Povestește chiar personajul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este textul narativ.', s: { obiecte: [], card: { titlu: '⭐ Textul narativ', randuri: ['Povestește o întâmplare, pas cu pas.', 'Are acțiune, personaje, loc și timp.', 'Povestitorul spune el, ea sau chiar eu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Textul narativ povestește o întâmplare, cu personaje, loc și timp.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const TXT = 'Într-o seară de iarnă, Radu a găsit un cățel în fața blocului.';
  return [
    e('Ce ne spune un text narativ?', null, 'o întâmplare', ['o rețetă', 'un orar']),
    e('Albinele trăiesc în stup și fac miere. Ce fel de text este?', null, 'informativ', ['narativ', 'poezie'], 'Ne dă fapte adevărate, fără o întâmplare.'),
    e(`${TXT} Când se petrece?`, null, 'iarna, seara', ['vara, dimineața', 'toamna, la prânz']),
    e(`${TXT} Unde se petrece?`, null, 'în fața blocului', ['în pădure', 'la școală']),
    e('Am deschis ușa și am văzut zăpada. Cine povestește?', null, 'chiar personajul', ['un povestitor din afară'], 'Cuvintele am deschis, am văzut arată că povestește personajul.'),
    e('Cum se numește tot ce se întâmplă într-un text narativ?', null, 'acțiunea', ['strofa', 'titlul']),
  ];
}
