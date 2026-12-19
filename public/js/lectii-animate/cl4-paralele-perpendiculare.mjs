// Matematică, clasa a IV-a: Drepte paralele și drepte perpendiculare (intuitiv): paralele = nu se întâlnesc niciodată,
// distanța rămâne aceeași; concurente = se taie într-un punct; perpendiculare = se taie și formează unghiuri drepte
// (verificăm cu echerul); desenul cu echerul și rigla; exemple din jur: șinele, marginile caietului, colțul ușii, litera H. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-paralele-perpendiculare', titlu: 'Drepte paralele și drepte perpendiculare', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-paralele-perpendiculare'] };
export const CAPITOLE = ['Pornim', 'Drepte paralele', 'Drepte perpendiculare', 'În jurul nostru', 'Regula'];

// ---------- desenele (SVG); fiecare dreaptă are un nume (data-n), iar data-rel spune ce trebuie să fie paralel (||) sau perpendicular (|) ----------
const CRETA = '#fff8dc', GALBEN = '#fde68a', ALBASTRU = '#93c5fd', ROZ = '#f472b6';
const f1 = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
const fig = (corp, w, h, rel = '') => ({ src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${rel ? ` data-rel="${rel}"` : ''}>${corp}</svg>`)}`, w, h });
const pe = (k, F, x, y, m) => ({ k, img: F.src, x, y, m, h: Math.round((m * F.h) / F.w) });
const dr = (n, x1, y1, x2, y2, c = CRETA, g = 6) => `<line data-n="${n}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${g}" stroke-linecap="round"/>`;
const punct = (x, y, c = ROZ, r = 7) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}"/>`;
const txt = (x, y, s, c = GALBEN, m = 26) => `<text x="${f1(x)}" y="${f1(y + 9)}" font-size="${m}" font-family="Arial" font-weight="700" font-style="italic" fill="${c}" text-anchor="middle">${s}</text>`;
const unit = ([x, y]) => { const L = Math.hypot(x, y); return [x / L, y / L]; };
// pătrățelul unghiului drept în (x, y), între direcțiile u și v
const colt = (x, y, u, v, r = 18) => { const [a, b] = unit(u), [p, q] = unit(v); return `<path d="M${f1(x + a * r)} ${f1(y + b * r)} L${f1(x + (a + p) * r)} ${f1(y + (b + q) * r)} L${f1(x + p * r)} ${f1(y + q * r)}" fill="none" stroke="${ROZ}" stroke-width="3"/>`; };
// echerul: colțul drept în (x, y), o latură pe direcția u (lungime L1), cealaltă pe direcția v (lungime L2)
const echer = (x, y, u, v, L1 = 100, L2 = 100) => {
  const [a, b] = unit(u), [p, q] = unit(v);
  const P = [[x, y], [x + a * L1, y + b * L1], [x + p * L2, y + q * L2]];
  return `<path data-echer="${P.map(([i, j]) => `${f1(i)},${f1(j)}`).join(';')}" d="M${P.map(([i, j]) => `${f1(i)} ${f1(j)}`).join(' L')} Z" fill="#60a5fa" fill-opacity="0.35" stroke="#93c5fd" stroke-width="3"/>`;
};
const intersectie = ([x1, y1, x2, y2], [x3, y3, x4, y4]) => {
  const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4), a = x1 * y2 - y1 * x2, b = x3 * y4 - y3 * x4;
  return [(a * (x3 - x4) - (x1 - x2) * b) / d, (a * (y3 - y4) - (y1 - y2) * b) / d];
};

