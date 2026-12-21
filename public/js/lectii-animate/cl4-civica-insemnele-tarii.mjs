// Educație civică, clasa a IV-a: Însemnele țării – drapelul (tricolorul: albastru, galben, roșu, în benzi verticale,
// albastrul lângă lance), imnul („Deșteaptă-te, române!”, versurile de Andrei Mureșanu, muzica de Anton Pann; cum ne
// purtăm când se cântă), stema (acvila de aur cu crucea în cioc, cu sabia și sceptrul, cu scutul provinciilor istorice)
// și Ziua Națională (1 Decembrie, Marea Unire de la Alba Iulia, 1918). Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-insemnele-tarii', titlu: 'Însemnele țării: drapelul, imnul, stema, ziua națională', icon: '🇷🇴', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-insemnele-tarii'] };
export const CAPITOLE = ['Pornim', 'Drapelul', 'Imnul', 'Stema și Ziua Națională', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// drapelul României pe lance: albastru lângă lance, apoi galben, apoi roșu (benzi verticale egale)
const DRAPEL = svg('<rect x="3" y="6" width="6" height="94" fill="#8b5a2b"/><polygon points="6,0 1,9 11,9" fill="#d4a017"/><rect x="9" y="10" width="42" height="60" fill="#002b7f"/><rect x="51" y="10" width="42" height="60" fill="#fcd116"/><rect x="93" y="10" width="42" height="60" fill="#ce1126"/>', 136, 100);
const drapel = (x = 312, y = 140, m = 200) => ({ k: 'drapel', img: DRAPEL, x, y, m, h: Math.round(m * 100 / 136) });

const PATRU = [ob('i1', '🏳️', 'drapelul', 110, 140, 80), ob('i2', '🎵', 'imnul', 250, 140, 80), ob('i3', '🦅', 'stema', 390, 140, 80), ob('i4', '📅', 'Ziua Națională', 530, 140, 80),
  et('i5', 'Însemnele naționale ale României', 312, 280, '#fde68a', 22)];
const CULORI = [drapel(200, 150, 210), et('c1', 'albastru – lângă lance', 470, 90, '#bfdbfe', 19), et('c2', 'galben – la mijloc', 470, 150, '#fde68a', 19), et('c3', 'roșu – la margine', 470, 210, '#fecaca', 19),
  et('c4', 'trei benzi verticale, egale', 312, 315, '#e5e7eb', 20)];
const IMN = [ob('im', '🎵', '', 312, 80, 90), et('im1', '„Deșteaptă-te, române!”', 312, 175, '#fde68a', 26),
  et('im2', 'versurile: Andrei Mureșanu', 312, 245, '#ffffff', 20), et('im3', 'muzica: Anton Pann', 312, 300, '#ffffff', 20)];
const PURTARE = [ob('pu1', '🧍', 'stau drepți', 130, 140, 90), ob('pu2', '🤫', 'în liniște', 312, 140, 90), ob('pu3', '🧢', 'scot șapca', 494, 140, 90)];
const STEMA = [ob('st', '🦅', 'acvila de aur', 160, 150, 130),
  et('st1', 'crucea în cioc', 440, 80, '#fde68a', 19), et('st2', 'sabia și sceptrul în gheare', 440, 140, '#fde68a', 19), et('st3', 'pe piept, un scut', 440, 200, '#fde68a', 19), et('st4', 'cu semnele provinciilor', 440, 260, '#fde68a', 19)];
const ZIUA = [ob('z1', '🏰', 'Alba Iulia', 170, 140, 100), drapel(450, 140, 150), et('z2', '1 Decembrie 1918: Marea Unire', 312, 290, '#bbf7d0', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Fiecare țară are niște semne care o reprezintă, numite însemne naționale. Azi le cunoaștem pe ale României.', s: { obiecte: [drapel(312, 160, 220)] } },
  { c: 'B', poza: 'arata', t: 'Însemnele țării noastre sunt patru: drapelul, imnul, stema și Ziua Națională. Ele ne amintesc că facem parte din aceeași țară.', s: { obiecte: PATRU } },
  { c: 'C', poza: 'gandeste', t: 'Drapelul îl știu, e tricolorul! Dar stema ce e?' },

  // Drapelul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ajungem și la stemă. Întâi, drapelul. I se spune tricolor, pentru că are trei culori: albastru, galben și roșu. Sunt trei benzi verticale, egale între ele.', s: { obiecte: CULORI } },
  { c: 'B', poza: 'arata', t: 'Ordinea contează. Albastrul stă lângă lance, adică lângă bățul drapelului. La mijloc este galbenul, iar la margine, roșul.', s: { obiecte: cu(CULORI, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce culoare stă lângă lancea drapelului?', var: ['albastru', 'galben', 'roșu'], corect: 'albastru', bine: 'Corect! Albastru lângă lance, galben la mijloc, roșu la margine.', rau: 'Galbenul stă la mijloc, iar roșul la margine. Lângă lance stă albastrul.' }, s: { obiecte: [drapel(312, 150, 220)] } },
  { c: 'B', poza: 'arata', t: 'Drapelul flutură pe școli, pe primării și pe alte clădiri importante. Îl păstrăm curat și întreg și nu-l aruncăm pe jos, pentru că el reprezintă țara întreagă.' },

  // Imnul
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea însemn este imnul național, cântecul țării. Imnul României se numește Deșteaptă-te, române! Versurile sunt scrise de Andrei Mureșanu, iar muzica este de Anton Pann.', s: { obiecte: IMN } },
  { c: 'B', q: { text: 'Cum se numește imnul național al României?', var: ['Deșteaptă-te, române!', 'Hora Unirii', 'Oda bucuriei'], corect: 'Deșteaptă-te, române!', bine: 'Bravo! Este imnul țării noastre.', rau: 'Hora Unirii este un cântec frumos, dar nu e imnul. Imnul României este Deșteaptă-te, române!' }, s: { obiecte: IMN } },
  { c: 'B', poza: 'arata', t: 'Când se cântă imnul, ne ridicăm în picioare și stăm drepți. Nu vorbim, nu râdem și nu mâncăm. Cine poartă șapcă sau pălărie o scoate. Așa arătăm respect pentru țară.', s: { obiecte: PURTARE } },
  { c: 'B', q: { text: 'La serbare se cântă imnul. Ce faci?', var: ['mă ridic și stau drepți', 'vorbesc cu colegul', 'rămân pe scaun și mănânc'], corect: 'mă ridic și stau drepți', bine: 'Foarte bine! Stai drepți și în liniște, din respect pentru țară.', rau: 'În timpul imnului nu vorbim și nu mâncăm. Ne ridicăm și stăm drepți, în liniște.' }, s: { obiecte: PURTARE } },

  // Stema și Ziua Națională
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, stema. Stema României este o acvilă de aur cu o cruce în cioc. În gheare ține o sabie și un sceptru. Pe pieptul ei are un scut cu semnele provinciilor istorice, de exemplu capul de bour al Moldovei.', s: { obiecte: STEMA } },
  { c: 'C', poza: 'bucuros', t: 'Am văzut-o pe monede și pe clădirea primăriei!' },
  { c: 'B', poza: 'arata', t: 'Exact. Stema apare pe monede, pe pașapoarte, pe documentele oficiale și pe clădirile instituțiilor. Al patrulea însemn este Ziua Națională, pe întâi decembrie. Atunci sărbătorim Marea Unire de la Alba Iulia, din o mie nouă sute optsprezece.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 1 Decembrie?', rostit: 'Ce sărbătorim pe întâi decembrie?', var: ['Ziua Națională a României', 'Ziua Copilului', 'Ziua Europei'], corect: 'Ziua Națională a României', bine: 'Corect! Pe întâi decembrie ne amintim de Marea Unire.', rau: 'Ziua Copilului este pe întâi iunie, iar Ziua Europei, pe nouă mai. Pe întâi decembrie este Ziua Națională a României.' }, s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce animal apare pe stema României?', var: ['acvila', 'leul', 'ursul'], corect: 'acvila', bine: 'Bravo! O acvilă de aur, cu crucea în cioc.', rau: 'Pe stema României este o acvilă de aur, cu o cruce în cioc, cu sabia și sceptrul în gheare.' }, s: { obiecte: STEMA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte însemnele țării noastre.', s: { obiecte: [], card: { titlu: '⭐ Însemnele României', randuri: ['Drapelul: albastru, galben, roșu, în benzi verticale; albastrul lângă lance.', 'Imnul: Deșteaptă-te, române! (Andrei Mureșanu, Anton Pann).', 'Stema: acvila de aur cu crucea în cioc, cu sabia și sceptrul.', 'Ziua Națională: 1 decembrie, Marea Unire.', 'La imn stăm drepți și în liniște.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Însemnele României: drapelul, imnul, stema și Ziua Națională.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care sunt culorile drapelului României?', null, 'albastru, galben, roșu', ['roșu, alb, verde', 'albastru, alb, roșu'], 'Tricolorul: albastru, galben, roșu.'),
    e('Cum sunt așezate benzile drapelului?', null, 'vertical', ['orizontal', 'în cerc'], 'Benzile drapelului României sunt verticale.'),
    e('Cine a scris versurile imnului național?', null, 'Andrei Mureșanu', ['Anton Pann', 'Ion Creangă'], 'Versurile sunt de Andrei Mureșanu, muzica de Anton Pann.'),
    e('Ce sărbătorim pe 1 Decembrie?', 'Ce sărbătorim pe întâi decembrie?', 'Ziua Națională', ['Ziua Copilului', 'Ziua Europei'], 'Pe întâi decembrie sărbătorim Marea Unire, Ziua Națională a României.'),
    e('Ce ține în cioc acvila de pe stemă?', null, 'o cruce', ['o floare', 'o cheie'], 'Acvila de aur are o cruce în cioc și ține în gheare sabia și sceptrul.'),
    e('Cum stăm când se cântă imnul?', null, 'drepți, în liniște', ['așezați, vorbind', 'alergând'], 'Imnul îl ascultăm în picioare, în liniște.'),
  ];
}
