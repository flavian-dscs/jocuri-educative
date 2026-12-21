// Științe ale naturii, clasa a IV-a (varianta Integrală): Micul cercetător își face propriul plan de investigație — toată
// lecția de la școală, spusă concis (competențele 2.1–2.5: planul propriu, aplicarea lui, reprezentarea grafică, concluzia
// și prezentarea). Ce știm deja: observăm cu simțurile, măsurăm cu instrumente (rigla, cântarul, termometrul, ceasul);
// etapele investigației. Întrebarea și predicția: întrebarea care se poate cerceta (se verifică prin observare și
// măsurare), întrebarea mare împărțită în întrebări mici, predicția (ipoteza) cu „Cred că..., pentru că...”; predicția
// infirmată nu e o greșeală. Testul corect: variabila, martorul, ce păstrăm la fel (și lumina). Măsurare, materiale,
// siguranță: ce măsurăm și când (ce numim „sămânță încolțită”), materialele exacte, siguranța, tabelul pregătit dinainte.
// Datele și graficul cu bare (axele). Concluzia („Datele arată că..., deci...”, confirmată sau infirmată) și comunicarea
// (afiș, prezentare, ce aș face altfel). Capcane: două variabile deodată, diferența ascunsă, concluzia prea mare, o singură
// măsurare. Aplicăm: copilul planifică și aplică singur o investigație nouă (pe ce hârtie urcă apa cel mai sus), cu trei
// încercări, rezultatul din mijloc, grafic și concluzie. Date originale; desenele sunt cele din varianta Completă.
// Varianta De bază: cl4-investigatie. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-investigatie-integral', baza: 'cl4-investigatie', titlu: 'Micul cercetător: îmi fac propriul plan de investigație', icon: '🔬', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-investigatie-plan-propriu'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Întrebarea și predicția', 'Testul corect', 'Măsurare, materiale, siguranță', 'Datele și graficul', 'Concluzia și prezentarea', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;

// Grafic cu bare: [eticheta, valoare, culoare]; axa din stânga de la 0 la max, din `pas` în `pas`.
const grafic = (titlu, axa, bare, max, pas) => {
  const X0 = 80, Y0 = 232, H = 170, L = 450, w = L / bare.length;
  let s = '<rect width="560" height="280" rx="14" fill="#ffffff"/>' + txt(290, 26, titlu, 17);
  for (let v = 0; v <= max; v += pas) {
    const y = Y0 - (v / max) * H;
    s += `<line x1="${X0}" y1="${y}" x2="${X0 + L}" y2="${y}" stroke="#e2e8f0" stroke-width="1.5"/>` + txt(X0 - 8, y + 5, v, 13, '#475569', 'end');
  }
  bare.forEach(([eticheta, v, c], i) => {
    const h = (v / max) * H, x = X0 + i * w + w * 0.2, mij = X0 + i * w + w / 2;
    s += `<rect id="bara-${i}" data-valoare="${v}" data-max="${max}" x="${x}" y="${Y0 - h}" width="${w * 0.6}" height="${h}" fill="${c}"/>`;
    s += txt(mij, Y0 - h - 8, v, 17) + txt(mij, Y0 + 24, eticheta, 14);
  });
  s += `<line x1="${X0}" y1="${Y0 - H - 10}" x2="${X0}" y2="${Y0}" stroke="#334155" stroke-width="2.5"/><line x1="${X0}" y1="${Y0}" x2="${X0 + L}" y2="${Y0}" stroke="#334155" stroke-width="2.5"/>`;
  s += `<text x="22" y="${Y0 - H / 2}" font-size="13" font-family="Arial" font-weight="700" fill="#475569" text-anchor="middle" transform="rotate(-90 22 ${Y0 - H / 2})">${axa}</text>`;
  return svg(s, 560, 280);
};
const imagine = (k, img) => [{ k, img, x: 312, y: 190, m: 560, h: 280 }];