// șinele de tren: două șine paralele și traverse perpendiculare pe ele
const SINE = fig([35, 95, 155, 215, 275, 335].map((x, i) => dr(`t${i + 1}`, x, 50, x, 150, '#b45309', 14)).join('') + dr('s1', 10, 72, 350, 72, '#d1d5db', 9) + dr('s2', 10, 128, 350, 128, '#d1d5db', 9), 360, 200, 's1||s2;t1|s1;t6|s2;t1||t2;t2||t3;t3||t4;t4||t5;t5||t6');
// două drepte paralele; cu `dist`, și distanța dintre ele, măsurată în două locuri
const PARALELE = (dist = false) => fig(dr('a', 20, 60, 320, 60, GALBEN) + dr('b', 20, 150, 320, 150, ALBASTRU) + txt(330, 36, 'a') + txt(330, 126, 'b', ALBASTRU)
  + (dist ? [80, 250].map((x) => `<line x1="${x}" y1="66" x2="${x}" y2="144" stroke="${ROZ}" stroke-width="4" stroke-dasharray="8 6"/>${txt(x + 34, 96, '3 cm', ROZ, 20)}`).join('') : ''), 350, 200, 'a||b');
// perechi de paralele în alte poziții: în picioare și înclinate
const PAR_VERT = fig(dr('a', 60, 10, 60, 170, GALBEN) + dr('b', 140, 10, 140, 170, ALBASTRU), 200, 180, 'a||b');
const PAR_OBL = fig(dr('a', 10, 130, 130, 50, GALBEN) + dr('b', 70, 160, 190, 80, ALBASTRU), 200, 180, 'a||b');
// două drepte concurente, cu punctul de intersecție O
const CA = [20, 40, 320, 160], CB = [40, 190, 300, 30];
const CONCURENTE = (() => { const [x, y] = intersectie(CA, CB); return fig(dr('a', ...CA, GALBEN) + dr('b', ...CB, ALBASTRU) + punct(x, y) + txt(x, y + 26, 'O', ROZ), 340, 220, 'a x b'); })();
// două drepte perpendiculare (orizontală și verticală), cu cele patru unghiuri drepte; cu echerul, la cerere
const PERP = (cuEcher = false) => fig(dr('a', 20, 110, 320, 110, GALBEN) + dr('b', 170, 10, 170, 210, ALBASTRU)
  + (cuEcher ? echer(170, 110, [1, 0], [0, -1], 110, 90) : '') + colt(170, 110, [1, 0], [0, -1]) + colt(170, 110, [-1, 0], [0, -1]) + colt(170, 110, [-1, 0], [0, 1]) + colt(170, 110, [1, 0], [0, 1])
  + txt(330, 88, 'a') + txt(192, 18, 'b', ALBASTRU), 350, 220, 'a|b');
// perpendiculare înclinate: direcțiile (3, 1) și (1, −3); se taie în (170, 110)
const PERP_OBL = fig(dr('a', 20, 60, 320, 160, GALBEN) + dr('b', 200, 20, 140, 200, ALBASTRU) + colt(170, 110, [3, 1], [1, -3]) + punct(170, 110, ROZ, 6), 340, 220, 'a|b');
// desenăm perpendiculara pe d în punctul A, cu echerul
const DESEN_PERP = (gata) => fig(dr('d', 20, 170, 320, 170) + echer(150, 170, [1, 0], [0, -1], 110, 130) + (gata ? dr('p', 150, 195, 150, 15, GALBEN) + colt(150, 170, [1, 0], [0, -1]) : '') + punct(150, 170) + txt(130, 192, 'A', ROZ) + txt(310, 145, 'd', CRETA), 340, 220, gata ? 'd|p' : '');
// desenăm paralela: rigla stă pe loc (marginea r), echerul alunecă pe ea de pe dreapta a până sus, unde trasăm b
const RIGLA = '<rect x="36" y="10" width="28" height="210" rx="3" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>' + Array.from({ length: 10 }, (_, i) => `<line x1="36" y1="${20 + i * 20}" x2="${i % 5 ? 46 : 52}" y2="${20 + i * 20}" stroke="#92400e" stroke-width="2"/>`).join('');
const DESEN_PAR = (gata) => fig(RIGLA + dr('r', 64, 10, 64, 220, '#92400e', 2) + dr('a', 20, 150, 330, 150) + txt(320, 126, 'a', CRETA)
  + (gata ? `<path d="M64 150 L184 150 L64 215 Z" fill="none" stroke="#93c5fd" stroke-width="3" stroke-dasharray="8 6"/>` + `<path d="M215 138 V82 M205 96 L215 80 L225 96" fill="none" stroke="${ROZ}" stroke-width="4" stroke-linecap="round"/>` + echer(64, 60, [1, 0], [0, 1], 120, 65) + dr('b', 20, 60, 330, 60, GALBEN) + txt(320, 36, 'b')
    : echer(64, 150, [1, 0], [0, 1], 120, 65)), 340, 230, gata ? 'a||b;a|r;b|r' : 'a|r');
