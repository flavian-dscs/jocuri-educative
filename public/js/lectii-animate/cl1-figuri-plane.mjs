// Matematică și explorarea mediului, clasa I: Figurile plane (pătrat, dreptunghi, triunghi, cerc): laturi, colțuri, desenarea lor. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-figuri-plane', titlu: 'Figurile plane: laturi și colțuri', icon: '🔺', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-figuri-plane'] };
export const CAPITOLE = ['Pornim', 'Laturi și colțuri', 'Le desenăm', 'Căsuța', 'Regula'];

// figurile desenate (SVG), ca pe tablă
const svg = (corp, w = 100, h = 100) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const PATRAT = (fill = '#3b82f6') => svg(`<rect x="8" y="8" width="84" height="84" fill="${fill}" stroke="#fff" stroke-width="5"/>`);
const TRIUNGHI = (fill = '#f59e0b') => svg(`<polygon points="50,6 95,92 5,92" fill="${fill}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`);
const DREPTUNGHI = svg('<rect x="6" y="20" width="148" height="70" fill="#22c55e" stroke="#fff" stroke-width="5"/>', 160, 110);
const CERC = (fill = '#ef4444') => svg(`<circle cx="50" cy="50" r="44" fill="${fill}" stroke="#fff" stroke-width="5"/>`);
const USA = svg('<rect x="5" y="5" width="50" height="90" rx="3" fill="#92400e" stroke="#fff" stroke-width="4"/><circle cx="44" cy="52" r="4" fill="#fde68a"/>', 60, 100);

