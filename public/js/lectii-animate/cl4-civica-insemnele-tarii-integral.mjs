// Educație civică, clasa a IV-a (varianta Integrală): Însemnele țării — toată lecția de la școală, spusă concis.
// Ce știm deja: patria, România. Însemnele (simbolurile) naționale: drapelul, imnul, stema, Ziua Națională, scrise în
// Constituție. Drapelul: tricolorul, albastru, galben, roșu, în benzi verticale egale, albastrul lângă lance; se arborează
// pe clădirile instituțiilor; Ziua Drapelului (26 iunie); alegem drapelul corect dintre trei. Imnul: „Deșteaptă-te,
// române!”, versurile de Andrei Mureșanu (1848), muzica de Anton Pann; Ziua Imnului (29 iulie); cum ne purtăm; când se
// cântă. Stema: scutul albastru cu acvila de aur, crucea în cioc, spada și sceptrul; scutul mic cu semnele provinciilor
// istorice; unde o vedem. Ziua Națională: 1 Decembrie, Marea Unire de la Alba Iulia (1918), cum o sărbătorim. Respect
// pentru însemnele noastre și ale altor țări. Capcane: stema nu e drapelul, zilele de sărbătoare, autorii imnului.
// Varianta De bază: cl4-civica-insemnele-tarii. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-insemnele-tarii-integral', baza: 'cl4-civica-insemnele-tarii', titlu: 'Însemnele țării: drapelul, imnul, stema, ziua națională', icon: '🇷🇴', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-insemnele-tarii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce sunt însemnele', 'Drapelul', 'Imnul', 'Stema', 'Ziua Națională', 'Respect și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LANCE = '<rect x="3" y="6" width="6" height="94" fill="#8b5a2b"/><polygon points="6,0 1,9 11,9" fill="#d4a017"/>';
const ALBASTRU = '#002b7f', GALBEN = '#fcd116', ROSU = '#ce1126';
const vertical = (a, b, c) => svg(`${LANCE}<rect x="9" y="10" width="42" height="60" fill="${a}"/><rect x="51" y="10" width="42" height="60" fill="${b}"/><rect x="93" y="10" width="42" height="60" fill="${c}"/>`, 136, 100);
const orizontal = svg(`${LANCE}<rect x="9" y="10" width="126" height="20" fill="${ALBASTRU}"/><rect x="9" y="30" width="126" height="20" fill="${GALBEN}"/><rect x="9" y="50" width="126" height="20" fill="${ROSU}"/>`, 136, 100);
const DRAPEL = vertical(ALBASTRU, GALBEN, ROSU);
const drapel = (k, img, x, y, m, l) => ({ k, img, x, y, m, h: Math.round((m * 100) / 136), ...(l ? { l } : {}) });

// Pornim și Ce știm deja
const START = [drapel('d', DRAPEL, 110, 140, 150), ob('i', '🎵', 'imnul', 260, 140, 80), ob('s', '🦅', 'stema', 400, 140, 80), ob('z', '📅', 'Ziua Națională', 530, 140, 80)];
const STIM = [et('w1', 'PATRIA: țara de care mă simt legat', 312, 70, '#fde68a', 21), et('w2', 'România: capitala București, limba română', 312, 140, '#bfdbfe', 19),
  et('w3', 'Fiecare țară are semne care o reprezintă.', 312, 240, '#bbf7d0', 20)];

// Ce sunt însemnele
const PATRU = [drapel('i1', DRAPEL, 110, 130, 110, 'drapelul'), ob('i2', '🎵', 'imnul', 250, 130, 76), ob('i3', '🦅', 'stema', 390, 130, 76), ob('i4', '📅', 'Ziua Națională', 530, 130, 76),
  et('i5', 'ÎNSEMN NAȚIONAL: semn care reprezintă țara', 312, 265, '#fde68a', 19), et('i6', 'scrise în Constituție, legea cea mai importantă', 312, 320, '#fffbea', 17)];

