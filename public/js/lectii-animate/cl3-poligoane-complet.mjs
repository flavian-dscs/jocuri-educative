// Matematică, clasa a III-a (varianta Completă): Poligoanele și cercul – linia frântă închisă și definiția poligonului,
// laturi, vârfuri, unghiuri (mereu tot atâtea), numirea după vârfuri (triunghiul ABC), patrulaterele (dreptunghiul,
// pătratul ca dreptunghi special), cercul (centru, rază), desenarea cu rigla, echerul, compasul și șabloanele,
// gruparea după numărul de laturi și de unghiuri, capcanele (latura curbă, linia deschisă, poziția figurii, figurile
// ascunse) și aplicații (indicatoare, căsuța din figuri, numărarea figurilor dintr-un desen). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-poligoane-complet', baza: 'cl3-poligoane', titlu: 'Poligoanele și cercul', icon: '🔷', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-poligoane-cerc'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w = 200, h = 170) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, s, c = '#fde68a', m = 16) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const CONTUR = 'stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"';
// un poligon din puncte; cu litere = numele vârfurilor, scrise puțin în afara figurii
const poli = (pts, { fill = '#3b82f6', litere = '', extra = '', w = 200, h = 170 } = {}) => {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  let s = `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" fill-opacity=".45" ${CONTUR}/>`;
  [...litere].forEach((l, i) => {
    const [x, y] = pts[i], d = Math.hypot(x - cx, y - cy) || 1;
    s += txt((x + ((x - cx) / d) * 14).toFixed(1), (y + ((y - cy) / d) * 14 + 6).toFixed(1), l);
  });
  return svg(s + extra, w, h);
};
const regulat = (n, r = 66, start = -90) => Array.from({ length: n }, (_, i) => { const a = ((start + (360 / n) * i) * Math.PI) / 180; return [+(100 + r * Math.cos(a)).toFixed(1), +(88 + r * Math.sin(a)).toFixed(1)]; });
const TRI = [[100, 22], [176, 148], [24, 148]];
const F = {
  tri: (o) => poli(TRI, { fill: '#22c55e', ...o }),
  tri2: (o) => poli([[30, 40], [180, 80], [60, 150]], { fill: '#14b8a6', ...o }),
  patrat: (o) => poli([[40, 28], [160, 28], [160, 148], [40, 148]], { fill: '#3b82f6', ...o }),
  pent: (o) => poli(regulat(5), { fill: '#a855f7', ...o }),
  hex: (o) => poli(regulat(6, 66, 0), { fill: '#f59e0b', ...o }),
  dr: (o) => poli([[20, 40], [240, 40], [240, 140], [20, 140]], { fill: '#22c55e', w: 260, h: 170, ...o }),
  oarecare: (o) => poli([[30, 130], [50, 45], [120, 25], [175, 90], [110, 150]], { fill: '#ec4899', ...o }),
  // pătratul întors pe un vârf
  romb45: (o) => poli([[100, 12], [176, 88], [100, 164], [24, 88]], { fill: '#3b82f6', h: 176, ...o }),
  sageata: (o) => poli([[15, 70], [105, 70], [105, 35], [185, 85], [105, 135], [105, 100], [15, 100]], { fill: '#f97316', ...o }),
};
const colt = (x, y, dx, dy) => `<path d="M${x + dx} ${y} V${y + dy} H${x}" fill="none" stroke="#f472b6" stroke-width="3"/>`;
const UNGHIURI_P = colt(40, 28, 14, 14) + colt(160, 28, -14, 14) + colt(160, 148, -14, -14) + colt(40, 148, 14, -14);
const UNGHIURI_D = colt(20, 40, 14, 14) + colt(240, 40, -14, 14) + colt(240, 140, -14, -14) + colt(20, 140, 14, -14);
// linia frântă deschisă și cea închisă
const FRANTA_DESCHISA = svg(`<polyline points="20,140 60,40 110,110 160,30 185,120" fill="none" stroke="#fde68a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="20" cy="140" r="6" fill="#f472b6"/><circle cx="185" cy="120" r="6" fill="#f472b6"/>`);
const FRANTA_INCHISA = svg(`<polygon points="30,130 50,45 120,25 175,90 110,150" fill="none" stroke="#fde68a" stroke-width="5" stroke-linejoin="round"/>`);
// cercul cu centrul O și o rază
const CERC_RAZA = svg(`<circle cx="100" cy="88" r="70" fill="#ef4444" fill-opacity=".45" stroke="#fff8dc" stroke-width="4"/><line x1="100" y1="88" x2="170" y2="88" stroke="#fde68a" stroke-width="4"/><line x1="100" y1="88" x2="50.5" y2="38.5" stroke="#fde68a" stroke-width="3" stroke-dasharray="6 4"/><line x1="100" y1="88" x2="75.9" y2="153.8" stroke="#fde68a" stroke-width="3" stroke-dasharray="6 4"/><circle cx="100" cy="88" r="5" fill="#fde68a"/>${txt(112, 112, 'O')}${txt(138, 80, 'rază', '#fde68a', 15)}`);
// figuri cu o latură curbă: felia și semicercul
const FELIE = svg(`<path d="M100 150 L40 40 A125 125 0 0 1 160 40 Z" fill="#f59e0b" fill-opacity=".45" ${CONTUR}/>`);
const SEMICERC = svg(`<path d="M25 120 A75 75 0 0 1 175 120 Z" fill="#a855f7" fill-opacity=".45" ${CONTUR}/>`);
// figuri ascunse: triunghiul tăiat de un segment și dreptunghiul tăiat în trei fâșii
const TRI_TAIAT = (lum = false) => poli(TRI, { fill: '#22c55e', extra: `<line x1="100" y1="22" x2="125" y2="148" stroke="#fff8dc" stroke-width="4"/>${lum ? `<polygon points="100,22 176,148 24,148" fill="none" stroke="#f472b6" stroke-width="7" stroke-linejoin="round"/>` : ''}` });
const FASII = svg(`<rect x="20" y="40" width="220" height="100" fill="#3b82f6" fill-opacity=".45" ${CONTUR}/><line x1="93.3" y1="40" x2="93.3" y2="140" stroke="#fff8dc" stroke-width="4"/><line x1="166.7" y1="40" x2="166.7" y2="140" stroke="#fff8dc" stroke-width="4"/>`, 260, 170);
// căsuța desenată din figuri
const CASUTA = svg(`<polygon points="50,90 110,30 170,90" fill="#ef4444" fill-opacity=".55" ${CONTUR}/><rect x="60" y="90" width="100" height="100" fill="#f59e0b" fill-opacity=".45" ${CONTUR}/><rect x="70" y="105" width="20" height="20" fill="#bfdbfe" stroke="#fff8dc" stroke-width="3"/><rect x="130" y="105" width="20" height="20" fill="#bfdbfe" stroke="#fff8dc" stroke-width="3"/><rect x="95" y="140" width="30" height="50" fill="#92400e" stroke="#fff8dc" stroke-width="3"/><circle cx="220" cy="40" r="22" fill="#fde047" stroke="#fff8dc" stroke-width="3"/>`, 260, 200);

