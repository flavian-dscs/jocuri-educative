// Educație civică, clasa a IV-a (varianta Integrală): Cum ne comportăm în familie și la școală — toată lecția de la
// școală, spusă concis. Ce știm deja: comportamentul (fapte și vorbe), normele morale și de politețe, viața morală de zi
// cu zi. Familia: membrii, familia ca echipă, drepturi și îndatoriri, îndatoririle copilului. Cum ne purtăm în familie:
// cu părinții, bunicii și frații, cuvintele politeței, cerem voie și spunem unde mergem, spunem ce simțim fără să
// jignim, ne cerem iertare și reparăm. La școală: drepturi și îndatoriri, regulamentul școlii, punctualitatea, la oră,
// în pauză, la cantină, la bibliotecă, bunurile școlii (manualele). Colegi și adulți din școală: colegialitatea, respect
// pentru tot personalul. Exersăm: sortăm comportamente; capcane: „acasă pot fi oricum”, „ajut doar când mi se cere”, cele
// două fețe, „treburile casei sunt ale părinților”; aplicăm: dimineața fără grabă, sfatul familiei.
// Întâmplare originală: „O zi cu Sebi”. Varianta De bază: cl4-civica-comportament-familie-scoala. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportament-familie-scoala-integral', baza: 'cl4-civica-comportament-familie-scoala', titlu: 'Cum ne comportăm în familie și la școală', icon: '🏠', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportament-familie-scoala'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Familia, o echipă', 'Cum ne purtăm în familie', 'Cum ne purtăm la școală', 'Colegi și adulți din școală', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim
const START = [ob('casa', '🏠', 'familia', 200, 150, 120), ob('scoala', '🏫', 'școala', 430, 150, 120)];
const DIMINEATA = [ob('sebi', '🧒', 'Sebi', 120, 150, 100), ob('sora', '👧', 'Ilinca, sora mică', 290, 150, 76), ob('ceas', '⏰', 'toți se grăbesc', 460, 100, 60), ob('mic', '🥣', 'micul dejun', 460, 240, 60)];

// Ce știm deja
const COMPORT = [et('c1', 'COMPORTAMENTUL = cum ne purtăm', 312, 60, '#fde68a', 22), ob('c2', '🏃', 'ce facem', 200, 170, 80), ob('c3', '💬', 'ce spunem', 430, 170, 80), et('c4', 'după normele morale și de politețe', 312, 300, '#bbf7d0', 20)];

// Familia, o echipă
const MEMBRI = [ob('m1', '👨‍👩‍👧', 'părinți și copii', 130, 120, 90), ob('m2', '👵', 'bunici', 312, 120, 80), ob('m3', '🧑‍🤝‍🧑', 'unchi, mătuși, veri', 494, 120, 80), et('m4', 'FAMILIA: primul grup din care facem parte', 312, 280, '#fde68a', 20)];
const ECHIPA = [ob('fam', '👨‍👩‍👧‍👦', 'familia: o echipă', 312, 100, 110), et('dr', 'DREPTURI: grijă, iubire, ajutor', 312, 230, '#bbf7d0', 22), et('in', 'ÎNDATORIRI: fiecare face partea lui', 312, 295, '#fde68a', 22)];
const SARCINI = [ob('s1', '📒', 'temele', 90, 140, 70), ob('s2', '🧸', 'lucrurile mele', 240, 140, 70), ob('s3', '🍽️', 'pun masa', 390, 140, 70), ob('s4', '🪴', 'ud florile', 540, 140, 70), et('s5', 'pe măsura puterilor mele', 312, 280, '#fffbea', 21)];

// Cum ne purtăm în familie
const FAMILIE = [
  et('f1', '👵 părinți, bunici: vorbesc politicos, ascult', 312, 45, '#dcfce7', 19), et('f2', '👧 frați: împart, îl apăr pe cel mic', 312, 105, '#dcfce7', 19),
  et('f3', '🙏 te rog, mulțumesc, poftă bună', 312, 165, '#dcfce7', 19), et('f4', '🚪 cer voie, spun unde merg', 312, 225, '#dcfce7', 19),
  et('f5', '💬 spun ce simt, fără țipete', 312, 285, '#dcfce7', 19),
];
const SIMT = [et('s1', 'Sunt supărat pentru că...', 312, 100, '#bfdbfe', 26), et('s2', 'Aș vrea să...', 312, 180, '#bfdbfe', 26), et('s3', 'Spun ce simt, nu jignesc.', 312, 280, '#bbf7d0', 22)];
const IERTARE = [ob('s', '🧒', 'Sebi', 200, 150, 100), ob('i', '👧', 'Ilinca', 420, 150, 100), et('r', 'Îmi pare rău + repar', 312, 290, '#bbf7d0', 24)];