const START = [ob('i0', '🔬', '', 120, 140, 90), ob('i1', '❓', 'întrebarea', 260, 140, 70), ob('i2', '📋', 'planul', 380, 140, 70), ob('i3', '📊', 'graficul', 500, 140, 70), et('z', 'Azi cercetezi pe cont propriu.', 312, 300, '#fde68a', 22)];
const INTREBARI = [
  et('b1', '✔ Urcă apa mai sus pe prosopul de hârtie?', 312, 70, '#bbf7d0', 20), et('b1x', 'se verifică măsurând', 312, 120, '#f8fafc', 17),
  et('b2', '✘ Care minge e cea mai frumoasă?', 312, 210, '#fecaca', 20), et('b2x', 'fiecare are altă părere', 312, 260, '#f8fafc', 17),
];
const MARE = [
  et('m0', 'De ce au nevoie semințele ca să încolțească?', 312, 50, '#bfdbfe', 20),
  { k: 'sg1', w: '↙', x: 200, y: 115, m: 44, c: '#fde68a' }, { k: 'sg2', w: '↘', x: 424, y: 115, m: 44, c: '#fde68a' },
  et('m1', 'Au nevoie de apă?', 170, 185, '#f8fafc', 20), et('m2', 'Au nevoie de căldură?', 454, 185, '#f8fafc', 20),
  et('m3', 'testul 1', 170, 245, '#e9d5ff', 18), et('m4', 'testul 2', 454, 245, '#e9d5ff', 18),
  et('m5', 'PREDICȚIA: Cred că..., pentru că...', 312, 335, '#fde68a', 20),
];
const VARIABILA = [
  et('v1', 'VARIABILA = lucrul pe care îl schimb', 312, 70, '#fecaca', 22),
  et('v2', 'o singură variabilă într-un test', 312, 150, '#f8fafc', 20),
  et('v3', 'restul: păstrat la fel', 312, 220, '#bbf7d0', 20),
  et('v4', 'așa se face un TEST CORECT', 312, 300, '#fde68a', 22),
];
const PAHARE = [
  ob('pa', '🥛', '', 110, 80, 76), et('pa1', 'A: ud, cald', 110, 160, '#bfdbfe', 19), et('pa2', 'MARTORUL', 110, 210, '#fde68a', 17),
  ob('pb', '🥛', '', 312, 80, 76), et('pb1', 'B: uscat, cald', 312, 160, '#fde68a', 19),
  ob('pc', '🥛', '', 514, 80, 76), et('pc1', 'C: ud, rece', 514, 160, '#e0f2fe', 19),
  et('t1', 'testul apei: A cu B', 312, 285, '#f8fafc', 20), et('t2', 'testul căldurii: A cu C', 312, 345, '#f8fafc', 20),
];
const LA_FEL = [
  et('h', 'CE PĂSTREZ LA FEL', 312, 36, '#bbf7d0', 22),
  et('l1', 'același soi, boabe de aceeași mărime, câte 10', 312, 95, '#f8fafc', 19),
  et('l2', 'aceeași vată, câte 3 linguri de apă la A și C', 312, 150, '#f8fafc', 19),
  et('l3', 'toate la întuneric (frigiderul e întunecat)', 312, 205, '#f8fafc', 19),
  et('l4', 'aceleași pahare, cu etichete', 312, 260, '#f8fafc', 19),
  et('l5', 'privim la aceeași oră, în aceleași zile', 312, 315, '#f8fafc', 19),
];
const MASOR = [
  et('h1', 'CE MĂSOR: semințele încolțite, în zilele 1, 3, 5, 7', 312, 40, '#bfdbfe', 18),
  et('h2', 'încolțită = a ieșit un colț alb, cât de mic', 312, 95, '#f8fafc', 18),
  et('h3', 'MATERIALELE', 160, 160, '#fde68a', 19), et('h4', 'SIGURANȚA', 464, 160, '#fecaca', 19),
  et('m1', '3 pahare, vată, lingură', 160, 215, '#f8fafc', 17), et('m2', '30 de boabe de fasole, apă', 160, 265, '#f8fafc', 17), et('m3', '3 etichete, caietul', 160, 315, '#f8fafc', 17),
  et('s1', 'nu gustăm semințele', 464, 215, '#f8fafc', 17), et('s2', 'spălăm mâinile', 464, 265, '#f8fafc', 17), et('s3', 'frigiderul: cu voie', 464, 315, '#f8fafc', 17),
];
const XT = [80, 230, 390, 545];
const rnd = (i, cel, bg = '#f8fafc', m = 17) => cel.map((w, j) => et(`t${i}${j}`, w, XT[j], 60 + i * 62, bg, m));
const DATE = { 'ziua 1': ['0', '0', '0'], 'ziua 3': ['3', '0', '0'], 'ziua 5': ['8', '0', '0'], 'ziua 7': ['9', '0', '0'] };
const TABEL = (plin) => [
  ...rnd(0, ['Ziua', 'A: ud, cald', 'B: uscat, cald', 'C: ud, rece'], '#bfdbfe', 16),
  ...Object.entries(DATE).flatMap(([z, v], i) => rnd(i + 1, [z, ...(plin ? v : ['', '', ''])])),
];
const GRAFIC = imagine('gr', grafic('Semințe încolțite în ziua 7 (din 10)', 'semințe', [['A: ud, cald', 9, '#16a34a'], ['B: uscat, cald', 0, '#f59e0b'], ['C: ud, rece', 0, '#3b82f6']], 10, 2));
const CONCL = [
  et('c1', 'Datele arată că...', 312, 50, '#bfdbfe', 22),
  et('c2', 'fără apă (B) și la rece (C) n-a încolțit nicio sămânță,', 312, 115, '#f8fafc', 18),
  et('c3', 'iar cu apă și căldură (A) au încolțit 9 din 10.', 312, 170, '#f8fafc', 18),
  et('c4', 'Deci...', 312, 235, '#bbf7d0', 22),
  et('c5', 'fasolea are nevoie de apă și de căldură ca să încolțească.', 312, 295, '#f8fafc', 18),
  et('c6', 'Ipoteza s-a confirmat.', 312, 355, '#fde68a', 20),
];
const PREZENTARE = [ob('a0', '🪧', 'afișul', 150, 110, 90), ob('a1', '🗣️', 'prezentarea', 474, 110, 90), et('a2', 'ce am întrebat · ce am schimbat · ce am măsurat', 312, 240, '#f8fafc', 18), et('a3', 'graficul · concluzia · ce aș face altfel', 312, 300, '#f8fafc', 18)];
const DOUA = [ob('d1', '🥛', 'B: uscat, cald', 170, 120, 90), ob('d2', '🥛', 'C: ud, rece', 454, 120, 90), et('dz', 'Diferă și apa, și căldura: nu aflăm nimic sigur.', 312, 300, '#fecaca', 20)];
const ASCUNS = [ob('h1', '☀️', 'A: pe pervaz, la soare', 170, 120, 90), ob('h2', '🧊', 'C: în frigider, la întuneric', 454, 120, 90), et('hz', 'Diferă căldura, dar și lumina: o diferență ascunsă!', 312, 300, '#fecaca', 19)];
const MARE_CONCL = [et('g1', '✔ Fasolea are nevoie de apă ca să încolțească.', 312, 110, '#bbf7d0', 20), et('g2', '✘ Toate semințele din lume au nevoie de căldură.', 312, 200, '#fecaca', 20), et('g3', 'Concluzia vorbește doar despre ce am cercetat.', 312, 300, '#fde68a', 20)];
const HARTII = [
  ob('h0', '🥛', 'apă colorată', 312, 70, 70),
  et('h1', 'prosop de hârtie', 100, 180, '#f8fafc', 18), et('h2', 'șervețel', 250, 180, '#f8fafc', 18), et('h3', 'hârtie de ziar', 395, 180, '#f8fafc', 18), et('h4', 'foaie de scris', 535, 180, '#f8fafc', 18),
  et('hq', 'Pe ce hârtie urcă apa cel mai sus?', 312, 290, '#bfdbfe', 22),
];
const PLAN_HARTII = [
  et('p1', 'SCHIMB: doar felul hârtiei', 312, 36, '#fecaca', 21),
  et('p2', 'LA FEL: fâșii de 20 cm × 2 cm, aceeași apă', 312, 95, '#bbf7d0', 19),
  et('p3', 'capătul în apă la fel de adânc, 1 cm', 312, 150, '#bbf7d0', 19),
  et('p4', 'MĂSOR: cât urcă apa în 5 minute (cm)', 312, 210, '#bfdbfe', 19),
  et('p5', 'de 3 ori pentru fiecare hârtie', 312, 265, '#f8fafc', 19),
  et('p6', 'SIGURANȚA: colorant alimentar, ștergem apa vărsată', 312, 325, '#fecaca', 17),
];
const XH = [100, 250, 370, 490];
const rh = (i, cel, bg = '#f8fafc', m = 17) => cel.map((w, j) => et(`h${i}${j}`, w, XH[j], 60 + i * 62, bg, m));
// trei încercări pentru fiecare hârtie, în centimetri; pe grafic trece rezultatul din mijloc
const MASURI = [['prosop de hârtie', [9, 8, 9]], ['șervețel', [6, 7, 6]], ['hârtie de ziar', [5, 3, 4]], ['foaie de scris', [2, 1, 2]]];
const mijloc = (v) => [...v].sort((a, b) => a - b)[1];
const TABEL_HARTII = [
  ...rh(0, ['Hârtia', 'încercarea 1', 'încercarea 2', 'încercarea 3'], '#bfdbfe', 15),
  ...MASURI.flatMap(([h, v], i) => rh(i + 1, [h, ...v.map((x) => `${x} cm`)])),
];
const GRAFIC_HARTII = imagine('gh', grafic('Cât a urcat apa în 5 minute (cm)', 'centimetri', MASURI.map(([h, v], i) => [h, mijloc(v), ['#16a34a', '#3b82f6', '#f59e0b', '#a855f7'][i]]), 10, 2));


