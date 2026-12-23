// Opțional „Viitorii olimpioni”, clasa a IV-a: înființarea Comitetului Olimpic Român (27 martie 1914, București,
// George A. Plagino și George Bibescu); raportul C.O.R. – C.I.O. (recunoașterea, Carta Olimpică, membrii români în
// C.I.O.); participarea României la Jocurile Olimpice (1900, 1924 și prima medalie, 1928 – iarna, 1952 – primul aur,
// 1968 – medalia de iarnă, 1984). Fără nume de sportivi. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-cor', titlu: 'Comitetul Olimpic Român și România la Jocuri', icon: '🇷🇴', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-comitetul-olimpic-roman'] };
export const CAPITOLE = ['Pornim', 'Înființarea', 'C.O.R. și C.I.O.', 'România la Jocuri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const INFIINTARE = [
  et('data', '📅 27 martie 1914, București', 312, 70, '#fde68a', 24),
  ob('p', '🎩', 'George A. Plagino', 170, 190, 80),
  ob('b', '🎩', 'George Bibescu', 450, 190, 80),
  et('cor', 'Comitetul Olimpic Român (C.O.R.)', 312, 320, '#bfdbfe', 22),
];
const LEGATURA = [
  et('cio', 'C.I.O.', 160, 120, '#fde68a', 30), et('s', '⇄', 312, 120, '#ffffff', 34), et('cor', 'C.O.R.', 464, 120, '#bfdbfe', 30),
  et('l1', 'C.I.O. recunoaște comitetul național', 312, 220, '#ffffff', 20),
  et('l2', 'C.O.R. respectă Carta Olimpică', 312, 280, '#ffffff', 20),
  et('l3', 'membri români în C.I.O.', 312, 340, '#ffffff', 20),
];
const AXA = [
  et('a1', '1900: primul sportiv român', 160, 60, '#ffffff', 19),
  et('a2', '1924: prima echipă, prima medalie', 464, 60, '#bbf7d0', 19),
  et('a3', '1928: prima dată la iarnă', 160, 145, '#bfdbfe', 19),
  et('a4', '1952: prima medalie de aur', 464, 145, '#fde68a', 19),
  et('a5', '1968: medalie la bob, iarna', 160, 230, '#bfdbfe', 19),
  et('a6', '1984: locul 2 în clasament', 464, 230, '#fde68a', 19),
  et('azi', 'azi: Comitetul Olimpic și Sportiv Român', 312, 330, '#fecaca', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi de când participă România la Jocurile Olimpice? Azi aflăm cum s-a înființat Comitetul Olimpic Român și cum au ajuns sportivii noștri la Jocuri.', s: { obiecte: [ob('ro', '🇷🇴', 'România', 200, 160, 110), ob('cercuri', '🏅', 'Jocurile Olimpice', 430, 160, 110)] } },

  // Înființarea
  { cap: 1, c: 'B', poza: 'arata', t: 'Comitetul Olimpic Român s-a înființat pe 27 martie 1914, la București. L-au întemeiat doi oameni care iubeau sportul și ideile lui Coubertin: George A. Plagino și prințul George Bibescu.', s: { obiecte: INFIINTARE } },
  { c: 'B', poza: 'arata', t: 'George A. Plagino a fost primul român membru al Comitetului Internațional Olimpic, încă din 1908. A rămas membru mai bine de patruzeci de ani și a dus ideile olimpice în țara noastră.', s: { obiecte: cu(INFIINTARE, 'p', { lumina: true }) } },
  { c: 'B', q: { text: 'Când s-a înființat Comitetul Olimpic Român?', var: ['în 1914', 'în 1896', 'în 1984'], corect: 'în 1914', bine: 'Corect! Pe 27 martie 1914, la București.', rau: 'În 1896 au fost primele Jocuri moderne. Comitetul Olimpic Român s-a înființat în 1914.' }, s: { obiecte: cu(INFIINTARE, 'data', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine au întemeiat Comitetul Olimpic Român?', var: ['George A. Plagino și George Bibescu', 'Pierre de Coubertin și Zeus', 'Heracle și Pelops'], corect: 'George A. Plagino și George Bibescu', bine: 'Bravo! Ei doi au adus mișcarea olimpică în România.', rau: 'Heracle și Pelops sunt eroi din legende. Comitetul l-au întemeiat George A. Plagino și George Bibescu.' } },

  // C.O.R. și C.I.O.
  { cap: 2, c: 'B', poza: 'arata', t: 'Care e legătura dintre Comitetul Olimpic Român și Comitetul Internațional Olimpic? C.I.O. recunoaște comitetul nostru național, iar comitetul nostru respectă Carta Olimpică. Doar un comitet recunoscut poate trimite sportivi la Jocuri.', s: { obiecte: LEGATURA } },
  { c: 'B', poza: 'arata', t: 'Comitetul Olimpic Român pregătește echipa țării, o trimite la Jocuri și răspândește valorile olimpice în România. Unii români au fost aleși membri ai C.I.O. și au lucrat la conducerea mișcării olimpice mondiale. Astăzi, comitetul nostru se numește Comitetul Olimpic și Sportiv Român.', s: { obiecte: cu(LEGATURA, ['l1', 'l2', 'l3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci fără comitetul nostru, sportivii români n-ar putea merge la Jocuri?' },
  { c: 'B', q: { text: 'De ce trebuie ca un comitet național să fie recunoscut de C.I.O.?', var: ['ca să poată trimite sportivi la Jocuri', 'ca să poată construi un templu', 'ca să aleagă mascota'], corect: 'ca să poată trimite sportivi la Jocuri', bine: 'Corect! Doar comitetele recunoscute trimit sportivi la Jocurile Olimpice.', rau: 'Recunoașterea nu are legătură cu temple sau mascote. Ea îi permite comitetului să trimită sportivi la Jocuri.' } },

  // România la Jocuri
  { cap: 3, c: 'B', poza: 'arata', t: 'Primul sportiv român a concurat la Jocurile din 1900, de la Paris. Prima echipă oficială a României a mers tot la Paris, în 1924. Atunci a venit și prima medalie olimpică a țării: bronz, la rugby.', s: { obiecte: cu(AXA, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', q: { text: 'La ce sport a câștigat România prima medalie olimpică, în 1924?', var: ['la rugby', 'la schi', 'la înot'], corect: 'la rugby', bine: 'Bravo! Bronz la rugby, la Paris, în 1924.', rau: 'Prima medalie olimpică a României a fost bronzul la rugby, la Paris, în 1924.' }, s: { obiecte: cu(AXA, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În 1928, România a fost pentru prima dată la Jocurile de iarnă. În 1952 a venit prima medalie de aur, la tir. Iar în 1968, la Jocurile de iarnă, România a luat prima ei medalie la Jocurile de iarnă: bronz, la bob.', s: { obiecte: cu(AXA, ['a3', 'a4', 'a5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În 1984, la Los Angeles, multe țări au refuzat să participe. România a mers totuși și a avut cel mai bun rezultat din istoria ei: locul al doilea în clasamentul pe medalii, cu douăzeci de medalii de aur.', s: { obiecte: cu(AXA, 'a6', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce an a câștigat România prima medalie de aur olimpică?', var: ['1952', '1924', '1900'], corect: '1952', bine: 'Corect! În 1952, la tir.', rau: 'În 1924 a venit prima medalie, de bronz. Prima medalie de aur a venit în 1952, la tir.' } },
  { c: 'B', poza: 'arata', t: 'De atunci, sportivii români au participat la aproape toate edițiile, de vară și de iarnă, și au câștigat sute de medalii. Data viitoare vedem la ce sporturi s-au remarcat cel mai mult.', s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Cum se numește astăzi comitetul olimpic al României?', var: ['Comitetul Olimpic și Sportiv Român', 'Comitetul Internațional Olimpic', 'Academia Olimpică Internațională'], corect: 'Comitetul Olimpic și Sportiv Român', bine: 'Bravo! Pe scurt, C.O.S.R.', rau: 'C.I.O. și Academia sunt internaționale. Comitetul nostru se numește Comitetul Olimpic și Sportiv Român.' }, s: { obiecte: cu(AXA, 'azi', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte drumul României spre Jocurile Olimpice.', s: { obiecte: [], card: { titlu: '⭐ România la Jocurile Olimpice', randuri: ['Comitetul Olimpic Român: 27 martie 1914, București', 'Întemeietori: George A. Plagino și George Bibescu', 'C.I.O. recunoaște comitetul, comitetul respectă Carta', '1924: prima echipă și prima medalie, bronz la rugby', '1952: primul aur; 1984: locul al doilea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Comitetul Olimpic Român s-a înființat pe 27 martie 1914 (George A. Plagino și George Bibescu). Prima medalie: 1924, bronz la rugby. Primul aur: 1952, la tir.' });
  return [
    e('Comitetul Olimpic Român s-a înființat în orașul...', 'București', ['Cluj', 'Paris']),
    e('Primul român membru al C.I.O. a fost...', 'George A. Plagino', ['Pierre de Coubertin', 'Heracle']),
    e('Prima medalie olimpică a României a fost de...', 'bronz', ['aur', 'argint']),
    e('Prima medalie de iarnă a României a fost la...', 'bob', ['patinaj', 'hochei']),
    e('În 1984, România a fost pe locul ... în clasamentul pe medalii.', 'al doilea', ['al zecelea', 'ultimul']),
    e('Comitetul național respectă...', 'Carta Olimpică', ['regulile unui singur club', 'doar legile Greciei']),
  ];
}
