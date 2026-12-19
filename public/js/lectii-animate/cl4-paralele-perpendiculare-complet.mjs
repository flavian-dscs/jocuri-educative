// Matematică, clasa a IV-a (varianta Completă): Drepte paralele și drepte perpendiculare, pe larg: două drepte pe aceeași
// foaie se taie într-un singur punct sau deloc; termenii exacți (paralele, concurente, punct de intersecție, perpendiculare,
// scrierea a ∥ b și a ⊥ b), segmente paralele și perpendiculare (laturile dreptunghiului), desenul perpendicularei (și dintr-un
// punct exterior) și al paralelei cu rigla și echerul, două drepte perpendiculare pe aceeași dreaptă sunt paralele; capcanele
// (drepte care nu se ating pe desen, dar se taie prelungite; perpendiculare înclinate; segmente paralele de lungimi diferite);
// poziția obiectelor (raftul, masa), harta străzilor, literele E, Z, L. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-paralele-perpendiculare-complet', baza: 'cl4-paralele-perpendiculare', titlu: 'Drepte paralele și drepte perpendiculare', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-paralele-perpendiculare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 20, x: 515, y: 70 + i * 62 }));

// perpendiculara dintr-un punct B, care nu e pe dreapta d: echerul alunecă pe d până când latura lui atinge B
const DESEN_PERP_B = (gata) => fig(dr('d', 20, 170, 320, 170) + '<path d="M90 170 L190 170 L90 40 Z" fill="none" stroke="#93c5fd" stroke-width="3" stroke-dasharray="8 6"/>'
  + `<path d="M120 200 H180 M166 190 L182 200 L166 210" fill="none" stroke="${ROZ}" stroke-width="4" stroke-linecap="round"/>` + echer(200, 170, [1, 0], [0, -1], 100, 130)
  + (gata ? dr('p', 200, 195, 200, 25, GALBEN) + colt(200, 170, [1, 0], [0, -1]) : '') + punct(200, 60) + txt(222, 52, 'B', ROZ) + txt(310, 145, 'd', CRETA), 340, 220, gata ? 'd|p' : '');
// aceleași perpendiculare înclinate, cu echerul așezat pe ele
const PERP_OBL_E = fig(dr('a', 20, 60, 320, 160, GALBEN) + dr('b', 200, 20, 140, 200, ALBASTRU) + echer(170, 110, [3, 1], [1, -3], 110, 90) + colt(170, 110, [3, 1], [1, -3]) + punct(170, 110, ROZ, 6), 340, 220, 'a|b');
// capcana: două drepte care pe desen nu se ating, dar se apropie; prelungite, se taie (în x = 520)
const TA = [20, 50, 320, 70], TB = [20, 150, 320, 110];
const CAPCANA = (prelungite) => {
  const [x, y] = intersectie(TA, TB);
  return fig(dr('a', ...TA, GALBEN) + dr('b', ...TB, ALBASTRU)
    + `<line x1="50" y1="58" x2="50" y2="140" stroke="${ROZ}" stroke-width="4" stroke-dasharray="8 6"/><line x1="290" y1="74" x2="290" y2="108" stroke="${ROZ}" stroke-width="4" stroke-dasharray="8 6"/>`
    + (prelungite ? `<line x1="320" y1="70" x2="${f1(x)}" y2="${f1(y)}" stroke="${GALBEN}" stroke-width="5" stroke-dasharray="10 8"/><line x1="320" y1="110" x2="${f1(x)}" y2="${f1(y)}" stroke="${ALBASTRU}" stroke-width="5" stroke-dasharray="10 8"/>${punct(x, y, ROZ, 9)}` : ''), 560, 200, 'a x b');
};
// două segmente paralele, de lungimi diferite
const SEG_PAR = fig(dr('s1', 30, 140, 280, 40, GALBEN) + dr('s2', 130, 190, 230, 150, ALBASTRU) + punct(30, 140) + punct(280, 40) + punct(130, 190) + punct(230, 150), 310, 210, 's1||s2');
// un dreptunghi cu laturile colorate pe perechi
const DREPTUNGHI = fig(dr('sus', 30, 30, 270, 30, GALBEN) + dr('jos', 30, 160, 270, 160, GALBEN) + dr('st', 30, 30, 30, 160, ALBASTRU) + dr('dr', 270, 30, 270, 160, ALBASTRU)
  + colt(30, 30, [1, 0], [0, 1]) + colt(270, 30, [-1, 0], [0, 1]) + colt(30, 160, [1, 0], [0, -1]) + colt(270, 160, [-1, 0], [0, -1]), 300, 190, 'sus||jos;st||dr;sus|st;sus|dr;jos|st;jos|dr');
