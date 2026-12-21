// Muzică și mișcare, clasa a IV-a: Inventăm mici melodii – improvizația (inventăm muzica pe loc); pornim de la un grup de
// sunete dat (sol, mi, la, ca în multe numărători ale copiilor; apoi do, re, mi, sol, la) sau de la un ritm dat (ta, ta |
// ti-ti, ta); întrebarea muzicală (se oprește pe sol) și răspunsul (se întoarce acasă, pe do); mișcări asociate (mâna urcă
// și coboară cu melodia); compunem și pe calculator, cu un program de scris note. Melodiile de pe tablă sunt inventate
// pentru lecție. Portativul e desenat (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-improvizam-melodii', titlu: 'Inventăm mici melodii', icon: '✨', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-improvizam-melodii'] };
export const CAPITOLE = ['Pornim', 'Pornim de la sunete', 'Pornim de la un ritm', 'Întrebare și răspuns', 'Regula'];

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

const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const sub = (k, w, x, y = 322) => ({ k, w, m: 20, c: GALBEN, x: 12 + x, y });
// Cele trei sunete date: sol, mi, la
const TREI = [PORT([N(4, 200, 'p', { l: true }), N(2, 312, 'p', { l: true }), N(5, 424, 'p', { l: true })]), eti('a', 'sol', 200, 285, GALBEN), eti('b', 'mi', 312, 285, GALBEN), eti('c', 'la', 424, 285, GALBEN)];
// Melodia cu sol, mi, la: sol mi | sol-sol mi | la-la sol | mi (doime)
const SML = [PORT([N(4, 135), N(2, 185), O2(4, 245, 4, 280), N(2, 340), O2(5, 405, 5, 440), N(4, 500), N(2, 565, 'd')], { masura: ['2', '4'], bare: [215, 375, 530], finala: 595, x2: 600 }),
  ...[['sol', 135], ['mi', 185], ['sol sol', 262], ['mi', 340], ['la la', 422], ['sol', 500], ['mi', 565]].map(([w, x], i) => eti(`n${i}`, w, x))];
