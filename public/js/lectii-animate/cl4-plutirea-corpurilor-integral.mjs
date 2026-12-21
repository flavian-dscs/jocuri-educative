// Științe ale naturii, clasa a IV-a (varianta Integrală): Plutirea corpurilor în apă — toată lecția de la școală, spusă
// concis. Ce știm deja: corpurile ocupă loc (nivelul apei urcă în vasul gradat), materiale, stările apei. Plutește sau se
// scufundă: cele trei cazuri, Arhimede, predicție – experiment – concluzie (cinci corpuri). Apa împinge în sus: mingea
// afundată, apa dezlocuită, ideea lui Arhimede. Materialul contează: lemnul, fierul, ceara, pluta, uleiul, gheața.
// Forma contează: bila și bărcuța de plastilină, vaporul de fier, linia de plutire, întrecerea bărcuțelor. Lichidul
// contează: oul în apă dulce și în apă sărată, straturile, lacul Ursu. Capcane (ușor/greu, mărimea, oul vechi, colacul nu
// salvează). Aplicăm: submarinul, vezica înotătoare a peștilor, aisbergul, vesta de salvare, regulile de siguranță la apă
// și 112. Varianta De bază: cl4-plutirea-corpurilor. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-plutirea-corpurilor-integral', baza: 'cl4-plutirea-corpurilor', titlu: 'Plutirea corpurilor în apă', icon: '🛶', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-plutirea-corpurilor'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Plutește sau se scufundă?', 'Apa împinge în sus', 'Materialul contează', 'Forma contează', 'Lichidul contează', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (s, vb) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`)}`;
// un vas de sticlă cu apă; nivelul apei e la `top` din 140 (implicit 44), fundul la 133
const MARGINE = '<path d="M8 6 V128 Q8 136 16 136 H184 Q192 136 192 128 V6" fill="none" stroke="#f1f5f9" stroke-width="5"/>';
const vasImg = (apa, top = 44) => svg(`<rect x="11" y="${top}" width="178" height="${133 - top}" rx="6" fill="${apa}" opacity=".8"/><path d="M11 ${top} H189" stroke="#e0f2fe" stroke-width="3"/>${MARGINE}`, '0 0 200 140');
const APA_DULCE = vasImg('#60a5fa');
const APA_SARATA = vasImg('#a5b4fc');
const STRATURI = svg('<rect x="11" y="44" width="178" height="45" fill="#60a5fa" opacity=".8"/><rect x="11" y="89" width="178" height="44" rx="6" fill="#a5b4fc" opacity=".9"/><path d="M11 44 H189" stroke="#e0f2fe" stroke-width="3"/>' + MARGINE, '0 0 200 140');
// vasul centrat în (x, y), lat de w; sus = un corp care plutește, jos = unul scufundat, mijloc = în interiorul apei
const vas = (k, x, y, w = 220, img = APA_DULCE) => ({ k, img, m: w, h: Math.round(w * 0.7), x, y });
const sus = (y, w = 220) => Math.round(y - w * 0.35 + (44 * w) / 200 - 3);
const jos = (y, w = 220, m = 44) => Math.round(y - w * 0.35 + (133 * w) / 200 - m / 2 - 6);
const mijloc = (y, w = 220) => Math.round((sus(y, w) + jos(y, w)) / 2 + 6);
const BILA = svg('<circle cx="50" cy="50" r="44" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>', '0 0 100 100');
const BARCUTA = svg('<path d="M4 20 H96 Q90 58 50 60 Q10 58 4 20 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>', '0 0 100 64');
// o barcă văzută din lateral, cu linia de plutire; `adanc` = cât intră în apă
const barca = (adanc, cuSaci) => svg(
  `<path d="M30 ${80 - 40 + adanc} H170 L150 ${80 + adanc} H50 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>` +
  (cuSaci ? [60, 90, 120].map((x) => `<rect x="${x}" y="${80 - 40 + adanc - 22}" width="24" height="22" rx="4" fill="#b45309" stroke="#1e293b" stroke-width="2"/>`).join('') : '') +
  `<rect x="0" y="80" width="200" height="60" fill="#3b82f6" opacity=".7"/>` +
  `<path d="M30 80 H170" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 5"/>`,
  '0 0 200 140');
const SUBMARIN = svg('<ellipse cx="100" cy="50" rx="90" ry="26" fill="#94a3b8" stroke="#1e293b" stroke-width="4"/><rect x="80" y="10" width="34" height="22" rx="5" fill="#94a3b8" stroke="#1e293b" stroke-width="4"/><circle cx="60" cy="50" r="7" fill="#e0f2fe"/><circle cx="100" cy="50" r="7" fill="#e0f2fe"/><circle cx="140" cy="50" r="7" fill="#e0f2fe"/>', '0 0 200 80');

