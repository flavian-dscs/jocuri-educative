// Educație civică, clasa a IV-a (varianta Integrală): Țara natală și, după caz, țara în care locuim — toată lecția de la
// școală, spusă concis. Ce știm deja: locurile de apartenență, de la casă la țară. Țara natală și localitatea natală;
// patria, strămoșii. România: sud-estul Europei, capitala, limba oficială, moneda, Carpații, Dunărea, Marea Neagră,
// vecinii, regiunile istorice. Poporul român; comunitățile care trăiesc în România (cetățeni români, cu limba și
// tradițiile lor); cetățenia: drepturi și îndatoriri, primită de obicei de la părinți, actele, două cetățenii,
// compatrioții. Țara în care locuim: românii de pretutindeni, copiii veniți din alte țări; exersăm cu trei copii. Ce ne
// leagă de țară; respectăm legile țării care ne găzduiește și păstrăm limba familiei; harta familiei. Capcane: țara natală
// nu se schimbă, nu încetezi să fii român dacă pleci, locul nașterii nu hotărăște singur cetățenia, colegul venit din
// altă țară e de-al nostru. Varianta De bază: cl4-civica-tara-natala. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-tara-natala-integral', baza: 'cl4-civica-tara-natala', titlu: 'Țara natală (și țara în care locuim)', icon: '🗺️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/tari-orase/', programa: ['4-civica-tara-natala'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Țara natală și patria', 'România, țara noastră', 'Poporul și cetățenia', 'Țara în care locuim', 'Ce ne leagă de țară', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim și Ce știm deja
const START = [ob('s1', '👶', 'țara natală', 160, 150, 110), ob('s2', '🏡', 'țara în care locuim', 464, 150, 110)];
const CERCURI = [
  et('c1', '🏡 casa', 312, 45, '#e5e7eb', 21), et('c2', '🏘️ localitatea', 312, 100, '#bbf7d0', 21), et('c3', '🗺️ județul', 312, 155, '#fde68a', 21),
  et('c4', '🇷🇴 ȚARA: cel mai mare loc de apartenență', 312, 225, '#bfdbfe', 20), et('c5', 'țara cuprinde județele', 312, 300, '#fffbea', 19),
];

// Țara natală și patria
const NATALA = [ob('n1', '👶', 'aici m-am născut', 160, 130, 100), ob('n2', '🏘️', 'localitatea natală', 464, 130, 100),
  et('n3', 'ȚARA NATALĂ: țara în care m-am născut', 312, 280, '#fde68a', 20), et('n4', 'natal ← naștere', 312, 330, '#fffbea', 18)];
const PATRIA = [ob('p1', '❤️', 'patria', 160, 130, 100), ob('p2', '👴', 'strămoșii', 464, 130, 100),
  et('p3', 'PATRIA: țara de care mă simt legat', 312, 270, '#fde68a', 21), et('p4', 'STRĂMOȘII: cei din familie care au trăit demult', 312, 325, '#fffbea', 17)];

// România
const ROMANIA = [
  et('r1', '📍 în sud-estul Europei', 312, 45, '#e5e7eb', 21), et('r2', '🏛️ capitala: București', 312, 100, '#bfdbfe', 21),
  et('r3', '🗣️ limba oficială: româna', 312, 155, '#fde68a', 21), et('r4', '🪙 moneda: leul', 312, 210, '#fffbea', 21),
  et('r5', '🏔️ Carpații · 🌊 Dunărea · ⚓ Marea Neagră', 312, 280, '#bbf7d0', 19),
];
const VECINI = [
  et('v1', 'Ucraina', 160, 60, '#e5e7eb', 22), et('v2', 'Republica Moldova', 464, 60, '#e5e7eb', 22),
  et('v3', 'Bulgaria', 160, 130, '#e5e7eb', 22), et('v4', 'Serbia', 464, 130, '#e5e7eb', 22), et('v5', 'Ungaria', 312, 200, '#e5e7eb', 22),
  et('v6', 'vecinii României', 312, 290, '#fde68a', 23),
];
const REGIUNI = [et('g0', 'Regiunile istorice ale României', 312, 50, '#fde68a', 21),
  et('g1', 'Muntenia, Oltenia, Dobrogea,', 312, 120, '#fffbea', 20), et('g2', 'Moldova, Bucovina, Transilvania,', 312, 175, '#fffbea', 20), et('g3', 'Banat, Crișana, Maramureș', 312, 230, '#fffbea', 20),
  et('g4', 'Toate, împreună, alcătuiesc țara.', 312, 310, '#bbf7d0', 21)];

