// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): lecția întreagă despre fotografia ca limbaj –
// ce știm deja (imaginile comunică prin punct, linie, culoare, formă; benzile desenate spun povești din imagine în
// imagine; de departe lucrurile par mici); fotografia, „scriere cu lumină”; alegerile fotografului: subiectul, unghiul,
// planul, ce lăsăm în afara cadrului; obiectele care spun o poveste; unghiurile (din față, din spate, lateral, de sus,
// de jos) și desenul mediului din unghiuri diferite (planul clasei văzut de sus, copacul de sus și de jos); ce transmite
// unghiul; planurile: general, mediu, prim-plan, detaliu; scenariul: cadre schițate în ordine, cu unghiul și planul
// notate, povestea „Semințele”, scenariul „Cățelul pierdut”, titlul care lămurește mesajul; capcane: cadrele toate la
// fel, capul tăiat, personajul care își schimbă hainele, unghiul cu orice preț și fotografia fără acord; aplicăm:
// fotoreporterii, proiectul „Drumul meu spre școală”, regulile de siguranță, expoziția fără cuvinte. Programa: fotografia
// ca limbaj; desene cu aspecte ale mediului văzut din unghiuri diferite (de sus/jos, lateral, față/spate); scenarii
// derulate prin schițare sau fotografiere. Variantele De bază și Completă: cl4-arte-fotografia-ca-limbaj(-complet).
// Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-fotografia-ca-limbaj-integral', baza: 'cl4-arte-fotografia-ca-limbaj', titlu: 'Fotografia ca limbaj: unghiuri diferite, aceeași poveste', icon: '📸', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-fotografia-ca-limbaj'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Fotografia ca limbaj', 'Unghiurile', 'Ce spune unghiul', 'Planurile', 'Scenariul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const IMG = (k, img, x, y, m, h) => ({ k, img, x, y, m, h });

