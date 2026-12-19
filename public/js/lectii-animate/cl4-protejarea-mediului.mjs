// Științe ale naturii, clasa a IV-a: Protejăm mediul – economisim apa (drumul ei până la robinet), curentul electric și
// hârtia (din lemn; ambele fețe, ciorne); colectarea selectivă, cu culorile folosite în România (galben: plastic și metal,
// albastru: hârtie și carton, verde: sticlă, maro: biodeșeuri; restul la deșeuri amestecate; culorile pot varia local,
// citim eticheta); ambalajele golite și turtite; bateriile și aparatele electrice la puncte speciale de colectare;
// ordinea reducem – refolosim – reciclăm; provocarea săptămânii. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-protejarea-mediului', titlu: 'Protejăm mediul: economisim resursele, colectăm selectiv deșeurile', icon: '♻️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-protejarea-mediului'] };
export const CAPITOLE = ['Pornim', 'Economisim resursele', 'Colectăm selectiv', 'Reducem, refolosim, reciclăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (s, vb) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`)}`;
// un container de colectare, colorat, cu materialele scrise pe el
const pubela = (fill, linii, scris = '#ffffff') => svg(
  `<rect x="4" y="6" width="92" height="14" rx="5" fill="${fill}" stroke="#1e293b" stroke-width="3"/>` +
  `<path d="M10 22 H90 L83 116 H17 Z" fill="${fill}" stroke="#1e293b" stroke-width="3"/>` +
  linii.map((t, i) => `<text x="50" y="${linii.length === 1 ? 72 : 60 + i * 24}" font-family="Arial" font-weight="700" font-size="${t.length > 8 ? 12 : 15}" text-anchor="middle" fill="${scris}">${t}</text>`).join(''),
  '0 0 100 120');
const cont = (k, fill, linii, nume, x, y = 140, scris) => ({ k, img: pubela(fill, linii, scris), m: 92, h: 110, l: nume, x, y });
// semnul de pe baterii și aparate: pubela cu roți, tăiată cu un X
const TAIATA = svg(
  '<rect x="2" y="2" width="96" height="116" rx="10" fill="#ffffff"/>' +
  '<rect x="26" y="22" width="48" height="8" rx="2" fill="#111827"/><path d="M30 32 H70 L66 92 H34 Z" fill="none" stroke="#111827" stroke-width="6"/>' +
  '<circle cx="38" cy="98" r="6" fill="#111827"/><circle cx="62" cy="98" r="6" fill="#111827"/>' +
  '<path d="M16 14 L84 106 M84 14 L16 106" stroke="#111827" stroke-width="7" stroke-linecap="round"/>',
  '0 0 100 120');

const ZONE = [
  ob('z1', '💧', 'apa', 90, 130, 76), ob('z2', '⚡', 'curentul', 240, 130, 76), ob('z3', '📄', 'hârtia', 390, 130, 76), ob('z4', '🗑️', 'deșeurile', 534, 130, 76),
  et('z5', 'luăm mai puțin din natură, aruncăm mai puțin', 312, 310, '#bbf7d0', 20),
];
const APA = [
  ob('a0', '🏞️', 'râu', 120, 70, 56), { k: 'as1', w: '➜', x: 205, y: 70, m: 30, c: '#93c5fd' }, et('a1', 'stația de tratare', 312, 70, '#dbeafe', 16), { k: 'as2', w: '➜', x: 420, y: 70, m: 30, c: '#93c5fd' }, ob('a2', '🚰', 'robinet', 500, 70, 56),
  et('a3', '🪥 închidem robinetul când ne spălăm pe dinți', 312, 190, '#f8fafc', 18),
  et('a4', '🚿 un duș scurt, nu cada plină', 312, 255, '#f8fafc', 18),
  et('a5', '🔧 robinetul picură? anunțăm un adult', 312, 320, '#f8fafc', 18),
];
const CURENT = [
  ob('e0', '⚡', '', 312, 70, 70),
  et('e1', '💡 stingem lumina în camera goală', 312, 170, '#f8fafc', 18),
  et('e2', '🔌 scoatem încărcătorul din priză', 312, 240, '#f8fafc', 18),
  et('e3', '🧊 închidem repede ușa frigiderului', 312, 310, '#f8fafc', 18),
];
const HARTIE = [
  ob('h0', '🌳', 'lemn', 200, 80, 66), { k: 'hs', w: '➜', x: 312, y: 80, m: 34, c: '#bbf7d0' }, ob('h1', '📄', 'hârtie', 424, 80, 66),
  et('h2', '📝 scriem pe ambele fețe ale foii', 312, 200, '#f8fafc', 18),
  et('h3', '✏️ foaia folosită pe o față devine ciornă', 312, 265, '#f8fafc', 18),
  et('h4', '📚 caietul neterminat îl folosim mai departe', 312, 330, '#f8fafc', 18),
];
const GALBEN = cont('cg', '#facc15', ['PLASTIC', 'METAL'], 'galben', 90, 140, '#1e293b');
const ALBASTRU = cont('ca', '#2563eb', ['HÂRTIE', 'CARTON'], 'albastru', 240);
const VERDE = cont('cv', '#16a34a', ['STICLĂ'], 'verde', 390);
const MARO = cont('cm', '#92400e', ['BIODEȘEURI'], 'maro', 534);
const PATRU = [GALBEN, ALBASTRU, VERDE, MARO, et('c9', 'pe stradă și în curțile blocurilor', 312, 320, '#f8fafc', 18)];
const CINCI = [
  { ...GALBEN, x: 66 }, { ...ALBASTRU, x: 189 }, { ...VERDE, x: 312 }, { ...MARO, x: 435 },
  cont('cn', '#374151', ['AMESTECATE'], 'negru, gri', 558),
  et('c9', 'culorile pot varia: citim eticheta containerului', 312, 320, '#fecaca', 18),
];
const AMBALAJE = [
  ob('g1', '🧴', 'golim', 110, 120, 80), ob('g2', '🥫', 'clătim scurt', 312, 120, 80), ob('g3', '📦', 'turtim', 514, 120, 80),
  et('g4', 'șervețelul folosit, hârtia unsuroasă: la amestecate', 312, 300, '#fde68a', 18),
];
const SPECIALE = [
  ob('s1', '🔋', 'baterii', 90, 100, 66), ob('s2', '📱', 'telefoane', 240, 100, 66), ob('s3', '💡', 'becuri', 390, 100, 66),
  { k: 's4', img: TAIATA, m: 80, h: 96, x: 534, y: 110 },
  et('s5', 'NU în containerele de pe stradă', 312, 240, '#fecaca', 20),
  et('s6', '➜ la punctele speciale de colectare', 312, 310, '#bbf7d0', 20),
];
const TREI = [
  et('r1', 'REDUCEM', 104, 80, '#bbf7d0', 22), { k: 'rs1', w: '➜', x: 208, y: 80, m: 34, c: '#fde68a' },
  et('r2', 'REFOLOSIM', 312, 80, '#fde68a', 22), { k: 'rs2', w: '➜', x: 416, y: 80, m: 34, c: '#fde68a' },
  et('r3', 'RECICLĂM', 520, 80, '#bfdbfe', 22),
  et('r4', 'folosim mai puțin', 104, 140, '#f8fafc', 15), et('r5', 'altă folosire', 312, 140, '#f8fafc', 15), et('r6', 'material nou', 520, 140, '#f8fafc', 15),
];
const EXEMPLE = [
  ...TREI,
  ob('x1', '🥪', '', 104, 230, 60), et('x4', 'cutie, nu folie', 104, 310, '#bbf7d0', 15),
  ob('x2', '🫙', '', 312, 230, 60), et('x5', 'suport de creioane', 312, 310, '#fde68a', 15),
  ob('x3', '🥫', '', 520, 230, 60), et('x6', 'doza devine doză', 520, 310, '#bfdbfe', 15),
];
const JURNAL = [
  et('j0', '🌍 Jurnalul meu verde, o săptămână', 312, 60, '#bbf7d0', 22),
  et('j1', 'Luni: am închis robinetul la periaj ✔', 312, 140, '#f8fafc', 18),
  et('j2', 'Marți: am scris ciorna pe o foaie folosită ✔', 312, 205, '#f8fafc', 18),
  et('j3', 'Miercuri: am dus bateriile la colectare ✔', 312, 270, '#f8fafc', 18),
  et('j4', 'Joi: ...', 312, 335, '#f8fafc', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi formăm echipa de protecție a mediului. Aflăm cum economisim apa, curentul și hârtia și cum sortăm deșeurile, ca să poată deveni lucruri noi.' },
  { c: 'C', poza: 'gandeste', t: 'Dar eu sunt doar un copil. Chiar pot să schimb ceva?', s: { obiecte: [ob('i1', '🧒', 'eu', 120, 150, 80), ob('i2', '🏫', 'colegii', 312, 150, 80), ob('i3', '🏠', 'familia', 504, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'Sigur că poți! Un gest mic, repetat în fiecare zi de tine, de colegi și de familie, devine un gest mare. Lucrăm în patru locuri: la apă, la curent, la hârtie și la deșeuri.', s: { obiecte: ZONE } },

  // Economisim resursele
  { cap: 1, c: 'B', poza: 'arata', t: 'Apa de la robinet are un drum lung: e luată din râuri sau din pământ, e curățată în stații de tratare și pompată prin țevi până la noi. De aceea închidem robinetul la periaj, alegem un duș scurt și anunțăm un adult când un robinet picură.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'O parte din curentul electric se face arzând cărbune sau gaze, care fac fum. Când economisim curent, se ard mai puțini combustibili. Stingem lumina în camera goală, scoatem încărcătorul din priză și nu ținem ușa frigiderului deschisă.', s: { obiecte: CURENT } },
  { c: 'B', poza: 'arata', t: 'Hârtia se face din lemn, adică din copaci, cu multă apă și energie. O folosim până la capăt: scriem pe ambele fețe, foile folosite pe o față devin ciorne, iar caietul neterminat îl folosim mai departe.', s: { obiecte: HARTIE } },
  { c: 'B', q: { text: 'Matei lasă încărcătorul în priză toată ziua, fără telefon. Ce risipește?', var: ['curent electric', 'apă', 'hârtie'], corect: 'curent electric', bine: 'Bravo! Un încărcător uitat în priză consumă puțin, dar tot timpul. Adunat în multe case, se strânge mult curent.', rau: 'Încărcătorul uitat în priză consumă curent electric, puțin, dar tot timpul. Îl scoatem când telefonul s-a încărcat.' }, s: { obiecte: cu(CURENT, 'e2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care obicei economisește apa?', var: ['dușul scurt', 'cada plină zilnic', 'apa curge la periaj'], corect: 'dușul scurt', bine: 'Corect! Un duș scurt folosește mult mai puțină apă decât o cadă plină.', rau: 'Cada plină și apa lăsată să curgă risipesc. Dușul scurt economisește apa.' }, s: { obiecte: cu(APA, 'a4', { lumina: true }) } },

  // Colectăm selectiv
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, deșeurile, adică tot ce aruncăm. Multe dintre ele sunt materiale bune, din care se pot face lucruri noi. Pentru asta, le colectăm selectiv: fiecare material în containerul lui.', s: { obiecte: [ob('d1', '🗑️', 'deșeuri sortate', 150, 150, 90), { k: 'ds', w: '➜', x: 312, y: 150, m: 40, c: '#bbf7d0' }, ob('d2', '♻️', 'lucruri noi', 474, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'În România, containerul galben primește plasticul și metalul: sticle de plastic, doze, conserve. Cel albastru primește hârtia și cartonul, cel verde sticla, iar cel maro biodeșeurile: coji de fructe și legume, frunze, iarbă.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Ce nu se poate recicla merge la deșeurile amestecate, de obicei într-un container negru sau gri. Atenție: în unele localități, culorile sau regulile sunt puțin altfel. De aceea citim mereu eticheta de pe container.', s: { obiecte: CINCI } },
  { c: 'B', q: { text: '🫙 În ce container pui un borcan gol de sticlă?', rostit: 'În ce container pui un borcan gol de sticlă?', var: ['verde', 'galben', 'albastru'], corect: 'verde', bine: 'Bravo! Borcanele și sticlele de sticlă merg la verde. Din ele se fac borcane noi.', rau: 'Sticla merge în containerul verde. Galbenul e pentru plastic și metal, albastrul pentru hârtie.' }, s: { obiecte: cu(CINCI, 'cv', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și ambalajele le arunc așa cum sunt, cu iaurt sau suc în ele?' },
  { c: 'B', poza: 'arata', t: 'Nu. Le golim și, dacă sunt murdare, le clătim scurt. Sticlele de plastic și cutiile de carton le turtim, ca să ocupe mai puțin loc. Șervețelele folosite și hârtia unsuroasă nu se mai pot recicla: merg la amestecate.', s: { obiecte: AMBALAJE } },
  { c: 'B', q: { text: '🥔 Unde pui cojile de cartof?', rostit: 'Unde pui cojile de cartof?', var: ['la maro', 'la albastru', 'la verde'], corect: 'la maro', bine: 'Corect! Cojile sunt biodeșeuri. Din ele se poate face compost, un îngrășământ pentru plante.', rau: 'Resturile de legume și fructe sunt biodeșeuri și merg în containerul maro.' }, s: { obiecte: CINCI } },
  { c: 'B', poza: 'arata', t: 'Bateriile, becurile, telefoanele și alte aparate electrice stricate nu merg în niciun container de pe stradă. Au în ele substanțe care pot polua solul și apa, dar și metale care se pot refolosi. Pe ele vezi acest semn: o pubelă tăiată cu un X.', s: { obiecte: SPECIALE } },
  { c: 'B', q: { text: '🔋 Unde duci bateriile consumate?', rostit: 'Unde duci bateriile consumate?', var: ['la un punct de colectare', 'în containerul galben', 'la coșul clasei'], corect: 'la un punct de colectare', bine: 'Bravo! Multe magazine și școli au cutii speciale pentru baterii. Acolo sunt strânse în siguranță.', rau: 'Bateriile nu merg nici la galben, nici la coș. Le ducem la un punct de colectare, de exemplu în cutia din magazin.' }, s: { obiecte: cu(SPECIALE, 's6', { lumina: true }) } },

  // Reducem, refolosim, reciclăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Sortarea e importantă, dar este ultimul pas. Ordinea bună are trei pași. Întâi reducem: folosim mai puțin și nu luăm ce nu ne trebuie. Apoi refolosim: dăm unui lucru altă folosire. Abia la urmă reciclăm.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Reducem când luăm sandvișul la școală într-o cutie, nu în folie nouă în fiecare zi. Refolosim când borcanul gol devine suport de creioane. Reciclăm când doza ajunge la fabrică și devine o doză nouă.', s: { obiecte: EXEMPLE } },
  { c: 'C', poza: 'bucuros', t: 'Deci cel mai bun deșeu este cel pe care nu-l facem deloc!' },
  { c: 'B', q: { text: 'Ce înseamnă să refolosești un borcan?', var: ['îl folosești din nou', 'îl arunci la verde', 'cumperi altul nou'], corect: 'îl folosești din nou', bine: 'Corect! Borcanul poate păstra creioane, nasturi sau semințe. Așa nu ajunge încă la deșeuri.', rau: 'A refolosi înseamnă a folosi din nou un lucru, de exemplu borcanul ca suport de creioane.' }, s: { obiecte: cu(EXEMPLE, ['x2', 'x5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Am o provocare pentru tine: un jurnal verde. Timp de o săptămână, scrie în fiecare seară un lucru pe care l-ai făcut pentru mediu. La final, citește-l familiei și invită-i în echipă!', s: { obiecte: JURNAL } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face echipa de protecție a mediului.', s: { obiecte: [], card: { titlu: '⭐ Protejăm mediul', randuri: ['Economisim apa, curentul și hârtia în fiecare zi.', 'Galben: plastic și metal. Albastru: hârtie și carton.', 'Verde: sticlă. Maro: biodeșeuri. Citim eticheta containerului.', 'Bateriile și aparatele stricate merg la puncte speciale.', 'Întâi reducem, apoi refolosim, la urmă reciclăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Galben: plastic și metal. Albastru: hârtie și carton. Verde: sticlă. Maro: biodeșeuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce container pui o doză goală de suc?', null, 'galben', ['albastru', 'verde']),
    e('Ce pui în containerul albastru?', null, 'cutia de carton', ['borcanul de sticlă', 'coaja de măr']),
    e('Cum economisești apa când te speli pe dinți?', null, 'închizi robinetul', ['lași apa să curgă', 'umpli cada'], 'Apa nu trebuie să curgă cât timp te periezi. O deschizi doar la clătit.'),
    e('Unde duci un telefon vechi, stricat?', null, 'la colectare specială', ['la containerul galben', 'la coșul de gunoi'], 'Aparatele electrice și bateriile au semnul pubelei tăiate: merg la puncte speciale de colectare.'),
    e('Care este primul pas, cel mai bun pentru mediu?', null, 'reducem', ['reciclăm', 'aruncăm'], 'Ordinea bună: întâi reducem, apoi refolosim, la urmă reciclăm.'),
    e('Ce faci cu o foaie scrisă doar pe o față?', null, 'o folosesc ca ciornă', ['o arunc imediat', 'o mototolesc'], 'Hârtia se face din lemn. O folosim pe ambele fețe, apoi o punem la albastru.'),
  ];
}
