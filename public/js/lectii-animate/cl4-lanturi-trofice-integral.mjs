// Științe ale naturii, clasa a IV-a (varianta Integrală): Relații de hrănire dintre viețuitoare – lanțuri trofice simple,
// toată lecția de la școală, spusă concis. Ce știm deja: viețuitoarele au nevoie de hrană, apă, aer, lumină și căldură;
// mediile de viață. Producătorii (plantele, algele: își fac hrana în frunze, cu lumină, apă și aer – fotosinteza; dau
// oxigen). Consumatorii: ierbivore (ordinul întâi), carnivore (prădător și pradă; ordinul al doilea și al treilea),
// omnivore; cum sunt adaptate pentru hrănire (dinți, colți, gheare, ciocuri). Descompunătorii (ciupercile, bacteriile;
// râmele ajută) și cercul hranei. Lanțul trofic, săgeata „este mâncat de”, lanțuri din pădure, pajiște și apă; mai multe
// plante, mai puțini carnivori. Rețeaua trofică, veriga lipsă, echilibrul. Capcane (mărimea, Soarele nu e verigă, săgeata
// întoarsă). Aplicăm: grădina și otrava, iazul fără știuci, omul și natura, compostul. Varianta De bază:
// cl4-lanturi-trofice. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-lanturi-trofice-integral', baza: 'cl4-lanturi-trofice', titlu: 'Cine pe cine mănâncă? Lanțuri trofice simple', icon: '🦊', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-lanturi-trofice'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Producătorii', 'Consumatorii', 'Descompunătorii', 'Lanțul trofic', 'Rețeaua trofică și echilibrul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const sag = (k, x, y, c = '#16a34a') => ({ k, w: '➜', x, y, m: 34, c });
// un lanț trofic pe tablă: verigile la distanțe egale, cu o săgeată între ele; [emoji sau null, eticheta]
const lant = (p, verigi, y = 160, m = 66) => {
  const dx = 624 / verigi.length;
  return verigi.flatMap(([e, l], i) => [
    e ? ob(`${p}${i}`, e, l, Math.round(dx * (i + 0.5)), y, m) : et(`${p}${i}`, l, Math.round(dx * (i + 0.5)), y, '#dbeafe', 18),
    ...(i < verigi.length - 1 ? [sag(`${p}s${i}`, Math.round(dx * (i + 1)), y)] : []),
  ]);
};

