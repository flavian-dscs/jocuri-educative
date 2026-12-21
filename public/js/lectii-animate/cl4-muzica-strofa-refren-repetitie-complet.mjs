// Muzică și mișcare, clasa a IV-a (varianta Completă): Strofa, refrenul, repetiția și semnul de repetiție, pe larg –
// strofa (aceeași melodie, versuri noi), refrenul (se repetă întocmai), legătura text – melodie (tot atâtea silabe);
// harta cântecului și literele formei (A, B, A, B), repetiție și schimbare; semnul de repetiție (de început și de sfârșit;
// fără semn de început ne întoarcem la începutul cântecului); exersăm: un cântec cu trei strofe, „Frate Ioane” scris cu
// semne de repetiție, strofă stând – refren mișcându-ne; capcane: literele arată melodia, nu versurile; „de două ori”,
// nu „de trei”; punctele privesc spre muzica de repetat; aplicăm: compunem o strofă nouă cu șapte silabe pe vers.
// Cântec original pentru lecție: „Iarnă albă”, de Noti. Portativul e desenat (SVG).
// Varianta De bază: cl4-muzica-strofa-refren-repetitie. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-strofa-refren-repetitie-complet', baza: 'cl4-muzica-strofa-refren-repetitie', titlu: 'Strofa, refrenul, repetiția și semnul de repetiție', icon: '🔁', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-strofa-refren-repetitie'] };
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

