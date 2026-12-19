// Matematică, clasa a IV-a (varianta Completă): Corpurile geometrice – cub, paralelipiped, piramidă, cilindru, sferă, con:
// termenii exacți (față, muchie, vârf, bază, fețe laterale, vârful piramidei); cubul și paralelipipedul (6/12/8); piramida
// cu baza pătrat (5/8/5) și cu baza triunghi (4/6/4): atâtea fețe laterale câte laturi are baza; corpurile rotunde și cum se
// rostogolesc; construcția scheletului din bețișoare și plastilină; mai multe desfășurări ale cubului, fețele opuse în tipar
// (tiparul zarului); tiparele piramidelor; capcanele (piramida și conul, tiparul în U și blocul de 2 × 3 care nu se pliază,
// muchiile ascunse din desen); aplicații: cutia fără capac, corpurile din jur, o regulă curioasă (fețe + vârfuri = muchii + 2).
// Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-corpuri-geometrice-complet', baza: 'cl4-corpuri-geometrice', titlu: 'Corpuri geometrice: cub, paralelipiped, piramidă, cilindru, sferă, con', icon: '🔺', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-corpuri-geometrice'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const CRETA = '#fff8dc';
// o muchie: plină dacă se vede, punctată dacă e ascunsă
const muchie = (p, q, ascunsa = false, c = CRETA, w = 3.5) => `<line class="mu" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${ascunsa ? 2 : w}" stroke-linecap="round"${ascunsa ? ' stroke-dasharray="5 5"' : ''}/>`;
const varf = ([x, y], c = '#fde68a', r = 6) => `<circle class="va" cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const poli = (pts, cul, op) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${cul}" fill-opacity="${op}"/>`;

// cub sau paralelipiped în perspectivă: fața din față A B C D, fața din spate E F G H (E, colțul din spate-jos, e ascuns);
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

