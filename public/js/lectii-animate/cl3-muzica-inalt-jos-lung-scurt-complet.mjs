// Muzică și mișcare, clasa a III-a (varianta Completă): Înălțimea și durata, două însușiri ale sunetului muzical –
// înalt sau jos (mereu față de alt sunet), lung sau scurt (măsurat în bătăi); pe portativ, locul notei arată înălțimea,
// iar forma ei arată durata: pătrimea (ta), două optimi (ti-ti), doimea (ta-a); cum se potrivesc duratele (două optimi =
// o pătrime, două pătrimi = o doime); capcane: înalt nu înseamnă tare, lung nu înseamnă lent, pe doime nu batem de două ori;
// aplicăm: piesa originală „Ceasul bunicului” (tic-tac înalt și scurt, daaang jos și lung), instrumente, finalul pe do,
// statuile muzicale cu patru mișcări. Portativul e desenat (SVG). Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-inalt-jos-lung-scurt-complet', baza: 'cl3-muzica-inalt-jos-lung-scurt', titlu: 'Înalt sau jos, lung sau scurt, în cântece', icon: '📊', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['3-muzica-inalt-jos-lung-scurt'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ---------- portativul desenat ----------
// Imaginea are 600 × 200; pe tablă stă cu colțul din stânga sus în (12, 50), deci x pe tablă = 12 + x din desen.
// Poziția p: 0 = do de jos (pe linie suplimentară) ... 7 = do de sus; nota stă la y = 160 − 10p.
const ALB = '#ffffff';
const GALBEN = '#fde68a';
const CHEIE = `<path d="M50 117 C44 113,38 120,42 127 C46 134,58 132,60 122 C62 108,46 100,36 110 C26 122,30 140,46 144 C66 146,74 124,62 106 C52 92,40 80,42 58 C44 40,58 34,60 46 C61 58,48 66,46 80 L52 158 C53 168,38 170,38 160" fill="none" stroke="${GALBEN}" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="159" r="5" fill="${GALBEN}"/>`;
// Elementele: P = pătrime, D = doime, O = două optimi unite. l = luminat.
const P = (p, x, l) => ({ t: 'p', p, x, l });
const D = (p, x, l) => ({ t: 'd', p, x, l });
const O = (p, x, p2, x2, l) => ({ t: 'o', p, x, p2, x2, l });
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
  if (o.t !== 'o') return cap(o.p, o.x, cul, o.t === 'd') + codita(o.p, o.x, cul);
  // două optimi: codițele în sus, unite sus printr-o linie groasă
  const sus = Math.min(yP(o.p), yP(o.p2)) - 50;
  return cap(o.p, o.x, cul) + cap(o.p2, o.x2, cul)
    + `<line x1="${o.x + 10}" x2="${o.x + 10}" y1="${yP(o.p) - 2}" y2="${sus}" stroke="${cul}" stroke-width="2.5"/>`
    + `<line x1="${o.x2 + 10}" x2="${o.x2 + 10}" y1="${yP(o.p2) - 2}" y2="${sus}" stroke="${cul}" stroke-width="2.5"/>`
    + `<line x1="${o.x + 9}" x2="${o.x2 + 11}" y1="${sus + 3}" y2="${sus + 3}" stroke="${cul}" stroke-width="7"/>`;
}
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
const eti = (k, w, x, y = 280, bg) => ({ k, w, box: true, m: 18, x: 12 + x, y, ...(bg ? { bg } : {}) });
const mic = (k, w, x, y, c = ALB) => ({ k, w, m: 17, c, x: 12 + x, y });
const lum = (el, idx) => el.map((o, i) => (idx.includes(i) ? { ...o, l: true } : o));