// căsuța, privită din patru unghiuri
const FEREASTRA = (x, y) => `<rect x="${x}" y="${y}" width="30" height="28" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><line x1="${x + 15}" y1="${y}" x2="${x + 15}" y2="${y + 28}" stroke="#1e3a8a" stroke-width="2"/>`;
const casa = (v) => svg(
  '<rect width="300" height="200" rx="10" fill="#e0f2fe"/>' +
    (v === 'fata' ? '<rect x="70" y="96" width="160" height="90" fill="#fde68a" stroke="#92400e" stroke-width="2"/><polygon points="58,98 242,98 150,36" fill="#b91c1c"/><rect x="186" y="46" width="18" height="34" fill="#57534e"/>' + FEREASTRA(88, 116) + FEREASTRA(182, 116) + '<rect x="134" y="130" width="32" height="56" fill="#7c2d12"/>' : '') +
    (v === 'spate' ? '<rect x="70" y="96" width="160" height="90" fill="#fde68a" stroke="#92400e" stroke-width="2"/><polygon points="58,98 242,98 150,36" fill="#b91c1c"/><rect x="96" y="46" width="18" height="34" fill="#57534e"/>' + FEREASTRA(96, 120) + FEREASTRA(174, 120) : '') +
    (v === 'lateral' ? '<rect x="40" y="100" width="220" height="86" fill="#fcd34d" stroke="#92400e" stroke-width="2"/><rect x="30" y="56" width="240" height="46" fill="#b91c1c"/>' + [70, 110, 150, 190, 230].map((x) => `<line x1="${x}" y1="56" x2="${x}" y2="102" stroke="#7f1d1d" stroke-width="2"/>`).join('') + '<rect x="200" y="30" width="18" height="28" fill="#57534e"/>' + FEREASTRA(80, 124) + FEREASTRA(190, 124) : '') +
    (v === 'sus' ? '<rect x="40" y="10" width="220" height="180" fill="#86efac"/><rect x="70" y="50" width="160" height="100" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/><rect x="70" y="100" width="160" height="50" fill="#b91c1c"/><line x1="70" y1="100" x2="230" y2="100" stroke="#7f1d1d" stroke-width="4"/><rect x="186" y="62" width="18" height="18" fill="#57534e"/><rect x="134" y="150" width="32" height="40" fill="#d6d3d1"/>' : ''),
  300, 200,
);
const PATRU = [
  IMG('f', casa('fata'), 165, 95, 220, 147), IMG('sp', casa('spate'), 459, 95, 220, 147), IMG('l', casa('lateral'), 165, 260, 220, 147), IMG('su', casa('sus'), 459, 260, 220, 147),
  et('ef', 'din față', 290, 40, 16), et('esp', 'din spate', 584, 40, 16), et('el', 'lateral', 290, 205, 16), et('esu', 'de sus', 584, 205, 16),
];
// cele trei feluri de cadre: plan general, plan mediu, prim-plan
const copil = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-60" r="16" fill="#f6c79f"/><path d="M-14 -66 Q0 -84 14 -66 Q8 -76 0 -76 Q-8 -76 -14 -66 Z" fill="#7c2d12"/><circle cx="-5" cy="-60" r="2" fill="#111827"/><circle cx="5" cy="-60" r="2" fill="#111827"/><path d="M-6 -52 Q0 -46 6 -52" stroke="#111827" stroke-width="2" fill="none"/><rect x="-16" y="-42" width="32" height="40" rx="6" fill="#2563eb"/><path d="M-10 -2 V30 M10 -2 V30" stroke="#334155" stroke-width="8"/></g>`;
const cadru = (tip) => svg(
  '<rect width="200" height="150" fill="#bae6fd"/>' +
    (tip === 'general' ? '<rect y="110" width="200" height="40" fill="#86efac"/><circle cx="40" cy="84" r="22" fill="#16a34a"/><rect x="37" y="100" width="6" height="14" fill="#78350f"/><circle cx="160" cy="80" r="26" fill="#15803d"/><rect x="157" y="100" width="6" height="14" fill="#78350f"/>' + copil(100, 112, 0.45) : '') +
    (tip === 'mediu' ? '<rect y="120" width="200" height="30" fill="#86efac"/>' + copil(100, 160, 1.3) : '') +
    (tip === 'prim' ? `<circle cx="100" cy="85" r="62" fill="#f6c79f"/><path d="M38 70 Q100 -10 162 70 Q140 30 100 30 Q60 30 38 70 Z" fill="#7c2d12"/><circle cx="78" cy="84" r="7" fill="#111827"/><circle cx="122" cy="84" r="7" fill="#111827"/><path d="M76 112 Q100 134 124 112" stroke="#111827" stroke-width="5" fill="none"/>` : '') +
    '<rect x="2" y="2" width="196" height="146" fill="none" stroke="#111827" stroke-width="4"/>',
  200, 150,
);
const CADRE = [IMG('g', cadru('general'), 110, 140, 180, 135), IMG('m', cadru('mediu'), 312, 140, 180, 135), IMG('p', cadru('prim'), 514, 140, 180, 135), et('cg', 'plan general: unde?', 110, 240, 16), et('cm', 'plan mediu: cine?', 312, 240, 16), et('cp', 'prim-plan: ce simte?', 514, 240, 16)];
// povestea „Semințele”, în patru cadre
const SEMINTE = svg(
  '<rect width="560" height="150" rx="8" fill="#fef3c7"/>' +
    [0, 1, 2, 3].map((i) => `<rect x="${10 + i * 138}" y="10" width="126" height="110" fill="#bae6fd" stroke="#111827" stroke-width="3"/>`).join('') +
    '<rect x="11" y="80" width="124" height="39" fill="#a16207"/><path d="M20 80 V60 M40 80 V60 M60 80 V60 M80 80 V60 M100 80 V60 M120 80 V60 M14 66 H130" stroke="#92400e" stroke-width="3"/>' +
    '<rect x="149" y="80" width="124" height="39" fill="#a16207"/><ellipse cx="211" cy="60" rx="40" ry="20" fill="#f6c79f"/><circle cx="200" cy="58" r="3" fill="#78350f"/><circle cx="214" cy="62" r="3" fill="#78350f"/><circle cx="224" cy="56" r="3" fill="#78350f"/><circle cx="208" cy="96" r="3" fill="#78350f"/>' +
    '<rect x="287" y="96" width="124" height="23" fill="#a16207"/>' + copil(320, 96, 0.8) + '<path d="M336 52 h30 l16 -10 M346 52 v14 h20 v-14" stroke="#0f766e" stroke-width="5" fill="none"/><path d="M384 46 l6 14 M390 44 l8 12" stroke="#38bdf8" stroke-width="2"/><path d="M395 96 v-10" stroke="#16a34a" stroke-width="3"/>' +
    '<path d="M487 120 V40" stroke="#16a34a" stroke-width="8"/><path d="M487 90 q-30 -6 -36 -24 q26 2 36 24" fill="#22c55e"/>' + Array.from({ length: 8 }, (_, i) => `<ellipse cx="487" cy="22" rx="9" ry="20" fill="#facc15" transform="rotate(${i * 45} 487 40)"/>`).join('') + '<circle cx="487" cy="40" r="11" fill="#78350f"/>' +
    [1, 2, 3, 4].map((n, i) => `<text x="${73 + i * 138}" y="142" font-size="17" font-family="Arial" font-weight="700" fill="#111827" text-anchor="middle">${n}</text>`).join(''),
  560, 150,
);