// Ritmul dat: ta, ta | ti-ti, ta (pe o singură notă, ca să-l vedem)
const RITM = [PORT([N(4, 160), N(4, 240), O2(4, 360, 4, 410), N(4, 480)], { masura: ['2', '4'], bare: [300], finala: 560 }), ...[['ta', 160], ['ta', 240], ['ti', 360], ['ti', 410], ['ta', 480]].map(([w, x], i) => eti(`r${i}`, w, x))];
// Întrebarea (se oprește pe sol) și răspunsul (se oprește pe do), pe același ritm
const IR = (lum = []) => [PORT([N(0, 130), N(1, 180), O2(2, 235, 2, 265), N(4, 320, 'p', { l: lum.includes(0) }), N(5, 380), N(4, 430), O2(2, 485, 1, 515), N(0, 570, 'p', { l: lum.includes(1) })], { masura: ['2', '4'], bare: [210, 350, 460], finala: 595, x2: 600 }),
  ...[['do', 130], ['re', 180], ['mi mi', 250], ['sol', 320], ['la', 380], ['sol', 430], ['mi re', 500], ['do', 570]].map(([w, x], i) => eti(`n${i}`, w, x, 285, (i === 3 && lum.includes(0)) || (i === 7 && lum.includes(1)) ? GALBEN : undefined)),
  sub('q', 'întrebarea', 220), sub('r', 'răspunsul', 470)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi devii compozitor! Inventăm mici melodii, chiar pe loc. Asta se numește improvizație.', s: { obiecte: [{ k: 'st', e: '✨', m: 120, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu? Să inventez muzică? Credeam că doar compozitorii mari fac asta!' },
  { c: 'B', poza: 'arata', t: 'Toți marii compozitori au început jucându-se cu sunete. Iar ca să nu ne pierdem, pornim mereu de la ceva dat: câteva sunete sau un ritm. Cu ele ne jucăm, le repetăm și le schimbăm.' },

  // Pornim de la sunete
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la trei sunete: sol, mi și la. Cu ele sunt făcute multe numărători și strigături ale copiilor. Sol pe linia a doua, mi pe linia întâi, la în spațiul al doilea.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Iată o melodie inventată cu ele: sol, mi, sol-sol, mi, la-la, sol, mi. Am repetat sol și mi, apoi am urcat la la și ne-am întors. Cânt-o cu mine!', s: { obiecte: SML } },
  { c: 'C', poza: 'bucuros', t: 'Sună ca o strigare de la joacă! Pot să inventez și eu una, tot cu sol, mi, la?' },
  { c: 'B', q: { text: 'Avem voie să folosim sol, mi și la. Ce notă NU folosim?', rostit: 'Avem voie să folosim sol, mi și la. Ce notă nu folosim?', var: ['fa', 'sol', 'la'], corect: 'fa', bine: 'Corect! Fa nu face parte din grupul dat. Ne jucăm doar cu sol, mi și la.', rau: 'Grupul dat este sol, mi, la. Nota fa nu este în grup.' }, s: { obiecte: TREI } },

  // Pornim de la un ritm
  { cap: 2, c: 'B', poza: 'arata', t: 'Altfel: pornim de la un ritm dat. De exemplu: ta, ta, ti-ti, ta. Întâi îl batem din palme, ca să-l simțim.', s: { obiecte: RITM } },
  { c: 'B', poza: 'arata', t: 'Acum punem pe fiecare bătaie câte o notă, pe care o alegem noi. De exemplu: do, re, mi-mi, sol. Ritmul rămâne același, dar melodia e a noastră.', s: { obiecte: [PORT([N(0, 160), N(1, 240), O2(2, 360, 2, 410), N(4, 480)], { masura: ['2', '4'], bare: [300], finala: 560 }), ...[['do', 160], ['re', 240], ['mi', 360], ['mi', 410], ['sol', 480]].map(([w, x], i) => eti(`r${i}`, w, x)), ...[['ta', 160], ['ta', 240], ['ti', 360], ['ti', 410], ['ta', 480]].map(([w, x], i) => sub(`s${i}`, w, x))] } },
  { c: 'B', q: { text: 'Ritmul dat este ta, ta, ti-ti, ta. Câte note scriem?', var: ['cinci', 'patru', 'trei'], corect: 'cinci', bine: 'Bravo! Ta, ta, ti, ti, ta: cinci note, dintre care două sunt optimi.', rau: 'Numără fiecare silabă: ta, ta, ti, ti, ta. Sunt cinci note.' } },

  // Întrebare și răspuns
  { cap: 3, c: 'B', poza: 'arata', t: 'Un truc al compozitorilor: întrebarea și răspunsul. Prima frază se oprește pe sol, ca și cum ar întreba ceva. A doua frază, pe același ritm, se întoarce acasă, pe do, ca un răspuns.', s: { obiecte: IR([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Mișcăm și mâna cu melodia: când urcă, ridicăm mâna. Când coboară, o coborâm. La sfârșitul răspunsului, pe do, punem mâna jos, ca pe un punct la sfârșitul propoziției.', s: { obiecte: IR([1]) } },
  { c: 'B', q: { text: 'Pe ce notă se termină, de obicei, răspunsul, ca să sune încheiat?', var: ['pe do', 'pe re', 'pe la'], corect: 'pe do', bine: 'Corect! Pe do, melodia se simte acasă.', rau: 'Ca să sune încheiată, melodia se întoarce acasă, pe do.' } },
  { c: 'B', poza: 'arata', t: 'Putem compune și pe calculator sau pe tabletă, cu un program de scris note. Așezăm notele pe portativ, le ascultăm, apoi schimbăm ce nu ne place și ascultăm din nou.', s: { obiecte: [{ k: 'pc', e: '💻', m: 110, x: 200, y: 160 }, et('p1', 'scriem → ascultăm → schimbăm', 430, 160, GALBEN, 20)] } },
  { c: 'C', poza: 'bucuros', t: 'Am compus o întrebare și un răspuns! Le-am ascultat pe calculator și sună ca un cântec adevărat.' },
  { c: 'B', q: { text: 'Ce face prima frază, întrebarea?', var: ['se oprește ca și cum ar întreba', 'încheie melodia pe do', 'nu are ritm'], corect: 'se oprește ca și cum ar întreba', bine: 'Bravo! Întrebarea rămâne parcă în aer, așteptând răspunsul.', rau: 'Întrebarea se oprește pe o notă ca sol, parcă în aer. Răspunsul încheie pe do.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum inventăm melodii.', s: { obiecte: [], card: { titlu: '⭐ Inventăm melodii', randuri: ['Improvizația înseamnă să inventăm muzica pe loc.', 'Pornim de la câteva sunete date sau de la un ritm dat.', 'Întrebarea se oprește pe sol, răspunsul se întoarce pe do.', 'Mâna urcă și coboară cu melodia. Ascultăm și îmbunătățim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Improvizăm pornind de la sunete date sau de la un ritm dat. Întrebarea se oprește pe sol, răspunsul se întoarce acasă, pe do.' });
  return [
    e('A inventa muzica pe loc se numește...', null, 'improvizație', ['solfegiu', 'refren']),
    e('Ca să nu ne pierdem când improvizăm, pornim de la...', null, 'sunete sau un ritm date', ['o pagină goală', 'cel mai tare sunet']),
    e('Răspunsul muzical se termină, de obicei, pe...', null, 'do', ['fa', 'si']),
    e('Când melodia urcă, mâna...', null, 'urcă și ea', ['coboară', 'stă pe loc']),
    e('Ritmul ta, ta, ti-ti, ta are câte note?', null, 'cinci', ['patru', 'șase']),
    e('Nota la, în cheia sol, stă...', null, 'în spațiul al doilea', ['pe linia întâi', 'pe linia a cincea']),
    e('Pe calculator, după ce așezăm notele...', null, 'le ascultăm și le schimbăm', ['le ștergem imediat', 'nu le mai ascultăm']),
  ];
}
