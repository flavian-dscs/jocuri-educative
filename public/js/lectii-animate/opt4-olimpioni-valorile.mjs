// Opțional „Viitorii olimpioni”, clasa a IV-a: valorile olimpismului – fair-play, prietenie, excelență motrică, curaj,
// egalitate și incluziune; valori morale în relațiile cu coechipierii și atitudinea de fair-play față de adversari,
// prin situații din jocurile clasei. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-valorile', titlu: 'Valorile olimpismului', icon: '🤝', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-valorile-olimpismului'] };
export const CAPITOLE = ['Pornim', 'Fair-play și prietenie', 'Excelență și curaj', 'Egalitate și incluziune', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const VALORI = rand([['fp', '🤝', 'fair-play'], ['pr', '💛', 'prietenie'], ['ex', '🌟', 'excelență'], ['cu', '🦁', 'curaj'], ['eg', '⚖️', 'egalitate']], 170, { m: 70 });
const FAIRPLAY = [
  et('f1', '📏 respect regulile', 312, 60, '#bbf7d0', 22),
  et('f2', '🧑‍⚖️ accept decizia arbitrului', 312, 125, '#bbf7d0', 22),
  et('f3', '✋ recunosc când am greșit', 312, 190, '#bbf7d0', 22),
  et('f4', '🤲 ajut adversarul căzut', 312, 255, '#bbf7d0', 22),
  et('f5', '🤝 la final, dau mâna și felicit', 312, 320, '#bbf7d0', 22),
];
const COECHIPIERI = [ob('inc', '📣', 'încurajez', 120, 160, 80), ob('pas', '⚽', 'pasez și colegilor', 312, 160, 80), ob('liniste', '🙂', 'nu cert pentru o greșeală', 504, 160, 80)];
const EXCELENTA = [
  et('e1', 'ieri: 8 pase prinse', 160, 110, '#ffffff', 22), et('sag', '➡️', 312, 110, '#ffffff', 26), et('e2', 'azi: 11 pase prinse', 464, 110, '#bbf7d0', 22),
  et('e3', 'mă întrec cu mine însumi', 312, 250, '#fde68a', 24),
];
const CURAJ = [ob('c1', '🆕', 'încerc ceva nou', 120, 160, 80), ob('c2', '🔁', 'nu renunț', 312, 160, 80), ob('c3', '🗣️', 'spun adevărul', 504, 160, 80)];
const INCLUZIUNE = [
  ob('toti', '🧒👧🧑‍🦽👦', 'toți în joc', 312, 120, 70),
  et('i1', 'aceleași reguli pentru toți', 160, 260, '#bfdbfe', 21), et('i2', 'nimeni lăsat pe dinafară', 464, 260, '#bbf7d0', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un campion olimpic adevărat nu are doar mușchi puternici, ci și valori. Azi vorbim despre cinci valori ale olimpismului: fair-play, prietenie, excelență, curaj, egalitate și incluziune.', s: { obiecte: VALORI } },

  // Fair-play și prietenie
  { cap: 1, c: 'B', poza: 'arata', t: 'Fair-play înseamnă joc cinstit. Respect regulile, accept decizia arbitrului, chiar dacă nu-mi convine, recunosc când am greșit și nu caut să câștig prin șmecherii.', s: { obiecte: cu(FAIRPLAY, ['f1', 'f2', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fair-play-ul se vede și față de adversar. Dacă un adversar cade, mă opresc și îl ajut să se ridice. La final, dau mâna cu toți și îi felicit, fie că am câștigat, fie că am pierdut. Nu râd de cel care a pierdut.', s: { obiecte: cu(FAIRPLAY, ['f4', 'f5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mingea a ieșit din teren atinsă de tine, dar arbitrul n-a văzut. Ce faci?', var: ['spun că am atins-o eu ultimul', 'tac, ca să câștige echipa mea', 'mă cert cu adversarii'], corect: 'spun că am atins-o eu ultimul', bine: 'Bravo! Asta e fair-play: adevărul e mai important decât punctul.', rau: 'Să taci ca să câștigi nu e cinstit. Fair-play înseamnă să spui adevărul, chiar dacă pierzi un punct.' } },
  { c: 'B', poza: 'arata', t: 'Prietenia: sportul apropie oamenii. La Jocurile Olimpice, sportivi din peste două sute de țări locuiesc împreună în Satul Olimpic. Pe teren sunt adversari, dar după meci pot fi prieteni.', s: { obiecte: [ob('sat', '🏘️', 'Satul Olimpic', 200, 160, 100), ob('lume', '🌍', 'peste 200 de țări', 430, 160, 100)] } },
  { c: 'B', poza: 'arata', t: 'Și cu coechipierii suntem prieteni: ne încurajăm, pasăm mingea tuturor, nu doar celor mai buni, și nu certăm pe nimeni pentru o greșeală. Echipa câștigă împreună și pierde împreună.', s: { obiecte: COECHIPIERI } },
  { c: 'B', q: { text: 'Un coechipier a scăpat mingea și echipa a pierdut un punct. Ce îi spui?', var: ['„Nu-i nimic, data viitoare iese!”', '„Din cauza ta pierdem!”', 'nu-i mai pasez mingea'], corect: '„Nu-i nimic, data viitoare iese!”', bine: 'Corect! O vorbă bună îl ajută să joace mai bine.', rau: 'Cearta îl întristează și îl face să greșească iar. O încurajare îl ajută.' } },

  // Excelență și curaj
  { cap: 2, c: 'B', poza: 'arata', t: 'Excelența motrică înseamnă să dai tot ce ai mai bun în mișcare. Nu trebuie să fii primul. Te întreci cu tine însuți: azi ești puțin mai bun decât ieri, prin antrenament și răbdare.', s: { obiecte: EXCELENTA } },
  { c: 'B', q: { text: 'Ieri ai sărit coarda de 20 de ori, azi de 26 de ori. Ce înseamnă asta?', var: ['am progresat față de mine', 'nu contează, n-am fost primul', 'am trișat'], corect: 'am progresat față de mine', bine: 'Bravo! Asta e excelența: să fii mai bun decât ieri.', rau: 'Excelența nu înseamnă doar să fii primul. Ai progresat față de tine însuți, și asta contează.' } },
  { c: 'B', poza: 'arata', t: 'Curajul înseamnă să încerci ceva nou, deși ți-e puțin teamă, să nu renunți când e greu și să spui adevărul. Curaj înseamnă și să accepți înfrângerea și să mergi mai departe.', s: { obiecte: CURAJ } },
  { c: 'C', poza: 'gandeste', t: 'Deci și eu sunt curajos când încerc prima oară un exercițiu greu?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Curajul nu înseamnă să nu-ți fie frică. Înseamnă să încerci, cu grijă și cu profesorul alături. Dar curaj nu înseamnă să faci lucruri periculoase: dacă ne putem lovi, ne oprim și anunțăm profesorul.', s: { obiecte: cu(CURAJ, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea arată curaj?', var: ['încerc un exercițiu nou, cu profesorul alături', 'sar de pe dulap ca să mă laud', 'renunț la prima greșeală'], corect: 'încerc un exercițiu nou, cu profesorul alături', bine: 'Corect! Curajul adevărat e și prudent.', rau: 'Să faci lucruri periculoase nu e curaj, iar să renunți nici atât. Curajul e să încerci, în siguranță.' } },

  // Egalitate și incluziune
  { cap: 3, c: 'B', poza: 'arata', t: 'Egalitatea înseamnă aceleași reguli și aceleași șanse pentru toți: fete și băieți, din orice țară, cu orice înfățișare. Incluziunea înseamnă că nimeni nu e lăsat pe dinafară: fiecare are un loc în joc.', s: { obiecte: INCLUZIUNE } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg aleargă mai încet sau folosește un scaun rulant, găsim împreună cu profesorul o variantă a jocului în care toți pot juca. Iar când facem echipele, nu-l lăsăm pe nimeni ultimul ales cu tristețe.', s: { obiecte: cu(INCLUZIUNE, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg nou stă singur pe margine la ora de joc. Ce faci?', var: ['îl chem în echipa noastră', 'îl las, nu-l cunosc', 'râd de el'], corect: 'îl chem în echipa noastră', bine: 'Bravo! Asta e incluziune: toți au un loc în joc.', rau: 'Nimeni nu trebuie lăsat pe dinafară. Îl chemăm să joace cu noi.' } },
  { c: 'B', q: { text: 'Ce înseamnă egalitatea în sport?', var: ['aceleași reguli și șanse pentru toți', 'cei mai buni au reguli mai ușoare', 'doar băieții joacă'], corect: 'aceleași reguli și șanse pentru toți', bine: 'Corect! Regulile sunt aceleași pentru fiecare jucător.', rau: 'În sport, regulile sunt aceleași pentru toți: fete și băieți, buni sau începători.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte valorile olimpismului.', s: { obiecte: [], card: { titlu: '⭐ Valorile olimpismului', randuri: ['Fair-play: joc cinstit, respect pentru adversar', 'Prietenie: ne încurajăm și jucăm împreună', 'Excelență: azi mai bun decât ieri', 'Curaj: încerc, nu renunț, spun adevărul', 'Egalitate și incluziune: toți au loc în joc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Valorile olimpismului: fair-play, prietenie, excelență, curaj, egalitate și incluziune. Jucăm cinstit, ne încurajăm și nu lăsăm pe nimeni pe dinafară.' });
  return [
    e('Fair-play înseamnă...', 'joc cinstit', ['joc cât mai dur', 'joc doar cu prietenii']),
    e('La finalul meciului, dăm mâna cu...', 'toți jucătorii', ['doar cu coechipierii', 'nimeni']),
    e('Excelența motrică înseamnă să...', 'dai tot ce ai mai bun', ['câștigi mereu', 'nu te antrenezi']),
    e('Arbitrul a decis împotriva echipei tale. Ce faci?', 'accept decizia', ['țip la arbitru', 'plec de pe teren']),
    e('Incluziunea înseamnă că...', 'nimeni nu e lăsat pe dinafară', ['joacă doar cei rapizi', 'fiecare joacă singur']),
    e('Un adversar a căzut. Ce faci?', 'îl ajut să se ridice', ['râd de el', 'continui ca și cum nimic']),
  ];
}
