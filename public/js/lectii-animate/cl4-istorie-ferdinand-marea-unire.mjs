// Istorie, clasa a IV-a: Ferdinand și Marea Unire. Ferdinand I, nepotul lui Carol I, rege din 1914, și regina Maria;
// „cel Loial”: a ales binele României; anul 1918: Basarabia (27 martie, Chișinău), Bucovina (28 noiembrie, Cernăuți),
// Transilvania, cu Banatul, Crișana și Maramureșul (1 decembrie, Alba Iulia, peste o sută de mii de oameni); România Mare;
// încoronarea de la Alba Iulia (1922); 1 Decembrie – Ziua Națională a României. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-ferdinand-marea-unire', titlu: 'Ferdinand și Marea Unire', icon: '🇷🇴', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-ferdinand-marea-unire'] };
export const CAPITOLE = ['Pornim', 'Regele Ferdinand', 'Anul Marii Uniri', 'Ziua Națională', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '👑', 'regele Ferdinand', 200, 140, 100), ob('s2', '🇷🇴', 'Marea Unire', 430, 140, 100), et('s3', '1918: toți românii, într-o singură țară', 312, 290, '#fde68a', 20)];
const FERDINAND = [ob('f1', '👴', 'nepotul lui Carol I', 112, 130, 80), ob('f2', '👑', 'rege din 1914', 312, 130, 80), ob('f3', '👸', 'soția lui: regina Maria', 512, 130, 80), et('f4', 'Ferdinand I', 312, 290, '#fde68a', 24)];
const LOIAL = [ob('l1', '🇩🇪', 'familia lui: germană', 170, 130, 90), ob('l2', '🇷🇴', 'a ales binele României', 460, 130, 90), et('l3', 'Ferdinand „cel Loial”', 312, 290, '#bbf7d0', 24)];
const UNIRI = (lum = []) => [
  et('u1', '27 martie: Basarabia (Chișinău)', 312, 70, '#fffbea', 20), et('u2', '28 noiembrie: Bucovina (Cernăuți)', 312, 140, '#fffbea', 20), et('u3', '1 decembrie: Transilvania (Alba Iulia)', 312, 210, '#fffbea', 20),
  et('u4', 'anul 1918', 312, 300, '#fde68a', 24),
].map((o) => (lum.includes(o.k) ? { ...o, lumina: true, bg: '#bbf7d0' } : o));
const ALBA = [ob('a1', '🏰', 'Alba Iulia', 170, 130, 90), ob('a2', '👥', 'peste o sută de mii de oameni', 460, 130, 90), et('a3', '1 decembrie 1918: Marea Adunare', 312, 290, '#fde68a', 21)];
const MARE = [et('m1', 'Transilvania', 250, 80, '#fde68a', 19), et('m2', 'Bucovina', 440, 45, '#bbf7d0', 19), et('m3', 'Basarabia', 550, 120, '#bbf7d0', 19), et('m4', 'Moldova', 420, 120, '#bbf7d0', 19), et('m5', 'Țara Românească', 320, 190, '#bfdbfe', 19), et('m6', 'Dobrogea', 520, 210, '#bfdbfe', 19), et('m7', 'Banat', 110, 150, '#fde68a', 19), et('m8', 'ROMÂNIA MARE', 312, 300, '#fecaca', 26)];
const INCORONARE = [ob('i1', '👑', 'Ferdinand și Maria', 170, 130, 90), ob('i2', '⛪', 'Alba Iulia, 1922', 460, 130, 90), et('i3', 'încoronați regi ai României Mari', 312, 290, '#fffbea', 20)];
const ZIUA = [ob('z1', '📅', '1 Decembrie', 170, 130, 90), ob('z2', '🇷🇴', 'Ziua Națională a României', 460, 130, 90), et('z3', 'sărbătoarea tuturor românilor', 312, 290, '#fde68a', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi aflăm despre cel mai important an din istoria României moderne: o mie nouă sute optsprezece, anul Marii Uniri. Și îl cunoaștem pe regele din acea vreme, Ferdinand.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numește Mare Unire?' },
  { c: 'B', poza: 'arata', t: 'Pentru că atunci s-au unit cu România toate ținuturile locuite de români care erau încă despărțite de ea. Visul lui Mihai Viteazul și al lui Cuza s-a împlinit deplin.', s: { obiecte: MARE } },

  // Regele Ferdinand
  { cap: 1, c: 'B', poza: 'arata', t: 'Ferdinand era nepotul regelui Carol I. A devenit rege în o mie nouă sute paisprezece. Soția lui era regina Maria, mama răniților, pe care ai cunoscut-o în lecția despre eroi.', s: { obiecte: FERDINAND } },
  { c: 'B', poza: 'arata', t: 'Ferdinand se trăgea dintr-o familie germană. Când a trebuit să aleagă între familia lui și binele României, a ales România. De aceea i se spune Ferdinand cel Loial.', s: { obiecte: LOIAL } },
  { c: 'B', q: { text: 'De ce i se spune lui Ferdinand „cel Loial”?', var: ['a ales binele României', 'a trăit foarte mult', 'a fost foarte bogat'], corect: 'a ales binele României', bine: 'Corect! A pus binele țării înaintea familiei lui germane.', rau: 'Loial înseamnă credincios. Ferdinand a ales binele României, chiar dacă familia lui era germană.' }, s: { obiecte: LOIAL } },

  // Anul Marii Uniri
  { cap: 2, c: 'B', poza: 'arata', t: 'În o mie nouă sute optsprezece, unirea s-a făcut pas cu pas. Primul a fost Basarabia: pe douăzeci și șapte martie, la Chișinău, reprezentanții ei au votat unirea cu România.', s: { obiecte: UNIRI(['u1']) } },
  { c: 'B', poza: 'arata', t: 'Pe douăzeci și opt noiembrie, la Cernăuți, s-a hotărât unirea Bucovinei. Iar pe întâi decembrie, la Alba Iulia, s-a hotărât unirea Transilvaniei, împreună cu Banatul, Crișana și Maramureșul.', s: { obiecte: UNIRI(['u1', 'u2', 'u3']) } },
  { c: 'B', poza: 'arata', t: 'La Alba Iulia au venit peste o sută de mii de oameni, din toate colțurile Transilvaniei: pe jos, cu căruțele, cu trenul, cu steaguri tricolore. A fost o zi de mare bucurie.', s: { obiecte: ALBA } },
  { c: 'C', poza: 'bucuros', t: 'Peste o sută de mii de oameni! Cât un oraș întreg venit la sărbătoare!' },
  { c: 'B', q: { text: 'În ce oraș s-a hotărât unirea Transilvaniei cu România?', var: ['Alba Iulia', 'Chișinău', 'Cernăuți'], corect: 'Alba Iulia', bine: 'Bravo! Pe întâi decembrie, la Alba Iulia.', rau: 'La Chișinău s-a hotărât unirea Basarabiei, iar la Cernăuți, a Bucovinei. Transilvania s-a unit la Alba Iulia.' }, s: { obiecte: ALBA } },
  { c: 'B', q: { text: 'Care ținut s-a unit primul cu România, în 1918?', rostit: 'Care ținut s-a unit primul cu România, în o mie nouă sute optsprezece?', var: ['Basarabia', 'Bucovina', 'Transilvania'], corect: 'Basarabia', bine: 'Corect! Basarabia s-a unit prima, pe douăzeci și șapte martie.', rau: 'Ordinea a fost: Basarabia în martie, Bucovina în noiembrie, Transilvania în decembrie.' }, s: { obiecte: UNIRI(['u1']) } },
  { c: 'B', poza: 'arata', t: 'Așa s-a născut România Mare. Patru ani mai târziu, în o mie nouă sute douăzeci și doi, Ferdinand și Maria au fost încoronați la Alba Iulia, ca regi ai României Mari. De aceea, lui Ferdinand i se mai spune și Întregitorul.', s: { obiecte: INCORONARE } },

  // Ziua Națională
  { cap: 3, c: 'B', poza: 'arata', t: 'Ziua de întâi decembrie este azi Ziua Națională a României. În toată țara se arborează tricolorul, au loc parade și spectacole, iar oamenii se bucură împreună.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 1 Decembrie?', rostit: 'Ce sărbătorim pe întâi decembrie?', var: ['Ziua Națională, Marea Unire', 'Unirea Principatelor', 'independența'], corect: 'Ziua Națională, Marea Unire', bine: 'Bravo! Întâi decembrie este Ziua Națională a României.', rau: 'Unirea Principatelor e pe douăzeci și patru ianuarie. Pe întâi decembrie sărbătorim Marea Unire, Ziua Națională.' }, s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Cum i se mai spune lui Ferdinand?', var: ['Întregitorul', 'Viteazul', 'cel Bătrân'], corect: 'Întregitorul', bine: 'Corect! În vremea lui, țara s-a întregit, adică s-a făcut întreagă.', rau: 'Viteazul e Mihai, iar cel Bătrân e Mircea. Ferdinand e numit Întregitorul.' }, s: { obiecte: INCORONARE } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Ferdinand și Marea Unire.', s: { obiecte: [], card: { titlu: '⭐ Ferdinand și Marea Unire', randuri: ['Ferdinand I: rege din 1914, „cel Loial”, „Întregitorul”; regina Maria.', '1918: Basarabia (27 martie), Bucovina (28 noiembrie), Transilvania (1 decembrie).', 'Alba Iulia: peste o sută de mii de oameni; se naște România Mare.', '1 Decembrie: Ziua Națională a României.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Marea Unire: o mie nouă sute optsprezece, la Alba Iulia.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce an a avut loc Marea Unire?', null, 1918, [1859, 1600], 'Marea Unire a fost în o mie nouă sute optsprezece.'),
    e('Al cui nepot era Ferdinand?', null, 'al lui Carol I', ['al lui Cuza', 'al lui Mihai Viteazul'], 'Ferdinand era nepotul regelui Carol I.'),
    e('Cine era soția regelui Ferdinand?', null, 'regina Maria', ['Ecaterina Teodoroiu', 'Ana Davila'], 'Regina Maria era soția lui Ferdinand.'),
    e('Unde s-a hotărât unirea Bucovinei?', null, 'la Cernăuți', ['la Iași', 'la Brașov'], 'Unirea Bucovinei s-a hotărât la Cernăuți.'),
    e('Unde au fost încoronați Ferdinand și Maria?', null, 'la Alba Iulia', ['la București', 'la Sinaia'], 'Încoronarea a avut loc la Alba Iulia.'),
    e('Ce înseamnă „loial”?', null, 'credincios', ['bogat', 'grăbit'], 'Ferdinand a fost loial, adică credincios României.'),
  ];
}
