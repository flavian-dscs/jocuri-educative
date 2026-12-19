// Muzică și mișcare, clasa a III-a (varianta Completă): Portativul – de ce scriem muzica (partitura); definiția portativului
// (cinci linii orizontale, paralele, egal depărtate; patru spații; numărate de jos în sus); nota: cap și codiță, pe linie
// sau în spațiu; cheia sol (cheia violinei), pornită de pe linia a doua; notele de la do1 (linie suplimentară) la do2
// (spațiul al treilea), treaptă cu treaptă de la sol; liniile mi, sol, si și spațiile fa, la, do; regula codiței (sub linia
// a treia în sus, în dreapta; de la ea în sus, în jos, în stânga); capcane: numărarea de sus, re și do de jos, codița nu
// schimbă înălțimea; aplicăm: cucul (sol, mi) pe portativ, scriem do, re, mi, partitura cu mai multe rânduri.
// Portativul e desenat (SVG), ca în varianta De bază. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-portativul-complet', baza: 'cl3-muzica-portativul', titlu: 'Portativul și cheia sol', icon: '🎼', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-portativul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ---------- portativul desenat ----------
// Imaginea are 600 × 200; pe tablă stă cu colțul din stânga sus în (12, 50), deci x pe tablă = 12 + x din desen.
// Liniile: y = 140 (linia întâi), 120, 100, 80, 60 (linia a cincea). O notă pe poziția p (0 = do de jos ... 7 = do de sus)
// stă la y = 160 − 10p. Codița: în sus, în dreapta capului, sub linia a treia (p < 6); în jos, în stânga, de la linia a treia în sus.
const ALB = '#ffffff';
const GALBEN = '#fde68a';
const CHEIE = (cul = GALBEN) => `<path d="M50 117 C44 113,38 120,42 127 C46 134,58 132,60 122 C62 108,46 100,36 110 C26 122,30 140,46 144 C66 146,74 124,62 106 C52 92,40 80,42 58 C44 40,58 34,60 46 C61 58,48 66,46 80 L52 158 C53 168,38 170,38 160" fill="none" stroke="${cul}" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="159" r="5" fill="${cul}"/>`;
const NUME = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
// o notă: [p, x, { l: luminată, cod: 'sus' | 'jos' (altfel după regulă) }]
function nota(p, x, o = {}) {
  const y = 160 - p * 10;
  const cul = o.l ? GALBEN : ALB;
  let c = p === 0 ? `<line x1="${x - 20}" x2="${x + 20}" y1="160" y2="160" stroke="${ALB}" stroke-width="2.5"/>` : '';
  c += `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-20 ${x} ${y})" fill="${cul}"/>`;
  const sus = o.cod ? o.cod === 'sus' : p < 6;
  c += sus ? `<line x1="${x + 10}" x2="${x + 10}" y1="${y - 2}" y2="${y - 52}" stroke="${cul}" stroke-width="2.5"/>` : `<line x1="${x - 10}" x2="${x - 10}" y1="${y + 2}" y2="${y + 52}" stroke="${cul}" stroke-width="2.5"/>`;
  return c;
}
function portativ(note = [], { cheie = true, liniiLumina = [], spatii = [], capat = 560 } = {}) {
  let c = '';
  for (const s of spatii) c += `<rect x="10" y="${140 - s * 20}" width="${capat - 10}" height="20" fill="${GALBEN}" opacity="0.35"/>`;
  for (let i = 0; i < 5; i++) c += `<line x1="10" x2="${capat}" y1="${140 - i * 20}" y2="${140 - i * 20}" stroke="${liniiLumina.includes(i + 1) ? GALBEN : ALB}" stroke-width="${liniiLumina.includes(i + 1) ? 4 : 2.5}"/>`;
  if (cheie) c += CHEIE();
  for (const [p, x, o] of note) c += nota(p, x, o);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">${c}</svg>`)}`;
}
const PORT = (note, opt) => ({ k: 'port', img: portativ(note, opt), m: 600, h: 200, x: 312, y: 150 });
// Numele unei note, sub portativ, aliniat cu nota (x din desen).
const eti = (k, w, x, lum, y = 285) => ({ k, w, box: true, m: 20, x: 12 + x, y, ...(lum ? { bg: GALBEN } : {}) });
// Numerele liniilor sau ale spațiilor, în dreapta portativului.
const numere = (spatii) => [1, 2, 3, 4, 5].slice(0, spatii ? 4 : 5).map((n) => ({ k: `nr${n}`, w: String(n), m: 16, c: GALBEN, x: 596, y: 50 + (spatii ? 130 : 140) - (n - 1) * 20 }));
// O notă cu numele ei dedesubt (numele vine din poziție, ca să nu greșim).
const cuNume = (lista) => lista.map(([p, x, o = {}]) => eti(`e${p}x${x}`, o.semn || NUME[p], x, o.l));

