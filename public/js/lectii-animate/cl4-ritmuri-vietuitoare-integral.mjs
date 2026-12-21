// Științe ale naturii, clasa a IV-a (varianta Integrală): Ritmuri zilnice și anuale în viața viețuitoarelor — toată lecția
// de la școală, spusă concis. Ce știm deja: rotația Pământului (ziua și noaptea), mișcarea în jurul Soarelui (anotimpurile,
// lungimea zilei). Ritmul, ritmul zilnic (cotidian) și anual (sezonier); ceasul intern, experimentul cu mimoza. Ritmul zilnic
// la animale: diurne, nocturne, crepusculare; cum se descurcă noaptea; avantajele nopții. La plante: florile care se deschid
// și se închid, floarea-soarelui tânără, somnul plantelor, florile de seară, ceasul florilor (Linné). La om: programul zilei,
// somnul. Ritmul anual la plante: lungimea zilei ca semnal, anotimpurile la foioase, coniferele, plantele anuale și cele cu
// bulbi. La animale: păsări călătoare, oaspeți de iarnă, păsări care rămân; hibernarea, somnul de iarnă al ursului,
// amorțirea animalelor cu sânge rece; blana de iarnă, provizii; anotimpul puilor. Capcane (bufnița ziua, zada, berzele
// pleacă după hrană). Aplicăm: sortarea ritmurilor, calendarul naturii. Varianta De bază: cl4-ritmuri-vietuitoare. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ritmuri-vietuitoare-integral', baza: 'cl4-ritmuri-vietuitoare', titlu: 'Ritmuri zilnice și anuale în viața viețuitoarelor', icon: '🦉', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ritmuri-vietuitoare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este un ritm', 'Ritmul zilnic la animale', 'Ritmul zilnic la plante și la om', 'Ritmul anual la plante', 'Ritmul anual la animale', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;

// Calendarul anului: pe fiecare rând, lunile în care pasărea e la noi (verde) sau în care animalul hibernează (albastru).
// Intervalele sunt în luni de la începutul lui ianuarie (2.5 = jumătatea lui martie).
const calendar = (randuri, dy = 38) => {
  const X0 = 170, L = 372, px = L / 12, H = 60 + randuri.length * dy + 40;
  let s = `<rect width="560" height="${H}" rx="14" fill="#ffffff"/>`;
  'IFMAMIIASOND'.split('').forEach((l, i) => {
    s += `<rect x="${X0 + i * px}" y="20" width="${px}" height="${H - 70}" fill="${i % 2 ? '#f8fafc' : '#eef2f7'}"/>` + txt(X0 + (i + 0.5) * px, 42, l, 15, '#475569');
  });
  randuri.forEach(([nume, culoare, ...bucati], r) => {
    const y = 54 + r * dy;
    s += txt(X0 - 10, y + 20, nume, 15, '#1e293b', 'end');
    for (const [a, b] of bucati) s += `<rect x="${X0 + a * px}" y="${y + 4}" width="${(b - a) * px}" height="24" rx="6" fill="${culoare}"/>`;
  });
  const yl = H - 22;
  s += `<rect x="40" y="${yl - 13}" width="26" height="16" rx="4" fill="#22c55e"/>` + txt(74, yl, 'pasărea e la noi', 14, '#1e293b', 'start');
  s += `<rect x="300" y="${yl - 13}" width="26" height="16" rx="4" fill="#3b82f6"/>` + txt(334, yl, 'animalul hibernează', 14, '#1e293b', 'start');
  return svg(s, 560, H);
};
const VERDE = '#22c55e', ALBASTRU = '#3b82f6';
const MIGRATIE = [{ k: 'mig', img: calendar([['barza albă', VERDE, [2.5, 8.5]], ['rândunica', VERDE, [3, 9]], ['prigoria', VERDE, [4, 8.3]]], 44), x: 312, y: 150, m: 560, h: 232 }, et('mg1', 'toamna pleacă spre țările calde, primăvara se întorc', 312, 320, '#bbf7d0', 18)];
const HIBERNARE = [{ k: 'hib', img: calendar([['ariciul', ALBASTRU, [10, 12], [0, 3]], ['popândăul', ALBASTRU, [7.5, 12], [0, 2.5]], ['pârșul', ALBASTRU, [9.5, 12], [0, 4.5]]], 44), x: 312, y: 150, m: 560, h: 232 }, et('hb1', 'hibernare: un somn adânc, cu rezerve de grăsime', 312, 320, '#bfdbfe', 18)];

