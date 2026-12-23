// Opțional „Viitorii olimpioni”, clasa a IV-a: palmaresul României la Jocurile Olimpice (peste 300 de medalii) și
// sporturile la care s-a remarcat (gimnastica, canotajul, caiac-canoe, atletismul, luptele, scrima, boxul, tirul...);
// campionii români cu cele mai multe medalii și participări, prezentați fără nume (numele le caută clasa, cu
// profesorul, din surse oficiale); drumul spre podium. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-campionii-romaniei', titlu: 'Palmaresul României și campionii olimpici', icon: '🏆', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-campionii-romaniei'] };
export const CAPITOLE = ['Pornim', 'Palmaresul', 'Sporturile noastre', 'Campionii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PALMARES = [
  et('def', 'palmares = lista rezultatelor și a medaliilor', 312, 70, '#fde68a', 21),
  ob('aur', '🥇', 'aur', 170, 180, 70), ob('arg', '🥈', 'argint', 312, 180, 70), ob('bro', '🥉', 'bronz', 454, 180, 70),
  et('tot', 'România: peste 300 de medalii olimpice', 312, 310, '#bbf7d0', 22),
];
const SPORTURI = [
  ...rand([['g', '🤸', 'gimnastică'], ['c', '🚣', 'canotaj'], ['k', '🛶', 'caiac-canoe'], ['a', '🏃', 'atletism']], 110, { m: 64 }),
  ...rand([['l', '🤼', 'lupte'], ['s', '🤺', 'scrimă'], ['b', '🥊', 'box'], ['t', '🎯', 'tir']], 270, { m: 64 }),
];
const RECORDURI = [
  et('r1', '🤸 prima notă 10 la gimnastică: Montreal, 1976', 312, 70, '#fde68a', 20),
  et('r2', '🤸 o gimnastă cu 9 medalii olimpice', 312, 150, '#bfdbfe', 20),
  et('r3', '🚣 o canotoare cu 8 medalii, la 6 ediții', 312, 230, '#bfdbfe', 20),
  et('r4', '🔎 numele lor le căutăm cu profesorul', 312, 320, '#bbf7d0', 20),
];
const DRUM = [
  ob('d1', '🧒', 'cercul sportiv', 90, 170, 60), et('s1', '➡️', 170, 170, '#ffffff', 24),
  ob('d2', '🏋️', 'antrenament zilnic', 260, 170, 60), et('s2', '➡️', 345, 170, '#ffffff', 24),
  ob('d3', '🏁', 'concursuri', 430, 170, 60), et('s3', '➡️', 500, 170, '#ffffff', 24),
  ob('d4', '🏅', 'Jocurile', 565, 170, 60),
  et('cu', 'antrenor · familie · școală · odihnă · fair-play', 312, 310, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Data trecută am aflat cum a ajuns România la Jocurile Olimpice. Azi vedem câte medalii am câștigat, la ce sporturi și ce putem învăța de la campionii noștri.', s: { obiecte: [ob('ro', '🇷🇴', 'România', 200, 160, 110), ob('cupa', '🏆', 'campionii', 430, 160, 110)] } },

  // Palmaresul
  { cap: 1, c: 'B', poza: 'arata', t: 'Palmaresul este lista rezultatelor și a medaliilor câștigate. Palmaresul României la Jocurile Olimpice are peste trei sute de medalii de aur, argint și bronz. E un palmares de care suntem mândri.', s: { obiecte: PALMARES } },
  { c: 'B', q: { text: 'Ce este un palmares?', var: ['lista rezultatelor și a medaliilor', 'un fel de antrenament', 'un stadion mare'], corect: 'lista rezultatelor și a medaliilor', bine: 'Corect! Palmaresul arată tot ce a câștigat cineva.', rau: 'Palmaresul nu e un loc sau un antrenament. Este lista rezultatelor și a medaliilor.' }, s: { obiecte: cu(PALMARES, 'def', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cele mai multe medalii le-am câștigat la Jocurile de vară. Îți amintești cel mai bun an? În 1984, la Los Angeles, România a fost pe locul al doilea în lume, după numărul de medalii de aur.', s: { obiecte: [et('an', '1984, Los Angeles', 312, 120, '#fde68a', 28), et('loc', 'locul 2 în clasamentul pe medalii', 312, 230, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Câte medalii olimpice are România în palmares?', var: ['peste 300', 'doar 3', 'aproape 10'], corect: 'peste 300', bine: 'Bravo! Peste trei sute de medalii olimpice.', rau: 'România are un palmares bogat: peste trei sute de medalii olimpice.' } },

  // Sporturile noastre
  { cap: 2, c: 'B', poza: 'arata', t: 'Sportul care ne-a adus cele mai multe medalii este gimnastica. Ne-am remarcat mult și la canotaj, adică vâslit pe apă, și la caiac-canoe. Avem medalii și la atletism, lupte, scrimă, box, tir, înot și haltere.', s: { obiecte: SPORTURI } },
  { c: 'B', q: { text: 'Care sport i-a adus României cele mai multe medalii olimpice?', var: ['gimnastica', 'hocheiul pe gheață', 'baschetul'], corect: 'gimnastica', bine: 'Corect! Gimnastica e sportul cu cele mai multe medalii pentru România.', rau: 'Cele mai multe medalii olimpice ale României vin de la gimnastică.' }, s: { obiecte: cu(SPORTURI, 'g', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Canotaj și caiac-canoe... amândouă sunt pe apă?' },
  { c: 'B', poza: 'arata', t: 'Da! La canotaj, sportivii stau cu spatele spre direcția de mers și trag de rame lungi, prinse de barcă. La caiac-canoe privesc înainte și folosesc o pagaie, pe care o țin în mâini. Și la amândouă, echipajul trebuie să tragă în același ritm.', s: { obiecte: cu(SPORTURI, ['c', 'k'], { lumina: true }) } },
  { c: 'B', q: { text: 'La ce sport sportivii stau cu spatele spre direcția de mers?', var: ['la canotaj', 'la caiac-canoe', 'la scrimă'], corect: 'la canotaj', bine: 'Bravo! Canotorii trag de rame cu spatele spre sosire.', rau: 'La caiac-canoe se privește înainte. La canotaj, sportivii stau cu spatele spre direcția de mers.' } },

  // Campionii
  { cap: 3, c: 'B', poza: 'arata', t: 'Avem campioni celebri în toată lumea. La Jocurile din 1976, de la Montreal, o gimnastă română de doar 14 ani a primit prima notă 10 din istoria gimnasticii la Jocurile Olimpice. În total, ea a câștigat 9 medalii olimpice.', s: { obiecte: cu(RECORDURI, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O canotoare română a câștigat 8 medalii olimpice, dintre care 5 de aur. Ea a participat la 6 ediții ale Jocurilor, timp de 20 de ani. Gândește-te: 20 de ani de antrenament aproape în fiecare zi!', s: { obiecte: cu(RECORDURI, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce s-a întâmplat la gimnastică în 1976, la Montreal?', var: ['o gimnastă română a primit prima notă 10', 'România a câștigat la hochei', 's-au anulat Jocurile'], corect: 'o gimnastă română a primit prima notă 10', bine: 'Corect! Prima notă 10 din istoria gimnasticii olimpice.', rau: 'La Montreal, în 1976, o gimnastă română de 14 ani a primit prima notă 10 din istoria gimnasticii olimpice.' } },
  { c: 'B', poza: 'arata', t: 'Activitate de proiect: împreună cu profesorul, căutați pe site-ul Comitetului Olimpic și Sportiv Român, în cărți sau la muzeul sportului numele și poveștile acestor campioni. Faceți apoi în clasă o „Galerie a campionilor”, cu un afiș pentru fiecare.', s: { obiecte: cu(RECORDURI, 'r4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum au ajuns ei campioni? Au început copii, la un cerc sau la un club. S-au antrenat aproape zilnic, au ascultat de antrenor, au învățat și la școală, s-au odihnit și au mâncat sănătos. Au pierdut uneori, dar n-au renunțat. Și au jucat cinstit.', s: { obiecte: DRUM } },
  { c: 'C', poza: 'bucuros', t: 'Deci și campionii au fost cândva începători, ca mine!' },
  { c: 'B', q: { text: 'Ce au în comun campionii olimpici?', var: ['antrenament zilnic, răbdare și fair-play', 'doar noroc', 'au început direct la Jocuri'], corect: 'antrenament zilnic, răbdare și fair-play', bine: 'Bravo! Drumul spre podium e lung și se face pas cu pas.', rau: 'Nimeni nu ajunge campion din noroc sau peste noapte. E nevoie de antrenament zilnic, răbdare și fair-play.' }, s: { obiecte: DRUM } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte palmaresul României.', s: { obiecte: [], card: { titlu: '⭐ Palmaresul României', randuri: ['Palmares: lista rezultatelor și a medaliilor', 'România: peste 300 de medalii olimpice', 'Cele mai multe: la gimnastică', 'Ne-am remarcat și la canotaj, caiac-canoe, atletism, lupte', 'Campionii au muncit ani la rând și au jucat cinstit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'România are peste 300 de medalii olimpice. Cele mai multe sunt la gimnastică; ne-am remarcat și la canotaj, caiac-canoe, atletism, lupte, scrimă, box, tir.' });
  return [
    e('Cea mai bună clasare a României: locul 2, în anul...', '1984', ['1924', '1896']),
    e('La canotaj, sportivii folosesc...', 'rame prinse de barcă', ['o pagaie ținută în mâini', 'o pânză']),
    e('Prima notă 10 la gimnastica olimpică a fost primită la...', 'Montreal, în 1976', ['Atena, în 1896', 'Paris, în 2024']),
    e('Care este un sport la care România s-a remarcat?', 'caiac-canoe', ['cricket', 'polo pe cai']),
    e('O canotoare română a participat la ... ediții ale Jocurilor.', '6', ['2', '12']),
    e('Pentru a ajunge campion ai nevoie de...', 'antrenament și răbdare', ['doar noroc', 'un costum scump']),
  ];
}