// clasa văzută de sus, ca un plan: tabla, catedra, băncile
const CLASA_SUS = svg(
  '<rect width="300" height="220" rx="10" fill="#fef3c7"/><rect x="20" y="16" width="260" height="190" fill="#f5f5f4" stroke="#57534e" stroke-width="4"/>' +
    '<rect x="80" y="20" width="140" height="10" fill="#14532d"/><rect x="120" y="42" width="60" height="22" fill="#a16207"/>' +
    [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${44 + c * 80}" y="${86 + r * 38}" width="52" height="20" fill="#d97706" stroke="#7c2d12" stroke-width="2"/>`).join('')).join('') +
    '<rect x="274" y="40" width="8" height="34" fill="#7c2d12"/><path d="M276 74 A34 34 0 0 1 242 40" fill="none" stroke="#7c2d12" stroke-width="2" stroke-dasharray="4 3"/>',
  300, 220,
);
// un cadru greșit: capul personajului tăiat de marginea de sus
const CAP_TAIAT = svg('<rect width="200" height="150" fill="#bae6fd"/><rect y="120" width="200" height="30" fill="#86efac"/>' + copil(100, 137, 2.2) + '<rect x="2" y="2" width="196" height="146" fill="none" stroke="#111827" stroke-width="4"/>', 200, 150);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi parcurgem toată lecția despre fotografia ca limbaj: cum spunem o poveste cu imagini, din unghiuri diferite, cadru cu cadru.', s: { obiecte: rand([['ap', '📷', 'fotografie'], ['cr', '✏️', 'schiță'], ['po', '📖', 'poveste']], 150, { m: 96 }) } },
  { c: 'C', poza: 'gandeste', t: 'O fotografie e doar o poză. Cum poate fi un limbaj?' },
  { c: 'B', poza: 'bucuros', t: 'Un limbaj este un fel de a transmite un mesaj. Fotografia transmite mesaje fără cuvinte. Chiar numele ei, venit din limba greacă, înseamnă scriere cu lumină.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că desenul și pictura comunică prin puncte, linii, culori și forme. Știi și benzile desenate, unde o poveste curge din imagine în imagine, în căsuțe puse în ordine.', s: { obiecte: rand([['de', '🎨', 'desen, pictură'], ['bd', '💬', 'bandă desenată']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Mai știi că lucrurile aflate departe par mici, iar cele aflate aproape par mari. Pe aceste lucruri se sprijină și limbajul fotografiei.', s: { obiecte: [{ k: 'b1', e: '🌳', x: 200, y: 170, m: 130 }, { k: 'b2', e: '🌳', x: 450, y: 120, m: 50 }, et('a', 'aproape', 200, 270, 17), et('d', 'departe', 450, 270, 17)] } },
  { c: 'B', q: { text: 'Unde curge povestea din imagine în imagine, în căsuțe puse în ordine?', var: ['în banda desenată', 'în dicționar', 'pe o hartă'], corect: 'în banda desenată', bine: 'Corect! Banda desenată spune o poveste în imagini puse în ordine.', rau: 'Dicționarul și harta nu spun povești în căsuțe. Banda desenată face asta.' } },
  { c: 'B', q: { text: 'Un copac aflat departe pare...', var: ['mai mic', 'mai mare', 'la fel de mare ca unul aproape'], corect: 'mai mic', bine: 'Bravo! Cu cât e mai departe, cu atât pare mai mic.', rau: 'Lucrurile aflate departe par mai mici decât cele aflate aproape.' } },

  // Fotografia ca limbaj
  { cap: 2, c: 'B', poza: 'arata', t: 'Cuvintele fotografiei sunt alegerile noastre: ce arătăm, adică subiectul, de unde privim, adică unghiul, cât de aproape stăm, adică planul, și ce lăsăm în afara cadrului.', s: { obiecte: [], creta: ['ce arătăm? (subiectul)', 'de unde? (unghiul)', 'cât de aproape? (planul)', 'ce lăsăm afară? (cadrul)'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Cadrul este dreptunghiul fotografiei. Tot ce intră în el se vede, iar ce rămâne afară, nu. Cine fotografiază alege, ca un povestitor, ce intră în cadru.', s: { creta: [], obiecte: [IMG('m', cadru('mediu'), 312, 150, 260, 195), et('cd', 'cadrul', 312, 270, 18)] } },
  { c: 'B', poza: 'arata', t: 'Uneori câteva obiecte spun o poveste întreagă. O umbrelă udă lângă ușă ne spune că a plouat și că cineva tocmai a venit acasă.', s: { obiecte: [{ k: 'u', e: '🌂', x: 230, y: 150, m: 100 }, { k: 'us', e: '🚪', x: 390, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'O fotografie arată o farfurie cu firimituri și un pahar gol. Ce poveste spune?', var: ['cineva tocmai a terminat de mâncat', 'masa n-a fost folosită niciodată', 'e noapte și ninge'], corect: 'cineva tocmai a terminat de mâncat', bine: 'Corect! Firimiturile și paharul gol spun ce s-a întâmplat, fără niciun cuvânt.', rau: 'Firimiturile și paharul gol sunt urme: cineva tocmai a terminat de mâncat.' } },
  { c: 'B', q: { text: 'Cum se numește dreptunghiul în care alegem ce se vede în fotografie?', var: ['cadrul', 'titlul', 'scenariul'], corect: 'cadrul', bine: 'Bravo! Ce intră în cadru se vede, ce rămâne afară, nu.', rau: 'Titlul se scrie sub fotografie, scenariul este povestea în ordine. Dreptunghiul fotografiei este cadrul.' } },

  // Unghiurile
  { cap: 3, c: 'B', poza: 'arata', t: 'Același loc arată altfel din fiecare unghi. Din față vedem ușa și ferestrele căsuței. Din spate, ușa nu se mai vede.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Lateral, adică dintr-o parte, vedem peretele lung și acoperișul. De sus, acoperișul pare un dreptunghi, tăiat de coamă. De jos, lucrurile par înalte, iar deasupra lor se vede cerul.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Putem desena și mediul din unghiuri diferite. Clasa văzută de sus devine un plan: tabla e o linie, băncile sunt dreptunghiuri, iar ușa are un sfert de cerc care arată cum se deschide.', s: { obiecte: [{ k: 'cl', img: CLASA_SUS, x: 230, y: 170, m: 300, h: 220 }, et('c1', 'tabla', 500, 160, 17), et('c2', 'băncile', 500, 230, 17), et('c3', 'ușa', 500, 90, 17)] } },
  { c: 'C', poza: 'gandeste', t: 'Și un copac văzut de sus cum îl desenez?' },
  { c: 'B', poza: 'bucuros', t: 'Ca pe o pată rotundă de frunze, iar trunchiul nu se mai vede. Văzut de jos, de lângă rădăcină, trunchiul pare uriaș și urcă spre cer, iar crengile se desfac deasupra ta.', s: { obiecte: rand([['su', '🟢', 'de sus: o pată rotundă'], ['jo', '🌲', 'de jos: uriaș']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Din ce unghi se vede ușa căsuței?', var: ['din față', 'din spate', 'de sus'], corect: 'din față', bine: 'Bravo! Ușa e pe fațadă, deci se vede din față.', rau: 'Din spate și de sus, ușa nu se vede. Ea este pe partea din față a căsuței.' }, s: { obiecte: PATRU } },
  { c: 'B', q: { text: 'Clasa desenată de sus arată ca...', var: ['un plan, cu băncile ca dreptunghiuri', 'un portret', 'un peisaj cu munți'], corect: 'un plan, cu băncile ca dreptunghiuri', bine: 'Corect! De sus vedem cum sunt așezate lucrurile, ca pe o hartă.', rau: 'De sus nu vedem chipuri sau munți, ci cum sunt așezate lucrurile: un plan, cu băncile ca dreptunghiuri.' }, s: { obiecte: [{ k: 'cl', img: CLASA_SUS, x: 312, y: 170, m: 300, h: 220 }] } },

  // Ce spune unghiul
  { cap: 4, c: 'B', poza: 'arata', t: 'Unghiul schimbă și mesajul. Un copil fotografiat de jos pare mare și puternic, ca un erou. Fotografiat de sus, pare mic și singur. Fotografiat din spate, privind spre mare, ne face să ne întrebăm la ce se gândește.', s: { obiecte: rand([['j', '🦸', 'de jos: erou'], ['s', '🧍', 'de sus: mic'], ['m', '🌊', 'din spate: ce privește?']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De la nivelul ochilor, din față, privim personajul ca pe un egal, ca într-o discuție. Lateral vedem bine forma și mișcarea, ca la un copil care aleargă. De sus vedem cum sunt așezate lucrurile, ca pe o hartă.', s: { obiecte: coloanaCuv([['u1', 'din față: ca într-o discuție'], ['u2', 'lateral: forma și mișcarea'], ['u3', 'de sus: ca o hartă'], ['u4', 'de jos: mare, puternic']], 80, { m: 20, bg: '#fef3c7', c: INCHIS }, 62) } },
  { c: 'B', q: { text: 'Vrei ca un turn să pară uriaș. De unde îl fotografiezi?', var: ['de jos', 'de sus', 'de foarte departe'], corect: 'de jos', bine: 'Corect! Privit de jos, turnul pare că atinge cerul.', rau: 'De sus sau de departe, turnul pare mic. Privit de jos, pare uriaș.' } },
  { c: 'B', q: { text: 'Vrei să arăți cum aleargă un copil. Ce unghi alegi?', var: ['lateral', 'de sus, de foarte departe', 'din spate, nemișcat'], corect: 'lateral', bine: 'Bravo! Dintr-o parte se văd bine pașii și mișcarea.', rau: 'Mișcarea se vede cel mai bine dintr-o parte, adică lateral.' } },

  // Planurile
  { cap: 5, c: 'B', poza: 'arata', t: 'Contează și cât de aproape stăm. Planul general arată tot locul: unde se petrece povestea. Planul mediu arată personajul: cine e acolo. Prim-planul arată de aproape fața: ce simte personajul.', s: { obiecte: CADRE } },
  { c: 'B', poza: 'arata', t: 'Și mai aproape este detaliul: doar un lucru mic, ca o mână care ține semințe sau o picătură pe o frunză. Detaliul ne atrage atenția asupra unui lucru important.', s: { obiecte: rand([['ma', '🤲', 'mâna cu semințe'], ['pi', '💧', 'picătura de rouă']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Vrei să arăți bucuria de pe fața personajului. Ce plan alegi?', var: ['prim-planul', 'planul general', 'un cadru de foarte sus'], corect: 'prim-planul', bine: 'Bravo! De aproape, expresia feței se vede clar.', rau: 'În planul general personajul e mic. Bucuria de pe față se vede în prim-plan.' }, s: { obiecte: CADRE } },
  { c: 'B', q: { text: 'Ce plan arată unde se petrece povestea?', var: ['planul general', 'prim-planul', 'detaliul'], corect: 'planul general', bine: 'Corect! Planul general arată tot locul.', rau: 'Prim-planul și detaliul arată ceva mic, de aproape. Locul întreg îl arată planul general.' } },

  // Scenariul
  { cap: 6, c: 'B', poza: 'arata', t: 'Scenariul este povestea împărțită în cadre, puse în ordine. Întâi îl schițăm: desenăm fiecare cadru într-un dreptunghi și notăm sub el unghiul și planul. Apoi îl desenăm frumos sau îl fotografiem.', s: { obiecte: [], creta: ['scenariul = cadre în ordine', 'sub fiecare cadru: unghiul și planul', 'apoi: desenăm sau fotografiem'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Citim împreună povestea Semințele, în patru cadre. Unu: grădina, în plan general. Doi: mâinile cu semințe, de aproape. Trei: copilul udă straturile, din lateral. Patru: floarea crescută, privită de jos.', s: { creta: [], obiecte: [IMG('sem', SEMINTE, 312, 160, 600, 161)] } },
  { c: 'C', poza: 'bucuros', t: 'Primul cadru ne arată unde suntem. Al doilea, ce face copilul. Iar ultimul, de jos, face floarea să pară uriașă, ca o victorie!' },
  { c: 'B', poza: 'arata', t: 'Acum un scenariu în cinci cadre: Cățelul pierdut. Unu: parcul, de sus, în plan general. Doi: copilul caută, din lateral, în plan mediu. Trei: urme de lăbuțe pe pământ, de aproape. Patru: copilul, din spate, privește spre un tufiș. Cinci: cățelul găsit și fața bucuroasă, în prim-plan.', s: { obiecte: [], creta: ['1. parcul: de sus, plan general', '2. copilul caută: lateral, plan mediu', '3. urmele: de sus, de aproape', '4. din spate, spre tufiș', '5. cățelul găsit: prim-plan'], cretaY: 60 } },
  { c: 'B', q: { text: 'Din ce unghi fotografiem urmele de lăbuțe de pe pământ?', var: ['de sus', 'de jos', 'din spatele tufișului'], corect: 'de sus', bine: 'Corect! Urmele stau pe pământ, așa că le vedem cel mai bine de sus.', rau: 'Urmele sunt pe pământ. Ca să se vadă bine, le privim de sus.' } },
  { c: 'B', poza: 'arata', t: 'Un titlu scurt sub fotografie poate lămuri mesajul. Aceeași bancă goală din parc poate avea titlul Toți au plecat în vacanță sau titlul Îmi aștept prietenul. Imaginea e aceeași, dar povestea se schimbă.', s: { creta: [], obiecte: [{ k: 'b', e: '🪑', x: 312, y: 120, m: 100 }, et('t1', 'Toți au plecat în vacanță', 170, 250, 17), et('t2', 'Îmi aștept prietenul', 470, 250, 17)] } },
  { c: 'B', q: { text: 'Ce poate face un titlu scurt pus sub o fotografie?', var: ['lămurește mesajul', 'schimbă culorile', 'mărește fotografia'], corect: 'lămurește mesajul', bine: 'Corect! Titlul ajută privitorul să înțeleagă ce vrem să spunem.', rau: 'Titlul nu schimbă imaginea, dar îi lămurește mesajul.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: toate cadrele la fel, din același unghi și de la aceeași distanță. Povestea devine plictisitoare și greu de înțeles. Alternăm planurile și unghiurile: unde, cine, ce simte.', s: { obiecte: CADRE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: tăiem capul personajului cu marginea cadrului. Privitorul se încurcă. Lăsăm puțin loc deasupra capului.', s: { obiecte: [{ k: 'ct', img: CAP_TAIAT, x: 180, y: 150, m: 220, h: 165 }, IMG('m', cadru('mediu'), 444, 150, 220, 165), et('x1', '✗ capul tăiat', 180, 270, 17, '#fecaca'), et('x2', '✓ loc deasupra capului', 444, 270, 17, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: personajul se schimbă de la un cadru la altul. Dacă în primul cadru are o geacă roșie, iar în al treilea una verde, privitorul crede că e altcineva.', s: { obiecte: [] } },
  { c: 'B', q: { text: 'Personajul tău are o geacă roșie în primul cadru. Ce poartă în al treilea?', var: ['tot geaca roșie', 'o geacă verde', 'un costum de carnaval'], corect: 'tot geaca roșie', bine: 'Corect! Așa privitorul recunoaște același personaj în toată povestea.', rau: 'Dacă hainele se schimbă, privitorul crede că e alt personaj. Păstrăm geaca roșie.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: unghiul cu orice preț și fotografia fără acord. Nu ne cățărăm pe garduri sau pe scaune care se clatină. Fotografiem oamenii doar cu acordul lor și nu arătăm altora fotografii cu colegii fără acordul lor și al părinților.', s: { obiecte: rand([['nu', '🚫', 'nu ne cățărăm'], ['ac', '🙋', 'cu acordul lor'], ['pub', '🔒', 'nu publicăm fără acord']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ai o fotografie reușită cu un coleg. Ce faci înainte s-o arăți altora?', var: ['îl întreb dacă e de acord', 'o pun pe internet', 'o trimit tuturor, pe ascuns'], corect: 'îl întreb dacă e de acord', bine: 'Bravo! Imaginea fiecăruia îi aparține. Fără acord, nu o arătăm altora.', rau: 'Imaginea colegului îi aparține lui. Întâi îl întrebăm dacă e de acord.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Fotoreporterii lucrează pentru ziare și reviste. Dintre multe fotografii, aleg imaginea care spune cel mai mult despre o întâmplare și scriu sub ea un titlu scurt.', s: { obiecte: rand([['z', '📰', 'ziarul'], ['ap', '📷', 'fotoreporterul'], ['t', '🏷️', 'titlul']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: Drumul meu spre școală, în cinci cadre. Schițează întâi scenariul în cinci dreptunghiuri. Sub fiecare notează unghiul și planul. Apoi desenează cadrele sau fotografiază-le cu aparatul unui adult. La final alege un titlu.', s: { obiecte: [], creta: ['1. scenariul: cinci dreptunghiuri', '2. sub fiecare: unghiul și planul', '3. desenăm sau fotografiem', '4. alegem un titlu'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Reguli: folosim aparatul, telefonul sau tableta unui adult, cu permisiunea lui. Pe stradă mergem cu un adult și ne oprim doar pe trotuar. Nu privim spre soare prin aparat. Oamenii îi fotografiem doar cu acordul lor.', s: { creta: [], obiecte: rand([['a', '📷', 'aparatul unui adult'], ['tr', '🚶', 'pe trotuar, cu un adult'], ['so', '☀️', 'nu privim spre soare']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Primul meu cadru e blocul, de jos. Apoi trecerea de pietoni, de sus, de la fereastră. Apoi frunzele din parc, de aproape. Ultimul e poarta școlii, cu colegii care intră. I-am întrebat și au fost de acord!' },
  { c: 'B', poza: 'bucuros', t: 'La final facem o expoziție fără cuvinte. Colegii privesc cadrele în ordine și spun povestea cu vorbele lor. Abia apoi citim titlul. Dacă povestea s-a înțeles, imaginile au vorbit!' },
  { c: 'B', q: { text: 'Vrei un cadru de sus cu trecerea de pietoni. Cum îl faci în siguranță?', var: ['de la fereastră, cu un adult lângă mine', 'cățărat pe un gard', 'stând în mijlocul străzii'], corect: 'de la fereastră, cu un adult lângă mine', bine: 'Corect! Un loc sigur, de la înălțime, și un adult lângă tine.', rau: 'Nu ne cățărăm și nu stăm în stradă. Un unghi de sus îl găsim sigur la o fereastră, cu un adult lângă noi.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de evaluare.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Fotografia transmite mesaje fără cuvinte: e un limbaj.', 'Alegem ce arătăm, de unde și cât de aproape: subiect, unghi, plan.', 'Unghiuri: din față, din spate, lateral, de sus, de jos.', 'De sus: ca un plan. De jos: mare, puternic.', 'Plan general: unde. Mediu: cine. Prim-plan: ce simte.', 'Scenariul: cadre schițate în ordine, cu unghiul și planul.', 'Fotografiem și arătăm oamenii doar cu acordul lor.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['cadru: dreptunghiul fotografiei, ce se vede în ea', 'unghi: locul din care privim', 'prim-plan: fața sau un lucru, văzute de aproape', 'scenariu: povestea împărțită în cadre, în ordine', 'fotoreporter: fotograful unui ziar'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Fotografia este un limbaj: transmite mesaje fără cuvinte. Numele ei, din greacă, înseamnă „scriere cu lumină”.',
    'Fotograful alege subiectul (ce arată), unghiul (de unde privește), planul (cât de aproape) și ce lasă în afara cadrului.',
    'Unghiuri: din față, din spate, lateral (dintr-o parte), de sus, de jos. Același loc arată altfel din fiecare unghi.',
    'De sus vedem ca pe un plan (clasa: băncile sunt dreptunghiuri). De jos, lucrurile par mari și puternice.',
    'Planul general arată unde; planul mediu arată cine; prim-planul arată ce simte; detaliul arată un lucru mic.',
    'Scenariul este povestea împărțită în cadre, schițate în ordine, cu unghiul și planul notate sub fiecare.',
    'Un titlu scurt lămurește mesajul fotografiei.',
    'Fotografiem și arătăm oamenii doar cu acordul lor; nu ne punem în pericol pentru un unghi.',
  ],
  cuvinte: [
    { cuvant: 'cadru', sens: 'dreptunghiul fotografiei: tot ce se vede în ea' },
    { cuvant: 'unghi', sens: 'locul din care privim sau fotografiem' },
    { cuvant: 'plan general', sens: 'cadrul care arată tot locul' },
    { cuvant: 'prim-plan', sens: 'cadrul care arată de aproape fața sau un lucru' },
    { cuvant: 'scenariu', sens: 'povestea împărțită în cadre, puse în ordine' },
    { cuvant: 'fotoreporter', sens: 'fotograful care lucrează pentru un ziar sau o revistă' },
  ],
  intrebari: [
    { q: 'Ce plan alegi ca să arăți ce simte un personaj?', r: 'prim-planul' },
    { q: 'Cum arată clasa desenată de sus?', r: 'ca un plan: băncile sunt dreptunghiuri, tabla e o linie' },
    { q: 'Ce este scenariul?', r: 'povestea împărțită în cadre, puse în ordine' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'De sus vedem ca pe o hartă, de jos lucrurile par mari. Plan general: unde. Plan mediu: cine. Prim-plan: ce simte. Fotografiem oamenii doar cu acordul lor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('🏠 Privită de sus, o casă ne arată mai ales...', 'Ce ne arată mai ales o casă privită de sus?', 'acoperișul', ['ușa', 'ferestrele din față']),
    e('Cadrul care arată tot locul poveștii este...', null, 'planul general', ['prim-planul', 'planul mediu']),
    e('📷 Fotografiem un om doar...', 'Când fotografiem un om?', 'cu acordul lui', ['pe ascuns', 'oricând vrem']),
    e('Lateral înseamnă...', null, 'dintr-o parte', ['de sus', 'din spate'], 'Unghiul lateral privește dintr-o parte.'),
    // mediu
    e('Un copil fotografiat de jos pare...', null, 'un erou, mare și puternic', ['mic și singur', 'departe'], 'De jos, lucrurile par mai mari.'),
    e('Clasa desenată de sus devine...', null, 'un plan', ['un portret', 'un autoportret']),
    e('Povestea împărțită în cadre schițate, în ordine, este...', null, 'scenariul', ['rama', 'paleta']),
    e('Fotograful care lucrează pentru un ziar este...', null, 'fotoreporterul', ['scenograful', 'pictorul'], 'Fotoreporterul alege imaginea care spune cel mai mult.'),
    e('O mână care ține semințe, foarte de aproape, este...', null, 'un detaliu', ['un plan general', 'un peisaj'], 'Detaliul arată doar un lucru mic, de foarte aproape.'),
    // de gândire
    e('Toate cadrele tale sunt la fel. Ce faci?', null, 'schimb planurile și unghiurile', ['le colorez la fel', 'le fac mai mici'], 'Planurile diferite dau ritm poveștii.'),
    e('🧥 Personajul are o geacă roșie în primul cadru. În ultimul are...', 'Personajul are o geacă roșie în primul cadru. Ce are în ultimul cadru?', 'tot geaca roșie', ['o geacă verde', 'altă față'], 'Același personaj, aceleași haine.'),
    e('O bancă goală, cu titlul „Îmi aștept prietenul”. Ce face titlul?', 'O bancă goală, cu titlul Îmi aștept prietenul. Ce face titlul?', 'lămurește povestea', ['schimbă culoarea băncii', 'nu contează'], 'Titlul ghidează privitorul.'),
    e('Un copac desenat de sus arată ca...', null, 'o pată rotundă de frunze', ['un trunchi foarte înalt', 'o linie verticală'], 'De sus vedem coroana, iar trunchiul se ascunde sub ea.'),
    e('În fotografie, capul personajului e tăiat de marginea de sus. Ce faci?', null, 'las loc deasupra capului', ['tai și picioarele', 'nimic, e bine așa'], 'Personajul trebuie să încapă întreg în cadru, dacă nu vrem un detaliu.'),
  ];
}
