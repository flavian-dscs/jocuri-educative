// Științe ale naturii, clasa a IV-a (varianta Integrală): Dizolvarea și influența temperaturii asupra ei — toată lecția de
// la școală, spusă concis. Ce știm deja: amestecul și componentele (apa sărată, componentele nu se văd; evaporarea scoate
// sarea). Ce este dizolvarea (apa desprinde părticelele și le împrăștie); substanța dizolvată, dizolvantul, soluția; cum
// recunoaștem o soluție (limpede, poate fi colorată, nimic nu se așază). Solubil și insolubil în apă; soluția saturată.
// Temperatura: în apa caldă dizolvarea e mai rapidă și se dizolvă mai mult (siropul; la sare diferența e mică). Alte
// ajutoare: amestecarea, mărunțirea. Exersăm: regulile laboratorului, sortarea materialelor, testul corect (schimbăm un
// singur lucru), tabelul cu trei pahare (predicție, observație, concluzie). Capcane: a se topi nu e a se dizolva; dizolvat
// nu înseamnă dispărut (cântarul); gazele se dizolvă mai puțin la cald. Aplicăm: limonada, recuperarea sării.
// Varianta De bază: cl4-dizolvarea. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-dizolvarea-integral', baza: 'cl4-dizolvarea', titlu: 'Dizolvarea și influența temperaturii asupra ei', icon: '🍵', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-dizolvarea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este dizolvarea', 'Solubil și insolubil', 'Temperatura și dizolvarea', 'Amestecarea și mărunțirea', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const semn = (k, w, x, y) => ({ k, w, x, y, m: 40, c: '#16a34a' });

