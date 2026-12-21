// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre banda desenată – ce știm deja
// (părțile unei întâmplări, dialogul cu linie de dialog, semnul întrebării și al exclamării); ce este banda desenată
// (desenul arată, cuvintele spun; cadrul sau caseta, titlul); cadrele și ordinea de citire (pe rânduri, baloanele din
// același cadru); baloanele de vorbire, de gândire, de strigăt și de șoaptă, caseta povestitorului, textul scurt;
// onomatopeele și semnele desenate, cadrul de aproape și de departe; din text în bandă; capcane (textul care repetă
// desenul, momentul lipsă, codița greșită); aplicăm: din bandă în text și pașii realizării unei benzi.
// Programa: CS 4.4, „realizarea unei benzi, îmbinând desenul cu mesajele scrise”. Benzi și texte originale:
// „Omul de zăpadă”, „Mărul din vârf” și „Umbrela”, de Bipo. Variantele De bază și Completă: cl4-banda-desenata(-complet).
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-banda-desenata-integral', baza: 'cl4-banda-desenata', titlu: 'Banda desenată: desen și mesaje scrise', icon: '💬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-banda-desenata'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este banda desenată', 'Cadrele și ordinea', 'Baloane și casete', 'Onomatopee și semne', 'Din text în bandă', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const GALBEN = '#fde68a', ALBASTRU = '#bfdbfe', VERDE = '#bbf7d0', ROSU = '#fecaca';
// O pagină cu patru cadre, pe două rânduri. Fiecare cadru: numărul, caseta povestitorului (nar), unul sau două
// baloane ([text, tip]; v = vorbire, g = gândire, s = strigăt), cuvântul-zgomot (ono) și desenul (e).
const CENTRE = [[160, 100], [464, 100], [160, 300], [464, 300]];
const BALON = { v: ['', '#ffffff'], g: ['💭 ', '#e0f2fe'], s: ['🗯️ ', ROSU] };
function pagina(cadre, aprins = []) {
  const o = CENTRE.map(([x, y], i) => ({ k: `ch${i}`, w: '\u2003\u2003', box: true, bg: 'rgba(255,255,255,0.10)', m: 130, x, y }));
  cadre.forEach((c, i) => {
    const [x, y] = CENTRE[i];
    const lum = aprins.includes(i) ? { lumina: true } : {};
    o.push({ k: `nr${i}`, w: String(i + 1), m: 18, c: GALBEN, x: x - 132, y: y - 78 });
    if (c.nar) o.push({ k: `n${i}`, w: c.nar, box: true, bg: GALBEN, m: 14, x, y: y - 74, ...lum });
    (c.bal || []).forEach(([t, tip], j) => o.push({ k: `b${i}${j}`, w: BALON[tip][0] + t, box: true, bg: BALON[tip][1], m: 15, x, y: y - 34 + j * 36, ...lum }));
    if (c.ono) o.push({ k: `o${i}`, w: c.ono, m: 22, c: '#fca5a5', x: x + 100, y: y + 44, ...lum });
    o.push({ k: `e${i}`, e: c.e, m: 48, x, y: y + 56, ...lum });
  });
  return o;
}
const OM = [
  { nar: 'Dimineața, în curte.', bal: [['A nins mult!', 'v']], e: '👦❄️🏠' },
  { bal: [['Facem un om de zăpadă?', 'v'], ['Da! Eu aduc nasul.', 'v']], e: '👦⛄👧' },
  { nar: 'Peste o oră.', bal: [['Ce morcov gustos!', 'g']], ono: 'HAP!', e: '🐶🥕' },
  { bal: [['BOBI, NASUL!', 's'], ['Îi punem un nasture!', 'v']], e: '👧⛄👦' },
];
const om = (aprins) => pagina(OM, aprins);
const DOAR_DESEN = OM.map((c) => ({ e: c.e }));
const LIMBAJE = [
  { k: 'l1', e: '🎨', l: 'desenul arată', x: 160, y: 75, m: 70 },
  { k: 'l2', e: '✍️', l: 'cuvintele spun', x: 464, y: 75, m: 70 },
  ...coloanaCuv([['la', 'locul'], ['lb', 'personajele'], ['lc', 'ce fac ele']], 190, { m: 20, bg: VERDE }, 60, 160),
  ...coloanaCuv([['lx', 'ce vorbesc'], ['ly', 'ce gândesc'], ['lz', 'când și unde']], 190, { m: 20, bg: ALBASTRU }, 60, 464),
];
const STIM = [
  { k: 's1', w: 'începutul', box: true, bg: ALBASTRU, m: 20, x: 110, y: 80 },
  { k: 's2', w: 'desfășurarea', box: true, bg: GALBEN, m: 20, x: 312, y: 80 },
  { k: 's3', w: 'sfârșitul', box: true, bg: VERDE, m: 20, x: 514, y: 80 },
  { k: 's4', w: '→', m: 26, c: '#fff', x: 211, y: 80 },
  { k: 's5', w: '→', m: 26, c: '#fff', x: 413, y: 80 },
];
const BALOANE = [
  { k: 't1', w: 'A nins mult!', box: true, bg: '#ffffff', m: 21, l: 'de vorbire: codiță spre vorbitor', x: 160, y: 80 },
  { k: 't2', w: '💭 Ce morcov gustos!', box: true, bg: '#e0f2fe', m: 21, l: 'de gândire: nor cu bulinuțe', x: 464, y: 80 },
  { k: 't3', w: '🗯️ BOBI, NASUL!', box: true, bg: ROSU, m: 21, l: 'de strigăt: margine zimțată', x: 160, y: 250 },
  { k: 't4', w: '┈ psst, vino încoace ┈', box: true, bg: '#f1f5f9', m: 18, l: 'de șoaptă: contur punctat', x: 464, y: 250 },
];
const CASETE = [
  { k: 'cs0', w: 'Caseta povestitorului spune:', m: 22, c: GALBEN, x: 312, y: 50 },
  ...coloanaCuv([['cs1', 'Dimineața, în curte.'], ['cs2', 'Peste o oră.'], ['cs3', 'Între timp, la școală.'], ['cs4', 'A doua zi.']], 115, { m: 22, bg: GALBEN }, 65),
];
const SCURT = [
  { k: 'x1', w: 'Ioana este foarte supărată că Bobi a fugit cu nasul omului de zăpadă.', box: true, tai: true, m: 16, x: 312, y: 120 },
  { k: 'x2', w: '🗯️ BOBI, NASUL!', box: true, bg: ROSU, m: 28, x: 312, y: 250 },
];
const SEMNE = [
  ...[['s1', '💡', 'o idee'], ['s2', '💤', 'somn'], ['s3', '💦', 'efort'], ['s4', '💨', 'viteză']].map(([k, e, l], i) => ({ k, e, l, m: 60, x: 90 + i * 148, y: 100 })),
  ...['POC!', 'BUF!', 'DING-DONG!'].map((w, i) => ({ k: `on${i}`, w, m: 30, c: '#fca5a5', x: 120 + i * 190, y: 260 })),
  { k: 'onl', w: 'onomatopee: cuvinte care imită sunete', m: 18, c: '#e0f2fe', x: 312, y: 330 },
];
const PLANURI = [
  { k: 'p1', e: '🏡🌳👦🐶', l: 'de departe: vedem locul', m: 70, x: 160, y: 130 },
  { k: 'p2', e: '😲', l: 'de aproape: vedem ce simte', m: 120, x: 464, y: 130 },
];
const titluM = { k: 'tt', w: 'Mărul din vârf', x: 312, y: 30, m: 24, c: GALBEN };
const TEXT_MAR = [titluM, ...coloanaCuv([
  ['r0', 'Sâmbătă, Ilinca și bunicul culegeau mere în livadă.'],
  ['r1', '— Cel mai frumos măr e chiar în vârf! a spus Ilinca.'],
  ['r2', 'Bunicul a adus o scară.'],
  ['r3', 'Deodată, mărul a căzut, buf, drept în coș.'],
  ['r4', '— Ce noroc! au râs amândoi.'],
], 85, { m: 17 }, 60)];
const MOMENTE = [titluM, ...coloanaCuv([
  ['m1', 'cadrul 1: Ilinca arată mărul din vârf'],
  ['m2', 'cadrul 2: bunicul aduce scara'],
  ['m3', 'cadrul 3: mărul cade în coș'],
  ['m4', 'cadrul 4: amândoi râd'],
], 100, { m: 19, bg: '#e0f2fe' }, 70)];
const DEVINE = [
  { k: 'h1', w: 'în text', m: 22, c: GALBEN, x: 150, y: 50 },
  { k: 'h2', w: 'în bandă', m: 22, c: GALBEN, x: 474, y: 50 },
  ...[['replica cu linie de dialog', 'balon'], ['povestitorul: când, unde', 'casetă'], ['ce se vede', 'desen'], ['un zgomot', 'onomatopee']].flatMap(([a, b], i) => [
    { k: `da${i}`, w: a, box: true, m: 18, x: 150, y: 120 + i * 75 },
    { k: `ds${i}`, w: '→', m: 28, c: '#fff', x: 330, y: 120 + i * 75 },
    { k: `db${i}`, w: b, box: true, bg: VERDE, m: 20, x: 474, y: 120 + i * 75 },
  ]),
];
const REPETA = [
  { k: 'em', e: '😄🍎👴', x: 312, y: 90, m: 80 },
  { k: 'x1', w: 'Noi râdem.', box: true, tai: true, m: 26, x: 200, y: 260 },
  { k: 'x2', w: 'Ce noroc!', box: true, bg: VERDE, m: 26, x: 440, y: 260 },
];
const FARA_CADRU = [
  { k: 'f1', e: '👧🍎🌳', l: 'cadrul 1', m: 60, x: 110, y: 140 },
  { k: 'f2', e: '❓', l: 'lipsește', m: 60, x: 312, y: 140, lumina: true },
  { k: 'f3', e: '😄🧺🍎', l: 'cadrul 3', m: 60, x: 514, y: 140 },
  { k: 'fl', w: 'Cum a ajuns mărul în coș?', m: 22, c: '#fca5a5', x: 312, y: 290 },
];
const UMBRELA = [
  { nar: 'Luni, la ieșirea din școală.', bal: [['Of, am uitat umbrela!', 'v']], e: '👧🏫' },
  { ono: 'PLIC, PLIC!', bal: [['Vine ploaia!', 's']], e: '🌧️😟' },
  { bal: [['Vino sub umbrela mea!', 'v'], ['Mă lași și pe mine?', 'v']], e: '👦☂️👧' },
  { nar: 'Acasă.', bal: [['Am un prieten bun!', 'g']], e: '😊🏠' },
];
const titluU = { k: 'tu', w: 'Umbrela', x: 312, y: 30, m: 24, c: GALBEN };
const TEXT_UMB = [titluU, ...coloanaCuv([
  ['u0', 'Luni, la ieșirea din școală, Ana și-a dat seama că și-a uitat umbrela.'],
  ['u1', 'Deodată, a început să plouă cu zgomot.'],
  ['u2', '— Vino sub umbrela mea! a spus Radu.'],
], 90, { m: 16 }, 62)];
const PASII = coloanaCuv([
  ['p1', '1. Aleg o întâmplare: început, desfășurare, sfârșit.'],
  ['p2', '2. O împart în momente: un moment, un cadru.'],
  ['p3', '3. Fac schița cu creionul: chenare, personaje, loc.'],
  ['p4', '4. Scriu baloanele, casetele și onomatopeele.'],
  ['p5', '5. Verific ordinea, codițele și scrierea.'],
], 60, { m: 17, bg: '#e0f2fe' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre banda desenată: ce este, din ce părți e făcută, cum o citim și cum o realizăm chiar noi.', s: { obiecte: [{ k: 'em', e: '💬', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu citesc benzi desenate în reviste. Dar cum se face una?' },
  { c: 'B', poza: 'bucuros', t: 'Secretul este că banda desenată îmbină desenul cu mesajele scrise. Până la sfârșitul lecției vei putea face singur una.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Orice întâmplare are un început, o desfășurare și un sfârșit. În banda desenată, le vom arăta prin desene puse în ordine.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi dialogul. În text, replica unui personaj începe cu linia de dialog. După replică spunem cine a vorbit: a spus, a întrebat, a strigat.', s: { obiecte: [], creta: ['— Ce frumos ninge! a spus Ana.', '— Ieșim afară? a întrebat Dan.'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Și semnele de punctuație. Semnul întrebării arată o întrebare. Semnul exclamării arată o strigare, o bucurie sau o mirare.', s: { creta: ['Unde ești?', 'Ce bucurie!'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cu ce semn începe, în text, replica unui personaj?', var: ['cu linia de dialog', 'cu virgula', 'cu două puncte'], corect: 'cu linia de dialog', bine: 'Bravo! Linia de dialog ne arată că vorbește un personaj.', rau: 'În text, replica începe cu linia de dialog. Așa știm că vorbește un personaj.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Care este ordinea părților unei întâmplări?', var: ['început, desfășurare, sfârșit', 'sfârșit, început, desfășurare', 'desfășurare, sfârșit, început'], corect: 'început, desfășurare, sfârșit', bine: 'Corect! Așa vom așeza și cadrele unei benzi.', rau: 'Orice întâmplare pornește de la un început, continuă cu desfășurarea și se încheie cu sfârșitul.' }, s: { obiecte: STIM } },

  // Ce este banda desenată
  { cap: 2, c: 'B', poza: 'arata', t: 'Banda desenată este o poveste spusă printr-un șir de desene puse în ordine, însoțite de cuvinte scrise. Desenul arată locul, personajele și ce fac ele. Cuvintele spun ce vorbesc, ce gândesc și ce nu se vede.', s: { obiecte: LIMBAJE } },
  { c: 'B', poza: 'arata', t: 'Fiecare desen stă într-un chenar și se numește cadru sau casetă. Un cadru arată un singur moment din poveste. Deasupra benzii scriem titlul.', s: { obiecte: pagina(DOAR_DESEN) } },
  { c: 'B', q: { text: 'Ce arată mai bine desenul decât cuvintele?', var: ['cum arată locul', 'ce gândește personajul', 'ce zi este'], corect: 'cum arată locul', bine: 'Corect! Locul se vede dintr-o privire. Ziua și gândurile nu se văd, așa că le scriem.', rau: 'Ziua și gândurile nu se văd, de aceea le scriem. Desenul arată dintr-o privire cum arată locul.' }, s: { obiecte: LIMBAJE } },
  { c: 'B', q: { text: 'Cum se numește un desen din bandă, pus într-un chenar?', var: ['cadru', 'balon', 'titlu'], corect: 'cadru', bine: 'Bravo! Cadrul, numit și casetă, arată un moment din poveste.', rau: 'Desenul din chenar se numește cadru sau casetă. Balonul este locul unde scriem ce spun personajele.' } },

  // Cadrele și ordinea
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată banda mea, Omul de zăpadă. Are patru cadre, pe două rânduri. Citim primul rând de la stânga la dreapta. Apoi coborâm și o luăm iar de la stânga, ca la scris.', s: { obiecte: om([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Primul cadru: dimineața, în curte, Matei vede zăpada și spune: A nins mult! Al doilea: Matei și Ioana fac un om de zăpadă, iar Ioana aduce un morcov pentru nas.', s: { obiecte: om([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Al treilea cadru: cățelul Bobi înșfacă morcovul și se gândește: Ce morcov gustos! Al patrulea: Ioana strigă după el, iar Matei găsește o idee: Îi punem un nasture!', s: { obiecte: om([2, 3]) } },
  { c: 'B', q: { text: 'Am citit cadrul din dreapta, sus. Care cadru urmează?', var: ['cel din stânga, jos', 'cel din dreapta, jos', 'cel din stânga, sus'], corect: 'cel din stânga, jos', bine: 'Bravo! Coborâm la rândul următor și începem iar din stânga.', rau: 'Ca la scris: la capătul rândului coborâm și începem iar din stânga. Urmează cadrul din stânga, jos.' }, s: { obiecte: om([1]) } },
  { c: 'B', poza: 'arata', t: 'Când într-un cadru vorbesc două personaje, citim întâi balonul de sus. Cine vorbește primul are balonul mai sus și mai la stânga. Așa, dialogul se citește în ordinea bună.', s: { obiecte: om([1]) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă amestec cadrele? Mai înțeleg povestea?' },
  { c: 'B', q: { text: 'Ce s-ar întâmpla dacă am pune cadrul cu Bobi și morcovul la început?', var: ['n-am înțelege de unde e morcovul', 'nimic nu s-ar schimba', 'banda ar fi mai frumoasă'], corect: 'n-am înțelege de unde e morcovul', bine: 'Exact! Ordinea cadrelor păstrează ordinea întâmplărilor.', rau: 'Dacă mutăm cadrele, povestea se amestecă: nu știm încă de omul de zăpadă și de nasul lui. Ordinea contează.' }, s: { obiecte: om([2]) } },

  // Baloane și casete
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce spun personajele scriem în baloane. Balonul de vorbire are o codiță care arată spre personajul care vorbește. Balonul de gândire seamănă cu un nor și are bulinuțe în loc de codiță.', s: { obiecte: cu(BALOANE, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Balonul de strigăt are marginea zimțată, ca un fulger, și litere mari. Pentru șoaptă, balonul are conturul punctat, iar literele sunt mici.', s: { obiecte: cu(BALOANE, ['t3', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Bobi se gândește: Ce morcov gustos! În ce balon scriem?', var: ['în balonul de gândire', 'în balonul de vorbire', 'în balonul de strigăt'], corect: 'în balonul de gândire', bine: 'Corect! Bobi nu vorbește, doar se gândește. Gândul stă în balonul ca un nor.', rau: 'Bobi nu spune cu voce tare, doar se gândește. Pentru gânduri folosim balonul de gândire, ca un nor cu bulinuțe.' }, s: { obiecte: BALOANE } },
  { c: 'B', poza: 'arata', t: 'Caseta povestitorului este un dreptunghi, de obicei sus, în colțul cadrului. Aici nu vorbește un personaj, ci povestitorul. El spune când, unde sau cât timp a trecut și leagă cadrele între ele.', s: { obiecte: CASETE } },
  { c: 'B', q: { text: 'Unde scriem: Peste o oră?', var: ['în caseta povestitorului', 'în balonul de vorbire', 'în balonul de gândire'], corect: 'în caseta povestitorului', bine: 'Bravo! Caseta spune cât timp a trecut. Nu o spune niciun personaj.', rau: 'Peste o oră nu este replica unui personaj. Este vocea povestitorului, deci stă în casetă.' }, s: { obiecte: cu(CASETE, 'cs2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Textul din balon este scurt: o propoziție, cel mult două. Restul îl spune desenul. Nu scriem că Ioana e supărată, pentru că se vede. Scriem doar ce strigă ea. Și scriem corect, cu diacritice și semne de punctuație.', s: { obiecte: SCURT } },
  { c: 'B', q: { text: 'Care replică se potrivește mai bine într-un balon?', var: ['Hai la săniuș!', 'Atunci Ioana s-a gândit că ar fi bine să meargă la săniuș cu prietenii ei.'], corect: 'Hai la săniuș!', bine: 'Bravo! Replica e scurtă și vie, ca o vorbă spusă.', rau: 'Al doilea text e prea lung și sună ca o povestire. În balon scriem scurt, ca o vorbă spusă: Hai la săniuș!' } },

  // Onomatopee și semne
  { cap: 5, c: 'B', poza: 'arata', t: 'Cuvintele care imită sunete se numesc onomatopee: poc, buf, ding-dong, miau. Le scriem mare și colorat, chiar în desen, nu în balon.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Desenatorii folosesc și semne. Un bec aprins arată o idee. Câteva litere Z arată somnul. Picăturile arată efortul, iar liniile din spatele unui personaj arată că aleargă repede.', s: { obiecte: cu(SEMNE, ['s1', 's2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care cuvânt este o onomatopee?', var: ['Poc!', 'Mulțumesc!', 'Mâine'], corect: 'Poc!', bine: 'Corect! Poc imită un sunet. Îl scriem mare, chiar în desen.', rau: 'Onomatopeea imită un sunet. Dintre cele trei, doar poc imită un zgomot.' }, s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Matei doarme adânc. Ce desenăm deasupra capului lui?', var: ['câteva litere Z', 'un bec aprins', 'un semn al întrebării'], corect: 'câteva litere Z', bine: 'Bravo! Literele Z sunt semnul desenat pentru somn.', rau: 'Becul aprins înseamnă o idee, iar semnul întrebării, o nedumerire. Pentru somn desenăm câteva litere Z.' } },
  { c: 'B', poza: 'arata', t: 'Un cadru poate arăta locul de departe sau o față de aproape. De departe vedem unde se petrece întâmplarea. De aproape vedem bine ce simte personajul: bucurie, mirare sau supărare.', s: { obiecte: PLANURI } },

  // Din text în bandă
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum transformăm un text în bandă desenată. Citește povestea mea, Mărul din vârf.', s: { obiecte: TEXT_MAR } },
  { c: 'B', poza: 'arata', t: 'Primul pas: împărțim textul în momente. Fiecare moment devine un cadru. Aici avem patru momente.', s: { obiecte: MOMENTE } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: hotărâm ce devine fiecare parte. Replicile intră în baloane. Ce spune povestitorul despre timp și loc intră în casete. Ce se vede, desenăm. Zgomotele devin onomatopee.', s: { obiecte: DEVINE } },
  { c: 'B', q: { text: '„Bunicul a adus o scară.” Ce devine acest rând în bandă?', rostit: 'Rândul în care bunicul a adus o scară, ce devine în bandă?', var: ['un desen', 'un balon de vorbire', 'o onomatopee'], corect: 'un desen', bine: 'Corect! Bunicul nu spune nimic, iar fapta lui se vede. Ce se vede, desenăm.', rau: 'Bunicul nu vorbește, iar scara se vede. Ce se vede nu mai scriem, ci desenăm.' }, s: { obiecte: cu(TEXT_MAR, 'r2', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Ce scriem în caseta povestitorului din primul cadru?', var: ['Sâmbătă, în livadă.', 'Ce noroc!', 'Buf!'], corect: 'Sâmbătă, în livadă.', bine: 'Bravo! Caseta spune când și unde. Celelalte sunt o replică și o onomatopee.', rau: 'Caseta este a povestitorului și spune când și unde: Sâmbătă, în livadă.' }, s: { obiecte: cu(TEXT_MAR, 'r0', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Mărul a căzut: buf! Ce devine cuvântul buf în bandă?', var: ['o onomatopee, scrisă mare în desen', 'un balon de gândire', 'titlul benzii'], corect: 'o onomatopee, scrisă mare în desen', bine: 'Corect! Buf imită zgomotul căderii, deci îl scriem mare, lângă măr.', rau: 'Buf nu e un gând și nici un titlu. Imită un zgomot, deci devine o onomatopee, scrisă mare în desen.' }, s: { obiecte: cu(TEXT_MAR, 'r3', { lumina: true, bg: GALBEN }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: textul care repetă desenul. Dacă se vede că Ilinca și bunicul râd, nu scriem în balon: Noi râdem. Scriem ce nu se vede: Ce noroc!', s: { obiecte: REPETA } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: momentul lipsă. Dacă sărim cadrul în care cade mărul, cititorul nu înțelege cum a ajuns mărul în coș. Între două cadre vecine trebuie să existe o legătură.', s: { obiecte: FARA_CADRU } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: codița greșită. Dacă codița balonului arată spre alt personaj, cititorul crede că vorbește altcineva. Verificăm fiecare codiță.' },
  { c: 'B', q: { text: 'Desenul arată un copil care plânge. Ce replică e mai bună pentru balonul lui?', var: ['Mi-am pierdut cheia!', 'Eu plâng acum.'], corect: 'Mi-am pierdut cheia!', bine: 'Bravo! Replica spune ce nu se vede: de ce plânge copilul.', rau: 'Că plânge, se vede în desen. În balon scriem ce nu se vede: Mi-am pierdut cheia!' }, s: { obiecte: [{ k: 'em', e: '😢', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'În ultimul cadru, copilul e ud leoarcă, dar nu înțelegem de ce. Ce lipsește?', var: ['cadrul în care plouă', 'un titlu mai lung', 'mai multe onomatopee'], corect: 'cadrul în care plouă', bine: 'Exact! Lipsește un moment important, iar legătura dintre cadre s-a rupt.', rau: 'Nu titlul ne lipsește, ci un moment: cel în care plouă. Fără el, cadrele nu se mai leagă.' }, s: { obiecte: [{ k: 'em', e: '🧒💧', x: 312, y: 150, m: 110 }] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum drumul invers: povestim în scris o bandă. Iată banda Umbrela. Citește cadrele în ordine, apoi baloanele din fiecare cadru.', s: { obiecte: pagina(UMBRELA) } },
  { c: 'B', poza: 'arata', t: 'Când povestim, casetele devin începuturi de propoziție. Onomatopeea devine o propoziție despre ce s-a auzit. Baloanele devin replici cu linie de dialog, urmate de cine a vorbit.', s: { obiecte: TEXT_UMB } },
  { c: 'B', q: { text: 'Ana întreabă: Mă lași și pe mine? Ce scriem după replică?', var: ['a întrebat Ana', 'a răspuns Radu', 'a strigat umbrela'], corect: 'a întrebat Ana', bine: 'Bravo! Replica se termină cu semnul întrebării, deci Ana a întrebat.', rau: 'Ana pune o întrebare, deci scriem: a întrebat Ana. Umbrela nu vorbește.' }, s: { obiecte: pagina(UMBRELA, [2]) } },
  { c: 'B', poza: 'arata', t: 'Iar când facem noi o bandă, urmăm cinci pași. Alegem întâmplarea. O împărțim în momente. Facem schița cu creionul. Scriem baloanele și casetele. La sfârșit, verificăm.', s: { obiecte: PASII } },
  { c: 'B', q: { text: 'Ce verificăm la sfârșit, când banda e gata?', var: ['ordinea, codițele și scrierea', 'doar culorile', 'nimic, e gata'], corect: 'ordinea, codițele și scrierea', bine: 'Corect! Cadrele în ordine, codițele spre cine vorbește și cuvintele scrise corect.', rau: 'O bandă bună se verifică: cadrele să fie în ordine, codițele spre cine vorbește, scrierea corectă.' }, s: { obiecte: cu(PASII, 'p5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Banda arată, iar textul povestește. Pot trece de la una la alta.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Banda desenată: o poveste în desene puse în ordine, cu mesaje scrise.', 'Cadrul sau caseta arată un moment din poveste.', 'Citim cadrele de la stânga la dreapta, apoi rândul de dedesubt.', 'Baloane: de vorbire, de gândire, de strigăt, de șoaptă.', 'Caseta povestitorului spune când și unde și leagă cadrele.', 'Onomatopeele imită sunete și se scriu mare, în desen.', 'Scriem scurt și corect; restul îl spune desenul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Cadru sau casetă: desenul din chenar.', 'Balon: locul unde scriem ce spune sau gândește personajul.', 'Caseta povestitorului: dreptunghiul cu vocea povestitorului.', 'Onomatopee: cuvânt care imită un sunet.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Banda desenată este o poveste spusă printr-un șir de desene puse în ordine, însoțite de mesaje scrise.',
    'Desenul arată locul, personajele și ce fac ele; cuvintele spun ce vorbesc, ce gândesc și ce nu se vede.',
    'Cadrul (caseta) arată un moment din poveste. Citim cadrele de la stânga la dreapta, apoi rândul de dedesubt.',
    'Balonul de vorbire are codiță spre vorbitor; cel de gândire e ca un nor; cel de strigăt are margine zimțată; cel de șoaptă are contur punctat.',
    'Caseta povestitorului spune când și unde se petrece întâmplarea și leagă cadrele.',
    'Onomatopeele (poc, buf, miau) imită sunete și se scriu mare, în desen.',
    'În baloane scriem scurt și corect; nu repetăm ce se vede în desen.',
    'Pașii: aleg întâmplarea, o împart în momente, fac schița, scriu textele, verific.',
  ],
  cuvinte: [
    { cuvant: 'bandă desenată', sens: 'poveste spusă prin desene puse în ordine și mesaje scrise' },
    { cuvant: 'cadru (casetă)', sens: 'un desen în chenar, care arată un moment din poveste' },
    { cuvant: 'balon', sens: 'locul în care scriem ce spune sau ce gândește un personaj' },
    { cuvant: 'caseta povestitorului', sens: 'dreptunghiul în care povestitorul spune când și unde' },
    { cuvant: 'onomatopee', sens: 'cuvânt care imită un sunet: poc, buf, miau' },
  ],
  intrebari: [
    { q: 'Unde scriem ce gândește un personaj?', r: 'în balonul de gândire, care seamănă cu un nor cu bulinuțe' },
    { q: 'Ce devine în bandă replica unui personaj din text?', r: 'un balon de vorbire, cu codița spre personaj' },
    { q: 'De ce scriem puțin în baloane?', r: 'pentru că restul îl arată desenul' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Banda desenată îmbină desenul cu textul din baloane și casete.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește un desen din banda desenată, pus într-un chenar?', null, 'cadru', ['balon', 'onomatopee'], 'Cadrul se mai numește și casetă.'),
    e('Unde scriem ce spune un personaj?', null, 'în balonul de vorbire', ['în caseta povestitorului', 'sub bandă'], 'Codița balonului arată spre cel care vorbește.'),
    e('Cum arată balonul de gândire?', null, 'ca un nor, cu bulinuțe', ['ca o săgeată', 'zimțat, ca un fulger'], 'Balonul de gândire are bulinuțe în loc de codiță.'),
    e('Care cuvânt imită un zgomot?', null, 'Buf!', ['Bună!', 'Ieri'], 'Cuvintele care imită sunete se numesc onomatopee.'),
    // mediu
    e('Ce balon are marginea zimțată și litere mari?', null, 'balonul de strigăt', ['balonul de gândire', 'balonul de șoaptă']),
    e('Unde scriem: Între timp, la bunica?', null, 'în caseta povestitorului', ['în balonul de gândire', 'în balonul de strigăt'], 'Caseta spune când și unde și leagă cadrele.'),
    e('Pe o pagină cu două rânduri de cadre, ce citim după ultimul cadru de sus?', null, 'primul cadru de jos', ['ultimul cadru de jos', 'primul cadru de sus'], 'Citim ca la scris: coborâm și începem iar din stânga.'),
    e('Un bec aprins deasupra unui personaj ce arată?', null, 'are o idee', ['îi este frig', 'doarme'], 'Semnele desenate spun și ele ceva.'),
    e('În text, replica unui personaj începe cu…', 'În text, cu ce semn începe replica unui personaj?', 'linia de dialog', ['virgula', 'semnul exclamării'], 'În bandă, replica intră în balon; în text, are linie de dialog.'),
    // de gândire
    e('Desenul arată o fetiță care zâmbește. Ce replică e mai bună pentru balonul ei?', null, 'Am luat premiul întâi!', ['Eu zâmbesc.', 'Fetița zâmbește.'], 'În balon scriem ce nu se vede în desen.'),
    e('În text scrie: „Deodată, ușa s-a trântit: bang!” Ce devine bang în bandă?', 'În text scrie: Deodată, ușa s-a trântit: bang! Ce devine bang în bandă?', 'o onomatopee, scrisă mare', ['un balon de vorbire', 'o casetă'], 'Bang imită un zgomot.'),
    e('În ultimul cadru, personajul ține un pește, dar nimeni n-a pescuit înainte. Ce lipsește?', null, 'cadrul în care pescuiește', ['un titlu mai lung', 'un balon de gândire'], 'Între cadre trebuie să existe o legătură; niciun moment important nu lipsește.'),
    e('Cum povestim în scris onomatopeea „PLIC, PLIC!” dintr-un cadru cu ploaie?', 'Cum povestim în scris zgomotul ploii dintr-un cadru?', 'A început să plouă cu zgomot.', ['Ploaia a spus: Plic!', 'Plic, a întrebat ploaia.'], 'Ploaia nu vorbește: onomatopeea devine o propoziție despre ce s-a auzit.'),
  ];
}
