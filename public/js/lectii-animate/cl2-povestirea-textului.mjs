// Comunicare în limba română, clasa a II-a: Textul narativ – povestim ce am citit: cele trei părți ale povestirii
// (începutul: cine, unde, când; cuprinsul: ce s-a întâmplat, problema; încheierea: cum s-a terminat), planul sub
// formă de întrebări (răspunsurile, în ordine, devin povestirea) și povestirea pe scurt, despre personaje (el, ea),
// doar cu ce este important. Text original: „Pălăria bunicului”, de Bipo. Continuă lecția din clasa I
// (cl1-repovestim); planul cu propoziții și cuvintele de ordine sunt în cl2-repovestim. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-povestirea-textului', titlu: 'Povestim ce am citit: început, cuprins, încheiere', icon: '🎩', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-narativ-povestirea'] };
export const CAPITOLE = ['Pornim', 'Părțile povestirii', 'Planul cu întrebări', 'Povestim pe scurt', 'Regula'];

// textul: patru alineate, fiecare pe două rânduri (tabla nu desparte singură rândurile lungi)
const ALINEATE = [
  ['Într-o după-amiază de toamnă,', 'Sara se juca în curte cu bunicul.'],
  ['Deodată, vântul i-a luat bunicului pălăria', 'și a dus-o până în vârful unui măr.'],
  ['Sara a adus o mătură cu coadă lungă', 'și a dat jos pălăria, cu grijă.'],
  ['Bunicul i-a mulțumit,', 'iar apoi au râs amândoi.'],
];
const TEXT = [
  { k: 'titlu', w: 'Pălăria bunicului', x: 312, y: 30, m: 26, c: '#fde68a' },
  ...ALINEATE.flatMap(([r1, r2], i) => [
    { k: `a${i}`, w: r1, box: true, m: 16, x: 312, y: 80 + i * 85 },
    { k: `a${i}b`, w: r2, box: true, m: 16, x: 312, y: 113 + i * 85 },
  ]),
];
const AL = (...i) => i.flatMap((n) => [`a${n}`, `a${n}b`]);
// eticheta unei părți, în stânga textului
const parte = (w, y) => ({ k: 'parte', w, box: true, bg: '#bbf7d0', m: 20, x: 80, y });
const INTREBARI = coloanaCuv([['q1', '1. Cine se juca în curte?'], ['q2', '2. Ce a făcut vântul?'], ['q3', '3. Cum a ajutat Sara?'], ['q4', '4. Cum s-a terminat?']], 110, { m: 24, bg: '#bfdbfe' }, 70);
const PE_SCURT = coloanaCuv([
  ['s1', 'Sara se juca în curte cu bunicul.'],
  ['s2', 'Vântul a dus pălăria bunicului într-un măr.'],
  ['s3', 'Sara a dat-o jos cu o mătură.'],
  ['s4', 'Bunicul i-a mulțumit și au râs amândoi.'],
], 110, { m: 18 }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim o întâmplare și învățăm s-o povestim: cu început, cuprins și încheiere, după un plan cu întrebări.' },
  { c: 'C', poza: 'gandeste', t: 'Un plan cu întrebări? Cum adică?' },
  { c: 'B', poza: 'bucuros', t: 'Vei vedea! Mai întâi, ascultă textul Pălăria bunicului.', s: { obiecte: [{ k: 'des', e: '👴🎩🍎', x: 312, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Pălăria bunicului. Într-o după-amiază de toamnă, Sara se juca în curte cu bunicul. Deodată, vântul i-a luat bunicului pălăria și a dus-o până în vârful unui măr. Sara a adus o mătură cu coadă lungă și a dat jos pălăria, cu grijă. Bunicul i-a mulțumit, iar apoi au râs amândoi.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Unde a dus vântul pălăria?', rostit: null, var: ['în vârful unui măr', 'pe acoperiș', 'în fântână'], corect: 'în vârful unui măr', bine: 'Bravo! Vântul a dus pălăria până în vârful unui măr.', rau: 'Al doilea alineat spune: vântul a dus-o până în vârful unui măr.' }, s: { obiecte: cu(TEXT, AL(1), { lumina: true }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O povestire are trei părți. Începutul ne spune cine, unde și când. Aici: Sara și bunicul, în curte, într-o după-amiază de toamnă.', s: { obiecte: [...cu(TEXT, AL(0), { lumina: true }), parte('început', 96)] } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul este partea cea mai lungă. Aici apare o problemă și aflăm ce fac personajele: vântul ia pălăria, iar Sara o dă jos cu mătura.', s: { obiecte: [...cu(TEXT, AL(1, 2), { lumina: true }), parte('cuprins', 224)] } },
  { c: 'B', poza: 'arata', t: 'Încheierea ne spune cum s-a terminat totul: bunicul îi mulțumește și râd amândoi.', s: { obiecte: [...cu(TEXT, AL(3), { lumina: true }), parte('încheiere', 351)] } },
  { c: 'B', q: { text: 'Ce ne spune începutul unei povestiri?', rostit: null, var: ['cine, unde, când', 'cum se termină', 'ce problemă apare'], corect: 'cine, unde, când', bine: 'Corect! Începutul ne prezintă personajele, locul și timpul.', rau: 'Începutul ne spune cine sunt personajele, unde și când se petrece întâmplarea.' } },
  { c: 'B', q: { text: 'În ce parte apare problema cu pălăria?', rostit: null, var: ['în cuprins', 'la început', 'în încheiere'], corect: 'în cuprins', bine: 'Bravo! În cuprins se întâmplă cele mai multe lucruri.', rau: 'Problema apare în cuprins, partea cea mai lungă a povestirii.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem planul. De data aceasta, îl scriem cu întrebări. Fiecare întrebare se potrivește cu o parte din text.', s: { obiecte: [{ k: 'pt', w: 'Planul cu întrebări', x: 312, y: 45, m: 28, c: '#fde68a' }, ...INTREBARI] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă răspund la întrebări, una după alta, povestesc tot textul!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Răspunsurile, spuse în ordine, devin povestirea.' },
  { c: 'B', q: { text: 'Care este răspunsul la întrebarea: Cum a ajutat Sara?', rostit: null, var: ['a dat jos pălăria', 'a plâns', 'a chemat vântul'], corect: 'a dat jos pălăria', bine: 'Perfect! Sara a dat jos pălăria cu o mătură.', rau: 'Citește al treilea alineat: Sara a dat jos pălăria cu mătura.' }, s: { obiecte: [{ k: 'pt', w: 'Planul cu întrebări', x: 312, y: 45, m: 28, c: '#fde68a' }, ...cu(INTREBARI, 'q3', { lumina: true })] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când povestim pe scurt, spunem doar ce este important, în trei sau patru propoziții. Vorbim despre personaje: Sara a făcut, bunicul a spus.' },
  { c: 'B', poza: 'arata', t: 'Ascultă: Sara se juca în curte cu bunicul. Vântul a dus pălăria bunicului într-un măr. Sara a dat-o jos cu o mătură. Bunicul i-a mulțumit și au râs amândoi.', s: { obiecte: [{ k: 'pt', w: 'Pe scurt', x: 312, y: 45, m: 28, c: '#fde68a' }, ...PE_SCURT] } },
  { c: 'B', q: { text: 'Ce nu spunem când povestim pe scurt?', rostit: null, var: ['fiecare amănunt', 'personajele', 'ce s-a întâmplat'], corect: 'fiecare amănunt', bine: 'Bravo! Pe scurt înseamnă doar ce este important.', rau: 'Personajele și întâmplarea sunt importante. Amănuntele mici le lăsăm deoparte.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Început, cuprins, încheiere și doar ce e important.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum povestim un text citit.', s: { obiecte: [], card: { titlu: '⭐ Povestim ce am citit', randuri: ['Începutul: cine, unde, când.', 'Cuprinsul: ce s-a întâmplat. Încheierea: cum s-a terminat.', 'Planul cu întrebări: răspunsurile, în ordine, devin povestirea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Începutul: cine, unde, când. Cuprinsul: ce s-a întâmplat. Încheierea: cum s-a terminat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce parte a povestirii ne spune cum s-a terminat totul?', null, 'încheierea', ['începutul', 'cuprinsul']),
    e('Care este partea cea mai lungă a unei povestiri?', null, 'cuprinsul', ['începutul', 'încheierea']),
    e('„Într-o seară de iarnă, Dan și pisica lui stăteau lângă sobă.” Din ce parte a povestirii este?', 'Într-o seară de iarnă, Dan și pisica lui stăteau lângă sobă. Din ce parte a povestirii este această propoziție?', 'începutul', ['cuprinsul', 'încheierea']),
    e('Cum povestim pe scurt?', null, 'doar ce e important', ['cuvânt cu cuvânt', 'fără personaje'], 'Pe scurt înseamnă doar ce este important.'),
    e('Cine a dat jos pălăria bunicului?', null, 'Sara', ['bunicul', 'vântul'], 'Amintește-ți textul Pălăria bunicului.'),
    e('Povestim despre Sara. Care propoziție se potrivește?', null, 'Sara a adus mătura.', ['Eu am adus mătura.', 'Am adus mătura.'], 'Când povestim, vorbim despre personaj: Sara a făcut.'),
  ];
}
