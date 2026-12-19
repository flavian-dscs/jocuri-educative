// Științe ale naturii, clasa a IV-a (varianta Completă): Relații de hrănire, pe larg. Lanțul trofic (trofic = legat de
// hrană; orice drum al hranei începe de la o plantă); producătorii (își fac hrana cu lumina soarelui, apă și aer; energia
// trece din verigă în verigă); consumatorii de ordinul întâi (ierbivorele), de ordinul al doilea și al treilea; omnivorele;
// descompunătorii (ciupercile și bacteriile; râmele ajută) și cercul hranei; săgeata „este mâncat de”; lanțuri din pădure,
// pajiște și apă; exersăm: ordonăm lanțul din apă, îndreptăm săgețile întoarse; capcanele (mărimea nu arată ce mănâncă
// un animal, Soarele nu e verigă, lanțurile se împletesc într-o rețea trofică); aplicăm: buburuzele din grădină și otrava,
// vânătorii care țin echilibrul, iazul fără știuci, compostul. Varianta De bază: cl4-lanturi-trofice. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-lanturi-trofice-complet', baza: 'cl4-lanturi-trofice', titlu: 'Cine pe cine mănâncă? Lanțuri trofice simple', icon: '🦊', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-lanturi-trofice'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 34, c: '#16a34a' });
// un lanț trofic pe tablă: verigile la distanțe egale, cu o săgeată între ele; [emoji sau null, eticheta]
const lant = (p, verigi, y = 160, m = 66) => {
  const dx = 624 / verigi.length;
  return verigi.flatMap(([e, l], i) => [
    e ? ob(`${p}${i}`, e, l, Math.round(dx * (i + 0.5)), y, m) : et(`${p}${i}`, l, Math.round(dx * (i + 0.5)), y, '#dbeafe', 18),
    ...(i < verigi.length - 1 ? [sag(`${p}s${i}`, Math.round(dx * (i + 1)), y)] : []),
  ]);
};

