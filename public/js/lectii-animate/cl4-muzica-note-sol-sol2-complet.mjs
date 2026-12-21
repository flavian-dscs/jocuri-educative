// Muzică și mișcare, clasa a IV-a (varianta Completă): Notele de la sol (octava mică) la sol2, pe larg – recapitulăm
// portativul și cheia sol; octava mică (sol, la, si), octava întâi (do1–si1), octava a doua (do2–sol2); liniile
// suplimentare; notele de pe linii (mi1, sol1, si1, re2, fa2) și din spații (fa1, la1, do2, mi2); exersăm: citim un șir
// de note scrise și scriem o notă; capcane: trei note sol în locuri diferite, si de jos și do1, liniile suplimentare nu
// se numără printre liniile portativului; aplicăm: finalul cântecului tradițional „Frate Ioane” (do, sol, do), notele
// pe pian (jos la stânga, sus la dreapta), un joc cu mișcare. Portativul e desenat (SVG). Varianta De bază:
// cl4-muzica-note-sol-sol2. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-note-sol-sol2-complet', baza: 'cl4-muzica-note-sol-sol2', titlu: 'Notele de la sol (octava mică) la sol2', icon: '🎼', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-note-sol-sol2'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ---------- portativul desenat ----------
// Imaginea are 600 × 200; pe tablă stă cu colțul din stânga sus în (12, 50), deci x pe tablă = 12 + x din desen.
// Liniile: y = 140 (linia întâi), 120, 100, 80, 60 (linia a cincea). Poziția p: 0 = do1 (pe prima linie suplimentară de jos),
// −3 = sol din octava mică (sub a doua linie suplimentară), 4 = sol1 (linia a doua), 7 = do2, 11 = sol2 (deasupra liniei a cincea).
// Nota stă la y = 160 − 10p. Codița: în sus, în dreapta capului, sub si1 (p < 6); în jos, în stânga capului, de la si1 în sus.
const ALB = '#ffffff';
const GALBEN = '#fde68a';
const CHEIE = `<path d="M50 117 C44 113,38 120,42 127 C46 134,58 132,60 122 C62 108,46 100,36 110 C26 122,30 140,46 144 C66 146,74 124,62 106 C52 92,40 80,42 58 C44 40,58 34,60 46 C61 58,48 66,46 80 L52 158 C53 168,38 170,38 160" fill="none" stroke="${GALBEN}" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="159" r="5" fill="${GALBEN}"/>`;
const yP = (p) => 160 - p * 10;
const linie = (x1, x2, y1, y2, cul = ALB, g = 2.5) => `<line x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}" stroke="${cul}" stroke-width="${g}" stroke-linecap="round"/>`;
// liniile suplimentare de care are nevoie nota de pe poziția p
function suplim(p, x) {
  let c = '';
  for (let y = 160; y <= yP(p); y += 20) c += linie(x - 19, x + 19, y, y);
  for (let y = 40; y >= yP(p); y -= 20) c += linie(x - 19, x + 19, y, y);
  return c;
}
// alterațiile, desenate: # = diez, b = bemol, n = becar (centrul în x, y)
function alter(a, x, y, cul) {
  if (a === '#') return linie(x - 3, x - 3, y - 15, y + 17, cul) + linie(x + 4, x + 4, y - 17, y + 15, cul) + linie(x - 9, x + 10, y - 3, y - 8, cul, 4.5) + linie(x - 9, x + 10, y + 8, y + 3, cul, 4.5);
  if (a === 'b') return linie(x - 5, x - 5, y - 26, y + 7, cul) + `<path d="M${x - 5} ${y + 7} C${x + 13} ${y - 2},${x + 9} ${y - 13},${x - 5} ${y - 3}" fill="none" stroke="${cul}" stroke-width="3"/>`;
  return linie(x - 5, x - 5, y - 18, y + 7, cul) + linie(x + 5, x + 5, y - 7, y + 18, cul) + linie(x - 5, x + 5, y - 3, y - 7, cul, 4) + linie(x - 5, x + 5, y + 7, y + 3, cul, 4);
}
const capNota = (x, y, cul, gol) => (gol
  ? `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${cul}" stroke-width="3.5"/>`
  : `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-20 ${x} ${y})" fill="${cul}"/>`);
