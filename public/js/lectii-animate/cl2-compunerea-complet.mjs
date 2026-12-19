// Comunicare în limba română, clasa a II-a (varianta Completă): compunerea, pe larg – ce este o compunere (3–7
// propoziții legate, cu titlu); imaginile și întrebările sunt planul ei; cele trei părți: începutul (cine, unde, când,
// poate avea și două propoziții), cuprinsul (cea mai lungă parte), încheierea; compunem după imagini și după întrebări;
// cuvintele care leagă propozițiile (apoi, deodată, la sfârșit); titlul sus, la mijloc, și alineatul; capcane:
// repetarea numelui, propozițiile lungi legate cu „și”, ordinea greșită, lipsa încheierii; verificarea la final.
// Varianta De bază: cl2-compunerea. Compuneri originale. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-compunerea-complet', baza: 'cl2-compunerea', titlu: 'Compunem după imagini și după întrebări', icon: '🖼️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-compunerea'] };
export const CAPITOLE = ['Pornim', 'Cele trei părți', 'După imagini', 'După întrebări', 'Capcane', 'Regula'];

const GALBEN = '#fde68a', ALBASTRU = '#e0f2fe', VERDE = '#bbf7d0', ROSU = '#fecaca';
// imaginile, în rând sus, și propozițiile compunerii, sub ele
const IMAGINI = [['i0', '❄️', '1'], ['i1', '🧤', '2'], ['i2', '⛄', '3'], ['i3', '🥕', '4'], ['i4', '😊', '5']];
const PROPOZITII = [
  'Sâmbătă dimineață, Radu a văzut că ninge.',
  'Și-a pus mănușile și a ieșit în curte.',
  'Împreună cu sora lui, a făcut un om de zăpadă.',
  'Apoi i-au pus un morcov în loc de nas.',
  'La sfârșit, copiii au râs de bucurie.',
];
const PARTI = [GALBEN, GALBEN, ALBASTRU, ALBASTRU, VERDE]; // începutul, cuprinsul, încheierea
const imagini = (lumina = []) => rand(IMAGINI, 50, { m: 50 }).map((o, i) => ({ ...o, lumina: lumina.includes(i) }));
const compunere = (cate, lumina = [], colorat = false) =>
  coloanaCuv(PROPOZITII.slice(0, cate).map((w, i) => [`p${i}`, w]), 140, { m: 19, bg: '#fef9c3' }, 56).map((o, i) => ({ ...o, lumina: lumina.includes(i), ...(colorat ? { bg: PARTI[i] } : {}) }));