const fig = (k, img, x = 312, y = 170, m = 300, w = 200, h = 170) => ({ k, img, x, y, m, h: Math.round((m * h) / w) });
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
// cele șase figuri amestecate, apoi așezate în grupe după numărul de laturi
const AMESTEC = [
  fig('g1', F.tri(), 90, 110, 130), fig('g2', F.patrat(), 237, 110, 130), fig('g3', F.hex(), 384, 110, 130),
  fig('g4', F.tri2(), 531, 110, 130), fig('g5', F.dr(), 160, 260, 150, 260, 170), fig('g6', F.pent(), 464, 260, 130),
];
const GRUPE = [
  fig('g1', F.tri(), 60, 150, 100), fig('g4', F.tri2(), 160, 150, 100),
  fig('g2', F.patrat(), 265, 150, 100), fig('g5', F.dr(), 375, 150, 120, 260, 170),
  fig('g6', F.pent(), 480, 150, 100), fig('g3', F.hex(), 575, 150, 90),
  et('e1', '3 laturi', 110, 250, '#bbf7d0'), et('e2', '4 laturi', 320, 250, '#bfdbfe'), et('e3', 'mai multe', 528, 250, '#fde68a'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm pe larg poligoanele și cercul: cum le recunoaștem, cum le desenăm cu instrumentele și cum găsim figurile ascunse într-un desen.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja pătratul, dreptunghiul, triunghiul și cercul. Ce mai e de aflat despre ele?', s: { obiecte: [fig('f1', F.tri(), 90, 170, 130), fig('f2', F.patrat(), 237, 170, 130), fig('f3', F.dr(), 384, 170, 150, 260, 170), fig('f4', CERC_RAZA, 531, 170, 130)] } },
  { c: 'B', poza: 'arata', t: 'Multe! Pornim de la linii. O linie frântă este făcută din segmente lipite cap la cap. Dacă ultimul segment se întoarce exact în punctul de plecare, linia frântă este închisă.', s: { obiecte: [fig('l1', FRANTA_DESCHISA, 170, 160, 250), fig('l2', FRANTA_INCHISA, 454, 160, 250), et('e1', 'deschisă', 170, 300, '#fecdd3'), et('e2', 'închisă', 454, 300, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Care linie frântă este închisă?', var: ['cea din dreapta', 'cea din stânga'], corect: 'cea din dreapta', bine: 'Corect! La linia din dreapta, ultimul segment ajunge exact în punctul de plecare. Ea înconjoară o bucată din tablă.', rau: 'La linia din stânga, capetele nu se întâlnesc: rămâne o deschidere. Linia din dreapta se închide, deci ea este închisă.' }, s: { obiecte: [fig('l1', FRANTA_DESCHISA, 170, 160, 250), fig('l2', FRANTA_INCHISA, 454, 160, 250)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum definiția. Poligonul este figura mărginită de o linie frântă închisă. Segmentele acestei linii se numesc laturile poligonului.', s: { obiecte: [fig('l2', F.oarecare(), 230, 170, 280), et('e1', 'poligon', 500, 130, '#fde68a', 28), et('e2', 'laturi = segmente', 500, 210)] } },
  { c: 'B', poza: 'arata', t: 'Punctul în care se întâlnesc două laturi se numește vârf. Două laturi vecine formează un unghi. Numim poligonul după vârfurile lui: acesta este triunghiul A B C.', s: { obiecte: [fig('t', F.tri({ litere: 'ABC' }), 230, 175, 280), et('e1', 'vârfuri: A, B, C', 500, 110), et('e2', 'laturi: AB, BC, CA', 500, 180), et('e3', '3 unghiuri', 500, 250)] } },
  { c: 'B', poza: 'arata', t: 'Observă ceva important: la orice poligon, laturile, vârfurile și unghiurile sunt tot atâtea. Triunghiul are câte trei, patrulaterul câte patru, pentagonul câte cinci.', s: { obiecte: [], creta: ['triunghi: 3 laturi, 3 vârfuri, 3 unghiuri', 'patrulater: 4 laturi, 4 vârfuri, 4 unghiuri', 'pentagon: 5 laturi, 5 vârfuri, 5 unghiuri', 'hexagon: 6 laturi, 6 vârfuri, 6 unghiuri'], cretaY: 100 } },
  { c: 'B', q: { text: 'Un poligon are 7 vârfuri. Câte laturi are?', rostit: 'Un poligon are șapte vârfuri. Câte laturi are?', var: [7, 6, 14], corect: 7, bine: 'Bravo! Laturile, vârfurile și unghiurile sunt mereu tot atâtea: șapte vârfuri, șapte laturi și șapte unghiuri.', rau: 'Între oricare două vârfuri vecine este câte o latură, așa că sunt tot atâtea. Șapte vârfuri înseamnă șapte laturi.' } },
  { c: 'B', poza: 'arata', t: 'Acum patrulaterele cunoscute. Dreptunghiul are patru unghiuri drepte, iar laturile opuse sunt egale: două lungimi și două lățimi. Pătratul are patru unghiuri drepte și toate laturile egale.', s: { obiecte: [fig('f3', F.dr({ extra: UNGHIURI_D + txt(130, 30, '6 cm') + txt(130, 162, '6 cm') + txt(46, 95, '3 cm', '#fde68a', 14) + txt(214, 95, '3 cm', '#fde68a', 14) }), 180, 170, 300, 260, 170), fig('f2', F.patrat({ extra: UNGHIURI_P + txt(100, 20, '4 cm') + txt(100, 166, '4 cm') }), 470, 170, 230)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Deci pătratul are tot ce îi trebuie unui dreptunghi, plus laturile egale. Pătratul este un dreptunghi special. Orice pătrat este dreptunghi, dar nu orice dreptunghi este pătrat.', s: { obiecte: [et('e1', 'dreptunghi: 4 unghiuri drepte', 312, 110, '#bbf7d0'), et('e2', 'pătrat: 4 unghiuri drepte', 312, 190, '#bfdbfe'), et('e3', '+ toate laturile egale', 312, 250, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Adevărat sau fals: orice pătrat este dreptunghi.', rostit: 'Adevărat sau fals? Orice pătrat este un dreptunghi.', var: ['adevărat', 'fals'], corect: 'adevărat', bine: 'Corect! Pătratul are patru unghiuri drepte și laturile opuse egale, ca orice dreptunghi. În plus, are toate laturile egale.', rau: 'Pătratul are tot ce îi trebuie unui dreptunghi: patru unghiuri drepte și laturile opuse egale. Este un dreptunghi special, cu toate laturile egale.' } },
  { c: 'B', poza: 'arata', t: 'Cercul este o linie curbă închisă. Punctul din mijloc se numește centru. Segmentul care unește centrul cu un punct de pe cerc se numește rază. Toate razele aceluiași cerc sunt egale.', s: { obiecte: [fig('f4', CERC_RAZA, 230, 170, 290), et('e1', 'centrul: O', 500, 120, '#fde68a'), et('e2', 'raza: de la O la cerc', 500, 190), et('e3', 'nu are laturi drepte', 500, 260, '#fecdd3')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm. Laturile le tragem cu rigla. Unghiul drept îl verificăm cu echerul. Cercul îl desenăm cu compasul. Iar o figură gata făcută o putem contura după un șablon.', s: { obiecte: [{ k: 'i1', e: '📏', m: 70, x: 90, y: 150, l: 'rigla' }, { k: 'i2', e: '📐', m: 70, x: 238, y: 150, l: 'echerul' }, et('i3', 'compasul', 386, 150, '#fde68a', 24), et('i4', 'șablonul', 534, 150, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc un pătrat? Trag cu rigla o latură de patru centimetri. Pun echerul în capătul ei și trag a doua latură, tot de patru centimetri.', s: { obiecte: [fig('f2', svg(`<polyline points="40,28 160,28 160,148" fill="none" ${CONTUR}/>${colt(160, 28, -14, 14)}`), 312, 170, 280)] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Continui la fel până închizi figura. La sfârșit verifici cu echerul toate cele patru unghiuri și cu rigla toate cele patru laturi.', s: { obiecte: [fig('f2', F.patrat({ extra: UNGHIURI_P }), 312, 170, 280)] } },
  { c: 'B', q: { text: 'Cu ce instrument desenăm un cerc?', var: ['compasul', 'echerul', 'rigla'], corect: 'compasul', bine: 'Bravo! Înțepăm vârful compasului în centru și îl rotim. Așa toate punctele ies la aceeași distanță de centru.', rau: 'Rigla trage linii drepte, iar echerul verifică unghiul drept. Cercul îl desenăm cu compasul, rotindu-l în jurul centrului.' }, s: { obiecte: [fig('f4', CERC_RAZA, 312, 170, 280)] } },
  { c: 'B', poza: 'arata', t: 'Acum grupăm figurile. Pe tablă sunt șase figuri amestecate. Le punem în grupe după numărul de laturi: cu trei laturi, cu patru laturi și cu mai multe.', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Cele două triunghiuri merg împreună, au câte trei laturi. Pătratul și dreptunghiul au câte patru. Pentagonul și hexagonul au mai multe.', s: { obiecte: GRUPE } },
  { c: 'B', q: { text: 'Câte figuri de pe tablă au patru unghiuri?', rostit: null, var: [2, 4, 3], corect: 2, bine: 'Corect! Pătratul și dreptunghiul. Câte laturi are o figură, atâtea unghiuri are, deci grupele sunt aceleași.', rau: 'Numărul unghiurilor este egal cu numărul laturilor. În grupa cu patru laturi sunt doar două figuri: pătratul și dreptunghiul.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu orice figură închisă este poligon. Dacă are măcar o margine curbă, ca o felie de pizza sau un semicerc, nu este poligon. Toate laturile trebuie să fie segmente.', s: { obiecte: [fig('c1', FELIE, 190, 170, 230), fig('c2', SEMICERC, 434, 170, 230), et('e1', 'nu sunt poligoane', 312, 320, '#fecdd3')] } },
  { c: 'B', q: { text: 'Care figură este poligon?', var: ['figura C', 'figura A', 'figura B'], corect: 'figura C', bine: 'Corect! Figura C este închisă și are numai laturi drepte. A are o margine curbă, iar B nu se închide.', rau: 'Figura A are o margine curbă, iar figura B este o linie deschisă. Doar figura C este închisă și are numai segmente: ea este poligon.' }, s: { obiecte: [fig('c1', FELIE, 110, 160, 170), fig('l1', FRANTA_DESCHISA, 312, 160, 170), fig('c3', F.sageata(), 514, 160, 170), et('e1', 'A', 110, 280, '#fde68a'), et('e2', 'B', 312, 280, '#fde68a'), et('e3', 'C', 514, 280, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: poziția nu schimbă figura. Un pătrat așezat pe un vârf rămâne pătrat. Are tot patru laturi egale și patru unghiuri drepte. Doar l-am rotit.', s: { obiecte: [fig('f2', F.patrat(), 180, 170, 200), fig('f5', F.romb45(), 444, 175, 220, 200, 176)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană, cea mai vicleană: figurile ascunse. Un segment taie triunghiul în două. Câte triunghiuri vezi în desen?', s: { obiecte: [fig('h', TRI_TAIAT(), 312, 170, 300)] } },
  { c: 'C', poza: 'gandeste', t: 'Văd două triunghiuri mici, unul în stânga și unul în dreapta!' },
  { c: 'B', poza: 'arata', t: 'Ai găsit două, dar mai este unul: triunghiul mare, care le cuprinde pe amândouă. Sunt trei. Numărăm întâi figurile mici, apoi pe cele făcute din câte două, din câte trei și tot așa.', s: { obiecte: [fig('h', TRI_TAIAT(true), 312, 170, 300)], creta: ['2 mici + 1 mare = 3 triunghiuri'], cretaY: 340 } },
  { c: 'B', q: { text: 'Un dreptunghi e împărțit în 3 fâșii. Câte dreptunghiuri sunt în total?', rostit: 'Un dreptunghi este împărțit în trei fâșii, una lângă alta. Câte dreptunghiuri sunt în total în desen?', var: [6, 3, 4], corect: 6, bine: 'Bravo! Trei fâșii mici, două făcute din câte două fâșii vecine și unul mare, din toate trei: trei plus doi plus unu egal șase.', rau: 'Nu uita figurile compuse. Trei dreptunghiuri mici, două din câte două fâșii vecine și unul mare: șase în total.' }, s: { obiecte: [fig('h', FASII, 312, 160, 340, 260, 170)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Poligoanele sunt peste tot în jurul nostru. Indicatoarele de avertizare sunt triunghiuri. Indicatorul Stop are opt laturi și se numește octogon. Fagurii albinelor sunt hexagoane.', s: { obiecte: [{ k: 'a1', e: '⚠️', m: 90, x: 130, y: 150, l: 'triunghi' }, { k: 'a2', e: '🛑', m: 90, x: 312, y: 150, l: 'octogon: 8 laturi' }, { k: 'a3', e: '🐝', m: 90, x: 494, y: 150, l: 'hexagon' }], creta: [] } },
  { c: 'B', q: { text: 'Indicatorul Stop are 8 laturi. Câte vârfuri are?', rostit: 'Indicatorul Stop are opt laturi. Câte vârfuri are?', var: [8, 4, 16], corect: 8, bine: 'Corect! La orice poligon, vârfurile sunt tot atâtea cât laturile: opt.', rau: 'Laturile și vârfurile unui poligon sunt mereu tot atâtea. Opt laturi înseamnă opt vârfuri.' } },
  { c: 'B', poza: 'arata', t: 'Acum un desen făcut numai din figuri: o căsuță. Corpul casei este un pătrat, acoperișul un triunghi, ușa un dreptunghi, ferestrele două pătrate mici, iar soarele un cerc.', s: { obiecte: [fig('casa', CASUTA, 312, 175, 330, 260, 200)] } },
  { c: 'B', q: { text: 'Câte pătrate sunt în desenul căsuței?', rostit: null, var: [3, 2, 1], corect: 3, bine: 'Bravo! Corpul casei și cele două ferestre: trei pătrate. Ușa este un dreptunghi, pentru că e mai înaltă decât e de lată.', rau: 'Numără și pătratul mare, corpul casei, nu doar ferestrele. Sunt trei pătrate. Ușa nu e pătrat: e mai înaltă decât e de lată.' } },
  { c: 'C', poza: 'bucuros', t: 'Și camera mea e plină de figuri! Masa e un dreptunghi, ceasul e un cerc, iar tabloul e un pătrat.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt poligoanele și cercul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Poligoanele și cercul', randuri: ['Poligonul este mărginit de o linie frântă închisă.', 'Laturile, vârfurile și unghiurile sunt tot atâtea.', 'Triunghi: 3 laturi. Patrulater: 4. Pentagon: 5. Hexagon: 6.', 'Pătratul este un dreptunghi cu toate laturile egale.', 'Cercul are un centru și raze egale. Nu este poligon.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără laturile: triunghiul are trei, patrulaterul patru, pentagonul cinci, hexagonul șase.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte unghiuri are un pentagon?', null, 5, [6, 4]),
    b('Cu ce instrument verificăm un unghi drept?', null, 'echerul', ['compasul', 'rigla'], 'Rigla trage linii, compasul desenează cercuri, echerul are un colț drept.'),
    b('Segmentul de la centrul cercului până la cerc se numește…', 'Cum se numește segmentul de la centrul cercului până la cerc?', 'rază', ['latură', 'vârf'], 'Toate aceste segmente ale unui cerc sunt egale.'),
    // mediu
    e('Un poligon are 6 laturi. Cum se numește?', 'Un poligon are șase laturi. Cum se numește?', 'hexagon', ['pentagon', 'patrulater']),
    e('Care figură NU este poligon?', 'Care figură nu este poligon?', 'semicercul', ['pătratul', 'triunghiul'], 'Poligonul are numai laturi drepte, fără margini curbe.'),
    e('Un pătrat are latura de 6 cm. Câte laturi de 6 cm are?', 'Un pătrat are latura de șase centimetri. Câte laturi de șase centimetri are?', 4, [2, 1], 'Pătratul are toate laturile egale.'),
    // de gândire
    e('Într-un pătrat unim colțurile opuse cu două segmente. Câte triunghiuri sunt în desen?', 'Într-un pătrat unim colțurile opuse, cu două segmente. Câte triunghiuri sunt în desen, cu totul?', 8, [4, 6], 'Numără întâi cele patru triunghiuri mici, apoi pe cele făcute din câte două triunghiuri mici vecine.'),
    e('Laturile și vârfurile unui poligon, numărate împreună, sunt 12. Ce poligon este?', 'Numărăm laturile și vârfurile unui poligon, împreună. Ies douăsprezece. Ce poligon este?', 'hexagon', ['pentagon', 'patrulater'], 'Laturile și vârfurile sunt tot atâtea, deci fiecare este jumătate din total.'),
  ];
}
