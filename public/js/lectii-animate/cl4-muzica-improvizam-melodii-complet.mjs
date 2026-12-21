// Muzică și mișcare, clasa a IV-a (varianta Completă): Inventăm mici melodii, pe larg – improvizația; pornim de la sunete
// date (sol, mi, la; apoi cele cinci sunete do, re, mi, sol, la, fără semitonuri, care sună bine împreună) sau de la un
// ritm dat (ta, ta | ti-ti, ta); motivul repetat și schimbat; întrebarea (pe sol) și răspunsul (pe do); mișcările
// asociate și jocul „corpul-portativ” (do pe genunchi, mi pe talie, sol pe umeri, la pe cap); compunem și pe calculator;
// exersăm: alegem finalul, ecoul cu o schimbare; capcane: prea multe salturi mari, răspunsul care nu se întoarce pe do,
// ritmul dat păstrat întocmai, improvizația nu e harababură; aplicăm: lanțul melodiilor în clasă. Melodiile de pe tablă
// sunt inventate pentru lecție. Portativul e desenat (SVG). Varianta De bază: cl4-muzica-improvizam-melodii. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-improvizam-melodii-complet', baza: 'cl4-muzica-improvizam-melodii', titlu: 'Inventăm mici melodii', icon: '✨', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-improvizam-melodii'] };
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

const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const sub = (k, w, x, y = 322) => ({ k, w, m: 20, c: GALBEN, x: 12 + x, y });
const NUME = { 0: 'do', 1: 're', 2: 'mi', 3: 'fa', 4: 'sol', 5: 'la', 6: 'si', 7: 'do' };
const TREI = [PORT([N(4, 200, 'p', { l: true }), N(2, 312, 'p', { l: true }), N(5, 424, 'p', { l: true })]), eti('a', 'sol', 200, 285, GALBEN), eti('b', 'mi', 312, 285, GALBEN), eti('c', 'la', 424, 285, GALBEN)];
const CINCI = [PORT([0, 1, 2, 4, 5].map((p, i) => N(p, 150 + i * 80, 'p', { l: true }))), ...[0, 1, 2, 4, 5].map((p, i) => eti(`c${i}`, NUME[p], 150 + i * 80, 285, GALBEN)), sub('f', 'fără fa și si', 310)];
const SML = [PORT([N(4, 135), N(2, 185), O2(4, 245, 4, 280), N(2, 340), O2(5, 405, 5, 440), N(4, 500), N(2, 565, 'd')], { masura: ['2', '4'], bare: [215, 375, 530], finala: 595, x2: 600 }),
  ...[['sol', 135], ['mi', 185], ['sol sol', 262], ['mi', 340], ['la la', 422], ['sol', 500], ['mi', 565]].map(([w, x], i) => eti(`n${i}`, w, x))];
// O frază pe ritmul ta, ta | ti-ti, ta: [p1, p2, p3, p4, p5]; lum = indicele notei luminate
const fraza = (p, lum = -1, ascunsa = -1) => [PORT([N(p[0], 160, 'p', { l: lum === 0 }), N(p[1], 240, 'p', { l: lum === 1 }), O2(p[2], 360, p[3], 410, lum === 2), N(p[4], 480, 'p', { l: lum === 4 })], { masura: ['2', '4'], bare: [300], finala: 560 }),
  ...[160, 240, 360, 410, 480].map((x, i) => eti(`r${i}`, i === ascunsa ? '?' : NUME[p[i]], x, 285, i === lum || (lum === 2 && i === 3) ? GALBEN : undefined)), ...['ta', 'ta', 'ti', 'ti', 'ta'].map((w, i) => sub(`s${i}`, w, [160, 240, 360, 410, 480][i]))];
const IR = (lum = []) => [PORT([N(0, 130), N(1, 180), O2(2, 235, 2, 265), N(4, 320, 'p', { l: lum.includes(0) }), N(5, 380), N(4, 430), O2(2, 485, 1, 515), N(0, 570, 'p', { l: lum.includes(1) })], { masura: ['2', '4'], bare: [210, 350, 460], finala: 595, x2: 600 }),
  ...[['do', 130], ['re', 180], ['mi mi', 250], ['sol', 320], ['la', 380], ['sol', 430], ['mi re', 500], ['do', 570]].map(([w, x], i) => eti(`n${i}`, w, x, 285, (i === 3 && lum.includes(0)) || (i === 7 && lum.includes(1)) ? GALBEN : undefined)),
  sub('q', 'întrebarea', 220), sub('r', 'răspunsul', 470)];
