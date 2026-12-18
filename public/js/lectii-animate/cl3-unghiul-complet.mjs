// Matematică, clasa a III-a (varianta Completă): Unghiul, pe larg: segmentul și semidreapta, unghiul ca figură formată
// din două semidrepte cu aceeași origine (vârf, laturi), citirea cu trei litere (vârful la mijloc), unghiul drept,
// ascuțit și obtuz, verificarea cu echerul, desenarea unui unghi drept cu echerul, pas cu pas, capcanele (lungimea
// laturilor nu schimbă unghiul, poziția nu schimbă felul unghiului, litera din mijloc), unghiurile pătratului, ale
// dreptunghiului și ale triunghiului, unghiurile limbilor ceasului, ale literelor și ale ușii. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-unghiul-complet', baza: 'cl3-unghiul', titlu: 'Unghiul: drept, ascuțit sau obtuz', icon: '📐', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-unghiul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, s, c = '#fde68a', m = 22) => `<text x="${x.toFixed(1)}" y="${(y + 8).toFixed(1)}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const linie = (x1, y1, x2, y2, c, w = 6) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// un unghi de `g` grade, desenat într-un pătrat de 300 × 300, cu vârful în centru (150, 150);
// prima latură pleacă sub unghiul `rot` (0 = spre dreapta), a doua sub `rot + g`; L = lungimea laturilor;
// litere = [latura a doua, vârful, prima latură]; echer = echerul așezat în vârf, pe prima latură; doar1 = doar prima latură
const unghi = (g, { rot = 0, L = 120, culoare = '#fff8dc', litere = null, echer = false, doar1 = false, semn = true } = {}) => {
  const R = Math.PI / 180, d = (a) => [Math.cos(a * R), -Math.sin(a * R)];
  const pt = (a, r) => [150 + r * d(a)[0], 150 + r * d(a)[1]];
  const [b1, b2] = pt(rot, L), [a1, a2] = pt(rot + g, L);
  let s = '';
  if (echer) { const [e1, e2] = pt(rot, 95), [f1, f2] = pt(rot + 90, 95); s += `<path d="M150 150 L${e1.toFixed(1)} ${e2.toFixed(1)} L${f1.toFixed(1)} ${f2.toFixed(1)} Z" fill="#60a5fa" fill-opacity="0.35" stroke="#93c5fd" stroke-width="3"/>`; }
  s += linie(150, 150, b1, b2, culoare);
  if (!doar1) {
    s += linie(150, 150, a1, a2, culoare);
    if (semn && g === 90) { const [p1, p2] = pt(rot, 22), [q1, q2] = pt(rot + 90, 22); s += `<path d="M${p1.toFixed(1)} ${p2.toFixed(1)} L${(p1 + q1 - 150).toFixed(1)} ${(p2 + q2 - 150).toFixed(1)} L${q1.toFixed(1)} ${q2.toFixed(1)}" fill="none" stroke="#f472b6" stroke-width="4"/>`; }
    else if (semn) { const [p1, p2] = pt(rot, 30), [q1, q2] = pt(rot + g, 30); s += `<path d="M${p1.toFixed(1)} ${p2.toFixed(1)} A30 30 0 0 0 ${q1.toFixed(1)} ${q2.toFixed(1)}" fill="none" stroke="#f472b6" stroke-width="4"/>`; }
  }
  s += '<circle cx="150" cy="150" r="7" fill="#f472b6"/>';
  if (litere) {
    const [A, O, B] = litere, [o1, o2] = pt(rot + g / 2 + 180, 24), [lb1, lb2] = pt(rot, L + 18), [la1, la2] = pt(rot + g, L + 18);
    s += txt(o1, o2, O) + txt(lb1, lb2, B) + (doar1 ? '' : txt(la1, la2, A));
  }
  return svg(s, 300, 300);
};
const U = (k, g, x = 300, y = 230, m = 320, opt) => ({ k, img: unghi(g, opt), x, y, m, h: m });
// segmentul și semidreapta
const SEGMENT = svg(`${linie(20, 30, 220, 30, '#fff8dc')}<circle cx="20" cy="30" r="7" fill="#f472b6"/><circle cx="220" cy="30" r="7" fill="#f472b6"/>`, 240, 60);
const SEMIDREAPTA = svg(`${linie(20, 30, 215, 30, '#fff8dc')}<path d="M210 18 L234 30 L210 42 Z" fill="#fff8dc"/><circle cx="20" cy="30" r="7" fill="#f472b6"/>`, 240, 60);
// figurile: pătratul, dreptunghiul (cu pătrățele în colțuri) și triunghiul (cu arce în colțuri)
const colt = (x, y, sx, sy) => `<path d="M${x + sx * 16} ${y} V${y + sy * 16} H${x}" fill="none" stroke="#f472b6" stroke-width="3"/>`;
const drept = (w, h) => svg(`<rect x="10" y="10" width="${w}" height="${h}" fill="none" stroke="#fff8dc" stroke-width="5"/>${colt(10, 10, 1, 1)}${colt(10 + w, 10, -1, 1)}${colt(10, 10 + h, 1, -1)}${colt(10 + w, 10 + h, -1, -1)}`, w + 20, h + 20);
const TRIUNGHI = svg('<path d="M15 135 L165 135 L70 15 Z" fill="none" stroke="#fff8dc" stroke-width="5" stroke-linejoin="round"/><circle cx="15" cy="135" r="7" fill="#f472b6"/><circle cx="165" cy="135" r="7" fill="#f472b6"/><circle cx="70" cy="15" r="7" fill="#f472b6"/>', 180, 150);
// un ceas simplu, cu limbile la ora fixă `ora`
const ceas = (ora) => {
  const R = Math.PI / 180, P = (r, u) => [(120 + r * Math.sin(u)).toFixed(1), (120 - r * Math.cos(u)).toFixed(1)];
  let s = '<circle cx="120" cy="120" r="98" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
  for (let i = 1; i <= 12; i++) { const [x, y] = P(76, i * 30 * R); s += `<text x="${x}" y="${(+y + 7).toFixed(1)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  const [hx, hy] = P(42, (ora % 12) * 30 * R);
  s += `<line x1="120" y1="120" x2="120" y2="60" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="120" y1="120" x2="${hx}" y2="${hy}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="120" r="7" fill="#1e293b"/>`;
  return svg(s, 240, 240);
};
const C = (k, ora, x = 312, m = 250) => ({ k, img: ceas(ora), x, y: 170, m, h: m });
const et = (k, w, x, y, bg = '#bfdbfe') => ({ k, w, box: true, bg, m: 22, x, y });
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 20, x: 510, y: 70 + i * 62 }));
const LIT = ['A', 'O', 'B'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm totul despre unghi: cum se numesc părțile lui, cum îl citim, cum îl recunoaștem și cum desenăm un unghi drept cu echerul.' },
  { c: 'C', poza: 'gandeste', t: 'Colțul mesei, al ușii, al cărții... Toate sunt unghiuri?', s: { obiecte: [{ k: 'carte', e: '📕', m: 90, x: 180, y: 160 }, { k: 'usa', e: '🚪', m: 90, x: 444, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Da, iar ca să le înțelegem, ne trebuie două figuri cunoscute. Segmentul are două capete. Semidreapta are un singur capăt, numit origine, și merge la nesfârșit într-o singură parte. Pe tablă desenăm doar o bucată din ea.', s: { obiecte: [{ k: 'seg', img: SEGMENT, x: 250, y: 110, m: 320, h: 80 }, et('e1', 'segment', 500, 110), { k: 'sd', img: SEMIDREAPTA, x: 250, y: 250, m: 320, h: 80 }, et('e2', 'semidreaptă', 500, 250, '#fbcfe8')] } },
  { c: 'B', q: { text: 'Câte capete are o semidreaptă?', var: ['un singur capăt', 'două capete', 'niciun capăt'], corect: 'un singur capăt', bine: 'Bravo! Semidreapta are un singur capăt, originea. În cealaltă parte nu se oprește niciodată.', rau: 'Segmentul are două capete. Semidreapta are un singur capăt, originea, și merge la nesfârșit în cealaltă parte.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Unghiul este figura formată din două semidrepte care au aceeași origine. Originea comună este vârful unghiului. Cele două semidrepte sunt laturile unghiului.', s: { obiecte: [U('u', 50, 230, 240, 320, { litere: LIT, L: 110 }), et('e1', 'vârful: O', 500, 110, '#fbcfe8'), et('e2', 'laturile: OA și OB', 500, 190)] } },
  { c: 'B', poza: 'arata', t: 'Citim unghiul cu trei litere, iar vârful stă mereu la mijloc: unghiul A O B sau unghiul B O A. Când în vârf e un singur unghi, putem spune pe scurt și unghiul O.', s: { obiecte: [U('u', 50, 230, 240, 320, { litere: LIT, L: 110 }), et('e1', 'unghiul AOB', 500, 110, '#fde68a'), et('e2', 'sau unghiul BOA', 500, 190, '#fde68a')] } },
  { c: 'B', q: { text: 'Vârful este M, laturile sunt MP și MR. Cum citim unghiul?', rostit: 'Vârful este M, iar laturile sunt M P și M R. Cum citim unghiul?', var: ['P M R', 'M P R', 'P R M'], corect: 'P M R', bine: 'Corect! Litera vârfului, M, stă la mijloc: unghiul P M R.', rau: 'Vârful stă mereu la mijloc. Vârful este M, deci citim unghiul P M R.' }, s: { obiecte: [U('u', 70, 230, 240, 320, { litere: ['P', 'M', 'R'], L: 110 })] } },
  { c: 'B', poza: 'arata', t: 'Unghiul drept este ca un colț de caiet. O latură stă culcată, iar cealaltă stă dreaptă, ca podeaua și peretele. Pe desen îl marcăm cu un pătrățel. Echerul are și el un unghi drept.', s: { obiecte: [U('u', 90, 230, 240, 320), { k: 'echer', e: '📐', m: 100, x: 500, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Verificăm cu echerul așa: punem colțul drept al echerului în vârful unghiului și o margine pe o latură. Dacă a doua latură se suprapune pe cealaltă margine, unghiul este drept.', s: { obiecte: [U('u', 90, 230, 240, 320, { echer: true }), et('e1', 'se suprapune: drept', 490, 160, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Dacă a doua latură rămâne sub echer, unghiul e mai mic decât cel drept: este un unghi ascuțit. Dacă iese în afara echerului, unghiul e mai mare decât cel drept: este un unghi obtuz.', s: { obiecte: [U('u', 45, 140, 230, 260, { echer: true }), U('u3', 135, 440, 230, 260, { echer: true }), et('e1', 'ascuțit', 140, 330, '#bbf7d0'), et('e2', 'obtuz', 440, 330, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce fel de unghi este acesta?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'ascuțit', bine: 'Bravo! A doua latură rămâne sub echer: unghiul este mai mic decât cel drept, deci ascuțit.', rau: 'Uită-te la echer: a doua latură rămâne în interiorul lui. Unghiul este mai mic decât cel drept, deci ascuțit.' }, s: { obiecte: [U('u', 60, 260, 240, 320, { echer: true })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm împreună un unghi drept, cu echerul. Întâi marcăm un punct: el va fi vârful O. Apoi, cu rigla, trasăm din el prima latură, semidreapta OB.', s: { obiecte: [U('u', 90, 230, 240, 320, { doar1: true, litere: LIT }), ...pasi(['vârful O', 'latura OB'])] } },
  { c: 'B', poza: 'arata', t: 'Așezăm echerul cu colțul drept în O și cu o margine pe latura OB. De-a lungul celeilalte margini trasăm a doua latură, OA. La sfârșit desenăm pătrățelul.', s: { obiecte: [U('u', 90, 230, 240, 320, { echer: true, litere: LIT }), ...pasi(['vârful O', 'latura OB', 'echerul în O', 'latura OA', 'pătrățelul'])] } },
  { c: 'C', poza: 'gandeste', t: 'Acum desenez eu un unghi ascuțit. Pun echerul la fel, dar a doua latură o trag mai aproape de prima, sub echer.', s: { obiecte: [U('u', 40, 230, 240, 320, { echer: true, litere: LIT }), ...pasi(['vârful O', 'latura OB', 'echerul în O', 'latura OA sub echer'])] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Iar pentru un unghi obtuz, a doua latură trebuie să iasă în afara echerului, mai deschisă decât colțul lui.', s: { obiecte: [U('u', 130, 230, 240, 320, { echer: true, litere: LIT }), ...pasi(['vârful O', 'latura OB', 'echerul în O', 'latura OA în afară'])] } },
  { c: 'B', q: { text: 'Ana pune echerul pe unghiul ei. A doua latură iese în afara echerului. Ce fel de unghi este?', var: ['obtuz', 'ascuțit', 'drept'], corect: 'obtuz', bine: 'Corect! Latura iese în afară, deci unghiul este mai deschis decât cel drept: obtuz.', rau: 'Dacă latura ar fi sub echer, unghiul ar fi ascuțit. Iese în afară, deci unghiul este mai mare decât cel drept: obtuz.' }, s: { obiecte: [{ k: 'echer', e: '📐', m: 110, x: 312, y: 170 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: laturile lungi nu fac unghiul mai mare. Mărimea unghiului arată cât de deschise sunt laturile, nu cât de lungi sunt. Pe tablă, unghiul roșu are laturi lungi, dar este mai strâns decât cel albastru.', s: { obiecte: [U('u', 30, 170, 250, 320, { L: 135, culoare: '#fca5a5' }), U('u3', 80, 450, 250, 320, { L: 60, culoare: '#93c5fd' }), et('e1', 'laturi lungi', 210, 330, '#fecaca'), et('e2', 'laturi scurte', 470, 330)] } },
  { c: 'B', q: { text: 'Care unghi este mai mare?', var: ['cel albastru', 'cel roșu'], corect: 'cel albastru', bine: 'Bravo! Laturile albastre sunt scurte, dar sunt mai depărtate. Unghiul albastru este mai deschis, deci mai mare.', rau: 'Nu te lua după lungimea laturilor. Unghiul albastru este mai deschis, deci el este mai mare.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un unghi întors rămâne același. Și acesta este un unghi drept, chiar dacă stă înclinat. Rotim echerul odată cu el și vedem că se potrivește.', s: { obiecte: [U('u', 90, 250, 210, 320, { rot: 30, echer: true }), et('e1', 'tot drept!', 510, 160, '#fbcfe8')] } },
  { c: 'B', q: { text: 'Ce fel de unghi este acesta?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'ascuțit', bine: 'Corect! Stă cu vârful în sus, dar laturile sunt strânse. Este mai mic decât cel drept, deci ascuțit.', rau: 'Poziția nu contează. Laturile sunt mai strânse decât la colțul caietului, deci unghiul este ascuțit.' }, s: { obiecte: [U('u', 50, 312, 150, 300, { rot: 245 })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: citirea. Unghiul A O B are vârful în O. Dacă scriem O A B, vârful ar fi în A, adică alt unghi! Litera din mijloc este întotdeauna vârful.', s: { obiecte: [U('u', 60, 230, 240, 320, { litere: LIT, L: 110 }), et('e1', 'AOB: vârful O', 500, 110, '#bbf7d0'), et('e2', 'OAB: vârful A', 500, 190, '#fecaca')] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Unghiurile apar și în figurile geometrice. Pătratul și dreptunghiul au câte patru unghiuri, toate drepte. Triunghiul are trei unghiuri, câte unul în fiecare colț.', s: { obiecte: [{ k: 'f1', img: drept(120, 120), x: 110, y: 160, m: 140, h: 140 }, { k: 'f2', img: drept(170, 100), x: 310, y: 160, m: 190, h: 120 }, { k: 'f3', img: TRIUNGHI, x: 520, y: 160, m: 180, h: 150 }, et('e1', 'pătrat', 110, 290), et('e2', 'dreptunghi', 310, 290), et('e3', 'triunghi', 520, 290)] } },
  { c: 'B', q: { text: 'Câte unghiuri drepte are un dreptunghi?', var: [4, 2, 3], corect: 4, bine: 'Bravo! Dreptunghiul are patru colțuri, și toate sunt unghiuri drepte.', rau: 'Numără colțurile dreptunghiului: sunt patru, și fiecare este un unghi drept.' }, s: { obiecte: [{ k: 'f2', img: drept(170, 100), x: 312, y: 170, m: 300, h: 190 }] } },
  { c: 'B', poza: 'arata', t: 'Limbile ceasului formează și ele unghiuri. La ora trei fix și la ora nouă fix, între limbi este un unghi drept. La ora unu sau la ora două, unghiul este ascuțit.', s: { obiecte: [C('c1', 3, 160, 220), C('c2', 9, 464, 220)] } },
  { c: 'B', q: { text: 'La ora 5 fix, ce fel de unghi formează limbile ceasului?', rostit: 'La ora cinci fix, ce fel de unghi formează limbile ceasului?', var: ['obtuz', 'ascuțit', 'drept'], corect: 'obtuz', bine: 'Corect! Limba mică e departe de doisprezece, mai departe decât la ora trei. Unghiul e mai mare decât cel drept: obtuz.', rau: 'La ora trei unghiul e drept. La ora cinci, limba mică e și mai departe, deci unghiul e mai deschis: obtuz.' }, s: { obiecte: [C('c1', 5)] } },
  { c: 'B', poza: 'arata', t: 'Uită-te și la litere! Litera L are un unghi drept. Litera V are un unghi ascuțit. Litera T are două unghiuri drepte, unul de fiecare parte.', s: { obiecte: [{ k: 'l1', w: 'L', m: 130, x: 160, y: 170 }, { k: 'l2', w: 'V', m: 130, x: 312, y: 170 }, { k: 'l3', w: 'T', m: 130, x: 464, y: 170 }] } },
  { c: 'B', q: { text: 'Ce fel de unghi formează litera V?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'ascuțit', bine: 'Bravo! Brațele literei V sunt apropiate, mai strânse decât colțul caietului: un unghi ascuțit.', rau: 'Brațele literei V sunt strânse, mai apropiate decât la colțul caietului. Unghiul este ascuțit.' }, s: { obiecte: [{ k: 'l2', w: 'V', m: 160, x: 312, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și când deschid ușa! Puțin deschisă face un unghi ascuțit. Deschisă ca un colț de cutie face un unghi drept. Larg deschisă face un unghi obtuz.', s: { obiecte: [{ k: 'usa', e: '🚪', m: 100, x: 312, y: 150 }] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ușa ne arată că un unghi se poate deschide tot mai mult: din ascuțit devine drept, apoi obtuz. Acum știi să le recunoști peste tot.', s: { obiecte: [U('u1', 40, 110, 230, 220), U('u2', 90, 312, 230, 220), U('u3', 140, 514, 230, 220), et('e1', 'ascuțit', 140, 300, '#bbf7d0'), et('e2', 'drept', 330, 300, '#fbcfe8'), et('e3', 'obtuz', 514, 300, '#fde68a')] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat despre unghi.', s: { obiecte: [], card: { titlu: '⭐ Unghiul', randuri: ['Unghiul este format din două semidrepte cu aceeași origine.', 'Originea este vârful, semidreptele sunt laturile. Citim A O B, cu vârful la mijloc.', 'Unghiul drept îl verificăm și îl desenăm cu echerul.', 'Ascuțit: mai mic decât dreptul. Obtuz: mai mare decât dreptul.', 'Mărimea unghiului nu depinde de lungimea laturilor sau de poziție.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară cu unghiul drept, ca un colț de caiet: mai strâns înseamnă ascuțit, mai deschis înseamnă obtuz.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Originea comună a laturilor unghiului se numește…', 'Cum se numește originea comună a laturilor unghiului?', 'vârful', ['latura', 'mijlocul'], 'Laturile pleacă din vârf.'),
    b('Câte laturi are un unghi?', null, 2, [1, 3], 'Unghiul este format din două semidrepte.'),
    b('Un unghi mai mare decât unghiul drept se numește…', 'Cum se numește un unghi mai mare decât unghiul drept?', 'obtuz', ['ascuțit', 'drept']),
    // mediu
    e('În unghiul DEF, vârful este…', 'În unghiul D E F, care literă este vârful?', 'E', ['D', 'F'], 'Vârful se scrie la mijloc.'),
    e('La ora 9 fix, limbile ceasului formează un unghi…', 'La ora nouă fix, ce fel de unghi formează limbile ceasului?', 'drept', ['ascuțit', 'obtuz'], 'Gândește-te la ora trei: limbile sunt ca colțul unui caiet.'),
    e('Câte unghiuri are un triunghi?', null, 3, [2, 4], 'Numără colțurile triunghiului.'),
    // de gândire
    e('Prelungim laturile unui unghi ascuțit. Unghiul devine…', 'Prelungim laturile unui unghi ascuțit. Ce fel de unghi devine?', 'tot ascuțit', ['obtuz', 'drept'], 'Mărimea unghiului nu depinde de lungimea laturilor.'),
    e('La ce oră fixă limbile ceasului formează un unghi ascuțit?', null, 'ora 1', ['ora 3', 'ora 5'], 'La ora trei unghiul e drept. Caută ora la care limbile sunt mai apropiate.'),
  ];
}
