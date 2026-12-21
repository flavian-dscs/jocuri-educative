// Științe ale naturii, clasa a IV-a (varianta Integrală): Influența omului asupra mediului — protejarea mediului — toată
// lecția de la școală, spusă concis. Ce știm deja: mediul (aer, apă, sol, viețuitoare) și poluarea lui. Resursele naturale:
// care se refac (apa, pădurile, cu răbdare) și care se termină (cărbunele, petrolul, gazele); energia Soarelui, a vântului
// și a apei. Economisim apa (puțină apă dulce, drumul apei, obiceiuri). Economisim energia (becul LED, eticheta energetică,
// aparatele oprite, mersul pe jos și cu bicicleta) și hârtia (din lemn, ambele fețe). Colectarea selectivă: deșeu, materie
// primă, culorile containerelor (pot varia local), semnul pubelei tăiate, sortarea din bucătărie, cutia de pizza, SGR.
// Reducem – refolosim (reparăm) – reciclăm; compostul; hârtia se reciclează de câteva ori, sticla și metalul de nenumărate
// ori. Capcane (nu toată sticla merge la verde, ambalajele murdare, regulile locale). Aplicăm: auditul apei la școală
// (calcul), plantăm copaci, Ziua Pământului, planul meu. Varianta De bază: cl4-protejarea-mediului. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-protejarea-mediului-integral', baza: 'cl4-protejarea-mediului', titlu: 'Protejăm mediul: economisim resursele, colectăm selectiv deșeurile', icon: '♻️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-protejarea-mediului'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Resursele naturii', 'Economisim apa', 'Economisim energia și hârtia', 'Colectarea selectivă', 'Reducem, refolosim, reciclăm', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const sag = (k, x, y, c = '#fde68a', w = '➜') => ({ k, w, x, y, m: 30, c });
const svg = (s, vb) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`)}`;
// un container de colectare, colorat, cu materialele scrise pe el
const pubela = (fill, linii, scris = '#ffffff') => svg(
  `<rect x="4" y="6" width="92" height="14" rx="5" fill="${fill}" stroke="#1e293b" stroke-width="3"/>` +
  `<path d="M10 22 H90 L83 116 H17 Z" fill="${fill}" stroke="#1e293b" stroke-width="3"/>` +
  linii.map((t, i) => `<text x="50" y="${linii.length === 1 ? 72 : 60 + i * 24}" font-family="Arial" font-weight="700" font-size="${t.length > 8 ? 12 : 15}" text-anchor="middle" fill="${scris}">${t}</text>`).join(''),
  '0 0 100 120');
const cont = (k, fill, linii, nume, x, y = 110, scris, m = 84) => ({ k, img: pubela(fill, linii, scris), m, h: m * 1.2, l: nume, x, y });
// semnul de pe baterii și aparate: pubela cu roți, tăiată cu un X
const TAIATA = svg(
  '<rect x="2" y="2" width="96" height="116" rx="10" fill="#ffffff"/>' +
  '<rect x="26" y="22" width="48" height="8" rx="2" fill="#111827"/><path d="M30 32 H70 L66 92 H34 Z" fill="none" stroke="#111827" stroke-width="6"/>' +
  '<circle cx="38" cy="98" r="6" fill="#111827"/><circle cx="62" cy="98" r="6" fill="#111827"/>' +
  '<path d="M16 14 L84 106 M84 14 L16 106" stroke="#111827" stroke-width="7" stroke-linecap="round"/>',
  '0 0 100 120');
// eticheta energetică: benzile A–G, de la verde (consum mic) la roșu (consum mare)
const BENZI = ['#15803d', '#22c55e', '#a3e635', '#facc15', '#f59e0b', '#ea580c', '#dc2626'];
const ETICHETA = svg(
  '<rect x="0" y="0" width="200" height="232" rx="10" fill="#ffffff"/>' +
  BENZI.map((c, i) => `<path d="M10 ${10 + i * 31} H${70 + i * 16} L${84 + i * 16} ${24 + i * 31} L${70 + i * 16} ${38 + i * 31} H10 Z" fill="${c}"/><text x="22" y="${32 + i * 31}" font-family="Arial" font-weight="700" font-size="22" fill="#ffffff">${'ABCDEFG'[i]}</text>`).join(''),
  '0 0 200 232');

