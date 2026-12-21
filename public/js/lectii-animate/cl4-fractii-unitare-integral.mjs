// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre fracțiile subunitare, echiunitare și supraunitare –
// ce știm deja (întregul împărțit în părți egale, numărătorul, numitorul, linia de fracție, numitorul diferit de zero,
// fracțiile cu numărătorul 1); citirea și scrierea fracțiilor (numele părților, „două cincimi”, „douăzeci de sutimi”);
// subunitare și echiunitare (egale cu 1); supraunitare (mai mulți întregi la fel, numitorul citit dintr-un singur întreg);
// sutimile (numitorul 100, pe grila de 10 × 10); reprezentări prin desene, hașuri și decupaje; capcane; aplicații.
// Programa: fracții cu numitorul mai mic sau egal cu 10 sau egal cu 100; identificarea numărătorului și a numitorului;
// citirea și scrierea; reprezentarea intuitivă prin desene, hașuri, decupaje. Variantele De bază și Completă:
// cl4-fractii-unitare(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-fractii-unitare-integral', baza: 'cl4-fractii-unitare', titlu: 'Fracții subunitare, echiunitare și supraunitare', icon: '🍕', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-fractii-sub-echi-supraunitare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Citim și scriem fracții', 'Subunitare și echiunitare', 'Supraunitare', 'Sutimile', 'Desene, hașuri, decupaje', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// ---------- desenele fracțiilor ----------
// `num` părți colorate (sau hașurate), din întregi la fel, fiecare împărțit în `n` părți egale. Întregii se umplu pe rând.
const PLIN = '#f97316', GOL = '#fef3c7', CONTUR = '#7c2d12';
const HASURA = `<defs><pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="${GOL}"/><rect width="5" height="12" fill="#1d4ed8"/></pattern></defs>`;
const atr = (c, has, sw = 2.5) => `data-p="1"${c ? ' data-c="1"' : ''} fill="${c ? (has ? 'url(#h)' : PLIN) : GOL}" stroke="${CONTUR}" stroke-width="${sw}"`;
const COLOANE = { 2: 2, 4: 2, 6: 3, 8: 4, 9: 3, 10: 5, 100: 10 }; // pătratul: câte coloane are grila
const intreg = (forma, n, col, has, ox, oy) => {
  if (forma === 'banda') return Array.from({ length: n }, (_, i) => `<rect x="${(ox + (i * 300) / n).toFixed(1)}" y="${oy}" width="${(300 / n).toFixed(1)}" height="40" ${atr(i < col, has)}/>`).join('');
  if (forma === 'patrat') {
    const c = COLOANE[n] || n, rd = n / c, sw = n >= 100 ? 0.8 : 2.5;
    return Array.from({ length: n }, (_, i) => `<rect x="${(ox + (i % c) * (120 / c)).toFixed(1)}" y="${(oy + Math.floor(i / c) * (120 / rd)).toFixed(1)}" width="${(120 / c).toFixed(1)}" height="${(120 / rd).toFixed(1)}" ${atr(i < col, has, sw)}/>`).join('');
  }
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
// o bandă împărțită în trei părți NEEGALE (pentru capcana „părțile trebuie să fie egale”)
const NEEGAL = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 306 46"><rect x="0" y="0" width="150" height="40" fill="${PLIN}" stroke="${CONTUR}" stroke-width="2.5"/><rect x="150" y="0" width="90" height="40" fill="${GOL}" stroke="${CONTUR}" stroke-width="2.5"/><rect x="240" y="0" width="60" height="40" fill="${GOL}" stroke="${CONTUR}" stroke-width="2.5"/></svg>`)}`;
const desen = (k, num, n, x, y, { s = 1, ...opt } = {}) => { const d = fractie(num, n, opt); return { k, img: d.img, m: Math.round(d.w * s), h: Math.round(d.h * s), x, y }; };
const scris = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: '#fde68a', m: 36, x, y, ...alt });
const et = (k, w, x, y, bg = '#bfdbfe', alt = {}) => ({ k, w, box: true, bg, m: 22, x, y, ...alt });

