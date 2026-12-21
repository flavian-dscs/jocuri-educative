// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): elemente decorative în creațiile populare — toată
// lecția de la școală, spusă concis. Ce știm deja: elementele de limbaj plastic (punctul, linia), ritmul, simetria.
// Motivul decorativ: creația populară, meșterul popular, motivul; creații populare diverse (ii, ștergare, scoarțe, ouă,
// ceramică, lemn); felurile de motive (geometrice, vegetale, animaliere, soarele și stelele). Ipostazele punctului (mic,
// mare, rar, des, aliniat, rozeta) și ale liniei (dreaptă, frântă, ondulată, spirală, funia răsucită; groasă, subțire,
// continuă, întreruptă), în creații și în natură. Stilizarea și ordinea motivelor (ritm, alternanță, simetrie, chenar și
// câmp). Pe obiectele populare: oul încondeiat (chișița, ceara), ceramica (Horezu, ceramica neagră de Marginea), ia și
// ștergarul, lemnul crestat. Exersăm și capcane; aplicăm: oul din hârtie și vânătoarea de puncte și linii.
// Varianta De bază: cl4-arte-motive-populare. Profesor: Penso.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-motive-populare-integral', baza: 'cl4-arte-motive-populare', titlu: 'Elemente decorative în creațiile populare', icon: '🧵', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-motive-populare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Motivul decorativ', 'Ipostazele punctului', 'Ipostazele liniei', 'Stilizare și ordine', 'Pe obiectele populare', 'Exersăm și capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const ROSU = '#b91c1c';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const IMG = (k, img, x, y, m, h) => ({ k, img, x, y, m, h });
const pct = (x, y, r = 5, f = ROSU) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const rozeta = (cx, cy, R, r, f = ROSU, n = 8) => pct(cx, cy, r + 1, f) + Array.from({ length: n }, (_, i) => pct(cx + R * Math.cos((i * 2 * Math.PI) / n), cy + R * Math.sin((i * 2 * Math.PI) / n), r, f)).join('');

