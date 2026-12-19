// Matematică, clasa a IV-a (varianta Completă): Compunem și transformăm probleme, pe larg: problema rezolvată (enunț, întrebare,
// planul de rezolvare, exercițiul unic), cele trei transformări (schimbăm numerele, schimbăm întrebarea ca rezolvarea să se
// scurteze sau să se lungească, schimbăm legătura dintre date și deci operațiile, inclusiv „de … ori mai puțin”), compunerea din
// situații concrete, imagini, scheme cu segmente și exerciții cu paranteze, capcanele (numere fără sens, cuvânt schimbat fără
// operație schimbată, împărțirea care nu se potrivește) și probleme din tabele și grafice. Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-compunere-probleme-complet', baza: 'cl4-compunere-probleme', titlu: 'Compunem și transformăm probleme', icon: '✍️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-compunere-probleme'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// un rând din enunț, pe un cartonaș lat
const r = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fffbea', m: 21, x: 312, y, ...alt });
// problema cu serele: `p1` se schimbă când schimbăm numerele
const sere = (p1 = 'O fermă are 4 sere cu câte 230 de răsaduri.', alt = {}) => [
  r('p1', p1, 45, alt),
  r('p2', 'S-au vândut 650 de răsaduri.', 105),
  r('p3', 'Câte răsaduri au rămas?', 165, { bg: '#fde68a' }),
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
const MERE = { k: 'grafic', img: grafic([['echipa A', 120, '#93c5fd'], ['echipa B', 150, '#86efac'], ['echipa C', 90, '#fca5a5'], ['echipa D', 140, '#fde68a']], 'Mere culese (kg)'), m: 500, h: 260, x: 312, y: 150 };
const CARTI = tabel(['Luna', 'Cărți împrumutate'], [['septembrie', 180], ['octombrie', 245], ['noiembrie', 310]], [150, 380]);
const AUTOBUZE = [0, 1, 2].map((i) => ({ k: `bus${i}`, e: '🚌', l: '45 de locuri', m: 70, x: 85 + i * 150, y: 100 })).concat({ k: 'elevi', e: '🧒', l: '128 de elevi', m: 70, x: 545, y: 100 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi intri în atelierul unui autor de culegeri. Transformăm probleme rezolvate în trei feluri, apoi compunem probleme noi din situații, imagini, scheme, tabele și grafice.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că o problemă are date și o întrebare. Dar de ce să transform o problemă care e deja rezolvată?' },
  { c: 'B', poza: 'arata', t: 'Pentru că așa vezi cum este construită. Uite o problemă rezolvată. Enunțul ne dă datele și legătura dintre ele, iar întrebarea ne spune ce trebuie să aflăm.', s: { obiecte: sere() } },
  { c: 'B', poza: 'arata', t: 'Rezolvarea are un plan: câteva întrebări mici, fiecare cu operația ei. Întâi aflăm câte răsaduri erau în toate serele, apoi câte au rămas.', s: { creta: ['Câte erau? 4 × 230 = 920', 'Câte au rămas? 920 − 650 = 270'], cretaY: 220 } },
  { c: 'B', q: { text: 'Cum scriem rezolvarea într-un singur exercițiu?', var: ['4 × 230 − 650', '4 + 230 − 650', '4 × 650 − 230'], corect: '4 × 230 − 650', bine: 'Bravo! Înmulțirea se face înaintea scăderii, așa că nu ne trebuie paranteze. Rezultatul este două sute șaptezeci de răsaduri.', rau: 'Întâi sunt patru sere cu câte două sute treizeci, adică patru ori două sute treizeci. Apoi scădem cele șase sute cincizeci vândute.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul fel de transformare: schimbăm numerele. Povestea și întrebarea rămân, deci și planul de rezolvare rămâne același. Se schimbă doar calculele.', s: { obiecte: sere('O fermă are 5 sere cu câte 180 de răsaduri.', { lumina: true }), creta: ['5 × 180 − 650 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '5 × 180 − 650 = ?', rostit: 'Cinci ori o sută optzeci, minus șase sute cincizeci. Câte răsaduri au rămas?', var: [250, 350, 900], corect: 250, bine: 'Corect! Cinci ori o sută optzeci fac nouă sute, iar nouă sute minus șase sute cincizeci fac două sute cincizeci.', rau: 'Întâi înmulțim: cinci ori o sută optzeci fac nouă sute. Apoi scădem: nouă sute minus șase sute cincizeci fac două sute cincizeci.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel: schimbăm întrebarea. Dacă întrebăm doar câte răsaduri erau, rezolvarea se scurtează la o înmulțire. Dacă adăugăm o cerință, rezolvarea se lungește.', s: { obiecte: [...sere().slice(0, 2), r('p3', 'Cele rămase se pun în lădițe de câte 10.', 165), r('p4', 'Câte lădițe se umplu?', 225, { bg: '#fde68a', lumina: true })], creta: ['920 − 650 = 270', '270 : 10 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: '270 : 10 = ?', rostit: 'Două sute șaptezeci de răsaduri se pun în lădițe de câte zece. Câte lădițe se umplu?', var: [27, 270, 28], corect: 27, bine: 'Bravo! Două sute șaptezeci împărțit la zece fac douăzeci și șapte de lădițe. Întrebarea nouă a adus o a treia operație.', rau: 'Când împărțim la zece, tăiem zeroul de la sfârșit: două sute șaptezeci împărțit la zece fac douăzeci și șapte.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea fel: schimbăm legătura dintre date, și odată cu ea operațiile. Dacă la ferma cu nouă sute douăzeci de răsaduri s-au mai adus șase sute cincizeci, nu mai scădem, ci adunăm.', s: { obiecte: [], creta: ['au vândut 650: 920 − 650 = 270', 'au mai adus 650: 920 + 650 = 1 570'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Și înmulțirea se poate schimba. Dacă știm că în cele patru sere sunt în total nouă sute douăzeci de răsaduri, câte la fel în fiecare, aflăm o seră prin împărțire.', s: { creta: ['au vândut 650: 920 − 650 = 270', 'au mai adus 650: 920 + 650 = 1 570', 'în 4 sere la fel: 920 : 4 = 230'] } },
  { c: 'B', poza: 'arata', t: 'Cuvintele din enunț arată operația. La clasa a patra adăugăm unul nou: de atâtea ori mai puțin înseamnă împărțire.', s: { creta: ['cu … mai mult → +', 'cu … mai puțin → −', 'de … ori mai mult → ×', '!de … ori mai puțin → :'], cretaY: 40 } },
  { c: 'B', q: { text: 'Radu are 840 de lei, iar Ioana de 4 ori mai puțin. Câți lei are Ioana?', rostit: 'Radu are opt sute patruzeci de lei, iar Ioana de patru ori mai puțin. Câți lei are Ioana?', var: [210, 836, '3 360'], corect: 210, bine: 'Corect! De patru ori mai puțin înseamnă că împărțim: opt sute patruzeci împărțit la patru fac două sute zece lei.', rau: 'De patru ori mai puțin cere împărțire, nu scădere: opt sute patruzeci împărțit la patru fac două sute zece.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum compui tu, iar eu verific. Pornim de la o situație concretă: excursia clasei. Avem douăzeci și șase de elevi, un bilet la muzeu de doisprezece lei și autocarul de cinci sute douăzeci de lei pentru toată clasa.', s: { obiecte: [{ k: 'bus', e: '🚌', m: 90, x: 312, y: 70 }], creta: ['26 de elevi', 'biletul la muzeu: 12 lei', 'autocarul: 520 de lei'], cretaY: 140 } },
  { c: 'C', poza: 'gandeste', t: 'Câți lei costă excursia pentru toată clasa?' },
  { c: 'B', poza: 'bucuros', t: 'Bună întrebare! Planul: întâi biletele tuturor, apoi adăugăm autocarul. Douăzeci și șase ori doisprezece fac trei sute doisprezece, plus cinci sute douăzeci fac opt sute treizeci și doi de lei.', s: { creta: ['26 × 12 = 312', '312 + 520 = 832 de lei'], cretaY: 200 } },
  { c: 'B', q: { text: 'Autocarul se plătește în mod egal. Câți lei plătește un elev, cu tot cu biletul?', rostit: 'Transformăm întrebarea. Autocarul se plătește în mod egal de cei douăzeci și șase de elevi. Câți lei plătește un elev, cu tot cu biletul?', var: [32, 20, 532], corect: 32, bine: 'Bravo! Cinci sute douăzeci împărțit la douăzeci și șase fac douăzeci de lei, iar cu biletul de doisprezece lei fac treizeci și doi.', rau: 'Întâi împărțim autocarul: cinci sute douăzeci împărțit la douăzeci și șase fac douăzeci de lei. Apoi adăugăm biletul: douăzeci plus doisprezece fac treizeci și doi.' }, s: { creta: ['520 : 26 = ?', '? + 12 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Acum compunem după o imagine. Pe tablă sunt trei autobuze cu câte patruzeci și cinci de locuri și un grup de o sută douăzeci și opt de elevi. Ce întrebare se potrivește?', s: { obiecte: AUTOBUZE, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Câte locuri rămân libere după ce urcă toți elevii?' },
  { c: 'B', q: { text: 'Câte locuri rămân libere?', rostit: 'Trei autobuze cu câte patruzeci și cinci de locuri și o sută douăzeci și opt de elevi. Câte locuri rămân libere?', var: [7, 17, 135], corect: 7, bine: 'Corect! Trei ori patruzeci și cinci fac o sută treizeci și cinci de locuri, iar o sută treizeci și cinci minus o sută douăzeci și opt fac șapte.', rau: 'Întâi toate locurile: trei ori patruzeci și cinci fac o sută treizeci și cinci. Apoi scădem elevii: rămân șapte locuri libere.' }, s: { creta: ['3 × 45 − 128 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Compunem și după o schemă cu segmente. Segmentul Marei înseamnă o sută cincizeci de timbre. Al lui Radu are aceeași bucată și încă una de șaptezeci. Despre astfel de desene înveți mai mult la metoda figurativă.', s: { obiecte: [...segment('ma', 'Mara', [[200, '150', '#93c5fd']], 110), ...segment('ra', 'Radu', [[200, '150', '#93c5fd'], [100, '70', '#fca5a5']], 190)], creta: ['În total: ?'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câte timbre au Mara și Radu împreună?', rostit: 'Mara are o sută cincizeci de timbre, iar Radu cu șaptezeci mai multe. Câte timbre au împreună?', var: [370, 220, 300], corect: 370, bine: 'Bravo! Radu are o sută cincizeci plus șaptezeci, adică două sute douăzeci. Împreună: trei sute șaptezeci de timbre.', rau: 'Întâi Radu: o sută cincizeci plus șaptezeci fac două sute douăzeci. Apoi adunăm cu timbrele Marei: trei sute șaptezeci.' } },
  { c: 'B', poza: 'arata', t: 'Ultimul fel: compunem după un exercițiu cu paranteze. Parantezele cer ca întâi să scădem, apoi să împărțim. Povestea ta trebuie să respecte această ordine.', s: { obiecte: [], creta: ['!(1 000 − 250) : 5 = ?'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul are o mie de lei. Cheltuiește două sute cincizeci de lei pe semințe, iar restul îl împarte în mod egal celor cinci nepoți. Câți lei primește fiecare?' },
  { c: 'B', poza: 'bucuros', t: 'Povestea respectă ordinea din exercițiu! O mie minus două sute cincizeci fac șapte sute cincizeci, iar șapte sute cincizeci împărțit la cinci fac o sută cincizeci de lei.', s: { creta: ['!(1 000 − 250) : 5 = ?', '1 000 − 250 = 750', '750 : 5 = 150 de lei'] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'gandeste', t: 'Prima capcană: numerele schimbate trebuie să aibă sens. Două sere cu câte două sute treizeci de răsaduri înseamnă doar patru sute șaizeci. Ferma nu poate vinde șase sute cincizeci!', s: { obiecte: sere('O fermă are 2 sere cu câte 230 de răsaduri.', { tai: true }), creta: ['2 × 230 = 460', '460 − 650 = ? nu se poate!'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ce schimbare păstrează sensul problemei?', rostit: 'Ferma vinde șase sute cincizeci de răsaduri. Ce schimbare păstrează sensul problemei?', var: ['3 sere a câte 230', '2 sere a câte 230', '2 sere a câte 300'], corect: '3 sere a câte 230', bine: 'Bravo! Trei ori două sute treizeci fac șase sute nouăzeci, destul pentru șase sute cincizeci. Rămân patruzeci de răsaduri.', rau: 'Calculăm: două ori două sute treizeci fac patru sute șaizeci, două ori trei sute fac șase sute. Doar trei ori două sute treizeci, adică șase sute nouăzeci, ajunge.' }, s: { obiecte: sere('O fermă are ? sere cu câte ? răsaduri.'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: schimbi cuvântul, dar uiți să schimbi operația. Dacă Mihai are de trei ori mai mult decât Ana, nu adunăm trei, ci înmulțim cu trei.', s: { obiecte: [], creta: ['Ana: 240 de lei', 'Mihai: de 3 ori mai mult', '240 + 3 = 243 ✘', '!240 × 3 = 720 ✔'], cretaY: 50 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: împărțirea în mod egal trebuie să se potrivească. Dacă bunicul are patru nepoți, șapte sute cincizeci împărțit la patru dă o sută optzeci și șapte, rest doi. Autorul alege alte numere sau întreabă și de rest.', s: { creta: ['750 : 5 = 150 ✔', '750 : 4 = 187 rest 2', 'rămân 2 lei neîmpărțiți!'], cretaY: 110 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum compunem din tabele. Tabelul arată câte cărți a împrumutat biblioteca școlii în trei luni. Din el putem face multe probleme.', s: { obiecte: CARTI, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cu câte cărți s-au împrumutat mai multe în noiembrie decât în septembrie?' },
  { c: 'B', poza: 'bucuros', t: 'Scădem: trei sute zece minus o sută optzeci fac o sută treizeci. Transformăm întrebarea: câte cărți s-au împrumutat în cele trei luni? Adunăm și obținem șapte sute treizeci și cinci.', s: { creta: ['310 − 180 = 130', '180 + 245 + 310 = 735'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Și dintr-un grafic. Graficul cu bare arată câte kilograme de mere au cules patru echipe. Deasupra fiecărei bare scrie numărul de kilograme.', s: { obiecte: [MERE], creta: [] } },
  { c: 'B', q: { text: 'Toate merele se vând cu 3 lei kilogramul. Câți lei se încasează?', rostit: 'Toate merele culese de cele patru echipe se vând cu trei lei kilogramul. Câți lei se încasează?', var: ['1 500', '500', '1 530'], corect: '1 500', bine: 'Bravo! Întâi adunăm: o sută douăzeci, o sută cincizeci, nouăzeci și o sută patruzeci fac cinci sute de kilograme. Cinci sute ori trei fac o mie cinci sute de lei.', rau: 'Întâi aflăm toate kilogramele: cinci sute. Apoi înmulțim cu prețul: cinci sute ori trei fac o mie cinci sute de lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Am compus și eu una! Cu câte kilograme a cules echipa B mai mult decât echipa C? O sută cincizeci minus nouăzeci fac șaizeci.', s: { creta: ['150 − 90 = 60 kg'], cretaY: 300 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce face un autor de probleme.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Compunem și transformăm probleme', randuri: ['Schimbăm numerele: planul de rezolvare rămâne același.', 'Schimbăm întrebarea: rezolvarea se scurtează sau se lungește.', 'Schimbăm legătura dintre date și se schimbă operațiile.', 'Compunem din situații, imagini, scheme, exerciții, tabele și grafice.', 'Verificăm: numerele au sens și împărțirea se potrivește.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută ce s-a schimbat: numerele, cuvintele din enunț sau întrebarea. Cuvintele arată operația.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('3 cutii cu câte 150 de bile. Schimbăm 3 cutii cu 5 cutii. Câte bile sunt?', 'Sunt trei cutii cu câte o sută cincizeci de bile. Schimbăm trei cutii cu cinci cutii. Câte bile sunt acum?', 750, [450, 153], 'Planul rămâne același: înmulțești numărul nou de cutii cu o sută cincizeci.'),
    b('„De 5 ori mai puțin” cere…', 'Ce operație cere expresia de cinci ori mai puțin?', 'împărțirea', ['scăderea', 'înmulțirea'], 'De atâtea ori mai puțin înseamnă împărțire.'),
    b('Tabel: luni 320 de vizitatori, marți 280. Câți au fost în total?', 'În tabel scrie: luni, trei sute douăzeci de vizitatori, marți, două sute optzeci. Câți vizitatori au fost în total?', 600, [40, 580], 'În total înseamnă că aduni.'),
    // mediu
    e('6 rafturi cu câte 45 de cărți. Se mai aduc 30 de cărți. Ce exercițiu se potrivește?', 'Sunt șase rafturi cu câte patruzeci și cinci de cărți. Se mai aduc treizeci de cărți. Ce exercițiu arată câte cărți sunt acum?', '6 × 45 + 30', ['6 + 45 + 30', '6 × 45 − 30'], 'Întâi rafturile egale, apoi cărțile aduse.'),
    e('Dan are 480 de lei. Ana avea „cu 120 mai puțin”; schimbăm în „de 4 ori mai puțin”. Câți lei are Ana?', 'Dan are patru sute optzeci de lei. Schimbăm enunțul: Ana are de patru ori mai puțin. Câți lei are Ana?', 120, [360, 476], 'De patru ori mai puțin cere împărțire.'),
    e('Ai 100 de lei. Cumperi cărți a câte 30 de lei. Ce număr de cărți are sens?', 'Ai o sută de lei și cumperi cărți a câte treizeci de lei. Câte cărți poți cumpăra, ca problema să aibă sens?', '3 cărți', ['4 cărți', '5 cărți'], 'Calculează cât costă cărțile și compară cu o sută de lei.'),
    // de gândire
    e('Grafic: echipa A are 140 de puncte, echipa B de 2 ori mai puțin. Câte puncte au împreună?', 'Graficul arată: echipa A are o sută patruzeci de puncte, iar echipa B de două ori mai puțin. Câte puncte au împreună?', 210, [280, 142], 'Întâi afli punctele echipei B prin împărțire, apoi aduni.'),
    e('Bunica are 900 de lei, cheltuiește 300 și împarte restul în mod egal la 6 nepoți. Cât primește un nepot?', 'Bunica are nouă sute de lei, cheltuiește trei sute, iar restul îl împarte în mod egal la șase nepoți. Câți lei primește un nepot?', 100, [150, 50], 'Întâi afli restul, apoi împarți. Exercițiul este: paranteză, nouă sute minus trei sute, împărțit la șase.'),
  ];
}
