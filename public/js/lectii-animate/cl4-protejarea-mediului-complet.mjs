// Științe ale naturii, clasa a IV-a (varianta Completă): Protejăm mediul, pe larg. Ce înseamnă să protejăm mediul (luăm
// mai puțin, lăsăm mai puține deșeuri); a economisi = a folosi cu măsură; drumul apei (tratare, canalizare, epurare);
// curentul: becul cu filament și becul LED, eticheta energetică de la A la G; hârtia (fibrele se scurtează: se reciclează
// de câteva ori; sticla și metalul de nenumărate ori); deșeu, colectare selectivă, materie primă; culorile containerelor
// în România (galben, albastru, verde, maro, negru sau gri; pot varia local); semnul pubelei tăiate; exersăm sortarea
// (bateria, cutia de pizza unsuroasă), reducem – refolosim – reciclăm (și reparăm); capcanele (nu toată sticla merge la
// verde, ambalajele murdare, regulile locale); aplicăm: auditul apei la școală (calcul), SGR, compostul, planul meu.
// Varianta De bază: cl4-protejarea-mediului. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-protejarea-mediului-complet', baza: 'cl4-protejarea-mediului', titlu: 'Protejăm mediul: economisim resursele, colectăm selectiv deșeurile', icon: '♻️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-protejarea-mediului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });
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

