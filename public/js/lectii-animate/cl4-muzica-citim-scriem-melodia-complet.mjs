// Muzică și mișcare, clasa a IV-a (varianta Completă): Citim și scriem o melodie cunoscută, pe larg – citirea în trei pași
// (înălțimi, durate, amândouă) pe tot cântecul tradițional „Frate Ioane” (patru rânduri, fiecare măsură cântată de două
// ori; măsura de patru timpi); urmărim cu degetul; pas și salt; exersăm: solfegiem, găsim nota schimbată; capcane: nu
// sărim direct la versuri, nota repetată stă în același loc, capul notei exact pe linie sau în spațiu, codița pe partea
// potrivită, socotim timpii înainte de bară, pauza se scrie; aplicăm: scriem „chemarea cucului” (melodie scurtă inventată
// pentru lecție: sol – mi, optimi, pauză de pătrime) și o continuăm. Portativul e desenat (SVG).
// Varianta De bază: cl4-muzica-citim-scriem-melodia. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-citim-scriem-melodia-complet', baza: 'cl4-muzica-citim-scriem-melodia', titlu: 'Citim și scriem o melodie cunoscută', icon: '📝', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-citim-scriem-melodia'] };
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

const sub = (k, w, x, y = 322) => ({ k, w, m: 20, c: GALBEN, x: 12 + x, y });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
// „Frate Ioane”, pe rânduri (fiecare măsură se cântă de două ori)
const R1 = { el: [N(0, 140), N(1, 190), N(2, 240), N(0, 290), N(0, 360), N(1, 410), N(2, 460), N(0, 510)], x: [140, 190, 240, 290, 360, 410, 460, 510], nume: ['do', 're', 'mi', 'do', 'do', 're', 'mi', 'do'], ritm: ['ta', 'ta', 'ta', 'ta', 'ta', 'ta', 'ta', 'ta'], opt: { masura: ['4', '4'], bare: [325, 545] } };
const R2 = { el: [N(2, 140), N(3, 200), N(4, 270, 'd'), N(2, 370), N(3, 430), N(4, 500, 'd')], x: [140, 200, 270, 370, 430, 500], nume: ['mi', 'fa', 'sol', 'mi', 'fa', 'sol'], ritm: ['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'], opt: { masura: ['4', '4'], bare: [335, 565] } };
const R3 = { el: [O2(4, 150, 5, 195), O2(4, 245, 3, 290), N(2, 350), N(0, 420)], x: [150, 195, 245, 290, 350, 420], nume: ['sol', 'la', 'sol', 'fa', 'mi', 'do'], ritm: ['ti', 'ti', 'ti', 'ti', 'ta', 'ta'], opt: { masura: ['4', '4'], bare: [470] } };
const R4 = { el: [N(0, 140), N(-3, 200), N(0, 270, 'd'), N(0, 370), N(-3, 430), N(0, 500, 'd')], x: [140, 200, 270, 370, 430, 500], nume: ['do', 'sol', 'do', 'do', 'sol', 'do'], ritm: ['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'], opt: { masura: ['4', '4'], bare: [335], finala: 570 } };
// R1 cu o notă schimbată (a treia: fa în loc de mi), pentru jocul „găsește nota schimbată”
const R1X = { ...R1, el: R1.el.map((o, i) => (i === 2 ? N(3, 240) : o)) };
const rand = (R, { nume = false, ritm = false, lum = [], ascunse = [] } = {}) => {
  let j = 0;
  const el = R.el.map((o) => { const ii = o.t === 'o2' ? [j++, j++] : [j++]; return { ...o, l: ii.some((i) => lum.includes(i)) }; });
  return [
    PORT(el, R.opt),
    ...(nume ? R.nume.map((w, i) => eti(`n${i}`, ascunse.includes(i) ? '?' : w, R.x[i], 285, lum.includes(i) ? GALBEN : undefined)) : []),
    ...(ritm ? R.ritm.map((w, i) => sub(`r${i}`, w, R.x[i])) : []),
  ];
};
// Chemarea cucului (melodie scurtă, inventată pentru lecție), doi timpi: sol mi | sol mi | sol-sol mi-mi | sol, pauză
const CUC = [N(4, 135), N(2, 190), N(4, 255), N(2, 310), O2(4, 375, 4, 405), O2(2, 445, 2, 475), N(4, 535), R(570, 'p')];
const cuc = (cate, lum = -1) => PORT(CUC.slice(0, cate).map((o, i) => ({ ...o, l: i === lum })), { masura: ['2', '4'], bare: [cate >= 2 && 225, cate >= 4 && 345, cate >= 6 && 505].filter(Boolean), finala: cate >= 8 ? 595 : undefined, x2: 600 });
const ETCUC = [eti('a', 'sol', 135), eti('b', 'mi', 190), eti('c', 'sol', 255), eti('d', 'mi', 310), eti('e', 'sol sol', 390), eti('f', 'mi mi', 460), eti('g', 'sol', 535), eti('h', 'pauză', 570, 320)];
// Răspunsul cucului: mi sol | mi sol | mi-mi sol-sol | do (doime)
const RASPUNS = [PORT([N(2, 135), N(4, 190), N(2, 255), N(4, 310), O2(2, 375, 2, 405), O2(4, 445, 4, 475), N(0, 540, 'd', { l: true })], { masura: ['2', '4'], bare: [225, 345, 505], finala: 595, x2: 600 }), eti('a', 'mi', 135), eti('b', 'sol', 190), eti('c', 'mi', 255), eti('d', 'sol', 310), eti('e', 'mi mi', 390), eti('f', 'sol sol', 460), eti('g', 'do', 540, 285, GALBEN)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi citim de pe portativ un cântec întreg, apoi scriem noi o melodie. Cântecul este unul tradițional, cunoscut în multe țări: Frate Ioane.', s: { obiecte: rand(R1) } },
  { c: 'C', poza: 'gandeste', t: 'Îl știu pe dinafară! Dar pe note nu l-am citit niciodată.' },
  { c: 'B', poza: 'arata', t: 'Citim în trei pași. Întâi doar numele notelor, adică înălțimile. Apoi doar duratele, adică ritmul. La urmă le punem împreună. Și urmărim notele cu degetul, de la stânga la dreapta.', s: { obiecte: [...rand(R1), { k: 'deget', e: '👉', m: 44, x: 110, y: 300 }] } },
  { c: 'B', q: { text: 'Care este primul pas când citim o melodie nouă?', var: ['citim numele notelor', 'cântăm cu versuri', 'batem doar pauzele'], corect: 'citim numele notelor', bine: 'Corect! Întâi înălțimile, apoi duratele, apoi amândouă.', rau: 'Pornim încet: întâi citim numele notelor. Versurile vin la urmă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul rând: do pe linia suplimentară, re sub linia întâi, mi pe linia întâi, apoi înapoi la do. Melodia urcă pas cu pas și coboară dintr-un salt. Rândul are două măsuri la fel.', s: { obiecte: rand(R1, { nume: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând: mi, fa, sol. Urcă tot pas cu pas, de pe linia întâi până pe linia a doua. Și el se repetă.', s: { obiecte: rand(R2, { nume: true }) } },
  { c: 'B', q: { text: 'Al treilea rând începe pe linia a doua, urcă o treaptă și revine. Ce note sunt?', var: ['sol, la, sol', 'mi, fa, mi', 'la, si, la'], corect: 'sol, la, sol', bine: 'Bravo! Sol pe linia a doua, la în spațiul al doilea, iar sol.', rau: 'Pe linia a doua stă sol. O treaptă mai sus, în spațiul al doilea, stă la. Deci: sol, la, sol.' }, s: { obiecte: rand(R3, { nume: true, ascunse: [0, 1, 2], lum: [0, 1, 2] }) } },
  { c: 'B', poza: 'arata', t: 'Rândul al treilea continuă: fa, mi, do. Iar ultimul rând este do, sol, do, cu sol din octava mică, sub două linii suplimentare. De la do la sol de jos, melodia face un salt mare.', s: { obiecte: rand(R4, { nume: true, lum: [1, 4] }) } },
  { c: 'B', poza: 'arata', t: 'Acum ritmul, rând cu rând. Primul rând are numai pătrimi: ta, ta, ta, ta. Al doilea: ta, ta, ta-a, pentru că sol este o doime. Al treilea: ti-ti, ti-ti, ta, ta. Ultimul: ta, ta, ta-a.', s: { obiecte: rand(R3, { ritm: true }) } },
  { c: 'B', q: { text: 'În rândul do, sol, do, ultima notă are capul gol. Cât o ținem?', var: ['doi timpi', 'un timp', 'jumătate de timp'], corect: 'doi timpi', bine: 'Corect! Este o doime: ta-a.', rau: 'Capul gol cu codiță arată doimea. O ținem doi timpi.' }, s: { obiecte: rand(R4, { ritm: true, lum: [2, 5] }) } },
  { c: 'B', q: { text: 'Câte măsuri are, în total, cântecul Frate Ioane, dacă fiecare rând are două măsuri?', var: ['opt', 'patru', 'două'], corect: 'opt', bine: 'Bravo! Patru rânduri, câte două măsuri: opt măsuri.', rau: 'Sunt patru rânduri, iar fiecare are două măsuri. Patru ori doi fac opt.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum punem totul împreună și solfegiem, adică cântăm cu numele notelor, în ritmul lor. Primul rând: do, re, mi, do. Al doilea: mi, fa, sooool.', s: { obiecte: rand(R2, { nume: true, ritm: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea, mai repede: sol-la-sol-fa, mi, do. Al patrulea, rar: do, sol, dooo. Abia acum punem și versurile.', s: { obiecte: rand(R3, { nume: true, ritm: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Cu notele e ca și cum aș auzi cântecul din nou!' },
  { c: 'B', poza: 'arata', t: 'Jocul detectivului! Am copiat primul rând, dar am schimbat o notă. Compară cu ce știi: do, re, mi, do.', s: { obiecte: rand(R1X, { nume: false }) } },
  { c: 'B', q: { text: 'Care notă e schimbată în primul rând?', var: ['a treia', 'prima', 'a patra'], corect: 'a treia', bine: 'Bravo, detectivule! A treia notă stă în spațiul întâi, deci e fa. Trebuia mi, pe linia întâi.', rau: 'Privește a treia notă: stă în spațiul întâi, deci e fa. În cântec, acolo e mi, pe linia întâi.' }, s: { obiecte: rand(R1X, { lum: [2] }) } },
  { c: 'B', q: { text: 'În do, sol, do, melodia merge cu pași mici sau sare?', var: ['sare', 'merge pas cu pas', 'stă pe loc'], corect: 'sare', bine: 'Corect! De la do la sol de jos este un salt mare.', rau: 'Între do și sol de jos sunt mai multe trepte. Melodia nu merge pas cu pas, ci sare.' }, s: { obiecte: rand(R4, { nume: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să cânți direct cu versurile, fără să citești notele. Așa repeți doar ce știi pe dinafară. Ca să înveți să citești, ia mereu pașii la rând.' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când o notă se repetă, stă exact în același loc. În ultimul rând, do apare de patru ori, mereu pe linia suplimentară.', s: { obiecte: rand(R4, { nume: true, lum: [0, 2, 3, 5] }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e la scris. Capul notei trebuie să fie exact tăiat de linie sau exact între două linii. Un cap desenat pe jumătate nu se poate citi. Codița merge în sus, în dreapta capului, la notele de jos, și în jos, în stânga capului, la notele de sus.', s: { obiecte: [PORT([N(2, 220, 'p', { l: true }), N(9, 400, 'p', { l: true })]), eti('a', 'codița în sus', 220), eti('b', 'codița în jos', 400)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: înainte de fiecare bară de măsură, socotim timpii. Iar o tăcere nu se lasă loc gol: se scrie o pauză.', s: { obiecte: [cuc(8, 7), ...ETCUC] } },
  { c: 'B', q: { text: 'Cum scriem o tăcere de un timp într-o melodie?', var: ['cu o pauză de pătrime', 'lăsăm un loc gol', 'cu o bară de măsură'], corect: 'cu o pauză de pătrime', bine: 'Corect! Tăcerea are și ea semnul ei.', rau: 'Locul gol nu spune cât tăcem. O tăcere de un timp se scrie cu o pauză de pătrime.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum scriem noi chemarea cucului. Cucul cântă de sus în jos: cu-cu, adică sol, mi. Pasul întâi: cheia sol și măsura de doi timpi.', s: { obiecte: [cuc(0), { k: 'cuc', e: '🐦', m: 60, x: 560, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Pasul al doilea: sol pe linia a doua, mi pe linia întâi, două pătrimi. Doi timpi fac o măsură, deci punem bara. Repetăm: sol, mi, și încă o bară.', s: { obiecte: [cuc(4, 1), ...ETCUC.slice(0, 4)] } },
  { c: 'B', q: { text: 'Unde scriem nota mi?', var: ['pe linia întâi', 'pe linia a doua', 'în spațiul întâi'], corect: 'pe linia întâi', bine: 'Corect! Mi stă pe linia întâi.', rau: 'Pe linia a doua stă sol, în spațiul întâi stă fa. Mi stă pe linia întâi.' } },
  { c: 'B', poza: 'arata', t: 'Pasul al treilea: cucul se grăbește, sol-sol, mi-mi, în optimi. La sfârșit, sol și o pauză de pătrime. Încheiem cu bara dublă.', s: { obiecte: [cuc(8, 7), ...ETCUC] } },
  { c: 'B', q: { text: 'Măsura sol-sol, mi-mi are patru optimi. Câți timpi are?', var: ['doi', 'patru', 'unul'], corect: 'doi', bine: 'Bravo! Două optimi fac un timp, deci patru optimi fac doi timpi.', rau: 'Două optimi țin un timp. Patru optimi țin doi timpi, cât cere măsura.' } },
  { c: 'B', poza: 'arata', t: 'Acum îi scriem cucului un răspuns: întoarcem melodia pe dos, de jos în sus. Mi, sol, mi, sol, apoi mi-mi, sol-sol, iar la sfârșit coborâm acasă, pe do, cu o doime.', s: { obiecte: RASPUNS } },
  { c: 'C', poza: 'bucuros', t: 'Cucul întreabă, iar melodia mea îi răspunde. Am compus și am scris o melodie!' },
  { c: 'B', q: { text: 'Răspunsul se încheie pe do, cu o doime. Unde stă do?', var: ['pe linia suplimentară de jos', 'pe linia întâi', 'în spațiul al doilea'], corect: 'pe linia suplimentară de jos', bine: 'Corect! Do unu are linia lui mică, sub portativ.', rau: 'Do unu nu încape pe portativ: stă pe o linie suplimentară, sub el.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim și cum scriem o melodie.', s: { obiecte: [], card: { titlu: '⭐ Citim și scriem', randuri: ['Urmărim notele cu degetul, de la stânga la dreapta.', 'Citim întâi înălțimile, apoi duratele, apoi amândouă.', 'Solfegiem: cântăm cu numele notelor. Versurile vin la urmă.', 'Scriem: cheia, măsura, notele, barele, pauzele, bara dublă.', 'Înainte de fiecare bară, socotim timpii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citim de la stânga la dreapta: întâi numele notelor, apoi ritmul, apoi amândouă. Înainte de bară, socotim timpii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Al doilea pas, când citim o melodie, este...', null, 'citim duratele', ['cântăm cu versuri', 'desenăm cheia']),
    e('Cântatul cu numele notelor se numește...', null, 'solfegiu', ['acompaniament', 'refren']),
    e('În Frate Ioane, rândul „mi, fa, sol” urcă...', null, 'pas cu pas', ['printr-un salt mare', 'și coboară imediat']),
    e('Nota sol din „do, sol, do” este...', null, 'sol din octava mică', ['sol de pe linia a doua', 'sol de deasupra portativului']),
    e('O notă repetată se scrie...', null, 'în același loc pe portativ', ['mai sus de fiecare dată', 'cu alt cap']),
    e('La notele de jos, codița merge...', null, 'în sus, în dreapta capului', ['în jos, în dreapta capului', 'orizontal']),
    e('O tăcere de jumătate de timp se scrie cu...', null, 'o pauză de optime', ['o pauză de pătrime', 'un loc gol']),
    e('Într-o măsură de doi timpi intră...', null, 'o pătrime și două optimi', ['două doimi', 'trei pătrimi'], 'O pătrime: un timp. Două optimi: încă un timp. Împreună: doi timpi.'),
    e('La sfârșitul melodiei scriem...', null, 'bara dublă', ['cheia sol', 'cifrele măsurii']),
  ];
}
