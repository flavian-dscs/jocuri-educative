// Muzică și mișcare, clasa a IV-a (varianta Completă): Duratele notelor și ale pauzelor, pe larg – timpul; nota întreagă
// (patru timpi), doimea (doi), pătrimea (unul, ta), optimea (jumătate de timp, ti; două optimi unite = ti-ti); arborele
// duratelor (1 întreagă = 2 doimi = 4 pătrimi = 8 optimi) și de unde vin numele; pauza de pătrime și pauza de optime;
// exersăm: citim și batem un ritm, adunăm timpii, fragmentul „sol-la-sol-fa, mi, do” din cântecul tradițional „Frate Ioane”;
// capcane: doime sau pătrime, codița în sus sau în jos, pauza nu oprește numărarea, bara dintre optimi nu le lungește;
// aplicăm: „Melc, melc, codobelc” cu pași mari și mici, statuile pe durate, ritmul cuvintelor. Portativul e desenat (SVG).
// Varianta De bază: cl4-muzica-durate-note-pauze. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-durate-note-pauze-complet', baza: 'cl4-muzica-durate-note-pauze', titlu: 'Duratele notelor și ale pauzelor', icon: '🎵', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-durate-note-pauze'] };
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
const DURATE = [['întreaga', '4 timpi'], ['doimea', '2 timpi'], ['pătrimea', '1 timp'], ['optimea', '½ timp']];
const durate = (cate = 4, lum = -1) => [
  PORT([N(4, 130, 'i'), N(4, 260, 'd'), N(4, 390, 'p'), N(4, 520, 'o')].slice(0, cate).map((o, i) => ({ ...o, l: i === lum }))),
  ...DURATE.slice(0, cate).flatMap(([a, b], i) => [eti(`d${i}`, a, 130 + i * 130, 285, i === lum ? GALBEN : undefined), sub(`t${i}`, b, 130 + i * 130)]),
];
// Arborele duratelor: patru rânduri de note (fără portativ), 600 × 330.
function arbore(lum = -1) {
  const rand = (r, el) => `<g transform="translate(0 ${-70 + r * 80})">${el.map((o) => (o.t === 'n' ? nota({ ...o, l: r === lum }) : pereche({ ...o, l: r === lum }))).join('')}</g>`;
  const c = rand(0, [N(4, 390, 'i')]) + rand(1, [N(4, 290, 'd'), N(4, 490, 'd')]) + rand(2, [240, 340, 440, 540].map((x) => N(4, x))) + rand(3, [215, 315, 415, 515].map((x) => O2(4, x, 4, x + 40)));
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 330">${c}</svg>`)}`;
}
const ARBORE = (lum) => [{ k: 'arb', img: arbore(lum), m: 600, h: 330, x: 312, y: 180 }, ...['1 întreagă', '2 doimi', '4 pătrimi', '8 optimi'].map((w, i) => et(`a${i}`, w, 82, 65 + i * 80, i === lum ? GALBEN : '#fffbea', 20))];
const PAUZE = [PORT([R(200, 'p', true), R(400, 'o', true)]), eti('p0', 'pauza de pătrime', 200), eti('p1', 'pauza de optime', 400), sub('p2', '1 timp', 200), sub('p3', '½ timp', 400)];
// Ritmul de citit (măsura de patru timpi): ta, ta, ti-ti, ta | ta-a, ta, pauză
const XR = [140, 200, 260, 300, 350, 430, 500, 560];
const RITM = (lum = false) => [PORT([N(4, 140), N(4, 200), O2(4, 260, 4, 300), N(4, 350), N(4, 430, 'd'), N(4, 500), R(560, 'p')].map((o) => ({ ...o, l: lum })), { masura: ['4', '4'], bare: [390], x2: 590 }), ...['ta', 'ta', 'ti', 'ti', 'ta', 'ta-a', 'ta', '—'].map((w, i) => eti(`r${i}`, w, XR[i]))];
// „Frate Ioane”, al treilea rând: sol-la-sol-fa (optimi), mi, do (pătrimi)
const IOANE = [PORT([O2(4, 150, 5, 200, true), O2(4, 260, 3, 310, true), N(2, 380), N(0, 450)], { masura: ['4', '4'], finala: 520 }), ...['sol', 'la', 'sol', 'fa', 'mi', 'do'].map((w, i) => eti(`n${i}`, w, [150, 200, 260, 310, 380, 450][i])), ...['ti', 'ti', 'ti', 'ti', 'ta', 'ta'].map((w, i) => sub(`s${i}`, w, [150, 200, 260, 310, 380, 450][i]))];
const MELC = [PORT([N(4, 140), N(4, 220), O2(4, 330, 4, 390, true), N(4, 470)], { masura: ['2', '4'], bare: [270], finala: 540 }), ...['Melc,', 'melc,', 'co-', 'do-', 'belc'].map((w, i) => ({ k: `m${i}`, w, m: 22, c: GALBEN, x: 12 + [140, 220, 330, 390, 470][i], y: 285 })), ...['mare', 'mare', 'mic', 'mic', 'mare'].map((w, i) => eti(`r${i}`, w, [140, 220, 330, 390, 470][i], 325))];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi învățăm să scriem și să citim cât ține fiecare sunet și fiecare tăcere din muzică. Cât ține un sunet se numește durată.', s: { obiecte: durate() } },
  { c: 'C', poza: 'gandeste', t: 'Când cânt, unele silabe le lungesc, iar pe altele le spun repede. Asta e durata?' },
  { c: 'B', poza: 'arata', t: 'Chiar asta! Durata o măsurăm în timpi, adică în bătăi egale, ca tic-tacul unui ceas. Bate cu palma pe bancă, rar și egal: unu, doi, trei, patru. Fiecare bătaie este un timp.', s: { obiecte: [{ k: 'ceas', e: '⏱️', m: 110, x: 312, y: 140 }, et('b', '👏 unu, doi, trei, patru', 312, 270)] } },
  { c: 'B', q: { text: 'Cum se numesc bătăile egale după care măsurăm durata?', var: ['timpi', 'note', 'pauze'], corect: 'timpi', bine: 'Corect! Măsurăm durata în timpi.', rau: 'Bătăile egale, ca tic-tacul ceasului, se numesc timpi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pătrimea are capul plin și o codiță. Ține un timp și o spunem ta.', s: { obiecte: durate(3, 2) } },
  { c: 'B', poza: 'arata', t: 'Doimea are capul gol, doar conturat, și o codiță. Ține doi timpi: ta-a.', s: { obiecte: durate(3, 1) } },
  { c: 'B', poza: 'arata', t: 'Nota întreagă are capul gol și nu are codiță. Ține patru timpi: ta-a-a-a. Este cea mai lungă dintre notele de azi.', s: { obiecte: durate(3, 0) } },
  { c: 'B', poza: 'arata', t: 'Optimea are capul plin, codiță și un steguleț. Ține jumătate de timp și o spunem ti.', s: { obiecte: durate(4, 3) } },
  { c: 'B', poza: 'arata', t: 'Când vin două optimi una după alta, stegulețele se înlocuiesc adesea cu o bară groasă care le unește. Împreună țin un timp: ti-ti.', s: { obiecte: [PORT([N(4, 200), O2(4, 340, 4, 400, true)]), eti('a', 'ta', 200), eti('b', 'ti', 340, 285, GALBEN), eti('c', 'ti', 400, 285, GALBEN), { k: 'eg', w: '1 timp = 1 timp', m: 20, c: GALBEN, x: 312, y: 325 }] } },
  { c: 'B', poza: 'arata', t: 'Uite arborele duratelor. O notă întreagă ține cât două doimi. O doime ține cât două pătrimi. O pătrime ține cât două optimi. Deci o notă întreagă ține cât opt optimi!', s: { obiecte: ARBORE(-1) } },
  { c: 'C', poza: 'gandeste', t: 'E ca o prăjitură tăiată în jumătăți, apoi în sferturi, apoi în bucăți și mai mici!' },
  { c: 'B', poza: 'bucuros', t: 'Bună asemănare! Chiar și numele vin de acolo. Doimea este jumătate din nota întreagă. Pătrimea este un sfert din ea. Optimea este a opta parte.', s: { obiecte: ARBORE(2) } },
  { c: 'B', q: { text: 'Câte optimi țin cât o notă întreagă?', var: ['opt', 'patru', 'două'], corect: 'opt', bine: 'Bravo! Opt optimi, de aici și numele de optime.', rau: 'Privește ultimul rând al arborelui: opt optimi țin cât o notă întreagă.' } },
  { c: 'B', poza: 'arata', t: 'Și tăcerile au durată. O tăcere măsurată se numește pauză. Pauza de pătrime arată ca un fulger mic și ține un timp. Pauza de optime arată ca un șapte cu un punct și ține jumătate de timp.', s: { obiecte: PAUZE } },
  { c: 'B', q: { text: 'Pauza de optime ține cât...', var: ['o optime', 'o pătrime', 'o doime'], corect: 'o optime', bine: 'Corect! Fiecare pauză ține cât nota cu același nume.', rau: 'Pauza poartă numele notei cât care ține. Pauza de optime ține cât o optime: jumătate de timp.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim împreună un ritm. Cele două cifre de la început ne spun că fiecare măsură are patru timpi. Spunem: ta, ta, ti-ti, ta. Apoi: ta-a, ta și o pauză.', s: { obiecte: RITM() } },
  { c: 'B', poza: 'arata', t: 'Acum batem din palme, iar la pauză desfacem mâinile în tăcere. Numărăm în gând, ca să nu grăbim: unu, doi, trei, patru.', s: { obiecte: RITM(true) } },
  { c: 'B', q: { text: 'Câți timpi are prima măsură: ta, ta, ti-ti, ta?', var: ['patru', 'trei', 'cinci'], corect: 'patru', bine: 'Corect! Unu, unu, unu, unu: două optimi fac împreună un timp.', rau: 'Ta, ta: doi timpi. Ti-ti: încă un timp. Ta: încă unul. În total, patru.' } },
  { c: 'B', q: { text: 'Câți timpi țin împreună o doime și o pătrime?', var: ['trei', 'doi', 'patru'], corect: 'trei', bine: 'Bravo! Doi timpi și încă unul fac trei.', rau: 'Doimea ține doi timpi, pătrimea unul. Doi și unu fac trei.' } },
  { c: 'B', poza: 'arata', t: 'Acum un fragment din cântecul tradițional Frate Ioane: sol, la, sol, fa, mi, do. Primele patru note sunt optimi, unite două câte două. Ultimele două sunt pătrimi.', s: { obiecte: IOANE } },
  { c: 'B', q: { text: 'În acest fragment, câte optimi sunt?', var: ['patru', 'două', 'șase'], corect: 'patru', bine: 'Corect! Sol, la, sol, fa sunt patru optimi: ti-ti, ti-ti.', rau: 'Optimile sunt notele unite prin bară: sol, la, sol, fa. Sunt patru.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: doimea și pătrimea au amândouă codiță. Le deosebim după cap. Capul gol înseamnă doime, capul plin înseamnă pătrime.', s: { obiecte: durate(3, 1) } },
  { c: 'B', q: { text: 'Nota are capul gol și o codiță. Cât ține?', var: ['doi timpi', 'un timp', 'patru timpi'], corect: 'doi timpi', bine: 'Bravo! Este o doime: ta-a.', rau: 'Capul gol cu codiță arată doimea, care ține doi timpi.' }, s: { obiecte: [PORT([N(5, 300, 'd', { l: true })]), eti('e0', '?', 300, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la notele de sus, codița coboară, în stânga capului. Direcția codiței nu schimbă durata. Ambele note de aici sunt pătrimi.', s: { obiecte: [PORT([N(2, 220, 'p', { l: true }), N(9, 400, 'p', { l: true })]), eti('e0', 'pătrime', 220), eti('e1', 'pătrime', 400), sub('t0', '1 timp', 220), sub('t1', '1 timp', 400)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că nota cu codița în jos este altă notă!' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în pauză nu ne oprim din numărat. Timpii merg mai departe, chiar dacă tăcem. Cine uită să numere intră prea devreme.', s: { obiecte: PAUZE } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: bara care unește optimile nu le face mai lungi. Fiecare optime ține tot jumătate de timp. Bara doar le grupează, ca să le citim mai ușor.', s: { obiecte: [PORT([N(4, 180, 'o'), N(4, 240, 'o'), O2(4, 380, 4, 440, true)]), eti('a', 'ti', 180), eti('b', 'ti', 240), eti('c', 'ti', 380, 285, GALBEN), eti('d', 'ti', 440, 285, GALBEN), { k: 'eg', w: 'la fel de lungi', m: 20, c: GALBEN, x: 312, y: 325 }] } },
  { c: 'B', q: { text: 'Două optimi cu steguleț și două optimi unite cu bară. Care țin mai mult?', var: ['țin la fel', 'cele unite', 'cele cu steguleț'], corect: 'țin la fel', bine: 'Corect! Și unele, și altele țin împreună un timp.', rau: 'Bara doar grupează optimile. Fiecare pereche ține tot un timp.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Mergem pe ritmul numărătorii populare Melc, melc, codobelc. La fiecare pătrime facem un pas mare. La cele două optimi, doi pași mici și repezi.', s: { obiecte: MELC } },
  { c: 'C', poza: 'bucuros', t: 'Melc, melc: doi pași mari. Co-do: doi pași mici. Belc: un pas mare!' },
  { c: 'B', poza: 'arata', t: 'Acum jocul statuilor cu durate. La nota întreagă mergi foarte încet. La pătrimi, cu pași obișnuiți. La optimi, alergi ușor pe vârfuri. Iar la pauză încremenești ca o statuie.', s: { obiecte: durate() } },
  { c: 'B', q: { text: 'În jocul statuilor, la ce semn încremenești?', var: ['la pauză', 'la doime', 'la optime'], corect: 'la pauză', bine: 'Bravo! Pauza e tăcerea, deci stăm nemișcați, dar numărăm în gând.', rau: 'Când muzica tace, la pauză, încremenim ca o statuie.' }, s: { obiecte: PAUZE } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele au ritm. Cuvântul măr, spus o dată, e o pătrime: ta. Cuvântul pru-nă, spus repede, sunt două optimi: ti-ti. Spune: măr, măr, pru-nă, măr. Ai bătut ritmul de la Melc, melc!', s: { obiecte: [PORT([N(4, 140), N(4, 220), O2(4, 330, 4, 390, true), N(4, 470)], { masura: ['2', '4'], bare: [270], finala: 540 }), ...['măr', 'măr', 'pru-', 'nă', 'măr'].map((w, i) => ({ k: `m${i}`, w, m: 22, c: GALBEN, x: 12 + [140, 220, 330, 390, 470][i], y: 285 }))] } },
  { c: 'B', q: { text: 'Ce ritm are cuvântul pru-nă, spus repede?', var: ['ti-ti', 'ta', 'ta-a'], corect: 'ti-ti', bine: 'Corect! Două silabe repezi într-un timp: două optimi.', rau: 'Pru-nă are două silabe spuse repede, într-un singur timp: ti-ti, adică două optimi.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte duratele.', s: { obiecte: [], card: { titlu: '⭐ Duratele', randuri: ['Nota întreagă: patru timpi. Doimea: doi timpi.', 'Pătrimea: un timp, ta. Optimea: jumătate de timp, ti.', 'O întreagă = două doimi = patru pătrimi = opt optimi.', 'Pauza de pătrime: un timp. Pauza de optime: jumătate de timp.', 'În pauză tăcem, dar numărăm timpii în gând.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întreaga: patru timpi. Doimea: doi. Pătrimea: unul. Optimea: jumătate de timp. Pauzele țin cât notele cu același nume.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câți timpi ține nota întreagă?', null, 'patru', ['doi', 'opt']),
    e('Câte pătrimi țin cât o doime?', null, 'două', ['patru', 'opt']),
    e('Câte optimi țin cât o pătrime?', null, 'două', ['una', 'patru']),
    e('Nota cu capul plin, codiță și steguleț se numește...', null, 'optime', ['pătrime', 'doime']),
    e('Doimea are...', null, 'capul gol și codiță', ['capul plin și codiță', 'capul gol, fără codiță']),
    e('Pauza de pătrime ține...', null, 'un timp', ['jumătate de timp', 'doi timpi']),
    e('Câți timpi țin împreună două doimi?', null, 'patru', ['doi', 'trei']),
    e('O pătrime cu codița în jos ține...', null, 'un timp, ca orice pătrime', ['doi timpi', 'jumătate de timp'], 'Direcția codiței nu schimbă durata.'),
    e('Cuvântul pru-nă, spus repede, are ritmul...', null, 'ti-ti', ['ta', 'ta-a'], 'Două silabe repezi într-un timp: două optimi.'),
  ];
}
