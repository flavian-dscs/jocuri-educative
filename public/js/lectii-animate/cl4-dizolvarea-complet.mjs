// Științe ale naturii, clasa a IV-a (varianta Completă): Dizolvarea, pe larg. Ce se petrece la dizolvare (apa desprinde
// părticelele și le împrăștie); termenii: substanța dizolvată, dizolvantul, soluția, solubil și insolubil; cum recunoaștem
// o soluție (limpede, poate fi colorată, nimic nu se așază); temperatura grăbește dizolvarea și schimbă cât se dizolvă
// (siropul de zahăr; la sare diferența e mică); amestecarea și mărunțirea; soluția saturată; exersăm: sortăm materialele,
// plănuim un test corect; capcanele (dizolvat nu înseamnă dispărut – cântarul; două schimbări deodată; gazele se dizolvă
// mai puțin la cald); aplicăm: limonada, regulile laboratorului, trei pahare și un tabel cu predicție, observație și
// concluzie. Varianta De bază: cl4-dizolvarea. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-dizolvarea-complet', baza: 'cl4-dizolvarea', titlu: 'Dizolvarea și influența temperaturii asupra ei', icon: '🍵', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-dizolvarea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const semn = (k, w, x, y) => ({ k, w, x, y, m: 40, c: '#16a34a' });

