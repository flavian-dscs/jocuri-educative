// Arte vizuale și abilități practice, clasa a IV-a (varianta Completă): elemente decorative în creațiile populare –
// motivul decorativ și creația populară; ipostazele punctului (mic, mare, rar, des, aliniat, în rozetă) în cusături, pe
// ceramică, pe ouă și în natură; ipostazele liniei (dreaptă, frântă, ondulată, spirală, funia răsucită; groasă, subțire,
// continuă, întreruptă); stilizarea pas cu pas (floarea → rozeta); ordinea motivelor: ritm, alternanță, simetrie, chenar
// și câmp; punctul și linia pe ou (brâul, câmpurile), pe ceramică (Marginea, ceramica neagră lustruită), pe ștergar și
// ie (cruciulițele, roșu și negru), pe lemnul crestat; exersăm: citim un chenar, continuăm un șir, stilizăm bradul;
// capcane: motive înghesuite și inegale, liniile strâmbe, frântă sau ondulată, „cât mai multe culori”; aplicăm: oul
// încondeiat din hârtie și vânătoarea de puncte și linii în jurul școlii. Varianta De bază: cl4-arte-motive-populare.
// Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-motive-populare-complet', baza: 'cl4-arte-motive-populare', titlu: 'Elemente decorative în creațiile populare', icon: '🧵', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-motive-populare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const val = (y) => `<path d="M30 ${y} ${Array.from({ length: 6 }, (_, i) => `q20 -18 40 0`).join(' ')}" fill="none" stroke="${ROSU}" stroke-width="4"/>`;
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
// farfuria: cercuri, linia ondulată pe margine, puncte și o rozetă în mijloc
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
const CHENAR = (pasi = 9) => svg(
  '<rect width="560" height="90" rx="8" fill="#fafaf9"/>' +
    `<line x1="10" y1="14" x2="550" y2="14" stroke="${INCHIS}" stroke-width="4"/><line x1="10" y1="76" x2="550" y2="76" stroke="${INCHIS}" stroke-width="4"/>` +
    Array.from({ length: pasi }, (_, i) => romb(40 + i * 60, 45) + (i < 8 ? pct(70 + i * 60, 45, 5, INCHIS) : '')).join(''),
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi suntem cercetători ai artei populare. Descoperim cum au împodobit meșterii ii, ștergare, ouă, farfurii și linguri de lemn, folosind cele mai simple semne: punctul și linia.', s: { obiecte: rand([['ie', '👚', 'ie'], ['ou', '🥚', 'ou încondeiat'], ['vas', '🏺', 'ceramică'], ['lemn', '🥄', 'lemn crestat']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe ia bunicii sunt cusute multe semne mici, în rânduri. Le-a ales la întâmplare?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Fiecare semn are locul lui. Un desen care se repetă ca să împodobească un obiect se numește motiv decorativ. Obiectele făcute de meșteri pentru casa și portul oamenilor de la sat se numesc creații populare.', s: { obiecte: [], creta: ['motiv decorativ = desen repetat, ca podoabă', 'creație populară = obiect făcut de meșteri', 'pentru casa și portul oamenilor'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cum se numește un desen care se repetă ca să împodobească un obiect?', var: ['motiv decorativ', 'portret', 'peisaj'], corect: 'motiv decorativ', bine: 'Corect! Motivul decorativ împodobește obiectul și se repetă cu ritm.', rau: 'Portretul arată un chip, peisajul arată natura. Desenul repetat ca podoabă este motivul decorativ.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Punctul este cel mai mic semn, dar are multe înfățișări. Poate fi mic sau mare, rar sau des. Aliniat, formează o linie punctată. Așezat în cerc, în jurul altui punct, formează o rozetă, ca o floare sau un soare.', s: { creta: [], obiecte: [IMG('puncte', PUNCTE, 230, 170, 390, 260), et('p1', 'aliniate', 530, 80, 18), et('p2', 'în cerc: rozetă', 530, 160, 18), et('p3', 'rare sau dese', 530, 240, 18)] } },
  { c: 'B', poza: 'arata', t: 'Meșterii pun puncte peste tot. Pe ie, fiecare cruciuliță cusută este ca un punct, iar din multe cruciulițe se nasc motive întregi. Pe ceramică, olarul pune puncte de culoare, iar pe ouă, meșterița le face cu chișița.', s: { obiecte: rand([['ie', '🧵', 'cruciulițe pe ie'], ['cer', '🏺', 'puncte pe ceramică'], ['ou', '🥚', 'puncte pe ou']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și natura are puncte: pe buburuză, în mijlocul florii-soarelui, unde stau semințele, și pe cer, unde stelele par puncte luminoase!', s: { obiecte: rand([['b', '🐞', 'buburuza'], ['f', '🌻', 'semințele'], ['s', '✨', 'stelele']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce formează punctele așezate în cerc, în jurul unui punct?', var: ['o rozetă', 'o linie dreaptă', 'un pătrat plin'], corect: 'o rozetă', bine: 'Bravo! Rozeta seamănă cu o floare sau cu un soare.', rau: 'Punctele așezate în cerc, în jurul unui punct din mijloc, formează o rozetă.' }, s: { obiecte: [IMG('puncte', PUNCTE, 312, 170, 390, 260)] } },
  { c: 'B', poza: 'arata', t: 'Și liniile au multe înfățișări: linia dreaptă, linia frântă, în zigzag, linia ondulată, ca valul, spirala, ca o cochilie de melc, și funia răsucită, ca o frânghie împletită.', s: { obiecte: LINII_ET } },
  { c: 'B', poza: 'arata', t: 'O linie poate fi groasă sau subțire, continuă sau întreruptă. În natură o găsim în dungile zebrei, în nervurile frunzei, în inelele trunchiului tăiat și în pânza de păianjen.', s: { obiecte: rand([['z', '🦓', 'dungi'], ['fr', '🍃', 'nervuri'], ['tr', '🪵', 'inele'], ['p', '🕸️', 'pânză']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Cum ajunge o floare pe ie? Meșterul o simplifică. Întâi o vedem cu tulpină, frunze și petale. Apoi păstrăm doar petalele, așezate în cerc. La sfârșit rămân doar câteva puncte în jurul unui punct: o rozetă. Simplificarea aceasta se numește stilizare.', s: { obiecte: [IMG('stil', STILIZARE, 312, 150, 560, 227), et('st', 'stilizare = simplificarea formei', 312, 310, 22)] } },
  { c: 'B', q: { text: 'Cum se numește simplificarea unei forme din natură, ca să devină motiv?', var: ['stilizare', 'hașurare', 'colorare'], corect: 'stilizare', bine: 'Corect! Prin stilizare, floarea devine rozetă, iar valul devine linie ondulată.', rau: 'Hașurarea face umbre, colorarea pune culori. Simplificarea formei din natură este stilizarea.' } },
  { c: 'B', poza: 'arata', t: 'Motivele nu stau oricum. Când același motiv se repetă la distanțe egale, avem ritm. Când două motive se repetă pe rând, romb, punct, romb, punct, avem alternanță. Iar marginea lucrării se împodobește cu un chenar.', s: { obiecte: [IMG('chenar', CHENAR(), 312, 170, 580, 93)], creta: [] } },
  { c: 'B', q: { text: 'Romb, punct, romb, punct... Cum se numește această ordine?', var: ['alternanță', 'stilizare', 'pată'], corect: 'alternanță', bine: 'Bravo! Două motive diferite, repetate pe rând, formează o alternanță.', rau: 'Când două motive diferite se repetă pe rând, vorbim de alternanță.' } },
  { c: 'B', poza: 'arata', t: 'Pe oul încondeiat, o linie groasă, numită brâu, împarte oul în două jumătăți. Alte linii împart suprafața în câmpuri, iar fiecare câmp primește motive: linii frânte, linii ondulate, rozete.', s: { obiecte: [IMG('ou', OU, 230, 175, 230, 288), et('b1', 'brâul', 470, 120), et('b2', 'câmpuri cu motive', 470, 200)] } },
  { c: 'B', poza: 'arata', t: 'Pe farfurii, motivele se așază în cercuri, de la margine spre mijloc. La Marginea, în județul Suceava, olarii fac ceramică neagră. Înainte de ardere, ei lustruiesc vasul cu o piatră netedă și trasează pe el linii lucioase.', s: { obiecte: [IMG('farf', FARFURIE, 190, 170, 240, 240), IMG('neagra', NEAGRA, 450, 170, 240, 240)] } },
  { c: 'B', poza: 'arata', t: 'Pe lemn, meșterii crestează cu cuțitul linii frânte, rozete și funii răsucite: pe linguri, pe furcile de tors, pe porți și pe stâlpii caselor. De obicei nu adaugă culoare, ci scobesc lemnul, iar umbra din tăieturi face desenul să se vadă.', s: { obiecte: rand([['l', '🥄', 'linguri'], ['p', '🚪', 'porți'], ['s', '🪵', 'stâlpi']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum sunt liniile de pe ceramica neagră de Marginea?', var: ['lucioase, pe fond negru', 'roșii, pictate gros', 'din hârtie lipită'], corect: 'lucioase, pe fond negru', bine: 'Corect! Liniile sunt lustruite cu o piatră netedă și strălucesc pe fondul negru.', rau: 'Ceramica de Marginea este neagră, iar liniile ei sunt lustruite cu o piatră: lucioase, pe fond negru.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim împreună chenarul unui ștergar. Ce motive vezi și cum sunt așezate?', s: { obiecte: [IMG('chenar', CHENAR(), 312, 170, 580, 93)] } },
  { c: 'C', poza: 'gandeste', t: 'Văd romburi roșii, făcute din linii frânte, cu un punct în mijloc. Între ele sunt puncte negre. Totul stă între două linii drepte.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Romburile și punctele alternează, iar distanțele sunt egale, deci chenarul are ritm. Roșul și negrul, pe pânza albă, sunt culori folosite des în cusăturile românești.' },
  { c: 'B', q: { text: 'Continuă șirul: romb, punct, romb, punct, romb, ...', var: ['punct', 'romb', 'spirală'], corect: 'punct', bine: 'Bravo! După romb vine punctul, ca să păstrăm alternanța.', rau: 'În alternanța romb, punct, după fiecare romb urmează un punct.' } },
  { c: 'B', poza: 'arata', t: 'Acum stilizăm împreună un brad. Trunchiul devine o linie verticală. Crengile devin linii oblice, tot mai lungi spre bază. Apoi repetăm bradul la distanțe egale, și avem un chenar cu ritm.', s: { obiecte: [IMG('b1', BRAZI(1), 312, 100, 420, 130), IMG('b4', BRAZI(4), 312, 260, 420, 130)] } },
  { c: 'B', q: { text: 'Din ce linii e făcut bradul stilizat?', var: ['o linie verticală și linii oblice', 'cercuri și spirale', 'numai puncte rare'], corect: 'o linie verticală și linii oblice', bine: 'Corect! Trunchiul e vertical, iar crengile sunt oblice.', rau: 'Bradul stilizat are trunchiul o linie verticală și crengile linii oblice.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: motivele de mărimi diferite, la distanțe diferite. Ritmul dispare, iar chenarul pare făcut în grabă. Marcăm întâi, cu rigla, puncte la distanțe egale și desenăm același motiv, de aceeași mărime.', s: { obiecte: [IMG('gr', CHENAR_GRESIT, 312, 110, 560, 90), IMG('bn', CHENAR(), 312, 250, 560, 90), et('x1', '✗ fără ritm', 90, 175, 18, '#fecaca'), et('x2', '✓ cu ritm', 90, 315, 18, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: liniile chenarului, trase cu mâna liberă, ies strâmbe și se apropie una de alta. Pentru linii drepte și paralele folosim rigla.' },
  { c: 'B', q: { text: 'Chenarul tău a ieșit strâmb. Ce faci data viitoare?', var: ['trasez liniile cu rigla', 'apăs mai tare creionul', 'desenez mai repede'], corect: 'trasez liniile cu rigla', bine: 'Bravo! Rigla ne ajută să trasăm linii drepte și paralele.', rau: 'Apăsarea și viteza nu îndreaptă linia. Rigla ne ajută să trasăm linii drepte și paralele.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: amestecăm linia frântă cu linia ondulată. Linia frântă are colțuri ascuțite, ca dinții fierăstrăului. Linia ondulată este rotunjită, fără colțuri, ca valul.', s: { obiecte: LINII_ET } },
  { c: 'B', q: { text: 'O linie cu colțuri ascuțite, în zigzag, este...', var: ['linie frântă', 'linie ondulată', 'spirală'], corect: 'linie frântă', bine: 'Corect! Colțurile ascuțite arată linia frântă.', rau: 'Linia ondulată e rotunjită. Linia cu colțuri ascuțite, în zigzag, este linia frântă.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: credem că mai multe culori înseamnă mai frumos. Meșterii populari folosesc de obicei puține culori și lasă loc liber între motive. Fondul liber face motivele să se vadă clar.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Proiectul nostru: un ou încondeiat din hârtie. Ai nevoie de carton alb, un șablon în formă de ou, creion, riglă, guașă sau carioci și un bețișor cu vată pentru puncte.', s: { obiecte: rand([['c', '📄', 'carton alb'], ['r', '📏', 'riglă'], ['g', '🎨', 'guașă'], ['b', '🔴', 'puncte cu bețișorul']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Conturăm oul după șablon și îl decupăm. Colorăm fondul și lăsăm să se usuce. Trasăm brâul cu o culoare deschisă, apoi linia care împarte oul în câmpuri. În fiecare câmp punem motive din puncte și linii, cu ritm.', s: { obiecte: [IMG('ou', OU, 150, 175, 220, 275)], creta: ['1. conturăm după șablon și decupăm', '2. colorăm fondul, lăsăm la uscat', '3. brâul și liniile câmpurilor', '4. motive din puncte și linii'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Siguranța: decupăm cu foarfeca cu vârful rotunjit, cu degetele departe de lame. Folosim guașă netoxică și puțin lipici, dacă lipim oul pe o felicitare. La sfârșit spălăm pensulele și ne spălăm pe mâini.', s: { creta: [], obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['g', '🎨', 'guașă netoxică'], ['m', '🧼', 'mâini curate']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am făcut fondul roșu și brâul galben. În câmpurile de sus am pus brăduți stilizați, iar jos, rozete din puncte!', s: { obiecte: [IMG('ou', OU, 312, 175, 230, 288)] } },
  { c: 'B', poza: 'arata', t: 'Ultima misiune: vânătoarea de puncte și linii în jurul școlii. Notează în caiet ce găsești: ulucile gardului, la fel și la distanțe egale, pavajul cu ritmul lui, florile ca niște rozete, crengile oblice ale copacilor.', s: { obiecte: [{ k: 'g', img: GARD, x: 156, y: 150, m: 110, h: 92, l: 'gardul: ritm' }, { k: 'fl', e: '🌼', l: 'floarea: rozetă', x: 312, y: 150, m: 90 }, { k: 'c', e: '🌳', l: 'crengi oblice', x: 468, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Unde găsești lângă școală un ritm de linii verticale?', var: ['la gardul cu ulucile la fel', 'într-o baltă', 'pe un nor'], corect: 'la gardul cu ulucile la fel', bine: 'Bravo! Ulucile la fel, la distanțe egale, formează un ritm.', rau: 'Ritmul cere elemente la fel, repetate la distanțe egale, cum sunt ulucile unui gard.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit despre punct și linie în creațiile populare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Punctul și linia în arta populară', randuri: ['Motivul decorativ: desen repetat, ca podoabă', 'Punctul: mic, mare, rar, des, aliniat, rozetă', 'Linia: dreaptă, frântă, ondulată, spirală, funie', 'Stilizarea: forma din natură, simplificată', 'Ordinea: ritm, alternanță, chenar; puține culori'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Linia frântă are colțuri, cea ondulată e rotunjită. Ritmul: același motiv la distanțe egale. Alternanța: două motive pe rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Linia în zigzag, cu colțuri ascuțite, este...', null, 'linia frântă', ['linia ondulată', 'spirala']),
    b('Puncte așezate în cerc, în jurul unui punct, formează...', null, 'o rozetă', ['un chenar', 'o linie dreaptă'], 'Rozeta seamănă cu o floare sau cu un soare.'),
    b('🥚 Linia care înconjoară oul încondeiat pe la mijloc este...', 'Cum se numește linia care înconjoară oul încondeiat pe la mijloc?', 'brâul', ['spirala', 'chenarul'], 'Brâul împarte oul în două jumătăți.'),
    // mediu
    e('Simplificarea unei forme din natură se numește...', null, 'stilizare', ['hașurare', 'colorare'], 'Floarea devine rozetă prin stilizare.'),
    e('Romb, punct, romb, punct: aceasta este...', null, 'alternanță', ['simetrie', 'o pată']),
    e('Ceramica neagră, cu linii lucioase, se face la...', null, 'Marginea', ['Constanța', 'Brăila'], 'Marginea este în județul Suceava.'),
    // de gândire
    e('🌲 Bradul stilizat are trunchiul o linie verticală, iar crengile...', 'Bradul stilizat are trunchiul o linie verticală. Cum sunt crengile?', 'linii oblice', ['cercuri', 'puncte rare'], 'Crengile coboară pieziș, ca liniile oblice.'),
    e('Motivele din chenarul tău au mărimi diferite. Ce faci?', null, 'le fac la fel, la distanțe egale', ['adaug mai multe culori', 'le las așa'], 'Fără mărimi și distanțe egale, ritmul dispare.'),
    e('De ce lasă meșterii loc liber între motive?', null, 'ca motivele să se vadă clar', ['ca să termine mai repede', 'din greșeală'], 'Fondul liber scoate motivele în evidență.'),
  ];
}
