// Opțional „Educație audiovizuală”, clasa a III-a: Ce este o imagine? Imaginea: definiție, caracteristici generale
// (simțul văzului). Imaginea statică: pictura, desenul, ilustrația. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-imaginea', titlu: 'Ce este o imagine? Pictură, ilustrație, desen', icon: '🖼️', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-imaginea'] };
export const CAPITOLE = ['Pornim', 'Ce este o imagine', 'Văzul', 'Pictură, desen, ilustrație', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CE_ARATA = rand([['om', '🧒', 'un copil'], ['copac', '🌳', 'un copac'], ['casa', '🏠', 'o casă'], ['dragon', '🐉', 'ceva imaginat']], 150, { m: 80 });
const PESTE_TOT = rand([['carte', '📚', 'în cărți'], ['afis', '🪧', 'pe afișe'], ['perete', '🖼️', 'pe pereți'], ['ecran', '📺', 'pe ecrane']], 150, { m: 80 });
const VAZ = rand([['lumina', '💡', 'lumina'], ['ochi', '👁️', 'ochiul'], ['creier', '🧠', 'creierul']], 150, { m: 96 });
const CARACT = coloanaCuv([['cul', '🎨 culori'], ['forme', '🔺 forme'], ['linii', '〰️ linii'], ['lum', '🌗 lumină și umbră']], 70, { m: 26, bg: '#bfdbfe' }, 72);
const STATICE = rand([['pict', '🎨', 'pictura'], ['des', '✏️', 'desenul'], ['ilu', '📖', 'ilustrația']], 150, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. La educație audiovizuală descoperim imaginile, sunetele și filmele. Azi pornim de la o întrebare simplă: ce este o imagine?', s: { obiecte: [{ k: 'img', e: '🖼️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'O imagine e o fotografie de pe telefon, nu?' },
  { c: 'B', poza: 'arata', t: 'Fotografia este o imagine, dar nu singura. Și un desen, și o pictură, și o hartă sunt imagini. Hai să vedem ce au toate în comun.', s: { obiecte: rand([['f', '📷', 'fotografia'], ['d', '✏️', 'desenul'], ['p', '🎨', 'pictura'], ['h', '🗺️', 'harta']], 150, { m: 80 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O imagine arată ceva ce putem vedea: un copil, un copac, o casă. Dar poate arăta și ceva imaginat, de exemplu un dragon, care nu există în realitate.', s: { obiecte: CE_ARATA } },
  { c: 'B', poza: 'arata', t: 'Imaginile sunt peste tot în jurul nostru: în cărți, pe afișe, pe pereți și pe ecrane. Le vedem în fiecare zi.', s: { obiecte: PESTE_TOT } },
  { c: 'B', q: { text: 'Care dintre acestea este o imagine?', var: ['desenul din carte', 'cântecul de la radio', 'mirosul de pâine'], corect: 'desenul din carte', bine: 'Corect! Desenul îl vedem cu ochii, deci este o imagine.', rau: 'Cântecul îl auzim, iar mirosul îl simțim cu nasul. Imaginea o vedem cu ochii: desenul din carte.' }, s: { obiecte: PESTE_TOT } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Imaginile le primim prin simțul văzului. Lumina intră în ochi, iar creierul ne ajută să înțelegem ce vedem.', s: { obiecte: VAZ } },
  { c: 'C', poza: 'gandeste', t: 'Deci pe întuneric nu vedem nicio imagine?' },
  { c: 'B', poza: 'arata', t: 'Exact! Fără lumină nu putem vedea. De aceea pictorii și fotografii sunt mereu atenți la lumină.', s: { obiecte: cu(VAZ, 'lumina', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Orice imagine are câteva caracteristici: culori, forme, linii, lumină și umbră. Când privești atent o imagine, le poți descoperi pe toate.', s: { obiecte: CARACT } },
  { c: 'B', q: { text: 'Cu ce simț primim imaginile?', var: ['văzul', 'auzul', 'mirosul'], corect: 'văzul', bine: 'Corect! Vedem imaginile cu ochii, prin simțul văzului.', rau: 'Auzul este pentru sunete, mirosul pentru mirosuri. Imaginile le primim prin văz.' }, s: { obiecte: VAZ } },
  { c: 'B', poza: 'arata', t: 'Hai să facem un exercițiu de privire. Alege o imagine din manual. Privește-o un minut, apoi numește trei culori, două forme și un loc unde vezi lumină sau umbră.', s: { obiecte: [et('e1', '🎨 trei culori', 312, 90, '#fde68a', 26), et('e2', '🔺 două forme', 312, 180, '#bfdbfe', 26), et('e3', '🌗 un loc cu lumină sau umbră', 312, 270, '#bbf7d0', 26)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele imagini stau pe loc, nu se mișcă. Le numim imagini statice. Azi cunoaștem trei feluri: pictura, desenul și ilustrația.', s: { obiecte: STATICE } },
  { c: 'B', poza: 'arata', t: 'Pictura se face cu culori, de exemplu acuarele sau tempera, întinse cu pensula pe hârtie, pe pânză sau chiar pe un perete.', s: { obiecte: cu(STATICE, 'pict', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Desenul se face mai ales din linii, cu creionul, cu pixul sau cu cărbunele. Poate fi și colorat, dar liniile sunt cele mai importante.', s: { obiecte: cu(STATICE, 'des', { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce este făcut, mai ales, un desen?', var: ['din linii', 'din sunete', 'din mișcare'], corect: 'din linii', bine: 'Bravo! Desenul se face mai ales din linii, cu creionul sau cu pixul.', rau: 'Desenul este o imagine statică, făcută mai ales din linii.' }, s: { obiecte: STATICE } },
  { c: 'B', poza: 'arata', t: 'Ilustrația este imaginea care însoțește un text: în cărțile de povești, în manuale, în reviste. Ea ne arată personajele și ne ajută să înțelegem textul.', s: { obiecte: cu(STATICE, 'ilu', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci desenele din cartea mea de povești sunt ilustrații?' },
  { c: 'B', poza: 'arata', t: 'Da! O ilustrație poate fi un desen sau o pictură. Este ilustrație pentru că a fost făcută ca să însoțească un text.', s: { obiecte: [et('i1', '✏️ desen sau 🎨 pictură', 160, 150, '#bfdbfe', 24), et('i2', '+ 📖 text', 380, 150, '#fde68a', 24), et('i3', '= ilustrație', 530, 150, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Imaginea care o arată pe Scufița Roșie în cartea de povești este...', var: ['o ilustrație', 'un film', 'un sunet'], corect: 'o ilustrație', bine: 'Perfect! Imaginea însoțește textul poveștii, deci este o ilustrație.', rau: 'Imaginea din cartea de povești însoțește textul. De aceea o numim ilustrație.' } },
  { c: 'B', q: { text: 'Ce înseamnă o imagine statică?', var: ['o imagine care nu se mișcă', 'o imagine care vorbește', 'o imagine care se mișcă'], corect: 'o imagine care nu se mișcă', bine: 'Corect! Pictura, desenul și ilustrația stau pe loc: sunt imagini statice.', rau: 'Imaginea statică stă pe loc. Imaginile care se mișcă sunt în filme.' }, s: { obiecte: STATICE } },
  { c: 'B', poza: 'arata', t: 'Acasă, alege povestea ta preferată și fă-i o ilustrație. Desenează personajul principal cu creionul, apoi colorează-l. Ai făcut și desen, și ilustrație!', s: { obiecte: rand([['a1', '📖', 'povestea'], ['a2', '✏️', 'desenez'], ['a3', '🖍️', 'colorez']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez zmeul din povestea cu Făt-Frumos! Cu solzi verzi și ochi mari.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: imaginile le primim prin văz, iar pictura, desenul și ilustrația sunt imagini statice.', s: { obiecte: [], card: { titlu: '⭐ Imaginea', randuri: ['👁️ Imaginile le primim prin văz, cu ajutorul luminii', '🎨 Au culori, forme, linii, lumină și umbră', '🖼️ Imaginile statice nu se mișcă', '✏️ Pictura, desenul și ilustrația sunt imagini statice'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Imaginile le vedem cu ochii. Pictura, desenul și ilustrația sunt imagini statice.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Imaginile le primim prin simțul...', 'văzului', ['auzului', 'gustului']),
    e('Fără ce nu putem vedea o imagine?', 'fără lumină', ['fără muzică', 'fără vânt'], 'Lumina intră în ochi. Fără lumină nu vedem.'),
    e('O imagine care nu se mișcă se numește...', 'statică', ['în mișcare', 'sonoră']),
    e('Pictura se face mai ales cu...', 'culori și pensulă', ['note muzicale', 'microfonul'], 'Pictura folosește culori, întinse cu pensula.'),
    e('Desenul se face mai ales din...', 'linii', ['sunete', 'mirosuri'], 'Desenul se face din linii, cu creionul, pixul sau cărbunele.'),
    e('Imaginea care însoțește un text se numește...', 'ilustrație', ['coloană sonoră', 'scenariu'], 'Ilustrația însoțește textul din cărți și reviste.'),
    e('Care NU este o caracteristică a imaginii?', 'zgomotul', ['culoarea', 'forma', 'linia'], 'O imagine are culori, forme, linii, lumină și umbră.'),
    e('Un dragon pictat într-o carte este...', 'o imagine a ceva imaginat', ['o fotografie reală', 'un sunet']),
    e('Unde găsim imagini?', 'în cărți, pe afișe, pe ecrane', ['doar la muzeu', 'nicăieri'], 'Imaginile sunt peste tot în jurul nostru.'),
  ];
}
