// Arte vizuale și abilități practice, clasa a IV-a: elemente decorative în creațiile populare – motivul decorativ;
// ipostazele punctului (mic sau mare, rar sau des, singur, aliniat, grupat în rozetă) și ale liniei (dreaptă, frântă,
// ondulată, spirală, funia răsucită; groasă, subțire, continuă, întreruptă), în creații populare și în natură;
// stilizarea; punctul și linia pe oul încondeiat (brâul, câmpurile), pe ceramică (cercuri, linia ondulată, ceramica
// neagră de Marginea) și pe ștergar (rânduri de motive, roșu și negru); atelierul: chenarul de ștergar pe o bandă de
// hârtie, cu riglă, carioci sau guașă și bețișor pentru puncte. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-motive-populare', titlu: 'Elemente decorative în creațiile populare', icon: '🧵', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-motive-populare'] };
export const CAPITOLE = ['Pornim', 'Punctul', 'Linia', 'Pe obiecte populare', 'Atelierul', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi descoperim cum au împodobit meșterii populari ii, ștergare, ouă și farfurii, folosind cele mai simple semne: punctul și linia.', s: { obiecte: rand([['ie', '👚', 'ie'], ['ou', '🥚', 'ou încondeiat'], ['vas', '🏺', 'ceramică'], ['lemn', '🥄', 'lemn crestat']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe ia bunicii sunt cusute multe semne mici. Au și ele un nume?' },
  { c: 'B', poza: 'arata', t: 'Da! Un desen care se repetă ca să împodobească un obiect se numește motiv decorativ. Motivele populare sunt alcătuite, de cele mai multe ori, din puncte și linii, așezate cu multă răbdare.', s: { obiecte: [], creta: ['motiv decorativ = desen repetat, ca podoabă'], cretaY: 150 } },
  { c: 'B', q: { text: 'Cum se numește un desen care se repetă ca să împodobească un obiect?', var: ['motiv decorativ', 'portret', 'peisaj'], corect: 'motiv decorativ', bine: 'Corect! Motivul decorativ împodobește obiectul și se repetă cu ritm.', rau: 'Portretul arată un chip, peisajul arată natura. Desenul repetat ca podoabă este motivul decorativ.' } },

  // Punctul
  { cap: 1, c: 'B', poza: 'arata', t: 'Punctul este cel mai mic semn. Dar privește câte feluri de a fi are! Poate fi mic sau mare, singur sau în grup, rar sau des.', s: { creta: [], obiecte: [IMG('puncte', PUNCTE, 312, 170, 390, 260)] } },
  { c: 'B', poza: 'arata', t: 'Puncte așezate unul după altul formează o linie punctată. Puncte așezate în cerc, în jurul unui punct, formează o floare sau un soare, adică o rozetă. Iar punctele foarte dese fac o pată mai închisă.', s: { obiecte: [IMG('puncte', PUNCTE, 230, 170, 390, 260), et('p1', 'aliniate', 530, 80, 18), et('p2', 'în cerc', 530, 160, 18), et('p3', 'rare sau dese', 530, 240, 18)] } },
  { c: 'C', poza: 'bucuros', t: 'Și în natură sunt puncte! Pe spatele buburuzei, pe aripile fluturilor și pe cer, unde stelele par puncte luminoase.', s: { obiecte: rand([['b', '🐞', 'buburuza'], ['f', '🦋', 'fluturele'], ['s', '✨', 'stelele']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce obții dacă așezi puncte unul după altul, pe un rând?', var: ['o linie punctată', 'un pătrat plin', 'o pată mare'], corect: 'o linie punctată', bine: 'Bravo! Punctele aliniate formează o linie punctată.', rau: 'Punctele așezate unul după altul, pe un rând, formează o linie punctată.' }, s: { obiecte: [IMG('puncte', PUNCTE, 312, 170, 390, 260)] } },

  // Linia
  { cap: 2, c: 'B', poza: 'arata', t: 'În creațiile populare găsim multe feluri de linii. Linia dreaptă. Linia frântă, în zigzag, ca dinții unui fierăstrău. Linia ondulată, ca valul apei. Spirala, ca o cochilie de melc. Și funia răsucită, ca o frânghie împletită.', s: { obiecte: LINII_ET } },
  { c: 'B', poza: 'arata', t: 'Multe dintre aceste semne vin din natură, simplificate de meșteri. Valurile apei au devenit linia ondulată, munții, linia frântă, iar soarele, o rozetă. Simplificarea unei forme din natură se numește stilizare.', s: { obiecte: [...rand([['apa', '🌊', '→ linie ondulată'], ['munte', '⛰️', '→ linie frântă'], ['melc', '🐌', '→ spirală'], ['soare', '☀️', '→ rozetă']], 130, { m: 80 }), et('st', 'stilizare = simplificarea formei', 312, 280, 22)] } },
  { c: 'B', q: { text: 'Linia ondulată amintește de...', var: ['valurile apei', 'un fulger', 'o scară'], corect: 'valurile apei', bine: 'Corect! Linia ondulată urcă și coboară lin, ca valurile.', rau: 'Fulgerul seamănă cu o linie frântă. Linia ondulată urcă și coboară lin, ca valurile apei.' }, s: { obiecte: LINII_ET } },
  { c: 'B', poza: 'arata', t: 'O linie poate fi groasă sau subțire, continuă sau întreruptă. Și în natură găsim linii peste tot: dungile zebrei, nervurile frunzei, inelele din trunchiul tăiat, pânza de păianjen.', s: { obiecte: rand([['z', '🦓', 'dungi'], ['fr', '🍃', 'nervuri'], ['tr', '🪵', 'inele'], ['p', '🕸️', 'pânză']], 150, { m: 80 }) } },

  // Pe obiecte populare
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe oul încondeiat, o linie groasă, numită brâu, împarte oul în două jumătăți. Alte linii împart suprafața în câmpuri. Fiecare câmp primește motive: linii frânte, linii ondulate, rozete din puncte.', s: { obiecte: [IMG('ou', OU, 230, 175, 230, 288), et('b1', 'brâul', 470, 120), et('b2', 'câmpuri cu motive', 470, 200)] } },
  { c: 'B', poza: 'arata', t: 'Pe farfuriile de ceramică, motivele se așază în cercuri, de la margine spre mijloc: o linie frântă, un cerc de puncte, iar în centru, o rozetă. La Marginea, în județul Suceava, se face ceramică neagră, decorată cu linii lucioase.', s: { obiecte: [IMG('farf', FARFURIE, 190, 170, 240, 240), IMG('neagra', NEAGRA, 450, 170, 240, 240)] } },
  { c: 'B', poza: 'arata', t: 'Pe ștergare și pe ii, motivele sunt așezate în rânduri, într-un chenar, și se repetă cu ritm. Culorile folosite des sunt roșul și negrul, pe pânza albă.', s: { obiecte: [IMG('chenar', CHENAR(), 312, 170, 580, 93)] } },
  { c: 'B', q: { text: 'Cum se numește linia care împarte oul încondeiat în două jumătăți?', var: ['brâul', 'spirala', 'rozeta'], corect: 'brâul', bine: 'Bravo! Brâul înconjoară oul pe la mijloc.', rau: 'Linia groasă care înconjoară oul pe la mijloc se numește brâu.' }, s: { obiecte: [IMG('ou', OU, 312, 175, 230, 288)] } },

  // Atelierul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un chenar de ștergar. Ai nevoie de o bandă lungă de hârtie albă, creion, riglă, carioci sau guașă roșie și neagră, și un bețișor cu vată pentru puncte.', s: { obiecte: rand([['h', '📄', 'bandă de hârtie'], ['r', '📏', 'riglă'], ['c', '🖍️', 'roșu și negru'], ['b', '🔴', 'puncte cu bețișorul']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Trasează cu rigla două linii paralele, pe lungimea benzii. Între ele, marchează puncte la distanțe egale. Pe fiecare semn desenează același romb, din linii frânte. Între romburi pui câte un punct. Așa apare ritmul.', s: { obiecte: [IMG('chenar', CHENAR(4), 312, 250, 580, 93)], creta: ['1. două linii paralele, cu rigla', '2. semne la distanțe egale', '3. același romb pe fiecare semn', '4. un punct între romburi'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Pentru puncte rotunde și egale, înmoaie bețișorul în guașă și apasă-l ușor pe hârtie. Lucrează cu guașă netoxică și spală-te pe mâini la final. Dacă vrei să lipești chenarul pe o felicitare, tai cu foarfeca cu vârful rotunjit și pui puțin lipici.', s: { creta: [], obiecte: [IMG('chenar', CHENAR(), 312, 170, 580, 93)] } },
  { c: 'B', q: { text: 'Ce face un chenar decorativ frumos?', var: ['același motiv, repetat cu ritm', 'motive diferite, puse la întâmplare', 'un singur punct mare'], corect: 'același motiv, repetat cu ritm', bine: 'Corect! Motivul repetat la distanțe egale creează ritmul chenarului.', rau: 'Un chenar are ordine: același motiv se repetă la distanțe egale. Acesta este ritmul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit despre punct și linie în creațiile populare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Punctul și linia în arta populară', randuri: ['Motivul decorativ: desen repetat, ca podoabă', 'Punctul: mic, mare, rar, des, aliniat, în rozetă', 'Linia: dreaptă, frântă, ondulată, spirală, funie', 'Stilizarea: forma din natură, simplificată', 'Ritmul: același motiv, la distanțe egale'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Motivul decorativ se repetă ca podoabă. Punctele aliniate fac o linie punctată, cele în cerc fac o rozetă. Linia ondulată e ca valul, linia frântă e în zigzag.' });
  return [
    e('Linia în zigzag, ca dinții fierăstrăului, se numește...', null, 'linie frântă', ['linie ondulată', 'spirală']),
    e('🌊 Linia care urcă și coboară lin, ca valul, este...', 'Cum se numește linia care urcă și coboară lin, ca valul?', 'linia ondulată', ['linia frântă', 'linia dreaptă']),
    e('Puncte așezate în cerc, în jurul unui punct, formează...', null, 'o rozetă', ['un pătrat', 'o linie dreaptă']),
    e('🐌 Spirala amintește de...', 'Ce amintește spirala?', 'cochilia melcului', ['dungile zebrei', 'un fulger']),
    e('Simplificarea unei forme din natură se numește...', null, 'stilizare', ['hașurare', 'colorare']),
    e('🥚 Linia care înconjoară oul încondeiat pe la mijloc este...', 'Cum se numește linia care înconjoară oul încondeiat pe la mijloc?', 'brâul', ['spirala', 'conturul']),
  ];
}