// o notă: d = 'i' (întreagă), 'd' (doime), 'p' (pătrime), 'o' (optime cu steguleț); a = alterația din fața ei
function nota({ p, x, d = 'p', l, a }) {
  const cul = l ? GALBEN : ALB, y = yP(p), sus = p < 6;
  let c = suplim(p, x) + (a ? alter(a, x - 30, y, cul) : '');
  if (d === 'i') return c + `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="none" stroke="${cul}" stroke-width="4"/>`;
  c += capNota(x, y, cul, d === 'd');
  const sx = sus ? x + 10 : x - 10, y2 = sus ? y - 52 : y + 52;
  c += linie(sx, sx, sus ? y - 2 : y + 2, y2, cul);
  if (d === 'o') c += `<path d="M${sx} ${y2} C${sx + 2} ${y2 + (sus ? 14 : -14)},${sx + 16} ${y2 + (sus ? 18 : -18)},${sx + 12} ${y2 + (sus ? 36 : -36)}" fill="none" stroke="${cul}" stroke-width="3.5"/>`;
  return c;
}
// două optimi unite printr-o bară groasă
function pereche({ p, x, p2, x2, l }) {
  const cul = l ? GALBEN : ALB, sus = p + p2 < 12;
  let c = suplim(p, x) + suplim(p2, x2) + capNota(x, yP(p), cul) + capNota(x2, yP(p2), cul);
  if (sus) {
    const v = Math.min(yP(p), yP(p2)) - 50;
    return c + linie(x + 10, x + 10, yP(p) - 2, v, cul) + linie(x2 + 10, x2 + 10, yP(p2) - 2, v, cul) + `<line x1="${x + 9}" x2="${x2 + 11}" y1="${v + 3}" y2="${v + 3}" stroke="${cul}" stroke-width="7"/>`;
  }
  const v = Math.max(yP(p), yP(p2)) + 50;
  return c + linie(x - 10, x - 10, yP(p) + 2, v, cul) + linie(x2 - 10, x2 - 10, yP(p2) + 2, v, cul) + `<line x1="${x - 11}" x2="${x2 - 9}" y1="${v - 3}" y2="${v - 3}" stroke="${cul}" stroke-width="7"/>`;
}
// pauzele: d = 'p' (de pătrime) sau 'o' (de optime)
function pauza({ x, d = 'p', l }) {
  const cul = l ? GALBEN : ALB;
  if (d === 'p') return `<path d="M${x - 4} 75 L${x + 7} 89 L${x - 3} 101 L${x + 7} 114 C${x - 6} 107,${x - 8} 118,${x + 1} 127" fill="none" stroke="${cul}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `<circle cx="${x - 4}" cy="92" r="5" fill="${cul}"/><path d="M${x - 6} 95 C${x} 99,${x + 5} 96,${x + 9} 88 L${x} 121" fill="none" stroke="${cul}" stroke-width="3" stroke-linecap="round"/>`;
}
const N = (p, x, d = 'p', o = {}) => ({ t: 'n', p, x, d, ...o });
const O2 = (p, x, p2, x2, l) => ({ t: 'o2', p, x, p2, x2, l });
const R = (x, d = 'p', l) => ({ t: 'r', x, d, l });
// extra: alt desen SVG (de exemplu alterațiile de la cheie); masura: [sus, jos]; bare: barele de măsură; finala: bara dublă de la sfârșit; rep: [[x, 'start' | 'stop']] semnele de repetiție
function portativ(el = [], { bare = [], finala, masura, rep = [], cheie = true, x2 = 590, liniiLumina = [], masuraLumina, extra = '' } = {}) {
  let c = '';
  for (let i = 0; i < 5; i++) c += linie(10, x2, 140 - i * 20, 140 - i * 20, liniiLumina.includes(i + 1) ? GALBEN : ALB, liniiLumina.includes(i + 1) ? 4 : 2.5);
  if (cheie) c += CHEIE;
  if (masura) c += masura.map((n, i) => `<text x="92" y="${98 + i * 40}" font-size="44" font-family="Georgia, serif" font-weight="700" fill="${masuraLumina ? GALBEN : ALB}" text-anchor="middle">${n}</text>`).join('');
  for (const x of bare) c += linie(x, x, 60, 140);
  if (finala) c += linie(finala - 9, finala - 9, 60, 140) + `<line x1="${finala}" x2="${finala}" y1="60" y2="140" stroke="${ALB}" stroke-width="6"/>`;
  for (const [x, tip] of rep) {
    const s = tip === 'start' ? 1 : -1;
    c += `<line x1="${x}" x2="${x}" y1="60" y2="140" stroke="${GALBEN}" stroke-width="6"/>` + linie(x + 9 * s, x + 9 * s, 60, 140, GALBEN) + `<circle cx="${x + 18 * s}" cy="90" r="4.5" fill="${GALBEN}"/><circle cx="${x + 18 * s}" cy="110" r="4.5" fill="${GALBEN}"/>`;
  }
  c += extra;
  for (const o of el) c += o.t === 'n' ? nota(o) : o.t === 'o2' ? pereche(o) : pauza(o);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">${c}</svg>`)}`;
}
const PORT = (el, opt) => ({ k: 'port', img: portativ(el, opt), m: 600, h: 200, x: 312, y: 150 });
// o etichetă sub o notă (x din desen), pe rândul y
const eti = (k, w, x, y = 285, bg) => ({ k, w, box: true, m: 18, x: 12 + x, y, ...(bg ? { bg } : {}) });

const NUME = { '-3': 'sol', '-2': 'la', '-1': 'si', 0: 'do1', 1: 're1', 2: 'mi1', 3: 'fa1', 4: 'sol1', 5: 'la1', 6: 'si1', 7: 'do2', 8: 're2', 9: 'mi2', 10: 'fa2', 11: 'sol2' };
// Un șir de note (pătrimi), cu etichete; lum = pozițiile luminate; ascunse = indicii la care eticheta e „?”
const sir = (pozitii, x0, pas, lum = [], ascunse = [], opt = {}) => [
  PORT(pozitii.map((p, i) => N(p, x0 + i * pas, 'p', { l: lum.includes(p) })), opt),
  ...pozitii.map((p, i) => eti(`e${i}`, ascunse.includes(i) ? '?' : NUME[p], x0 + i * pas, 285, lum.includes(p) ? GALBEN : undefined)),
];
const TOATE = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const toate = (lum = []) => [
  PORT(TOATE.map((p, i) => N(p, 100 + i * 33, 'p', { l: lum.includes(p) }))),
  ...TOATE.map((p, i) => eti(`t${i}`, NUME[p], 100 + i * 33, i % 2 ? 318 : 285, lum.includes(p) ? GALBEN : undefined)),
];
const CITIRE = [-2, 4, 7, 9, 11];
// Finalul din „Frate Ioane”: do1, sol (octava mică), do1 (doime).
const FINAL_IOANE = [PORT([N(0, 200), N(-3, 300, 'p', { l: true }), N(0, 400, 'd')], { finala: 520 }), eti('f0', 'do1', 200), eti('f1', 'sol', 300, 285, GALBEN), eti('f2', 'do1', 400)];
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi lărgim casa notelor: coborâm sub portativ până la sol din octava mică și urcăm peste el până la sol doi. Cincisprezece note, toate pe același portativ!', s: { obiecte: toate() } },
  { c: 'C', poza: 'gandeste', t: 'Și cum scriem notele care nu mai încap pe cele cinci linii?' },
  { c: 'B', poza: 'arata', t: 'Aflăm imediat. Întâi ne amintim: portativul are cinci linii și patru spații, numărate de jos în sus. Cheia sol pornește de pe linia a doua și ne spune că acolo stă sol unu.', s: { obiecte: [PORT([N(4, 300, 'p', { l: true })], { liniiLumina: [2] }), eti('e0', 'sol1', 300, 285, GALBEN)] } },
  { c: 'B', q: { text: 'Câte spații are portativul?', var: ['patru', 'cinci', 'trei'], corect: 'patru', bine: 'Corect! Cinci linii și, între ele, patru spații.', rau: 'Între cele cinci linii sunt patru spații, numărate de jos în sus.' }, s: { obiecte: [PORT([])] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Notele se repetă mereu în aceeași ordine. După si vine iar do, dar mai sus. Notele de la do unu la si unu formează octava întâi. De la do doi în sus începe octava a doua. Iar notele de sub do unu fac parte din octava mică.', s: { obiecte: toate([0, 7]) } },
  { c: 'B', poza: 'arata', t: 'Coborâm sub do unu. Do unu stă pe o linie suplimentară, o linie scurtă desenată doar pentru el. O treaptă mai jos, chiar sub această linie, stă si.', s: { obiecte: sir([1, 0, -1], 200, 100, [-1]) } },
  { c: 'B', poza: 'arata', t: 'Mai coborâm: la stă pe a doua linie suplimentară. Iar sol, cel mai de jos, stă sub ambele linii suplimentare. Sol, la și si sunt notele din octava mică pe care le învățăm.', s: { obiecte: sir([0, -1, -2, -3], 160, 100, [-1, -2, -3]) } },
  { c: 'C', poza: 'gandeste', t: 'E cam greu să le țin minte pe toate cele de jos.' },
  { c: 'B', poza: 'bucuros', t: 'Privește doar liniile suplimentare. Pe ele stau do unu și la. Sub ele atârnă si și sol. Le citim exact ca pe portativ: linie, sub linie, linie, sub linie.', s: { obiecte: sir([0, -1, -2, -3], 160, 100, [0, -2]) } },
  { c: 'B', q: { text: 'O notă atârnă chiar sub prima linie suplimentară. Ce notă este?', var: ['si', 'do', 'la'], corect: 'si', bine: 'Bravo! Do unu stă pe linie, iar si atârnă sub ea.', rau: 'Pe prima linie suplimentară stă do unu. Nota care atârnă sub ea, o treaptă mai jos, este si.' }, s: { obiecte: [PORT([N(-1, 300, 'p', { l: true })]), eti('e0', '?', 300, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Acum urcăm peste si unu. Do doi stă în spațiul al treilea. Re doi, pe linia a patra. Mi doi, în spațiul al patrulea. Fa doi, pe linia a cincea, cea de sus.', s: { obiecte: sir([6, 7, 8, 9, 10], 140, 90, [8, 9, 10]) } },
  { c: 'B', poza: 'arata', t: 'Ultima, sol doi, stă deasupra liniei a cincea, lipită de ea. De la sol unu până la sol doi sunt opt note. Distanța aceasta se numește octavă, de la cuvântul opt.', s: { obiecte: sir([4, 5, 6, 7, 8, 9, 10, 11], 120, 60, [4, 11]) } },
  { c: 'B', poza: 'arata', t: 'Un truc. Pe cele cinci linii stau, de jos în sus: mi unu, sol unu, si unu, re doi, fa doi. În cele patru spații stau: fa unu, la unu, do doi, mi doi.', s: { obiecte: [PORT([2, 4, 6, 8, 10].map((p, i) => N(p, 120 + i * 50, 'p', { l: true })).concat([3, 5, 7, 9].map((p, i) => N(p, 400 + i * 50)))), ...[2, 4, 6, 8, 10].map((p, i) => eti(`l${i}`, NUME[p], 120 + i * 50, 285, GALBEN)), ...[3, 5, 7, 9].map((p, i) => eti(`s${i}`, NUME[p], 400 + i * 50)), { k: 'tl', w: 'pe linii', m: 22, c: GALBEN, x: 232, y: 330 }, { k: 'ts', w: 'în spații', m: 22, c: ALB, x: 487, y: 330 }] } },
  { c: 'B', q: { text: 'Ce notă stă pe linia a patra?', var: ['re', 'mi', 'do'], corect: 're', bine: 'Corect! Pe linia a patra stă re doi.', rau: 'Pe linii stau mi, sol, si, re, fa. A patra dintre ele este re doi.' }, s: { obiecte: [PORT([N(8, 300, 'p', { l: true })], { liniiLumina: [4] }), eti('e0', '?', 300, 285, GALBEN)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim împreună un șir de note scrise, de la stânga la dreapta. Pentru fiecare ne întrebăm: stă pe linie sau în spațiu? Pe care? Apoi pornim de la cel mai apropiat reper.', s: { obiecte: sir(CITIRE, 140, 90, [], [0, 1, 2, 3, 4]) } },
  { c: 'B', poza: 'arata', t: 'Prima notă stă pe a doua linie suplimentară: este la, din octava mică. A doua stă pe linia a doua: sol unu. A treia, în spațiul al treilea: do doi.', s: { obiecte: sir(CITIRE, 140, 90, [-2, 4, 7], [3, 4]) } },
  { c: 'B', q: { text: 'A patra notă stă în spațiul al patrulea. Ce notă este?', var: ['mi', 're', 'fa'], corect: 'mi', bine: 'Bravo! Este mi doi.', rau: 'De la do doi urcăm: re doi pe linia a patra, mi doi în spațiul al patrulea.' }, s: { obiecte: sir(CITIRE, 140, 90, [9], [3, 4]) } },
  { c: 'B', q: { text: 'Ultima notă stă deasupra liniei a cincea. Ce notă este?', var: ['sol', 'la', 'fa'], corect: 'sol', bine: 'Corect! Este sol doi, cea mai înaltă notă de azi.', rau: 'Pe linia a cincea stă fa doi. Deasupra ei stă sol doi.' }, s: { obiecte: sir(CITIRE, 140, 90, [11], [4]) } },
  { c: 'B', poza: 'arata', t: 'Acum scriem. Întâi găsim locul. Apoi desenăm capul notei: tăiat pe mijloc de linie sau așezat între două linii. Dacă nota e sub sau peste portativ, adăugăm liniile suplimentare.', s: { obiecte: sir([5], 300, 0, [5]) } },
  { c: 'B', q: { text: 'Unde scriem nota la unu?', var: ['în spațiul al doilea', 'pe linia a doua', 'pe a doua linie suplimentară'], corect: 'în spațiul al doilea', bine: 'Bravo! La unu stă chiar deasupra lui sol unu, în spațiul al doilea.', rau: 'Pe linia a doua stă sol unu. La unu e cu o treaptă mai sus, în spațiul al doilea. Pe linia suplimentară stă la de jos.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: trei note cu același nume, sol. Sol din octava mică stă sub două linii suplimentare. Sol unu, pe linia a doua. Sol doi, deasupra portativului. Numele e același, dar locul și înălțimea diferă.', s: { obiecte: sir([-3, 4, 11], 160, 150, [-3, 4, 11]) } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că sol stă mereu pe linia a doua!' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: do unu și si de jos seamănă. Do unu este tăiat pe mijloc de linia suplimentară. Si doar atârnă sub ea, atingând-o.', s: { obiecte: sir([0, -1], 220, 160, [0, -1]) } },
  { c: 'B', q: { text: 'Nota este tăiată pe mijloc de prima linie suplimentară. Ce notă este?', var: ['do', 'si', 're'], corect: 'do', bine: 'Corect! Do unu stă pe linia suplimentară.', rau: 'Nota tăiată de linia suplimentară este do unu. Si atârnă sub linie, iar re stă deasupra ei.' }, s: { obiecte: [PORT([N(0, 300, 'p', { l: true })]), eti('e0', '?', 300, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: liniile suplimentare nu se numără printre liniile portativului. Linia întâi rămâne mereu linia de jos a portativului, cea pe care stă mi unu.', s: { obiecte: [PORT([N(0, 220), N(2, 380, 'p', { l: true })], { liniiLumina: [1] }), eti('e0', 'do1', 220), eti('e1', 'mi1', 380, 285, GALBEN)] } },
  { c: 'B', q: { text: 'Pe ce linie a portativului stă mi unu?', var: ['pe linia întâi', 'pe prima linie suplimentară', 'pe linia a doua'], corect: 'pe linia întâi', bine: 'Corect! Mi unu stă pe linia întâi, cea de jos a portativului.', rau: 'Liniile suplimentare nu se numără. Mi unu stă pe linia întâi a portativului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Notele de jos apar și în cântece. Cântecul tradițional Frate Ioane se încheie cu notele do, sol, do. Sol coboară sub do unu, deci este sol din octava mică!', s: { obiecte: FINAL_IOANE } },
  { c: 'C', poza: 'bucuros', t: 'Vocea coboară jos de tot, apoi se întoarce acasă, la do!' },
  { c: 'B', q: { text: 'În finalul do, sol, do, nota sol stă...', var: ['sub do unu', 'pe linia a doua', 'deasupra portativului'], corect: 'sub do unu', bine: 'Bravo! Este sol din octava mică, sub două linii suplimentare.', rau: 'Melodia coboară de la do unu, așa că sol stă sub do unu, sub două linii suplimentare.' } },
  { c: 'B', poza: 'arata', t: 'Pe pian, sunetele joase stau în stânga, iar cele înalte în dreapta. Sol din octava mică este la stânga lui do unu. Sol doi este mult mai spre dreapta.', s: { obiecte: [{ k: 'pian', e: '🎹', m: 120, x: 312, y: 150 }, et('st', '⬅ mai jos', 140, 270, '#bfdbfe'), et('dr', 'mai sus ➡', 484, 270, '#fecaca')] } },
  { c: 'B', q: { text: 'Pe pian, unde găsești sol doi față de sol unu?', var: ['mai la dreapta', 'mai la stânga', 'în același loc'], corect: 'mai la dreapta', bine: 'Corect! Sol doi sună mai sus, deci stă mai la dreapta.', rau: 'Pe pian, sunetele mai înalte sunt spre dreapta. Sol doi e mai înalt decât sol unu.' } },
  { c: 'B', poza: 'arata', t: 'Un joc cu mișcare! Când îți arăt o notă de sus, ridică-te pe vârfuri. Când îți arăt o notă de jos, cu linii suplimentare, ghemuiește-te. La notele din mijlocul portativului, stai drept.', s: { obiecte: sir([-3, 11, 4, -2, 10], 140, 90, [-3, -2, 10, 11], [0, 1, 2, 3, 4]) } },
  { c: 'C', poza: 'bucuros', t: 'Jos, sus, drept, jos, sus! Corpul meu a citit notele!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte unde stau notele de la sol la sol doi.', s: { obiecte: [], card: { titlu: '⭐ Notele de la sol la sol doi', randuri: ['Cheia sol: sol unu stă pe linia a doua.', 'Pe linii: mi unu, sol unu, si unu, re doi, fa doi.', 'În spații: fa unu, la unu, do doi, mi doi.', 'Jos: do unu, si, la, sol, cu linii suplimentare.', 'Sus: sol doi, deasupra liniei a cincea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe linii: mi, sol, si, re, fa. În spații: fa, la, do, mi. Sub portativ: do unu, si, la, sol. Deasupra: sol doi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('După cheia sol, pe linia a doua stă...', null, 'sol', ['la', 'mi']),
    e('Pe a doua linie suplimentară de jos stă...', null, 'la', ['sol', 'si']),
    e('Nota re2 stă...', 'Nota re doi stă...', 'pe linia a patra', ['în spațiul al patrulea', 'pe linia a cincea']),
    e('Nota mi2 stă...', 'Nota mi doi stă...', 'în spațiul al patrulea', ['pe linia a treia', 'deasupra portativului']),
    e('Ce notă atârnă chiar sub prima linie suplimentară de jos?', null, 'si', ['do', 'la']),
    e('Notele sol, la și si de sub do1 fac parte din...', 'Notele sol, la și si de sub do unu fac parte din...', 'octava mică', ['octava a doua', 'octava întâi']),
    e('Liniile suplimentare...', null, 'nu se numără printre liniile portativului', ['sunt linia întâi și a doua', 'se desenează pe tot rândul'], 'Liniile suplimentare sunt scurte și se pun doar la nota care are nevoie. Linia întâi e cea de jos a portativului.'),
    e('De la sol1 până la sol2 numărăm...', 'De la sol unu până la sol doi numărăm...', 'opt note', ['cinci note', 'două note'], 'Sol, la, si, do, re, mi, fa, sol: opt note, adică o octavă.'),
    e('Pe pian, sunetele joase sunt...', null, 'în stânga', ['în dreapta', 'la mijloc'], 'Pe pian urcăm spre dreapta și coborâm spre stânga.'),
  ];
}
