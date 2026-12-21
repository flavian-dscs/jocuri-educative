// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre compunerea și transformarea problemelor – ce știm deja
// (enunțul cu datele și legătura dintre ele, întrebarea, planul de rezolvare, exercițiul unic, răspunsul, cuvintele care arată
// operațiile, problemele simple și compuse); transformarea prin schimbarea numerelor; prin schimbarea întrebării (rezolvarea se
// scurtează sau se lungește, întrebări care nu se pot rezolva cu datele); prin schimbarea operațiilor („s-au mai adus”, „în mod
// egal”, „de … ori mai puțin” față de „cu … mai puțin”); compunerea din situații concrete și imagini; din scheme cu segmente și
// din exerciții cu paranteze; din tabele și grafice cu bare; capcanele (numere fără sens, cuvânt schimbat fără operație
// schimbată, împărțirea care nu se potrivește) și ce trebuie să aibă o problemă bună. Programa: transformarea unei probleme
// rezolvate prin schimbarea numerelor, a întrebării sau a operațiilor; formularea de probleme pornind de la situații concrete,
// imagini, scheme, grafice, tabele. Probleme originale. Variantele De bază și Completă: cl4-compunere-probleme(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-compunere-probleme-integral', baza: 'cl4-compunere-probleme', titlu: 'Compunem și transformăm probleme', icon: '✍️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-compunere-probleme'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Schimbăm numerele', 'Schimbăm întrebarea', 'Schimbăm operațiile', 'Din situații și imagini', 'Din scheme și exerciții', 'Din tabele și grafice', 'Capcane', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// un rând din enunț, pe un cartonaș lat
const r = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fffbea', m: 21, x: 312, y, ...alt });
// problema cu librăria: `p1` se schimbă când schimbăm numerele
const LIB = 'O librărie are 5 rafturi cu câte 120 de cărți.';
const carti = (p1 = LIB, alt = {}) => [
  r('p1', p1, 45, alt),
  r('p2', 'S-au vândut 340 de cărți.', 105),
  r('p3', 'Câte cărți au rămas?', 165, { bg: '#fde68a' }),
];
// un segment din bucăți: [lungime în px, eticheta, culoarea]
const segment = (k, nume, bucati, y) => {
  const W = bucati.reduce((s, [w]) => s + w, 0);
  let x = 0;
  const corp = bucati.map(([w, t, f]) => { const b = `<rect x="${x + 1}" y="2" width="${w - 2}" height="36" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="27" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`; x += w; return b; }).join('');
  return [{ k: `${k}n`, w: nume, m: 26, x: 90, y, c: '#fde68a' }, { k: `${k}b`, img: svg(corp, W, 40), m: W, h: 40, x: 160 + W / 2, y }];
};
// un tabel simplu: capul de tabel și rândurile, pe cartonașe
const tabel = (cap, randuri, xs, y0 = 45, dy = 52) => [
  ...cap.map((w, j) => ({ k: `tc${j}`, w, box: true, bg: '#bfdbfe', m: 22, x: xs[j], y: y0 })),
  ...randuri.flatMap((rd, i) => rd.map((w, j) => ({ k: `t${i}${j}`, w: String(w), box: true, bg: '#fffbea', m: 22, x: xs[j], y: y0 + (i + 1) * dy }))),
];
// graficul cu bare (1 px pentru un kilogram), cu valoarea deasupra fiecărei bare
const grafic = (date, titlu) => {
  const W = 110 * date.length + 60, baza = 220;
  const bare = date.map(([nume, v, f], i) => {
    const x = 60 + i * 110, h = v;
    return `<rect x="${x}" y="${baza - h}" width="66" height="${h}" rx="4" fill="${f}"/><text x="${x + 33}" y="${baza - h - 8}" font-size="22" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${v}</text><text x="${x + 33}" y="${baza + 26}" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">${nume}</text>`;
  }).join('');
  return svg(`<text x="${W / 2}" y="22" font-size="20" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${titlu}</text><line x1="40" y1="${baza}" x2="${W - 10}" y2="${baza}" stroke="#fff" stroke-width="3"/><line x1="40" y1="${baza}" x2="40" y2="34" stroke="#fff" stroke-width="3"/>${bare}`, W, 260);
};
// mere culese: 110 + 160 + 90 + 140 = 500 kg
const MERE = { k: 'grafic', img: grafic([['echipa A', 110, '#93c5fd'], ['echipa B', 160, '#86efac'], ['echipa C', 90, '#fca5a5'], ['echipa D', 140, '#fde68a']], 'Mere culese (kg)'), m: 500, h: 260, x: 312, y: 150 };
// cărți citite de clasă: 140 + 215 + 260 = 615
const CITITE = tabel(['Luna', 'Cărți citite'], [['septembrie', 140], ['octombrie', 215], ['noiembrie', 260]], [180, 410]);
// imaginea: 4 microbuze cu câte 20 de locuri și 74 de copii (rămân 6 locuri libere)
const MICROBUZE = [0, 1, 2, 3].map((i) => ({ k: `bus${i}`, e: '🚐', l: '20 de locuri', m: 60, x: 70 + i * 120, y: 100, cls: 'ingust' })).concat({ k: 'copii', e: '🧒', l: '74 de copii', m: 60, x: 560, y: 100 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devii autor de probleme. Învățăm să transformăm o problemă rezolvată și să compunem probleme noi din situații, imagini, scheme, tabele și grafice.', s: { obiecte: [{ k: 'em', e: '✍️', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să schimb o problemă care e deja rezolvată?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că așa vezi cum este construită, ca un ceas desfăcut și montat la loc. Cine știe să compună probleme le rezolvă mai ușor.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată o problemă. Enunțul ne dă datele, adică numerele cunoscute, și legătura dintre ele. Întrebarea ne spune ce trebuie să aflăm.', s: { obiecte: carti(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Rezolvarea are un plan: întrebări mici, fiecare cu operația ei. Câte cărți erau? Cinci ori o sută douăzeci fac șase sute. Câte au rămas? Șase sute minus trei sute patruzeci fac două sute șaizeci. O problemă cu o singură operație este simplă, iar una cu mai multe este compusă.', s: { creta: ['Câte cărți erau? 5 × 120 = 600', 'Câte au rămas? 600 − 340 = 260', '!R: Au rămas 260 de cărți.'], cretaY: 220 } },
  { c: 'B', q: { text: 'Cum scriem rezolvarea într-un singur exercițiu?', var: ['5 × 120 − 340', '5 + 120 − 340', '5 × 340 − 120'], corect: '5 × 120 − 340', bine: 'Bravo! Înmulțirea se face înaintea scăderii, așa că nu ne trebuie paranteze.', rau: 'Întâi sunt cinci rafturi cu câte o sută douăzeci, adică cinci ori o sută douăzeci. Apoi scădem cele trei sute patruzeci vândute.' } },
  { c: 'B', poza: 'arata', t: 'Cuvintele din enunț arată operația. În total, împreună și s-au mai adus cer adunare. Au rămas și cu atât mai puțin cer scădere. Câte la fel și de atâtea ori mai mult cer înmulțire. În mod egal și de atâtea ori mai puțin cer împărțire.', s: { obiecte: [], creta: ['în total, împreună, s-au mai adus → +', 'au rămas, cu … mai puțin, diferența → −', 'câte … la fel, de … ori mai mult → ×', 'în mod egal, de … ori mai puțin → :'], cretaY: 90 } },
  { c: 'B', q: { text: '„Împart în mod egal” cere…', rostit: 'Ce operație cer cuvintele împart în mod egal?', var: ['împărțirea', 'scăderea', 'înmulțirea'], corect: 'împărțirea', bine: 'Corect! Când împărțim ceva în mod egal, facem o împărțire.', rau: 'În mod egal înseamnă părți la fel de mari: este o împărțire.' } },

  // Schimbăm numerele
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul fel de transformare: schimbăm numerele. Povestea și întrebarea rămân, deci și planul de rezolvare rămâne același. Se schimbă doar calculele.', s: { obiecte: carti('O librărie are 6 rafturi cu câte 150 de cărți.', { lumina: true }), creta: ['6 × 150 − 340 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '6 × 150 − 340 = ?', rostit: 'Cât fac șase ori o sută cincizeci, minus trei sute patruzeci?', var: [560, 900, 260], corect: 560, bine: 'Bravo! Șase ori o sută cincizeci fac nouă sute, minus trei sute patruzeci fac cinci sute șaizeci de cărți.', rau: 'Întâi înmulțirea: nouă sute de cărți. Apoi scădem trei sute patruzeci: cinci sute șaizeci.' } },
  { c: 'C', poza: 'gandeste', t: 'Atunci pot pune orice numere vreau?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar. Numerele noi trebuie să aibă sens: nu poți vinde mai multe cărți decât ai. Vedem asta mai bine la capcane.' },

  // Schimbăm întrebarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Al doilea fel: schimbăm întrebarea. Dacă întrebăm doar câte cărți erau pe rafturi, rezolvarea se scurtează la o singură înmulțire.', s: { obiecte: [r('p1', LIB, 45), r('p3', 'Câte cărți erau pe rafturi?', 105, { bg: '#fde68a', lumina: true })], creta: ['5 × 120 = 600'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Dacă adăugăm o cerință, rezolvarea se lungește. Cărțile rămase se pun în cutii de câte zece. Câte cutii se umplu? Apare a treia operație.', s: { obiecte: [...carti().slice(0, 2), r('p3', 'Cele rămase se pun în cutii de câte 10.', 165), r('p4', 'Câte cutii se umplu?', 225, { bg: '#fde68a', lumina: true })], creta: ['600 − 340 = 260', '260 : 10 = ?'], cretaY: 280 } },
  { c: 'B', q: { text: '260 : 10 = ?', rostit: 'Două sute șaizeci de cărți se pun în cutii de câte zece. Câte cutii se umplu?', var: [26, 260, 36], corect: 26, bine: 'Bravo! Douăzeci și șase de cutii. Întrebarea nouă a lungit rezolvarea.', rau: 'Când împărțim la zece, tăiem zeroul de la sfârșit: două sute șaizeci împărțit la zece fac douăzeci și șase.' } },
  { c: 'B', poza: 'arata', t: 'Întrebarea trebuie să se poată rezolva cu datele din enunț. Din datele despre librărie nu putem afla, de exemplu, cât costă o carte.', s: { obiecte: carti(), creta: [] } },
  { c: 'B', q: { text: 'Care întrebare NU se poate rezolva cu datele problemei?', rostit: 'Care întrebare nu se poate rezolva cu datele problemei despre librărie?', var: ['Câți lei costă o carte?', 'Câte cărți erau?', 'Câte cărți au rămas?'], corect: 'Câți lei costă o carte?', bine: 'Corect! În enunț nu scrie nimic despre bani, deci nu putem afla prețul.', rau: 'Numărul de cărți îl putem afla din rafturi. Despre bani nu scrie nimic, deci prețul nu se poate afla.' } },

  // Schimbăm operațiile
  { cap: 4, c: 'B', poza: 'arata', t: 'Al treilea fel: schimbăm legătura dintre date, și odată cu ea operațiile. Dacă la librărie nu s-au vândut, ci s-au mai adus trei sute patruzeci de cărți, nu mai scădem, ci adunăm.', s: { obiecte: [], creta: ['s-au vândut 340: 600 − 340 = 260', 's-au mai adus 340: 600 + 340 = 940'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Și înmulțirea se poate transforma. Dacă știm că pe cele cinci rafturi sunt șase sute de cărți, câte la fel pe fiecare, aflăm câte cărți are un raft prin împărțire.', s: { creta: ['s-au vândut 340: 600 − 340 = 260', 's-au mai adus 340: 600 + 340 = 940', '600 de cărți pe 5 rafturi: 600 : 5 = 120'] } },
  { c: 'B', poza: 'arata', t: 'Atenție la două expresii care seamănă. Cu atât mai puțin înseamnă scădere. De atâtea ori mai puțin înseamnă împărțire.', s: { creta: ['cu 4 mai puțin → − 4', 'de 4 ori mai puțin → : 4'], cretaY: 150 } },
  { c: 'B', q: { text: 'Radu are 840 de lei, iar Ioana de 4 ori mai puțin. Câți lei are Ioana?', rostit: 'Radu are opt sute patruzeci de lei, iar Ioana de patru ori mai puțin. Câți lei are Ioana?', var: [210, 836, 3360], corect: 210, bine: 'Bravo! De patru ori mai puțin înseamnă împărțire: opt sute patruzeci împărțit la patru fac două sute zece.', rau: 'De patru ori mai puțin cere împărțire: opt sute patruzeci împărțit la patru fac două sute zece lei.' } },
  { c: 'B', q: { text: 'Radu are 840 de lei, iar Ioana cu 4 lei mai puțin. Câți lei are Ioana?', rostit: 'Acum schimbăm un cuvânt. Radu are opt sute patruzeci de lei, iar Ioana cu patru lei mai puțin. Câți lei are Ioana?', var: [836, 210, 844], corect: 836, bine: 'Corect! Cu patru mai puțin înseamnă scădere: opt sute treizeci și șase de lei. Un singur cuvânt a schimbat operația.', rau: 'Cu patru mai puțin cere scădere: opt sute patruzeci minus patru fac opt sute treizeci și șase.' } },

  // Din situații și imagini
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum compui tu. Pornim de la o situație concretă: excursia clasei. Avem douăzeci și cinci de elevi, un bilet la muzeu de paisprezece lei și autocarul de cinci sute de lei pentru toată clasa.', s: { obiecte: [{ k: 'em1', e: '🧒', l: '25 de elevi', m: 60, x: 130, y: 110 }, { k: 'em2', e: '🎟️', l: 'bilet: 14 lei', m: 60, x: 312, y: 110 }, { k: 'em3', e: '🚌', l: 'autocar: 500 de lei', m: 60, x: 494, y: 110 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Câți lei costă excursia pentru toată clasa?' },
  { c: 'B', poza: 'bucuros', t: 'Bună întrebare! Planul: întâi biletele tuturor, apoi adăugăm autocarul. Douăzeci și cinci ori paisprezece fac trei sute cincizeci, plus cinci sute fac opt sute cincizeci de lei.', s: { creta: ['25 × 14 = 350 de lei (biletele)', '350 + 500 = 850 de lei'], cretaY: 230 } },
  { c: 'B', q: { text: 'Autocarul se plătește în mod egal. Câți lei plătește un elev, cu tot cu biletul?', rostit: 'Transformăm întrebarea. Autocarul se plătește în mod egal de cei douăzeci și cinci de elevi. Câți lei plătește un elev, cu tot cu biletul lui?', var: [34, 20, 14], corect: 34, bine: 'Bravo! Cinci sute împărțit la douăzeci și cinci fac douăzeci de lei pentru autocar, plus paisprezece pentru bilet: treizeci și patru de lei.', rau: 'Întâi partea fiecăruia din autocar: cinci sute împărțit la douăzeci și cinci fac douăzeci. Plus biletul de paisprezece: treizeci și patru de lei.' } },
  { c: 'B', poza: 'arata', t: 'Compunem și după o imagine. Pe tablă sunt patru microbuze cu câte douăzeci de locuri și un grup de șaptezeci și patru de copii. Ce întrebare se potrivește?', s: { obiecte: MICROBUZE, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Câte locuri rămân libere după ce urcă toți copiii?' },
  { c: 'B', q: { text: 'Câte locuri rămân libere?', rostit: 'Patru microbuze cu câte douăzeci de locuri și șaptezeci și patru de copii. Câte locuri rămân libere?', var: [6, 16, 4], corect: 6, bine: 'Corect! Patru ori douăzeci fac optzeci de locuri. Optzeci minus șaptezeci și patru fac șase locuri libere.', rau: 'Întâi toate locurile: patru ori douăzeci fac optzeci. Apoi scădem copiii: optzeci minus șaptezeci și patru fac șase.' } },

  // Din scheme și exerciții
  { cap: 6, c: 'B', poza: 'arata', t: 'Compunem și după o schemă cu segmente. Segmentul Anei înseamnă o sută șaizeci de abțibilduri. Al lui Ion are aceeași bucată și încă una de optzeci. Povestea: Ion are cu optzeci de abțibilduri mai multe decât Ana.', s: { obiecte: [...segment('an', 'Ana', [[200, '160', '#93c5fd']], 110), ...segment('io', 'Ion', [[200, '160', '#93c5fd'], [100, '80', '#fca5a5']], 190)], creta: [] } },
  { c: 'B', q: { text: 'Câte abțibilduri au Ana și Ion împreună?', rostit: 'Ana are o sută șaizeci de abțibilduri, iar Ion cu optzeci mai multe. Câte abțibilduri au împreună?', var: [400, 240, 320], corect: 400, bine: 'Bravo! Ion are două sute patruzeci, iar împreună au o sută șaizeci plus două sute patruzeci, adică patru sute.', rau: 'Întâi aflăm cât are Ion: o sută șaizeci plus optzeci fac două sute patruzeci. Apoi adunăm: patru sute.' } },
  { c: 'B', poza: 'arata', t: 'Compunem și după un exercițiu cu paranteze. Parantezele cer ca întâi să scădem, apoi să împărțim. Povestea trebuie să respecte această ordine.', s: { obiecte: [], creta: ['(1 000 − 250) : 5'], cretaY: 100 } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul are o mie de lei. Cheltuiește două sute cincizeci de lei pe semințe, iar restul îl împarte în mod egal celor cinci nepoți. Câți lei primește fiecare?' },
  { c: 'B', poza: 'bucuros', t: 'Povestea respectă ordinea! O mie minus două sute cincizeci fac șapte sute cincizeci, iar șapte sute cincizeci împărțit la cinci fac o sută cincizeci de lei.', s: { creta: ['(1 000 − 250) : 5 =', '= 750 : 5 = 150 de lei'] } },
  { c: 'B', q: { text: 'Ce poveste se potrivește cu 6 × 45 + 30?', rostit: 'Ce poveste se potrivește cu exercițiul șase ori patruzeci și cinci, plus treizeci?', var: ['6 rafturi a câte 45 de cărți și încă 30', '45 de cărți pe 6 rafturi, în mod egal', '6 rafturi a câte 30 de cărți și încă 45'], corect: '6 rafturi a câte 45 de cărți și încă 30', bine: 'Corect! Șase rafturi a câte patruzeci și cinci înseamnă înmulțire, iar încă treizeci înseamnă adunare.', rau: 'Șase ori patruzeci și cinci înseamnă șase grupe a câte patruzeci și cinci. Plus treizeci înseamnă că se mai adaugă treizeci.' }, s: { creta: ['6 × 45 + 30'], cretaY: 100 } },

  // Din tabele și grafice
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum compunem din tabele. Tabelul arată câte cărți a citit o clasă în trei luni. Din el putem face multe probleme.', s: { obiecte: CITITE, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cu câte cărți s-au citit mai multe în noiembrie decât în septembrie?' },
  { c: 'B', poza: 'bucuros', t: 'Scădem: două sute șaizeci minus o sută patruzeci fac o sută douăzeci. Transformăm întrebarea: câte cărți s-au citit în cele trei luni? Adunăm și obținem șase sute cincisprezece.', s: { creta: ['260 − 140 = 120', '140 + 215 + 260 = 615'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Și dintr-un grafic. Graficul cu bare arată câte kilograme de mere au cules patru echipe. Deasupra fiecărei bare scrie numărul de kilograme.', s: { obiecte: [MERE], creta: [] } },
  { c: 'B', q: { text: 'Toate merele se vând cu 3 lei kilogramul. Câți lei se încasează?', rostit: 'Toate merele culese de cele patru echipe se vând cu trei lei kilogramul. Câți lei se încasează?', var: [1500, 500, 1530], corect: 1500, bine: 'Bravo! Întâi adunăm: cinci sute de kilograme. Cinci sute ori trei fac o mie cinci sute de lei.', rau: 'Întâi aflăm toate kilogramele: o sută zece, o sută șaizeci, nouăzeci și o sută patruzeci fac cinci sute. Apoi cinci sute ori trei fac o mie cinci sute.' } },
  { c: 'C', poza: 'bucuros', t: 'Am compus și eu una! Cu câte kilograme a cules echipa B mai mult decât echipa C? O sută șaizeci minus nouăzeci fac șaptezeci.', s: { creta: ['160 − 90 = 70 kg'], cretaY: 300 } },

  // Capcane
  { cap: 8, c: 'B', poza: 'gandeste', t: 'Prima capcană: numerele schimbate trebuie să aibă sens. Două rafturi cu câte o sută douăzeci de cărți înseamnă doar două sute patruzeci. Librăria nu poate vinde trei sute patruzeci!', s: { obiecte: carti('O librărie are 2 rafturi cu câte 120 de cărți.', { tai: true }), creta: ['2 × 120 = 240', '240 − 340 = ? nu se poate!'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ce schimbare păstrează sensul problemei?', rostit: 'Librăria vinde trei sute patruzeci de cărți. Ce schimbare păstrează sensul problemei?', var: ['3 rafturi a câte 120', '2 rafturi a câte 120', '2 rafturi a câte 150'], corect: '3 rafturi a câte 120', bine: 'Bravo! Trei ori o sută douăzeci fac trei sute șaizeci, destul pentru trei sute patruzeci. Rămân douăzeci de cărți.', rau: 'Verificăm fiecare: două rafturi dau două sute patruzeci sau trei sute. Doar trei rafturi dau trei sute șaizeci, mai mult decât trei sute patruzeci.' }, s: { obiecte: carti(), creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: schimbi un cuvânt, dar uiți să schimbi operația. Dacă Mihai are de trei ori mai mult decât Ana, nu adunăm trei, ci înmulțim cu trei.', s: { obiecte: [], creta: ['cu 3 mai mult → + 3', 'de 3 ori mai mult → × 3'], cretaY: 140 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: împărțirea în mod egal trebuie să se potrivească. Dacă bunicul are patru nepoți, șapte sute cincizeci împărțit la patru dă o sută optzeci și șapte, rest doi. Autorul alege alte numere.', s: { creta: ['750 : 4 = 187, rest 2', '!alegem numere care se împart exact'], cretaY: 140 } },
  { c: 'B', q: { text: 'Bunicul împarte 750 de lei în mod egal, fără rest. Câți nepoți poate avea?', rostit: 'Bunicul împarte șapte sute cincizeci de lei în mod egal, fără să rămână rest. Câți nepoți poate avea?', var: [5, 4, 7], corect: 5, bine: 'Corect! Șapte sute cincizeci împărțit la cinci fac o sută cincizeci, fără rest.', rau: 'Verificăm: la patru și la șapte rămâne rest. Șapte sute cincizeci se împarte exact la cinci: o sută cincizeci.' } },
  { c: 'B', poza: 'arata', t: 'Când termini de compus, verifică: datele ajung pentru răspuns, întrebarea se leagă de date, numerele au sens, iar răspunsul are unitatea de măsură potrivită.', s: { creta: ['✓ datele ajung', '✓ întrebarea se leagă de date', '✓ numerele au sens', '✓ răspunsul are unitate de măsură'], cretaY: 90 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['O problemă are enunț, cu datele și legătura dintre ele, și o întrebare.', 'Schimbăm numerele: planul de rezolvare rămâne același.', 'Schimbăm întrebarea: rezolvarea se scurtează sau se lungește.', 'Schimbăm legătura dintre date: se schimbă și operațiile.', 'Cu atât mai puțin cere scădere; de atâtea ori mai puțin cere împărțire.', 'Compunem din situații, imagini, scheme, exerciții, tabele și grafice.', 'Verificăm: numerele au sens, datele ajung, împărțirea se potrivește.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O problemă are enunț (datele și legătura dintre ele) și întrebare. Rezolvarea are un plan, operații, un exercițiu și un răspuns.',
    'Transformăm o problemă schimbând numerele: povestea și planul rezolvării rămân aceleași.',
    'Schimbând întrebarea, rezolvarea se scurtează sau se lungește. Întrebarea trebuie să se poată rezolva cu datele.',
    'Schimbând legătura dintre date se schimbă operațiile: „s-au vândut” (−) devine „s-au mai adus” (+).',
    '„Cu 4 mai puțin” = scădere; „de 4 ori mai puțin” = împărțire; „de 4 ori mai mult” = înmulțire.',
    'Compunem probleme din situații concrete, imagini, scheme cu segmente, exerciții, tabele și grafice.',
    'O problemă bună: datele ajung, numerele au sens, împărțirea în mod egal se potrivește, răspunsul are unitate de măsură.',
  ],
  cuvinte: [
    { cuvant: 'enunț', sens: 'textul problemei, cu datele și legătura dintre ele' },
    { cuvant: 'date', sens: 'numerele cunoscute din problemă' },
    { cuvant: 'plan de rezolvare', sens: 'întrebările mici, în ordine, cu operația fiecăreia' },
    { cuvant: 'problemă compusă', sens: 'problemă care se rezolvă prin mai multe operații' },
    { cuvant: 'grafic cu bare', sens: 'desen în care fiecare bară arată un număr' },
  ],
  intrebari: [
    { q: '4 cutii cu câte 25 de creioane. Schimbă numerele: 6 cutii cu câte 25. Câte creioane sunt?', r: '150 (6 × 25)' },
    { q: 'Ce operație cere „de 3 ori mai puțin”?', r: 'împărțirea (: 3)' },
    { q: 'Scrie o întrebare pentru: „Ana are 120 de lei și cumpără o carte de 45 de lei.”', r: 'de exemplu: Câți lei i-au rămas Anei? (120 − 45 = 75)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citește ce s-a schimbat în problemă: numerele, întrebarea sau legătura dintre date. Apoi alege operația potrivită.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('„În total” cere de obicei…', 'Ce operație cer de obicei cuvintele în total?', 'adunarea', ['scăderea', 'împărțirea'], 'În total înseamnă că punem totul la un loc.'),
    e('„De 5 ori mai puțin” cere…', 'Ce operație cer cuvintele de cinci ori mai puțin?', 'împărțirea', ['scăderea', 'înmulțirea'], 'De atâtea ori mai puțin înseamnă împărțire.'),
    e('3 cutii cu câte 150 de bile. Schimbăm 3 cutii cu 5 cutii. Câte bile sunt?', 'Problema avea trei cutii cu câte o sută cincizeci de bile. Schimbăm trei cutii cu cinci cutii. Câte bile sunt acum?', 750, [450, 155], 'Planul rămâne același: înmulțim numărul de cutii cu numărul de bile din fiecare.'),
    e('Tabel: luni 320 de vizitatori, marți 280. Câți au fost în total?', 'Un tabel arată că luni au venit trei sute douăzeci de vizitatori, iar marți două sute optzeci. Câți au fost în total?', 600, [40, 580], 'În total cere adunarea.'),
    // mediu
    e('6 rafturi cu câte 45 de cărți. Se mai aduc 30 de cărți. Ce exercițiu se potrivește?', 'Sunt șase rafturi cu câte patruzeci și cinci de cărți și se mai aduc treizeci de cărți. Ce exercițiu se potrivește?', '6 × 45 + 30', ['6 + 45 + 30', '6 × 45 − 30'], 'Rafturile la fel cer înmulțire, iar se mai aduc cere adunare.'),
    e('Dan are 480 de lei. Ana are „de 4 ori mai puțin”. Câți lei are Ana?', 'Dan are patru sute optzeci de lei, iar Ana de patru ori mai puțin. Câți lei are Ana?', 120, [476, 360], 'De patru ori mai puțin înseamnă împărțire la patru.'),
    e('Ai 100 de lei. Cumperi cărți a câte 30 de lei. Ce număr de cărți are sens?', 'Ai o sută de lei și cumperi cărți a câte treizeci de lei. Ce număr de cărți are sens în problemă?', '3 cărți', ['4 cărți', '5 cărți'], 'Verifică: costul cărților nu poate trece de o sută de lei.'),
    e('O clasă are 28 de elevi; 12 sunt băieți. Ce întrebare NU se poate rezolva?', 'O clasă are douăzeci și opt de elevi, iar doisprezece sunt băieți. Ce întrebare nu se poate rezolva cu aceste date?', 'Câți ani are învățătoarea?', ['Câte fete sunt?', 'Câți băieți sunt?'], 'Întrebarea trebuie să se lege de datele din enunț.'),
    e('4 pachete cu câte 12 biscuiți; se mănâncă 18. Întrebăm doar „Câți biscuiți erau?”. Câte operații facem?', 'Sunt patru pachete cu câte doisprezece biscuiți și se mănâncă optsprezece. Dacă întrebăm doar câți biscuiți erau, câte operații facem?', 'una', ['două', 'trei'], 'Întrebarea mai scurtă scurtează rezolvarea: doar patru ori doisprezece.'),
    // de gândire
    e('Grafic: echipa A are 140 de puncte, echipa B de 2 ori mai puțin. Câte puncte au împreună?', 'Un grafic arată că echipa A are o sută patruzeci de puncte, iar echipa B de două ori mai puțin. Câte puncte au împreună?', 210, [280, 70], 'Întâi afli punctele echipei B, apoi aduni.'),
    e('Schemă: Ana are un segment de 200, Ion are 3 segmente la fel. Câte au împreună?', 'Într-o schemă, Ana are un segment care înseamnă două sute, iar Ion are trei segmente la fel. Câte au împreună?', 800, [600, 203], 'Ion are de trei ori mai mult decât Ana. Apoi aduni ce au amândoi.'),
    e('Bunica are 900 de lei, cheltuiește 300 și împarte restul în mod egal la 6 nepoți. Cât primește un nepot?', 'Bunica are nouă sute de lei, cheltuiește trei sute, iar restul îl împarte în mod egal celor șase nepoți. Câți lei primește un nepot?', 100, [150, 50], 'Exercițiul este: nouă sute minus trei sute, totul împărțit la șase.'),
    e('Ce exercițiu se potrivește cu povestea: „Am 50 de lei, cheltuiesc 14, iar restul îl împart în mod egal la 4 prieteni”?', 'Am cincizeci de lei, cheltuiesc paisprezece, iar restul îl împart în mod egal la patru prieteni. Ce exercițiu se potrivește?', '(50 − 14) : 4', ['50 − 14 : 4', '(50 + 14) : 4'], 'Întâi scazi ce ai cheltuit, de aceea scăderea stă în paranteză.'),
  ];
}
