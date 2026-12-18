// Comunicare în limba română, clasa a II-a: â sau î? î la început și la sfârșit, â în interior;
// același cuvânt își poate schimba litera (a coborî, coborâm); î păstrat în compuse, doar pomenit. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-a-sau-i', titlu: 'Â sau Î?', icon: '🍞', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-a-i-din'] };
export const CAPITOLE = ['Pornim', 'Unde stă sunetul', 'Cuvinte care se schimbă', 'Regula'];

const LITERE = [
  { k: 'Li', w: 'Î î', l: 'î din i', box: true, bg: '#bfdbfe', m: 60, x: 200, y: 90 },
  { k: 'La', w: 'Â â', l: 'â din a', box: true, bg: '#fde68a', m: 60, x: 424, y: 90 },
];
// cuvinte pe cartonașe, cu locul sunetului scris dedesubt
const cuvinte = (lista, l, bg, y = 260) => lista.map((w, i) => ({ k: `w${i}`, w, l, box: true, bg, m: 26, x: Math.round((624 * (i + 1)) / (lista.length + 1)), y }));
const intrebare = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 110 }, { k: 'qw', w, box: true, m: 38, x: 312, y: 260 }];
const pereche = (k, a, b, y) => [
  { k: `${k}a`, w: a, box: true, bg: '#bfdbfe', m: 30, x: 170, y },
  { k: `${k}s`, w: '➜', m: 34, x: 312, y },
  { k: `${k}b`, w: b, box: true, bg: '#fde68a', m: 30, x: 454, y },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Î din i și â din a se citesc la fel. Azi învățăm sigur pe care o scriem.' },
  { c: 'C', poza: 'gandeste', t: 'Dacă sună la fel, cum aleg?', s: { obiecte: LITERE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Totul depinde de locul sunetului. La începutul cuvântului scriem î din i: înger, înot, împărat.', s: { obiecte: [{ ...LITERE[0], lumina: true }, LITERE[1], ...cuvinte(['înger', 'înot', 'împărat'], 'la început', '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul cuvântului scriem tot î din i: a coborî, a hotărî, a doborî.', s: { obiecte: [{ ...LITERE[0], lumina: true }, LITERE[1], ...cuvinte(['a coborî', 'a hotărî', 'a doborî'], 'la sfârșit', '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'În interiorul cuvântului scriem â din a: pâine, câine, mână, România.', s: { obiecte: [LITERE[0], { ...LITERE[1], lumina: true }, ...cuvinte(['pâine', 'câine', 'mână', 'România'], 'în interior', '#fde68a')] } },
  { c: 'B', q: { text: '🍞 Ce literă lipsește? p_ine', rostit: 'Ce literă lipsește din cuvântul pâine?', var: ['î', 'â'], corect: 'â', bine: 'Bravo! Sunetul e în interiorul cuvântului, deci scriem â din a.', rau: 'Sunetul e în interiorul cuvântului. Acolo scriem â din a: pâine.' }, s: { obiecte: intrebare('🍞', 'p_ine') } },
  { c: 'B', q: { text: '👼 Ce literă lipsește? _nger', rostit: 'Ce literă lipsește din cuvântul înger?', var: ['â', 'î'], corect: 'î', bine: 'Corect! Sunetul e la început, deci scriem î din i.', rau: 'Sunetul e la începutul cuvântului. Acolo scriem î din i: înger.' }, s: { obiecte: intrebare('👼', '_nger') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori același cuvânt își mută sunetul. A coborî are î la sfârșit. Dar în noi coborâm, sunetul a ajuns în interior, deci scriem â.', s: { obiecte: [{ k: 'pe', e: '🪜', x: 312, y: 60, m: 60 }, ...pereche('p1', 'a coborî', 'noi coborâm', 160)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci mă uit unde stă sunetul în cuvântul pe care îl scriu!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! La fel: a hotărî, dar noi hotărâm. Un cuvânt, două scrieri, după locul sunetului.', s: { obiecte: [{ k: 'pe', e: '🪜', x: 312, y: 60, m: 60 }, ...pereche('p1', 'a coborî', 'noi coborâm', 160), ...pereche('p2', 'a hotărî', 'noi hotărâm', 260)] } },
  { c: 'B', q: { text: 'Ce literă lipsește? Noi cobor_m scările.', rostit: 'Ce literă lipsește din cuvântul coborâm, în propoziția: noi coborâm scările?', var: ['î', 'â'], corect: 'â', bine: 'Perfect! În coborâm, sunetul e în interior, deci scriem â din a.', rau: 'În coborâm, sunetul nu mai e la sfârșit, ci în interior. Scriem â din a.' }, s: { obiecte: intrebare('🪜', 'Noi cobor_m scările.') } },
  { c: 'B', poza: 'arata', t: 'Încă un secret, doar de știut. Când un cuvânt care începe cu î primește în față un început nou, î rămâne. Întrerupt, neîntrerupt. Întâlnire, reîntâlnire.', s: { obiecte: [{ k: 'pe', e: '🔍', x: 312, y: 60, m: 60 }, ...pereche('p1', 'întrerupt', 'neîntrerupt', 160), ...pereche('p2', 'întâlnire', 'reîntâlnire', 260)] } },
  { c: 'C', poza: 'gandeste', t: 'Acolo î rămâne, chiar dacă ajunge în mijloc!' },
  { c: 'B', poza: 'bucuros', t: 'Da! Pe acestea le vei exersa mai târziu. Acum ține minte regula de bază.' },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', var: ['cîine', 'câine'], corect: 'câine', bine: 'Bravo! În câine, sunetul e în interior, deci scriem â din a.', rau: 'Sunetul e în interiorul cuvântului, deci scriem â din a: câine.' }, s: { obiecte: [{ k: 'qe', e: '🐶', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte unde stă fiecare literă.', s: { obiecte: [], card: { titlu: '⭐ Â sau Î?', randuri: ['Î din i la început: înger, înot.', 'Î din i la sfârșit: a coborî, a hotărî.', 'Â din a în interior: pâine, câine, coborâm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Î din i la început și la sfârșit. Â din a în interiorul cuvântului.' });
  return [
    e('🐶 Ce literă lipsește? c_ine', 'Ce literă lipsește din cuvântul câine?', 'â', ['î']),
    e('🍦 Ce literă lipsește? _nghețată', 'Ce literă lipsește din cuvântul înghețată?', 'î', ['â']),
    e('Ce literă lipsește? a cobor_', 'Ce literă lipsește din: a coborî?', 'î', ['â']),
    e('Ce literă lipsește? Noi hotăr_m.', 'Ce literă lipsește din cuvântul hotărâm, în propoziția: noi hotărâm?', 'â', ['î']),
    e('🇷🇴 Ce literă lipsește? Rom_nia', 'Ce literă lipsește din cuvântul România?', 'â', ['î']),
    e('Unde scriem â din a?', null, 'în interior', ['la început', 'la sfârșit']),
  ];
}
