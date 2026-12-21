// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): punctul, linia și valoarea în desen — toată lecția
// de la școală, spusă concis. Ce știm deja: punctul, linia (punctul în mișcare), forma (linia închisă). Unelte și tehnici:
// creioanele (tari, cu H; moi, cu B), guma, rigla, ascuțitoarea; trasarea cu mâna liberă și cu rigla; hașurarea (rară,
// deasă, încrucișată). Punctul și punctarea. Liniile naturii: verticale, orizontale, oblice, frânte, curbe, groase, subțiri,
// și ce sugerează fiecare. Valoarea: scara valorilor, patru feluri de a închide o zonă, contrastul. Forma și volumul:
// lumina, umbra proprie, umbra purtată (mărul). Exersăm și capcane (copacul iarna; apăsarea prea tare, desenul fără
// contrast, aceeași grosime, direcția greșită). Aplicăm: Seurat și Rembrandt (doar descriși), „Bufnița din linii și
// puncte”. Varianta De bază: cl4-arte-punct-linie-valoare. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-punct-linie-valoare-integral', baza: 'cl4-arte-punct-linie-valoare', titlu: 'Punctul, linia și valoarea în desen', icon: '✏️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-punct-linie-valoare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Unelte: trasare și hașurare', 'Punctul', 'Liniile naturii', 'Valoarea', 'Forma și volumul', 'Exersăm și capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const ROSU = '#dc2626';
const HARTIE = (w, h) => `<rect width="${w}" height="${h}" rx="10" fill="#fdf6e3"/>`;
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const IMG = (k, img, x, y, m, h) => ({ k, img, x, y, m, h });
// numere „la întâmplare”, dar mereu aceleași (ca desenul să nu se schimbe)
const aleator = (n, s = 7) => Array.from({ length: n }, () => ((s = (s * 9301 + 49297) % 233280) / 233280));

