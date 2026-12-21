// Matematică, clasa a IV-a (varianta Integrală): Corpurile geometrice – cub, paralelipiped, piramidă, cilindru, sferă, con –
// toată lecția de la școală, spusă concis. Ce știm deja: figurile plane (pe foaie) și corpurile (ocupă loc în spațiu; trei
// dimensiuni), fețele corpurilor sunt figuri plane. Elementele: față (plană sau curbă), muchie, vârf. Cubul (6 fețe pătrate
// egale, 12 muchii egale, 8 vârfuri) și paralelipipedul dreptunghic (6 fețe dreptunghiuri, egale două câte două; lungime,
// lățime, înălțime). Piramida: baza, fețele laterale triunghiuri, vârful; cu baza pătrat (5/8/5) și cu baza triunghi
// (4/6/4). Cilindrul, conul, sfera; cum se rostogolesc. Desfășurarea (tiparul): cubul (mai multe tipare; fețele opuse,
// zarul), paralelipipedul, piramidele, cilindrul (dreptunghi + 2 cercuri), conul (cerc + o bucată de cerc), sfera (nu se
// poate întinde pe foaie). Construcția: tipar din carton cu urechiușe de lipit, schelet din bețișoare și plastilină,
// modelare. Capcane (piramida și conul, tiparele care nu se pliază, muchiile ascunse) și aplicații (cutia fără capac,
// corpurile din jur). Profesor: Cifo. Variantele De bază și Completă: cl4-corpuri-geometrice(-complet).
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-corpuri-geometrice-integral', baza: 'cl4-corpuri-geometrice', titlu: 'Corpuri geometrice: cub, paralelipiped, piramidă, cilindru, sferă, con', icon: '🔺', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-corpuri-geometrice'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Fețe, muchii, vârfuri', 'Cubul și paralelipipedul', 'Piramida', 'Corpurile rotunde', 'Desfășurări și tipare', 'Construim corpuri', 'Capcane și aplicații', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const CRETA = '#fff8dc';
// o muchie: plină dacă se vede, punctată dacă e ascunsă
const muchie = (p, q, ascunsa = false, c = CRETA, w = 3.5) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${ascunsa ? 2 : w}" stroke-linecap="round"${ascunsa ? ' stroke-dasharray="5 5"' : ''}/>`;
const varf = ([x, y], c = '#fde68a', r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const poli = (pts, cul, op) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${cul}" fill-opacity="${op}"/>`;

// cub sau paralelipiped în perspectivă: fața din față A B C D, cea din spate E F G H (E, colțul din spate-jos, e ascuns);
// cu schelet = true, muchiile sunt bețișoare și vârfurile bile de plastilină
const cutie = (l, h, { varfuri = false, cul = '#3b82f6', schelet = false } = {}) => {
  const x0 = 20, y0 = 46, dx = 38, dy = -28;
  const A = [x0, y0 + h], B = [x0 + l, y0 + h], C = [x0 + l, y0], D = [x0, y0];
  const [E, F, G, H] = [A, B, C, D].map(([x, y]) => [x + dx, y + dy]);
  const M = [[A, E], [E, F], [E, H], [A, B], [B, C], [C, D], [D, A], [D, H], [C, G], [H, G], [G, F], [B, F]];
  if (schelet) return svg(M.map(([p, q]) => muchie(p, q, false, '#d6a35c', 5)).join('') + [A, B, C, D, E, F, G, H].map((p) => varf(p, '#22c55e', 9)).join(''), x0 + l + dx + 20, y0 + h + 20);
  let s = poli([A, B, C, D], cul, 0.6) + poli([D, C, G, H], cul, 0.35) + poli([B, F, G, C], cul, 0.25);
  s += M.map(([p, q], i) => muchie(p, q, i < 3)).join('');
  if (varfuri) s += [A, B, C, D, E, F, G, H].map((p) => varf(p)).join('');
  return svg(s, x0 + l + dx + 20, y0 + h + 20);
};
const CUB = (o) => cutie(90, 90, o);
const PAR = (o) => cutie(150, 70, { cul: '#a855f7', ...o });
// piramida cu baza pătrat: baza A B C D (D, în spate, e ascuns), vârful E
const PA = [20, 150], PB = [140, 150], PC = [185, 115], PD = [65, 115], PE = [102, 18];
const PIRAMIDA = ({ varfuri = false, baza = false, schelet = false } = {}) => {
  if (schelet) return svg([[PA, PB], [PB, PC], [PC, PD], [PD, PA], [PE, PA], [PE, PB], [PE, PC], [PE, PD]].map(([p, q]) => muchie(p, q, false, '#d6a35c', 5)).join('') + [PA, PB, PC, PD, PE].map((p) => varf(p, '#22c55e', 9)).join(''), 205, 170);
  let s = (baza ? poli([PA, PB, PC, PD], '#f472b6', 0.75) : '') + poli([PE, PA, PB], '#f59e0b', 0.7) + poli([PE, PB, PC], '#f59e0b', 0.45);
  s += muchie(PA, PD, true) + muchie(PD, PC, true) + muchie(PD, PE, true);
  s += [[PA, PB], [PB, PC], [PE, PA], [PE, PB], [PE, PC]].map(([p, q]) => muchie(p, q)).join('');
  if (varfuri) s += [PA, PB, PC, PD, PE].map((p) => varf(p)).join('');
  return svg(s, 205, 170);
};
// piramida cu baza triunghi: baza A B C (C, în spate, e ascuns), vârful E
const TA = [20, 150], TB = [160, 150], TC = [115, 112], TE = [98, 18];
const PIRAMIDA3 = ({ varfuri = false } = {}) => {
  let s = poli([TE, TA, TB], '#14b8a6', 0.6);
  s += muchie(TA, TC, true) + muchie(TB, TC, true) + muchie(TE, TC, true);
  s += [[TA, TB], [TE, TA], [TE, TB]].map(([p, q]) => muchie(p, q)).join('');
  if (varfuri) s += [TA, TB, TC, TE].map((p) => varf(p)).join('');
  return svg(s, 180, 170);
};
const CILINDRU = svg('<rect x="40" y="26" width="80" height="88" fill="#16a34a"/><ellipse cx="80" cy="114" rx="40" ry="13" fill="#16a34a"/><ellipse cx="80" cy="26" rx="40" ry="13" fill="#86efac"/>', 160, 140);
const CON = svg('<polygon points="80,10 38,112 122,112" fill="#f59e0b"/><ellipse cx="80" cy="112" rx="42" ry="13" fill="#d97706"/><circle cx="80" cy="10" r="5" fill="#fde68a"/>', 160, 140);
const SFERA = svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="80" cy="70" r="56" fill="url(#g)"/>', 160, 140);
// figuri plane (pentru „Ce știm deja”)
const PLANE = svg(`<rect x="10" y="20" width="70" height="70" fill="#3b82f6" fill-opacity=".7" stroke="${CRETA}" stroke-width="3"/><rect x="100" y="35" width="100" height="55" fill="#a855f7" fill-opacity=".7" stroke="${CRETA}" stroke-width="3"/><polygon points="255,20 295,90 215,90" fill="#f59e0b" fill-opacity=".8" stroke="${CRETA}" stroke-width="3"/><circle cx="350" cy="55" r="36" fill="#16a34a" fill-opacity=".8" stroke="${CRETA}" stroke-width="3"/>`, 400, 110);

// tiparul unui cub: pătratele [coloană, rând], cu un text opțional în fiecare (de exemplu, punctele zarului)
const T = 44;
const tipar = (celule, { cul = '#3b82f6', text = [] } = {}) => {
  const W = Math.max(...celule.map(([c]) => c)) + 1, H = Math.max(...celule.map(([, r]) => r)) + 1;
  return svg(celule.map(([c, r], i) => `<rect x="${6 + c * T}" y="${6 + r * T}" width="${T}" height="${T}" fill="${cul}" fill-opacity=".75" stroke="${CRETA}" stroke-width="3"/>`
    + (text[i] !== undefined ? `<text x="${6 + c * T + T / 2}" y="${6 + r * T + T / 2 + 9}" font-size="26" font-family="Arial" font-weight="700" fill="${text[i] === '?' ? '#dc2626' : '#1f2937'}" text-anchor="middle">${text[i]}</text>` : '')).join(''), W * T + 12, H * T + 12);
};
// tiparele cubului (verificate prin „rostogolirea” unui cub pe ele)
const CRUCE = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]];
const ZIGZAG = [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]];
const SCARA = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]];
const TREI_TREI = [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]];
const U = [[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]]; // nu se pliază
const BLOC = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]; // nu se pliază
const FARA_CAPAC = [[0, 1], [1, 1], [2, 1], [1, 2], [1, 3]]; // cutia fără capac: cinci pătrate
const ZAR_CRUCE = ['2', '3', '1', '4', '5', '6']; // fețele opuse au împreună 7 puncte
const ZAR_INTREBARE = ['1', '2', '3', '?', '4', '6'];
// tiparul cubului cu urechiușe de lipit (trapeze pe marginile libere)
const URECHI = (() => {
  const x = (c) => 26 + c * T, y = (r) => 26 + r * T, u = 12;
  let s = '';
  const ure = (x1, y1, x2, y2, nx, ny) => s += `<polygon points="${x1},${y1} ${x2},${y2} ${x2 + nx * u + (x1 - x2) * 0.2},${y2 + ny * u + (y1 - y2) * 0.2} ${x1 + nx * u + (x2 - x1) * 0.2},${y1 + ny * u + (y2 - y1) * 0.2}" fill="#fde68a" fill-opacity=".85" stroke="${CRETA}" stroke-width="2"/>`;
  ure(x(0), y(1), x(1), y(1), 0, -1); ure(x(2), y(1), x(3), y(1), 0, -1); ure(x(0), y(2), x(0), y(1), -1, 0);
  ure(x(1), y(2), x(0), y(2), 0, 1); ure(x(3), y(1), x(3), y(2), 1, 0); ure(x(2), y(4), x(1), y(4), 0, 1); ure(x(2), y(3), x(2), y(4), 1, 0);
  s += CRUCE.map(([c, r]) => `<rect x="${x(c)}" y="${y(r)}" width="${T}" height="${T}" fill="#3b82f6" fill-opacity=".75" stroke="${CRETA}" stroke-width="3"/>`).join('');
  return svg(s, 3 * T + 52, 4 * T + 52);
})();
// tiparul paralelipipedului (lungimea 3, lățimea 1, înălțimea 2): fețele egale au aceeași culoare
const TIPAR_PAR = (() => {
  const u = 30, d = (x, y, w, h, c) => `<rect x="${4 + x * u}" y="${4 + y * u}" width="${w * u}" height="${h * u}" fill="${c}" fill-opacity=".75" stroke="${CRETA}" stroke-width="3"/>`;
  return svg(d(1, 0, 3, 1, '#a855f7') + d(1, 1, 3, 2, '#3b82f6') + d(1, 3, 3, 1, '#a855f7') + d(1, 4, 3, 2, '#3b82f6') + d(0, 1, 1, 2, '#f59e0b') + d(4, 1, 1, 2, '#f59e0b'), 5 * u + 8, 6 * u + 8);
})();
const trg = (pts, cul = '#f59e0b') => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${cul}" fill-opacity=".75" stroke="${CRETA}" stroke-width="3" stroke-linejoin="round"/>`;
const TIPAR_PIRAMIDA = (() => {
  const a = 60, x = 60, y = 60, v = 52;
  return svg(`<rect x="${x}" y="${y}" width="${a}" height="${a}" fill="#f472b6" fill-opacity=".8" stroke="${CRETA}" stroke-width="3"/>`
    + trg([[x, y], [x + a, y], [x + a / 2, y - v]]) + trg([[x, y + a], [x + a, y + a], [x + a / 2, y + a + v]])
    + trg([[x, y], [x, y + a], [x - v, y + a / 2]]) + trg([[x + a, y], [x + a, y + a], [x + a + v, y + a / 2]]), 180, 180);
})();
const TIPAR_PIRAMIDA3 = (() => {
  const A = [10, 160], B = [190, 160], C = [100, 4], M1 = [100, 160], M2 = [145, 82], M3 = [55, 82];
  return svg(trg([A, M1, M3], '#14b8a6') + trg([M1, B, M2], '#14b8a6') + trg([M3, M2, C], '#14b8a6') + trg([M3, M1, M2], '#f472b6'), 200, 168);
})();
// desfășurarea cilindrului: un dreptunghi (cât de lung e cercul bazei) și două cercuri
const TIPAR_CIL = svg(`<rect x="12" y="60" width="157" height="80" fill="#16a34a" fill-opacity=".75" stroke="${CRETA}" stroke-width="3"/><circle cx="90" cy="35" r="25" fill="#86efac" fill-opacity=".85" stroke="${CRETA}" stroke-width="3"/><circle cx="90" cy="165" r="25" fill="#86efac" fill-opacity=".85" stroke="${CRETA}" stroke-width="3"/>`, 181, 196);
// desfășurarea conului: o bucată de cerc (ca un evantai) și cercul bazei
const TIPAR_CON = svg(`<path d="M100,8 L165,45.5 A75,75 0 0 1 35,45.5 Z" fill="#f59e0b" fill-opacity=".8" stroke="${CRETA}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="108" r="25" fill="#d97706" fill-opacity=".85" stroke="${CRETA}" stroke-width="3"/>`, 200, 140);

