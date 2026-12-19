// Muzică și mișcare, clasa a II-a (varianta Completă): interpretarea – interpretul dă viață cântecului; nuanțele f, mf,
// p și înțelesul cuvintelor italienești (forte = tare, piano = încet, mezzo = pe jumătate; pianul = pianoforte);
// caracterul (vesel, trist, liniștit, hotărât, solemn) vine din tempo, nuanță și felul sunetelor (săltărețe sau
// legate); rețetele caracterelor; alegem interpretarea după cuvinte (versuri originale); capcane (încet înseamnă voce
// mică, rar înseamnă fără grabă; forte nu e țipat, piano nu e șoptit; trist nu înseamnă urât); aplicăm: planul de
// interpretare al unui cântec întreg (strofa mf, refrenul f, refrenul ca ecou p), chipul și corpul.
// Varianta De bază: cl2-muzica-nuante-caracter. Profesor: Noti.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-nuante-caracter-complet', baza: 'cl2-muzica-nuante-caracter', titlu: 'Nuanțe și caracter: dăm viață cântecului', icon: '🎭', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-nuante-caracter'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecdd3';

const NUANTE = [
  { k: 'f', w: 'f  =  forte  =  tare', box: true, bg: ROZ, m: 28, x: 312, y: 110 },
  { k: 'mf', w: 'mf  =  mezzoforte  =  mediu', box: true, bg: GALBEN, m: 28, x: 312, y: 200 },
  { k: 'p', w: 'p  =  piano  =  încet', box: true, bg: ALBASTRU, m: 28, x: 312, y: 290 },
];
const INGREDIENTE = coloanaCuv([['g1', 'tempoul: repede sau rar'], ['g2', 'nuanța: f, mf sau p'], ['g3', 'sunetele: săltărețe sau legate']], 110, { m: 26, bg: VERDE }, 90);
// O rețetă de caracter: chipul în stânga, ingredientele în dreapta.
const reteta = (e, lista, bg) => [{ k: 'chip', e, x: 110, y: 190, m: 100 }, ...coloanaCuv(lista.map((w, i) => [`r${i}`, w]), 110, { m: 26, bg }, 80, 390)];
const vers = (k, w, y, bg = GALBEN) => ({ k, w, box: true, bg, m: 26, x: 312, y });
const PLAN = [
  { k: 'pl1', w: 'mf', box: true, bg: GALBEN, m: 30, x: 90, y: 100 }, vers('pv1', 'Strofa: povestim', 100),
  { k: 'pl2', w: 'f', box: true, bg: ROZ, m: 30, x: 90, y: 200 }, vers('pv2', 'Refrenul: vesel, cu toții', 200, ROZ),
  { k: 'pl3', w: 'p', box: true, bg: ALBASTRU, m: 30, x: 90, y: 300 }, vers('pv3', 'Refrenul din nou, ca un ecou', 300, ALBASTRU),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja nuanțele forte, mezzoforte și piano. Azi devii interpret: alegi cum să cânți, ca un cântec să sune vesel, trist, liniștit sau hotărât.', s: { obiecte: rand([['vesel', '😄'], ['trist', '😢'], ['lin', '😌'], ['hot', '💪']], 150, { m: 80 }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Interpret? Ce face un interpret?' },
  { c: 'B', poza: 'bucuros', t: 'Interpretul este cel care cântă cu vocea sau la un instrument. El nu doar cântă sunetele, ci le dă viață: alege cât de tare, cât de repede și cu ce chip cântă.', s: { obiecte: [{ k: 'masca', e: '🎭', m: 110, x: 312, y: 150 }, vers('iv', 'interpretul dă viață cântecului', 300)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim nuanțele. Ele ne spun cât de tare cântăm. Au nume italienești și se scriu scurt, cu litere, deasupra cântecului.', s: { obiecte: NUANTE } },
  { c: 'B', poza: 'arata', t: 'Forte înseamnă tare, puternic. Piano înseamnă încet, lin. Mezzo înseamnă pe jumătate, deci mezzoforte e mediu, cam ca vocea cu care vorbim.', s: { obiecte: cu(NUANTE, 'mf', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Știai că pianul își are numele de aici? Numele lui întreg este pianoforte, pentru că poate cânta și încet, și tare, după cum apeși clapele.', s: { obiecte: [{ k: 'pian', e: '🎹', m: 120, x: 312, y: 140 }, vers('pf', 'piano + forte = pianoforte', 300, VERDE)] } },
  { c: 'B', q: { text: 'Ce înseamnă litera p, scrisă deasupra unui cântec?', var: ['încet', 'tare', 'mediu'], corect: 'încet', bine: 'Corect! Litera p vine de la piano, adică încet.', rau: 'Litera p vine de la piano, care înseamnă încet. Tare se scrie cu litera f, de la forte.' }, s: { obiecte: NUANTE } },
  { c: 'B', poza: 'arata', t: 'Caracterul cântecului este felul în care se simte: vesel, trist, liniștit, hotărât sau solemn. El vine din trei lucruri deodată: tempoul, nuanța și felul sunetelor.', s: { obiecte: INGREDIENTE } },
  { c: 'B', poza: 'arata', t: 'Sunetele săltărețe sunt scurte și desprinse, ca mingea care sare. Sunetele legate curg unul în altul, ca apa unui râu.', s: { obiecte: rand([['minge', '⚽', 'săltărețe'], ['rau', '🌊', 'legate']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Un cântec de leagăn are sunete...', var: ['legate', 'săltărețe'], corect: 'legate', bine: 'Bravo! Sunetele legate curg lin și ne liniștesc, ca legănatul.', rau: 'Cântecul de leagăn curge lin, cu sunete legate. Sunetele săltărețe sunt pentru joacă.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Să facem rețetele caracterelor. Vesel: tempo repede, nuanță forte sau mezzoforte, sunete săltărețe.', s: { obiecte: reteta('😄', ['repede', 'f sau mf', 'săltărețe'], GALBEN) } },
  { c: 'B', poza: 'arata', t: 'Trist: tempo rar, nuanță piano, sunete legate. Liniștit, ca un cântec de leagăn: tot rar, piano și legat, dar cu chip blând, nu supărat.', s: { obiecte: reteta('😢', ['rar', 'p', 'legate'], ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'Hotărât, ca un marș: pași egali, nuanță forte, sunete apăsate. Solemn, ca un colind mare: rar, mezzoforte, cu voce caldă.', s: { obiecte: reteta('💪', ['pași egali', 'f', 'apăsate'], ROZ) } },
  { c: 'B', q: { text: 'Un marș hotărât se cântă de obicei...', var: ['forte, apăsat', 'piano, legat', 'în șoaptă'], corect: 'forte, apăsat', bine: 'Corect! Marșul e puternic și apăsat, cu pași egali.', rau: 'Un marș hotărât are sunete apăsate și nuanța forte, ca pașii soldaților.' } },
  { c: 'B', poza: 'arata', t: 'Acum un vers inventat de mine: Noapte bună, puișor, somnul vine lin, ușor. Ce caracter îi dăm?', s: { obiecte: [{ k: 'chip', e: '🐥', x: 312, y: 120, m: 100 }, vers('v1', 'Noapte bună, puișor,', 260, ALBASTRU), vers('v2', 'Somnul vine lin, ușor.', 330, ALBASTRU)] } },
  { c: 'C', poza: 'gandeste', t: 'E un cântec de leagăn. Îl cânt rar, piano și legat!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și încă un vers: Hai la joacă, hai afară, soarele ne cheamă iară! Pe acesta îl cântăm repede, forte și săltăreț, cu zâmbetul pe buze.', s: { obiecte: [{ k: 'chip', e: '☀️', x: 312, y: 120, m: 100 }, vers('v1', 'Hai la joacă, hai afară,', 260, GALBEN), vers('v2', 'Soarele ne cheamă iară!', 330, GALBEN)] } },
  { c: 'B', q: { text: 'Versul Hai la joacă, hai afară îl cântăm...', var: ['repede și vesel', 'rar și trist', 'în șoaptă'], corect: 'repede și vesel', bine: 'Bravo! Cuvintele ne cheamă la joacă, deci cântăm repede și vesel.', rau: 'Versul ne cheamă afară, la joacă. Îl cântăm repede, vesel, cu sunete săltărețe.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: când vorbim, încet poate însemna și fără grabă. În muzică însă, încet înseamnă cu voce mică. Pentru viteză spunem rar sau repede.', s: { obiecte: coloanaCuv([['k1', 'încet, piano: voce mică'], ['k2', 'rar: fără grabă']], 130, { m: 30 }, 110).map((o, i) => ({ ...o, bg: i ? VERDE : ALBASTRU })) } },
  { c: 'B', q: { text: 'Cântăm cu voce mică, dar repede. Cum cântăm?', var: ['piano și repede', 'forte și rar', 'forte și repede'], corect: 'piano și repede', bine: 'Corect! Nuanța și tempoul sunt lucruri diferite: poți cânta încet și repede deodată.', rau: 'Voce mică înseamnă piano. Viteza e altceva: aici e repede. Deci piano și repede.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: forte nu înseamnă țipat. Vocea rămâne frumoasă și rotundă. Iar piano nu înseamnă șoptit: cântăm încet, dar se aude fiecare cuvânt.', s: { obiecte: coloanaCuv([['k1', 'forte: tare, dar frumos'], ['k2', 'piano: încet, dar se aude']], 130, { m: 30 }, 110).map((o, i) => ({ ...o, bg: i ? ALBASTRU : ROZ })) } },
  { c: 'B', q: { text: 'Un coleg strigă cât poate la versul despre furtună. Cântă forte?', var: ['nu, țipă', 'da, perfect'], corect: 'nu, țipă', bine: 'Corect! Forte e tare, dar frumos. Țipatul obosește vocea și strică melodia.', rau: 'Strigătul nu e forte. Forte înseamnă tare, dar cu voce frumoasă, fără să țipăm.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un cântec trist nu e un cântec urât. Îl cântăm la fel de curat și de îngrijit, doar mai rar, mai încet și cu chip gânditor.', s: { obiecte: [{ k: 'chip', e: '😢', x: 312, y: 150, m: 100 }, vers('k1', 'trist, dar frumos', 300, ALBASTRU)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un plan de interpretare pentru un cântec întreg. Scriem în fața fiecărei părți nuanța aleasă. Strofa povestește: mezzoforte. Refrenul e vesel: forte.', s: { obiecte: cu(PLAN, ['pl1', 'pl2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, repetăm refrenul ca un ecou, de departe: piano. Așa, același refren sună altfel a doua oară.', s: { obiecte: cu(PLAN, 'pl3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Ecoul e cel mai frumos: aceleași cuvinte, dar parcă de departe!' },
  { c: 'B', q: { text: 'Repetăm refrenul ca un ecou, de departe. Ce nuanță alegem?', var: ['piano', 'forte', 'mezzoforte'], corect: 'piano', bine: 'Bravo! Ecoul se aude încet, de departe, deci piano.', rau: 'Ecoul vine de departe și se aude încet. Alegem piano.' } },
  { c: 'B', poza: 'arata', t: 'Și nu uita de chip și de corp. La versul vesel zâmbim și stăm drepți. La cântecul de leagăn privim blând și ne legănăm ușor. Și ochii cântă!', s: { obiecte: rand([['vesel', '😄', 'zâmbim'], ['lin', '😌', 'privim blând']], 160, { m: 110 }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum dai viață unui cântec.', s: { obiecte: [], card: { titlu: '⭐ Nuanțe și caracter', randuri: ['f: tare; mf: mediu; p: încet', 'Caracterul: tempo, nuanță, sunete', 'Vesel: repede, forte, săltăreț', 'Liniștit: rar, piano, legat', 'Încet: voce mică. Rar: fără grabă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Forte e tare, mezzoforte e mediu, piano e încet. Caracterul vine din tempo, nuanță și felul sunetelor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Forte înseamnă...', null, 'tare', ['încet', 'mediu'], 'Forte e un cuvânt italienesc: tare, puternic.'),
    b('Piano înseamnă...', null, 'încet', ['tare', 'repede'], 'Piano e un cuvânt italienesc: încet, lin.'),
    b('Mezzoforte înseamnă...', null, 'mediu', ['foarte tare', 'foarte încet'], 'Mezzo înseamnă pe jumătate.'),
    // mediu
    e('Un cântec de leagăn are sunete...', null, 'legate', ['săltărețe', 'strigate'], 'Sunetele legate curg lin, ca apa.'),
    e('🔁 Refrenul cântat ca un ecou, de departe, are nuanța...', 'Refrenul cântat ca un ecou, de departe, ce nuanță are?', 'piano', ['forte', 'mezzoforte'], 'Ecoul se aude încet, de departe.'),
    e('Pianul se numea la început pianoforte, pentru că putea cânta...', null, 'și încet, și tare', ['doar tare', 'doar încet'], 'Piano înseamnă încet, forte înseamnă tare.'),
    // de gândire
    e('Cu voce mică și fără grabă înseamnă...', null, 'piano și rar', ['forte și repede', 'piano și repede'], 'Voce mică e nuanța piano. Fără grabă e tempoul rar.'),
    e('⛈️ Un vers despre furtună îl cântăm forte. Asta înseamnă...', 'Un vers despre furtună îl cântăm forte. Ce înseamnă asta?', 'tare, dar frumos', ['țipat', 'în șoaptă'], 'Forte e tare, dar vocea rămâne frumoasă.'),
  ];
}
