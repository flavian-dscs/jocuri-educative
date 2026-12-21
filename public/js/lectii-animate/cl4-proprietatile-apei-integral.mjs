// Științe ale naturii, clasa a IV-a (varianta Integrală): Proprietățile apei. Utilizări ale apei în diferite stări de
// agregare — toată lecția de la școală, spusă concis. Ce știm deja: stările de agregare, transformările, circuitul apei.
// Apa cercetată cu simțurile: ce este o proprietate, regulile laboratorului, apa curată incoloră, transparentă, inodoră,
// insipidă; apa lichidă curge și ia forma vasului, gheața are formă proprie. Apa și temperatura: îngheață la zero grade,
// fierbe la o sută de grade la nivelul mării, cam la nouăzeci și două pe vârful Omu. Apa care îngheață: se umflă (cam o
// zecime), gheața plutește, lacul îngheață de sus. Apa dizolvă: sarea, zahărul (mai repede în apa caldă); nisipul și uleiul
// nu; apa mării, apa minerală. Utilizările apei: viața, gheața, apa lichidă, aburul; sortarea. Capcane (limpede nu înseamnă
// potabilă, apa mării, focul mai mare, gheața pe piele). Aplicăm: excursia la munte, furtunul golit toamna.
// Varianta De bază: cl4-proprietatile-apei. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietatile-apei-integral', baza: 'cl4-proprietatile-apei', titlu: 'Proprietățile apei. Utilizări ale apei în diferite stări de agregare', icon: '💧', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-proprietatile-apei'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Apa cercetată cu simțurile', 'Apa și temperatura', 'Apa care îngheață', 'Apa dizolvă', 'Utilizările apei', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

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
const FISA_ID = [
  et('f0', '📋 FIȘA DE IDENTITATE A APEI CURATE', 312, 40, '#fde68a', 22),
  et('f1', 'incoloră și transparentă', 200, 110, '#f8fafc', 18), et('f1b', '👁️ văzul', 500, 110, '#dbeafe', 18),
  et('f2', 'inodoră: fără miros', 200, 170, '#f8fafc', 18), et('f2b', '👃 mirosul', 500, 170, '#dbeafe', 18),
  et('f3', 'insipidă: fără gust', 200, 230, '#f8fafc', 18), et('f3b', '👅 gustul, doar apă de băut', 500, 230, '#dbeafe', 16),
  et('f4', 'lichidă: curge, ia forma vasului', 200, 290, '#f8fafc', 18), et('f4b', '✋ pipăitul', 500, 290, '#dbeafe', 18),
  et('f5', 'îngheață la 0 °C, fierbe la 100 °C', 200, 350, '#f8fafc', 18), et('f5b', '🌡️ termometrul', 500, 350, '#dbeafe', 18),
];
const FISA_GOALA = FISA_ID.filter((o) => !o.k.endsWith('b'));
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


