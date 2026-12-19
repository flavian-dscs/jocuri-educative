// Matematică, clasa a IV-a: Corpurile geometrice – cub, paralelipiped, piramidă, cilindru, sferă, con: fețe, muchii, vârfuri
// (cubul și paralelipipedul 6/12/8, piramida cu baza pătrat 5/8/5); corpurile cu fețe curbe se rostogolesc (sfera în orice
// direcție, cilindrul drept înainte, conul în cerc); corpurile din jur; desfășurarea (tiparul) cubului și a piramidei;
// construcția scheletului din bețișoare și plastilină. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-corpuri-geometrice', titlu: 'Corpuri geometrice: cub, paralelipiped, piramidă, cilindru, sferă, con', icon: '🔺', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-corpuri-geometrice'] };
export const CAPITOLE = ['Pornim', 'Fețe, muchii, vârfuri', 'Se rostogolesc?', 'Tipare și schelete', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const CRETA = '#fff8dc';
// o muchie: plină dacă se vede, punctată dacă e ascunsă
const muchie = (p, q, ascunsa = false, c = CRETA, w = 3.5) => `<line class="mu" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${ascunsa ? 2 : w}" stroke-linecap="round"${ascunsa ? ' stroke-dasharray="5 5"' : ''}/>`;
const varf = ([x, y], c = '#fde68a', r = 6) => `<circle class="va" cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const poli = (pts, cul, op) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${cul}" fill-opacity="${op}"/>`;

// cub sau paralelipiped în perspectivă: fața din față A B C D, fața din spate E F G H (E, colțul din spate-jos, e ascuns)
const cutie = (l, h, { varfuri = false, cul = '#3b82f6' } = {}) => {
  const x0 = 20, y0 = 46, dx = 38, dy = -28;
  const A = [x0, y0 + h], B = [x0 + l, y0 + h], C = [x0 + l, y0], D = [x0, y0];
  const [E, F, G, H] = [A, B, C, D].map(([x, y]) => [x + dx, y + dy]);
  let s = poli([A, B, C, D], cul, 0.6) + poli([D, C, G, H], cul, 0.35) + poli([B, F, G, C], cul, 0.25);
  s += muchie(A, E, true) + muchie(E, F, true) + muchie(E, H, true);
  s += [[A, B], [B, C], [C, D], [D, A], [D, H], [C, G], [H, G], [G, F], [B, F]].map(([p, q]) => muchie(p, q)).join('');
  if (varfuri) s += [A, B, C, D, E, F, G, H].map((p) => varf(p)).join('');
  return svg(s, x0 + l + dx + 20, y0 + h + 20);
};
const CUB = (o) => cutie(90, 90, o);
const PAR = (o) => cutie(150, 70, { cul: '#a855f7', ...o });
// piramida cu baza pătrat: baza A B C D (D, în spate, e ascuns), vârful E
const PA = [20, 150], PB = [140, 150], PC = [185, 115], PD = [65, 115], PE = [102, 18];
const PIRAMIDA = ({ varfuri = false, baza = false } = {}) => {
  let s = (baza ? poli([PA, PB, PC, PD], '#f472b6', 0.75) : '') + poli([PE, PA, PB], '#f59e0b', 0.7) + poli([PE, PB, PC], '#f59e0b', 0.45);
  s += muchie(PA, PD, true) + muchie(PD, PC, true) + muchie(PD, PE, true);
  s += [[PA, PB], [PB, PC], [PE, PA], [PE, PB], [PE, PC]].map(([p, q]) => muchie(p, q)).join('');
  if (varfuri) s += [PA, PB, PC, PD, PE].map((p) => varf(p)).join('');
  return svg(s, 205, 170);
};
// scheletul piramidei: bețișoare (muchiile) și bile de plastilină (vârfurile)
const SCHELET = svg([[PA, PB], [PB, PC], [PC, PD], [PD, PA], [PE, PA], [PE, PB], [PE, PC], [PE, PD]].map(([p, q]) => muchie(p, q, false, '#d6a35c', 5)).join('') + [PA, PB, PC, PD, PE].map((p) => varf(p, '#22c55e', 9)).join(''), 205, 170);
const CILINDRU = svg('<rect x="40" y="26" width="80" height="88" fill="#16a34a"/><ellipse cx="80" cy="114" rx="40" ry="13" fill="#16a34a"/><ellipse cx="80" cy="26" rx="40" ry="13" fill="#86efac"/>', 160, 140);
const CON = svg('<polygon points="80,10 38,112 122,112" fill="#f59e0b"/><ellipse cx="80" cy="112" rx="42" ry="13" fill="#d97706"/><circle cx="80" cy="10" r="5" fill="#fde68a"/>', 160, 140);
const SFERA = svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="80" cy="70" r="56" fill="url(#g)"/>', 160, 140);
// tiparul cubului: pătratele [coloană, rând]
const T = 44;
const tipar = (celule, cul = '#3b82f6') => {
  const W = Math.max(...celule.map(([c]) => c)) + 1, H = Math.max(...celule.map(([, r]) => r)) + 1;
  return svg(celule.map(([c, r]) => `<rect class="fa" x="${6 + c * T}" y="${6 + r * T}" width="${T}" height="${T}" fill="${cul}" fill-opacity=".75" stroke="${CRETA}" stroke-width="3"/>`).join(''), W * T + 12, H * T + 12);
};
const TIPAR_SCARA = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]]; // o desfășurare a cubului, în trepte
// tiparul piramidei cu baza pătrat: pătratul din mijloc și câte un triunghi pe fiecare latură
const TIPAR_PIRAMIDA = (() => {
  const a = 60, x = 60, y = 60, v = 52, tr = (pts) => `<polygon class="tr" points="${pts.map((p) => p.join(',')).join(' ')}" fill="#f59e0b" fill-opacity=".75" stroke="${CRETA}" stroke-width="3" stroke-linejoin="round"/>`;
  return svg(`<rect class="fa" x="${x}" y="${y}" width="${a}" height="${a}" fill="#f472b6" fill-opacity=".8" stroke="${CRETA}" stroke-width="3"/>`
    + tr([[x, y], [x + a, y], [x + a / 2, y - v]]) + tr([[x, y + a], [x + a, y + a], [x + a / 2, y + a + v]])
    + tr([[x, y], [x, y + a], [x - v, y + a / 2]]) + tr([[x + a, y], [x + a, y + a], [x + a + v, y + a / 2]]), 180, 180);
})();