// Poporul și cetățenia
const POPOR = [ob('o1', '🗣️', 'aceeași limbă', 130, 130, 84), ob('o2', '📜', 'aceeași istorie', 312, 130, 84), ob('o3', '🎶', 'tradiții asemănătoare', 494, 130, 84),
  et('o4', 'POPORUL ROMÂN', 312, 290, '#fde68a', 26)];
const COMUNITATI = [et('m1', 'maghiari, romi, germani, ucraineni,', 312, 70, '#fffbea', 20), et('m2', 'turci, tătari, lipoveni și alții', 312, 125, '#fffbea', 20),
  et('m3', 'sunt și ei cetățeni români', 312, 215, '#bbf7d0', 22), et('m4', 'își păstrează limba și tradițiile', 312, 280, '#bfdbfe', 21)];
const CETATENIE = [et('t1', 'CETĂȚENIA', 312, 45, '#bfdbfe', 26), ob('t2', '🧑', 'cetățeanul', 160, 150, 90), { k: 't3', w: '⟷', m: 50, x: 312, y: 150 }, ob('t4', '🏛️', 'statul', 464, 150, 90),
  et('t5', 'DREPTURI: la învățătură, la sănătate', 312, 270, '#bbf7d0', 19), et('t6', 'ÎNDATORIRI: respect legile', 312, 325, '#fde68a', 19)];
const ACTE = [ob('a1', '📄', 'certificatul de naștere', 130, 130, 84), ob('a2', '🪪', 'cartea de identitate', 312, 130, 84), ob('a3', '📕', 'pașaportul', 494, 130, 84),
  et('a4', 'COMPATRIOȚI: oameni din aceeași țară', 312, 290, '#fde68a', 20)];

// Țara în care locuim
const DEPARTE = [ob('d1', '🇮🇹', 'Italia', 110, 120, 76), ob('d2', '🇪🇸', 'Spania', 250, 120, 76), ob('d3', '🇩🇪', 'Germania', 390, 120, 76), ob('d4', '🌍', 'și multe alte țări', 530, 120, 76),
  et('d5', 'românii de pretutindeni', 312, 270, '#fde68a', 23)];
const DOUA = [et('w1', 'ȚARA NATALĂ', 160, 60, '#fde68a', 22), et('w2', 'ȚARA ÎN CARE LOCUIESC', 464, 60, '#bbf7d0', 22),
  ob('w3', '👶', 'unde m-am născut', 160, 170, 90), ob('w4', '🏡', 'unde trăiesc acum', 464, 170, 90), et('w5', 'Pot ține la amândouă.', 312, 300, '#bfdbfe', 22)];
const COPII = [
  et('k1', 'Maria: născută în Iași, locuiește în Iași.', 312, 70, '#e5e7eb', 19),
  et('k2', 'Andrei: născut în Spania, locuiește în Brașov.', 312, 160, '#e5e7eb', 19),
  et('k3', 'Elena: născută în Cluj, locuiește în Italia.', 312, 250, '#e5e7eb', 19),
];

