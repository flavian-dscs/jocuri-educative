// Matematică, clasa a IV-a (varianta Completă): Fracții subunitare, echiunitare și supraunitare, pe larg: termenii (numărător,
// numitor, linia de fracție, numitorul diferit de zero), cele trei familii comparate pe același numitor, fracțiile echiunitare
// egale cu 1, citirea și scrierea (acordul numeralului: două cincimi, douăsprezece zecimi), reprezentări prin benzi, cercuri,
// pătrate hașurate și decupaje din hârtie, capcanele (numitorul numărat din toți întregii, întregi diferiți, „supraunitara nu
// există”) și aplicații: plăcinte, sferturi de oră, sortarea fracțiilor. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-fractii-unitare-complet', baza: 'cl4-fractii-unitare', titlu: 'Fracții subunitare, echiunitare și supraunitare', icon: '🍕', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-fractii-sub-echi-supraunitare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ---------- desenele fracțiilor ----------
// `num` părți colorate (sau hașurate), din întregi la fel, fiecare împărțit în `n` părți egale. Întregii se umplu pe rând.
// Fiecare întreg e un <g data-i>, fiecare parte are data-p, iar cele colorate au și data-c (le numără scriptul de verificare).
const PLIN = '#f97316', GOL = '#fef3c7', CONTUR = '#7c2d12';
const HASURA = `<defs><pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="${GOL}"/><rect width="5" height="12" fill="#1d4ed8"/></pattern></defs>`;
const atr = (c, has) => `data-p="1"${c ? ' data-c="1"' : ''} fill="${c ? (has ? 'url(#h)' : PLIN) : GOL}" stroke="${CONTUR}" stroke-width="2.5"`;
const COLOANE = { 2: 2, 4: 2, 6: 3, 8: 4, 9: 3, 10: 5 }; // pătratul: câte coloane are grila
const intreg = (forma, n, col, has, ox, oy) => {
  if (forma === 'banda') return Array.from({ length: n }, (_, i) => `<rect x="${(ox + (i * 300) / n).toFixed(1)}" y="${oy}" width="${(300 / n).toFixed(1)}" height="40" ${atr(i < col, has)}/>`).join('');
  if (forma === 'patrat') {
    const c = COLOANE[n] || n, rd = n / c;
    return Array.from({ length: n }, (_, i) => `<rect x="${(ox + (i % c) * (120 / c)).toFixed(1)}" y="${(oy + Math.floor(i / c) * (120 / rd)).toFixed(1)}" width="${(120 / c).toFixed(1)}" height="${(120 / rd).toFixed(1)}" ${atr(i < col, has)}/>`).join('');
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
const desen = (k, num, n, x, y, { s = 1, ...opt } = {}) => { const d = fractie(num, n, opt); return { k, img: d.img, m: Math.round(d.w * s), h: Math.round(d.h * s), x, y }; };
// fracția scrisă pe un cartonaș și o etichetă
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
  ...[['3/7', 0], ['1/2', 0], ['7/7', 1], ['6/6', 1], ['9/7', 2], ['10/3', 2]].map(([w, c], i) => scris(`x${i}`, w, [110, 312, 514][c], 130 + (i % 2) * 80)),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm fracțiile pe larg. Le împărțim în trei familii, subunitare, echiunitare și supraunitare, apoi le citim, le scriem și le desenăm în mai multe feluri.' },
  { c: 'C', poza: 'gandeste', t: 'Știu fracțiile mai mici decât un întreg și pe cele egale cu el. Există și fracții mai mari decât un întreg?' },
  { c: 'B', poza: 'arata', t: 'Există! Întâi termenii. Numărul de sus este numărătorul, cel de jos numitorul, iar între ele stă linia de fracție. Numitorul spune în câte părți egale am împărțit întregul, iar numărătorul câte părți am luat.', s: { obiecte: [desen('d1', 5, 8, 160, 130, { forma: 'cerc', s: 1.6 }), scris('f1', '5/8', 440, 70, { m: 56 }), et('e1', 'numărătorul: 5', 440, 170, '#fed7aa'), et('e2', 'linia de fracție', 440, 230), et('e3', 'numitorul: 8', 440, 290)] } },
  { c: 'B', poza: 'gandeste', t: 'Un caz special: numitorul nu poate fi zero, pentru că nu putem împărți un întreg în zero părți. În lecția noastră, numitorii sunt numere de la doi până la zece.', s: { obiecte: [{ ...scris('z', '5/0', 312, 110, { m: 56 }), tai: true }], creta: ['numitorul nu poate fi 0'], cretaY: 220 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite trei fracții cu același numitor, cinci: două cincimi, cinci cincimi și opt cincimi. Fiecare bandă este împărțită în cinci părți egale. Ultima fracție are nevoie de două benzi.', s: { obiecte: CINCIMI(0), creta: [] } },
  { c: 'B', poza: 'arata', t: 'La două cincimi, numărătorul, doi, este mai mic decât numitorul, cinci. Am luat mai puțin decât un întreg, iar până la el mai lipsesc trei cincimi. Fracția se numește subunitară.', s: { obiecte: CINCIMI(1) } },
  { c: 'B', poza: 'arata', t: 'La cinci cincimi, numărătorul este egal cu numitorul. Am luat toate părțile, adică un întreg. Fracția se numește echiunitară și este egală cu unu.', s: { obiecte: CINCIMI(2) } },
  { c: 'B', poza: 'arata', t: 'La opt cincimi, numărătorul este mai mare decât numitorul. O bandă nu ajunge, așa că luăm încă una la fel. Avem un întreg și încă trei cincimi. Fracția se numește supraunitară.', s: { obiecte: CINCIMI(3) } },
  { c: 'B', q: { text: 'Cum este fracția 8/5 față de un întreg?', rostit: 'Cum este fracția opt cincimi față de un întreg?', var: ['mai mare', 'mai mică', 'egală'], corect: 'mai mare', bine: 'Bravo! Opt cincimi înseamnă o bandă întreagă și încă trei cincimi, deci mai mult decât un întreg.', rau: 'Un întreg are cinci cincimi. Opt cincimi înseamnă încă trei părți peste întreg, deci fracția este mai mare decât unu.' } },
  { c: 'B', poza: 'arata', t: 'Fracții echiunitare sunt multe: două doimi, trei treimi, șapte șeptimi, zece zecimi. Oricât de mare ar fi numitorul, dacă numărătorul este egal cu el, fracția este egală cu unu.', s: { obiecte: [desen('a', 2, 2, 110, 110, { forma: 'cerc' }), desen('b', 3, 3, 250, 110, { forma: 'cerc' }), desen('c', 7, 7, 390, 110, { forma: 'cerc' }), desen('d', 10, 10, 530, 110, { forma: 'cerc' })], creta: ['2/2 = 3/3 = 7/7 = 10/10 = 1'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Citim întâi numărătorul, apoi numele părților: doimi, treimi, pătrimi sau sferturi, cincimi, șesimi, șeptimi, optimi, noimi, zecimi. Atenție la numere: spunem două cincimi și douăsprezece zecimi.', s: { obiecte: [], creta: ['2/5 = două cincimi', '12/10 = douăsprezece zecimi', '7/4 = șapte pătrimi (sferturi)', '1/9 = o noime'], cretaY: 60 } },
  { c: 'B', q: { text: 'Cum se scrie cu cifre „unsprezece șeptimi”?', rostit: 'Cum se scrie cu cifre fracția unsprezece șeptimi?', var: ['11/7', '7/11', '11/17'], corect: '11/7', bine: 'Corect! Unsprezece este numărătorul și se scrie sus. Șeptimi ne spune că numitorul este șapte. Fracția este supraunitară.', rau: 'Numărul spus întâi, unsprezece, este numărătorul și stă sus. Numele părților, șeptimi, ne dă numitorul: șapte.' }, s: { creta: ['unsprezece șeptimi = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Fiecare dintre cele trei pătrate este împărțit în patru părți egale. Părțile luate sunt hașurate. Ce fracție vezi?', s: { obiecte: [desen('d1', 11, 4, 312, 120, { forma: 'patrat', has: true, s: 1.3 })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Fiecare pătrat are patru părți, deci numitorul este patru. Părțile hașurate sunt patru, încă patru și încă trei: unsprezece. Unsprezece pătrimi!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Unsprezece pătrimi este o fracție supraunitară: are doi întregi plini și încă trei pătrimi. Ai citit numitorul dintr-un singur pătrat, exact cum trebuie.', s: { obiecte: [desen('d1', 11, 4, 312, 120, { forma: 'patrat', has: true, s: 1.3 }), scris('f1', '11/4', 312, 260)] } },
  { c: 'B', q: { text: 'Ce fracție este colorată?', rostit: 'Fiecare cerc are trei părți egale. Ce fracție este colorată?', var: ['5/3', '5/6', '3/5'], corect: '5/3', bine: 'Bravo! O parte este o treime, iar colorate sunt cinci: cinci treimi, o fracție supraunitară.', rau: 'Un cerc are trei părți, deci numitorul este trei. Colorate sunt trei și încă două, adică cinci: cinci treimi.' }, s: { obiecte: [desen('d1', 5, 3, 312, 120, { forma: 'cerc', s: 1.3 })] } },
  { c: 'B', poza: 'arata', t: 'Fracțiile se arată și prin decupaje. Împăturim o foaie în două, apoi încă o dată în două. Când o desfacem, vedem patru părți egale. Le tăiem pe linii cu o foarfecă cu vârful rotunjit, cu grijă.', s: { obiecte: [desen('d1', 0, 4, 230, 130, { forma: 'patrat', s: 1.5 }), { k: 'fo', e: '✂️', m: 80, x: 460, y: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am decupat două foi, fiecare în patru sferturi. Am opt bucăți. Dacă iau șase bucăți, ce fracție am?' },
  { c: 'B', poza: 'arata', t: 'Întregul este o foaie, nu amândouă! O bucată este un sfert, deci ai șase sferturi, adică șase pătrimi. Fracția este supraunitară: o foaie întreagă și încă două sferturi.', s: { obiecte: [desen('d1', 6, 4, 250, 130, { forma: 'patrat', s: 1.3 }), scris('f1', '6/4', 500, 130)] } },
  { c: 'B', q: { text: 'Câte foi trebuie să decupezi în sferturi ca să ai 9/4?', rostit: 'Câte foi trebuie să decupezi în sferturi ca să poți lua nouă pătrimi?', var: [3, 2, 9], corect: 3, bine: 'Bravo! Două foi dau doar opt sferturi, nu ajung. Trei foi dau douăsprezece sferturi, din care iei nouă.', rau: 'O foaie dă patru sferturi, două foi dau opt. Pentru nouă sferturi ne trebuie a treia foaie.' }, s: { obiecte: [scris('f1', '9/4', 312, 120, { m: 50 })] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'gandeste', t: 'Prima capcană: numărăm numitorul din toate desenele. Aici sunt două benzi de câte șase părți și nouă părți colorate. Nu scriem nouă supra doisprezece! Numitorul îl citim dintr-un singur întreg: șase.', s: { obiecte: [desen('d1', 9, 6, 230, 110, { s: 1.1 }), { ...et('g', '9/12', 520, 80, '#fecaca', { m: 32 }), tai: true }, et('b', '9/6', 520, 160, '#bbf7d0', { m: 32 })] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: întregii trebuie să fie la fel de mari și împărțiți în același număr de părți egale. Dacă o pizza e tăiată în patru și alta în trei, feliile nu sunt la fel și nu le scriem într-o singură fracție.', s: { obiecte: [desen('d1', 4, 4, 200, 120, { forma: 'cerc', s: 1.2 }), desen('d2', 1, 3, 424, 120, { forma: 'cerc', s: 1.2 }), et('g', 'felii diferite: nu facem o fracție', 312, 270, '#fecaca')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unii copii cred că o fracție supraunitară este greșită, pentru că nu poți lua mai multe părți decât are întregul. Poți, dacă ai mai mulți întregi la fel!', s: { obiecte: [desen('d1', 12, 10, 312, 110, { s: 1.3 })] } },
  { c: 'B', q: { text: 'Mihai spune că 12/10 nu există, pentru că o ciocolată are doar 10 pătrățele. Are dreptate?', rostit: 'Mihai spune că fracția douăsprezece zecimi nu există, pentru că o ciocolată are doar zece pătrățele. Are dreptate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Luăm o ciocolată întreagă și încă două pătrățele din a doua ciocolată la fel: douăsprezece zecimi.', rau: 'Mihai greșește. Cu două ciocolate la fel putem lua zece pătrățele și încă două: douăsprezece zecimi, o fracție supraunitară.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Fracțiile supraunitare apar des în viață. Bunica a copt două plăcinte la fel și le-a tăiat pe fiecare în opt felii egale. La masă s-au mâncat treisprezece felii.', s: { obiecte: [desen('d1', 13, 8, 312, 120, { forma: 'cerc', s: 1.3 })] } },
  { c: 'B', q: { text: 'Ce fracție dintr-o plăcintă s-a mâncat?', rostit: 'Ce fracție dintr-o plăcintă s-a mâncat, dacă s-au mâncat treisprezece felii de câte o optime?', var: ['13/8', '13/16', '8/13'], corect: '13/8', bine: 'Bravo! Treisprezece optimi: o plăcintă întreagă și încă cinci optimi. Din a doua plăcintă au rămas trei felii.', rau: 'O felie este o optime dintr-o plăcintă, deci numitorul este opt. S-au mâncat treisprezece felii: treisprezece optimi.' } },
  { c: 'B', poza: 'arata', t: 'Și la ceas. O oră are patru sferturi de oră, de câte cincisprezece minute. Un film de șase sferturi de oră ține mai mult de o oră: șase ori cincisprezece fac nouăzeci de minute, adică o oră și jumătate.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 80, x: 312, y: 60 }], creta: ['o oră = 4 sferturi de oră', 'un sfert de oră = 15 minute', '6/4 de oră = 6 × 15 = 90 de minute'], cretaY: 130 } },
  { c: 'B', q: { text: 'Antrenamentul durează 5/4 de oră. Câte minute durează?', rostit: 'Antrenamentul durează cinci sferturi de oră. Câte minute durează?', var: [75, 54, 60], corect: 75, bine: 'Corect! Cinci sferturi de câte cincisprezece minute fac șaptezeci și cinci de minute: o oră și încă un sfert.', rau: 'Un sfert de oră are cincisprezece minute. Cinci ori cincisprezece fac șaptezeci și cinci de minute.' }, s: { creta: ['5/4 de oră = ? minute'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La final, sortăm fracțiile în cele trei familii. Nu trebuie să desenăm nimic: ne uităm doar la numărător și la numitor.', s: { obiecte: FAMILII, creta: [] } },
  { c: 'B', q: { text: 'Câte fracții sunt supraunitare: 2/9, 9/9, 13/9, 9/2?', rostit: 'Câte dintre fracțiile două noimi, nouă noimi, treisprezece noimi și nouă doimi sunt supraunitare?', var: [2, 1, 3], corect: 2, bine: 'Bravo! Treisprezece noimi și nouă doimi au numărătorul mai mare decât numitorul. Nouă noimi este echiunitară, iar două noimi, subunitară.', rau: 'Supraunitare sunt cele cu numărătorul mai mare: treisprezece noimi și nouă doimi. Nouă noimi este echiunitară, iar două noimi este subunitară.' }, s: { obiecte: [], creta: ['2/9   9/9   13/9   9/2'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Compar numărătorul cu numitorul și știu din ce familie este fracția. Dacă este supraunitară, desenez mai mulți întregi la fel.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre cele trei familii de fracții.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții subunitare, echiunitare, supraunitare', randuri: ['Numitorul, jos: în câte părți egale împărțim un întreg. Nu poate fi zero.', 'Subunitară: numărătorul e mai mic decât numitorul, mai puțin decât un întreg.', 'Echiunitară: numărătorul e egal cu numitorul, adică un întreg.', 'Supraunitară: numărătorul e mai mare, deci desenăm mai mulți întregi la fel.', 'Citim întâi numărătorul, apoi numele părților: șapte pătrimi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară numărătorul (sus) cu numitorul (jos). Numitorul îl citești dintr-un singur întreg.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Numitorul fracției 9/4 este…', 'Care este numitorul fracției nouă pătrimi?', 4, [9, 13], 'Numitorul stă jos, sub linia de fracție.'),
    b('5/5 este o fracție…', 'Ce fel de fracție este cinci cincimi?', 'echiunitară', ['subunitară', 'supraunitară']),
    b('Cum se scrie „șapte zecimi”?', 'Cum se scrie cu cifre fracția șapte zecimi?', '7/10', ['10/7', '1/7'], 'Numărul spus întâi este numărătorul și stă sus.'),
    // mediu
    e('Care fracție este supraunitară?', 'Care dintre aceste fracții este supraunitară?', '10/9', ['9/10', '9/9']),
    e('2 pizza la fel, a câte 6 felii. Se mănâncă 6 felii și încă 4. Ce fracție dintr-o pizza?', 'Sunt două pizza la fel, fiecare cu șase felii. Se mănâncă șase felii și încă patru. Ce fracție dintr-o pizza s-a mâncat?', '10/6', ['10/12', '6/10'], 'Întregul este o singură pizza: numitorul este șase.'),
    e('Ce numărător face fracția ?/8 supraunitară?', 'O fracție are numitorul opt. Care numărător o face supraunitară?', 9, [8, 7], 'Supraunitară: numărătorul mai mare decât numitorul.'),
    // de gândire
    e('Câte benzi de câte 5 părți îți trebuie ca să desenezi 12/5?', 'Câte benzi de câte cinci părți egale îți trebuie ca să desenezi douăsprezece cincimi?', 3, [2, 12], 'Două benzi au zece cincimi, nu ajung pentru douăsprezece.'),
    e('Un sfert de oră are 15 minute. Câte minute înseamnă 7/4 de oră?', 'Un sfert de oră are cincisprezece minute. Câte minute înseamnă șapte sferturi de oră?', 105, [74, 60], 'Înmulțește numărul de sferturi cu cincisprezece.'),
  ];
}
