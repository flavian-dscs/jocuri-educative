// Arte vizuale și abilități practice, clasa a IV-a (varianta Completă): punctul, linia și valoarea în desen – elementele
// de limbaj (punct, linie, formă, valoare) și tehnicile (trasarea cu mâna liberă și cu rigla, hașurarea); liniile care
// sugerează natura (verticale, orizontale, oblice, frânte, curbe; groase și subțiri, aproape și departe); punctarea;
// valoarea și scara valorilor; patru feluri de a închide o zonă; forma plată și volumul (mărul, lumina din stânga);
// exersăm: copacul iarna din linii tot mai subțiri, ordonăm valorile; capcane: apăsarea prea tare, desenul fără
// contrast (numai gri), aceeași grosime peste tot, direcția greșită a liniilor; aplicăm: Georges Seurat (puncte) și
// Rembrandt (lumina și umbra), din domeniul public, doar descriși; proiectul „Bufnița din linii și puncte”, cu
// ascuțitoarea în loc de cuțit. Varianta De bază: cl4-arte-punct-linie-valoare. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-punct-linie-valoare-complet', baza: 'cl4-arte-punct-linie-valoare', titlu: 'Punctul, linia și valoarea în desen', icon: '✏️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-punct-linie-valoare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
// mărul: același contur, întâi plat, apoi cu valori (deschis spre lumina din stânga sus, închis în dreapta jos)
const MAR_CONTUR = '<path d="M100 52 C70 30 22 46 24 100 C26 150 62 176 100 168 C138 176 174 150 176 100 C178 46 130 30 100 52 Z"/>';
const mar = (valori) => svg(
  HARTIE(200, 200) + `<clipPath id="m">${MAR_CONTUR}</clipPath>` +
    (valori ? `<g clip-path="url(#m)" stroke="${INCHIS}" stroke-width="1.6">${[205, 222, 236, 248, 259, 269, 278, 287, 295, 303, 311, 319, 327, 335].map((c) => `<line x1="${c - 200}" y1="200" x2="${c}" y2="0"/>`).join('')}${[-70, -54, -38, -24, -10, 4, 18, 32, 46, 60, 74, 88, 102].map((d) => `<line x1="${(280 + d) / 2}" y1="${(280 - d) / 2}" x2="${(420 + d) / 2}" y2="${(420 - d) / 2}"/>`).join('')}</g>` : '') +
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi lăsăm culorile deoparte și lucrăm ca desenatorii: numai cu punctul, cu linia și cu valoarea. Vei vedea câte poate spune un simplu creion.', s: { obiecte: rand([['cr', '✏️', 'creion'], ['g', '🧽', 'gumă'], ['r', '📏', 'riglă']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar fără culori, cum arăt că cerul e întunecat sau că un măr e rotund?' },
  { c: 'B', poza: 'arata', t: 'Cu ajutorul valorii! Elementele de limbaj ale desenului sunt punctul, linia, forma și valoarea. Valoarea arată cât de deschisă sau de închisă este o zonă. Iar tehnicile noastre sunt trasarea liniilor și hașurarea.', s: { obiecte: [], creta: ['elemente: punct · linie · formă · valoare', 'tehnici: trasare · hașurare', 'valoarea = cât de deschis sau de închis'], cretaY: 120 } },
  { c: 'B', q: { text: 'Ce ne arată valoarea într-un desen?', var: ['cât de deschisă sau închisă e o zonă', 'ce culoare are', 'cât de mare e foaia'], corect: 'cât de deschisă sau închisă e o zonă', bine: 'Corect! Valoarea merge de la albul hârtiei la negrul creionului apăsat.', rau: 'Valoarea nu e culoarea. Ea arată cât de deschisă sau de închisă este o zonă din desen.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Trasarea înseamnă să desenăm linii. Cu mâna liberă, liniile ies vii, potrivite pentru natură: crengi, nori, valuri. Cu rigla, liniile ies drepte și exacte, potrivite pentru clădiri, chenare și pătratele scării de valori.', s: { creta: [], obiecte: rand([['mana', '✍️', 'cu mâna liberă: natura'], ['rigla', '📏', 'cu rigla: linii exacte']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'În acest peisaj, liniile verticale arată copacii și stâlpii. Ele dau senzația de înălțime, de putere, de echilibru.', s: { obiecte: [PEISAJ('vert')] } },
  { c: 'B', poza: 'arata', t: 'Liniile orizontale arată orizontul, câmpia și apa liniștită. Ne transmit liniște și odihnă, ca un om care s-a întins pe iarbă.', s: { obiecte: [PEISAJ('oriz')] } },
  { c: 'B', poza: 'arata', t: 'Liniile oblice arată ploaia bătută de vânt, crengile aplecate, panta dealului. Ele transmit mișcare. Liniile frânte, cu colțuri, arată crestele munților și fulgerul.', s: { obiecte: [PEISAJ('obl')] } },
  { c: 'B', poza: 'arata', t: 'Liniile curbe arată dealurile line, norii și valurile. Liniile groase, apăsate, arată ce e aproape și puternic. Liniile subțiri, ușoare, arată ce e delicat sau departe, ca firele de iarbă.', s: { obiecte: [PEISAJ('curb')] } },
  { c: 'B', q: { text: 'Ce linii ne transmit o stare de liniște?', var: ['orizontale', 'oblice', 'frânte'], corect: 'orizontale', bine: 'Bravo! Liniile orizontale, culcate, par odihnite și liniștite.', rau: 'Liniile oblice și frânte arată mișcare și agitație. Liniștea o transmit liniile orizontale.' }, s: { obiecte: [PEISAJ('oriz')] } },
  { c: 'B', q: { text: 'Cum desenezi un copac aflat foarte departe?', var: ['cu linii subțiri și ușoare', 'cu linii groase și apăsate', 'cu puncte mari'], corect: 'cu linii subțiri și ușoare', bine: 'Corect! Ce e departe pare mai mic și mai șters, deci liniile sunt subțiri și ușoare.', rau: 'Liniile groase și apăsate aduc lucrurile în față. Ce e departe desenăm cu linii subțiri și ușoare.' } },
  { c: 'B', poza: 'arata', t: 'Punctul poate fi folosit singur, ca o tehnică: punctarea. Punctele rare lasă hârtia să se vadă și fac o zonă deschisă. Punctele dese o fac închisă.', s: { obiecte: [IMG('pct', PUNCTARE, 312, 150, 480, 160), et('r', 'rare: deschis', 150, 290, 18), et('d', 'dese: închis', 474, 290, 18)] } },
  { c: 'B', poza: 'arata', t: 'Valorile le așezăm în ordine pe o scară, de la albul hârtiei la cel mai închis ton pe care îl dă creionul. Un desen bun folosește toată scara: și alb curat, și valori mijlocii, și valori foarte închise.', s: { obiecte: [IMG('scara', SCARA, 312, 150, 560, 151), et('a', 'deschis', 110, 280, 18), et('n', 'închis', 514, 280, 18)] } },
  { c: 'B', poza: 'arata', t: 'Avem patru feluri de a închide o zonă: apăsăm mai tare creionul, desenăm hașuri dese, încrucișăm hașurile sau punem puncte foarte dese.', s: { obiecte: [IMG('moduri', MODURI, 312, 150, 560, 151), et('m1', 'apăsare', 88, 280, 16), et('m2', 'hașuri dese', 226, 280, 16), et('m3', 'încrucișate', 362, 280, 16), et('m4', 'puncte dese', 500, 280, 16)] } },
  { c: 'B', q: { text: 'Care dintre acestea NU face o zonă mai închisă?', var: ['hașuri tot mai rare', 'hașuri încrucișate', 'puncte foarte dese'], corect: 'hașuri tot mai rare', bine: 'Bravo! Hașurile rare lasă hârtia să se vadă, deci zona rămâne deschisă.', rau: 'Hașurile încrucișate și punctele dese închid zona. Hașurile tot mai rare o lasă deschisă.' } },
  { c: 'B', poza: 'arata', t: 'O linie care se închide formează o formă. Dar conturul singur o face să pară plată. Valorile îi dau volum: partea dinspre lumină rămâne deschisă, iar partea opusă se închide treptat. Așa mărul devine rotund.', s: { obiecte: [IMG('m1', mar(false), 180, 165, 220, 220), IMG('m2', mar(true), 444, 165, 220, 220), et('f1', 'contur: pare plat', 180, 300, 18), et('f2', 'valori: pare rotund', 444, 300, 18), { k: 'soare', e: '💡', x: 330, y: 50, m: 44 }] } },
  { c: 'B', q: { text: 'Lumina vine din stânga. Unde e mărul cel mai închis?', var: ['în partea din dreapta', 'în partea din stânga', 'peste tot la fel'], corect: 'în partea din dreapta', bine: 'Corect! Partea opusă luminii primește valorile cele mai închise.', rau: 'Partea dinspre lumină e deschisă. Cea mai închisă este partea opusă luminii, adică dreapta.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Desenăm împreună un copac iarna, numai din linii. Trunchiul este o linie verticală, groasă la bază. Din el pornesc crengi oblice. Fiecare creangă se împarte în crengi tot mai mici și mai subțiri.', s: { obiecte: [IMG('copac', COPAC, 312, 170, 380, 279)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci zăpada o las albă, ca hârtia. Iar cerul de iarnă îl hașurez ușor, cu linii rare, ca să pară cenușiu.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai folosit trei valori: albul zăpezii, griul deschis al cerului și negrul trunchiului. Contrastul dintre ele face copacul să se vadă clar.' },
  { c: 'B', q: { text: 'Cum desenezi crengile mici din vârful copacului?', var: ['cu linii subțiri', 'cu linii groase și apăsate', 'cu puncte mari'], corect: 'cu linii subțiri', bine: 'Bravo! Crengile se subțiază spre vârf, așa că și liniile devin tot mai subțiri.', rau: 'Spre vârf, crengile sunt tot mai subțiri. Le desenăm cu linii subțiri.' } },
  { c: 'B', q: { text: 'Care este ordinea corectă, de la deschis la închis?', var: ['alb, hașuri rare, hașuri dese, hașuri încrucișate', 'hașuri încrucișate, alb, hașuri rare, hașuri dese', 'hașuri dese, alb, hașuri încrucișate, hașuri rare'], corect: 'alb, hașuri rare, hașuri dese, hașuri încrucișate', bine: 'Corect! Pe scara valorilor pornim de la alb și închidem treptat.', rau: 'Pornim de la albul hârtiei, apoi hașuri rare, hașuri dese și, la final, hașuri încrucișate.' }, s: { obiecte: [IMG('scara', SCARA, 312, 150, 560, 151)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: vrem o zonă foarte închisă și apăsăm din toate puterile. Hârtia devine lucioasă, se poate rupe, iar mâna obosește. Mai bine construim valoarea în straturi: hașuri ușoare, apoi încă un strat, încrucișat.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: desenul fără contrast. Dacă totul e gri mijlociu, fără alb și fără zone închise, desenul pare spălăcit și obosit. Lăsăm locuri albe pentru lumină și închidem puternic umbrele.', s: { obiecte: [IMG('gr', FARA_CONTRAST, 312, 100, 480, 130), IMG('bn', SCARA, 312, 260, 480, 130), et('x1', '✗ numai gri', 90, 170, 16, '#fecaca'), et('x2', '✓ de la alb la închis', 120, 330, 16, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Desenul tău pare spălăcit, numai gri. Ce faci?', var: ['las zone albe și închid umbrele', 'hașurez totul la fel', 'șterg tot desenul'], corect: 'las zone albe și închid umbrele', bine: 'Bravo! Contrastul dintre alb și închis face desenul viu.', rau: 'Un desen numai gri nu are contrast. Lasă zone albe pentru lumină și închide puternic umbrele.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: toate liniile au aceeași grosime. Desenul pare plat, ca un desen de colorat. Variem grosimea: gros pentru ce e aproape și puternic, subțire pentru ce e departe sau delicat.' },
  { c: 'B', poza: 'arata', t: 'A patra capcană: direcția greșită a liniilor. Vrei o furtună cu vânt, dar desenezi ploaia cu linii verticale, liniștite. Direcția liniei spune povestea: oblicele arată vântul, orizontalele, liniștea.', s: { obiecte: [PEISAJ('obl')] } },
  { c: 'B', q: { text: 'Vrei să arăți o furtună cu vânt puternic. Ce linii alegi pentru ploaie?', var: ['oblice', 'orizontale', 'verticale și rare'], corect: 'oblice', bine: 'Corect! Ploaia aplecată arată vântul care o împinge.', rau: 'Liniile verticale sau orizontale par liniștite. Pentru vânt, ploaia se desenează cu linii oblice.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Mari artiști au lucrat cu aceste elemente. Georges Seurat a pictat tablouri întregi din puncte mici de culoare, așezate unul lângă altul. Rembrandt a făcut desene și gravuri în care lumina strălucește lângă umbre foarte închise.', s: { obiecte: [{ k: 's', e: '🔵', x: 140, y: 120, m: 70 }, et('st', 'Seurat: puncte', 140, 210), { k: 'r', e: '🕯️', x: 470, y: 120, m: 70 }, et('rt', 'Rembrandt: lumină și umbră', 470, 210)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: Bufnița din linii și puncte. Desenează ușor conturul mare al bufniței: corpul, capul, ochii, aripile și burta. Fiecare zonă primește alt fel de semne: cercuri în jurul ochilor, linii frânte pe frunte, puncte rare pe burtă, hașuri încrucișate pe aripi.', s: { obiecte: [IMG('bu', BUFNITA, 200, 170, 260, 286), ...coloanaCuv([['z1', 'ochi: cercuri'], ['z2', 'frunte: linii frânte'], ['z3', 'burtă: puncte rare'], ['z4', 'aripi: hașuri încrucișate']], 90, { m: 17, bg: '#fef3c7', c: INCHIS }, 58, 470)] } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Întâi conturul, ușor. Apoi zonele, una câte una. La final verificăm valorile: avem și alb, și zone închise? Ascuțim creionul doar cu ascuțitoarea, nu ducem creionul la gură și, când obosește mâna, facem o pauză și o scuturăm ușor.', s: { obiecte: [], creta: ['1. conturul, ușor', '2. zonele, fiecare cu alte semne', '3. verificăm: alb și închis'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Bufnița mea are burta luminoasă, din puncte rare, și aripile întunecate, hașurate încrucișat. Parcă iese din foaie!', s: { creta: [], obiecte: [IMG('bu', BUFNITA, 312, 170, 260, 286)] } },
  { c: 'B', poza: 'bucuros', t: 'La final facem o expoziție. Fiecare spune ce linii și ce puncte a ales și de ce. Așa vedem câte bufnițe diferite pot ieși din aceleași elemente.' },
  { c: 'B', q: { text: 'Pentru penele întunecate de pe aripi alegi...', var: ['hașuri încrucișate dese', 'puncte rare', 'hârtia albă'], corect: 'hașuri încrucișate dese', bine: 'Bravo! Hașurile încrucișate dese dau o valoare închisă.', rau: 'Punctele rare și hârtia albă rămân deschise. Pentru o zonă întunecată, folosim hașuri încrucișate dese.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte elementele desenului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Punctul, linia și valoarea', randuri: ['Verticale: înălțime · orizontale: liniște · oblice: mișcare', 'Frânte: munți, fulger · curbe: dealuri, valuri', 'Gros: aproape · subțire: departe', 'Valoarea: de la alb la negru; folosim toată scara', 'Închidem cu hașuri dese, încrucișate sau puncte dese'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Verticalele arată înălțimea, orizontalele liniștea, oblicele mișcarea. Valoarea merge de la alb la negru. Hașurile și punctele dese închid zona.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🌊 Apa liniștită o arătăm cu linii...', 'Cu ce linii arătăm apa liniștită?', 'orizontale', ['frânte', 'oblice']),
    b('Fulgerul îl desenăm cu o linie...', null, 'frântă', ['orizontală', 'curbă'], 'Fulgerul are colțuri ascuțite.'),
    b('Punctele dese fac o zonă...', null, 'închisă', ['deschisă', 'albă']),
    // mediu
    e('Liniile trase cu rigla sunt potrivite pentru...', null, 'clădiri și chenare', ['nori și valuri', 'fire de iarbă'], 'Rigla dă linii drepte și exacte.'),
    e('Cât de deschisă sau închisă e o zonă se numește...', null, 'valoare', ['contur', 'ritm']),
    e('Un măr desenat doar cu contur pare...', null, 'plat', ['rotund', 'strălucitor'], 'Valorile îi dau volum.'),
    // de gândire
    e('Desenul tău e numai gri mijlociu. Ce lipsește?', null, 'contrastul: alb și închis', ['mai mult gri', 'o ramă'], 'Folosește toată scara valorilor.'),
    e('🌳 Copacul din față îl desenezi cu linii...', 'Cu ce linii desenezi copacul din față?', 'groase, apăsate', ['subțiri, ușoare', 'punctate, rare'], 'Ce e aproape pare mai puternic.'),
    e('Vrei o zonă foarte închisă. Cum lucrezi?', null, 'în straturi de hașuri', ['apăs din toate puterile', 'cu guma'], 'Straturile de hașuri încrucișate închid zona fără să rupă hârtia.'),
  ];
}