// Sunetul desenat ca bară (ca în varianta De bază): mai sus = mai înalt, mai lungă = ține mai mult.
const bara = (k, lung, x, y, bg, l) => ({ k, w: lung ? '━━━━━━━━' : '━━', box: true, bg, m: 26, x, y, ...(l ? { l } : {}) });
// Jetoanele de durată.
const JET = { ta: { w: '━━━━', bg: '#bfdbfe' }, ti: { w: '━━  ━━', bg: '#fde68a' }, taa: { w: '━━━━━━━━', bg: '#bbf7d0' } };
const jet = (k, tip, x, y, l) => ({ k, ...JET[tip], box: true, m: 26, x, y, ...(l ? { l } : {}) });
const cart = (k, w, x, y, bg, m = 26) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

const FORME = [P(4, 130), O(4, 270, 4, 320), D(4, 470)];
const GAMA = [0, 1, 2, 3, 4, 5, 6, 7].map((p) => P(p, 110 + 60 * p));
// Ceasul bunicului (piesă originală): tic-tac, tic-tac (optimi: sol, mi), daaang (doime pe do de jos), de două ori.
const CEAS = [O(4, 110, 2, 150), O(4, 200, 2, 240), D(0, 300), O(4, 370, 2, 408), O(4, 450, 2, 488), D(0, 552)];
const CEAS_SILABE = [[110, 'tic'], [150, 'tac'], [200, 'tic'], [240, 'tac'], [300, 'daaang'], [370, 'tic'], [408, 'tac'], [450, 'tic'], [488, 'tac'], [552, 'daaang']];
// Două finaluri: mi, re, do– (se încheie) și mi, fa, sol– (rămâne ca o întrebare).
const FINALURI = [P(2, 110), P(1, 175), D(0, 250), P(2, 375), P(3, 440), D(4, 515)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi cercetăm două însușiri ale sunetelor muzicale: înălțimea și durata. Le ascultăm, le scriem pe portativ și ne mișcăm după ele.', s: { obiecte: rand([['n1', '🎵', ''], ['n2', '🎶', ''], ['n3', '🎵', '']], 160, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Însușiri? Ca la oameni, când spunem că cineva e înalt sau scund?' },
  { c: 'B', poza: 'bucuros', t: 'Aproape! Un sunet poate fi înalt sau jos, așa cum un copac poate fi înalt sau scund. Și poate ține mult sau puțin, ca un fluierat lung sau o ciocănitură scurtă.', s: { obiecte: rand([['fl', '😗', 'fluierat lung'], ['ci', '🔨', 'ciocănitură scurtă']], 160, { m: 90 }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Înălțimea ne spune dacă sunetul e subțire, adică înalt, sau gros, adică jos. Ciripitul vrăbiei e înalt, mugetul vacii e jos. Un sunet e înalt sau jos mereu în comparație cu altul.', s: { obiecte: rand([['vrabie', '🐦', 'înalt, subțire'], ['vaca', '🐄', 'jos, gros']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Durata ne spune cât ține sunetul. Bătaia în ușă e scurtă: cioc! Sirena ambulanței ține mult. Durata o măsurăm în bătăi, egale ca bătăile ceasului.', s: { obiecte: rand([['usa', '🚪', 'scurt'], ['amb', '🚑', 'lung'], ['ceas', '⏱️', 'bătăi egale']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Mugetul vacii sună gros și ține mult. Sunetul este...', var: ['jos și lung', 'înalt și scurt', 'înalt și lung'], corect: 'jos și lung', bine: 'Corect! Gros înseamnă jos, iar dacă ține mult, e lung.', rau: 'Sunetul gros este jos, iar cel care ține mult este lung. Deci: jos și lung.' } },
  { c: 'B', poza: 'arata', t: 'Sunetele mai au și alte însușiri: pot fi tari sau încete, iar fiecare instrument are glasul lui. Azi însă ne ocupăm de înălțime și de durată, pentru că pe ele le scriem cu note.', s: { obiecte: [cart('c1', 'înălțimea: înalt sau jos', 312, 110, GALBEN), cart('c2', 'durata: lung sau scurt', 312, 200, '#bfdbfe'), { k: 'c3', w: 'tare sau încet, glasul instrumentului: altă dată', m: 18, c: ALB, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Pe portativ, locul notei arată înălțimea. Cu cât nota stă mai sus, cu atât sunetul e mai înalt. Do de jos stă pe linia suplimentară, iar do de sus, în spațiul al treilea.', s: { obiecte: [PORT(lum(GAMA, [0, 7])), eti('j', 'do de jos', 110, 280, GALBEN), eti('s', 'do de sus', 530, 280, GALBEN), { k: 'sag', w: 'tot mai înalt ➜', m: 22, c: GALBEN, x: 312, y: 330 }] } },
  { c: 'B', poza: 'arata', t: 'Forma notei arată durata. Pătrimea, ta, ține o bătaie. Două optimi, ti-ti, împart o bătaie în două sunete scurte. Doimea, ta-a, cu capul gol, ține două bătăi.', s: { obiecte: [PORT(FORME), eti('f1', 'ta', 130), eti('f2', 'ti-ti', 295), eti('f3', 'ta-a', 470), mic('g1', 'o bătaie', 130, 325, GALBEN), mic('g2', 'o bătaie', 295, 325, GALBEN), mic('g3', 'două bătăi', 470, 325, GALBEN)] } },
  { c: 'B', q: { text: 'Ce ne arată forma notei?', var: ['durata', 'înălțimea', 'tăria'], corect: 'durata', bine: 'Corect! Forma arată cât ținem nota, iar locul pe portativ arată cât de înaltă e.', rau: 'Locul notei arată înălțimea. Forma ei, cap plin sau gol, cu sau fără linie groasă, arată durata.' } },
  { c: 'B', poza: 'arata', t: 'Duratele se potrivesc între ele ca piesele unui puzzle. Două optimi țin cât o pătrime. Două pătrimi țin cât o doime. Deci o doime ține cât patru optimi.', s: { obiecte: [jet('a1', 'ti', 200, 90, 'ti-ti'), { k: 'e1', w: '=', m: 40, c: GALBEN, x: 312, y: 90 }, jet('a2', 'ta', 424, 90, 'ta'), jet('b1', 'ta', 150, 210, 'ta'), jet('b2', 'ta', 260, 210, 'ta'), { k: 'e2', w: '=', m: 40, c: GALBEN, x: 350, y: 210 }, jet('b3', 'taa', 470, 210, 'ta-a')] } },
  { c: 'B', q: { text: 'Câte optimi țin cât o doime?', var: ['patru', 'două', 'trei'], corect: 'patru', bine: 'Corect! O doime face cât două pătrimi, iar fiecare pătrime cât două optimi: patru optimi.', rau: 'O doime ține cât două pătrimi. Fiecare pătrime ține cât două optimi. Deci doimea ține cât patru optimi.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ascultăm ambele însușiri în același sunet. Privește nota luminată: stă sus, în spațiul al treilea, și are capul gol. Cum este sunetul ei?', s: { obiecte: [PORT([P(2, 150), P(4, 250), D(7, 400, true)]), eti('q', '?', 400, 280, GALBEN)] } },
  { c: 'C', poza: 'gandeste', t: 'Stă sus, deci e înalt. Are capul gol, deci e scurt.' },
  { c: 'B', poza: 'arata', t: 'Înalt este corect! Dar capul gol arată doimea, care ține două bătăi. Deci sunetul este înalt și lung. Scurte sunt optimile, cu capul plin și unite printr-o linie groasă.', s: { obiecte: [PORT([P(2, 150), P(4, 250), D(7, 400, true)]), eti('q', 'înalt și lung', 400, 280, GALBEN)] } },
  { c: 'B', q: { text: 'Două optimi, pe do de jos și pe re. Cum sunt sunetele lor?', var: ['jos și scurt', 'înalt și lung', 'jos și lung'], corect: 'jos și scurt', bine: 'Bravo! Stau jos pe portativ, deci sunt joase, iar optimile sunt scurte.', rau: 'Do de jos și re stau sub portativ, deci sunt joase. Optimile țin câte o jumătate de bătaie, deci sunt scurte.' }, s: { obiecte: [PORT([O(0, 280, 1, 330, true)]), eti('q', '?', 305, 280, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Putem desena aceleași sunete și ca bare: bara stă mai sus pentru sunetul înalt și e mai lungă pentru sunetul lung. Do de sus, doime, e o bară sus și lungă. Optimile de jos sunt două bare jos și scurte.', s: { obiecte: [bara('b1', true, 430, 90, '#bbf7d0', 'do de sus, doime'), bara('b2', false, 150, 300, GALBEN, 'do'), bara('b3', false, 250, 290, GALBEN, 're')] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: înalt nu înseamnă tare, iar jos nu înseamnă încet. Poți cânta un sunet înalt foarte încet, ca o șoaptă. Toba mare bubuie tare, deși sunetul ei e jos.', s: { obiecte: [cart('i1', 'înalt ≠ tare', 200, 120, GALBEN, 30), cart('i2', 'jos ≠ încet', 430, 120, '#bfdbfe', 30), { k: 'toba', e: '🥁', m: 90, x: 312, y: 270 }] } },
  { c: 'B', q: { text: 'Toba mare bubuie puternic: bum! Sunetul ei este...', var: ['jos și tare', 'înalt și încet', 'înalt și tare'], corect: 'jos și tare', bine: 'Corect! E gros, deci jos, și puternic, deci tare. Jos și tare pot merge împreună.', rau: 'Bubuitul tobei e gros, deci jos, dar se aude puternic, deci tare. Jos nu înseamnă încet.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: lung nu înseamnă lent. Lent sau repede este tot cântecul, adică viteza lui. Lung sau scurt este fiecare sunet în parte. Un cântec repede poate avea și note lungi.', s: { obiecte: [cart('l1', 'lung, scurt: fiecare sunet', 312, 130, '#bbf7d0'), cart('l2', 'lent, repede: tot cântecul', 312, 240, '#fed7aa')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pe doime nu batem de două ori. Batem o dată, apoi lăsăm mâna să alunece pe bancă și numărăm în gând a doua bătaie. Dacă batem de două ori, se aud două pătrimi.', s: { obiecte: [jet('d1', 'taa', 312, 110, 'ta-a: bat o dată 👏, număr unu, doi'), jet('d2', 'ta', 230, 260, '👏'), jet('d3', 'ta', 394, 260, '👏')] } },
  { c: 'B', q: { text: 'Bați din palme de două ori, câte o bătaie, pe același sunet. Ce ai cântat, de fapt?', var: ['două pătrimi', 'o doime', 'o optime'], corect: 'două pătrimi', bine: 'Corect! Două bătăi din palme înseamnă două sunete: două pătrimi. Doimea e un singur sunet, ținut.', rau: 'Doimea e un singur sunet care ține două bătăi. Dacă bați de două ori, ai cântat două pătrimi.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Am compus o piesă mică, Ceasul bunicului. Tic-tac, tic-tac sunt optimi, pe sol și pe mi. Apoi ceasul bate ora: daaang, o doime pe do de jos. Și încă o dată, până la bara finală.', s: { obiecte: [PORT(CEAS, { bare: [340], finala: 592 }), ...CEAS_SILABE.map(([x, w], i) => mic(`ts${i}`, w, x, 280, GALBEN)), { k: 'ceasb', e: '🕰️', m: 50, x: 312, y: 345 }] } },
  { c: 'B', q: { text: 'În Ceasul bunicului, cum sunt sunetele tic-tac?', var: ['înalte și scurte', 'joase și lungi', 'joase și scurte'], corect: 'înalte și scurte', bine: 'Bravo! Sol și mi stau mai sus decât do de jos, iar optimile sunt scurte.', rau: 'Tic-tac stă pe sol și pe mi, mai sus decât daaang, deci e mai înalt. Iar optimile sunt scurte.' } },
  { c: 'B', poza: 'arata', t: 'Și instrumentele au glasuri înalte sau joase. Fluierul și vioara cântă sus, contrabasul cântă jos. Tobița dă sunete scurte, iar orga poate ține un sunet foarte lung.', s: { obiecte: rand([['vi', '🎻', 'vioara: înalt'], ['tb', '🥁', 'tobița: scurt'], ['or', '🎹', 'orga: lung']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Multe melodii se termină pe do, cu un sunet lung. Atunci simțim că melodia a ajuns acasă și s-a încheiat. Dacă se oprește pe sol, pare o întrebare care așteaptă răspuns.', s: { obiecte: [PORT(lum(FINALURI, [2, 5]), { bare: [320] }), eti('f1', 'se încheie', 180), eti('f2', 'pare o întrebare', 445)] } },
  { c: 'B', q: { text: 'Care final sună încheiat, ca un punct la sfârșitul propoziției?', var: ['pe do', 'pe sol'], corect: 'pe do', bine: 'Corect! Do este nota de acasă. Pe ea, melodia se odihnește.', rau: 'Pe sol, melodia pare că nu s-a terminat, deși nota e lungă. Încheierea vine pe do.' } },
  { c: 'B', poza: 'arata', t: 'Acum ne mișcăm! La sunet înalt, ne ridicăm pe vârfuri, cu brațele sus, iar la sunet jos ne lăsăm pe genunchi. Pe sunetele lungi ne mișcăm lin, pe cele scurte facem pași mici. Când muzica tace, înghețăm.', s: { obiecte: rand([['m1', '🙆', 'înalt: brațele sus'], ['m2', '🧎', 'jos: pe genunchi'], ['m3', '🗿', 'liniște: îngheț']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Auzi un sunet înalt și lung. Ce faci?', var: ['ridic brațele lin', 'mă las repede jos', 'bat din palme'], corect: 'ridic brațele lin', bine: 'Corect! Înalt: brațele sus. Lung: mișcarea e lină și ține cât sunetul.', rau: 'Sunetul înalt ne ridică brațele, iar cel lung ne cere o mișcare lină, care ține mult.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele două însușiri ale sunetului.', s: { obiecte: [], card: { titlu: '⭐ Înălțimea și durata', randuri: ['Înălțimea: sunetul e înalt sau jos. O arată locul notei', 'Durata: sunetul e lung sau scurt. O arată forma notei', 'Pătrimea: o bătaie. Două optimi: tot o bătaie. Doimea: două bătăi', 'O doime ține cât două pătrimi sau patru optimi', 'Înalt nu înseamnă tare, lung nu înseamnă lent'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înălțimea spune dacă sunetul e înalt sau jos. Durata spune cât ține: pătrimea o bătaie, doimea două.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Mugetul vacii este un sunet...', null, 'jos', ['înalt', 'subțire'], 'Sunetul gros este jos.'),
    e('Durata unui sunet ne spune...', null, 'cât ține', ['cât de sus e', 'cine cântă']),
    e('Pe portativ, înălțimea o arată...', null, 'locul notei', ['forma notei', 'bara de măsură'], 'Cu cât nota stă mai sus, cu atât sunetul e mai înalt.'),
    // mediu
    e('Câte optimi țin cât o pătrime?', null, 'două', ['patru', 'una'], 'Ti-ti: două sunete scurte pe o bătaie.'),
    e('Câte pătrimi țin cât o doime?', null, 'două', ['trei', 'patru'], 'Ta-a ține cât ta și încă un ta.'),
    e('Un fluierat subțire și încet este...', null, 'înalt și încet', ['jos și tare', 'jos și încet'], 'Subțire înseamnă înalt. Înalt nu înseamnă tare.'),
    // de gândire
    e('Bați din palme de două ori pe două sunete egale. Ai cântat...', null, 'două pătrimi', ['o doime', 'o optime'], 'Doimea este un singur sunet, ținut două bătăi.'),
    e('Ce final face o melodie să sune încheiată?', null, 'pe do, lung', ['pe sol, scurt', 'pe si, scurt'], 'Do este nota de acasă, pe care melodia se odihnește.'),
  ];
}