// Drapelul
const CULORI = [drapel('dr', DRAPEL, 190, 140, 220), et('c1', 'albastru – lângă lance', 470, 80, '#bfdbfe', 19), et('c2', 'galben – la mijloc', 470, 140, '#fde68a', 19), et('c3', 'roșu – la margine', 470, 200, '#fecaca', 19),
  et('c4', 'TRICOLOR: trei benzi verticale, egale', 312, 310, '#e5e7eb', 20)];
const ARBORAT = [ob('a1', '🏫', 'școli', 130, 130, 84), ob('a2', '🏛️', 'primării', 312, 130, 84), ob('a3', '🏥', 'spitale', 494, 130, 84),
  et('a4', 'A ARBORA: a ridica drapelul pe catarg', 312, 260, '#fde68a', 19), et('a5', '26 iunie: Ziua Drapelului', 312, 315, '#bbf7d0', 21)];
const TREI = [drapel('a', orizontal, 110, 130, 150, 'A'), drapel('b', DRAPEL, 312, 130, 150, 'B'), drapel('c', vertical(ROSU, GALBEN, ALBASTRU), 514, 130, 150, 'C'),
  et('tq', 'Care este drapelul României?', 312, 290, '#fde68a', 22)];

// Imnul
const IMN = [ob('im', '🎵', '', 312, 60, 70), et('im1', '„Deșteaptă-te, române!”', 312, 145, '#fde68a', 26),
  et('im2', 'versurile: Andrei Mureșanu, în 1848', 312, 215, '#ffffff', 19), et('im3', 'muzica: Anton Pann', 312, 265, '#ffffff', 19), et('im4', '29 iulie: Ziua Imnului', 312, 320, '#bbf7d0', 20)];
const PURTARE = [ob('pu1', '🧍', 'stau drepți', 130, 120, 90), ob('pu2', '🤫', 'în liniște', 312, 120, 90), ob('pu3', '🧢', 'scot șapca', 494, 120, 90),
  et('pu4', 'la începutul anului școlar, la serbări, la ceremonii, la competiții', 312, 285, '#fffbea', 15)];

// Stema
const STEMA = [ob('st', '🦅', 'acvila de aur', 150, 140, 130),
  et('st1', 'pe un scut albastru', 440, 60, '#bfdbfe', 19), et('st2', 'crucea în cioc', 440, 120, '#fde68a', 19),
  et('st3', 'spada și sceptrul în gheare', 440, 180, '#fde68a', 19), et('st4', 'SCEPTRU: semnul puterii conducătorului', 312, 300, '#fffbea', 17)];
const SCUT = [ob('sc', '🛡️', 'scutul mic', 110, 150, 100),
  et('sc1', 'acvila: Țara Românească', 400, 50, '#fef3c7', 17), et('sc2', 'capul de bour: Moldova', 400, 105, '#fef3c7', 17),
  et('sc3', 'cele șapte cetăți: Transilvania', 400, 160, '#fef3c7', 17), et('sc4', 'leul pe pod: Banat și Oltenia', 400, 215, '#fef3c7', 17),
  et('sc5', 'doi delfini: Dobrogea', 400, 270, '#fef3c7', 17)];
const UNDE = [ob('u1', '🪙', 'monede', 110, 140, 80), ob('u2', '📕', 'pașapoarte', 250, 140, 80), ob('u3', '📜', 'documente oficiale', 390, 140, 80), ob('u4', '🏛️', 'clădirile instituțiilor', 530, 140, 80)];

// Ziua Națională
const ZIUA = [ob('z1', '🏰', 'Alba Iulia', 170, 130, 100), drapel('dz', DRAPEL, 450, 130, 150), et('z2', '1 Decembrie 1918: Marea Unire', 312, 270, '#bbf7d0', 22),
  et('z3', 'Transilvania se unește cu România', 312, 325, '#fffbea', 18)];
const UNIRI = [et('n1', 'În 1918 s-au unit cu România:', 312, 55, '#fde68a', 21), et('n2', 'Basarabia', 160, 130, '#fffbea', 22), et('n3', 'Bucovina', 464, 130, '#fffbea', 22),
  et('n4', 'Transilvania (1 Decembrie)', 312, 200, '#bbf7d0', 22), et('n5', 'Împreună: Marea Unire', 312, 290, '#bfdbfe', 23)];
