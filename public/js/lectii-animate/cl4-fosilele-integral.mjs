// Științe ale naturii, clasa a IV-a (varianta Integrală): Mărturii ale vieții din trecut: fosilele — toată lecția de la
// școală, spusă concis. Ce știm deja: ciclul vieții, descompunătorii (de ce puține viețuitoare devin fosile). Ce sunt
// fosilele (din latină: „scos din pământ”), paleontologia, paleontologul (față de arheolog). Cum se formează o fosilă, pas cu
// pas. Felurile fosilelor: părți ale corpului, urme fosile, amprente, chihlimbar, mamuți în solul înghețat, cărbunele.
// Ce aflăm din fosile: cum arătau viețuitoarele, ce mâncau (dinții), cum era locul (pești pe deal, scoici pe munte),
// straturile ca o carte, specii dispărute. Fosile din România: Țara Hațegului (Nopcea, dinozaurii pitici, geoparcul),
// ursul de peșteră din Peștera Urșilor, deinoteriul de la Muzeul Antipa, romanitul de la Colți. Capcane (oamenii și
// dinozaurii, mamutul nu e dinozaur, păsările – urmașele dinozaurilor, nu orice piatră e fosilă). Aplicăm: ce facem când
// găsim o fosilă, amprenta în plastilină. Varianta De bază: cl4-fosilele. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-fosilele-integral', baza: 'cl4-fosilele', titlu: 'Mărturii ale vieții din trecut: fosilele', icon: '🦴', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-fosilele'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce sunt fosilele', 'Cum se formează o fosilă', 'Felurile fosilelor', 'Ce aflăm din fosile', 'Fosile din România', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 30, c: '#16a34a' });
// un strat de rocă: un dreptunghi colorat, întins pe lățimea dată
const strat = (k, fill, y, h = 62, w = 520, x = 312) => ({ k, img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect width="100" height="10" rx="1" fill="${fill}"/></svg>`)}`, m: w, h, x, y });
const ALB = (k, w, x, y, m = 17) => ({ k, w, x, y, m, c: '#ffffff' });

