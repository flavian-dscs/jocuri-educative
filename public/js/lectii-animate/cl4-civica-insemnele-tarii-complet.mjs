// Educație civică, clasa a IV-a (varianta Completă): Însemnele țării, pe larg. Ce este un însemn național; drapelul
// (tricolorul: albastru, galben, roșu, în benzi verticale egale, albastrul lângă lance; unde se arborează; Ziua Drapelului,
// 26 iunie); imnul („Deșteaptă-te, române!”, versurile de Andrei Mureșanu, muzica de Anton Pann; Ziua Imnului, 29 iulie;
// cum ne purtăm); stema (acvila de aur cu crucea în cioc, sabia și sceptrul; scutul cu semnele provinciilor istorice; unde o
// vedem); Ziua Națională (1 Decembrie, Marea Unire de la Alba Iulia, 1918); exersăm: alegem drapelul corect dintre trei;
// capcane: benzile nu sunt orizontale, roșul nu stă lângă lance, stema nu e drapelul, 1 Decembrie nu e 1 Iunie; aplicăm:
// pregătim serbarea de 1 Decembrie. Întâmplare originală: „Drapelul desenat de Tudor”, de Bali.
// Varianta De bază: cl4-civica-insemnele-tarii. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-insemnele-tarii-complet', baza: 'cl4-civica-insemnele-tarii', titlu: 'Însemnele țării: drapelul, imnul, stema, ziua națională', icon: '🇷🇴', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-insemnele-tarii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LANCE = '<rect x="3" y="6" width="6" height="94" fill="#8b5a2b"/><polygon points="6,0 1,9 11,9" fill="#d4a017"/>';
const ALBASTRU = '#002b7f', GALBEN = '#fcd116', ROSU = '#ce1126';
const vertical = (a, b, c) => svg(`${LANCE}<rect x="9" y="10" width="42" height="60" fill="${a}"/><rect x="51" y="10" width="42" height="60" fill="${b}"/><rect x="93" y="10" width="42" height="60" fill="${c}"/>`, 136, 100);
const orizontal = svg(`${LANCE}<rect x="9" y="10" width="126" height="20" fill="${ALBASTRU}"/><rect x="9" y="30" width="126" height="20" fill="${GALBEN}"/><rect x="9" y="50" width="126" height="20" fill="${ROSU}"/>`, 136, 100);
const DRAPEL = vertical(ALBASTRU, GALBEN, ROSU);
const drapel = (k, img, x, y, m, l) => ({ k, img, x, y, m, h: Math.round(m * 100 / 136), ...(l ? { l } : {}) });

const DESEN = [drapel('d1', vertical(ROSU, GALBEN, ALBASTRU), 200, 150, 200, 'desenul lui Tudor'), ob('d2', '🤔', '', 460, 150, 100)];
const PATRU = [ob('i1', '🏳️', 'drapelul', 110, 140, 80), ob('i2', '🎵', 'imnul', 250, 140, 80), ob('i3', '🦅', 'stema', 390, 140, 80), ob('i4', '📅', 'Ziua Națională', 530, 140, 80),
  et('i5', 'Însemn național: semn care reprezintă țara.', 312, 280, '#fde68a', 20)];
const CULORI = [drapel('dr', DRAPEL, 200, 150, 210), et('c1', 'albastru – lângă lance', 470, 90, '#bfdbfe', 19), et('c2', 'galben – la mijloc', 470, 150, '#fde68a', 19), et('c3', 'roșu – la margine', 470, 210, '#fecaca', 19),
  et('c4', 'trei benzi verticale, egale · 26 iunie: Ziua Drapelului', 312, 315, '#e5e7eb', 18)];
const IMN = [ob('im', '🎵', '', 312, 70, 80), et('im1', '„Deșteaptă-te, române!”', 312, 160, '#fde68a', 26),
  et('im2', 'versurile: Andrei Mureșanu · muzica: Anton Pann', 312, 235, '#ffffff', 18), et('im3', '29 iulie: Ziua Imnului', 312, 295, '#bbf7d0', 20)];