// raftul bibliotecii: polițele sunt paralele între ele și perpendiculare pe pereții laterali
const LEMN = '#d97706';
const carti = (y, culori) => culori.map((c, i) => `<rect x="${52 + i * 26}" y="${y - 52}" width="20" height="50" fill="${c}"/>`).join('');
const RAFT = fig(carti(87, ['#ef4444', '#3b82f6', '#22c55e', '#eab308']) + carti(154, ['#a855f7', '#f97316', '#14b8a6']) + carti(220, ['#3b82f6', '#ef4444', '#22c55e', '#f472b6', '#eab308'])
  + dr('st', 40, 20, 40, 220, LEMN, 8) + dr('dr', 220, 20, 220, 220, LEMN, 8) + [20, 87, 154, 220].map((y, i) => dr(`r${i + 1}`, 40, y, 220, y, LEMN, 8)).join(''), 260, 240, 'r1||r2;r2||r3;r3||r4;st||dr;r2|st;r3|dr;r4|st');
// harta cartierului: Florilor ∥ Merilor, Bulevardul Școlii ⊥ pe amândouă, Strada Morii le taie oblic
const strada = (n, x1, y1, x2, y2) => dr(n, x1, y1, x2, y2, '#9ca3af', 18);
const eticheta = (x, y, s, rot = 0) => `<text x="${x}" y="${y}" font-size="15" font-family="Arial" font-weight="700" fill="#fff8dc" text-anchor="middle"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${s}</text>`;
const HARTA = fig('<rect x="0" y="0" width="400" height="260" rx="10" fill="#365e47"/>' + [[30, 95], [180, 95], [30, 215], [180, 215]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="34" fill="#fca5a5" opacity=".7"/>`).join('')
  + strada('F', 10, 70, 390, 70) + strada('M', 10, 190, 390, 190) + strada('B', 150, 10, 150, 250) + strada('Mo', 240, 250, 380, 10)
  + eticheta(70, 54, 'Str. Florilor') + eticheta(70, 174, 'Str. Merilor') + eticheta(130, 140, 'Bd. Școlii', -90) + eticheta(372, 130, 'Str. Morii', -60), 400, 260, 'F||M;B|F;B|M;Mo x F;Mo x M');
// literele E, Z și L, din segmente
const LIT_E = fig(dr('v', 30, 20, 30, 180, CRETA, 14) + dr('h1', 30, 20, 110, 20, CRETA, 14) + dr('h2', 30, 100, 95, 100, CRETA, 14) + dr('h3', 30, 180, 110, 180, CRETA, 14), 140, 200, 'h1||h2;h2||h3;h1|v;h2|v;h3|v');
const LIT_Z = fig(dr('sus', 20, 20, 120, 20, CRETA, 14) + dr('jos', 20, 180, 120, 180, CRETA, 14) + dr('ob', 120, 20, 20, 180, CRETA, 14), 140, 200, 'sus||jos;sus x ob;jos x ob');
const LIT_L = fig(dr('v', 40, 20, 40, 180, CRETA, 14) + dr('h', 40, 180, 120, 180, CRETA, 14), 140, 200, 'v|h');
const LIT_H = fig(dr('v1', 30, 20, 30, 180, CRETA, 14) + dr('v2', 110, 20, 110, 180, CRETA, 14) + dr('m', 30, 100, 110, 100, CRETA, 14), 140, 200, 'v1||v2;m|v1;m|v2');

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim adevărați geometri. Învățăm termenii exacți pentru dreptele paralele, concurente și perpendiculare, le desenăm cu rigla și echerul și le căutăm în jurul nostru.' },
  { c: 'C', poza: 'gandeste', t: 'Știu ce e o dreaptă: o linie dreaptă care nu se termină. Și știu unghiul drept: colțul echerului.', s: { obiecte: [{ k: 'ech', e: '📐', m: 90, x: 200, y: 170 }, { k: 'rig', e: '📏', m: 90, x: 424, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine. Azi privim două drepte deodată, desenate pe aceeași foaie. Ele pot sta doar în două feluri: ori se întâlnesc, ori nu se întâlnesc deloc, oricât le-am prelungi.', s: { obiecte: [pe('f1', CONCURENTE, 160, 170, 270), pe('f2', PARALELE(), 470, 170, 270), et('e1', 'se întâlnesc', 160, 330, '#fbcfe8'), et('e2', 'nu se întâlnesc', 470, 330, '#fde68a')] } },
  { c: 'B', q: { text: 'În câte puncte se pot tăia două drepte diferite?', var: ['într-un singur punct', 'în două puncte', 'în trei puncte'], corect: 'într-un singur punct', bine: 'Corect! Două drepte diferite se pot tăia într-un singur punct. Dacă ar avea două puncte comune, ar fi una și aceeași dreaptă.', rau: 'Două drepte diferite se taie cel mult într-un singur punct. Încearcă să tragi două linii drepte care să se taie de două ori: nu se poate!' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două drepte de pe aceeași foaie care nu au niciun punct comun, oricât le-am prelungi, se numesc drepte paralele. Pe scurt, scriem a paralel cu b, cu două liniuțe drepte între litere.', s: { obiecte: [pe('f', PARALELE(), 185, 170, 320), et('e1', 'a ∥ b', 480, 140, '#fde68a', 40), et('e2', 'citim: a paralel cu b', 480, 230, '#fffbea', 18)] } },
  { c: 'B', poza: 'arata', t: 'Două drepte paralele păstrează mereu aceeași distanță între ele. Măsurăm cu rigla în mai multe locuri și găsim aceeași lungime. Așa stau și liniile din caiet.', s: { obiecte: [pe('f', PARALELE(true), 200, 170, 350), et('e1', 'aceeași distanță', 500, 170, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Două drepte care au un punct comun se numesc drepte concurente. Ele se taie în acel punct, numit punctul de intersecție. Aici, dreptele a și b se taie în punctul O.', s: { obiecte: [pe('f', CONCURENTE, 190, 180, 320), et('e1', 'a și b: concurente', 490, 140, '#fde68a', 18), et('e2', 'O: punct de intersecție', 490, 220, '#fbcfe8', 18)] } },
  { c: 'B', poza: 'arata', t: 'Dacă două drepte concurente formează un unghi drept, ele se numesc perpendiculare. În jurul punctului de intersecție se formează patru unghiuri drepte. Scriem a perpendicular pe b, cu un semn care seamănă cu un T întors.', s: { obiecte: [pe('f', PERP(), 200, 180, 350), et('e1', 'a ⊥ b', 500, 140, '#fde68a', 40), et('e2', '4 unghiuri drepte', 500, 230, '#fbcfe8', 20)] } },
  { c: 'B', poza: 'arata', t: 'Vorbim la fel și despre segmente. Două segmente sunt paralele dacă stau pe drepte paralele și perpendiculare dacă stau pe drepte perpendiculare. La dreptunghi, laturile opuse sunt paralele, iar cele alăturate sunt perpendiculare.', s: { obiecte: [pe('f', DREPTUNGHI, 175, 180, 300), et('e1', 'opuse: paralele', 475, 140, '#fde68a', 20), et('e2', 'alăturate: perpendiculare', 475, 220, '#fbcfe8', 18)] } },
  { c: 'B', q: { text: 'Câte perechi de laturi paralele are un dreptunghi?', var: [2, 1, 4], corect: 2, bine: 'Bravo! Latura de sus cu cea de jos și latura din stânga cu cea din dreapta: două perechi de laturi paralele.', rau: 'Laturile opuse sunt paralele: sus cu jos și stânga cu dreapta. Sunt două perechi.' } },
  { c: 'B', q: { text: 'Câte unghiuri drepte formează două drepte perpendiculare?', var: [4, 1, 2], corect: 4, bine: 'Corect! În jurul punctului de intersecție sunt patru unghiuri, și toate sunt drepte.', rau: 'Uită-te în jurul punctului de intersecție: sunt patru unghiuri, și fiecare este drept.' }, s: { obiecte: [pe('f', PERP(), 312, 180, 360)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Desenăm împreună perpendiculara pe dreapta d, prin punctul A de pe ea. Așezăm echerul cu o latură a unghiului drept pe dreapta d și cu colțul drept în A. Trasăm de-a lungul celeilalte laturi.', s: { obiecte: [pe('f', DESEN_PERP(true), 200, 190, 340), ...pasi(['1. latura pe d', '2. colțul în A', '3. trasăm'])] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă punctul B nu e pe dreaptă, ci deasupra ei? Alunec echerul pe dreapta d până când cealaltă latură atinge punctul B, apoi trasez.', s: { obiecte: [pe('f', DESEN_PERP_B(false), 200, 190, 340), ...pasi(['1. latura pe d', '2. alunecăm la B', '3. trasăm'])] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Așa desenăm perpendiculara dintr-un punct care nu este pe dreaptă. Prin punctul B trece o singură perpendiculară pe dreapta d.', s: { obiecte: [pe('f', DESEN_PERP_B(true), 200, 190, 340), ...pasi(['1. latura pe d', '2. alunecăm la B', '3. trasăm'])] } },
  { c: 'B', poza: 'arata', t: 'Acum paralela. Punem echerul cu o latură pe dreapta a și lipim rigla de cealaltă latură. Ținem rigla nemișcată, alunecăm echerul în sus, de-a lungul ei, și trasăm dreapta b.', s: { obiecte: [pe('f', DESEN_PAR(true), 200, 200, 330), ...pasi(['1. echerul pe a', '2. rigla lipită', '3. alunecăm', '4. trasăm b'])] } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce iese dreapta b paralelă cu a?' },
  { c: 'B', poza: 'arata', t: 'Pentru că amândouă sunt perpendiculare pe marginea riglei. Două drepte perpendiculare pe aceeași dreaptă sunt paralele între ele. La fel stau traversele căii ferate: toate sunt perpendiculare pe șină, deci paralele între ele.', s: { obiecte: [pe('sine', SINE, 312, 190, 440)] } },
  { c: 'B', q: { text: 'Dreptele a și b sunt amândouă perpendiculare pe dreapta c. Cum sunt a și b între ele?', var: ['paralele', 'perpendiculare', 'concurente'], corect: 'paralele', bine: 'Corect! Două drepte perpendiculare pe aceeași dreaptă sunt paralele, ca traversele căii ferate.', rau: 'Gândește-te la traverse: toate sunt perpendiculare pe șină și nu se întâlnesc niciodată. Deci a și b sunt paralele.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: două drepte care nu se ating pe desen nu sunt neapărat paralele. Aceste două drepte se apropie una de alta: distanța dintre ele scade de la stânga la dreapta.', s: { obiecte: [pe('f', CAPCANA(false), 312, 190, 580)] } },
  { c: 'B', poza: 'arata', t: 'Le prelungim și iată: se taie în acest punct, deci sunt concurente. Pentru drepte paralele, distanța trebuie să rămână aceeași peste tot.', s: { obiecte: [pe('f', CAPCANA(true), 312, 190, 580)] } },
  { c: 'B', q: { text: 'Distanța dintre două drepte scade de la stânga la dreapta. Ce fel de drepte sunt?', var: ['concurente', 'paralele'], corect: 'concurente', bine: 'Bravo! Dacă distanța scade, dreptele se apropie și, prelungite, se taie. Sunt concurente.', rau: 'Paralelele păstrează mereu aceeași distanță. Aici distanța scade, deci dreptele se taie undeva: sunt concurente.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: perpendicular nu înseamnă doar o dreaptă culcată și una în picioare. Dreptele înclinate de aici formează tot un unghi drept, iar echerul ne arată asta.', s: { obiecte: [pe('f', PERP_OBL_E, 312, 180, 360), et('e1', 'tot perpendiculare!', 312, 345, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: segmentele paralele nu trebuie să fie la fel de lungi. Aceste două segmente sunt paralele, deși unul este mult mai scurt decât celălalt.', s: { obiecte: [pe('f', SEG_PAR, 312, 180, 340)] } },
  { c: 'B', q: { text: 'Două segmente sunt paralele. Trebuie să aibă aceeași lungime?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Paralel înseamnă că stau pe drepte care nu se întâlnesc, nu că au aceeași lungime.', rau: 'Segmentele paralele pot avea lungimi diferite. Contează doar ca dreptele pe care stau să nu se întâlnească.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Paralel și perpendicular ne ajută să descriem cum stau obiectele. Polițele bibliotecii sunt paralele între ele și perpendiculare pe pereții laterali. Picioarele mesei sunt paralele, iar fiecare este perpendicular pe podea.', s: { obiecte: [pe('raft', RAFT, 200, 190, 230), { k: 'masa', e: '🪑', m: 90, x: 470, y: 190 }] } },
  { c: 'B', poza: 'arata', t: 'Pe harta cartierului, Strada Florilor și Strada Merilor sunt paralele. Bulevardul Școlii le taie pe amândouă în unghi drept, deci este perpendicular pe ele. Strada Morii le taie oblic: este concurentă cu ele, dar nu perpendiculară.', s: { obiecte: [pe('harta', HARTA, 312, 200, 470)] } },
  { c: 'B', q: { text: 'Pot Strada Florilor și Strada Merilor să aibă o intersecție?', var: ['nu, sunt paralele', 'da, una singură'], corect: 'nu, sunt paralele', bine: 'Bravo! Străzile paralele nu se întâlnesc. Ca să treci de pe una pe alta, mergi pe Bulevardul Școlii sau pe Strada Morii.', rau: 'Strada Florilor și Strada Merilor sunt paralele, deci nu se întâlnesc niciodată și nu au nicio intersecție.' } },
  { c: 'B', poza: 'arata', t: 'Și literele de tipar ascund drepte. Litera E are trei linii paralele, toate perpendiculare pe linia din stânga. Litera Z are sus și jos două linii paralele, legate de o linie oblică.', s: { obiecte: [pe('lE', LIT_E, 200, 180, 140), pe('lZ', LIT_Z, 424, 180, 140)] } },
  { c: 'B', q: { text: 'Care literă are două linii perpendiculare și nicio pereche de linii paralele?', var: ['L', 'H', 'E'], corect: 'L', bine: 'Corect! Litera L are doar două linii, care formează un unghi drept. H și E au și linii paralele.', rau: 'Litera H are două linii lungi paralele, iar E are trei linii paralele. Doar L are numai două linii, perpendiculare.' }, s: { obiecte: [pe('lL', LIT_L, 160, 180, 120), pe('lH', LIT_H, 312, 180, 120), pe('lE', LIT_E, 464, 180, 120)] } },
  { c: 'C', poza: 'bucuros', t: 'Acum văd paralele și perpendiculare peste tot: la fereastră, pe tablă, la gard și chiar pe tabla de șah!', s: { obiecte: [{ k: 'sah', e: '♟️', m: 80, x: 312, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte termenii și uneltele de azi.', s: { obiecte: [], card: { titlu: '⭐ Drepte paralele și perpendiculare', randuri: ['Paralele: niciun punct comun, aceeași distanță.', 'Concurente: se taie în punctul de intersecție.', 'Perpendiculare: se taie în patru unghiuri drepte.', 'Perpendiculara: cu echerul; paralela: cu rigla și echerul.', 'Perpendiculare pe aceeași dreaptă: paralele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Paralelele nu au niciun punct comun. Concurentele se taie într-un punct. Perpendicularele se taie în unghi drept.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Dreptele care nu au niciun punct comun sunt…', 'Cum se numesc dreptele care nu au niciun punct comun?', 'paralele', ['concurente', 'perpendiculare']),
    b('Punctul în care se taie două drepte concurente se numește…', 'Cum se numește punctul în care se taie două drepte concurente?', 'punct de intersecție', ['origine', 'mijloc']),
    b('Cu ce instrument desenăm o perpendiculară?', null, 'cu echerul', ['cu compasul', 'cu radiera'], 'Echerul are un colț drept.'),
    // mediu
    e('În câte colțuri ale unui dreptunghi laturile sunt perpendiculare?', null, 4, [2, 0], 'În fiecare colț al dreptunghiului este un unghi drept.'),
    e('Pe tabla de șah, liniile orizontale și cele verticale sunt…', 'Cum sunt, pe tabla de șah, liniile orizontale față de cele verticale?', 'perpendiculare', ['paralele', 'oblice']),
    e('Două drepte se apropie una de alta, dar pe desen nu se ating. Ele sunt…', 'Două drepte se apropie una de alta, dar pe desen nu se ating. Cum sunt ele?', 'concurente', ['paralele', 'perpendiculare'], 'Prelungește-le în gând: distanța scade până se taie.'),
    // de gândire
    e('a ⊥ c și b ⊥ c. Atunci a și b sunt…', 'Dreapta a este perpendiculară pe c, iar dreapta b este tot perpendiculară pe c. Cum sunt a și b între ele?', 'paralele', ['perpendiculare', 'concurente'], 'Gândește-te la traversele căii ferate.'),
    e('Câte linii paralele are litera F?', null, 2, [3, 1], 'Litera F are o linie lungă, în picioare, și două linii culcate.'),
  ];
}
