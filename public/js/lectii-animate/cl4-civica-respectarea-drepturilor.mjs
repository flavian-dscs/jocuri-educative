// Educație civică, clasa a IV-a: Când sunt respectate și când sunt încălcate drepturile copilului. Consiliul copiilor –
// exemple de drepturi respectate și încălcate (școala, medicul, timpul liber, protecția, părerea, tratamentul egal); ce
// face copilul când un drept e încălcat (spune unui adult de încredere: părinte, învățător, consilierul școlii; la
// pericol, adultul sună la 112; copilul nu e vinovat); dreptul la opinie prin reprezentanți: simularea alegerii
// reprezentantului clasei (candidați, propuneri, vot secret, numărarea voturilor), consiliul elevilor și consiliul
// copiilor din unele orașe. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-respectarea-drepturilor', titlu: 'Când sunt respectate și când sunt încălcate drepturile copilului. Consiliul copiilor', icon: '🗳️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-respectarea-drepturilor'] };
export const CAPITOLE = ['Pornim', 'Respectate sau încălcate', 'Ce pot face', 'Consiliul copiilor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const DOUA = [
  et('r', 'RESPECTAT ✅', 160, 50, '#bbf7d0'), et('i', 'ÎNCĂLCAT ❌', 464, 50, '#fecaca'),
  ...coloanaCuv([['r1', 'merge la școală'], ['r2', 'e dus la medic'], ['r3', 'are timp de joacă'], ['r4', 'e ascultat']], 120, { m: 19, bg: '#dcfce7' }, 60, 160),
  ...coloanaCuv([['i1', 'e pus să muncească greu'], ['i2', 'e jignit sau lovit'], ['i3', 'e lăsat deoparte'], ['i4', 'nu e ascultat niciodată']], 120, { m: 19, bg: '#fee2e2' }, 60, 464),
];
const ADULTI = rand([['p', '👨‍👩‍👧', 'părinții'], ['inv', '👩‍🏫', 'învățătoarea'], ['cons', '🧑‍💼', 'consilierul școlii'], ['med', '🧑‍⚕️', 'medicul']], 150, { m: 70 });
const VOT = [
  ...rand([['c1', '👧', 'Ana'], ['c2', '🧒', 'Luca'], ['c3', '👧', 'Sara']], 110, { m: 70 }),
  ob('urna', '🗳️', 'vot secret', 312, 260, 80),
];
const REZULTAT = [
  et('t', 'Rezultatul: 24 de voturi', 312, 50, '#fde68a', 24),
  et('a', 'Ana: 11', 312, 130, '#bbf7d0', 26), et('l', 'Luca: 9', 312, 200, '#fffbea', 26), et('s', 'Sara: 4', 312, 270, '#fffbea', 26),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Ai învățat ce drepturi are fiecare copil. Azi vedem când sunt respectate și când sunt încălcate. Și cum își pot spune copiii părerea prin reprezentanți aleși.', s: { obiecte: [ob('v', '🗳️', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Un drept este respectat când copilul primește ce i se cuvine. Este încălcat când cineva i-l ia sau nu i-l dă.', s: { obiecte: [et('r', 'Respectat: copilul primește ce i se cuvine.', 312, 120, '#bbf7d0', 22), et('i', 'Încălcat: dreptul îi e luat sau nu i se dă.', 312, 220, '#fecaca', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar cum îmi dau seama dacă un drept e încălcat?' },

  // Respectate sau încălcate
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite câteva exemple. Respectat: copilul merge la școală, e dus la medic când e bolnav, are timp de joacă și e ascultat. Încălcat: e pus să muncească greu în loc să învețe, e jignit sau lovit, e lăsat deoparte pentru că e altfel, nu e ascultat niciodată.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Un copil nu e lăsat să meargă la școală, pentru că trebuie să muncească toată ziua. Ce drept îi este încălcat?', var: ['dreptul la educație', 'dreptul la nume', 'dreptul la cetățenie'], corect: 'dreptul la educație', bine: 'Corect. Și dreptul la protecție: niciun copil nu trebuie pus la munci grele.', rau: 'Copilul nu poate învăța, deci îi este încălcat dreptul la educație. Și dreptul la protecție.' } },
  { c: 'B', q: { text: 'Copiii din clasă sunt întrebați ce vor să facă la serbare. Dreptul la opinie este:', var: ['respectat', 'încălcat'], corect: 'respectat', bine: 'Corect! Copiii își spun părerea și sunt ascultați.', rau: 'Când copiii sunt întrebați și ascultați, dreptul la opinie este respectat.' } },

  // Ce pot face
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce faci dacă simți că un drept al tău sau al altui copil e încălcat? Spui unui adult de încredere: părinților, doamnei învățătoare, consilierului școlii sau medicului. Ei știu cum să ajute.', s: { obiecte: ADULTI } },
  { c: 'B', poza: 'arata', t: 'Dacă primul adult nu te ascultă, spui altuia. Și ține minte: copilul căruia îi e încălcat un drept nu e niciodată vinovat. Dacă e un pericol mare, adultul sună la unu-unu-doi.', s: { obiecte: [et('n', 'Nu e vina ta.', 312, 110, '#bbf7d0', 30), et('u', '⭐ Pericol: 112', 312, 220, '#fecaca', 28)] } },
  { c: 'B', q: { text: 'Un coleg îți spune că acasă e jignit mereu și îi e frică. Ce faci?', var: ['îl încurajez să spună unui adult de încredere', 'îi spun să tacă', 'râd de el'], corect: 'îl încurajez să spună unui adult de încredere', bine: 'Corect! Poți merge chiar tu cu el la doamna învățătoare sau la consilierul școlii.', rau: 'Tăcerea nu-l ajută. Îl încurajezi să spună unui adult de încredere, poate chiar mergi cu el.' } },

  // Consiliul copiilor
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, partea a doua. Ai dreptul să-ți spui părerea. Dar când într-o școală sunt sute de copii, cum îi asculți pe toți? Copiii aleg reprezentanți: colegi care vorbesc în numele lor.', s: { obiecte: [ob('m', '👥', 'mulți copii', 200, 150, 100), ob('r', '🙋', 'un reprezentant', 430, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Hai să alegem reprezentantul clasei. Trei colegi candidează: Ana, Luca și Sara. Fiecare își spune propunerile. Ana vrea un raft cu cărți în clasă. Luca vrea un turneu de șah. Sara vrea să plantăm flori în curte.', s: { obiecte: VOT } },
  { c: 'B', poza: 'arata', t: 'Votul este secret: fiecare scrie un nume pe un bilet, fără să-l vadă ceilalți, și îl pune în urnă. Așa fiecare votează după cum crede, fără să fie influențat.', s: { obiecte: cu(VOT, 'urna', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Numărăm voturile. Clasa are douăzeci și patru de elevi. Ana are unsprezece voturi, Luca nouă, iar Sara patru. Ana are cele mai multe voturi, deci ea este reprezentanta clasei.', s: { obiecte: cu(REZULTAT, 'a', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce este votul secret?', var: ['ca fiecare să voteze cum crede', 'ca să nu știe nimeni rezultatul', 'ca să câștige cel mai înalt'], corect: 'ca fiecare să voteze cum crede', bine: 'Corect! Nimeni nu te poate influența sau certa pentru votul tău.', rau: 'Rezultatul îl află toți. Votul e secret ca fiecare să voteze după cum crede.' } },
  { c: 'B', poza: 'arata', t: 'Reprezentantul clasei îi ascultă pe toți colegii, nu doar pe prieteni. Duce propunerile clasei mai departe, de pildă la consiliul elevilor din școală. În unele orașe există și un consiliu al copiilor, unde copiii aleși le spun adulților de la primărie ce cred despre parcuri, terenuri de joacă sau școli.', s: { obiecte: rand([['cl', '🏫', 'clasa'], ['sc', '🏢', 'consiliul elevilor'], ['or', '🏛️', 'consiliul copiilor']], 160, { m: 85 }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci și un copil poate schimba ceva în orașul lui, dacă e ascultat!' },
  { c: 'B', q: { text: 'Ce face un reprezentant bun al clasei?', var: ['îi ascultă pe toți colegii', 'ascultă doar de prietenii lui', 'hotărăște singur totul'], corect: 'îi ascultă pe toți colegii', bine: 'Bravo! El vorbește în numele întregii clase.', rau: 'Reprezentantul vorbește în numele tuturor, deci îi ascultă pe toți colegii.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Drepturi respectate. Consiliul copiilor', randuri: ['Respectat: copilul primește ce i se cuvine.', 'Încălcat? Spun unui adult de încredere. Nu e vina mea.', 'La pericol, un adult sună la 112.', 'Alegem reprezentanți prin vot secret.', 'Reprezentantul îi ascultă pe toți și duce propunerile mai departe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Când un drept e încălcat, spunem unui adult de încredere. Părerea o spunem și prin reprezentanți aleși.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un copil bolnav e dus la medic. Dreptul la sănătate este:', null, 'respectat', ['încălcat'], 'Copilul primește îngrijirea care i se cuvine.'),
    e('Un copil e lăsat deoparte pentru că vine din altă țară. Este:', null, 'un drept încălcat', ['un drept respectat', 'o regulă bună'], 'Toți copiii au aceleași drepturi, fără deosebire.'),
    e('Cui spui dacă un drept îți este încălcat?', null, 'unui adult de încredere', ['nimănui', 'unui necunoscut de pe internet'], 'Părinții, învățătoarea, consilierul școlii sau medicul te pot ajuta.'),
    e('Cum alegem reprezentantul clasei?', null, 'prin vot', ['după cine aleargă mai repede', 'după înălțime'], 'Fiecare votează, iar câștigă cel cu cele mai multe voturi.'),
    e('Cine câștigă alegerile?', null, 'cel cu cele mai multe voturi', ['cel care strigă mai tare', 'cel mai mare de vârstă'], 'Numărăm voturile și vedem cine are cele mai multe.'),
    e('Reprezentantul vorbește în numele:', null, 'întregii clase', ['doar al lui', 'doar al prietenilor'], 'Reprezentantul îi ascultă pe toți colegii.'),
  ];
}