// tiparul unui cub: pătratele [coloană, rând], cu un text opțional în fiecare pătrat (de exemplu, punctele zarului)
const T = 44;
const tipar = (celule, { cul = '#3b82f6', text = [] } = {}) => {
  const W = Math.max(...celule.map(([c]) => c)) + 1, H = Math.max(...celule.map(([, r]) => r)) + 1;
  return svg(celule.map(([c, r], i) => `<rect class="fa" x="${6 + c * T}" y="${6 + r * T}" width="${T}" height="${T}" fill="${cul}" fill-opacity=".75" stroke="${CRETA}" stroke-width="3"/>`
    + (text[i] !== undefined ? `<text class="nr" x="${6 + c * T + T / 2}" y="${6 + r * T + T / 2 + 9}" font-size="26" font-family="Arial" font-weight="700" fill="${text[i] === '?' ? '#dc2626' : '#1f2937'}" text-anchor="middle">${text[i]}</text>` : '')).join(''), W * T + 12, H * T + 12);
};
// tiparele cubului (verificate cu un script care „rostogolește” un cub pe ele)
const CRUCE = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]];
const ZIGZAG = [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]];
const SCARA = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]];
const TREI_TREI = [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]];
const U = [[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]]; // nu se pliază
const BLOC = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]; // nu se pliază
const FARA_CAPAC = [[0, 1], [1, 1], [2, 1], [1, 2], [1, 3]]; // cutia fără capac: cinci pătrate
// zarul: fețele opuse au împreună 7 puncte
const ZAR_CRUCE = ['2', '3', '1', '4', '5', '6'];
const ZAR_INTREBARE = ['1', '2', '3', '?', '4', '6'];
// tiparul piramidei cu baza pătrat: pătratul din mijloc și câte un triunghi pe fiecare latură
const trg = (pts, cul = '#f59e0b') => `<polygon class="tr" points="${pts.map((p) => p.join(',')).join(' ')}" fill="${cul}" fill-opacity=".75" stroke="${CRETA}" stroke-width="3" stroke-linejoin="round"/>`;
const TIPAR_PIRAMIDA = (() => {
  const a = 60, x = 60, y = 60, v = 52;
  return svg(`<rect class="fa" x="${x}" y="${y}" width="${a}" height="${a}" fill="#f472b6" fill-opacity=".8" stroke="${CRETA}" stroke-width="3"/>`
    + trg([[x, y], [x + a, y], [x + a / 2, y - v]]) + trg([[x, y + a], [x + a, y + a], [x + a / 2, y + a + v]])
    + trg([[x, y], [x, y + a], [x - v, y + a / 2]]) + trg([[x + a, y], [x + a, y + a], [x + a + v, y + a / 2]]), 180, 180);
})();
// tiparul piramidei cu baza triunghi: un triunghi mare, împărțit în patru triunghiuri egale
const TIPAR_PIRAMIDA3 = (() => {
  const A = [10, 160], B = [190, 160], C = [100, 4], M1 = [100, 160], M2 = [145, 82], M3 = [55, 82];
  return svg(trg([A, M1, M3], '#14b8a6') + trg([M1, B, M2], '#14b8a6') + trg([M3, M2, C], '#14b8a6') + trg([M3, M1, M2], '#f472b6'), 200, 168);
})();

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim constructori: numărăm elementele corpurilor geometrice, le desfacem în tipare, le construim din bețișoare și le căutăm în jurul nostru.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja cubul, paralelipipedul, cilindrul, conul și sfera. Ce mai e de aflat?' },
  { c: 'B', poza: 'arata', t: 'Mai e un corp nou, piramida. Și mai sunt câteva secrete despre tipare: nu orice tipar se pliază într-un corp. Iată cele șase corpuri ale lecției.', s: { obiecte: SASE } },
  { c: 'B', q: { text: 'Care dintre aceste obiecte are numai fețe plate?', var: ['cutia de pantofi', 'mingea', 'conserva'], corect: 'cutia de pantofi', bine: 'Corect! Cutia de pantofi este un paralelipiped: toate cele șase fețe ale ei sunt plate.', rau: 'Mingea e o sferă, cu o față curbă. Conserva e un cilindru, cu o față curbă între cele două baze. Doar cutia are numai fețe plate.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, termenii exacți. Fața este o parte a suprafeței corpului. Muchia este linia unde se întâlnesc două fețe. Vârful este punctul unde se întâlnesc mai multe muchii.', s: { obiecte: [fig('cub', CUB({ varfuri: true }), 200, 170, 230), et('e1', 'față', 470, 100, '#bfdbfe'), et('e2', 'muchie: unde se întâlnesc 2 fețe', 470, 170, '#fbcfe8', 19), et('e3', 'vârf: unde se întâlnesc muchiile', 470, 240, '#fde68a', 19)] } },
  { c: 'B', poza: 'arata', t: 'Cubul și paralelipipedul dreptunghic au câte șase fețe, douăsprezece muchii și opt vârfuri. Diferența: la cub, toate fețele sunt pătrate egale. La paralelipiped, fețele sunt dreptunghiuri, egale două câte două.', s: { obiecte: [fig('cub', CUB({ varfuri: true }), 170, 160, 210), fig('par', PAR({ varfuri: true }), 450, 165, 270), et('e1', '6 fețe, 12 muchii, 8 vârfuri', 312, 320, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Piramida stă pe o față numită bază. Baza poate fi un triunghi, un pătrat sau alt poligon. Celelalte fețe se numesc fețe laterale: sunt triunghiuri care se întâlnesc într-un punct comun, numit vârful piramidei.', s: { obiecte: [fig('pir', PIRAMIDA({ baza: true }), 312, 160, 250), et('e1', 'baza', 130, 300, '#fbcfe8'), et('e2', 'fețele laterale: triunghiuri', 450, 300, '#fde68a'), et('e3', 'vârful piramidei', 470, 60, '#f8fafc', 20)] } },
  { c: 'B', poza: 'arata', t: 'La piramida cu baza pătrat numărăm: o bază și patru fețe laterale, cinci fețe. Patru muchii ale bazei și patru muchii laterale, opt muchii. Patru vârfuri ale bazei și vârful de sus, cinci vârfuri.', s: { obiecte: [fig('pir', PIRAMIDA({ varfuri: true }), 312, 120, 220)], creta: ['fețe: 1 + 4 = 5', 'muchii: 4 + 4 = 8', 'vârfuri: 4 + 1 = 5'], cretaY: 245 } },
  { c: 'B', q: { text: 'Câte fețe laterale are piramida cu baza pătrat?', var: [4, 5, 8], corect: 4, bine: 'Bravo! Câte una pe fiecare latură a bazei: patru fețe laterale. Cu tot cu baza, are cinci fețe.', rau: 'Fețele laterale sunt doar triunghiurile, câte unul pe fiecare latură a pătratului: patru. Cinci sunt toate fețele, cu tot cu baza.' }, s: { obiecte: [fig('pir', PIRAMIDA({ baza: true }), 312, 160, 250)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă baza este un triunghi, piramida are trei fețe laterale. În total: patru fețe, șase muchii și patru vârfuri. Toate cele patru fețe ale ei sunt triunghiuri!', s: { obiecte: [fig('pir3', PIRAMIDA3({ varfuri: true }), 312, 120, 210)], creta: ['fețe: 1 + 3 = 4', 'muchii: 3 + 3 = 6', 'vârfuri: 3 + 1 = 4'], cretaY: 245 } },
  { c: 'B', poza: 'arata', t: 'Observă regula: piramida are atâtea fețe laterale câte laturi are baza. Iar muchiile laterale, care urcă spre vârf, sunt tot atâtea câte vârfuri are baza.', s: { obiecte: [fig('pir', PIRAMIDA(), 170, 150, 200), fig('pir3', PIRAMIDA3(), 450, 150, 180), et('e1', 'baza: 4 laturi', 170, 280, '#fbcfe8'), et('e2', 'baza: 3 laturi', 450, 280, '#bbf7d0')], creta: [] } },
  { c: 'B', q: { text: 'O piramidă are baza un triunghi. Câte vârfuri are?', var: [4, 3, 6], corect: 4, bine: 'Corect! Trei vârfuri ale bazei și vârful de sus: patru vârfuri.', rau: 'Nu uita vârful de sus! Baza triunghi are trei vârfuri, plus vârful piramidei: patru.' } },
  { c: 'B', poza: 'arata', t: 'Acum corpurile rotunde. Cilindrul are două baze, cercuri egale, și o față laterală curbă. Conul are o bază, un cerc, o față curbă și un vârf. Sfera are o singură față, curbă, fără muchii și fără vârfuri.', s: { obiecte: [fig('cil', CILINDRU, 120, 150, 160), fig('con', CON, 312, 150, 160), fig('sfera', SFERA, 504, 150, 160), et('e1', '2 baze', 120, 280, '#bbf7d0'), et('e2', 'o bază, un vârf', 312, 280, '#fde68a'), et('e3', 'nicio muchie', 504, 280, '#fecaca')] } },
  { c: 'B', poza: 'arata', t: 'Pe fața curbă, corpurile se rostogolesc. Sfera, în orice direcție. Cilindrul culcat merge drept înainte, dar stând pe bază rămâne pe loc. Conul culcat se rostogolește în cerc, în jurul vârfului său.', s: { obiecte: [fig('sfera', SFERA, 120, 150, 140), fig('cil', CILINDRU, 312, 150, 140), fig('con', CON, 504, 150, 140), et('e1', 'în orice direcție', 120, 270, '#fecaca'), et('e2', 'drept înainte', 312, 270, '#bbf7d0'), et('e3', 'în cerc', 504, 270, '#fde68a')] } },
  { c: 'B', q: { text: 'Cum se rostogolește un cilindru culcat pe masă?', var: ['drept înainte', 'în cerc', 'deloc'], corect: 'drept înainte', bine: 'Bravo! Bazele lui sunt cercuri egale, așa că merge drept, ca un sucitor pe masă.', rau: 'În cerc se rostogolește conul. Cilindrul are două baze egale, deci culcat merge drept înainte, ca un sucitor.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Construim! Ai bețișoare la fel de lungi și bile de plastilină. Bețișoarele sunt muchiile, bilele sunt vârfurile. De ce ai nevoie pentru scheletul piramidei cu baza pătrat?', s: { obiecte: [fig('sch', PIRAMIDA({ schelet: true }), 312, 160, 260)] } },
  { c: 'C', poza: 'gandeste', t: 'Piramida are opt muchii și cinci vârfuri. Deci opt bețișoare și cinci bile!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pentru scheletul cubului îți trebuie douăsprezece bețișoare și opt bile. Dacă le faci pe amândouă, aduni: douăzeci de bețișoare și treisprezece bile.', s: { obiecte: [fig('sch', PIRAMIDA({ schelet: true }), 170, 130, 200), fig('sch2', CUB({ schelet: true }), 450, 130, 180)], creta: ['bețișoare: 8 + 12 = 20', 'bile: 5 + 8 = 13'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Acum tiparele. Cubul nu are un singur tipar, ci mai multe. Iată trei, diferite de cruce. Fiecare are șase pătrate egale, așezate astfel încât, la pliere, să nu se suprapună niciunul.', s: { obiecte: [fig('t1', tipar(ZIGZAG), 120, 150, 180), fig('t2', tipar(SCARA, { cul: '#a855f7' }), 330, 150, 180), fig('t3', tipar(TREI_TREI, { cul: '#16a34a' }), 530, 140, 170)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un secret al tiparelor: două pătrate de pe aceeași linie, cu un singur pătrat între ele, devin fețe opuse ale cubului. Pe tiparul acesta de zar, fețele opuse au împreună șapte puncte.', s: { obiecte: [fig('zar', tipar(CRUCE, { cul: '#f8fafc', text: ZAR_CRUCE }), 312, 150, 140)], creta: ['fețe opuse: 2 și 5, 3 și 4, 1 și 6', '2 + 5 = 7,  3 + 4 = 7,  1 + 6 = 7'], cretaY: 270 } },
  { c: 'B', q: { text: 'Pe tiparul zarului, fețele opuse au împreună 7 puncte. Ce număr scriem în locul semnului întrebării?', rostit: 'Pe tiparul zarului, fețele opuse au împreună șapte puncte. Ce număr scriem în locul semnului întrebării?', var: [5, 4, 6], corect: 5, bine: 'Bravo! Semnul întrebării e pe același rând cu doi, cu un pătrat între ele: sunt fețe opuse. Doi plus cinci egal șapte.', rau: 'Caută pătratul de pe același rând, cu un singur pătrat între ele: e cel cu doi. Fețele opuse fac șapte, deci șapte minus doi egal cinci.' }, s: { obiecte: [fig('zar', tipar(ZIGZAG, { cul: '#f8fafc', text: ZAR_INTREBARE }), 312, 160, 240)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și piramidele au tipare. Tiparul piramidei cu baza pătrat: un pătrat și patru triunghiuri, câte unul pe fiecare latură. Tiparul piramidei cu baza triunghi: patru triunghiuri, ca un triunghi mare împărțit în patru.', s: { obiecte: [fig('tp', TIPAR_PIRAMIDA, 170, 170, 230), fig('tp3', TIPAR_PIRAMIDA3, 450, 170, 230)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: piramida și conul. Amândouă au un vârf sus. Dar piramida are numai fețe plate, triunghiuri, și are muchii. Conul are o față curbă și nicio muchie.', s: { obiecte: [fig('pir', PIRAMIDA(), 170, 160, 220), fig('con', CON, 450, 160, 200), et('e1', 'fețe plate, 8 muchii', 170, 300, '#fde68a'), et('e2', 'față curbă, 0 muchii', 450, 300, '#fecaca')] } },
  { c: 'B', q: { text: 'Care corp are un vârf, dar nu are nicio muchie?', var: ['conul', 'piramida', 'cubul'], corect: 'conul', bine: 'Corect! Conul are vârf, dar fața lui curbă se unește cu baza fără muchii drepte.', rau: 'Piramida și cubul au muchii: linii unde se întâlnesc două fețe plate. Conul are vârf, dar nicio muchie.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice șase pătrate formează un cub. La tiparul în formă de U, cele două pătrate de sus ajung, la pliere, unul peste altul. O față se dublează, iar alta rămâne goală.', s: { obiecte: [fig('u', tipar(U, { cul: '#64748b' }), 312, 130, 220), et('e1', 'tiparul în U: nu se pliază ✘', 312, 270, '#fecaca', 24)] } },
  { c: 'B', q: { text: 'Care tipar se pliază într-un cub?', var: ['A', 'B', 'niciunul'], corect: 'A', bine: 'Bravo! Tiparul A este în trepte și se pliază perfect. Blocul B, de două rânduri a câte trei, nu se poate închide: pătratele se suprapun.', rau: 'Blocul B are două rânduri a câte trei pătrate lipite: la pliere, unele ajung unul peste altul. Tiparul A, în trepte, se pliază într-un cub.' }, s: { obiecte: [fig('ta', tipar(SCARA), 180, 150, 200), fig('tb', tipar(BLOC, { cul: '#64748b' }), 450, 150, 160), et('e1', 'A', 180, 290, '#bfdbfe', 28), et('e2', 'B', 450, 290, '#e5e7eb', 28)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în desen nu vedem tot corpul. La piramida cu baza pătrat vedem doar două fețe laterale. Muchiile din spate le desenăm punctat. Când numărăm, le punem și pe ele la socoteală!', s: { obiecte: [fig('pir', PIRAMIDA({ varfuri: true }), 312, 150, 260), et('e1', '3 muchii ascunse, punctate', 312, 320, '#f8fafc', 22)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Bogdan face din carton o cutie-cadou în formă de cub, fără capac. Desenează tiparul pe carton, îl decupează și îl pliază. Privește tiparul lui.', s: { obiecte: [fig('tc', tipar(FARA_CAPAC, { cul: '#ef4444' }), 220, 170, 190), { k: 'cad', e: '🎁', m: 100, x: 470, y: 160 }] } },
  { c: 'B', q: { text: 'Din câte pătrate e făcut tiparul cutiei fără capac?', var: [5, 6, 4], corect: 5, bine: 'Corect! Un cub are șase fețe, dar capacul lipsește: șase minus unu egal cinci pătrate.', rau: 'Cubul are șase fețe. Fără capac, rămân șase minus unu, adică cinci pătrate.' } },
  { c: 'B', poza: 'arata', t: 'Corpurile geometrice sunt peste tot. Zarul și cubulețul de gheață sunt cuburi. Cartea e un paralelipiped. Piramidele din Egipt au baza pătrat. Conserva e un cilindru, cornetul e un con, iar portocala e aproape o sferă.', s: { obiecte: [{ k: 'o1', e: '🧊', m: 56, x: 62, y: 120, l: 'cub' }, { k: 'o2', e: '📕', m: 56, x: 162, y: 120, l: 'paralelipiped' }, { ...fig('o3', PIRAMIDA(), 280, 125, 100), l: 'piramidă' }, { k: 'o4', e: '🥫', m: 56, x: 390, y: 120, l: 'cilindru' }, { k: 'o5', e: '🍦', m: 56, x: 482, y: 120, l: 'con' }, { k: 'o6', e: '🍊', m: 56, x: 570, y: 120, l: 'sferă' }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O curiozitate pentru cercetători: la corpurile cu fețe plate, fețele plus vârfurile fac mereu cu doi mai mult decât muchiile. Verifică în tabel!', s: { obiecte: [], creta: ['cubul: 6 + 8 = 14,  12 + 2 = 14', 'piramida cu baza pătrat: 5 + 5 = 10,  8 + 2 = 10', 'piramida cu baza triunghi: 4 + 4 = 8,  6 + 2 = 8'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Am verificat și la paralelipiped: șase fețe plus opt vârfuri fac paisprezece, iar douăsprezece muchii plus doi fac tot paisprezece. Merge!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre corpurile geometrice.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Corpurile geometrice', randuri: ['Cubul și paralelipipedul: șase fețe, douăsprezece muchii, opt vârfuri.', 'Piramida are atâtea fețe laterale triunghiuri câte laturi are baza.', 'Cilindrul, conul și sfera au fețe curbe și se rostogolesc.', 'Tiparul cubului are șase pătrate, dar nu orice șase pătrate fac un cub.', 'Scheletul: bețișoarele sunt muchiile, bilele sunt vârfurile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cubul și paralelipipedul: 6 fețe, 12 muchii, 8 vârfuri. Piramida cu baza pătrat: 5 fețe, 8 muchii, 5 vârfuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte muchii are paralelipipedul dreptunghic?', null, 12, [8, 6], 'Patru sus, patru jos și patru în picioare.'),
    b('Ce formă au fețele laterale ale unei piramide?', null, 'triunghiuri', ['dreptunghiuri', 'cercuri'], 'Fețele laterale urcă și se întâlnesc în vârful piramidei.'),
    b('Care corp, culcat, se rostogolește drept înainte?', null, 'cilindrul', ['conul', 'piramida'], 'Gândește-te la un sucitor pe masă.'),
    // mediu
    e('Câte muchii are piramida cu baza triunghi?', null, 6, [4, 8], 'Trei muchii ale bazei și trei care urcă spre vârf.'),
    e('Câte bețișoare îți trebuie pentru scheletele a două piramide cu baza pătrat?', null, 16, [10, 13], 'O piramidă cu baza pătrat are opt muchii.'),
    e('Câte bile de plastilină îți trebuie pentru scheletul unui cub și al unei piramide cu baza pătrat?', null, 13, [12, 20], 'Cubul are opt vârfuri, piramida are cinci.'),
    // de gândire
    e('O piramidă are baza cu 6 laturi. Câte muchii are în total?', 'O piramidă are baza cu șase laturi. Câte muchii are în total?', 12, [6, 7], 'Muchiile bazei, plus câte o muchie laterală din fiecare vârf al bazei.'),
    e('Un tipar are 6 pătrate, în 2 rânduri a câte 3. Se pliază într-un cub?', 'Un tipar are șase pătrate, așezate în două rânduri a câte trei. Se pliază într-un cub?', 'nu', ['da'], 'Încearcă în minte: unele pătrate ajung unul peste altul.'),
  ];
}
