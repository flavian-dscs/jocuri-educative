// Comunicare în limba română, clasa I: Înțelegem textul citit – personajele (cine?), locul (unde?), timpul (când?)
// și ce s-a întâmplat. Text original: „Morcovul fugar”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-cine-unde-cand', titlu: 'Înțelegem textul: cine, unde, când?', icon: '⛄', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-romana-textul-cine-unde-cand'] };
export const CAPITOLE = ['Pornim', 'Cine?', 'Unde?', 'Când?', 'Regula'];

// textul, propoziție cu propoziție, sub titlu
const TEXT = [
  { k: 'titlu', w: 'Morcovul fugar', x: 312, y: 40, m: 30, c: '#fde68a' },
  ...coloanaCuv([
    ['p0', 'Într-o dimineață de iarnă, Ionuț și cățelul Grivei au ieșit în parc.'],
    ['p1', 'Ionuț a făcut un om de zăpadă cu nas de morcov.'],
    ['p2', 'Grivei a luat morcovul și a fugit cu el!'],
    ['p3', 'Ionuț a râs și a alergat după el.'],
  ], 110, { m: 16 }, 72),
];
const intrebare = (w) => ({ k: 'intr', w, box: true, bg: '#fde68a', m: 40, x: 312, y: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când citim un text, ne întrebăm: cine, unde, când și ce s-a întâmplat? Ascultă povestea mea, Morcovul fugar.', s: { obiecte: [{ k: 'om', e: '⛄🐕', x: 312, y: 180, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Într-o dimineață de iarnă, Ionuț și cățelul Grivei au ieșit în parc. Ionuț a făcut un om de zăpadă cu nas de morcov. Grivei a luat morcovul și a fugit cu el! Ionuț a râs și a alergat după el.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Ce cățel poznaș!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima întrebare: cine? Cei care fac ceva în poveste se numesc personaje. Personajele pot fi oameni, dar și animale.', s: { obiecte: [intrebare('Cine?'), ...rand([['io', '👦', 'Ionuț'], ['gr', '🐕', 'Grivei']], 250, { m: 100 })] } },
  { c: 'B', q: { text: 'Cine sunt personajele poveștii?', rostit: null, var: ['Ionuț și Grivei', 'mama și tata', 'Bipo și Ana'], corect: 'Ionuț și Grivei', bine: 'Bravo! Ionuț și cățelul Grivei sunt personajele.', rau: 'În poveste fac ceva Ionuț și cățelul Grivei. Ei sunt personajele.' }, s: { obiecte: cu(TEXT, 'p0', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua întrebare: unde? Locul ne spune unde se petrece întâmplarea. Poate fi acasă, la școală, în pădure, în parc.', s: { obiecte: [intrebare('Unde?'), ...rand([['ac', '🏠', 'acasă'], ['sc', '🏫', 'la școală'], ['pa', '🌳', 'în parc']], 250, { m: 90 })] } },
  { c: 'B', q: { text: 'Unde se petrece povestea?', rostit: null, var: ['în parc', 'la școală', 'în pădure'], corect: 'în parc', bine: 'Corect! Ionuț și Grivei au ieșit în parc.', rau: 'Citește din nou primul rând: au ieșit în parc.' }, s: { obiecte: cu(TEXT, 'p0', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A treia întrebare: când? Timpul ne spune când se petrece întâmplarea. Cuvinte ca dimineața, seara, ieri, iarna sau vara ne ajută.', s: { obiecte: [intrebare('Când?'), ...rand([['di', '🌅', 'dimineața'], ['se', '🌙', 'seara'], ['ia', '❄️', 'iarna'], ['va', '☀️', 'vara']], 250, { m: 80 })] } },
  { c: 'B', q: { text: 'Când se petrece povestea?', rostit: null, var: ['într-o dimineață de iarnă', 'într-o seară de vară', 'noaptea'], corect: 'într-o dimineață de iarnă', bine: 'Bravo! Era dimineață și era iarnă. De aceea era zăpadă.', rau: 'Primul rând ne spune: într-o dimineață de iarnă.' }, s: { obiecte: cu(TEXT, 'p0', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și zăpada ne arată că era iarnă!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Uneori textul nu spune direct, dar găsim indicii. Iar acum, ultima întrebare: ce s-a întâmplat?' },
  { c: 'B', q: { text: 'Ce a făcut Grivei?', rostit: null, var: ['a fugit cu morcovul', 'a construit o casă', 'a dormit'], corect: 'a fugit cu morcovul', bine: 'Perfect! Grivei a luat morcovul și a fugit cu el.', rau: 'Citește al treilea rând: Grivei a luat morcovul și a fugit cu el.' }, s: { obiecte: cu(TEXT, 'p2', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ca să înțelegi un text, întreabă-te cine, unde, când și ce s-a întâmplat.', s: { obiecte: [], card: { titlu: '⭐ Înțelegem textul', randuri: ['Cine? – personajele (oameni sau animale)', 'Unde? – locul · Când? – timpul', 'Ce s-a întâmplat? – întâmplarea'] } } },
  FINAL,
];

export function exercitii() {
  const TXT = 'Vara, Maria și bunicul ei pescuiesc pe malul lacului.';
  const e = (q, corect, alte, ajutor = 'Citește din nou propoziția și caută răspunsul.') => ({ q: `${TXT} ${q}`, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cine sunt personajele?', 'Maria și bunicul', ['Maria și mama', 'peștii']),
    e('Unde sunt ei?', 'pe malul lacului', ['în parc', 'acasă']),
    e('Când se petrece întâmplarea?', 'vara', ['iarna', 'noaptea']),
    e('Ce fac ei?', 'pescuiesc', ['citesc', 'dorm']),
    { q: 'Cum se numesc cei care fac ceva într-o poveste?', rostit: null, var: ['personaje', 'titluri', 'alineate'], corect: 'personaje', ajutor: 'Ei răspund la întrebarea: cine?' },
    { q: 'Ce cuvânt ne spune când?', rostit: null, var: ['dimineața', 'parcul', 'Ionuț'], corect: 'dimineața', ajutor: 'Timpul ne spune momentul: dimineața, seara, iarna.' },
  ];
}
