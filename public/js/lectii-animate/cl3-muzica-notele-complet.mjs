// Muzică și mișcare, clasa a III-a (varianta Completă): Notele muzicale – sunetul muzical și zgomotul; cele șapte nume
// (do, re, mi, fa, sol, la, si), ordinea lor ca zilele săptămânii, do de sus; gama Do (opt trepte, de la do1 la do2);
// pasul (nota vecină) și saltul (sărim peste note), numărarea pașilor; de unde vin numele (Guido din Arezzo, ut → do, si);
// capcane: sol și si, opt trepte dar șapte nume, înalt nu înseamnă tare; aplicăm: notele pe pian (do lângă cele două
// clape negre, fa lângă cele trei) și pe metalofon (plăcuța mai scurtă sună mai sus). Pianul și metalofonul sunt desenate (SVG).
// Profesor: Noti.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-notele-complet', baza: 'cl3-muzica-notele', titlu: 'Notele muzicale: cântecul notelor', icon: '🎼', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-notele'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const NOTE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
const CULORI = ['#fecaca', '#fed7aa', '#fef08a', '#bbf7d0', '#bae6fd', '#c7d2fe', '#e9d5ff', '#fecaca'];
const GALBEN = '#fde68a';
// Scara notelor: fiecare notă e o treaptă, de jos (stânga) în sus (dreapta). n = câte trepte arătăm; lumina = treptele care clipesc;
// etichete = { treapta: 'text mic sub' }.
const scara = (n = 8, lumina = [], etichete = {}) => NOTE.slice(0, n).map((w, i) => ({ k: `s${i}`, w, box: true, bg: CULORI[i], m: 26, x: 60 + i * 72, y: 340 - i * 40, ...(lumina.includes(i) ? { lumina: true } : {}), ...(etichete[i] ? { l: etichete[i] } : {}) }));
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

// ---------- pianul desenat ----------
// Imaginea are 480 × 200; pe tablă stă cu colțul din stânga sus în (72, 45). Opt clape albe (do ... do de sus), fiecare lată de 58.
// Clapele negre stau între do-re, re-mi (grupa de două) și între fa-sol, sol-la, la-si (grupa de trei). Între mi-fa și si-do nu e clapă neagră.
const NEGRE = [0, 1, 3, 4, 5];
function pian(lumina = []) {
  let c = '';
  for (let i = 0; i < 8; i++) c += `<rect x="${8 + i * 58}" y="10" width="56" height="180" rx="5" fill="${lumina.includes(i) ? GALBEN : '#ffffff'}" stroke="#334155" stroke-width="2"/>`;
  for (const i of NEGRE) c += `<rect x="${8 + (i + 1) * 58 - 17}" y="10" width="32" height="108" rx="3" fill="#1e293b"/>`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 200">${c}</svg>`)}`;
}
const PIAN = (lumina) => ({ k: 'pian', img: pian(lumina), m: 480, h: 200, x: 312, y: 145 });
// Numele clapelor, sub pian (centrul clapei i este la x = 108 + 58·i pe tablă).
const etPian = (arata = [0, 1, 2, 3, 4, 5, 6, 7], lumina = []) => arata.map((i) => ({ k: `ep${i}`, w: NOTE[i], box: true, m: 18, x: 108 + 58 * i, y: 272, ...(lumina.includes(i) ? { bg: GALBEN } : {}) }));