// Ce ne leagă de țară
const LEAGA = [ob('l1', '🗣️', 'limba', 90, 130, 72), ob('l2', '👨‍👩‍👧', 'oamenii dragi', 240, 130, 72), ob('l3', '🏞️', 'locurile', 390, 130, 72), ob('l4', '🎶', 'istoria, tradițiile', 540, 130, 72)];
const GAZDA = [ob('z1', '⚖️', 'respect legile țării gazdă', 160, 130, 100), ob('z2', '🗣️', 'păstrez limba familiei', 464, 130, 100), et('z3', 'Două țări dragi', 312, 290, '#fde68a', 24)];
const HARTA = ['Unde m-am născut eu?', 'Unde s-au născut părinții?', 'Unde s-au născut bunicii?', 'Unde locuim acum?'];

// Capcane
const NU_SE_SCHIMBA = [ob('x1', '👶', 'țara natală: nu se schimbă', 160, 140, 100), ob('x2', '🧳', 'țara în care locuiesc: se poate schimba', 464, 140, 100)];
const CET_ANDREI = [ob('y1', '🇪🇸', 'născut în Spania', 160, 130, 90), ob('y2', '👩', 'mama: cetățean român', 464, 130, 90), et('y3', 'Andrei este și el cetățean român.', 312, 290, '#bbf7d0', 21)];
const COLEG = [ob('q1', '🧒', 'colegul venit de departe', 160, 140, 100), ob('q2', '🤝', 'îl ajut și mă joc cu el', 464, 140, 100), et('q3', 'În clasă, toți suntem colegi.', 312, 290, '#fde68a', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre țara natală și țara în care locuim: ce este patria, cum arată România, ce înseamnă să fii cetățean și ce ne leagă de o țară.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Nu are fiecare om o singură țară?' },
  { c: 'B', poza: 'arata', t: 'Pentru unii copii, țara în care s-au născut și țara în care locuiesc sunt aceeași. Pentru alții, sunt două țări diferite. Azi vedem de ce.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat că aparținem unor locuri, ca unor cercuri tot mai mari: casa, localitatea, județul. Cel mai mare dintre ele, despre care vorbim azi, este țara.', s: { obiecte: CERCURI } },
  { c: 'B', q: { text: 'Ce cuprinde o țară?', var: ['județele, cu localitățile lor', 'o singură stradă', 'doar capitala'], corect: 'județele, cu localitățile lor', bine: 'Corect! Țara cuprinde județele, iar județele cuprind localitățile.', rau: 'Țara este cel mai mare loc de apartenență. Ea cuprinde județele, cu localitățile lor.' }, s: { obiecte: cu(CERCURI, 'c5', { lumina: true }) } },

  // Țara natală și patria
  { cap: 2, c: 'B', poza: 'arata', t: 'Țara natală este țara în care te-ai născut. La fel, localitatea natală este localitatea în care te-ai născut. Cuvântul natal vine de la naștere.', s: { obiecte: NATALA } },
  { c: 'B', poza: 'arata', t: 'Patria este țara de care te simți legat, țara părinților și a strămoșilor tăi, pe care o iubești. Pentru mulți copii, patria și țara natală sunt aceeași: România.', s: { obiecte: PATRIA } },
  { c: 'C', poza: 'gandeste', t: 'Și strămoșii cine sunt?' },
  { c: 'B', poza: 'arata', t: 'Strămoșii sunt oamenii din familia ta care au trăit cu mult înainte: părinții bunicilor, părinții lor și tot așa, înapoi în timp.', s: { obiecte: cu(PATRIA, ['p2', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este țara natală?', var: ['țara în care m-am născut', 'țara în care merg în vacanță', 'orice țară din Europa'], corect: 'țara în care m-am născut', bine: 'Bravo! Natal vine de la naștere.', rau: 'Țara natală nu e țara din vacanță. Este țara în care te-ai născut.' }, s: { obiecte: NATALA } },

  // România, țara noastră
  { cap: 3, c: 'B', poza: 'arata', t: 'România se află în sud-estul Europei. Capitala ei este municipiul București. Limba oficială este limba română, iar moneda este leul.', s: { obiecte: ROMANIA } },
  { c: 'B', poza: 'arata', t: 'Munții Carpați trec prin mijlocul țării, ca un arc. La sud curge fluviul Dunărea, iar la sud-est țara iese la Marea Neagră. Vecinii României sunt Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria.', s: { obiecte: VECINI } },
  { c: 'B', q: { text: 'Care este limba oficială a României?', var: ['româna', 'engleza', 'germana'], corect: 'româna', bine: 'Corect! Limba română este limba oficială a țării noastre.', rau: 'În România, limba oficială este limba română.' }, s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Care dintre aceste țări este vecină cu România?', var: ['Bulgaria', 'Franța', 'Spania'], corect: 'Bulgaria', bine: 'Bravo! Bulgaria este la sud, dincolo de Dunăre.', rau: 'Franța și Spania sunt departe. Bulgaria este vecină cu România, la sud.' }, s: { obiecte: VECINI } },
  { c: 'B', poza: 'arata', t: 'Țara are și regiuni istorice, cu numele lor vechi: Muntenia, Oltenia, Dobrogea, Moldova, Bucovina, Transilvania, Banat, Crișana și Maramureș. Fiecare are frumusețile și tradițiile ei.', s: { obiecte: REGIUNI } },
  { c: 'B', q: { text: 'Ce fluviu curge la sudul României?', var: ['Dunărea', 'Oltul', 'Mureșul'], corect: 'Dunărea', bine: 'Corect! Dunărea este fluviul care se varsă în Marea Neagră.', rau: 'Oltul și Mureșul sunt râuri. Fluviul de la sud este Dunărea.' }, s: { obiecte: ROMANIA } },

  // Poporul și cetățenia
  { cap: 4, c: 'B', poza: 'arata', t: 'Oamenii care au aceeași limbă, aceeași istorie și tradiții asemănătoare formează un popor. Noi facem parte din poporul român.', s: { obiecte: POPOR } },
  { c: 'B', poza: 'arata', t: 'În România trăiesc și oameni din alte comunități: maghiari, romi, germani, ucraineni, turci, tătari, lipoveni și alții. Și ei sunt cetățeni români și au dreptul să-și păstreze limba și tradițiile.', s: { obiecte: COMUNITATI } },
  { c: 'B', q: { text: 'Un copil maghiar care s-a născut și locuiește în Harghita este...', var: ['cetățean român, ca toți colegii lui', 'un turist', 'un străin'], corect: 'cetățean român, ca toți colegii lui', bine: 'Corect! El este cetățean român și își poate păstra limba și tradițiile.', rau: 'Comunitățile care trăiesc în România sunt formate din cetățeni români, ca toți ceilalți.' }, s: { obiecte: COMUNITATI } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt important: cetățenia. Ea este legătura dintre un om și statul lui. Cetățeanul are drepturi, de exemplu dreptul la învățătură, și îndatoriri, de exemplu să respecte legile. Cetățenia o primim, de obicei, de la părinți.', s: { obiecte: CETATENIE } },
  { c: 'C', poza: 'gandeste', t: 'Și cum arăți că ești cetățean român?' },
  { c: 'B', poza: 'arata', t: 'Prin acte: certificatul de naștere, apoi cartea de identitate și pașaportul. Unii oameni au chiar două cetățenii. Oamenii din aceeași țară se numesc compatrioți.', s: { obiecte: ACTE } },
  { c: 'B', q: { text: 'Ce este cetățenia?', var: ['legătura dintre un om și statul lui', 'o carte de istorie', 'un oraș mare'], corect: 'legătura dintre un om și statul lui', bine: 'Bravo! Cetățenia aduce drepturi și îndatoriri.', rau: 'Cetățenia este legătura dintre un om și statul lui, cu drepturi și îndatoriri.' }, s: { obiecte: CETATENIE } },
  { c: 'B', q: { text: 'Care este o îndatorire a cetățeanului?', var: ['să respecte legile', 'să nu meargă la școală', 'să strice bunurile tuturor'], corect: 'să respecte legile', bine: 'Corect! Legile sunt regulile care ne ajută să trăim bine împreună.', rau: 'Cetățeanul are datoria să respecte legile. Celelalte variante fac rău tuturor.' }, s: { obiecte: cu(CETATENIE, 't6', { lumina: true }) } },

  // Țara în care locuim
  { cap: 5, c: 'B', poza: 'arata', t: 'Mulți români trăiesc acum în alte țări, cu familiile lor: în Italia, în Spania, în Germania și în multe alte locuri. Îi numim românii de pretutindeni. Copiii lor învață acolo limba locului și, adesea, și româna.', s: { obiecte: DEPARTE } },
  { c: 'B', poza: 'arata', t: 'Alți copii s-au născut în altă țară și au venit să locuiască în România. Pentru toți aceștia, țara natală și țara în care locuiesc sunt diferite. Și e foarte bine așa: poți ține la amândouă.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt trei copii. Pentru fiecare, spune care este țara natală și unde locuiește acum.', s: { obiecte: COPII } },
  { c: 'C', poza: 'gandeste', t: 'Maria s-a născut și locuiește în România. Andrei s-a născut în Spania, dar locuiește în România. Elena s-a născut în România, dar locuiește în Italia.' },
  { c: 'B', q: { text: 'Care este țara natală a lui Andrei?', var: ['Spania', 'România'], corect: 'Spania', bine: 'Corect! Andrei s-a născut în Spania, iar acum locuiește în România.', rau: 'Țara natală este țara în care te-ai născut. Andrei s-a născut în Spania.' }, s: { obiecte: cu(COPII, 'k2', { lumina: true }) } },
  { c: 'B', q: { text: 'Pentru care copil țara natală și țara în care locuiește sunt aceeași?', var: ['Maria', 'Andrei', 'Elena'], corect: 'Maria', bine: 'Bravo! Maria s-a născut în România și locuiește tot aici.', rau: 'Andrei și Elena au câte două țări. Doar Maria s-a născut și locuiește în aceeași țară.' }, s: { obiecte: COPII } },

  // Ce ne leagă de țară
  { cap: 6, c: 'B', poza: 'arata', t: 'Ce ne leagă de o țară? Limba pe care o vorbim, oamenii dragi, locurile pe care le cunoaștem, istoria și tradițiile pe care le ținem.', s: { obiecte: LEAGA } },
  { c: 'B', poza: 'arata', t: 'Oriunde am locui, respectăm legile și obiceiurile țării care ne găzduiește. Și, în același timp, putem păstra limba și tradițiile familiei. Așa, un copil poate avea două țări dragi.', s: { obiecte: GAZDA } },
  { c: 'B', q: { text: 'Familia ta se mută în altă țară. Ce faci acolo?', var: ['respect legile și păstrez limba familiei', 'uit limba română', 'nu respect regulile de acolo'], corect: 'respect legile și păstrez limba familiei', bine: 'Corect! Respecți țara care te găzduiește și îți păstrezi limba.', rau: 'Legile țării gazdă se respectă, iar limba familiei o poți păstra. Nu trebuie să alegi.' }, s: { obiecte: GAZDA } },
  { c: 'B', q: { text: 'Ce te leagă de țara ta?', var: ['limba, oamenii, locurile, tradițiile', 'doar o hartă', 'nimic, dacă nu locuiesc acolo'], corect: 'limba, oamenii, locurile, tradițiile', bine: 'Bravo! Aceste legături rămân, oriunde ai fi.', rau: 'De țara ta te leagă limba, oamenii dragi, locurile și tradițiile, chiar și de departe.' }, s: { obiecte: LEAGA } },
  { c: 'B', poza: 'arata', t: 'Fă și tu harta familiei: întreabă-i pe părinți și pe bunici unde s-au născut. Fiecare poveste de familie e o bucățică din povestea țării.', s: { obiecte: [ob('hf', '🗺️', 'harta familiei', 312, 70, 80)], creta: HARTA, cretaY: 140 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: țara natală nu se schimbă niciodată, pentru că te-ai născut o singură dată. Țara în care locuiești, în schimb, se poate schimba.', s: { obiecte: NU_SE_SCHIMBA, creta: [] } },
  { c: 'B', q: { text: 'Elena locuiește de trei ani în Italia. Și-a schimbat țara natală?', var: ['nu, țara natală nu se schimbă', 'da, acum e Italia'], corect: 'nu, țara natală nu se schimbă', bine: 'Corect! Elena s-a născut în România. Asta rămâne mereu așa.', rau: 'Elena și-a schimbat doar țara în care locuiește. Țara natală rămâne România.' }, s: { obiecte: NU_SE_SCHIMBA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că, dacă pleci în altă țară, nu mai ești român. Elena vorbește româna cu familia și ține tradițiile de acasă. În același timp, se simte bine în Italia.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: locul nașterii nu hotărăște singur cetățenia. Andrei s-a născut în Spania, dar mama lui e cetățean român, așa că și Andrei este cetățean român.', s: { obiecte: CET_ANDREI } },
  { c: 'B', q: { text: 'Un copil s-a născut în Germania, din părinți români. Ce cetățenie are, de obicei?', var: ['cetățenia română, de la părinți', 'nicio cetățenie', 'doar cetățenia unui oraș'], corect: 'cetățenia română, de la părinți', bine: 'Bravo! Cetățenia o primim, de obicei, de la părinți.', rau: 'Cetățenia o primim, de obicei, de la părinți. Copilul este cetățean român.' }, s: { obiecte: CET_ANDREI } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că un coleg venit din altă țară nu e de-al nostru. În clasă, toți copiii sunt colegi. Copilul venit de departe are nevoie de prieteni, ca să învețe limba și să se simtă acasă.', s: { obiecte: COLEG } },
  { c: 'B', q: { text: 'O colegă nouă, venită din altă țară, nu știe încă bine româna. Ce faci?', var: ['o ajut și mă joc cu ea', 'râd când greșește', 'o las singură'], corect: 'o ajut și mă joc cu ea', bine: 'Bravo! Așa învață mai repede limba și se simte acasă.', rau: 'Râsul și singurătatea o întristează. O ajuți și te joci cu ea.' }, s: { obiecte: COLEG } },
  { c: 'C', poza: 'bucuros', t: 'Diseară o întreb pe bunica unde s-a născut. Poate are și ea o poveste!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre țara natală și țara în care locuim.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Țara natală: țara în care m-am născut. Nu se schimbă.', 'Patria: țara de care mă simt legat, a părinților și a strămoșilor.', 'România: în sud-estul Europei, capitala București, limba română, moneda leul.', 'Vecinii: Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria.', 'Cetățenia: legătura dintre om și stat, cu drepturi și îndatoriri.', 'Uneori locuim în altă țară decât țara natală și putem ține la amândouă.', 'Respectăm legile țării în care trăim și păstrăm limba familiei.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['natal: de la naștere (țara natală, localitatea natală)', 'patrie: țara de care te simți legat', 'strămoși: cei din familie care au trăit demult', 'popor: oameni cu aceeași limbă și istorie', 'cetățenie: legătura dintre un om și statul lui', 'compatrioți: oameni din aceeași țară'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Țara natală este țara în care te-ai născut; ea nu se schimbă niciodată.',
    'Patria este țara de care te simți legat, țara părinților și a strămoșilor tăi.',
    'România se află în sud-estul Europei; capitala este Bucureștiul, limba oficială este româna, moneda este leul.',
    'Vecinii României: Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria. Are Carpații, Dunărea și Marea Neagră.',
    'Cetățenia este legătura dintre un om și statul lui, cu drepturi și îndatoriri; o primim de obicei de la părinți.',
    'În România trăiesc și maghiari, romi, germani, ucraineni, turci și alții: toți sunt cetățeni români.',
    'Țara natală și țara în care locuim pot fi diferite; putem ține la amândouă.',
    'Oriunde trăim, respectăm legile țării care ne găzduiește și păstrăm limba și tradițiile familiei.',
  ],
  cuvinte: [
    { cuvant: 'țară natală', sens: 'țara în care te-ai născut' },
    { cuvant: 'patrie', sens: 'țara de care te simți legat, a părinților și a strămoșilor' },
    { cuvant: 'strămoși', sens: 'oamenii din familie care au trăit cu mult înainte' },
    { cuvant: 'popor', sens: 'oameni cu aceeași limbă, aceeași istorie și tradiții asemănătoare' },
    { cuvant: 'cetățenie', sens: 'legătura dintre un om și statul lui' },
    { cuvant: 'compatrioți', sens: 'oameni din aceeași țară' },
  ],
  intrebari: [
    { q: 'Ce este țara natală?', r: 'Țara în care te-ai născut.' },
    { q: 'Numește trei vecini ai României.', r: 'De exemplu: Bulgaria, Ungaria, Serbia (sau Ucraina, Republica Moldova).' },
    { q: 'Ce poate face un copil român care locuiește în altă țară?', r: 'Respectă legile țării gazdă și păstrează limba și tradițiile familiei.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Țara natală este țara în care te-ai născut.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Țara natală este țara...', null, 'în care m-am născut', ['pe care o vizitez în vacanță', 'cea mai mare din Europa']),
    e('Care este capitala României?', null, 'București', ['Cluj-Napoca', 'Constanța'], 'Capitala României este municipiul București.'),
    e('Care este moneda României?', null, 'leul', ['euro', 'dolarul'], 'În România plătim în lei.'),
    e('În ce parte a Europei se află România?', null, 'în sud-est', ['în nord', 'în vest'], 'România se află în sud-estul Europei.'),
    // mediu
    e('Ce este cetățenia?', null, 'legătura dintre om și statul lui', ['un oraș mare', 'o carte de istorie'], 'Cetățenia aduce drepturi și îndatoriri.'),
    e('Care dintre aceste țări este vecină cu România?', null, 'Ungaria', ['Italia', 'Grecia'], 'Vecinii: Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria.'),
    e('Cum se numesc oamenii din aceeași țară?', null, 'compatrioți', ['consăteni', 'străini'], 'Compatrioții sunt din aceeași țară, consătenii din același sat.'),
    e('Strămoșii sunt...', null, 'cei din familie care au trăit demult', ['vecinii de bloc', 'colegii de clasă'], 'Părinții bunicilor și cei dinaintea lor sunt strămoși.'),
    e('Care este o regiune istorică a României?', null, 'Oltenia', ['Toscana', 'Bavaria'], 'Muntenia, Oltenia, Moldova, Transilvania, Dobrogea și altele.'),
    // de gândire
    e('Un copil s-a născut în Germania și locuiește în Arad. Țara lui natală este...', null, 'Germania', ['România', 'Arad'], 'Țara natală este țara în care te-ai născut.'),
    e('Te muți în altă țară. Țara ta natală...', null, 'rămâne aceeași', ['se schimbă', 'dispare'], 'Te-ai născut o singură dată, așa că țara natală nu se schimbă.'),
    e('Un coleg nou, venit din altă țară, nu vorbește bine româna. Ce faci?', null, 'îl ajut să învețe', ['râd de el', 'nu vorbesc cu el'], 'Un prieten îl ajută să se simtă acasă.'),
    e('Ana locuiește în Spania. Cum își păstrează legătura cu România?', null, 'vorbește româna și ține tradițiile familiei', ['uită limba română', 'nu mai vorbește cu bunicii'], 'Limba și tradițiile ne leagă de țară, oriunde am fi.'),
  ];
}