const PURTARE = [ob('pu1', '🧍', 'stau drepți', 130, 140, 90), ob('pu2', '🤫', 'în liniște', 312, 140, 90), ob('pu3', '🧢', 'scot șapca', 494, 140, 90)];
const STEMA = [ob('st', '🦅', 'acvila de aur', 140, 140, 120),
  et('st1', 'crucea în cioc, sabia și sceptrul', 430, 50, '#fde68a', 17),
  et('st2', 'acvila: Țara Românească', 430, 105, '#fef3c7', 17), et('st3', 'capul de bour: Moldova', 430, 155, '#fef3c7', 17),
  et('st4', 'cele șapte cetăți: Transilvania', 430, 205, '#fef3c7', 17), et('st5', 'leul pe pod: Banat și Oltenia', 430, 255, '#fef3c7', 17),
  et('st6', 'doi delfini: Dobrogea', 430, 305, '#fef3c7', 17)];
const ZIUA = [ob('z1', '🏰', 'Alba Iulia', 170, 140, 100), drapel('dz', DRAPEL, 450, 140, 150), et('z2', '1 Decembrie 1918: Marea Unire', 312, 290, '#bbf7d0', 22)];
const TREI = [drapel('a', orizontal, 110, 130, 150, 'A'), drapel('b', DRAPEL, 312, 130, 150, 'B'), drapel('c', vertical(ROSU, GALBEN, ALBASTRU), 514, 130, 150, 'C'),
  et('tq', 'Care este drapelul României?', 312, 290, '#fde68a', 22)];
const ZILE = [et('zz1', '1 Decembrie: Ziua Națională', 312, 70, '#bbf7d0', 22), et('zz2', '1 Iunie: Ziua Copilului', 312, 140, '#e5e7eb', 22),
  et('zz3', '9 Mai: Ziua Europei', 312, 210, '#bfdbfe', 22), et('zz4', 'Nu le încurcăm!', 312, 290, '#fecaca', 22)];
