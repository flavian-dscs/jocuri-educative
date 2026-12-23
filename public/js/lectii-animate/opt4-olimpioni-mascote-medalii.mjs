// Opțional „Viitorii olimpioni”, clasa a IV-a: mascotele olimpice (personaje inspirate din natura, istoria și
// cultura țării gazdă; prima mascotă oficială: München, 1972) și medaliile olimpice (aur, argint, bronz; din 1904;
// ce e pe ele, cum se primesc, ce înseamnă: munca de ani de zile și cinstea țării). Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-mascote-medalii', titlu: 'Mascotele și medaliile olimpice', icon: '🥇', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-mascotele-si-medaliile'] };
export const CAPITOLE = ['Pornim', 'Mascotele', 'O mascotă pentru noi', 'Medaliile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MASCOTE = [
  ob('m1', '🐕', 'München 1972: un cățel teckel', 120, 130, 80),
  ob('m2', '🐻', 'Moscova 1980: un ursuleț', 312, 130, 80),
  ob('m3', '🧢', 'Paris 2024: bonete frigiene', 504, 130, 80),
  ob('m4', '❄️', 'Milano–Cortina 2026: două hermeline', 312, 280, 70),
];
const IDEI = [
  ob('i1', '🦊', 'o vulpiță cu ie', 120, 150, 80), ob('i2', '🐑', 'un mieluț de la stână', 312, 150, 80), ob('i3', '🦅', 'un vultur din Carpați', 504, 150, 80),
  et('reg', 'natura · tradițiile · istoria țării', 312, 300, '#bbf7d0', 22),
];
const MEDALII = [
  ob('aur', '🥇', 'locul 1: aur', 160, 140, 90), ob('arg', '🥈', 'locul 2: argint', 312, 140, 90), ob('bro', '🥉', 'locul 3: bronz', 464, 140, 90),
  et('an', 'aur, argint, bronz: din 1904', 312, 290, '#fde68a', 22),
];
const PODIUM = [
  et('p1', '1', 312, 230, '#fde68a', 44), et('p2', '2', 200, 260, '#e5e7eb', 36), et('p3', '3', 424, 280, '#fed7aa', 32),
  ob('s1', '🧑', '', 312, 150, 60), ob('s2', '👩', '', 200, 190, 60), ob('s3', '🧒', '', 424, 215, 60),
  et('imn', '🎶 imnul țării câștigătorului', 312, 350, '#ffffff', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi vorbim despre două lucruri pe care copiii le iubesc la Jocurile Olimpice: mascotele și medaliile.', s: { obiecte: [ob('masc', '🐻', 'mascotele', 200, 160, 110), ob('med', '🥇', 'medaliile', 430, 160, 110)] } },

  // Mascotele
  { cap: 1, c: 'B', poza: 'arata', t: 'O mascotă este un personaj vesel care reprezintă Jocurile. Apare pe afișe, pe jucării, pe stadion și la ceremonii. Ea îi salută pe copii și pe sportivi din partea țării gazdă.', s: { obiecte: [ob('m', '🐻', 'mascota: prietenul Jocurilor', 312, 160, 130)] } },
  { c: 'B', poza: 'arata', t: 'Fiecare mascotă e inspirată din natura, istoria sau cultura țării gazdă. Prima mascotă oficială a fost un cățel colorat, de rasa teckel, la München, în Germania, în 1972. La Moscova, în 1980, a fost un ursuleț zâmbitor.', s: { obiecte: cu(MASCOTE, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Paris, în 2024, mascotele au avut forma bonetei frigiene, o căciuliță roșie care, pentru francezi, e un simbol al libertății. La Jocurile de iarnă din Italia, din 2026, mascotele au fost două hermeline, animăluțe care trăiesc în munții Alpi.', s: { obiecte: cu(MASCOTE, ['m3', 'm4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce se inspiră o mascotă olimpică?', var: ['din natura, istoria și cultura țării gazdă', 'din jocurile video la modă', 'din reclame la dulciuri'], corect: 'din natura, istoria și cultura țării gazdă', bine: 'Corect! Mascota arată lumii ceva frumos din țara gazdă.', rau: 'Mascota nu vine din reclame sau jocuri video. Ea arată natura, istoria și cultura țării gazdă.' } },

  // O mascotă pentru noi
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să ne imaginăm! Dacă România ar găzdui Jocurile, ce mascotă am alege? Poate o vulpiță îmbrăcată în ie, un mieluț de la stână sau un vultur din Carpați. Fiecare ar spune ceva despre țara noastră.', s: { obiecte: IDEI } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș desena un urs din Carpați, cu o cunună de măslin pe cap!' },
  { c: 'B', poza: 'arata', t: 'Ce idee bună! Activitate: desenează în caiet mascota ta, dă-i un nume și scrie două propoziții: din ce s-a inspirat și ce valoare olimpică arată, de exemplu prietenia sau curajul.', s: { obiecte: cu(IDEI, 'reg', { lumina: true }) } },
  { c: 'B', q: { text: 'Care ar fi o mascotă potrivită pentru Jocuri găzduite de România?', var: ['un mieluț de la stână, cu ie', 'un cangur', 'un pinguin de la Polul Sud'], corect: 'un mieluț de la stână, cu ie', bine: 'Bravo! Stâna și ia sunt din tradițiile noastre.', rau: 'Cangurul e din Australia, iar pinguinul de la Polul Sud. Mascota noastră ar veni din tradițiile românești.' } },

  // Medaliile
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum medaliile! Primul loc primește medalia de aur, al doilea, medalia de argint, al treilea, medalia de bronz. Așa se face din 1904. La primele Jocuri moderne, din 1896, câștigătorul primea o medalie de argint și o ramură de măslin.', s: { obiecte: MEDALII } },
  { c: 'B', poza: 'arata', t: 'Știai că medalia de aur nu e toată din aur? Ea este din argint, acoperit cu aur. Pe fiecare medalie sunt desenate simboluri ale Jocurilor și ale orașului gazdă. Medaliile de la Paris, din 2024, aveau în mijloc o bucățică de fier din Turnul Eiffel.', s: { obiecte: cu(MEDALII, 'aur', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce medalie primește sportivul de pe locul al doilea?', var: ['de argint', 'de aur', 'de bronz'], corect: 'de argint', bine: 'Corect! Aur pentru locul întâi, argint pentru al doilea, bronz pentru al treilea.', rau: 'Locul întâi ia aur, locul trei ia bronz. Locul al doilea primește argint.' }, s: { obiecte: MEDALII } },
  { c: 'B', poza: 'arata', t: 'Medaliile se primesc pe podium. Cel mai sus stă câștigătorul. Se ridică steagurile țărilor celor trei sportivi și se cântă imnul țării câștigătorului.', s: { obiecte: PODIUM } },
  { c: 'B', q: { text: 'Ce imn se cântă la festivitatea de premiere?', var: ['imnul țării câștigătorului', 'imnul țării care a luat bronzul', 'un cântec ales de public'], corect: 'imnul țării câștigătorului', bine: 'Bravo! Imnul țării celui de pe locul întâi.', rau: 'La premiere se cântă imnul țării sportivului care a câștigat medalia de aur.' }, s: { obiecte: cu(PODIUM, 'imn', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și cei care nu iau medalie au pierdut degeaba?' },
  { c: 'B', poza: 'arata', t: 'Deloc! O medalie înseamnă ani întregi de antrenament și aduce cinste țării. Dar toți cei care ajung la Jocuri sunt sportivi olimpici, iar fiecare dintre ei a muncit enorm. Coubertin spunea că important e să lupți frumos, nu doar să câștigi.', s: { obiecte: [et('ani', '🗓️ ani de antrenament', 312, 120, '#bfdbfe', 24), et('olimp', '🌟 toți participanții sunt olimpici', 312, 230, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ce înseamnă o medalie olimpică?', var: ['ani de muncă și cinste pentru țară', 'noroc de o zi', 'un cadou primit fără efort'], corect: 'ani de muncă și cinste pentru țară', bine: 'Corect! În spatele fiecărei medalii sunt ani de antrenament.', rau: 'O medalie nu vine din noroc. Ea înseamnă ani de muncă și aduce cinste țării.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre mascote și medalii.', s: { obiecte: [], card: { titlu: '⭐ Mascotele și medaliile olimpice', randuri: ['Mascota: personajul vesel al Jocurilor', 'Se inspiră din natura și cultura țării gazdă', 'Aur pentru locul 1, argint pentru 2, bronz pentru 3', 'Pe podium se cântă imnul țării câștigătorului', 'O medalie înseamnă ani de muncă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mascota e inspirată din țara gazdă. Medaliile: aur (locul 1), argint (locul 2), bronz (locul 3). Pe podium se cântă imnul țării câștigătorului.' });
  return [
    e('Prima mascotă olimpică oficială a fost...', 'un cățel teckel', ['un leu', 'un delfin']),
    e('Locul al treilea primește medalia de...', 'bronz', ['aur', 'argint']),
    e('Medalia de aur este din...', 'argint acoperit cu aur', ['aur masiv', 'plastic']),
    e('Medaliile de la Paris 2024 aveau o bucățică din...', 'Turnul Eiffel', ['Turnul din Pisa', 'Muntele Olimp']),
    e('Pe podium, câștigătorul stă...', 'cel mai sus', ['cel mai jos', 'lângă public']),
    e('O mascotă apare pe...', 'afișe, jucării și la ceremonii', ['doar pe medalii', 'nicăieri']),
  ];
}