// ---------- tabla ----------
const MEDIUL = [
  ob('m1', '💨', 'aerul', 90, 110, 64), ob('m2', '💧', 'apa', 240, 110, 64), ob('m3', '🟫', 'solul', 390, 110, 64), ob('m4', '🦊', 'viețuitoarele', 530, 110, 64),
  et('m5', 'poluarea: fum, ape murdare, gunoaie aruncate', 312, 270, '#fecaca', 19),
];
const DOUA = [
  ob('d0', '🌍', '', 312, 80, 80),
  et('d1', '1. luăm din natură mai puțin: economisim resursele', 312, 200, '#bbf7d0', 18),
  et('d2', '2. lăsăm mai puține deșeuri și le sortăm corect', 312, 270, '#bfdbfe', 18),
];
const RESURSE = [
  ob('r1', '💧', 'apa', 90, 100, 60), ob('r2', '🌳', 'lemnul', 240, 100, 60), ob('r3', '⛏️', 'minereurile', 390, 100, 60), ob('r4', '🛢️', 'petrolul, gazele', 530, 100, 60),
  et('r5', 'resurse naturale: ce luăm din natură', 312, 220, '#fde68a', 20),
  et('r6', 'se refac: apa, pădurile (încet!)', 312, 280, '#bbf7d0', 18), et('r7', 'se termină: cărbunele, petrolul, gazele', 312, 340, '#fecaca', 18),
];
const VERZI = [ob('v1', '☀️', 'panouri solare', 112, 130, 80), ob('v2', '🌬️', 'turbine eoliene', 312, 130, 80), ob('v3', '💧', 'hidrocentrale', 512, 130, 80), et('v4', 'Soarele, vântul și apa nu se termină', 312, 300, '#bbf7d0', 20)];
const APA_DULCE = [ob('ad1', '🌊', 'oceane și mări: apă sărată', 170, 130, 110), ob('ad2', '🚰', 'apă dulce: foarte puțină', 454, 140, 70), et('ad3', 'cea mai mare parte a apei de pe Pământ e sărată', 312, 300, '#bfdbfe', 18)];
const DRUM = [
  ob('w1', '🏞️', 'râul', 60, 80, 50), sag('ws1', 125, 80, '#93c5fd'), et('w2', 'tratare', 200, 80, '#dbeafe', 16), sag('ws2', 270, 80, '#93c5fd'),
  ob('w3', '🏠', 'acasă', 340, 80, 50), sag('ws3', 405, 80, '#93c5fd'), et('w4', 'canalizare', 485, 80, '#e5e7eb', 16),
  sag('ws4', 485, 150, '#93c5fd', '⬇'),
  ob('w6', '🏞️', 'înapoi în râu', 200, 230, 50), sag('ws5', 312, 230, '#93c5fd', '⬅'), et('w5', 'stația de epurare', 470, 230, '#e5e7eb', 16),
  et('w7', 'pompe, țevi, curățare: toate cer energie', 312, 340, '#fde68a', 18),
];
const OBICEIURI = [
  et('o1', '🪥 închidem robinetul cât ne spălăm pe dinți', 312, 60, '#f8fafc', 18),
  et('o2', '🚿 duș scurt; oprim apa cât ne săpunim', 312, 125, '#f8fafc', 18),
  et('o3', '🍎 spălăm fructele într-un vas, nu sub jet', 312, 190, '#f8fafc', 18),
  et('o4', '🪴 apa rămasă de la legume udă florile', 312, 255, '#f8fafc', 18),
  et('o5', '🔧 un robinet care picură: îl spunem unui adult', 312, 320, '#f8fafc', 18),
];
const BECURI = [
  ob('b1', '💡', 'becul cu filament', 160, 110, 90), ob('b2', '💡', 'becul LED', 464, 110, 90),
  et('b3', 'mult curent, multă căldură', 160, 250, '#fecaca', 16), et('b4', 'aceeași lumină', 464, 230, '#bbf7d0', 16),
  et('b5', 'de câteva ori mai puțin curent', 464, 290, '#bbf7d0', 16),
];
const ENERGIE = [
  { k: 'en0', img: ETICHETA, m: 170, h: 197, x: 170, y: 200 },
  et('en1', 'A: consum mic', 450, 120, '#bbf7d0', 20), et('en2', 'G: consum mare', 450, 280, '#fecaca', 20),
  { k: 'en3', w: '⬆', x: 450, y: 200, m: 34, c: '#ffffff' },
];
const GESTURI = [
  ob('g1', '💡', 'stingem lumina', 90, 110, 60), ob('g2', '🔌', 'scoatem încărcătorul', 240, 110, 60), ob('g3', '🚲', 'pe jos, cu bicicleta', 390, 110, 60), ob('g4', '🚌', 'autobuzul, trenul', 530, 110, 60),
  et('g5', 'mai puțin curent, mai puțin fum, aer mai curat', 312, 280, '#bbf7d0', 18),
];
const HARTIE = [
  ob('h1', '🌳', 'lemn', 110, 100, 64), sag('hs1', 211, 100), ob('h2', '📄', 'hârtie', 312, 100, 64), sag('hs2', 413, 100), ob('h3', '🗒️', 'ambele fețe', 514, 100, 64),
  et('h4', 'scriem pe ambele fețe, folosim ciorne', 312, 250, '#bbf7d0', 19),
  et('h5', 'caietul nu se rupe; foaia nu se mototolește degeaba', 312, 315, '#f8fafc', 17),
];
const DRUMUL_DESEULUI = [
  ob('r1', '🗑️', 'deșeul sortat', 104, 130, 70), sag('rs1', 208, 130),
  ob('r2', '🏭', 'fabrica', 312, 130, 70), sag('rs2', 416, 130),
  ob('r3', '🎁', 'obiect nou', 520, 130, 70),
  et('r4', 'materie primă: din natură se ia mai puțin', 312, 300, '#bbf7d0', 18),
];
const G = cont('cg', '#facc15', ['PLASTIC', 'METAL'], 'galben', 66, 110, '#1e293b');
const A = cont('ca', '#2563eb', ['HÂRTIE', 'CARTON'], 'albastru', 189);
const V = cont('cv', '#16a34a', ['STICLĂ'], 'verde', 312);
const M = cont('cm', '#92400e', ['BIODEȘEURI'], 'maro', 435);
const N = cont('cn', '#374151', ['AMESTECATE'], 'negru, gri', 558);
const CINCI = [G, A, V, M, N];
const CONTAINERE = [...CINCI, et('c9', 'culorile pot varia de la o localitate la alta', 312, 300, '#fecaca', 18), et('c8', 'citim eticheta de pe container', 312, 360, '#f8fafc', 18)];
const SEMN = [
  { k: 's0', img: TAIATA, m: 100, h: 120, x: 130, y: 150 },
  et('s1', 'nu mă arunca la gunoi!', 140, 270, '#fecaca', 16),
  ob('s2', '🔋', '', 340, 90, 50), ob('s3', '📱', '', 420, 90, 50), ob('s4', '🧸', '', 500, 90, 50), ob('s5', '🖨️', '', 580, 90, 50),
  et('s6', 'cutii în magazine și școli', 450, 200, '#bbf7d0', 17),
  et('s7', 'centre de colectare', 450, 260, '#bbf7d0', 17),
];
// sortarea din bucătăria Ioanei: deșeurile pornesc de jos, apoi ajung sub containerul lor
const DESEURI = [ob('i1', '🧴', 'șampon', 70, 300, 50), ob('i2', '📰', 'ziar', 190, 300, 50), ob('i3', '🫙', 'borcan', 312, 300, 50), ob('i4', '🍌', 'coajă', 434, 300, 50), ob('i5', '🔋', 'baterie', 556, 300, 50)];
const SORTARE = [...CINCI, ...DESEURI];
const SORTAT = [
  ...CINCI,
  ...cu(cu(cu(cu(DESEURI, 'i1', { x: 66, y: 230 }), 'i2', { x: 189, y: 230 }), 'i3', { x: 312, y: 230 }), 'i4', { x: 435, y: 230 }),
  et('i6', '🔋 ➜ punctul de colectare pentru baterii', 312, 370, '#fecaca', 18),
].map((o) => (o.k === 'i5' ? { ...o, x: 558, y: 230, tai: true } : o));
const PIZZA = [ob('p1', '🍕', '', 200, 130, 100), et('p2', 'partea unsuroasă: la amestecate', 400, 230, '#e5e7eb', 17), et('p3', 'capacul curat: la albastru', 400, 290, '#bfdbfe', 17)];
const SGR = [ob('k1', '🥫', 'doza cu sigla SGR', 160, 130, 90), sag('ks', 312, 130), ob('k2', '🏪', 'înapoi la magazin', 464, 130, 90), et('k3', 'primești garanția: 50 de bani', 312, 300, '#bbf7d0', 20)];
const TREI = [
  et('t1', 'REDUCEM', 104, 70, '#bbf7d0', 22), sag('ts1', 208, 70), et('t2', 'REFOLOSIM', 312, 70, '#fde68a', 22), sag('ts2', 416, 70), et('t3', 'RECICLĂM', 520, 70, '#bfdbfe', 22),
  et('t4', 'nu luăm ce nu ne trebuie', 312, 170, '#bbf7d0', 17),
  et('t5', 'folosim din nou, dăm mai departe, reparăm', 312, 240, '#fde68a', 17),
  et('t6', 'reciclarea cere și ea transport, apă, energie', 312, 310, '#bfdbfe', 17),
];
const RECICLARE = [
  et('rc1', 'hârtia: fibrele se scurtează, se reciclează de câteva ori', 312, 80, '#fde68a', 17),
  et('rc2', 'sticla și metalul: de nenumărate ori', 312, 160, '#bbf7d0', 19),
  ob('rc3', '🍂', 'cojile și frunzele: compost', 312, 260, 70),
];
const STICLA = [
  { ...V, x: 312, y: 100 },
  ob('v1', '🫙', 'borcan', 100, 240, 54), ob('v2', '🍾', 'sticlă', 210, 240, 54),
  { ...ob('v3', '🪞', 'oglindă', 360, 240, 54), tai: true }, { ...ob('v4', '☕', 'cană', 460, 240, 54), tai: true }, { ...ob('v5', '🪟', 'geam', 560, 240, 54), tai: true },
  et('v6', 'DA', 155, 345, '#bbf7d0', 20), et('v7', 'NU: altă compoziție', 460, 345, '#fecaca', 18),
];
const MURDAR = [ob('mu1', '🥛', 'iaurt neterminat', 160, 120, 80), sag('mus', 312, 120, '#fecaca'), ob('mu2', '📄', 'hârtie pătată', 464, 120, 80), et('mu3', 'golim ambalajele înainte să le sortăm', 312, 290, '#bbf7d0', 18)];
const LOCAL = [
  et('l1', 'în unele locuri: plasticul și metalul, separat', 312, 90, '#f8fafc', 18),
  et('l2', 'în altele: toate reciclabilele într-un sac', 312, 160, '#f8fafc', 18),
  et('l3', 'nu ghicim: citim eticheta sau întrebăm', 312, 260, '#bbf7d0', 20),
];
const AUDIT = [ob('a1', '🏫', '400 de elevi', 160, 110, 90), ob('a2', '🚰', '2 litri pe zi fiecare', 464, 110, 90)];
const AUDIT2 = [...AUDIT, et('a3', 'o zi: 400 × 2 = 800 de litri', 312, 270, '#bbf7d0', 20), et('a4', 'o săptămână: 800 × 5 = 4 000 de litri', 312, 335, '#bbf7d0', 19)];
const COPACI = [ob('c1', '🌳', 'plantăm copaci', 112, 130, 80), ob('c2', '🧹', 'curățăm parcul', 312, 130, 80), ob('c3', '🌍', '22 aprilie: Ziua Pământului', 512, 130, 80), et('c4', 'copacii curăță aerul și opresc alunecarea solului', 312, 300, '#bbf7d0', 18)];
const PLAN = [
  et('pl0', '📝 Planul meu pentru mediu', 312, 50, '#bbf7d0', 22),
  et('pl1', '☐ închid robinetul cât mă spăl pe dinți', 312, 120, '#f8fafc', 18),
  et('pl2', '☐ sting lumina când ies din cameră', 312, 180, '#f8fafc', 18),
  et('pl3', '☐ scriu pe ambele fețe ale foii', 312, 240, '#f8fafc', 18),
  et('pl4', '☐ sortez deșeurile acasă', 312, 300, '#f8fafc', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre protejarea mediului: ce resurse ne dă natura, cum economisim apa, energia și hârtia și cum colectăm selectiv deșeurile.' },
  { c: 'C', poza: 'gandeste', t: 'Ce pot face eu pentru mediu? Nu am o fabrică!' },
  { c: 'B', poza: 'arata', t: 'Oricine poate proteja mediul, în două feluri: ia din natură mai puțin, adică economisește resursele, și lasă în urmă mai puține deșeuri, sortate corect.', s: { obiecte: DOUA } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Mediul înseamnă aerul, apa, solul și toate viețuitoarele din jur. Știm că oamenii îl pot polua: fumul fabricilor și al mașinilor murdărește aerul, apele murdare ajung în râuri, iar gunoaiele aruncate strică solul.', s: { obiecte: MEDIUL } },
  { c: 'B', q: { text: 'Ce poluează aerul?', var: ['fumul de la mașini și fabrici', 'apa de ploaie', 'florile din parc'], corect: 'fumul de la mașini și fabrici', bine: 'Corect! Fumul aduce în aer substanțe care ne fac rău nouă, plantelor și animalelor.', rau: 'Ploaia și florile nu poluează. Fumul de la mașini și fabrici murdărește aerul.' }, s: { obiecte: cu(MEDIUL, 'm1', { lumina: true }) } },

  // Resursele naturii
  { cap: 2, c: 'B', poza: 'arata', t: 'Tot ce luăm din natură ca să trăim se numește resursă naturală: apa, solul, lemnul pădurilor, minereurile din care facem metale, cărbunele, petrolul și gazele.', s: { obiecte: RESURSE } },
  { c: 'B', poza: 'arata', t: 'Unele resurse se refac. Apa se întoarce prin ploaie, iar pădurile cresc la loc dacă plantăm, dar un copac are nevoie de zeci de ani. Altele se termină: cărbunele, petrolul și gazele s-au format în milioane de ani și nu se refac cât trăim noi.', s: { obiecte: cu(RESURSE, ['r6', 'r7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din fericire, putem face curent și din lucruri care nu se termină: lumina Soarelui, cu panouri solare, vântul, cu turbine eoliene, și apa care curge, cu hidrocentrale.', s: { obiecte: VERZI } },
  { c: 'B', q: { text: 'Care resursă se termină și nu se mai reface?', var: ['petrolul', 'lumina Soarelui', 'vântul'], corect: 'petrolul', bine: 'Bravo! Petrolul s-a format în milioane de ani. Ce consumăm azi nu se mai reface.', rau: 'Soarele și vântul nu se termină. Petrolul, odată consumat, nu se mai reface.' }, s: { obiecte: cu(RESURSE, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să economisim o resursă?', var: ['o folosim cu măsură', 'nu o folosim deloc', 'o cumpărăm ieftin'], corect: 'o folosim cu măsură', bine: 'Corect! Economisim când nu risipim: folosim cât ne trebuie.', rau: 'A economisi nu înseamnă a nu folosi. Înseamnă a folosi cu măsură, fără risipă.' } },

  // Economisim apa
  { cap: 3, c: 'B', poza: 'arata', t: 'Pământul pare plin de apă, dar cea mai mare parte e apa sărată a mărilor și oceanelor. Apa dulce, pe care o putem bea, este foarte puțină. De aceea trebuie păstrată.', s: { obiecte: APA_DULCE } },
  { c: 'B', poza: 'arata', t: 'Urmărim drumul apei. E luată din râu, curățată în stația de tratare și pompată până acasă. Apa folosită pleacă prin canalizare la stația de epurare, care o curăță din nou înainte s-o întoarcă în râu. Pentru toate acestea e nevoie de energie.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Așa că fiecare litru economisit contează de două ori. Închidem robinetul cât ne spălăm pe dinți și ne săpunim. Spălăm fructele într-un vas, iar apa rămasă udă florile. Dacă un robinet picură, îi spunem unui adult.', s: { obiecte: OBICEIURI } },
  { c: 'B', q: { text: 'Te speli pe dinți. Cum economisești apa?', var: ['închid robinetul cât mă spăl', 'las apa să curgă', 'folosesc două pahare'], corect: 'închid robinetul cât mă spăl', bine: 'Bravo! Robinetul deschis degeaba risipește mulți litri de apă.', rau: 'Apa care curge degeaba se risipește. Închizi robinetul cât te speli și îl deschizi doar la clătit.' }, s: { obiecte: cu(OBICEIURI, 'o1', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce economisim apa, deși Pământul are atâta apă?', var: ['apa dulce e foarte puțină', 'apa e prea rece', 'apa nu e bună la nimic'], corect: 'apa dulce e foarte puțină', bine: 'Corect! Cea mai mare parte e apă sărată. Apa dulce, de băut, e puțină și trebuie păstrată.', rau: 'Cea mai mare parte a apei de pe Pământ este sărată. Apa dulce e puțină, de aceea o economisim.' }, s: { obiecte: APA_DULCE } },

  // Economisim energia și hârtia
  { cap: 4, c: 'B', poza: 'arata', t: 'O parte din curentul electric se face arzând cărbune și gaze, care poluează aerul. Becul vechi, cu filament, transformă cea mai mare parte din curent în căldură, nu în lumină. Becul LED dă aceeași lumină cu de câteva ori mai puțin curent.', s: { obiecte: BECURI } },
  { c: 'B', poza: 'arata', t: 'Pe aparatele electrice noi găsești eticheta energetică, cu litere de la A la G. Clasa A, verde, înseamnă consum mic, iar clasa G, roșie, consum mare.', s: { obiecte: ENERGIE } },
  { c: 'B', q: { text: 'Familia ta alege un frigider nou. Ce clasă energetică consumă cel mai puțin?', var: ['clasa A', 'clasa D', 'clasa G'], corect: 'clasa A', bine: 'Corect! Frigiderul merge zi și noapte, ani la rând, așa că un consum mic se simte mult.', rau: 'Pe eticheta energetică, clasa A, verde, are consumul cel mai mic, iar clasa G, roșie, pe cel mai mare.' }, s: { obiecte: cu(ENERGIE, 'en1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Gesturi mici: stingem lumina când ieșim din cameră, oprim aparatele pe care nu le folosim și scoatem încărcătorul din priză. Pe drumuri scurte mergem pe jos sau cu bicicleta, iar pe cele lungi cu autobuzul sau cu trenul. Așa e mai puțin fum, iar aerul e mai curat.', s: { obiecte: GESTURI } },
  { c: 'B', poza: 'arata', t: 'Hârtia se face din lemnul copacilor. Ca să tăiem mai puțini copaci, scriem pe ambele fețe ale foii, folosim foile scrise pe o față drept ciorne și nu rupem foi din caiet degeaba.', s: { obiecte: HARTIE } },
  { c: 'B', q: { text: 'Cum economisești hârtia?', var: ['scriu pe ambele fețe', 'rup foile greșite', 'folosesc doar foi noi'], corect: 'scriu pe ambele fețe', bine: 'Bravo! O foaie folosită pe ambele fețe înseamnă jumătate din hârtie.', rau: 'Foile rupte și cele noi înseamnă mai mulți copaci tăiați. Scriem pe ambele fețe.' }, s: { obiecte: cu(HARTIE, 'h4', { lumina: true }) } },

  // Colectarea selectivă
  { cap: 5, c: 'B', poza: 'arata', t: 'Ce aruncăm se numește deșeu. Colectarea selectivă înseamnă să strângem deșeurile separat, pe materiale. La fabrică, ele devin materie primă, adică materialul din care se fac obiecte noi. Așa se ia mai puțin din natură.', s: { obiecte: DRUMUL_DESEULUI } },
  { c: 'B', poza: 'arata', t: 'În România se folosesc de obicei aceste culori: galben pentru plastic și metal, albastru pentru hârtie și carton, verde pentru sticlă și maro pentru biodeșeuri, adică resturile de mâncare și de plante. Restul merge la deșeurile amestecate, în containerul negru sau gri. Culorile pot varia local, de aceea citim eticheta.', s: { obiecte: CONTAINERE } },
  { c: 'B', poza: 'arata', t: 'Pe baterii, telefoane, jucării cu baterii și alte aparate electrice vezi semnul pubelei tăiate cu un X. El spune: nu mă arunca la gunoi! Le duci la cutiile de colectare din magazine și școli sau la centrele de colectare.', s: { obiecte: SEMN } },
  { c: 'B', poza: 'arata', t: 'Acum sortezi tu. În bucătăria Ioanei s-au strâns cinci deșeuri: un flacon gol de șampon, un ziar vechi, un borcan de dulceață golit, o coajă de banană și o baterie consumată. Unde merge fiecare?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Flaconul la galben, ziarul la albastru, borcanul la verde și coaja la maro. Bateria e din metal, deci tot la galben!' },
  { c: 'B', poza: 'bucuros', t: 'Patru din cinci, foarte bine! Bateria e capcana: are în ea substanțe care pot polua, așa că nu merge la galben, ci la punctul de colectare pentru baterii.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Unde pui cutia de pizza pătată de grăsime?', var: ['la amestecate', 'la albastru', 'la verde'], corect: 'la amestecate', bine: 'Corect! Hârtia unsuroasă nu se mai poate recicla. Dacă un capac a rămas curat, el poate merge la albastru.', rau: 'Grăsimea strică hârtia pentru reciclare. Partea unsuroasă merge la amestecate; doar capacul curat, la albastru.' }, s: { obiecte: PIZZA } },
  { c: 'B', poza: 'arata', t: 'Sticlele și dozele de băuturi cu sigla SGR le duci înapoi la magazin și primești garanția, cincizeci de bani pe fiecare. Așa ambalajul ajunge sigur la reciclat.', s: { obiecte: SGR } },
  { c: 'B', q: { text: 'Ce înseamnă semnul pubelei tăiate cu un X de pe o jucărie cu baterii?', var: ['nu o arunci la gunoi', 'o pui la galben', 'e făcută din hârtie'], corect: 'nu o arunci la gunoi', bine: 'Bravo! O ducem la un punct de colectare pentru aparate electrice.', rau: 'Pubela tăiată înseamnă: nu se aruncă la gunoi, nici în containerele de pe stradă. Merge la colectare specială.' }, s: { obiecte: cu(SEMN, 's0', { lumina: true }) } },

  // Reducem, refolosim, reciclăm
  { cap: 6, c: 'B', poza: 'arata', t: 'Reciclarea e bună, dar cere și ea transport, apă și energie. De aceea ordinea este: întâi reducem, adică nu luăm ce nu ne trebuie, apoi refolosim, iar la urmă reciclăm.', s: { obiecte: TREI } },
  { c: 'C', poza: 'bucuros', t: 'Eu pot să reduc: iau apă la școală în bidonul meu, nu cumpăr în fiecare zi o sticlă nouă.' },
  { c: 'B', poza: 'arata', t: 'Excelent! Și refolosim: cartea citită o dai bibliotecii clasei, hainele mici le primește un copil mai mic, iar o jucărie stricată o reparați împreună, cu un adult. Un lucru reparat nu devine deșeu.', s: { obiecte: cu(TREI, 't5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La reciclare, hârtia are o limită: fibrele ei se scurtează, așa că se reciclează doar de câteva ori. Sticla și metalul se pot topi și refolosi de nenumărate ori. Iar cojile și frunzele, puse la compost, devin îngrășământ pentru grădină.', s: { obiecte: RECICLARE } },
  { c: 'B', q: { text: 'Care faptă înseamnă să reduci deșeurile?', var: ['cumperi doar ce-ți trebuie', 'duci doza la reciclat', 'faci un vas din borcan'], corect: 'cumperi doar ce-ți trebuie', bine: 'Bravo! Ce nu cumperi nu devine niciodată deșeu. Doza dusă la reciclat înseamnă reciclare, iar vasul din borcan, refolosire.', rau: 'A reduce înseamnă a folosi mai puțin de la început: cumperi doar ce-ți trebuie.' }, s: { obiecte: cu(TREI, 't1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce material se poate recicla doar de câteva ori?', var: ['hârtia', 'sticla', 'metalul'], corect: 'hârtia', bine: 'Corect! Fibrele hârtiei se scurtează la fiecare reciclare.', rau: 'Sticla și metalul se reciclează de nenumărate ori. Hârtia doar de câteva ori, pentru că fibrele ei se scurtează.' }, s: { obiecte: cu(RECICLARE, 'rc1', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce e din sticlă merge la verde. Borcanele și sticlele, da. Oglinzile, geamurile și cănile de ceramică, nu: au altă compoziție și strică sticla nouă la topire. Ele merg la amestecate, iar cioburile le strânge un adult.', s: { obiecte: STICLA } },
  { c: 'B', q: { text: 'O cană de ceramică s-a spart. Unde merg cioburile?', var: ['la amestecate', 'la verde', 'la albastru'], corect: 'la amestecate', bine: 'Corect! Ceramica nu se topește ca sticla. Cioburile le strânge un adult, ca să nu te tai.', rau: 'Ceramica nu e sticlă de borcan. Cioburile merg la amestecate, iar un adult le strânge cu grijă.' }, s: { obiecte: cu(STICLA, 'v4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ambalajele murdare. Un iaurt neterminat, pus la reciclat, murdărește hârtia și cartonul curat din jurul lui. Golim ambalajele și, dacă e nevoie, le clătim scurt, cu puțină apă.', s: { obiecte: MURDAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: regulile nu sunt peste tot la fel. În unele localități, plasticul și metalul au containere separate, iar în altele toate deșeurile reciclabile se strâng într-un singur sac. Nu ghicim: citim eticheta sau întrebăm un adult.', s: { obiecte: LOCAL } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum calculăm puterea unei echipe. O școală are patru sute de elevi. Dacă fiecare economisește doi litri de apă pe zi, închizând robinetul cât se săpunește, câți litri economisește toată școala într-o zi?', s: { obiecte: AUDIT } },
  { c: 'B', q: { text: '400 × 2 = ?', rostit: 'Patru sute ori doi. Câți litri economisește școala într-o zi?', var: [800, 600, 402], corect: 800, bine: 'Bravo! Patru sute ori doi fac opt sute de litri într-o singură zi.', rau: 'Înmulțim: patru sute de elevi ori doi litri fac opt sute de litri.' }, s: { obiecte: AUDIT } },
  { c: 'B', poza: 'bucuros', t: 'Iar într-o săptămână de școală, de cinci zile: opt sute ori cinci fac patru mii de litri. Un gest mic, făcut de mulți, devine o economie mare!', s: { obiecte: AUDIT2 } },
  { c: 'B', poza: 'arata', t: 'Putem face și mai mult, împreună: plantăm copaci, care curăță aerul și țin solul pe loc, și strângem gunoaiele din parc. Pe douăzeci și două aprilie se sărbătorește Ziua Pământului, o zi bună pentru astfel de acțiuni.', s: { obiecte: COPACI } },
  { c: 'B', poza: 'arata', t: 'Scrie-ți planul tău pe o foaie folosită pe o față și lipește-l pe frigider. După o lună, verificați împreună, acasă, ce a mers bine și alegeți un obicei nou.', s: { obiecte: PLAN } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Resursele naturale: apa, solul, lemnul, minereurile, cărbunele, petrolul, gazele.', 'Cărbunele, petrolul și gazele se termină; Soarele, vântul și apa, nu.', 'Economisim apa, curentul și hârtia: le folosim cu măsură.', 'Colectarea selectivă: strângem deșeurile separat, pe materiale.', 'Galben: plastic și metal. Albastru: hârtie. Verde: sticlă. Maro: biodeșeuri.', 'Pubela tăiată: bateriile și aparatele merg la colectare specială.', 'Întâi reducem, apoi refolosim, la urmă reciclăm.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['resursă naturală: ce luăm din natură ca să trăim', 'deșeu: ce aruncăm după folosire', 'colectare selectivă: deșeurile, strânse pe materiale', 'materie primă: materialul din care se fac obiecte noi', 'a recicla: a face obiecte noi din deșeuri', 'biodeșeuri: resturi de mâncare și de plante'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Protejăm mediul în două feluri: luăm din natură mai puțin (economisim resursele) și lăsăm mai puține deșeuri, sortate corect.',
    'Resursele naturale: apa, solul, lemnul, minereurile, cărbunele, petrolul, gazele. Cărbunele, petrolul și gazele se termină; Soarele, vântul și apa care curge nu se termină.',
    'Economisim apa (apa dulce e puțină), curentul electric (becuri LED, clasa A, aparate oprite) și hârtia (ambele fețe ale foii).',
    'Colectarea selectivă: galben – plastic și metal; albastru – hârtie și carton; verde – sticlă; maro – biodeșeuri; negru sau gri – amestecate. Citim eticheta: culorile pot varia.',
    'Bateriile și aparatele electrice (semnul pubelei tăiate) merg la puncte speciale de colectare.',
    'Ordinea: reducem, refolosim (reparăm), reciclăm. Hârtia se reciclează de câteva ori, sticla și metalul de nenumărate ori.',
  ],
  cuvinte: [
    { cuvant: 'resursă naturală', sens: 'ce luăm din natură ca să trăim (apă, lemn, petrol)' },
    { cuvant: 'deșeu', sens: 'ce aruncăm după ce am folosit un lucru' },
    { cuvant: 'colectare selectivă', sens: 'strângerea deșeurilor separat, pe materiale' },
    { cuvant: 'materie primă', sens: 'materialul din care se fac obiecte noi' },
    { cuvant: 'a recicla', sens: 'a face obiecte noi din materialele unor deșeuri' },
    { cuvant: 'biodeșeuri', sens: 'resturi de mâncare și de plante' },
  ],
  intrebari: [
    { q: 'Numește trei resurse naturale pe care le putem economisi acasă.', r: 'Apa, curentul electric (energia) și hârtia.' },
    { q: 'În ce container pui un borcan gol? Dar un ziar?', r: 'Borcanul la verde (sticlă), ziarul la albastru (hârtie și carton).' },
    { q: 'Care este ordinea corectă: reciclăm, reducem, refolosim?', r: 'Întâi reducem, apoi refolosim, la urmă reciclăm.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Galben: plastic și metal. Albastru: hârtie și carton. Verde: sticlă. Maro: biodeșeuri. Restul: la amestecate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('În ce container pui un ziar vechi?', null, 'albastru', ['galben', 'verde']),
    e('În ce container pui o sticlă de plastic goală?', null, 'galben', ['verde', 'maro']),
    e('Ieși din cameră. Cum economisești curentul?', null, 'sting lumina', ['las lumina aprinsă', 'aprind și veioza'], 'Lumina aprinsă într-o cameră goală consumă curent degeaba.'),
    e('Ce faci cu bateriile consumate?', null, 'le duc la colectare', ['le pun la galben', 'le arunc la coș'], 'Bateriile au semnul pubelei tăiate: merg la cutiile de colectare din magazine și școli.'),
    // mediu
    e('Ce înseamnă colectarea selectivă?', null, 'strângem separat materialele', ['ardem deșeurile', 'aruncăm totul la un loc'], 'Colectarea selectivă: fiecare material în containerul lui, ca să poată fi reciclat.'),
    e('Care resursă nu se termină?', null, 'lumina Soarelui', ['petrolul', 'cărbunele'], 'Cărbunele și petrolul s-au format în milioane de ani și se termină. Soarele luminează mereu.'),
    e('Ce clasă energetică are consumul cel mai mic?', null, 'clasa A', ['clasa D', 'clasa G'], 'Pe eticheta energetică, A verde înseamnă consum mic, iar G roșu, consum mare.'),
    e('Unde merg cojile de cartofi?', null, 'la biodeșeuri, maro', ['la galben', 'la verde'], 'Resturile de mâncare și de plante sunt biodeșeuri. Pot merge și la compost.'),
    e('Din ce se face hârtia?', null, 'din lemnul copacilor', ['din petrol', 'din nisip'], 'Hârtia se face din lemn; economisind-o, se taie mai puțini copaci.'),
    // de gândire
    e('400 de elevi economisesc câte 3 litri de apă pe zi. Câți litri economisesc într-o zi?', 'Patru sute de elevi economisesc câte trei litri de apă pe zi. Câți litri economisesc într-o zi?', '1 200', ['403', '700', '1 000'], 'Înmulțim: patru sute ori trei fac o mie două sute de litri.'),
    e('Unde merg cioburile unei oglinzi sparte?', null, 'la amestecate', ['la verde', 'la albastru'], 'Oglinzile, geamurile și ceramica au altă compoziție decât borcanele: merg la amestecate, strânse de un adult.'),
    e('Repari o jucărie stricată în loc s-o arunci. Ce faci?', null, 'refolosesc', ['reciclez', 'poluez'], 'Un lucru reparat se folosește din nou și nu devine deșeu.'),
    e('De ce e mai bine să reducem decât să reciclăm?', null, 'reciclarea cere și ea energie', ['reciclarea e interzisă', 'deșeurile dispar singure'], 'Ce nu cumpărăm nu devine deșeu. Reciclarea cere transport, apă și energie.'),
  ];
}