// Cum ne purtăm la școală
const ELEV = [ob('e1', '🧑‍🎓', 'elevul', 160, 130, 100), ob('e2', '📜', 'regulamentul școlii', 464, 130, 100), et('e3', 'DREPTURI: să învăț, să fiu respectat, în siguranță', 312, 260, '#bbf7d0', 17), et('e4', 'ÎNDATORIRI: vin la timp, învăț, respect regulile', 312, 315, '#fde68a', 17)];
const ORA = [ob('o1', '⏰', 'ajung la timp', 90, 140, 70), ob('o2', '👋', 'salut', 240, 140, 70), ob('o3', '🙋', 'ridic mâna', 390, 140, 70), ob('o4', '👂', 'ascult, lucrez', 540, 140, 70), et('o5', 'nu-i deranjez pe ceilalți', 312, 280, '#fffbea', 21)];
const LOCURI = [
  et('l1', '⚽ PAUZA', 104, 50, '#bbf7d0', 20), et('l2', '🍽️ CANTINA', 312, 50, '#bbf7d0', 20), et('l3', '📚 BIBLIOTECA', 520, 50, '#bbf7d0', 20),
  et('a1', 'joc în siguranță', 104, 130, '#dcfce7', 17), et('a2', 'nu alerg pe scări', 104, 190, '#dcfce7', 17), et('a3', 'chem pe toți', 104, 250, '#dcfce7', 17),
  et('b1', 'aștept la rând', 312, 130, '#dcfce7', 17), et('b2', 'vorbesc încet', 312, 190, '#dcfce7', 17), et('b3', 'las curat', 312, 250, '#dcfce7', 17),
  et('c1', 'păstrez liniștea', 520, 130, '#dcfce7', 17), et('c2', 'am grijă de cărți', 520, 190, '#dcfce7', 17), et('c3', 'le aduc la timp', 520, 250, '#dcfce7', 17),
];
const BUNURI = [ob('b1', '🪑', 'băncile', 90, 140, 70), ob('b2', '📚', 'manualele', 240, 140, 70), ob('b3', '🏀', 'mingile', 390, 140, 70), ob('b4', '💻', 'calculatoarele', 540, 140, 70), et('b5', 'Le vor folosi și alți copii după noi.', 312, 285, '#bbf7d0', 20)];

// Colegi și adulți din școală
const ADULTI = [ob('a1', '👩‍🏫', 'învățătoarea', 70, 150, 60), ob('a2', '💂', 'paznicul', 190, 150, 60), ob('a3', '🧑‍🍳', 'bucătăreasa', 312, 150, 60), ob('a4', '🧹', 'îngrijitoarea', 434, 150, 60), ob('a5', '📚', 'bibliotecara', 554, 150, 60), et('a6', 'Toți merită un salut și un mulțumesc.', 312, 290, '#bbf7d0', 20)];
const COLEGI = [ob('k1', '✏️', 'împrumut o radieră', 110, 140, 76), ob('k2', '🙂', 'nu râd de greșeli', 312, 140, 76), ob('k3', '🤝', 'îi chem pe toți în joc', 514, 140, 76), et('k4', 'COLEGIALITATE: ne purtăm ca niște colegi buni', 312, 285, '#fde68a', 18)];

