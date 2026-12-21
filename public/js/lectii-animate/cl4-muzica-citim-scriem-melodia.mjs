// Muzică și mișcare, clasa a IV-a: Citim și scriem o melodie cunoscută – citirea în trei pași (înălțimile, apoi duratele,
// apoi amândouă), pe cântecul tradițional „Frate Ioane” (măsura de patru timpi: do re mi do | mi fa sol | sol-la-sol-fa
// mi do | do sol do, cu sol din octava mică); urmărim notele cu degetul; scriem o melodie scurtă, „chemarea cucului”
// (sol – mi, cu o pauză de pătrime), pas cu pas: cheia, măsura, notele, barele. Portativul e desenat (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-citim-scriem-melodia', titlu: 'Citim și scriem o melodie cunoscută', icon: '📝', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-citim-scriem-melodia'] };
export const CAPITOLE = ['Pornim', 'Citim înălțimile', 'Citim duratele', 'Scriem o melodie', 'Regula'];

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
// „Frate Ioane”, pe rânduri: [elemente, x-urile notelor, nume, ritm, opțiuni]
const R1 = { el: [N(0, 140), N(1, 190), N(2, 240), N(0, 290), N(0, 360), N(1, 410), N(2, 460), N(0, 510)], x: [140, 190, 240, 290, 360, 410, 460, 510], nume: ['do', 're', 'mi', 'do', 'do', 're', 'mi', 'do'], ritm: ['ta', 'ta', 'ta', 'ta', 'ta', 'ta', 'ta', 'ta'], opt: { masura: ['4', '4'], bare: [325, 545] } };
const R2 = { el: [N(2, 140), N(3, 200), N(4, 270, 'd'), N(2, 370), N(3, 430), N(4, 500, 'd')], x: [140, 200, 270, 370, 430, 500], nume: ['mi', 'fa', 'sol', 'mi', 'fa', 'sol'], ritm: ['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'], opt: { masura: ['4', '4'], bare: [335, 565] } };
const R3 = { el: [O2(4, 150, 5, 195), O2(4, 245, 3, 290), N(2, 350), N(0, 420)], x: [150, 195, 245, 290, 350, 420], nume: ['sol', 'la', 'sol', 'fa', 'mi', 'do'], ritm: ['ti', 'ti', 'ti', 'ti', 'ta', 'ta'], opt: { masura: ['4', '4'], bare: [470] } };
const R4 = { el: [N(0, 140), N(-3, 200), N(0, 270, 'd'), N(0, 370), N(-3, 430), N(0, 500, 'd')], x: [140, 200, 270, 370, 430, 500], nume: ['do', 'sol', 'do', 'do', 'sol', 'do'], ritm: ['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'], opt: { masura: ['4', '4'], bare: [335], finala: 570 } };
// nume, ritm: ce etichete arătăm; lum: indicii notelor luminate; ascunse: indicii cu „?” în loc de nume
const rand = (R, { nume = false, ritm = false, lum = [], ascunse = [] } = {}) => {
  let j = 0;
  const el = R.el.map((o) => { const ii = o.t === 'o2' ? [j++, j++] : [j++]; return { ...o, l: ii.some((i) => lum.includes(i)) }; });
  return [
    PORT(el, R.opt),
    ...(nume ? R.nume.map((w, i) => eti(`n${i}`, ascunse.includes(i) ? '?' : w, R.x[i], 285, lum.includes(i) ? GALBEN : undefined)) : []),
    ...(ritm ? R.ritm.map((w, i) => sub(`r${i}`, w, R.x[i])) : []),
  ];
};
// Chemarea cucului (melodie scurtă, inventată pentru lecție), măsura de doi timpi: sol mi | sol mi | sol-sol mi-mi | sol, pauză
const CUC = [N(4, 135), N(2, 190), N(4, 255), N(2, 310), O2(4, 375, 4, 405), O2(2, 445, 2, 475), N(4, 535), R(570, 'p')];
const cuc = (cate, lum = -1) => [
  PORT(CUC.slice(0, cate).map((o, i) => ({ ...o, l: i === lum })), { masura: ['2', '4'], bare: [cate >= 2 && 225, cate >= 4 && 345, cate >= 6 && 505].filter(Boolean), finala: cate >= 8 ? 595 : undefined, x2: 600 }),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi citim o melodie întreagă de pe portativ, ca muzicienii, apoi scriem noi una mică. Pornim de la un cântec tradițional pe care îl știi: Frate Ioane.', s: { obiecte: rand(R1) } },
  { c: 'C', poza: 'gandeste', t: 'Sunt atâtea note! De unde încep?' },
  { c: 'B', poza: 'arata', t: 'Încet, în trei pași. Întâi citim doar numele notelor, adică înălțimile. Apoi citim doar duratele, adică ritmul. La urmă le punem împreună și cântăm. Urmărim notele cu degetul, de la stânga la dreapta.', s: { obiecte: [...rand(R1), { k: 'deget', e: '👉', m: 44, x: 110, y: 300 }] } },

  // Citim înălțimile
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul rând. Prima notă stă pe linia suplimentară: do. Urcăm o treaptă, sub linia întâi: re. Apoi pe linia întâi: mi. Și înapoi la do. Rândul se repetă: do, re, mi, do.', s: { obiecte: rand(R1, { nume: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând pornește de pe linia întâi: mi. Urcăm în spațiul întâi: fa. Apoi pe linia a doua: sol. Și iar: mi, fa, sol.', s: { obiecte: rand(R2, { nume: true, ascunse: [2, 5] }) } },
  { c: 'B', q: { text: 'Pe ce notă se oprește melodia, pe linia a doua?', var: ['sol', 'la', 'fa'], corect: 'sol', bine: 'Corect! Pe linia a doua, acolo unde pornește cheia, stă sol.', rau: 'Linia a doua este linia cheii sol. Acolo stă nota sol.' }, s: { obiecte: rand(R2, { nume: true, ascunse: [2, 5], lum: [2, 5] }) } },
  { c: 'B', poza: 'arata', t: 'Ultimul rând: do, sol, do. Atenție, aici sol coboară sub do, sub două linii suplimentare. Este sol din octava mică.', s: { obiecte: rand(R4, { nume: true, lum: [1, 4] }) } },
  { c: 'B', q: { text: 'În rândul do, sol, do, nota sol este...', var: ['sub do, cu două linii suplimentare', 'pe linia a doua', 'deasupra portativului'], corect: 'sub do, cu două linii suplimentare', bine: 'Bravo! Melodia coboară jos, la sol din octava mică.', rau: 'Privește: sol stă sub do, sub cele două linii suplimentare. Este sol de jos.' } },

  // Citim duratele
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim doar ritmul. În primul rând toate notele sunt pătrimi: ta, ta, ta, ta. În al doilea rând: ta, ta, ta-a. Nota sol are capul gol, deci e o doime și ține doi timpi.', s: { obiecte: rand(R2, { ritm: true, lum: [2, 5] }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea rând are optimi, unite două câte două: ti-ti, ti-ti. Apoi două pătrimi: ta, ta. Bate cu mine din palme: ti-ti, ti-ti, ta, ta.', s: { obiecte: rand(R3, { ritm: true }) } },
  { c: 'B', q: { text: 'Cum batem ritmul: două perechi de optimi, apoi două pătrimi?', var: ['ti-ti, ti-ti, ta, ta', 'ta, ta, ti-ti, ti-ti', 'ta-a, ta-a'], corect: 'ti-ti, ti-ti, ta, ta', bine: 'Corect! Întâi optimile repezi, apoi pătrimile.', rau: 'Citim de la stânga: întâi două perechi de optimi, ti-ti, ti-ti, apoi două pătrimi, ta, ta.' } },
  { c: 'B', poza: 'arata', t: 'Pasul al treilea: le punem împreună. Cântăm cu numele notelor, în ritmul lor: sol-la-sol-fa, mi, do. Cântatul cu numele notelor se numește solfegiu.', s: { obiecte: rand(R3, { nume: true, ritm: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Sol-la-sol-fa, mi, do! Am citit și am cântat, ca un muzician!' },

  // Scriem o melodie
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum scriem noi o melodie scurtă: chemarea cucului. Cucul cântă de sus în jos: cu-cu, adică sol, mi. Întâi desenăm cheia sol și măsura de doi timpi.', s: { obiecte: [...cuc(0), { k: 'cuc', e: '🐦', m: 60, x: 560, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Scriem sol pe linia a doua și mi pe linia întâi, amândouă pătrimi. Doi timpi fac o măsură, așa că punem o bară de măsură. Apoi încă o dată: sol, mi.', s: { obiecte: [...cuc(4, 1), eti('a', 'sol', 135), eti('b', 'mi', 190, 285, GALBEN), eti('c', 'sol', 255), eti('d', 'mi', 310)] } },
  { c: 'B', q: { text: 'Unde scriem nota mi?', var: ['pe linia întâi', 'pe linia a doua', 'în spațiul întâi'], corect: 'pe linia întâi', bine: 'Corect! Mi stă pe linia întâi, cea de jos.', rau: 'Pe linia a doua stă sol, în spațiul întâi stă fa. Mi stă pe linia întâi.' } },
  { c: 'B', poza: 'arata', t: 'Cucul se grăbește: sol-sol, mi-mi, în optimi. Iar la sfârșit: sol și o pauză de pătrime. În pauză tăcem, dar numărăm timpul.', s: { obiecte: [...cuc(8, 7), eti('a', 'sol', 135), eti('b', 'mi', 190), eti('c', 'sol', 255), eti('d', 'mi', 310), eti('e', 'sol sol', 390), eti('f', 'mi mi', 460), eti('g', 'sol', 535), eti('h', 'pauză', 570, 320, GALBEN)] } },
  { c: 'B', q: { text: 'Ultima măsură are o pătrime și o pauză de pătrime. Câți timpi are?', var: ['doi', 'unul', 'trei'], corect: 'doi', bine: 'Bravo! Un timp de cântat și un timp de tăcere: doi timpi, cât cere măsura.', rau: 'Pătrimea ține un timp, pauza de pătrime încă unul. Împreună: doi timpi.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim și cum scriem o melodie.', s: { obiecte: [], card: { titlu: '⭐ Citim și scriem', randuri: ['Urmărim notele cu degetul, de la stânga la dreapta.', 'Citim întâi înălțimile, apoi duratele, apoi amândouă.', 'Cântatul cu numele notelor se numește solfegiu.', 'Scriem: cheia, măsura, notele, apoi barele de măsură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Citim de la stânga la dreapta: întâi numele notelor, apoi ritmul, apoi amândouă. Sol stă pe linia a doua, mi pe linia întâi.' });
  return [
    e('Notele le citim...', null, 'de la stânga la dreapta', ['de la dreapta la stânga', 'de jos în sus']),
    e('Cântatul cu numele notelor se numește...', null, 'solfegiu', ['refren', 'dirijat']),
    e('Frate Ioane începe cu notele...', null, 'do, re, mi, do', ['mi, fa, sol', 'do, sol, do']),
    e('Cum citim, întâi?', null, 'numele notelor', ['cântăm direct cu versuri', 'doar pauzele']),
    e('Ce notă scriem pe linia a doua?', null, 'sol', ['mi', 'la']),
    e('Nota cu capul gol din „mi, fa, sol” ține...', null, 'doi timpi', ['un timp', 'jumătate de timp']),
    e('Într-o măsură de doi timpi, după două pătrimi punem...', null, 'o bară de măsură', ['o cheie sol', 'încă o pătrime']),
  ];
}
