// Științe ale naturii, clasa a IV-a (varianta Completă): Circuite electrice simple, pe larg. Regulile laboratorului (doar
// baterii mici, niciodată priza, firele căzute, apa); piesele cu numele lor exacte: sursa de curent (bateria, cu bornele plus
// și minus), conductorii de legătură, consumatorul (becul cu filament și cele două contacte), întrerupătorul; circuitul
// închis și deschis; schema circuitului, desenată cu semne; exersăm: circuitul-detector cu predicții (folia de aluminiu,
// guma de cauciuc, grafitul din creion, lemnul uscat); capcanele (becul stins nu dovedește că apa e sigură, ambele fire la
// aceeași bornă, firul prins de înveliș, scurtcircuitul interzis); aplicăm: lanterna ca circuit, căutarea defectului (becul
// ars deschide circuitul), întrerupătorul din casă, izolatorii de pe stâlpi, pasărea de pe fir. Desenele de circuit sunt
// SVG, cu firele trase cap la cap. Varianta De bază: cl4-circuite-electrice. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-circuite-electrice-complet', baza: 'cl4-circuite-electrice', titlu: 'Circuite electrice simple. Materiale care conduc curentul electric', icon: '💡', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-circuite-electrice'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// ---------- desenul circuitului (SVG) ----------
// Firele (class="f") se leagă doar cap la cap. Bateria: borna minus (150,218), borna plus (288,218).
// Becul: contactele (180,100) și (260,100). <desc> spune ce fel de circuit este: inchis sau deschis.
const svg = (corp, stare) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 250"><desc>${stare}</desc>${corp}</svg>`)}`;
const ROSU = '#f87171', ALBASTRU = '#93c5fd', LUMINA = '#fde047';
const fir = (puncte, c) => `<polyline class="f" points="${puncte}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
const BATERIE = '<g class="bat" data-plus="288,218" data-minus="150,218"><rect x="150" y="200" width="104" height="36" rx="6" fill="#374151"/><rect x="246" y="200" width="36" height="36" rx="6" fill="#f59e0b"/><rect x="282" y="209" width="6" height="18" rx="2" fill="#d1d5db"/><text x="172" y="227" font-size="26" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">−</text><text x="264" y="227" font-size="24" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">+</text></g>';
const raze = (cx, cy, r1, r2) => [-90, -45, -135, -10, -170].map((a) => {
  const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return `<line x1="${Math.round(cx + r1 * c)}" y1="${Math.round(cy + r1 * s)}" x2="${Math.round(cx + r2 * c)}" y2="${Math.round(cy + r2 * s)}" stroke="${LUMINA}" stroke-width="4" stroke-linecap="round"/>`;
}).join('');
// lumina: 0 = stins, 1 = aprins, 0.5 = aprins slab
const bec = (lumina) => `<g class="bec" data-a="180,100" data-b="260,100">${lumina === 1 ? raze(220, 44, 38, 52) : ''}<circle cx="220" cy="44" r="30" fill="${lumina ? LUMINA : '#e5e7eb'}"${lumina === 0.5 ? ' fill-opacity="0.45"' : ''} stroke="#f8fafc" stroke-width="2"/><polyline points="210,72 212,50 216,42 220,50 224,42 228,50 230,72" fill="none" stroke="#92400e" stroke-width="2"/><rect x="206" y="70" width="28" height="20" rx="3" fill="#9ca3af"/><rect x="180" y="91" width="80" height="18" rx="5" fill="#6b7280"/><circle cx="180" cy="100" r="5" fill="#e5e7eb"/><circle cx="260" cy="100" r="5" fill="#e5e7eb"/></g>`;
const intrerupator = (inchis) => `<rect x="76" y="106" width="78" height="10" rx="3" fill="#a16207"/>${inchis ? '<line class="f" x1="85" y1="100" x2="145" y2="100" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round"/>' : '<line class="f" x1="85" y1="100" x2="134" y2="66" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round"/>'}<circle cx="85" cy="100" r="6" fill="#facc15"/><circle cx="145" cy="100" r="6" fill="#facc15"/>`;
const CLESTI = '<rect x="310" y="210" width="14" height="16" rx="2" fill="#111827" stroke="#f87171" stroke-width="2"/><rect x="364" y="210" width="14" height="16" rx="2" fill="#111827" stroke="#f87171" stroke-width="2"/>';
// stanga: 'fir' | 'inchis' | 'deschis' (întrerupătorul) | 'plus' (firul becului dus tot la borna plus);
// dreapta: 'fir' | 'gol' | obiectul din pauză { conduce, c }
const circuit = ({ stanga = 'fir', dreapta = 'fir', stare, lumina = stare === 'inchis' ? 1 : 0 }) => {
  let c = '';
  if (stanga === 'fir') c += fir('150,218 50,218 50,100 180,100', ALBASTRU);
  if (stanga === 'plus') c += fir('180,100 50,100 50,244 296,244 296,218 288,218', ALBASTRU);
  if (stanga === 'inchis' || stanga === 'deschis') c += fir('150,218 50,218 50,100 85,100', ALBASTRU) + fir('145,100 180,100', ALBASTRU) + intrerupator(stanga === 'inchis');
  if (dreapta === 'fir') c += fir('288,218 400,218 400,100 260,100', ROSU);
  else {
    c += fir('288,218 318,218', ROSU) + fir('370,218 400,218 400,100 260,100', ROSU);
    if (dreapta !== 'gol') c += `<line class="${dreapta.conduce ? 'f' : 'iz'}" x1="318" y1="218" x2="370" y2="218" stroke="${dreapta.c}" stroke-width="14" stroke-linecap="round"/>`;
    c += CLESTI;
  }
  return { k: 'circ', img: svg(c + BATERIE + bec(lumina), stare), m: 440, h: 250, x: 312, y: 150 };
};
// schema circuitului, desenată cu semne: bateria (linia lungă = plus, linia scurtă = minus), becul (cerc cu X), întrerupătorul
const schema = (inchis) => {
  const stare = inchis ? 'inchis' : 'deschis';
  const t = (x, y, s) => `<text x="${x}" y="${y}" font-size="24" font-family="Arial" font-weight="700" fill="#f8fafc" text-anchor="middle">${s}</text>`;
  const c = fir('208,220 60,220 60,40 120,40', '#f8fafc') + fir('170,40 250,40', '#f8fafc') + fir('310,40 380,40 380,220 232,220', '#f8fafc')
    + (inchis ? '<line class="f" x1="120" y1="40" x2="170" y2="40" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>' : '<line class="f" x1="120" y1="40" x2="162" y2="12" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/>')
    + '<circle cx="120" cy="40" r="6" fill="#facc15"/><circle cx="170" cy="40" r="6" fill="#facc15"/>'
    + `<g class="bat" data-plus="232,220" data-minus="208,220"><line x1="208" y1="206" x2="208" y2="234" stroke="#f8fafc" stroke-width="8"/><line x1="232" y1="194" x2="232" y2="246" stroke="#f8fafc" stroke-width="3"/>${t(252, 202, '+')}${t(190, 202, '−')}</g>`
    + `<g class="bec" data-a="250,40" data-b="310,40"><circle cx="280" cy="40" r="30" fill="${inchis ? LUMINA : 'none'}" stroke="#f8fafc" stroke-width="4"/><line x1="259" y1="19" x2="301" y2="61" stroke="${inchis ? '#1f2937' : '#f8fafc'}" stroke-width="4"/><line x1="301" y1="19" x2="259" y2="61" stroke="${inchis ? '#1f2937' : '#f8fafc'}" stroke-width="4"/></g>`;
  return { k: 'circ', img: svg(c, stare), m: 440, h: 250, x: 312, y: 145 };
};
const eticheta = (w, bg, y = 330) => et('et', w, 312, y, bg, 22);

const REGULI = [
  et('r0', 'Regulile laboratorului', 312, 45, '#bbf7d0', 26),
  et('r1', '🔋 Doar baterii mici, cu un adult', 312, 115, '#f8fafc'),
  et('r2', '🚫 Niciodată priza sau aparatele din priză', 312, 175, '#fecaca'),
  et('r3', '⚠️ Nu ne apropiem de firele căzute', 312, 235, '#fecaca'),
  et('r4', '💧 Apa și curentul: periculoase împreună', 312, 295, '#bfdbfe'),
  et('r5', '✋ Aparatele, doar cu mâinile uscate', 312, 355, '#bfdbfe'),
];
const SURSA = [ob('bt', '🔋', 'bateria, sau pila electrică', 170, 140, 120), et('b1', 'SURSA DE CURENT', 444, 90, '#fde68a', 22), et('b2', '2 borne: plus (+) și minus (−)', 444, 160, '#f8fafc', 20), et('b3', 'bornă = capăt de legătură', 444, 220, '#f8fafc', 20)];
const PIESE = [
  ob('p1', '🔋', 'sursa de curent', 90, 120, 70), ob('p2', '➰', 'conductorii de legătură', 240, 120, 70), ob('p3', '💡', 'consumatorul', 390, 120, 70), ob('p4', '🔘', 'întrerupătorul', 530, 120, 70),
  et('d1', 'Consumatorul transformă curentul în lumină, căldură sau mișcare.', 312, 290, '#fde68a', 19),
];
const BEC = [ob('bc', '💡', null, 180, 160, 150), et('f1', 'filamentul: un fir foarte subțire', 444, 90, '#fde68a', 19), et('f2', 'contactul 1: pe filet, lateral', 444, 160, '#f8fafc', 19), et('f3', 'contactul 2: jos, la vârf', 444, 220, '#f8fafc', 19), et('f4', 'intră pe unul, iese pe celălalt', 444, 290, '#bbf7d0', 19)];
const INTR_INCHIS = [circuit({ stanga: 'inchis', stare: 'inchis' }), eticheta('întrerupătorul închis: circuit închis', '#bbf7d0')];
const INTR_DESCHIS = [circuit({ stanga: 'deschis', stare: 'deschis' }), eticheta('lamela ridicată: circuit deschis', '#fecaca')];
const SCHEMA = [schema(true), et('s1', 'schema circuitului: un circuit închis', 312, 300, '#bbf7d0', 20), et('s2', 'baterie: linie lungă (+) și scurtă (−) · bec: cerc cu X', 312, 355, '#f8fafc', 17)];
const SCHEMA_DESCHIS = [schema(false), et('s1', 'întrerupătorul ridicat: circuit deschis', 312, 300, '#fecaca', 20)];
const GOL = [circuit({ dreapta: 'gol', stare: 'deschis' }), eticheta('capetele nu se ating: circuit deschis', '#fecaca')];
const FOLIE = [circuit({ dreapta: { conduce: true, c: '#cbd5e1' }, stare: 'inchis' }), eticheta('folia de aluminiu: circuit închis, conductor', '#bbf7d0', 316), et('ex', 'guma de cauciuc: becul stins, izolator', 312, 366, '#fecaca', 20)];
const GRAFIT = [circuit({ dreapta: { conduce: true, c: '#4b5563' }, stare: 'inchis', lumina: 0.5 }), ob('ob', '✏️', null, 344, 268, 40), eticheta('grafitul: circuit închis, lumină slabă', '#bbf7d0')];
const LEMN = [circuit({ dreapta: { conduce: false, c: '#d6a76c' }, stare: 'deschis' }), ob('ob', '🪵', null, 344, 268, 40), eticheta('lemnul uscat: circuit deschis, izolator', '#fecaca')];
const APA_CAPCANA = [ob('ap', '🚰', 'apa de la robinet', 312, 110, 100), et('w1', 'cu bateria mică: becul rămâne stins', 312, 240, '#fde68a', 21), et('w2', 'dar apa CONDUCE: curentul din priză trece prin ea!', 312, 300, '#fecaca', 21)];
const AMBELE_PLUS = [circuit({ stanga: 'plus', stare: 'deschis' }), eticheta('ambele fire la borna plus: circuit deschis', '#fecaca', 340)];
const INVELIS = [ob('fi', '➰', null, 312, 110, 100), et('v1', 'capătul firului: cupru curat, fără plastic', 312, 230, '#bbf7d0', 21), et('v2', 'prins de plastic: circuitul rămâne deschis', 312, 290, '#fecaca', 21)];
const SCURT = [ob('bt', '🔋', null, 312, 110, 100), et('x1', 'NU legăm o bornă direct de cealaltă!', 312, 230, '#fecaca', 22), et('x2', 'scurtcircuit: firul se încinge, bateria se strică', 312, 290, '#fecaca', 20)];
const LANTERNA = [
  ob('ln', '🔦', 'lanterna', 312, 110, 110),
  et('l1', 'bateriile = sursa de curent', 160, 240, '#f8fafc', 19), et('l2', 'lamelele de metal = conductorii', 464, 240, '#f8fafc', 19),
  et('l3', 'becul = consumatorul', 160, 300, '#f8fafc', 19), et('l4', 'butonul = întrerupătorul', 464, 300, '#f8fafc', 19),
  et('l5', 'carcasa de plastic: izolator', 312, 360, '#bfdbfe', 19),
];
const DEFECT = [
  et('d0', 'Lanterna nu se aprinde. Verificăm:', 312, 50, '#fde68a', 22),
  et('d1', '1. Sunt bateriile puse cum arată semnele + și −?', 312, 120, '#f8fafc', 19),
  et('d2', '2. Mai sunt bateriile încărcate?', 312, 180, '#f8fafc', 19),
  et('d3', '3. Se ating bine lamelele de metal?', 312, 240, '#f8fafc', 19),
  et('d4', '4. Este becul ars? Filamentul rupt deschide circuitul.', 312, 300, '#fecaca', 19),
];
// un stâlp de lemn cu traversă și doi izolatori albi; fiecare fir (văzut din capăt, ca un punct roșu) stă pe izolatorul lui
const STALP_IMG = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230"><rect x="92" y="34" width="16" height="196" fill="#a16207"/><rect x="24" y="46" width="152" height="12" rx="3" fill="#a16207"/><rect x="40" y="26" width="16" height="22" rx="5" fill="#f8fafc"/><rect x="144" y="26" width="16" height="22" rx="5" fill="#f8fafc"/><circle cx="48" cy="22" r="7" fill="#f87171"/><circle cx="152" cy="22" r="7" fill="#f87171"/></svg>')}`;
const STALP = [{ k: 'st', img: STALP_IMG, m: 200, h: 230, x: 150, y: 170 }, et('s1', 'izolatori de sticlă sau porțelan', 430, 90, '#bfdbfe', 20), et('s2', 'curentul nu trece în stâlp', 430, 150, '#f8fafc', 20), ob('pa', '🐦', 'pasărea atinge un singur fir', 430, 260, 60)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi intrăm în laboratorul de electricitate. Construim circuite simple, le desenăm ca inginerii, căutăm defecte și aflăm ce materiale conduc curentul electric.' },
  { c: 'C', poza: 'gandeste', t: 'Lanterna mea merge cu baterii. Dar cum ajunge curentul de la baterie până la bec?' },
  { c: 'B', poza: 'arata', t: 'Pe un drum închis, numit circuit electric. Curentul electric este electricitatea care curge pe acest drum. Dar înainte de orice experiment, citim regulile laboratorului. Le respectăm de fiecare dată.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Lucrăm doar cu baterii mici, ca cele din lanternă, și doar cu un adult. Nu facem niciodată experimente cu priza, cu prelungitorul sau cu aparatele din priză: curentul de acolo poate răni foarte grav. Iar de firele căzute nu ne apropiem.', s: { obiecte: cu(REGULI, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg vrea să testeze o agrafă băgând-o în priză. Ce îi spui?', var: ['niciodată, e foarte periculos', 'încearcă, dar cu grijă', 'doar cu mănuși'], corect: 'niciodată, e foarte periculos', bine: 'Bravo! În priză nu băgăm niciodată nimic. Agrafa o testăm doar cu bateria mică.', rau: 'Nici cu grijă, nici cu mănuși! Curentul din priză poate răni foarte grav. Agrafa o testăm doar cu bateria mică.' }, s: { obiecte: REGULI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum piesele, cu numele lor exacte. Bateria, numită și pilă electrică, este sursa de curent. Ea are două borne, adică două capete de legătură: borna plus și borna minus.', s: { obiecte: SURSA } },
  { c: 'B', poza: 'arata', t: 'Firele sunt conductorii de legătură: sârmă de cupru învelită în plastic. Becul este consumatorul: el folosește curentul și îl transformă în lumină și în căldură. Întrerupătorul deschide sau închide drumul curentului.', s: { obiecte: PIESE } },
  { c: 'B', poza: 'arata', t: 'Privește becul de aproape. Înăuntru are un fir foarte subțire, filamentul, care se încinge foarte tare și luminează când trece curentul. Becul are două contacte: unul pe filet, lateral, și unul jos, la vârf. Curentul intră pe unul și iese pe celălalt.', s: { obiecte: BEC } },
  { c: 'B', q: { text: 'Ce rol are becul într-un circuit?', var: ['consumator', 'sursă de curent', 'întrerupător'], corect: 'consumator', bine: 'Corect! Becul folosește curentul și îl transformă în lumină.', rau: 'Sursa de curent este bateria. Becul folosește curentul, deci este consumator.' }, s: { obiecte: PIESE } },
  { c: 'B', poza: 'arata', t: 'Legăm piesele: de la borna minus, un fir merge la întrerupător și apoi la bec. De la bec, alt fir se întoarce la borna plus. Cu întrerupătorul închis, drumul este complet: circuitul este închis, iar becul luminează.', s: { obiecte: INTR_INCHIS } },
  { c: 'B', poza: 'arata', t: 'Ridicăm lamela întrerupătorului. Drumul are acum o întrerupere, chiar dacă e foarte mică. Circuitul este deschis, iar becul se stinge imediat. Curentul trece doar pe un drum complet, fără nicio pauză.', s: { obiecte: INTR_DESCHIS } },
  { c: 'B', poza: 'arata', t: 'Electricienii nu desenează bateria și becul ca în poze. Folosesc semne simple: bateria e o linie lungă și una scurtă, becul e un cerc cu un X, iar întrerupătorul e o linie care se poate ridica. Acest desen se numește schema circuitului.', s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'În schema circuitului, ce înseamnă cercul cu un X?', var: ['becul', 'bateria', 'întrerupătorul'], corect: 'becul', bine: 'Bravo! Cercul cu X este semnul becului. Bateria este o linie lungă și una scurtă.', rau: 'Bateria se desenează cu o linie lungă și una scurtă. Cercul cu X este becul.' }, s: { obiecte: SCHEMA } },
  { c: 'B', poza: 'arata', t: 'Și în schemă, întrerupătorul ridicat lasă o pauză în drum. Circuitul este deschis, iar becul din schemă nu mai e colorat. Oricine citește schema înțelege imediat ce se întâmplă.', s: { obiecte: SCHEMA_DESCHIS } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum testezi tu materiale cu circuitul-detector. Între doi clești mici lăsăm o pauză. Înainte de fiecare test spui ce crezi: se aprinde becul sau nu? Aceasta este predicția.', s: { obiecte: GOL } },
  { c: 'C', poza: 'gandeste', t: 'Cred că folia de aluminiu aprinde becul, pentru că e metal. Guma de șters, din cauciuc, nu îl aprinde.' },
  { c: 'B', poza: 'bucuros', t: 'Ai prezis corect! Folia de aluminiu aprinde becul: este un conductor electric. Cu guma de cauciuc becul rămâne stins: ea este un izolator electric.', s: { obiecte: FOLIE } },
  { c: 'B', poza: 'arata', t: 'Acum o surpriză: mina unui creion, făcută din grafit. Grafitul nu este un metal, și totuși becul se aprinde, slab! Grafitul este un conductor, dar mai slab decât metalele.', s: { obiecte: GRAFIT } },
  { c: 'B', q: { text: 'Un obiect pus între clești aprinde becul. Ce fel de material este?', var: ['conductor electric', 'izolator electric', 'sursă de curent'], corect: 'conductor electric', bine: 'Corect! Dacă becul se aprinde, curentul trece prin obiect: materialul este conductor.', rau: 'Becul se aprinde doar dacă curentul trece prin obiect. Deci materialul este un conductor electric.' }, s: { obiecte: GRAFIT } },
  { c: 'B', poza: 'arata', t: 'Ultimul test: o bucată de lemn uscat. Becul rămâne stins, deci lemnul uscat este izolator. Dar lemnul ud, pământul ud și apa de la robinet conduc curentul. De aceea, lângă electricitate, apa este periculoasă.', s: { obiecte: LEMN } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: becul stins nu dovedește mereu că materialul este izolator. Dacă am pune capetele firelor într-un pahar cu apă de la robinet, becul nostru ar rămâne stins, pentru că bateria e slabă. Totuși apa de la robinet conduce, iar curentul puternic din priză trece ușor prin ea.', s: { obiecte: APA_CAPCANA } },
  { c: 'B', q: { text: 'De ce este periculoasă apa lângă aparatele din priză?', var: ['apa de la robinet conduce', 'apa este prea rece', 'apa face zgomot'], corect: 'apa de la robinet conduce', bine: 'Bravo! Apa de la robinet conduce curentul. Prin ea, curentul din priză poate ajunge la noi.', rau: 'Apa de la robinet conduce curentul electric. Prin ea și prin corpul nostru, curentul din priză ne poate răni.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un elev a legat ambele fire ale becului la borna plus. Becul nu se aprinde! Drumul curentului trebuie să plece de la o bornă, să treacă prin bec și să se întoarcă la cealaltă bornă.', s: { obiecte: AMBELE_PLUS } },
  { c: 'B', q: { text: 'Ambele fire ale becului sunt legate la aceeași bornă. Ce se întâmplă?', var: ['becul nu se aprinde', 'becul luminează tare', 'becul luminează slab'], corect: 'becul nu se aprinde', bine: 'Corect! Drumul nu se întoarce la cealaltă bornă, deci circuitul nu este complet.', rau: 'Curentul are nevoie de un drum de la o bornă la cealaltă. Cu ambele fire la aceeași bornă, becul nu se aprinde.' }, s: { obiecte: AMBELE_PLUS } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: capetele firelor trebuie să fie fără înveliș, cu cuprul la vedere. Dacă cleștele prinde firul de partea cu plastic, plasticul izolează, iar circuitul rămâne deschis.', s: { obiecte: INVELIS } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de siguranță: nu legăm niciodată un fir direct de la o bornă la cealaltă, fără bec. Asta se numește scurtcircuit. Firul se încinge și ne putem frige, iar bateria se strică. Nu încercăm asta niciodată.', s: { obiecte: SCURT } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Lanterna ta este un circuit simplu. Bateriile sunt sursa de curent, lamelele de metal din interior țin locul firelor, becul este consumatorul, iar butonul este întrerupătorul. Carcasa de plastic este izolatoare.', s: { obiecte: LANTERNA } },
  { c: 'B', poza: 'arata', t: 'Lanterna nu se aprinde? Un electrician caută defectul pas cu pas. Sunt bateriile puse cum arată semnele plus și minus? Sunt încărcate? Se ating lamelele? La un bec ars, filamentul s-a rupt, iar circuitul s-a deschis chiar în interiorul becului.', s: { obiecte: DEFECT } },
  { c: 'B', q: { text: 'Filamentul becului s-a rupt. De ce nu mai luminează becul?', var: ['circuitul e deschis', 'bateria e prea nouă', 'becul e prea curat'], corect: 'circuitul e deschis', bine: 'Bravo! Firul rupt din bec lasă o pauză în drumul curentului, deci circuitul e deschis.', rau: 'Filamentul face parte din drumul curentului. Când se rupe, circuitul se deschide și becul nu mai luminează.' }, s: { obiecte: DEFECT } },
  { c: 'B', poza: 'arata', t: 'Pe stâlpi, firele sunt prinse de piese din sticlă sau din porțelan. Acestea sunt izolatori și nu lasă curentul să treacă în stâlp. În casă, întrerupătorul de pe perete deschide și închide circuitul becului din tavan.', s: { obiecte: STALP } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce păsările care stau pe fire nu pățesc nimic?' },
  { c: 'B', poza: 'arata', t: 'Pasărea atinge un singur fir și nu atinge pământul sau alt fir, așa că prin ea curentul nu are drum. Un om care atinge un fir căzut stă pe pământ, iar curentul trece prin corpul lui. De aceea nu ne apropiem niciodată de firele căzute.', s: { obiecte: cu(STALP, 'pa', { lumina: true }) } },
  { c: 'B', q: { text: 'Un fir electric a căzut pe trotuar. Ce faci?', var: ['mă îndepărtez și anunț un adult', 'îl dau la o parte cu piciorul', 'îl ating cu un băț'], corect: 'mă îndepărtez și anunț un adult', bine: 'Corect! Ne îndepărtăm, nu lăsăm pe nimeni să se apropie și anunțăm un adult, care sună la unu-unu-doi.', rau: 'Un fir căzut poate fi foarte periculos, chiar și atins cu un băț. Ne îndepărtăm și anunțăm imediat un adult.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Curentul are nevoie de un drum complet, de la o bornă la cealaltă. Metalele îl lasă să treacă, plasticul îl oprește, iar eu lucrez doar cu baterii mici.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am aflat despre circuite.', s: { obiecte: [], card: { titlu: '⭐ Circuite electrice simple', randuri: ['Piesele: sursa, conductorii de legătură, consumatorul, întrerupătorul.', 'Circuit închis: drum complet de la o bornă la cealaltă.', 'Conductori: metalele, grafitul. Izolatori: plasticul, cauciucul, sticla.', 'Apa de la robinet și corpul nostru conduc curentul.', 'Doar baterii mici! Niciodată priza, niciodată scurtcircuit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Curentul trece doar pe un drum complet, de la o bornă la cealaltă. Metalele sunt conductori, plasticul și cauciucul sunt izolatori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc cele două capete de legătură ale bateriei?', null, 'borne', ['filamente', 'lamele'], 'Bateria are două borne: plus și minus.'),
    b('În ce fel de circuit luminează becul?', null, 'în circuitul închis', ['în circuitul deschis', 'în niciunul'], 'Becul luminează doar când drumul curentului este complet.'),
    b('Care obiect este conductor electric?', null, 'cheia de metal', ['paharul de sticlă', 'guma de șters'], 'Metalele lasă curentul să treacă. Sticla și cauciucul sunt izolatori.'),
    // mediu
    e('Ce rol are becul într-un circuit?', null, 'consumator', ['sursă de curent', 'conductor de legătură'], 'Becul folosește curentul și îl transformă în lumină: este consumator.'),
    e('Ce material conduce curentul, deși nu este metal?', null, 'grafitul din creion', ['plasticul', 'cauciucul'], 'Mina creionului, din grafit, aprinde slab becul: este un conductor mai slab.'),
    e('De ce sunt prinse firele de pe stâlpi de piese din porțelan sau sticlă?', null, 'sunt izolatori', ['sunt conductori', 'sunt mai frumoase'], 'Porțelanul și sticla nu lasă curentul să treacă în stâlp.'),
    // de gândire
    e('Ambele fire ale becului sunt legate la aceeași bornă. Se aprinde becul?', null, 'nu, drumul nu e complet', ['da, foarte tare', 'da, dar slab'], 'Drumul curentului trebuie să plece de la o bornă și să se întoarcă la cealaltă.'),
    e('Lanterna are baterii noi, puse corect, dar nu luminează. Ce poate fi?', null, 'becul e ars', ['bateriile sunt prea noi', 'carcasa e de plastic'], 'La un bec ars, filamentul s-a rupt și circuitul s-a deschis în interiorul becului.'),
  ];
}