// Exersăm, Capcane, Aplicăm
const SORTARE = [
  et('s1', 'Îi spun bunicii: Ce frumos povestești!', 312, 70, '#fffbea', 20),
  et('s2', 'Trântesc ușa când sunt supărat.', 312, 145, '#fffbea', 20),
  et('s3', 'Îi țin locul la rând colegului plecat o clipă.', 312, 220, '#fffbea', 19),
  et('s4', 'Strâng farfuriile de pe masă după cină.', 312, 295, '#fffbea', 20),
];
const SORT_REZ = SORTARE.map((o) => ({ ...o, bg: o.k === 's2' ? '#fecaca' : '#bbf7d0' }));
const DOUA_FETE = [ob('f1', '😇', 'când mă vede doamna', 180, 140, 90), ob('f2', '😈', 'când nu mă vede', 444, 140, 90), et('x', 'O singură față: aceeași mereu.', 312, 290, '#bbf7d0', 22)];
const PLAN = [
  et('p1', '🎒 Ghiozdanul, de cu seară.', 312, 60, '#fffbea', 21), et('p2', '👕 Hainele, pregătite pe scaun.', 312, 125, '#fffbea', 21),
  et('p3', '⏰ Alarma, cu zece minute mai devreme.', 312, 190, '#fffbea', 20), et('p4', '🤝 Ajut pe cine rămâne în urmă.', 312, 255, '#fffbea', 21),
];
const SFAT = [ob('fam', '👨‍👩‍👧‍👦', 'sfatul familiei', 312, 130, 120), et('r', 'Vorbim pe rând. Ascultăm.', 312, 280, '#bbf7d0', 24)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre cum ne purtăm în cele două locuri în care petreci cel mai mult timp: familia și școala.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Hai să petrecem o zi cu Sebi. Dimineața, acasă, toți se grăbesc. Mama caută cheile, tata pregătește micul dejun, iar Ilinca, sora lui mică, nu-și găsește un pantof.', s: { obiecte: DIMINEATA } },
  { c: 'B', poza: 'arata', t: 'Sebi nu și-a făcut ghiozdanul de cu seară și acum caută caietul de română. Când Ilinca îl roagă s-o ajute, el strigă: Ești mereu ultima! Lasă-mă în pace! Ilinca începe să plângă.', s: { obiecte: cu(DIMINEATA, 'sora', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Sebi era grăbit și nervos. Nu e chiar vina lui. Sau este?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Revenim la întrebarea ta. Întâi, ce știi deja. Comportamentul este felul în care ne purtăm: ce facem și ce spunem. Ne purtăm după normele morale și după cele de politețe: spun adevărul, nu jignesc, mulțumesc.', s: { obiecte: COMPORT } },
  { c: 'B', q: { text: 'Ce înseamnă comportamentul?', var: ['felul în care ne purtăm: fapte și vorbe', 'hainele pe care le purtăm', 'câți prieteni avem'], corect: 'felul în care ne purtăm: fapte și vorbe', bine: 'Corect! Comportamentul înseamnă și ce facem, și ce spunem.', rau: 'Comportamentul nu ține de haine sau de numărul prietenilor. Este felul în care ne purtăm: fapte și vorbe.' }, s: { obiecte: COMPORT } },
  { c: 'B', poza: 'arata', t: 'Când respectăm aceste norme în fiecare zi, acasă, la școală, oriunde, vorbim despre viața morală de zi cu zi. Ea se vede mai ales în faptele mici.' },

  // Familia, o echipă
  { cap: 2, c: 'B', poza: 'arata', t: 'Familia este primul grup din care facem parte. Îi cuprinde pe părinți și pe copii, iar familia mai largă îi cuprinde și pe bunici, unchi, mătuși și veri. Unii copii cresc cu un singur părinte sau cu bunicii: și aceasta este o familie.', s: { obiecte: MEMBRI } },
  { c: 'B', poza: 'arata', t: 'Familia este ca o echipă. Fiecare membru are drepturi: să primească grijă, iubire și ajutor. Și are îndatoriri: să-și facă partea lui.', s: { obiecte: ECHIPA } },
  { c: 'B', q: { text: 'Familia seamănă cel mai mult cu:', var: ['o echipă', 'o întrecere', 'un magazin'], corect: 'o echipă', bine: 'Corect! În echipa familiei, fiecare își face partea și toți se ajută.', rau: 'În familie nu ne întrecem și nu cumpărăm nimic. Familia e ca o echipă: fiecare își face partea.' }, s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'Care sunt îndatoririle copilului? Își face temele, are grijă de lucrurile lui și ajută la treburile casei, pe măsura puterilor lui: pune masa, udă florile, își strânge jucăriile.', s: { obiecte: SARCINI } },
  { c: 'B', q: { text: 'Care este o îndatorire potrivită pentru un copil de clasa a patra?', var: ['să pună masa', 'să plătească facturile', 'să conducă mașina'], corect: 'să pună masa', bine: 'Corect! E o treabă pe măsura puterilor tale.', rau: 'Facturile și mașina sunt treburi pentru adulți. Copilul ajută pe măsura puterilor lui: pune masa.' }, s: { obiecte: cu(SARCINI, 's3', { lumina: true }) } },

  // Cum ne purtăm în familie
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu părinții și cu bunicii vorbim politicos și le ascultăm sfaturile. Cu frații împărțim, ne jucăm frumos și îl apărăm pe cel mic. Iar cuvintele politeței nu sunt doar pentru străini: te rog, mulțumesc și poftă bună se spun și acasă.', s: { obiecte: cu(FAMILIE, ['f1', 'f2', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cerem voie și spunem unde mergem. Nu pentru că părinții vor să ne controleze, ci pentru că le pasă de noi. Dacă știu unde suntem, sunt liniștiți și ne pot ajuta la nevoie.', s: { obiecte: cu(FAMILIE, 'f4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ești la un prieten și vrei să rămâi mai mult decât ați stabilit. Ce faci?', var: ['îi sun pe părinți și cer voie', 'rămân fără să spun', 'spun după ce ajung acasă'], corect: 'îi sun pe părinți și cer voie', bine: 'Corect! Părinții știu unde ești și nu se îngrijorează.', rau: 'Dacă rămâi fără să spui, părinții se îngrijorează. Îi suni și ceri voie.' } },
  { c: 'B', poza: 'arata', t: 'În familie apar și certuri. E firesc. Dar felul în care ne purtăm îl alegem noi. Sebi putea să spună: Sunt supărat pentru că nu-mi găsesc caietul. Te ajut imediat ce îl găsesc.', s: { obiecte: SIMT } },
  { c: 'B', q: { text: 'Ești supărat pe fratele tău. Ce e potrivit să spui?', var: ['Sunt supărat pentru că mi-ai luat cartea.', 'Ești cel mai rău frate!', 'Nu mai vorbesc cu tine niciodată!'], corect: 'Sunt supărat pentru că mi-ai luat cartea.', bine: 'Corect! Spui ce simți și de ce, fără să jignești. Așa fratele înțelege și puteți vorbi.', rau: 'Jignirile și amenințările fac cearta mai mare. Spui ce simți și de ce: Sunt supărat pentru că...' }, s: { obiecte: SIMT } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă am greșit deja, ca Sebi? Mai pot face ceva?' },
  { c: 'B', poza: 'arata', t: 'Da: îți ceri iertare și repari. Seara, Sebi i-a spus Ilincăi: Îmi pare rău că am țipat la tine. Mâine te ajut eu cu pantofii. Ilinca l-a îmbrățișat. O zi începută prost se poate termina frumos.', s: { obiecte: IERTARE } },

  // Cum ne purtăm la școală
  { cap: 4, c: 'B', poza: 'arata', t: 'La școală, ești elev. Și elevii au drepturi și îndatoriri. Ele sunt scrise în regulamentul școlii, adică regulile scrise pe care le respectă toți elevii.', s: { obiecte: ELEV } },
  { c: 'B', poza: 'arata', t: 'Sebi ajunge la timp și își salută colegii și învățătoarea. La oră ascultă, ridică mâna când vrea să vorbească, lucrează și nu-i deranjează pe ceilalți.', s: { obiecte: ORA } },
  { c: 'B', poza: 'arata', t: 'În pauză se joacă în siguranță și nu aleargă pe scări. La cantină așteaptă la rând, vorbește încet și lasă curat. La bibliotecă păstrează liniștea, are grijă de cărți și le aduce înapoi la timp.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'La oră vrei să spui ceva. Ce faci?', var: ['ridic mâna și aștept', 'strig răspunsul', 'vorbesc peste colegi'], corect: 'ridic mâna și aștept', bine: 'Corect! Așa fiecare își are rândul și toți se aud.', rau: 'Dacă strigi sau vorbești peste alții, nu se mai înțelege nimeni. Ridici mâna și aștepți.' }, s: { obiecte: cu(ORA, 'o3', { lumina: true }) } },
  { c: 'B', q: { text: 'În pauză, colegii aleargă pe scări. Ce faci?', var: ['cobor pe scări încet', 'alerg și eu, e mai repede', 'îi împing ca să trec'], corect: 'cobor pe scări încet', bine: 'Corect! Pe scări se poate cădea ușor. Te joci în siguranță în curte sau în clasă.', rau: 'Alergatul și împinsul pe scări sunt periculoase. Cobori încet.' }, s: { obiecte: cu(LOCURI, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Avem grijă de bunurile școlii: bănci, manuale, mingi, calculatoare. Manualele le vor folosi și alți copii după noi, așa că le păstrăm curate și nu scriem în ele.', s: { obiecte: BUNURI } },
  { c: 'B', q: { text: 'De ce nu scriem în manualele școlii?', var: ['le vor folosi și alți copii', 'sunt prea grele', 'ca să nu ne obosim'], corect: 'le vor folosi și alți copii', bine: 'Bravo! Avem grijă de ele pentru copiii care vin după noi.', rau: 'Nu are legătură cu greutatea sau cu oboseala. Manualele le vor folosi și alți copii după noi.' }, s: { obiecte: cu(BUNURI, 'b2', { lumina: true }) } },

  // Colegi și adulți din școală
  { cap: 5, c: 'B', poza: 'arata', t: 'La școală îi respectăm pe toți adulții: pe învățătoare, dar și pe paznic, pe bucătăreasă, pe îngrijitoare, pe bibliotecară. Fiecare are grijă de noi în felul lui și merită un salut și un mulțumesc.', s: { obiecte: ADULTI } },
  { c: 'B', poza: 'arata', t: 'Cu colegii suntem colegiali: ne ajutăm, împrumutăm o radieră, nu râdem de greșelile altora și nu lăsăm pe nimeni pe dinafară la joacă.', s: { obiecte: COLEGI } },
  { c: 'B', q: { text: 'Pe cine salutăm la școală?', var: ['pe toți adulții din școală', 'doar pe învățătoare', 'pe nimeni'], corect: 'pe toți adulții din școală', bine: 'Corect! Paznicul, bucătăreasa și îngrijitoarea merită și ei respectul nostru.', rau: 'Nu doar învățătoarea are grijă de noi. Îi salutăm pe toți adulții din școală.' }, s: { obiecte: ADULTI } },
  { c: 'B', q: { text: 'Un coleg a uitat acasă pensulele la ora de desen. Ce faci?', var: ['îi împrumut din ale mele', 'râd de el', 'spun că nu e treaba mea'], corect: 'îi împrumut din ale mele', bine: 'Corect! Un coleg bun ajută. Mâine poate vei uita tu ceva.', rau: 'Râsul și nepăsarea nu-l ajută. Îi împrumuți pensulele tale.' }, s: { obiecte: COLEGI } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru comportamente. Care sunt potrivite și care nu?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Prima, a treia și a patra sunt potrivite. A doua nu: ușa trântită sperie pe toată lumea.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Când ești supărat, poți să te retragi în camera ta, dar fără să trântești ușa. Spui: Am nevoie de puțin timp singur. Apoi vorbiți.', s: { obiecte: SORT_REZ } },
  { c: 'B', q: { text: 'Bunicul îți povestește a treia oară aceeași întâmplare. Ce faci?', var: ['îl ascult cu drag', 'îi spun că m-am plictisit', 'mă uit pe tabletă'], corect: 'îl ascult cu drag', bine: 'Bravo! Bunicului îi face plăcere să povestească, iar ție îți arată respect și răbdare.', rau: 'Plictiseala spusă pe față sau tableta îl rănesc. Îl asculți cu drag, poate chiar îi pui o întrebare.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: Acasă pot fi oricum, nu mă notează nimeni. Tocmai cei din familie, pe care îi iubim cel mai mult, merită cel mai frumos comportament.', s: { obiecte: [et('n1', 'Acasă pot fi oricum!', 312, 110, '#fee2e2', 28), et('n2', 'Familia merită ce am mai bun.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Ajut doar când mi se cere. Un membru bun al echipei vede singur ce e de făcut: pune masa, duce gunoiul, strânge jucăriile, fără să aștepte să i se spună de trei ori.', s: { obiecte: [ob('m', '🍽️', 'pun masa', 130, 160, 85), ob('g', '🗑️', 'duc gunoiul', 312, 160, 85), ob('j', '🧸', 'strâng jucăriile', 494, 160, 85)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cele două fețe. Unii copii sunt foarte cuminți când îi vede doamna învățătoare, iar când iese din clasă, se poartă cu totul altfel. Comportamentul bun nu e un spectacol pentru alții.', s: { obiecte: DOUA_FETE } },
  { c: 'B', q: { text: 'Doamna iese din clasă cinci minute. Ce faci?', var: ['continui să lucrez', 'mă urc pe bancă', 'arunc cu gume'], corect: 'continui să lucrez', bine: 'Corect! Te porți la fel și când doamna nu e în clasă.', rau: 'Comportamentul bun nu e doar pentru ochii doamnei. Continui să lucrezi.' }, s: { obiecte: DOUA_FETE } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Treburile casei sunt ale părinților. Casa e a tuturor celor care locuiesc în ea. Când toți ajută, treaba se termină repede și rămâne timp de joacă împreună.', s: { obiecte: [ob('casa', '🏠', 'casa e a tuturor', 312, 160, 120)] } },
  { c: 'B', q: { text: 'A cui e treaba să facă ordine în camera ta?', var: ['a mea', 'doar a mamei', 'a nimănui'], corect: 'a mea', bine: 'Corect! Camera ta e responsabilitatea ta. Părinții te pot ajuta, dar tu faci partea ta.', rau: 'Camera ta e treaba ta. Așa îți faci partea în echipa familiei.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ce a hotărât Sebi după acea dimineață? Și-a făcut un plan pentru dimineți fără grabă. Uite-l pe tablă.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Iar familia lui a hotărât să țină, duminică seara, sfatul familiei. Fiecare spune ce i-a plăcut în săptămâna care a trecut și ce ar vrea să schimbe. Toți vorbesc pe rând, iar ceilalți ascultă.', s: { obiecte: SFAT } },
  { c: 'C', poza: 'bucuros', t: 'La sfatul familiei, eu aș spune că vreau mai mult timp de joacă împreună cu tata.' },
  { c: 'B', q: { text: 'La sfatul familiei vorbește sora ta. Ce faci?', var: ['o ascult până termină', 'o întrerup', 'râd de ce spune'], corect: 'o ascult până termină', bine: 'Bravo! La sfatul familiei, fiecare are rândul lui să vorbească.', rau: 'Dacă o întrerupi sau râzi, sora ta nu mai vrea să vorbească. O asculți până termină.' }, s: { obiecte: SFAT } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre comportamentul în familie și la școală.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Comportamentul: felul în care ne purtăm, în fapte și în vorbe.', 'Familia e o echipă: drepturi și îndatoriri pentru fiecare.', 'Acasă: politețe, ajutor la treburi, cer voie, spun unde merg.', 'Spun ce simt fără să jignesc: Sunt supărat pentru că...', 'La școală: la timp, atent, ridic mâna, mă joc în siguranță.', 'Respect regulamentul, bunurile școlii și pe toți adulții.', 'O singură față: mă port la fel și când nu mă vede nimeni.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['comportament: felul în care ne purtăm', 'îndatorire: ce trebuie să fac eu', 'regulamentul școlii: regulile scrise ale elevilor', 'punctualitate: să ajung la timp', 'colegialitate: purtarea unui coleg bun'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Comportamentul este felul în care ne purtăm: ce facem și ce spunem.',
    'Familia este primul grup din care facem parte; e ca o echipă, în care fiecare are drepturi și îndatoriri.',
    'În familie vorbim politicos, ajutăm la treburile casei, cerem voie și spunem unde mergem.',
    'Când suntem supărați, spunem ce simțim fără să jignim („Sunt supărat pentru că...”); când greșim, ne cerem iertare și reparăm.',
    'La școală respectăm regulamentul: ajungem la timp, salutăm, ascultăm, ridicăm mâna, ne jucăm în siguranță.',
    'Avem grijă de bunurile școlii și îi respectăm pe toți adulții din școală și pe colegi.',
    'Ne purtăm la fel de frumos și când nu ne vede nimeni.',
  ],
  cuvinte: [
    { cuvant: 'comportament', sens: 'felul în care ne purtăm: fapte și vorbe' },
    { cuvant: 'îndatorire', sens: 'ceea ce trebuie să facă cineva' },
    { cuvant: 'regulamentul școlii', sens: 'regulile scrise pe care le respectă toți elevii' },
    { cuvant: 'punctualitate', sens: 'obiceiul de a ajunge la timp' },
    { cuvant: 'colegialitate', sens: 'purtarea unui coleg bun: ajutor, respect' },
  ],
  intrebari: [
    { q: 'De ce spunem că familia este o echipă?', r: 'Pentru că fiecare membru are drepturi și îndatoriri și își face partea lui.' },
    { q: 'Cum spui că ești supărat fără să jignești?', r: '„Sunt supărat pentru că...” și spui ce ai vrea.' },
    { q: 'Numește trei reguli de comportament la școală.', r: 'Ajung la timp, ridic mâna când vreau să vorbesc, nu alerg pe scări (sau: am grijă de manuale, salut pe toți adulții).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne purtăm frumos acasă și la școală, pentru că ne pasă de cei din jur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Comportamentul înseamnă:', null, 'felul în care ne purtăm', ['ce haine purtăm', 'câți prieteni avem']),
    e('La oră vrei să vorbești. Ce faci?', null, 'ridic mâna', ['strig', 'vorbesc peste ceilalți'], 'Ridicăm mâna și așteptăm să ne vină rândul.'),
    e('Pe cine salutăm la școală?', null, 'pe toți adulții din școală', ['doar pe învățătoare', 'pe nimeni'], 'Fiecare adult din școală are grijă de noi.'),
    e('Familia seamănă cu:', null, 'o echipă', ['o întrecere', 'un magazin'], 'În echipa familiei, fiecare își face partea lui.'),
    // mediu
    e('Ești la un prieten și vrei să mai rămâi. Ce faci?', null, 'cer voie părinților', ['rămân fără să spun', 'plec singur mai târziu'], 'Părinții trebuie să știe unde ești.'),
    e('Ești supărat. Cum spui fără să jignești?', null, 'Sunt supărat pentru că...', ['Ești cel mai rău!', 'Pleacă de aici!'], 'Spui ce simți și de ce.'),
    e('Regulile scrise ale școlii formează:', null, 'regulamentul școlii', ['un proverb', 'o poveste'], 'Regulamentul școlii îl respectă toți elevii.'),
    e('Obiceiul de a ajunge la timp se numește:', null, 'punctualitate', ['politețe', 'grabă'], 'Un elev punctual ajunge la timp.'),
    e('La cantină:', null, 'aștept la rând și las curat', ['trec în față', 'arunc mâncarea pe jos'], 'La cantină suntem mulți și ne respectăm unii pe alții.'),
    e('De ce păstrăm manualele curate?', null, 'le vor folosi și alți copii', ['ca să fie mai ușoare', 'nu e nevoie'], 'Manualele trec de la o generație de elevi la alta.'),
    // de gândire
    e('Un copil e cuminte doar când îl vede doamna. Ce greșește?', null, 'are două fețe', ['nimic', 'învață prea mult'], 'Comportamentul bun e același și când nu ne vede nimeni.'),
    e('Ai țipat la sora ta dimineața. Ce faci seara?', null, 'îmi cer iertare și o ajut', ['aștept să uite', 'țip din nou'], 'O zi începută prost se poate termina frumos.'),
    e('Treburile casei sunt:', null, 'ale tuturor celor din casă', ['doar ale părinților', 'ale nimănui'], 'Casa e a tuturor, iar fiecare ajută pe măsura puterilor lui.'),
    e('Colegul de bancă nu înțelege un exercițiu. Ce e colegial?', null, 'îi explic în pauză', ['râd de el', 'îi dau să copieze'], 'Un coleg bun ajută, dar nu dă de copiat: îl ajută să înțeleagă.'),
  ];
}
