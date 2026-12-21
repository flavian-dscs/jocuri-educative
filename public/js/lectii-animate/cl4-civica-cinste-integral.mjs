// Educație civică, clasa a IV-a (varianta Integrală): lecția întreagă despre cinste și necinste – ce știm deja (binele și
// răul, regula de aur); ce este cinstea (nu iau ce nu e al meu, spun adevărul – sinceritatea, dau înapoi ce găsesc și ce
// împrumut, joc corect, îmi țin promisiunile); fețele necinstei (furtul, minciuna, înșelăciunea, trișatul, copiatul,
// păstrarea lucrurilor găsite, luatul fără să întreb); cinstea în viața de zi cu zi (la bani, lucrurile găsite – prin
// părinți, la școală, la poliție –, la joc, la școală); de ce contează: încrederea, dreptatea, conștiința împăcată;
// proverbele „Minciuna are picioare scurte” și „Cine fură azi un ou, mâine va fura un bou”; exersăm: sortăm fapte;
// capcane: „am găsit, e al meu”, „e un lucru mic”, „e al școlii”, „toți trișează”, „l-am luat doar împrumut”, „o minciună
// mică, să scap”; aplicăm: repararea unei necinstiri, cutia cu obiecte găsite. Programa: „Valori morale: cinste/necinste”
// (competența 2.1). Întâmplare originală: „Cartea pătată”, de Bali. Variantele De bază și Completă:
// cl4-civica-cinste(-complet). Profesor: Bali.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-cinste-integral', baza: 'cl4-civica-cinste', titlu: 'Cinstea și necinstea', icon: '🤝', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-cinste'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este cinstea', 'Fețele necinstei', 'Cinstea în fiecare zi', 'De ce contează cinstea', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 14 ? { cls: 'ingust' } : {}), x, y, m });

const CARTE = [ob('c1', '📕', 'cartea bibliotecii', 130, 140, 100), ob('c2', '🧃', 'sucul vărsat', 312, 140, 85), ob('c3', '👧', 'Ioana', 494, 140, 90)];
const DEJA = [et('d1', 'Binele ajută și nu rănește.', 312, 100, '#dcfce7', 24), et('d2', 'Ce ție nu-ți place, altuia nu-i face.', 312, 190, '#bbf7d0', 22), et('d3', 'Azi: cinstea – necinstea', 312, 290, '#fde68a', 24)];
const CINSTE = [et('t', 'OMUL CINSTIT', 312, 40, '#bbf7d0', 24),
  ...[['c1', 'nu ia ce nu e al lui'], ['c2', 'spune adevărul'], ['c3', 'dă înapoi ce găsește și ce împrumută'], ['c4', 'joacă și lucrează corect'], ['c5', 'își ține promisiunile']].map(([k, w], i) => et(k, w, 312, 100 + i * 55, '#dcfce7', 20))];
const SINCER = [ob('s1', '🗣️', 'spun adevărul', 200, 130, 100), ob('s2', '🙋', 'recunosc greșeala', 424, 130, 100), et('s3', 'Sinceritatea face parte din cinste.', 312, 280, '#bbf7d0', 21)];
const NECINSTE = [et('t', 'NECINSTEA', 312, 40, '#fecaca', 24),
  et('n1', 'furtul', 160, 105, '#fee2e2', 20), et('n2', 'minciuna', 464, 105, '#fee2e2', 20),
  et('n3', 'înșelăciunea', 160, 165, '#fee2e2', 20), et('n4', 'trișatul', 464, 165, '#fee2e2', 20),
  et('n5', 'copiatul', 160, 225, '#fee2e2', 20), et('n6', 'lucrul găsit păstrat', 464, 225, '#fee2e2', 20),
  et('n7', 'luatul fără să întreb', 312, 290, '#fee2e2', 20)];