const PARTICELE = [
  et('pa1', 'cubul de zahăr', 130, 110, '#f8fafc', 24), semn('pa2', '➜', 312, 110),
  et('pa3', '· · · · · · · · ·', 494, 80, '#dbeafe', 22), et('pa4', '· · · · · · · · ·', 494, 140, '#dbeafe', 22),
  et('pa5', 'apa desprinde părticelele și le împrăștie', 312, 280, '#bfdbfe', 21),
];
const TERMENI = [
  ob('te1', '🥄', 'zahărul', 110, 120, 80), semn('te2', '+', 211, 120), ob('te3', '💧', 'apa', 312, 120, 80), semn('te4', '=', 413, 120), ob('te5', '🍵', 'apă îndulcită', 514, 120, 80),
  et('te6', 'substanța dizolvată', 110, 250, '#fde68a', 17), et('te7', 'dizolvantul', 312, 250, '#bfdbfe', 17), et('te8', 'soluția', 514, 250, '#bbf7d0', 17),
];
const SOLUBIL = [
  et('sb0', 'SOLUBILE în apă', 160, 50, '#bbf7d0', 22), et('in0', 'INSOLUBILE în apă', 464, 50, '#fecaca', 22),
  ob('sb1', '🧂', 'sarea', 90, 160, 66), ob('sb2', '🥄', 'zahărul', 160, 260, 66), ob('sb3', '🍯', 'mierea', 230, 160, 66),
  ob('in1', '🏖️', 'nisipul', 394, 160, 66), ob('in2', '🫒', 'uleiul', 464, 260, 66), ob('in3', '🪨', 'pietricelele', 534, 160, 66),
];
const RECUNOASTEM = [
  ob('rc1', '🍵', 'ceai: soluție', 170, 120, 100), ob('rc2', '🌾', 'apă cu făină: nu', 454, 120, 100),
  et('rc3', 'soluția: limpede, chiar dacă e colorată', 312, 260, '#bbf7d0', 20), et('rc4', 'nimic nu se așază la fund, nici după o zi', 312, 320, '#f8fafc', 20),
];
const TEMP = [
  ob('tp1', '🧊', 'apă rece', 170, 120, 100), et('tp2', 'părticelele apei: încet 🐢', 170, 240, '#fecaca', 18),
  ob('tp3', '♨️', 'apă caldă', 454, 120, 100), et('tp4', 'părticelele apei: repede 🐇', 454, 240, '#bbf7d0', 18),
  et('tp5', 'CĂLDURA grăbește dizolvarea', 312, 330, '#fde68a', 22),
];
const SIROP = [ob('si1', '♨️', 'apă caldă: dizolvă mult zahăr', 170, 140, 100), ob('si2', '🍯', 'sirop gros de zahăr', 454, 140, 100), et('si3', 'la cald se dizolvă MAI MULT zahăr', 312, 300, '#fde68a', 21)];
const AJUTOARE = [
  ob('aj1', '♨️', 'căldura', 104, 130, 80), ob('aj2', '🥄', 'amestecarea', 312, 130, 80), ob('aj3', '🔨', 'mărunțirea', 520, 130, 80),
  et('aj4', 'trei ajutoare ale dizolvării', 312, 290, '#bbf7d0', 22),
];
const SATURAT = [
  ob('l1', '🥄', 'se dizolvă', 104, 110, 60), ob('l2', '🥄', 'se dizolvă', 208, 110, 60), et('l3', '… multe lingurițe …', 312, 110, '#f8fafc', 18), ob('l4', '🥄', 'se dizolvă', 416, 110, 60), ob('l5', '🥄', 'rămâne la fund', 520, 110, 60),
  et('st1', 'SOLUȚIE SATURATĂ: apa nu mai primește', 312, 250, '#fde68a', 22),
];
const INCALZIM = [
  ...SATURAT.slice(0, 5), et('st1', 'încălzim puțin: zahărul de la fund se dizolvă', 312, 250, '#bbf7d0', 20),
  et('st2', 'la sare, diferența e mică', 312, 320, '#f8fafc', 20),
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
const CANTAR = [
  ob('ca1', '💧', 'apa: 200 g', 110, 120, 80), semn('ca2', '+', 211, 120), ob('ca3', '🧂', 'sarea: 10 g', 312, 120, 80), semn('ca4', '=', 413, 120), ob('ca5', '⚖️', 'soluția: 210 g', 514, 120, 80),
  et('ca6', 'dizolvat nu înseamnă dispărut', 312, 290, '#bbf7d0', 22),
];
const ANA = [
  ob('an1', '♨️', 'apă caldă, amestecă', 170, 130, 90), ob('an2', '🧊', 'apă rece, nu amestecă', 454, 130, 90),
  et('an3', 'căldura sau amestecarea? nu știm!', 312, 290, '#fecaca', 21),
];
const GAZE = [ob('gz1', '🍾', 'apă minerală la frigider: ține bulele', 170, 130, 90), ob('gz2', '☀️', 'la cald: răsuflă repede', 454, 130, 90), et('gz3', 'gazele se dizolvă MAI PUȚIN la cald', 312, 290, '#fecaca', 21)];
const LIMONADA = [ob('lm1', '🍋', 'limonadă rece', 170, 130, 100), ob('lm2', '🥄', 'zahărul stă la fund', 454, 130, 100), et('lm3', 'cum îl dizolvăm?', 312, 290, '#fde68a', 24)];
const LIMONADA2 = [
  ob('lm1', '♨️', '1. puțină apă caldă, cu un adult', 120, 130, 76), ob('lm2', '🥄', '2. zahăr tos, amestecăm', 312, 130, 76), ob('lm3', '🍋', '3. apă rece și lămâie', 504, 130, 76),
  et('lm4', 'căldura + amestecarea + boabe mici', 312, 290, '#bbf7d0', 21),
];
const REGULI = [
  ob('rg1', '🧑', 'apa caldă: adultul', 110, 130, 76), ob('rg2', '🚫', 'nu gustăm', 312, 130, 76), ob('rg3', '🧽', 'ștergem apa vărsată', 514, 130, 76),
  et('rg4', 'caldă, nu fierbinte!', 312, 290, '#fecaca', 24),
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi intrăm în laboratorul dizolvării. Aflăm ce se dizolvă în apă, cum grăbim dizolvarea și cum facem un experiment corect, ca adevărații cercetători.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că zahărul din ceai nu se topește, ci se dizolvă. Dar ce se petrece, de fapt, în cană?' },
  { c: 'B', poza: 'arata', t: 'Orice material e făcut din părticele foarte, foarte mici, pe care nu le vedem nici cu lupa. Când zahărul se dizolvă, apa îi desprinde părticelele una câte una și le împrăștie printre ale ei, în toată cana.', s: { obiecte: PARTICELE } },
  { c: 'B', poza: 'arata', t: 'Materialul care se dizolvă, ca zahărul, se numește substanță dizolvată. Lichidul în care se dizolvă, ca apa, se numește dizolvant. Împreună formează o soluție.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Apa în care s-a dizolvat sare este...', var: ['o soluție', 'un dizolvant', 'un solid'], corect: 'o soluție', bine: 'Bravo! Sarea este substanța dizolvată, apa este dizolvantul, iar împreună formează o soluție.', rau: 'Apa singură este dizolvantul. Apa împreună cu sarea dizolvată în ea formează o soluție.' }, s: { obiecte: cu(TERMENI, 'te8', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un material care se dizolvă în apă este solubil în apă: sarea, zahărul, mierea. Unul care nu se dizolvă este insolubil în apă: nisipul, uleiul, pietricelele.', s: { obiecte: SOLUBIL } },
  { c: 'B', poza: 'arata', t: 'Cum recunoaștem o soluție? Este limpede: vedem prin ea. Poate fi colorată, ca ceaiul, dar nu e tulbure, iar nimic nu se așază la fund, nici după o zi. Apa cu făină e tulbure și se limpezește doar când făina cade la fund.', s: { obiecte: RECUNOASTEM } },
  { c: 'B', q: { text: 'Amestecăm făină în apă. Apa devine albă și tulbure. S-a dizolvat făina?', var: ['nu, apa e tulbure', 'da, s-a dizolvat'], corect: 'nu, apa e tulbure', bine: 'Bravo! O soluție este limpede. Apa tulbure arată că făina plutește în bucățele, iar cu timpul se va așeza la fund.', rau: 'O soluție este limpede, chiar dacă e colorată. Apa cu făină e tulbure, iar făina se așază la fund: nu s-a dizolvat.' }, s: { obiecte: cu(RECUNOASTEM, 'rc2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primul ajutor al dizolvării este temperatura. În apa caldă, părticelele apei se mișcă mai repede. Ele lovesc zahărul mai des și îi desprind mai repede părticelele.', s: { obiecte: TEMP } },
  { c: 'B', poza: 'arata', t: 'Temperatura schimbă și cât se dizolvă. În apă caldă se dizolvă mult mai mult zahăr decât în apă rece. Așa se face siropul de zahăr: mult zahăr, în apă încălzită de un adult.', s: { obiecte: SIROP } },
  { c: 'B', poza: 'arata', t: 'Al doilea ajutor este amestecarea: aduce mereu apă nouă lângă zahăr. Al treilea este mărunțirea. Un cub de zahăr sfărâmat se dizolvă mai repede decât unul întreg, deși e aceeași cantitate, pentru că apa atinge mai multe fețe.', s: { obiecte: AJUTOARE } },
  { c: 'B', q: { text: 'Care dintre acestea încetinește dizolvarea zahărului?', var: ['apa rece', 'amestecarea', 'mărunțirea'], corect: 'apa rece', bine: 'Corect! În apa rece, părticelele apei se mișcă încet, deci zahărul se dizolvă încet.', rau: 'Amestecarea și mărunțirea grăbesc dizolvarea. Apa rece o încetinește, pentru că părticelele ei se mișcă încet.' }, s: { obiecte: AJUTOARE } },
  { c: 'B', poza: 'arata', t: 'Dacă tot adăugăm zahăr în apă, linguriță cu linguriță, multe lingurițe se dizolvă. Dar vine un moment când nu se mai dizolvă, oricât amestecăm. Apa nu mai poate primi: soluția este saturată. Ce e în plus rămâne la fund.', s: { obiecte: SATURAT } },
  { c: 'B', poza: 'arata', t: 'Dacă încălzim puțin soluția saturată, zahărul de la fund începe din nou să se dizolve. La sare e altfel: apa caldă o dizolvă mai repede, dar nu cu mult mai multă decât apa rece.', s: { obiecte: INCALZIM } },
  { c: 'B', q: { text: 'La fundul paharului a rămas zahăr nedizolvat. Ce facem ca să se dizolve?', var: ['încălzim puțin apa', 'punem gheață', 'mai punem zahăr'], corect: 'încălzim puțin apa', bine: 'Bravo! Apa caldă poate dizolva mai mult zahăr decât cea rece.', rau: 'Gheața răcește apa, iar mai mult zahăr ar rămâne și el la fund. Apa încălzită puțin poate dizolva mai mult zahăr.' }, s: { obiecte: cu(INCALZIM, 'st1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Pe masă sunt cinci pahare cu apă și cinci materiale: sare, nisip, zahăr, ulei și miere. Le împarți în solubile și insolubile.', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Solubile sunt sarea, zahărul și mierea. Insolubile sunt nisipul și uleiul: nisipul cade la fund, iar uleiul plutește.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Mierea se dizolvă mai încet, pentru că e groasă și lipicioasă, dar dacă amestecăm bine, se dizolvă toată. Nisipul și uleiul rămân separate de apă oricât amestecăm.', s: { obiecte: SORTAT } },
  { c: 'B', poza: 'arata', t: 'Acum plănuiești un test corect. Întrebarea: se dizolvă sarea mai repede dacă amestecăm? Ce schimbi și ce păstrezi la fel?', s: { obiecte: TEST.slice(0, 3) } },
  { c: 'C', poza: 'gandeste', t: 'Schimb doar amestecarea: un pahar îl amestec, pe celălalt nu. Păstrez la fel apa, cantitatea de sare, temperatura și paharele.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Schimbăm un singur lucru, iar tot restul rămâne la fel. Numai așa știm sigur ce a produs diferența.', s: { obiecte: TEST } },
  { c: 'B', q: { text: 'Vrei să afli dacă bucățile mici se dizolvă mai repede. Ce schimbi?', var: ['mărimea bucăților', 'temperatura apei', 'felul paharului'], corect: 'mărimea bucăților', bine: 'Corect! Pui un cub întreg și un cub sfărâmat, în apă la fel. Doar mărimea bucăților e diferită.', rau: 'Vrei să afli efectul mărimii, deci schimbi doar mărimea bucăților. Temperatura și paharele rămân la fel.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: dizolvat nu înseamnă dispărut. Cântărim separat apa și sarea, apoi le amestecăm. După ce sarea se dizolvă, cântarul arată cât amândouă la un loc. Nimic nu s-a pierdut.', s: { obiecte: CANTAR } },
  { c: 'B', q: { text: 'Dizolvăm 10 g de sare în 200 g de apă. Cât cântărește soluția?', rostit: 'Dizolvăm zece grame de sare în două sute de grame de apă. Cât cântărește soluția?', var: ['210 g', '200 g', '190 g'], corect: '210 g', bine: 'Bravo! Sarea nu a dispărut, doar nu se mai vede. Soluția cântărește cât apa și sarea împreună.', rau: 'Sarea e tot acolo, chiar dacă nu o mai vedem. Adunăm: două sute de grame plus zece grame fac două sute zece grame.' }, s: { obiecte: CANTAR } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: două schimbări deodată. Ana pune zahăr în apă caldă și amestecă, iar în apa rece nu amestecă. Zahărul din apa caldă se dizolvă primul. Dar de ce: de la căldură sau de la amestecare?', s: { obiecte: ANA } },
  { c: 'C', poza: 'gandeste', t: 'Nu putem ști! Ana trebuie să amestece la fel în amândouă paharele, sau în niciunul.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: gazele se poartă invers. Și ele se dizolvă în apă: bulele din apa minerală sunt un gaz dizolvat. Dar gazele se dizolvă mai puțin în apă caldă, de aceea sucul acidulat lăsat la cald răsuflă repede.', s: { obiecte: GAZE } },
  { c: 'B', q: { text: 'Unde își păstrează mai mult timp bulele o sticlă deschisă de apă minerală?', var: ['la frigider', 'la soare', 'lângă calorifer'], corect: 'la frigider', bine: 'Corect! Gazul rămâne mai bine dizolvat în apa rece. La cald iese mai repede din apă.', rau: 'La gaze e invers decât la zahăr: se dizolvă mai bine în apa rece. La frigider, bulele rămân mai mult timp.' }, s: { obiecte: cu(GAZE, 'gz1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Vrei o limonadă rece. Dacă pui zahărul direct în apa rece, rămâne mult timp la fund. Cum ai face?', s: { obiecte: LIMONADA } },
  { c: 'C', poza: 'gandeste', t: 'Dizolv zahărul tos întâi în puțină apă caldă, cu ajutorul unui adult, și amestec. Apoi adaug apa rece și lămâia.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine gândit! Ai folosit toate cele trei ajutoare: căldura, amestecarea și boabele mici ale zahărului tos.', s: { obiecte: LIMONADA2 } },
  { c: 'B', poza: 'arata', t: 'În laboratorul nostru avem reguli. Apa caldă o pregătește un adult și este caldă, nu fierbinte. Nu gustăm nimic, nici zahărul: vasele de laborator nu sunt pentru mâncare. Ștergem imediat apa vărsată, ca să nu alunece nimeni.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Ce facem cu zahărul folosit la experiment?', var: ['nu îl gustăm', 'îl gustăm puțin', 'îl dăm colegilor'], corect: 'nu îl gustăm', bine: 'Bravo! În laborator nu gustăm nimic, chiar dacă știm ce material este.', rau: 'Regula laboratorului este clară: nu gustăm nimic, nici măcar zahărul.' }, s: { obiecte: cu(REGULI, 'rg2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ultimul experiment, cu un tabel. Punem câte un cub de zahăr în trei pahare la fel: cu apă rece, călduță și caldă. Întâi scriem predicția: în ce ordine se vor dizolva cuburile?', s: { obiecte: TREI } },
  { c: 'B', poza: 'bucuros', t: 'Observăm și notăm: întâi s-a dizolvat cubul din apa caldă, apoi cel din apa călduță, iar ultimul, cel din apa rece. Predicția s-a confirmat. Concluzia: cu cât apa e mai caldă, cu atât zahărul se dizolvă mai repede.', s: { obiecte: TREI_GATA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am descoperit în laboratorul dizolvării.', s: { obiecte: [], card: { titlu: '⭐ Dizolvarea', randuri: ['Substanța dizolvată și dizolvantul formează împreună o soluție.', 'Solubile în apă: sarea, zahărul; insolubile: nisipul, uleiul.', 'Căldura, amestecarea și mărunțirea grăbesc dizolvarea.', 'În apă caldă se dizolvă mai mult zahăr; gazele, mai puțin.', 'Test corect: schimbăm un singur lucru, restul rămâne la fel.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căldura, amestecarea și mărunțirea grăbesc dizolvarea. Într-un test corect schimbăm un singur lucru.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care material este insolubil în apă?', null, 'nisipul', ['sarea', 'zahărul'], 'Nisipul nu se dizolvă: boabele lui cad la fund.'),
    b('În ce apă se dizolvă mai repede un cub de zahăr?', null, 'în apa caldă', ['în apa rece', 'în apa cu gheață'], 'Căldura grăbește dizolvarea.'),
    b('Cum se numește amestecul limpede de apă și zahăr dizolvat?', null, 'soluție', ['aluat', 'gheață'], 'Apa împreună cu zahărul dizolvat formează o soluție.'),
    // mediu
    e('Cum se numește lichidul în care se dizolvă zahărul?', null, 'dizolvant', ['soluție', 'substanță dizolvată'], 'Apa, lichidul în care se dizolvă zahărul, este dizolvantul.'),
    e('Sarea nu se mai dizolvă și rămâne la fund, oricât amestecăm. Soluția este:', null, 'saturată', ['limpede', 'înghețată'], 'Când apa nu mai poate primi nimic, soluția este saturată.'),
    e('De ce se dizolvă mai repede zahărul când amestecăm?', null, 'vine apă nouă lângă el', ['se răcește apa', 'cresc boabele'], 'Amestecarea aduce mereu apă nouă lângă zahăr.'),
    // de gândire
    e('Vrei să afli dacă temperatura grăbește dizolvarea. Ce păstrezi la fel?', null, 'apa, zahărul și paharul', ['temperatura apei', 'doar paharul'], 'Schimbi doar temperatura. Tot restul rămâne la fel.'),
    e('De ce sucul acidulat răsuflă mai repede la căldură?', null, 'gazul se dizolvă mai puțin', ['zahărul se topește', 'apa îngheață'], 'Gazele se dizolvă mai puțin în apa caldă, deci ies mai repede din suc.'),
  ];
}
