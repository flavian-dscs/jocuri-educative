// Comunicare în limba română, clasa a II-a (varianta Completă): â sau î? – un sunet, două litere, alese după loc:
// î din i la început (înger, înot) și la sfârșit (a coborî, a izvorî), â din a în interior (pâine, cântec, România);
// interior înseamnă oriunde între prima și ultima literă; un cuvânt cu amândouă (întâlnire, întâmplare); familia care își
// schimbă litera (a coborî, am coborât; a hotărî, hotărâre); capcane: î rămâne după un început nou (neîncetat,
// reîntâlnire, bineînțeles), într-o și într-un, Î mare la început de propoziție, â rămâne la litere mari (ROMÂNIA);
// aplicăm: completăm felicitarea lui Andrei. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-a-sau-i-complet', baza: 'cl2-a-sau-i', titlu: 'Â sau Î?', icon: '🍞', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-a-i-din'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const LITERE = [
  { k: 'Li', w: 'Î î', l: 'î din i', box: true, bg: ALBASTRU, m: 60, x: 200, y: 90 },
  { k: 'La', w: 'Â â', l: 'â din a', box: true, bg: GALBEN, m: 60, x: 424, y: 90 },
];
const aprinsI = [{ ...LITERE[0], lumina: true }, LITERE[1]];
const aprinsA = [LITERE[0], { ...LITERE[1], lumina: true }];
// cuvinte pe cartonașe, cu locul sunetului scris dedesubt
const cuvinte = (lista, l, bg, y = 260, m = 26) => lista.map((w, i) => ({ k: `w${i}`, w, l, box: true, bg, m, x: Math.round((624 * (i + 1)) / (lista.length + 1)), y }));
const cuvant = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 100 }, { k: 'qw', w, box: true, m: 36, x: 312, y: 260 }];
const perechi = (lista, e) => [
  { k: 'pe', e, x: 312, y: 45, m: 50 },
  ...lista.flatMap(([a, b], i) => {
    const y = 130 + i * 95;
    return [
      { k: `p${i}a`, w: a, box: true, bg: ALBASTRU, m: 28, x: 170, y },
      { k: `p${i}s`, w: '➜', m: 34, x: 312, y },
      { k: `p${i}b`, w: b, box: true, bg: GALBEN, m: 28, x: 454, y },
    ];
  }),
];
// felicitarea lui Andrei, cu patru goluri
const FELICITARE = [
  { k: 'f0', w: 'Dragă bunico,', m: 24, c: GALBEN, x: 312, y: 45 },
  ...coloanaCuv([
    ['f1', '_ți mulțumesc pentru plăcintă!'],
    ['f2', 'C_inele Azor te salută.'],
    ['f3', 'Duminică vom cobor_ din munți la tine.'],
    ['f4', 'Abia aștept să ne înt_lnim!'],
  ], 110, { m: 21 }, 62),
  { k: 'f5', w: 'Andrei', m: 24, c: GALBEN, x: 480, y: 360 },
];
const F1 = { w: 'Îți mulțumesc pentru plăcintă!', bg: VERDE };
const F2 = { w: 'Câinele Azor te salută.', bg: VERDE };
const F3 = { w: 'Duminică vom coborî din munți la tine.', bg: VERDE };
const F4 = { w: 'Abia aștept să ne întâlnim!', bg: VERDE };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Î din i și â din a se citesc la fel. Azi învățăm regula pe larg, cu toate secretele ei.' },
  { c: 'C', poza: 'gandeste', t: 'Știu: î la început și la sfârșit, â în interior. Mai sunt și alte secrete?', s: { obiecte: LITERE } },
  { c: 'B', poza: 'bucuros', t: 'Mai sunt câteva! Sunetul este unul singur, dar are două haine. Haina se alege după locul lui în cuvânt: la început, în interior sau la sfârșit.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La începutul cuvântului scriem î din i: înger, înot, încet, înalt.', s: { obiecte: [...aprinsI, ...cuvinte(['înger', 'înot', 'încet', 'înalt'], 'la început', ALBASTRU)] } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul cuvântului scriem tot î din i. Îl găsim mai ales la cuvinte care arată o acțiune: a coborî, a hotărî, a izvorî.', s: { obiecte: [...aprinsI, ...cuvinte(['a coborî', 'a hotărî', 'a izvorî'], 'la sfârșit', ALBASTRU)] } },
  { c: 'B', poza: 'arata', t: 'În interiorul cuvântului scriem â din a: pâine, câine, mână, cântec, România.', s: { obiecte: [...aprinsA, ...cuvinte(['pâine', 'câine', 'mână', 'cântec', 'România'], 'în interior', GALBEN, 260, 22)] } },
  { c: 'B', q: { text: '🎵 Ce literă lipsește? c_ntec', rostit: 'Ce literă lipsește din cuvântul cântec?', var: ['î', 'â'], corect: 'â', bine: 'Bravo! Sunetul e în interiorul cuvântului, deci scriem â din a.', rau: 'Sunetul nu e nici la început, nici la sfârșit. E în interior, deci scriem â din a: cântec.' }, s: { obiecte: cuvant('🎵', 'c_ntec') } },
  { c: 'B', poza: 'arata', t: 'Interior înseamnă oriunde după prima literă și înainte de ultima. În câine, sunetul e chiar a doua literă. Tot interior este, deci scriem â.', s: { obiecte: [{ k: 'qe', e: '🐶', x: 312, y: 90, m: 90 }, { k: 'qw', w: 'c â i n e', l: 'â: a doua literă', box: true, bg: GALBEN, m: 40, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt poate avea și î, și â! Întâlnire: î la început, â în interior. La fel: întâmplare, începând.', s: { obiecte: cuvinte(['întâlnire', 'întâmplare', 'începând'], 'î, apoi â', VERDE, 200, 28) } },
  { c: 'B', q: { text: 'Ce litere lipsesc, în ordine? _nt_lnire', rostit: 'Ce litere lipsesc din cuvântul întâlnire, în ordine?', var: ['î și â', 'â și î', 'î și î'], corect: 'î și â', bine: 'Corect! Primul sunet e la început, deci î. Al doilea e în interior, deci â.', rau: 'Primul sunet stă la început: î din i. Al doilea stă în interior: â din a. Întâlnire.' }, s: { obiecte: cuvant('🤝', '_nt_lnire') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Ieri am coborât scările. Ce literă pui în golul de pe tablă?', s: { obiecte: cuvant('🪜', 'Am cobor_t.') } },
  { c: 'C', poza: 'gandeste', t: 'A coborî are î la sfârșit. Deci scriu tot î: coborît!' },
  { c: 'B', poza: 'arata', t: 'Aproape! În a coborî, sunetul e la sfârșit. Dar în coborât, după el mai vine litera t. Sunetul a ajuns în interior, deci scriem â: coborât.', s: { obiecte: perechi([['a coborî', 'am coborât']], '🪜') } },
  { c: 'B', poza: 'arata', t: 'La fel: a hotărî, dar noi hotărâm, am hotărât și o hotărâre. Uită-te mereu la cuvântul pe care îl scrii acum, nu la rudele lui.', s: { obiecte: perechi([['a coborî', 'am coborât'], ['a hotărî', 'noi hotărâm'], ['a hotărî', 'o hotărâre']], '🪜🤔') } },
  { c: 'B', q: { text: 'Ce literă lipsește? Am luat o hotăr_re.', rostit: 'Ce literă lipsește din cuvântul hotărâre, în propoziția: am luat o hotărâre?', var: ['â', 'î'], corect: 'â', bine: 'Bravo! În hotărâre, sunetul e în interior, deci scriem â din a.', rau: 'După sunet mai vin litere, deci e în interior. Scriem â din a: hotărâre.' }, s: { obiecte: cuvant('🤔', 'Am luat o hotăr_re.') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvintele cu un început nou. Când un cuvânt care începe cu î primește ceva în față, î rămâne, chiar dacă ajunge în mijloc. Întrerupt, neîntrerupt.', s: { obiecte: perechi([['întrerupt', 'neîntrerupt']], '🔍').map((o) => (o.k === 'p0b' ? { ...o, bg: ALBASTRU } : o)) } },
  { c: 'B', poza: 'arata', t: 'La fel se întâmplă la neîncetat, reîntâlnire și bineînțeles. Î rămâne de la cuvântul de bază: încetat, întâlnire, înțeles.', s: { obiecte: perechi([['încetat', 'neîncetat'], ['întâlnire', 'reîntâlnire'], ['înțeles', 'bineînțeles']], '🔍').map((o) => (o.k.endsWith('b') ? { ...o, bg: ALBASTRU } : o)) } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', rostit: null, var: ['neîncetat', 'neâncetat'], corect: 'neîncetat', bine: 'Bravo! Neîncetat vine de la încetat, care începe cu î. Litera î rămâne.', rau: 'Neîncetat vine de la încetat, care începe cu î. Când adăugăm ceva în față, î rămâne.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele legate cu cratimă. În într-o, într-un și într-adevăr, sunetul e la începutul cuvântului, deci scriem î.', s: { obiecte: cuvinte(['într-o zi', 'într-un parc', 'într-adevăr'], 'la început', ALBASTRU, 200, 26) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: literele mari. La început de propoziție scriem Î mare: Îmi place iarna. Iar când scriem România numai cu litere mari, â rămâne tot â, doar că mare.', s: { obiecte: coloanaCuv([['m1', 'Îmi place iarna.'], ['m2', 'ROMÂNIA']], 130, { m: 34, bg: GALBEN }, 120) } },
  { c: 'B', q: { text: 'Ce literă scrii la început? _mi place iarna.', rostit: 'Ce literă scrii la începutul propoziției: îmi place iarna?', var: ['Î', 'Â'], corect: 'Î', bine: 'Corect! La început scriem î, iar la început de propoziție îl scriem mare: Î.', rau: 'Sunetul e la începutul cuvântului, deci î din i. La început de propoziție îl scriem mare: Î.' }, s: { obiecte: cuvant('❄️', '_mi place iarna.') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Andrei a scris o felicitare pentru bunica, dar a lăsat patru goluri. Hai să le completăm!', s: { obiecte: FELICITARE } },
  { c: 'C', poza: 'gandeste', t: 'Primul gol e la început de propoziție. Scriu Î mare: Îți mulțumesc.', s: { obiecte: cu(FELICITARE, 'f1', F1) } },
  { c: 'B', q: { text: 'Ce literă pui în „C_inele”?', rostit: 'Ce literă pui în cuvântul câinele?', var: ['â', 'î'], corect: 'â', bine: 'Bravo! Sunetul e în interior, deci scriem â din a: câinele.', rau: 'Sunetul e în interiorul cuvântului. Acolo scriem â din a: câinele.' }, s: { obiecte: cu(cu(FELICITARE, 'f1', F1), 'f2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce literă pui în „vom cobor_”?', rostit: 'Ce literă pui în cuvântul coborî, din: vom coborî?', var: ['î', 'â'], corect: 'î', bine: 'Corect! În coborî, sunetul e ultima literă. La sfârșit scriem î din i.', rau: 'În coborî, după sunet nu mai vine nicio literă. La sfârșit scriem î din i.' }, s: { obiecte: cu(cu(cu(FELICITARE, 'f1', F1), 'f2', F2), 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce literă pui în „înt_lnim”?', rostit: 'Ce literă pui în cuvântul întâlnim?', var: ['â', 'î'], corect: 'â', bine: 'Bravo! Î de la început e deja scris. Al doilea sunet e în interior, deci â.', rau: 'Golul este în interiorul cuvântului, după î de la început. Acolo scriem â din a: întâlnim.' }, s: { obiecte: cu(cu(cu(cu(FELICITARE, 'f1', F1), 'f2', F2), 'f3', F3), 'f4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Felicitarea e gata! Ai folosit toată regula: Î mare la început, î la sfârșit și â în interior.', s: { obiecte: cu(cu(cu(cu(FELICITARE, 'f1', F1), 'f2', F2), 'f3', F3), 'f4', F4) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte unde stă fiecare literă.', s: { obiecte: [], card: { titlu: '⭐ Â sau Î?', randuri: ['Î din i la începutul cuvântului: înger, într-o.', 'Î din i la sfârșit: a coborî, a hotărî.', 'Â din a în interior: pâine, coborât, hotărâre.', 'Î rămâne după un început nou: neîncetat, reîntâlnire.', 'La început de propoziție scriem Î mare: Îmi place iarna.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Î din i la început și la sfârșit. Â din a în interiorul cuvântului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('✋ Ce literă lipsește? m_nă', 'Ce literă lipsește din cuvântul mână?', 'â', ['î']),
    b('🏊 Ce literă lipsește? _not', 'Ce literă lipsește din cuvântul înot?', 'î', ['â']),
    b('💧 Ce literă lipsește? a izvor_', 'Ce literă lipsește din: a izvorî?', 'î', ['â']),
    // mediu
    e('Ce litere lipsesc, în ordine? _nt_mplare', 'Ce litere lipsesc din cuvântul întâmplare, în ordine?', 'î și â', ['â și î', 'â și â']),
    e('Care este scris corect?', null, 'am coborât', ['am coborît'], 'După sunet mai vine litera t, deci sunetul e în interior.'),
    e('Care cuvânt este scris corect?', null, 'reîntâlnire', ['reântâlnire', 'reîntîlnire'], 'Î rămâne de la întâlnire. Al doilea sunet e în interior: â.'),
    // de gândire
    e('În care cuvânt scriem â din a?', null, 'coborând', ['a coborî', 'înot']),
    e('Unde nu scriem niciodată â din a?', null, 'la început', ['în interior']),
  ];
}
