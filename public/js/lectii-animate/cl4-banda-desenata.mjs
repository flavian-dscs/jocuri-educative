// Limba și literatura română, clasa a IV-a: banda desenată – o poveste spusă printr-un șir de desene (cadre), în
// ordine, de la stânga la dreapta; cuvintele scrise: balonul de vorbire (cu codiță spre vorbitor), balonul de
// gândire, caseta povestitorului (când, unde), cuvintele care imită zgomote; textul din balon e scurt, desenul spune
// restul; facem o bandă în cinci pași (întâmplarea, cadrele, desenul, baloanele, verificarea). Benzi originale:
// „Zmeul lui Sorin” și „Unde sunt ghetele?”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-banda-desenata', titlu: 'Banda desenată: desen și mesaje scrise', icon: '💬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-banda-desenata'] };
export const CAPITOLE = ['Pornim', 'Ce are o bandă', 'Baloanele', 'Facem o bandă', 'Regula'];

// O bandă cu trei cadre, una lângă alta. Fiecare cadru: caseta povestitorului (nar), balonul (bal; tip g = gândire),
// cuvântul-zgomot (ono) și desenul (e). „aprins” = cadrele puse în lumină.
const XS = [108, 312, 516];
const BALON = { v: '#ffffff', g: '#e0f2fe' };
function banda(titlu, cadre, aprins = []) {
  const o = [{ k: 'bt', w: titlu, x: 312, y: 26, m: 22, c: '#fde68a' }];
  // chenarele: câte un cartonaș gol, străveziu, sub fiecare cadru
  XS.forEach((x, i) => o.push({ k: `ch${i}`, w: '\u2003', box: true, bg: 'rgba(255,255,255,0.10)', m: 160, x, y: 190 }));
  cadre.forEach((c, i) => {
    const x = XS[i];
    const lum = aprins.includes(i) ? { lumina: true } : {};
    if (c.nar) o.push({ k: `n${i}`, w: c.nar, box: true, bg: '#fde68a', m: 15, x, y: 106, ...lum });
    if (c.bal) o.push({ k: `b${i}`, w: (c.tip === 'g' ? '💭 ' : '') + c.bal, box: true, bg: BALON[c.tip || 'v'], m: 16, x, y: 150, ...lum });
    if (c.ono) o.push({ k: `o${i}`, w: c.ono, m: 24, c: '#fca5a5', x, y: 188, ...lum });
    o.push({ k: `e${i}`, e: c.e, m: c.m || 46, x, y: 248, l: `cadrul ${i + 1}`, ...lum });
  });
  return o;
}
const ZMEU = [
  { nar: 'Duminică, în parc.', bal: 'Ce vânt bun!', e: '🧒🪁' },
  { bal: 'Vai, zmeul meu!', ono: 'FÂȘȘ!', e: '😮🌳' },
  { bal: 'Îl aduc eu!', e: '👴🪜🧒', m: 40 },
];
const zmeu = (aprins) => banda('Zmeul lui Sorin', ZMEU, aprins);
const DEF = [
  { k: 'd1', e: '🖼️', x: 150, y: 110, m: 80 },
  { k: 'd2', e: '💬', x: 474, y: 110, m: 80 },
  { k: 'd3', w: 'cadrul: un desen în chenar', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 230 },
  { k: 'd4', w: 'balonul: ce spune personajul', box: true, bg: '#ffffff', m: 20, x: 474, y: 230 },
  { k: 'd5', w: 'Banda desenată: o poveste în desene puse în ordine.', box: true, bg: '#fde68a', m: 20, x: 312, y: 330 },
];
const TIPURI = [
  { k: 't1', w: 'Ce vânt bun!', box: true, bg: '#ffffff', m: 22, l: 'balon de vorbire', x: 312, y: 70 },
  { k: 't2', w: '💭 Oare îl mai prind?', box: true, bg: '#e0f2fe', m: 22, l: 'balon de gândire', x: 312, y: 175 },
  { k: 't3', w: 'Duminică, în parc.', box: true, bg: '#fde68a', m: 22, l: 'caseta povestitorului', x: 312, y: 280 },
  { k: 't4', w: 'FÂȘȘ!', m: 34, c: '#fca5a5', l: 'zgomotul', x: 312, y: 365 },
];
const SCURT = [
  { k: 'x1', w: 'Sorin este foarte supărat că zmeul lui s-a agățat în copac.', box: true, tai: true, m: 17, x: 312, y: 130 },
  { k: 'x2', w: 'Vai, zmeul meu!', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 260 },
];
const PASII = coloanaCuv([
  ['p1', '1. Aleg o întâmplare scurtă: început, mijloc, sfârșit.'],
  ['p2', '2. O împart în momente: un moment, un cadru.'],
  ['p3', '3. Desenez locul și personajele.'],
  ['p4', '4. Scriu baloanele și casetele.'],
  ['p5', '5. Verific ordinea și scrierea.'],
], 60, { m: 18, bg: '#e0f2fe' }, 70);
const GHETE_GOL = [
  { nar: '…', bal: '…', e: '🧒🛏️' },
  { bal: 'Hi, hi!', tip: 'g', e: '🐶🧺' },
  { bal: '…', ono: 'HAM!', e: '🧒👟🐶', m: 40 },
];
const ghete = (cadre, aprins) => banda('Unde sunt ghetele?', cadre, aprins);
const GHETE_1 = [{ ...GHETE_GOL[0], nar: 'Luni dimineață.', bal: 'Unde sunt ghetele?' }, { bal: 'Hi, hi!', tip: 'g', e: '🐶🧺' }, GHETE_GOL[2]];
const GHETE_PE_JUM = [{ ...GHETE_1[0], bal: '…' }, GHETE_1[1], GHETE_1[2]];
const GHETE_2 = [GHETE_1[0], GHETE_1[1], { ...GHETE_GOL[2], bal: 'Aha, tu erai!' }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem o bandă desenată: o poveste spusă prin desene și prin cuvinte scrise.' },
  { c: 'C', poza: 'gandeste', t: 'Ca în revistele în care personajele vorbesc în niște bule?' },
  { c: 'B', poza: 'arata', t: 'Exact. Banda desenată este o poveste spusă printr-un șir de desene, puse în ordine. Fiecare desen stă într-un chenar și se numește cadru. Ce spun personajele scriem în baloane.', s: { obiecte: DEF } },

  // Ce are o bandă
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată o bandă făcută de mine: Zmeul lui Sorin. Are trei cadre. Le citim de la stânga la dreapta, ca rândurile dintr-o carte.', s: { obiecte: zmeu() } },
  { c: 'B', poza: 'arata', t: 'Primul cadru. Sus, în caseta galbenă, scrie: Duminică, în parc. Aici vorbește povestitorul și ne spune când și unde. Sorin înalță zmeul și spune: Ce vânt bun!', s: { obiecte: zmeu([0]) } },
  { c: 'B', poza: 'arata', t: 'Al doilea cadru. Vântul smulge zmeul și îl agață într-un copac. Sorin strigă: Vai, zmeul meu! Ai văzut cuvântul scris mare, cu roșu?', s: { obiecte: zmeu([1]) } },
  { c: 'B', q: { text: 'Ce arată cuvântul „FÂȘȘ!” din al doilea cadru?', rostit: 'Ce arată cuvântul scris mare, cu roșu, din al doilea cadru?', var: ['un zgomot', 'numele lui Sorin', 'titlul benzii'], corect: 'un zgomot', bine: 'Corect! Este zgomotul vântului care smulge zmeul. Asemenea cuvinte imită sunete și le scriem mare, chiar în desen.', rau: 'Nu e un nume și nici titlul. Este zgomotul vântului: un cuvânt care imită un sunet, scris mare, chiar în desen.' }, s: { obiecte: cu(zmeu(), 'o1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea cadru. Bunicul vine cu o scară și spune: Îl aduc eu! Am aflat o poveste întreagă din trei desene și câteva cuvinte.', s: { obiecte: zmeu([2]) } },
  { c: 'B', q: { text: 'În ce ordine citim cadrele unei benzi?', rostit: null, var: ['de la stânga la dreapta', 'de la dreapta la stânga', 'în ce ordine vrem'], corect: 'de la stânga la dreapta', bine: 'Bravo! Ca în carte: de la stânga la dreapta, iar dacă sunt mai multe rânduri de cadre, de sus în jos.', rau: 'Cadrele se citesc ca rândurile din carte: de la stânga la dreapta. Altfel povestea s-ar amesteca.' }, s: { obiecte: zmeu() } },

  // Baloanele
  { cap: 2, c: 'B', poza: 'arata', t: 'Balonul de vorbire are o codiță care arată spre personajul care vorbește. Balonul de gândire seamănă cu un nor și are bulinuțe în loc de codiță. În el scriem ce gândește personajul, fără să spună cu voce tare.', s: { obiecte: TIPURI } },
  { c: 'B', q: { text: 'Sorin se întreabă în gând: Oare îl mai prind? Unde scriem asta?', rostit: null, var: ['în balonul de gândire', 'în balonul de vorbire', 'în titlu'], corect: 'în balonul de gândire', bine: 'Corect! Sorin nu vorbește, doar se gândește. Gândul stă în balonul ca un nor, cu bulinuțe.', rau: 'Sorin nu spune cu voce tare, doar se gândește. Pentru gânduri folosim balonul de gândire, ca un nor.' }, s: { obiecte: TIPURI } },
  { c: 'C', poza: 'gandeste', t: 'Și caseta galbenă de sus? E tot un balon?' },
  { c: 'B', poza: 'arata', t: 'Nu, caseta este a povestitorului, nu a unui personaj. În ea scriem scurt când sau unde se petrece ceva. De exemplu: A doua zi. Seara, acasă. Între timp, la școală.', s: { obiecte: cu(TIPURI, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Textul din balon este scurt, o propoziție sau două. Restul îl spune desenul. Nu scriem că Sorin e supărat, pentru că se vede pe fața lui. Scriem doar ce strigă el.', s: { obiecte: SCURT } },
  { c: 'B', q: { text: 'Care replică se potrivește mai bine într-un balon?', rostit: null, var: ['Hai la joacă!', 'Atunci Mara s-a gândit că ar fi bine să meargă la joacă cu prietenii ei.'], corect: 'Hai la joacă!', bine: 'Bravo! Replica e scurtă și vie, ca o vorbă spusă. Ce face Mara va arăta desenul.', rau: 'Al doilea text e prea lung pentru un balon și sună ca o povestire. În balon scriem scurt, ca o vorbă spusă: Hai la joacă!' } },

  // Facem o bandă
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum facem împreună o bandă. Avem cinci pași: alegem întâmplarea, o împărțim în momente, desenăm, scriem baloanele și verificăm.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Întâmplarea mea: Andrei își caută ghetele înainte de școală. Cățelul Bobi le-a ascuns în coșul lui. În al doilea cadru, Bobi chicotește în gând. Primul și al treilea cadru au baloanele goale.', s: { obiecte: ghete(GHETE_GOL) } },
  { c: 'B', q: { text: 'Ce scriem în caseta povestitorului din primul cadru?', rostit: null, var: ['Luni dimineață.', 'Aha, tu erai!', 'Ham, ham!'], corect: 'Luni dimineață.', bine: 'Bravo! Caseta spune când se petrece întâmplarea. Celelalte sunt replici ale personajelor.', rau: 'Caseta este a povestitorului și spune când sau unde. Luni dimineață. Celelalte sunt replici de balon.' }, s: { obiecte: cu(ghete(GHETE_GOL), 'n0', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce spune Andrei în primul cadru, în timp ce caută sub pat?', rostit: null, var: ['Unde sunt ghetele?', 'Ce vânt bun!', 'Hi, hi!'], corect: 'Unde sunt ghetele?', bine: 'Corect! Andrei caută, deci întreabă. Semnul întrebării arată că e o întrebare.', rau: 'Andrei își caută ghetele, deci întreabă: Unde sunt ghetele? Hi, hi este gândul lui Bobi.' }, s: { obiecte: cu(ghete(GHETE_PE_JUM), 'b0', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'În ultimul cadru, Andrei găsește ghetele în coșul lui Bobi și spune: Aha, tu erai! Iar Bobi face: Ham!', s: { obiecte: ghete(GHETE_2, [2]) } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Acum verificăm. Cadrele sunt în ordine? Fiecare codiță arată spre cine vorbește? Am pus semnul întrebării și semnul exclamării? Ele dau viață baloanelor.', s: { obiecte: ghete(GHETE_2) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem o bandă desenată.', s: { obiecte: [], card: { titlu: '⭐ Banda desenată', randuri: ['O poveste în desene puse în ordine: cadrele.', 'Citim cadrele de la stânga la dreapta.', 'Balonul de vorbire: ce spune. Balonul de gândire: ce gândește.', 'Caseta povestitorului spune când și unde.', 'Scriem scurt; restul îl spune desenul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Banda desenată îmbină desenul cu textul scris în baloane și casete.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește un desen din banda desenată, pus într-un chenar?', null, 'cadru', ['balon', 'titlu']),
    e('Unde scriem ce spune un personaj?', null, 'în balonul de vorbire', ['în caseta povestitorului', 'sub bandă'], 'Codița balonului arată spre cel care vorbește.'),
    e('Cum arată balonul de gândire?', null, 'ca un nor, cu bulinuțe', ['ca o săgeată', 'ca o stea'], 'Balonul de gândire are bulinuțe în loc de codiță.'),
    e('Ce scriem în caseta povestitorului?', null, 'A doua zi.', ['Ham, ham!', 'Ajută-mă!'], 'Caseta spune când sau unde se petrece întâmplarea.'),
    e('Care cuvânt imită un zgomot?', null, 'Poc!', ['Mulțumesc!', 'Mâine'], 'Cuvintele care imită sunete se scriu mare, chiar în desen.'),
    e('De ce scriem puțin în baloane?', null, 'restul îl arată desenul', ['nu știm să scriem', 'baloanele sunt urâte'], 'Desenul și cuvintele lucrează împreună.'),
  ];
}
