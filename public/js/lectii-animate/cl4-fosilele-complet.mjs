// Științe ale naturii, clasa a IV-a (varianta Completă): Mărturii ale vieții din trecut – fosilele, pe larg. Fosilă (din
// latină: „scos din pământ”), paleontologie, paleontolog (față de arheolog); fosilele corpului (oase, dinți, cochilii,
// trunchiuri pietrificate) și urmele fosile (pași, galerii, amprente); chihlimbarul (și romanitul de la Colți, Buzău);
// mamuții păstrați în solul înghețat; formarea fosilei pas cu pas (acoperire rapidă, părțile tari, straturi, mineralele iau
// locul osului, eroziunea o scoate la iveală); straturile ca o carte (cele de jos, de obicei, mai vechi); exersăm: citim
// straturile unei cariere, peștii pietrificați de pe deal, dinții; capcanele (oamenii nu au trăit cu dinozaurii, dar au
// trăit cu mamuții; dispariția dinozaurilor și păsările, urmașele lor; nu orice animal uriaș de demult e dinozaur –
// deinoteriul de la Muzeul Antipa; nu orice piatră ciudată e fosilă); aplicăm: Franz Nopcea și dinozaurii pitici din
// Țara Hațegului (insula, nanismul insular, geoparcul), ce facem când găsim o fosilă, o amprentă în plastilină.
// Varianta De bază: cl4-fosilele. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-fosilele-complet', baza: 'cl4-fosilele', titlu: 'Mărturii ale vieții din trecut: fosilele', icon: '🦴', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-fosilele'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y, w = '➜') => ({ k, w, x, y, m: 30, c: '#16a34a' });
// un strat de rocă: un dreptunghi colorat, întins pe lățimea dată
const strat = (k, fill, y, h = 62, w = 520, x = 312) => ({ k, img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect width="100" height="10" rx="1" fill="${fill}"/></svg>`)}`, m: w, h, x, y });
const ALB = (k, w, x, y, m = 17) => ({ k, w, x, y, m, c: '#ffffff' });