const X = [100, 160, 220, 280, 340, 400, 460, 520];
const GAMA = NUME.map((_, p) => [p, X[p]]);

// ---------- partitura: trei rânduri mici de portativ, fiecare cu cheia sol ----------
// Melodia veche franceză din lecția de citire: do do sol sol | la la sol–, fa fa mi mi | re re do–, sol sol fa fa | mi mi re–.
// Poziția p (ca mai sus); ultima notă din fiecare rând e doime (capul gol).
function partitura() {
  const randuri = [[0, 0, 4, 4, 5, 5, 4], [3, 3, 2, 2, 1, 1, 0], [4, 4, 3, 3, 2, 2, 1]];
  let c = '';
  randuri.forEach((note, r) => {
    const sus = 30 + r * 95; // linia a cincea; linia întâi e la sus + 40
    for (let i = 0; i < 5; i++) c += `<line x1="10" x2="590" y1="${sus + i * 10}" y2="${sus + i * 10}" stroke="${ALB}" stroke-width="1.5"/>`;
    c += `<g transform="translate(0 ${sus - 30}) scale(0.5)">${CHEIE()}</g>`;
    c += `<line x1="325" x2="325" y1="${sus}" y2="${sus + 40}" stroke="${ALB}" stroke-width="1.5"/><line x1="589" x2="589" y1="${sus}" y2="${sus + 40}" stroke="${ALB}" stroke-width="1.5"/>`;
    note.forEach((p, j) => {
      const x = 80 + j * 70 + (j > 3 ? 20 : 0);
      const y = sus + 50 - 5 * p;
      if (p === 0) c += `<line x1="${x - 10}" x2="${x + 10}" y1="${sus + 50}" y2="${sus + 50}" stroke="${ALB}" stroke-width="1.5"/>`;
      c += j === 6
        ? `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.5" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${ALB}" stroke-width="1.8"/>`
        : `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="4" transform="rotate(-20 ${x} ${y})" fill="${ALB}"/>`;
      c += `<line x1="${x + 5}" x2="${x + 5}" y1="${y - 1}" y2="${y - 26}" stroke="${ALB}" stroke-width="1.5"/>`;
    });
  });
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300">${c}</svg>`)}`;
}

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi numele notelor, iar azi învățăm, pas cu pas, cum se scriu: pe portativ, cu ajutorul cheii sol. Așa vei putea citi orice cântec scris.', s: { obiecte: [PORT([], { cheie: false })] } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie scrise notele? Nu e de ajuns să le cânt?' },
  { c: 'B', poza: 'arata', t: 'Un cântec ținut doar în minte se poate uita sau schimba. Scris, îl poate cânta oricine, oricând, chiar și peste o sută de ani. Foaia pe care e scrisă muzica se numește partitură.', s: { obiecte: [{ k: 'part', e: '🎼', m: 120, x: 312, y: 150 }, { k: 'pt', w: 'partitura', box: true, bg: GALBEN, m: 28, x: 312, y: 290 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Portativul este format din cinci linii orizontale, paralele și așezate la distanțe egale. Pe ele și între ele se scriu notele. Liniile le numărăm de jos în sus: linia întâi este cea de jos.', s: { obiecte: [PORT([], { cheie: false, liniiLumina: [1] }), ...numere(false)] } },
  { c: 'B', poza: 'arata', t: 'Între cele cinci linii sunt patru spații. Și pe ele le numărăm de jos în sus. Spațiul întâi stă între linia întâi și linia a doua.', s: { obiecte: [PORT([], { cheie: false, spatii: [1] }), ...numere(true)] } },
  { c: 'B', q: { text: 'Între ce linii se află spațiul al doilea?', var: ['a doua și a treia', 'întâi și a doua', 'a treia și a patra'], corect: 'a doua și a treia', bine: 'Corect! Spațiul al doilea stă între linia a doua și linia a treia.', rau: 'Numărăm de jos. Spațiul întâi e între liniile întâi și a doua, iar spațiul al doilea, între a doua și a treia.' }, s: { obiecte: [PORT([], { cheie: false, spatii: [2] }), ...numere(true)] } },
  { c: 'B', poza: 'arata', t: 'O notă are un cap rotund și, de obicei, o codiță. Capul poate sta pe o linie: atunci linia îl taie chiar pe mijloc. Sau poate sta într-un spațiu, între două linii, atingându-le pe amândouă.', s: { obiecte: [PORT([[2, 200], [3, 400]], { cheie: false }), eti('ea', 'pe linie', 200), eti('eb', 'în spațiu', 400)] } },
  { c: 'B', q: { text: 'Linia trece chiar prin mijlocul capului notei. Unde stă nota?', var: ['pe linie', 'în spațiu'], corect: 'pe linie', bine: 'Bravo! Când linia taie capul pe mijloc, nota stă pe linie.', rau: 'Nota din spațiu stă între două linii. Dacă linia trece prin mijlocul capului, nota stă pe linie.' } },
  { c: 'B', poza: 'arata', t: 'La începutul portativului scriem cheia sol, numită și cheia violinei. Ea pornește de pe linia a doua și se încolăcește în jurul ei. Așa ne arată că pe linia a doua stă nota sol.', s: { obiecte: [PORT([[4, 340, { l: true }]], { liniiLumina: [2] }), eti('ch', 'cheia sol', 73, true), ...cuNume([[4, 340, { l: true }]])] } },
  { c: 'B', poza: 'arata', t: 'Pornind de la sol, urcăm treaptă cu treaptă: de pe o linie în spațiul de deasupra, apoi pe linia următoare. Deasupra lui sol, în spațiul al doilea, stă la. Pe linia a treia stă si, iar în spațiul al treilea, do de sus.', s: { obiecte: [PORT([[4, 220], [5, 300, { l: true }], [6, 380, { l: true }], [7, 460, { l: true }]]), ...cuNume([[4, 220], [5, 300, { l: true }], [6, 380, { l: true }], [7, 460, { l: true }]])] } },
  { c: 'B', poza: 'arata', t: 'Acum coborâm de la sol. În spațiul întâi stă fa, iar pe linia întâi stă mi. Re stă sub linia întâi, lipit de ea. Do de jos are o linie mică doar a lui, numită linie suplimentară.', s: { obiecte: [PORT([[0, 140, { l: true }], [1, 220, { l: true }], [2, 300, { l: true }], [3, 380, { l: true }], [4, 460]]), ...cuNume([[0, 140, { l: true }], [1, 220, { l: true }], [2, 300, { l: true }], [3, 380, { l: true }], [4, 460]])] } },
  { c: 'B', q: { text: 'Ce notă stă în spațiul întâi?', var: ['fa', 'la', 'mi'], corect: 'fa', bine: 'Corect! Fa stă în spațiul întâi, chiar sub sol.', rau: 'Spațiul întâi este între liniile întâi și a doua. Acolo stă fa, o treaptă sub sol.' }, s: { obiecte: [PORT([[3, 340, { l: true }]], { spatii: [1] }), ...cuNume([[3, 340, { l: true, semn: '?' }]])] } },
  { c: 'B', poza: 'arata', t: 'Iată toată gama Do pe portativ: de la do unu, pe linia suplimentară, până la do doi, în spațiul al treilea. Notele alternează: linie, spațiu, linie, spațiu. Cu cât nota urcă pe portativ, cu atât sunetul e mai înalt.', s: { obiecte: [PORT(GAMA), ...cuNume(GAMA), { k: 'd1', w: 'do1', m: 18, c: GALBEN, x: 112, y: 325 }, { k: 'd2', w: 'do2', m: 18, c: GALBEN, x: 532, y: 325 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citești tu. Spune-mi numele celor trei note luminate, de la stânga la dreapta. Pornește de la cheie: ea îți arată unde stă sol.', s: { obiecte: [PORT([[2, 180, { l: true }], [4, 320, { l: true }], [6, 460, { l: true }]]), ...cuNume([[2, 180, { semn: '?' }], [4, 320, { semn: '?' }], [6, 460, { semn: '?' }]])] } },
  { c: 'C', poza: 'gandeste', t: 'Prima stă pe linia întâi, deci e mi. A doua stă pe linia a doua: sol. A treia e cu două trepte mai sus decât sol, deci e la.' },
  { c: 'B', poza: 'arata', t: 'Primele două sunt corecte! La a treia, ai numărat o singură treaptă. De la sol urcăm în spațiul al doilea, unde stă la, apoi pe linia a treia, unde stă si. Două trepte mai sus de sol este si.', s: { obiecte: [PORT([[2, 180], [4, 320], [5, 390], [6, 460, { l: true }]]), ...cuNume([[2, 180], [4, 320], [5, 390], [6, 460, { l: true }]])] } },
  { c: 'B', poza: 'arata', t: 'Observă un truc. Pe primele trei linii stau mi, sol, si: din două în două note. În primele trei spații stau fa, la, do: tot din două în două. Dacă știi una, le afli pe celelalte.', s: { obiecte: [PORT([[2, 160, { l: true }], [4, 230, { l: true }], [6, 300, { l: true }], [3, 400], [5, 460], [7, 520]]), ...cuNume([[2, 160, { l: true }], [4, 230, { l: true }], [6, 300, { l: true }], [3, 400], [5, 460], [7, 520]]), { k: 'tl', w: 'pe linii', m: 22, c: GALBEN, x: 242, y: 335 }, { k: 'ts', w: 'în spații', m: 22, c: ALB, x: 472, y: 335 }] } },
  { c: 'B', q: { text: 'Nota stă în spațiul al treilea. Ce notă este?', var: ['do de sus', 'la', 'si'], corect: 'do de sus', bine: 'Corect! În spații stau fa, la, do. În spațiul al treilea stă do de sus.', rau: 'În spațiul al doilea stă la, pe linia a treia stă si, iar în spațiul al treilea stă do de sus.' }, s: { obiecte: [PORT([[7, 340, { l: true }]], { spatii: [3] }), ...cuNume([[7, 340, { l: true, semn: '?' }]])] } },
  { c: 'B', poza: 'arata', t: 'Și codițele au o regulă. La notele de sub linia a treia, codița urcă, în dreapta capului. De la linia a treia în sus, codița coboară, în stânga capului. Așa, notele nu ies prea mult din portativ.', s: { obiecte: [PORT([[1, 130], [3, 210], [5, 290], [6, 400, { l: true }], [7, 480, { l: true }]], { liniiLumina: [3] }), ...cuNume([[1, 130], [3, 210], [5, 290], [6, 400, { l: true }], [7, 480, { l: true }]]), { k: 'cs', w: 'codița în sus', m: 20, c: ALB, x: 222, y: 335 }, { k: 'cj', w: 'codița în jos', m: 20, c: GALBEN, x: 452, y: 335 }] } },
  { c: 'B', q: { text: 'Nota do de sus are codița...', var: ['în jos, în stânga', 'în sus, în dreapta'], corect: 'în jos, în stânga', bine: 'Corect! Do de sus stă deasupra liniei a treia, așa că are codița în jos, în stânga capului.', rau: 'De la linia a treia în sus, codița coboară, în stânga capului. Do de sus stă deasupra ei.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: liniile nu se numără de sus. Linia de sus este linia a cincea, nu linia întâi. Dacă numeri de sus, toate notele ies greșit.', s: { obiecte: [PORT([], { liniiLumina: [5] }), ...numere(false), { k: 'l5', w: 'linia a cincea, nu întâi!', box: true, bg: GALBEN, m: 20, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: re și do de jos se încurcă ușor. Re stă sub linia întâi, lipit de ea, fără linie a lui. Do de jos are linia suplimentară trasă chiar prin mijlocul capului.', s: { obiecte: [PORT([[0, 220, { l: true }], [1, 400, { l: true }]]), ...cuNume([[0, 220, { l: true }], [1, 400, { l: true }]])] } },
  { c: 'B', q: { text: 'O notă stă sub portativ și are o linie mică prin mijlocul capului. Ce notă este?', var: ['do de jos', 're', 'mi'], corect: 'do de jos', bine: 'Bravo! Linia mică este linia suplimentară a lui do de jos.', rau: 'Re stă lipit sub linia întâi, fără linie a lui. Nota cu linia mică prin cap este do de jos.' }, s: { obiecte: [PORT([[0, 340, { l: true }]]), ...cuNume([[0, 340, { l: true, semn: '?' }]])] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: codița nu schimbă nota. Un sol cu codița în sus și un sol cu codița în jos sunt la fel de înalte. Pentru înălțime contează doar locul capului.', s: { obiecte: [PORT([[4, 220, { cod: 'sus' }], [4, 420, { cod: 'jos' }]], { liniiLumina: [2] }), ...cuNume([[4, 220], [4, 420]])] } },
  { c: 'B', q: { text: 'Două note sol: una are codița în sus, cealaltă în jos. Care e mai înaltă?', var: ['la fel de înalte', 'cea cu codița sus', 'cea cu codița jos'], corect: 'la fel de înalte', bine: 'Corect! Amândouă stau pe linia a doua, deci amândouă sunt sol.', rau: 'Codița nu schimbă sunetul. Capetele stau pe aceeași linie, deci notele sunt la fel de înalte.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Scriem pe portativ cântecul cucului: cu-cu! Cucul cântă cam așa: sol, mi. Sol stă pe linia a doua, iar mi pe linia întâi. Amândouă stau pe linii, iar mi este cu două trepte mai jos.', s: { obiecte: [PORT([[4, 180], [2, 260], [4, 380], [2, 460]]), ...cuNume([[4, 180], [2, 260], [4, 380], [2, 460]]), ...[180, 260, 380, 460].map((x, i) => ({ k: `cu${i}`, w: 'cu', m: 22, c: GALBEN, x: 12 + x, y: 330 })), { k: 'cuc', e: '🐦', m: 50, x: 590, y: 330 }] } },
  { c: 'B', poza: 'arata', t: 'Acum scrie {singur} în caiet, pe portativ: do, re, mi. Pentru do trasează întâi linia suplimentară. Re stă lipit sub linia întâi, iar mi stă pe linia întâi. Nu uita cheia sol la început!', s: { obiecte: [PORT([[0, 200], [1, 300], [2, 400]]), ...cuNume([[0, 200], [1, 300], [2, 400]]), { k: 'caiet', e: '✏️', m: 50, x: 590, y: 330 }] } },
  { c: 'B', q: { text: 'Vrei să scrii nota la. Unde o pui?', var: ['în spațiul al doilea', 'pe linia a doua', 'pe linia a treia'], corect: 'în spațiul al doilea', bine: 'Corect! La stă o treaptă deasupra lui sol, în spațiul al doilea.', rau: 'Pe linia a doua stă sol, pe linia a treia stă si. La stă între ele, în spațiul al doilea.' } },
  { c: 'B', poza: 'arata', t: 'Un cântec întreg ocupă mai multe rânduri de portativ, unul sub altul. Fiecare rând începe cu cheia sol. Le citim rând după rând, de la stânga la dreapta, ca într-o carte.', s: { obiecte: [{ k: 'port', img: partitura(), m: 600, h: 300, x: 312, y: 175 }, { k: 'pt', w: 'partitura: rând după rând', box: true, bg: GALBEN, m: 20, x: 312, y: 360 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se scriu notele pe portativ.', s: { obiecte: [], card: { titlu: '⭐ Portativul și cheia sol', randuri: ['Portativul: cinci linii și patru spații, numărate de jos în sus', 'Cheia sol pornește de pe linia a doua: acolo stă sol', 'Pe linii: mi, sol, si. În spații: fa, la, do', 'Do de jos stă pe o linie suplimentară, re stă sub linia întâi', 'Sub linia a treia, codița urcă. De la ea în sus, coboară'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Portativul are cinci linii și patru spații, numărate de jos în sus. Cheia sol arată că sol stă pe linia a doua.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Foaia pe care e scrisă muzica se numește...', null, 'partitură', ['portativ', 'strofă'], 'Pe partitură sunt unul sau mai multe rânduri de portativ.'),
    e('Cheia sol se mai numește...', null, 'cheia violinei', ['cheia pianului', 'gama Do'], 'Cheia sol se numește și cheia violinei.'),
    e('Ce notă stă pe linia întâi?', null, 'mi', ['do', 'fa']),
    // mediu
    e('Ce notă stă în spațiul al doilea?', null, 'la', ['sol', 'si'], 'În spații stau fa, la, do, de jos în sus.'),
    e('Linia mică pe care stă do de jos se numește...', null, 'linie suplimentară', ['bară de măsură', 'cheie'], 'O desenăm doar pentru notele care nu încap pe portativ.'),
    e('Nota re stă...', null, 'sub linia întâi', ['pe linia întâi', 'în spațiul întâi'], 'Re nu are linie a lui. Stă lipit sub linia întâi.'),
    // de gândire
    e('Nota si, de pe linia a treia, are codița...', null, 'în jos', ['în sus'], 'De la linia a treia în sus, codița coboară, în stânga capului.'),
    e('Două trepte mai sus de sol este...', null, 'si', ['la', 'do de sus'], 'De la sol urcăm la la, apoi la si.'),
  ];
}