// planul cu întrebări pentru a doua compunere
const PLAN = coloanaCuv([
  ['q0', 'Cine se plimbă în parc? Când?'],
  ['q1', 'Ce găsește sub o bancă?'],
  ['q2', 'Ce face apoi?'],
  ['q3', 'Cum se termină întâmplarea?'],
], 120, { m: 22, bg: ALBASTRU }, 66);
// rândurile compunerii scrise cu creta; NB = spațiu care nu se strânge, pentru alineat și pentru titlul pus la mijloc
const NB = '\u00a0';
const R1 = 'Duminică, Elena s-a plimbat în parc cu tatăl ei.';
const R2 = 'Sub o bancă, a găsit o carte cu povești.';
const R3 = 'Apoi au întrebat oamenii din jur a cui este.';
const R4 = 'Cartea a ajuns la stăpâna ei.';
const TITLU = '!' + NB.repeat(6) + 'Cartea găsită';

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg compunerea: cum o scriem după imagini, cum o scriem după întrebări și cum o verificăm.', s: { obiecte: [{ k: 'cp', e: '📝', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce este, de fapt, o compunere?' },
  { c: 'B', poza: 'arata', t: 'O compunere este un text scurt, scris de tine, despre o întâmplare. Are între trei și șapte propoziții, legate între ele, și un titlu. Seamănă cu o poveste mică.' },
  { c: 'B', poza: 'arata', t: 'Ca să-ți vină ideile, ai ajutoare: un șir de imagini sau câteva întrebări. Ele sunt planul compunerii, adică ordinea ideilor.', s: { obiecte: rand([['aj1', '🖼️', 'după imagini'], ['aj2', '❓', 'după întrebări']], 170, { m: 110 }) } },

  // Cele trei părți
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice compunere are trei părți: începutul, cuprinsul și încheierea. Ca o zi de școală: sosim, învățăm, apoi plecăm acasă.', s: { obiecte: rand([['pi', '🚪', 'începutul'], ['pc', '📖', 'cuprinsul'], ['pf', '🏁', 'încheierea']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Începutul ne spune cine, unde și când. Cuprinsul spune ce s-a întâmplat, pe rând, și e partea cea mai lungă. Încheierea spune cum s-a terminat și ce au simțit personajele.' },
  { c: 'B', q: { text: 'Care parte a compunerii este cea mai lungă?', rostit: null, var: ['cuprinsul', 'începutul', 'titlul'], corect: 'cuprinsul', bine: 'Bravo! În cuprins povestim tot ce s-a întâmplat, pe rând.', rau: 'Cea mai lungă parte este cuprinsul. Acolo povestim tot ce s-a întâmplat.' } },

  // După imagini
  { cap: 2, c: 'B', poza: 'arata', t: 'Compunem după imagini. Întâi privim toate imaginile, în ordine, de la stânga la dreapta. Ne întrebăm: ce poveste spun ele?', s: { obiecte: imagini() } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare imagine scriem cel puțin o propoziție. Prima imagine arată fulgii: Sâmbătă dimineață, Radu a văzut că ninge.', s: { obiecte: [...imagini([0]), ...compunere(1, [0])] } },
  { c: 'B', poza: 'arata', t: 'A doua imagine arată mănușile: Și-a pus mănușile și a ieșit în curte. Nu am mai scris Radu. Se înțelege despre cine e vorba.', s: { obiecte: [...imagini([1]), ...compunere(2, [1])] } },
  { c: 'B', q: { text: 'Ce propoziție se potrivește cu a treia imagine?', rostit: null, var: ['A făcut un om de zăpadă.', 'A mers la mare.', 'S-a culcat devreme.'], corect: 'A făcut un om de zăpadă.', bine: 'Corect! A treia imagine arată un om de zăpadă.', rau: 'Privește a treia imagine: este un om de zăpadă. Deci Radu a făcut un om de zăpadă.' }, s: { obiecte: [...imagini([2]), ...compunere(2)] } },
  { c: 'B', poza: 'arata', t: 'Uite toată compunerea. Cuvintele sâmbătă dimineață, apoi și la sfârșit leagă propozițiile și arată ordinea întâmplărilor.', s: { obiecte: [...imagini(), ...compunere(5, [0, 3, 4])] } },
  { c: 'B', q: { text: 'Cu ce cuvinte poate începe încheierea?', rostit: null, var: ['La sfârșit', 'Deodată', 'Într-o zi'], corect: 'La sfârșit', bine: 'Bravo! La sfârșit anunță încheierea. Deodată anunță ceva neașteptat, iar într-o zi pornește începutul.', rau: 'Încheierea poate începe cu la sfârșit. Într-o zi se potrivește la început, iar deodată în cuprins.' } },
  { c: 'B', poza: 'arata', t: 'Colorăm părțile. Galben: începutul, primele două propoziții. Albastru: cuprinsul. Verde: încheierea. Vezi? Și începutul poate avea două propoziții.', s: { obiecte: [...imagini(), ...compunere(5, [], true)] } },

  // După întrebări
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum compunem după întrebări. Întrebările sunt planul nostru. Răspundem la fiecare cu o propoziție, în ordinea lor. Iată planul pentru o plimbare în parc.', s: { obiecte: [{ k: 'pt', w: 'Planul', box: true, bg: GALBEN, m: 26, x: 312, y: 50 }, ...PLAN] } },
  { c: 'C', poza: 'bucuros', t: 'Răspund la prima: Duminică, Elena s-a plimbat în parc cu tatăl ei.', s: { obiecte: [], creta: [R1], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Bravo! Ai spus cine, unde și când. Acum cuprinsul: Sub o bancă, a găsit o carte cu povești. Apoi au întrebat oamenii din jur a cui este.', s: { creta: [R1, R2, R3] } },
  { c: 'B', q: { text: 'Ce încheiere se potrivește?', rostit: null, var: ['Cartea a ajuns la stăpâna ei.', 'Elena a mâncat o înghețată.', 'A început să ningă.'], corect: 'Cartea a ajuns la stăpâna ei.', bine: 'Perfect! Încheierea spune cum s-a terminat povestea cărții.', rau: 'Încheierea trebuie să spună ce s-a întâmplat cu cartea: a ajuns la stăpâna ei.' } },
  { c: 'B', poza: 'arata', t: 'Acum îi dăm un titlu. Titlul e scurt și spune despre ce este compunerea: Cartea găsită. Îl scriem sus, la mijloc.', s: { creta: [TITLU, R1, R2, R3, R4], cretaY: 24 } },
  { c: 'B', poza: 'arata', t: 'Mai e ceva: alineatul. Prima propoziție nu începe chiar de la margine, ci puțin mai înăuntru, cam cât două degete. Alineatul arată unde începe textul.', s: { creta: [TITLU, NB.repeat(8) + R1, R2, R3, R4] } },
  { c: 'B', q: { text: 'Unde scriem titlul compunerii?', rostit: null, var: ['sus, la mijloc', 'jos, la sfârșit', 'pe margine'], corect: 'sus, la mijloc', bine: 'Bravo! Titlul stă sus, la mijlocul rândului, deasupra textului.', rau: 'Titlul îl scriem sus, la mijloc, înainte de text.' } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: același nume în fiecare propoziție. Elena a găsit. Elena a întrebat. Elena a dus. Sună obositor! Scriem ea, fetița, sau lăsăm numele deoparte.', s: { obiecte: coloanaCuv([['n0', 'Elena a găsit o carte.'], ['n1', 'Elena a întrebat oamenii.'], ['n2', 'Elena a dus cartea înapoi.']], 110, { m: 24, bg: ROSU }, 80).map((o, i) => ({ ...o, lumina: i > 0 })), creta: [] } },
  { c: 'B', q: { text: 'Radu a ieșit în curte. Radu a făcut un om de zăpadă. Cum scriem mai frumos a doua propoziție?', rostit: null, var: ['Apoi a făcut un om de zăpadă.', 'Radu a făcut un om de zăpadă.'], corect: 'Apoi a făcut un om de zăpadă.', bine: 'Corect! Am scăpat de repetare, iar apoi arată ordinea.', rau: 'Așa repetăm numele Radu. Mai frumos este: Apoi a făcut un om de zăpadă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: și, și, și. Radu a ieșit și a făcut un om și i-a pus nas și a râs. E prea lungă! O împărțim în propoziții scurte, fiecare cu punctul ei.', s: { obiecte: [
    { k: 'si', w: 'Radu a ieșit și a făcut un om și i-a pus nas și a râs.', box: true, bg: ROSU, m: 17, x: 312, y: 100, tai: true },
    { k: 'sc1', w: 'Radu a ieșit în curte.', box: true, bg: VERDE, m: 22, x: 312, y: 200 },
    { k: 'sc2', w: 'A făcut un om de zăpadă.', box: true, bg: VERDE, m: 22, x: 312, y: 260 },
    { k: 'sc3', w: 'La sfârșit, a râs de bucurie.', box: true, bg: VERDE, m: 22, x: 312, y: 320 },
  ] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ordinea greșită. Dacă scriem întâi că omul de zăpadă are nas și abia apoi că l-am făcut, cititorul se încurcă. Urmăm ordinea imaginilor sau a întrebărilor.', s: { obiecte: imagini() } },
  { c: 'B', q: { text: 'Ce lipsește din compunerea: Ieri am mers la bunici. Am cules cireșe.', rostit: null, var: ['încheierea', 'începutul', 'cuprinsul'], corect: 'încheierea', bine: 'Bravo! Știm cine, unde și când, știm ce s-a întâmplat, dar nu știm cum s-a terminat.', rau: 'Ieri am mers la bunici este începutul. Am cules cireșe este cuprinsul. Lipsește încheierea: cum s-a terminat.' }, s: { obiecte: [{ k: 'cir', e: '🍒', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'La final, recitim compunerea și verificăm, ca un detectiv. Are titlu și alineat? Are cele trei părți? Fiecare propoziție începe cu literă mare și are punct? Nu repetăm cuvintele?', s: { obiecte: coloanaCuv([['v0', '🔍 titlu și alineat'], ['v1', '🔍 început, cuprins, încheiere'], ['v2', '🔍 literă mare și punct'], ['v3', '🔍 fără repetări']], 90, { m: 22, bg: VERDE }, 70) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o compunere.', s: { obiecte: [], card: { titlu: '⭐ Compunerea', randuri: ['Compunerea are titlu, început, cuprins și încheiere.', 'Începutul: cine, unde, când. Încheierea: cum s-a terminat.', 'Imaginile sau întrebările sunt planul: le urmăm în ordine.', 'Legăm propozițiile cu apoi, deodată, la sfârșit și nu repetăm numele.', 'Începem cu alineat și recitim la final.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compunerea are titlu, început, cuprins și încheiere, legate între ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte părți are o compunere?', null, 'trei', ['două', 'cinci'], 'Începutul, cuprinsul și încheierea.'),
    b('Ce parte spune cine, unde și când?', null, 'începutul', ['încheierea', 'titlul'], 'Așa îl cunoaștem pe personaj de la început.'),
    b('Unde scriem titlul compunerii?', null, 'sus, la mijloc', ['jos', 'pe margine'], 'Titlul stă deasupra textului.'),
    // mediu
    e('Cum se numește locul lăsat liber la începutul textului?', null, 'alineat', ['titlu', 'punct'], 'Prima propoziție începe puțin mai înăuntru.'),
    e('Ce cuvânt arată ce s-a întâmplat după aceea?', null, 'apoi', ['ieri', 'sus'], 'Cuvintele de legătură arată ordinea întâmplărilor.'),
    e('Mara a udat florile. Mara a hrănit pisica. Cum evităm repetarea?', null, 'scriem ea', ['scriem Mara iar', 'ștergem tot'], 'În loc de nume putem scrie ea sau fetița.'),
    // de gândire
    e('Ai trei imagini amestecate: floarea, sămânța, planta. În ce ordine le scrii?', null, 'sămânță, plantă, floare', ['floare, sămânță, plantă', 'plantă, floare, sămânță'], 'Gândește-te ce vine întâi în viața unei flori.'),
    e('O compunere are doar o propoziție foarte lungă, cu și, și, și. Ce facem?', null, 'o împărțim', ['adăugăm alt și', 'o lăsăm așa'], 'Mai multe propoziții scurte, fiecare cu punct.'),
  ];
}
