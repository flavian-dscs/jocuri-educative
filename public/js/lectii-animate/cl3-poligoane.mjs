// Matematică, clasa a III-a: Poligoanele (laturi, vârfuri, unghiuri; triunghi, patrulater, pentagon, hexagon), pătratul și dreptunghiul, cercul (centru). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-poligoane', titlu: 'Poligoanele și cercul', icon: '🔷', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-poligoane-cerc'] };
export const CAPITOLE = ['Pornim', 'Poligonul', 'Pătratul și dreptunghiul', 'Cercul', 'Regula'];

const svg = (corp, w = 200, h = 170) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, s, c = '#fde68a', m = 16) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
// un poligon din puncte; cu litere = numele vârfurilor, scrise puțin în afara figurii
const poli = (pts, { fill = '#3b82f6', litere = '', extra = '', w = 200, h = 170 } = {}) => {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  let s = `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" fill-opacity=".45" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`;
  [...litere].forEach((l, i) => {
    const [x, y] = pts[i], d = Math.hypot(x - cx, y - cy) || 1;
    s += txt((x + ((x - cx) / d) * 14).toFixed(1), (y + ((y - cy) / d) * 14 + 6).toFixed(1), l);
  });
  return svg(s + extra, w, h);
};
const regulat = (n, r = 66, start = -90) => Array.from({ length: n }, (_, i) => { const a = ((start + (360 / n) * i) * Math.PI) / 180; return [+(100 + r * Math.cos(a)).toFixed(1), +(88 + r * Math.sin(a)).toFixed(1)]; });
const TRI = [[100, 22], [176, 148], [24, 148]];
const F = {
  tri: (o) => poli(TRI, { fill: '#22c55e', ...o }),
  patrat: (o) => poli([[40, 28], [160, 28], [160, 148], [40, 148]], { fill: '#3b82f6', ...o }),
  pent: (o) => poli(regulat(5), { fill: '#a855f7', ...o }),
  hex: (o) => poli(regulat(6, 66, 0), { fill: '#f59e0b', ...o }),
  romb: (o) => poli([[30, 140], [120, 140], [170, 62], [80, 62]], { fill: '#ec4899', ...o }),
  dr: (o) => poli([[20, 40], [240, 40], [240, 140], [20, 140]], { fill: '#22c55e', w: 260, h: 170, ...o }),
};
const colt = (x, y, dx, dy) => `<path d="M${x + dx} ${y} V${y + dy} H${x}" fill="none" stroke="#f472b6" stroke-width="3"/>`;
const UNGHIURI_P = colt(40, 28, 14, 14) + colt(160, 28, -14, 14) + colt(160, 148, -14, -14) + colt(40, 148, 14, -14);
const CERC = svg(`<circle cx="100" cy="88" r="70" fill="#ef4444" fill-opacity=".45" stroke="#fff8dc" stroke-width="4"/><circle cx="100" cy="88" r="5" fill="#fde68a"/>${txt(92, 82, 'O')}`);
const CERC_RAZE = svg(`<circle cx="100" cy="88" r="70" fill="#ef4444" fill-opacity=".45" stroke="#fff8dc" stroke-width="4"/>${[0, 70, 150, 230, 300].map((g) => { const a = (g * Math.PI) / 180; return `<line x1="100" y1="88" x2="${(100 + 70 * Math.cos(a)).toFixed(1)}" y2="${(88 + 70 * Math.sin(a)).toFixed(1)}" stroke="#fde68a" stroke-width="3" stroke-dasharray="6 4"/>`; }).join('')}<circle cx="100" cy="88" r="5" fill="#fde68a"/>${txt(86, 114, 'O')}`);
const fig = (k, img, x = 312, y = 170, m = 300, w = 200, h = 170) => ({ k, img, x, y, m, h: Math.round((m * h) / w) });
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Cunoști deja pătratul, dreptunghiul, triunghiul și cercul. Azi aflăm ce au în comun primele trei: toate sunt poligoane.' },
  { c: 'C', poza: 'gandeste', t: 'Poligoane? Ce cuvânt ciudat! Seamănă cu un nume de dinozaur.', s: { obiecte: [fig('f1', F.tri(), 130, 170, 170), fig('f2', F.patrat(), 312, 170, 170), fig('f3', F.dr(), 500, 170, 200, 260, 170)] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Îți amintești linia frântă închisă? Figura pe care o înconjoară se numește poligon. Cuvântul vine din limba greacă și înseamnă o figură cu multe unghiuri.', s: { obiecte: [fig('f', F.pent(), 312, 170, 300)] } },
  { c: 'B', poza: 'arata', t: 'Orice poligon are laturi, vârfuri și unghiuri. Acesta se numește pentagon. Are cinci laturi, cinci vârfuri și cinci unghiuri. Vârfurile lui sunt A, B, C, D și E.', s: { obiecte: [fig('f', F.pent({ litere: 'ABCDE' }), 230, 175, 300), et('e1', '5 laturi', 500, 110), et('e2', '5 vârfuri', 500, 180), et('e3', '5 unghiuri', 500, 250)] } },
  { c: 'B', q: { text: 'Câte vârfuri are un triunghi?', var: [3, 4, 2], corect: 3, bine: 'Bravo! Triunghiul are trei vârfuri, trei laturi și trei unghiuri.', rau: 'Numără colțurile: A, B și C. Triunghiul are trei vârfuri.' }, s: { obiecte: [fig('f', F.tri({ litere: 'ABC' }), 312, 170, 300)] } },
  { c: 'B', poza: 'arata', t: 'Poligoanele primesc nume după câte laturi au. Triunghiul are trei, patrulaterul are patru, pentagonul cinci, iar hexagonul șase. Fagurii albinelor sunt hexagoane!', s: { obiecte: [fig('f1', F.tri(), 90, 150, 130), fig('f2', F.patrat(), 237, 150, 130), fig('f', F.pent(), 384, 150, 130), fig('f4', F.hex(), 531, 150, 130), et('e1', 'triunghi', 90, 255, '#bbf7d0', 18), et('e2', 'patrulater', 237, 255, '#bfdbfe', 18), et('e3', 'pentagon', 384, 255, '#e9d5ff', 18), et('e4', 'hexagon', 531, 255, '#fde68a', 18), { k: 'albina', e: '🐝', m: 50, x: 531, y: 320 }] } },
  { c: 'B', q: { text: 'Câte laturi are hexagonul?', var: [6, 5, 8], corect: 6, bine: 'Corect! Hexagonul are șase laturi, ca fagurele de miere.', rau: 'Numără laturile figurii: sunt șase. Hexagonul are șase laturi.' }, s: { obiecte: [fig('f4', F.hex(), 312, 170, 300)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pătratul și dreptunghiul sunt patrulatere speciale: au toate cele patru unghiuri drepte. Pătratul are, în plus, toate laturile egale.', s: { obiecte: [fig('f2', F.patrat({ extra: UNGHIURI_P + txt(100, 20, '4 cm') + txt(100, 166, '4 cm') + txt(18, 93, '4 cm', '#fde68a', 14) + txt(182, 93, '4 cm', '#fde68a', 14) }), 312, 175, 300)] } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are laturile de față egale, două câte două: două lungimi și două lățimi. Aici, lungimea are șase centimetri, iar lățimea are trei centimetri.', s: { obiecte: [fig('f3', F.dr({ extra: txt(130, 30, '6 cm') + txt(130, 162, '6 cm') + txt(46, 95, '3 cm', '#fde68a', 14) + txt(214, 95, '3 cm', '#fde68a', 14) }), 312, 175, 380, 260, 170), et('e1', 'lungime: 6 cm · lățime: 3 cm', 312, 355, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Un patrulater are 4 unghiuri drepte și toate laturile de 5 cm. Ce figură este?', rostit: 'Un patrulater are patru unghiuri drepte și toate laturile de câte cinci centimetri. Ce figură este?', var: ['pătrat', 'dreptunghi', 'triunghi'], corect: 'pătrat', bine: 'Bravo! Unghiuri drepte și laturi egale: este un pătrat.', rau: 'Când toate laturile sunt egale și toate unghiurile sunt drepte, figura este un pătrat.' }, s: { obiecte: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă împing un pătrat într-o parte, până se strâmbă? Mai este pătrat?', s: { obiecte: [fig('f5', F.romb(), 312, 170, 300)] } },
  { c: 'B', poza: 'arata', t: 'Nu! Laturile au rămas egale, dar unghiurile nu mai sunt drepte. Este tot un patrulater, dar are alt nume: romb. Pătratul trebuie să aibă și laturile egale, și unghiurile drepte.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cercul nu este poligon. El nu are laturi drepte și nici vârfuri. Este o linie curbă închisă.', s: { obiecte: [fig('f6', CERC, 312, 170, 300)] } },
  { c: 'B', poza: 'arata', t: 'Punctul din mijloc se numește centrul cercului. Toate punctele cercului sunt la fel de departe de centru. De aceea, cu un compas desenăm un cerc perfect.', s: { obiecte: [fig('f6', CERC_RAZE, 260, 170, 300), et('e1', 'centrul: O', 510, 140, '#fde68a'), et('e2', 'se desenează', 510, 210), et('e3', 'cu compasul', 510, 250)] } },
  { c: 'B', q: { text: 'Care figură nu este poligon?', var: ['cercul', 'triunghiul', 'pătratul'], corect: 'cercul', bine: 'Corect! Cercul nu are laturi drepte și nici vârfuri.', rau: 'Poligoanele au laturi drepte. Cercul este o linie curbă, deci nu este poligon.' }, s: { obiecte: [fig('f6', CERC, 130, 170, 170), fig('f1', F.tri(), 312, 170, 170), fig('f2', F.patrat(), 494, 170, 170)] } },
  { c: 'B', q: { text: 'Câte unghiuri drepte are un dreptunghi?', var: [4, 2, 0], corect: 4, bine: 'Bravo! Toate cele patru unghiuri ale dreptunghiului sunt drepte.', rau: 'Dreptunghiul are patru unghiuri și toate sunt drepte, ca la colțul foii.' }, s: { obiecte: [fig('f3', F.dr(), 312, 170, 340, 260, 170)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Poligonul are laturi drepte și vârfuri. Cercul e rotund și are un centru.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte numele poligoanelor și ce este cercul.', s: { obiecte: [], card: { titlu: '⭐ Poligoanele și cercul', randuri: ['Poligonul: figură închisă, cu laturi drepte.', 'Triunghi: 3 laturi. Patrulater: 4. Pentagon: 5. Hexagon: 6.', 'Cercul nu are laturi. Are un centru.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Triunghi: 3 laturi, patrulater: 4, pentagon: 5, hexagon: 6. Cercul nu e poligon.' });
  return [
    e('Câte laturi are un pentagon?', null, 5, [6, 4]),
    e('Câte vârfuri are un patrulater?', null, 4, [3, 5]),
    e('Un dreptunghi are laturile de 7 cm și 2 cm. Câte laturi de 7 cm are?', 'Un dreptunghi are lungimea de șapte centimetri și lățimea de doi centimetri. Câte laturi de șapte centimetri are?', 2, [1, 4]),
    e('Ce figură are toate laturile egale și toate unghiurile drepte?', null, 'pătratul', ['dreptunghiul', 'cercul']),
    e('Punctul din mijlocul cercului se numește…', 'Cum se numește punctul din mijlocul cercului?', 'centru', ['vârf', 'latură']),
    e('Câte laturi are un hexagon?', null, 6, [8, 5]),
  ];
}