// trei fracții cu numitorul 5, una sub alta; `fam` = câte etichete de familie se văd
const CINCIMI = (fam = 0) => [
  desen('r1', 2, 5, 190, 50), scris('s1', '2/5', 395, 50),
  desen('r2', 5, 5, 190, 125), scris('s2', '5/5', 395, 125),
  desen('r3', 8, 5, 190, 230), scris('s3', '8/5', 395, 230),
  ...[['f1', 'subunitară', 50, '#bfdbfe'], ['f2', 'echiunitară', 125, '#fde68a'], ['f3', 'supraunitară', 230, '#bbf7d0']].slice(0, fam).map(([k, w, y, bg]) => et(k, w, 530, y, bg, { m: 20, lumina: k === `f${fam}` })),
];
const FAMILII = [
  et('h1', 'subunitare', 110, 50, '#bfdbfe'), et('h2', 'echiunitare', 312, 50, '#fde68a'), et('h3', 'supraunitare', 514, 50, '#bbf7d0'),
  ...[['3/7', 0], ['45/100', 0], ['6/6', 1], ['100/100', 1], ['9/7', 2], ['10/3', 2]].map(([w, c], i) => scris(`x${i}`, w, [110, 312, 514][c], 130 + (i % 2) * 80, { m: 32 })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre cele trei feluri de fracții: subunitare, echiunitare și supraunitare. Le citim, le scriem și le desenăm.', s: { obiecte: [{ k: 'pz', e: '🍕', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu fracțiile mai mici decât un întreg. Există și fracții mai mari decât un întreg?' },
  { c: 'B', poza: 'bucuros', t: 'Există! Până la sfârșitul lecției le vei recunoaște dintr-o privire. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'O fracție arată părți dintr-un întreg împărțit în părți egale. Jos este numitorul: în câte părți egale am împărțit întregul. Sus este numărătorul: câte părți am luat. Între ele stă linia de fracție.', s: { obiecte: [desen('d1', 5, 8, 160, 140, { forma: 'cerc', s: 1.6 }), scris('f1', '5/8', 440, 70, { m: 56 }), et('e1', 'numărătorul: 5', 440, 170, '#fed7aa'), et('e2', 'linia de fracție', 440, 230), et('e3', 'numitorul: 8', 440, 290)] } },
  { c: 'B', poza: 'gandeste', t: 'Numitorul nu poate fi zero: nu putem împărți un întreg în zero părți. În clasa a patra, numitorii sunt numere până la zece, sau o sută.', s: { obiecte: [{ ...scris('z', '5/0', 312, 110, { m: 56 }), tai: true }], creta: ['numitorul nu poate fi 0', 'numitorul: 2, 3, …, 10 sau 100'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Când luăm o singură parte, numărătorul este unu: o doime, adică o jumătate, o treime, o pătrime, adică un sfert, o zecime.', s: { obiecte: [desen('a', 1, 2, 110, 120, { forma: 'cerc' }), desen('b', 1, 3, 250, 120, { forma: 'cerc' }), desen('c', 1, 4, 390, 120, { forma: 'cerc' }), desen('d', 1, 10, 530, 120, { forma: 'cerc' })], creta: ['1/2     1/3     1/4     1/10'], cretaY: 220 } },
  { c: 'B', q: { text: 'Care este numitorul fracției 7/9?', rostit: 'Care este numitorul fracției șapte noimi?', var: [9, 7, 16], corect: 9, bine: 'Bravo! Numitorul stă jos, sub linia de fracție: nouă. Întregul a fost împărțit în nouă părți egale.', rau: 'Numitorul stă jos și arată în câte părți egale am împărțit întregul: nouă.' }, s: { obiecte: [scris('f', '7/9', 312, 140, { m: 60 })], creta: [] } },
  { c: 'B', q: { text: 'Ce arată numărătorul?', var: ['câte părți am luat', 'în câte părți am împărțit', 'cât de mare e întregul'], corect: 'câte părți am luat', bine: 'Corect! Numărătorul, sus, numără părțile luate.', rau: 'Numărătorul stă sus și numără părțile luate. Numitorul spune în câte părți am împărțit.' } },

  // Citim și scriem fracții
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim întâi numărătorul, apoi numele părților: doimi, treimi, pătrimi sau sferturi, cincimi, șesimi, șeptimi, optimi, noimi, zecimi, sutimi.', s: { obiecte: [], creta: ['3/5 = trei cincimi', '7/4 = șapte pătrimi (sferturi)', '1/9 = o noime', '9/10 = nouă zecimi'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Atenție la cum spunem numerele: o cincime, două cincimi, douăsprezece zecimi. De la douăzeci în sus adăugăm cuvântul de: douăzeci de sutimi.', s: { creta: ['1/5 = o cincime', '2/5 = două cincimi', '12/10 = douăsprezece zecimi', '20/100 = douăzeci de sutimi'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'La scriere, numărul spus primul este numărătorul și stă sus. Sub linia de fracție scriem numitorul. Pe tablă o putem scrie și cu linie oblică.', s: { creta: ['trei cincimi → 3/5', 'sus: 3   jos: 5'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cum se citește 9/5?', rostit: 'Cum se citește fracția cu numărătorul nouă și numitorul cinci?', var: ['nouă cincimi', 'cinci noimi', 'nouă cinci'], corect: 'nouă cincimi', bine: 'Bravo! Întâi numărătorul, nouă, apoi numele părților: cincimi.', rau: 'Citim întâi numărătorul, nouă. Numitorul cinci dă numele părților: cincimi.' }, s: { creta: ['9/5 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Cum se scrie cu cifre „unsprezece șeptimi”?', rostit: 'Cum se scrie cu cifre fracția unsprezece șeptimi?', var: ['11/7', '7/11', '11/17'], corect: '11/7', bine: 'Corect! Unsprezece este numărătorul și stă sus. Șeptimi ne spune că numitorul este șapte.', rau: 'Numărul spus primul, unsprezece, stă sus. Șeptimi înseamnă numitorul șapte.' }, s: { creta: ['unsprezece șeptimi = ?'], cretaY: 150 } },

  // Subunitare și echiunitare
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum comparăm numărătorul cu numitorul. Iată trei fracții cu numitorul cinci. La două cincimi, numărătorul este mai mic decât numitorul: am luat mai puțin decât un întreg. Fracția este subunitară.', s: { obiecte: CINCIMI(1), creta: [] } },
  { c: 'B', poza: 'arata', t: 'La cinci cincimi, numărătorul este egal cu numitorul: am luat tot întregul. Fracția este echiunitară, adică egală cu unu. La fel sunt două doimi, șapte șeptimi, zece zecimi.', s: { obiecte: CINCIMI(2), creta: ['2/2 = 7/7 = 10/10 = 1'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce fracție este colorată și de ce fel este?', rostit: 'Banda are șapte părți egale, iar două sunt colorate. Ce fracție este colorată și de ce fel este?', var: ['2/7, subunitară', '7/2, supraunitară', '2/7, echiunitară'], corect: '2/7, subunitară', bine: 'Bravo! Două șeptimi. Doi este mai mic decât șapte, deci fracția este subunitară.', rau: 'Jos scriem toate părțile, șapte, sus pe cele colorate, două. Doi este mai mic decât șapte: subunitară.' }, s: { obiecte: [desen('d1', 2, 7, 312, 130, { s: 1.4 })], creta: [] } },
  { c: 'B', q: { text: 'Care fracție este echiunitară?', rostit: 'Care dintre fracțiile opt optimi, șapte optimi și opt șeptimi este echiunitară?', var: ['8/8', '7/8', '8/7'], corect: '8/8', bine: 'Corect! Numărătorul este egal cu numitorul: opt optimi înseamnă un întreg.', rau: 'Echiunitară înseamnă numărătorul egal cu numitorul. Doar opt optimi are sus și jos același număr.' }, s: { obiecte: [scris('a', '8/8', 160, 140), scris('b', '7/8', 312, 140), scris('c', '8/7', 464, 140)], creta: [] } },

  // Supraunitare
  { cap: 4, c: 'B', poza: 'arata', t: 'La opt cincimi, numărătorul este mai mare decât numitorul. O bandă nu ajunge, așa că luăm încă una la fel. Avem un întreg și încă trei cincimi. Fracția este supraunitară, adică mai mare decât unu.', s: { obiecte: CINCIMI(3) } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă mănânc o pizza întreagă și încă o felie din a doua, tot cu o fracție scriu?', s: { obiecte: [desen('d1', 5, 4, 312, 120, { forma: 'cerc', s: 1.2 })] } },
  { c: 'B', poza: 'arata', t: 'Da! Fiecare pizza are patru felii egale, deci o felie este o pătrime. Ai mâncat cinci felii: cinci pătrimi. Numitorul îl citim dintr-o singură pizza, nu din amândouă.', s: { obiecte: [desen('d1', 5, 4, 312, 120, { forma: 'cerc', s: 1.2 }), scris('f1', '5/4', 312, 260), et('e1', 'supraunitară: mai mult decât 1', 312, 330, '#bbf7d0')] } },
  { c: 'C', poza: 'gandeste', t: 'Și zece cincimi? Sunt exact două benzi pline.' },
  { c: 'B', poza: 'bucuros', t: 'Exact: zece cincimi înseamnă doi întregi. Este tot o fracție supraunitară, pentru că zece este mai mare decât cinci.', s: { obiecte: [desen('d1', 10, 5, 260, 120, { s: 1.1 }), scris('f1', '10/5', 520, 120)], creta: ['10/5 = 2 întregi'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ce fracție este colorată?', rostit: 'Fiecare bandă are trei părți egale. Ce fracție este colorată?', var: ['4/3', '4/6', '3/4'], corect: '4/3', bine: 'Corect! O parte este o treime, iar colorate sunt patru: patru treimi, o fracție supraunitară.', rau: 'Numitorul arată în câte părți este împărțit un singur întreg: trei. Colorate sunt patru: patru treimi.' }, s: { obiecte: [desen('d1', 4, 3, 312, 130, { s: 1.3 })], creta: [] } },
  { c: 'B', q: { text: 'Care fracție este supraunitară?', rostit: 'Care dintre fracțiile unsprezece noimi, nouă unsprezecimi și nouă noimi este supraunitară?', var: ['11/9', '9/11', '9/9'], corect: '11/9', bine: 'Bravo! Unsprezece este mai mare decât nouă, deci fracția trece de un întreg.', rau: 'Supraunitară înseamnă numărătorul mai mare decât numitorul. Doar la unsprezece noimi sus este mai mult decât jos.' }, s: { obiecte: [scris('a', '11/9', 160, 140), scris('b', '9/11', 312, 140), scris('c', '9/9', 464, 140)] } },

  // Sutimile
  { cap: 5, c: 'B', poza: 'arata', t: 'Numitorul poate fi și o sută. Pătratul este împărțit în o sută de pătrățele egale: zece rânduri a câte zece. Un pătrățel este o sutime.', s: { obiecte: [desen('d1', 37, 100, 200, 170, { forma: 'patrat', s: 2 }), scris('f1', '37/100', 470, 130), et('e1', 'treizeci și șapte de sutimi', 470, 220, '#bfdbfe', { m: 18 })] } },
  { c: 'B', poza: 'arata', t: 'Am colorat trei rânduri întregi și încă șapte pătrățele: treizeci și șapte de sutimi, o fracție subunitară. O sută de sutimi fac un întreg. Cu încă un pătrat, putem avea și sutimi supraunitare.', s: { obiecte: [desen('d1', 125, 100, 312, 140, { forma: 'patrat', s: 1.5 }), scris('f1', '125/100', 312, 290, { m: 30 })] } },
  { c: 'B', q: { text: 'Ce fel de fracție este 100/100?', rostit: 'Ce fel de fracție este o sută de sutimi?', var: ['echiunitară', 'subunitară', 'supraunitară'], corect: 'echiunitară', bine: 'Corect! Toate cele o sută de pătrățele sunt luate: un întreg.', rau: 'Sus o sută, jos o sută: numărătorul este egal cu numitorul. Fracția este echiunitară.' }, s: { obiecte: [desen('d1', 100, 100, 312, 150, { forma: 'patrat', s: 2 })] } },
  { c: 'B', q: { text: 'Cum se citește 45/100?', rostit: 'Cum se citește fracția patruzeci și cinci pe o sută?', var: ['patruzeci și cinci de sutimi', 'patruzeci și cinci zecimi', 'o sută patruzeci și cinci'], corect: 'patruzeci și cinci de sutimi', bine: 'Bravo! Numitorul o sută dă numele sutimi, iar după patruzeci și cinci spunem de.', rau: 'Numitorul o sută înseamnă sutimi. Citim: patruzeci și cinci de sutimi.' }, s: { obiecte: [desen('d1', 45, 100, 312, 150, { forma: 'patrat', s: 2 })] } },

  // Desene, hașuri, decupaje
  { cap: 6, c: 'B', poza: 'arata', t: 'Fracțiile se reprezintă prin desene: benzi, cercuri sau pătrate, împărțite în părți egale. În caiet, părțile luate le colorăm sau le hașurăm, adică le umplem cu linii oblice.', s: { obiecte: [desen('a', 3, 4, 140, 120, { forma: 'patrat', has: true }), desen('b', 2, 3, 312, 120, { forma: 'cerc', has: true }), desen('c', 7, 6, 490, 120, { has: true, s: 0.5 }), scris('fa', '3/4', 140, 250, { m: 28 }), scris('fb', '2/3', 312, 250, { m: 28 }), scris('fc', '7/6', 490, 250, { m: 28 })] } },
  { c: 'B', poza: 'arata', t: 'Se reprezintă și prin decupaje. Împăturim o foaie în două, apoi încă o dată în două. Când o desfacem, are patru părți egale. Le tăiem pe linii, cu o foarfecă cu vârful rotunjit.', s: { obiecte: [desen('d1', 0, 4, 230, 140, { forma: 'patrat', s: 1.5 }), { k: 'fo', e: '✂️', m: 80, x: 460, y: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am decupat două foi în sferturi. Dacă iau șase bucăți, am șase optimi?' },
  { c: 'B', poza: 'arata', t: 'Nu: întregul este o foaie, nu amândouă! O bucată este un sfert, deci ai șase sferturi, adică șase pătrimi: o foaie întreagă și încă două sferturi.', s: { obiecte: [desen('d1', 6, 4, 230, 140, { forma: 'patrat', has: true, s: 1.2 }), scris('f1', '6/4', 500, 140)] } },
  { c: 'B', q: { text: 'Câte foi trebuie să decupezi în sferturi ca să ai 9/4?', rostit: 'Câte foi trebuie să decupezi în sferturi ca să poți lua nouă pătrimi?', var: [3, 2, 9], corect: 3, bine: 'Bravo! Două foi dau doar opt sferturi. A treia foaie îți dă al nouălea sfert.', rau: 'O foaie are patru sferturi, două foi au opt. Pentru nouă îți trebuie a treia foaie.' }, s: { obiecte: [{ k: 'fo', e: '📄', m: 90, x: 312, y: 150 }] } },
  { c: 'B', q: { text: 'Ai două cercuri împărțite în doimi. Câte jumătăți hașurezi ca să reprezinți 3/2?', rostit: 'Ai două cercuri împărțite în doimi. Câte jumătăți hașurezi ca să reprezinți trei doimi?', var: [3, 2, 5], corect: 3, bine: 'Corect! Hașurezi un cerc întreg și încă o jumătate: trei jumătăți.', rau: 'Numărătorul spune câte părți hașurăm: trei. Adică un cerc întreg și încă o jumătate.' }, s: { obiecte: [desen('d1', 0, 2, 312, 150, { forma: 'cerc', intregi: 2, s: 1.3 })] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: numitorul numărat din toate desenele. Două benzi de câte șase părți, nouă colorate. Nu scriem nouă pe doisprezece! Numitorul îl citim dintr-un singur întreg: nouă șesimi.', s: { obiecte: [desen('d1', 9, 6, 230, 120, { s: 1.1 }), { ...et('g', '9/12', 520, 90, '#fecaca', { m: 32 }), tai: true }, et('b', '9/6', 520, 170, '#bbf7d0', { m: 32 })] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: părțile trebuie să fie egale. Banda aceasta are trei bucăți, dar de mărimi diferite. Partea colorată nu este o treime!', s: { obiecte: [{ k: 'ne', img: NEEGAL, m: 380, h: 58, x: 312, y: 120 }, { ...et('g', '1/3 ?', 312, 220, '#fecaca', { m: 32 }), tai: true }] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: unii copii cred că fracțiile supraunitare nu există, pentru că nu poți lua mai multe părți decât are întregul. Poți, dacă ai mai mulți întregi la fel!', s: { obiecte: [desen('d1', 12, 10, 312, 130, { s: 1.3 }), scris('f1', '12/10', 312, 260)] } },
  { c: 'B', q: { text: 'Fiecare pătrat are 4 părți egale. Ce fracție este hașurată?', rostit: 'Fiecare pătrat are patru părți egale. Sunt hașurate unsprezece părți. Ce fracție este hașurată?', var: ['11/4', '11/12', '4/11'], corect: '11/4', bine: 'Perfect! O parte este o pătrime, iar hașurate sunt unsprezece: unsprezece pătrimi.', rau: 'Numitorul se citește dintr-un singur pătrat: patru. Hașurate sunt unsprezece: unsprezece pătrimi.' }, s: { obiecte: [desen('d1', 11, 4, 312, 140, { forma: 'patrat', has: true, s: 1.1 })] } },
  { c: 'B', q: { text: 'Mihai spune că 12/10 nu există, pentru că o ciocolată are doar 10 pătrățele. Are dreptate?', rostit: 'Mihai spune că douăsprezece zecimi nu există, pentru că o ciocolată are doar zece pătrățele. Are dreptate?', var: ['nu, luăm din două ciocolate', 'da, nu există', 'da, e o greșeală'], corect: 'nu, luăm din două ciocolate', bine: 'Bravo! O ciocolată întreagă și încă două pătrățele din a doua: douăsprezece zecimi.', rau: 'Fracția există: luăm o ciocolată întreagă și încă două pătrățele din alta la fel.' }, s: { obiecte: [{ k: 'ci', e: '🍫', m: 90, x: 312, y: 150 }] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Bunica a copt două plăcinte la fel, fiecare tăiată în opt felii egale. La masă s-au mâncat treisprezece felii.', s: { obiecte: [desen('d1', 13, 8, 312, 140, { forma: 'cerc', s: 1.3 })] } },
  { c: 'B', q: { text: 'Ce fracție dintr-o plăcintă s-a mâncat?', rostit: 'Ce fracție dintr-o plăcintă s-a mâncat, dacă s-au mâncat treisprezece felii de câte o optime?', var: ['13/8', '13/16', '8/13'], corect: '13/8', bine: 'Bravo! Treisprezece optimi: o plăcintă întreagă și încă cinci optimi.', rau: 'O felie este o optime dintr-o plăcintă, deci numitorul este opt. S-au mâncat treisprezece optimi.' } },
  { c: 'B', poza: 'arata', t: 'Și la ceas. O oră are patru sferturi, de câte cincisprezece minute. Cinci sferturi de oră înseamnă o oră și încă un sfert: șaptezeci și cinci de minute.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 80, x: 312, y: 60 }], creta: ['o oră = 4/4 de oră', 'un sfert de oră = 15 minute', '5/4 de oră = 60 + 15 = 75 de minute'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'La final, sortăm fracțiile. Nu desenăm nimic: ne uităm doar la numărător și la numitor.', s: { obiecte: FAMILII, creta: [] } },
  { c: 'B', q: { text: 'Câte fracții sunt supraunitare: 2/9, 9/9, 13/9, 9/2?', rostit: 'Câte dintre fracțiile două noimi, nouă noimi, treisprezece noimi și nouă doimi sunt supraunitare?', var: [2, 1, 3], corect: 2, bine: 'Bravo! Treisprezece noimi și nouă doimi au numărătorul mai mare decât numitorul.', rau: 'Comparăm sus cu jos. Doar la treisprezece noimi și la nouă doimi sus este mai mult: două fracții.' }, s: { obiecte: [scris('a', '2/9', 100, 150, { m: 30 }), scris('b', '9/9', 240, 150, { m: 30 }), scris('c', '13/9', 384, 150, { m: 30 }), scris('d', '9/2', 524, 150, { m: 30 })] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Numitorul, jos: în câte părți egale împărțim un întreg. Nu poate fi zero.', 'Numărătorul, sus: câte părți luăm.', 'Citim întâi numărătorul, apoi numele părților: două cincimi, douăzeci de sutimi.', 'Subunitară: numărătorul e mai mic decât numitorul, mai puțin decât un întreg.', 'Echiunitară: numărătorul e egal cu numitorul, adică un întreg.', 'Supraunitară: numărătorul e mai mare; desenăm mai mulți întregi la fel.', 'Reprezentăm fracțiile prin desene, hașuri și decupaje.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Fracția arată părți dintr-un întreg împărțit în părți egale. Numitorul (jos) = în câte părți egale împărțim; numărătorul (sus) = câte părți luăm.',
    'Numitorul nu poate fi 0. În clasa a IV-a lucrăm cu numitori până la 10 și cu numitorul 100.',
    'Citim întâi numărătorul, apoi numele părților: 2/5 = două cincimi; 12/10 = douăsprezece zecimi; 20/100 = douăzeci de sutimi.',
    'Subunitară: numărătorul < numitorul (mai puțin decât un întreg), ca 3/5.',
    'Echiunitară: numărătorul = numitorul, ca 5/5 sau 100/100; este egală cu 1.',
    'Supraunitară: numărătorul > numitorul, ca 7/5; o desenăm pe mai mulți întregi la fel.',
    'Numitorul îl citim dintr-un singur întreg, chiar dacă desenul are mai mulți întregi.',
    'Reprezentăm fracțiile prin desene (benzi, cercuri, pătrate), hașuri și decupaje.',
  ],
  cuvinte: [
    { cuvant: 'numărător', sens: 'numărul de sus: câte părți luăm' },
    { cuvant: 'numitor', sens: 'numărul de jos: în câte părți egale împărțim întregul' },
    { cuvant: 'subunitară', sens: 'fracție mai mică decât un întreg' },
    { cuvant: 'echiunitară', sens: 'fracție egală cu un întreg' },
    { cuvant: 'supraunitară', sens: 'fracție mai mare decât un întreg' },
    { cuvant: 'a hașura', sens: 'a umple o parte a desenului cu linii oblice' },
  ],
  intrebari: [
    { q: 'Ce fel de fracție este 9/7?', r: 'supraunitară (9 > 7)' },
    { q: 'Scrie cu cifre: „treizeci și cinci de sutimi”.', r: '35/100' },
    { q: 'Două benzi a câte 6 părți egale; 8 părți sunt colorate. Ce fracție este colorată?', r: '8/6 (opt șesimi)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară numărătorul (sus) cu numitorul (jos). Numitorul îl citești dintr-un singur întreg.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Numărătorul fracției 7/4 este…', 'Care este numărătorul fracției șapte pătrimi?', 7, [4, 11], 'Numărătorul stă sus, deasupra liniei de fracție.'),
    e('Numitorul fracției 3/10 este…', 'Care este numitorul fracției trei zecimi?', 10, [3, 13], 'Numitorul stă jos, sub linia de fracție.'),
    e('3/8 este o fracție…', 'Ce fel de fracție este trei optimi?', 'subunitară', ['echiunitară', 'supraunitară']),
    e('6/6 este o fracție…', 'Ce fel de fracție este șase șesimi?', 'echiunitară', ['subunitară', 'supraunitară']),
    e('Cum se scrie „nouă optimi”?', 'Cum se scrie cu cifre fracția nouă optimi?', '9/8', ['8/9', '1/9'], 'Numărul spus întâi este numărătorul și stă sus.'),
    // mediu
    e('Care fracție este supraunitară?', 'Care dintre fracțiile șase cincimi, cinci șesimi și cinci cincimi este supraunitară?', '6/5', ['5/6', '5/5']),
    e('Cum se citește 25/100?', 'Cum se citește fracția douăzeci și cinci pe o sută?', 'douăzeci și cinci de sutimi', ['douăzeci și cinci zecimi', 'o sută douăzeci și cinci'], 'Numitorul o sută înseamnă sutimi.'),
    e('Ce numărător face fracția ?/7 echiunitară?', 'O fracție are numitorul șapte. Ce numărător trebuie să aibă ca să fie echiunitară?', 7, [1, 14], 'Echiunitară: numărătorul este egal cu numitorul.'),
    e('Care fracție este egală cu un întreg?', 'Care dintre fracțiile zece zecimi, nouă zecimi și unsprezece zecimi este egală cu un întreg?', '10/10', ['9/10', '11/10'], 'Un întreg înseamnă toate părțile.'),
    e('Ce număr NU poate fi numitorul unei fracții?', 'Ce număr nu poate fi numitorul unei fracții?', 0, [1, 10], 'Nu putem împărți un întreg în zero părți.'),
    // de gândire
    e('2 ciocolate a câte 6 pătrățele. Mănânci 6 pătrățele și încă 1. Ce fracție ai mâncat?', 'Ai două ciocolate la fel, fiecare cu șase pătrățele. Mănânci șase pătrățele și încă unul. Ce fracție dintr-o ciocolată ai mâncat?', '7/6', ['7/12', '6/7'], 'O ciocolată este întregul: numitorul este șase.'),
    e('Câte benzi de câte 5 părți îți trebuie ca să desenezi 12/5?', 'Câte benzi de câte cinci părți egale îți trebuie ca să desenezi douăsprezece cincimi?', 3, [2, 12], 'Două benzi au zece cincimi, nu ajung pentru douăsprezece.'),
    e('Ce numărător face fracția ?/8 supraunitară?', 'O fracție are numitorul opt. Care numărător o face supraunitară?', 9, [8, 7], 'Supraunitară: numărătorul mai mare decât numitorul.'),
    e('Un sfert de oră are 15 minute. Câte minute înseamnă 7/4 de oră?', 'Un sfert de oră are cincisprezece minute. Câte minute înseamnă șapte sferturi de oră?', 105, [74, 60], 'Șapte sferturi a câte cincisprezece minute.'),
  ];
}