// ---------- tabla ----------
const START = [ob('c1', '🦉', 'noaptea', 110, 120, 80), ob('c2', '🐦', 'toamna', 312, 120, 80), ob('c3', '🌼', 'seara', 514, 120, 80), et('c4', 'Cine le spune viețuitoarelor când e momentul?', 312, 290, '#bbf7d0', 21)];
const PAMANT = [
  ob('p1', '🌍', 'se rotește în jurul axei', 160, 120, 100), et('p2', '1 rotație = 1 zi = 24 de ore', 160, 260, '#fde68a', 18), et('p3', 'ziua și noaptea', 160, 320, '#f8fafc', 18),
  ob('p4', '☀️', 'se învârte în jurul Soarelui', 464, 120, 100), et('p5', '1 ocol = 1 an', 464, 260, '#bfdbfe', 18), et('p6', 'anotimpurile', 464, 320, '#f8fafc', 18),
];
const ZILE = [ob('z1', '☀️', 'vara: zile lungi', 160, 140, 110), ob('z2', '🌙', 'iarna: nopți lungi', 464, 140, 110), et('z3', 'lungimea zilei se schimbă în timpul anului', 312, 310, '#bbf7d0', 20)];
const DEF = [
  et('d0', 'RITMUL: o activitate care se repetă la intervale egale', 312, 50, '#bbf7d0', 19),
  et('d1', 'ritmul zilnic (cotidian): o dată pe zi', 312, 140, '#fde68a', 21),
  et('d2', 'ritmul anual (sezonier): o dată pe an', 312, 220, '#bfdbfe', 21),
  et('d3', 'cotidian = de fiecare zi · sezonier = după anotimpuri', 312, 320, '#f8fafc', 18),
];
const CEAS = [
  ob('h1', '⏰', 'ceasul intern', 150, 130, 110), et('h2', 'măsoară cam 24 de ore', 440, 80, '#f8fafc', 19),
  et('h3', 'seara: ne face somnoroși', 440, 150, '#c7d2fe', 19), et('h4', 'dimineața: ne trezește', 440, 220, '#fde68a', 19),
  et('h5', 'lumina dimineții îl potrivește zilnic', 312, 320, '#bbf7d0', 20),
];
const MIMOZA = [ob('m1', '🌿', 'mimoza, în întuneric', 160, 140, 110), et('m2', 'frunzele se deschid și se închid', 440, 100, '#f8fafc', 18), et('m3', 'cam la aceleași ore', 440, 170, '#f8fafc', 18), et('m4', 'Ritmul vine și din interiorul viețuitoarei!', 312, 320, '#bbf7d0', 20)];
const XG = [110, 312, 514];
const GRUPE = [
  et('g1', '🌞 diurne', XG[0], 50, '#fde68a', 22), et('g2', '🌙 nocturne', XG[1], 50, '#c7d2fe', 22), et('g3', '🌅 crepusculare', XG[2], 50, '#fed7aa', 22),
  ob('g4', '🐦', 'vrabia', XG[0], 150, 60), ob('g5', '🦎', 'șopârla', XG[0], 260, 60),
  ob('g6', '🦉', 'bufnița', XG[1], 150, 60), ob('g7', '🦔', 'ariciul', XG[1], 260, 60),
  ob('g8', '🦌', 'căprioara', XG[2], 150, 60), ob('g9', '🐇', 'iepurele', XG[2], 260, 60),
  et('g10', 'active ziua', XG[0], 350, '#f8fafc', 17), et('g11', 'active noaptea', XG[1], 350, '#f8fafc', 17), et('g12', 'în zori și la amurg', XG[2], 350, '#f8fafc', 17),
];
const NOAPTE = [
  ob('n1', '🦉', 'ochi mari, auz fin', 110, 130, 80), ob('n2', '🦇', 'ascultă ecoul', 312, 130, 80), ob('n3', '🦔', 'miros bun', 514, 130, 80),
  et('n4', 'Noaptea: mai puțini dușmani, răcoare, multe insecte', 312, 310, '#c7d2fe', 19),
];
const FLORI = [
  ob('f1', '🌼', 'păpădia', 110, 100, 64), ob('f2', '🌷', 'laleaua', 312, 100, 64), ob('f3', '🌻', 'floarea-soarelui', 514, 100, 64),
  et('f4', 'se deschid la lumină, se închid seara', 312, 215, '#fde68a', 19),
  et('f5', 'floarea-soarelui tânără se întoarce după Soare', 312, 280, '#f8fafc', 18),
  et('f6', 'brândușa se închide și când e frig', 312, 340, '#fbcfe8', 18),
];
const SOMN_PLANTE = [ob('s1', '☘️', 'trifoiul', 110, 140, 70), ob('s2', '🌳', 'salcâmul', 312, 140, 70), ob('s3', '🌱', 'fasolea', 514, 140, 70), et('s4', 'somnul plantelor: frunzele se strâng noaptea', 312, 300, '#c7d2fe', 20)];
const SEARA = [
  ob('e1', '🌺', 'barba-împăratului', 110, 120, 80), ob('e2', '🌼', 'luminița-nopții', 312, 120, 80), ob('e3', '🦋', 'fluturii de noapte', 514, 120, 80),
  et('e4', 'se deschid seara, la amurg', 312, 260, '#c7d2fe', 20),
  et('e5', 'ceasul florilor: fiecare floare, la ora ei', 312, 330, '#bbf7d0', 19),
];
const OM = [
  ob('o1', '🧒', 'omul: viețuitoare diurnă', 130, 120, 100),
  et('o2', 'ne trezim, mâncăm, învățăm, ne jucăm', 410, 70, '#fde68a', 17), et('o3', 'masa: la ore regulate', 410, 135, '#f8fafc', 18), et('o4', 'noaptea: dormim', 410, 200, '#c7d2fe', 18),
  et('o5', 'copiii: 9–12 ore de somn pe noapte', 312, 300, '#bbf7d0', 20),
];
const SOMN = [
  ob('w1', '🛌', 'în somn', 130, 130, 100),
  et('w2', 'corpul crește și se repară', 410, 80, '#c7d2fe', 18), et('w3', 'creierul pune în ordine ce am învățat', 410, 150, '#c7d2fe', 17),
  et('w4', 'culcare la aceeași oră', 312, 260, '#bbf7d0', 20), et('w5', 'ecranele: deoparte înainte de culcare', 312, 325, '#fecdd3', 19),
];
const SEMNAL = [
  et('x1', '🌡️ frigul și căldura: vin și pleacă de la o zi la alta', 312, 90, '#f8fafc', 18),
  et('x2', '🕰️ lungimea zilei: scade toamna, crește primăvara', 312, 180, '#fde68a', 18),
  et('x3', 'semnalul cel mai sigur: lungimea zilei', 312, 290, '#bbf7d0', 22),
];
const FOIOASE = [
  ob('a1', '🌸', 'primăvara: muguri, flori', 90, 120, 64), ob('a2', '🍒', 'vara: fructe', 240, 120, 64), ob('a3', '🍂', 'toamna: frunzele cad', 390, 120, 64), ob('a4', '🌳', 'iarna: repaus', 530, 120, 64),
  et('a5', 'arborii foioși: fagul, stejarul, teiul, mărul', 312, 280, '#fde68a', 19),
  et('a6', 'iarna, mugurii stau gata, apărați de solzi', 312, 340, '#f8fafc', 18),
];
const CONIFERE = [ob('k1', '🌲', 'bradul, molidul, pinul', 160, 130, 110), et('k2', 'rămân verzi și iarna', 430, 90, '#bbf7d0', 20), et('k3', 'acele: înguste, cu un strat de ceară', 430, 160, '#f8fafc', 18), et('k4', 'pierd puțină apă', 430, 230, '#f8fafc', 18)];
const ANUALE = [
  ob('b1', '🌽', 'porumbul', 90, 110, 64), ob('b2', '🌾', 'grâul', 240, 110, 64), ob('b3', '🌻', 'floarea-soarelui', 390, 110, 64), ob('b4', '🌷', 'laleaua: bulb', 530, 110, 64),
  et('b5', 'plantele anuale: toamna se usucă, rămân semințele', 312, 250, '#fde68a', 18),
  et('b6', 'bulbii și rădăcinile: iernează sub pământ', 312, 320, '#f8fafc', 18),
];
const PASARI = [
  et('q1', 'CĂLĂTOARE: barza, rândunica, cucul, prigoria', 312, 70, '#bbf7d0', 19),
  et('q2', 'OASPEȚI DE IARNĂ: gâsca cu gât roșu, mătăsarul', 312, 160, '#bfdbfe', 19),
  et('q3', 'RĂMÂN TOT ANUL: vrabia, pițigoiul, cioara', 312, 250, '#fde68a', 19),
  et('q4', 'migrația: o călătorie după hrană', 312, 335, '#f8fafc', 20),
];
const URS = [ob('u1', '🐻', 'ursul: somn de iarnă', 120, 130, 100), ob('u2', '🐸', 'broasca: amorțită în mâl', 312, 130, 80), ob('u3', '🐍', 'șarpele: amorțit', 504, 130, 80), et('u4', 'ursul se poate trezi; ursoaica naște puii în bârlog', 312, 290, '#fde68a', 18), et('u5', 'animalele cu sânge rece amorțesc iarna', 312, 345, '#bfdbfe', 18)];
const IARNA = [
  ob('i1', '🐿️', 'veverița: provizii', 110, 120, 80), ob('i2', '🦊', 'vulpea: blană deasă', 312, 120, 80), ob('i3', '🐹', 'hârciogul: cămară', 514, 120, 80),
  et('i4', 'hermina: blana albă iarna', 312, 260, '#f8fafc', 19), et('i5', 'strat de grăsime sub piele', 312, 320, '#fde68a', 19),
];
const PUI = [
  et('v0', '🌸 PRIMĂVARA: anotimpul puilor', 312, 50, '#fbcfe8', 22),
  ob('v1', '🐸', 'ouă în bălți', 110, 160, 64), ob('v2', '🐦', 'cuiburi noi', 312, 160, 64), ob('v3', '🦌', 'puii de căprioară', 514, 160, 64),
  et('v4', 'puii cresc vara, când hrana e multă', 312, 310, '#bbf7d0', 20),
];
const BUFNITA = [ob('t1', '🦉', 'ziua se odihnește', 312, 140, 130), et('t2', 'vede și ziua; vânează noaptea', 312, 300, '#fecdd3', 21)];
const ZADA = [ob('za1', '🌲', 'bradul, molidul: verzi', 170, 140, 110), ob('za2', '🌲', 'zada: acele cad toamna', 454, 140, 110), et('za3', 'nu toți arborii cu ace rămân verzi', 312, 310, '#fecdd3', 21)];
const BERZE = [ob('br1', '🐦', 'barza albă', 312, 100, 100), et('br2', 'iarna: broaștele și insectele se ascund', 312, 240, '#f8fafc', 19), et('br3', 'pleacă după hrană, nu de frig', 312, 320, '#fecdd3', 22)];
const SORT_LISTA = [
  et('x1', '🦉 bufnița vânează noaptea', 312, 70, '#f8fafc', 20),
  et('x2', '🐦 rândunica pleacă în septembrie', 312, 150, '#f8fafc', 20),
  et('x3', '🌷 laleaua se închide seara', 312, 230, '#f8fafc', 20),
  et('x4', '🍂 fagul își scutură frunzele', 312, 310, '#f8fafc', 20),
];
const SORT_COL = [
  et('x0', 'RITM ZILNIC', 160, 50, '#fde68a', 24), et('x5', 'RITM ANUAL', 464, 50, '#bfdbfe', 24),
  { ...SORT_LISTA[0], x: 156, y: 150, m: 16 }, { ...SORT_LISTA[2], x: 156, y: 230, m: 16 },
  { ...SORT_LISTA[1], x: 458, y: 150, m: 16 }, { ...SORT_LISTA[3], x: 458, y: 230, m: 16 },
  et('x6', 'Cât de des se repetă?', 312, 330, '#bbf7d0', 22),
];
const CAL = [
  et('k0', 'Calendarul naturii: ce am văzut prima dată', 312, 40, '#bbf7d0', 21),
  et('k1', 'februarie: primul ghiocel', 312, 105, '#f8fafc', 20),
  et('k2', 'martie: prima barză la cuib', 312, 165, '#f8fafc', 20),
  et('k3', 'aprilie: cireșii înfloriți, prima rândunică', 312, 225, '#f8fafc', 20),
  et('k4', 'septembrie: rândunelele se adună pe sârme', 312, 285, '#f8fafc', 20),
  et('k5', 'octombrie: frunzele teiului îngălbenite', 312, 345, '#f8fafc', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre ritmurile din viața viețuitoarelor: ce fac plantele, animalele și oamenii în fiecare zi, ce fac în fiecare an și de ce.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Știu că ariciul doarme iarna și că barza pleacă toamna. Dar de unde știu ei când e momentul?' },
  { c: 'B', poza: 'arata', t: 'Natura are un program care se repetă. Viețuitoarele își potrivesc viața după el. Hai să vedem întâi de unde vine acest program.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Pământul se rotește în jurul axei sale. O rotație completă durează o zi, adică douăzeci și patru de ore. Partea întoarsă spre Soare are zi, cealaltă are noapte. Totodată, Pământul se învârte în jurul Soarelui: un ocol durează un an și aduce anotimpurile.', s: { obiecte: PAMANT } },
  { c: 'B', poza: 'arata', t: 'Mai știm ceva: lungimea zilei se schimbă în timpul anului. Vara zilele sunt lungi și nopțile scurte. Iarna e invers: zilele sunt scurte și nopțile lungi.', s: { obiecte: ZILE } },
  { c: 'B', q: { text: 'De ce se succed ziua și noaptea?', var: ['Pământul se rotește în jurul axei', 'Soarele se stinge seara', 'Luna acoperă Soarele'], corect: 'Pământul se rotește în jurul axei', bine: 'Corect! Pe rând, fiecare parte a Pământului e întoarsă spre Soare, apoi în partea cealaltă.', rau: 'Soarele luminează mereu. Pământul se rotește, iar fiecare loc ajunge pe rând în lumină și în umbră.' }, s: { obiecte: cu(PAMANT, 'p1', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce anotimp sunt zilele cele mai lungi?', var: ['vara', 'iarna', 'toamna'], corect: 'vara', bine: 'Bravo! Vara Soarele răsare devreme și apune târziu.', rau: 'Iarna zilele sunt scurte. Cele mai lungi zile sunt vara.' }, s: { obiecte: ZILE } },

  // Ce este un ritm
  { cap: 2, c: 'B', poza: 'arata', t: 'O activitate care se repetă la intervale egale se numește ritm. Ritmul zilnic, numit și cotidian, se repetă o dată pe zi. Ritmul anual, numit și sezonier, se repetă o dată pe an, după anotimpuri.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Viețuitoarele au în corp un ceas intern, care măsoară cam douăzeci și patru de ore. Seara ne face somnoroși, dimineața ne trezește. Lumina dimineții îl potrivește în fiecare zi, ca pe un ceas dat la oră.', s: { obiecte: CEAS } },
  { c: 'B', poza: 'arata', t: 'Acum aproape trei sute de ani, un savant francez a ținut o mimoză într-un dulap întunecat. Planta și-a deschis și și-a închis frunzele mai departe, cam la aceleași ore, deși nu vedea Soarele. Așa s-a aflat că ritmul vine și din interiorul viețuitoarei.', s: { obiecte: MIMOZA } },
  { c: 'B', q: { text: 'Liliacul iese la vânătoare în fiecare seară. Ce fel de ritm este?', var: ['ritm zilnic', 'ritm anual'], corect: 'ritm zilnic', bine: 'Corect! Se repetă o dată pe zi, deci este un ritm zilnic, adică cotidian.', rau: 'Vânătoarea de seară se repetă în fiecare zi, nu o dată pe an. Este un ritm zilnic.' }, s: { obiecte: cu(DEF, 'd1', { lumina: true }) } },
  { c: 'B', q: { text: 'Barza pleacă în fiecare toamnă spre țările calde. Ce fel de ritm este?', var: ['ritm anual', 'ritm zilnic'], corect: 'ritm anual', bine: 'Bravo! Plecarea se repetă o dată pe an, toamna: este un ritm anual, sezonier.', rau: 'Barza nu pleacă în fiecare zi, ci în fiecare toamnă. Este un ritm anual.' }, s: { obiecte: cu(DEF, 'd2', { lumina: true }) } },

  // Ritmul zilnic la animale
  { cap: 3, c: 'B', poza: 'arata', t: 'După ritmul zilnic, animalele se împart în trei grupe. Animalele diurne sunt active ziua, ca vrabia și șopârla. Animalele nocturne sunt active noaptea, ca bufnița și ariciul. Căprioara și iepurele ies mai ales în zori și la amurg: sunt animale crepusculare.', s: { obiecte: GRUPE } },
  { c: 'C', poza: 'gandeste', t: 'Dar cum vânează bufnița pe întuneric? Eu nu văd nimic noaptea!' },
  { c: 'B', poza: 'arata', t: 'Animalele nocturne au simțuri potrivite. Bufnița are ochi mari, care adună puțina lumină, și un auz foarte fin. Liliacul scoate strigăte prea înalte pentru urechile noastre și ascultă ecoul lor. Ariciul își găsește hrana după miros.', s: { obiecte: NOAPTE } },
  { c: 'B', poza: 'arata', t: 'Viața de noapte are avantajele ei: sunt mai puțini dușmani, e mai răcoare, iar insectele și șoarecii de noapte sunt hrană bogată.', s: { obiecte: cu(NOAPTE, 'n4', { lumina: true }) } },
  { c: 'B', q: { text: 'Căprioara iese la păscut mai ales în zori și la amurg. Cum se numește un astfel de animal?', var: ['crepuscular', 'nocturn', 'diurn'], corect: 'crepuscular', bine: 'Bravo! Crepusculare sunt animalele active în lumina slabă, de dimineață și de seară.', rau: 'Diurn înseamnă activ ziua, nocturn înseamnă activ noaptea. Animalul activ în zori și la amurg este crepuscular.' }, s: { obiecte: cu(GRUPE, ['g3', 'g8'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre aceste animale este nocturn?', var: ['liliacul', 'vrabia', 'albina'], corect: 'liliacul', bine: 'Corect! Liliacul doarme ziua și vânează insecte noaptea.', rau: 'Vrabia și albina sunt active ziua. Liliacul iese noaptea: este nocturn.' }, s: { obiecte: cu(NOAPTE, 'n2', { lumina: true }) } },

  // Ritmul zilnic la plante și la om
  { cap: 4, c: 'B', poza: 'arata', t: 'Și plantele au ritm zilnic. Păpădia și laleaua își deschid florile la lumină și le închid seara. Floarea-soarelui tânără își întoarce capul după Soare, de la răsărit spre apus. Brândușa se închide și când se face frig.', s: { obiecte: FLORI } },
  { c: 'B', poza: 'arata', t: 'Frunzele de trifoi, de salcâm și de fasole se strâng noaptea și se deschid dimineața. Oamenii de știință numesc asta somnul plantelor.', s: { obiecte: SOMN_PLANTE } },
  { c: 'B', poza: 'arata', t: 'Alte flori se deschid tocmai seara, ca barba-împăratului și luminița-nopții. Atunci le vizitează fluturii de noapte. Un botanist suedez, Carl Linné, a observat că multe flori se deschid fiecare cam la ora ei și a imaginat o grădină-ceas, numită ceasul florilor.', s: { obiecte: SEARA } },
  { c: 'B', q: { text: 'De ce își deschide luminița-nopții florile la amurg?', var: ['atunci zboară fluturii de noapte', 'se teme de Soare', 'doarme toată ziua'], corect: 'atunci zboară fluturii de noapte', bine: 'Corect! Florile ei se deschid exact când zboară fluturii care o polenizează.', rau: 'Florile de seară se deschid când zboară polenizatorii lor: fluturii de noapte.' }, s: { obiecte: cu(SEARA, 'e3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Omul este o viețuitoare diurnă. Ziua ne trezim, mâncăm la ore regulate, învățăm, muncim și ne jucăm, iar noaptea dormim. Copiii de vârsta ta au nevoie de nouă până la douăsprezece ore de somn pe noapte.', s: { obiecte: OM } },
  { c: 'B', poza: 'arata', t: 'În somn, corpul crește și se repară, iar creierul pune în ordine ce am învățat. Ceasul intern merge bine când ne culcăm la aceeași oră. Lumina ecranelor seara îl păcălește că încă e zi, așa că le lăsăm deoparte înainte de culcare.', s: { obiecte: SOMN } },
  { c: 'B', q: { text: 'Câte ore de somn pe noapte îi trebuie unui copil de vârsta ta?', var: ['între nouă și douăsprezece', 'cinci sau șase', 'trei sau patru'], corect: 'între nouă și douăsprezece', bine: 'Bravo! Un somn lung și regulat te ajută să crești și să înveți.', rau: 'Copiii au nevoie de mai mult somn decât adulții: între nouă și douăsprezece ore pe noapte.' }, s: { obiecte: cu(OM, 'o5', { lumina: true }) } },

  // Ritmul anual la plante
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum ritmul anual. Frigul și căldura vin și pleacă de la o zi la alta, așa că pot păcăli. Lungimea zilei, însă, scade toamna și crește primăvara, an de an. Pentru multe plante și animale, ea este semnalul cel mai sigur.', s: { obiecte: SEMNAL } },
  { c: 'B', poza: 'arata', t: 'Arborii foioși, ca fagul, stejarul, teiul sau mărul, au un program anual. Primăvara mugurii se desfac și apar frunzele și florile. Vara se coc fructele. Toamna frunzele se îngălbenesc și cad, iar iarna arborele stă în repaus, cu mugurii gata pentru anul următor, apărați de solzi.', s: { obiecte: FOIOASE } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce își scutură copacii frunzele? N-ar fi mai bine să le păstreze?' },
  { c: 'B', poza: 'arata', t: 'Iarna, pământul e înghețat, iar rădăcinile iau greu apă. Frunzele late ar pierde multă apă, așa că arborele le scutură. Bradul, molidul și pinul au ace înguste, acoperite cu un strat de ceară, care pierd puțină apă. De aceea rămân verzi și iarna.', s: { obiecte: CONIFERE } },
  { c: 'B', poza: 'arata', t: 'Unele plante trăiesc un singur an: porumbul, grâul, floarea-soarelui. Toamna se usucă, iar peste iarnă rămân doar semințele lor, care încolțesc în primăvară. Altele, ca laleaua sau ghiocelul, iernează sub pământ, în bulbi, și răsar din nou primăvara.', s: { obiecte: ANUALE } },
  { c: 'B', q: { text: 'De ce își scutură arborii foioși frunzele toamna?', var: ['ca să nu piardă apă iarna', 'ca să le fie mai cald', 'pentru că se plictisesc'], corect: 'ca să nu piardă apă iarna', bine: 'Corect! Iarna rădăcinile iau greu apă din pământul înghețat, iar frunzele late ar pierde-o repede.', rau: 'Frunzele late pierd multă apă, iar iarna rădăcinile iau greu apă din pământul înghețat. De aceea arborii le scutură.' }, s: { obiecte: cu(FOIOASE, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum trece iarna o plantă anuală, ca porumbul?', var: ['prin semințe', 'cu frunzele verzi', 'pleacă în țările calde'], corect: 'prin semințe', bine: 'Bravo! Planta se usucă, dar semințele ei vor încolți în primăvara următoare.', rau: 'Planta anuală se usucă toamna. Viața ei continuă prin semințe, care încolțesc primăvara.' }, s: { obiecte: cu(ANUALE, 'b5', { lumina: true }) } },

  // Ritmul anual la animale
  { cap: 6, c: 'B', poza: 'arata', t: 'Unele păsări pleacă toamna spre țările calde și se întorc primăvara. Ele se numesc păsări călătoare, iar călătoria lor se numește migrație. Barza albă pleacă la sfârșitul verii spre Africa și revine în martie sau aprilie. Rândunica vine în aprilie și pleacă în septembrie, iar prigoria vine abia în mai.', s: { obiecte: MIGRATIE } },
  { c: 'B', poza: 'arata', t: 'Alte păsări vin la noi tocmai iarna, din ținuturile mai reci din nord. Ele sunt oaspeți de iarnă, ca gâsca cu gât roșu sau mătăsarul. Iar vrabia, pițigoiul și cioara rămân la noi tot anul.', s: { obiecte: PASARI } },
  { c: 'B', q: { text: 'Care dintre aceste păsări este pasăre călătoare?', var: ['rândunica', 'vrabia', 'pițigoiul'], corect: 'rândunica', bine: 'Corect! Rândunica pleacă toamna spre țările calde și se întoarce în aprilie.', rau: 'Vrabia și pițigoiul rămân la noi tot anul. Rândunica pleacă toamna: e pasăre călătoare.' }, s: { obiecte: cu(PASARI, 'q1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alte animale dorm iarna. Hibernarea este un somn adânc și lung, în care corpul se răcește, inima bate rar, iar animalul trăiește din grăsimea strânsă peste vară. Ariciul doarme cam din noiembrie până în martie. Popândăul se culcă încă de la sfârșitul verii, iar pârșul doarme cam șapte luni pe an.', s: { obiecte: HIBERNARE } },
  { c: 'B', poza: 'arata', t: 'Ursul nu hibernează adânc: are un somn de iarnă, din care se poate trezi. Ursoaica naște puii chiar în bârlog, în miezul iernii. Broaștele, șopârlele și șerpii sunt animale cu sânge rece: iarna amorțesc, ascunse în pământ sau în mâl.', s: { obiecte: URS } },
  { c: 'B', poza: 'arata', t: 'Animalele care rămân active se pregătesc altfel. Vulpea și veverița capătă o blană mai deasă, iar hermina devine albă iarna. Multe strâng un strat de grăsime sub piele. Veverița ascunde alune și ghinde, iar hârciogul își umple cămara din galerie.', s: { obiecte: IARNA } },
  { c: 'B', q: { text: 'Ce face veverița toamna?', var: ['strânge provizii', 'pleacă în Africa', 'hibernează până în mai'], corect: 'strânge provizii', bine: 'Bravo! Veverița nu hibernează: iarna își caută alunele și ghindele ascunse toamna.', rau: 'Veverița rămâne activă iarna. Toamna ascunde alune și ghinde, ca să aibă ce mânca.' }, s: { obiecte: cu(IARNA, 'i1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primăvara este anotimpul puilor. Broaștele își depun ouăle în bălți, păsările își fac cuiburi, iar căprioara naște în mai sau iunie. Puii cresc vara, când hrana este multă.', s: { obiecte: PUI } },
  { c: 'B', q: { text: 'Care este semnalul cel mai sigur că se apropie iarna?', var: ['zilele se scurtează', 'o zi mai rece', 'o ploaie de toamnă'], corect: 'zilele se scurtează', bine: 'Corect! O zi rece poate veni și primăvara, dar zilele se scurtează doar spre iarnă, în fiecare an.', rau: 'O zi rece sau o ploaie pot veni oricând. Scurtarea zilelor se repetă la fel în fiecare toamnă: e semnalul sigur.' }, s: { obiecte: cu(SEMNAL, 'x3', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: bufnița nu este oarbă ziua. Vede și la lumină, dar vânează noaptea, când ies șoarecii. Dacă o vezi ziua nemișcată pe o creangă, las-o în pace: se odihnește.', s: { obiecte: BUFNITA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toți arborii cu ace rămân verzi iarna. Zada, numită și larice, crește în munții noștri. Toamna acele ei se îngălbenesc și cad, iar primăvara cresc altele noi.', s: { obiecte: ZADA } },
  { c: 'B', q: { text: 'Care arbore cu ace își pierde acele toamna?', var: ['zada', 'bradul', 'molidul'], corect: 'zada', bine: 'Bravo! Zada își scutură acele toamna, ca foioasele.', rau: 'Bradul și molidul rămân verzi toată iarna. Zada, sau laricele, își pierde acele toamna.' }, s: { obiecte: ZADA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: berzele nu pleacă pentru că le e frig. Pleacă pentru că iarna, la noi, broaștele, șerpii și insectele cu care se hrănesc se ascund. Migrația este, de fapt, o călătorie după hrană.', s: { obiecte: BERZE } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum sortezi tu: ritm zilnic sau ritm anual? Bufnița vânează noaptea. Rândunica pleacă în septembrie. Laleaua se închide seara. Fagul își scutură frunzele.', s: { obiecte: SORT_LISTA } },
  { c: 'C', poza: 'gandeste', t: 'Bufnița și laleaua fac asta în fiecare zi: ritm zilnic. Rândunica și fagul, o dată pe an, toamna: ritm anual.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Întrebarea-cheie este: cât de des se repetă? Acum gândește-te la clasa care ține un calendar al naturii. Elevii notează când au văzut prima dată un lucru: primul ghiocel, prima barză, cireșii înfloriți, frunzele galbene.', s: { obiecte: SORT_COL } },
  { c: 'B', q: { text: 'Ce putem afla dacă ținem calendarul naturii mai mulți ani la rând?', var: ['dacă primăvara vine mai devreme', 'câți ani are barza', 'cât cântărește un ghiocel'], corect: 'dacă primăvara vine mai devreme', bine: 'Bravo! Comparând datele, vedem dacă florile și păsările apar mai devreme sau mai târziu decât în alți ani.', rau: 'Calendarul notează când apar florile și păsările. Comparând anii, aflăm dacă primăvara vine mai devreme sau mai târziu.' }, s: { obiecte: CAL } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ritmul: o activitate care se repetă la intervale egale.', 'Ritmul zilnic urmează ziua și noaptea; ritmul anual urmează anotimpurile.', 'Animalele sunt diurne, nocturne sau crepusculare.', 'Florile se deschid și se închid; frunzele unor plante dorm noaptea.', 'Toamna: frunzele cad, păsările călătoare pleacă, unele animale hibernează.', 'Semnalul cel mai sigur: lungimea zilei.', 'Copiii dorm între nouă și douăsprezece ore pe noapte.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['cotidian: de fiecare zi', 'diurn: activ ziua; nocturn: activ noaptea', 'crepuscular: activ în zori și la amurg', 'migrație: călătoria păsărilor după hrană', 'hibernare: somn adânc de iarnă', 'repaus: odihna plantelor iarna'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Ritmul este o activitate care se repetă la intervale egale. Ritmul zilnic (cotidian) se repetă o dată pe zi, ritmul anual (sezonier) o dată pe an.',
    'Ziua și noaptea vin din rotația Pământului; anotimpurile, din mișcarea lui în jurul Soarelui.',
    'Animalele sunt diurne (vrabia), nocturne (bufnița, liliacul, ariciul) sau crepusculare (căprioara, iepurele).',
    'Florile de păpădie și de lalea se închid seara; barba-împăratului se deschide seara; frunzele de trifoi și de fasole se strâng noaptea.',
    'Toamna, arborii foioși își scutură frunzele; coniferele rămân verzi (zada își pierde acele); plantele anuale iernează prin semințe.',
    'Păsările călătoare (barza, rândunica) pleacă toamna după hrană; ariciul, popândăul și pârșul hibernează; ursul are somn de iarnă.',
    'Semnalul cel mai sigur pentru ritmul anual este lungimea zilei. Copiii au nevoie de 9–12 ore de somn.',
  ],
  cuvinte: [
    { cuvant: 'ritm cotidian', sens: 'ritm zilnic, care se repetă în fiecare zi' },
    { cuvant: 'diurn / nocturn', sens: 'activ ziua / activ noaptea' },
    { cuvant: 'crepuscular', sens: 'activ în zori și la amurg' },
    { cuvant: 'migrație', sens: 'călătoria anuală a păsărilor spre locuri cu hrană' },
    { cuvant: 'hibernare', sens: 'somn adânc și lung, de iarnă' },
    { cuvant: 'repaus', sens: 'perioada de odihnă a plantelor, iarna' },
  ],
  intrebari: [
    { q: 'Ce diferență este între ritmul zilnic și ritmul anual?', r: 'Ritmul zilnic se repetă în fiecare zi, după zi și noapte; ritmul anual se repetă în fiecare an, după anotimpuri.' },
    { q: 'Dă câte un exemplu de animal diurn, nocturn și crepuscular.', r: 'Diurn: vrabia; nocturn: bufnița; crepuscular: căprioara.' },
    { q: 'Cum se pregătesc animalele pentru iarnă?', r: 'Unele migrează, altele hibernează, altele își fac blană deasă, strat de grăsime sau provizii.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ritmul zilnic se repetă în fiecare zi, după zi și noapte. Ritmul anual se repetă în fiecare an, după anotimpuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numesc animalele active ziua?', null, 'diurne', ['nocturne', 'crepusculare'], 'Diurn înseamnă de zi, nocturn înseamnă de noapte.'),
    e('Care floare se închide seara?', null, 'păpădia', ['barba-împăratului', 'luminița-nopții'], 'Păpădia e o floare de zi. Barba-împăratului și luminița-nopții se deschid seara.'),
    e('Ce animal hibernează iarna?', null, 'ariciul', ['veverița', 'vulpea'], 'Ariciul doarme adânc toată iarna. Veverița și vulpea rămân active.'),
    e('Ce înseamnă cuvântul cotidian?', null, 'de fiecare zi', ['de fiecare an', 'de noapte'], 'Ritmul cotidian este ritmul zilnic.'),
    // mediu
    e('Cum se numește un animal activ mai ales în zori și la amurg?', null, 'crepuscular', ['nocturn', 'diurn'], 'Căprioara și iepurele sunt animale crepusculare.'),
    e('Ce potrivește ceasul intern în fiecare dimineață?', null, 'lumina', ['zgomotul', 'ploaia'], 'Lumina dimineții potrivește ceasul intern, ca pe un ceas dat la oră.'),
    e('Care pasăre rămâne la noi și iarna?', null, 'pițigoiul', ['barza', 'rândunica'], 'Barza și rândunica sunt păsări călătoare. Pițigoiul rămâne tot anul.'),
    e('De ce rămâne bradul verde iarna?', null, 'acele lui pierd puțină apă', ['nu-i este frig', 'are frunze late'], 'Acele înguste, acoperite cu ceară, pierd puțină apă, așa că bradul nu le scutură.'),
    e('Cum petrece ursul iarna?', null, 'are un somn de iarnă', ['migrează spre sud', 'vânează toată iarna'], 'Ursul doarme în bârlog, dar nu atât de adânc ca ariciul: se poate trezi.'),
    // de gândire
    e('De ce pleacă berzele toamna din România?', null, 'nu mai găsesc hrană', ['le e frig la picioare', 'vor să se odihnească'], 'Iarna, broaștele și insectele se ascund, iar berzele n-ar mai avea ce mânca.'),
    e('Care arbore cu ace se îngălbenește toamna?', null, 'zada', ['molidul', 'bradul'], 'Zada, sau laricele, își pierde acele toamna și îi cresc altele primăvara.'),
    e('Un copil se culcă la ora 23 și se trezește la ora 7. Doarme destul?', 'Un copil se culcă la ora unsprezece seara și se trezește la ora șapte dimineața. Doarme destul?', 'nu, doar opt ore', ['da, zece ore', 'da, nouă ore'], 'Până la miezul nopții e o oră, apoi încă șapte: opt ore. Copiii au nevoie de cel puțin nouă.'),
    e('Care e semnalul cel mai sigur al apropierii iernii?', null, 'zilele se scurtează', ['o zi rece', 'o ploaie'], 'Frigul vine și pleacă, dar zilele se scurtează an de an, la fel, toamna.'),
  ];
}