// ---------- tabla ----------
const PIATRA = [ob('pi', '🪨', 'piatra cu scoică', 230, 160, 130), ob('ps', '🐚', '', 230, 150, 44), et('pt', 'fosilă = mărturie a vieții din trecut', 400, 320, '#fde68a', 19)];
const CICLU = [
  ob('l1', '🌱', 'se naște', 90, 120, 64), ob('l2', '🌿', 'crește', 240, 120, 64), ob('l3', '🌻', 'se înmulțește', 390, 120, 64), ob('l4', '🍂', 'moare', 530, 120, 64),
  et('l5', 'descompunătorii: bacterii, ciuperci, râme', 312, 260, '#bbf7d0', 19), et('l6', 'resturile devin hrană pentru sol', 312, 320, '#f8fafc', 19),
];
const RARE = [ob('r1', '🍂', 'cele mai multe resturi dispar', 170, 140, 100), ob('r2', '🦴', 'foarte puține devin fosile', 454, 140, 100), et('r3', 'doar în condiții speciale', 312, 310, '#fde68a', 21)];
const DEF = [
  et('d1', 'FOSILA: rămășiță sau urmă a unei viețuitoare de demult,', 312, 60, '#bbf7d0', 18), et('d2', 'păstrată în rocă', 312, 105, '#bbf7d0', 18),
  et('d3', 'de demult = acum mii sau milioane de ani', 312, 190, '#fde68a', 19),
  et('d4', 'fosilă: din latină, „scos din pământ”', 312, 270, '#f8fafc', 19),
];
const TERMENI = [
  et('t1', 'paleontologie: știința care studiază fosilele', 312, 80, '#bbf7d0', 19),
  et('t2', 'paleontolog: cercetătorul fosilelor', 312, 160, '#bbf7d0', 19),
  et('t3', 'arheolog: cercetează urmele oamenilor de demult', 312, 260, '#f8fafc', 18),
];
const ALEGE = [ob('al1', '🦴', 'os pietrificat', 112, 150, 80), ob('al2', '🍗', 'os de pui de azi', 312, 150, 80), ob('al3', '🪨', 'piatră de râu', 512, 150, 80)];
const PASII = [
  et('f1', '1. moare lângă apă; mâlul îl acoperă repede', 312, 50, '#e5e7eb', 18),
  et('f2', '2. părțile moi putrezesc; rămân părțile tari', 312, 130, '#e5e7eb', 18),
  et('f3', '3. straturile devin rocă; mineralele iau locul osului', 312, 210, '#e5e7eb', 18),
  et('f4', '4. ploaia, vântul, râurile rod roca: fosila iese la iveală', 312, 290, '#e5e7eb', 18),
];
const CORP = [
  et('cc', 'părți ale corpului, transformate în piatră', 312, 50, '#fde68a', 19),
  ob('c1', '🦴', 'oase', 90, 170, 74), ob('c2', '🦷', 'dinți', 235, 170, 74), ob('c3', '🐚', 'cochilii', 380, 170, 74), ob('c4', '🪵', 'trunchi pietrificat', 530, 170, 74),
];
const URME = [
  et('uu', 'urme fosile și amprente', 312, 50, '#bfdbfe', 19),
  ob('u1', '👣', 'pași în nămol întărit', 112, 170, 74), ob('u2', '🪱', 'galerii de viermi', 312, 170, 74), ob('u3', '🍃', 'amprenta unei frunze', 512, 170, 74),
];
const CHIHLIMBAR = [
  ob('h1', '🌲', 'rășină lipicioasă', 100, 140, 84), sag('hs1', 196, 140), ob('h2', '🦟', 'insectă prinsă', 290, 140, 64), sag('hs2', 384, 140),
  ob('h3', '🟠', 'chihlimbar', 490, 140, 84),
  et('h4', 'insecta se păstrează întreagă', 312, 300, '#fde68a', 19),
];
const MAMUT = [ob('mm', '🦣', 'puiul de mamut', 200, 150, 120), ob('mg', '🧊', 'solul înghețat', 440, 150, 100), et('mx', 'păstrat cu blană cu tot', 312, 310, '#bfdbfe', 20)];
const CARBUNE = [ob('cb1', '🌿', 'păduri de ferigi uriașe', 160, 140, 100), sag('cbs', 312, 140), ob('cb2', '⚫', 'cărbunele', 464, 140, 100), et('cb3', 'în cărbune: amprente de frunze', 312, 300, '#f8fafc', 19), et('cb4', 'cărbunele, petrolul, gazele: combustibili fosili', 312, 350, '#fde68a', 17)];
const SCHELET = [ob('sk1', '🦴', 'oasele găsite', 140, 140, 90), sag('sks', 280, 140), ob('sk2', '🦕', 'scheletul refăcut', 430, 140, 120), et('sk3', 'la muzeu: cum arăta animalul', 312, 310, '#bbf7d0', 20)];
const DINTI = [ob('di1', '🔪', 'ascuțiți, zimțați: carnivor', 170, 140, 80), ob('di2', '🌿', 'pentru mestecat plante: ierbivor', 450, 140, 80), et('di3', 'dinții ne spun ce mânca animalul', 312, 310, '#fde68a', 20)];
const DEAL = [ob('dl1', '⛰️', 'deal departe de mare', 200, 150, 110), ob('dl2', '🐟', 'pești pietrificați', 430, 150, 90), et('dl3', 'cândva, aici a fost apă', 312, 310, '#bfdbfe', 21)];
const CARIERA = [
  strat('r1', '#d9b98f', 80), strat('r2', '#ad8559', 160), strat('r3', '#7a5a38', 240),
  ALB('rl1', 'sus', 90, 80), ALB('rl2', 'mijloc', 90, 160), ALB('rl3', 'jos', 90, 240),
  ob('rf1', '🦷', 'dinte de mamut', 330, 80, 44), ob('rf2', '🦴', 'os de dinozaur', 330, 160, 48), ob('rf3', '🐚', 'amonit', 330, 240, 44),
];
const ISTORIE = [...CARIERA, et('ri', 'jos: cel mai vechi · sus: cel mai nou', 312, 330, '#fde68a', 19)];
const DISPARUTE = [ob('ds1', '🦕', 'dinozaurii', 112, 140, 84), ob('ds2', '🐚', 'amoniții', 312, 140, 84), ob('ds3', '🦣', 'mamuții', 512, 140, 84), et('ds4', 'le cunoaștem doar din fosile', 312, 300, '#fecaca', 21)];
const HATEG = [
  ob('g1', '🏝️', 'Insula Hațeg', 140, 140, 110), ob('g2', '🦕', 'dinozauri pitici', 340, 150, 64), ob('g3', '🥚', 'ouă fosile', 500, 150, 60),
  et('g4', 'Franz Nopcea: primul care i-a studiat', 312, 290, '#bbf7d0', 19), et('g5', 'azi: Geoparcul Țara Hațegului', 312, 345, '#f8fafc', 18),
];
const PITIC = [ob('pc1', '🦕', 'ruda de pe continent', 190, 150, 150), ob('pc2', '🦕', 'ruda de pe insulă', 450, 180, 60), et('pc3', 'pe insulă: hrană puțină, animale mai mici', 312, 320, '#fde68a', 19)];
const ROMANIA = [
  ob('ro1', '🐻', 'ursul de peșteră', 112, 130, 80), ob('ro2', '🐘', 'deinoteriul', 312, 130, 80), ob('ro3', '🟠', 'romanitul', 512, 130, 80),
  et('ro4', 'Peștera Urșilor, Apuseni', 112, 260, '#f8fafc', 15), et('ro5', 'Muzeul Antipa', 312, 260, '#f8fafc', 15), et('ro6', 'Colți, Buzău', 512, 260, '#f8fafc', 15),
];
const AXA = [
  { k: 'ax', w: '━━━━━━━━━━━━━━━━━━━━━━━━━━', x: 312, y: 160, m: 22, c: '#ffffff' },
  ob('a1', '🦕', 'dinozaurii', 100, 100, 56), et('a1t', 'dispar acum cam 66 de milioane de ani', 170, 230, '#fecaca', 16),
  ob('a2', '🦣', 'mamuții', 430, 100, 56), ob('a3', '🧍', 'oamenii', 540, 100, 56),
  et('a4', 'oamenii și mamuții: mult mai târziu', 440, 300, '#bbf7d0', 16),
];
const PASARI = [ob('ps1', '☄️', 'asteroid uriaș', 150, 140, 90), ob('ps2', '🦖', 'dinozaurii mari dispar', 330, 140, 90), ob('ps3', '🐦', 'păsările: urmașele lor', 510, 140, 90)];
const URIASI = [ob('ur1', '🐘', 'deinoteriul: rudă a elefanților', 170, 150, 110), ob('ur2', '🦣', 'mamutul: rudă a elefanților', 450, 150, 110), et('ur3', 'mari și vechi, dar NU dinozauri', 312, 310, '#fecaca', 20)];
const GASIT = [
  ob('ga1', '📷', 'fotografiez', 112, 150, 74), ob('ga2', '📓', 'notez locul', 312, 150, 74), ob('ga3', '🧑‍🏫', 'arăt unui adult', 512, 150, 74),
  et('ga4', 'în rezervații și geoparcuri, fosila rămâne pe loc', 312, 300, '#fecaca', 18),
];
const PLASTILINA = [ob('pl1', '🐚', 'scoica', 150, 150, 80), sag('pls', 290, 150), ob('pl2', '🟫', 'amprenta în plastilină', 440, 150, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre fosile: ce sunt, cum se formează, ce feluri există, ce ne povestesc despre trecutul Pământului și ce fosile s-au găsit în România.' },
  { c: 'C', poza: 'gandeste', t: 'La bunici, pe o piatră din grădină, se vede o scoică. Parcă ar fi desenată. Cine a desenat-o?', s: { obiecte: PIATRA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Nimeni! Este urma unei scoici adevărate, care a trăit acum foarte mult timp. Piatra bunicilor este o fosilă, o mărturie a vieții din trecut.', s: { obiecte: PIATRA } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știm că orice viețuitoare se naște, crește, se înmulțește și moare. După moarte, resturile ei sunt descompuse de bacterii, de ciuperci și de râme. Așa devin hrană pentru sol.', s: { obiecte: CICLU } },
  { c: 'B', poza: 'arata', t: 'De aceea, cele mai multe resturi dispar fără urmă. Foarte puține viețuitoare devin fosile, și doar în condiții speciale. Vom vedea îndată care sunt acestea.', s: { obiecte: RARE } },
  { c: 'B', q: { text: 'Ce se întâmplă, de obicei, cu o frunză căzută în pădure?', var: ['e descompusă și hrănește solul', 'devine fosilă', 'rămâne neschimbată'], corect: 'e descompusă și hrănește solul', bine: 'Corect! Ciupercile, bacteriile și râmele o descompun, iar solul devine mai bogat.', rau: 'Foarte puține resturi devin fosile. De obicei, frunza e descompusă și devine hrană pentru sol.' }, s: { obiecte: cu(CICLU, 'l5', { lumina: true }) } },

  // Ce sunt fosilele
  { cap: 2, c: 'B', poza: 'arata', t: 'Fosila este o rămășiță sau o urmă a unei viețuitoare care a trăit acum foarte mult timp, mii sau chiar milioane de ani, păstrată în rocă. Cuvântul vine din limba latină și înseamnă scos din pământ.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Știința care studiază fosilele se numește paleontologie, iar cercetătorul ei este paleontologul. Nu-l confunda cu arheologul, care cercetează urmele lăsate de oamenii de demult: unelte, vase, case.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Cum se numește cercetătorul care studiază fosilele?', var: ['paleontolog', 'arheolog', 'geograf'], corect: 'paleontolog', bine: 'Bravo! Paleontologul studiază viețuitoarele de demult, după fosilele lor.', rau: 'Arheologul cercetează urmele oamenilor din trecut. Fosilele le studiază paleontologul.' }, s: { obiecte: cu(TERMENI, 't2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este o fosilă?', var: ['un os pietrificat, foarte vechi', 'un os de pui de azi', 'o piatră de râu'], corect: 'un os pietrificat, foarte vechi', bine: 'Corect! O fosilă vine de la o viețuitoare de demult și s-a păstrat în rocă.', rau: 'Osul de azi nu e vechi, iar piatra de râu nu vine de la o viețuitoare. Fosila este osul pietrificat, foarte vechi.' }, s: { obiecte: ALEGE } },

  // Cum se formează o fosilă
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum se formează o fosilă? Mai întâi, un animal moare lângă un râu, un lac sau o mare. Corpul lui trebuie acoperit repede de mâl și nisip, care îl feresc de animalele care mănâncă resturi și de descompunători.', s: { obiecte: PASII.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Apoi părțile moi putrezesc. Rămân doar părțile tari: oasele, dinții, cochilia. Peste ele se adună, vreme foarte îndelungată, alte și alte straturi de mâl și nisip.', s: { obiecte: PASII.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Straturile se întăresc și devin rocă. Apa care curge prin rocă aduce minerale, care iau încet locul osului. Osul devine piatră, dar își păstrează forma.', s: { obiecte: PASII.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Peste foarte mult timp, ploaia, vântul și râurile rod roca, iar fosila iese la iveală. Atunci o poate găsi un paleontolog sau chiar un copil atent.', s: { obiecte: PASII } },
  { c: 'B', q: { text: 'Ce părți ale unui animal ajung mai ușor fosile?', var: ['oasele și dinții', 'pielea și blana', 'ochii și inima'], corect: 'oasele și dinții', bine: 'Bravo! Părțile tari rezistă destul cât să fie acoperite de straturi.', rau: 'Părțile moi putrezesc repede. Se păstrează părțile tari: oasele, dinții, cochiliile.' }, s: { obiecte: cu(PASII, 'f2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce trebuie să se întâmple repede cu un animal mort, ca să devină fosilă?', var: ['să fie acoperit de mâl', 'să stea la soare', 'să fie mâncat'], corect: 'să fie acoperit de mâl', bine: 'Corect! Mâlul și nisipul îl apără până când straturile se transformă în rocă.', rau: 'La soare sau mâncat de alte animale, corpul dispare. Trebuie acoperit repede de mâl și nisip.' }, s: { obiecte: cu(PASII, 'f1', { lumina: true }) } },

  // Felurile fosilelor
  { cap: 4, c: 'B', poza: 'arata', t: 'Fosilele sunt de mai multe feluri. Unele sunt chiar părți ale viețuitoarei, transformate în piatră: oase, dinți, cochilii, chiar trunchiuri întregi de copaci pietrificați.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Altele sunt urme lăsate de viețuitoare: pașii unui dinozaur în nămolul întărit sau galeriile săpate de viermi. Ele se numesc urme fosile. Când o frunză sau o scoică lasă doar forma ei în piatră, spunem că avem o amprentă.', s: { obiecte: URME } },
  { c: 'B', q: { text: 'Pașii unui dinozaur, păstrați în piatră. Ce fel de fosilă sunt?', var: ['urme fosile', 'oase pietrificate', 'nu sunt fosile'], corect: 'urme fosile', bine: 'Corect! Dinozaurul nu s-a păstrat acolo, dar urma lăsată de el da.', rau: 'Pașii nu sunt o parte din corp, ci o urmă lăsată de animal. De aceea se numesc urme fosile.' }, s: { obiecte: cu(URME, 'u1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele fosile s-au păstrat întregi. Insecte mici au rămas prinse în rășina lipicioasă a copacilor foarte vechi. Rășina s-a întărit și a devenit chihlimbar, iar insecta se vede prin el ca printr-o fereastră.', s: { obiecte: CHIHLIMBAR } },
  { c: 'B', poza: 'arata', t: 'În ținuturile foarte reci, în solul care stă înghețat tot anul, s-au găsit pui de mamut întregi, cu blană cu tot. Gheața i-a păstrat ca un congelator uriaș.', s: { obiecte: MAMUT } },
  { c: 'B', poza: 'arata', t: 'Și cărbunele s-a format din resturile unor păduri foarte vechi, de ferigi și alte plante uriașe. În bucățile de cărbune se văd uneori amprente de frunze. De aceea, cărbunele, petrolul și gazele naturale se numesc combustibili fosili.', s: { obiecte: CARBUNE } },
  { c: 'B', q: { text: 'Ce este chihlimbarul?', var: ['rășină de copac întărită', 'gheață foarte veche', 'nisip topit'], corect: 'rășină de copac întărită', bine: 'Bravo! În chihlimbar s-au păstrat insecte întregi, de foarte demult.', rau: 'Chihlimbarul s-a format din rășina lipicioasă a copacilor foarte vechi, care s-a întărit.' }, s: { obiecte: cu(CHIHLIMBAR, 'h3', { lumina: true }) } },

  // Ce aflăm din fosile
  { cap: 5, c: 'B', poza: 'arata', t: 'Fosilele ne spun cum arătau viețuitoarele de demult. Paleontologii așază oasele găsite la locul lor și refac scheletul întreg. Așa putem vedea la muzeu un dinozaur pe care nu l-a văzut niciun om viu.', s: { obiecte: SCHELET } },
  { c: 'B', poza: 'arata', t: 'Fosilele ne spun și ce mâncau animalele. Dinții ascuțiți și zimțați, ca un cuțit de pâine, erau ai carnivorelor. Ierbivorele aveau dinți potriviți pentru rupt și mestecat plante.', s: { obiecte: DINTI } },
  { c: 'B', q: { text: 'Un dinte fosil nu e ascuțit și e bun pentru mestecat plante. Ce mânca animalul?', var: ['plante', 'alte animale', 'pietre'], corect: 'plante', bine: 'Bravo! Un astfel de dinte era al unui ierbivor.', rau: 'Dinții ascuțiți și zimțați sunt ai carnivorelor. Dinții buni pentru mestecat plante sunt ai ierbivorelor.' }, s: { obiecte: cu(DINTI, 'di2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fosilele ne spun cum era locul. Dacă pe un deal, departe de mare, găsim pești pietrificați, înseamnă că acolo a fost cândva apă. Scoicile de mare găsite pe munți arată că acele roci s-au format pe fundul unei mări.', s: { obiecte: DEAL } },
  { c: 'B', poza: 'arata', t: 'Straturile de rocă sunt ca paginile unei cărți despre istoria Pământului. De obicei, cele de jos s-au așezat primele, deci sunt mai vechi, iar fosilele din ele sunt mai vechi decât cele de deasupra.', s: { obiecte: CARIERA } },
  { c: 'B', q: { text: 'Într-o carieră, sus e un dinte de mamut, la mijloc un os de dinozaur, jos o cochilie de amonit. Care fosilă e cea mai veche?', var: ['cochilia de amonit', 'dintele de mamut', 'osul de dinozaur'], corect: 'cochilia de amonit', bine: 'Corect! Stă în stratul cel mai de jos, care s-a format primul.', rau: 'Straturile se așază unul peste altul. Cel de jos e cel mai vechi, deci cochilia de amonit.' }, s: { obiecte: ISTORIE } },
  { c: 'B', poza: 'arata', t: 'În sfârșit, fosilele ne arată că pe Pământ au trăit viețuitoare care azi nu mai există: dinozaurii, amoniții, mamuții. Le cunoaștem doar datorită fosilelor lor.', s: { obiecte: DISPARUTE } },
  { c: 'B', q: { text: 'Pe un munte găsim cochilii de scoici de mare. Ce aflăm?', var: ['acolo a fost cândva mare', 'scoicile urcau pe munți', 'acolo a nins mult'], corect: 'acolo a fost cândva mare', bine: 'Bravo! Rocile acelea s-au format pe fundul unei mări, iar apoi s-au ridicat.', rau: 'Scoicile de mare trăiesc doar în mare. Dacă le găsim pe munte, acolo a fost cândva mare.' }, s: { obiecte: DEAL } },

  // Fosile din România
  { cap: 6, c: 'B', poza: 'arata', t: 'Și în România s-au găsit fosile importante. În Țara Hațegului, în județul Hunedoara, acum mai bine de o sută de ani, sora tânărului Franz Nopcea a găsit niște oase ciudate. Fratele ei le-a studiat, a devenit paleontolog și a aflat că erau oase de dinozaur. Mai târziu s-au găsit acolo și ouă fosile.', s: { obiecte: HATEG } },
  { c: 'B', poza: 'arata', t: 'Nopcea a observat că dinozaurii de acolo erau mult mai mici decât rudele lor de pe alte continente. Explicația lui: pe vremea aceea, Hațegul era o insulă, cu loc și hrană puține, iar în foarte multe generații animalele au devenit tot mai mici. Azi, acolo este Geoparcul Țara Hațegului.', s: { obiecte: PITIC } },
  { c: 'B', q: { text: 'Cum explică cercetătorii dinozaurii pitici din Hațeg?', var: ['trăiau pe o insulă', 'erau doar pui', 'mâncau prea mult'], corect: 'trăiau pe o insulă', bine: 'Corect! Pe insula cu hrană puțină, de-a lungul multor generații, au devenit tot mai mici.', rau: 'Erau dinozauri adulți. Trăiau pe o insulă cu loc și hrană puține, unde, în multe generații, au devenit mai mici.' }, s: { obiecte: cu(PITIC, 'pc2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În Peștera Urșilor, din Munții Apuseni, s-au găsit multe schelete de urs de peșteră, o specie dispărută. La Muzeul Grigore Antipa din București stă scheletul unui deinoteriu găsit în România, o rudă uriașă a elefanților. Iar la Colți, în județul Buzău, se găsește un chihlimbar numit romanit, iar acolo există chiar un muzeu al chihlimbarului.', s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Unde s-au găsit multe schelete de urs de peșteră?', var: ['în Peștera Urșilor', 'în Delta Dunării', 'pe litoral'], corect: 'în Peștera Urșilor', bine: 'Corect! Peștera Urșilor, din Munții Apuseni, își are numele chiar de la ele.', rau: 'Scheletele ursului de peșteră s-au găsit în Peștera Urșilor, din Munții Apuseni.' }, s: { obiecte: cu(ROMANIA, 'ro1', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: oamenii nu au trăit în același timp cu dinozaurii! Dinozaurii mari au dispărut acum cam șaizeci și șase de milioane de ani, iar oamenii au apărut mult, mult mai târziu. Cu mamuții, însă, oamenii de demult chiar s-au întâlnit: i-au vânat și i-au desenat pe pereții peșterilor.', s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['oamenii au văzut mamuți', 'oamenii au vânat dinozauri', 'dinozaurii mari trăiesc azi'], corect: 'oamenii au văzut mamuți', bine: 'Corect! Oamenii de demult au trăit în vremea mamuților, dar nu și în vremea dinozaurilor.', rau: 'Dinozaurii au dispărut cu mult înainte să apară oamenii. Mamuții, în schimb, au trăit în același timp cu oamenii de demult.' }, s: { obiecte: cu(AXA, ['a2', 'a3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cei mai mulți cercetători cred că dinozaurii mari au dispărut după ce un asteroid uriaș a lovit Pământul și a schimbat clima. Dar nu toți au dispărut fără urmă: păsările de azi se trag din dinozauri mici.', s: { obiecte: PASARI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice animal uriaș de demult este dinozaur. Deinoteriul și mamutul erau rude ale elefanților și au trăit mult după dinozauri.', s: { obiecte: URIASI } },
  { c: 'B', q: { text: 'Mamutul era un dinozaur?', var: ['nu, era rudă a elefanților', 'da, unul mic', 'da, unul zburător'], corect: 'nu, era rudă a elefanților', bine: 'Bravo! Mamutul era o rudă a elefanților, cu blană lungă.', rau: 'Mamutul era o rudă a elefanților și a trăit mult după ce dispăruseră dinozaurii.' }, s: { obiecte: cu(URIASI, 'ur2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu orice piatră cu o formă ciudată este o fosilă. O fosilă are forma unei viețuitoare sau a urmei ei: un os, o cochilie, o frunză. Dacă nu ești sigur, o arăți unui adult sau la un muzeu.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ce faci dacă găsești o fosilă? Nu o spargi și nu o arunci. O fotografiezi, notezi locul și o arăți unui adult. Într-o rezervație sau într-un geoparc, fosila rămâne pe loc: luăm acasă doar fotografia. Fosilele importante ajung la muzee, ca să le vadă toată lumea.', s: { obiecte: GASIT } },
  { c: 'B', q: { text: 'Găsești o piatră cu o cochilie pietrificată. Ce faci mai întâi?', var: ['o arăt unui adult', 'o sparg cu ciocanul', 'o arunc în râu'], corect: 'o arăt unui adult', bine: 'Bravo! Un adult te ajută să afli ce ai găsit, fără să strici fosila.', rau: 'O fosilă spartă nu mai spune nimic. O arăți întâi unui adult, care te ajută să afli ce este.' }, s: { obiecte: GASIT } },
  { c: 'B', poza: 'arata', t: 'Poți face și tu o amprentă, ca o fosilă de jucărie. Apeși o cochilie într-o bucată de plastilină, apoi o ridici cu grijă. Rămâne forma ei, la fel ca amprentele din piatră, doar că acelea s-au format în milioane de ani.', s: { obiecte: PLASTILINA } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare când merg la bunici, mă uit cu atenție la pietrele din grădină. Poate mai găsesc o fosilă!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Fosila: rămășiță sau urmă a unei viețuitoare de demult, păstrată în rocă.', 'Paleontologia studiază fosilele.', 'Se formează când corpul e acoperit repede de mâl; părțile tari devin piatră.', 'Feluri: oase, dinți, cochilii, urme, amprente, chihlimbar, mamuți înghețați.', 'Fosilele arată cum arătau, ce mâncau și unde trăiau viețuitoarele.', 'Straturile de jos sunt, de obicei, mai vechi.', 'România: dinozaurii pitici din Hațeg, ursul de peșteră, deinoteriul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['fosilă: mărturie a vieții din trecut, păstrată în rocă', 'paleontolog: cercetătorul fosilelor', 'amprentă: forma lăsată în piatră', 'chihlimbar: rășină de copac întărită', 'pietrificat: transformat în piatră'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Fosila este o rămășiță sau o urmă a unei viețuitoare care a trăit acum mii sau milioane de ani, păstrată în rocă.',
    'Paleontologia este știința care studiază fosilele; cercetătorul ei este paleontologul.',
    'O fosilă se formează când corpul este acoperit repede de mâl și nisip; părțile tari (oase, dinți, cochilii) devin piatră.',
    'Feluri de fosile: părți ale corpului, urme fosile, amprente, insecte în chihlimbar, mamuți în solul înghețat.',
    'Din fosile aflăm cum arătau viețuitoarele de demult, ce mâncau și cum era locul în care trăiau.',
    'Straturile de rocă de jos sunt, de obicei, mai vechi decât cele de sus.',
    'În România: dinozaurii pitici din Țara Hațegului, ursul de peșteră din Peștera Urșilor, deinoteriul de la Muzeul Antipa.',
  ],
  cuvinte: [
    { cuvant: 'fosilă', sens: 'rămășiță sau urmă a unei viețuitoare de demult, păstrată în rocă' },
    { cuvant: 'paleontolog', sens: 'cercetătorul care studiază fosilele' },
    { cuvant: 'amprentă', sens: 'forma unei viețuitoare, rămasă în piatră' },
    { cuvant: 'chihlimbar', sens: 'rășină de copac foarte veche, întărită' },
    { cuvant: 'pietrificat', sens: 'transformat în piatră' },
  ],
  intrebari: [
    { q: 'Ce este o fosilă?', r: 'O rămășiță sau o urmă a unei viețuitoare de demult, păstrată în rocă.' },
    { q: 'De ce se păstrează mai ușor oasele decât pielea?', r: 'Oasele sunt părți tari; părțile moi putrezesc repede.' },
    { q: 'Ce aflăm dacă găsim pești pietrificați pe un deal?', r: 'Că, demult, în acel loc a fost apă (un lac sau o mare).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O fosilă este o rămășiță sau o urmă a unei viețuitoare de demult, păstrată în rocă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce studiază paleontologul?', null, 'fosilele', ['stelele', 'vremea'], 'Paleontologul studiază fosilele, ca să afle cum era viața de demult.'),
    e('Ce este chihlimbarul?', null, 'rășină întărită', ['gheață veche', 'nisip topit'], 'Chihlimbarul este rășina unor copaci foarte vechi, care s-a întărit.'),
    e('Unde au trăit dinozaurii pitici din România?', null, 'în Țara Hațegului', ['în Delta Dunării', 'în Câmpia Română'], 'Oasele și ouăle lor s-au găsit în Țara Hațegului, în județul Hunedoara.'),
    e('Ce înseamnă pietrificat?', null, 'transformat în piatră', ['acoperit cu gheață', 'vopsit gri'], 'Un trunchi pietrificat este un trunchi de copac transformat în piatră.'),
    // mediu
    e('Două straturi de rocă: unul sus, unul jos. Care este, de obicei, mai vechi?', null, 'cel de jos', ['cel de sus', 'sunt la fel'], 'Straturile se așază unul peste altul: cel de jos s-a format primul.'),
    e('Amprenta unei frunze în piatră este:', null, 'o fosilă', ['o frunză de azi', 'un desen'], 'Frunza nu s-a păstrat, dar forma ei a rămas în piatră: este o fosilă.'),
    e('Ce trebuie să se întâmple repede cu un animal mort, ca să devină fosilă?', null, 'să fie acoperit de mâl', ['să stea la soare', 'să fie mâncat'], 'Mâlul și nisipul îl acoperă și îl feresc de animalele care mănâncă resturi.'),
    e('Din ce s-a format cărbunele?', null, 'din păduri foarte vechi', ['din oase de dinozaur', 'din gheață'], 'Cărbunele s-a format din resturile unor păduri foarte vechi; de aceea e combustibil fosil.'),
    e('Ce specie dispărută s-a găsit în Peștera Urșilor?', null, 'ursul de peșteră', ['mamutul', 'dinozaurul'], 'În Peștera Urșilor, din Munții Apuseni, s-au găsit multe schelete de urs de peșteră.'),
    // de gândire
    e('Pe un munte găsim cochilii de amonit, un animal de mare. Ce aflăm?', null, 'acolo a fost mare', ['amoniții urcau munți', 'acolo a nins mult'], 'Amoniții trăiau în mare. Deci cândva, în acel loc, a fost mare.'),
    e('Un dinte fosil e ascuțit și zimțat. Ce mânca animalul?', null, 'alte animale', ['iarbă', 'frunze'], 'Dinții ascuțiți și zimțați erau ai carnivorelor.'),
    e('Care propoziție este adevărată?', null, 'mamutul nu era dinozaur', ['oamenii vânau dinozauri', 'orice piatră e fosilă'], 'Mamutul era o rudă a elefanților. Oamenii n-au trăit în vremea dinozaurilor.'),
    e('De ce devin fosile foarte puține viețuitoare?', null, 'resturile se descompun', ['sunt prea mici', 'nu au oase deloc'], 'De obicei, descompunătorii transformă resturile în hrană pentru sol. Doar rar sunt acoperite repede de mâl.'),
  ];
}