const fig = (k, img, x = 312, y = 170, m = 260) => {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return { k, img, x, y, m, h: Math.round((m * h) / w) };
};
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
// cele șase corpuri, pe două rânduri
const SASE = [
  { ...fig('cub', CUB(), 110, 95, 130), l: 'cubul' }, { ...fig('par', PAR(), 312, 95, 170), l: 'paralelipipedul' }, { ...fig('pir', PIRAMIDA(), 514, 95, 140), l: 'piramida' },
  { ...fig('cil', CILINDRU, 110, 265, 120), l: 'cilindrul' }, { ...fig('con', CON, 312, 265, 120), l: 'conul' }, { ...fig('sfera', SFERA, 514, 265, 120), l: 'sfera' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai cercetat cubul, paralelipipedul, cilindrul, conul și sfera. Azi întâlnim un corp nou, piramida, și învățăm să construim corpuri din tipare și din bețișoare.' },
  { c: 'C', poza: 'gandeste', t: 'Piramida? Ca piramidele din Egipt?' },
  { c: 'B', poza: 'arata', t: 'Chiar așa! Piramidele din Egipt au exact această formă. Iată toate cele șase corpuri geometrice pe care le studiem în clasa a patra.', s: { obiecte: SASE } },

  // Fețe, muchii, vârfuri
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Cubul are șase fețe, douăsprezece muchii și opt vârfuri, iar toate fețele lui sunt pătrate egale. Paralelipipedul dreptunghic are tot atâtea, dar fețele lui sunt dreptunghiuri.', s: { obiecte: [fig('cub', CUB({ varfuri: true }), 170, 160, 210), fig('par', PAR({ varfuri: true }), 450, 165, 270), et('e1', '6 fețe, 12 muchii, 8 vârfuri', 312, 320, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Ce corp are toate fețele dreptunghiuri, ca o cărămidă?', var: ['paralelipipedul', 'cubul', 'piramida'], corect: 'paralelipipedul', bine: 'Corect! Cărămida și cutia de pantofi sunt paralelipipede dreptunghice: șase fețe dreptunghiuri.', rau: 'Cubul are fețe pătrate, iar piramida are fețe triunghiuri. Cărămida, cu fețe dreptunghiuri, este un paralelipiped.' }, s: { obiecte: [{ k: 'car', e: '🧱', m: 120, x: 312, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Acum, piramida. Ea stă pe o față numită bază. Celelalte fețe sunt triunghiuri care urcă și se întâlnesc sus, într-un singur vârf. Piramida noastră are baza un pătrat, colorat cu roz.', s: { obiecte: [fig('pir', PIRAMIDA({ baza: true }), 312, 160, 250), et('e1', 'baza: un pătrat', 130, 300, '#fbcfe8'), et('e2', 'fețele laterale: triunghiuri', 450, 300, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Numărăm. O bază și patru triunghiuri fac cinci fețe. Patru muchii la bază și patru care urcă spre vârf fac opt muchii. Patru vârfuri jos și unul sus fac cinci vârfuri.', s: { obiecte: [fig('pir', PIRAMIDA({ varfuri: true }), 312, 120, 220)], creta: ['fețe: 1 + 4 = 5', 'muchii: 4 + 4 = 8', 'vârfuri: 4 + 1 = 5'], cretaY: 245 } },
  { c: 'B', q: { text: 'Câte muchii are piramida cu baza pătrat?', var: [8, 5, 12], corect: 8, bine: 'Bravo! Patru muchii la bază și patru care urcă spre vârf: opt muchii.', rau: 'Numărăm pe rând: patru muchii la bază, apoi patru care urcă spre vârf. Patru plus patru egal opt.' }, s: { obiecte: [fig('pir', PIRAMIDA(), 312, 160, 250)], creta: [] } },

  // Se rostogolesc?
  { cap: 2, c: 'B', poza: 'arata', t: 'Cilindrul, conul și sfera au fețe curbe. Cilindrul are două baze, două cercuri egale. Conul are o bază, un cerc, și un vârf. Sfera are o singură față, curbă, fără muchii și fără vârfuri.', s: { obiecte: [fig('cil', CILINDRU, 120, 150, 160), fig('con', CON, 312, 150, 160), fig('sfera', SFERA, 504, 150, 160), et('e1', '2 baze', 120, 280, '#bbf7d0'), et('e2', 'o bază, un vârf', 312, 280, '#fde68a'), et('e3', 'nicio muchie', 504, 280, '#fecaca')] } },
  { c: 'B', poza: 'arata', t: 'Pe o față curbă, corpul se rostogolește. Sfera se rostogolește în orice direcție. Cilindrul culcat merge drept înainte. Conul culcat se rostogolește în cerc, în jurul vârfului său.', s: { obiecte: [fig('sfera', SFERA, 120, 150, 140), fig('cil', CILINDRU, 312, 150, 140), fig('con', CON, 504, 150, 140), et('e1', 'în orice direcție', 120, 270, '#fecaca'), et('e2', 'drept înainte', 312, 270, '#bbf7d0'), et('e3', 'în cerc', 504, 270, '#fde68a')] } },
  { c: 'C', poza: 'gandeste', t: 'Iar cubul, paralelipipedul și piramida doar alunecă sau se răstoarnă, pentru că au numai fețe plate!' },
  { c: 'B', q: { text: 'Care corp, culcat pe o parte, se rostogolește în cerc?', var: ['conul', 'cilindrul', 'cubul'], corect: 'conul', bine: 'Corect! Vârful conului stă pe loc, iar baza lui se rostogolește în jurul lui, ca un compas.', rau: 'Cilindrul culcat merge drept înainte, iar cubul nu se rostogolește. Conul se rotește în cerc, în jurul vârfului.' } },
  { c: 'B', poza: 'arata', t: 'Corpurile sunt peste tot în jurul nostru. Zarul e un cub, cartea e un paralelipiped, conserva e un cilindru, cornetul e un con, iar mingea e o sferă.', s: { obiecte: [{ k: 'o1', e: '🎲', m: 64, x: 72, y: 150, l: 'cub' }, { k: 'o2', e: '📕', m: 64, x: 192, y: 150, l: 'paralelipiped' }, { k: 'o3', e: '🥫', m: 64, x: 312, y: 150, l: 'cilindru' }, { k: 'o4', e: '🍦', m: 64, x: 432, y: 150, l: 'con' }, { k: 'o5', e: '⚽', m: 64, x: 552, y: 150, l: 'sferă' }] } },
  { c: 'B', q: { text: '🎄 Un brăduț de Crăciun, privit de departe, seamănă cu un…', rostit: 'Un brăduț de Crăciun, privit de departe, seamănă cu un corp geometric. Cu care?', var: ['con', 'cilindru', 'cub'], corect: 'con', bine: 'Bravo! Brăduțul e lat jos, ca baza rotundă a unui con, și ascuțit sus, ca vârful conului.', rau: 'Brăduțul e rotund și lat jos, iar sus se termină cu un vârf. Așa arată un con.' } },

  // Tipare și schelete
  { cap: 3, c: 'B', poza: 'arata', t: 'Desfășurarea unui corp este tiparul lui: figura plană pe care o decupăm din carton și o pliem ca să obținem corpul. Cubul are mai multe tipare. Anul trecut ai văzut crucea. Iată unul nou, în trepte: tot șase pătrate egale.', s: { obiecte: [fig('cub', CUB(), 160, 170, 190), fig('tip', tipar(TIPAR_SCARA), 440, 170, 230)] } },
  { c: 'B', poza: 'arata', t: 'Tiparul piramidei cu baza pătrat este un pătrat cu câte un triunghi pe fiecare latură, ca o stea. Când ridicăm triunghiurile, vârfurile lor se întâlnesc sus și formează vârful piramidei.', s: { obiecte: [fig('pir', PIRAMIDA({ baza: true }), 160, 170, 210), fig('tip', TIPAR_PIRAMIDA, 440, 170, 230)] } },
  { c: 'B', q: { text: 'Din ce figuri e făcut tiparul piramidei cu baza pătrat?', var: ['pătrat și patru triunghiuri', 'șase pătrate', 'două cercuri'], corect: 'pătrat și patru triunghiuri', bine: 'Corect! Pătratul devine baza, iar cele patru triunghiuri devin fețele laterale.', rau: 'Piramida are o bază pătrată și patru fețe triunghiuri. Tiparul are aceleași fețe, întinse pe masă: un pătrat și patru triunghiuri.' } },
  { c: 'B', poza: 'arata', t: 'Putem construi și scheletul unui corp, din bețișoare și bile de plastilină. Fiecare bețișor este o muchie, iar fiecare bilă este un vârf. Iată scheletul piramidei: opt bețișoare și cinci bile.', s: { obiecte: [fig('sch', SCHELET, 312, 160, 260)] } },
  { c: 'B', q: { text: 'Câte bețișoare îți trebuie pentru scheletul unui cub?', var: [12, 8, 6], corect: 12, bine: 'Bravo! Cubul are douăsprezece muchii, deci douăsprezece bețișoare.', rau: 'Fiecare bețișor e o muchie. Cubul are douăsprezece muchii: patru sus, patru jos și patru în picioare.' }, s: { obiecte: [fig('cub', CUB({ varfuri: true }), 312, 160, 230)] } },
  { c: 'C', poza: 'bucuros', t: 'Și opt bile de plastilină, câte una pentru fiecare vârf al cubului!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre corpurile geometrice.', s: { obiecte: [], card: { titlu: '⭐ Corpurile geometrice', randuri: ['Cubul și paralelipipedul: șase fețe, douăsprezece muchii, opt vârfuri.', 'Piramida cu baza pătrat: cinci fețe, opt muchii, cinci vârfuri.', 'Sfera, cilindrul și conul au fețe curbe și se rostogolesc.', 'Desfășurarea este tiparul din care pliem corpul.', 'Scheletul: bețișoarele sunt muchiile, bilele sunt vârfurile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cubul și paralelipipedul: 6 fețe, 12 muchii, 8 vârfuri. Piramida cu baza pătrat: 5 fețe, 8 muchii, 5 vârfuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte vârfuri are piramida cu baza pătrat?', null, 5, [4, 8], 'Patru vârfuri la bază și unul sus.'),
    e('Câte fețe are paralelipipedul dreptunghic?', null, 6, [4, 8], 'Sus, jos, în față, în spate, în stânga și în dreapta.'),
    e('Care corp se rostogolește în orice direcție?', null, 'sfera', ['cilindrul', 'conul'], 'Gândește-te la o minge.'),
    e('Ce formă au fețele laterale ale piramidei?', null, 'triunghiuri', ['pătrate', 'cercuri'], 'Fețele laterale urcă și se întâlnesc într-un vârf.'),
    e('Câte bile de plastilină îți trebuie pentru scheletul unei piramide cu baza pătrat?', null, 5, [8, 4], 'Fiecare bilă este un vârf al piramidei.'),
    e('📦 O cutie de pantofi are forma unui…', 'O cutie de pantofi are forma unui corp geometric. Care?', 'paralelipiped', ['cub', 'cilindru'], 'Fețele cutiei sunt dreptunghiuri.'),
  ];
}