// caietul: marginile de sus și de jos (galbene) sunt paralele, cele laterale (albastre) la fel; în colțuri, unghiuri drepte
const CAIET = fig('<rect x="40" y="30" width="220" height="160" fill="#fffbea" fill-opacity="0.15"/>' + [70, 100, 130, 160].map((y) => `<line x1="48" y1="${y}" x2="252" y2="${y}" stroke="#cbd5e1" stroke-width="2"/>`).join('')
  + dr('sus', 40, 30, 260, 30, GALBEN) + dr('jos', 40, 190, 260, 190, GALBEN) + dr('st', 40, 30, 40, 190, ALBASTRU) + dr('dr', 260, 30, 260, 190, ALBASTRU)
  + colt(40, 30, [1, 0], [0, 1]) + colt(260, 30, [-1, 0], [0, 1]) + colt(40, 190, [1, 0], [0, -1]) + colt(260, 190, [-1, 0], [0, -1]), 300, 220, 'sus||jos;st||dr;sus|st;sus|dr;jos|st;jos|dr');
// litera H din trei segmente: două paralele și unul perpendicular pe ele
const LITERA_H = fig(dr('v1', 30, 20, 30, 180, CRETA, 14) + dr('v2', 110, 20, 110, 180, CRETA, 14) + dr('m', 30, 100, 110, 100, CRETA, 14), 140, 200, 'v1||v2;m|v1;m|v2');
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 20, x: 515, y: 70 + i * 62 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm cum pot sta două drepte una față de alta. Unele nu se întâlnesc niciodată, altele se taie și formează colțuri drepte. Le găsim peste tot în jurul nostru.' },
  { c: 'C', poza: 'gandeste', t: 'Ca șinele de tren? Merg una lângă alta kilometri întregi și nu se ating niciodată.', s: { obiecte: [{ k: 'tren', e: '🚆', m: 70, x: 312, y: 60 }, pe('sine', SINE, 312, 220, 420)] } },

  // Drepte paralele
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact așa! Două drepte desenate pe aceeași foaie, care nu se întâlnesc niciodată, oricât le-am prelungi, se numesc drepte paralele. Dreapta a este paralelă cu dreapta b.', s: { obiecte: [pe('f', PARALELE(), 200, 170, 350), et('e1', 'a și b: paralele', 500, 170, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Cum le recunoaștem? Distanța dintre două drepte paralele rămâne mereu aceeași. Dacă o măsurăm cu rigla în două locuri diferite, găsim aceeași lungime.', s: { obiecte: [pe('f', PARALELE(true), 200, 170, 350), et('e1', 'aceeași distanță', 500, 170, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Dreptele paralele nu stau doar culcate. Pot sta în picioare sau înclinate. Important este să nu se întâlnească niciodată.', s: { obiecte: [pe('f', PARALELE(), 110, 170, 190), pe('f2', PAR_VERT, 312, 170, 180), pe('f3', PAR_OBL, 512, 170, 180)] } },
  { c: 'B', q: { text: 'Câte puncte comune au două drepte paralele?', var: ['niciunul', 'unul', 'două'], corect: 'niciunul', bine: 'Corect! Dreptele paralele nu se ating nicăieri, deci nu au niciun punct comun.', rau: 'Dreptele paralele nu se întâlnesc niciodată, oricât le-am prelungi. Nu au niciun punct comun.' } },
  { c: 'B', poza: 'arata', t: 'Dacă două drepte se întâlnesc, ele se taie într-un singur punct. Spunem că sunt drepte concurente. Punctul în care se taie este punctul lor de intersecție.', s: { obiecte: [pe('f', CONCURENTE, 190, 180, 320), et('e1', 'a și b: concurente', 490, 140, '#fde68a', 18), et('e2', 'O: punct de intersecție', 490, 220, '#fbcfe8', 18)] } },
  { c: 'B', q: { text: 'Două drepte se taie într-un punct. Cum se numesc?', var: ['concurente', 'paralele'], corect: 'concurente', bine: 'Bravo! Dreptele care se taie într-un punct sunt concurente.', rau: 'Paralelele nu se întâlnesc deloc. Dreptele care se taie într-un punct se numesc concurente.' } },

  // Drepte perpendiculare
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele drepte concurente sunt speciale: se taie și formează un unghi drept, ca un colț de caiet. Ele se numesc drepte perpendiculare. În jurul punctului se formează chiar patru unghiuri drepte.', s: { obiecte: [pe('f', PERP(), 185, 180, 330), et('e1', 'a și b: perpendiculare', 490, 140, '#fde68a', 18), et('e2', '4 unghiuri drepte', 490, 220, '#fbcfe8', 20)] } },
  { c: 'B', poza: 'arata', t: 'Verificăm cu echerul. Punem colțul drept al echerului în punctul de intersecție și o latură a lui pe dreapta a. Dacă dreapta b se suprapune pe cealaltă latură, dreptele sunt perpendiculare.', s: { obiecte: [pe('f', PERP(true), 200, 180, 350), { k: 'ech', e: '📐', m: 80, x: 500, y: 180 }] } },
  { c: 'B', q: { text: 'Ce fel de unghiuri formează două drepte perpendiculare?', var: ['drepte', 'ascuțite', 'obtuze'], corect: 'drepte', bine: 'Corect! Dreptele perpendiculare formează patru unghiuri drepte, ca patru colțuri de caiet.', rau: 'Perpendiculare înseamnă că se taie în unghi drept. Toate cele patru unghiuri sunt drepte.' } },
  { c: 'B', poza: 'arata', t: 'Desenăm o perpendiculară pe dreapta d, în punctul A. Așezăm echerul cu o latură pe dreaptă și cu colțul drept în A. Apoi trasăm linia de-a lungul celeilalte laturi a echerului.', s: { obiecte: [pe('f', DESEN_PERP(true), 200, 190, 340), ...pasi(['1. latura pe d', '2. colțul în A', '3. trasăm'])] } },
  { c: 'B', poza: 'arata', t: 'Paralela o desenăm cu rigla și echerul. Punem echerul cu o latură pe dreapta a și lipim rigla de cealaltă latură. Ținem rigla pe loc, alunecăm echerul în sus și trasăm dreapta b.', s: { obiecte: [pe('f', DESEN_PAR(true), 200, 200, 330), ...pasi(['1. echerul pe a', '2. rigla lipită', '3. alunecăm', '4. trasăm b'])] } },
  { c: 'B', q: { text: 'Ce fel de drepte sunt acestea?', var: ['perpendiculare', 'paralele'], corect: 'perpendiculare', bine: 'Bravo! Deși stau înclinate, se taie și formează un unghi drept. Sunt perpendiculare.', rau: 'Dreptele se taie, iar pătrățelul arată un unghi drept. Chiar dacă stau înclinate, sunt perpendiculare.' }, s: { obiecte: [pe('f', PERP_OBL, 312, 180, 360)] } },

  // În jurul nostru
  { cap: 3, c: 'B', poza: 'arata', t: 'Uită-te la caiet. Marginea de sus și cea de jos sunt paralele, la fel cele două margini laterale. Marginea de sus și cea din stânga se întâlnesc în colț și sunt perpendiculare.', s: { obiecte: [pe('f', CAIET, 170, 190, 300), et('e1', 'galbene: paralele', 470, 120, '#fde68a', 20), et('e2', 'albastre: paralele', 470, 190, '#bfdbfe', 20), et('e3', 'colțuri: perpendiculare', 470, 260, '#fbcfe8', 20)] } },
  { c: 'B', q: { text: 'Marginea de sus și marginea din dreapta a caietului sunt…', rostit: 'Cum sunt marginea de sus și marginea din dreapta a caietului?', var: ['perpendiculare', 'paralele'], corect: 'perpendiculare', bine: 'Corect! Se întâlnesc în colțul caietului și formează un unghi drept.', rau: 'Cele două margini se întâlnesc în colț, unde e un unghi drept. Deci sunt perpendiculare.' } },
  { c: 'B', poza: 'arata', t: 'Și în jurul nostru: șinele de tren sunt paralele, iar traversele de lemn sunt perpendiculare pe șine. Liniile din caiet și dungile trecerii de pietoni sunt paralele. Tocul ușii face colțuri drepte.', s: { obiecte: [pe('sine', SINE, 220, 170, 380), { k: 'usa', e: '🚪', m: 80, x: 520, y: 110 }, { k: 'caiet', e: '📒', m: 70, x: 520, y: 240 }] } },
  { c: 'B', q: { text: 'În litera H, cele două linii lungi sunt…', rostit: 'Cum sunt cele două linii lungi ale literei H?', var: ['paralele', 'perpendiculare', 'concurente'], corect: 'paralele', bine: 'Bravo! Cele două linii lungi stau în picioare, una lângă alta, și nu se întâlnesc. Sunt paralele.', rau: 'Liniile lungi ale literei H stau una lângă alta și nu se ating niciodată. Sunt paralele.' }, s: { obiecte: [pe('H', LITERA_H, 312, 180, 170)] } },
  { c: 'C', poza: 'bucuros', t: 'Iar linia din mijloc a literei H este perpendiculară pe amândouă! Face colțuri drepte cu ele.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine observat! Când o dreaptă este perpendiculară pe două drepte paralele, face unghiuri drepte cu fiecare dintre ele, ca o traversă cu cele două șine.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum pot sta două drepte.', s: { obiecte: [], card: { titlu: '⭐ Drepte paralele și perpendiculare', randuri: ['Paralele: nu se întâlnesc niciodată.', 'Concurente: se taie într-un punct.', 'Perpendiculare: se taie și formează unghiuri drepte.', 'Verificăm și desenăm cu echerul și rigla.', 'Caietul: margini opuse paralele, alăturate perpendiculare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Paralelele nu se întâlnesc niciodată. Perpendicularele se taie și formează unghiuri drepte, pe care le verificăm cu echerul.' });
  return [
    e('Două drepte care nu se întâlnesc niciodată sunt…', 'Cum se numesc două drepte care nu se întâlnesc niciodată?', 'paralele', ['perpendiculare', 'concurente']),
    e('Două drepte care se taie și formează un unghi drept sunt…', 'Cum se numesc două drepte care se taie și formează un unghi drept?', 'perpendiculare', ['paralele', 'egale']),
    e('Cu ce verificăm dacă două drepte sunt perpendiculare?', null, 'cu echerul', ['cu compasul', 'cu ceasul']),
    e('Liniile din caietul de matematică, cele orizontale, sunt între ele…', 'Cum sunt între ele liniile orizontale din caietul de matematică?', 'paralele', ['perpendiculare', 'concurente']),
    e('Câte unghiuri drepte formează două drepte perpendiculare?', null, 4, [1, 2]),
    e('În litera T, cele două linii sunt…', 'Cum sunt cele două linii ale literei T?', 'perpendiculare', ['paralele']),
  ];
}