// ipostazele punctului: aliniate (o linie punctată), în cerc (o rozetă), rare și dese
const PUNCTE = svg(
  '<rect width="300" height="200" rx="10" fill="#fdf6e3"/>' +
    Array.from({ length: 11 }, (_, i) => pct(30 + i * 24, 36)).join('') +
    rozeta(60, 130, 26, 7) +
    [[130, 100], [170, 150], [150, 125], [190, 105], [125, 160]].map(([x, y]) => pct(x, y, 5, INCHIS)).join('') +
    Array.from({ length: 36 }, (_, i) => pct(222 + (i % 6) * 11 + (Math.floor(i / 6) % 2) * 5, 100 + Math.floor(i / 6) * 11, 4.5, INCHIS)).join(''),
  300, 200,
);
// liniile din creațiile populare, una sub alta: dreaptă, frântă, ondulată, spirală, funia răsucită
const zigzag = (y, h = 14) => `<path d="M20 ${y} ${Array.from({ length: 13 }, (_, i) => `L${32 + i * 20} ${i % 2 ? y : y - h}`).join(' ')}" fill="none" stroke="${ROSU}" stroke-width="4"/>`;
const val = (y) => `<path d="M30 ${y} ${Array.from({ length: 6 }, () => 'q20 -18 40 0').join(' ')}" fill="none" stroke="${ROSU}" stroke-width="4"/>`;
const spirale = (y) => Array.from({ length: 6 }, (_, i) => `<path d="M${38 + i * 46} ${y} a4 4 0 0 1 8 0 a8 8 0 0 1 -16 0 a12 12 0 0 1 24 0 a16 16 0 0 1 -32 0" fill="none" stroke="${INCHIS}" stroke-width="3"/>`).join('');
const funie = (y) => Array.from({ length: 14 }, (_, i) => `<path d="M${22 + i * 19} ${y + 9} q10 -2 14 -18" fill="none" stroke="${INCHIS}" stroke-width="5" stroke-linecap="round"/>`).join('') + `<line x1="16" y1="${y - 13}" x2="290" y2="${y - 13}" stroke="${INCHIS}" stroke-width="2"/><line x1="16" y1="${y + 13}" x2="290" y2="${y + 13}" stroke="${INCHIS}" stroke-width="2"/>`;
const LINII = svg(
  '<rect width="300" height="260" rx="10" fill="#fdf6e3"/>' +
    `<line x1="20" y1="30" x2="280" y2="30" stroke="${INCHIS}" stroke-width="4"/>` + zigzag(84) + val(130) + spirale(178) + funie(230),
  300, 260,
);
const LINII_ET = [IMG('linii', LINII, 200, 180, 300, 260), et('n1', 'dreaptă', 470, 70, 18), et('n2', 'frântă', 470, 126, 18), et('n3', 'ondulată', 470, 175, 18), et('n4', 'spirală', 470, 228, 18), et('n5', 'funia răsucită', 470, 282, 18)];
// oul încondeiat: brâul îl împarte în două, o linie verticală îl împarte în câmpuri, umplute cu motive
const OU = svg(
  '<defs><clipPath id="o"><path d="M100 18 C150 18 174 110 170 160 C166 214 136 236 100 236 C64 236 34 214 30 160 C26 110 50 18 100 18 Z"/></clipPath></defs>' +
    '<path d="M100 18 C150 18 174 110 170 160 C166 214 136 236 100 236 C64 236 34 214 30 160 C26 110 50 18 100 18 Z" fill="#b91c1c"/>' +
    '<g clip-path="url(#o)" stroke="#fef3c7" fill="none" stroke-width="4">' +
    '<line x1="0" y1="140" x2="200" y2="140" stroke-width="8"/><line x1="100" y1="0" x2="100" y2="250"/>' +
    '<path d="M36 120 L50 100 L64 120 L78 100 L92 120 M108 120 L122 100 L136 120 L150 100 L164 120"/>' +
    '<path d="M30 168 q12 -12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0"/></g>' +
    '<g fill="#fef3c7">' + rozeta(66, 200, 14, 4, '#fde68a') + rozeta(134, 200, 14, 4, '#fde68a') + pct(70, 60, 5, '#fde68a') + pct(130, 60, 5, '#fde68a') + '</g>',
  200, 250,
);
// farfuria: cercuri, linia frântă pe margine, puncte și o rozetă în mijloc
const FARFURIE = svg(
  '<circle cx="110" cy="110" r="104" fill="#fef3c7" stroke="#92400e" stroke-width="6"/>' +
    `<path d="${Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, b = ((i + 0.5) * Math.PI) / 12; return `${i ? 'L' : 'M'}${(110 + 86 * Math.cos(a)).toFixed(1)} ${(110 + 86 * Math.sin(a)).toFixed(1)} L${(110 + 76 * Math.cos(b)).toFixed(1)} ${(110 + 76 * Math.sin(b)).toFixed(1)}`; }).join(' ')} Z" fill="none" stroke="#15803d" stroke-width="4"/>` +
    '<circle cx="110" cy="110" r="64" fill="none" stroke="#92400e" stroke-width="4"/>' +
    Array.from({ length: 16 }, (_, i) => pct(110 + 54 * Math.cos((i * Math.PI) / 8), 110 + 54 * Math.sin((i * Math.PI) / 8), 4, '#1d4ed8')).join('') +
    '<circle cx="110" cy="110" r="40" fill="none" stroke="#92400e" stroke-width="3"/>' + rozeta(110, 110, 20, 7, '#b45309'),
  220, 220,
);
// ceramica neagră: linii lucioase pe fond negru
const NEAGRA = svg(
  '<circle cx="110" cy="110" r="104" fill="#1c1917"/>' +
    '<g fill="none" stroke="#a8a29e" stroke-width="4"><circle cx="110" cy="110" r="86"/><circle cx="110" cy="110" r="30"/>' +
    Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<line x1="${(110 + 34 * Math.cos(a)).toFixed(1)}" y1="${(110 + 34 * Math.sin(a)).toFixed(1)}" x2="${(110 + 80 * Math.cos(a)).toFixed(1)}" y2="${(110 + 80 * Math.sin(a)).toFixed(1)}"/>`; }).join('') + '</g>',
  220, 220,
);
// chenarul de ștergar: între două linii, romburi roșii și puncte negre, cu ritm
const romb = (x, y) => `<polygon points="${x},${y - 18} ${x + 18},${y} ${x},${y + 18} ${x - 18},${y}" fill="none" stroke="${ROSU}" stroke-width="5"/>` + pct(x, y, 4);
const CHENAR = svg(
  '<rect width="560" height="90" rx="8" fill="#fafaf9"/>' +
    `<line x1="10" y1="14" x2="550" y2="14" stroke="${INCHIS}" stroke-width="4"/><line x1="10" y1="76" x2="550" y2="76" stroke="${INCHIS}" stroke-width="4"/>` +
    Array.from({ length: 9 }, (_, i) => romb(40 + i * 60, 45) + (i < 8 ? pct(70 + i * 60, 45, 5, INCHIS) : '')).join(''),
  560, 90,
);
// un gard: uluci la fel, la distanțe egale
const GARD = svg('<rect width="120" height="100" rx="8" fill="#bae6fd"/><rect y="86" width="120" height="14" fill="#86efac"/><rect x="6" y="40" width="108" height="8" fill="#92400e"/><rect x="6" y="68" width="108" height="8" fill="#92400e"/>' + Array.from({ length: 6 }, (_, i) => `<path d="M${10 + i * 18} 92 V30 l6 -10 l6 10 V92 Z" fill="#d97706"/>`).join(''), 120, 100);
// stilizarea, în trei pași: floarea așa cum o vedem, floarea simplificată, rozeta din puncte
const STILIZARE = svg(
  '<rect width="420" height="170" rx="10" fill="#fdf6e3"/>' +
    '<path d="M70 160 Q66 120 72 92" stroke="#15803d" stroke-width="5" fill="none"/><path d="M70 136 q-26 -4 -30 -22 q22 2 30 22 M71 124 q24 -10 32 -28 q-22 4 -32 28" fill="#22c55e"/>' +
    Array.from({ length: 7 }, (_, i) => { const a = (i * 2 * Math.PI) / 7 + 0.3; return `<ellipse cx="${(72 + 20 * Math.cos(a)).toFixed(1)}" cy="${(64 + 20 * Math.sin(a)).toFixed(1)}" rx="15" ry="9" transform="rotate(${((a * 180) / Math.PI).toFixed(0)} ${(72 + 20 * Math.cos(a)).toFixed(1)} ${(64 + 20 * Math.sin(a)).toFixed(1)})" fill="#f472b6"/>`; }).join('') + '<circle cx="72" cy="64" r="11" fill="#facc15"/>' +
    '<path d="M150 85 H180 l-8 -7 M180 85 l-8 7 M290 85 H320 l-8 -7 M320 85 l-8 7" stroke="#57534e" stroke-width="4" fill="none"/>' +
    Array.from({ length: 8 }, (_, i) => `<ellipse cx="235" cy="58" rx="8" ry="20" fill="${ROSU}" transform="rotate(${i * 45} 235 85)"/>`).join('') + '<circle cx="235" cy="85" r="9" fill="#111827"/>' +
    rozeta(370, 85, 30, 8),
  420, 170,
);
// bradul stilizat: o linie verticală și linii oblice, apoi repetat cu ritm
const brad = (x) => `<line x1="${x}" y1="20" x2="${x}" y2="110" stroke="#15803d" stroke-width="5"/>` + [34, 54, 74, 94].map((y, i) => `<path d="M${x - 10 - i * 5} ${y + 12} L${x} ${y} L${x + 10 + i * 5} ${y + 12}" fill="none" stroke="#15803d" stroke-width="5"/>`).join('');
const BRAZI = (n) => svg('<rect width="420" height="130" rx="10" fill="#fdf6e3"/>' + Array.from({ length: n }, (_, i) => brad(210 - (n - 1) * 50 + i * 100)).join(''), 420, 130);
// chenarul greșit: romburi de mărimi diferite, la distanțe diferite
const CHENAR_GRESIT = svg(
  '<rect width="560" height="90" rx="8" fill="#fafaf9"/>' +
    `<path d="M10 14 Q200 6 550 22" stroke="${INCHIS}" stroke-width="4" fill="none"/><path d="M10 74 Q300 84 550 70" stroke="${INCHIS}" stroke-width="4" fill="none"/>` +
    [[40, 18], [90, 10], [130, 22], [250, 14], [300, 8], [420, 20], [470, 12]].map(([x, r]) => `<polygon points="${x},${45 - r} ${x + r},45 ${x},${45 + r} ${x - r},45" fill="none" stroke="${ROSU}" stroke-width="5"/>`).join('') +
    [[60, 3], [200, 8], [350, 4], [520, 6]].map(([x, r]) => pct(x, 45, r, INCHIS)).join(''),
  560, 90,
);
const CREATII = rand([['ie', '👚', 'ie, ștergar'], ['sc', '🧶', 'scoarțe'], ['ou', '🥚', 'ouă'], ['vas', '🏺', 'ceramică'], ['lemn', '🥄', 'lemn']], 150, { m: 72, cls: 'ingust' });
const FELURI = [et('f1', 'geometrice: romb, zigzag, spirală, rozetă', 312, 70, 19), et('f2', 'vegetale: frunza, floarea, spicul, pomul vieții', 312, 140, 19), et('f3', 'animaliere: cocoșul, calul, păsările', 312, 210, 19), et('f4', 'ale cerului: soarele, stelele', 312, 280, 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm toată lecția despre elementele decorative din creațiile populare. Descoperim cum au împodobit meșterii ii, ștergare, ouă, farfurii și linguri de lemn, folosind cele mai simple semne: punctul și linia.', s: { obiecte: rand([['ie', '👚', 'ie'], ['ou', '🥚', 'ou încondeiat'], ['vas', '🏺', 'ceramică'], ['lemn', '🥄', 'lemn crestat']], 150, { m: 80, cls: 'ingust' }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe ia bunicii sunt cusute multe semne mici, în rânduri. Le-a ales la întâmplare?' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! Fiecare semn are locul lui. Dar întâi ne amintim ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Elementele de limbaj plastic sunt punctul, linia, forma și culoarea. Punctul este cel mai mic semn: urma lăsată de vârful creionului sau al pensulei. Linia este urma lăsată de un punct care se mișcă.', s: { obiecte: [], creta: ['punctul = cel mai mic semn', 'linia = urma unui punct în mișcare', 'forma, culoarea'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Mai știi ce este ritmul: același element, repetat la distanțe egale, ca ulucile unui gard. Și simetria: două jumătăți la fel, ca în oglindă.', s: { creta: [], obiecte: [{ k: 'g', img: GARD, x: 200, y: 150, m: 150, h: 125, l: 'ritm' }, { k: 'f', e: '🦋', x: 424, y: 150, m: 110, l: 'simetrie' }] } },
  { c: 'B', q: { text: 'Ce este linia, în desen?', var: ['urma lăsată de un punct care se mișcă', 'o pată mare de culoare', 'cel mai mic semn'], corect: 'urma lăsată de un punct care se mișcă', bine: 'Corect! Linia este punctul pornit la drum.', rau: 'Cel mai mic semn este punctul. Linia este urma lăsată de un punct care se mișcă.' } },

  // Motivul decorativ
  { cap: 2, c: 'B', poza: 'arata', t: 'Obiectele făcute de meșterii de la sat, pentru casa și portul oamenilor, se numesc creații populare. Un desen care se repetă ca să împodobească un obiect se numește motiv decorativ.', s: { obiecte: [], creta: ['creație populară = obiect făcut', 'de meșteri, pentru casă și port', 'motiv decorativ = desen repetat'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Creațiile populare sunt foarte diverse: ii și ștergare cusute, covoare țesute, numite scoarțe, ouă încondeiate, vase de ceramică, linguri, porți și stâlpi din lemn crestat.', s: { creta: [], obiecte: CREATII } },
  { c: 'B', poza: 'arata', t: 'Motivele sunt de mai multe feluri. Geometrice: rombul, zigzagul, spirala, rozeta. Vegetale: frunza, floarea, spicul de grâu, pomul vieții. Animaliere: cocoșul, calul, păsările. Și semne ale cerului: soarele și stelele.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Cum se numește un desen care se repetă ca să împodobească un obiect?', var: ['motiv decorativ', 'portret', 'peisaj'], corect: 'motiv decorativ', bine: 'Corect! Motivul decorativ împodobește obiectul și se repetă cu ritm.', rau: 'Portretul arată un chip, peisajul arată natura. Desenul repetat ca podoabă este motivul decorativ.' } },
  { c: 'B', q: { text: 'Spicul de grâu și frunza sunt motive...', var: ['vegetale', 'animaliere', 'geometrice'], corect: 'vegetale', bine: 'Bravo! Vin din lumea plantelor.', rau: 'Cocoșul și calul sunt motive animaliere, rombul e geometric. Spicul și frunza vin din lumea plantelor: sunt vegetale.' }, s: { obiecte: cu(FELURI, 'f2', { lumina: true }) } },

  // Ipostazele punctului
  { cap: 3, c: 'B', poza: 'arata', t: 'Punctul are multe înfățișări, adică ipostaze. Poate fi mic sau mare, singur sau în grup, rar sau des. Aliniat, formează o linie punctată. Așezat în cerc, în jurul altui punct, formează o rozetă, ca o floare sau un soare. Punctele foarte dese fac o pată mai închisă.', s: { obiecte: [IMG('puncte', PUNCTE, 230, 170, 390, 260), et('p1', 'aliniate', 530, 80, 18), et('p2', 'în cerc: rozetă', 530, 160, 18), et('p3', 'rare sau dese', 530, 240, 18)] } },
  { c: 'B', poza: 'arata', t: 'Meșterii pun puncte peste tot. Pe ie, fiecare cruciuliță cusută este ca un punct, iar din multe cruciulițe se nasc motive întregi. Pe ceramică, olarul pune puncte de culoare, iar pe ouă, meșterița le face cu ceară.', s: { obiecte: rand([['ie', '🧵', 'cruciulițe pe ie'], ['cer', '🏺', 'puncte pe vas'], ['ou', '🥚', 'puncte pe ou']], 150, { m: 90, cls: 'ingust' }) } },
  { c: 'C', poza: 'bucuros', t: 'Și natura are puncte: pe buburuză, în mijlocul florii-soarelui, unde stau semințele, și pe cer, unde stelele par puncte luminoase!', s: { obiecte: rand([['b', '🐞', 'buburuza'], ['f', '🌻', 'semințele'], ['s', '✨', 'stelele']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce formează punctele așezate în cerc, în jurul unui punct?', var: ['o rozetă', 'o linie dreaptă', 'un pătrat plin'], corect: 'o rozetă', bine: 'Bravo! Rozeta seamănă cu o floare sau cu un soare.', rau: 'Punctele așezate în cerc, în jurul unui punct din mijloc, formează o rozetă.' }, s: { obiecte: [IMG('puncte', PUNCTE, 312, 170, 390, 260)] } },
  { c: 'B', q: { text: 'Ce formează punctele foarte dese, unul lângă altul?', var: ['o pată mai închisă', 'o spirală', 'un chenar'], corect: 'o pată mai închisă', bine: 'Corect! Cu cât sunt mai dese, cu atât zona pare mai închisă.', rau: 'Punctele dese acoperă hârtia și formează o pată mai închisă.' } },

  // Ipostazele liniei
  { cap: 4, c: 'B', poza: 'arata', t: 'Și liniile au multe ipostaze: linia dreaptă, linia frântă, în zigzag, ca dinții fierăstrăului, linia ondulată, ca valul, spirala, ca o cochilie de melc, și funia răsucită, ca o frânghie împletită.', s: { obiecte: LINII_ET } },
  { c: 'B', poza: 'arata', t: 'O linie poate fi groasă sau subțire, continuă sau întreruptă. În natură o găsim în dungile zebrei, în nervurile frunzei, în inelele trunchiului tăiat și în pânza de păianjen.', s: { obiecte: rand([['z', '🦓', 'dungi'], ['fr', '🍃', 'nervuri'], ['tr', '🪵', 'inele'], ['p', '🕸️', 'pânză']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'O linie cu colțuri ascuțite, în zigzag, este...', var: ['linie frântă', 'linie ondulată', 'spirală'], corect: 'linie frântă', bine: 'Corect! Colțurile ascuțite arată linia frântă.', rau: 'Linia ondulată e rotunjită, fără colțuri. Linia cu colțuri ascuțite, în zigzag, este linia frântă.' }, s: { obiecte: cu(LINII_ET, 'n2', { lumina: true }) } },
  { c: 'B', q: { text: 'Spirala seamănă cu...', var: ['cochilia unui melc', 'dinții fierăstrăului', 'o rază dreaptă'], corect: 'cochilia unui melc', bine: 'Bravo! Spirala se rotește în jurul unui punct, ca melcul.', rau: 'Dinții fierăstrăului seamănă cu linia frântă. Spirala se rotește ca o cochilie de melc.' }, s: { obiecte: cu(LINII_ET, 'n4', { lumina: true }) } },

  // Stilizare și ordine
  { cap: 5, c: 'B', poza: 'arata', t: 'Cum ajunge o floare pe ie? Meșterul o simplifică. Întâi o vedem cu tulpină, frunze și petale. Apoi păstrăm doar petalele, în cerc. La sfârșit rămân câteva puncte în jurul unui punct: o rozetă. Simplificarea aceasta se numește stilizare.', s: { obiecte: [IMG('stil', STILIZARE, 312, 150, 560, 227), et('st', 'stilizare = simplificarea formei', 312, 310, 22)] } },
  { c: 'B', poza: 'arata', t: 'Așa s-au născut multe motive. Valurile apei au devenit linia ondulată, munții, linia frântă, iar soarele, o rozetă. Bradul a devenit o linie verticală, cu linii oblice pentru crengi.', s: { obiecte: [IMG('b1', BRAZI(1), 312, 150, 420, 130)] } },
  { c: 'B', poza: 'arata', t: 'Motivele nu stau oricum. Când același motiv se repetă la distanțe egale, avem ritm. Când două motive se repetă pe rând, romb, punct, romb, punct, avem alternanță. Motivele pot fi și simetrice. Marginea lucrării se numește chenar, iar mijlocul ei, câmp.', s: { obiecte: [IMG('chenar', CHENAR, 312, 170, 580, 93)] } },
  { c: 'B', q: { text: 'Cum se numește simplificarea unei forme din natură, ca să devină motiv?', var: ['stilizare', 'hașurare', 'colorare'], corect: 'stilizare', bine: 'Corect! Prin stilizare, floarea devine rozetă, iar valul devine linie ondulată.', rau: 'Hașurarea face umbre, colorarea pune culori. Simplificarea formei din natură este stilizarea.' } },
  { c: 'B', q: { text: 'Romb, punct, romb, punct... Cum se numește această ordine?', var: ['alternanță', 'stilizare', 'pată'], corect: 'alternanță', bine: 'Bravo! Două motive diferite, repetate pe rând, formează o alternanță.', rau: 'Când două motive diferite se repetă pe rând, vorbim de alternanță.' }, s: { obiecte: [IMG('chenar', CHENAR, 312, 170, 580, 93)] } },

  // Pe obiectele populare
  { cap: 6, c: 'B', poza: 'arata', t: 'Pe oul încondeiat, meșterița desenează cu ceară topită, folosind un bețișor numit chișiță. Apoi pune oul în vopsea: unde e ceară, culoarea nu se prinde. Un brâu împarte oul în două, alte linii îl împart în câmpuri, iar fiecare câmp primește motive.', s: { obiecte: [IMG('ou', OU, 230, 175, 230, 288), et('b1', 'brâul', 470, 120), et('b2', 'câmpuri cu motive', 470, 200)] } },
  { c: 'B', poza: 'arata', t: 'Pe farfurii, motivele se așază în cercuri, de la margine spre mijloc. La Horezu, în județul Vâlcea, olarii pictează des cocoși, spirale și flori. La Marginea, în județul Suceava, se face ceramică neagră: vasul e lustruit cu o piatră netedă, iar liniile strălucesc pe fondul negru.', s: { obiecte: [IMG('farf', FARFURIE, 190, 170, 240, 240), IMG('neagra', NEAGRA, 450, 170, 240, 240)] } },
  { c: 'B', poza: 'arata', t: 'Pe ie și pe ștergar, motivele sunt cusute în rânduri, în chenare, și se repetă cu ritm. Culorile folosite des sunt roșul și negrul, pe pânza albă. Pe lemn, meșterii crestează cu cuțitul linii frânte, rozete și funia răsucită: pe linguri, pe porți și pe stâlpii caselor.', s: { obiecte: rand([['st', '🧵', 'ștergar: roșu și negru'], ['l', '🥄', 'linguri'], ['p', '🚪', 'porți și stâlpi']], 150, { m: 90, cls: 'ingust' }) } },
  { c: 'B', q: { text: 'Cu ce desenează meșterița pe oul încondeiat?', var: ['cu ceară topită, cu chișița', 'cu un pix', 'cu lipici'], corect: 'cu ceară topită, cu chișița', bine: 'Corect! Ceara oprește vopseaua, iar desenul rămâne deschis la culoare.', rau: 'Ouăle încondeiate se desenează cu ceară topită, folosind un bețișor numit chișiță.' }, s: { obiecte: [IMG('ou', OU, 312, 175, 230, 288)] } },
  { c: 'B', q: { text: 'Cum sunt liniile de pe ceramica neagră de Marginea?', var: ['lucioase, pe fond negru', 'roșii, pictate gros', 'din hârtie lipită'], corect: 'lucioase, pe fond negru', bine: 'Bravo! Liniile sunt lustruite cu o piatră netedă și strălucesc.', rau: 'Ceramica de Marginea e neagră, iar liniile ei sunt lustruite cu o piatră: lucioase, pe fond negru.' }, s: { obiecte: [IMG('neagra', NEAGRA, 312, 170, 240, 240)] } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Citim împreună chenarul unui ștergar. Ce motive vezi și cum sunt așezate?', s: { obiecte: [IMG('chenar', CHENAR, 312, 170, 580, 93)] } },
  { c: 'C', poza: 'gandeste', t: 'Văd romburi roșii, din linii frânte, cu un punct în mijloc. Între ele sunt puncte negre, la distanțe egale. Totul stă între două linii drepte.' },
  { c: 'B', q: { text: 'Continuă șirul: romb, punct, romb, punct, romb, ...', var: ['punct', 'romb', 'spirală'], corect: 'punct', bine: 'Bravo! După romb vine punctul, ca să păstrăm alternanța.', rau: 'În alternanța romb, punct, după fiecare romb urmează un punct.' } },
  { c: 'B', poza: 'arata', t: 'Acum un chenar cu brazi stilizați: trunchiul e o linie verticală, crengile, linii oblice, tot mai lungi spre bază. Repetăm bradul la distanțe egale și avem ritm.', s: { obiecte: [IMG('b1', BRAZI(1), 312, 100, 420, 130), IMG('b4', BRAZI(4), 312, 260, 420, 130)] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: motive de mărimi diferite, la distanțe diferite, și linii trase strâmb, cu mâna liberă. Ritmul dispare. Folosim rigla și marcăm întâi puncte la distanțe egale.', s: { obiecte: [IMG('gr', CHENAR_GRESIT, 312, 110, 560, 90), IMG('bn', CHENAR, 312, 250, 560, 90), et('x1', '✗ fără ritm', 90, 175, 18, '#fecaca'), et('x2', '✓ cu ritm', 90, 315, 18, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: confundăm linia frântă, cu colțuri, cu linia ondulată, rotunjită. A treia: credem că mai multe culori înseamnă mai frumos. Meșterii folosesc de obicei puține culori și lasă loc liber între motive, ca ele să se vadă clar.', s: { obiecte: [] } },
  { c: 'B', q: { text: 'Chenarul tău a ieșit strâmb, cu motive inegale. Ce faci data viitoare?', var: ['folosesc rigla și marchez distanțe egale', 'apăs mai tare creionul', 'adaug mai multe culori'], corect: 'folosesc rigla și marchez distanțe egale', bine: 'Bravo! Rigla și semnele la distanțe egale păstrează ritmul.', rau: 'Culorile și apăsarea nu îndreaptă chenarul. Folosim rigla și marcăm distanțe egale.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Proiectul nostru: un ou încondeiat din hârtie. Ai nevoie de carton alb, un șablon în formă de ou, creion, riglă, guașă sau carioci și un bețișor cu vată pentru puncte.', s: { obiecte: rand([['c', '📄', 'carton alb'], ['r', '📏', 'riglă'], ['g', '🎨', 'guașă'], ['b', '🔴', 'bețișor']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Conturăm oul după șablon și îl decupăm. Colorăm fondul și lăsăm să se usuce. Trasăm brâul cu o culoare deschisă, apoi liniile câmpurilor. În fiecare câmp punem motive din puncte și linii, cu ritm.', s: { obiecte: [IMG('ou', OU, 150, 175, 220, 275)], creta: ['1. conturăm și decupăm', '2. fondul, la uscat', '3. brâul și câmpurile', '4. motive cu ritm'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Siguranța: decupăm cu foarfeca cu vârful rotunjit, cu degetele departe de lame. Folosim guașă netoxică. La sfârșit spălăm pensulele și ne spălăm pe mâini.', s: { creta: [], obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['g', '🎨', 'guașă netoxică'], ['m', '🧼', 'mâini curate']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am făcut fondul roșu și brâul galben. Sus am pus brăduți stilizați, iar jos, rozete din puncte!', s: { obiecte: [IMG('ou', OU, 312, 175, 230, 288)] } },
  { c: 'B', poza: 'arata', t: 'Ultima misiune: vânătoarea de puncte și linii în jurul școlii. Notează ce găsești: ulucile gardului, cu ritmul lor, pavajul, florile ca niște rozete, crengile oblice ale copacilor.', s: { obiecte: [{ k: 'g', img: GARD, x: 156, y: 150, m: 110, h: 92, l: 'gardul: ritm' }, { k: 'fl', e: '🌼', l: 'floarea: rozetă', x: 312, y: 150, m: 90 }, { k: 'c', e: '🌳', l: 'crengi oblice', x: 468, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Unde găsești lângă școală un ritm de linii verticale?', var: ['la gardul cu ulucile la fel', 'într-o baltă', 'pe un nor'], corect: 'la gardul cu ulucile la fel', bine: 'Bravo! Ulucile la fel, la distanțe egale, formează un ritm.', rau: 'Ritmul cere elemente la fel, repetate la distanțe egale, cum sunt ulucile unui gard.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre elementele decorative populare.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Motivul decorativ: desen repetat, ca podoabă, pe creațiile populare.', 'Motive geometrice, vegetale, animaliere, ale cerului.', 'Punctul: mic, mare, rar, des, aliniat, în rozetă.', 'Linia: dreaptă, frântă, ondulată, spirală, funia răsucită.', 'Stilizarea: forma din natură, simplificată.', 'Ordinea: ritm, alternanță, simetrie; chenar și câmp.', 'Oul încondeiat, ceramica de Horezu și de Marginea, ia, lemnul crestat.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['motiv decorativ: desen repetat, ca podoabă', 'creație populară: obiect făcut de meșterii satului', 'rozetă: puncte în cerc, ca o floare', 'stilizare: simplificarea unei forme din natură', 'chenar: marginea împodobită a unei lucrări', 'chișiță: bețișorul cu care se pune ceara pe ou'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Creațiile populare sunt obiectele făcute de meșterii de la sat pentru casă și port: ii, ștergare, scoarțe, ouă încondeiate, ceramică, lemn crestat.',
    'Motivul decorativ este un desen care se repetă ca să împodobească un obiect. Motivele pot fi geometrice, vegetale, animaliere sau ale cerului (soarele, stelele).',
    'Ipostazele punctului: mic, mare, rar, des, aliniat (linie punctată), așezat în cerc (rozetă).',
    'Ipostazele liniei: dreaptă, frântă (zigzag), ondulată (val), spirală, funia răsucită; groasă sau subțire, continuă sau întreruptă.',
    'Stilizarea este simplificarea unei forme din natură: floarea devine rozetă, valul devine linie ondulată.',
    'Motivele se așază cu ritm (același motiv la distanțe egale), alternanță (două motive pe rând) sau simetrie; marginea este chenarul, mijlocul este câmpul.',
    'Oul încondeiat se desenează cu ceară, cu chișița; ceramica neagră se face la Marginea (Suceava), iar ceramica pictată cu cocoși, la Horezu (Vâlcea).',
  ],
  cuvinte: [
    { cuvant: 'motiv decorativ', sens: 'desen care se repetă ca să împodobească un obiect' },
    { cuvant: 'creație populară', sens: 'obiect făcut de meșterii satului, pentru casă și port' },
    { cuvant: 'rozetă', sens: 'puncte sau petale așezate în cerc, ca o floare sau un soare' },
    { cuvant: 'stilizare', sens: 'simplificarea unei forme din natură' },
    { cuvant: 'chenar', sens: 'marginea împodobită a unei lucrări' },
    { cuvant: 'chișiță', sens: 'bețișorul cu care se desenează cu ceară pe ou' },
  ],
  intrebari: [
    { q: 'Ce este un motiv decorativ?', r: 'Un desen care se repetă ca să împodobească un obiect.' },
    { q: 'Prin ce se deosebește linia frântă de linia ondulată?', r: 'Linia frântă are colțuri ascuțite (zigzag), iar linia ondulată e rotunjită, ca valul.' },
    { q: 'Ce înseamnă alternanța?', r: 'Două motive diferite care se repetă pe rând (de exemplu: romb, punct, romb, punct).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Linia frântă are colțuri, cea ondulată e rotunjită. Ritmul: același motiv la distanțe egale. Alternanța: două motive pe rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cel mai mic semn din desen este...', null, 'punctul', ['linia', 'pata']),
    e('Linia în zigzag, cu colțuri ascuțite, este...', null, 'linia frântă', ['linia ondulată', 'spirala']),
    e('Puncte așezate în cerc, în jurul unui punct, formează...', null, 'o rozetă', ['un chenar', 'o linie dreaptă'], 'Rozeta seamănă cu o floare sau cu un soare.'),
    e('🥚 Linia care înconjoară oul încondeiat pe la mijloc este...', 'Cum se numește linia care înconjoară oul încondeiat pe la mijloc?', 'brâul', ['spirala', 'chenarul'], 'Brâul împarte oul în două jumătăți.'),
    // mediu
    e('Cocoșul și calul, pe un vas, sunt motive...', null, 'animaliere', ['vegetale', 'geometrice']),
    e('Simplificarea unei forme din natură se numește...', null, 'stilizare', ['hașurare', 'colorare'], 'Floarea devine rozetă prin stilizare.'),
    e('Romb, punct, romb, punct: aceasta este...', null, 'alternanță', ['simetrie', 'o pată']),
    e('Ceramica neagră, cu linii lucioase, se face la...', null, 'Marginea', ['Constanța', 'Brăila'], 'Marginea este în județul Suceava.'),
    e('Marginea împodobită a unui ștergar se numește...', null, 'chenar', ['câmp', 'brâu']),
    // de gândire
    e('🌲 Bradul stilizat are trunchiul o linie verticală, iar crengile...', 'Bradul stilizat are trunchiul o linie verticală. Cum sunt crengile?', 'linii oblice', ['cercuri', 'puncte rare'], 'Crengile coboară pieziș, ca liniile oblice.'),
    e('De ce nu se prinde vopseaua pe desenul de pe oul încondeiat?', null, 'pentru că desenul e făcut cu ceară', ['pentru că oul e rece', 'pentru că vopseaua e prea groasă'], 'Ceara oprește vopseaua.'),
    e('Motivele din chenarul tău au mărimi diferite. Ce faci?', null, 'le fac la fel, la distanțe egale', ['adaug mai multe culori', 'le las așa'], 'Fără mărimi și distanțe egale, ritmul dispare.'),
    e('De ce lasă meșterii loc liber între motive?', null, 'ca motivele să se vadă clar', ['ca să termine mai repede', 'din greșeală'], 'Fondul liber scoate motivele în evidență.'),
  ];
}