const ARHIMEDE = [
  ob('ar1', '📜', 'cartea despre plutire', 160, 130, 90), ob('ar2', '🚢', 'de ce plutește?', 464, 130, 90),
  et('ar3', 'Arhimede, învățat grec, acum peste 2 000 de ani', 312, 310, '#fde68a', 18),
];
const TREI = [
  vas('v1', 110, 140, 170), ob('t1', '🍃', '', 110, sus(140, 170), 40),
  vas('v2', 312, 140, 170), ob('t2', '🐟', '', 312, mijloc(140, 170), 40),
  vas('v3', 514, 140, 170), ob('t3', '🪨', '', 514, jos(140, 170, 40), 40),
  et('t4', 'la suprafață', 110, 255, '#bbf7d0', 15), et('t5', 'în interiorul apei', 312, 255, '#bfdbfe', 15), et('t6', 'la fund', 514, 255, '#fecaca', 15),
  et('t7', 'plutește', 110, 305, '#bbf7d0', 17), et('t8', 'plutește', 312, 305, '#bfdbfe', 17), et('t9', 'se scufundă', 514, 305, '#fecaca', 17),
];
const MINGE = [
  vas('v1', 190, 190, 280), ob('mg', '🏐', '', 190, sus(190, 280) + 22, 60), ob('mn', '✋', '', 190, sus(190, 280) - 40, 50),
  { k: 'ma1', w: '⬆', x: 130, y: 250, m: 34, c: '#fde68a' }, { k: 'ma2', w: '⬆', x: 250, y: 250, m: 34, c: '#fde68a' },
  et('mt1', 'apa împinge în sus', 470, 110, '#fde68a', 18),
  et('mt2', 'afunzi mai mult:', 470, 190, '#f8fafc', 17), et('mt3', 'împinge mai tare', 470, 240, '#f8fafc', 17),
];
const DEZLOC = [
  { k: 'v1', img: vasImg('#60a5fa', 70), m: 200, h: 140, x: 150, y: 150 },
  { k: 'v2', img: vasImg('#60a5fa', 50), m: 200, h: 140, x: 470, y: 150 }, ob('dz', '🪨', '', 470, 196, 40),
  et('d1', 'fără piatră', 150, 250, '#f8fafc', 17), et('d2', 'cu piatra: apa urcă', 470, 250, '#f8fafc', 17),
  et('d3', 'apa dezlocuită împinge corpul în sus', 312, 330, '#fde68a', 18),
];
const COMPARA = [
  ob('c1', '🟫', 'lemn', 90, 90, 60), et('c2', 'mai ușor decât', 270, 90, '#bbf7d0', 16), ob('c3', '🟦', 'apă', 430, 90, 60), et('c4', 'plutește', 550, 90, '#bbf7d0', 17),
  ob('c5', '⬛', 'fier', 90, 240, 60), et('c6', 'de 8 ori mai greu decât', 270, 240, '#fecaca', 16), ob('c7', '🟦', 'apă', 430, 240, 60), et('c8', 'se scufundă', 550, 240, '#fecaca', 17),
  et('c9', 'cuburi la fel de mari', 312, 360, '#f8fafc', 18),
];
const CEARA = [vas('v1', 200, 170, 260), ob('ce', '🕯️', '', 200, sus(170, 260) + 10, 56), et('ce1', 'ceara: puțin mai ușoară decât apa', 312, 330, '#fde68a', 18)];
const PLASTILINA = [
  vas('v1', 160, 140), { k: 'pb', img: BILA, m: 44, h: 44, x: 160, y: jos(140) },
  vas('v2', 464, 140), { k: 'pk', img: BARCUTA, m: 110, h: 70, x: 464, y: sus(140) - 6 },
  et('pl1', 'puțină apă dezlocuită', 160, 270, '#fecaca', 16), et('pl2', 'multă apă dezlocuită', 464, 270, '#bbf7d0', 16),
  et('pl3', 'aceeași plastilină, altă formă', 312, 350, '#fde68a', 18),
];
const LINIA = [
  { k: 'bc1', img: barca(14, false), m: 230, h: 161, x: 160, y: 150 }, { k: 'bc2', img: barca(32, true), m: 230, h: 161, x: 464, y: 150 },
  et('lb1', 'goală', 160, 270, '#f8fafc', 17), et('lb2', 'încărcată: intră mai adânc', 464, 270, '#f8fafc', 17),
  et('lb3', '- - - linia de plutire', 312, 350, '#fecaca', 18),
];
const SARE = [
  vas('v1', 110, 140, 170), ob('s1', '🥚', '', 110, jos(140, 170, 40), 40),
  vas('v2', 312, 140, 170, APA_SARATA), ob('s2', '🥚', '', 312, sus(140, 170), 40),
  vas('v3', 514, 140, 170, STRATURI), ob('s3', '🥚', '', 514, mijloc(140, 170), 40),
  et('s4', 'apă dulce', 110, 255, '#bfdbfe', 15), et('s5', 'apă foarte sărată', 312, 255, '#c7d2fe', 15), et('s6', 'dulce peste sărată', 514, 255, '#c7d2fe', 15),
  et('s7', 'apa sărată împinge mai tare în sus', 312, 340, '#fde68a', 18),
];
// exersăm: tabelul cu predicțiile copilului
const CORPURI = ['cartoful', 'mingea de ping-pong', 'radiera', 'cubul de gheață', 'lingura de metal'];
const PRED = ['plutește', 'plutește', 'se scufundă', 'se scufundă', 'se scufundă'];
const REZ = ['se scufundă', 'plutește', 'se scufundă', 'plutește', 'se scufundă'];
const tabel = (pas) => [
  et('th0', 'Corpul', 140, 55, '#bfdbfe', 17), et('th1', 'Predicția ta', 345, 55, '#bfdbfe', 17), et('th2', 'Rezultatul', 515, 55, '#bfdbfe', 17),
  ...CORPURI.flatMap((c, i) => [
    et(`tc${i}`, c, 140, 115 + i * 58, '#f8fafc', 17),
    et(`tp${i}`, pas >= 1 ? PRED[i] : '?', 345, 115 + i * 58, '#fef9c3', 17),
    ...(pas >= 2 ? [{ ...et(`tr${i}`, REZ[i], 515, 115 + i * 58, REZ[i] === PRED[i] ? '#bbf7d0' : '#fecaca', 17), lumina: REZ[i] !== PRED[i] }] : []),
  ]),
];
const GHEATA = [vas('v1', 200, 170, 260), ob('gh', '🧊', '', 200, sus(170, 260), 50), et('gh1', 'apa înghețată ocupă mai mult loc', 312, 320, '#bfdbfe', 18), et('gh2', 'gheața e mai ușoară decât apa', 312, 375, '#bbf7d0', 18)];
const CORECT = [
  vas('v1', 160, 130), { k: 'pb', img: BILA, m: 44, h: 44, x: 160, y: jos(130) },
  vas('v2', 464, 130), { k: 'pk', img: BARCUTA, m: 110, h: 70, x: 464, y: sus(130) - 6 },
  et('k1', 'schimbăm un singur lucru: forma', 312, 260, '#fde68a', 18),
  et('k2', 'aceeași plastilină, aceeași apă, vase la fel', 312, 315, '#f8fafc', 17),
  et('k3', 'repetăm experimentul de câteva ori', 312, 370, '#f8fafc', 17),
];
const USOR_GREU = [
  vas('v1', 312, 150, 360), ob('u1', '🪵', '', 230, sus(150, 360) - 4, 80), ob('u2', '🪨', '', 420, jos(150, 360, 22), 22),
  et('u3', 'nu comparăm corpurile între ele', 312, 315, '#fecaca', 18),
  et('u4', 'comparăm corpul cu apa din locul lui', 312, 370, '#bbf7d0', 18),
];
const TAIATE = [
  vas('v1', 160, 140), ob('ta1', '🥔', '', 130, jos(140, 220, 36), 36), ob('ta2', '🥔', '', 190, jos(140, 220, 36), 36),
  vas('v2', 464, 140), ob('ta3', '🍎', '', 424, sus(140), 34), ob('ta4', '🍎', '', 464, sus(140), 34), ob('ta5', '🍎', '', 504, sus(140), 34),
  et('ta6', 'jumătăți de cartof', 160, 270, '#fecaca', 16), et('ta7', 'felii de măr', 464, 270, '#bbf7d0', 16),
  et('ta8', 'tăiat mic sau mare: același material', 312, 350, '#fde68a', 18),
];
const OUA = [
  vas('v1', 160, 140), ob('o1', '🥚', '', 160, jos(140), 44),
  vas('v2', 464, 140), ob('o2', '🥚', '', 464, sus(140), 44),
  et('o3', 'proaspăt: puțin aer', 160, 270, '#bbf7d0', 16), et('o4', 'vechi: mult aer înăuntru', 464, 270, '#fecaca', 16),
  et('o5', 'ambele în apă de la robinet', 312, 350, '#f8fafc', 18),
];
const COLAC = [
  { ...et('cl1', 'colacul gonflabil, aripioarele', 312, 70, '#fecaca', 19), tai: true },
  et('cl2', 'se pot dezumfla sau pot aluneca', 312, 135, '#f8fafc', 17),
  et('cl3', '🦺 vesta de salvare pe măsura ta, închisă', 312, 230, '#bbf7d0', 19),
  et('cl4', '👀 și un adult care te privește tot timpul', 312, 300, '#bbf7d0', 19),
];
const BARCUTE = [
  { k: 'w1', img: BARCUTA, m: 70, h: 64, x: 160, y: 110 }, { k: 'w2', img: BARCUTA, m: 150, h: 46, x: 464, y: 110 },
  et('w3', 'îngustă și adâncă', 160, 190, '#f8fafc', 17), et('w4', 'lată, cu fundul mare', 464, 190, '#f8fafc', 17),
  et('w5', '14 monede', 160, 260, '#fef9c3', 22), et('w6', '31 de monede', 464, 260, '#fef9c3', 22),
  et('w7', 'aceeași foaie de aluminiu', 312, 345, '#fde68a', 18),
];
const SUB = [
  vas('v1', 170, 180, 280), { k: 'sb', img: SUBMARIN, m: 110, h: 44, x: 170, y: mijloc(180, 280) },
  { k: 'sb0', w: '↕', x: 255, y: mijloc(180, 280), m: 40, c: '#fde68a' },
  et('sb1', 'rezervoare cu apă: coboară', 470, 130, '#bfdbfe', 15),
  et('sb2', 'apa scoasă cu aer: urcă', 470, 200, '#bbf7d0', 15),
];
const VESTA = [
  vas('v1', 160, 160), ob('ve1', '🦺', '', 160, sus(160) - 2, 54),
  et('ve2', 'spumă ușoară sau aer', 440, 90, '#fde68a', 18),
  et('ve3', 'mult loc, greutate mică', 440, 160, '#fde68a', 18),
  et('ve4', 'apa te împinge mai tare în sus', 440, 230, '#bbf7d0', 17),
];
const REGULI = [
  et('r1', '👀 la apă, doar cu un adult care te privește', 312, 60, '#bbf7d0', 18),
  et('r2', '🚫 nu te joci pe maluri alunecoase, lângă apă adâncă', 312, 125, '#fecaca', 17),
  et('r3', '🚫 nu sari în apă necunoscută; nu mergi pe gheața lacului', 312, 190, '#fecaca', 17),
  et('r4', '🦺 în barcă, mereu cu vesta de salvare', 312, 255, '#bbf7d0', 18),
  et('r5', '📞 cineva e în pericol? strigi un adult, suni la 112', 312, 330, '#fde68a', 18),
];