// ---------- tabla ----------
const START = [ob('s1', '🌿', 'plantele', 110, 130, 80), sag('s2', 210, 130), ob('s3', '🐇', 'iepurele', 312, 130, 80), sag('s4', 414, 130), ob('s5', '🦊', 'vulpea', 514, 130, 80), et('s6', 'Drumul hranei în natură', 312, 290, '#fde68a', 26)];
const NEVOI = [
  ob('n1', '🍎', 'hrană', 90, 120, 64), ob('n2', '💧', 'apă', 210, 120, 64), ob('n3', '💨', 'aer', 330, 120, 64), ob('n4', '☀️', 'lumină', 450, 120, 64), ob('n5', '🌡️', 'căldură', 560, 120, 64),
  et('n6', 'Toate viețuitoarele au nevoie de ele.', 312, 280, '#bbf7d0', 22),
];
const MEDII = [
  ob('m1', '🌳', 'pădurea', 110, 120, 80), ob('m2', '🌾', 'pajiștea', 312, 120, 80), ob('m3', '🏞️', 'lacul, iazul', 514, 120, 80),
  et('m4', 'mediul de viață: locul unde trăiesc împreună', 312, 270, '#fde68a', 19), et('m5', 'se hrănesc unele cu altele', 312, 325, '#f8fafc', 19),
];
const PRODUCATOR = [
  ob('so', '☀️', 'lumina', 90, 70, 60), ob('ap', '💧', 'apa din sol', 90, 190, 54), ob('ae', '💨', 'aerul', 90, 305, 54),
  ob('fr', '🌳', 'producătorul', 312, 180, 140),
  et('pr1', 'își face hrana în frunze', 515, 90, '#bbf7d0', 18), et('pr2', 'dă oxigen în aer', 515, 160, '#bfdbfe', 18), et('pr3', 'păstrează hrană în fructe, semințe', 515, 240, '#bbf7d0', 16),
];
const ALGE = [ob('al', '🌿', 'algele din apă', 170, 140, 100), ob('ia', '🌾', 'iarba, grâul', 454, 140, 100), et('alz', 'și ele sunt producători', 312, 300, '#bbf7d0', 22)];
const IERBIVORE = [
  et('o1', 'IERBIVORELE: mănâncă plante', 312, 45, '#bbf7d0', 22),
  ob('i1', '🐇', 'iepurele', 90, 140, 60), ob('i2', '🦌', 'căprioara', 240, 140, 60), ob('i3', '🦗', 'lăcusta', 390, 140, 60), ob('i4', '🐛', 'omida', 540, 140, 60),
  et('i5', 'iepurele: dinți lați, pentru plante', 312, 280, '#f8fafc', 19), et('i6', 'consumatori de ordinul întâi', 312, 335, '#fde68a', 19),
];
const CARNIVORE = [
  et('c0', 'CARNIVORELE: mănâncă alte animale', 312, 45, '#fecaca', 22),
  ob('c1', '🐺', 'lupul', 90, 140, 60), ob('c2', '🦉', 'bufnița', 240, 140, 60), ob('c3', '🦅', 'uliul', 390, 140, 60), ob('c4', '🐞', 'buburuza', 540, 140, 60),
  et('c5', 'multe au colți, gheare, cioc încovoiat', 312, 280, '#f8fafc', 19), et('c6', 'prădătorul vânează, prada e vânată', 312, 335, '#fde68a', 19),
];
const OMNIVORE = [
  et('om', 'OMNIVORELE: și plante, și animale', 312, 60, '#fde68a', 22),
  ob('om1', '🐻', 'ursul', 90, 180, 70), ob('om2', '🐗', 'mistrețul', 240, 180, 70), ob('om3', '🐦', 'cioara', 390, 180, 70), ob('om4', '🧒', 'omul', 540, 180, 70),
  et('om5', 'mănâncă de toate', 312, 320, '#f8fafc', 19),
];
const ORDINE = [
  et('h1', 'producătorul', 104, 60, '#bbf7d0', 18), et('h2', 'ordinul întâi', 312, 60, '#fef3c7', 18), et('h3', 'ordinul al doilea', 520, 60, '#fecaca', 18),
  ...lant('or', [['☘️', 'trifoiul'], ['🐇', 'iepurele'], ['🦊', 'vulpea']], 170, 80),
  et('h4', 'planta', 104, 300, '#f8fafc', 18), et('h5', 'ierbivorul', 312, 300, '#f8fafc', 18), et('h6', 'carnivorul', 520, 300, '#f8fafc', 18),
];
const CERC = [
  ob('ce1', '🌳', 'plantele', 312, 55, 64),
  ob('ce2', '🐇', 'animalele', 520, 200, 64),
  ob('ce3', '🍄', 'descompunătorii', 312, 330, 64),
  ob('ce4', '🟫', 'sol hrănitor', 104, 200, 56),
  { k: 'ces1', w: '↘', x: 430, y: 115, m: 40, c: '#16a34a' }, { k: 'ces2', w: '↙', x: 430, y: 280, m: 40, c: '#16a34a' },
  { k: 'ces3', w: '↖', x: 194, y: 280, m: 40, c: '#16a34a' }, { k: 'ces4', w: '↗', x: 194, y: 115, m: 40, c: '#16a34a' },
];
const DESC = [ob('d1', '🍄', 'ciupercile', 110, 130, 80), ob('d2', '🦠', 'bacteriile', 312, 130, 80), ob('d3', '🪱', 'râmele ajută', 514, 130, 80), et('d4', 'frunze, crengi, resturi ➜ hrană pentru sol', 312, 290, '#e5e7eb', 20)];
const PADURE = [...lant('pd', [['🍃', 'frunze de stejar'], ['🐛', 'omida'], ['🐦', 'pițigoiul'], ['🦅', 'uliul păsărilor']], 150), et('pdz', 'PĂDUREA', 312, 300, '#bbf7d0', 22)];
const PAJISTE = [...lant('pj', [['🌿', 'iarba'], ['🦗', 'lăcusta'], ['🦎', 'șopârla'], [null, 'barza']], 150), et('pjz', 'PAJIȘTEA', 312, 300, '#fde68a', 22)];
const SAGEATA = [...lant('sg', [['🌿', 'iarba'], ['🦗', 'lăcusta']], 150, 90), et('sg9', '➜ se citește: „este mâncat de”', 312, 290, '#fde68a', 22)];
const AMESTEC = [
  ob('a3', '🐟', 'știuca', 112, 120, 100), et('a1', 'puricii de apă', 312, 120, '#dbeafe', 18), ob('a0', '🌿', 'algele', 512, 120, 70),
  ob('a2', '🐟', 'plevușca', 312, 270, 60),
];
const ORDONAT = [
  ob('a0', '🌿', 'algele', 78, 160, 70), sag('as0', 156, 160), et('a1', 'puricii de apă', 234, 160, '#dbeafe', 18), sag('as1', 312, 160),
  ob('a2', '🐟', 'plevușca', 390, 160, 60), sag('as2', 468, 160), ob('a3', '🐟', 'știuca', 546, 160, 100),
  et('ao1', 'producător', 78, 260, '#bbf7d0', 16), et('ao2', 'ordinul întâi', 234, 260, '#fef3c7', 16), et('ao3', 'ordinul al doilea', 390, 260, '#fecaca', 16), et('ao4', 'ordinul al treilea', 546, 260, '#fecaca', 16),
];
const LIPSA = [...lant('lp', [['🌾', 'grâul'], [null, '?'], ['🦉', 'bufnița']], 150, 80), et('lp9', 'Cine lipsește din lanț?', 312, 290, '#fde68a', 22)];
const PIRAMIDA = [
  et('p3', '🦊', 312, 70, '#fecaca', 30), et('p2', '🐇 🐇 🐇 🐇', 312, 150, '#fef3c7', 30), et('p1', '🌿 🌿 🌿 🌿 🌿 🌿 🌿 🌿', 312, 230, '#bbf7d0', 30),
  et('p4', 'multe plante, mai puțini iepuri, puține vulpi', 312, 320, '#f8fafc', 19),
];
const RETEA = [
  ob('rt0', '🐁', 'șoarecele', 312, 200, 80),
  ob('rt1', '🦉', 'bufnița', 110, 70, 64), ob('rt2', '🦊', 'vulpea', 312, 60, 64), ob('rt3', '🦅', 'șorecarul', 514, 70, 64),
  { k: 'rts1', w: '↖', x: 210, y: 135, m: 40, c: '#16a34a' }, { k: 'rts2', w: '↑', x: 312, y: 128, m: 40, c: '#16a34a' }, { k: 'rts3', w: '↗', x: 414, y: 135, m: 40, c: '#16a34a' },
  ob('rt4', '🌾', 'semințe', 160, 330, 56), ob('rt5', '🌰', 'fructe', 464, 330, 56),
  { k: 'rts4', w: '↗', x: 230, y: 270, m: 40, c: '#16a34a' }, { k: 'rts5', w: '↖', x: 394, y: 270, m: 40, c: '#16a34a' },
];
const ECHILIBRU = [ob('vn1', '🐺', 'lupul', 140, 130, 100), ob('vn2', '🦌', 'căprioarele', 312, 130, 100), ob('vn3', '🌳', 'pădurea tânără', 484, 130, 100), et('vn4', 'fiecare verigă le ține pe celelalte în echilibru', 312, 300, '#bbf7d0', 19)];
const MARIME = [ob('mr1', '🐞', 'buburuza: carnivor', 170, 150, 70), ob('mr2', '🦬', 'zimbrul: ierbivor', 454, 150, 130), et('mr3', 'mărimea nu arată ce mănâncă un animal', 312, 310, '#fde68a', 20)];
const SOARELE = [ob('sl', '☀️', 'nu e verigă: nu e viețuitoare', 312, 140, 120), et('slz', 'Prima verigă rămâne mereu o plantă.', 312, 300, '#bbf7d0', 22)];
const INTORS = [
  ob('i0', '🦊', 'vulpea', 104, 150, 76), sag('is0', 208, 150, '#dc2626'), ob('i1', '🐇', 'iepurele', 312, 150, 76), sag('is1', 416, 150, '#dc2626'), ob('i2', '☘️', 'trifoiul', 520, 150, 76),
  et('i3', 'greșit: săgețile arată invers', 312, 300, '#fecaca', 20),
];
const DREPT = [...lant('dr', [['☘️', 'trifoiul'], ['🐇', 'iepurele'], ['🦊', 'vulpea']], 150, 76), et('dr9', 'corect: săgeata arată spre cel care mănâncă', 312, 300, '#bbf7d0', 20)];
const GRADINA = [...lant('gr', [['🌹', 'trandafirul'], [null, 'păduchii de frunze'], ['🐞', 'buburuza']], 140, 80), et('gr9', 'otrava: dispar și buburuzele', 312, 300, '#fecaca', 20)];
const OMUL = [
  ob('u1', '🪓', 'tăierea pădurilor', 110, 120, 70), ob('u2', '🏭', 'poluarea apei', 312, 120, 70), ob('u3', '🚫', 'vânatul fără măsură', 514, 120, 70),
  et('u4', 'ocrotim: rezervații, parcuri naționale', 312, 270, '#bbf7d0', 20), et('u5', 'plantăm copaci, nu aruncăm gunoaie', 312, 325, '#bbf7d0', 20),
];
const COMPOST = [
  ob('cp1', '🍂', 'frunze', 100, 140, 70), ob('cp2', '🥕', 'coji de legume', 220, 140, 70), sag('cps', 312, 140),
  ob('cp3', '🍄', 'ciuperci, bacterii', 410, 140, 70), ob('cp4', '🪱', 'râme', 530, 140, 70),
  et('cp5', 'în câteva luni: pământ negru, hrănitor', 312, 290, '#e5e7eb', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre relațiile de hrănire: cine își face singur hrana, cine o ia de la alții, cine curăță natura și cum se leagă toți într-un lanț.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Vulpea mănâncă iepuri, iepurele mănâncă iarbă. Dar iarba ce mănâncă?' },
  { c: 'B', poza: 'arata', t: 'Foarte bună întrebare! Iarba nu mănâncă pe nimeni: ea își face singură hrana. De la ea pornește drumul hranei. Hai să-l urmărim pas cu pas.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că orice viețuitoare are nevoie de hrană, apă, aer, lumină și căldură. Fără ele, nu poate crește și nu poate trăi.', s: { obiecte: NEVOI } },
  { c: 'B', poza: 'arata', t: 'Mai știi că plantele și animalele trăiesc împreună într-un mediu de viață: pădurea, pajiștea, lacul. Acolo ele depind unele de altele, mai ales prin hrană.', s: { obiecte: MEDII } },
  { c: 'B', q: { text: 'Care dintre acestea este un mediu de viață?', var: ['pădurea', 'ghiozdanul', 'bicicleta'], corect: 'pădurea', bine: 'Corect! Pădurea este un mediu de viață, unde trăiesc împreună multe plante și animale.', rau: 'Ghiozdanul și bicicleta sunt obiecte. Pădurea este un mediu de viață, cu plante și animale.' }, s: { obiecte: MEDII } },

  // Producătorii
  { cap: 2, c: 'B', poza: 'arata', t: 'Plantele sunt producătorii. În frunzele verzi, cu lumina Soarelui, cu apa luată din sol și cu aerul, ele își fac singure hrana. Acest lucru se numește fotosinteză. Tot atunci, plantele dau în aer oxigenul pe care îl respirăm.', s: { obiecte: PRODUCATOR } },
  { c: 'B', poza: 'arata', t: 'O parte din hrană o folosesc ca să crească, iar restul o păstrează în fructe, semințe, tulpini și rădăcini. În apă, algele sunt producători. Pe pajiște, iarba. În pădure, copacii și ierburile.', s: { obiecte: ALGE } },
  { c: 'B', q: { text: 'Cine își face singur hrana?', var: ['planta', 'iepurele', 'omul'], corect: 'planta', bine: 'Bravo! Doar plantele își fac singure hrana, cu lumina Soarelui. De aceea se numesc producători.', rau: 'Iepurele și omul își iau hrana de la alții. Doar planta și-o face singură, cu lumina Soarelui.' }, s: { obiecte: PRODUCATOR } },
  { c: 'B', q: { text: 'Ce gaz dau plantele în aer, când își fac hrana?', var: ['oxigenul', 'fumul', 'aburul de la ceainic'], corect: 'oxigenul', bine: 'Corect! Plantele dau oxigen, iar noi și animalele îl respirăm.', rau: 'Plantele, când își fac hrana, dau în aer oxigen, gazul pe care îl respirăm.' } },

  // Consumatorii
  { cap: 3, c: 'B', poza: 'arata', t: 'Animalele nu-și pot face singure hrana: ele sunt consumatori. Cele care mănâncă plante se numesc ierbivore: iepurele, căprioara, lăcusta, omida. Ele sunt consumatori de ordinul întâi. Iepurele și căprioara au dinți lați, care rup și macină plantele.', s: { obiecte: IERBIVORE } },
  { c: 'B', poza: 'arata', t: 'Carnivorele mănâncă alte animale: lupul, bufnița, uliul, chiar și mica buburuză. Animalul care vânează se numește prădător, iar cel vânat se numește pradă. Pentru vânătoare, multe carnivore au colți ascuțiți, gheare sau ciocul încovoiat.', s: { obiecte: CARNIVORE } },
  { c: 'C', poza: 'gandeste', t: 'Și ursul? El mănâncă fructe de pădure și miere, dar și pești.' },
  { c: 'B', poza: 'arata', t: 'Ursul este omnivor: mănâncă și plante, și animale. Tot omnivore sunt mistrețul, cioara și omul. Ele își pot găsi hrana în mai multe feluri de locuri.', s: { obiecte: OMNIVORE } },
  { c: 'B', poza: 'arata', t: 'Într-un lanț, consumatorii au un loc, numit ordin. Iepurele mănâncă trifoi: e consumator de ordinul întâi. Vulpea mănâncă iepurele: e consumator de ordinul al doilea. Cine mănâncă un consumator de ordinul al doilea este de ordinul al treilea.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Lupul vânează căprioare. Cum se numește lupul în această relație?', var: ['prădător', 'pradă', 'producător'], corect: 'prădător', bine: 'Bravo! Lupul vânează, deci este prădător. Căprioara este prada.', rau: 'Cel care vânează este prădătorul, iar cel vânat este prada. Lupul este prădător.' }, s: { obiecte: CARNIVORE } },
  { c: 'B', q: { text: 'Mistrețul mănâncă ghinde, rădăcini, râme și ouă. Ce fel de consumator este?', var: ['omnivor', 'ierbivor', 'carnivor'], corect: 'omnivor', bine: 'Corect! Ghindele și rădăcinile sunt plante, iar râmele sunt animale: mistrețul mănâncă de toate.', rau: 'Ghindele și rădăcinile vin de la plante, iar râmele sunt animale. Cine mănâncă de toate este omnivor.' }, s: { obiecte: OMNIVORE } },

  // Descompunătorii
  { cap: 4, c: 'B', poza: 'arata', t: 'La capătul tuturor lanțurilor lucrează descompunătorii: ciupercile și bacteriile. Bacteriile sunt atât de mici încât le vedem doar la microscop. Ele se hrănesc cu frunze căzute, crengi uscate și resturi de plante și de animale. Râmele le ajută, mărunțind resturile.', s: { obiecte: DESC } },
  { c: 'C', poza: 'gandeste', t: 'Ciupercile cresc din pământ, ca plantele. Nu sunt și ele producători?' },
  { c: 'B', poza: 'arata', t: 'Nu sunt. Ciupercile nu au frunze verzi și nu-și pot face singure hrana cu lumina Soarelui. Ele se hrănesc cu resturi, de aceea sunt descompunători.', s: { obiecte: cu(DESC, 'd1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Descompunătorii transformă resturile în substanțe hrănitoare pentru sol. Plantele le iau apoi prin rădăcini. Așa, hrana face un cerc în natură și nimic nu se pierde.', s: { obiecte: CERC } },
  { c: 'B', q: { text: 'Ce s-ar întâmpla într-o pădure fără descompunători?', var: ['s-ar strânge resturile', 'ar crește mai bine', 'ar ploua mai des'], corect: 's-ar strânge resturile', bine: 'Bravo! Frunzele și crengile s-ar aduna an de an, iar solul n-ar mai primi hrană pentru plante.', rau: 'Fără descompunători, frunzele și crengile s-ar strânge grămadă, iar plantele n-ar mai primi hrană din sol.' }, s: { obiecte: cu(CERC, 'ce3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este descompunător?', var: ['ciuperca', 'lăcusta', 'stejarul'], corect: 'ciuperca', bine: 'Bravo! Ciupercile, împreună cu bacteriile, transformă resturile în hrană pentru sol.', rau: 'Stejarul este producător, lăcusta este consumator. Ciuperca este descompunător.' }, s: { obiecte: DESC } },

  // Lanțul trofic
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum putem lega totul. Lanțul trofic arată drumul hranei de la o viețuitoare la alta. Cuvântul trofic înseamnă legat de hrană. Fiecare viețuitoare din lanț se numește verigă.', s: { obiecte: SAGEATA } },
  { c: 'B', poza: 'arata', t: 'Între verigi punem o săgeată, care se citește: este mâncat de. Iarba este mâncată de lăcustă. Săgeata arată mereu spre cel care mănâncă, adică pe drumul hranei.', s: { obiecte: cu(SAGEATA, 'sgs0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În pădure, frunzele de stejar sunt mâncate de omidă, omida de pițigoi, iar pițigoiul de uliul păsărilor. Pe pajiște, iarba este mâncată de lăcustă, lăcusta de șopârlă, iar șopârla de barză.', s: { obiecte: PADURE } },
  { c: 'B', q: { text: 'iarbă ➜ lăcustă ➜ șopârlă ➜ barză. Cine este consumator de ordinul întâi?', rostit: 'În lanțul iarbă, lăcustă, șopârlă, barză, cine este consumator de ordinul întâi?', var: ['lăcusta', 'șopârla', 'barza', 'iarba'], corect: 'lăcusta', bine: 'Corect! Lăcusta mănâncă iarbă, deci este ierbivor, consumator de ordinul întâi.', rau: 'Iarba este producătorul. Cine o mănâncă, adică lăcusta, este consumator de ordinul întâi.' }, s: { obiecte: PAJISTE } },
  { c: 'B', poza: 'arata', t: 'Acum construiești tu un lanț din iaz. Pe tablă sunt amestecate știuca, puricii de apă, algele și plevușca, un pește mic. Cu ce începi?', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Încep cu algele, pentru că își fac singure hrana. Algele sunt mâncate de puricii de apă, ei de plevușcă, iar plevușca de știucă.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Algele sunt producătorul. Puricii de apă sunt de ordinul întâi, plevușca de ordinul al doilea, iar știuca de ordinul al treilea.', s: { obiecte: ORDONAT } },
  { c: 'B', q: { text: 'grâu ➜ ? ➜ bufniță. Cine lipsește din lanț?', rostit: 'Grâul este mâncat de cine, iar acela este mâncat de bufniță? Cine lipsește din lanț?', var: ['șoarecele', 'lupul', 'zimbrul'], corect: 'șoarecele', bine: 'Bravo! Șoarecele mănâncă boabe de grâu, iar bufnița vânează șoareci.', rau: 'Ne trebuie un animal care mănâncă grâu și pe care îl vânează bufnița: șoarecele.' }, s: { obiecte: LIPSA } },
  { c: 'B', poza: 'arata', t: 'Încă un lucru important: la fiecare verigă, animalele sunt tot mai puține. Într-o pădure sunt foarte multe plante, mai puțini iepuri și doar câteva vulpi. O vulpe are nevoie de mulți iepuri, iar un iepure de multe plante.', s: { obiecte: PIRAMIDA } },

  // Rețeaua trofică și echilibrul
  { cap: 6, c: 'B', poza: 'arata', t: 'În natură, lanțurile nu stau separate. Șoarecele mănâncă semințe și fructe, iar el este mâncat de bufniță, de vulpe și de șorecar. Lanțurile se împletesc și formează o rețea trofică, ca o pânză de păianjen.', s: { obiecte: RETEA } },
  { c: 'B', q: { text: 'Cum se numesc mai multe lanțuri trofice împletite?', var: ['rețea trofică', 'mediu de viață', 'cercul prietenilor'], corect: 'rețea trofică', bine: 'Corect! O viețuitoare face parte din mai multe lanțuri, care se leagă într-o rețea trofică.', rau: 'Lanțurile care se împletesc formează o rețea trofică, ca firele unei pânze de păianjen.' }, s: { obiecte: cu(RETEA, 'rt0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă o verigă dispare, se schimbă tot lanțul. Lupii prind adesea animale bătrâne sau bolnave. Fără lupi, căprioarele s-ar înmulți prea mult și ar roade toți copacii tineri. Așa, fiecare verigă le ține pe celelalte în echilibru.', s: { obiecte: ECHILIBRU } },
  { c: 'B', q: { text: 'Dintr-un iaz dispar știucile. Ce se întâmplă mai întâi?', var: ['se înmulțește plevușca', 'cresc mai multe știuci', 'dispar algele'], corect: 'se înmulțește plevușca', bine: 'Bravo! Fără știuci, plevușca nu mai e vânată și se înmulțește. Apoi mănâncă mai mulți purici de apă, iar algele cresc prea mult.', rau: 'Știuca mănâncă plevușcă. Fără știuci, plevușca se înmulțește întâi, iar apoi se schimbă tot lanțul.' }, s: { obiecte: ORDONAT } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: mărimea nu arată ce mănâncă un animal. Buburuza, cât o unghie, este carnivor. Zimbrul, uriaș și puternic, mănâncă doar plante.', s: { obiecte: MARIME } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Soarele nu este o verigă a lanțului. El dă plantelor lumină, dar nu este o viețuitoare și nu e mâncat de nimeni. Prima verigă rămâne mereu o plantă.', s: { obiecte: SOARELE } },
  { c: 'C', poza: 'gandeste', t: 'Am scris și eu un lanț: vulpea, săgeată, iepurele, săgeată, trifoiul.', s: { obiecte: INTORS } },
  { c: 'B', poza: 'arata', t: 'Aceasta e a treia capcană: săgețile arată invers. Citește cu voce tare: vulpea este mâncată de iepure? Nu! Corect este: trifoiul este mâncat de iepure, iar iepurele, de vulpe.', s: { obiecte: DREPT } },
  { c: 'B', q: { text: 'Buburuza mănâncă păduchii de pe frunze. Ce fel de consumator este?', var: ['carnivor', 'ierbivor', 'producător'], corect: 'carnivor', bine: 'Corect! Păduchii de frunze sunt insecte, adică animale. Buburuza este carnivor, chiar dacă e mică.', rau: 'Păduchii de frunze sunt insecte, adică animale. Buburuza care îi mănâncă este carnivor.' }, s: { obiecte: MARIME } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'În grădină, frunzele trandafirului sunt mâncate de păduchii de frunze, iar păduchii, de buburuze. Dacă stropim trandafirul cu otravă, dispar păduchii, dar și buburuzele. Păduchii se înmulțesc repede și revin, dar nu mai are cine să-i mănânce.', s: { obiecte: GRADINA } },
  { c: 'B', q: { text: 'Cum ajută un grădinar priceput trandafirii împotriva păduchilor?', var: ['păstrează buburuzele', 'alungă buburuzele', 'taie trandafirii'], corect: 'păstrează buburuzele', bine: 'Bravo! Buburuzele mănâncă păduchii, fără otravă.', rau: 'Buburuzele sunt ajutoarele grădinarului: ele mănâncă păduchii de frunze. Le păstrăm în grădină.' }, s: { obiecte: GRADINA } },
  { c: 'B', poza: 'arata', t: 'Omul poate strica rețelele trofice: când taie păduri întregi, când poluează apele sau vânează fără măsură. Dar le poate și ocroti: prin rezervații și parcuri naționale, plantând copaci și nearuncând gunoaie în natură.', s: { obiecte: OMUL } },
  { c: 'B', poza: 'arata', t: 'Poți vedea descompunătorii la lucru acasă, cu un adult. Într-o grămadă de compost, frunzele și cojile de legume devin, în câteva luni, pământ negru și hrănitor pentru grădină.', s: { obiecte: COMPOST } },
  { c: 'B', q: { text: 'O secetă usucă iarba unei pajiști. Cine rămâne primul fără hrană?', var: ['ierbivorele', 'carnivorele', 'descompunătorii'], corect: 'ierbivorele', bine: 'Corect! Ierbivorele mănâncă direct iarba, deci simt primele seceta. Apoi și carnivorele care le vânează.', rau: 'Iarba e mâncată direct de ierbivore. Ele rămân primele fără hrană, iar apoi și carnivorele.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Producătorii, adică plantele, își fac singuri hrana, cu lumina Soarelui.', 'Consumatorii: ierbivore, carnivore și omnivore.', 'Ierbivorele sunt de ordinul întâi; cine le mănâncă e de ordinul al doilea.', 'Descompunătorii, ciupercile și bacteriile, întorc resturile în sol.', 'Lanțul trofic începe mereu cu o plantă.', 'Săgeata se citește „este mâncat de”.', 'Lanțurile se împletesc în rețele; o verigă lipsă le schimbă pe toate.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['trofic: legat de hrană', 'producător: își face singur hrana', 'consumator: își ia hrana de la alții', 'descompunător: transformă resturile în hrană pentru sol', 'prădător: animalul care vânează', 'rețea trofică: lanțuri împletite'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Producătorii sunt plantele: își fac singure hrana în frunze, cu lumina Soarelui, apă și aer (fotosinteza).',
    'Consumatorii își iau hrana de la alții: ierbivorele mănâncă plante, carnivorele mănâncă animale, omnivorele mănâncă de toate.',
    'Ierbivorele sunt consumatori de ordinul I; cei care le mănâncă sunt de ordinul al II-lea, apoi de ordinul al III-lea.',
    'Descompunătorii (ciupercile, bacteriile) transformă resturile în hrană pentru sol; râmele îi ajută.',
    'Lanțul trofic arată drumul hranei; începe mereu cu o plantă. Săgeata (➜) se citește „este mâncat de”.',
    'Lanțurile se împletesc într-o rețea trofică. Dacă dispare o verigă, se schimbă tot lanțul.',
    'Omul poate strica echilibrul naturii (tăieri, poluare) sau îl poate ocroti (rezervații, plantări).',
  ],
  cuvinte: [
    { cuvant: 'trofic', sens: 'legat de hrană' },
    { cuvant: 'producător', sens: 'viețuitoare care își face singură hrana (planta)' },
    { cuvant: 'consumator', sens: 'viețuitoare care își ia hrana de la alte viețuitoare' },
    { cuvant: 'descompunător', sens: 'viețuitoare care transformă resturile în hrană pentru sol' },
    { cuvant: 'prădător', sens: 'animal care vânează alte animale (prada)' },
    { cuvant: 'rețea trofică', sens: 'mai multe lanțuri trofice împletite' },
  ],
  intrebari: [
    { q: 'Cu ce începe orice lanț trofic?', r: 'Cu o plantă, adică un producător.' },
    { q: 'Completează: iarbă ➜ lăcustă ➜ ? ➜ barză.', r: 'Șopârla.' },
    { q: 'Ce rol au descompunătorii?', r: 'Transformă resturile de plante și animale în hrană pentru sol.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lanțul începe cu o plantă. Săgeata se citește: este mâncat de, și arată spre cel care mănâncă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cine își face singur hrana?', null, 'planta', ['iepurele', 'ciuperca'], 'Plantele își fac hrana cu lumina Soarelui. Ciuperca este descompunător.'),
    e('Cum se numește animalul care mănâncă doar plante?', null, 'ierbivor', ['carnivor', 'omnivor'], 'Ierbivorele, ca iepurele și căprioara, mănâncă plante.'),
    e('Cum se citește săgeata dintr-un lanț trofic?', null, 'este mâncat de', ['îl mănâncă pe', 'fuge de']),
    e('Care animal este omnivor?', null, 'ursul', ['iepurele', 'lupul'], 'Ursul mănâncă și fructe, și pești: mănâncă de toate.'),
    // mediu
    e('Cine sunt consumatorii de ordinul întâi?', null, 'ierbivorele', ['carnivorele', 'plantele'], 'Consumatorii de ordinul întâi mănâncă direct plantele: sunt ierbivorele.'),
    e('Care dintre acestea este descompunător?', null, 'ciuperca', ['lăcusta', 'stejarul'], 'Ciupercile transformă resturile de plante și animale în hrană pentru sol.'),
    e('Cum se numește animalul vânat de un prădător?', null, 'pradă', ['producător', 'descompunător'], 'Prădătorul vânează, iar animalul vânat este prada.'),
    e('frunze de stejar ➜ omidă ➜ ? ➜ uliu', 'Completează lanțul din pădure: frunzele de stejar sunt mâncate de omidă, omida este mâncată de cine, iar acela, de uliu?', 'pițigoiul', ['căprioara', 'știuca'], 'Pițigoiul mănâncă omizi, iar uliul păsărilor prinde pițigoi.'),
    e('Ce au multe carnivore ca să vâneze?', null, 'colți și gheare', ['dinți lați pentru măcinat', 'frunze verzi'], 'Colții ascuțiți, ghearele și ciocul încovoiat le ajută să prindă prada.'),
    // de gândire
    e('alge ➜ purici de apă ➜ plevușcă ➜ știucă. Ce fel de consumator e știuca?', 'În lanțul alge, purici de apă, plevușcă, știucă, ce fel de consumator este știuca?', 'de ordinul al treilea', ['de ordinul întâi', 'producător'], 'Puricii de apă sunt de ordinul întâi, plevușca de ordinul al doilea, știuca de ordinul al treilea.'),
    e('Dacă dintr-o grădină dispar buburuzele, ce se înmulțește?', null, 'păduchii de frunze', ['trandafirii', 'bufnițele'], 'Buburuzele mănâncă păduchii de frunze. Fără ele, păduchii se înmulțesc.'),
    e('Într-o pădure, care sunt cele mai numeroase?', null, 'plantele', ['iepurii', 'vulpile'], 'La fiecare verigă sunt tot mai puține viețuitoare: multe plante, mai puțini iepuri, puține vulpi.'),
    e('De ce nu este Soarele o verigă a lanțului trofic?', null, 'nu este o viețuitoare', ['e prea departe', 'e prea mic'], 'Soarele dă lumină plantelor, dar nu e viețuitoare și nu e mâncat de nimeni.'),
    e('Ce se întâmplă într-o pădure din care dispar lupii?', null, 'se înmulțesc prea mult căprioarele', ['cresc mai mulți copaci', 'nu se schimbă nimic'], 'Fără lupi, căprioarele se înmulțesc și rod copacii tineri: echilibrul se strică.'),
  ];
}