// O frază cu salturi mari, greu de cântat: do, la, re… (do1, la1, re1, do2 – re1)
const SALTURI = [PORT([N(0, 160), N(5, 240, 'p', { l: true }), O2(1, 360, 7, 410, true), N(0, 480)], { masura: ['2', '4'], bare: [300], finala: 560 }), ...[['do', 160], ['la', 240], ['re', 360], ['do', 410], ['do', 480]].map(([w, x], i) => eti(`r${i}`, w, x))];
const CORP = [et('k4', 'la: mâinile pe cap', 312, 70, '#fecaca'), et('k3', 'sol: mâinile pe umeri', 312, 140, GALBEN), et('k2', 'mi: mâinile pe talie', 312, 210, '#bbf7d0'), et('k1', 'do: mâinile pe genunchi', 312, 280, '#bfdbfe')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi devii compozitor! Inventăm mici melodii pe loc, cântate, mișcate și chiar scrise pe calculator. A inventa muzica pe loc se numește improvizație.', s: { obiecte: [{ k: 'st', e: '✨', m: 120, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu-mi vine nicio idee? Sau dacă sună urât?' },
  { c: 'B', poza: 'arata', t: 'Ca să nu ne pierdem, pornim mereu de la ceva dat: câteva sunete sau un ritm. Apoi ne jucăm: repetăm, schimbăm puțin, ascultăm. Iar o melodie se poate îmbunătăți oricând.' },
  { c: 'B', q: { text: 'Ce înseamnă să improvizezi?', var: ['să inventezi muzica pe loc', 'să citești o melodie scrisă', 'să cânți doar refrenul'], corect: 'să inventezi muzica pe loc', bine: 'Corect! Improvizația e muzică inventată chiar atunci.', rau: 'A improviza înseamnă a inventa muzica pe loc, nu a citi una deja scrisă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la trei sunete: sol, mi și la. Cu ele sunt făcute multe numărători și strigături ale copiilor. Sol pe linia a doua, mi pe linia întâi, la în spațiul al doilea.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Iată o melodie inventată: sol, mi, sol-sol, mi, la-la, sol, mi. Am pornit de la un mic motiv, sol-mi, l-am repetat, apoi l-am schimbat puțin, urcând la la.', s: { obiecte: SML } },
  { c: 'B', q: { text: 'Ce am făcut cu micul motiv sol-mi?', var: ['l-am repetat și l-am schimbat puțin', 'l-am cântat o singură dată', 'l-am înlocuit cu fa și si'], corect: 'l-am repetat și l-am schimbat puțin', bine: 'Bravo! Repetăm ca să ținem minte, schimbăm ca să fie interesant.', rau: 'Motivul sol-mi apare de mai multe ori, iar la urmă e schimbat puțin, cu la. Așa se construiește o melodie.' }, s: { obiecte: SML } },
  { c: 'B', poza: 'arata', t: 'Acum mai adăugăm două sunete: do și re. Cele cinci sunete, do, re, mi, sol și la, sună bine împreună, oricum le-am așeza, pentru că între ele nu sunt semitonuri. Am lăsat deoparte fa și si.', s: { obiecte: CINCI } },
  { c: 'B', poza: 'arata', t: 'Sau pornim de la un ritm dat: ta, ta, ti-ti, ta. Pe fiecare bătaie punem o notă aleasă de noi: do, re, mi-mi, sol. Ritmul rămâne, melodia e a noastră.', s: { obiecte: fraza([0, 1, 2, 2, 4]) } },
  { c: 'B', poza: 'arata', t: 'Un truc al compozitorilor: întrebarea și răspunsul. Prima frază se oprește pe sol, parcă în aer. A doua, pe același ritm, se întoarce acasă, pe do. Iar mâna urcă și coboară odată cu melodia.', s: { obiecte: IR([0, 1]) } },
  { c: 'C', poza: 'gandeste', t: 'Întrebarea parcă ridică din umeri și așteaptă. Răspunsul se așază liniștit pe scaun!' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa se simte! Pe sol, melodia rămâne în aer. Pe do, se odihnește. Încearcă să cânți întrebarea și oprește-te pe sol: parcă te roagă să continui.' },
  { c: 'B', q: { text: 'Ce sunete am lăsat deoparte din grupul celor cinci sunete?', var: ['fa și si', 'do și re', 'sol și la'], corect: 'fa și si', bine: 'Bravo! Ne jucăm doar cu do, re, mi, sol, la.', rau: 'Grupul are do, re, mi, sol, la. Am lăsat deoparte fa și si.' }, s: { obiecte: CINCI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Compunem împreună un răspuns. Întrebarea a fost do, re, mi-mi, sol. Răspunsul începe cu la, sol, mi, re. Ce notă alegem la sfârșit, ca să sune încheiat?', s: { obiecte: fraza([5, 4, 2, 1, 0], 4, 4) } },
  { c: 'B', q: { text: 'Ce notă punem la sfârșitul răspunsului?', var: ['do', 'sol', 're'], corect: 'do', bine: 'Corect! Pe do, melodia ajunge acasă.', rau: 'Ca răspunsul să sune încheiat, ne întoarcem pe do. Pe sol sau pe re, ar suna încă neterminat.' } },
  { c: 'B', poza: 'arata', t: 'Acum jocul ecoului. Eu cânt o frază, tu o repeți, dar schimbi o singură notă. De exemplu: eu cânt do, re, mi-mi, sol, iar tu cânți do, re, mi-mi, la.', s: { obiecte: fraza([0, 1, 2, 2, 5], 4) } },
  { c: 'C', poza: 'bucuros', t: 'Am schimbat ultima notă și deja e melodia mea!' },
  { c: 'B', poza: 'arata', t: 'Și jocul corpul-portativ. Fiecare sunet are un loc pe corp: do pe genunchi, mi pe talie, sol pe umeri, la pe cap. Cântă și arată cu mâinile. Așa vezi cu ochii cum urcă și coboară melodia ta.', s: { obiecte: CORP } },
  { c: 'B', q: { text: 'În jocul corpul-portativ, unde punem mâinile la sol?', var: ['pe umeri', 'pe genunchi', 'pe cap'], corect: 'pe umeri', bine: 'Bravo! Sol e pe umeri, mai sus decât mi, dar mai jos decât la.', rau: 'Do pe genunchi, mi pe talie, sol pe umeri, la pe cap.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prea multe salturi mari. O melodie care sare mereu de jos până sus e greu de cântat și de ținut minte. Pașii mici, între note vecine, sunt mai cântabili. Un salt din când în când, da!', s: { obiecte: SALTURI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un răspuns care se oprește pe re sau pe sol sună neterminat, ca o propoziție fără punct. Ca să încheiem, ne întoarcem pe do.', s: { obiecte: IR([1]) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: când ritmul e dat, îl păstrăm întocmai. Dacă adăugăm note, măsura ar avea prea mulți timpi. Schimbăm înălțimile, nu și ritmul.', s: { obiecte: fraza([0, 1, 2, 2, 4]) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă toată clasa improvizează deodată, nu iese o harababură?' },
  { c: 'B', poza: 'bucuros', t: 'Aceasta e a patra capcană! Improvizația nu înseamnă harababură. Ne ascultăm unii pe alții, intrăm pe rând și păstrăm timpii. Așa iese muzică, nu gălăgie.' },
  { c: 'B', q: { text: 'Ritmul dat este ta, ta, ti-ti, ta. Ce avem voie să schimbăm?', var: ['înălțimile notelor', 'numărul de timpi', 'durata notelor'], corect: 'înălțimile notelor', bine: 'Corect! Ritmul rămâne, notele le alegem noi.', rau: 'Ritmul dat se păstrează: aceleași durate, aceiași timpi. Schimbăm doar înălțimile, adică notele.' } },
  { c: 'B', q: { text: 'Care melodie e mai ușor de cântat?', var: ['una cu pași mici și un salt mic', 'una numai cu salturi mari', 'una fără nicio notă repetată sau vecină'], corect: 'una cu pași mici și un salt mic', bine: 'Bravo! Pașii mici fac melodia cântabilă.', rau: 'Salturile mari, unul după altul, sunt greu de cântat. Pașii mici, cu un salt din când în când, sună bine.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Jucăm lanțul melodiilor. Primul copil improvizează o măsură, cu do, re, mi, sol, la. Următorul continuă cu încă o măsură, și tot așa. Ultimul din lanț încheie pe do.', s: { obiecte: [et('l1', '👧 măsura 1', 100, 160, '#fffbea'), et('l2', '👦 măsura 2', 250, 160, '#fffbea'), et('l3', '👧 măsura 3', 400, 160, '#fffbea'), et('l4', '👦 … pe do!', 540, 160)] } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, cea mai frumoasă melodie o scriem pe calculator sau pe tabletă, cu un program de scris note. O ascultăm, schimbăm ce nu ne place și o ascultăm din nou. Apoi o cântăm toată clasa.', s: { obiecte: [{ k: 'pc', e: '💻', m: 110, x: 200, y: 160 }, et('p1', 'scriem → ascultăm → schimbăm', 430, 160, GALBEN, 20)] } },
  { c: 'B', q: { text: 'Pe calculator, după ce am așezat notele, ce facem?', var: ['le ascultăm și schimbăm ce nu ne place', 'le ștergem imediat', 'nu le mai ascultăm'], corect: 'le ascultăm și schimbăm ce nu ne place', bine: 'Corect! Scriem, ascultăm, îmbunătățim.', rau: 'Programul ne lasă să ascultăm ce am scris. Ascultăm și schimbăm ce nu ne place.' } },
  { c: 'C', poza: 'bucuros', t: 'Melodia clasei noastre e gata. Am compus-o toți împreună!' },
  { c: 'B', q: { text: 'În lanțul melodiilor, cum încheie ultimul copil?', var: ['pe do', 'pe fa', 'cu o pauză lungă de un minut'], corect: 'pe do', bine: 'Corect! Pe do, melodia lanțului se încheie frumos.', rau: 'Ultimul din lanț aduce melodia acasă, pe do.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum inventăm melodii.', s: { obiecte: [], card: { titlu: '⭐ Inventăm melodii', randuri: ['Improvizația înseamnă să inventăm muzica pe loc.', 'Pornim de la sunete date, ca do, re, mi, sol, la, sau de la un ritm dat.', 'Repetăm un motiv și îl schimbăm puțin. Mai mult pași mici decât salturi.', 'Întrebarea se oprește pe sol, răspunsul se întoarce pe do.', 'Ne ascultăm, intrăm pe rând, apoi ascultăm și îmbunătățim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Improvizăm pornind de la sunete sau de la un ritm dat. Păstrăm ritmul dat, folosim mai ales pași mici și încheiem pe do.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('A inventa muzica pe loc se numește...', null, 'improvizație', ['solfegiu', 'dictare']),
    e('Cele cinci sunete care sună bine împreună sunt do, re, mi, sol și...', null, 'la', ['fa', 'si']),
    e('Un motiv muzical este...', null, 'o bucățică de melodie pe care o repetăm', ['o pauză lungă', 'numele unui instrument']),
    e('Când ritmul este dat, schimbăm...', null, 'doar înălțimile', ['și timpii', 'și duratele']),
    e('Un răspuns care se oprește pe re sună...', null, 'neterminat', ['încheiat', 'mai tare']),
    e('Melodiile cântabile au mai ales...', null, 'pași mici', ['salturi mari', 'numai pauze']),
    e('În jocul corpul-portativ, la este...', null, 'pe cap', ['pe genunchi', 'pe talie']),
    e('Când improvizăm toată clasa, intrăm...', null, 'pe rând, ascultându-ne', ['toți deodată, cât mai tare', 'fără să păstrăm timpii']),
    e('Ritmul ta, ta, ti-ti, ta ține câți timpi?', null, 'patru', ['trei', 'cinci'], 'Ta: un timp. Ta: un timp. Ti-ti: un timp. Ta: un timp. În total, patru.'),
  ];
}