const INSTRUMENTE = [
  ob('in1', '📏', 'rigla: lungimea', 90, 130, 64), ob('in2', '⚖️', 'cântarul: masa', 240, 130, 64), ob('in3', '🌡️', 'termometrul: temperatura', 390, 130, 64), ob('in4', '⏱️', 'ceasul: timpul', 530, 130, 64),
  et('in5', 'observăm cu simțurile · măsurăm cu instrumente', 312, 300, '#fde68a', 19),
];
const ETAPE = [
  et('e0', 'ETAPELE INVESTIGAȚIEI', 312, 36, '#bfdbfe', 22),
  et('e1', '1. întrebarea', 170, 100, '#f8fafc', 19), et('e2', '2. predicția', 170, 165, '#f8fafc', 19), et('e3', '3. planul', 170, 230, '#f8fafc', 19), et('e4', '4. experimentul', 170, 295, '#f8fafc', 19),
  et('e5', '5. datele: tabel, grafic', 454, 100, '#f8fafc', 19), et('e6', '6. concluzia', 454, 165, '#f8fafc', 19), et('e7', '7. prezentarea', 454, 230, '#f8fafc', 19),
];
const PREDICTIE = [
  et('pr1', 'PREDICȚIA (IPOTEZA)', 312, 60, '#fde68a', 24),
  et('pr2', 'Cred că semințele au nevoie de apă și de căldură,', 312, 150, '#f8fafc', 18),
  et('pr3', 'pentru că plantele răsar primăvara, în pământ umed și cald.', 312, 205, '#f8fafc', 17),
  et('pr4', 'confirmată sau infirmată: amândouă ne învață ceva', 312, 300, '#bbf7d0', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre investigație: alegi întrebarea, îți faci planul, îl aplici, arăți datele într-un grafic și îți prezinți concluzia. Devii cercetător pe cont propriu.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am multe întrebări! Care minge e cea mai frumoasă? Urcă apa mai sus pe un prosop de hârtie decât pe o foaie de scris?' },
  { c: 'B', poza: 'arata', t: 'Ca să afli răspunsuri sigure, ai nevoie de un plan. Hai să vedem pas cu pas cum îl faci.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja să observi cu simțurile și să măsori cu instrumente. Rigla măsoară lungimea, cântarul măsoară masa, termometrul, temperatura, iar ceasul, timpul.', s: { obiecte: INSTRUMENTE } },
  { c: 'B', q: { text: 'Cu ce măsori cât a crescut o plantă într-o săptămână?', var: ['cu rigla', 'cu termometrul', 'cu cântarul'], corect: 'cu rigla', bine: 'Corect! Înălțimea plantei e o lungime, iar lungimea se măsoară cu rigla.', rau: 'Termometrul măsoară temperatura, cântarul măsoară masa. Înălțimea plantei se măsoară cu rigla.' }, s: { obiecte: cu(INSTRUMENTE, 'in1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O investigație are etape. Pornim de la o întrebare și facem o predicție. Scriem planul și facem experimentul. Notăm datele în tabel și le arătăm într-un grafic. Tragem concluzia și o prezentăm colegilor.', s: { obiecte: ETAPE } },
  { c: 'B', q: { text: 'Ce facem înainte de a începe experimentul?', var: ['scriem planul', 'scriem concluzia', 'desenăm graficul'], corect: 'scriem planul', bine: 'Bravo! Întâi întrebarea, predicția și planul. Concluzia și graficul vin la final.', rau: 'Concluzia și graficul se fac după ce avem datele. Înainte de experiment scriem planul.' }, s: { obiecte: cu(ETAPE, 'e3', { lumina: true }) } },

  // Întrebarea și predicția
  { cap: 2, c: 'B', poza: 'arata', t: 'Totul începe cu o întrebare bună. Întrebarea despre prosop se poate cerceta, pentru că răspunsul se află măsurând. La cea despre minge, fiecare are altă părere. O întrebare de cercetat se verifică prin observare și măsurare.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Care întrebare se poate cerceta printr-o investigație?', var: ['Se usucă rufele mai repede în vânt?', 'Care culoare e cea mai frumoasă?', 'Ce animal e cel mai drăguț?'], corect: 'Se usucă rufele mai repede în vânt?', bine: 'Bravo! Poți măsura cât timp se usucă rufele la vânt și la adăpost.', rau: 'Frumusețea și drăgălășenia sunt păreri. Timpul de uscare se poate măsura.' }, s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Lucrăm un exemplu: încolțirea semințelor de fasole. Întrebarea mare, de ce au nevoie semințele ca să încolțească, o împărțim în întrebări mici: au nevoie de apă? au nevoie de căldură? Fiecare întrebare mică primește un test al ei.', s: { obiecte: MARE } },
  { c: 'B', poza: 'arata', t: 'Apoi scriem predicția, numită și ipoteză, cu formula: Cred că..., pentru că... Predicția noastră: cred că semințele au nevoie de apă și de căldură, pentru că plantele răsar primăvara, în pământul umed și încălzit.', s: { obiecte: PREDICTIE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă predicția mea iese greșită?' },
  { c: 'B', poza: 'arata', t: 'Nu e nicio rușine! O predicție poate fi confirmată sau infirmată, iar amândouă ne învață ceva. Un cercetător nu schimbă niciodată datele ca să-i iasă predicția.', s: { obiecte: cu(PREDICTIE, 'pr4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este o predicție bine scrisă?', var: ['Cred că încolțesc cu apă, pentru că plantele au nevoie de apă.', 'Îmi plac semințele de fasole.', 'Vom vedea ce iese.'], corect: 'Cred că încolțesc cu apă, pentru că plantele au nevoie de apă.', bine: 'Corect! Spune ce crezi și de ce: Cred că..., pentru că...', rau: 'O predicție spune ce crezi că se va întâmpla și de ce. Folosim formula: Cred că..., pentru că...' }, s: { obiecte: PREDICTIE } },

  // Testul corect
  { cap: 3, c: 'B', poza: 'arata', t: 'Lucrul pe care îl schimbăm într-un test se numește variabilă. Regula de aur: într-un test schimbăm o singură variabilă, iar tot restul îl păstrăm la fel. Acesta este un test corect.', s: { obiecte: VARIABILA } },
  { c: 'B', poza: 'arata', t: 'Pregătim trei pahare cu vată și câte zece boabe. A are vată udă, la cald. B are vată uscată, la cald. C are vată udă, în frigider. A este martorul: îl comparăm cu B pentru testul apei și cu C pentru testul căldurii.', s: { obiecte: PAHARE } },
  { c: 'B', q: { text: 'Ce pahare compari ca să afli dacă semințele au nevoie de căldură?', var: ['A și C', 'A și B', 'B și C'], corect: 'A și C', bine: 'Corect! Amândouă au vată udă, deci singura diferență este căldura.', rau: 'Între A și B diferă apa, iar între B și C diferă două lucruri. Pentru căldură compari A cu C.' }, s: { obiecte: PAHARE } },
  { c: 'B', poza: 'arata', t: 'Scriem tot ce păstrăm la fel: același soi, boabe de aceeași mărime, câte zece, aceeași vată și câte trei linguri de apă. Frigiderul e întunecat, deci și celelalte pahare stau la întuneric, într-un dulap. Le privim mereu la aceeași oră.', s: { obiecte: LA_FEL } },
  { c: 'B', q: { text: 'De ce stau paharele A și B la întuneric, într-un dulap?', var: ['ca lumina să fie la fel ca în frigider', 'ca semințele să doarmă', 'ca să nu le vadă nimeni'], corect: 'ca lumina să fie la fel ca în frigider', bine: 'Bravo! În frigider e întuneric, așa că lumina trebuie să fie la fel peste tot.', rau: 'Vrem ca între A și C să difere doar căldura. Frigiderul e întunecat, deci și celelalte pahare stau la întuneric.' }, s: { obiecte: cu(LA_FEL, 'l3', { lumina: true }) } },

  // Măsurare, materiale, siguranță
  { cap: 4, c: 'B', poza: 'arata', t: 'Scriem exact ce măsurăm: numărul semințelor încolțite, în zilele unu, trei, cinci și șapte. Spunem dinainte ce înseamnă încolțită: o sămânță din care a ieșit un colț alb, cât de mic. Așa, oricine numără găsește același rezultat.', s: { obiecte: MASOR } },
  { c: 'B', poza: 'arata', t: 'Materialele le scriem cu cantități exacte, ca oricine să poată repeta experimentul. La siguranță: nu gustăm semințele, pentru că fasolea crudă face rău, iar unele semințe din plic sunt tratate cu substanțe. Spălăm mâinile, iar frigiderul îl folosim cu voia unui adult.', s: { obiecte: cu(MASOR, ['s1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ultimul lucru din plan: tabelul, pregătit dinainte, gol. Pe rânduri scriem zilele, iar pe coloane, paharele. Îl completăm în fiecare zi, pe loc, nu din memorie.', s: { obiecte: TABEL(false) } },
  { c: 'B', q: { text: 'De ce pregătim tabelul înainte de experiment?', var: ['ca să notăm totul la timp', 'ca să ghicim rezultatele', 'ca să arate frumos'], corect: 'ca să notăm totul la timp', bine: 'Bravo! Cu tabelul gata, nu uităm nicio zi și scriem exact ce vedem.', rau: 'Tabelul nu ghicește nimic. Îl pregătim ca să notăm fiecare măsurare la timp, nu din memorie.' }, s: { obiecte: TABEL(false) } },
  { c: 'B', q: { text: 'De ce nu gustăm semințele din experiment?', var: ['fasolea crudă face rău', 'sunt prea mici', 'nu ajung pentru toți'], corect: 'fasolea crudă face rău', bine: 'Corect! Fasolea crudă face rău, iar unele semințe sunt tratate cu substanțe.', rau: 'Motivul este siguranța: fasolea crudă face rău, iar unele semințe din plic sunt tratate cu substanțe.' }, s: { obiecte: MASOR } },

  // Datele și graficul
  { cap: 5, c: 'B', poza: 'arata', t: 'Au trecut șapte zile, iar tabelul s-a umplut. Citește-l cu mine, rând cu rând.', s: { obiecte: TABEL(true) } },
  { c: 'C', poza: 'gandeste', t: 'În paharul A, în ziua trei erau trei semințe încolțite, iar în ziua șapte, nouă. În B și în C n-a încolțit niciuna.' },
  { c: 'B', q: { text: 'În paharul A, când au încolțit cele mai multe semințe noi?', var: ['între ziua a treia și a cincea', 'până în ziua a treia', 'între ziua a cincea și a șaptea'], corect: 'între ziua a treia și a cincea', bine: 'Excelent! De la trei la opt semințe: cinci semințe noi.', rau: 'Calculează diferențele: până în ziua trei, trei semințe noi; între ziua trei și ziua cinci, cinci; apoi doar una.' }, s: { obiecte: TABEL(true) } },
  { c: 'B', poza: 'arata', t: 'Acum desenăm graficul cu bare. Pe axa de jos scriem paharele, iar pe axa din stânga, numărul de semințe. Fiecare bară urcă până la numărul ei din ziua șapte. Graficul arată dintr-o privire ce în tabel citim mai greu.', s: { obiecte: GRAFIC } },
  { c: 'B', q: { text: 'Ce arată bara cea mai înaltă din grafic?', var: ['paharul cu cele mai multe semințe încolțite', 'paharul cel mai mare', 'ziua cea mai lungă'], corect: 'paharul cu cele mai multe semințe încolțite', bine: 'Bravo! Înălțimea barei arată numărul de semințe încolțite.', rau: 'Bara nu arată mărimea paharului. Cu cât bara e mai înaltă, cu atât au încolțit mai multe semințe.' }, s: { obiecte: GRAFIC } },

  // Concluzia și prezentarea
  { cap: 6, c: 'B', poza: 'arata', t: 'Concluzia o spunem în două părți. Întâi ce arată datele: fără apă și la rece n-a încolțit nicio sămânță, iar cu apă și căldură au încolțit nouă din zece. Apoi ce înseamnă: deci fasolea are nevoie de apă și de căldură.', s: { obiecte: CONCL } },
  { c: 'B', poza: 'arata', t: 'Apoi comparăm concluzia cu predicția. Noi am crezut că semințele au nevoie de apă și de căldură, iar datele au arătat la fel: ipoteza s-a confirmat.', s: { obiecte: cu(CONCL, 'c6', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce cuvinte începem concluzia?', var: ['Datele arată că..., deci...', 'Cred că..., pentru că...', 'Îmi place că...'], corect: 'Datele arată că..., deci...', bine: 'Corect! Concluzia pornește de la date. Cuvintele Cred că... sunt pentru predicție.', rau: 'Cred că..., pentru că... este formula predicției. Concluzia începe cu: Datele arată că..., deci...' }, s: { obiecte: CONCL } },
  { c: 'B', poza: 'arata', t: 'La final comunicăm rezultatele: facem un afiș și îl prezentăm colegilor. Spunem ce am întrebat, ce am schimbat, ce am măsurat, arătăm graficul și concluzia. Un cercetător bun spune și ce ar face altfel data viitoare.', s: { obiecte: PREZENTARE } },
  { c: 'B', q: { text: 'Ce mai spune un cercetător bun când își prezintă investigația?', var: ['ce ar face altfel data viitoare', 'doar că a avut dreptate', 'nimic despre plan'], corect: 'ce ar face altfel data viitoare', bine: 'Bravo! Așa, investigația următoare iese și mai bine.', rau: 'Prezentarea cuprinde planul, datele, graficul, concluzia și ce am putea îmbunătăți.' }, s: { obiecte: PREZENTARE } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: comparăm paharele greșite. Între B și C diferă două variabile deodată, apa și căldura. Din compararea lor nu putem afla nimic sigur.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ionuț compară paharul B, uscat și cald, cu paharul C, ud și rece. Ce poate afla sigur?', var: ['nimic sigur', 'că apa contează', 'că frigul contează'], corect: 'nimic sigur', bine: 'Corect! S-au schimbat două variabile deodată.', rau: 'Între B și C diferă și apa, și căldura. Când se schimbă două lucruri deodată, nu aflăm nimic sigur.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: diferența ascunsă. Dacă paharul A stă pe pervaz, la soare, iar paharul C în frigider, diferă căldura, dar și lumina. De aceea căutăm toate diferențele și le scriem în plan.', s: { obiecte: ASCUNS } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: concluzia prea mare. Am cercetat doar fasole, deci nu putem spune nimic sigur despre toate semințele din lume. Concluzia vorbește doar despre ce am cercetat.', s: { obiecte: MARE_CONCL } },
  { c: 'B', q: { text: 'Care concluzie se sprijină pe experimentul nostru?', var: ['fasolea are nevoie de apă ca să încolțească', 'toate plantele cresc doar vara', 'semințele nu au nevoie de aer'], corect: 'fasolea are nevoie de apă ca să încolțească', bine: 'Bravo! Despre aer sau despre toate plantele, experimentul nu spune nimic.', rau: 'Am cercetat doar fasolea, cu apă și căldură. Singura concluzie sprijinită de date este despre fasole și apă.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: o singură măsurare. O sămânță poate fi stricată, iar o măsurare poate ieși greșită din neatenție. De aceea folosim mai multe semințe și repetăm măsurările.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum îți faci singur planul și îl aplici. Întrebarea ta: pe ce hârtie urcă apa cel mai sus, pe prosopul de hârtie, pe șervețel, pe hârtia de ziar sau pe foaia de scris?', s: { obiecte: HARTII } },
  { c: 'C', poza: 'gandeste', t: 'Variabila mea este felul hârtiei. Tai fâșii la fel, lungi de douăzeci de centimetri și late de doi. Le pun cu capătul în apă colorată, la fel de adânc, și aștept la fiecare tot cinci minute.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Măsori cu rigla cât a urcat apa și faci trei încercări cu fiecare hârtie. La siguranță: colorant alimentar, nu cerneală, și ștergi imediat apa vărsată.', s: { obiecte: PLAN_HARTII } },
  { c: 'C', poza: 'gandeste', t: 'Predicția mea: cred că apa urcă cel mai sus pe prosopul de hârtie, pentru că el e făcut să absoarbă apa.' },
  { c: 'B', poza: 'arata', t: 'Iată datele tale. La fiecare hârtie ai trei rezultate apropiate. Pe grafic treci rezultatul din mijloc: așezi cele trei numere în ordine și îl iei pe cel din mijloc.', s: { obiecte: TABEL_HARTII } },
  { c: 'B', q: { text: 'La hârtia de ziar ai măsurat 5 cm, 3 cm și 4 cm. Care este rezultatul din mijloc?', rostit: 'La hârtia de ziar ai măsurat cinci centimetri, trei centimetri și patru centimetri. Care este rezultatul din mijloc?', var: ['4 cm', '3 cm', '5 cm'], corect: '4 cm', bine: 'Bravo! În ordine: trei, patru, cinci. Cel din mijloc este patru.', rau: 'Așază numerele în ordine: trei, patru, cinci. Rezultatul din mijloc este patru centimetri.' }, s: { obiecte: TABEL_HARTII } },
  { c: 'B', poza: 'arata', t: 'Acum graficul tău, cu rezultatul din mijloc pentru fiecare hârtie. Barele coboară de la stânga la dreapta, de la prosopul de hârtie până la foaia de scris.', s: { obiecte: GRAFIC_HARTII } },
  { c: 'B', q: { text: 'Ce concluzie arată graficul?', var: ['apa urcă cel mai sus pe prosop', 'apa urcă la fel pe toate', 'apa nu urcă pe hârtie'], corect: 'apa urcă cel mai sus pe prosop', bine: 'Corect! Datele arată că apa a urcat cel mai sus pe prosopul de hârtie. Predicția ta s-a confirmat.', rau: 'Uită-te la bare: cea mai înaltă este la prosopul de hârtie. Acolo apa a urcat cel mai sus.' }, s: { obiecte: GRAFIC_HARTII } },
  { c: 'C', poza: 'bucuros', t: 'Mâine îmi prezint afișul colegilor: întrebarea, planul, tabelul, graficul și concluzia. Iar data viitoare încerc și cu fâșii de pânză!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Aleg o întrebare care se poate verifica prin observare și măsurare.', 'Scriu predicția: Cred că..., pentru că...', 'Test corect: schimb o singură variabilă, restul păstrez la fel.', 'Scriu ce măsor, materialele și regulile de siguranță.', 'Notez datele în tabel, repet măsurările și fac un grafic cu bare.', 'Concluzia: Datele arată că..., deci... O compar cu predicția.', 'Prezint colegilor ce am descoperit.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['ipoteză: predicția, ce cred că se va întâmpla', 'variabilă: lucrul pe care îl schimb', 'martor: proba cu care le compar pe celelalte', 'date: ce am observat și am măsurat', 'concluzie: ce arată datele'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Etapele investigației: întrebarea, predicția, planul, experimentul, datele (tabel, grafic), concluzia, prezentarea.',
    'O întrebare de cercetat se poate verifica prin observare și măsurare, nu prin păreri.',
    'Predicția (ipoteza) se scrie așa: Cred că..., pentru că... Ea poate fi confirmată sau infirmată.',
    'Test corect: schimbăm o singură variabilă, iar restul păstrăm la fel. Martorul este proba de comparat.',
    'În plan scriem ce măsurăm și când, materialele exacte și regulile de siguranță; pregătim tabelul dinainte.',
    'Repetăm măsurările; datele le notăm în tabel și le arătăm într-un grafic cu bare.',
    'Concluzia: Datele arată că..., deci... Vorbește doar despre ce am cercetat. La final o prezentăm colegilor.',
  ],
  cuvinte: [
    { cuvant: 'ipoteză', sens: 'predicția: ce cred că se va întâmpla și de ce' },
    { cuvant: 'variabilă', sens: 'lucrul pe care îl schimb într-un test' },
    { cuvant: 'test corect', sens: 'test în care schimb o singură variabilă' },
    { cuvant: 'martor', sens: 'proba cu condiții obișnuite, cu care le compar pe celelalte' },
    { cuvant: 'date', sens: 'ce am observat și am măsurat, notat în tabel' },
    { cuvant: 'concluzie', sens: 'ce arată datele despre întrebarea mea' },
  ],
  intrebari: [
    { q: 'Care sunt etapele unei investigații?', r: 'Întrebarea, predicția, planul, experimentul, datele, concluzia, prezentarea.' },
    { q: 'Ce este un test corect?', r: 'Un test în care schimbăm o singură variabilă, iar restul rămâne la fel.' },
    { q: 'Cum începe o concluzie?', r: 'Datele arată că..., deci...' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întrebarea, predicția, o singură variabilă schimbată, restul la fel, măsurări repetate în tabel, grafic, concluzie, comunicare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se mai numește predicția?', null, 'ipoteza', ['concluzia', 'variabila'], 'Predicția, sau ipoteza, este ce credem înainte de experiment.'),
    e('Într-un test corect, câte variabile schimbi?', null, 'una singură', ['două', 'toate'], 'Schimbi o singură variabilă, ca să știi sigur ce a produs diferența.'),
    e('Ce faci cu semințele în timpul experimentului?', null, 'nu le gust', ['le gust puțin', 'le mănânc la final'], 'Fasolea crudă face rău, iar unele semințe sunt tratate cu substanțe.'),
    e('Cu ce măsori temperatura apei dintr-un experiment?', null, 'cu termometrul', ['cu rigla', 'cu ceasul'], 'Termometrul măsoară temperatura.'),
    // mediu
    e('Cum se numește paharul cu condiții obișnuite, cu care le comparăm pe celelalte?', null, 'martorul', ['variabila', 'ipoteza'], 'Martorul are apă și căldură; cu el comparăm paharele la care am schimbat ceva.'),
    e('Vrei să afli dacă semințele au nevoie de lumină ca să încolțească. Ce schimbi?', null, 'doar lumina', ['lumina și apa', 'soiul semințelor'], 'Variabila este lumina; restul rămâne la fel.'),
    e('Ai măsurat 7 cm, 9 cm și 8 cm. Care este rezultatul din mijloc?', 'Ai măsurat șapte centimetri, nouă centimetri și opt centimetri. Care este rezultatul din mijloc?', '8 cm', ['7 cm', '9 cm'], 'În ordine: șapte, opt, nouă. Cel din mijloc este opt.'),
    e('Ce etapă vine după ce notăm datele în tabel?', null, 'desenăm graficul', ['scriem întrebarea', 'facem predicția'], 'Datele din tabel le arătăm într-un grafic, apoi tragem concluzia.'),
    e('Predicția ta nu s-a confirmat. Ce faci?', null, 'scriu ce arată datele', ['schimb datele', 'nu mai spun nimic'], 'O predicție infirmată ne învață ceva nou. Datele nu se schimbă niciodată.'),
    // de gândire
    e('Ai cercetat doar boabe de fasole. Despre ce poți trage o concluzie?', null, 'despre fasole', ['despre toate semințele', 'despre toate plantele'], 'Concluzia vorbește doar despre ce ai cercetat.'),
    e('Paharul A e ud și la cald, iar paharul D e uscat și la rece. Ce afli sigur comparându-le?', null, 'nimic sigur', ['că apa contează', 'că frigul contează'], 'Între A și D diferă două variabile deodată, deci nu știi care a contat.'),
    e('Care întrebare NU se poate cerceta prin măsurare?', 'Care întrebare nu se poate cerceta prin măsurare?', 'Care floare e cea mai frumoasă?', ['Care minge sare mai sus?', 'Unde se topește gheața mai repede?'], 'Frumusețea e o părere. Săritura mingii și timpul de topire se pot măsura.'),
    e('De ce repetăm de trei ori aceeași măsurare?', null, 'ca o greșeală să nu ne încurce', ['ca să dureze mai mult', 'ca să ghicim rezultatul'], 'O singură măsurare poate ieși greșită din neatenție. Repetăm și alegem rezultatul din mijloc.'),
  ];
}
