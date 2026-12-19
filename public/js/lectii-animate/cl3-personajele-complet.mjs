// Limba și literatura română, clasa a III-a (varianta Completă): personajele unei povestiri – cine sunt personajele
// (oameni, dar și animale sau obiecte care vorbesc, ca în povești); personaje principale și secundare; trăsături
// fizice (cum arată) și trăsături morale (cum este, cum se poartă); cele patru drumuri: ce spune povestitorul,
// vorbele, faptele, ce spun alții; fișa personajului și părerea cu dovadă din text („Cred că…, pentru că…”);
// personajul se schimbă; capcane: înfățișarea nu arată caracterul, faptele cântăresc mai mult decât vorbele,
// un personaj are mai multe trăsături; aplicăm: fișa unui personaj nou.
// Texte originale: „Gheața subțire” și „Bunica Floarea”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-personajele-complet', baza: 'cl3-personajele', titlu: 'Personajele: cum le cunoaștem mai bine', icon: '🐇', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-personajele'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Gheața subțire', x: 312, y: 32, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Ursulețul Bruno era mare și puternic, cu blana cafenie.'],
    ['r1', 'Veverița Tița era mică, dar avea ochi ageri.'],
    ['r2', '– Eu nu mă tem de nimic! se lăuda Bruno.'],
    ['r3', 'Într-o zi, Bruno a pășit pe lacul înghețat, iar gheața s-a rupt.'],
    ['r4', 'Tița nu a fugit: a adus repede o creangă lungă.'],
    ['r5', 'Ursulețul s-a prins de creangă și a ieșit la mal.'],
    ['r6', '– Tița e mică, dar e cea mai curajoasă! a spus bufnița.'],
    ['r7', 'De atunci, Bruno ascultă de sfaturi și nu se mai laudă.'],
  ], 72, { m: 15 }, 41),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const PERSONAJE = [
  ...rand([['br', '🐻', 'Bruno'], ['ti', '🐿️', 'Tița'], ['bu', '🦉', 'bufnița']], 110, { m: 90 }),
  { k: 'pp', w: 'personaje principale', box: true, bg: '#bbf7d0', m: 20, x: 234, y: 250 },
  { k: 'ps', w: 'personaj secundar', box: true, bg: '#e0f2fe', m: 20, x: 468, y: 250 },
];
const TRASATURI = [
  { k: 'tf', w: 'trăsături fizice: cum arată', box: true, bg: '#bfdbfe', m: 20, x: 160, y: 50 },
  { k: 'tm', w: 'trăsături morale: cum este', box: true, bg: '#fbcfe8', m: 20, x: 464, y: 50 },
  { k: 'ex1', e: '👀', m: 60, x: 160, y: 120 },
  { k: 'ex2', e: '💭', m: 60, x: 464, y: 120 },
];
const FIZICE = coloanaCuv([['f1', 'mare, puternic'], ['f2', 'blana cafenie'], ['f3', 'mică, ochi ageri']], 200, { m: 20 }, 60, 160);
const MORALE = coloanaCuv([['m1', 'lăudăros'], ['m2', 'curajoasă'], ['m3', 'săritoare']], 200, { m: 20 }, 60, 464);
const SURSE = [
  { k: 's1', w: '🗣️ ce spune povestitorul', box: true, bg: '#bfdbfe', m: 20, x: 170, y: 120 },
  { k: 's2', w: '💬 vorbele personajului', box: true, bg: '#bfdbfe', m: 20, x: 454, y: 120 },
  { k: 's3', w: '🏃 faptele lui', box: true, bg: '#bfdbfe', m: 20, x: 170, y: 260 },
  { k: 's4', w: '👥 ce spun alții despre el', box: true, bg: '#bfdbfe', m: 20, x: 454, y: 260 },
];
const fisa = (nume, arata, este, dovada) => [
  { k: 'ft', w: '📋 Fișa personajului', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...coloanaCuv([['fa', `Numele: ${nume}`], ['fb', `Cum arată: ${arata}`], ['fc', `Cum este: ${este}`], ['fd', `Dovada: ${dovada}`]], 125, { m: 20, bg: '#fef9c3' }, 68),
];
const FISA_GOALA = fisa('Tița', '...', '...', '...');
const FISA_TITA = fisa('Tița', 'mică, cu ochi ageri', 'curajoasă, săritoare', 'a adus creanga');
const PARERE = [
  { k: 'pa', w: 'Cred că Tița este curajoasă,', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 130 },
  { k: 'pb', w: 'pentru că l-a salvat pe Bruno.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 200 },
  { k: 'pc', w: 'părerea + dovada din text', m: 20, c: '#fde68a', x: 312, y: 290 },
];
const BUNICA = [
  { k: 'titlu', w: 'Bunica Floarea', x: 312, y: 40, m: 26, c: '#fde68a' },
  { k: 'bun', e: '👵', m: 70, x: 312, y: 110 },
  ...coloanaCuv([
    ['u0', 'Bunica Floarea are părul alb și ochelari rotunzi.'],
    ['u1', 'În fiecare dimineață, hrănește păsările din curte.'],
    ['u2', 'Vecinii spun că nimeni nu face plăcinte ca ea.'],
  ], 210, { m: 19 }, 62),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devenim detectivi de personaje. Căutăm în text toate indiciile despre cum arată și cum este un personaj.' },
  { c: 'C', poza: 'gandeste', t: 'Detectivi? Și unde căutăm indiciile?' },
  { c: 'B', poza: 'arata', t: 'Chiar în text! Ascultă povestea Gheața subțire. Ursulețul Bruno era mare și puternic, cu blana cafenie. Veverița Tița era mică, dar avea ochi ageri. Eu nu mă tem de nimic! se lăuda Bruno.', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Într-o zi, Bruno a pășit pe lacul înghețat, iar gheața s-a rupt. Tița nu a fugit: a adus repede o creangă lungă. Ursulețul s-a prins de creangă și a ieșit la mal.', s: { obiecte: lumina(['r3', 'r4', 'r5']) } },
  { c: 'B', poza: 'arata', t: 'Tița e mică, dar e cea mai curajoasă! a spus bufnița. De atunci, Bruno ascultă de sfaturi și nu se mai laudă.', s: { obiecte: lumina(['r6', 'r7']) } },
  { c: 'C', poza: 'bucuros', t: 'Tița e mică, dar l-a salvat pe Bruno! Și eu știu: nu pășim niciodată pe gheața unui lac.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Personajele sunt cei care participă la întâmplări. Pot fi oameni, dar și animale sau obiecte care vorbesc și gândesc ca oamenii, ca în povești. Aici, animalele vorbesc.', s: { obiecte: PERSONAJE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Bruno și Tița sunt personajele principale: povestea este despre ei, de la început până la sfârșit. Bufnița apare o singură dată. Ea este un personaj secundar.', s: { obiecte: PERSONAJE } },
  { c: 'B', q: { text: 'Care este personajul secundar?', rostit: null, var: ['bufnița', 'Bruno', 'Tița'], corect: 'bufnița', bine: 'Bravo! Bufnița spune doar o replică, la sfârșit. Povestea nu este despre ea.', rau: 'Bruno și Tița apar de la început până la sfârșit. Bufnița apare o singură dată: ea este personajul secundar.' } },
  { c: 'B', poza: 'arata', t: 'Despre un personaj aflăm două feluri de lucruri. Primele sunt trăsăturile fizice: cum arată. Bruno era mare și puternic, cu blana cafenie. Tița era mică, cu ochi ageri.', s: { obiecte: [...TRASATURI, ...FIZICE] } },
  { c: 'B', poza: 'arata', t: 'Apoi sunt trăsăturile morale: cum este ca fire, cum se poartă. Lăudăros, curajoasă, săritoare. Pe acestea nu le vedem cu ochii, ci le descoperim din text.', s: { obiecte: [...TRASATURI, ...FIZICE, ...MORALE] } },
  { c: 'B', q: { text: 'Mică, cu ochi ageri. Ce fel de trăsături sunt?', rostit: null, var: ['fizice', 'morale'], corect: 'fizice', bine: 'Corect! Le putem vedea cu ochii: ne spun cum arată Tița.', rau: 'Mică și cu ochi ageri ne spun cum arată Tița. Sunt trăsături fizice.' }, s: { obiecte: cu([...TRASATURI, ...FIZICE, ...MORALE], 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Trăsăturile morale le aflăm pe patru drumuri: ce spune povestitorul, vorbele personajului, faptele lui și ce spun alții despre el.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Vorbele lui Bruno: Eu nu mă tem de nimic! Cine se laudă singur este lăudăros. Așa aflăm o trăsătură din vorbele personajului.', s: { obiecte: lumina('r2') } },
  { c: 'B', poza: 'arata', t: 'Faptele Tiței: nu fuge, ci aduce o creangă. Fapta ne arată că este curajoasă și săritoare. Faptele sunt cel mai sigur indiciu.', s: { obiecte: lumina('r4') } },
  { c: 'B', q: { text: 'Ce spune bufnița despre Tița?', rostit: null, var: ['e cea mai curajoasă', 'e prea mică', 'e lăudăroasă'], corect: 'e cea mai curajoasă', bine: 'Bravo! Acesta este al patrulea drum: aflăm cum este Tița din ce spun alții despre ea.', rau: 'Bufnița spune: Tița e mică, dar e cea mai curajoasă. Așa aflăm din ce spun alții.' }, s: { obiecte: lumina('r6') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum completăm împreună fișa personajului: numele, cum arată, cum este și dovada din text. O facem pentru Tița. Spune-mi tu!', s: { obiecte: FISA_GOALA } },
  { c: 'C', poza: 'gandeste', t: 'Tița este mică, cu ochi ageri, și este curajoasă. Dovada: așa spune bufnița.' },
  { c: 'B', poza: 'arata', t: 'Bine! Dar dovada cea mai puternică este fapta ei: a adus creanga, deși putea să fugă. Când spunem cum este un personaj, arătăm o faptă din text.', s: { obiecte: FISA_TITA } },
  { c: 'B', poza: 'arata', t: 'Așa ne spunem părerea despre un personaj: Cred că Tița este curajoasă, pentru că l-a salvat pe Bruno. Întâi părerea, apoi dovada.', s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Care dovadă arată că Bruno este lăudăros?', rostit: null, var: ['spune că nu se teme', 'are blana cafenie', 'iese la mal'], corect: 'spune că nu se teme', bine: 'Corect! Se laudă singur că nu se teme de nimic. Blana este o trăsătură fizică.', rau: 'Lăudăros este cel care se laudă. Bruno spune: Eu nu mă tem de nimic! Aceasta este dovada.' }, s: { obiecte: lumina('r2') } },
  { c: 'B', poza: 'arata', t: 'Un personaj se poate schimba. La început, Bruno se lăuda. La sfârșit, ascultă de sfaturi și nu se mai laudă. Întâmplarea l-a învățat ceva.', s: { obiecte: lumina(['r2', 'r7']) } },
  { c: 'B', q: { text: 'Cum devine Bruno la sfârșit?', rostit: null, var: ['mai înțelept', 'mai lăudăros', 'mai mic'], corect: 'mai înțelept', bine: 'Perfect! A învățat din greșeală: acum ascultă de sfaturi.', rau: 'La sfârșit, Bruno ascultă de sfaturi și nu se mai laudă. A devenit mai înțelept.' }, s: { obiecte: lumina('r7') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu judecăm după înfățișare. Bruno era mare și puternic, dar nu el a fost cel curajos. Tița era mică, dar ea l-a salvat.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: vorbele pot înșela. Bruno spunea că nu se teme de nimic, dar a pășit pe gheață fără să se gândească. Curajul nu înseamnă să te pui în pericol. Când vorbele și faptele nu se potrivesc, credem faptele.', s: { obiecte: lumina(['r2', 'r3']) } },
  { c: 'B', q: { text: 'Un personaj spune că este harnic, dar doarme toată ziua. Cum este de fapt?', rostit: null, var: ['leneș', 'harnic', 'curajos'], corect: 'leneș', bine: 'Bravo! Faptele spun adevărul: cine doarme toată ziua nu este harnic.', rau: 'Vorbele spun harnic, dar fapta arată altceva. Credem faptele: personajul este leneș.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un personaj are de obicei mai multe trăsături, nu doar una. Tița este curajoasă, dar și săritoare și isteață: a găsit repede o soluție.', s: { obiecte: cu(FISA_TITA, 'fc', { lumina: true }) } },
  { c: 'B', q: { text: 'Care pereche de trăsături morale i se potrivește Tiței?', rostit: null, var: ['curajoasă și săritoare', 'mică, cu ochi ageri', 'lăudăroasă și leneșă'], corect: 'curajoasă și săritoare', bine: 'Corect! Amândouă arată cum se poartă Tița. Mică este o trăsătură fizică.', rau: 'Trăsăturile morale arată cum se poartă. Tița a sărit în ajutor fără teamă: este curajoasă și săritoare.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ești detectiv pe cont propriu. Ascultă: Bunica Floarea are părul alb și ochelari rotunzi. În fiecare dimineață, hrănește păsările din curte. Vecinii spun că nimeni nu face plăcinte ca ea.', s: { obiecte: BUNICA } },
  { c: 'B', q: { text: 'Ce trăsătură morală aflăm din fapta bunicii?', rostit: null, var: ['e grijulie', 'are părul alb', 'poartă ochelari'], corect: 'e grijulie', bine: 'Bravo! Cine hrănește păsările în fiecare dimineață este grijuliu. Părul alb și ochelarii sunt trăsături fizice.', rau: 'Fapta bunicii: hrănește păsările în fiecare dimineață. Asta arată că este grijulie.' }, s: { obiecte: cu(BUNICA, 'u1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Fișa bunicii: are părul alb și ochelari. Este grijulie, pentru că hrănește păsările în fiecare dimineață!', s: { obiecte: fisa('bunica Floarea', 'păr alb, ochelari', 'grijulie, pricepută', 'hrănește păsările') } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai pus și dovada. Iar vecinii ne mai spun ceva: că bunica e foarte pricepută la plăcinte. Așa poți face fișa oricărui personaj din cărțile tale.', s: { obiecte: cu(BUNICA, 'u2', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cunoaștem un personaj.', s: { obiecte: [], card: { titlu: '⭐ Cum cunoaștem un personaj', randuri: ['Personajele pot fi principale sau secundare.', 'Trăsăturile fizice: cum arată personajul.', 'Trăsăturile morale: cum este, cum se poartă.', 'Le aflăm din vorbe, fapte și ce spun alții.', 'Spunem părerea cu o dovadă: cred că, pentru că.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Aflăm cum este un personaj din ce spune povestitorul, din vorbele și faptele lui și din ce spun alții.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cine sunt personajele unei povestiri?', null, 'cei care participă', ['cei care citesc', 'locurile poveștii'], 'Personajele participă la întâmplări.'),
    b('Are coada stufoasă și roșcată. Ce fel de trăsătură este?', null, 'fizică', ['morală'], 'Trăsăturile fizice arată cum arată personajul.'),
    b('Ioana își ajută bunicul la grădină. Cum este Ioana?', null, 'harnică', ['leneșă', 'lăudăroasă']),
    // mediu
    e('Un personaj apare o singură dată în poveste. Ce fel de personaj este?', null, 'secundar', ['principal'], 'Personajul principal apare de la început până la sfârșit.'),
    e('Iepurele spune: Eu sunt cel mai iute! Din ce aflăm că e lăudăros?', null, 'din vorbele lui', ['din faptele lui', 'din ce spun alții']),
    e('Care este o trăsătură morală?', null, 'răbdător', ['înalt', 'blond'], 'Trăsăturile morale arată cum se poartă personajul.'),
    // de gândire
    e('Lupul spune că e bun, dar fură mieii. Pe ce ne bazăm?', null, 'pe faptele lui', ['pe vorbele lui', 'pe înfățișare'], 'Când vorbele și faptele nu se potrivesc, credem faptele.'),
    e('Cred că Tița e curajoasă, pentru că… Ce dovadă potrivim?', 'Cred că Tița este curajoasă, pentru că ce? Alege dovada potrivită.', 'l-a salvat pe Bruno', ['e mică', 'are ochi ageri'], 'Dovada este o faptă din text.'),
  ];
}