// ---------- tablele noi ale variantei Integrale ----------
const NIVEL = [
  { k: 'n1', img: vasImg('#60a5fa', 70), m: 200, h: 140, x: 150, y: 140 },
  { k: 'n2', img: vasImg('#60a5fa', 50), m: 200, h: 140, x: 470, y: 140 }, ob('nz', '🪨', '', 470, 186, 40),
  et('n3', 'orice corp ocupă un loc', 312, 260, '#fde68a', 20), et('n4', 'pus în apă, ridică nivelul apei', 312, 320, '#f8fafc', 19),
];
const PASII_CERC = [
  ob('pc1', '🤔', 'predicția', 112, 120, 70), ob('pc2', '🧪', 'experimentul', 312, 120, 70), ob('pc3', '✅', 'concluzia', 512, 120, 70),
  et('pc4', 'lucrăm cu un adult; ștergem apa vărsată', 312, 290, '#bbf7d0', 19),
];
const PLUTESC = [
  ob('pl1', '🍾', 'dopul de plută', 90, 110, 60), ob('pl2', '🪵', 'lemnul uscat', 240, 110, 60), ob('pl3', '🫒', 'uleiul: deasupra apei', 390, 110, 60), ob('pl4', '🧊', 'gheața', 530, 110, 60),
  et('pl5', 'mai ușoare decât apa din locul lor', 312, 260, '#bbf7d0', 20),
  et('pl6', '🔩 fierul, piatra, sticla: se scufundă', 312, 330, '#fecaca', 18),
];
const AISBERG = [vas('v1', 200, 170, 260), ob('ai', '🧊', '', 200, sus(170, 260) + 16, 70), et('ai1', 'aisbergul: munte de gheață plutitor', 440, 100, '#bfdbfe', 16), et('ai2', 'cea mai mare parte stă sub apă', 440, 170, '#fde68a', 16), et('ai3', 'vedem doar vârful', 440, 240, '#f8fafc', 16)];
const PESTE = [vas('v1', 200, 170, 260), ob('pe', '🐟', '', 200, mijloc(170, 260), 60), et('pe1', 'vezica înotătoare: o pungă cu aer', 440, 100, '#bfdbfe', 16), et('pe2', 'mai mult aer: urcă', 440, 170, '#bbf7d0', 16), et('pe3', 'mai puțin aer: coboară', 440, 240, '#fecaca', 16)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre plutirea corpurilor în apă: când un corp plutește, de ce apa îl împinge în sus și cum contează materialul, forma și lichidul.' },
  { c: 'C', poza: 'gandeste', t: 'De ce un vapor de fier, mare cât un bloc, plutește, iar un șurub mic se scufundă?', s: { obiecte: [ob('i1', '🚢', 'vaporul de fier', 180, 150, 110), ob('i2', '🔩', 'un șurub mic', 460, 170, 50)] } },
  { c: 'B', poza: 'arata', t: 'Oamenii se întreabă asta de mii de ani. Acum peste două mii de ani, un învățat grec, Arhimede, a scris o carte întreagă despre plutirea corpurilor. Azi refacem, pas cu pas, descoperirile lui.', s: { obiecte: ARHIMEDE } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știm de la măsurarea volumului că orice corp ocupă un loc. Dacă punem o piatră într-un vas gradat cu apă, nivelul apei urcă: piatra a dat la o parte puțină apă.', s: { obiecte: NIVEL } },
  { c: 'B', q: { text: 'Pui o piatră într-un pahar cu apă. Ce se întâmplă cu nivelul apei?', var: ['urcă', 'coboară', 'rămâne la fel'], corect: 'urcă', bine: 'Corect! Piatra ocupă un loc în pahar, așa că apa urcă.', rau: 'Piatra ocupă și ea loc în pahar. Apa e dată la o parte, deci nivelul urcă.' }, s: { obiecte: NIVEL } },

  // Plutește sau se scufundă?
  { cap: 2, c: 'B', poza: 'arata', t: 'Un corp pus în apă poate face trei lucruri. Plutește la suprafață, ca o frunză. Plutește în interiorul apei, nici sus, nici jos, cum stă un pește. Sau se scufundă până la fund, ca o piatră.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Un corp stă în apă la jumătatea drumului, nici sus, nici la fund. Cum spunem?', var: ['plutește în interiorul apei', 'plutește la suprafață', 'se scufundă'], corect: 'plutește în interiorul apei', bine: 'Bravo! Nu urcă și nu coboară: plutește în interiorul apei, ca peștele.', rau: 'Corpul care stă între suprafață și fund plutește în interiorul apei. Doar cel ajuns la fund s-a scufundat.' }, s: { obiecte: cu(TREI, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lucrăm ca niște cercetători. Întâi facem o predicție: spunem ce credem că se va întâmpla. Apoi facem experimentul. La sfârșit tragem concluzia. Lucrăm doar cu un adult lângă noi și ștergem apa vărsată, ca să nu alunece nimeni.', s: { obiecte: PASII_CERC } },
  { c: 'B', q: { text: 'Ce facem înainte de experiment?', var: ['o predicție', 'concluzia', 'nimic'], corect: 'o predicție', bine: 'Corect! Întâi spunem ce credem, apoi încercăm, iar la sfârșit tragem concluzia.', rau: 'Concluzia vine la sfârșit. Înainte de experiment facem o predicție: spunem ce credem că se va întâmpla.' }, s: { obiecte: cu(PASII_CERC, 'pc1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe tablă sunt un cartof, o minge de ping-pong, o radieră, un cub de gheață și o lingură de metal. Ce face fiecare în apă?', s: { obiecte: tabel(0) } },
  { c: 'C', poza: 'gandeste', t: 'Mingea plutește, e plină cu aer. Radiera și lingura se scufundă. Cartoful e o legumă, ca mărul, deci plutește. Gheața e tare ca piatra, deci se scufundă.', s: { obiecte: tabel(1) } },
  { c: 'B', poza: 'arata', t: 'Ai trei din cinci, bine! Cartoful are foarte puțin aer în el și de obicei se scufundă. Iar gheața plutește! Vom afla îndată de ce. O predicție greșită nu e o rușine: experimentul ne arată adevărul.', s: { obiecte: tabel(2) } },

  // Apa împinge în sus
  { cap: 3, c: 'B', poza: 'arata', t: 'Încearcă la piscină sau în cadă: împinge o minge în apă. Cu cât o afunzi mai mult, cu atât simți mai tare cum apa o împinge înapoi. Apa împinge în sus orice corp pus în ea.', s: { obiecte: MINGE } },
  { c: 'B', poza: 'arata', t: 'Când pui un corp în apă, el dă la o parte apa, adică o dezlocuiește. Cu cât un corp dezlocuiește mai multă apă, cu atât apa îl împinge mai tare în sus.', s: { obiecte: DEZLOC } },
  { c: 'B', poza: 'arata', t: 'Acum ideea lui Arhimede, spusă simplu. Comparăm corpul cu apa care ar ocupa exact locul lui. Dacă el e mai ușor decât această apă, plutește. Dacă e mai greu, se scufundă.' },
  { c: 'B', q: { text: 'Împingi o minge tot mai adânc în apă. Ce simți?', var: ['apa o împinge tot mai tare în sus', 'mingea se face mai grea', 'nu simt nimic'], corect: 'apa o împinge tot mai tare în sus', bine: 'Bravo! Mingea dezlocuiește tot mai multă apă, iar apa o împinge tot mai tare.', rau: 'Cu cât o afunzi mai mult, mingea dezlocuiește mai multă apă, iar apa o împinge mai tare în sus.' }, s: { obiecte: MINGE } },
  { c: 'B', q: { text: 'Când plutește un corp?', var: ['e mai ușor decât apa din locul lui', 'e mai mare decât vasul', 'are o culoare deschisă'], corect: 'e mai ușor decât apa din locul lui', bine: 'Corect! Asta a descoperit Arhimede.', rau: 'Mărimea și culoarea nu decid. Corpul plutește dacă e mai ușor decât apa care i-ar lua locul.' } },

  // Materialul contează
  { cap: 4, c: 'B', poza: 'arata', t: 'Un cub de lemn e mai ușor decât un cub de apă la fel de mare, așa că plutește. Un cub de fier la fel de mare e de aproape opt ori mai greu decât apa, așa că se scufundă. Contează materialul.', s: { obiecte: COMPARA } },
  { c: 'B', poza: 'arata', t: 'Plutesc dopul de plută, lemnul uscat și multe materiale plastice ușoare. Uleiul turnat în apă se adună deasupra ei. Fierul, piatra și sticla se scufundă.', s: { obiecte: PLUTESC } },
  { c: 'B', poza: 'arata', t: 'Ceara de lumânare e doar puțin mai ușoară decât apa. Lumânarea plutește, dar stă adânc, cu o mică parte deasupra. Cu cât un corp e mai aproape de greutatea apei, cu atât intră mai adânc în ea.', s: { obiecte: CEARA } },
  { c: 'B', poza: 'arata', t: 'Și gheața? Când apa îngheață, ocupă mai mult loc. De aceea gheața e mai ușoară decât aceeași cantitate de apă și plutește. Iarna, gheața se face la suprafața lacurilor, iar peștii trăiesc mai departe dedesubt.', s: { obiecte: GHEATA } },
  { c: 'B', q: { text: 'De ce plutește gheața pe apă?', var: ['ocupă mai mult loc decât apa', 'e foarte rece', 'e tare ca piatra'], corect: 'ocupă mai mult loc decât apa', bine: 'Corect! Gheața e mai ușoară decât apa din locul ei, așa că plutește.', rau: 'Când îngheață, apa ocupă mai mult loc. Gheața e mai ușoară decât apa din locul ei și plutește.' }, s: { obiecte: GHEATA } },
  { c: 'B', q: { text: 'Turnăm ulei într-un pahar cu apă. Unde se adună uleiul?', var: ['deasupra apei', 'la fundul paharului', 'se amestecă de tot'], corect: 'deasupra apei', bine: 'Bravo! Uleiul e mai ușor decât apa, așa că plutește deasupra ei.', rau: 'Uleiul nu se amestecă cu apa și e mai ușor decât ea. Se adună deasupra.' }, s: { obiecte: cu(PLUTESC, 'pl3', { lumina: true }) } },

  // Forma contează
  { cap: 5, c: 'B', poza: 'arata', t: 'Bila de plastilină e strânsă: dezlocuiește puțină apă și se scufundă. Aceeași plastilină, întinsă într-o bărcuță cu fundul lat, cuprinde și aer. Dezlocuiește mult mai multă apă, care o împinge destul de tare ca s-o țină.', s: { obiecte: PLASTILINA } },
  { c: 'B', poza: 'arata', t: 'Așa plutesc și vapoarele de fier: sunt goale pe dinăuntru, pline cu aer, și dezlocuiesc foarte multă apă. Locul până unde intră un vapor în apă se numește linia de plutire. Cu cât îl încărcăm mai mult, cu atât intră mai adânc.', s: { obiecte: LINIA } },
  { c: 'B', q: { text: 'Încărcăm o barcă cu mai mulți saci. Ce se întâmplă?', var: ['intră mai adânc în apă', 'se ridică mai sus', 'nu se schimbă nimic'], corect: 'intră mai adânc în apă', bine: 'Bravo! Barca mai grea trebuie să dezlocuiască mai multă apă, așa că se afundă până când apa o ține din nou.', rau: 'Cu cât barca e mai grea, cu atât intră mai adânc. Dacă apa trece peste margine, barca se scufundă.' }, s: { obiecte: cu(LINIA, 'bc2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O întrecere de bărcuțe! Din două foi de aluminiu la fel de mari, Ana face o bărcuță îngustă și adâncă, iar Radu una lată, cu fundul mare. Pun în ele monede, una câte una. Bărcuța Anei ține paisprezece monede, a lui Radu, treizeci și una.', s: { obiecte: BARCUTE } },
  { c: 'B', q: { text: 'De ce a ținut bărcuța lată mai multe monede?', var: ['dezlocuiește mai multă apă', 'e mai frumoasă', 'are mai puțin aluminiu'], corect: 'dezlocuiește mai multă apă', bine: 'Bravo! Bărcuța lată poate da la o parte mult mai multă apă, deci apa o poate împinge mai tare.', rau: 'Aluminiul e la fel de mult. Bărcuța lată poate dezlocui mai multă apă înainte să intre apa în ea.' }, s: { obiecte: cu(BARCUTE, 'w6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un cercetător bun schimbă un singur lucru o dată. Ca să aflăm dacă forma contează, folosim aceeași bucată de plastilină, aceeași apă și vase la fel. Și repetăm experimentul de câteva ori, ca să fim siguri.', s: { obiecte: CORECT } },

  // Lichidul contează
  { cap: 6, c: 'B', poza: 'arata', t: 'Un pahar de apă sărată cântărește mai mult decât un pahar de apă dulce, așa că împinge mai tare în sus. Oul proaspăt se scufundă în apa de la robinet, dar plutește în apa foarte sărată.', s: { obiecte: SARE.filter((o) => !['v3', 's3', 's6'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Dacă torni încet apă dulce peste apa sărată, oul poate rămâne la mijloc, plutind în interiorul apei. Iar în lacurile foarte sărate, ca lacul Ursu de la Sovata, oamenii plutesc mult mai ușor decât într-un râu.', s: { obiecte: SARE } },
  { c: 'B', q: { text: 'Vrem să aflăm dacă sarea ajută oul să plutească. Ce schimbăm între cele două pahare?', var: ['doar sarea din apă', 'oul și paharul', 'apa și oul'], corect: 'doar sarea din apă', bine: 'Bravo! Ouă la fel de proaspete, pahare la fel, aceeași apă. Schimbăm doar sarea.', rau: 'Schimbăm un singur lucru: sarea. Dacă am schimba și oul, n-am ști ce a făcut diferența.' }, s: { obiecte: SARE.filter((o) => !['v3', 's3', 's6'].includes(o.k)) } },
  { c: 'B', q: { text: 'Unde plutești mai ușor?', var: ['într-un lac foarte sărat', 'într-un râu', 'la fel peste tot'], corect: 'într-un lac foarte sărat', bine: 'Corect! Apa sărată împinge mai tare în sus.', rau: 'Apa sărată e mai grea decât apa dulce și împinge mai tare. Plutești mai ușor în lacul sărat.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: lucrurile ușoare plutesc, iar cele grele se scufundă. Nu chiar! Bușteanul greu plutește, pietricica ușoară se scufundă. Nu comparăm corpurile între ele, ci fiecare corp cu apa din locul lui.', s: { obiecte: USOR_GREU } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: mărimea. Dacă tai un cartof în două, ambele jumătăți se scufundă. Dacă tai un măr în felii, toate feliile plutesc. Mic sau mare, materialul rămâne același.', s: { obiecte: TAIATE } },
  { c: 'B', q: { text: 'O bilă mare de plastilină se scufundă. Ce face o bilă mică, din aceeași plastilină?', var: ['se scufundă', 'plutește'], corect: 'se scufundă', bine: 'Bravo! Mărimea nu schimbă materialul. Doar forma de bărcuță o poate face să plutească.', rau: 'Bila mică e din același material ca cea mare, deci se scufundă și ea. Ajută forma, nu mărimea.' }, s: { obiecte: cu(TAIATE, 'ta8', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: oul vechi. În timp, punga de aer din ou se mărește. Un ou vechi poate pluti chiar și în apa de la robinet și ne-ar păcăli experimentul. De aceea folosim ouă proaspete.', s: { obiecte: OUA } },
  { c: 'B', poza: 'arata', t: 'A patra capcană e despre siguranță. Colacul gonflabil și aripioarele sunt jucării de apă, nu echipamente de salvare: se pot dezumfla sau pot aluneca. Te ține în siguranță vesta de salvare pe măsura ta, bine închisă, și un adult care te privește.', s: { obiecte: COLAC } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Submarinul are rezervoare mari. Când le umple cu apă, devine mai greu decât apa pe care o dezlocuiește și coboară. Când împinge apa afară cu aer, se face mai ușor și urcă la suprafață.', s: { obiecte: SUB } },
  { c: 'B', poza: 'arata', t: 'Mulți pești fac la fel. Au în corp o pungă cu aer, numită vezica înotătoare. Cu mai mult aer în ea, peștele urcă; cu mai puțin, coboară.', s: { obiecte: PESTE } },
  { c: 'B', poza: 'arata', t: 'Aisbergul este un munte de gheață care plutește pe ocean. Cea mai mare parte a lui stă sub apă și vedem doar vârful. De aceea vapoarele îl ocolesc de departe.', s: { obiecte: AISBERG } },
  { c: 'B', q: { text: 'Ce face un submarin ca să coboare?', var: ['umple rezervoarele cu apă', 'își oprește motorul', 'se face mai mic'], corect: 'umple rezervoarele cu apă', bine: 'Corect! Cu rezervoarele pline cu apă, submarinul devine mai greu decât apa dezlocuită.', rau: 'Submarinul nu se micșorează. Își umple rezervoarele cu apă, devine mai greu și coboară.' }, s: { obiecte: SUB } },
  { c: 'B', poza: 'arata', t: 'Vesta de salvare e plină cu spumă ușoară sau cu aer. Mărește mult locul pe care îl ocupi în apă, dar adaugă foarte puțin la greutate. Apa te împinge mai tare în sus și îți ține capul afară.', s: { obiecte: VESTA } },
  { c: 'B', poza: 'arata', t: 'Regulile de siguranță la apă: mergi doar cu un adult care te privește tot timpul. Nu te joci pe maluri alunecoase, nu sari în apă necunoscută și nu mergi pe gheața lacurilor. În barcă porți mereu vesta.', s: { obiecte: REGULI.slice(0, 4) } },
  { c: 'B', q: { text: 'Un copil a căzut într-un lac adânc. Ce faci?', var: ['strig un adult și sun la 112', 'sar în apă după el', 'plec acasă'], corect: 'strig un adult și sun la 112', bine: 'Bravo! Nu sari niciodată după cineva în apă: strigi un adult și suni la unu unu doi. Poți să-i arunci ceva care plutește, de pe mal.', rau: 'Dacă sari după el, sunteți doi în pericol. Strigi un adult și suni la unu unu doi.' }, s: { obiecte: REGULI } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Un corp poate pluti la suprafață, pluti în interiorul apei sau se poate scufunda.', 'Apa împinge în sus orice corp, mai tare când dezlocuiește mai multă apă.', 'Plutește corpul mai ușor decât apa care i-ar lua locul.', 'Contează materialul: lemnul, pluta, gheața plutesc; fierul, piatra se scufundă.', 'Contează forma: bărcuța și vaporul, cu aer înăuntru, plutesc.', 'Apa sărată împinge mai tare: oul proaspăt plutește în ea.', 'La apă: doar cu un adult și cu vesta de salvare.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['a dezlocui: a da la o parte apa', 'linia de plutire: până unde intră vaporul în apă', 'predicție: ce credem că se va întâmpla', 'concluzie: ce am aflat din experiment', 'vezica înotătoare: punga cu aer a peștelui'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Un corp pus în apă poate pluti la suprafață, poate pluti în interiorul apei sau se poate scufunda.',
    'Apa împinge în sus orice corp pus în ea; cu cât corpul dezlocuiește mai multă apă, cu atât e împins mai tare.',
    'Un corp plutește dacă este mai ușor decât apa care i-ar lua locul (Arhimede).',
    'Contează materialul (lemnul, pluta, uleiul, gheața plutesc; fierul, piatra, sticla se scufundă), forma (bărcuța, vaporul) și lichidul (apa sărată împinge mai tare).',
    'Gheața plutește pentru că apa, când îngheață, ocupă mai mult loc.',
    'Un experiment corect: predicție, experiment, concluzie; schimbăm un singur lucru o dată.',
    'Siguranța: la apă doar cu un adult; vesta de salvare, nu colacul; în pericol, strigăm un adult și sunăm la 112.',
  ],
  cuvinte: [
    { cuvant: 'a dezlocui', sens: 'a da la o parte apa, ocupându-i locul' },
    { cuvant: 'linia de plutire', sens: 'linia până la care intră un vapor în apă' },
    { cuvant: 'predicție', sens: 'ce credem că se va întâmpla, înainte de experiment' },
    { cuvant: 'concluzie', sens: 'ce am aflat în urma experimentului' },
    { cuvant: 'vezica înotătoare', sens: 'punga cu aer care ajută peștele să urce și să coboare' },
  ],
  intrebari: [
    { q: 'De ce plutește un vapor de fier?', r: 'Are formă de cutie goală, plină cu aer, și dezlocuiește foarte multă apă, care îl împinge în sus.' },
    { q: 'Ce face un ou proaspăt în apă dulce? Dar în apă foarte sărată?', r: 'În apă dulce se scufundă; în apă foarte sărată plutește.' },
    { q: 'De ce plutește gheața?', r: 'Apa care îngheață ocupă mai mult loc, deci gheața e mai ușoară decât apa din locul ei.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un corp plutește dacă e mai ușor decât apa care i-ar lua locul. Contează materialul, forma și lichidul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce face o minge de ping-pong pusă în apă?', null, 'plutește', ['se scufundă'], 'Mingea de ping-pong e plină cu aer, deci plutește.'),
    e('Ce face o lingură de metal pusă în apă?', null, 'se scufundă', ['plutește'], 'Metalul e mai greu decât apa din locul lui, deci lingura se scufundă.'),
    e('Ce face un dop de plută în apă?', null, 'plutește', ['se scufundă'], 'Pluta e foarte ușoară: plutește la suprafață.'),
    e('Cine trebuie să fie lângă tine când ești la apă?', null, 'un adult', ['un coleg', 'nimeni'], 'La apă mergem doar cu un adult care ne privește tot timpul.'),
    // mediu
    e('Cum se numește locul până unde intră un vapor în apă?', null, 'linia de plutire', ['linia orizontului', 'linia de start'], 'Linia de plutire arată până unde intră vaporul în apă. Încărcat, intră mai adânc.'),
    e('De ce plutește gheața pe apă?', null, 'ocupă mai mult loc', ['e foarte rece', 'are sare în ea'], 'Apa înghețată ocupă mai mult loc, deci e mai ușoară decât apa din locul ei.'),
    e('În ce apă plutește un ou proaspăt?', null, 'în apă foarte sărată', ['în apă de la robinet', 'în apă fierbinte'], 'Apa sărată e mai grea și împinge mai tare în sus.'),
    e('Ce ajută peștele să urce și să coboare în apă?', null, 'vezica înotătoare', ['solzii', 'coada'], 'Vezica înotătoare este o pungă cu aer: cu mai mult aer, peștele urcă.'),
    e('Ce face un submarin ca să coboare?', null, 'umple rezervoarele cu apă', ['își oprește motorul', 'se face mai mic'], 'Cu rezervoarele pline cu apă, submarinul devine mai greu decât apa dezlocuită și coboară.'),
    // de gândire
    e('O bilă de plastilină se scufundă. Ce faci ca să plutească?', null, 'o modelez ca bărcuță', ['o fac mai mică', 'o vopsesc'], 'Bărcuța cuprinde și aer și dezlocuiește mai multă apă. Bila mică s-ar scufunda și ea.'),
    e('Bușteanul greu plutește, pietricica ușoară se scufundă. Ce contează?', null, 'materialul', ['culoarea', 'mărimea'], 'Lemnul e mai ușor decât apa din locul lui, piatra e mai grea, oricât de mică ar fi.'),
    e('Vrei să afli dacă forma contează. Ce schimbi între cele două încercări?', null, 'doar forma plastilinei', ['plastilina și apa', 'vasul și apa'], 'Schimbăm un singur lucru o dată, ca să știm sigur ce a făcut diferența.'),
    e('Pe ce te bazezi la apă, ca să fii în siguranță?', null, 'pe vesta de salvare', ['pe colacul gonflabil', 'pe aripioare'], 'Colacul și aripioarele sunt jucării. Vesta de salvare, bine închisă, te ține în siguranță.'),
  ];
}