const SERBARE = [drapel('sd', DRAPEL, 110, 140, 120), ob('s2', '🎵', 'învățăm imnul', 260, 140, 80), ob('s3', '🖍️', 'desenăm stema', 400, 140, 80), ob('s4', '📜', 'aflăm despre Unire', 530, 140, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre însemnele țării noastre. Încep cu un desen.', s: { obiecte: [drapel('d0', DRAPEL, 312, 160, 220)] } },
  { c: 'B', poza: 'arata', t: 'Pentru serbarea de întâi decembrie, Tudor a desenat drapelul României. A pus toate cele trei culori, dar învățătoarea i-a spus zâmbind: E aproape bine. Mai uită-te o dată!', s: { obiecte: DESEN } },
  { c: 'C', poza: 'gandeste', t: 'Culorile sunt toate acolo. Ce a greșit Tudor?' },
  { c: 'B', poza: 'arata', t: 'Ținem minte desenul. La sfârșitul lecției o să-l poți corecta. Întâi, aflăm ce sunt însemnele naționale.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un însemn național este un semn care reprezintă țara. Însemnele României sunt patru: drapelul, imnul, stema și Ziua Națională. Ele ne amintesc că facem parte din aceeași țară.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Drapelul se numește tricolor, pentru că are trei culori: albastru, galben și roșu, în trei benzi verticale egale. Albastrul stă lângă lance, galbenul la mijloc, roșul la margine. Pe douăzeci și șase iunie sărbătorim Ziua Drapelului.', s: { obiecte: CULORI } },
  { c: 'B', q: { text: 'Care culoare stă la mijlocul drapelului?', var: ['galben', 'albastru', 'roșu'], corect: 'galben', bine: 'Corect! Albastru lângă lance, galben la mijloc, roșu la margine.', rau: 'Albastrul stă lângă lance, roșul la margine. La mijloc este galbenul.' }, s: { obiecte: [drapel('dr', DRAPEL, 312, 150, 220)] } },
  { c: 'B', poza: 'arata', t: 'Imnul național este cântecul țării: Deșteaptă-te, române! Versurile sunt de Andrei Mureșanu, iar muzica de Anton Pann. Cântecul are mai bine de o sută cincizeci de ani. Pe douăzeci și nouă iulie este Ziua Imnului.', s: { obiecte: IMN } },
  { c: 'B', poza: 'arata', t: 'Când se cântă imnul, ne ridicăm și stăm drepți. Nu vorbim, nu râdem, nu mâncăm. Cine poartă șapcă sau pălărie o scoate. Așa arătăm respect pentru țară.', s: { obiecte: PURTARE } },
  { c: 'B', q: { text: 'Cine a compus muzica imnului național?', var: ['Anton Pann', 'Andrei Mureșanu', 'Mihai Eminescu'], corect: 'Anton Pann', bine: 'Bravo! Muzica este de Anton Pann, versurile de Andrei Mureșanu.', rau: 'Andrei Mureșanu a scris versurile. Muzica imnului este de Anton Pann.' }, s: { obiecte: IMN } },
  { c: 'B', poza: 'arata', t: 'Stema României este o acvilă de aur cu o cruce în cioc, care ține în gheare o sabie și un sceptru. Pe piept are un scut cu semnele provinciilor istorice: acvila Țării Românești, capul de bour al Moldovei, cetățile Transilvaniei, leul pe pod al Banatului și Olteniei și delfinii Dobrogei.', s: { obiecte: STEMA } },
  { c: 'B', poza: 'arata', t: 'Stema o vedem pe monede, pe pașapoarte, pe documentele oficiale și pe clădirile instituțiilor. Iar Ziua Națională este pe întâi decembrie, când sărbătorim Marea Unire de la Alba Iulia, din o mie nouă sute optsprezece.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Al cui semn este capul de bour de pe stemă?', var: ['al Moldovei', 'al Dobrogei', 'al Banatului'], corect: 'al Moldovei', bine: 'Corect! Capul de bour este semnul vechi al Moldovei.', rau: 'Dobrogea are delfinii, iar Banatul, împreună cu Oltenia, leul pe pod. Capul de bour este al Moldovei.' }, s: { obiecte: cu(STEMA, 'st3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt trei drapele. Doar unul este drapelul României. Care?', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'La primul, benzile sunt culcate. La al treilea, roșul e lângă lance. Deci al doilea!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Drapelul B are benzile verticale și albastrul lângă lance.', s: { obiecte: [...cu(TREI, 'b', { lumina: true }).filter((o) => o.k !== 'tq'), et('ok', 'B: benzi verticale, albastrul lângă lance', 312, 290, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Ce greșeală are drapelul C?', var: ['roșul stă lângă lance', 'lipsește galbenul', 'benzile sunt orizontale'], corect: 'roșul stă lângă lance', bine: 'Bravo! Culorile sunt puse invers: lângă lance trebuie să stea albastrul.', rau: 'Drapelul C are toate culorile și benzile verticale, dar inversate: roșul stă lângă lance în locul albastrului.' }, s: { obiecte: cu(TREI, 'c', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe 26 iunie sărbătorim...', rostit: 'Pe douăzeci și șase iunie sărbătorim...', var: ['Ziua Drapelului', 'Ziua Imnului', 'Ziua Națională'], corect: 'Ziua Drapelului', bine: 'Corect! Iar Ziua Imnului este pe douăzeci și nouă iulie.', rau: 'Ziua Imnului este pe douăzeci și nouă iulie, iar Ziua Națională, pe întâi decembrie. Pe douăzeci și șase iunie este Ziua Drapelului.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană o știi deja: ordinea culorilor. Tudor a pus roșul lângă lance. Când desenezi, pornești mereu de lângă lance: albastru, galben, roșu.', s: { obiecte: [drapel('t1', vertical(ROSU, GALBEN, ALBASTRU), 180, 150, 170, 'Tudor'), { k: 's', w: '➜', m: 44, x: 312, y: 140 }, drapel('t2', DRAPEL, 444, 150, 170, 'corect')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să încurci stema cu drapelul. Drapelul are doar cele trei benzi colorate. Acvila apare pe stemă, nu pe drapel.', s: { obiecte: [drapel('t3', DRAPEL, 180, 150, 170, 'drapelul'), ob('t4', '🦅', 'stema', 444, 150, 120)] } },
  { c: 'B', q: { text: 'Unde apare acvila de aur?', var: ['pe stemă', 'pe drapel', 'în imn'], corect: 'pe stemă', bine: 'Corect! Drapelul are doar cele trei culori.', rau: 'Drapelul României are doar trei benzi colorate. Acvila de aur apare pe stemă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să încurci zilele. Întâi decembrie este Ziua Națională. Întâi iunie este Ziua Copilului. Nouă mai este Ziua Europei. Toate sunt sărbători frumoase, dar diferite.', s: { obiecte: ZILE } },
  { c: 'C', poza: 'gandeste', t: 'Și imnul? Dacă îl aud la televizor, acasă, tot trebuie să stau drepți?' },
  { c: 'B', poza: 'arata', t: 'Acasă nu e obligatoriu, dar e frumos să te oprești o clipă și să asculți. La școală, la serbări sau la un meci, ne ridicăm cu toții. Imnul nu e un cântec oarecare, peste care vorbim.' },
  { c: 'B', q: { text: 'La un meci, se cântă imnul. Colegul tău râde și vorbește. Ce faci?', var: ['îi spun încet să asculte', 'râd și eu', 'strig peste imn'], corect: 'îi spun încet să asculte', bine: 'Bravo! Îi amintești, cu blândețe, că imnul se ascultă în liniște.', rau: 'Să râzi sau să strigi peste imn nu arată respect. Îi spui încet colegului să asculte.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Clasa pregătește serbarea de întâi decembrie. Ce putem face? Învățăm imnul, desenăm stema, aflăm povestea Unirii și împodobim clasa cu un drapel curat și întreg.', s: { obiecte: SERBARE } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot să-l ajut pe Tudor! Îi spun să înceapă cu albastrul, lângă lance.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Tudor a refăcut desenul, iar drapelul lui a stat la loc de cinste la serbare.', s: { obiecte: [drapel('fin', DRAPEL, 312, 150, 230, 'drapelul lui Tudor, refăcut')] } },
  { c: 'B', q: { text: 'După serbare, drapelul de hârtie s-a rupt. Ce faci?', var: ['îl strâng frumos și fac altul', 'îl calc în picioare', 'îl arunc pe jos'], corect: 'îl strâng frumos și fac altul', bine: 'Foarte frumos! Drapelul îl tratăm cu respect, chiar și pe cel de hârtie.', rau: 'Drapelul reprezintă țara, așa că nu-l călcăm și nu-l aruncăm pe jos. Îl strângem frumos și facem altul.' } },
  { c: 'B', q: { text: 'Care dintre acestea NU este un însemn al României?', rostit: 'Care dintre acestea nu este un însemn al României?', var: ['Ziua Copilului', 'stema', 'imnul'], corect: 'Ziua Copilului', bine: 'Corect! Însemnele sunt drapelul, imnul, stema și Ziua Națională.', rau: 'Stema și imnul sunt însemne ale României. Ziua Copilului este o sărbătoare, dar nu un însemn național.' }, s: { obiecte: PATRU } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte însemnele țării noastre.', s: { obiecte: [], card: { titlu: '⭐ Însemnele României', randuri: ['Drapelul: albastru, galben, roșu, benzi verticale; albastrul lângă lance.', 'Imnul: Deșteaptă-te, române! (Andrei Mureșanu, Anton Pann).', 'Stema: acvila de aur, cu scutul provinciilor istorice.', 'Ziua Națională: 1 decembrie, Marea Unire de la Alba Iulia.', 'Respectăm însemnele: la imn stăm drepți, drapelul îl păstrăm curat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Însemnele României: drapelul, imnul, stema și Ziua Națională.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte culori are drapelul României?', null, 'trei', ['două', 'patru'], 'Tricolorul are trei culori: albastru, galben, roșu.'),
    b('Cum se numește imnul național?', null, 'Deșteaptă-te, române!', ['Hora Unirii', 'Oda bucuriei'], 'Imnul României este Deșteaptă-te, române!'),
    b('Ce pasăre apare pe stema României?', null, 'acvila', ['porumbelul', 'barza'], 'Pe stemă este o acvilă de aur.'),
    // mediu
    e('Ce culoare stă lângă lance?', null, 'albastru', ['roșu', 'galben'], 'Lângă lance: albastru, apoi galben, apoi roșu.'),
    e('Ce sărbătorim pe 1 Decembrie?', 'Ce sărbătorim pe întâi decembrie?', 'Marea Unire', ['Ziua Copilului', 'Ziua Europei'], 'Ziua Națională amintește de Marea Unire de la Alba Iulia.'),
    e('Ce provincie are ca semn doi delfini?', null, 'Dobrogea', ['Moldova', 'Transilvania'], 'Dobrogea, la Marea Neagră, are pe scut doi delfini.'),
    // de gândire
    e('Un drapel are benzile orizontale: albastru, galben, roșu. Este drapelul României?', null, 'nu, benzile trebuie să fie verticale', ['da, culorile sunt bune'], 'Benzile drapelului României sunt verticale.'),
    e('Cineva vorbește tare în timpul imnului. Ce îi spui?', null, 'să asculte în liniște', ['să cânte mai tare decât imnul', 'nimic, e un cântec oarecare'], 'Imnul se ascultă în picioare și în liniște.'),
  ];
}