const fig = (k, img, x = 312, y = 170, m = 260) => {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return { k, img, x, y, m, h: Math.round((m * h) / w) };
};
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SASE = [
  { ...fig('cub', CUB(), 110, 95, 130), l: 'cubul' }, { ...fig('par', PAR(), 312, 95, 170), l: 'paralelipipedul' }, { ...fig('pir', PIRAMIDA(), 514, 95, 140), l: 'piramida' },
  { ...fig('cil', CILINDRU, 110, 265, 120), l: 'cilindrul' }, { ...fig('con', CON, 312, 265, 120), l: 'conul' }, { ...fig('sfera', SFERA, 514, 265, 120), l: 'sfera' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre corpurile geometrice: cubul, paralelipipedul, piramida, cilindrul, conul și sfera. Le recunoaștem, le numărăm fețele, muchiile și vârfurile, le desfacem în tipare și le construim.', s: { obiecte: SASE } },
  { c: 'C', poza: 'gandeste', t: 'Ce deosebire este între un pătrat și un cub? Amândouă au colțuri și laturi egale.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bună întrebare! Răspunsul este chiar începutul lecției.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Pătratul, dreptunghiul, triunghiul și cercul sunt figuri plane: stau întinse pe foaie și au doar lungime și lățime. Le putem desena, dar nu le putem ține în mână ca pe o cutie.', s: { obiecte: [fig('pl', PLANE, 312, 110, 440), et('e1', 'figuri plane: pe foaie', 312, 240, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Un corp geometric ocupă loc în spațiu. Pe lângă lungime și lățime, are și înălțime. Un cub îl poți ține în mână și îl poți privi din toate părțile. Fețele corpurilor sunt figuri plane: fața unui cub este un pătrat.', s: { obiecte: [fig('cub', CUB(), 200, 160, 200), et('e1', 'lungime, lățime, înălțime', 450, 130, '#bbf7d0', 20), et('e2', 'fața: un pătrat', 450, 200, '#bfdbfe', 20)] } },
  { c: 'B', q: { text: 'Care dintre acestea este un corp geometric?', var: ['un zar', 'un pătrat desenat', 'un cerc desenat'], corect: 'un zar', bine: 'Corect! Zarul ocupă loc în spațiu: este un cub.', rau: 'Pătratul și cercul desenate sunt figuri plane, stau pe foaie. Zarul îl poți ține în mână: este un corp, un cub.' } },
  { c: 'B', q: { text: 'Ce figură plană este o față a zarului?', var: ['pătratul', 'cercul', 'triunghiul'], corect: 'pătratul', bine: 'Bravo! Zarul este un cub, iar fețele cubului sunt pătrate.', rau: 'Zarul este un cub. Dacă îl așezi pe foaie și îl conturezi, obții un pătrat.' } },

  // Fețe, muchii, vârfuri
  { cap: 2, c: 'B', poza: 'arata', t: 'Trei cuvinte noi. Fața este o parte a suprafeței corpului. Muchia este linia unde se întâlnesc două fețe. Vârful este punctul unde se întâlnesc mai multe muchii.', s: { obiecte: [fig('cub', CUB({ varfuri: true }), 200, 170, 230), et('e1', 'față', 470, 100, '#bfdbfe'), et('e2', 'muchie: unde se întâlnesc 2 fețe', 455, 170, '#fbcfe8', 18), et('e3', 'vârf: unde se întâlnesc muchiile', 455, 240, '#fde68a', 18)] } },
  { c: 'B', poza: 'arata', t: 'Fețele pot fi plane, ca la cub, sau curbe, ca la minge. Corpurile cu fețe plane au muchii drepte și vârfuri. Corpurile cu fețe curbe se pot rostogoli.', s: { obiecte: [fig('cub', CUB(), 170, 150, 180), fig('sfera', SFERA, 450, 150, 160), et('e1', 'fețe plane', 170, 290, '#bfdbfe'), et('e2', 'față curbă', 450, 290, '#fecaca')] } },
  { c: 'B', q: { text: 'Cum se numește linia unde se întâlnesc două fețe?', var: ['muchie', 'vârf', 'bază'], corect: 'muchie', bine: 'Bravo! Muchia este linia comună a două fețe.', rau: 'Vârful este un punct, unde se întâlnesc mai multe muchii. Linia dintre două fețe se numește muchie.' } },

  // Cubul și paralelipipedul
  { cap: 3, c: 'B', poza: 'arata', t: 'Cubul are șase fețe, toate pătrate egale. Are douăsprezece muchii, toate egale, și opt vârfuri. Numărăm muchiile ușor: patru jos, patru sus și patru în picioare.', s: { obiecte: [fig('cub', CUB({ varfuri: true }), 220, 160, 230)], creta: ['6 fețe: pătrate egale', '12 muchii: 4 + 4 + 4', '8 vârfuri'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Paralelipipedul dreptunghic are tot șase fețe, douăsprezece muchii și opt vârfuri. Fețele lui sunt dreptunghiuri, iar fețele opuse sunt egale două câte două. Are trei dimensiuni: lungimea, lățimea și înălțimea.', s: { obiecte: [fig('par', PAR({ varfuri: true }), 230, 160, 290), et('e1', 'fețe: dreptunghiuri', 500, 110, '#e9d5ff', 19), et('e2', 'opuse: egale', 500, 170, '#e9d5ff', 19), et('e3', 'L, l, h', 500, 230, '#fde68a', 19)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci cubul este și el un paralelipiped?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Cubul este un paralelipiped special, la care lungimea, lățimea și înălțimea sunt egale, deci toate fețele sunt pătrate.' },
  { c: 'B', q: { text: 'Câte vârfuri are un cub?', var: [8, 6, 12], corect: 8, bine: 'Corect! Patru vârfuri jos și patru sus: opt.', rau: 'Șase sunt fețele, douăsprezece sunt muchiile. Vârfurile sunt opt: patru jos și patru sus.' }, s: { obiecte: [fig('cub', CUB(), 312, 160, 200)] } },
  { c: 'B', q: { text: 'Ce formă au fețele unei cutii de pantofi?', var: ['dreptunghiuri', 'triunghiuri', 'cercuri'], corect: 'dreptunghiuri', bine: 'Bravo! Cutia este un paralelipiped dreptunghic: șase fețe dreptunghiuri.', rau: 'Cutia de pantofi este un paralelipiped dreptunghic. Fețele lui sunt dreptunghiuri.' } },

  // Piramida
  { cap: 4, c: 'B', poza: 'arata', t: 'Piramida stă pe o față numită bază. Baza poate fi un triunghi, un pătrat sau alt poligon. Celelalte fețe sunt fețele laterale: triunghiuri care se întâlnesc sus, într-un punct numit vârful piramidei.', s: { obiecte: [fig('pir', PIRAMIDA({ baza: true }), 312, 160, 250), et('e1', 'baza', 130, 300, '#fbcfe8'), et('e2', 'fețele laterale: triunghiuri', 430, 300, '#fde68a', 20), et('e3', 'vârful piramidei', 470, 60, '#f8fafc', 20)] } },
  { c: 'B', poza: 'arata', t: 'Piramida cu baza pătrat are o bază și patru fețe laterale: cinci fețe. Are patru muchii la bază și patru care urcă spre vârf: opt muchii. Are patru vârfuri la bază și vârful de sus: cinci vârfuri.', s: { obiecte: [fig('pir', PIRAMIDA({ varfuri: true }), 312, 120, 220)], creta: ['fețe: 1 + 4 = 5', 'muchii: 4 + 4 = 8', 'vârfuri: 4 + 1 = 5'], cretaY: 245 } },
  { c: 'B', poza: 'arata', t: 'Piramida cu baza triunghi are trei fețe laterale. În total, patru fețe, toate triunghiuri, șase muchii și patru vârfuri. Regula: piramida are atâtea fețe laterale câte laturi are baza.', s: { obiecte: [fig('pir3', PIRAMIDA3({ varfuri: true }), 312, 120, 210)], creta: ['fețe: 1 + 3 = 4', 'muchii: 3 + 3 = 6', 'vârfuri: 3 + 1 = 4'], cretaY: 245 } },
  { c: 'B', q: { text: 'Câte fețe laterale are piramida cu baza pătrat?', var: [4, 5, 8], corect: 4, bine: 'Bravo! Câte una pe fiecare latură a bazei: patru. Cu baza, are cinci fețe.', rau: 'Fețele laterale sunt doar triunghiurile, câte unul pe fiecare latură a pătratului: patru.' }, s: { obiecte: [fig('pir', PIRAMIDA({ baza: true }), 312, 160, 250)], creta: [] } },
  { c: 'B', q: { text: 'O piramidă are baza un triunghi. Câte vârfuri are?', var: [4, 3, 6], corect: 4, bine: 'Corect! Trei vârfuri ale bazei și vârful de sus: patru.', rau: 'Nu uita vârful de sus! Trei vârfuri la bază, plus vârful piramidei: patru.' }, s: { obiecte: [fig('pir3', PIRAMIDA3(), 312, 160, 210)] } },

  // Corpurile rotunde
  { cap: 5, c: 'B', poza: 'arata', t: 'Cilindrul are două baze, cercuri egale, și o față laterală curbă. Conul are o bază, un cerc, o față curbă și un vârf. Sfera are o singură față, curbă, fără muchii și fără vârfuri.', s: { obiecte: [fig('cil', CILINDRU, 120, 150, 160), fig('con', CON, 312, 150, 160), fig('sfera', SFERA, 504, 150, 160), et('e1', '2 baze', 120, 280, '#bbf7d0'), et('e2', 'o bază, un vârf', 312, 280, '#fde68a'), et('e3', 'nicio muchie', 504, 280, '#fecaca')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe fața curbă, corpurile se rostogolesc. Sfera, în orice direcție. Cilindrul culcat merge drept înainte, iar stând pe bază doar alunecă. Conul culcat se rostogolește în cerc, în jurul vârfului.', s: { obiecte: [fig('sfera', SFERA, 120, 150, 140), fig('cil', CILINDRU, 312, 150, 140), fig('con', CON, 504, 150, 140), et('e1', 'în orice direcție', 120, 270, '#fecaca'), et('e2', 'drept înainte', 312, 270, '#bbf7d0'), et('e3', 'în cerc', 504, 270, '#fde68a')] } },
  { c: 'B', q: { text: 'Care corp nu are nici muchii, nici vârfuri?', var: ['sfera', 'conul', 'cilindrul'], corect: 'sfera', bine: 'Corect! Sfera are o singură față, curbă, fără muchii și fără vârfuri.', rau: 'Conul are un vârf. Cilindrul are două baze plate. Doar sfera nu are nici muchii, nici vârfuri.' } },
  { c: 'B', q: { text: 'Cum se rostogolește un cilindru culcat pe masă?', var: ['drept înainte', 'în cerc', 'deloc'], corect: 'drept înainte', bine: 'Bravo! Bazele lui sunt cercuri egale, așa că merge drept, ca un sucitor.', rau: 'În cerc se rostogolește conul. Cilindrul are bazele egale, deci merge drept înainte, ca un sucitor.' } },

  // Desfășurări și tipare
  { cap: 6, c: 'B', poza: 'arata', t: 'Dacă tăiem o cutie pe câteva muchii și o întindem pe masă, obținem desfășurarea ei, numită și tipar. Desfășurarea cubului are șase pătrate egale. Cea mai cunoscută are forma unei cruci.', s: { obiecte: [fig('cub', CUB(), 160, 160, 180), { k: 's', e: '➡️', m: 50, x: 300, y: 160 }, fig('t', tipar(CRUCE), 450, 165, 150)] } },
  { c: 'B', poza: 'arata', t: 'Cubul are mai multe tipare, nu doar crucea. Iată încă trei. În fiecare, cele șase pătrate sunt așezate astfel încât, la pliere, să nu se suprapună niciunul.', s: { obiecte: [fig('t1', tipar(ZIGZAG), 120, 150, 180), fig('t2', tipar(SCARA, { cul: '#a855f7' }), 330, 150, 180), fig('t3', tipar(TREI_TREI, { cul: '#16a34a' }), 530, 140, 170)] } },
  { c: 'B', poza: 'arata', t: 'Un secret: două pătrate de pe aceeași linie, cu un singur pătrat între ele, devin fețe opuse. Pe tiparul acesta de zar, fețele opuse au împreună șapte puncte.', s: { obiecte: [fig('zar', tipar(CRUCE, { cul: '#f8fafc', text: ZAR_CRUCE }), 312, 150, 140)], creta: ['fețe opuse: 2 și 5, 3 și 4, 1 și 6', '2 + 5 = 7,  3 + 4 = 7,  1 + 6 = 7'], cretaY: 270 } },
  { c: 'B', q: { text: 'Pe tiparul zarului, fețele opuse au împreună 7 puncte. Ce număr scriem în locul semnului întrebării?', rostit: 'Pe tiparul zarului, fețele opuse au împreună șapte puncte. Ce număr scriem în locul semnului întrebării?', var: [5, 4, 6], corect: 5, bine: 'Bravo! Semnul întrebării e pe rândul lui doi, cu un pătrat între ele: fețe opuse. Doi plus cinci fac șapte.', rau: 'Caută pătratul de pe același rând, cu un singur pătrat între ele: cel cu doi. Șapte minus doi fac cinci.' }, s: { obiecte: [fig('zar', tipar(ZIGZAG, { cul: '#f8fafc', text: ZAR_INTREBARE }), 312, 160, 240)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Tiparul paralelipipedului are șase dreptunghiuri, egale două câte două: le-am colorat la fel. Tiparul piramidei cu baza pătrat are un pătrat și patru triunghiuri. Al piramidei cu baza triunghi are patru triunghiuri.', s: { obiecte: [fig('tp0', TIPAR_PAR, 110, 170, 150), fig('tp', TIPAR_PIRAMIDA, 320, 170, 190), fig('tp3', TIPAR_PIRAMIDA3, 520, 170, 190)] } },
  { c: 'B', poza: 'arata', t: 'Desfășurarea cilindrului: un dreptunghi și două cercuri. Dreptunghiul se rulează și devine fața curbă. Desfășurarea conului: un cerc pentru bază și o bucată de cerc, ca un evantai, care se rulează într-un cornet.', s: { obiecte: [fig('tc', TIPAR_CIL, 170, 165, 180), fig('tco', TIPAR_CON, 450, 150, 220), et('e1', 'cilindrul', 170, 320, '#bbf7d0'), et('e2', 'conul', 450, 320, '#fde68a')] } },
  { c: 'C', poza: 'gandeste', t: 'Și sfera? Ce tipar are mingea?' },
  { c: 'B', poza: 'arata', t: 'Sfera nu are o desfășurare adevărată. Încearcă să întinzi coaja unei portocale pe masă: se rupe sau se încrețește, nu stă plată. De aceea sfera o modelăm, de exemplu din plastilină.', s: { obiecte: [{ k: 'p', e: '🍊', m: 110, x: 312, y: 160 }] } },
  { c: 'B', q: { text: 'Din ce figuri este făcută desfășurarea cilindrului?', var: ['un dreptunghi și două cercuri', 'șase pătrate', 'un pătrat și patru triunghiuri'], corect: 'un dreptunghi și două cercuri', bine: 'Corect! Cercurile sunt bazele, iar dreptunghiul rulat devine fața curbă.', rau: 'Șase pătrate are cubul, iar pătratul cu patru triunghiuri e piramida. Cilindrul: un dreptunghi și două cercuri.' }, s: { obiecte: [fig('cil', CILINDRU, 312, 160, 180)] } },

  // Construim corpuri
  { cap: 7, c: 'B', poza: 'arata', t: 'Construim un cub din carton. Desenăm tiparul și adăugăm pe unele margini urechiușe, adică fâșii mici pentru lipit. Decupăm, îndoim pe linii, ungem urechiușele cu lipici și închidem cubul.', s: { obiecte: [fig('u', URECHI, 230, 170, 200), { k: 'f', e: '✂️', m: 60, x: 450, y: 120 }, et('e1', 'urechiușe de lipit', 470, 220, '#fde68a', 19)] } },
  { c: 'B', poza: 'arata', t: 'Putem face și scheletul unui corp, din bețișoare și bile de plastilină. Bețișoarele sunt muchiile, bilele sunt vârfurile. Scheletul cubului cere douăsprezece bețișoare și opt bile.', s: { obiecte: [fig('sch', CUB({ schelet: true }), 200, 160, 200), fig('sch2', PIRAMIDA({ schelet: true }), 450, 160, 220)], creta: [] } },
  { c: 'B', q: { text: 'De câte bețișoare și câte bile ai nevoie pentru scheletul piramidei cu baza pătrat?', var: ['8 bețișoare, 5 bile', '5 bețișoare, 8 bile', '12 bețișoare, 8 bile'], corect: '8 bețișoare, 5 bile', rostit: 'De câte bețișoare și câte bile ai nevoie pentru scheletul piramidei cu baza pătrat?', bine: 'Bravo! Opt muchii, deci opt bețișoare, și cinci vârfuri, deci cinci bile.', rau: 'Bețișoarele sunt muchiile: piramida are opt. Bilele sunt vârfurile: are cinci.' } },
  { c: 'B', poza: 'arata', t: 'Corpurile rotunde le modelăm din plastilină sau lut: o bilă pentru sferă, un sul pentru cilindru, un cornet pentru con. Conul și cilindrul le putem face și din hârtie, rulând tiparul.', s: { obiecte: [{ k: 'p', e: '🟠', m: 70, x: 150, y: 150, l: 'sferă' }, fig('cil', CILINDRU, 312, 150, 120), fig('con', CON, 474, 150, 120)] } },

  // Capcane și aplicații
  { cap: 8, c: 'B', poza: 'gandeste', t: 'Prima capcană: piramida și conul. Amândouă au un vârf sus. Dar piramida are numai fețe plane și opt muchii. Conul are o față curbă și nicio muchie.', s: { obiecte: [fig('pir', PIRAMIDA(), 170, 160, 220), fig('con', CON, 450, 160, 200), et('e1', 'fețe plane, 8 muchii', 170, 300, '#fde68a'), et('e2', 'față curbă, 0 muchii', 450, 300, '#fecaca')] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: nu orice șase pătrate fac un cub. La tiparul în formă de U, cele două pătrate de sus ajung unul peste altul, iar o față rămâne goală. Nici blocul de două rânduri a câte trei nu se închide.', s: { obiecte: [fig('u', tipar(U, { cul: '#64748b' }), 190, 130, 200), fig('b', tipar(BLOC, { cul: '#64748b' }), 450, 130, 160), et('e1', 'nu se pliază în cub ✘', 312, 270, '#fecaca', 22)] } },
  { c: 'B', q: { text: 'Care tipar se pliază într-un cub?', var: ['A', 'B', 'niciunul'], corect: 'A', bine: 'Bravo! Tiparul A, în trepte, se pliază perfect. Tiparul B, în U, nu se închide.', rau: 'Tiparul B are forma literei U: la pliere, două pătrate ajung unul peste altul. Tiparul A, în trepte, se pliază într-un cub.' }, s: { obiecte: [fig('ta', tipar(SCARA), 180, 150, 200), fig('tb', tipar(U, { cul: '#64748b' }), 450, 140, 180), et('e1', 'A', 180, 290, '#bfdbfe', 28), et('e2', 'B', 450, 290, '#e5e7eb', 28)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: în desen nu vedem tot corpul. Muchiile din spate se desenează punctat. Când numărăm, le punem și pe ele la socoteală!', s: { obiecte: [fig('pir', PIRAMIDA({ varfuri: true }), 312, 150, 260), et('e1', '3 muchii ascunse, punctate', 312, 320, '#f8fafc', 22)] } },
  { c: 'B', q: { text: 'Bogdan face o cutie-cub fără capac. Din câte pătrate e făcut tiparul?', var: [5, 6, 4], corect: 5, bine: 'Corect! Cubul are șase fețe, dar capacul lipsește: cinci pătrate.', rau: 'Cubul are șase fețe. Fără capac, rămân șase minus unu, adică cinci pătrate.' }, s: { obiecte: [fig('tc', tipar(FARA_CAPAC, { cul: '#ef4444' }), 220, 170, 190), { k: 'cad', e: '🎁', m: 100, x: 470, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Corpurile geometrice sunt peste tot. Zarul și cubul de gheață sunt cuburi. Cartea e un paralelipiped. Piramidele din Egipt au baza pătrat. Conserva e un cilindru, cornetul de înghețată e un con, iar portocala e aproape o sferă.', s: { obiecte: [{ k: 'o1', e: '🧊', m: 56, x: 62, y: 120, l: 'cub' }, { k: 'o2', e: '📕', m: 56, x: 162, y: 120, l: 'paralelipiped', cls: 'ingust' }, { ...fig('o3', PIRAMIDA(), 280, 125, 100), l: 'piramidă' }, { k: 'o4', e: '🥫', m: 56, x: 390, y: 120, l: 'cilindru' }, { k: 'o5', e: '🍦', m: 56, x: 482, y: 120, l: 'con' }, { k: 'o6', e: '🍊', m: 56, x: 570, y: 120, l: 'sferă' }], creta: [] } },
  { c: 'B', q: { text: 'Ce corp geometric seamănă cu o conservă?', var: ['cilindrul', 'conul', 'cubul'], corect: 'cilindrul', bine: 'Bravo! Conserva are două baze cercuri și o față curbă: un cilindru.', rau: 'Conul are un singur cerc și un vârf. Conserva are două cercuri egale și o față curbă: e un cilindru.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu și răspunsul la întrebarea mea: pătratul e o figură plană, pe foaie, iar cubul e un corp, cu șase fețe pătrate!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Corpurile ocupă loc în spațiu; fețele lor sunt figuri plane sau curbe.', 'Muchia: unde se întâlnesc două fețe. Vârful: unde se întâlnesc muchiile.', 'Cubul și paralelipipedul: șase fețe, douăsprezece muchii, opt vârfuri.', 'Piramida are atâtea fețe laterale triunghiuri câte laturi are baza.', 'Cilindrul, conul și sfera au fețe curbe și se rostogolesc.', 'Desfășurarea, sau tiparul, se pliază și se lipește într-un corp.', 'Scheletul: bețișoarele sunt muchiile, bilele sunt vârfurile.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Figurile plane stau pe foaie; corpurile geometrice ocupă loc în spațiu (lungime, lățime, înălțime).',
    'Fața = o parte a suprafeței corpului; muchia = unde se întâlnesc două fețe; vârful = unde se întâlnesc muchiile.',
    'Cubul: 6 fețe pătrate egale, 12 muchii egale, 8 vârfuri. Paralelipipedul dreptunghic: 6 fețe dreptunghiuri (opuse egale), 12 muchii, 8 vârfuri.',
    'Piramida: o bază și fețe laterale triunghiuri, unite în vârf. Baza pătrat: 5 fețe, 8 muchii, 5 vârfuri. Baza triunghi: 4 fețe, 6 muchii, 4 vârfuri.',
    'Cilindrul: 2 baze cercuri și o față curbă. Conul: o bază cerc, o față curbă, un vârf. Sfera: o singură față curbă.',
    'Desfășurări: cubul – 6 pătrate (mai multe tipare); cilindrul – un dreptunghi și 2 cercuri; conul – un cerc și o bucată de cerc.',
    'Construim corpuri din tipare cu urechiușe de lipit sau schelete din bețișoare (muchii) și plastilină (vârfuri).',
  ],
  cuvinte: [
    { cuvant: 'corp geometric', sens: 'formă care ocupă loc în spațiu' },
    { cuvant: 'față', sens: 'o parte a suprafeței unui corp' },
    { cuvant: 'muchie', sens: 'linia unde se întâlnesc două fețe' },
    { cuvant: 'vârf', sens: 'punctul unde se întâlnesc mai multe muchii' },
    { cuvant: 'desfășurare (tipar)', sens: 'corpul tăiat pe muchii și întins pe o foaie' },
  ],
  intrebari: [
    { q: 'Câte fețe, muchii și vârfuri are cubul?', r: '6 fețe, 12 muchii, 8 vârfuri' },
    { q: 'Ce corp are două baze cercuri și o față curbă?', r: 'cilindrul' },
    { q: 'Câte bețișoare îți trebuie pentru scheletul unei piramide cu baza triunghi?', r: '6 (are 6 muchii)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cubul și paralelipipedul: 6 fețe, 12 muchii, 8 vârfuri. Piramida cu baza pătrat: 5 fețe, 8 muchii, 5 vârfuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este un corp geometric?', null, 'mingea', ['cercul desenat', 'triunghiul desenat'], 'Corpul ocupă loc în spațiu, îl poți ține în mână.'),
    e('Câte fețe are un cub?', null, 6, [8, 12], 'Sus, jos, în față, în spate, la stânga și la dreapta.'),
    e('Câte muchii are paralelipipedul dreptunghic?', null, 12, [8, 6], 'Patru sus, patru jos și patru în picioare.'),
    e('Ce formă au fețele laterale ale unei piramide?', null, 'triunghiuri', ['dreptunghiuri', 'cercuri'], 'Fețele laterale urcă și se întâlnesc în vârful piramidei.'),
    e('Care corp, culcat, se rostogolește drept înainte?', null, 'cilindrul', ['conul', 'piramida'], 'Gândește-te la un sucitor pe masă.'),
    // mediu
    e('Câte muchii are piramida cu baza triunghi?', null, 6, [4, 8], 'Trei muchii ale bazei și trei care urcă spre vârf.'),
    e('Care corp are un vârf, dar nicio muchie?', null, 'conul', ['piramida', 'cubul'], 'Fața lui curbă se unește cu baza fără muchii drepte.'),
    e('Din ce e făcută desfășurarea conului?', null, 'un cerc și o bucată de cerc', ['un dreptunghi și două cercuri', 'șase pătrate'], 'Baza conului e un cerc; fața curbă se rulează ca un cornet.'),
    e('Câte bile de plastilină îți trebuie pentru scheletul unui cub și al unei piramide cu baza pătrat?', null, 13, [12, 20], 'Cubul are opt vârfuri, piramida are cinci.'),
    e('Câte pătrate are tiparul unei cutii-cub fără capac?', null, 5, [6, 4], 'Cubul are șase fețe; una lipsește.'),
    // de gândire
    e('O piramidă are baza cu 6 laturi. Câte muchii are în total?', 'O piramidă are baza cu șase laturi. Câte muchii are în total?', 12, [6, 7], 'Muchiile bazei, plus câte o muchie laterală din fiecare vârf al bazei.'),
    e('Un tipar are 6 pătrate, în 2 rânduri a câte 3. Se pliază într-un cub?', 'Un tipar are șase pătrate, așezate în două rânduri a câte trei. Se pliază într-un cub?', 'nu', ['da'], 'Încearcă în minte: unele pătrate ajung unul peste altul.'),
    e('Pe un zar, fețele opuse au împreună 7 puncte. Ce față e opusă celei cu 2 puncte?', 'Pe un zar, fețele opuse au împreună șapte puncte. Ce față e opusă celei cu două puncte?', 5, [6, 4], 'Șapte minus doi.'),
    e('Câte bețișoare îți trebuie pentru scheletele a două piramide cu baza pătrat?', null, 16, [10, 13], 'O piramidă cu baza pătrat are opt muchii.'),
  ];
}
