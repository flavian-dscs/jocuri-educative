// Științe ale naturii, clasa a IV-a (varianta Completă): Proprietățile apei, pe larg. Ce este o proprietate (simțuri și
// instrumente), regulile laboratorului (nu gustăm, mirosim făcând vânt cu palma); apa curată: incoloră, transparentă,
// inodoră, insipidă; termometrul: îngheață la zero grade, fierbe la o sută de grade la nivelul mării, cam la nouăzeci și
// două de grade pe vârful Omu; trecerile dintre stări; apa se umflă când îngheață (cam o zecime), gheața plutește,
// lacul îngheață de sus și peștii iernează dedesubt; utilizări: gheața (răcire, păstrare, patinaj), apa lichidă (băut,
// gătit, curățenie, irigații, transport, hidrocentrale, pompieri), aburul (gătit, călcat, curățarea borcanelor,
// locomotivele de altădată); exersăm: fișa de identitate, sortarea folosirilor; capcanele (limpede nu înseamnă potabilă,
// apa de mare e transparentă dar sărată, focul mai mare nu trece apa de o sută de grade, gheața direct pe piele);
// aplicăm: excursia la munte (sticla înghețată umplută trei sferturi, pastele la cabană), furtunul golit toamna.
// Varianta De bază: cl4-proprietatile-apei. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietatile-apei-complet', baza: 'cl4-proprietatile-apei', titlu: 'Proprietățile apei. Utilizări ale apei în diferite stări de agregare', icon: '💧', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-proprietatile-apei'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const INTREBARI = rand([['m1', '🍾', 'de ce crapă sticla?'], ['m2', '🧊', 'de ce plutește gheața?'], ['m3', '🏔️', 'de ce fierbe greu?']], 160, { m: 90 });
const UNELTE = [
  ...rand([['u1', '👁️', 'văzul'], ['u2', '👃', 'mirosul'], ['u3', '👅', 'gustul'], ['u4', '✋', 'pipăitul'], ['u5', '🌡️', 'termometrul']], 130, { m: 60 }),
  et('u6', 'PROPRIETATE = o însușire a unui material', 312, 300, '#fde68a', 22),
];
const REGULI = [
  et('r0', '🔬 REGULILE LABORATORULUI', 312, 60, '#fde68a', 24),
  et('r1', '1. Nu gustăm nimic necunoscut.', 312, 160, '#fecaca', 22),
  et('r2', '2. Mirosim făcând vânt cu palma spre nas.', 312, 240, '#fecaca', 22),
  et('r3', '3. Lucrăm doar cu un adult alături.', 312, 320, '#fecaca', 22),
];
const FOAIE = [
  ob('fo1', '💧', 'paharul cu apă curată', 190, 140, 110),
  ob('fo2', '📄', 'literele se văd prin apă', 434, 140, 100),
  et('fo3', 'INCOLORĂ: fără culoare · TRANSPARENTĂ: vedem prin ea', 312, 310, '#bfdbfe', 17),
];
const FISA = [
  et('f0', '📋 FIȘA DE IDENTITATE A APEI CURATE', 312, 40, '#fde68a', 22),
  et('f1', 'incoloră și transparentă', 200, 110, '#f8fafc', 18), et('f1b', '👁️ văzul', 500, 110, '#dbeafe', 18),
  et('f2', 'inodoră: fără miros', 200, 170, '#f8fafc', 18), et('f2b', '👃 mirosul', 500, 170, '#dbeafe', 18),
  et('f3', 'insipidă: fără gust', 200, 230, '#f8fafc', 18), et('f3b', '👅 gustul, doar apă de băut', 500, 230, '#dbeafe', 16),
  et('f4', 'lichidă: curge, ia forma vasului', 200, 290, '#f8fafc', 18), et('f4b', '✋ pipăitul', 500, 290, '#dbeafe', 18),
  et('f5', 'îngheață la 0 °C, fierbe la 100 °C', 200, 350, '#f8fafc', 18), et('f5b', '🌡️ termometrul', 500, 350, '#dbeafe', 18),
];
const FISA_GOALA = FISA.filter((o) => !o.k.endsWith('b'));
const TERMOMETRU = [
  ob('tm', '🌡️', '', 90, 200, 150),
  et('t100', '100 °C: apa fierbe (la nivelul mării)', 370, 60, '#fecdd3', 18),
  et('tl1', 'evaporare ↑   condensare ↓', 370, 130, '#f8fafc', 17),
  et('t50', 'între 0 °C și 100 °C: apă lichidă', 370, 200, '#bbf7d0', 18),
  et('tl2', 'topire ↑   înghețare (solidificare) ↓', 370, 270, '#f8fafc', 17),
  et('t0', '0 °C: apa îngheață', 370, 340, '#bfdbfe', 20),
];
const MUNTE = [
  ob('mu1', '🏖️', 'la malul mării: 100 °C', 170, 170, 100),
  ob('mu2', '🏔️', 'pe vârful Omu: cam 92 °C', 454, 110, 100),
  et('mu3', 'Mai sus, apa fierbe la o temperatură mai mică.', 312, 320, '#fecdd3', 20),
];
const ZECE = [
  ob('z1', '🥛', '10 căni de apă', 150, 140, 100),
  { k: 'zs', w: '➜ îngheață ➜', x: 312, y: 140, m: 24, c: '#2563eb' },
  ob('z2', '🧊', 'cam 11 căni de gheață', 474, 140, 100),
  et('z3', 'Apa se umflă când îngheață: cam cu o zecime.', 312, 310, '#bfdbfe', 20),
];
const PLUTIRE = [
  ob('pl1', '🧊', 'cuburile stau sus în pahar', 170, 140, 90),
  ob('pl2', '🏞️', 'sloiurile plutesc pe râu', 454, 140, 90),
  et('pl3', 'Paharul plin cu gheață e mai ușor decât paharul plin cu apă.', 312, 310, '#bfdbfe', 17),
];
const LAC = [
  et('la1', '❄️ aer înghețat', 312, 50, '#f8fafc', 20),
  et('la2', '🧊🧊🧊 gheață: un capac care plutește 🧊🧊🧊', 312, 140, '#bfdbfe', 19),
  et('la3', '💧 apă lichidă 💧', 312, 230, '#93c5fd', 22),
  ob('la4', '🐟', 'peștii iernează la fund', 312, 320, 60),
];
const COLOANE = [et('c1', '🧊 SOLIDĂ', 110, 45, '#bfdbfe', 22), et('c2', '💧 LICHIDĂ', 312, 45, '#bbf7d0', 22), et('c3', '♨️ ABURUL', 514, 45, '#fecdd3', 22)];
const SOLIDA = [et('s1', 'răcim băuturile', 110, 120, '#f8fafc', 17), et('s2', 'peștele pe gheață', 110, 180, '#f8fafc', 17), et('s3', 'lada frigorifică', 110, 240, '#f8fafc', 17), et('s4', 'patinaj, săniuș', 110, 300, '#f8fafc', 17)];
const LICHIDA = [et('l1', 'băut, gătit, spălat', 312, 120, '#f8fafc', 17), et('l2', 'irigarea câmpurilor', 312, 180, '#f8fafc', 17), et('l3', 'vapoare pe râuri', 312, 240, '#f8fafc', 17), et('l4', 'hidrocentrale', 312, 300, '#f8fafc', 17), et('l5', 'pompierii', 312, 360, '#f8fafc', 17)];
const GAZ = [et('v1', 'legume la abur', 514, 120, '#f8fafc', 17), et('v2', 'călcatul hainelor', 514, 180, '#f8fafc', 17), et('v3', 'borcane fără microbi', 514, 240, '#f8fafc', 17), et('v4', 'locomotive, altădată', 514, 300, '#f8fafc', 17)];
const SORT_AMESTEC = [
  et('x1', 'limonadă cu gheață', 160, 90, '#f8fafc'), et('x2', 'ciorbă', 464, 90, '#f8fafc'),
  et('x3', 'legume la abur', 160, 190, '#f8fafc'), et('x4', 'patinoar', 464, 190, '#f8fafc'),
  et('x5', 'irigarea grădinii', 160, 290, '#f8fafc'), et('x6', 'călcat cu abur', 464, 290, '#f8fafc'),
];
const SORTAT = [
  ...COLOANE,
  et('x1', 'limonadă cu gheață', 110, 140, '#f8fafc', 17), et('x4', 'patinoar', 110, 210, '#f8fafc', 17),
  et('x2', 'ciorbă', 312, 140, '#f8fafc', 17), et('x5', 'irigarea grădinii', 312, 210, '#f8fafc', 17),
  et('x3', 'legume la abur', 514, 140, '#f8fafc', 17), et('x6', 'călcat cu abur', 514, 210, '#f8fafc', 17),
  et('x7', 'La aragaz și la abur: doar un adult!', 312, 330, '#fecaca', 20),
];
const PARAU = [
  ob('pr1', '🏞️', 'pârâul limpede', 170, 130, 100), ob('pr2', '🦠', 'microbii nu se văd', 454, 130, 80),
  et('pr3', 'Limpede, fără miros și fără gust NU înseamnă potabilă.', 312, 310, '#fecaca', 18),
];
const MARE = [ob('ma1', '🌊', 'apa mării: transparentă', 170, 140, 100), ob('ma2', '🧂', 'dar sărată', 454, 140, 90), et('ma3', 'Fișa noastră e a apei CURATE.', 312, 310, '#fde68a', 22)];
const FOC = [
  ob('fc1', '🍲', 'apa fierbe', 170, 140, 100), ob('fc2', '🔥', 'foc mai mare', 454, 140, 90),
  et('fc3', 'tot 100 °C: doar se evaporă mai repede', 312, 310, '#fecdd3', 20),
];
const COMPRESA = [ob('co1', '🧊', 'gheața', 150, 140, 90), { k: 'cos', w: '+', x: 312, y: 140, m: 50, c: '#2563eb' }, ob('co2', '🧺', 'învelită în prosop', 474, 140, 90), et('co3', 'doar câteva minute, nu direct pe piele', 312, 310, '#bfdbfe', 20)];
const RUCSAC = [
  ob('rc1', '🍾', 'umplută trei sferturi', 130, 140, 100),
  { k: 'rcs', w: '➜', x: 260, y: 140, m: 40, c: '#2563eb' },
  ob('rc2', '🧊', 'peste noapte în congelator', 360, 140, 80),
  ob('rc3', '🎒', 'răcește sandvișurile', 520, 140, 90),
];
const CABANA = [ob('cb1', '🏠', 'cabana de lângă vârf', 170, 140, 100), ob('cb2', '🍝', 'pastele fierb mai încet', 454, 140, 100), et('cb3', 'aici apa fierbe sub 100 °C', 312, 310, '#fecdd3', 22)];
const FURTUN = [ob('fu1', '🍂', 'toamna: golim furtunul', 170, 140, 100), ob('fu2', '❄️', 'iarna: nimic de înghețat', 454, 140, 100), et('fu3', 'apa înghețată ar crăpa furtunul și țeava', 312, 310, '#bfdbfe', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi apa este oaspetele laboratorului. O cercetăm cu simțurile și cu termometrul, îi facem o fișă de identitate și aflăm la ce ne folosește ca gheață, ca apă lichidă și ca abur.' },
  { c: 'C', poza: 'gandeste', t: 'Apa o folosesc în fiecare zi. Ce lucru nou pot afla despre ea?' },
  { c: 'B', poza: 'arata', t: 'De pildă, de ce crapă iarna o sticlă cu apă uitată pe balcon, de ce plutesc cuburile de gheață sau de ce, la munte, mâncarea fierbe mai greu. Răspunsurile stau în proprietățile apei.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'O proprietate este o însușire după care recunoaștem un material. Pe unele le aflăm cu simțurile: văzul, mirosul, gustul, pipăitul. Pe altele le măsurăm cu instrumente, ca termometrul.', s: { obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Un cercetător lucrează în siguranță. Nu gustă nimic necunoscut. Ca să miroasă un lichid, nu bagă nasul în pahar, ci face vânt cu palma deasupra lui, spre nas. Și lucrează cu un adult alături.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Cum mirosim corect un lichid din laborator?', var: ['facem vânt cu palma', 'cu nasul în pahar', 'îl gustăm întâi'], corect: 'facem vânt cu palma', bine: 'Bravo! Așa ajunge la nas doar puțin miros, iar dacă lichidul e înțepător, nu ne face rău.', rau: 'Nu băgăm nasul în pahar și nu gustăm. Facem vânt cu palma deasupra paharului, spre nas.' }, s: { obiecte: cu(REGULI, 'r2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu văzul. Punem paharul cu apă curată pe o foaie scrisă. Apa nu are nicio culoare, deci este incoloră. Iar literele se văd prin ea, deci este transparentă.', s: { obiecte: FOAIE } },
  { c: 'B', poza: 'arata', t: 'Urmează mirosul și gustul. Apa curată nu are miros: este inodoră. Nu are nici gust: cuvântul științific pentru fără gust este insipidă. Gustăm doar apă de băut, dintr-un pahar curat.', s: { obiecte: FISA_GOALA.slice(0, 4) } },
  { c: 'B', q: { text: 'Apa curată nu are gust. Cum spunem cu un singur cuvânt?', var: ['insipidă', 'inodoră', 'incoloră'], corect: 'insipidă', bine: 'Corect! Insipidă înseamnă fără gust. Inodoră e fără miros, iar incoloră, fără culoare.', rau: 'Fără gust se spune insipidă. Inodoră înseamnă fără miros, iar incoloră, fără culoare.' }, s: { obiecte: cu(FISA_GOALA.slice(0, 4), 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Termometrul ne arată alte două proprietăți. Apa curată îngheață la zero grade Celsius și fierbe la o sută de grade Celsius, la nivelul mării. Trecerile le știi: topire și înghețare, evaporare și condensare.', s: { obiecte: TERMOMETRU } },
  { c: 'B', poza: 'arata', t: 'Sus, pe munte, aerul apasă mai slab, iar apa fierbe la mai puțin de o sută de grade. Pe vârful Omu, în munții Bucegi, fierbe cam la nouăzeci și două de grade. De aceea, acolo cartofii fierb mai greu.', s: { obiecte: MUNTE } },
  { c: 'B', poza: 'arata', t: 'Acum o proprietate rară. Cele mai multe materiale ocupă mai puțin loc când se solidifică. Apa face invers: când îngheață, se umflă. Din zece căni de apă ies cam unsprezece căni de gheață.', s: { obiecte: ZECE } },
  { c: 'B', poza: 'arata', t: 'Un pahar plin cu gheață cântărește mai puțin decât un pahar plin cu apă. De aceea gheața plutește: cuburile stau sus în pahar, iar sloiurile plutesc pe râu.', s: { obiecte: PLUTIRE } },
  { c: 'B', q: { text: 'Umpli ochi cu apă o sticlă de plastic și o pui la congelator. Ce se întâmplă?', var: ['se umflă sau crapă', 'se strânge', 'rămâne la fel'], corect: 'se umflă sau crapă', bine: 'Bravo! Gheața ocupă mai mult loc decât apa și nu mai încape în sticlă.', rau: 'Când îngheață, apa se umflă. Sticla plină ochi nu mai are loc pentru ea, așa că se umflă sau crapă.' }, s: { obiecte: ZECE } },
  { c: 'B', poza: 'arata', t: 'Această proprietate salvează peștii. Iarna, lacul îngheață de sus în jos. Gheața plutește și face un capac deasupra, iar dedesubt apa rămâne lichidă. Peștii iernează liniștiți la fund.', s: { obiecte: LAC } },
  { c: 'B', poza: 'arata', t: 'Acum, la ce folosim apa. Gheața răcește și păstrează: răcim băuturile, ținem peștele pe gheață la piață, punem pungi cu gheață în lada frigorifică. Iarna, pe gheață și zăpadă patinăm și ne dăm cu sania.', s: { obiecte: [...COLOANE, ...SOLIDA] } },
  { c: 'B', poza: 'arata', t: 'Apa lichidă o bem, gătim și facem curat cu ea. Agricultorii irigă câmpurile, iar pe râuri plutesc vapoare. Apa care curge învârte turbinele hidrocentralelor, care fac curent electric. Pompierii sting incendiile cu ea.', s: { obiecte: [...COLOANE, ...SOLIDA, ...LICHIDA] } },
  { c: 'B', poza: 'arata', t: 'Vaporii fierbinți, adică aburul, gătesc legumele, netezesc hainele la călcat și curăță de microbi borcanele. Pe vremuri, aburul punea în mișcare locomotivele. Aburul arde pielea, deci cu el lucrează doar adulții.', s: { obiecte: [...COLOANE, ...SOLIDA, ...LICHIDA, ...GAZ] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum completezi tu fișa de identitate a apei. Spune-mi ce simț sau ce instrument folosești pentru fiecare proprietate.', s: { obiecte: FISA_GOALA } },
  { c: 'C', poza: 'gandeste', t: 'Incoloră și transparentă le văd cu ochii. Inodoră, cu nasul. Insipidă, cu gustul, dar doar la apa de băut. Că e lichidă simt cu mâna, iar zero și o sută de grade le aflu cu termometrul.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Fișa e completă. Acum sortează folosirile după starea apei: limonada cu gheață, ciorba, legumele la abur, patinoarul, irigarea grădinii și călcatul cu abur.', s: { obiecte: SORT_AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Limonada cu gheață și patinoarul folosesc apa solidă. Ciorba și irigarea, apa lichidă. Legumele la abur și călcatul, vaporii.' },
  { c: 'B', q: { text: 'Pentru ce mai folosim aburul?', rostit: null, var: ['la curățat borcanele', 'la patinaj', 'la irigat'], corect: 'la curățat borcanele', bine: 'Corect! Aburul fierbinte omoară microbii din borcane, înainte să punem în ele dulcețuri.', rau: 'Patinajul folosește gheața, irigatul folosește apa lichidă. Aburul curăță borcanele de microbi.' }, s: { obiecte: SORTAT } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: incoloră, inodoră și fără gust nu înseamnă bună de băut. Microbii nu se văd, nu miros și nu au gust. Bem doar apă verificată: de la robinet, din sticle sau de la un izvor cu panou care spune că apa e potabilă.', s: { obiecte: PARAU } },
  { c: 'B', q: { text: 'Apa unui pârâu de munte e limpede și rece. O bem?', var: ['nu, nu e verificată', 'da, e limpede', 'da, e rece'], corect: 'nu, nu e verificată', bine: 'Bravo! Nu știm ce microbi are, chiar dacă arată curată. Bem din sticla noastră.', rau: 'Limpezimea și răcoarea nu arată microbii. Apa nepotabilă poate îmbolnăvi, așa că nu o bem.' }, s: { obiecte: PARAU } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa mării e transparentă, dar are gust sărat. Fișa noastră este a apei curate. Când în apă e amestecat altceva, se pot schimba gustul, mirosul sau culoarea ei.', s: { obiecte: MARE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: dacă dai focul mai tare sub oala în care apa fierbe deja, apa nu trece de o sută de grade. Fierbe doar mai tare și se evaporă mai repede. Un foc mic e de ajuns, iar așa economisim gaz.', s: { obiecte: FOC } },
  { c: 'B', q: { text: 'Apa din oală fierbe. Un adult dă focul mai tare. Ce se întâmplă?', var: ['se evaporă mai repede', 'trece de o sută de grade', 'se răcește'], corect: 'se evaporă mai repede', bine: 'Corect! Temperatura rămâne la o sută de grade, doar apa se transformă mai repede în vapori.', rau: 'Cât timp fierbe într-o oală deschisă, apa rămâne la o sută de grade. Focul mai mare o face doar să se evapore mai repede.' }, s: { obiecte: FOC } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: și gheața poate răni. Ținută mult timp direct pe piele, o rănește ca o degerătură. Compresa rece se învelește într-un prosop și se ține doar câteva minute.', s: { obiecte: COMPRESA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm totul într-o excursie la munte. Vrem ca sandvișurile să stea reci, așa că punem în rucsac o sticlă cu apă înghețată. Aseară am umplut-o doar trei sferturi, nu până sus.', s: { obiecte: RUCSAC } },
  { c: 'B', q: { text: 'De ce n-am umplut sticla până sus înainte s-o înghețăm?', var: ['gheața ocupă mai mult loc', 'ca să fie mai ușoară', 'apa s-ar evapora'], corect: 'gheața ocupă mai mult loc', bine: 'Bravo! Am lăsat loc pentru gheață, care se umflă. Așa sticla nu crapă.', rau: 'Apa se umflă când îngheață. Dacă sticla e plină ochi, gheața nu mai încape și o crapă.' }, s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Pe drum, gheața se topește încet, iar noi avem apă rece de băut. Seara, la cabana de lângă vârf, cabanierul fierbe paste. Noi stăm departe de aragaz și de aburul fierbinte.', s: { obiecte: CABANA } },
  { c: 'B', q: { text: 'De ce fierb pastele mai încet la cabana de lângă vârf?', var: ['apa fierbe sub o sută de grade', 'apa e mai rece la robinet', 'pastele sunt înghețate'], corect: 'apa fierbe sub o sută de grade', bine: 'Corect! Sus, apa fierbe la o temperatură mai mică, așa că mâncarea are nevoie de mai mult timp.', rau: 'Pe munte, aerul apasă mai slab și apa fierbe sub o sută de grade. Pastele se înmoaie mai încet.' }, s: { obiecte: CABANA } },
  { c: 'B', poza: 'arata', t: 'Ultima: toamna, bunicul golește furtunul din grădină și închide robinetul de afară. Apa rămasă înăuntru ar îngheța iarna, s-ar umfla și ar crăpa furtunul și țeava. La fel, apa care îngheață în crăpăturile stâncilor sparge, încet, piatra.', s: { obiecte: FURTUN } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: fiecare proprietate a apei are o explicație și o folosire!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte proprietățile apei și cum o folosim în fiecare stare.', s: { obiecte: [], card: { titlu: '⭐ Proprietățile apei', randuri: ['Apa curată: incoloră, transparentă, inodoră, insipidă.', 'Îngheață la 0 grade, fierbe la 100 de grade la nivelul mării, mai puțin pe munte.', 'Când îngheață, apa se umflă: gheața plutește și poate crăpa vasele.', 'Gheața răcește, apa lichidă o bem și irigăm, aburul gătește și curăță.', 'Bem doar apă potabilă. Aburul, apa fierbinte și gheața pe piele rănesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Apa curată e incoloră, transparentă, inodoră și insipidă. Îngheață la zero grade și fierbe la o sută de grade, la nivelul mării.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Apa curată nu are culoare. Ea este:', null, 'incoloră', ['inodoră', 'insipidă'], 'Incoloră înseamnă fără culoare.'),
    b('În ce stare folosim apa într-o compresă rece?', null, 'solidă', ['lichidă', 'gazoasă'], 'Compresa rece are gheață, adică apă solidă, învelită într-un prosop.'),
    b('Ce apă bem?', null, 'apa potabilă', ['apa din pârâu', 'apa de mare'], 'Bem doar apă potabilă, verificată. Apa de mare e sărată, iar cea din pârâu poate avea microbi.'),
    // mediu
    e('La ce folosim aburul?', null, 'la gătit legume', ['la răcit sucul', 'la patinaj'], 'Aburul înseamnă vapori fierbinți: gătește legumele și netezește hainele.'),
    e('Un lichid fără miros este:', null, 'inodor', ['insipid', 'incolor'], 'Inodor înseamnă fără miros, insipid înseamnă fără gust.'),
    e('De ce plutește gheața pe apă?', null, 'e mai ușoară decât apa', ['e mai rece', 'e mai tare'], 'Gheața ocupă mai mult loc decât apa, așa că un pahar plin cu gheață cântărește mai puțin.'),
    // de gândire
    e('Pe un vârf de munte înalt, apa fierbe:', null, 'sub o sută de grade', ['peste o sută de grade', 'exact la o sută de grade'], 'Sus, aerul apasă mai slab, iar apa fierbe la o temperatură mai mică.'),
    e('De ce crapă iarna țevile neizolate, pline cu apă?', null, 'apa se umflă când îngheață', ['apa se evaporă', 'țevile se topesc'], 'Gheața ocupă mai mult loc decât apa din care s-a format și apasă pe țeavă.'),
  ];
}
