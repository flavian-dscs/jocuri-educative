// Științe ale naturii, clasa a IV-a: Mărturii ale vieții din trecut – fosilele. Ce este o fosilă (oase, dinți, cochilii
// pietrificate, urme de pași, amprente de frunze, insecte în chihlimbar); cum se formează (acoperire cu mâl, straturi de
// rocă, foarte mult timp; straturile de jos sunt de obicei mai vechi; fosilele sunt rare); ce aflăm din ele (cum arătau
// viețuitoarele, ce mâncau, unde a fost cândva mare); dinozaurii, inclusiv dinozaurii pitici din Țara Hațegului;
// paleontologul și muzeele. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-fosilele', titlu: 'Mărturii ale vieții din trecut: fosilele', icon: '🦴', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-fosilele'] };
export const CAPITOLE = ['Pornim', 'Ce este o fosilă', 'Cum se formează', 'Ce aflăm din fosile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// un strat de rocă: un dreptunghi colorat, întins pe lățimea dată
const strat = (k, fill, y, h = 62, w = 520, x = 312) => ({ k, img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect width="100" height="10" rx="1" fill="${fill}"/></svg>`)}`, m: w, h, x, y });

const START = [ob('s1', '🦕', 'de demult', 200, 150, 120), ob('s2', '🪨', 'piatra păstrează urme', 440, 160, 110)];
const CORP = [ob('c1', '🦴', 'os pietrificat', 112, 150, 90), ob('c2', '🦷', 'dinte', 312, 150, 90), ob('c3', '🐚', 'cochilie pietrificată', 512, 150, 90)];
const URME = [
  ob('u1', '👣', 'urme de pași în piatră', 200, 150, 100), ob('u2', '🍃', 'amprenta unei frunze', 430, 150, 100),
  et('u3', 'și urmele lăsate de viețuitoare sunt fosile', 312, 310, '#fde68a', 19),
];
const CHIHLIMBAR = [
  ob('h1', '🌲', 'copac foarte vechi: rășină', 120, 150, 90), ob('h2', '🦟', 'insecta prinsă', 312, 150, 70),
  ob('h3', '🟠', 'chihlimbar', 500, 150, 90), { k: 'h4', w: '➜', x: 216, y: 150, m: 34, c: '#16a34a' }, { k: 'h5', w: '➜', x: 406, y: 150, m: 34, c: '#16a34a' },
];
const LAC = [
  strat('apa', '#93c5fd', 110, 120), ob('pe', '🐟', 'peștele moare', 312, 110, 70),
  strat('l1', '#c8a27a', 210, 40), et('le', 'fundul lacului: mâl și nisip', 312, 290, '#e5e7eb', 19),
];
const ROCA = [
  strat('r1', '#d9b98f', 70), strat('r2', '#bf9767', 135), strat('r3', '#9c764c', 200), strat('r4', '#7a5a38', 265),
  ob('fo', '🦴', '', 312, 265, 46),
  et('rx', 'mâl, nisip, strat peste strat: devin rocă', 312, 350, '#fde68a', 19),
];
const VECHI = [
  strat('r1', '#d9b98f', 70), strat('r2', '#bf9767', 135), strat('r3', '#9c764c', 200), strat('r4', '#7a5a38', 265),
  ob('v1', '🦷', '', 312, 70, 40), ob('v2', '🦴', '', 312, 200, 46), ob('v3', '🐚', '', 312, 265, 44),
  { k: 'vs', w: 'sus: mai nou', x: 140, y: 70, m: 17, c: '#ffffff' }, { k: 'vj', w: 'jos: mai vechi', x: 140, y: 265, m: 17, c: '#ffffff' },
];
const DINOZAURI = [
  ob('d1', '🦕', 'ierbivor cu gât lung', 180, 140, 120), ob('d2', '🦖', 'carnivor', 450, 140, 120),
  et('d3', 'au dispărut acum cam 66 de milioane de ani', 312, 310, '#fde68a', 19),
];
const DINTI = [
  ob('t1', '🔪', 'ascuțiți, zimțați: carnivor', 180, 150, 80), ob('t2', '🌿', 'buni pentru plante: ierbivor', 450, 150, 80),
];
const MUNTE = [ob('m1', '⛰️', 'pe munte', 200, 150, 110), ob('m2', '🐚', 'cochilii pietrificate', 430, 150, 90), et('m3', 'aici a fost cândva mare', 312, 300, '#bfdbfe', 20)];
const HATEG = [
  ob('g1', '🏝️', 'Insula Hațeg', 160, 140, 110), ob('g2', '🦕', 'dinozauri pitici', 400, 150, 70), ob('g3', '🥚', 'ouă de dinozaur', 530, 150, 60),
  et('g4', 'Țara Hațegului, județul Hunedoara', 312, 300, '#bbf7d0', 20),
];
const PALEONTOLOG = [
  ob('p1', '🔨', 'ciocănel', 100, 140, 70), ob('p2', '🖌️', 'pensulă', 230, 140, 70), ob('p3', '📓', 'notează locul', 360, 140, 70), ob('p4', '🏛️', 'muzeul', 510, 140, 90),
  et('p5', 'PALEONTOLOGUL studiază fosilele', 312, 300, '#bbf7d0', 22),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi devenim cercetători ai trecutului. Aflăm cum știm ce viețuitoare au trăit pe Pământ acum foarte mult timp, cu mult înainte să apară oamenii.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu era nimeni acolo să-i vadă, de unde știm cum arătau dinozaurii?' },
  { c: 'B', poza: 'arata', t: 'Ne spun chiar pietrele! Natura a păstrat în roci resturi și urme ale viețuitoarelor de demult. Ele se numesc fosile și sunt mărturii ale vieții din trecut.' },

  // Ce este o fosilă
  { cap: 1, c: 'B', poza: 'arata', t: 'O fosilă este o rămășiță sau o urmă a unei viețuitoare care a trăit acum foarte mult timp, păstrată în rocă. Poate fi un os, un dinte sau o cochilie, care s-au transformat încet în piatră.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Uneori nu se păstrează viețuitoarea, ci doar urma ei. Pașii unui dinozaur în nămolul care s-a întărit sau forma unei frunze întipărită în piatră, ca o ștampilă, sunt și ele fosile.', s: { obiecte: URME } },
  { c: 'B', poza: 'arata', t: 'Alte fosile s-au păstrat în chihlimbar. Chihlimbarul este rășina lipicioasă a unor copaci foarte vechi, care s-a întărit. Insectele prinse în ea au rămas întregi până astăzi.', s: { obiecte: CHIHLIMBAR } },
  { c: 'B', q: { text: 'Ce este chihlimbarul?', var: ['rășină întărită', 'gheață veche', 'nisip topit'], corect: 'rășină întărită', bine: 'Corect! Rășina unor copaci foarte vechi s-a întărit și a păstrat în ea insecte mici.', rau: 'Chihlimbarul este rășina unor copaci foarte vechi, care s-a întărit. În el găsim uneori insecte întregi.' }, s: { obiecte: cu(CHIHLIMBAR, 'h3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea poate fi o fosilă?', var: ['o scoică pietrificată', 'o scoică de pe plajă', 'o pietricică din râu'], corect: 'o scoică pietrificată', bine: 'Bravo! Scoica pietrificată a trăit acum foarte mult timp și s-a păstrat în rocă.', rau: 'Scoica de pe plajă e de azi, iar pietricica nu a fost niciodată vie. Fosila este scoica pietrificată, păstrată în rocă de foarte mult timp.' }, s: { obiecte: cu(CORP, 'c3', { lumina: true }) } },

  // Cum se formează
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum ajunge un os să devină piatră? Să ne închipuim un pește care a murit acum foarte mult timp și a căzut pe fundul unui lac. Părțile moi au putrezit, dar oasele au rămas.', s: { obiecte: LAC } },
  { c: 'B', poza: 'arata', t: 'Peste oase s-au așezat, an după an, mâl și nisip, strat peste strat. În foarte multă vreme, straturile s-au întărit și au devenit rocă, iar oasele s-au transformat încet în piatră.', s: { obiecte: ROCA } },
  { c: 'C', poza: 'gandeste', t: 'Deci fosila stă ascunsă între straturile de rocă, ca o fotografie uitată între paginile unei cărți!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine spus! Straturile sunt ca paginile unei cărți foarte vechi. De obicei, cele de jos s-au format primele, așa că fosilele din ele sunt mai vechi decât cele din straturile de sus.', s: { obiecte: VECHI } },
  { c: 'B', q: { text: 'În care strat găsim, de obicei, fosilele cele mai vechi?', var: ['în stratul de jos', 'în stratul de sus', 'în cel din mijloc'], corect: 'în stratul de jos', bine: 'Corect! Straturile de jos s-au așezat primele, deci sunt cele mai vechi.', rau: 'Straturile se așază unul peste altul. Cel de jos a fost primul, deci fosilele din el sunt, de obicei, cele mai vechi.' }, s: { obiecte: cu(VECHI, ['v3', 'vj'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Să știi că fosilele sunt rare. Cele mai multe viețuitoare putrezesc de tot și nu lasă nicio urmă. Doar puține au fost acoperite repede de mâl și s-au păstrat.' },

  // Ce aflăm din fosile
  { cap: 3, c: 'B', poza: 'arata', t: 'Fosilele ne arată ce viețuitoare au trăit odată și cum arătau. Așa am aflat de dinozauri, niște reptile care au trăit pe Pământ foarte multă vreme și au dispărut acum cam șaizeci și șase de milioane de ani.', s: { obiecte: DINOZAURI } },
  { c: 'B', poza: 'arata', t: 'Din dinți aflăm ce mâncau. Dinții ascuțiți și zimțați, ca un cuțit, erau ai carnivorelor. Ierbivorele aveau dinți potriviți pentru rupt și mestecat plante.', s: { obiecte: DINTI } },
  { c: 'B', poza: 'arata', t: 'Fosilele ne arată și cum s-a schimbat locul. Pe unii munți din țara noastră găsim cochilii pietrificate de animale de mare. Asta înseamnă că acolo a fost cândva mare.', s: { obiecte: MUNTE } },
  { c: 'B', q: { text: 'Pe un deal găsim cochilii pietrificate de animale de mare. Ce aflăm?', var: ['acolo a fost mare', 'acolo a plouat mult', 'scoicile urcă dealuri'], corect: 'acolo a fost mare', bine: 'Bravo! Animalele de mare au trăit acolo, deci cândva locul era acoperit de apa mării.', rau: 'Animalele de mare trăiesc doar în mare. Dacă le găsim pe un deal, înseamnă că acolo a fost cândva mare.' }, s: { obiecte: cu(MUNTE, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și în România au trăit dinozauri! În Țara Hațegului, în județul Hunedoara, s-au găsit oase și chiar ouă de dinozaur. Pe vremea aceea, locul era o insulă înconjurată de mare.', s: { obiecte: HATEG } },
  { c: 'B', poza: 'arata', t: 'Dinozaurii de acolo erau mult mai mici decât rudele lor de pe alte continente, de aceea le spunem dinozaurii pitici. Cercetătorii cred că, pe insula cu hrană puțină, ei au devenit tot mai mici, de-a lungul multor generații.', s: { obiecte: cu(HATEG, 'g2', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce le spunem dinozauri pitici celor din Țara Hațegului?', var: ['mai mici decât rudele', 'erau doar pui', 'trăiau sub pământ'], corect: 'mai mici decât rudele', bine: 'Corect! Erau dinozauri adulți, dar mult mai mici decât rudele lor de pe alte continente.', rau: 'Nu erau pui: erau dinozauri adulți, dar mult mai mici decât rudele lor de pe alte continente, pentru că trăiau pe o insulă.' } },
  { c: 'B', poza: 'arata', t: 'Cercetătorul care studiază fosilele se numește paleontolog. El scoate fosila din rocă cu grijă, cu ciocănele, dălți mici și pensule, și notează exact unde a găsit-o. Apoi fosilele ajung în muzee, unde le putem vedea și noi.', s: { obiecte: PALEONTOLOG } },
  { c: 'C', poza: 'bucuros', t: 'Aș vrea să văd și eu fosile adevărate, la un muzeu!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ne povestesc pietrele despre trecut.', s: { obiecte: [], card: { titlu: '⭐ Fosilele', randuri: ['Fosila: rămășiță sau urmă veche, păstrată în rocă.', 'Oase, dinți, cochilii, urme de pași, insecte în chihlimbar.', 'Se formează în straturi de rocă, în foarte mult timp.', 'Ne arată ce viețuitoare au trăit și cum arătau.', 'Paleontologul studiază fosilele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O fosilă este o rămășiță sau o urmă a unei viețuitoare de demult, păstrată în rocă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o fosilă?', null, 'urmă veche din rocă', ['o piatră oarecare', 'un animal de azi']),
    e('Cum se numește cercetătorul care studiază fosilele?', null, 'paleontolog', ['astronom', 'meteorolog'], 'Paleontologul studiază fosilele. Astronomul studiază stelele, iar meteorologul, vremea.'),
    e('În ce s-au păstrat întregi unele insecte de demult?', null, 'în chihlimbar', ['în nisip', 'în apă'], 'Rășina unor copaci foarte vechi le-a prins și s-a întărit: a devenit chihlimbar.'),
    e('Două straturi de rocă: unul sus, unul jos. Care este, de obicei, mai vechi?', null, 'cel de jos', ['cel de sus', 'sunt la fel'], 'Straturile se așază unul peste altul, deci cel de jos s-a format primul.'),
    e('Unde s-au găsit dinozaurii pitici din România?', null, 'în Țara Hațegului', ['în Delta Dunării', 'la malul mării'], 'Oasele și ouăle lor s-au găsit în Țara Hațegului, în județul Hunedoara.'),
    e('Un dinte fosil este ascuțit și zimțat. Ce mânca animalul?', null, 'alte animale', ['doar iarbă', 'pietre'], 'Dinții ascuțiți și zimțați, ca un cuțit, erau ai carnivorelor.'),
  ];
}