// un peisaj numai din linii; „lum” colorează în roșu un fel de linii
const peisaj = (lum) => {
  const c = (k) => (k === lum ? ROSU : INCHIS);
  return svg(
    HARTIE(300, 210) +
      `<line x1="10" y1="140" x2="290" y2="140" stroke="${c('oriz')}" stroke-width="3"/>` +
      [156, 168, 180].map((y, i) => `<line x1="${120 + i * 8}" y1="${y}" x2="${230 - i * 8}" y2="${y}" stroke="${c('oriz')}" stroke-width="2"/>`).join('') +
      `<polyline points="10,140 40,96 66,118 104,62 140,112 168,88 196,140" fill="none" stroke="${c('frant')}" stroke-width="3"/>` +
      `<path d="M150 140 Q210 96 290 124" fill="none" stroke="${c('curb')}" stroke-width="3"/><path d="M40 40 q10 -16 26 -8 q14 -14 28 0 q14 0 12 12 H40 q-8 0 0 -4" fill="none" stroke="${c('curb')}" stroke-width="2.5"/>` +
      [30, 44, 58].map((x, i) => `<line x1="${x}" y1="196" x2="${x}" y2="${150 - i * 6}" stroke="${c('vert')}" stroke-width="${6 - i * 2}"/>`).join('') +
      Array.from({ length: 9 }, (_, i) => `<line x1="${206 + (i % 3) * 28 + Math.floor(i / 3) * 6}" y1="${14 + Math.floor(i / 3) * 26}" x2="${194 + (i % 3) * 28 + Math.floor(i / 3) * 6}" y2="${34 + Math.floor(i / 3) * 26}" stroke="${c('obl')}" stroke-width="2"/>`).join('') +
      Array.from({ length: 14 }, (_, i) => `<line x1="${80 + i * 5}" y1="196" x2="${82 + i * 5 + (i % 3)}" y2="${184 - (i % 4) * 2}" stroke="${c('subtire')}" stroke-width="1"/>`).join(''),
    300, 210,
  );
};
const PEISAJ = (lum, x = 312, y = 175, m = 360) => IMG('peisaj', peisaj(lum), x, y, m, Math.round((m * 210) / 300));
// hașuri drepte într-un pătrat: „pas” = distanța dintre linii; „cruce” = și a doua direcție
const hasuri = (x, y, l, pas, cruce = false, gros = 1.6) => {
  let s = `<clipPath id="h${x}${y}"><rect x="${x}" y="${y}" width="${l}" height="${l}"/></clipPath><g clip-path="url(#h${x}${y})" stroke="${INCHIS}" stroke-width="${gros}">`;
  for (let d = -l; d < l; d += pas) s += `<line x1="${x + d}" y1="${y + l}" x2="${x + d + l}" y2="${y}"/>` + (cruce ? `<line x1="${x + d}" y1="${y}" x2="${x + d + l}" y2="${y + l}"/>` : '');
  return s + `</g><rect x="${x}" y="${y}" width="${l}" height="${l}" fill="none" stroke="${INCHIS}" stroke-width="2"/>`;
};
// scara valorilor: cinci pătrate, de la alb la foarte închis
const SCARA = svg(
  HARTIE(360, 100) + `<rect x="15" y="20" width="60" height="60" fill="none" stroke="${INCHIS}" stroke-width="2"/>` +
    hasuri(85, 20, 60, 10) + hasuri(155, 20, 60, 5) + hasuri(225, 20, 60, 5, true) + hasuri(295, 20, 60, 3, true, 2),
  370, 100,
);
// hașurile: rare, dese, încrucișate
const HASURI = svg(HARTIE(280, 100) + hasuri(20, 20, 60, 10) + hasuri(110, 20, 60, 4) + hasuri(200, 20, 60, 7, true), 280, 100);
// patru moduri de a închide o zonă: apăsare, hașuri dese, hașuri încrucișate, puncte dese
const puncte = (x, y, l, n, r = 1.6) => { const a = aleator(n * 2, x + y); return Array.from({ length: n }, (_, i) => `<circle cx="${(x + 2 + a[2 * i] * (l - 4)).toFixed(1)}" cy="${(y + 2 + a[2 * i + 1] * (l - 4)).toFixed(1)}" r="${r}" fill="${INCHIS}"/>`).join('') + `<rect x="${x}" y="${y}" width="${l}" height="${l}" fill="none" stroke="${INCHIS}" stroke-width="2"/>`; };
const MODURI = svg(
  HARTIE(370, 100) + `<rect x="15" y="20" width="70" height="70" fill="#6b7280" stroke="${INCHIS}" stroke-width="2"/>` +
    hasuri(105, 20, 70, 4) + hasuri(195, 20, 70, 7, true) + puncte(285, 20, 70, 320),
  370, 100,
);
// punctarea: de la puncte rare (deschis) la puncte dese (închis)
const PUNCTARE = svg(
  HARTIE(360, 120) + Array.from({ length: 6 }, (_, i) => { const a = aleator(2 * (12 + i * i * 22), 3 + i); return Array.from({ length: 12 + i * i * 22 }, (_, j) => `<circle cx="${(18 + i * 55 + a[2 * j] * 52).toFixed(1)}" cy="${(14 + a[2 * j + 1] * 92).toFixed(1)}" r="1.7" fill="${INCHIS}"/>`).join(''); }).join(''),
  360, 120,
);
// mărul: același contur, întâi plat, apoi cu valori (deschis spre lumina din stânga sus, închis în dreapta jos) și umbra purtată
const MAR_CONTUR = '<path d="M100 52 C70 30 22 46 24 100 C26 150 62 176 100 168 C138 176 174 150 176 100 C178 46 130 30 100 52 Z"/>';
const mar = (valori) => svg(
  HARTIE(200, 200) + (valori ? `<ellipse cx="128" cy="176" rx="62" ry="12" fill="#9ca3af"/>` : '') + `<clipPath id="m">${MAR_CONTUR}</clipPath>` +
    (valori ? `<rect x="20" y="30" width="160" height="150" fill="#fdf6e3" clip-path="url(#m)"/><g clip-path="url(#m)" stroke="${INCHIS}" stroke-width="1.6">${[205, 222, 236, 248, 259, 269, 278, 287, 295, 303, 311, 319, 327, 335].map((c) => `<line x1="${c - 200}" y1="200" x2="${c}" y2="0"/>`).join('')}${[-70, -54, -38, -24, -10, 4, 18, 32, 46, 60, 74, 88, 102].map((d) => `<line x1="${(280 + d) / 2}" y1="${(280 - d) / 2}" x2="${(420 + d) / 2}" y2="${(420 - d) / 2}"/>`).join('')}</g>` : '') +
    `<g fill="none" stroke="${INCHIS}" stroke-width="3">${MAR_CONTUR}<path d="M100 52 Q104 30 112 20"/></g><path d="M112 34 q22 -18 40 -6 q-20 16 -40 6" fill="none" stroke="${INCHIS}" stroke-width="2.5"/>`,
  200, 200,
);
// copacul iarna: trunchi vertical gros, crengi oblice tot mai subțiri; zăpada e hârtia albă, cerul are hașuri rare
const crengi = (x, y, unghi, lung, gros, n) => {
  if (n === 0) return '';
  const x2 = x + lung * Math.cos(unghi), y2 = y - lung * Math.sin(unghi);
  return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INCHIS}" stroke-width="${gros.toFixed(1)}" stroke-linecap="round"/>` +
    crengi(x2, y2, unghi + 0.5, lung * 0.74, gros * 0.62, n - 1) + crengi(x2, y2, unghi - 0.5, lung * 0.74, gros * 0.62, n - 1);
};
const COPAC = svg(
  HARTIE(300, 220) + Array.from({ length: 16 }, (_, i) => `<line x1="${i * 22 - 40}" y1="70" x2="${i * 22 + 20}" y2="10" stroke="#9ca3af" stroke-width="1.2"/>`).join('') +
    `<line x1="10" y1="180" x2="290" y2="180" stroke="${INCHIS}" stroke-width="2"/>` +
    `<polygon points="141,200 159,200 154,140 146,140" fill="${INCHIS}"/>` + crengi(150, 142, Math.PI / 2, 42, 8, 6),
  300, 220,
);
// bufnița: contur simplu, iar fiecare zonă are alt fel de puncte sau linii
const BUFNITA = (() => {
  const corp = '<path d="M100 30 L70 20 L66 56 C40 80 36 150 60 190 Q100 214 140 190 C164 150 160 80 134 56 L130 20 Z"/>';
  const burta = '<ellipse cx="100" cy="150" rx="34" ry="44"/>';
  const aripaS = '<path d="M60 96 C40 130 46 170 70 190 C76 150 76 120 60 96 Z"/>', aripaD = '<path d="M140 96 C160 130 154 170 130 190 C124 150 124 120 140 96 Z"/>';
  const a = aleator(120, 11);
  return svg(
    HARTIE(200, 220) + `<clipPath id="bu">${burta}</clipPath><clipPath id="as">${aripaS}${aripaD}</clipPath>` +
      `<g clip-path="url(#bu)">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(66 + a[2 * i] * 68).toFixed(1)}" cy="${(106 + a[2 * i + 1] * 88).toFixed(1)}" r="1.6" fill="${INCHIS}"/>`).join('')}</g>` +
      `<g clip-path="url(#as)" stroke="${INCHIS}" stroke-width="1.4">${Array.from({ length: 26 }, (_, i) => `<line x1="${i * 8}" y1="200" x2="${i * 8 + 60}" y2="90"/><line x1="${i * 8}" y1="90" x2="${i * 8 + 60}" y2="200"/>`).join('')}</g>` +
      `<g fill="none" stroke="${INCHIS}" stroke-width="3">${corp}${burta}${aripaS}${aripaD}<circle cx="80" cy="74" r="16"/><circle cx="120" cy="74" r="16"/><circle cx="80" cy="74" r="9"/><circle cx="120" cy="74" r="9"/></g>` +
      `<circle cx="80" cy="74" r="4" fill="${INCHIS}"/><circle cx="120" cy="74" r="4" fill="${INCHIS}"/><polygon points="94,90 106,90 100,104" fill="${INCHIS}"/>` +
      `<path d="M78 42 l6 6 l6 -6 l6 6 l4 -4 l4 4 l6 -6 l6 6 l6 -6" fill="none" stroke="${INCHIS}" stroke-width="2"/>` +
      `<path d="M80 200 v10 M90 200 v10 M110 200 v10 M120 200 v10" stroke="${INCHIS}" stroke-width="3"/>`,
    200, 220,
  );
})();
// un desen fără contrast: totul e gri mijlociu, nimic alb, nimic închis
const FARA_CONTRAST = svg(HARTIE(370, 100) + [15, 85, 155, 225, 295].map((x) => hasuri(x, 20, 60, 6)).join(''), 370, 100);
const UNELTE = rand([['h', '✏️', 'creion tare: H'], ['b', '✏️', 'creion moale: B'], ['g', '🧽', 'gumă'], ['r', '📏', 'riglă']], 150, { m: 72, cls: 'ingust' });
const MAR = [IMG('m1', mar(false), 180, 165, 220, 220), IMG('m2', mar(true), 444, 165, 220, 220), et('f1', 'contur: pare plat', 180, 300, 18), et('f2', 'valori: pare rotund', 444, 300, 18), { k: 'soare', e: '💡', x: 330, y: 50, m: 44 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm toată lecția despre desen: punctul, linia, valoarea și forma, dar și cum trasăm și cum hașurăm. Vei vedea câte poate spune un simplu creion.', s: { obiecte: rand([['cr', '✏️', 'creion'], ['g', '🧽', 'gumă'], ['r', '📏', 'riglă']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar fără culori, cum arăt că cerul e întunecat sau că un măr e rotund?' },
  { c: 'B', poza: 'bucuros', t: 'Cu ajutorul valorii! O descoperim pas cu pas. Întâi ne amintim ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Punctul este cel mai mic semn: urma lăsată de vârful creionului. Linia este urma unui punct care se mișcă. Când o linie se închide, ea înconjoară o suprafață și formează o formă: un cerc, un măr, o frunză.', s: { obiecte: [], creta: ['punctul = cel mai mic semn', 'linia = punctul în mișcare', 'linia închisă = o formă'], cretaY: 110 } },
  { c: 'B', q: { text: 'Ce obținem când o linie se închide?', var: ['o formă', 'un punct', 'o hașură'], corect: 'o formă', bine: 'Corect! Linia închisă înconjoară o suprafață: aceea este forma.', rau: 'Punctul e cel mai mic semn, iar hașura e un grup de linii. Linia care se închide formează o formă.' } },

  // Unelte: trasare și hașurare
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneltele desenatorului sunt creioanele, guma, rigla și ascuțitoarea. Creioanele notate cu litera H sunt tari: dau linii subțiri și deschise. Cele notate cu B sunt moi: dau linii închise, catifelate. Creionul HB este la mijloc.', s: { creta: [], obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Prima tehnică este trasarea: desenăm linii. Cu mâna liberă, liniile ies vii, potrivite pentru natură: crengi, nori, valuri. Cu rigla, liniile ies drepte și exacte, potrivite pentru clădiri și chenare.', s: { obiecte: rand([['mana', '✍️', 'mâna liberă: natura'], ['rigla', '📏', 'rigla: linii exacte']], 150, { m: 100, cls: 'ingust' }) } },
  { c: 'B', poza: 'arata', t: 'A doua tehnică este hașurarea. Hașura este un grup de linii paralele, apropiate, trase în aceeași direcție. Hașurile rare lasă zona deschisă. Hașurile dese o închid. Iar hașurile încrucișate o închid și mai tare.', s: { obiecte: [IMG('has', HASURI, 312, 150, 450, 161), et('h1', 'rare', 140, 280, 17), et('h2', 'dese', 312, 280, 17), et('h3', 'încrucișate', 484, 280, 17)] } },
  { c: 'B', q: { text: 'Ce creion desenează mai închis?', var: ['cel moale, cu litera B', 'cel tare, cu litera H', 'amândouă la fel'], corect: 'cel moale, cu litera B', bine: 'Bravo! Creionul moale lasă mai mult grafit pe hârtie.', rau: 'Creionul tare, cu H, dă linii subțiri și deschise. Cel moale, cu B, desenează mai închis.' }, s: { obiecte: cu(UNELTE, 'b', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este hașura?', var: ['un grup de linii paralele, apropiate', 'o singură linie groasă', 'o pată de culoare'], corect: 'un grup de linii paralele, apropiate', bine: 'Corect! Hașura e trasă în aceeași direcție, linie lângă linie.', rau: 'Hașura nu e o singură linie și nici o pată. Este un grup de linii paralele, apropiate.' } },

  // Punctul
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu punctul arătăm picăturile de ploaie, stelele, boabele de nisip sau semințele. Punctul poate fi mic sau mare, rar sau des.', s: { obiecte: rand([['p', '💧', 'picături'], ['s', '✨', 'stele'], ['n', '🏖️', 'nisip']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Punctul poate fi folosit singur, ca o tehnică: punctarea. Punctele rare lasă hârtia să se vadă și fac o zonă deschisă. Punctele dese o fac închisă. Punem punctele unul câte unul: mai rare unde e lumină, mai dese unde e umbră.', s: { obiecte: [IMG('pct', PUNCTARE, 312, 150, 480, 160), et('r', 'rare: deschis', 150, 290, 18), et('d', 'dese: închis', 474, 290, 18)] } },
  { c: 'C', poza: 'bucuros', t: 'Am văzut odată o bufniță desenată numai din puncte. De aproape erau doar puncte, de departe vedeai penele!' },
  { c: 'B', q: { text: 'Punctele rare fac o zonă...', var: ['deschisă', 'foarte închisă', 'neagră'], corect: 'deschisă', bine: 'Bravo! Printre punctele rare se vede albul hârtiei.', rau: 'Când punctele sunt rare, hârtia albă se vede printre ele, așa că zona rămâne deschisă.' } },

  // Liniile naturii
  { cap: 4, c: 'B', poza: 'arata', t: 'Liniile sugerează elemente din natură. În acest peisaj, liniile verticale, drepte în sus, arată copacii și stâlpii. Ele dau senzația de înălțime și de putere.', s: { obiecte: [PEISAJ('vert')] } },
  { c: 'B', poza: 'arata', t: 'Liniile orizontale, culcate, arată orizontul, câmpia și apa liniștită. Ne transmit liniște și odihnă.', s: { obiecte: [PEISAJ('oriz')] } },
  { c: 'B', poza: 'arata', t: 'Liniile oblice, aplecate, arată ploaia bătută de vânt, crengile, panta dealului. Ele transmit mișcare. Liniile frânte, cu colțuri, arată crestele munților și fulgerul.', s: { obiecte: [PEISAJ('obl')] } },
  { c: 'B', poza: 'arata', t: 'Liniile curbe arată dealurile line, norii și valurile. Liniile groase, apăsate, arată ce e aproape și puternic, ca un trunchi. Liniile subțiri arată ce e delicat sau departe, ca firele de iarbă.', s: { obiecte: [PEISAJ('curb')] } },
  { c: 'B', q: { text: 'Ce linii ne transmit o stare de liniște?', var: ['orizontale', 'oblice', 'frânte'], corect: 'orizontale', bine: 'Bravo! Liniile orizontale, culcate, par odihnite.', rau: 'Liniile oblice și frânte arată mișcare. Liniștea o transmit liniile orizontale.' }, s: { obiecte: [PEISAJ('oriz')] } },
  { c: 'B', q: { text: 'Cu ce linie desenezi un fulger?', var: ['frântă', 'orizontală', 'curbă'], corect: 'frântă', bine: 'Corect! Fulgerul are colțuri ascuțite.', rau: 'Linia orizontală e liniștită, iar cea curbă e rotunjită. Fulgerul are colțuri: îl desenăm cu linie frântă.' }, s: { obiecte: [PEISAJ('frant')] } },
  { c: 'B', q: { text: 'Cum desenezi un copac aflat foarte departe?', var: ['cu linii subțiri și ușoare', 'cu linii groase și apăsate', 'cu puncte mari'], corect: 'cu linii subțiri și ușoare', bine: 'Corect! Ce e departe pare mai mic și mai șters.', rau: 'Liniile groase aduc lucrurile în față. Ce e departe desenăm cu linii subțiri și ușoare.' } },

  // Valoarea
  { cap: 5, c: 'B', poza: 'arata', t: 'Valoarea arată cât de deschisă sau cât de închisă este o zonă din desen. Valorile le așezăm pe o scară, de la albul hârtiei la cel mai închis ton pe care îl dă creionul. Un desen bun folosește toată scara.', s: { obiecte: [IMG('scara', SCARA, 312, 150, 560, 151), et('a', 'deschis', 110, 280, 18), et('n', 'închis', 514, 280, 18)] } },
  { c: 'B', poza: 'arata', t: 'Avem patru feluri de a închide o zonă: apăsăm mai tare creionul, desenăm hașuri dese, încrucișăm hașurile sau punem puncte foarte dese.', s: { obiecte: [IMG('moduri', MODURI, 312, 150, 560, 151), et('m1', 'apăsare', 88, 280, 16), et('m2', 'hașuri dese', 226, 280, 16), et('m3', 'încrucișate', 362, 280, 16), et('m4', 'puncte dese', 500, 280, 16)] } },
  { c: 'B', poza: 'arata', t: 'Când o zonă albă stă lângă una foarte închisă, amândouă se văd clar. Această deosebire puternică se numește contrast. Contrastul face desenul viu.', s: { obiecte: [et('c1', 'alb', 230, 150, 30, '#ffffff'), et('c2', 'negru', 394, 150, 30, '#e5e7eb'), et('c3', 'contrast = deosebire puternică', 312, 270, 20)] } },
  { c: 'B', q: { text: 'Ce ne arată valoarea într-un desen?', var: ['cât de deschisă sau închisă e o zonă', 'ce culoare are', 'cât de mare e foaia'], corect: 'cât de deschisă sau închisă e o zonă', bine: 'Corect! Valoarea merge de la alb la cel mai închis ton.', rau: 'Valoarea nu e culoarea. Ea arată cât de deschisă sau de închisă este o zonă.' } },
  { c: 'B', q: { text: 'Care dintre acestea NU face o zonă mai închisă?', var: ['hașuri tot mai rare', 'hașuri încrucișate', 'puncte foarte dese'], corect: 'hașuri tot mai rare', bine: 'Bravo! Hașurile rare lasă hârtia să se vadă.', rau: 'Hașurile încrucișate și punctele dese închid zona. Hașurile tot mai rare o lasă deschisă.' }, s: { obiecte: [IMG('moduri', MODURI, 312, 150, 560, 151)] } },

  // Forma și volumul
  { cap: 6, c: 'B', poza: 'arata', t: 'Un măr desenat doar cu contur pare plat, ca decupat din hârtie. Valorile îi dau volum. Când lumina vine din stânga, partea din stânga rămâne deschisă, iar partea din dreapta se închide treptat. Mărul devine rotund.', s: { obiecte: MAR } },
  { c: 'B', poza: 'arata', t: 'Partea mărului ferită de lumină se numește umbră proprie. Pe masă, mărul aruncă și el o umbră, de partea opusă luminii: aceasta este umbra purtată.', s: { obiecte: cu(MAR, 'm2', { lumina: true }) } },
  { c: 'B', q: { text: 'Lumina vine din stânga. Unde e mărul cel mai închis?', var: ['în partea din dreapta', 'în partea din stânga', 'peste tot la fel'], corect: 'în partea din dreapta', bine: 'Corect! Partea opusă luminii primește valorile cele mai închise.', rau: 'Partea dinspre lumină e deschisă. Cea mai închisă este partea opusă luminii, adică dreapta.' }, s: { obiecte: MAR } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Desenăm împreună un copac iarna, numai din linii. Trunchiul este o linie verticală, groasă la bază. Din el pornesc crengi oblice, care se împart în crengi tot mai mici și mai subțiri.', s: { obiecte: [IMG('copac', COPAC, 312, 170, 380, 279)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci zăpada o las albă, ca hârtia. Iar cerul îl hașurez ușor, cu linii rare, ca să pară cenușiu. Așa am trei valori: alb, gri și negru!' },
  { c: 'B', q: { text: 'Cum desenezi crengile mici din vârful copacului?', var: ['cu linii subțiri', 'cu linii groase și apăsate', 'cu puncte mari'], corect: 'cu linii subțiri', bine: 'Bravo! Crengile se subțiază spre vârf, ca și liniile.', rau: 'Spre vârf, crengile sunt tot mai subțiri. Le desenăm cu linii subțiri.' } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: apăsăm din toate puterile ca să închidem o zonă. Hârtia devine lucioasă și se poate rupe. Mai bine construim valoarea în straturi de hașuri ușoare, apoi încrucișate.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: desenul fără contrast. Dacă totul e gri mijlociu, desenul pare spălăcit. Lăsăm locuri albe pentru lumină și închidem puternic umbrele.', s: { obiecte: [IMG('gr', FARA_CONTRAST, 312, 100, 480, 130), IMG('bn', SCARA, 312, 260, 480, 130), et('x1', '✗ numai gri', 90, 170, 16, '#fecaca'), et('x2', '✓ de la alb la închis', 120, 330, 16, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: toate liniile au aceeași grosime, iar desenul pare plat. A patra: direcția greșită. Vrei o furtună, dar desenezi ploaia cu linii verticale, liniștite. Direcția liniei spune povestea.', s: { obiecte: [PEISAJ('obl')] } },
  { c: 'B', q: { text: 'Vrei să arăți o furtună cu vânt puternic. Ce linii alegi pentru ploaie?', var: ['oblice', 'orizontale', 'verticale și rare'], corect: 'oblice', bine: 'Corect! Ploaia aplecată arată vântul care o împinge.', rau: 'Liniile verticale sau orizontale par liniștite. Pentru vânt, ploaia se desenează cu linii oblice.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Mari artiști au lucrat cu aceste elemente. Georges Seurat a pictat tablouri întregi din puncte mici de culoare, așezate unul lângă altul. Rembrandt a făcut desene și gravuri în care lumina strălucește lângă umbre foarte închise.', s: { obiecte: [{ k: 's', e: '🔵', x: 140, y: 120, m: 70 }, et('st', 'Seurat: puncte', 140, 210), { k: 'r', e: '🕯️', x: 470, y: 120, m: 70 }, et('rt', 'Rembrandt: lumină și umbră', 470, 210)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: Bufnița din linii și puncte. Desenează ușor conturul mare: corpul, capul, ochii, aripile și burta. Fiecare zonă primește alt fel de semne: cercuri în jurul ochilor, linii frânte pe frunte, puncte rare pe burtă, hașuri încrucișate pe aripi.', s: { obiecte: [IMG('bu', BUFNITA, 200, 170, 260, 286), ...coloanaCuv([['z1', 'ochi: cercuri'], ['z2', 'frunte: linii frânte'], ['z3', 'burtă: puncte rare'], ['z4', 'aripi: hașuri încrucișate']], 90, { m: 17, bg: '#fef3c7', c: INCHIS }, 58, 470)] } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas: conturul, ușor, apoi zonele, una câte una. La final verificăm: avem și alb, și zone închise? Ascuțim creionul doar cu ascuțitoarea, niciodată cu cuțitul, și nu ducem creionul la gură.', s: { obiecte: [], creta: ['1. conturul, ușor', '2. zonele, fiecare cu alte semne', '3. verificăm: alb și închis'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Bufnița mea are burta luminoasă, din puncte rare, și aripile întunecate, hașurate încrucișat. Parcă iese din foaie!', s: { creta: [], obiecte: [IMG('bu', BUFNITA, 312, 170, 260, 286)] } },
  { c: 'B', poza: 'bucuros', t: 'La final facem o expoziție. Fiecare spune ce linii și ce puncte a ales și de ce. Așa vedem câte bufnițe diferite pot ieși din aceleași elemente.' },
  { c: 'B', q: { text: 'Pentru penele întunecate de pe aripi alegi...', var: ['hașuri încrucișate dese', 'puncte rare', 'hârtia albă'], corect: 'hașuri încrucișate dese', bine: 'Bravo! Hașurile încrucișate dese dau o valoare închisă.', rau: 'Punctele rare și hârtia albă rămân deschise. Pentru o zonă întunecată, folosim hașuri încrucișate dese.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre punct, linie și valoare.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Elementele desenului: punctul, linia, forma, valoarea.', 'Tehnici: trasarea (mâna liberă, rigla) și hașurarea.', 'Verticale: înălțime; orizontale: liniște; oblice: mișcare.', 'Frânte: munți, fulger; curbe: dealuri, valuri; gros: aproape; subțire: departe.', 'Valoarea: de la alb la închis; folosim toată scara și contrastul.', 'Închidem cu apăsare, hașuri dese, încrucișate sau puncte dese.', 'Lumina și umbra dau volum formei; umbra proprie și umbra purtată.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['valoare: cât de deschisă sau închisă e o zonă', 'hașură: linii paralele, apropiate', 'punctare: desen făcut din puncte', 'contrast: deosebire puternică între deschis și închis', 'umbră proprie: partea ferită de lumină', 'umbră purtată: umbra aruncată pe masă'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Elementele de limbaj ale desenului sunt punctul, linia, forma și valoarea. Linia este urma unui punct în mișcare; linia închisă formează o formă.',
    'Tehnicile desenului sunt trasarea (cu mâna liberă sau cu rigla) și hașurarea (linii paralele, apropiate: rare, dese, încrucișate).',
    'Creioanele cu H sunt tari (linii deschise); cele cu B sunt moi (linii închise).',
    'Liniile sugerează natura: verticalele arată înălțimea, orizontalele liniștea, oblicele mișcarea, frântele munții și fulgerul, curbele dealurile și valurile.',
    'Liniile groase arată ce e aproape; liniile subțiri arată ce e departe sau delicat.',
    'Valoarea arată cât de deschisă sau închisă e o zonă. Închidem o zonă prin apăsare, hașuri dese, hașuri încrucișate sau puncte dese.',
    'Lumina și umbra dau volum: partea ferită de lumină este umbra proprie, iar umbra aruncată pe masă este umbra purtată.',
  ],
  cuvinte: [
    { cuvant: 'valoare', sens: 'cât de deschisă sau de închisă este o zonă din desen' },
    { cuvant: 'hașură', sens: 'grup de linii paralele, apropiate' },
    { cuvant: 'punctare', sens: 'tehnica de a desena numai cu puncte' },
    { cuvant: 'contrast', sens: 'deosebire puternică între deschis și închis' },
    { cuvant: 'umbră proprie', sens: 'partea unui obiect ferită de lumină' },
    { cuvant: 'umbră purtată', sens: 'umbra pe care obiectul o aruncă pe masă sau pe perete' },
  ],
  intrebari: [
    { q: 'Ce sugerează liniile orizontale și ce sugerează liniile oblice?', r: 'Orizontalele sugerează liniștea (apa, câmpia); oblicele sugerează mișcarea (ploaia în vânt).' },
    { q: 'Ce este valoarea în desen?', r: 'Cât de deschisă sau de închisă este o zonă, de la albul hârtiei la cel mai închis ton.' },
    { q: 'Numește două feluri de a închide o zonă.', r: 'De exemplu: hașuri dese și hașuri încrucișate (sau apăsare, puncte dese).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Verticalele arată înălțimea, orizontalele liniștea, oblicele mișcarea. Valoarea merge de la alb la negru. Hașurile și punctele dese închid zona.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cel mai mic semn al desenului este...', null, 'punctul', ['linia', 'hașura']),
    e('🌊 Apa liniștită o arătăm cu linii...', 'Cu ce linii arătăm apa liniștită?', 'orizontale', ['frânte', 'oblice']),
    e('Fulgerul îl desenăm cu o linie...', null, 'frântă', ['orizontală', 'curbă'], 'Fulgerul are colțuri ascuțite.'),
    e('Punctele dese fac o zonă...', null, 'închisă', ['deschisă', 'albă']),
    // mediu
    e('Liniile trase cu rigla sunt potrivite pentru...', null, 'clădiri și chenare', ['nori și valuri', 'fire de iarbă'], 'Rigla dă linii drepte și exacte.'),
    e('Un grup de linii paralele, apropiate, se numește...', null, 'hașură', ['contur', 'punctare']),
    e('Cât de deschisă sau închisă e o zonă se numește...', null, 'valoare', ['contur', 'ritm']),
    e('Creionul care desenează mai deschis este cel...', null, 'tare, cu litera H', ['moale, cu litera B', 'cerat'], 'H: tare și deschis; B: moale și închis.'),
    e('Un măr desenat doar cu contur pare...', null, 'plat', ['rotund', 'strălucitor'], 'Valorile îi dau volum.'),
    e('Umbra pe care mărul o aruncă pe masă se numește...', null, 'umbră purtată', ['umbră proprie', 'hașură']),
    // de gândire
    e('Desenul tău e numai gri mijlociu. Ce lipsește?', null, 'contrastul: alb și închis', ['mai mult gri', 'o ramă'], 'Folosește toată scara valorilor.'),
    e('🌳 Copacul din față îl desenezi cu linii...', 'Cu ce linii desenezi copacul din față?', 'groase, apăsate', ['subțiri, ușoare', 'punctate, rare'], 'Ce e aproape pare mai puternic.'),
    e('Vrei o zonă foarte închisă. Cum lucrezi?', null, 'în straturi de hașuri', ['apăs din toate puterile', 'cu guma'], 'Straturile de hașuri încrucișate închid zona fără să rupă hârtia.'),
  ];
}
