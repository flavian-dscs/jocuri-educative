// Comunicare în limba română, clasa a II-a: Compunem 3–7 propoziții după imagini sau după întrebări –
// începutul, cuprinsul și încheierea, cuvintele care leagă propozițiile, fără repetări, și titlul. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-compunerea', titlu: 'Compunem după imagini și după întrebări', icon: '🖼️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-compunerea'] };
export const CAPITOLE = ['Pornim', 'Cele trei părți', 'După imagini', 'Titlul și verificarea', 'Regula'];

// imaginile, în rând sus, și propozițiile compunerii, sub ele
const IMAGINI = [['i0', '☀️', '1'], ['i1', '🌧️', '2'], ['i2', '🏠', '3'], ['i3', '🌈', '4'], ['i4', '😊', '5']];
const PROPOZITII = [
  'Într-o zi de vară, Ioana se juca în curte.',
  'Deodată, cerul s-a întunecat și a început ploaia.',
  'Ioana a fugit repede în casă.',
  'După ploaie, pe cer a apărut un curcubeu.',
  'Fetița s-a bucurat de culorile lui.',
];
const PARTI = { 0: '#fde68a', 1: '#e0f2fe', 2: '#e0f2fe', 3: '#e0f2fe', 4: '#bbf7d0' }; // început, cuprins, încheiere
const imagini = (lumina = []) => rand(IMAGINI, 50, { m: 50 }).map((o, i) => ({ ...o, lumina: lumina.includes(i) }));
const compunere = (cate, lumina = [], colorat = false) =>
  coloanaCuv(PROPOZITII.slice(0, cate).map((w, i) => [`p${i}`, w]), 140, { m: 19, bg: '#fef9c3' }, 56).map((o, i) => ({ ...o, lumina: lumina.includes(i), ...(colorat ? { bg: PARTI[i] } : {}) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa întâi ai scris câteva propoziții despre o întâmplare. Azi scriem o compunere adevărată, cu început, cuprins și încheiere.' },
  { c: 'C', poza: 'gandeste', t: 'Compunere? Sună greu. Câte propoziții trebuie să scriu?' },
  { c: 'B', poza: 'bucuros', t: 'Nu e greu deloc! Ajung între trei și șapte propoziții. Le scriem după niște imagini sau răspunzând la niște întrebări.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice compunere are trei părți. Începutul spune cine, unde și când. Cuprinsul spune ce s-a întâmplat. Încheierea spune cum s-a terminat și ce am simțit.', s: { obiecte: rand([['pi', '🚪', 'început'], ['pc', '📖', 'cuprins'], ['pf', '🏁', 'încheiere']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce aflăm din începutul compunerii?', rostit: null, var: ['cine, unde, când', 'cum s-a terminat', 'titlul'], corect: 'cine, unde, când', bine: 'Bravo! Începutul ne spune cine, unde și când.', rau: 'Începutul ne prezintă personajul, locul și timpul: cine, unde, când.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum compunem după imagini. Privim toate imaginile, în ordine, și ne gândim ce poveste spun.', s: { obiecte: imagini() } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare imagine scriem o propoziție. Prima imagine e începutul: Într-o zi de vară, Ioana se juca în curte.', s: { obiecte: [...imagini([0]), ...compunere(1, [0])] } },
  { c: 'B', q: { text: 'Ce propoziție se potrivește cu a doua imagine?', rostit: null, var: ['A început ploaia.', 'A apărut curcubeul.', 'Ioana doarme.'], corect: 'A început ploaia.', bine: 'Corect! Norul cu picături arată ploaia.', rau: 'A doua imagine arată un nor cu ploaie. Deci: a început ploaia.' }, s: { obiecte: [...imagini([1]), ...compunere(1)] } },
  { c: 'B', poza: 'arata', t: 'Uite toată compunerea. Vezi cuvintele care leagă propozițiile? Într-o zi, deodată, după ploaie. Ele arată ordinea întâmplărilor.', s: { obiecte: [...imagini(), ...compunere(5, [1, 3])] } },
  { c: 'B', q: { text: 'Ce cuvânt arată că ceva s-a întâmplat pe neașteptate?', rostit: null, var: ['deodată', 'apoi', 'la sfârșit'], corect: 'deodată', bine: 'Bravo! Deodată arată ceva neașteptat.', rau: 'Deodată înseamnă dintr-odată, pe neașteptate.' } },
  { c: 'B', poza: 'arata', t: 'Colorăm cele trei părți: galben, începutul. Albastru, cuprinsul. Verde, încheierea.', s: { obiecte: [...imagini(), ...compunere(5, [], true)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum îi dăm un titlu, scurt, care spune despre ce este compunerea. Apoi recitim și verificăm: literă mare, punct și nicio repetare.' },
  { c: 'B', q: { text: 'Ce titlu se potrivește compunerii?', rostit: null, var: ['Curcubeul', 'Omul de zăpadă', 'La mare'], corect: 'Curcubeul', bine: 'Perfect! Povestea se termină cu un curcubeu frumos.', rau: 'Compunerea e despre ploaie și curcubeu. Titlul potrivit: Curcubeul.' }, s: { obiecte: [{ k: 'cb', e: '🌈', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce ai scris fetița în ultima propoziție, nu Ioana?' },
  { c: 'B', poza: 'bucuros', t: 'Ca să nu repet de prea multe ori același nume. În loc de Ioana pot scrie fetița sau ea.', s: { obiecte: compunere(5, [4]) } },
  { c: 'B', q: { text: 'Ce scriem în loc de Ioana, a doua oară?', rostit: 'Ioana are o pisică. Ioana se joacă cu pisica. Ce putem scrie în loc de Ioana, a doua oară?', var: ['Ea', 'Pisica', 'Ploaia'], corect: 'Ea', bine: 'Bravo! Ea se joacă cu pisica. Așa nu repetăm numele.', rau: 'În loc să repetăm numele, scriem ea: Ea se joacă cu pisica.' }, s: { obiecte: coloanaCuv([['r1', 'Ioana are o pisică.'], ['r2', 'Ioana se joacă cu pisica.']], 140, { m: 24 }, 80).map((o, i) => ({ ...o, lumina: i === 1 })) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o compunere.', s: { obiecte: [], card: { titlu: '⭐ Compunerea', randuri: ['Începutul: cine, unde, când.', 'Cuprinsul: ce s-a întâmplat. Încheierea: cum s-a terminat.', 'Între 3 și 7 propoziții, legate, și un titlu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Compunerea are început, cuprins și încheiere, legate între ele, și un titlu.' });
  return [
    e('Câte părți are o compunere?', null, 'trei', ['două', 'zece']),
    e('Unde spunem cum s-a terminat întâmplarea?', null, 'în încheiere', ['la început', 'în titlu']),
    e('Ce parte povestește ce s-a întâmplat?', null, 'cuprinsul', ['titlul', 'semnătura']),
    e('Câte propoziții are o compunere scurtă?', null, 'între trei și șapte', ['una singură', 'o sută']),
    e('Care cuvinte leagă propozițiile?', null, 'apoi, deodată', ['mare, mic', 'roșu, verde']),
    e('Cum scriem imaginile în compunere?', null, 'în ordinea lor', ['de la sfârșit', 'la întâmplare']),
  ];
}