// ---------- metalofonul desenat ----------
// Opt plăcuțe: cea mai lungă (do de jos) în stânga, cea mai scurtă (do de sus) în dreapta. Aceleași coloane ca la pian.
function metalofon(lumina = []) {
  let c = '<rect x="4" y="40" width="472" height="8" rx="4" fill="#92400e"/><rect x="4" y="152" width="472" height="8" rx="4" fill="#92400e"/>';
  for (let i = 0; i < 8; i++) {
    const h = 180 - i * 12;
    c += `<rect x="${14 + i * 58}" y="${100 - h / 2}" width="44" height="${h}" rx="6" fill="${CULORI[i]}" stroke="${lumina.includes(i) ? GALBEN : '#475569'}" stroke-width="${lumina.includes(i) ? 6 : 2}"/>`;
  }
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 200">${c}</svg>`)}`;
}
const METAL = (lumina) => ({ k: 'metal', img: metalofon(lumina), m: 480, h: 200, x: 312, y: 145 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi stăm mai mult de vorbă cu notele muzicale: cum le cheamă, cum urcă și coboară și unde le găsim pe instrumente.', s: { obiecte: [{ k: 'note', e: '🎶', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Do, re, mi... Le-am mai auzit. Dar ce sunt, de fapt, notele?' },
  { c: 'B', poza: 'arata', t: 'Ascultă în jur. Foșnetul frunzelor sau scârțâitul unei uși sunt zgomote: nu le poți cânta exact. Sunetul viorii sau al vocii care cântă are o înălțime clară. Acestea sunt sunete muzicale.', s: { obiecte: rand([['z1', '🍃', 'zgomot'], ['z2', '🚪', 'zgomot'], ['m1', '🎻', 'sunet muzical'], ['m2', '🎤', 'sunet muzical']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Care dintre acestea este un sunet muzical?', var: ['nota unui flaut', 'o ușă trântită', 'foșnetul hârtiei'], corect: 'nota unui flaut', bine: 'Corect! Nota cântată la flaut are o înălțime clară, pe care o poți cânta și tu.', rau: 'Ușa trântită și hârtia fac zgomote. Nota cântată la flaut are o înălțime clară, deci este un sunet muzical.' } },
  { c: 'B', poza: 'arata', t: 'Sunetele muzicale se așază pe o scară, de la cele joase la cele înalte. Ca să le putem chema pe fiecare, muzicienii le-au dat nume. Aceste nume sunt notele muzicale.', s: { obiecte: scara(8).map((o) => ({ ...o, w: '?' })) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Notele au șapte nume: do, re, mi, fa, sol, la, si. Le spunem mereu în aceeași ordine, așa cum spunem zilele săptămânii.', s: { obiecte: [...randCuv(NOTE.slice(0, 7).map((w, i) => [`s${i}`, w]), 170, { m: 30 }).map((o, i) => ({ ...o, bg: CULORI[i] })), { k: 'zile', e: '📅', m: 70, x: 312, y: 300, l: 'șapte zile, șapte note' }] } },
  { c: 'B', poza: 'arata', t: 'Ca la zilele săptămânii, după ultima vine iar prima. După duminică vine iar luni, iar după si vine iar do. Doar că acest do sună mai sus: este do de sus.', s: { obiecte: scara(8, [7]) } },
  { c: 'B', q: { text: 'Urcăm: sol, la, si. Ce notă urmează?', var: ['do de sus', 'do de jos', 're'], corect: 'do de sus', bine: 'Corect! După si urcăm la do de sus, o notă cu același nume, dar mai înaltă.', rau: 'După si nu ne întoarcem jos. Urcăm încă o treaptă și ajungem la do de sus.' } },
  { c: 'B', poza: 'arata', t: 'Cele opt trepte, de la do până la do de sus, formează gama Do. O gamă este o scară de sunete cântate în ordine. Gama poate urca, de la do la do de sus, sau poate coborî, înapoi.', s: { obiecte: [...scara(8), cart('gama', 'gama Do: 8 trepte', 170, 80, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Ca să nu încurcăm cele două note do, muzicienii pun o cifră lângă nume. Do de jos se citește do unu. Do de sus se citește do doi. Uite cum se scriu pe tablă.', s: { obiecte: scara(8, [0, 7], { 0: 'do1', 7: 'do2' }) } },
  { c: 'B', poza: 'arata', t: 'Numele notelor au o poveste. Acum aproape o mie de ani, călugărul Guido din Arezzo le-a luat din începutul versurilor unui imn vechi: ut, re, mi, fa, sol, la. Mai târziu, ut a devenit do, care se cântă mai ușor, iar si a fost adăugat la urmă.', s: { obiecte: [{ k: 'carte', e: '📜', m: 100, x: 312, y: 110 }, cart('ut', 'ut ➜ do', 200, 250, '#fecaca', 28), cart('si', '+ si', 430, 250, '#e9d5ff', 28)] } },
  { c: 'B', q: { text: 'Cum se numea la început nota do?', var: ['ut', 'la', 'si'], corect: 'ut', bine: 'Corect! Ut a fost înlocuit cu do, pentru că do se cântă mai ușor.', rau: 'La început, do se numea ut. Mai târziu a primit numele do, mai ușor de cântat.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cânți tu. Urcă pe scară cu vocea și cu mâna: la do, mâna stă jos, apoi o ridici puțin la fiecare treaptă. Pe urmă cobori la fel, până la do de jos.', s: { obiecte: [...scara(8), { k: 'mana', e: '✋', m: 70, x: 540, y: 320 }] } },
  { c: 'C', poza: 'bucuros', t: 'Do, re, mi, fa, sol, la, si, do! Și acum cobor: do, si, la, sol, fa, mi, do.' },
  { c: 'B', poza: 'arata', t: 'Ai urcat foarte frumos! La coborâre însă ai sărit o notă: după mi vine re, abia apoi do. Coborând, trecem prin toate cele opt trepte, fără să sărim vreuna.', s: { obiecte: scara(8, [1], { 1: 'nu-l sări!' }) } },
  { c: 'B', q: { text: 'Coborâm de la do de sus. Care este a treia notă pe care o cântăm?', var: ['la', 'si', 'sol'], corect: 'la', bine: 'Bravo! Do de sus, si, la: a treia notă este la.', rau: 'Coborâm așa: întâi do de sus, apoi si, apoi la. A treia notă este la.' } },
  { c: 'B', poza: 'arata', t: 'Când mergem la nota vecină, facem un pas: urcăm sau coborâm o singură treaptă. Când sărim peste una sau mai multe note, facem un salt. De la do la re facem un pas. De la do la mi facem un salt, pentru că sărim peste re.', s: { obiecte: [cart('pas', 'do ➜ re: un pas', 312, 120, '#bbf7d0', 28), cart('salt', 'do ➜ mi: un salt', 312, 230, '#fed7aa', 28), { k: 'peste', w: 'sărim peste re', m: 20, c: GALBEN, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de la do la sol este tot un salt, doar că mai mare?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ca să aflăm cât de mare este, numărăm pașii: de la do la re, apoi la mi, la fa și la sol. Sunt patru pași. Numărăm pașii, nu notele.', s: { obiecte: scara(8, [0, 4], { 1: '1', 2: '2', 3: '3', 4: '4' }) } },
  { c: 'B', q: { text: 'Câți pași urcăm de la do la fa?', var: ['trei', 'patru', 'doi'], corect: 'trei', bine: 'Corect! La re, la mi, la fa: trei pași.', rau: 'Nota de pornire nu se numără. De la do mergem la re, la mi și la fa: trei pași.' }, s: { obiecte: scara(8, [0, 3]) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: sol și si încep amândouă cu litera S. Sol este a cincea notă, la mijlocul scării. Si este a șaptea, chiar înaintea lui do de sus.', s: { obiecte: scara(8, [4, 6], { 4: 'a cincea', 6: 'a șaptea' }) } },
  { c: 'B', q: { text: 'Care notă stă chiar înaintea lui do de sus?', var: ['si', 'sol', 'la'], corect: 'si', bine: 'Corect! Si este ultima treaptă înainte de do de sus.', rau: 'Urcăm: sol, la, si, do. Chiar înaintea lui do de sus stă si, nu sol.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: gama Do are opt trepte, dar notele au doar șapte nume. Do de sus nu este o notă cu nume nou. Este tot do, cântat mai sus.', s: { obiecte: [...scara(8, [0, 7]), cart('t8', '8 trepte', 150, 80, GALBEN), cart('n7', '7 nume', 150, 145, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: înalt nu înseamnă tare. Do de sus nu se cântă mai tare decât do de jos, ci mai subțire, mai sus. Orice notă o poți cânta și tare, și încet.', s: { obiecte: [cart('i1', 'înalt ≠ tare', 312, 130, GALBEN, 32), cart('i2', 'jos ≠ încet', 312, 240, '#bfdbfe', 32)] } },
  { c: 'B', q: { text: 'Cânți do de sus. Față de do de jos, el este...', var: ['mai înalt', 'mai tare', 'mai lung'], corect: 'mai înalt', bine: 'Bravo! Do de sus este mai înalt. Cât de tare îl cânți, hotărăști tu.', rau: 'Do de sus este mai înalt, adică mai subțire. Nu e neapărat mai tare sau mai lung.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Notele le găsim și pe instrumente. Pe pian, clapele negre stau în grupe: câte două și câte trei. Do este clapa albă din stânga celor două clape negre.', s: { obiecte: [PIAN([0]), ...etPian([0], [0])] } },
  { c: 'B', poza: 'arata', t: 'Spre dreapta, clapele albe urcă: do, re, mi, fa, sol, la, si, apoi iar do. Fa este clapa albă din stânga celor trei clape negre. Între mi și fa nu există clapă neagră.', s: { obiecte: [PIAN([0, 3]), ...etPian(undefined, [0, 3])] } },
  { c: 'B', q: { text: 'Pe pian, ce clapă albă stă în stânga celor trei clape negre?', var: ['fa', 'do', 'si'], corect: 'fa', bine: 'Corect! Fa stă chiar în stânga grupei de trei clape negre.', rau: 'În stânga celor două clape negre stă do. În stânga celor trei stă fa.' }, s: { obiecte: [PIAN([3]), ...etPian([3]).map((o) => ({ ...o, w: '?', bg: GALBEN }))] } },
  { c: 'B', poza: 'arata', t: 'La metalofon, fiecare plăcuță cântă o notă. Plăcuța cea mai lungă cântă do de jos, iar cea mai scurtă cântă do de sus. Cu cât plăcuța e mai scurtă, cu atât sunetul e mai înalt.', s: { obiecte: [METAL([0, 7]), ...etPian(undefined, [0, 7])] } },
  { c: 'B', q: { text: 'Pe metalofon, ce plăcuță cântă sunetul cel mai înalt?', var: ['cea mai scurtă', 'cea mai lungă', 'cea din mijloc'], corect: 'cea mai scurtă', bine: 'Bravo! Plăcuța scurtă vibrează mai repede și sună mai înalt.', rau: 'Plăcuțele lungi sună jos, cele scurte sună înalt. Cea mai scurtă cântă do de sus.' } },
  { c: 'B', poza: 'bucuros', t: 'Acum cântă cu vocea sau la metalofon: do, mi, sol, do de sus, apoi înapoi: sol, mi, do. Sunt numai salturi, iar sunetele se potrivesc frumos între ele. Le vei întâlni în multe cântece.', s: { obiecte: [METAL([0, 2, 4, 7]), ...etPian([0, 2, 4, 7], [0, 2, 4, 7])] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre notele muzicale.', s: { obiecte: [], card: { titlu: '⭐ Notele muzicale', randuri: ['Șapte nume: do, re, mi, fa, sol, la, si', 'După si vine iar do, mai sus: do de sus', 'Gama Do are opt trepte, de la do unu la do doi', 'Pas: nota vecină. Salt: sărim peste note', 'Pe pian, do stă în stânga celor două clape negre'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Notele urcă așa: do, re, mi, fa, sol, la, si, apoi do de sus. Coborând, le spunem invers.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Foșnetul frunzelor este...', null, 'un zgomot', ['un sunet muzical', 'o notă'], 'Zgomotul nu are o înălțime clară, pe care s-o putem cânta.'),
    e('Urcăm: re, mi. Ce notă urmează?', null, 'fa', ['sol', 'do']),
    e('Cum se citește do1?', 'Cum se citește do scris cu cifra unu lângă el?', 'do unu', ['do de sus', 'do zece'], 'Do de jos se citește do unu, iar do de sus, do doi.'),
    // mediu
    e('De la mi la fa facem...', null, 'un pas', ['un salt', 'doi pași'], 'Mi și fa sunt vecine pe scară. Mergem o singură treaptă.'),
    e('Câți pași coborâm de la sol la do?', null, 'patru', ['cinci', 'trei'], 'Nota de pornire nu se numără: fa, mi, re, do.'),
    e('Cânt do, mi, sol. Între note fac...', null, 'salturi', ['pași', 'pauze'], 'De la do la mi sărim peste re, iar de la mi la sol sărim peste fa.'),
    // de gândire
    e('Pe metalofon, plăcuța cea mai lungă cântă...', null, 'do de jos', ['do de sus', 'si'], 'Plăcuța lungă sună jos, plăcuța scurtă sună înalt.'),
    e('Pe pian, ce clapă albă stă în stânga celor trei clape negre?', null, 'fa', ['do', 'mi'], 'Do stă lângă cele două clape negre, iar fa lângă cele trei.'),
  ];
}