const fig = (k, img, x, y, m, alt = {}) => ({ k, img, x, y, m, ...alt });
const eticheta = (k, w, x, y, alt = {}) => ({ k, w, m: 30, c: '#fde68a', x, y, ...alt });
const card = (k, w, y = 140, x = 470) => ({ k, w, box: true, m: 26, x, y });
// colțurile: puncte portocalii, la vârfurile figurii
const colturi = (lista) => lista.map(([x, y], i) => ({ k: `c${i}`, e: '🟠', m: 24, x, y, lumina: true }));
const TRI = fig('tri', TRIUNGHI(), 200, 170, 180);
const COLT_TRI = [[200, 91], [281, 246], [119, 246]];
const PAT = fig('pat', PATRAT(), 200, 170, 180);
const DR = fig('dr', DREPTUNGHI, 200, 175, 230);
// punctele pentru desen (pătratul cu centrul în 312, 175)
const punct = (k, x, y) => ({ k, w: '•', m: 70, c: '#fde68a', x, y });
const PUNCTE_PAT = [[236, 99], [388, 99], [388, 251], [236, 251]];
const PUNCTE_TRI = [[312, 95], [392, 250], [232, 250]];
// căsuța: perete (pătrat), acoperiș (triunghi), ușă (dreptunghi), fereastră (pătrat), soare (cerc)
const CASUTA = [
  fig('zid', PATRAT('#fbbf24'), 312, 255, 170), fig('acop', TRIUNGHI('#dc2626'), 312, 120, 190),
  fig('usa', USA, 345, 282, 54, { h: 90 }), fig('fer', PATRAT('#bae6fd'), 272, 232, 56), fig('soare', CERC('#facc15'), 530, 75, 80),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi ne uităm atent la figurile plane: le numărăm laturile și colțurile și învățăm să le desenăm.' },
  { c: 'C', poza: 'gandeste', t: 'Le știu pe nume: cercul, pătratul, triunghiul și dreptunghiul. Ce mai e de aflat?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Multe! Liniile drepte care închid o figură se numesc laturi. Triunghiul are trei laturi.', s: { obiecte: [TRI, eticheta('l1', '1', 128, 156), eticheta('l2', '2', 272, 156), eticheta('l3', '3', 200, 272), card('cd', 'Triunghi: 3 laturi')] } },
  { c: 'B', poza: 'arata', t: 'Acolo unde se întâlnesc două laturi, avem un colț. Triunghiul are trei colțuri.', s: { obiecte: [TRI, ...colturi(COLT_TRI), card('cd', 'Triunghi: 3 colțuri')] } },
  { c: 'B', q: { text: 'Câte laturi are pătratul?', var: [4, 3, 5], corect: 4, bine: 'Bravo! Pătratul are patru laturi și patru colțuri.', rau: 'Numărăm liniile drepte ale pătratului: unu, doi, trei, patru.' }, s: { obiecte: [PAT] } },
  { c: 'B', poza: 'arata', t: 'La pătrat, toate cele patru laturi sunt la fel de lungi. Dacă le măsurăm cu rigla, vedem că sunt egale.', s: { obiecte: [PAT, { k: 'rigla', e: '📏', m: 80, x: 200, y: 310 }, card('cd', 'Pătrat: 4 laturi egale')] } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are și el patru laturi și patru colțuri. Dar două laturi sunt lungi, iar două sunt mai scurte.', s: { obiecte: [DR, eticheta('sus', 'lungă', 200, 102, { m: 24 }), eticheta('jos', 'lungă', 200, 250, { m: 24 }), eticheta('st', 'scurtă', 50, 175, { m: 24 }), eticheta('dr2', 'scurtă', 352, 175, { m: 24 }), card('cd', 'Dreptunghi: 2 laturi lungi, 2 scurte', 330, 312)] } },
  { c: 'B', q: { text: 'Ce figură are 4 laturi egale?', rostit: 'Ce figură are patru laturi la fel de lungi?', var: ['pătratul', 'dreptunghiul', 'triunghiul'], corect: 'pătratul', bine: 'Corect! Pătratul are toate laturile la fel de lungi.', rau: 'Dreptunghiul are două laturi lungi și două scurte. Pătratul are toate cele patru laturi egale.' }, s: { obiecte: [fig('pat', PATRAT(), 110, 170, 140), fig('dr', DREPTUNGHI, 312, 170, 180), fig('tri', TRIUNGHI(), 514, 170, 140)] } },
  { c: 'B', q: { text: 'Câte colțuri are cercul?', var: [0, 1, 4], corect: 0, bine: 'Bravo! Cercul nu are nici laturi, nici colțuri. Marginea lui e o linie curbă.', rau: 'Cercul este rotund: marginea lui e o linie curbă, fără niciun colț.' }, s: { obiecte: [fig('cerc', CERC(), 312, 170, 180)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm! Pentru un pătrat, punem patru puncte la aceeași distanță, ca pe pătrățelele caietului.', s: { obiecte: PUNCTE_PAT.map(([x, y], i) => punct(`p${i}`, x, y)) } },
  { c: 'B', poza: 'arata', t: 'Apoi unim punctele cu rigla, unul după altul, până ne întoarcem la primul. Gata pătratul!', s: { obiecte: [fig('patd', PATRAT('#60a5fa'), 312, 175, 180), ...PUNCTE_PAT.map(([x, y], i) => punct(`q${i}`, x, y)), { k: 'rigla', e: '📏', m: 70, x: 500, y: 300 }] } },
  { c: 'B', q: { text: 'Câte puncte unim pentru un triunghi?', var: [3, 4, 2], corect: 3, bine: 'Da! Trei puncte, unite cu trei linii drepte, fac un triunghi.', rau: 'Triunghiul are trei colțuri, deci punem trei puncte și le unim cu trei linii drepte.' }, s: { obiecte: PUNCTE_TRI.map(([x, y], i) => punct(`t${i}`, x, y)) } },
  { cap: 3, c: 'C', poza: 'bucuros', t: 'Eu am desenat o căsuță din figuri! Și un soare deasupra.', s: { obiecte: CASUTA } },
  { c: 'B', q: { text: 'Ce figură este acoperișul?', var: ['triunghi', 'pătrat', 'cerc'], corect: 'triunghi', bine: 'Corect! Acoperișul are trei laturi și trei colțuri: este un triunghi.', rau: 'Acoperișul are trei colțuri: este un triunghi.' }, s: { obiecte: CASUTA.map((o) => (o.k === 'acop' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Câte pătrate sunt în desen?', var: [2, 1, 3], corect: 2, bine: 'Super! Peretele și fereastra sunt pătrate. Ușa e un dreptunghi, iar soarele e un cerc.', rau: 'Peretele este un pătrat, și fereastra la fel. Ușa e mai înaltă decât e de lată: e un dreptunghi. Deci sunt două pătrate.' }, s: { obiecte: CASUTA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte figurile plane.', s: { obiecte: [], card: { titlu: '⭐ Figurile plane', randuri: ['Triunghiul: 3 laturi și 3 colțuri.', 'Pătratul: 4 laturi egale. Dreptunghiul: două laturi lungi și două scurte.', 'Cercul: fără laturi și fără colțuri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Triunghiul: 3 laturi, 3 colțuri. Pătratul: 4 laturi egale. Dreptunghiul: 2 lungi și 2 scurte. Cercul: fără colțuri.' });
  return [
    e('Câte laturi are triunghiul?', null, 3, [4, 2]),
    e('Câte colțuri are dreptunghiul?', null, 4, [2, 3]),
    e('Ce figură nu are colțuri?', null, 'cercul', ['pătratul', 'triunghiul']),
    e('Ce figură are două laturi lungi și două scurte?', null, 'dreptunghiul', ['pătratul', 'triunghiul']),
    e('Câte puncte unim ca să desenăm un pătrat?', null, 4, [3, 5]),
    e('🍕 Ce formă are felia de pizza?', 'Ce formă are felia de pizza?', 'triunghi', ['cerc', 'pătrat']),
  ];
}
