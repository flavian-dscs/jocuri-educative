// Educație civică, clasa a IV-a: Valori morale – cinstea și necinstea. Restul primit în plus la chioșc; omul cinstit nu
// ia ce nu e al lui, se poartă corect, respectă regulile și înțelegerile; necinstea (furtul, înșelăciunea, trișatul,
// păstrarea lucrurilor găsite); lucrurile găsite le dăm înapoi (prin părinți, la secretariat, la poliție); cinstea în joc;
// proverbul „Cine fură azi un ou, mâine va fura un bou”. Întâmplare originală: „Restul de la chioșc”, de Bali.
// Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-cinste', titlu: 'Cinstea și necinstea', icon: '🤝', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-cinste'] };
export const CAPITOLE = ['Pornim', 'Ce este cinstea', 'Lucrurile găsite', 'Cinstea în joc', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CHIOSC = [ob('ch', '🏪', 'chioșcul', 140, 140, 110), ob('iu', '👧', 'Iulia', 330, 140, 90), ob('ban', '🪙', 'restul', 500, 140, 80)];
const DOUA = [
  et('tc', 'CINSTE', 160, 45, '#bbf7d0', 24), et('tn', 'NECINSTE', 464, 45, '#fecaca', 24),
  et('c1', 'nu iau ce nu e al meu', 160, 115, '#dcfce7', 19), et('c2', 'dau înapoi ce găsesc', 160, 175, '#dcfce7', 19), et('c3', 'respect regulile', 160, 235, '#dcfce7', 19),
  et('n1', 'fur', 464, 115, '#fee2e2', 19), et('n2', 'păstrez ce am găsit', 464, 175, '#fee2e2', 19), et('n3', 'trișez, înșel', 464, 235, '#fee2e2', 19),
];
const GASIT = [ob('g1', '👛', 'un portofel găsit', 140, 130, 100), { k: 'g2', w: '➜', m: 44, x: 270, y: 130 }, ob('g3', '👨‍👩‍👧', 'părinții', 380, 130, 80), ob('g4', '👮', 'poliția', 520, 130, 80),
  et('g5', 'Ce găsesc nu e al meu: îl dau înapoi.', 312, 280, '#bbf7d0', 21)];
const JOC = [ob('j1', '⚽', 'recunosc când greșesc', 170, 140, 100), ob('j2', '🎲', 'nu mut pionul pe ascuns', 454, 140, 100)];
const PROVERB = [ob('p1', '🥚', '', 200, 130, 90), { k: 'p2', w: '➜', m: 44, x: 312, y: 130 }, ob('p3', '🐂', '', 424, 130, 90),
  et('p4', 'Cine fură azi un ou, mâine va fura un bou.', 312, 270, '#fde68a', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre cinste și necinste. Încep cu o întâmplare de la un chioșc.', s: { obiecte: [ob('in', '🤝', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Iulia a cumpărat o pâine și i-a dat vânzătoarei o bancnotă. Vânzătoarea era grăbită și i-a dat rest mult mai mult decât trebuia. Iulia a numărat banii pe drum și a observat greșeala.', s: { obiecte: CHIOSC } },
  { c: 'C', poza: 'gandeste', t: 'Nu e vina Iuliei că vânzătoarea a greșit. Poate să păstreze banii, nu?' },

  // Ce este cinstea
  { cap: 1, c: 'B', poza: 'arata', t: 'Mulți gândesc așa la început. Dar banii aceia nu erau ai Iuliei. Seara, vânzătoarea ar fi avut bani lipsă la casă și ar fi trebuit să pună banii din buzunarul ei. Iulia s-a întors și i-a dat restul înapoi.', s: { obiecte: cu(CHIOSC, 'ban', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Asta înseamnă cinstea: să nu iei ce nu e al tău, să te porți corect, să respecți regulile și înțelegerile. Opusul ei este necinstea: furtul, înșelăciunea, trișatul sau păstrarea lucrurilor găsite.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce este cinstea?', var: ['să nu iau ce nu e al meu și să fiu corect', 'să câștig cu orice preț', 'să păstrez tot ce găsesc'], corect: 'să nu iau ce nu e al meu și să fiu corect', bine: 'Corect! Omul cinstit se poartă corect, chiar și când nu-l vede nimeni.', rau: 'Să câștigi cu orice preț sau să păstrezi ce găsești sunt fapte necinstite. Cinstea înseamnă să nu iei ce nu e al tău.' } },
  { c: 'B', q: { text: 'De ce a dus Iulia restul înapoi?', var: ['banii nu erau ai ei', 'i-a fost frică de poliție', 'banii erau prea puțini'], corect: 'banii nu erau ai ei', bine: 'Bravo! Iar vânzătoarea i-a mulțumit din suflet.', rau: 'Nu de frică a făcut-o. Banii nu erau ai ei, iar vânzătoarea ar fi pierdut din banii ei.' } },

  // Lucrurile găsite
  { cap: 2, c: 'B', poza: 'arata', t: 'O altă situație: găsești pe o bancă din parc un portofel. Ce găsești nu devine al tău. Undeva, cineva îl caută îngrijorat. Îl dai unui părinte, care îl duce la poliție sau încearcă să-l găsească pe proprietar.', s: { obiecte: GASIT } },
  { c: 'B', poza: 'arata', t: 'La școală e la fel. Dacă găsești pe hol un penar, o căciulă sau o minge, le duci la doamna învățătoare sau la secretariat. Poate mâine ți se întâmplă ție să pierzi ceva și te bucuri când îl primești înapoi.' },
  { c: 'B', q: { text: 'Găsești o căciulă pe holul școlii. Ce faci?', var: ['o duc la învățătoare sau la secretariat', 'o iau acasă', 'o arunc la gunoi'], corect: 'o duc la învățătoare sau la secretariat', bine: 'Corect! Acolo o va căuta proprietarul.', rau: 'Căciula nu e a ta, iar cineva o caută. O duci la învățătoare sau la secretariat.' } },
  { c: 'B', q: { text: 'Am găsit, deci e al meu. E corect?', var: ['nu, lucrul găsit are un proprietar', 'da, cine găsește păstrează'], corect: 'nu, lucrul găsit are un proprietar', bine: 'Bravo! Un lucru pierdut tot al proprietarului rămâne.', rau: 'Lucrul găsit nu devine al tău. El are un proprietar care îl caută.' } },

  // Cinstea în joc
  { cap: 3, c: 'B', poza: 'arata', t: 'Cinstea se vede și la joacă. Cine trișează câștigă un joc, dar pierde încrederea colegilor. Copilul cinstit recunoaște când a atins mingea cu mâna și nu mută pionul pe ascuns.', s: { obiecte: JOC } },
  { c: 'B', q: { text: 'Ai atins mingea cu mâna, dar arbitrul n-a văzut. Ce faci?', var: ['recunosc', 'tac și joc mai departe', 'dau vina pe altul'], corect: 'recunosc', bine: 'Foarte frumos! Un joc câștigat corect e mai valoros decât unul câștigat prin trișat.', rau: 'Dacă taci sau dai vina pe altul, câștigi prin necinste. Recunoști și jocul rămâne corect.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă e un lucru mic? De exemplu, o gumă luată de pe banca altcuiva?' },
  { c: 'B', poza: 'arata', t: 'Cinstea nu are mărime. Un lucru mic luat fără voie este tot necinste. Un proverb vechi spune: Cine fură azi un ou, mâine va fura un bou. Adică, dacă te obișnuiești cu necinstea în lucruri mici, ajungi s-o faci și în lucruri mari.', s: { obiecte: PROVERB } },
  { c: 'C', poza: 'bucuros', t: 'Atunci o întreb pe colegă înainte să-i iau guma, chiar dacă e doar o gumă!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cinste.', s: { obiecte: [], card: { titlu: '⭐ Cinstea și necinstea', randuri: ['Cinstea: nu iau ce nu e al meu, mă port corect.', 'Necinstea: furtul, înșelăciunea, trișatul.', 'Ce găsesc dau înapoi, prin părinți, la școală sau la poliție.', 'Joc corect, chiar dacă nu mă vede nimeni.', 'Cinstea nu are mărime: și un lucru mic contează.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Omul cinstit nu ia ce nu e al lui și se poartă corect, chiar dacă nu-l vede nimeni.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este opusul cinstei?', null, 'necinstea', ['bunătatea', 'curajul']),
    e('Primești rest mai mult decât trebuie. Ce faci?', null, 'dau banii înapoi', ['îi păstrez', 'îi cheltui repede']),
    e('Găsești un portofel pe stradă. Ce faci?', null, 'îl dau unui părinte, să-l ducă la poliție', ['îl păstrez', 'îl arunc']),
    e('Care faptă este necinstită?', null, 'trișez la joc', ['respect regulile', 'recunosc o greșeală']),
    e('Completează proverbul: Cine fură azi un ou...', null, 'mâine va fura un bou', ['mâine va fi bogat', 'e un om bun'], 'Necinstea în lucruri mici duce la necinste în lucruri mari.'),
    e('Iei o gumă de pe banca colegului, fără să-l întrebi. E cinstit?', null, 'nu, întâi îl întreb', ['da, e un lucru mic'], 'Cinstea nu are mărime.'),
  ];
}
