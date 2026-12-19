// Matematică, clasa a IV-a: Fracții subunitare, echiunitare și supraunitare: numărătorul și numitorul, compararea numărătorului
// cu numitorul, fracția supraunitară desenată pe mai mulți întregi la fel (numitorul se citește dintr-un singur întreg),
// citirea și scrierea fracțiilor, reprezentarea prin desene, hașuri și decupaje. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-fractii-unitare', titlu: 'Fracții subunitare, echiunitare și supraunitare', icon: '🍕', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-fractii-sub-echi-supraunitare'] };
export const CAPITOLE = ['Pornim', 'Sub și echi', 'Supraunitare', 'Desenăm', 'Regula'];

// ---------- desenele fracțiilor ----------
// `num` părți colorate (sau hașurate), din întregi la fel, fiecare împărțit în `n` părți egale. Întregii se umplu pe rând.
// Fiecare întreg e un <g data-i>, fiecare parte are data-p, iar cele colorate au și data-c (le numără scriptul de verificare).
const PLIN = '#f97316', GOL = '#fef3c7', CONTUR = '#7c2d12';
const HASURA = `<defs><pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="${GOL}"/><rect width="5" height="12" fill="#1d4ed8"/></pattern></defs>`;
const atr = (c, has) => `data-p="1"${c ? ' data-c="1"' : ''} fill="${c ? (has ? 'url(#h)' : PLIN) : GOL}" stroke="${CONTUR}" stroke-width="2.5"`;
const intreg = (forma, n, col, has, ox, oy) => {
  if (forma === 'banda') return Array.from({ length: n }, (_, i) => `<rect x="${(ox + (i * 300) / n).toFixed(1)}" y="${oy}" width="${(300 / n).toFixed(1)}" height="40" ${atr(i < col, has)}/>`).join('');
  const cx = ox + 60, cy = oy + 60;
  if (n === 1) return `<circle cx="${cx}" cy="${cy}" r="56" ${atr(col > 0, has)}/>`;
  return Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => `${(cx + 56 * Math.cos(a)).toFixed(1)},${(cy + 56 * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${cx},${cy} L${p(a0)} A56,56 0 0 1 ${p(a1)} Z" ${atr(i < col, has)}/>`;
  }).join('');
};
const fractie = (num, n, { forma = 'banda', intregi, has = false } = {}) => {
  const k = intregi ?? Math.max(1, Math.ceil(num / n));
  const banda = forma === 'banda';
  const W = banda ? 300 : k * 136 - 16, H = banda ? k * 54 - 14 : 120;
  const corp = Array.from({ length: k }, (_, w) => `<g data-i="1">${intreg(forma, n, Math.min(n, Math.max(0, num - w * n)), has, banda ? 0 : w * 136, banda ? w * 54 : 0)}</g>`).join('');
  return { img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 ${W + 6} ${H + 6}">${has ? HASURA : ''}${corp}</svg>`)}`, w: W + 6, h: H + 6 };
};
const desen = (k, num, n, x, y, { s = 1, ...opt } = {}) => { const d = fractie(num, n, opt); return { k, img: d.img, m: Math.round(d.w * s), h: Math.round(d.h * s), x, y }; };
// fracția scrisă pe un cartonaș și o etichetă
const scris = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: '#fde68a', m: 40, x, y, ...alt });
const et = (k, w, x, y, bg = '#bfdbfe', alt = {}) => ({ k, w, box: true, bg, m: 22, x, y, ...alt });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm că o fracție poate fi mai mică decât un întreg, egală cu el sau chiar mai mare. Fiecare fel de fracție are numele lui.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că numitorul arată în câte părți egale împărțim întregul, iar numărătorul câte părți luăm. Dar se poate lua mai mult decât tot?' },
  { c: 'B', poza: 'arata', t: 'Se poate, și azi vezi cum! Întâi o fracție cunoscută. Banda este împărțită în cinci părți egale și am colorat trei: trei cincimi. Sus este numărătorul, trei, iar jos numitorul, cinci.', s: { obiecte: [desen('d1', 3, 5, 230, 90, { s: 1.2 }), scris('f1', '3/5', 520, 90), et('e1', 'numărătorul 3: câte părți luăm', 312, 200, '#fed7aa'), et('e2', 'numitorul 5: în câte părți împărțim', 312, 260)] } },

  // Sub și echi
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum comparăm numărătorul cu numitorul. La trei cincimi, numărătorul este mai mic decât numitorul: am luat mai puțin decât un întreg. O astfel de fracție se numește subunitară, adică sub unu.', s: { obiecte: [desen('d1', 3, 5, 230, 90, { s: 1.2 }), scris('f1', '3/5', 520, 90)], creta: ['3 mai mic decât 5', '!subunitară: mai puțin decât 1'], cretaY: 190 } },
  { c: 'B', q: { text: 'Ce fracție este colorată?', rostit: 'Banda are șapte părți egale, iar două sunt colorate. Ce fracție este colorată?', var: ['2/7', '7/2', '2/5'], corect: '2/7', bine: 'Bravo! Două șeptimi. Numărătorul doi este mai mic decât numitorul șapte, deci fracția este subunitară.', rau: 'Numărăm toate părțile benzii, șapte, și le scriem jos. Sus scriem părțile colorate, două: două șeptimi.' }, s: { obiecte: [desen('d1', 2, 7, 312, 110, { s: 1.4 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum colorăm toată banda: cinci cincimi. Numărătorul este egal cu numitorul, deci am luat tot întregul. Fracția se numește echiunitară, adică egală cu unu.', s: { obiecte: [desen('d1', 5, 5, 230, 90, { s: 1.2 }), scris('f1', '5/5', 520, 90)], creta: ['5 egal cu 5', '!echiunitară: 5/5 = 1'], cretaY: 190 } },
  { c: 'B', q: { text: 'Care fracție este echiunitară?', rostit: 'Care dintre aceste fracții este echiunitară?', var: ['8/8', '7/8', '8/7'], corect: '8/8', bine: 'Corect! La opt optimi, numărătorul este egal cu numitorul: am luat toate cele opt părți, adică un întreg.', rau: 'Echiunitară înseamnă că numărătorul este egal cu numitorul. Doar opt optimi are sus și jos același număr.' }, s: { obiecte: [scris('a', '8/8', 160, 120), scris('b', '7/8', 312, 120), scris('c', '8/7', 464, 120)], creta: [] } },

  // Supraunitare
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă mănânc o pizza întreagă și încă o felie din a doua pizza?', s: { obiecte: [desen('d1', 5, 4, 312, 110, { forma: 'cerc', s: 1.2 })] } },
  { c: 'B', poza: 'arata', t: 'Fiecare pizza este tăiată în patru felii egale, deci o felie este o pătrime. Ai mâncat patru felii și încă una: cinci pătrimi. Numărătorul, cinci, este mai mare decât numitorul, patru.', s: { obiecte: [desen('d1', 5, 4, 312, 110, { forma: 'cerc', s: 1.2 }), scris('f1', '5/4', 312, 250)] } },
  { c: 'B', poza: 'arata', t: 'O fracție cu numărătorul mai mare decât numitorul se numește supraunitară, adică peste unu. Ca s-o desenăm, nu ne ajunge un întreg: ne trebuie doi întregi la fel, împărțiți la fel.', s: { obiecte: [desen('d1', 5, 4, 312, 110, { forma: 'cerc', s: 1.2 }), scris('f1', '5/4', 312, 240), et('e1', 'supraunitară: mai mult decât 1', 312, 320, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Le citim ca pe celelalte: întâi numărătorul, apoi numele părților. Cinci pătrimi, șapte treimi, nouă doimi, unsprezece optimi. Când le scriem, numărătorul stă sus, iar numitorul jos.', s: { obiecte: [], creta: ['5/4 = cinci pătrimi', '7/3 = șapte treimi', '9/2 = nouă doimi', '11/8 = unsprezece optimi'], cretaY: 60 } },
  { c: 'B', q: { text: 'Cum se citește 9/5?', rostit: 'Cum se citește fracția cu numărătorul nouă și numitorul cinci?', var: ['nouă cincimi', 'cinci noimi', 'nouă cinci'], corect: 'nouă cincimi', bine: 'Bravo! Întâi numărătorul, nouă, apoi numele părților: cincimi. Este o fracție supraunitară.', rau: 'Citim întâi numărătorul, nouă. Numitorul cinci ne dă numele părților: cincimi. Deci nouă cincimi.' }, s: { creta: ['9/5 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ce fracție este colorată?', rostit: 'Fiecare bandă are trei părți egale. Ce fracție este colorată?', var: ['4/3', '4/6', '3/4'], corect: '4/3', bine: 'Corect! O parte este o treime, iar colorate sunt patru: patru treimi. Numitorul îl citim dintr-un singur întreg, nu din amândoi.', rau: 'Atenție: numitorul arată în câte părți este împărțit un singur întreg, adică trei. Colorate sunt patru părți: patru treimi.' }, s: { obiecte: [desen('d1', 4, 3, 312, 120, { s: 1.3 })], creta: [] } },

  // Desenăm
  { cap: 3, c: 'B', poza: 'arata', t: 'O fracție se poate arăta și prin hașuri: umplem părțile luate cu linii oblice, ca în caiet. Aici sunt două dreptunghiuri cu câte șase părți. Am hașurat șase părți și încă una: șapte șesimi.', s: { obiecte: [desen('d1', 7, 6, 250, 110, { has: true, s: 1.1 }), scris('f1', '7/6', 520, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Încerc și eu! Ca să desenez trei doimi, iau două cercuri împărțite în jumătăți și hașurez trei jumătăți.', s: { obiecte: [] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Trei doimi înseamnă un întreg și încă o jumătate. Poți face asta și prin decupare: împături două foi în două, le tai pe linie și iei trei jumătăți. Folosește foarfeca cu grijă.', s: { obiecte: [desen('d1', 3, 2, 230, 120, { forma: 'cerc', has: true, s: 1.2 }), scris('f1', '3/2', 500, 120), { k: 'fo', e: '✂️', m: 60, x: 500, y: 250 }] } },
  { c: 'B', q: { text: '10/10 este o fracție…', rostit: 'Ce fel de fracție este zece zecimi?', var: ['echiunitară', 'subunitară', 'supraunitară'], corect: 'echiunitară', bine: 'Bravo! Numărătorul este egal cu numitorul: zece zecimi înseamnă tot întregul, adică unu.', rau: 'Sus zece, jos zece: numărătorul este egal cu numitorul. Fracția este echiunitară, egală cu un întreg.' }, s: { obiecte: [desen('d1', 10, 10, 312, 110, { s: 1.4 }), scris('f1', '10/10', 312, 230)] } },
  { c: 'B', q: { text: 'Care fracție este supraunitară?', rostit: 'Care dintre aceste fracții este supraunitară?', var: ['11/9', '9/11', '9/9'], corect: '11/9', bine: 'Corect! La unsprezece noimi, numărătorul este mai mare decât numitorul, deci trece de un întreg.', rau: 'Supraunitară înseamnă numărătorul mai mare decât numitorul. Doar la unsprezece noimi sus este mai mult decât jos.' }, s: { obiecte: [scris('a', '11/9', 160, 120), scris('b', '9/11', 312, 120), scris('c', '9/9', 464, 120)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Compar numărătorul cu numitorul. Mai mic: subunitară. Egal: echiunitară. Mai mare: supraunitară.', s: { obiecte: [et('a', 'subunitară: 3/5', 312, 80, '#bfdbfe', { m: 28 }), et('b', 'echiunitară: 5/5', 312, 170, '#fde68a', { m: 28 }), et('c', 'supraunitară: 7/5', 312, 260, '#bbf7d0', { m: 28 })] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei feluri de fracții.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții subunitare, echiunitare, supraunitare', randuri: ['Numărătorul, sus: câte părți luăm. Numitorul, jos: în câte părți egale împărțim.', 'Subunitară: numărătorul e mai mic decât numitorul, mai puțin decât un întreg.', 'Echiunitară: numărătorul e egal cu numitorul, cât un întreg.', 'Supraunitară: numărătorul e mai mare decât numitorul, mai mult decât un întreg.', 'Le desenăm cu benzi, cercuri, hașuri sau hârtie decupată.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară numărătorul (sus) cu numitorul (jos): mai mic, egal sau mai mare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Numărătorul fracției 7/4 este…', 'Care este numărătorul fracției șapte pătrimi?', 7, [4, 11], 'Numărătorul stă sus, deasupra liniei de fracție.'),
    e('3/8 este o fracție…', 'Ce fel de fracție este trei optimi?', 'subunitară', ['echiunitară', 'supraunitară']),
    e('Care fracție este supraunitară?', 'Care dintre aceste fracții este supraunitară?', '6/5', ['5/6', '5/5']),
    e('2 ciocolate a câte 6 pătrățele. Mănânci 6 pătrățele și încă 1. Ce fracție ai mâncat?', 'Ai două ciocolate la fel, fiecare cu șase pătrățele. Mănânci șase pătrățele și încă unul. Ce fracție dintr-o ciocolată ai mâncat?', '7/6', ['7/12', '6/7'], 'O ciocolată este întregul: numitorul este șase.'),
    e('Cum se scrie „nouă optimi”?', 'Cum se scrie cu cifre fracția nouă optimi?', '9/8', ['8/9', '1/9'], 'Întâi spunem numărătorul: el se scrie sus.'),
    e('Ce numărător face fracția ?/7 echiunitară?', 'O fracție are numitorul șapte. Ce numărător trebuie să aibă ca să fie echiunitară?', 7, [1, 14], 'Echiunitară: numărătorul este egal cu numitorul.'),
  ];
}