const PIATRA = [ob('pi', '🪨', 'piatra cu scoică', 230, 160, 130), ob('ps', '🐚', '', 230, 150, 44), et('pt', 'fosilă = mărturie a vieții din trecut', 400, 320, '#fde68a', 19)];
const TERMENI = [
  et('t1', 'fosilă: din latină, „scos din pământ”', 312, 80, '#fde68a', 20),
  et('t2', 'paleontologie: știința fosilelor', 312, 170, '#bbf7d0', 20),
  et('t3', 'paleontolog: cercetătorul fosilelor', 312, 260, '#bbf7d0', 20),
];
const CORP = [
  et('cc', 'fosilele corpului: părți transformate în piatră', 312, 50, '#fde68a', 19),
  ob('c1', '🦴', 'oase', 90, 170, 74), ob('c2', '🦷', 'dinți', 235, 170, 74), ob('c3', '🐚', 'cochilii', 380, 170, 74), ob('c4', '🪵', 'trunchi pietrificat', 530, 170, 74),
];
const URME = [
  et('uu', 'urmele fosile: ce au lăsat viețuitoarele în urmă', 312, 50, '#bfdbfe', 19),
  ob('u1', '👣', 'pași în nămol întărit', 112, 170, 74), ob('u2', '🪱', 'galerii de viermi', 312, 170, 74), ob('u3', '🍃', 'amprenta unei frunze', 512, 170, 74),
];
const CHIHLIMBAR = [
  ob('h1', '🌲', 'rășină lipicioasă', 100, 140, 84), sag('hs1', 196, 140), ob('h2', '🦟', 'insectă prinsă', 290, 140, 64), sag('hs2', 384, 140),
  ob('h3', '🟠', 'chihlimbar', 490, 140, 84),
  et('h4', 'romanitul: chihlimbarul de la Colți, județul Buzău', 312, 300, '#fde68a', 18),
];
const MAMUT = [ob('mm', '🦣', 'mamut', 200, 150, 120), ob('mg', '🧊', 'sol înghețat', 440, 150, 100), et('mx', 'păstrat cu blană cu tot', 312, 310, '#bfdbfe', 20)];
const PASII = [
  et('f1', '1. moare lângă apă; mâlul îl acoperă repede', 312, 50, '#e5e7eb', 18),
  et('f2', '2. părțile moi putrezesc; rămân oasele', 312, 130, '#e5e7eb', 18),
  et('f3', '3. straturile devin rocă; mineralele iau locul osului', 312, 210, '#e5e7eb', 18),
  et('f4', '4. ploaia, vântul, râurile rod roca: fosila iese la iveală', 312, 290, '#e5e7eb', 18),
];
const CARIERA = [
  strat('r1', '#d9b98f', 80), strat('r2', '#ad8559', 160), strat('r3', '#7a5a38', 240),
  ALB('rl1', 'sus', 90, 80), ALB('rl2', 'mijloc', 90, 160), ALB('rl3', 'jos', 90, 240),
  ob('rf1', '🦷', 'dinte de mamut', 330, 80, 44), ob('rf2', '🦴', 'os de dinozaur', 330, 160, 48), ob('rf3', '🐚', 'amonit', 330, 240, 44),
];
const ISTORIE = [
  ...CARIERA,
  et('ri', 'întâi mare, apoi uscat cu dinozauri, apoi mamuți', 312, 340, '#fde68a', 18),
];
const DEAL = [ob('dl1', '⛰️', 'deal departe de mare', 200, 150, 110), ob('dl2', '🐟', 'pești pietrificați', 430, 150, 90)];
const DINTI = [
  ob('di1', '🔪', 'ascuțiți și zimțați: carnivor', 170, 150, 80), ob('di2', '🌿', 'pentru rupt și mestecat plante: ierbivor', 450, 150, 80),
];
const AXA = [
  { k: 'ax', w: '━━━━━━━━━━━━━━━━━━━━━━━━━━', x: 312, y: 160, m: 22, c: '#ffffff' },
  ob('a1', '🦕', 'dinozaurii', 100, 100, 56), et('a1t', 'dispar acum cam 66 de milioane de ani', 170, 230, '#fecaca', 16),
  ob('a2', '🦣', 'mamuții', 430, 100, 56), ob('a3', '🧍', 'oamenii', 540, 100, 56),
  et('a4', 'oamenii și mamuții: mult, mult mai târziu', 440, 300, '#bbf7d0', 16),
];
const SFARSIT = [ob('sf1', '☄️', 'asteroid uriaș', 150, 140, 90), ob('sf2', '🦖', 'dinozaurii mari dispar', 330, 140, 90), ob('sf3', '🐦', 'păsările: urmașele lor', 510, 140, 90)];
const URIASI = [
  ob('ur1', '🐘', 'deinoteriul: rudă a elefanților', 170, 150, 110), ob('ur2', '🦣', 'mamutul: rudă a elefanților', 450, 150, 110),
  et('ur3', 'mari și vechi, dar NU dinozauri', 312, 310, '#fecaca', 20),
];
const HATEG = [
  ob('g1', '🏝️', 'Insula Hațeg', 140, 140, 110), ob('g2', '🦕', 'dinozauri pitici', 340, 150, 64), ob('g3', '🥚', 'ouă fosile', 500, 150, 60),
  et('g4', 'Franz Nopcea: primul care i-a studiat', 312, 290, '#bbf7d0', 19),
];
const PITIC = [
  ob('pc1', '🦕', 'ruda de pe continent', 190, 150, 150), ob('pc2', '🦕', 'ruda de pe insulă', 450, 180, 60),
  et('pc3', 'nanism insular: pe insulă, tot mai mici', 312, 320, '#fde68a', 19),
];
const GASIT = [
  ob('ga1', '📷', 'fotografiez', 112, 150, 74), ob('ga2', '📓', 'notez locul', 312, 150, 74), ob('ga3', '🧑‍🏫', 'arăt unui adult', 512, 150, 74),
  et('ga4', 'în rezervații și geoparcuri, fosila rămâne pe loc', 312, 300, '#fecaca', 18),
];
const PLASTILINA = [ob('pl1', '🐚', 'scoica', 150, 150, 80), sag('pls', 290, 150), ob('pl2', '🟫', 'amprenta în plastilină', 440, 150, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pornim într-o expediție în trecutul foarte îndepărtat al Pământului. Ghizii noștri vor fi niște pietre speciale.' },
  { c: 'C', poza: 'gandeste', t: 'La bunici, pe o piatră din grădină, se vede o scoică. Parcă ar fi desenată. Cine a desenat-o?', s: { obiecte: PIATRA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Nimeni! Este chiar urma unei scoici adevărate, care a trăit acum foarte mult timp. Piatra bunicilor este o fosilă, o mărturie a vieții din trecut.', s: { obiecte: PIATRA } },
  { c: 'B', poza: 'arata', t: 'Cuvântul fosilă vine din limba latină și înseamnă scos din pământ. Știința care studiază fosilele se numește paleontologie, iar cercetătorul ei este paleontologul.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Cum se numește cercetătorul care studiază fosilele?', var: ['paleontolog', 'arheolog', 'geograf'], corect: 'paleontolog', bine: 'Bravo! Paleontologul studiază viețuitoarele de demult, după fosilele lor.', rau: 'Paleontologul studiază fosilele. Arheologul cercetează urmele oamenilor din trecut: unelte, vase, case.' }, s: { obiecte: cu(TERMENI, 't3', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fosilele sunt de două feluri. Unele sunt chiar părți ale viețuitoarei, transformate în piatră: oase, dinți, cochilii, chiar trunchiuri întregi de copaci pietrificați.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Altele sunt urme lăsate de viețuitoare: pașii unui dinozaur în nămolul întărit, galeriile săpate de viermi, amprenta unei frunze în piatră. Ele se numesc urme fosile.', s: { obiecte: URME } },
  { c: 'B', q: { text: 'Pașii unui dinozaur, păstrați în piatră. Ce fel de fosilă sunt?', var: ['urme fosile', 'oase pietrificate', 'nu sunt fosile'], corect: 'urme fosile', bine: 'Corect! Dinozaurul nu s-a păstrat, dar urma lăsată de el da: este o urmă fosilă.', rau: 'Pașii nu sunt o parte din corp, ci o urmă lăsată de animal. De aceea se numesc urme fosile.' }, s: { obiecte: cu(URME, 'u1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele fosile s-au păstrat aproape întregi. Insecte mici au rămas prinse în rășina copacilor foarte vechi, care s-a întărit și a devenit chihlimbar. La noi, în județul Buzău, se găsește un chihlimbar numit romanit, iar la Colți există chiar un muzeu al chihlimbarului.', s: { obiecte: CHIHLIMBAR } },
  { c: 'B', poza: 'arata', t: 'În ținuturile foarte reci, în solul care stă înghețat tot anul, s-au găsit chiar pui de mamut întregi, cu blană cu tot. Gheața i-a păstrat ca un congelator uriaș.', s: { obiecte: MAMUT } },
  { c: 'B', poza: 'arata', t: 'Cum se formează o fosilă din piatră? Mai întâi, un animal moare lângă un râu, un lac sau o mare. Corpul lui trebuie acoperit repede de mâl și nisip, care îl feresc de animalele care mănâncă resturi.', s: { obiecte: PASII.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Apoi părțile moi putrezesc. Rămân doar părțile tari: oasele, dinții, cochilia. Peste ele se adună, vreme foarte îndelungată, alte și alte straturi de mâl și nisip.', s: { obiecte: PASII.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Straturile se întăresc și devin rocă. Apa care curge prin rocă aduce minerale, care iau încet locul osului. Osul devine piatră, dar își păstrează forma. Iar peste foarte mult timp, ploaia, vântul și râurile rod roca, și fosila iese la iveală.', s: { obiecte: PASII } },
  { c: 'B', q: { text: 'Ce părți ale unui animal ajung mai ușor fosile?', var: ['oasele și dinții', 'pielea și blana', 'ochii și inima'], corect: 'oasele și dinții', bine: 'Bravo! Părțile tari rezistă destul cât să fie acoperite de straturi. Părțile moi putrezesc repede.', rau: 'Părțile moi putrezesc repede. Se păstrează părțile tari: oasele, dinții, cochiliile.' }, s: { obiecte: cu(PASII, 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Straturile de rocă sunt ca paginile unei cărți despre istoria Pământului. De obicei, cele de jos s-au așezat primele, deci sunt mai vechi. Și fosilele din ele sunt mai vechi decât cele de deasupra.', s: { obiecte: CARIERA.slice(0, 6) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citești tu cartea de piatră. Într-o carieră, sus e un dinte de mamut, la mijloc un os de dinozaur, iar jos o cochilie de amonit, un animal de mare cu cochilia răsucită ca a melcului. Care fosilă e cea mai veche?', s: { obiecte: CARIERA } },
  { c: 'C', poza: 'gandeste', t: 'Cochilia de amonit, pentru că stă în stratul cel mai de jos!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Și mai afli ceva: amoniții trăiau în mare. Deci în acel loc a fost întâi mare. Mai târziu a devenit uscat, pe care au umblat dinozauri, iar mult după ei, mamuți.', s: { obiecte: cu(ISTORIE, 'rf3', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe un deal, departe de mare, găsim pești pietrificați. Ce aflăm?', var: ['acolo a fost apă', 'peștii au mers pe jos', 'a plouat cu pești'], corect: 'acolo a fost apă', bine: 'Corect! Peștii trăiesc doar în apă, deci cândva acolo a fost un lac sau o mare.', rau: 'Peștii trăiesc numai în apă. Dacă îi găsim pietrificați pe un deal, înseamnă că acolo a fost cândva apă.' }, s: { obiecte: DEAL } },
  { c: 'B', poza: 'arata', t: 'Și dinții ne povestesc. Dinții ascuțiți și zimțați, ca un cuțit de pâine, erau ai carnivorelor. Ierbivorele aveau dinți potriviți pentru rupt și mestecat plante.', s: { obiecte: DINTI } },
  { c: 'B', q: { text: 'Un dinte fosil nu e ascuțit și e bun pentru mestecat plante. Ce mânca animalul?', var: ['plante', 'alte animale', 'pietre'], corect: 'plante', bine: 'Bravo! Un astfel de dinte era al unui ierbivor.', rau: 'Dinții ascuțiți și zimțați sunt ai carnivorelor. Dinții buni pentru mestecat plante sunt ai ierbivorelor.' }, s: { obiecte: cu(DINTI, 'di2', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: oamenii nu au trăit în același timp cu dinozaurii! Dinozaurii au dispărut acum cam șaizeci și șase de milioane de ani, iar oamenii au apărut mult, mult mai târziu. În filme apar împreună, dar în realitate nu s-au întâlnit niciodată.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'Cu mamuții, însă, oamenii chiar s-au întâlnit. Oamenii de demult îi vânau și i-au desenat pe pereții peșterilor. Mamuții au trăit și pe pământul țării noastre.', s: { obiecte: cu(AXA, ['a2', 'a3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['oamenii au văzut mamuți', 'oamenii au vânat dinozauri', 'dinozaurii trăiesc azi'], corect: 'oamenii au văzut mamuți', bine: 'Corect! Oamenii de demult au trăit în vremea mamuților, dar nu și în vremea dinozaurilor.', rau: 'Dinozaurii au dispărut cu mult înainte să apară oamenii. Mamuții, în schimb, au trăit în același timp cu oamenii de demult.' } },
  { c: 'B', poza: 'arata', t: 'De ce au dispărut dinozaurii? Cei mai mulți cercetători cred că un asteroid uriaș a lovit Pământul și a schimbat clima. Dar nu toți au dispărut fără urmă: păsările de azi se trag din dinozauri mici.', s: { obiecte: SFARSIT } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice animal uriaș de demult este dinozaur. La Muzeul Grigore Antipa din București este scheletul unui deinoteriu găsit în România, o rudă a elefanților, cu colții îndoiți în jos. Nici mamutul nu este dinozaur.', s: { obiecte: URIASI } },
  { c: 'B', q: { text: 'Mamutul era un dinozaur?', var: ['nu, rudă a elefanților', 'da, unul mic', 'da, unul zburător'], corect: 'nu, rudă a elefanților', bine: 'Bravo! Mamutul era o rudă a elefanților și a trăit mult după dinozauri.', rau: 'Mamutul era o rudă a elefanților, cu blană lungă. A trăit mult după ce dispăruseră dinozaurii.' }, s: { obiecte: cu(URIASI, 'ur2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu orice piatră cu o formă ciudată este o fosilă. O fosilă are forma unei viețuitoare sau a urmei ei: un os, o cochilie, o frunză. Dacă nu știi sigur, o arăți unui adult sau la un muzeu.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum mergem în Țara Hațegului, în județul Hunedoara. Acum mai bine de o sută de ani, sora tânărului Franz Nopcea a găsit acolo niște oase ciudate. Fratele ei le-a studiat, a devenit paleontolog și a aflat că erau oase de dinozaur.', s: { obiecte: HATEG } },
  { c: 'B', poza: 'arata', t: 'Nopcea a observat că dinozaurii de acolo erau mult mai mici decât rudele lor de pe alte continente. Și a propus o explicație: pe vremea aceea, Hațegul era o insulă înconjurată de mare, cu loc și hrană puține.', s: { obiecte: cu(HATEG, 'g1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe o insulă, de-a lungul a foarte multe generații, animalele mari pot deveni tot mai mici. Fenomenul se numește nanism insular. Astăzi, acolo este Geoparcul Țara Hațegului, unde vizitatorii află povestea dinozaurilor pitici.', s: { obiecte: PITIC } },
  { c: 'B', q: { text: 'Cum explică cercetătorii dinozaurii pitici din Hațeg?', var: ['trăiau pe o insulă', 'erau doar pui', 'mâncau prea mult'], corect: 'trăiau pe o insulă', bine: 'Corect! Pe insula cu hrană puțină, de-a lungul multor generații, au devenit tot mai mici.', rau: 'Erau dinozauri adulți. Trăiau pe o insulă cu loc și hrană puține, unde, în multe generații, au devenit mai mici.' }, s: { obiecte: cu(PITIC, 'pc2', { lumina: true }) } },
  { c: 'B', q: { text: 'Găsești o piatră cu o cochilie pietrificată. Ce faci mai întâi?', var: ['o arăt unui adult', 'o sparg cu ciocanul', 'o arunc în râu'], corect: 'o arăt unui adult', bine: 'Bravo! Un adult te ajută să afli ce ai găsit, fără să strici fosila.', rau: 'O fosilă spartă nu mai spune nimic. O arăți întâi unui adult, care te ajută să afli ce este.' } },
  { c: 'B', poza: 'arata', t: 'Așa cum face un paleontolog, o fotografiezi și notezi locul unde ai găsit-o. Dacă ești într-o rezervație sau într-un geoparc, fosila rămâne acolo: luăm acasă doar fotografia. Fosilele importante ajung la muzee, ca să le vadă toată lumea.', s: { obiecte: GASIT } },
  { c: 'B', poza: 'arata', t: 'Poți face și tu acasă o amprentă, ca o fosilă de jucărie. Apeși o cochilie într-o bucată de plastilină, apoi o ridici cu grijă. Rămâne forma ei, la fel ca amprentele din piatră, doar că acelea s-au format în milioane de ani.', s: { obiecte: PLASTILINA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ne povestesc fosilele despre trecutul Pământului.', s: { obiecte: [], card: { titlu: '⭐ Fosilele', randuri: ['Fosila: rămășiță sau urmă veche, păstrată în rocă.', 'Oase, dinți, cochilii, urme fosile, chihlimbar.', 'Straturile de jos sunt, de obicei, mai vechi.', 'Oamenii nu au trăit în vremea dinozaurilor.', 'Hațeg: dinozauri pitici, pe o insulă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O fosilă este o rămășiță sau o urmă a unei viețuitoare de demult, păstrată în rocă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce studiază paleontologul?', null, 'fosilele', ['stelele', 'vremea'], 'Paleontologul studiază fosilele, ca să afle cum era viața de demult.'),
    b('Ce este chihlimbarul?', null, 'rășină întărită', ['gheață veche', 'nisip topit'], 'Chihlimbarul este rășina unor copaci foarte vechi, care s-a întărit.'),
    b('Unde au trăit dinozaurii pitici din România?', null, 'în Țara Hațegului', ['în Delta Dunării', 'în Câmpia Română'], 'Oasele și ouăle lor s-au găsit în Țara Hațegului, în județul Hunedoara.'),
    // mediu
    e('Două straturi de rocă: unul sus, unul jos. Care este, de obicei, mai vechi?', null, 'cel de jos', ['cel de sus', 'sunt la fel'], 'Straturile se așază unul peste altul: cel de jos s-a format primul.'),
    e('Amprenta unei frunze în piatră este:', null, 'o urmă fosilă', ['o frunză de azi', 'un os pietrificat'], 'Frunza nu s-a păstrat, dar forma ei a rămas în piatră: este o urmă fosilă.'),
    e('Ce trebuie să se întâmple repede cu un animal mort, ca să devină fosilă?', null, 'să fie acoperit de mâl', ['să stea la soare', 'să fie mâncat'], 'Mâlul și nisipul îl acoperă și îl feresc de animalele care mănâncă resturi.'),
    // de gândire
    e('Pe un munte găsim cochilii de amonit, un animal de mare. Ce aflăm?', null, 'acolo a fost mare', ['amoniții urcau munți', 'acolo a nins mult'], 'Amoniții trăiau în mare. Deci cândva, în acel loc, a fost mare.'),
    e('Care propoziție este adevărată?', null, 'mamutul nu era dinozaur', ['oamenii vânau dinozauri', 'orice piatră e fosilă'], 'Mamutul era o rudă a elefanților. Oamenii n-au trăit în vremea dinozaurilor.'),
  ];
}