const DOUA = [
  ob('d0', '🌍', '', 312, 80, 80),
  et('d1', '1. luăm din natură mai puțin: economisim resursele', 312, 200, '#bbf7d0', 18),
  et('d2', '2. lăsăm mai puține deșeuri și le sortăm corect', 312, 270, '#bfdbfe', 18),
];
const DRUM = [
  ob('w1', '🏞️', 'râul', 60, 80, 50), sag('ws1', 125, 80, '#93c5fd'), et('w2', 'tratare', 200, 80, '#dbeafe', 16), sag('ws2', 270, 80, '#93c5fd'),
  ob('w3', '🏠', 'acasă', 340, 80, 50), sag('ws3', 405, 80, '#93c5fd'), et('w4', 'canalizare', 485, 80, '#e5e7eb', 16),
  sag('ws4', 485, 150, '#93c5fd', '⬇'),
  ob('w6', '🏞️', 'înapoi în râu', 200, 230, 50), sag('ws5', 312, 230, '#93c5fd', '⬅'), et('w5', 'stația de epurare', 470, 230, '#e5e7eb', 16),
  et('w7', 'pompe, țevi, curățare: toate cer energie', 312, 340, '#fde68a', 18),
];
const OBICEIURI = [
  et('o1', '🍎 spălăm fructele într-un vas, nu sub jet', 312, 80, '#f8fafc', 18),
  et('o2', '🪴 apa rămasă de la legume udă florile', 312, 150, '#f8fafc', 18),
  et('o3', '🚿 duș scurt; oprim apa cât ne săpunim', 312, 220, '#f8fafc', 18),
  et('o4', '🔧 un robinet care picură: îl spunem unui adult', 312, 290, '#f8fafc', 18),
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
const HARTIE = [
  ob('h1', '🌳', 'lemn', 70, 90, 56), sag('hs1', 140, 90), ob('h2', '📄', 'hârtie', 210, 90, 56), sag('hs2', 290, 90),
  ob('h3', '♻️', 'reciclare', 380, 90, 56), sag('hs3', 470, 90), ob('h4', '📄', 'altă hârtie', 545, 90, 56),
  et('h5', 'fibrele se scurtează: hârtia, de câteva ori', 312, 230, '#fde68a', 18),
  et('h6', 'sticla și metalul: de nenumărate ori', 312, 300, '#bbf7d0', 18),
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
const TREI = [
  et('t1', 'REDUCEM', 104, 70, '#bbf7d0', 22), sag('ts1', 208, 70), et('t2', 'REFOLOSIM', 312, 70, '#fde68a', 22), sag('ts2', 416, 70), et('t3', 'RECICLĂM', 520, 70, '#bfdbfe', 22),
  et('t4', 'nu luăm ce nu ne trebuie', 312, 170, '#bbf7d0', 17),
  et('t5', 'folosim din nou, dăm mai departe, reparăm', 312, 240, '#fde68a', 17),
  et('t6', 'reciclarea cere și ea transport, apă, energie', 312, 310, '#bfdbfe', 17),
];
const STICLA = [
  { ...V, x: 312, y: 100 },
  ob('v1', '🫙', 'borcan', 100, 240, 54), ob('v2', '🍾', 'sticlă', 210, 240, 54),
  { ...ob('v3', '🪞', 'oglindă', 360, 240, 54), tai: true }, { ...ob('v4', '☕', 'cană', 460, 240, 54), tai: true }, { ...ob('v5', '🪟', 'geam', 560, 240, 54), tai: true },
  et('v6', 'DA', 155, 345, '#bbf7d0', 20), et('v7', 'NU: altă compoziție', 460, 345, '#fecaca', 18),
];
const MURDAR = [
  ob('m1', '🥛', 'iaurt neterminat', 160, 120, 80), sag('ms', 312, 120, '#fecaca'), ob('m2', '📄', 'hârtie pătată', 464, 120, 80),
  et('m3', 'golim ambalajele înainte să le sortăm', 312, 290, '#bbf7d0', 18),
];
const LOCAL = [
  et('l1', 'în unele locuri: plasticul și metalul, separat', 312, 90, '#f8fafc', 18),
  et('l2', 'în altele: toate reciclabilele într-un sac', 312, 160, '#f8fafc', 18),
  et('l3', 'nu ghicim: citim eticheta sau întrebăm', 312, 260, '#bbf7d0', 20),
];
const AUDIT = [
  ob('u0', '🏫', 'școala: 400 de elevi', 312, 90, 80),
  et('u1', 'fiecare economisește 2 litri pe zi', 312, 220, '#f8fafc', 20),
];
const AUDIT2 = [...AUDIT, { k: 'cr', w: '400 × 2 = ?', x: 312, y: 320, m: 40, c: '#ffffff' }];
const AUDIT3 = [...AUDIT, { k: 'cr', w: '400 × 2 = 800 litri pe zi', x: 312, y: 300, m: 32, c: '#ffffff' }, { k: 'cr2', w: '800 × 5 = 4 000 litri pe săptămână', x: 312, y: 360, m: 28, c: '#fde68a' }];
const ACASA = [
  ob('k1', '🥤', 'SGR: la magazin', 160, 110, 80), et('k2', 'garanția: 50 de bani', 160, 240, '#e9d5ff', 17),
  ob('k3', '🍂', 'compost', 464, 110, 80), et('k4', 'coji, frunze: îngrășământ', 464, 240, '#bbf7d0', 17),
];
const PLAN = [
  et('n0', '🌍 Planul meu pentru mediu', 312, 55, '#bbf7d0', 22),
  et('n1', 'apa: oprim robinetul la periaj și la săpunit', 312, 130, '#f8fafc', 18),
  et('n2', 'curentul: sting lumina, scot încărcătorul', 312, 190, '#f8fafc', 18),
  et('n3', 'deșeurile: cutii de sortare în bucătărie', 312, 250, '#f8fafc', 18),
  et('n4', 'bateriile: o cutie, apoi la colectare', 312, 310, '#f8fafc', 18),
  et('n5', 'după o lună: ce a mers bine?', 312, 370, '#fde68a', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem un audit al mediului, adică o verificare atentă a obiceiurilor noastre: unde risipim apă, curent și hârtie și cum sortăm deșeurile. La final, îți faci un plan al tău.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă, de fapt, să protejăm mediul? Eu nu am o fabrică!' },
  { c: 'B', poza: 'arata', t: 'Mediul înseamnă aerul, apa, solul și toate viețuitoarele din jur. Oricine îl poate proteja, în două feluri: ia din natură mai puțin, adică economisește resursele, și lasă în urmă mai puține deșeuri, sortate corect.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce înseamnă să economisim apa?', var: ['o folosim cu măsură', 'nu o folosim deloc', 'o cumpărăm ieftin'], corect: 'o folosim cu măsură', bine: 'Bravo! Bem apă și ne spălăm cât e nevoie. Economisim când nu lăsăm apa să curgă degeaba.', rau: 'A economisi nu înseamnă a nu folosi. Înseamnă a folosi cu măsură, fără risipă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Urmărim drumul apei. Apa e luată din râu, curățată în stația de tratare și pompată până acasă. Apa folosită pleacă prin canalizare la stația de epurare, care o curăță din nou înainte s-o întoarcă în râu. Pentru toate acestea e nevoie de energie.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Așa că fiecare litru economisit contează de două ori: pentru apă și pentru energie. Spălăm fructele într-un vas, nu sub jet, iar apa rămasă udă florile. Oprim dușul cât ne săpunim.', s: { obiecte: OBICEIURI } },
  { c: 'B', poza: 'arata', t: 'O parte din curentul electric se face arzând cărbune și gaze. Becul vechi, cu filament, transformă cea mai mare parte din curent în căldură, nu în lumină: de aceea e fierbinte. Becul LED dă aceeași lumină cu de câteva ori mai puțin curent.', s: { obiecte: BECURI } },
  { c: 'B', poza: 'arata', t: 'Pe aparatele electrice noi găsești eticheta energetică. Are benzi colorate, cu litere de la A la G. Clasa A, verde, înseamnă consum mic, iar clasa G, roșie, consum mare.', s: { obiecte: ENERGIE } },
  { c: 'B', q: { text: 'Familia ta alege un frigider nou. Ce clasă energetică consumă cel mai puțin?', var: ['clasa A', 'clasa D', 'clasa G'], corect: 'clasa A', bine: 'Corect! Frigiderul merge zi și noapte, ani la rând, așa că un consum mic se simte mult.', rau: 'Pe eticheta energetică, clasa A, verde, are consumul cel mai mic, iar clasa G, roșie, pe cel mai mare.' }, s: { obiecte: cu(ENERGIE, 'en1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hârtia e făcută din fibre de lemn. La fiecare reciclare, fibrele se scurtează, așa că hârtia se poate recicla doar de câteva ori. Sticla și metalul, în schimb, se pot topi și refolosi de nenumărate ori.', s: { obiecte: HARTIE } },
  { c: 'B', poza: 'arata', t: 'Ce aruncăm se numește deșeu. Colectarea selectivă înseamnă să strângem deșeurile separat, pe materiale. La fabrică, ele devin materie primă, adică materialul din care se fac obiecte noi. Așa se ia mai puțin din natură.', s: { obiecte: DRUMUL_DESEULUI } },
  { c: 'B', poza: 'arata', t: 'În România se folosesc de obicei aceste culori: galben pentru plastic și metal, albastru pentru hârtie și carton, verde pentru sticlă și maro pentru biodeșeuri. Restul merge la deșeurile amestecate, în containerul negru sau gri. Culorile pot varia local, de aceea citim eticheta.', s: { obiecte: CONTAINERE } },
  { c: 'B', poza: 'arata', t: 'Pe baterii, telefoane, jucării cu baterii și alte aparate electrice vezi semnul pubelei tăiate cu un X. El spune: nu mă arunca la gunoi! Le duci la cutiile de colectare din magazine și școli sau la centrele de colectare. Acolo, metalele din ele se recuperează.', s: { obiecte: SEMN } },
  { c: 'B', q: { text: 'Ce înseamnă semnul pubelei tăiate cu un X de pe o jucărie cu baterii?', var: ['nu o arunci la gunoi', 'o pui la galben', 'e făcută din hârtie'], corect: 'nu o arunci la gunoi', bine: 'Bravo! Jucăria are piese electrice și baterii, așa că o ducem la un punct de colectare.', rau: 'Pubela tăiată înseamnă: nu se aruncă la gunoi, nici în containerele de pe stradă. Merge la colectare specială.' }, s: { obiecte: cu(SEMN, 's0', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortezi tu. În bucătăria Ioanei s-au strâns cinci deșeuri: un flacon gol de șampon, un ziar vechi, un borcan de dulceață golit, o coajă de banană și o baterie consumată. Unde merge fiecare?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Flaconul la galben, ziarul la albastru, borcanul la verde și coaja la maro. Bateria e din metal, deci tot la galben!' },
  { c: 'B', poza: 'bucuros', t: 'Patru din cinci, foarte bine! Bateria e capcana: are în ea substanțe care pot polua, așa că nu merge la galben. O punem într-o cutie separată, iar apoi o ducem la punctul de colectare pentru baterii.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: '🍕 Unde pui cutia de pizza pătată de grăsime?', rostit: 'Unde pui cutia de pizza pătată de grăsime?', var: ['la amestecate', 'la albastru', 'la verde'], corect: 'la amestecate', bine: 'Corect! Hârtia unsuroasă nu se mai poate recicla. Dacă un capac a rămas curat, el poate merge la albastru.', rau: 'Grăsimea strică hârtia pentru reciclare. Partea unsuroasă merge la amestecate; doar capacul curat, la albastru.' }, s: { obiecte: PIZZA } },
  { c: 'B', poza: 'arata', t: 'Reciclarea e bună, dar cere și ea transport, apă și energie. De aceea ordinea rămâne: întâi reducem, adică nu luăm ce nu ne trebuie, apoi refolosim, iar la urmă reciclăm.', s: { obiecte: TREI } },
  { c: 'C', poza: 'bucuros', t: 'Eu pot să reduc: iau apă la școală în bidonul meu, nu cumpăr în fiecare zi o sticlă nouă.' },
  { c: 'B', poza: 'arata', t: 'Excelent! Și refolosim: cartea citită o dai bibliotecii clasei, hainele mici le primește un copil mai mic, iar o jucărie stricată o reparați împreună, cu un adult. Un lucru reparat nu devine deșeu.', s: { obiecte: cu(TREI, 't5', { lumina: true }) } },
  { c: 'B', q: { text: 'Care faptă înseamnă să reduci deșeurile?', var: ['cumperi doar ce-ți trebuie', 'duci doza la reciclat', 'faci un vas din borcan'], corect: 'cumperi doar ce-ți trebuie', bine: 'Bravo! Ce nu cumperi nu devine niciodată deșeu. Doza dusă la reciclat înseamnă reciclare, iar vasul din borcan, refolosire.', rau: 'A reduce înseamnă a folosi mai puțin de la început: cumperi doar ce-ți trebuie. Celelalte sunt reciclare și refolosire.' }, s: { obiecte: cu(TREI, 't1', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce e din sticlă merge la verde. Borcanele și sticlele, da. Oglinzile, geamurile sparte și cănile de ceramică, nu: au altă compoziție și strică sticla nouă la topire. Ele merg la amestecate, iar cioburile le strânge un adult.', s: { obiecte: STICLA } },
  { c: 'B', q: { text: 'O cană de ceramică s-a spart. Unde merg cioburile?', var: ['la amestecate', 'la verde', 'la albastru'], corect: 'la amestecate', bine: 'Corect! Ceramica nu se topește ca sticla, așa că merge la amestecate. Cioburile le strânge un adult, ca să nu te tai.', rau: 'Ceramica nu e sticlă de borcan. Cioburile merg la amestecate, iar un adult le strânge cu grijă.' }, s: { obiecte: cu(STICLA, 'v4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ambalajele murdare. Un iaurt neterminat, pus la reciclat, murdărește hârtia și cartonul curat din jurul lui. Golim ambalajele și, dacă e nevoie, le clătim scurt, cu puțină apă.', s: { obiecte: MURDAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: regulile nu sunt peste tot la fel. În unele localități, plasticul și metalul au containere separate, iar în altele toate deșeurile reciclabile se strâng într-un singur sac. Nu ghicim: citim eticheta sau întrebăm un adult.', s: { obiecte: LOCAL } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum calculăm puterea unei echipe. O școală are patru sute de elevi. Dacă fiecare închide robinetul cât se săpunește și economisește doi litri de apă pe zi, câți litri economisește toată școala?', s: { obiecte: AUDIT2 } },
  { c: 'B', q: { text: '400 × 2 = ?', rostit: 'Patru sute ori doi. Câți litri economisește școala într-o zi?', var: [800, 600, 402], corect: 800, bine: 'Bravo! Patru sute ori doi fac opt sute de litri într-o singură zi.', rau: 'Înmulțim: patru sute de elevi ori doi litri fac opt sute de litri.' }, s: { obiecte: AUDIT2 } },
  { c: 'B', poza: 'bucuros', t: 'Și într-o săptămână de școală, de cinci zile: opt sute ori cinci fac patru mii de litri. Un gest mic, înmulțit cu patru sute de elevi, devine o economie mare!', s: { obiecte: AUDIT3 } },
  { c: 'B', poza: 'arata', t: 'Acasă, sticlele și dozele de băuturi cu sigla SGR le duci înapoi la magazin și primești garanția, cincizeci de bani pe fiecare. Cojile și frunzele merg la maro sau, dacă ai curte, la compost, unde devin îngrășământ.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Ai o doză goală cu sigla SGR. Ce faci cu ea?', var: ['o returnez la magazin', 'o pun la maro', 'o arunc în parc'], corect: 'o returnez la magazin', bine: 'Bravo! O returnezi și primești înapoi cincizeci de bani. Doza ajunge sigur la reciclat.', rau: 'Ambalajele cu sigla SGR se returnează la magazin. Primești garanția înapoi, iar ambalajul e reciclat.' }, s: { obiecte: cu(ACASA, 'k1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Fac și eu un audit acasă! Verific robinetele, încărcătoarele lăsate în priză și pregătim cutii pentru sortare.' },
  { c: 'B', poza: 'arata', t: 'Așa lucrează un cercetător al mediului! Scrie-ți planul pe o foaie folosită pe o față și lipește-l pe frigider. După o lună, verificați împreună ce a mers bine și alegeți un obicei nou.', s: { obiecte: PLAN } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat în auditul nostru.', s: { obiecte: [], card: { titlu: '⭐ Protejăm mediul', randuri: ['Economisim apa, curentul și hârtia: le folosim cu măsură.', 'Colectarea selectivă: strângem deșeurile separat, pe materiale.', 'Galben: plastic și metal. Albastru: hârtie. Verde: sticlă. Maro: biodeșeuri.', 'Pubela tăiată: bateriile și aparatele merg la colectare specială.', 'Întâi reducem, apoi refolosim, la urmă reciclăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Galben: plastic și metal. Albastru: hârtie și carton. Verde: sticlă. Maro: biodeșeuri. Restul: la amestecate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce container pui un ziar vechi?', null, 'albastru', ['galben', 'verde']),
    b('Ce faci cu bateriile consumate?', null, 'le duc la colectare', ['le pun la galben', 'le arunc la coș'], 'Bateriile au semnul pubelei tăiate: merg la cutiile de colectare din magazine și școli.'),
    b('Ieși din cameră. Cum economisești curentul?', null, 'sting lumina', ['las lumina aprinsă', 'aprind și veioza'], 'Lumina aprinsă într-o cameră goală consumă curent degeaba.'),
    // mediu
    e('Ce înseamnă colectarea selectivă?', null, 'strângem separat materialele', ['ardem deșeurile', 'aruncăm totul la un loc'], 'Colectarea selectivă: fiecare material în containerul lui, ca să poată fi reciclat.'),
    e('Ce clasă energetică are consumul cel mai mic?', null, 'clasa A', ['clasa D', 'clasa G'], 'Pe eticheta energetică, A verde înseamnă consum mic, iar G roșu, consum mare.'),
    e('Ce material se poate recicla doar de câteva ori?', null, 'hârtia', ['sticla', 'metalul'], 'Fibrele hârtiei se scurtează la fiecare reciclare. Sticla și metalul se pot recicla de nenumărate ori.'),
    // de gândire
    e('400 de elevi economisesc câte 3 litri de apă pe zi. Câți litri economisesc într-o zi?', 'Patru sute de elevi economisesc câte trei litri de apă pe zi. Câți litri economisesc într-o zi?', '1 200', ['403', '700', '1 000'], 'Înmulțim: patru sute ori trei fac o mie două sute de litri.'),
    e('Unde merg cioburile unei oglinzi sparte?', null, 'la amestecate', ['la verde', 'la albastru'], 'Oglinzile, geamurile și ceramica au altă compoziție decât borcanele: merg la amestecate, strânse de un adult.'),
  ];
}