const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 22) => ({ k, w, m, c: ALB, x, y });
const S1 = ['Fulgii cad din cer ușor,', 'Fac pe jos un alb covor.'];
const S2 = ['Sania pornește-n zbor,', 'Râdem toți, cântăm în cor.'];
const S3 = ['Facem om de nea frumos,', 'Cu un morcov drept nas gros.'];
const RF = ['Iarnă albă, iarnă dragă,', 'Te-așteptăm o vară-ntreagă!'];
const text = (titlu, randuri, bg, y = 110) => [et('tt', titlu, 312, y - 50, bg, 24), ...randuri.map((r, i) => ALBT(`v${i}`, r, 312, y + i * 40))];
// Harta: o listă de [nume, culoare, literă]
const harta = (parti, litere = false, lum = []) => {
  const pas = Math.min(146, Math.floor(560 / parti.length)), x0 = 312 - ((parti.length - 1) * pas) / 2;
  return parti.flatMap(([w, bg, l], i) => [
    { ...et(`h${i}`, w, x0 + i * pas, 150, bg, parti.length > 4 ? 18 : 22), lumina: lum.includes(i) },
    ...(litere ? [{ k: `l${i}`, w: l, m: 40, c: bg, x: x0 + i * pas, y: 230 }] : []),
  ]);
};
const S = (n) => [`Strofa ${n}`, GALBEN, 'A'];
const R_ = ['Refren', ALBASTRU, 'B'];
const H4 = [S(1), R_, S(2), R_];
const H6 = [S(1), R_, S(2), R_, S(3), R_];
// „Frate Ioane” cu semne de repetiție: un rând scris o dată, cântat de două ori.
const rep = (note, nume, lum = false, opt = {}) => [PORT(note.map((o) => ({ ...o, l: lum })), { masura: ['4', '4'], rep: [[125, 'start'], [430, 'stop']], x2: 470, ...opt }), ...nume.map(([w, x], i) => eti(`n${i}`, w, x)), et('x2', '× 2', 520, 150, GALBEN, 30)];
const IOANE1 = rep([N(0, 190), N(1, 250), N(2, 310), N(0, 370)], [['do', 190], ['re', 250], ['mi', 310], ['do', 370]]);
const IOANE2 = (lum) => rep([N(2, 200), N(3, 270), N(4, 350, 'd')], [['mi', 200], ['fa', 270], ['sol', 350]], lum);
// Doar semnul de sfârșit: ne întoarcem la începutul cântecului.
const FARA_INCEPUT = [PORT([N(4, 150), N(2, 220), N(4, 290), N(2, 360)], { masura: ['2', '4'], bare: [255], rep: [[420, 'stop']], x2: 450 }), et('in', '↩ de la început', 312, 300)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi desenăm harta unui cântec, ca exploratorii. Aflăm care părți se repetă, care se schimbă și cum scriem o repetiție cu un singur semn.', s: { obiecte: harta(H4) } },
  { c: 'C', poza: 'gandeste', t: 'La multe cântece, o parte revine iar și iar. Pe aceea o cântă toată lumea, chiar și cine nu știe restul!' },
  { c: 'B', poza: 'arata', t: 'Partea aceea are un nume: refrenul. Iar părțile care spun povestea mai departe se numesc strofe. Le cunoști de anul trecut, iar azi mergem mai departe.' },
  { c: 'B', q: { text: 'Cum se numește partea care revine la fel după fiecare strofă?', var: ['refren', 'strofă', 'titlu'], corect: 'refren', bine: 'Corect! Refrenul revine întocmai.', rau: 'Partea care revine la fel, cu aceleași versuri, se numește refren.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă cântecul meu, Iarnă albă. Prima strofă: Fulgii cad din cer ușor, fac pe jos un alb covor.', s: { obiecte: text('Strofa 1', S1, GALBEN) } },
  { c: 'B', poza: 'arata', t: 'Refrenul: Iarnă albă, iarnă dragă, te-așteptăm o vară-ntreagă! Îl cântăm după fiecare strofă, cu aceleași versuri și aceeași melodie.', s: { obiecte: text('Refren', RF, ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'A doua strofă: Sania pornește-n zbor, râdem toți, cântăm în cor. Versurile sunt noi, dar melodia e aceeași ca la prima strofă. Ca să încapă pe aceeași melodie, versurile au tot atâtea silabe: câte șapte pe fiecare rând.', s: { obiecte: [...text('Strofa 2', S2, GALBEN), et('sil', 'Sa-ni-a por-neș-te-n zbor: 7 silabe', 312, 260, '#fffbea', 20)] } },
  { c: 'B', poza: 'arata', t: 'Harta cântecului: strofa unu, refren, strofa doi, refren. Muzicienii notează melodiile cu litere. Prima melodie este A. O melodie nouă, diferită, este B. Forma cântecului este A, B, A, B.', s: { obiecte: harta(H4, true) } },
  { c: 'B', poza: 'arata', t: 'Așa vedem două lucruri importante în muzică: repetiția și schimbarea. Repetiția ne ajută să ținem minte. Schimbarea aduce ceva nou, ca să nu ne plictisim.', s: { obiecte: harta(H4, true, [1, 3]) } },
  { c: 'B', poza: 'arata', t: 'Pe portativ, repetiția are semnul ei. Semnul de repetiție e format dintr-o bară groasă, o bară subțire și două puncte. Ce stă între semnul de început și cel de sfârșit se cântă de două ori.', s: { obiecte: IOANE1 } },
  { c: 'B', q: { text: 'De câte ori cântăm ce stă între semnele de repetiție?', var: ['de două ori', 'o singură dată', 'de patru ori'], corect: 'de două ori', bine: 'Corect! Semnul spune: încă o dată.', rau: 'Semnul de repetiție înseamnă: cântă încă o dată. Deci de două ori în total.' }, s: { obiecte: IOANE1 } },
  { c: 'B', poza: 'arata', t: 'Uneori lipsește semnul de început. Atunci, când ajungem la semnul de sfârșit, ne întoarcem chiar la începutul cântecului și cântăm totul încă o dată.', s: { obiecte: FARA_INCEPUT } },
  { c: 'B', q: { text: 'Strofele unui cântec au...', var: ['aceeași melodie și versuri diferite', 'melodii diferite și aceleași versuri', 'totul la fel'], corect: 'aceeași melodie și versuri diferite', bine: 'Bravo! De aceea strofele primesc aceeași literă, A.', rau: 'Strofele păstrează melodia și schimbă versurile. Refrenul păstrează și melodia, și versurile.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Am mai scris o strofă: Facem om de nea frumos, cu un morcov drept nas gros. Acum cântecul are trei strofe, fiecare urmată de refren.', s: { obiecte: harta(H6, true) } },
  { c: 'B', q: { text: 'Cântecul are trei strofe, fiecare urmată de refren. De câte ori cântăm refrenul?', var: ['de trei ori', 'o dată', 'de șase ori'], corect: 'de trei ori', bine: 'Corect! După fiecare strofă, câte un refren.', rau: 'Numără pe hartă: după fiecare dintre cele trei strofe vine un refren. Deci trei refrene.' } },
  { c: 'B', poza: 'arata', t: 'Cântecul Frate Ioane are patru rânduri, iar fiecare se cântă de două ori. Cu semnul de repetiție, fiecare rând se scrie o singură dată. Uite al doilea rând: mi, fa, sol, între semne.', s: { obiecte: IOANE2(true) } },
  { c: 'B', q: { text: 'Patru rânduri scrise, fiecare între semne de repetiție. Câte rânduri cântăm?', var: ['opt', 'patru', 'două'], corect: 'opt', bine: 'Bravo! Patru rânduri, fiecare de două ori: opt.', rau: 'Fiecare rând dintre semne se cântă de două ori. Patru rânduri de două ori fac opt.' } },
  { c: 'B', poza: 'arata', t: 'Acum un joc cu mișcare. Cântăm Iarnă albă. La strofe stăm pe loc și cântăm liniștit. La refren ne prindem de mâini și ne legănăm. Așa vede oricine forma cântecului!', s: { obiecte: harta(H4, true) } },
  { c: 'C', poza: 'bucuros', t: 'Stăm, ne legănăm, stăm, ne legănăm! Corpul meu a desenat forma A, B, A, B.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: literele arată melodia, nu versurile. Strofele au versuri diferite, dar aceeași melodie, așa că primesc aceeași literă, A.', s: { obiecte: harta(H4, true, [0, 2]) } },
  { c: 'C', poza: 'gandeste', t: 'Eu le-aș fi numit A, B, C, D, pentru că versurile sunt toate diferite.' },
  { c: 'B', poza: 'bucuros', t: 'E o greșeală des întâlnită. Întreabă-te mereu: melodia e la fel sau e nouă? Dacă e la fel, păstrăm litera.' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: semnul de repetiție nu înseamnă de trei ori și nici la nesfârșit. Înseamnă încă o dată, deci de două ori în total.', s: { obiecte: IOANE1 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: punctele semnului privesc mereu spre muzica de repetat. La început, punctele sunt în dreapta barelor. La sfârșit, sunt în stânga lor.', s: { obiecte: [...IOANE1, et('p1', 'puncte în dreapta', 150, 70, '#fffbea', 18), et('p2', 'puncte în stânga', 440, 70, '#fffbea', 18)] } },
  { c: 'B', q: { text: 'Avem doar semnul de sfârșit, fără cel de început. De unde reluăm?', var: ['de la începutul cântecului', 'de la nota dinainte', 'nu reluăm nimic'], corect: 'de la începutul cântecului', bine: 'Corect! Fără semn de început, ne întoarcem la începutul cântecului.', rau: 'Dacă lipsește semnul de început, ne întoarcem chiar la începutul cântecului.' }, s: { obiecte: FARA_INCEPUT } },
  { c: 'B', q: { text: 'Strofa 1 și strofa 2 au versuri diferite, dar aceeași melodie. Ce literă primește strofa 2?', rostit: 'Strofa unu și strofa doi au versuri diferite, dar aceeași melodie. Ce literă primește strofa doi?', var: ['A', 'B', 'C'], corect: 'A', bine: 'Bravo! Aceeași melodie, aceeași literă.', rau: 'Literele arată melodia. Strofa doi are melodia strofei unu, deci tot A.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum compui tu o strofă nouă pentru Iarnă albă. Ca să încapă pe melodie, fiecare vers are șapte silabe, iar cele două versuri rimează, ca ușor și covor.', s: { obiecte: [...text('Strofa ta', ['_ _ _ _ _ _ _', '_ _ _ _ _ _ _'], GALBEN), et('r', '7 silabe + rimă', 312, 260, '#fffbea', 20)] } },
  { c: 'C', poza: 'gandeste', t: 'Bulgări albi zboară prin aer, și rimează cu... hmm, nu prea merge!' },
  { c: 'B', poza: 'bucuros', t: 'Încearcă așa: Bulgări zboară peste drum, iar al doilea vers: Iarna-i veselă acum! Numără silabele cu palmele și potrivește-le cu melodia. Dacă un vers are prea multe, scurtează-l.', s: { obiecte: text('Strofa ta', ['Bulgări zboară peste drum,', 'Iarna-i veselă acum!'], GALBEN) } },
  { c: 'B', q: { text: 'Câte silabe are versul Bul-gări zboa-ră pes-te drum?', var: ['șapte', 'șase', 'opt'], corect: 'șapte', bine: 'Corect! Bul-gări-zboa-ră-pes-te-drum: șapte silabe, cât îi trebuie melodiei.', rau: 'Bate din palme la fiecare silabă: bul, gări, zboa, ră, pes, te, drum. Sunt șapte.' } },
  { c: 'B', poza: 'arata', t: 'Noua strofă primește tot litera A, pentru că o cântăm pe melodia strofelor. Iar după ea vine, desigur, refrenul, B.', s: { obiecte: harta([S(1), R_, S(2), R_, ['Strofa ta', VERDE, 'A'], R_], true, [4]) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte forma cântecului.', s: { obiecte: [], card: { titlu: '⭐ Forma cântecului', randuri: ['Strofele: aceeași melodie, versuri diferite, tot atâtea silabe.', 'Refrenul: se repetă la fel după fiecare strofă.', 'Literele arată melodia: la fel, aceeași literă; nouă, altă literă.', 'Semnul de repetiție: ce e între semne se cântă de două ori.', 'Fără semn de început, reluăm de la începutul cântecului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Strofele au aceeași melodie și versuri diferite. Refrenul se repetă la fel. Ce e între semnele de repetiție se cântă de două ori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Refrenul se cântă...', null, 'la fel după fiecare strofă', ['o singură dată, la final', 'cu alte versuri de fiecare dată']),
    e('Ca o strofă nouă să încapă pe melodie, versurile ei au...', null, 'tot atâtea silabe', ['mai multe silabe', 'alte note']),
    e('Literele A, B arată...', null, 'melodia', ['versurile', 'numărul de silabe']),
    e('Forma strofă, refren, strofă, refren se scrie...', null, 'A, B, A, B', ['A, B, C, D', 'A, A, B, B']),
    e('Ce e între semnele de repetiție se cântă...', null, 'de două ori', ['de trei ori', 'o singură dată']),
    e('La semnul de repetiție de sfârșit, punctele sunt...', null, 'în stânga barelor', ['în dreapta barelor', 'deasupra portativului']),
    e('Lipsește semnul de început. Reluăm...', null, 'de la începutul cântecului', ['de la refren', 'de nicăieri']),
    e('Repetiția într-un cântec ne ajută...', null, 'să ținem minte', ['să cântăm mai tare', 'să schimbăm melodia']),
    e('Un cântec cu trei strofe și refren după fiecare are câte refrene?', null, 'trei', ['unul', 'șase'], 'După fiecare strofă vine un refren.'),
  ];
}