const OUL = [
  ob('sa', '🥗', 'salata: o plantă', 312, 70, 70),
  ...lant('ou', [['🌾', 'grăunțe'], ['🐔', 'găina (oul)'], ['🧒', 'omul']], 230, 76),
];
const PRODUCATOR = [
  ob('so', '☀️', 'lumina soarelui', 90, 80, 64), ob('ap', '💧', 'apă din sol', 90, 200, 56), ob('ae', '💨', 'aer', 90, 310, 56),
  ob('fr', '🌳', 'producătorul', 312, 190, 140),
  et('pr1', 'crește', 520, 110, '#bbf7d0'), et('pr2', 'păstrează hrană în fructe, semințe, rădăcini', 470, 260, '#bbf7d0', 17),
];
const ENERGIE = [
  ...lant('en', [['☀️', 'Soarele dă lumină'], ['☘️', 'trifoiul'], ['🐇', 'iepurele']], 150, 80),
  et('en9', 'hrana trece din verigă în verigă, cu energia ei', 312, 300, '#fde68a', 19),
];
const ORDINE = [
  et('o1', 'ordinul întâi: ierbivorele', 312, 50, '#bbf7d0', 22),
  ob('o1a', '🐇', 'iepurele', 112, 130, 60), ob('o1b', '🦌', 'căprioara', 255, 130, 60), ob('o1c', '🦗', 'lăcusta', 398, 130, 60), ob('o1d', '🐛', 'omida', 541, 130, 60),
  et('o2', 'ordinul al doilea: mănâncă ierbivore', 312, 230, '#fecaca', 22),
  ob('o2a', '🦉', 'bufnița', 156, 315, 60), ob('o2b', '🦎', 'șopârla', 312, 315, 60), ob('o2c', '🐞', 'buburuza', 468, 315, 60),
];
const OMNIVORE = [
  et('om', 'omnivorele: plante și animale', 312, 60, '#fde68a', 22),
  ob('om1', '🐻', 'ursul', 112, 180, 80), ob('om2', '🐗', 'mistrețul', 255, 180, 80), ob('om3', '🐦', 'cioara', 398, 180, 80), ob('om4', '🧒', 'omul', 541, 180, 80),
];
const CERC = [
  ob('ce1', '🌳', 'plantele', 312, 55, 64),
  ob('ce2', '🐇', 'animalele', 520, 200, 64),
  ob('ce3', '🍄', 'descompunătorii', 312, 330, 64),
  ob('ce4', '🟫', 'sol hrănitor', 104, 200, 56),
  { k: 'ces1', w: '↘', x: 430, y: 115, m: 40, c: '#16a34a' }, { k: 'ces2', w: '↙', x: 430, y: 280, m: 40, c: '#16a34a' },
  { k: 'ces3', w: '↖', x: 194, y: 280, m: 40, c: '#16a34a' }, { k: 'ces4', w: '↗', x: 194, y: 115, m: 40, c: '#16a34a' },
];
const PADURE = lant('pd', [['🍃', 'frunze de stejar'], ['🐛', 'omida'], ['🐦', 'pițigoiul'], ['🦅', 'uliul păsărilor']], 150);
const PAJISTE = lant('pj', [['🌿', 'iarba'], ['🦗', 'lăcusta'], ['🦎', 'șopârla'], [null, 'barza']], 150);
const AMESTEC = [
  ob('a3', '🐟', 'știuca', 112, 120, 100), et('a1', 'puricii de apă', 312, 120, '#dbeafe', 18), ob('a0', '🌿', 'algele', 512, 120, 70),
  ob('a2', '🐟', 'plevușca', 312, 270, 60),
];
const ORDONAT = [
  ob('a0', '🌿', 'algele', 78, 160, 70), sag('as0', 156, 160), et('a1', 'puricii de apă', 234, 160, '#dbeafe', 18), sag('as1', 312, 160),
  ob('a2', '🐟', 'plevușca', 390, 160, 60), sag('as2', 468, 160), ob('a3', '🐟', 'știuca', 546, 160, 100),
  et('ao1', 'producător', 78, 260, '#bbf7d0', 16), et('ao2', 'ordinul întâi', 234, 260, '#fef3c7', 16), et('ao3', 'ordinul al doilea', 390, 260, '#fecaca', 16), et('ao4', 'ordinul al treilea', 546, 260, '#fecaca', 16),
];
const INTORS = [
  ob('i0', '🦊', 'vulpea', 104, 150, 76), { k: 'is0', w: '➜', x: 208, y: 150, m: 34, c: '#dc2626', tai: true },
  ob('i1', '🐇', 'iepurele', 312, 150, 76), { k: 'is1', w: '➜', x: 416, y: 150, m: 34, c: '#dc2626', tai: true },
  ob('i2', '☘️', 'trifoiul', 520, 150, 76),
  et('i3', 'greșit: săgețile arată invers', 312, 300, '#fecaca', 20),
];
const DREPT = [...lant('dr', [['☘️', 'trifoiul'], ['🐇', 'iepurele'], ['🦊', 'vulpea']], 150, 76), et('dr9', 'corect: săgeata arată spre cel care mănâncă', 312, 300, '#bbf7d0', 20)];
const MARIME = [
  ob('mr1', '🐞', 'buburuza: carnivor', 170, 150, 70),
  ob('mr2', '🦬', 'zimbrul: ierbivor', 454, 150, 130),
  et('mr3', 'mărimea nu arată ce mănâncă un animal', 312, 310, '#fde68a', 20),
];
const RETEA = [
  ob('rt0', '🐁', 'șoarecele', 312, 200, 80),
  ob('rt1', '🦉', 'bufnița', 110, 70, 64), ob('rt2', '🦊', 'vulpea', 312, 60, 64), ob('rt3', '🦅', 'șorecarul', 514, 70, 64),
  { k: 'rts1', w: '↖', x: 210, y: 135, m: 40, c: '#16a34a' }, { k: 'rts2', w: '↑', x: 312, y: 128, m: 40, c: '#16a34a' }, { k: 'rts3', w: '↗', x: 414, y: 135, m: 40, c: '#16a34a' },
  ob('rt4', '🌾', 'semințe', 160, 330, 56), ob('rt5', '🌰', 'fructe', 464, 330, 56),
  { k: 'rts4', w: '↗', x: 230, y: 270, m: 40, c: '#16a34a' }, { k: 'rts5', w: '↖', x: 394, y: 270, m: 40, c: '#16a34a' },
];
const GRADINA = [
  ...lant('gr', [['🌹', 'trandafirul'], [null, 'păduchii de frunze'], ['🐞', 'buburuza']], 140, 80),
  et('gr9', 'otrava: mor și buburuzele', 312, 300, '#fecaca', 20),
];
const COMPOST = [
  ob('cp1', '🍂', 'frunze', 100, 140, 70), ob('cp2', '🍌', 'coji', 220, 140, 70), sag('cps', 312, 140),
  ob('cp3', '🍄', 'ciuperci, bacterii', 410, 140, 70), ob('cp4', '🪱', 'râme', 530, 140, 70),
  et('cp5', 'în câteva luni: pământ negru, hrănitor', 312, 290, '#e5e7eb', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi suntem detectivi ai hranei. Urmărim drumul ei în pădure, pe pajiște și în apă, de la plantă până la ultimul animal din lanț.' },
  { c: 'C', poza: 'gandeste', t: 'Azi am mâncat o salată și un ou fiert. Și eu fac parte dintr-un lanț?' },
  { c: 'B', poza: 'arata', t: 'Da! Salata e o plantă. Oul vine de la găină, care a mâncat grăunțe, adică semințe de plante. Orice drum al hranei, oricât de lung, pornește de la o plantă.', s: { obiecte: OUL } },
  { c: 'B', poza: 'arata', t: 'Un lanț trofic arată drumul hranei de la o viețuitoare la alta. Cuvântul trofic vine din limba greacă veche și înseamnă legat de hrană.' },
  { c: 'B', q: { text: 'Cu ce începe orice lanț trofic?', var: ['cu o plantă', 'cu un carnivor', 'cu omul'], corect: 'cu o plantă', bine: 'Bravo! Doar plantele își fac singure hrana, așa că ele deschid orice lanț.', rau: 'Animalele și omul își iau hrana de la alții. Doar plantele și-o fac singure, deci ele încep orice lanț.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Plantele sunt producătorii. În frunzele verzi, cu lumina soarelui, cu apa luată din sol și cu aerul, își fac singure hrana. O parte o folosesc ca să crească, iar restul o păstrează în fructe, semințe și rădăcini.', s: { obiecte: PRODUCATOR } },
  { c: 'B', poza: 'arata', t: 'Lumina soarelui dă plantei energie. Când iepurele mănâncă trifoi, primește și el o parte din această energie. Hrana trece din verigă în verigă, iar odată cu ea trece și energia.', s: { obiecte: ENERGIE } },
  { c: 'B', poza: 'arata', t: 'Animalele sunt consumatori: nu-și pot face singure hrana. Cele care mănâncă plante sunt ierbivorele, numite și consumatori de ordinul întâi: iepurele, căprioara, lăcusta, omida.', s: { obiecte: ORDINE.slice(0, 5) } },
  { c: 'B', poza: 'arata', t: 'Cei care mănâncă ierbivore sunt consumatori de ordinul al doilea, de obicei carnivore: bufnița, șopârla care prinde lăcuste. Unii sunt foarte mici: buburuza mănâncă păduchii de pe frunze.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'Omnivorele mănâncă și plante, și animale: ursul, mistrețul, cioara și omul. De aceea ele pot sta în locuri diferite, în lanțuri diferite.', s: { obiecte: OMNIVORE } },
  { c: 'B', q: { text: 'Mistrețul mănâncă ghinde, rădăcini, râme și ouă. Ce fel de consumator este?', var: ['omnivor', 'ierbivor', 'producător'], corect: 'omnivor', bine: 'Corect! Ghindele și rădăcinile sunt plante, iar râmele sunt animale: mistrețul mănâncă de toate.', rau: 'Ghindele și rădăcinile vin de la plante, iar râmele sunt animale. Cine mănâncă de toate este omnivor.' }, s: { obiecte: [ob('mt', '🐗', 'mistrețul', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'La capătul tuturor lanțurilor lucrează descompunătorii: ciupercile și bacteriile, viețuitoare atât de mici încât le vedem doar la microscop. Ele se hrănesc cu frunze căzute, crengi uscate și animale moarte.', s: { obiecte: CERC.slice(2, 3) } },
  { c: 'B', poza: 'arata', t: 'Descompunătorii transformă resturile în substanțe hrănitoare pentru sol, iar plantele le iau apoi prin rădăcini. Râmele ajută, mărunțind resturile. Așa, hrana face un cerc și nimic nu se pierde.', s: { obiecte: CERC } },
  { c: 'B', q: { text: 'Ce s-ar întâmpla într-o pădure fără descompunători?', var: ['s-ar strânge resturile', 'ar crește mai bine', 'n-ar mai ninge'], corect: 's-ar strânge resturile', bine: 'Bravo! Frunzele și crengile s-ar aduna an de an, iar solul n-ar mai primi hrană pentru plante.', rau: 'Fără descompunători, frunzele și crengile moarte s-ar strânge grămadă, iar plantele n-ar mai primi hrană din sol.' }, s: { obiecte: cu(CERC, 'ce3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când scriem un lanț, punem între verigi o săgeată, care se citește este mâncat de. În pădure, frunzele de stejar sunt mâncate de omidă, omida de pițigoi, iar pițigoiul de uliul păsărilor.', s: { obiecte: PADURE } },
  { c: 'B', poza: 'arata', t: 'Pe pajiște, iarba este mâncată de lăcustă, lăcusta de șopârlă, iar șopârla de barză. Vezi că un animal poate fi și vânător, și vânat: șopârla prinde lăcuste, dar se ferește de barză.', s: { obiecte: PAJISTE } },
  { c: 'B', q: { text: 'iarbă ➜ lăcustă ➜ șopârlă ➜ barză. Cine este consumator de ordinul întâi?', rostit: 'În lanțul iarbă, lăcustă, șopârlă, barză, cine este consumator de ordinul întâi?', var: ['lăcusta', 'șopârla', 'barza', 'iarba'], corect: 'lăcusta', bine: 'Corect! Lăcusta mănâncă iarbă, deci este ierbivor, consumator de ordinul întâi.', rau: 'Iarba este producătorul. Cine o mănâncă, adică lăcusta, este consumator de ordinul întâi.' }, s: { obiecte: cu(PAJISTE, 'pj1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum construiești tu un lanț din iaz. Pe tablă sunt amestecate știuca, puricii de apă, algele și plevușca, un pește mic. Cu ce începi și cum le legi?', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Încep cu algele, pentru că își fac singure hrana. Algele sunt mâncate de puricii de apă, ei de plevușcă, iar plevușca de știucă.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Algele sunt producătorul. Puricii de apă sunt consumatori de ordinul întâi, plevușca de ordinul al doilea, iar știuca de ordinul al treilea.', s: { obiecte: ORDONAT } },
  { c: 'C', poza: 'gandeste', t: 'Am scris și eu un lanț: vulpea, săgeată, iepurele, săgeată, trifoiul.', s: { obiecte: INTORS } },
  { c: 'B', poza: 'arata', t: 'Ai ales verigi bune, dar săgețile arată invers. Citește cu voce tare: vulpea este mâncată de iepure? Nu! Lanțul începe cu planta: trifoiul este mâncat de iepure, iar iepurele, de vulpe.', s: { obiecte: DREPT } },
  { c: 'B', q: { text: 'trifoi ➜ iepure. Ce citim în locul săgeții?', rostit: 'Între trifoi și iepure este o săgeată. Ce citim în locul ei?', var: ['este mâncat de', 'îl mănâncă pe', 'fuge de'], corect: 'este mâncat de', bine: 'Bravo! Trifoiul este mâncat de iepure. Săgeata urmează drumul hranei.', rau: 'Săgeata se citește este mâncat de: trifoiul este mâncat de iepure.' }, s: { obiecte: cu(DREPT, 'drs0', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mărimea nu arată ce mănâncă un animal. Buburuza, cât o unghie, este carnivor. Zimbrul, uriaș și puternic, mănâncă doar plante: iarbă, frunze și scoarță.', s: { obiecte: MARIME } },
  { c: 'B', q: { text: 'Buburuza mănâncă păduchii de pe frunze. Ce fel de consumator este?', var: ['carnivor', 'ierbivor', 'producător'], corect: 'carnivor', bine: 'Corect! Păduchii de frunze sunt animale, deci buburuza este carnivor, chiar dacă e mică.', rau: 'Păduchii de frunze sunt insecte, adică animale. Buburuza care îi mănâncă este carnivor.' }, s: { obiecte: cu(MARIME, 'mr1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Soarele nu este o verigă a lanțului. El dă plantelor lumină și energie, dar nu este o viețuitoare și nu este mâncat de nimeni. Prima verigă rămâne mereu planta.', s: { obiecte: [ob('sl', '☀️', 'nu e verigă: nu e viețuitoare', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în natură, lanțurile nu stau separate. Șoarecele mănâncă semințe și fructe, iar el este mâncat de bufniță, de vulpe și de șorecar. Lanțurile se împletesc și formează o rețea trofică, ca o pânză de păianjen.', s: { obiecte: RETEA } },
  { c: 'B', q: { text: 'Cum se numesc mai multe lanțuri trofice împletite între ele?', var: ['rețea trofică', 'cerc de prieteni', 'mediu de viață'], corect: 'rețea trofică', bine: 'Bravo! O viețuitoare poate face parte din mai multe lanțuri, care se leagă într-o rețea trofică.', rau: 'Lanțurile care se împletesc formează o rețea trofică, cum sunt firele unei pânze de păianjen.' }, s: { obiecte: cu(RETEA, 'rt0', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În grădină, frunzele trandafirului sunt mâncate de păduchii de frunze, iar păduchii, de buburuze. Ce crezi că se întâmplă dacă stropim trandafirul cu o otravă pentru păduchi?', s: { obiecte: GRADINA.slice(0, 5) } },
  { c: 'C', poza: 'gandeste', t: 'Mor păduchii, dar și buburuzele. Și atunci, dacă păduchii vin înapoi, nu mai are cine să-i mănânce!' },
  { c: 'B', poza: 'arata', t: 'Exact! Păduchii se înmulțesc mult mai repede decât buburuzele, așa că revin și mai mulți. De aceea grădinarii pricepuți păstrează buburuzele în grădină în loc de otravă.', s: { obiecte: GRADINA } },
  { c: 'B', poza: 'arata', t: 'Și în pădure, vânătorii au rolul lor. Lupii și vulpile nu sunt răi: își hrănesc puii și prind adesea animale bătrâne sau bolnave. Așa țin în echilibru numărul căprioarelor și al iepurilor, iar pădurea nu e mâncată toată.', s: { obiecte: [ob('vn1', '🐺', 'lupul', 200, 150, 110), ob('vn2', '🦌', 'căprioarele', 424, 150, 110)] } },
  { c: 'B', q: { text: 'Dintr-un iaz dispar știucile. Ce se întâmplă mai întâi?', var: ['se înmulțește plevușca', 'cresc mai multe știuci', 'dispar algele'], corect: 'se înmulțește plevușca', bine: 'Corect! Fără știuci, plevușca nu mai e vânată și se înmulțește. Apoi mănâncă mai mulți purici de apă, iar algele cresc prea mult.', rau: 'Știuca mănâncă plevușcă. Fără știuci, plevușca se înmulțește întâi, iar apoi se schimbă tot lanțul.' }, s: { obiecte: ORDONAT.slice(0, 7) } },
  { c: 'B', poza: 'arata', t: 'Poți vedea descompunătorii la lucru chiar acasă, cu un adult. Într-o grămadă de compost, frunzele și cojile de legume devin, în câteva luni, pământ negru și hrănitor pentru grădină.', s: { obiecte: COMPOST } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot drumul hranei, de la plantă până la descompunători.', s: { obiecte: [], card: { titlu: '⭐ Lanțuri trofice', randuri: ['Lanțul începe cu un producător: o plantă.', 'Ordinul întâi mănâncă plante; ordinul al doilea mănâncă ierbivore.', 'Descompunătorii întorc resturile în sol.', 'Săgeata se citește „este mâncat de”.', 'Lanțurile formează rețele; o verigă lipsă le schimbă pe toate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lanțul începe cu o plantă. Săgeata se citește: este mâncat de, și arată spre cel care mănâncă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine își face singur hrana?', null, 'planta', ['iepurele', 'ciuperca'], 'Plantele își fac hrana cu lumina soarelui. Ciuperca este descompunător.'),
    b('Cum se numește animalul care mănâncă și plante, și animale?', null, 'omnivor', ['ierbivor', 'carnivor'], 'Omnivorele mănâncă de toate, ca ursul și mistrețul.'),
    b('Cum se citește săgeata dintr-un lanț trofic?', null, 'este mâncat de', ['îl mănâncă pe', 'fuge de']),
    // mediu
    e('Cine sunt consumatorii de ordinul întâi?', null, 'ierbivorele', ['carnivorele', 'plantele'], 'Consumatorii de ordinul întâi mănâncă direct plantele: sunt ierbivorele.'),
    e('Care dintre acestea este descompunător?', null, 'ciuperca', ['lăcusta', 'stejarul'], 'Ciupercile transformă resturile de plante și animale în hrană pentru sol.'),
    e('frunze de stejar ➜ omidă ➜ ? ➜ uliu', 'Completează lanțul din pădure: frunzele de stejar sunt mâncate de omidă, omida este mâncată de cine, iar acela, de uliu?', 'pițigoiul', ['căprioara', 'știuca'], 'Pițigoiul mănâncă omizi, iar uliul păsărilor prinde pițigoi.'),
    // de gândire
    e('Dacă dintr-o grădină dispar buburuzele, ce se înmulțește?', null, 'păduchii de frunze', ['trandafirii', 'bufnițele'], 'Buburuzele mănâncă păduchii de frunze. Fără ele, păduchii se înmulțesc.'),
    e('O secetă usucă iarba. Cine rămâne primul fără hrană?', null, 'ierbivorele', ['carnivorele', 'descompunătorii'], 'Ierbivorele mănâncă direct iarba, deci ele simt primele seceta. Apoi și carnivorele.'),
  ];
}
