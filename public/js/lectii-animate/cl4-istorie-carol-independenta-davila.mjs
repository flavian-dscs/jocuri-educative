// Istorie, clasa a IV-a: Carol I și independența. Carol Davila. Carol, prinț german, domnitor din 1866, rege din 1881, cea
// mai lungă domnie (48 de ani); independența: țara nu mai ascultă de altă putere; proclamată la 9 mai 1877, câștigată prin
// curajul soldaților (dorobanții, Plevna), recunoscută în 1878; Dobrogea revine României; ce s-a construit: căi ferate,
// podul de la Cernavodă, Castelul Peleș; Carol Davila: medic venit din Franța, școala de medicină din București, îngrijirea
// soldaților în 1877, Crucea Roșie, azilul pentru fetițe fără părinți. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-carol-independenta-davila', titlu: 'Carol I și independența. Carol Davila', icon: '👑', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-carol-independenta-davila'] };
export const CAPITOLE = ['Pornim', 'Carol I', 'Independența', 'Carol Davila', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '👑', 'Carol I', 200, 140, 100), ob('s2', '🩺', 'Carol Davila', 430, 140, 100), et('s3', 'doi Caroli, doi oameni importanți', 312, 290, '#fde68a', 20)];
const CAROL = [ob('c1', '🇩🇪', 'prinț german', 112, 130, 80), ob('c2', '🇷🇴', 'vine în România: 1866', 312, 130, 80), ob('c3', '👑', 'rege din 1881', 512, 130, 80), et('c4', 'cea mai lungă domnie: 48 de ani', 312, 290, '#fde68a', 21)];
const INDEP = [ob('i1', '⛓️', 'înainte: ascultă de Imperiul Otoman', 170, 130, 90), ob('i2', '🕊️', 'apoi: țară liberă', 460, 130, 90), et('i3', 'INDEPENDENȚĂ = țara se conduce singură', 312, 290, '#bbf7d0', 20)];
const MAI = [ob('m1', '🏛️', 'Parlamentul, 9 mai 1877', 170, 130, 90), ob('m2', '🎖️', 'dorobanții, la Plevna', 460, 130, 90), et('m3', 'independența: proclamată și apărată cu curaj', 312, 290, '#fde68a', 19)];
const RECUNOSC = [ob('r1', '📜', '1878: recunoscută de Europa', 170, 130, 90), ob('r2', '🌊', 'Dobrogea revine României', 460, 130, 90), et('r3', '1881: România devine regat', 312, 290, '#bbf7d0', 21)];
const CONSTR = [ob('k1', '🚂', 'căi ferate', 112, 130, 80), ob('k2', '🌉', 'podul de la Cernavodă', 312, 130, 80), ob('k3', '🏰', 'Castelul Peleș', 512, 130, 80), et('k4', 'o țară care se modernizează', 312, 290, '#fffbea', 21)];
const DAVILA = [ob('d1', '🇫🇷', 'venit din Franța', 112, 130, 80), ob('d2', '🏥', 'spitale și medici', 312, 130, 80), ob('d3', '🎓', 'școala de medicină', 512, 130, 80), et('d4', 'Carol Davila, medic', 312, 290, '#fde68a', 22)];
const DAVILA2 = [ob('e1', '🚑', 'îngrijirea soldaților, 1877', 112, 130, 80), ob('e2', '➕', 'Crucea Roșie', 312, 130, 80), ob('e3', '👧', 'un azil pentru fetițe fără părinți', 512, 130, 80), et('e4', 'a ajutat oamenii aflați în nevoie', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îi cunoaștem pe doi oameni cu același prenume, Carol. Primul a fost regele Carol I, în vremea căruia România a devenit independentă. Al doilea a fost medicul Carol Davila.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă, de fapt, independentă?' },
  { c: 'B', poza: 'arata', t: 'Înseamnă liberă, care se conduce singură. Pe atunci, România trebuia încă să asculte de Imperiul Otoman și să-i plătească bani. Românii voiau să scape de această legătură.', s: { obiecte: INDEP } },
  { c: 'B', q: { text: 'Ce înseamnă că o țară este independentă?', var: ['se conduce singură', 'nu are drumuri', 'are doi conducători'], corect: 'se conduce singură', bine: 'Corect! O țară independentă își ia singură hotărârile.', rau: 'Independentă înseamnă liberă: țara se conduce singură, fără să asculte de altă putere.' }, s: { obiecte: INDEP } },

  // Carol I
  { cap: 1, c: 'B', poza: 'arata', t: 'După Cuza, românii au adus pe tron un prinț dintr-o familie domnitoare germană, ca să aibă sprijinul Europei. Carol a venit în România în o mie opt sute șaizeci și șase, când avea douăzeci și șapte de ani.', s: { obiecte: CAROL } },
  { c: 'B', poza: 'arata', t: 'A domnit patruzeci și opt de ani, cea mai lungă domnie din istoria României. Întâi a fost domnitor, iar din o mie opt sute optzeci și unu a devenit primul rege al României.', s: { obiecte: cu(CAROL, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți ani a domnit Carol I?', var: [48, 18, 8], corect: 48, bine: 'Bravo! Patruzeci și opt de ani: cea mai lungă domnie din istoria României.', rau: 'Carol I a domnit patruzeci și opt de ani, mai mult decât oricare alt conducător al României.' }, s: { obiecte: CAROL } },

  // Independența
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe nouă mai o mie opt sute șaptezeci și șapte, în Parlament, România s-a declarat independentă. Libertatea trebuia însă apărată, iar soldații români au plecat la luptă, conduși chiar de Carol.', s: { obiecte: MAI } },
  { c: 'B', poza: 'arata', t: 'Mulți erau dorobanți, soldați veniți de la sate. La Plevna, ei au dovedit un curaj care a uimit toată Europa. Au fost eroii independenței.', s: { obiecte: cu(MAI, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În o mie opt sute șaptezeci și opt, marile puteri ale Europei au recunoscut independența României. Tot atunci, Dobrogea, cu ieșirea la Marea Neagră, a revenit României. Iar în o mie opt sute optzeci și unu, România a devenit regat.', s: { obiecte: RECUNOSC } },
  { c: 'B', q: { text: 'În ce an s-a declarat România independentă?', var: [1877, 1859, 1918], corect: 1877, bine: 'Corect! Pe nouă mai o mie opt sute șaptezeci și șapte, în Parlament.', rau: 'O mie opt sute cincizeci și nouă e anul Unirii Principatelor, iar o mie nouă sute optsprezece, al Marii Uniri. Independența a fost declarată în o mie opt sute șaptezeci și șapte.' }, s: { obiecte: MAI } },
  { c: 'B', poza: 'arata', t: 'În vremea lui Carol, țara s-a schimbat mult: s-au construit căi ferate și podul de la Cernavodă, peste Dunăre. Carol și-a construit la Sinaia Castelul Peleș, unul dintre cele mai frumoase castele din Europa.', s: { obiecte: CONSTR } },
  { c: 'B', q: { text: 'Ce ținut a revenit României după independență?', var: ['Dobrogea', 'Transilvania', 'Bucovina'], corect: 'Dobrogea', bine: 'Bravo! Dobrogea, cu ieșirea la Marea Neagră, a revenit României în o mie opt sute șaptezeci și opt.', rau: 'Transilvania și Bucovina s-au unit cu România mai târziu, în o mie nouă sute optsprezece. După independență a revenit Dobrogea.' }, s: { obiecte: RECUNOSC } },

  // Carol Davila
  { cap: 3, c: 'B', poza: 'arata', t: 'Al doilea Carol: Carol Davila a fost un medic venit din Franța. A rămas în România toată viața și a organizat aici spitale și îngrijirea bolnavilor. A înființat la București o școală de medicină, ca să se pregătească medici români.', s: { obiecte: DAVILA } },
  { c: 'B', poza: 'arata', t: 'În anii războiului de independență, Davila a organizat îngrijirea soldaților bolnavi și răniți, cu medici, asistente și căruțe-ambulanță. A ajutat și la crearea Crucii Roșii în România. A deschis și un azil, adică un cămin, pentru fetițele rămase fără părinți.', s: { obiecte: DAVILA2 } },
  { c: 'C', poza: 'bucuros', t: 'Mătușa mea a studiat la Universitatea de Medicină Carol Davila! Acum știu de unde vine numele.' },
  { c: 'B', q: { text: 'Ce meserie a avut Carol Davila?', var: ['medic', 'rege', 'navigator'], corect: 'medic', bine: 'Corect! Carol Davila a fost medic și a organizat îngrijirea bolnavilor în România.', rau: 'Rege a fost Carol I. Carol Davila a fost medic.' }, s: { obiecte: DAVILA } },
  { c: 'B', q: { text: 'Ce a înființat Carol Davila la București?', var: ['o școală de medicină', 'un castel', 'o cetate'], corect: 'o școală de medicină', bine: 'Bravo! Școala lui a pregătit primii medici români.', rau: 'Castelul Peleș e al regelui Carol I. Davila a înființat o școală de medicină.' }, s: { obiecte: cu(DAVILA, 'd3', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei doi Caroli.', s: { obiecte: [], card: { titlu: '⭐ Carol I, independența și Carol Davila', randuri: ['Carol I: domnitor din 1866, rege din 1881; 48 de ani de domnie.', '9 mai 1877: România se declară independentă; dorobanții, la Plevna.', '1878: independența recunoscută; Dobrogea revine României.', 'Carol Davila: medic, școala de medicină, Crucea Roșie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Carol I: regele independenței. Carol Davila: medicul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce a devenit România în 1881?', 'Ce a devenit România în o mie opt sute optzeci și unu?', 'regat', ['imperiu', 'principat otoman'], 'În o mie opt sute optzeci și unu, Carol a devenit rege, iar România, regat.'),
    e('Cum se numeau soldații veniți de la sate, eroii din 1877?', 'Cum se numeau soldații veniți de la sate, eroii din o mie opt sute șaptezeci și șapte?', 'dorobanți', ['cavaleri', 'marinari'], 'Dorobanții au luptat cu mult curaj la Plevna.'),
    e('Unde se află Castelul Peleș?', null, 'la Sinaia', ['la Iași', 'la Constanța'], 'Castelul Peleș este la Sinaia.'),
    e('Din ce țară a venit Carol Davila?', null, 'din Franța', ['din Germania', 'din Spania'], 'Carol Davila a venit din Franța.'),
    e('Peste ce râu s-a construit podul de la Cernavodă?', null, 'Dunărea', ['Oltul', 'Mureșul'], 'Podul de la Cernavodă trece peste Dunăre.'),
    e('De cine depindea România înainte de independență?', null, 'de Imperiul Otoman', ['de Franța', 'de Spania'], 'România trebuia să asculte de Imperiul Otoman și să-i plătească bani.'),
  ];
}