const ZI = rand([['z1', '🪙', 'la bani'], ['z2', '🔎', 'lucruri găsite'], ['z3', '🎲', 'la joc'], ['z4', '📝', 'la școală']], 140, { m: 80 });
const GASIT = [ob('g1', '👛', 'un portofel găsit', 120, 140, 90), { k: 'g2', w: '➜', m: 44, x: 230, y: 140 }, ob('g3', '👨‍👩‍👧', 'un părinte', 340, 140, 85), { k: 'g4', w: '➜', m: 44, x: 440, y: 140 }, ob('g5', '👮', 'poliția', 540, 140, 85),
  et('g6', 'La școală: la învățătoare sau la secretariat.', 312, 290, '#bbf7d0', 20)];
const INCREDERE = [ob('i1', '🎒', 'ghiozdanul lăsat liniștit', 130, 130, 85), ob('i2', '📚', 'cărți împrumutate', 312, 130, 85), ob('i3', '🤝', 'prieteni de încredere', 494, 130, 85),
  et('i4', 'Cinstea aduce încredere.', 312, 280, '#bbf7d0', 24)];
const PROVERBE = [et('p1', 'Minciuna are picioare scurte.', 312, 110, '#fde68a', 24), et('p2', 'Cine fură azi un ou,', 312, 210, '#fde68a', 24), et('p3', 'mâine va fura un bou.', 312, 265, '#fde68a', 24)];
const SORT = [
  et('f1', 'Dau înapoi cartea împrumutată, întreagă.', 312, 60, '#e5e7eb', 19), et('f2', 'Mut pionul pe ascuns, ca să câștig.', 312, 125, '#e5e7eb', 19),
  et('f3', 'Spun la casă că am primit rest prea mult.', 312, 190, '#e5e7eb', 19), et('f4', 'Copiez tema colegului și spun că e a mea.', 312, 255, '#e5e7eb', 19),
  et('f5', 'Duc la secretariat mingea găsită.', 312, 320, '#e5e7eb', 19),
];
const SORTAT = cu(cu(SORT, ['f1', 'f3', 'f5'], { bg: '#bbf7d0' }), ['f2', 'f4'], { bg: '#fecaca' });
const SCUZE = [
  { ...et('s1', 'Am găsit, e al meu!', 160, 60, '#fecaca', 21), tai: true }, { ...et('s2', 'E un lucru mic!', 464, 60, '#fecaca', 21), tai: true },
  { ...et('s3', 'E al școlii!', 160, 140, '#fecaca', 21), tai: true }, { ...et('s4', 'Toți trișează!', 464, 140, '#fecaca', 21), tai: true },
  { ...et('s5', 'Doar împrumut!', 160, 220, '#fecaca', 21), tai: true }, { ...et('s6', 'O minciună mică!', 464, 220, '#fecaca', 21), tai: true },
  et('s7', 'Necinstea rămâne necinste.', 312, 305, '#bbf7d0', 22),
];
const REPAR = [ob('r1', '🙋', 'recunosc', 110, 140, 80), ob('r2', '↩️', 'dau înapoi', 250, 140, 80), ob('r3', '🙏', 'îmi cer iertare', 390, 140, 80), ob('r4', '🛠️', 'repar paguba', 530, 140, 80)];
const CUTIA = [ob('cu', '📦', 'cutia cu obiecte găsite', 312, 130, 120), et('cu1', 'Ce găsesc, pun în cutie.', 312, 260, '#bbf7d0', 22), et('cu2', 'Ce pierd, caut întâi aici.', 312, 315, '#bfdbfe', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre cinste și necinste: ce înseamnă, cum le recunoaștem și de ce contează.', s: { obiecte: [ob('in', '🤝', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Ioana a împrumutat o carte de la biblioteca școlii. Acasă, a vărsat suc pe ea, iar câteva pagini s-au pătat. Ioana s-a gândit: O pun la loc pe raft și nu află nimeni.', s: { obiecte: CARTE } },
  { c: 'C', poza: 'gandeste', t: 'Doamna bibliotecară poate nici n-ar observa. Dar următorul copil ar primi o carte pătată.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ținem minte cartea și vedem ce a ales Ioana. Întâi, ce știi deja: binele ajută și nu rănește, iar regula de aur spune: Ce ție nu-ți place, altuia nu-i face. Azi învățăm o altă pereche de valori: cinstea și necinstea.', s: { obiecte: DEJA } },
  { c: 'B', q: { text: 'Ce spune regula de aur?', var: ['ce ție nu-ți place, altuia nu-i face', 'cine găsește păstrează', 'câștigă cu orice preț'], corect: 'ce ție nu-ți place, altuia nu-i face', bine: 'Corect! Ea ne ajută și la cinste: nimănui nu-i place să fie mințit sau păcălit.', rau: 'Regula de aur spune: ce ție nu-ți place, altuia nu-i face. Celelalte sunt scuze ale necinstei.' }, s: { obiecte: DEJA } },

  // Ce este cinstea
  { cap: 2, c: 'B', poza: 'arata', t: 'Omul cinstit nu ia ce nu e al lui, spune adevărul, dă înapoi ce găsește și ce împrumută, joacă și lucrează corect și își ține promisiunile.', s: { obiecte: CINSTE } },
  { c: 'B', poza: 'arata', t: 'O parte a cinstei este sinceritatea: să spui adevărul, chiar și atunci când e greu, și să-ți recunoști greșelile. Omul sincer nu ascunde ce a făcut.', s: { obiecte: SINCER } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă adevărul îl supără pe cineva? Mie nu-mi place desenul prietenei mele.' },
  { c: 'B', poza: 'arata', t: 'Sinceritatea nu înseamnă să rănești. Spui adevărul cu blândețe și cauți partea bună: Îmi plac culorile tale. Poate mai adaugi niște copaci?', s: { obiecte: SINCER } },
  { c: 'B', poza: 'arata', t: 'Cinstea înseamnă și să-ți ții cuvântul. Dacă ai promis ceva, faci ce ai promis. Dacă nu mai poți, spui din timp, sincer.', s: { obiecte: cu(CINSTE, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este cinstea?', var: ['să nu iau ce nu e al meu și să spun adevărul', 'să câștig cu orice preț', 'să păstrez tot ce găsesc'], corect: 'să nu iau ce nu e al meu și să spun adevărul', bine: 'Corect! Omul cinstit se poartă corect, chiar și când nu-l vede nimeni.', rau: 'Să câștigi cu orice preț sau să păstrezi ce găsești sunt fapte necinstite. Cinstea înseamnă să nu iei ce nu e al tău și să spui adevărul.' }, s: { obiecte: CINSTE } },
  { c: 'B', q: { text: 'Mama te întreabă cine a spart vaza. Ai fost tu. Care răspuns este sincer?', var: ['spun că am fost eu', 'spun că a fost pisica', 'tac și plec'], corect: 'spun că am fost eu', bine: 'Bravo! E greu, dar adevărul spus la timp repară mult.', rau: 'Dacă dai vina pe pisică sau taci, ascunzi adevărul. Sincer este să spui că ai fost tu.' }, s: { obiecte: SINCER } },

  // Fețele necinstei
  { cap: 3, c: 'B', poza: 'arata', t: 'Opusul cinstei este necinstea. Ea are multe fețe: furtul, minciuna, înșelăciunea, trișatul, copiatul, păstrarea lucrurilor găsite și luatul fără să întrebi.', s: { obiecte: NECINSTE } },
  { c: 'B', poza: 'arata', t: 'Înșelăciunea înseamnă să păcălești pe cineva ca să câștigi ceva: îi dai cuiva un cartonaș rupt pe unul nou, fără să-i spui. Trișatul înseamnă să încalci pe ascuns regulile jocului. Copiatul este trișatul de la școală.', s: { obiecte: cu(NECINSTE, ['n3', 'n4', 'n5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care faptă este necinstită?', var: ['iau penarul colegului fără să-l întreb', 'dau înapoi cartea împrumutată', 'joc după reguli'], corect: 'iau penarul colegului fără să-l întreb', bine: 'Corect! Chiar dacă îl dai înapoi, l-ai luat fără voia lui.', rau: 'Să dai înapoi ce împrumuți și să joci după reguli sunt fapte cinstite. Să iei fără să întrebi e necinstit.' }, s: { obiecte: NECINSTE } },
  { c: 'B', q: { text: 'De ce este necinstit să copiezi la test?', var: ['iei o notă pe care n-ai muncit-o', 'pentru că scrii prea repede', 'nu e necinstit'], corect: 'iei o notă pe care n-ai muncit-o', bine: 'Bravo! Și nu afli ce mai ai de învățat.', rau: 'Când copiezi, primești o notă pentru munca altuia. E nedrept față de cei care au învățat.' } },

  // Cinstea în fiecare zi
  { cap: 4, c: 'B', poza: 'arata', t: 'Cinstea se vede peste tot: la bani, la lucrurile găsite, la joc și la școală.', s: { obiecte: ZI } },
  { c: 'B', poza: 'arata', t: 'La bani: dacă vânzătorul îți dă rest prea mult, îi spui. Altfel, seara i-ar lipsi bani și i-ar pune din buzunarul lui.', s: { obiecte: cu(ZI, 'z1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce găsești nu devine al tău. Un portofel găsit pe stradă îl dai unui părinte, care îl duce la poliție. Un lucru găsit la școală îl duci la învățătoare sau la secretariat.', s: { obiecte: GASIT } },
  { c: 'B', poza: 'arata', t: 'La joc, copilul cinstit recunoaște când a atins mingea cu mâna și nu mută pionul pe ascuns. Un joc câștigat prin trișat nu e o victorie adevărată.', s: { obiecte: cu(ZI, 'z3', { lumina: true }) } },
  { c: 'B', q: { text: 'Primești la magazin rest cu 5 lei mai mult. Ce faci?', rostit: 'Primești la magazin rest cu cinci lei mai mult. Ce faci?', var: ['îi dau înapoi', 'îi păstrez, e greșeala lor', 'cumpăr bomboane cu ei'], corect: 'îi dau înapoi', bine: 'Corect! Altfel, vânzătorul ar plăti din banii lui.', rau: 'Chiar dacă greșeala nu e a ta, banii nu sunt ai tăi. Îi dai înapoi.' } },
  { c: 'B', q: { text: 'Găsești o căciulă pe holul școlii. Ce faci?', var: ['o duc la învățătoare sau la secretariat', 'o iau acasă', 'o arunc la gunoi'], corect: 'o duc la învățătoare sau la secretariat', bine: 'Corect! Acolo o va căuta proprietarul.', rau: 'Căciula nu e a ta, iar cineva o caută. O duci la învățătoare sau la secretariat.' }, s: { obiecte: GASIT } },
  { c: 'B', q: { text: 'Ai atins mingea cu mâna, dar arbitrul n-a văzut. Ce faci?', var: ['recunosc', 'tac și joc mai departe', 'dau vina pe altul'], corect: 'recunosc', bine: 'Foarte frumos! Un joc câștigat corect valorează mai mult.', rau: 'Dacă taci sau dai vina pe altul, câștigi prin necinste. Recunoști și jocul rămâne corect.' } },

  // De ce contează cinstea
  { cap: 5, c: 'B', poza: 'arata', t: 'De ce contează cinstea? Pentru că aduce încredere. Într-o clasă de oameni cinstiți îți lași ghiozdanul fără grijă, împrumuți cărți și ai prieteni pe care te bizui.', s: { obiecte: INCREDERE } },
  { c: 'B', poza: 'arata', t: 'Cel necinstit poate câștiga ceva pe moment, dar pierde încrederea celorlalți, iar încrederea se câștigă greu înapoi. Proverbul spune: Minciuna are picioare scurte. Adică, adevărul iese până la urmă la iveală.', s: { obiecte: PROVERBE } },
  { c: 'B', poza: 'arata', t: 'Alt proverb spune: Cine fură azi un ou, mâine va fura un bou. Cine se obișnuiește cu necinstea în lucruri mici ajunge s-o facă și în lucruri mari.', s: { obiecte: cu(PROVERBE, ['p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: cinstea îți aduce liniște. Ai conștiința împăcată și nu-ți e teamă că se va afla ceva.', s: { obiecte: [ob('li', '😌', 'conștiința împăcată', 312, 150, 120)] } },
  { c: 'B', q: { text: 'Ce pierde cel necinstit?', var: ['încrederea celorlalți', 'nimic', 'doar timp'], corect: 'încrederea celorlalți', bine: 'Bravo! Iar încrederea se câștigă greu înapoi.', rau: 'Cel necinstit poate câștiga ceva pe moment, dar pierde încrederea celorlalți.' }, s: { obiecte: INCREDERE } },
  { c: 'B', q: { text: 'Ce înseamnă Minciuna are picioare scurte?', var: ['adevărul iese până la urmă la iveală', 'mincinoșii sunt scunzi', 'minciuna aleargă repede'], corect: 'adevărul iese până la urmă la iveală', bine: 'Corect! O minciună nu ține mult.', rau: 'Proverbul nu e despre picioare. Spune că minciuna nu ține mult: adevărul iese la iveală.' }, s: { obiecte: PROVERBE } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care sunt cinstite și care nu?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Cartea dată înapoi, restul spus la casă și mingea dusă la secretariat sunt cinstite. Pionul mutat pe ascuns și tema copiată nu.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Tema copiată are două necinstiri: copiatul și minciuna că e a ta.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'La un joc, colegul tău mută pionul pe ascuns. Ce îi spui?', var: ['hai să jucăm corect', 'mut și eu pe ascuns', 'nu-i spun nimic'], corect: 'hai să jucăm corect', bine: 'Bravo! Un joc e frumos doar dacă e corect pentru toți.', rau: 'Dacă trișezi și tu sau taci, jocul nu mai e corect. Îi spui, prietenos, să jucați corect.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Acum, capcanele: scuzele pe care și le spune cel necinstit. Prima: Am găsit, e al meu! Nu. Un lucru pierdut are un proprietar care îl caută. A doua: E un lucru mic! Cinstea nu are mărime.', s: { obiecte: SCUZE } },
  { c: 'B', poza: 'gandeste', t: 'A treia: E al școlii! Cărțile bibliotecii și mingile de la sport sunt ale tuturor. Dacă le strici sau le iei, le iei de la toți. A patra: Toți trișează! Nu toți. Și chiar dacă ar fi mulți, trișatul rămâne necinste.', s: { obiecte: cu(SCUZE, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Iei acasă creioanele colorate ale clasei. Nu sunt ale nimănui anume. E cinstit?', var: ['nu, sunt ale tuturor', 'da, nu sunt ale cuiva'], corect: 'nu, sunt ale tuturor', bine: 'Corect! Lucrurile comune sunt ale tuturor colegilor.', rau: 'Lucrurile clasei sunt ale tuturor. Dacă le iei acasă, le iei de la toți colegii.' } },
  { c: 'B', poza: 'gandeste', t: 'A cincea: L-am luat doar împrumut! Un împrumut se cere. Dacă iei fără să întrebi, proprietarul îl caută îngrijorat. A șasea: O minciună mică, să scap! Și ea e o minciună și strică încrederea.', s: { obiecte: cu(SCUZE, ['s5', 's6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Iei mingea clasei vecine fără să întrebi și o aduci înapoi la final. E cinstit?', var: ['nu, trebuia să cer voie', 'da, am adus-o înapoi'], corect: 'nu, trebuia să cer voie', bine: 'Corect! Un împrumut se cere, nu se ia.', rau: 'Chiar dacă ai adus-o înapoi, colegii au căutat-o îngrijorați. Un împrumut se cere.' } },
  { c: 'B', q: { text: 'N-ai făcut tema și îi spui învățătoarei că ai uitat caietul acasă. Ce este asta?', var: ['o minciună, deci necinste', 'o scuză bună', 'sinceritate'], corect: 'o minciună, deci necinste', bine: 'Corect. Sincer ar fi să spui că n-ai făcut tema și s-o faci cât mai repede.', rau: 'Caietul nu era uitat acasă, ci tema nu era făcută. Asta e o minciună. Sincer este să spui adevărul.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Și Ioana? N-a pus cartea pe raft pe ascuns. A dus-o bibliotecarei și i-a spus adevărul. Împreună cu mama, a cumpărat o carte nouă pentru bibliotecă.', s: { obiecte: CARTE } },
  { c: 'B', poza: 'arata', t: 'Ioana a urmat pașii prin care repari o necinstire sau o pagubă: recunoști, dai înapoi, îți ceri iertare și repari paguba.', s: { obiecte: REPAR } },
  { c: 'B', q: { text: 'Ai luat acasă, fără să întrebi, o carioca a colegului. Ce faci a doua zi?', var: ['i-o dau înapoi și îmi cer iertare', 'o ascund', 'o arunc, să nu afle'], corect: 'i-o dau înapoi și îmi cer iertare', bine: 'Foarte bine! Ai reparat greșeala și ai păstrat încrederea colegului.', rau: 'Dacă o ascunzi sau o arunci, necinstea crește. O dai înapoi și îți ceri iertare.' }, s: { obiecte: REPAR } },
  { c: 'B', poza: 'arata', t: 'O idee pentru clasa ta: o cutie cu obiecte găsite. Ce găsește cineva pune în cutie, iar cine a pierdut ceva se uită întâi acolo.', s: { obiecte: CUTIA } },
  { c: 'B', q: { text: 'Găsești o pereche de mănuși în clasă. Unde le pui?', var: ['în cutia cu obiecte găsite', 'în ghiozdanul meu', 'pe jos, unde erau'], corect: 'în cutia cu obiecte găsite', bine: 'Bravo! Acolo le va căuta proprietarul.', rau: 'În ghiozdanul tău nu le va găsi nimeni, iar pe jos se pot pierde. Le pui în cutia cu obiecte găsite.' }, s: { obiecte: CUTIA } },
  { c: 'C', poza: 'bucuros', t: 'Mâine propun cutia doamnei învățătoare! Și duc înapoi cartea de povești pe care o am de la vecina noastră.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Cinstea: nu iau ce nu e al meu, spun adevărul, îmi țin promisiunile.', 'Sinceritatea: spun adevărul și îmi recunosc greșelile.', 'Necinstea: furtul, minciuna, înșelăciunea, trișatul, copiatul.', 'Ce găsesc dau înapoi: prin părinți, la școală sau la poliție.', 'Cinstea aduce încredere. Minciuna are picioare scurte.', 'Cinstea nu are mărime. Lucrurile comune sunt ale tuturor.', 'Dacă am greșit: recunosc, dau înapoi, îmi cer iertare, repar.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Cinste: purtare corectă, fără să iei ce nu e al tău.', 'Sinceritate: să spui adevărul.', 'Înșelăciune: să păcălești pe cineva ca să câștigi ceva.', 'Încredere: siguranța că te poți bizui pe cineva.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Omul cinstit nu ia ce nu e al lui, spune adevărul, dă înapoi ce găsește și ce împrumută, joacă corect și își ține promisiunile.',
    'Sinceritatea face parte din cinste: spun adevărul și îmi recunosc greșelile.',
    'Necinstea are multe fețe: furtul, minciuna, înșelăciunea, trișatul, copiatul, păstrarea lucrurilor găsite, luatul fără să întreb.',
    'Lucrurile găsite le dau înapoi: prin părinți, la poliție, la învățătoare sau la secretariatul școlii.',
    'Cinstea aduce încredere. Cel necinstit pierde încrederea celorlalți.',
    'Cinstea nu are mărime: „Cine fură azi un ou, mâine va fura un bou.” „Minciuna are picioare scurte.”',
    'Dacă am greșit: recunosc, dau înapoi, îmi cer iertare și repar paguba.',
  ],
  cuvinte: [
    { cuvant: 'cinste', sens: 'purtare corectă: nu iei ce nu e al tău și spui adevărul' },
    { cuvant: 'sinceritate', sens: 'să spui adevărul, chiar când e greu' },
    { cuvant: 'înșelăciune', sens: 'să păcălești pe cineva ca să câștigi ceva' },
    { cuvant: 'încredere', sens: 'siguranța că te poți bizui pe cineva' },
  ],
  intrebari: [
    { q: 'Ce faci dacă găsești un portofel pe stradă?', r: 'Îl dau unui părinte, care îl duce la poliție sau caută proprietarul.' },
    { q: 'Numește trei fapte necinstite.', r: 'De exemplu: furtul, minciuna, trișatul (sau copiatul, înșelăciunea).' },
    { q: 'Ce înseamnă „Minciuna are picioare scurte”?', r: 'Adevărul iese până la urmă la iveală.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Omul cinstit nu ia ce nu e al lui, spune adevărul și dă înapoi ce găsește și ce împrumută.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care faptă este cinstită?', null, 'dau înapoi portofelul găsit', ['păstrez banii găsiți', 'iau fără să cer']),
    e('Care este opusul cinstei?', null, 'necinstea', ['respectul', 'curajul'], 'Necinstea este opusul cinstei.'),
    e('Să spui adevărul, chiar când e greu, se numește...', null, 'sinceritate', ['înșelăciune', 'trișat'], 'Sinceritatea face parte din cinste.'),
    e('Găsești o minge pe holul școlii. Unde o duci?', null, 'la învățătoare sau la secretariat', ['acasă', 'la gunoi'], 'Acolo o va căuta proprietarul.'),
    e('Să încalci pe ascuns regulile jocului se numește...', null, 'trișat', ['sinceritate', 'cinste'], 'Copiatul este trișatul de la școală.'),
    // mediu
    e('Ce pierde cel care minte și trișează?', null, 'încrederea celorlalți', ['nimic', 'doar un joc'], 'Încrederea se câștigă greu înapoi.'),
    e('Completează proverbul: Cine fură azi un ou...', null, 'mâine va fura un bou', ['mâine va avea o găină', 'nu pățește nimic'], 'Necinstea mică duce la necinste mare.'),
    e('Primești rest prea mult la magazin. Ce faci?', null, 'îl dau înapoi', ['îl păstrez', 'cumpăr ceva cu el'], 'Altfel, vânzătorul ar plăti din banii lui.'),
    e('Ai împrumutat o carte de la un prieten. Ce e cinstit?', null, 'o dau înapoi la timp, întreagă', ['o păstrez', 'o dau altcuiva'], 'Cartea nu e a ta.'),
    e('Ce înseamnă „Minciuna are picioare scurte”?', null, 'adevărul iese la iveală', ['minciuna fuge repede', 'nu înseamnă nimic'], 'O minciună nu ține mult.'),
    // de gândire
    e('Iei mingea colegului fără să întrebi și o aduci înapoi. E cinstit?', null, 'nu, un împrumut se cere', ['da, am adus-o înapoi'], 'Cine ia fără să întrebe îl face pe proprietar să se îngrijoreze.'),
    e('Creioanele clasei nu sunt ale nimănui anume. Le pot lua acasă?', null, 'nu, sunt ale tuturor', ['da, nu sunt ale cuiva'], 'Lucrurile comune sunt ale tuturor colegilor.'),
    e('Ai stricat din greșeală cartea bibliotecii. Ce e cinstit?', null, 'spun adevărul și repar paguba', ['o pun la loc pe ascuns', 'spun că era deja stricată'], 'Recunosc, îmi cer iertare și repar.'),
    e('De ce e necinstit să copiezi la test?', null, 'iei o notă pentru munca altuia', ['pentru că testul e greu', 'nu e necinstit'], 'Copiatul e trișatul de la școală.'),
  ];
}