const START = [ob('s1', '🍵', null, 312, 130, 130), et('s2', 'Dizolvarea', 312, 280, '#fde68a', 28)];
const DEJA = [
  ob('dj1', '🌊', 'apa sărată: un amestec', 170, 130, 90), ob('dj2', '🍽️', 'evaporarea: rămâne sarea', 454, 130, 90),
  et('dj3', 'sarea nu se vede, dar este acolo', 312, 300, '#fde68a', 22),
];
const PARTICELE = [
  et('pa1', 'cubul de zahăr', 130, 110, '#f8fafc', 24), semn('pa2', '➜', 312, 110),
  et('pa3', '· · · · · · · · ·', 494, 80, '#dbeafe', 22), et('pa4', '· · · · · · · · ·', 494, 140, '#dbeafe', 22),
  et('pa5', 'apa desprinde părticelele și le împrăștie', 312, 280, '#bfdbfe', 21),
];
const TERMENI = [
  ob('te1', '🥄', 'zahărul', 110, 120, 80), semn('te2', '+', 211, 120), ob('te3', '💧', 'apa', 312, 120, 80), semn('te4', '=', 413, 120), ob('te5', '🍵', 'apă îndulcită', 514, 120, 80),
  et('te6', 'substanța dizolvată', 110, 250, '#fde68a', 17), et('te7', 'dizolvantul', 312, 250, '#bfdbfe', 17), et('te8', 'soluția', 514, 250, '#bbf7d0', 17),
];
const RECUNOASTEM = [
  ob('rc1', '🍵', 'ceai: soluție', 170, 120, 100), ob('rc2', '🌾', 'apă cu făină: nu', 454, 120, 100),
  et('rc3', 'soluția: limpede, chiar dacă e colorată', 312, 260, '#bbf7d0', 20), et('rc4', 'nimic nu se așază la fund, nici după o zi', 312, 320, '#f8fafc', 20),
];
const SOLUBIL = [
  et('sb0', 'SOLUBILE în apă', 160, 50, '#bbf7d0', 22), et('in0', 'INSOLUBILE în apă', 464, 50, '#fecaca', 22),
  ob('sb1', '🧂', 'sarea', 90, 160, 66), ob('sb2', '🥄', 'zahărul', 160, 260, 66), ob('sb3', '🍯', 'mierea', 230, 160, 66),
  ob('in1', '🏖️', 'nisipul', 394, 160, 66), ob('in2', '🫒', 'uleiul', 464, 260, 66), ob('in3', '🪨', 'pietricele', 534, 160, 66),
];
const SATURAT = [
  ob('l1', '🥄', 'se dizolvă', 104, 110, 60), ob('l2', '🥄', 'se dizolvă', 208, 110, 60), et('l3', '… multe lingurițe …', 312, 110, '#f8fafc', 18), ob('l4', '🥄', 'se dizolvă', 416, 110, 60), ob('l5', '🥄', 'rămâne la fund', 520, 110, 60),
  et('st1', 'SOLUȚIE SATURATĂ: apa nu mai primește', 312, 250, '#fde68a', 22),
];
const TEMP = [
  ob('tp1', '🧊', 'apă rece', 170, 120, 100), et('tp2', 'părticelele apei: încet 🐢', 170, 240, '#fecaca', 18),
  ob('tp3', '♨️', 'apă caldă', 454, 120, 100), et('tp4', 'părticelele apei: repede 🐇', 454, 240, '#bbf7d0', 18),
  et('tp5', 'CĂLDURA grăbește dizolvarea', 312, 330, '#fde68a', 22),
];
const SIROP = [ob('si1', '♨️', 'apă caldă: dizolvă mult zahăr', 170, 140, 100), ob('si2', '🍯', 'sirop gros de zahăr', 454, 140, 100), et('si3', 'la cald se dizolvă MAI MULT zahăr', 312, 300, '#fde68a', 21)];
const INCALZIM = [
  ...SATURAT.slice(0, 5), et('st1', 'încălzim puțin: zahărul de la fund se dizolvă', 312, 250, '#bbf7d0', 20),
  et('st2', 'la sare, diferența e mică', 312, 320, '#f8fafc', 20),
];
const AJUTOARE = [
  ob('aj1', '♨️', 'căldura', 104, 130, 80), ob('aj2', '🥄', 'amestecarea', 312, 130, 80), ob('aj3', '🔨', 'mărunțirea', 520, 130, 80),
  et('aj4', 'trei ajutoare ale dizolvării', 312, 290, '#bbf7d0', 22),
];
const CUBURI = [
  ob('cb1', '🧊', 'cub întreg: încet', 170, 130, 90), ob('cb2', '✨', 'zahăr tos: repede', 454, 130, 90),
  et('cb3', 'bucăți mici: apa atinge mai multe fețe', 312, 290, '#bbf7d0', 21),
];
const REGULI = [
  ob('rg1', '🧑', 'apa caldă: adultul', 110, 130, 76), ob('rg2', '🚫', 'nu gustăm', 312, 130, 76), ob('rg3', '🧽', 'ștergem apa vărsată', 514, 130, 76),
  et('rg4', 'caldă, nu fierbinte!', 312, 290, '#fecaca', 24),
];
const SORTARE = [
  ob('so1', '🧂', 'sarea', 72, 130, 66), ob('so2', '🏖️', 'nisipul', 192, 130, 66), ob('so3', '🥄', 'zahărul', 312, 130, 66), ob('so4', '🫒', 'uleiul', 432, 130, 66), ob('so5', '🍯', 'mierea', 552, 130, 66),
  et('so6', 'solubil sau insolubil?', 312, 290, '#fde68a', 22),
];
const SORTAT = [
  et('sb0', 'SOLUBILE', 160, 50, '#bbf7d0', 22), et('in0', 'INSOLUBILE', 464, 50, '#fecaca', 22),
  ob('so1', '🧂', 'sarea', 90, 160, 66), ob('so3', '🥄', 'zahărul', 160, 260, 66), ob('so5', '🍯', 'mierea: mai încet', 230, 160, 66),
  ob('so2', '🏖️', 'nisipul: la fund', 414, 160, 66), ob('so4', '🫒', 'uleiul: deasupra', 514, 160, 66),
];
const TEST = [
  et('ts0', 'Se dizolvă sarea mai repede dacă amestecăm?', 312, 40, '#bfdbfe', 21),
  ob('ts1', '🥄', 'pahar amestecat', 170, 140, 80), ob('ts2', '🥛', 'pahar neamestecat', 454, 140, 80),
  et('ts3', 'SCHIMBĂM: doar amestecarea', 312, 260, '#fde68a', 20), et('ts4', 'LA FEL: apa, sarea, temperatura, paharul', 312, 330, '#f8fafc', 19),
];
const TREI = [
  et('tr0', 'apa', 120, 50, '#e5e7eb', 20), et('tr1', 'predicția', 312, 50, '#bfdbfe', 20), et('tr2', 'observația', 504, 50, '#fde68a', 20),
  et('tr3', '🧊 rece', 120, 130, '#f8fafc', 20), et('tr4', 'ultimul', 312, 130, '#f8fafc', 20), et('tr5', '?', 504, 130, '#f8fafc', 20),
  et('tr6', '🌤️ călduță', 120, 200, '#f8fafc', 20), et('tr7', 'al doilea', 312, 200, '#f8fafc', 20), et('tr8', '?', 504, 200, '#f8fafc', 20),
  et('tr9', '♨️ caldă', 120, 270, '#f8fafc', 20), et('tr10', 'primul', 312, 270, '#f8fafc', 20), et('tr11', '?', 504, 270, '#f8fafc', 20),
];
const TREI_GATA = [
  ...TREI.filter((o) => !['tr5', 'tr8', 'tr11'].includes(o.k)),
  et('tr5', 'ultimul', 504, 130, '#bbf7d0', 20), et('tr8', 'al doilea', 504, 200, '#bbf7d0', 20), et('tr11', 'primul', 504, 270, '#bbf7d0', 20),
  et('tr12', 'CONCLUZIA: cu cât apa e mai caldă, cu atât mai repede', 312, 350, '#bbf7d0', 18),
];
const TOPIRE = [
  ob('tp1', '🧊', 'gheața la soare: se TOPEȘTE', 170, 130, 90), ob('tp2', '🍵', 'zahărul în ceai: se DIZOLVĂ', 454, 130, 90),
  et('tp3', 'topire: din solid devine lichid, la căldură', 312, 270, '#fde68a', 19), et('tp4', 'dizolvare: se împrăștie într-un lichid', 312, 330, '#bfdbfe', 19),
];
const CANTAR = [
  ob('ca1', '💧', 'apa: 200 g', 110, 120, 80), semn('ca2', '+', 211, 120), ob('ca3', '🧂', 'sarea: 10 g', 312, 120, 80), semn('ca4', '=', 413, 120), ob('ca5', '⚖️', 'soluția: 210 g', 514, 120, 80),
  et('ca6', 'dizolvat nu înseamnă dispărut', 312, 290, '#bbf7d0', 22),
];
const GAZE = [ob('gz1', '🍾', 'la frigider: ține bulele', 170, 130, 90), ob('gz2', '☀️', 'la cald: răsuflă repede', 454, 130, 90), et('gz3', 'gazele se dizolvă MAI PUȚIN la cald', 312, 290, '#fecaca', 21)];
const LIMONADA = [ob('lm1', '🍋', 'limonadă rece', 170, 130, 100), ob('lm2', '🥄', 'zahărul stă la fund', 454, 130, 100), et('lm3', 'cum îl dizolvăm?', 312, 290, '#fde68a', 24)];
const LIMONADA2 = [
  ob('lm1', '♨️', '1. puțină apă caldă, cu un adult', 120, 130, 76), ob('lm2', '🥄', '2. zahăr tos, amestecăm', 312, 130, 76), ob('lm3', '🍋', '3. apă rece și lămâie', 504, 130, 76),
  et('lm4', 'căldura + amestecarea + boabe mici', 312, 290, '#bbf7d0', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre dizolvare: ce se petrece când zahărul dispare în ceai, ce se dizolvă în apă și cum grăbim dizolvarea.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Acasă se spune că zahărul se topește în ceai. Așa e corect?' },
  { c: 'B', poza: 'arata', t: 'Cercetătorii spun altfel: zahărul se dizolvă. Până la sfârșitul lecției vei ști de ce.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Din lecția despre amestecuri știi că un amestec are componente. La unele le vedem, la altele nu. În apa sărată, sarea nu se vede, dar este acolo: o scoatem prin evaporare.', s: { obiecte: DEJA } },
  { c: 'B', q: { text: 'Cum scoatem sarea din apa sărată?', var: ['prin evaporare', 'prin filtrare', 'cu sita'], corect: 'prin evaporare', bine: 'Corect! Apa se evaporă, iar sarea rămâne pe farfurie.', rau: 'Sarea din apă trece prin filtru și prin sită. Doar evaporarea o lasă în urmă.' }, s: { obiecte: cu(DEJA, 'dj2', { lumina: true }) } },
  { c: 'B', q: { text: 'În apa sărată nu vedem sarea. Unde este ea?', var: ['împrăștiată în toată apa', 'a dispărut de tot', 'stă ascunsă la fund'], corect: 'împrăștiată în toată apa', bine: 'Bravo! Sarea e împrăștiată în toată apa, în bucăți prea mici ca să le vedem.', rau: 'Sarea nu dispare și nu stă la fund. E împrăștiată în toată apa, în bucăți foarte mici.' } },

  // Ce este dizolvarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Orice material e făcut din părticele foarte mici, pe care nu le vedem nici cu lupa. Când zahărul se dizolvă, apa îi desprinde părticelele una câte una și le împrăștie printre ale ei. Aceasta este dizolvarea.', s: { obiecte: PARTICELE } },
  { c: 'B', poza: 'arata', t: 'Materialul care se dizolvă, ca zahărul, se numește substanță dizolvată. Lichidul în care se dizolvă, ca apa, se numește dizolvant. Împreună formează o soluție.', s: { obiecte: TERMENI } },
  { c: 'C', poza: 'gandeste', t: 'Atunci ceaiul îndulcit este o soluție?' },
  { c: 'B', poza: 'arata', t: 'Da! O soluție este limpede: vedem prin ea. Poate fi colorată, ca ceaiul, dar nu e tulbure, iar nimic nu se așază la fund, nici după o zi.', s: { obiecte: cu(RECUNOASTEM, ['rc1', 'rc3', 'rc4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apa cu făină e altfel: e albă și tulbure, iar după un timp făina se așază la fund. Făina nu s-a dizolvat, doar plutește în bucățele.', s: { obiecte: cu(RECUNOASTEM, 'rc2', { lumina: true }) } },
  { c: 'B', q: { text: 'Apa în care s-a dizolvat sare este...', var: ['o soluție', 'un dizolvant', 'un solid'], corect: 'o soluție', bine: 'Bravo! Sarea e substanța dizolvată, apa e dizolvantul, iar împreună formează o soluție.', rau: 'Apa singură este dizolvantul. Apa cu sarea dizolvată în ea formează o soluție.' }, s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Cum se numește lichidul în care se dizolvă un material?', var: ['dizolvant', 'soluție', 'substanță dizolvată'], corect: 'dizolvant', bine: 'Corect! Apa este cel mai des întâlnit dizolvant.', rau: 'Materialul care se dizolvă este substanța dizolvată. Lichidul în care se dizolvă este dizolvantul.' }, s: { obiecte: cu(TERMENI, 'te7', { lumina: true }) } },
  { c: 'B', q: { text: 'Apa cu făină e albă și tulbure. S-a dizolvat făina?', var: ['nu, apa e tulbure', 'da, s-a dizolvat'], corect: 'nu, apa e tulbure', bine: 'Bravo! O soluție este limpede. Făina va cădea la fund.', rau: 'O soluție e limpede, chiar dacă e colorată. Apa cu făină e tulbure, deci făina nu s-a dizolvat.' }, s: { obiecte: RECUNOASTEM } },

  // Solubil și insolubil
  { cap: 3, c: 'B', poza: 'arata', t: 'Un material care se dizolvă în apă este solubil în apă: sarea, zahărul, mierea. Unul care nu se dizolvă este insolubil în apă: nisipul, uleiul, pietricelele. Nisipul cade la fund, iar uleiul plutește deasupra.', s: { obiecte: SOLUBIL } },
  { c: 'B', poza: 'arata', t: 'Dacă tot adăugăm zahăr în apă, multe lingurițe se dizolvă. Dar vine un moment când nu se mai dizolvă, oricât amestecăm. Apa nu mai poate primi: soluția este saturată. Ce e în plus rămâne la fund.', s: { obiecte: SATURAT } },
  { c: 'B', q: { text: 'Care material este solubil în apă?', var: ['zahărul', 'nisipul', 'uleiul'], corect: 'zahărul', bine: 'Corect! Zahărul se dizolvă în apă. Nisipul și uleiul nu.', rau: 'Nisipul cade la fund, iar uleiul plutește: sunt insolubile. Zahărul se dizolvă.' }, s: { obiecte: SOLUBIL } },
  { c: 'B', q: { text: 'Zahărul nu se mai dizolvă și rămâne la fund, oricât amestecăm. Cum e soluția?', var: ['saturată', 'tulbure', 'înghețată'], corect: 'saturată', bine: 'Bravo! Apa nu mai poate primi zahăr: soluția e saturată.', rau: 'Când apa nu mai poate dizolva nimic, spunem că soluția este saturată.' }, s: { obiecte: SATURAT } },

  // Temperatura și dizolvarea
  { cap: 4, c: 'B', poza: 'arata', t: 'Temperatura grăbește dizolvarea. În apa caldă, părticelele apei se mișcă mai repede. Ele lovesc zahărul mai des și îi desprind mai repede părticelele.', s: { obiecte: TEMP } },
  { c: 'B', poza: 'arata', t: 'Temperatura schimbă și cât se dizolvă. În apă caldă se dizolvă mult mai mult zahăr decât în apă rece. Așa se face siropul: mult zahăr, în apă încălzită de un adult.', s: { obiecte: SIROP } },
  { c: 'B', poza: 'arata', t: 'Dacă încălzim puțin o soluție saturată de zahăr, zahărul de la fund se dizolvă și el. La sare e altfel: apa caldă o dizolvă mai repede, dar nu dizolvă cu mult mai multă sare decât apa rece.', s: { obiecte: INCALZIM } },
  { c: 'C', poza: 'gandeste', t: 'De aceea punem zahărul în ceai cât e cald, nu după ce s-a răcit?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! În ceaiul cald, zahărul se dizolvă repede. În ceaiul rece ar sta mult timp la fund.' },
  { c: 'B', q: { text: 'În ce apă se dizolvă cel mai repede un cub de zahăr?', var: ['în apa caldă', 'în apa rece', 'în apa cu gheață'], corect: 'în apa caldă', bine: 'Corect! În apa caldă, părticelele apei se mișcă mai repede.', rau: 'Frigul încetinește dizolvarea. În apa caldă, zahărul se dizolvă cel mai repede.' }, s: { obiecte: TEMP } },
  { c: 'B', q: { text: 'La fundul paharului a rămas zahăr nedizolvat. Ce facem?', var: ['încălzim puțin apa', 'punem gheață', 'mai punem zahăr'], corect: 'încălzim puțin apa', bine: 'Bravo! Apa caldă poate dizolva mai mult zahăr decât cea rece.', rau: 'Gheața răcește apa, iar zahărul în plus ar rămâne și el la fund. Încălzim puțin apa.' }, s: { obiecte: cu(INCALZIM, 'st1', { lumina: true }) } },

  // Amestecarea și mărunțirea
  { cap: 5, c: 'B', poza: 'arata', t: 'Al doilea ajutor este amestecarea. Lingurița aduce mereu apă nouă lângă zahăr, iar el se dizolvă mai repede.', s: { obiecte: cu(AJUTOARE, 'aj2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea ajutor este mărunțirea. Zahărul tos se dizolvă mai repede decât un cub, deși e aceeași cantitate. Bucățile mici au mai multe fețe, iar apa le atinge pe toate deodată.', s: { obiecte: CUBURI } },
  { c: 'B', q: { text: 'Care dintre acestea încetinește dizolvarea zahărului?', var: ['apa rece', 'amestecarea', 'mărunțirea'], corect: 'apa rece', bine: 'Corect! În apa rece, părticelele apei se mișcă încet.', rau: 'Amestecarea și mărunțirea grăbesc dizolvarea. Apa rece o încetinește.' }, s: { obiecte: AJUTOARE } },
  { c: 'B', q: { text: 'Ce se dizolvă mai repede în aceeași apă?', var: ['zahărul tos', 'cubul de zahăr', 'la fel de repede'], corect: 'zahărul tos', bine: 'Bravo! Boabele mici sunt atinse de apă din toate părțile.', rau: 'Cubul are puține fețe în contact cu apa. Boabele de zahăr tos se dizolvă mai repede.' }, s: { obiecte: CUBURI } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Întâi, regulile laboratorului: apa caldă o pregătește un adult și e caldă, nu fierbinte. Nu gustăm nimic, nici zahărul. Ștergem imediat apa vărsată.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Pe masă sunt cinci pahare cu apă și cinci materiale: sare, nisip, zahăr, ulei și miere. Împarte-le în solubile și insolubile.', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Solubile sunt sarea, zahărul și mierea. Insolubile sunt nisipul și uleiul.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Mierea se dizolvă mai încet, pentru că e groasă, dar dacă amestecăm, se dizolvă toată.', s: { obiecte: SORTAT } },
  { c: 'B', poza: 'arata', t: 'Acum un test corect. Întrebarea: se dizolvă sarea mai repede dacă amestecăm? Ce schimbi și ce păstrezi la fel?', s: { obiecte: TEST.slice(0, 3) } },
  { c: 'C', poza: 'gandeste', t: 'Schimb doar amestecarea: un pahar îl amestec, pe celălalt nu. Apa, sarea, temperatura și paharele rămân la fel.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Schimbăm un singur lucru, iar restul rămâne la fel. Numai așa știm sigur ce a produs diferența.', s: { obiecte: TEST } },
  { c: 'B', poza: 'arata', t: 'Ultima probă: câte un cub de zahăr în trei pahare cu apă rece, călduță și caldă. Scriem întâi predicția, apoi observăm. S-a dizolvat întâi cubul din apa caldă, apoi cel din apa călduță, iar ultimul, cel din apa rece. Concluzia: cu cât apa e mai caldă, cu atât mai repede.', s: { obiecte: TREI_GATA } },
  { c: 'B', q: { text: 'Vrei să afli dacă bucățile mici se dizolvă mai repede. Ce schimbi?', var: ['doar mărimea bucăților', 'temperatura apei', 'și mărimea, și temperatura'], corect: 'doar mărimea bucăților', bine: 'Corect! Un cub întreg și unul sfărâmat, în apă la fel. Doar mărimea e diferită.', rau: 'Într-un test corect schimbăm un singur lucru. Vrei să afli efectul mărimii, deci schimbi doar mărimea.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: a se topi nu e același lucru cu a se dizolva. Gheața se topește la căldură: din solid devine lichid. Zahărul în ceai se dizolvă: se împrăștie în apă.', s: { obiecte: TOPIRE } },
  { c: 'B', q: { text: 'Ce se întâmplă cu un cub de gheață lăsat la soare?', var: ['se topește', 'se dizolvă', 'se evaporă imediat'], corect: 'se topește', bine: 'Bravo! Căldura transformă gheața solidă în apă lichidă: topire.', rau: 'Gheața nu se împrăștie într-un alt lichid. La căldură, ea devine apă: se topește.' }, s: { obiecte: TOPIRE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: dizolvat nu înseamnă dispărut. Cântărim apa și sarea, apoi le amestecăm. După dizolvare, cântarul arată cât amândouă la un loc.', s: { obiecte: CANTAR } },
  { c: 'B', q: { text: 'Dizolvăm 10 g de sare în 200 g de apă. Cât cântărește soluția?', rostit: 'Dizolvăm zece grame de sare în două sute de grame de apă. Cât cântărește soluția?', var: ['210 g', '200 g', '190 g'], corect: '210 g', bine: 'Bravo! Sarea nu a dispărut, doar nu se mai vede.', rau: 'Sarea e tot acolo, chiar dacă nu o vedem. Două sute de grame plus zece grame fac două sute zece grame.' }, s: { obiecte: CANTAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: gazele se poartă invers. Bulele din apa minerală sunt un gaz dizolvat. Gazele se dizolvă mai puțin în apa caldă, de aceea sucul acidulat lăsat la cald răsuflă repede.', s: { obiecte: GAZE } },
  { c: 'B', q: { text: 'Unde își păstrează mai mult timp bulele o sticlă deschisă de apă minerală?', var: ['la frigider', 'la soare', 'lângă calorifer'], corect: 'la frigider', bine: 'Corect! Gazul rămâne mai bine dizolvat în apa rece.', rau: 'La gaze e invers decât la zahăr: se dizolvă mai bine în apa rece.' }, s: { obiecte: cu(GAZE, 'gz1', { lumina: true }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Vrei o limonadă rece. Dacă pui zahărul direct în apa rece, rămâne mult timp la fund. Cum ai face?', s: { obiecte: LIMONADA } },
  { c: 'C', poza: 'gandeste', t: 'Dizolv zahărul tos în puțină apă caldă, cu un adult, și amestec. Apoi adaug apa rece și lămâia.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai folosit toate cele trei ajutoare: căldura, amestecarea și boabele mici.', s: { obiecte: LIMONADA2 } },
  { c: 'B', q: { text: 'Am dizolvat sare în apă. Cum o recuperăm?', var: ['lăsăm apa să se evapore', 'filtrăm soluția', 'o scoatem cu magnetul'], corect: 'lăsăm apa să se evapore', bine: 'Bravo! Apa pleacă în aer, iar sarea rămâne. Încă o dovadă că nu dispăruse.', rau: 'Sarea dizolvată trece prin filtru și nu e atrasă de magnet. O recuperăm prin evaporare.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Dizolvarea: apa desprinde părticelele și le împrăștie.', 'Substanța dizolvată și dizolvantul formează o soluție limpede.', 'Solubile în apă: sarea, zahărul. Insolubile: nisipul, uleiul.', 'Căldura, amestecarea și mărunțirea grăbesc dizolvarea.', 'În apă caldă se dizolvă mai mult zahăr. Gazele, mai puțin.', 'Soluția saturată nu mai poate dizolva nimic.', 'A se topi nu e a se dizolva. Dizolvat nu înseamnă dispărut.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['dizolvant: lichidul în care se dizolvă ceva', 'soluție: dizolvantul cu substanța dizolvată', 'solubil: se dizolvă', 'insolubil: nu se dizolvă', 'saturată: nu mai poate dizolva nimic'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Dizolvarea: apa desprinde părticelele unui material și le împrăștie printre ale ei.',
    'Substanța dizolvată (zahărul) și dizolvantul (apa) formează împreună o soluție, care este limpede.',
    'Solubile în apă: sarea, zahărul, mierea. Insolubile în apă: nisipul, uleiul, pietricelele.',
    'Căldura, amestecarea și mărunțirea grăbesc dizolvarea.',
    'În apa caldă se dizolvă mai mult zahăr decât în apa rece. Gazele se dizolvă mai puțin la cald.',
    'Soluția saturată nu mai poate dizolva nimic; ce e în plus rămâne la fund.',
    'A se topi (gheața la soare) nu e același lucru cu a se dizolva. Ce s-a dizolvat nu a dispărut.',
    'Într-un test corect schimbăm un singur lucru, restul rămâne la fel.',
  ],
  cuvinte: [
    { cuvant: 'dizolvant', sens: 'lichidul în care se dizolvă un material (apa)' },
    { cuvant: 'substanță dizolvată', sens: 'materialul care se dizolvă (zahărul, sarea)' },
    { cuvant: 'soluție', sens: 'amestecul limpede de dizolvant și substanță dizolvată' },
    { cuvant: 'solubil', sens: 'care se dizolvă într-un lichid' },
    { cuvant: 'insolubil', sens: 'care nu se dizolvă într-un lichid' },
    { cuvant: 'soluție saturată', sens: 'soluția care nu mai poate dizolva nimic' },
  ],
  intrebari: [
    { q: 'Ce este o soluție?', r: 'Amestecul limpede format din dizolvant (apa) și substanța dizolvată (zahărul, sarea).' },
    { q: 'Ce grăbește dizolvarea zahărului?', r: 'Apa caldă, amestecarea și mărunțirea zahărului.' },
    { q: 'Cum dovedești că sarea dizolvată nu a dispărut?', r: 'Cântarul arată cât apa și sarea la un loc; prin evaporare, sarea rămâne pe farfurie.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căldura, amestecarea și mărunțirea grăbesc dizolvarea. Într-un test corect schimbăm un singur lucru.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care material este insolubil în apă?', null, 'nisipul', ['sarea', 'zahărul'], 'Nisipul nu se dizolvă: boabele lui cad la fund.'),
    e('În ce apă se dizolvă mai repede un cub de zahăr?', null, 'în apa caldă', ['în apa rece', 'în apa cu gheață'], 'Căldura grăbește dizolvarea.'),
    e('Cum se numește amestecul limpede de apă și zahăr dizolvat?', null, 'soluție', ['aluat', 'gheață'], 'Apa împreună cu zahărul dizolvat formează o soluție.'),
    e('Zahărul pus în ceai...', null, 'se dizolvă', ['se topește', 'dispare de tot'], 'Zahărul se împrăștie în apă: se dizolvă. Gheața la soare se topește.'),
    // mediu
    e('Cum se numește lichidul în care se dizolvă zahărul?', null, 'dizolvant', ['soluție', 'substanță dizolvată'], 'Apa, lichidul în care se dizolvă zahărul, este dizolvantul.'),
    e('Sarea nu se mai dizolvă și rămâne la fund, oricât amestecăm. Soluția este:', null, 'saturată', ['limpede', 'înghețată'], 'Când apa nu mai poate primi nimic, soluția este saturată.'),
    e('De ce se dizolvă mai repede zahărul când amestecăm?', null, 'vine apă nouă lângă el', ['se răcește apa', 'cresc boabele'], 'Amestecarea aduce mereu apă nouă lângă zahăr.'),
    e('Cum recunoaștem o soluție?', null, 'e limpede, nimic nu se așază', ['e mereu albă și tulbure', 'are boabe la fund'], 'O soluție e limpede, chiar dacă e colorată, iar nimic nu se așază la fund.'),
    e('În ce apă se dizolvă mai mult zahăr?', null, 'în apa caldă', ['în apa rece', 'la fel în amândouă'], 'Apa caldă poate dizolva mult mai mult zahăr. Așa se face siropul.'),
    // de gândire
    e('Vrei să afli dacă temperatura grăbește dizolvarea. Ce păstrezi la fel?', null, 'apa, zahărul și paharul', ['temperatura apei', 'doar paharul'], 'Schimbi doar temperatura. Tot restul rămâne la fel.'),
    e('De ce sucul acidulat răsuflă mai repede la căldură?', null, 'gazul se dizolvă mai puțin', ['zahărul se topește', 'apa îngheață'], 'Gazele se dizolvă mai puțin în apa caldă, deci ies mai repede din suc.'),
    e('Dizolvăm 5 g de zahăr în 100 g de apă. Cât cântărește soluția?', 'Dizolvăm cinci grame de zahăr într-o sută de grame de apă. Cât cântărește soluția?', '105 g', ['100 g', '95 g'], 'Zahărul nu dispare: soluția cântărește cât apa și zahărul împreună.'),
    e('Ana pune zahăr în apă caldă și amestecă, iar în apă rece nu amestecă. E un test corect?', null, 'nu, a schimbat două lucruri', ['da, e corect', 'da, dacă paharele sunt mari'], 'Nu știm ce a grăbit dizolvarea: căldura sau amestecarea. Schimbăm un singur lucru.'),
  ];
}
