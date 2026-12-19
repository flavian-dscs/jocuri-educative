// Muzică și mișcare, clasa a III-a (varianta Completă): Citim notele unui cântec cunoscut – locul notei arată înălțimea,
// forma arată durata; pătrimea (ta), două optimi unite (ti-ti), doimea (ta-a), pauza de pătrime; bara de măsură și bara
// finală; pașii cititorului de note (ritmul, numele, solfegiul, versurile); exersăm pe cântecul popular francez
// „Frate Ioane” (do, re, mi, do / mi, fa, sol– / sol-la-sol-fa, mi, do), cu greșeli corectate; capcane: codița în jos,
// re și do de jos, bara nu e pauză, doimea ținută până la capăt; aplicăm pe melodia veche „Ah, vous dirai-je, maman”
// (do, do, sol, sol, la, la, sol– / fa, fa, mi, mi, re, re, do–) și găsim nota cântată greșit.
// Portativul e desenat (SVG), ca în varianta De bază. Profesor: Noti.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-citim-notele-complet', baza: 'cl3-muzica-citim-notele', titlu: 'Citim notele unui cântec cunoscut', icon: '📖', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-citim-notele'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ---------- portativul desenat ----------
// Imaginea are 600 × 200; pe tablă stă cu colțul din stânga sus în (12, 50), deci x pe tablă = 12 + x din desen.
// Liniile: y = 140 (linia întâi) ... 60 (linia a cincea). Poziția p: 0 = do de jos (pe linie suplimentară) ... 7 = do de sus;
// nota stă la y = 160 − 10p. Codița: în sus, în dreapta, pentru p < 6; în jos, în stânga, de la linia a treia în sus.
const ALB = '#ffffff';
const GALBEN = '#fde68a';
const CHEIE = `<path d="M50 117 C44 113,38 120,42 127 C46 134,58 132,60 122 C62 108,46 100,36 110 C26 122,30 140,46 144 C66 146,74 124,62 106 C52 92,40 80,42 58 C44 40,58 34,60 46 C61 58,48 66,46 80 L52 158 C53 168,38 170,38 160" fill="none" stroke="${GALBEN}" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="159" r="5" fill="${GALBEN}"/>`;
const NUME = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
// Elementele: P = pătrime, D = doime, O = două optimi unite, Z = pauza de pătrime. l = luminat.
const P = (p, x, l) => ({ t: 'p', p, x, l });
const D = (p, x, l) => ({ t: 'd', p, x, l });
const O = (p, x, p2, x2, l) => ({ t: 'o', p, x, p2, x2, l });
const Z = (x, l) => ({ t: 'z', x, l });
const yP = (p) => 160 - p * 10;
function cap(p, x, cul, gol) {
  const y = yP(p);
  let c = p === 0 ? `<line x1="${x - 20}" x2="${x + 20}" y1="160" y2="160" stroke="${ALB}" stroke-width="2.5"/>` : '';
  c += gol
    ? `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${cul}" stroke-width="3.5"/>`
    : `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-20 ${x} ${y})" fill="${cul}"/>`;
  return c;
}
const codita = (p, x, cul) => (p < 6 ? `<line x1="${x + 10}" x2="${x + 10}" y1="${yP(p) - 2}" y2="${yP(p) - 52}" stroke="${cul}" stroke-width="2.5"/>` : `<line x1="${x - 10}" x2="${x - 10}" y1="${yP(p) + 2}" y2="${yP(p) + 52}" stroke="${cul}" stroke-width="2.5"/>`);
function element(o) {
  const cul = o.l ? GALBEN : ALB;
  if (o.t === 'z') return `<path d="M${o.x - 5} 62 L${o.x + 9} 80 L${o.x - 4} 97 L${o.x + 9} 113 C${o.x - 8} 105,${o.x - 10} 124,${o.x + 4} 132" fill="none" stroke="${cul}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (o.t !== 'o') return cap(o.p, o.x, cul, o.t === 'd') + codita(o.p, o.x, cul);
  // două optimi: codițele în sus, unite sus printr-o linie groasă
  const sus = Math.min(yP(o.p), yP(o.p2)) - 50;
  return cap(o.p, o.x, cul) + cap(o.p2, o.x2, cul)
    + `<line x1="${o.x + 10}" x2="${o.x + 10}" y1="${yP(o.p) - 2}" y2="${sus}" stroke="${cul}" stroke-width="2.5"/>`
    + `<line x1="${o.x2 + 10}" x2="${o.x2 + 10}" y1="${yP(o.p2) - 2}" y2="${sus}" stroke="${cul}" stroke-width="2.5"/>`
    + `<line x1="${o.x + 9}" x2="${o.x2 + 11}" y1="${sus + 3}" y2="${sus + 3}" stroke="${cul}" stroke-width="7"/>`;
}
// bare: x-urile barelor de măsură; finala: x-ul barei finale (o bară subțire și una groasă)
function portativ(el = [], { bare = [], finala } = {}) {
  let c = '';
  for (let i = 0; i < 5; i++) c += `<line x1="10" x2="${finala || 590}" y1="${140 - i * 20}" y2="${140 - i * 20}" stroke="${ALB}" stroke-width="2.5"/>`;
  c += CHEIE;
  for (const x of bare) c += `<line x1="${x}" x2="${x}" y1="60" y2="140" stroke="${ALB}" stroke-width="2.5"/>`;
  if (finala) c += `<line x1="${finala - 10}" x2="${finala - 10}" y1="60" y2="140" stroke="${ALB}" stroke-width="2.5"/><line x1="${finala - 3}" x2="${finala - 3}" y1="60" y2="140" stroke="${ALB}" stroke-width="7"/>`;
  for (const o of el) c += element(o);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">${c}</svg>`)}`;
}
const PORT = (el, opt) => ({ k: 'port', img: portativ(el, opt), m: 600, h: 200, x: 312, y: 150 });
// Eticheta de sub o notă (x din desen), pe rândul y.
const eti = (k, w, x, y = 280, bg) => ({ k, w, box: true, m: 18, x: 12 + x, y, ...(bg ? { bg } : {}) });
// Etichete mici, fără cartonaș, pentru notele dese (optimi).
const mic = (k, w, x, y, c = ALB) => ({ k, w, m: 17, c, x: 12 + x, y });
// Notele unui șir, pe rând: fiecare optime apare separat. Numele vin din poziții, ca să nu greșim.
const capete = (el) => el.flatMap((o) => (o.t === 'o' ? [[o.p, o.x], [o.p2, o.x2]] : o.t === 'z' ? [] : [[o.p, o.x]]));
const numeSub = (el, pref, y = 280) => capete(el).map(([p, x], i) => mic(`${pref}${i}`, NUME[p], x, y));
const lum = (el, idx) => el.map((o, i) => (idx.includes(i) ? { ...o, l: true } : o));

// Frate Ioane (cântec popular francez), în Do: măsurile 1–2, 3–4 și 5–6.
const IOANE1 = [P(0, 110), P(1, 165), P(2, 220), P(0, 275), P(0, 345), P(1, 400), P(2, 455), P(0, 510)];
const SILABE1 = ['Fra-', 'te', 'Ioa-', 'ne,', 'fra-', 'te', 'Ioa-', 'ne'];
const IOANE2 = [P(2, 120), P(3, 190), D(4, 260), P(2, 360), P(3, 430), D(4, 500)];
const IOANE3 = [O(4, 95, 5, 135), O(4, 180, 3, 220), P(2, 262), P(0, 300), O(4, 355, 5, 395), O(4, 440, 3, 480), P(2, 522), P(0, 560)];
// Melodia veche franceză „Ah, vous dirai-je, maman”: do do sol sol | la la sol–, apoi fa fa mi mi | re re do–.
const STEA1 = [P(0, 110), P(0, 165), P(4, 220), P(4, 275), P(5, 360), P(5, 420), D(4, 490)];
const STEA2 = [P(3, 110), P(3, 165), P(2, 220), P(2, 275), P(1, 360), P(1, 420), D(0, 490)];
const FORME = [P(4, 130), O(4, 270, 4, 320), D(4, 470)];
const PAUZA = [P(4, 130), P(4, 220), Z(316), P(4, 410)];
// Un exemplu scurt pentru bare: do, mi, sol, mi | re, re, do– și bara finală.
const BARE = [P(0, 110), P(2, 170), P(4, 230), P(2, 290), P(1, 360), P(1, 420), D(0, 490)];
const PASII = coloanaCuv([['c1', 'Citim ritmul: ta, ti-ti, ta-a'], ['c2', 'Spunem numele notelor'], ['c3', 'Solfegiem: nume și durată'], ['c4', 'Cântăm cu versurile']], 90, { m: 24 }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi unde stau notele pe portativ și cât țin ta, ti-ti și ta-a. Azi le punem împreună și citim un cântec întreg, ca un muzician.', s: { obiecte: [PORT(IOANE1, { bare: [310] })] } },
  { c: 'C', poza: 'gandeste', t: 'Un cântec întreg? Câte note trebuie să citesc deodată?' },
  { c: 'B', poza: 'arata', t: 'Una câte una, fără grabă! Citim notele ca pe un text: de la stânga la dreapta, rând după rând. Pentru fiecare notă aflăm două lucruri: unde stă și ce formă are.', s: { obiecte: [PORT(IOANE1, { bare: [310] }), { k: 'sag', w: 'citim așa ➜', m: 24, c: GALBEN, x: 312, y: 300 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Locul notei pe portativ ne arată înălțimea, adică numele ei. Forma notei ne arată durata, adică cât o ținem. Uite cele trei forme pe care le cunoști, toate pe nota sol.', s: { obiecte: [PORT(FORME), eti('f1', 'ta', 130), eti('f2', 'ti-ti', 295), eti('f3', 'ta-a', 470)] } },
  { c: 'B', poza: 'arata', t: 'Pătrimea are capul plin și o codiță: ta, o bătaie. Două optimi au capetele pline, iar codițele lor sunt unite sus printr-o linie groasă: ti-ti, două sunete pe o bătaie. Doimea are capul gol: ta-a, două bătăi.', s: { obiecte: [PORT(FORME), eti('f1', 'ta', 130), eti('f2', 'ti-ti', 295), eti('f3', 'ta-a', 470), mic('g1', 'pătrimea', 130, 325, GALBEN), mic('g2', 'două optimi', 295, 325, GALBEN), mic('g3', 'doimea', 470, 325, GALBEN)] } },
  { c: 'B', q: { text: 'Două note cu capul plin, unite sus printr-o linie groasă. Cum le citim?', var: ['ti-ti', 'ta-a', 'ta'], corect: 'ti-ti', bine: 'Corect! Sunt două optimi: două sunete scurte pe o singură bătaie.', rau: 'Linia groasă unește două optimi. Le citim ti-ti, două sunete pe o bătaie.' }, s: { obiecte: [PORT(lum(FORME, [1])), eti('f2', '?', 295, 280, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Pe portativ se scrie și liniștea. Pauza de pătrime arată ca un fulger mic, așezat în mijlocul portativului. Pe ea nu cântăm, dar numărăm în gând o bătaie.', s: { obiecte: [PORT(lum(PAUZA, [2])), eti('z1', 'ta', 130), eti('z2', 'ta', 220), eti('z3', 'pauză', 316, 280, GALBEN), eti('z4', 'ta', 410)] } },
  { c: 'B', poza: 'arata', t: 'Barele de măsură împart cântecul în bucăți egale, numite măsuri. La sfârșitul cântecului stau două bare lipite, una subțire și una groasă. Aceasta este bara finală: piesa s-a terminat.', s: { obiecte: [PORT(BARE, { bare: [320], finala: 580 }), eti('b1', 'bara de măsură', 320, 280, GALBEN), eti('b2', 'bara finală', 530, 330, GALBEN)] } },
  { c: 'B', q: { text: 'Cum arată sfârșitul unui cântec scris pe portativ?', var: ['două bare, una groasă', 'o pauză', 'cheia sol'], corect: 'două bare, una groasă', bine: 'Corect! Bara finală are o bară subțire și una groasă, lipite.', rau: 'Cântecul se încheie cu bara finală: o bară subțire și una groasă, una lângă alta.' } },
  { c: 'B', poza: 'arata', t: 'Acum, pașii unui cititor de note. Întâi citim ritmul, apoi spunem numele notelor. Apoi solfegiem: cântăm notele cu numele și cu durata lor. La urmă, punem versurile.', s: { obiecte: PASII } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Încercăm pe Frate Ioane, un cântec popular cunoscut în toată lumea. Primele două măsuri au câte patru pătrimi. Citește-le întâi ritmul, apoi notele.', s: { obiecte: [PORT(IOANE1, { bare: [310] })] } },
  { c: 'C', poza: 'bucuros', t: 'Ritmul: ta, ta, ta, ta, de două ori. Notele: do, re, mi, do, apoi iar do, re, mi, do.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum solfegiem, iar apoi punem cuvintele: Fra-te Ioa-ne, fra-te Ioa-ne. Fiecare silabă primește nota ei.', s: { obiecte: [PORT(IOANE1, { bare: [310] }), ...numeSub(IOANE1, 'n'), ...SILABE1.map((w, i) => mic(`si${i}`, w, IOANE1[i].x, 325, GALBEN))] } },
  { c: 'B', poza: 'arata', t: 'Măsurile a treia și a patra: mi, fa, sol, apoi iar mi, fa, sol. Citește-le {singur}, cu atenție la forma ultimei note din fiecare măsură.', s: { obiecte: [PORT(IOANE2, { bare: [320] }), ...numeSub(IOANE2, 'm')] } },
  { c: 'C', poza: 'gandeste', t: 'Mi, fa, sol, toate ta. Apoi mi, fa, sol, tot ta.' },
  { c: 'B', poza: 'arata', t: 'Notele sunt corecte, dar ritmul nu. Privește sol: are capul gol, deci este doime. Citim ta, ta, ta-a și ținem sol două bătăi, ca măsura să aibă tot patru bătăi.', s: { obiecte: [PORT(lum(IOANE2, [2, 5]), { bare: [320] }), ...numeSub(IOANE2, 'm'), ...['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'].map((w, i) => mic(`d${i}`, w, IOANE2[i].x, 325, GALBEN))] } },
  { c: 'B', q: { text: 'Câte bătăi are măsura mi, fa, sol, cu sol doime?', var: ['patru', 'trei', 'două'], corect: 'patru', bine: 'Corect! Una, plus una, plus două: patru bătăi, la fel ca primele măsuri.', rau: 'Mi ține o bătaie, fa o bătaie, iar sol, doime, două bătăi. În total, patru bătăi.' } },
  { c: 'B', poza: 'arata', t: 'Măsurile a cincea și a șasea sunt mai repezi. Sol-la și sol-fa sunt câte două optimi: ti-ti, ti-ti. Mi și do sunt pătrimi: ta, ta. Solfegiem: sol-la-sol-fa, mi, do.', s: { obiecte: [PORT(IOANE3, { bare: [322] }), ...numeSub(IOANE3, 'o'), ...[[115, 'ti-ti'], [200, 'ti-ti'], [262, 'ta'], [300, 'ta'], [375, 'ti-ti'], [460, 'ti-ti'], [522, 'ta'], [560, 'ta']].map(([x, w], i) => mic(`r${i}`, w, x, 325, GALBEN))] } },
  { c: 'B', q: { text: 'În grupul sol-la-sol-fa, câte sunete cântăm pe o singură bătaie?', var: ['două', 'patru', 'unul'], corect: 'două', bine: 'Corect! Optimile merg câte două pe o bătaie: sol-la pe prima, sol-fa pe a doua.', rau: 'Două optimi țin cât o pătrime. Deci pe fiecare bătaie cântăm două sunete: sol-la, apoi sol-fa.' } },
  { c: 'B', poza: 'arata', t: 'Ultimul rând al cântecului coboară sub do de jos, la note pe care le înveți în clasa a patra. Până atunci, îl cântăm după ureche.', s: { obiecte: [{ k: 'ureche', e: '👂', m: 110, x: 312, y: 160 }, { k: 'cl4', w: 'notele de sub do: în clasa a IV-a', box: true, m: 20, x: 312, y: 300 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: codița în jos nu înseamnă sunet mai jos. Si și do de sus au codița în jos, dar sunt cele mai înalte note din gamă. Ne uităm doar la locul capului.', s: { obiecte: [PORT([P(0, 110), P(1, 170), P(2, 230), P(3, 290), P(4, 350), P(5, 410), P(6, 470, true), P(7, 530, true)]), ...[0, 1, 2, 3, 4, 5, 6, 7].map((p) => eti(`g${p}`, NUME[p], 110 + 60 * p, 280, p > 5 ? GALBEN : undefined))] } },
  { c: 'B', q: { text: 'Do de sus are codița în jos. Este mai jos decât sol?', var: ['nu, e mai înalt', 'da, e mai jos'], corect: 'nu, e mai înalt', bine: 'Corect! Capul lui do de sus stă mai sus pe portativ decât sol, deci sunetul e mai înalt.', rau: 'Codița nu schimbă sunetul. Do de sus stă în spațiul al treilea, mai sus decât sol, deci e mai înalt.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: re și do de jos. Do are linia suplimentară trasă prin mijlocul capului. Re stă doar lipit sub linia întâi, fără linie a lui.', s: { obiecte: [PORT([P(0, 220, true), P(1, 400, true)]), eti('h0', 'do', 220, 280, GALBEN), eti('h1', 're', 400, 280, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: bara de măsură nu este o pauză. Nu ne oprim la ea, ci cântăm mai departe, în același ritm. Iar doimea se ține până la capăt: sooool, numărând în gând unu, doi.', s: { obiecte: [PORT(lum(IOANE2, [5]), { bare: [320] }), eti('b1', 'nu ne oprim', 320, 280, GALBEN), eti('b2', 'ținem: unu, doi', 500, 330, GALBEN)] } },
  { c: 'B', q: { text: 'Ajungem la o bară de măsură. Ce facem?', var: ['cântăm mai departe', 'ne oprim o bătaie', 'o luăm de la capăt'], corect: 'cântăm mai departe', bine: 'Corect! Bara doar împarte cântecul în măsuri. Ritmul curge mai departe, fără oprire.', rau: 'Bara de măsură nu cere liniște. Liniștea o arată pauza. La bară cântăm mai departe, în același ritm.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum citești o melodie veche franceză, pe care compozitorul Mozart a scris variațiuni. Prima parte urcă prin salt: do, do, sol, sol, la, la, apoi sol, ținut două bătăi.', s: { obiecte: [PORT(STEA1, { bare: [320] }), ...numeSub(STEA1, 't')] } },
  { c: 'B', q: { text: 'A doua parte începe cu două note în spațiul întâi. Ce notă este?', var: ['fa', 'la', 'mi'], corect: 'fa', bine: 'Corect! În spațiul întâi stă fa, chiar sub sol.', rau: 'Spațiul întâi este între liniile întâi și a doua. Acolo stă fa.' }, s: { obiecte: [PORT(lum(STEA2, [0, 1]), { bare: [320], finala: 580 }), ...capete(STEA2).map(([, x], i) => mic(`t${i}`, '?', x, 280, i < 2 ? GALBEN : ALB))] } },
  { c: 'B', poza: 'arata', t: 'Apoi melodia coboară pas cu pas: fa, fa, mi, mi, re, re, și se oprește acasă, pe do de jos, ținut două bătăi. Bara finală ne spune că melodia s-a terminat.', s: { obiecte: [PORT(lum(STEA2, [6]), { bare: [320], finala: 580 }), ...numeSub(STEA2, 't')] } },
  { c: 'B', q: { text: 'Pe portativ scrie do, re, mi, do. Noti cântă: do, re, fa, do. Care notă e greșită?', var: ['a treia', 'prima', 'ultima'], corect: 'a treia', bine: 'Bravo! A treia notă stă pe linia întâi, deci e mi, nu fa.', rau: 'A treia notă stă pe linia întâi. Acolo stă mi, iar Noti a cântat fa.' }, s: { obiecte: [PORT(IOANE1.slice(0, 4)), ...numeSub(IOANE1.slice(0, 4), 'n')] } },
  { c: 'B', poza: 'bucuros', t: 'Așa lucrează un muzician: urmărește partitura cu ochii și aude dacă sunetele se potrivesc. Când citești un cântec nou, ia-o măsură cu măsură, fără grabă.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim notele.', s: { obiecte: [], card: { titlu: '⭐ Citim notele', randuri: ['Citim de la stânga la dreapta, măsură cu măsură', 'Locul notei arată înălțimea, forma arată durata', 'Pătrimea: ta. Două optimi: ti-ti. Doimea: ta-a', 'Pauza de pătrime: o bătaie de liniște', 'Întâi ritmul, apoi notele, apoi solfegiul și versurile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locul notei arată înălțimea, forma arată durata. Pătrimea ține o bătaie, doimea două, iar două optimi împart o bătaie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Nota cu capul plin și o codiță, singură, este...', null, 'pătrimea', ['doimea', 'pauza']),
    e('Două note unite sus printr-o linie groasă se citesc...', null, 'ti-ti', ['ta-a', 'ta']),
    e('Pe pauza de pătrime...', null, 'tăcem o bătaie', ['cântăm tare', 'ținem două bătăi'], 'Pauza este liniștea scrisă pe portativ.'),
    // mediu
    e('Cele două bare de la sfârșitul cântecului se numesc...', null, 'bara finală', ['cheia sol', 'portativ'], 'O bară subțire și una groasă arată sfârșitul piesei.'),
    e('O măsură are mi, fa și sol doime. Câte bătăi are?', null, 'patru', ['trei', 'cinci'], 'Mi și fa țin câte o bătaie, doimea ține două.'),
    e('Locul notei pe portativ ne arată...', null, 'înălțimea', ['durata', 'versurile'], 'Cu cât nota stă mai sus, cu atât sunetul e mai înalt.'),
    // de gândire
    e('Melodia fa, fa, mi, mi, re, re, do...', null, 'coboară', ['urcă', 'stă pe loc'], 'Fiecare notă stă cu o treaptă mai jos decât cea de dinainte.'),
    e('Pe portativ scrie do, re, mi, do. Se cântă do, re, mi, re. Care notă e greșită?', null, 'ultima', ['prima', 'a doua'], 'Compară notele una câte una, de la stânga la dreapta.'),
  ];
}