// ---------- tablele noi ale variantei Integrale ----------
const STARI = [
  ob('st1', '🧊', 'solidă: gheață, zăpadă', 110, 110, 70), ob('st2', '💧', 'lichidă: apa', 312, 110, 70), ob('st3', '☁️', 'gazoasă: vapori', 514, 110, 70),
  et('st4', 'topire · înghețare · evaporare · condensare', 312, 260, '#fde68a', 19),
  et('st5', 'circuitul apei: evaporare, nori, ploaie', 312, 325, '#bfdbfe', 18),
];
const FORMA = [
  ob('fm1', '🥛', 'în pahar', 110, 120, 70), ob('fm2', '🍶', 'în sticlă', 312, 120, 70), ob('fm3', '🫗', 'curge', 514, 120, 70),
  et('fm4', 'apa lichidă ia forma vasului', 312, 260, '#bbf7d0', 20), et('fm5', 'gheața are formă proprie', 312, 320, '#bfdbfe', 20),
];
const DIZOLVA = [
  ob('dz1', '🧂', 'sarea: se dizolvă', 90, 110, 60), ob('dz2', '🍬', 'zahărul: se dizolvă', 240, 110, 60), ob('dz3', '🏖️', 'nisipul: nu', 390, 110, 60), ob('dz4', '🫒', 'uleiul: nu', 530, 110, 60),
  et('dz5', 'sarea „dispare”, dar apa capătă gust', 312, 260, '#fde68a', 19),
  et('dz6', 'în apa caldă, zahărul se dizolvă mai repede', 312, 320, '#f8fafc', 18),
];
const DIZ_LOC = [ob('dl1', '🌊', 'marea: sare dizolvată', 160, 130, 100), ob('dl2', '⛲', 'apa minerală: săruri', 464, 130, 100), et('dl3', 'apa dizolvă multe substanțe', 312, 300, '#bbf7d0', 21)];
const VIATA = [
  ob('vi1', '🧒', 'corpul: peste jumătate apă', 110, 120, 80), ob('vi2', '🌱', 'plantele: apă din sol', 312, 120, 80), ob('vi3', '🐟', 'casă pentru pești', 514, 120, 80),
  et('vi4', 'fără apă nu există viață', 312, 290, '#bbf7d0', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre proprietățile apei: o cercetăm cu simțurile și cu termometrul, vedem ce face când îngheață și ce dizolvă și aflăm la ce o folosim ca gheață, ca apă lichidă și ca abur.' },
  { c: 'C', poza: 'gandeste', t: 'Apa o folosesc în fiecare zi. Ce lucru nou pot afla despre ea?' },
  { c: 'B', poza: 'arata', t: 'De pildă, de ce crapă iarna o sticlă cu apă uitată pe balcon, de ce plutesc cuburile de gheață sau de ce, la munte, mâncarea fierbe mai greu. Răspunsurile stau în proprietățile apei.', s: { obiecte: INTREBARI } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știm că apa se găsește în trei stări de agregare. Solidă, ca gheața și zăpada. Lichidă, ca apa de la robinet. Și gazoasă, ca vaporii de apă din aer. Ea trece dintr-o stare în alta prin topire, înghețare, evaporare și condensare. Așa se formează și circuitul apei în natură.', s: { obiecte: STARI } },
  { c: 'B', q: { text: 'Cum se numește trecerea apei din lichid în vapori?', var: ['evaporare', 'topire', 'înghețare'], corect: 'evaporare', bine: 'Corect! Băltoaca se usucă la soare prin evaporare.', rau: 'Topirea e trecerea din solid în lichid, înghețarea invers. Din lichid în vapori, apa trece prin evaporare.' }, s: { obiecte: STARI } },

  // Apa cercetată cu simțurile
  { cap: 2, c: 'B', poza: 'arata', t: 'O proprietate este o însușire după care recunoaștem un material. Pe unele le aflăm cu simțurile: văzul, mirosul, gustul, pipăitul. Pe altele le măsurăm cu instrumente, ca termometrul.', s: { obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Un cercetător lucrează în siguranță. Nu gustă nimic necunoscut. Ca să miroasă un lichid, nu bagă nasul în pahar, ci face vânt cu palma deasupra lui, spre nas. Și lucrează cu un adult alături.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Începem cu văzul. Punem paharul cu apă curată pe o foaie scrisă. Apa nu are nicio culoare, deci este incoloră. Iar literele se văd prin ea, deci este transparentă.', s: { obiecte: FOAIE } },
  { c: 'B', poza: 'arata', t: 'Apa curată nu are miros: este inodoră. Nu are nici gust: cuvântul științific pentru fără gust este insipidă. Gustăm doar apă de băut, dintr-un pahar curat.', s: { obiecte: FISA_GOALA.slice(0, 4) } },
  { c: 'B', q: { text: 'Apa curată nu are gust. Cum spunem cu un singur cuvânt?', var: ['insipidă', 'inodoră', 'incoloră'], corect: 'insipidă', bine: 'Corect! Insipidă înseamnă fără gust. Inodoră e fără miros, iar incoloră, fără culoare.', rau: 'Fără gust se spune insipidă. Inodoră înseamnă fără miros, iar incoloră, fără culoare.' }, s: { obiecte: cu(FISA_GOALA.slice(0, 4), 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu pipăitul și cu ochii aflăm că apa lichidă curge și nu are formă proprie: ia forma vasului în care o turnăm, pahar, sticlă sau oală. Gheața, în schimb, are formă proprie.', s: { obiecte: FORMA } },
  { c: 'B', q: { text: 'Torni apa dintr-un pahar într-o sticlă. Ce formă are apa?', var: ['forma sticlei', 'forma paharului', 'o formă proprie'], corect: 'forma sticlei', bine: 'Bravo! Apa lichidă ia forma vasului în care se află.', rau: 'Apa lichidă nu are formă proprie: ia forma vasului în care o turnăm, acum a sticlei.' }, s: { obiecte: FORMA } },
  { c: 'B', q: { text: 'Prin apa curată din pahar se văd literele de pe foaie. Cum este apa?', var: ['transparentă', 'inodoră', 'insipidă'], corect: 'transparentă', bine: 'Corect! Prin apa transparentă vedem ce e în spatele ei.', rau: 'Inodoră înseamnă fără miros, insipidă, fără gust. Dacă vedem prin ea, apa e transparentă.' }, s: { obiecte: FOAIE } },

  // Apa și temperatura
  { cap: 3, c: 'B', poza: 'arata', t: 'Termometrul ne arată alte două proprietăți. Apa curată îngheață la zero grade Celsius și fierbe la o sută de grade Celsius, la nivelul mării. Între aceste temperaturi, apa este lichidă.', s: { obiecte: TERMOMETRU } },
  { c: 'B', poza: 'arata', t: 'Sus, pe munte, aerul apasă mai slab, iar apa fierbe la mai puțin de o sută de grade. Pe vârful Omu, în munții Bucegi, fierbe cam la nouăzeci și două de grade. De aceea, acolo cartofii fierb mai greu.', s: { obiecte: MUNTE } },
  { c: 'B', q: { text: 'La ce temperatură îngheață apa curată?', var: ['la zero grade', 'la zece grade', 'la o sută de grade'], corect: 'la zero grade', bine: 'Bravo! La zero grade Celsius apa curată se transformă în gheață.', rau: 'La o sută de grade apa fierbe. Apa curată îngheață la zero grade Celsius.' }, s: { obiecte: cu(TERMOMETRU, 't0', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe un vârf de munte înalt, apa fierbe:', var: ['sub o sută de grade', 'peste o sută de grade', 'exact la o sută de grade'], corect: 'sub o sută de grade', bine: 'Corect! Sus, aerul apasă mai slab, iar apa fierbe la o temperatură mai mică.', rau: 'Pe munte, aerul apasă mai slab și apa fierbe sub o sută de grade.' }, s: { obiecte: MUNTE } },

  // Apa care îngheață
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o proprietate rară. Cele mai multe materiale ocupă mai puțin loc când se solidifică. Apa face invers: când îngheață, se umflă. Din zece căni de apă ies cam unsprezece căni de gheață.', s: { obiecte: ZECE } },
  { c: 'B', poza: 'arata', t: 'Un pahar plin cu gheață cântărește mai puțin decât un pahar plin cu apă. De aceea gheața plutește: cuburile stau sus în pahar, iar sloiurile plutesc pe râu.', s: { obiecte: PLUTIRE } },
  { c: 'B', poza: 'arata', t: 'Această proprietate salvează peștii. Iarna, lacul îngheață de sus în jos. Gheața plutește și face un capac deasupra, iar dedesubt apa rămâne lichidă. Peștii iernează liniștiți la fund.', s: { obiecte: LAC } },
  { c: 'B', q: { text: 'Umpli ochi cu apă o sticlă de plastic și o pui la congelator. Ce se întâmplă?', var: ['se umflă sau crapă', 'se strânge', 'rămâne la fel'], corect: 'se umflă sau crapă', bine: 'Bravo! Gheața ocupă mai mult loc decât apa și nu mai încape în sticlă.', rau: 'Când îngheață, apa se umflă. Sticla plină ochi nu mai are loc pentru ea, așa că se umflă sau crapă.' }, s: { obiecte: ZECE } },
  { c: 'B', q: { text: 'De ce plutește gheața pe apă?', var: ['e mai ușoară decât aceeași cantitate de apă', 'e mai rece', 'e mai tare'], corect: 'e mai ușoară decât aceeași cantitate de apă', bine: 'Corect! Gheața ocupă mai mult loc, deci un pahar de gheață cântărește mai puțin.', rau: 'Când îngheață, apa se umflă. Un pahar de gheață e mai ușor decât unul de apă, așa că gheața plutește.' }, s: { obiecte: PLUTIRE } },

  // Apa dizolvă
  { cap: 5, c: 'B', poza: 'arata', t: 'Încă o proprietate: apa dizolvă multe substanțe. Pune o linguriță de sare într-un pahar cu apă și amestecă. Sarea pare că dispare, dar apa capătă gust sărat: sarea s-a dizolvat. La fel face zahărul.', s: { obiecte: DIZOLVA } },
  { c: 'C', poza: 'gandeste', t: 'Și nisipul? Dacă amestec mult, se dizolvă și el?' },
  { c: 'B', poza: 'arata', t: 'Nu. Nisipul se așază la fund, oricât ai amesteca, iar uleiul se adună deasupra. Ele nu se dizolvă în apă. Și încă ceva: în apa caldă, zahărul se dizolvă mai repede decât în apa rece.', s: { obiecte: cu(DIZOLVA, ['dz3', 'dz4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De aceea apa din natură nu este niciodată doar apă. Apa mării are multă sare dizolvată, iar apa minerală are săruri luate din rocile prin care a curs până la izvor.', s: { obiecte: DIZ_LOC } },
  { c: 'B', q: { text: 'Care se dizolvă în apă?', var: ['zahărul', 'nisipul', 'uleiul'], corect: 'zahărul', bine: 'Bravo! Zahărul se dizolvă, iar apa devine dulce.', rau: 'Nisipul se așază la fund, uleiul se adună deasupra. Zahărul se dizolvă în apă.' }, s: { obiecte: cu(DIZOLVA, 'dz2', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să se dizolve zahărul mai repede în ceai. Cum trebuie să fie ceaiul?', var: ['cald', 'rece', 'înghețat'], corect: 'cald', bine: 'Corect! În apa caldă, zahărul se dizolvă mai repede.', rau: 'În apa rece zahărul se dizolvă greu. În apa caldă se dizolvă mai repede.' }, s: { obiecte: cu(DIZOLVA, 'dz6', { lumina: true }) } },

  // Utilizările apei
  { cap: 6, c: 'B', poza: 'arata', t: 'Fără apă nu există viață. Mai mult de jumătate din corpul nostru este apă. Plantele iau apa din sol, iar în râuri, lacuri și mări trăiesc nenumărate viețuitoare.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Gheața răcește și păstrează: răcim băuturile, ținem peștele pe gheață la piață, punem pungi cu gheață în lada frigorifică. Iarna, pe gheață și zăpadă patinăm și ne dăm cu sania.', s: { obiecte: [...COLOANE, ...SOLIDA] } },
  { c: 'B', poza: 'arata', t: 'Apa lichidă o bem, gătim și facem curat cu ea. Agricultorii irigă câmpurile, iar pe râuri plutesc vapoare. Apa care curge învârte turbinele hidrocentralelor, care fac curent electric. Pompierii sting incendiile cu ea.', s: { obiecte: [...COLOANE, ...SOLIDA, ...LICHIDA] } },
  { c: 'B', poza: 'arata', t: 'Aburul gătește legumele, netezește hainele la călcat și curăță de microbi borcanele. Pe vremuri, aburul punea în mișcare locomotivele. Aburul arde pielea, deci cu el lucrează doar adulții.', s: { obiecte: [...COLOANE, ...SOLIDA, ...LICHIDA, ...GAZ] } },
  { c: 'B', q: { text: 'Ce învârte turbinele unei hidrocentrale?', var: ['apa care curge', 'gheața', 'aburul de la oală'], corect: 'apa care curge', bine: 'Bravo! Apa lichidă care curge învârte turbinele și așa se face curent electric.', rau: 'La hidrocentrală, apa lichidă care curge învârte turbinele.' }, s: { obiecte: [...COLOANE, ...SOLIDA, ...LICHIDA, ...GAZ] } },
  { c: 'B', poza: 'arata', t: 'Acum sortezi tu, după starea apei: limonada cu gheață, ciorba, legumele la abur, patinoarul, irigarea grădinii și călcatul cu abur.', s: { obiecte: SORT_AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Limonada cu gheață și patinoarul folosesc apa solidă. Ciorba și irigarea, apa lichidă. Legumele la abur și călcatul, aburul.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Pentru ce mai folosim aburul?', var: ['la curățat borcanele', 'la patinaj', 'la irigat'], corect: 'la curățat borcanele', bine: 'Corect! Aburul fierbinte omoară microbii din borcane.', rau: 'Patinajul folosește gheața, irigatul folosește apa lichidă. Aburul curăță borcanele de microbi.' }, s: { obiecte: SORTAT } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: incoloră, inodoră și fără gust nu înseamnă bună de băut. Microbii nu se văd, nu miros și nu au gust. Bem doar apă potabilă, adică verificată: de la robinet, din sticle sau de la un izvor cu panou care spune că e potabilă.', s: { obiecte: PARAU } },
  { c: 'B', q: { text: 'Apa unui pârâu de munte e limpede și rece. O bem?', var: ['nu, nu e verificată', 'da, e limpede', 'da, e rece'], corect: 'nu, nu e verificată', bine: 'Bravo! Nu știm ce microbi are, chiar dacă arată curată. Bem din sticla noastră.', rau: 'Limpezimea și răcoarea nu arată microbii. Apa nepotabilă poate îmbolnăvi, așa că nu o bem.' }, s: { obiecte: PARAU } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa mării e transparentă, dar are gust sărat, din cauza sării dizolvate. Proprietățile din fișa noastră sunt ale apei curate.', s: { obiecte: MARE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: dacă dai focul mai tare sub oala în care apa fierbe deja, apa nu trece de o sută de grade. Fierbe doar mai tare și se evaporă mai repede. Un foc mic e de ajuns, iar așa economisim gaz.', s: { obiecte: FOC } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: și gheața poate răni. Ținută mult timp direct pe piele, o rănește ca o degerătură. Compresa rece se învelește într-un prosop și se ține doar câteva minute.', s: { obiecte: COMPRESA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm totul într-o excursie la munte. Vrem ca sandvișurile să stea reci, așa că punem în rucsac o sticlă cu apă înghețată. Aseară am umplut-o doar trei sferturi, nu până sus.', s: { obiecte: RUCSAC } },
  { c: 'B', q: { text: 'De ce n-am umplut sticla până sus înainte s-o înghețăm?', var: ['gheața ocupă mai mult loc', 'ca să fie mai ușoară', 'apa s-ar evapora'], corect: 'gheața ocupă mai mult loc', bine: 'Bravo! Am lăsat loc pentru gheață, care se umflă. Așa sticla nu crapă.', rau: 'Apa se umflă când îngheață. Dacă sticla e plină ochi, gheața nu mai încape și o crapă.' }, s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Seara, la cabana de lângă vârf, cabanierul fierbe paste, care se înmoaie mai încet decât acasă: aici apa fierbe sub o sută de grade. Noi stăm departe de aragaz și de aburul fierbinte.', s: { obiecte: CABANA } },
  { c: 'B', poza: 'arata', t: 'Toamna, bunicul golește furtunul din grădină și închide robinetul de afară. Apa rămasă înăuntru ar îngheța iarna, s-ar umfla și ar crăpa furtunul și țeava. La fel, apa care îngheață în crăpăturile stâncilor sparge, încet, piatra.', s: { obiecte: FURTUN } },
  { c: 'B', q: { text: 'De ce crapă iarna țevile neizolate, pline cu apă?', var: ['apa se umflă când îngheață', 'apa se evaporă', 'țevile se topesc'], corect: 'apa se umflă când îngheață', bine: 'Corect! Gheața ocupă mai mult loc decât apa din care s-a format și apasă pe țeavă.', rau: 'Când îngheață, apa ocupă mai mult loc și apasă pe pereții țevii, până o crapă.' }, s: { obiecte: FURTUN } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Apa curată: incoloră, transparentă, inodoră, insipidă.', 'Apa lichidă curge și ia forma vasului; gheața are formă proprie.', 'Îngheață la zero grade și fierbe la o sută de grade, la nivelul mării; pe munte, mai jos.', 'Când îngheață, apa se umflă: gheața plutește și poate crăpa vasele.', 'Apa dizolvă sarea și zahărul, dar nu nisipul și uleiul.', 'Gheața răcește; apa lichidă o bem și irigăm; aburul gătește și curăță.', 'Bem doar apă potabilă. Aburul și apa fierbinte ard.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['proprietate: însușire după care recunoaștem un material', 'incoloră: fără culoare; transparentă: vedem prin ea', 'inodoră: fără miros; insipidă: fără gust', 'a dizolva: a amesteca o substanță în apă până „dispare”', 'potabilă: bună de băut, verificată'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O proprietate este o însușire după care recunoaștem un material; o aflăm cu simțurile sau cu instrumente (termometrul).',
    'Apa curată este incoloră, transparentă, inodoră și insipidă. Apa lichidă curge și ia forma vasului.',
    'Apa curată îngheață la 0 °C și fierbe la 100 °C, la nivelul mării; pe munte fierbe la o temperatură mai mică.',
    'Când îngheață, apa ocupă mai mult loc: gheața plutește, lacurile îngheață de sus, sticlele și țevile pline pot crăpa.',
    'Apa dizolvă multe substanțe (sarea, zahărul), dar nu nisipul sau uleiul; în apa caldă zahărul se dizolvă mai repede.',
    'Utilizări: gheața – răcire, păstrare, patinaj; apa lichidă – băut, gătit, curățenie, irigații, hidrocentrale, pompieri; aburul – gătit, călcat, borcane curate.',
    'Bem doar apă potabilă. Aburul și apa fierbinte ard; gheața nu se ține direct pe piele.',
  ],
  cuvinte: [
    { cuvant: 'proprietate', sens: 'însușire după care recunoaștem un material' },
    { cuvant: 'incoloră / transparentă', sens: 'fără culoare / se vede prin ea' },
    { cuvant: 'inodoră / insipidă', sens: 'fără miros / fără gust' },
    { cuvant: 'a dizolva', sens: 'a amesteca o substanță în apă până nu se mai vede' },
    { cuvant: 'potabilă', sens: 'bună de băut, verificată' },
  ],
  intrebari: [
    { q: 'Numește patru proprietăți ale apei curate.', r: 'Este incoloră, transparentă, inodoră și insipidă (și ia forma vasului).' },
    { q: 'La ce temperaturi îngheață și fierbe apa curată?', r: 'Îngheață la 0 °C și fierbe la 100 °C, la nivelul mării.' },
    { q: 'Dă câte un exemplu de folosire a apei solide, lichide și a aburului.', r: 'Gheața răcește băuturile; apa lichidă o bem; aburul gătește legumele.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Apa curată e incoloră, transparentă, inodoră și insipidă. Îngheață la zero grade și fierbe la o sută de grade, la nivelul mării.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Apa curată nu are culoare. Ea este:', null, 'incoloră', ['inodoră', 'insipidă'], 'Incoloră înseamnă fără culoare.'),
    e('În ce stare folosim apa într-o compresă rece?', null, 'solidă', ['lichidă', 'gazoasă'], 'Compresa rece are gheață, adică apă solidă, învelită într-un prosop.'),
    e('Ce apă bem?', null, 'apa potabilă', ['apa din pârâu', 'apa de mare'], 'Bem doar apă potabilă, verificată. Apa de mare e sărată, iar cea din pârâu poate avea microbi.'),
    e('Ce formă are apa lichidă?', null, 'forma vasului', ['formă de cub', 'formă de sferă'], 'Apa lichidă nu are formă proprie: ia forma vasului în care se află.'),
    // mediu
    e('La ce folosim aburul?', null, 'la gătit legume', ['la răcit sucul', 'la patinaj'], 'Aburul gătește legumele și netezește hainele.'),
    e('Un lichid fără miros este:', null, 'inodor', ['insipid', 'incolor'], 'Inodor înseamnă fără miros, insipid înseamnă fără gust.'),
    e('Ce nu se dizolvă în apă?', null, 'nisipul', ['sarea', 'zahărul'], 'Nisipul se așază la fund. Sarea și zahărul se dizolvă.'),
    e('La câte grade fierbe apa la malul mării?', null, 'la o sută de grade', ['la zero grade', 'la cincizeci de grade'], 'La nivelul mării, apa curată fierbe la o sută de grade Celsius.'),
    e('De ce plutește gheața pe apă?', null, 'e mai ușoară decât apa', ['e mai rece', 'e mai tare'], 'Gheața ocupă mai mult loc decât apa, așa că un pahar plin cu gheață cântărește mai puțin.'),
    // de gândire
    e('Pe un vârf de munte înalt, apa fierbe:', null, 'sub o sută de grade', ['peste o sută de grade', 'exact la o sută de grade'], 'Sus, aerul apasă mai slab, iar apa fierbe la o temperatură mai mică.'),
    e('De ce crapă iarna țevile neizolate, pline cu apă?', null, 'apa se umflă când îngheață', ['apa se evaporă', 'țevile se topesc'], 'Gheața ocupă mai mult loc decât apa din care s-a format și apasă pe țeavă.'),
    e('De ce nu îngheață lacul până la fund iarna?', null, 'gheața plutește și face un capac', ['peștii încălzesc apa', 'apa de lac nu îngheață'], 'Gheața plutește deasupra și apără apa de dedesubt de frig.'),
    e('Apa unui pârâu e limpede, fără miros și fără gust. Este sigur potabilă?', null, 'nu, poate avea microbi', ['da, sigur', 'da, dacă e rece'], 'Microbii nu se văd și nu au gust. Bem doar apă verificată.'),
  ];
}
