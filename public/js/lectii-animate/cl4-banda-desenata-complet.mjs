// Limba și literatura română, clasa a IV-a (varianta Completă): banda desenată, pe larg – cele două limbaje (desenul
// arată, cuvintele spun); termenii: cadrul (caseta), banda, balonul de vorbire, de gândire și de strigăt, caseta
// povestitorului, onomatopeea, semnele desenate (becul, literele Z); ordinea de citire pe mai multe rânduri și a
// baloanelor din același cadru; din text în bandă (momentele devin cadre, replicile devin baloane, povestitorul
// devine casetă, ce se vede devine desen; balonul cu desen în loc de cuvinte); capcane: prea mult text, textul care
// repetă desenul, momentul lipsă și ordinea schimbată, scrierea corectă în baloane; aplicăm: din bandă în text, cu
// linia de dialog și verbele a spune, a întreba, a răspunde; schița cu creionul. Varianta De bază: cl4-banda-desenata.
// Benzi și texte originale: „Biscuiții dispăruți” și „Robotul din cutii”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-banda-desenata-complet', baza: 'cl4-banda-desenata', titlu: 'Banda desenată: desen și mesaje scrise', icon: '💬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-banda-desenata'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// O pagină cu patru cadre, pe două rânduri. Fiecare cadru: numărul, caseta povestitorului (nar), unul sau două
// baloane ([text, tip]; v = vorbire, g = gândire, s = strigăt), cuvântul-zgomot (ono) și desenul (e).
const CENTRE = [[160, 100], [464, 100], [160, 300], [464, 300]];
const BALON = { v: ['', '#ffffff'], g: ['💭 ', '#e0f2fe'], s: ['🗯️ ', '#fecaca'] };
function pagina(cadre, aprins = [], { numere = true } = {}) {
  // chenarele: câte un cartonaș gol, străveziu (două spații late), sub fiecare cadru
  const o = CENTRE.map(([x, y], i) => ({ k: `ch${i}`, w: '\u2003\u2003', box: true, bg: 'rgba(255,255,255,0.10)', m: 130, x, y }));
  cadre.forEach((c, i) => {
    const [x, y] = CENTRE[i];
    const lum = aprins.includes(i) ? { lumina: true } : {};
    if (numere) o.push({ k: `nr${i}`, w: String(i + 1), m: 18, c: '#fde68a', x: x - 132, y: y - 78 });
    if (c.nar) o.push({ k: `n${i}`, w: c.nar, box: true, bg: '#fde68a', m: 14, x, y: y - 74, ...lum });
    (c.bal || []).forEach(([t, tip], j) => o.push({ k: `b${i}${j}`, w: BALON[tip][0] + t, box: true, bg: BALON[tip][1], m: 15, x, y: y - 34 + j * 36, ...lum }));
    if (c.ono) o.push({ k: `o${i}`, w: c.ono, m: 22, c: '#fca5a5', x: x + 100, y: y + 44, ...lum });
    o.push({ k: `e${i}`, e: c.e, m: 48, x, y: y + 56, ...lum });
  });
  return o;
}
const BISC = [
  { nar: 'Sâmbătă, la bunica.', bal: [['Ce bine miroase!', 'v']], e: '👧👵🍪' },
  { nar: 'Peste o oră.', bal: [['UNDE SUNT BISCUIȚII?', 's']], e: '😲🍽️' },
  { nar: 'Sub masă.', bal: [['🍪🍪', 'g']], ono: 'LIP, LIP!', e: '🐶' },
  { bal: [['Fulg, tu erai!', 'v'], ['Facem alții, împreună.', 'v']], e: '😄🐶👵' },
];
const bisc = (aprins) => pagina(BISC, aprins);
const DOAR_DESEN = BISC.map((c) => ({ e: c.e }));
const FARA_DOI = [BISC[0], { e: '❓' }, BISC[2], BISC[3]];
const ROBOT = [
  { nar: 'Vineri, în clasă.', bal: [['Am făcut un robot!', 'v']], e: '👦🤖' },
  { bal: [['Of, s-a stricat!', 'v']], ono: 'BUF!', e: '😟📦' },
  { bal: [['Te ajut să-l repari?', 'v'], ['Da, mulțumesc!', 'v']], e: '👧👦' },
  { nar: 'După zece minute.', bal: [['E ca nou!', 'v']], e: '🤖🙌' },
];
const LIMBAJE = [
  { k: 'l1', e: '🎨', x: 160, y: 80, m: 70 },
  { k: 'l2', e: '✍️', x: 464, y: 80, m: 70 },
  ...coloanaCuv([['la', 'locul'], ['lb', 'personajele'], ['lc', 'ce fac ele']], 180, { m: 20, bg: '#bbf7d0' }, 60, 160),
  ...coloanaCuv([['lx', 'ce vorbesc'], ['ly', 'ce gândesc'], ['lz', 'când și unde']], 180, { m: 20, bg: '#bfdbfe' }, 60, 464),
];
const BALOANE = [
  { k: 't1', w: 'Ce bine miroase!', box: true, bg: '#ffffff', m: 22, l: 'de vorbire: codiță spre vorbitor', x: 312, y: 70 },
  { k: 't2', w: '💭 Oare cine a fost?', box: true, bg: '#e0f2fe', m: 22, l: 'de gândire: nor cu bulinuțe', x: 312, y: 190 },
  { k: 't3', w: '🗯️ UNDE SUNT BISCUIȚII?', box: true, bg: '#fecaca', m: 22, l: 'de strigăt: margine zimțată', x: 312, y: 310 },
];
const CASETE = [
  { k: 'cs0', w: 'Caseta povestitorului leagă cadrele:', m: 22, c: '#fde68a', x: 312, y: 60 },
  ...coloanaCuv([['cs1', 'Peste o oră.'], ['cs2', 'Între timp, în bucătărie.'], ['cs3', 'A doua zi.']], 140, { m: 24, bg: '#fde68a' }, 80),
];
const SEMNE = [
  ...[['s1', '💡', 'o idee'], ['s2', '💤', 'somn'], ['s3', '💦', 'efort'], ['s4', '❗', 'surpriză']].map(([k, e, l], i) => ({ k, e, l, m: 60, x: 90 + i * 148, y: 110 })),
  ...['POC!', 'BUF!', 'DING-DONG!'].map((w, i) => ({ k: `on${i}`, w, m: 30, c: '#fca5a5', x: 120 + i * 190, y: 280 })),
  { k: 'onl', w: 'onomatopee: cuvinte care imită sunete', m: 18, c: '#e0f2fe', x: 312, y: 350 },
];
const titluB = { k: 'tt', w: 'Biscuiții dispăruți', x: 312, y: 30, m: 24, c: '#fde68a' };
const TEXT_BISC = [titluB, ...coloanaCuv([
  ['r0', 'Sâmbătă, Mara a copt biscuiți cu bunica.'],
  ['r1', 'I-a lăsat pe o tavă, pe un scaun, la răcit.'],
  ['r2', 'Peste o oră, tava era goală!'],
  ['r3', '— Unde sunt biscuiții? a strigat Mara.'],
  ['r4', 'Sub masă, cățelul Fulg își lingea botul.'],
  ['r5', '— Fulg, tu erai! a râs Mara.'],
], 80, { m: 17 }, 54)];
const MOMENTE = [titluB, ...coloanaCuv([
  ['m1', 'cadrul 1: Mara și bunica coc biscuiți'],
  ['m2', 'cadrul 2: tava goală, Mara strigă'],
  ['m3', 'cadrul 3: Fulg, sub masă'],
  ['m4', 'cadrul 4: Mara râde, bunica o liniștește'],
], 100, { m: 19, bg: '#e0f2fe' }, 70)];
const DEVINE = [
  { k: 'h1', w: 'în text', m: 22, c: '#fde68a', x: 150, y: 50 },
  { k: 'h2', w: 'în bandă', m: 22, c: '#fde68a', x: 474, y: 50 },
  ...[['replica cu linie de dialog', 'balon'], ['povestitorul: când, unde', 'casetă'], ['ce se vede', 'desen'], ['un zgomot', 'onomatopee']].flatMap(([a, b], i) => [
    { k: `da${i}`, w: a, box: true, m: 18, x: 150, y: 120 + i * 75 },
    { k: `ds${i}`, w: '→', m: 28, c: '#fff', x: 330, y: 120 + i * 75 },
    { k: `db${i}`, w: b, box: true, bg: '#bbf7d0', m: 20, x: 474, y: 120 + i * 75 },
  ]),
];
const SCURT = [
  { k: 'x1', w: 'Mara s-a uitat pe tavă și a văzut că nu mai era niciun biscuit.', box: true, tai: true, m: 16, x: 312, y: 130 },
  { k: 'x2', w: '🗯️ UNDE SUNT BISCUIȚII?', box: true, bg: '#fecaca', m: 26, x: 312, y: 260 },
];
const REPETA = [
  { k: 'em', e: '😄🐶', x: 312, y: 90, m: 80 },
  { k: 'x1', w: 'Eu râd.', box: true, tai: true, m: 26, x: 200, y: 260 },
  { k: 'x2', w: 'Fulg, tu erai!', box: true, bg: '#bbf7d0', m: 26, x: 440, y: 260 },
];
const titluR = { k: 'tr', w: 'Robotul din cutii', x: 312, y: 30, m: 24, c: '#fde68a' };
const TEXT_ROBOT = [titluR, ...coloanaCuv([
  ['q0', 'Vineri, în clasă, Matei a construit un robot din cutii.'],
  ['q1', '— Am făcut un robot! a spus el, încântat.'],
  ['q2', 'Deodată, robotul a căzut cu zgomot și s-a stricat.'],
  ['q3', '— Te ajut să-l repari? a întrebat Ioana.'],
  ['q4', '— Da, mulțumesc! a răspuns Matei.'],
], 85, { m: 17 }, 62)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm pe larg cu banda desenată. Aflăm cum se numește fiecare parte a ei, cum transformăm o poveste în bandă și cum povestim apoi o bandă în scris.' },
  { c: 'C', poza: 'gandeste', t: 'Am citit benzi desenate, dar n-am făcut niciodată una. E greu?' },
  { c: 'B', poza: 'arata', t: 'Nu e greu, dacă știi secretul: banda desenată îmbină două limbaje. Desenul arată locul, personajele și ce fac ele. Cuvintele scrise spun ce vorbesc, ce gândesc și ce nu se vede, cum ar fi ziua sau ora.', s: { obiecte: LIMBAJE } },
  { c: 'B', q: { text: 'Ce arată mai bine desenul decât cuvintele?', rostit: null, var: ['cum arată personajul', 'ce zi este', 'ce gândește personajul'], corect: 'cum arată personajul', bine: 'Corect! O față mirată sau o haină roșie se văd dintr-o privire. Ziua și gândurile nu se văd, așa că le scriem.', rau: 'Ziua și gândurile nu se văd, de aceea le scriem. Desenul arată dintr-o privire cum arată personajul.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, termenii. Cadrul, numit și casetă, este un desen într-un chenar. El arată un singur moment din poveste. Mai multe cadre, puse în ordine, formează banda.', s: { obiecte: pagina(DOAR_DESEN) } },
  { c: 'B', poza: 'arata', t: 'Pe o pagină, cadrele stau adesea pe mai multe rânduri. Citim primul rând de la stânga la dreapta. Apoi coborâm la rândul de dedesubt și o luăm iar de la stânga, ca la scris.', s: { obiecte: pagina(DOAR_DESEN, [0, 1]) } },
  { c: 'B', q: { text: 'Am citit cadrul din dreapta, sus. Care cadru urmează?', rostit: null, var: ['cel din stânga, jos', 'cel din dreapta, jos', 'cel din stânga, sus'], corect: 'cel din stânga, jos', bine: 'Bravo! Coborâm la rândul următor și începem iar din stânga. Cadrul trei este jos, în stânga.', rau: 'Ca la scris: după capătul rândului coborâm și începem iar din stânga. Urmează cadrul din stânga, jos.' }, s: { obiecte: pagina(DOAR_DESEN, [1]) } },
  { c: 'B', poza: 'arata', t: 'Acum, baloanele. Balonul de vorbire are o codiță spre cel care vorbește. Balonul de gândire seamănă cu un nor și are bulinuțe. Balonul de strigăt are marginea zimțată, ca un fulger, și litere mari.', s: { obiecte: BALOANE } },
  { c: 'B', poza: 'arata', t: 'Caseta povestitorului este dreptunghiulară și stă de obicei sus, în colțul cadrului. Ea leagă cadrele între ele și spune ce nu poate spune un personaj: când, unde, cât timp a trecut.', s: { obiecte: CASETE } },
  { c: 'B', poza: 'arata', t: 'Cuvintele care imită sunete se numesc onomatopee: poc, buf, ding-dong. Le scriem mare, chiar în desen, nu în balon. Iar unele semne desenate spun și ele ceva: un bec aprins arată o idee, iar câteva litere Z arată somnul.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Matei doarme adânc. Ce desenăm deasupra capului lui?', rostit: null, var: ['câteva litere Z', 'un bec aprins', 'un semn al întrebării'], corect: 'câteva litere Z', bine: 'Corect! Literele Z sunt semnul desenat pentru somn. Becul aprins l-am păstra pentru o idee.', rau: 'Becul aprins înseamnă o idee, iar semnul întrebării, o nedumerire. Pentru somn desenăm câteva litere Z.' }, s: { obiecte: SEMNE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum transformăm o poveste în bandă desenată. Citește întâi povestea mea, Biscuiții dispăruți.', s: { obiecte: TEXT_BISC } },
  { c: 'B', poza: 'arata', t: 'Primul pas: împărțim povestea în momente. Fiecare moment devine un cadru. Avem patru: biscuiții copți, tava goală, Fulg sub masă și finalul vesel.', s: { obiecte: MOMENTE } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: hotărâm ce devine fiecare parte a textului. Replicile intră în baloane. Ce spune povestitorul despre timp și loc intră în casete. Ce se vede nu mai scriem, ci desenăm. Iar zgomotele devin onomatopee.', s: { obiecte: DEVINE } },
  { c: 'B', q: { text: 'Rândul „Sub masă, cățelul Fulg își lingea botul.” devine în bandă…', rostit: 'Rândul în care cățelul Fulg își lingea botul, sub masă, ce devine în bandă?', var: ['un desen', 'un balon de vorbire', 'un titlu'], corect: 'un desen', bine: 'Corect! Ce se vede, desenăm: cățelul sub masă, cu limba scoasă. Putem adăuga doar o casetă scurtă: Sub masă.', rau: 'Fulg nu spune nimic, iar fapta lui se vede. Ce se vede, desenăm. Cel mult, adăugăm o casetă: Sub masă.' }, s: { obiecte: cu(TEXT_BISC, 'r4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Mara a strigat: Unde sunt biscuiții? În ce balon scriem replica?', rostit: null, var: ['în balonul de strigăt', 'în balonul de gândire', 'în caseta povestitorului'], corect: 'în balonul de strigăt', bine: 'Bravo! Verbul a strigat e indiciul. Balonul cu margine zimțată și literele mari arată că Mara strigă.', rau: 'Textul spune că Mara a strigat. Pentru strigăt folosim balonul cu margine zimțată, cu litere mari.' }, s: { obiecte: cu(TEXT_BISC, 'r3', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Iată banda gata. Privește al treilea cadru: Fulg nu vorbește, dar are un balon de gândire cu doi biscuiți desenați. Uneori balonul conține un desen, nu cuvinte, și tot îl înțelegem.', s: { obiecte: bisc([2]) } },
  { c: 'C', poza: 'gandeste', t: 'În ultimul cadru vorbesc două personaje, Mara și bunica. Care balon îl citesc întâi?', s: { obiecte: bisc([3]) } },
  { c: 'B', poza: 'arata', t: 'Întâi pe cel de sus, apoi pe cel de dedesubt. Cine vorbește primul are balonul mai sus și mai la stânga. Așa, dialogul se citește în ordinea bună: Mara râde, iar bunica îi propune să facă alții.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prea mult text. Dacă balonul se umple de rânduri, nu mai rămâne loc pentru desen, iar banda devine o pagină de carte. În balon scriem o propoziție, cel mult două.', s: { obiecte: SCURT } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: textul care repetă desenul. Dacă se vede că Mara râde, nu scriem în balon: Eu râd. Scriem ce nu se vede: Fulg, tu erai!', s: { obiecte: REPETA } },
  { c: 'B', q: { text: 'Desenul o arată pe bunica scoțând tava din cuptor. Ce replică e mai bună pentru balonul ei?', rostit: null, var: ['Gata, s-au rumenit!', 'Eu scot tava din cuptor.'], corect: 'Gata, s-au rumenit!', bine: 'Bravo! Replica spune ce nu se vede: că biscuiții sunt gata. Că bunica scoate tava, arată desenul.', rau: 'Că bunica scoate tava se vede în desen. În balon scriem ceva nou: Gata, s-au rumenit!' }, s: { obiecte: [{ k: 'em', e: '👵🍪', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: momentul lipsă. Dacă sărim cadrul cu tava goală, cititorul nu află că biscuiții au dispărut, iar finalul nu mai are haz. Între două cadre vecine trebuie să existe o legătură.', s: { obiecte: pagina(FARA_DOI, [1]) } },
  { c: 'B', q: { text: 'Ce s-ar întâmpla dacă am pune cadrul cu Fulg sub masă chiar la început?', rostit: null, var: ['am ști dinainte cine e hoțul', 'nimic nu s-ar schimba', 'banda ar fi mai lungă'], corect: 'am ști dinainte cine e hoțul', bine: 'Exact! Surpriza s-ar pierde. Ordinea cadrelor păstrează ordinea întâmplărilor.', rau: 'Dacă vedem din primul cadru cățelul cu biscuiții, aflăm dinainte cine e hoțul. Ordinea cadrelor contează.' }, s: { obiecte: bisc([2]) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: scrierea. Și în baloane scriem corect, cu diacritice și cu semnele de punctuație. Semnul întrebării arată o întrebare, iar semnul exclamării, un strigăt sau o mirare. Literele mari le păstrăm pentru strigăte și onomatopee.', s: { obiecte: bisc([1, 3]) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum drumul invers: povestim în scris o bandă. Iată banda Robotul din cutii. Citește cadrele în ordine, apoi baloanele din fiecare cadru.', s: { obiecte: pagina(ROBOT) } },
  { c: 'B', poza: 'arata', t: 'Când povestim, casetele devin începuturi de propoziție: Vineri, în clasă. Baloanele devin replici cu linie de dialog. După replică spunem cine a vorbit și cum: a spus, a întrebat, a răspuns, a exclamat.', s: { obiecte: cu(TEXT_ROBOT.slice(0, 3), ['q0', 'q1'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Balonul Ioanei este o întrebare: Te ajut să-l repari? Ce scriem după replică?', rostit: null, var: ['a întrebat Ioana', 'a răspuns Matei', 'a strigat robotul'], corect: 'a întrebat Ioana', bine: 'Bravo! Replica se termină cu semnul întrebării, deci Ioana a întrebat. Verbul potrivit ajută cititorul.', rau: 'Ioana pune o întrebare, deci scriem: a întrebat Ioana. Robotul nu vorbește, iar Matei îi răspunde abia după aceea.' }, s: { obiecte: pagina(ROBOT, [2]) } },
  { c: 'B', q: { text: 'Cum povestim onomatopeea „BUF!” din cadrul doi?', rostit: 'Cum povestim zgomotul scris mare în cadrul doi?', var: ['Robotul a căzut cu zgomot.', 'Robotul a spus: Buf!'], corect: 'Robotul a căzut cu zgomot.', bine: 'Corect! Robotul nu vorbește. Onomatopeea devine o propoziție care spune ce s-a întâmplat și ce s-a auzit.', rau: 'Buf nu este o replică a robotului, ci un zgomot. În text spunem: robotul a căzut cu zgomot.' }, s: { obiecte: pagina(ROBOT, [1]) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Banda arată, iar textul povestește. Pot trece de la una la alta.', s: { obiecte: TEXT_ROBOT } },
  { c: 'B', poza: 'bucuros', t: 'Un ultim sfat de desenator: fă întâi o schiță cu creionul. Trasează chenarele, desenează personajele simplu și scrie textul în baloane înainte să le conturezi, ca să încapă.', s: { obiecte: pagina(ROBOT, [0, 1, 2, 3]) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știi acum despre banda desenată.', s: { obiecte: [], card: { titlu: '⭐ Banda desenată', randuri: ['Cadrele, puse în ordine, spun povestea.', 'Citim de la stânga la dreapta, apoi rândul de jos.', 'Baloane: de vorbire, de gândire, de strigăt.', 'Caseta leagă cadrele; onomatopeea imită sunete.', 'Scriem scurt și corect; restul îl spune desenul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Banda desenată îmbină desenul cu textul din baloane și casete.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce formează mai multe cadre puse în ordine?', null, 'o bandă desenată', ['un balon', 'o onomatopee'], 'Fiecare cadru arată un moment din poveste.'),
    b('Ce balon are marginea zimțată și litere mari?', null, 'balonul de strigăt', ['balonul de gândire', 'balonul de vorbire']),
    b('Ce este cuvântul „Buf!”?', 'Ce este cuvântul buf?', 'o onomatopee', ['un titlu', 'o casetă'], 'Onomatopeea imită un sunet.'),
    // mediu
    e('Pe o pagină cu două rânduri de cadre, ce citim după ultimul cadru de sus?', null, 'primul cadru de jos', ['ultimul cadru de jos', 'primul cadru de sus'], 'Citim ca la scris: coborâm și începem iar din stânga.'),
    e('Un bec aprins deasupra unui personaj ce arată?', null, 'are o idee', ['îi este frig', 'doarme'], 'Semnele desenate spun și ele ceva.'),
    e('Unde scriem: Între timp, la bunica?', null, 'în caseta povestitorului', ['în balonul de gândire', 'în balonul de strigăt'], 'Caseta spune când și unde și leagă cadrele.'),
    // de gândire
    e('Desenul arată un copil care plânge. Ce replică e mai bună pentru balonul lui?', null, 'Mi-am pierdut cheia!', ['Eu plâng acum.', 'Copilul plânge.'], 'În balon scriem ce nu se vede în desen.'),
    e('În ultimul cadru, personajul e ud leoarcă, dar cititorul nu înțelege de ce. Ce lipsește?', null, 'cadrul în care plouă', ['un titlu mai lung', 'mai multe onomatopee'], 'Între cadre trebuie să existe o legătură; niciun moment important nu lipsește.'),
  ];
}