const SARB = [ob('sb1', '🎖️', 'parade', 130, 130, 84), ob('sb2', '🎭', 'spectacole, serbări', 312, 130, 84), ob('sb3', '🏠', 'drapelul pe case', 494, 130, 84),
  et('sb4', 'Alba Iulia: orașul Marii Uniri', 312, 285, '#fde68a', 21)];

// Respect și capcane
const RESPECT = [ob('r1', '🏳️', 'nu desenez pe drapel', 130, 130, 84), ob('r2', '🤫', 'nu vorbesc peste imn', 312, 130, 84), ob('r3', '🌍', 'respect însemnele altor țări', 494, 130, 84)];
const STEMA_DRAPEL = [drapel('sd1', DRAPEL, 170, 140, 170, 'drapelul: doar trei benzi'), ob('sd2', '🦅', 'acvila: pe stemă', 454, 140, 110)];
const ZILE = [et('zz1', '1 Decembrie: Ziua Națională', 312, 45, '#bbf7d0', 21), et('zz2', '26 iunie: Ziua Drapelului', 312, 100, '#fde68a', 21), et('zz3', '29 iulie: Ziua Imnului', 312, 155, '#fde68a', 21),
  et('zz4', '1 Iunie: Ziua Copilului', 312, 220, '#e5e7eb', 21), et('zz5', '9 Mai: Ziua Europei', 312, 275, '#bfdbfe', 21), et('zz6', 'Nu le încurcăm!', 312, 330, '#fecaca', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre însemnele țării: drapelul, imnul, stema și Ziua Națională. Aflăm cum arată, ce înseamnă și cum le arătăm respect.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'În clasă, lângă tablă, avem drapelul și stema. De ce le punem acolo?' },
  { c: 'B', poza: 'arata', t: 'Pentru că ele reprezintă țara. Oriunde le vezi, îți amintesc că facem parte din aceeași țară.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că patria este țara de care ne simțim legați, iar România este țara noastră, cu capitala București și limba română. Fiecare țară are și semne care o reprezintă.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Cum se numește țara de care te simți legat?', var: ['patria', 'comuna', 'județul'], corect: 'patria', bine: 'Corect! Patria noastră este România.', rau: 'Comuna și județul sunt părți ale țării. Țara de care te simți legat se numește patrie.' } },

  // Ce sunt însemnele
  { cap: 2, c: 'B', poza: 'arata', t: 'Un însemn național, numit și simbol național, este un semn care reprezintă țara. Însemnele României sunt patru: drapelul, imnul, stema și Ziua Națională. Ele sunt scrise chiar în Constituție, legea cea mai importantă a țării.', s: { obiecte: PATRU } },
  { c: 'B', q: { text: 'Care dintre acestea este un însemn al României?', var: ['stema', 'Ziua Copilului', 'harta Europei'], corect: 'stema', bine: 'Bravo! Stema este unul dintre cele patru însemne naționale.', rau: 'Însemnele României sunt drapelul, imnul, stema și Ziua Națională. Dintre variante, stema.' }, s: { obiecte: PATRU } },

  // Drapelul
  { cap: 3, c: 'B', poza: 'arata', t: 'Drapelul se mai numește tricolor, pentru că are trei culori: albastru, galben și roșu. Culorile sunt așezate în trei benzi verticale, adică de sus în jos, egale între ele.', s: { obiecte: cu(CULORI, 'c4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ordinea contează. Albastrul stă lângă lance, adică lângă bățul drapelului. La mijloc este galbenul, iar la margine, roșul.', s: { obiecte: cu(CULORI, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce culoare stă lângă lance?', var: ['albastru', 'galben', 'roșu'], corect: 'albastru', bine: 'Corect! Albastru lângă lance, galben la mijloc, roșu la margine.', rau: 'Pornim de lângă lance: întâi albastrul, apoi galbenul, apoi roșul.' }, s: { obiecte: CULORI } },
  { c: 'B', poza: 'arata', t: 'Drapelul se arborează, adică se ridică pe catarg, pe clădirile instituțiilor: școli, primării, spitale. Îl păstrăm curat și întreg. Pe douăzeci și șase iunie sărbătorim Ziua Drapelului.', s: { obiecte: ARBORAT } },
  { c: 'B', q: { text: 'Ce înseamnă „a arbora drapelul”?', var: ['a-l ridica pe catarg', 'a-l picta pe un copac', 'a-l strânge în dulap'], corect: 'a-l ridica pe catarg', bine: 'Bravo! Drapelul arborat flutură pe clădirile importante.', rau: 'Nu are legătură cu arborii. A arbora drapelul înseamnă a-l ridica pe catarg.' }, s: { obiecte: cu(ARBORAT, 'a4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă desenez drapelul cu benzile culcate, tot al României este?' },
  { c: 'B', poza: 'arata', t: 'Nu. Cu benzile culcate, adică orizontale, ar fi alt drapel. Uite trei drapele. Doar unul este al României.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Care este drapelul României?', var: ['B', 'A', 'C'], corect: 'B', bine: 'Perfect! B are benzile verticale și albastrul lângă lance.', rau: 'A are benzile orizontale, iar C are roșul lângă lance. Drapelul României este B.' }, s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 26 iunie?', rostit: 'Ce sărbătorim pe douăzeci și șase iunie?', var: ['Ziua Drapelului', 'Ziua Imnului', 'Ziua Națională'], corect: 'Ziua Drapelului', bine: 'Corect! Pe douăzeci și șase iunie e Ziua Drapelului.', rau: 'Ziua Imnului e pe douăzeci și nouă iulie, Ziua Națională pe întâi decembrie. Pe douăzeci și șase iunie e Ziua Drapelului.' }, s: { obiecte: ARBORAT } },

  // Imnul
  { cap: 4, c: 'B', poza: 'arata', t: 'Imnul național este cântecul solemn al țării. Imnul României se numește Deșteaptă-te, române! Versurile sunt scrise de poetul Andrei Mureșanu, iar muzica este de Anton Pann.', s: { obiecte: IMN } },
  { c: 'B', poza: 'arata', t: 'Versurile au fost scrise în anul o mie opt sute patruzeci și opt, într-o vreme în care românii doreau libertate și unire. Pe douăzeci și nouă iulie sărbătorim Ziua Imnului.', s: { obiecte: cu(IMN, ['im2', 'im4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cine a scris versurile imnului național?', var: ['Andrei Mureșanu', 'Anton Pann', 'Mihai Eminescu'], corect: 'Andrei Mureșanu', bine: 'Bravo! Versurile sunt de Andrei Mureșanu, iar muzica de Anton Pann.', rau: 'Anton Pann a compus muzica. Versurile imnului sunt scrise de Andrei Mureșanu.' }, s: { obiecte: IMN } },
  { c: 'B', poza: 'arata', t: 'Când se cântă imnul, ne ridicăm în picioare și stăm drepți. Nu vorbim, nu râdem, nu mâncăm. Cine poartă șapcă sau pălărie o scoate. Imnul se cântă la începutul anului școlar, la serbări, la ceremonii și la competițiile sportive.', s: { obiecte: PURTARE } },
  { c: 'B', q: { text: 'La serbare se cântă imnul. Ce faci?', var: ['stau drepți, în liniște', 'vorbesc cu colegul', 'îmi termin sandvișul'], corect: 'stau drepți, în liniște', bine: 'Corect! Așa arătăm respect pentru țară.', rau: 'Cât se cântă imnul nu vorbim și nu mâncăm. Stăm drepți, în liniște.' }, s: { obiecte: PURTARE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă aud imnul la televizor, acasă?' },
  { c: 'B', poza: 'arata', t: 'Acasă nu e obligatoriu să te ridici, dar e frumos să asculți cu respect. La școală, la serbări sau la un meci, ne ridicăm cu toții.' },

  // Stema
  { cap: 5, c: 'B', poza: 'arata', t: 'Stema este semnul oficial al țării, desenat pe un scut. Stema României are pe un scut albastru o acvilă de aur, cu o cruce în cioc. În gheare ține o spadă și un sceptru, semnul puterii conducătorului.', s: { obiecte: STEMA } },
  { c: 'B', poza: 'arata', t: 'Pe pieptul acvilei este un scut mai mic, cu semnele provinciilor istorice: acvila Țării Românești, capul de bour al Moldovei, cele șapte cetăți ale Transilvaniei, leul pe pod al Banatului și Olteniei și cei doi delfini ai Dobrogei.', s: { obiecte: SCUT } },
  { c: 'B', q: { text: 'Al cui semn este capul de bour de pe stemă?', var: ['al Moldovei', 'al Dobrogei', 'al Banatului'], corect: 'al Moldovei', bine: 'Corect! Capul de bour este semnul Moldovei.', rau: 'Dobrogea are delfinii, Banatul are leul pe pod. Capul de bour este al Moldovei.' }, s: { obiecte: cu(SCUT, 'sc2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce provincie are ca semn doi delfini?', var: ['Dobrogea', 'Transilvania', 'Moldova'], corect: 'Dobrogea', bine: 'Bravo! Delfinii amintesc că Dobrogea e la Marea Neagră.', rau: 'Transilvania are cele șapte cetăți, Moldova capul de bour. Delfinii sunt ai Dobrogei, de lângă mare.' }, s: { obiecte: SCUT } },
  { c: 'B', poza: 'arata', t: 'Stema o vedem pe monede, pe pașapoarte, pe documentele oficiale și pe clădirile instituțiilor.', s: { obiecte: UNDE } },
  { c: 'C', poza: 'bucuros', t: 'Am văzut-o pe o monedă de cincizeci de bani!' },

  // Ziua Națională
  { cap: 6, c: 'B', poza: 'arata', t: 'Al patrulea însemn este Ziua Națională a României, pe întâi decembrie. Atunci sărbătorim Marea Unire de la Alba Iulia, din o mie nouă sute optsprezece, când Transilvania s-a unit cu România.', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'În același an s-au unit cu România și Basarabia și Bucovina. Toate aceste uniri, împreună, se numesc Marea Unire.', s: { obiecte: UNIRI } },
  { c: 'B', poza: 'arata', t: 'De Ziua Națională au loc parade, spectacole și serbări, iar mulți oameni arborează drapelul pe case și pe balcoane. Alba Iulia este numită orașul Marii Uniri.', s: { obiecte: SARB } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 1 Decembrie?', rostit: 'Ce sărbătorim pe întâi decembrie?', var: ['Marea Unire', 'Ziua Copilului', 'Anul Nou'], corect: 'Marea Unire', bine: 'Corect! Pe întâi decembrie e Ziua Națională a României.', rau: 'Ziua Copilului e pe întâi iunie. Pe întâi decembrie sărbătorim Marea Unire.' }, s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'În ce oraș s-a hotărât Marea Unire?', var: ['Alba Iulia', 'Iași', 'Constanța'], corect: 'Alba Iulia', bine: 'Bravo! Alba Iulia este orașul Marii Uniri.', rau: 'Marea Unire s-a hotărât la Alba Iulia, pe întâi decembrie o mie nouă sute optsprezece.' }, s: { obiecte: SARB } },

  // Respect și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Însemnele ne reprezintă pe toți, de aceea le respectăm. Nu desenăm pe drapel, nu-l rupem, nu vorbim peste imn. Și respectăm însemnele altor țări, așa cum dorim să fie respectate ale noastre.', s: { obiecte: RESPECT } },
  { c: 'B', q: { text: 'La un meci se cântă imnul echipei adverse. Ce faci?', var: ['ascult în liniște', 'fluier', 'râd de el'], corect: 'ascult în liniște', bine: 'Corect! Respectăm însemnele tuturor țărilor.', rau: 'Fiecare popor își iubește imnul, cum îl iubim și noi pe al nostru. Ascultăm în liniște.' }, s: { obiecte: RESPECT } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: să încurci stema cu drapelul. Drapelul României are doar cele trei benzi colorate. Acvila apare pe stemă, nu pe drapel.', s: { obiecte: STEMA_DRAPEL } },
  { c: 'B', q: { text: 'Unde apare acvila de aur?', var: ['pe stemă', 'pe drapel', 'în versurile imnului'], corect: 'pe stemă', bine: 'Bravo! Drapelul are doar cele trei benzi.', rau: 'Pe drapelul României nu e nicio acvilă. Acvila de aur apare pe stemă.' }, s: { obiecte: STEMA_DRAPEL } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zilele. Întâi decembrie este Ziua Națională, douăzeci și șase iunie, Ziua Drapelului, iar douăzeci și nouă iulie, Ziua Imnului. Întâi iunie e Ziua Copilului, iar nouă mai, Ziua Europei.', s: { obiecte: ZILE } },
  { c: 'B', q: { text: 'Pe 29 iulie sărbătorim...', rostit: 'Pe douăzeci și nouă iulie sărbătorim...', var: ['Ziua Imnului', 'Ziua Drapelului', 'Ziua Națională'], corect: 'Ziua Imnului', bine: 'Corect! Pe douăzeci și nouă iulie e Ziua Imnului.', rau: 'Pe douăzeci și nouă iulie e Ziua Imnului. Ziua Drapelului e pe douăzeci și șase iunie.' }, s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: versurile și muzica imnului nu sunt ale aceluiași om. Versurile sunt de Andrei Mureșanu, iar muzica, de Anton Pann.', s: { obiecte: IMN } },
  { c: 'B', q: { text: 'După serbare, drapelul de hârtie s-a rupt. Ce faci?', var: ['îl strâng frumos și fac altul', 'îl calc în picioare', 'îl arunc pe jos'], corect: 'îl strâng frumos și fac altul', bine: 'Bravo! Chiar și un drapel de hârtie merită respect.', rau: 'Drapelul reprezintă țara, chiar și desenat pe hârtie. Îl strângi frumos și faci altul.' } },
  { c: 'C', poza: 'bucuros', t: 'La serbarea de întâi decembrie o să cânt imnul stând drepți și o să desenez stema!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre însemnele țării.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Însemnele țării: drapelul, imnul, stema, Ziua Națională.', 'Drapelul: albastru, galben, roșu, în benzi verticale; albastrul lângă lance.', 'Ziua Drapelului: 26 iunie.', 'Imnul: Deșteaptă-te, române! Versurile: Andrei Mureșanu; muzica: Anton Pann.', 'Ziua Imnului: 29 iulie. La imn stăm drepți și în liniște.', 'Stema: acvila de aur cu crucea în cioc, cu spada și sceptrul, cu semnele provinciilor.', 'Ziua Națională: 1 decembrie, Marea Unire de la Alba Iulia (1918).', 'Respectăm însemnele noastre și ale altor țări.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['însemn (simbol) național: semn care reprezintă țara', 'tricolor: drapelul cu trei culori', 'lance: bățul drapelului', 'a arbora: a ridica drapelul pe catarg', 'imn: cântecul solemn al țării', 'sceptru: semnul puterii conducătorului'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Însemnele (simbolurile) naționale ale României sunt: drapelul, imnul, stema și Ziua Națională.',
    'Drapelul (tricolorul): albastru, galben, roșu, în benzi verticale egale; albastrul stă lângă lance. Ziua Drapelului: 26 iunie.',
    'Imnul: „Deșteaptă-te, române!”; versurile de Andrei Mureșanu (1848), muzica de Anton Pann. Ziua Imnului: 29 iulie.',
    'Când se cântă imnul, stăm drepți, în liniște, fără șapcă.',
    'Stema: pe un scut albastru, acvila de aur cu crucea în cioc, cu spada și sceptrul; pe piept, semnele provinciilor istorice.',
    'Semnele de pe scutul mic: acvila (Țara Românească), capul de bour (Moldova), cetățile (Transilvania), leul pe pod (Banat și Oltenia), delfinii (Dobrogea).',
    'Ziua Națională: 1 Decembrie, Marea Unire de la Alba Iulia, din 1918.',
    'Respectăm însemnele țării noastre și pe ale altor țări.',
  ],
  cuvinte: [
    { cuvant: 'însemn (simbol) național', sens: 'semn care reprezintă țara' },
    { cuvant: 'tricolor', sens: 'drapelul cu trei culori' },
    { cuvant: 'lance', sens: 'bățul de care este prins drapelul' },
    { cuvant: 'a arbora', sens: 'a ridica drapelul pe catarg' },
    { cuvant: 'imn', sens: 'cântecul solemn al unei țări' },
    { cuvant: 'sceptru', sens: 'baston împodobit, semnul puterii conducătorului' },
  ],
  intrebari: [
    { q: 'Care sunt cele patru însemne ale României?', r: 'Drapelul, imnul, stema și Ziua Națională.' },
    { q: 'Cum sunt așezate culorile drapelului?', r: 'În benzi verticale: albastru lângă lance, galben la mijloc, roșu la margine.' },
    { q: 'Ce sărbătorim pe 1 Decembrie?', r: 'Ziua Națională: Marea Unire de la Alba Iulia, din 1918.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Însemnele țării: drapelul, imnul, stema și Ziua Națională.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte culori are drapelul României?', null, 'trei', ['două', 'cinci'], 'Drapelul se numește tricolor: albastru, galben, roșu.'),
    e('Cum se numește imnul național?', null, 'Deșteaptă-te, române!', ['Hora Unirii', 'Mulți ani trăiască'], 'Imnul României este Deșteaptă-te, române!'),
    e('Ce pasăre apare pe stema României?', null, 'acvila', ['porumbelul', 'barza'], 'Stema are o acvilă de aur.'),
    e('Ce culoare stă lângă lance?', null, 'albastru', ['roșu', 'galben'], 'Albastru lângă lance, galben la mijloc, roșu la margine.'),
    // mediu
    e('Ce sărbătorim pe 1 Decembrie?', 'Ce sărbătorim pe întâi decembrie?', 'Marea Unire', ['Ziua Copilului', 'Ziua Europei'], 'Ziua Națională amintește de Marea Unire.'),
    e('Cine a compus muzica imnului?', null, 'Anton Pann', ['Andrei Mureșanu', 'Ion Creangă'], 'Versurile sunt de Andrei Mureșanu, muzica de Anton Pann.'),
    e('Ce provincie are ca semn doi delfini?', null, 'Dobrogea', ['Moldova', 'Transilvania'], 'Delfinii amintesc de Marea Neagră.'),
    e('Când este Ziua Drapelului?', null, 'douăzeci și șase iunie', ['întâi iunie', 'nouă mai'], 'Ziua Drapelului este pe douăzeci și șase iunie.'),
    e('Ce ține acvila de pe stemă în cioc?', null, 'o cruce', ['o floare', 'o cheie'], 'Acvila ține în cioc o cruce, iar în gheare spada și sceptrul.'),
    // de gândire
    e('Un drapel are benzile orizontale: albastru, galben, roșu. Este drapelul României?', null, 'nu, benzile trebuie să fie verticale', ['da, culorile sunt bune', 'da, dacă e mare'], 'Benzile drapelului nostru sunt verticale.'),
    e('Cineva vorbește tare în timpul imnului. Ce îi spui?', null, 'să asculte în liniște', ['să cânte mai tare', 'nimic, e normal'], 'La imn stăm drepți și în liniște.'),
    e('Care dintre acestea NU este un însemn al României?', 'Care dintre acestea nu este un însemn al României?', 'Ziua Copilului', ['stema', 'imnul'], 'Însemnele: drapelul, imnul, stema, Ziua Națională.'),
    e('În ce an a avut loc Marea Unire?', null, 1918, [1859, 1600], 'Marea Unire: o mie nouă sute optsprezece, la Alba Iulia.'),
  ];
}
