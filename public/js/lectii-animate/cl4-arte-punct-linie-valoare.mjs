// Arte vizuale și abilități practice, clasa a IV-a: punctul, linia și valoarea în desen – elementele de limbaj ale
// desenului (punct, linie, formă, valoare); elemente din natură sugerate prin linii verticale, orizontale, oblice,
// frânte, curbe, groase și subțiri; punctul și punctarea (rar = deschis, des = închis); valoarea (de la albul hârtiei
// la negru), scara valorilor și cum o obținem (apăsare, hașuri rare și dese, hașuri încrucișate, puncte dese); forma
// plată și volumul sugerat prin valori (mărul); atelierul: scara valorilor trasată cu rigla și un peisaj numai din
// linii și valori. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-punct-linie-valoare', titlu: 'Punctul, linia și valoarea în desen', icon: '✏️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-punct-linie-valoare'] };
export const CAPITOLE = ['Pornim', 'Liniile naturii', 'Punctul', 'Valoarea', 'Atelierul', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi desenăm doar cu creionul. Vei vedea că, numai cu puncte și linii, putem arăta ploaia, vântul, munții și chiar lumina.', s: { obiecte: rand([['cr', '✏️', 'creion'], ['g', '🧽', 'gumă'], ['r', '📏', 'riglă']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Fără culori? Nu o să fie un desen gol?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Desenul are limbajul lui. Elementele lui sunt punctul, linia, forma și valoarea. Valoarea ne spune cât de deschisă sau cât de închisă este o parte a desenului.', s: { obiecte: [], creta: ['punctul · linia · forma · valoarea', 'valoarea = cât de deschis sau de închis'], cretaY: 140 } },

  // Liniile naturii
  { cap: 1, c: 'B', poza: 'arata', t: 'Privește acest peisaj, făcut numai din linii. Liniile verticale, drepte în sus, arată copacii, trestiile, stâlpii. Ele dau senzația de înălțime și de putere.', s: { creta: [], obiecte: [PEISAJ('vert')] } },
  { c: 'B', poza: 'arata', t: 'Liniile orizontale, culcate, arată linia orizontului, câmpia și apa liniștită a lacului. Ele ne dau o stare de liniște și de odihnă.', s: { obiecte: [PEISAJ('oriz')] } },
  { c: 'B', poza: 'arata', t: 'Liniile oblice, aplecate, arată ploaia bătută de vânt sau panta unui deal. Ele sugerează mișcarea. Liniile frânte, cu colțuri, arată crestele munților sau fulgerul.', s: { obiecte: [PEISAJ('obl')] } },
  { c: 'B', poza: 'arata', t: 'Liniile curbe, rotunjite, arată dealurile line, norii și valurile. Iar liniile subțiri sugerează lucrurile delicate sau îndepărtate, ca firele de iarbă, în timp ce liniile groase arată ce e aproape și puternic, ca trunchiul.', s: { obiecte: [PEISAJ('curb')] } },
  { c: 'B', q: { text: 'Cu ce linii desenezi ploaia bătută de vânt?', var: ['oblice', 'orizontale', 'curbe închise'], corect: 'oblice', bine: 'Corect! Liniile aplecate arată că vântul împinge picăturile.', rau: 'Ploaia bătută de vânt cade aplecată. O desenăm cu linii oblice.' }, s: { obiecte: [PEISAJ('obl')] } },
  { c: 'B', q: { text: 'Cu ce linie desenezi un fulger?', var: ['frântă', 'ondulată', 'orizontală'], corect: 'frântă', bine: 'Bravo! Fulgerul își schimbă brusc direcția, ca o linie frântă.', rau: 'Fulgerul are colțuri ascuțite. Îl desenăm cu o linie frântă.' } },

  // Punctul
  { cap: 2, c: 'B', poza: 'arata', t: 'Punctul este cel mai mic semn al desenului. Cu el arătăm picăturile, stelele, boabele de nisip sau semințele. Punctele rare lasă hârtia să se vadă și fac o zonă deschisă. Punctele dese fac o zonă închisă.', s: { obiecte: [IMG('pct', PUNCTARE, 312, 150, 480, 160), et('r', 'rare: deschis', 150, 290, 18), et('d', 'dese: închis', 474, 290, 18)] } },
  { c: 'C', poza: 'bucuros', t: 'Am văzut odată un desen cu o bufniță făcut numai din puncte. De aproape erau doar puncte, de departe vedeai penele!' },
  { c: 'B', poza: 'arata', t: 'Acea tehnică se numește punctare. Cere multă răbdare: punem punctele unul câte unul, mai rare unde e lumină și mai dese unde e umbră.' },
  { c: 'B', q: { text: 'Cum faci o zonă închisă folosind doar puncte?', var: ['pun punctele foarte dese', 'pun punctele foarte rare', 'nu pun niciun punct'], corect: 'pun punctele foarte dese', bine: 'Corect! Punctele dese acoperă mai mult din hârtie, iar zona pare mai închisă.', rau: 'Punctele rare lasă hârtia albă să se vadă. Pentru o zonă închisă, punem punctele foarte dese.' }, s: { obiecte: [IMG('pct', PUNCTARE, 312, 150, 480, 160)] } },

  // Valoarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum valoarea. În desen, valorile merg de la albul hârtiei până la negrul creionului apăsat. Le putem așeza în ordine, pe o scară a valorilor, de la cel mai deschis la cel mai închis.', s: { obiecte: [IMG('scara', SCARA, 312, 150, 560, 151), et('a', 'deschis', 110, 280, 18), et('n', 'închis', 514, 280, 18)] } },
  { c: 'B', poza: 'arata', t: 'O zonă devine mai închisă în mai multe feluri. Apăsăm mai tare creionul. Desenăm hașuri, adică linii paralele, tot mai dese. Încrucișăm hașurile. Sau punem puncte foarte dese.', s: { obiecte: [IMG('moduri', MODURI, 312, 150, 560, 151), et('m1', 'apăsare', 88, 280, 16), et('m2', 'hașuri dese', 226, 280, 16), et('m3', 'încrucișate', 362, 280, 16), et('m4', 'puncte dese', 500, 280, 16)] } },
  { c: 'B', q: { text: 'Cum faci o zonă mai închisă folosind hașuri?', var: ['hașuri mai dese sau încrucișate', 'hașuri mai rare', 'ștergi cu guma'], corect: 'hașuri mai dese sau încrucișate', bine: 'Bravo! Cu cât liniile sunt mai apropiate, cu atât zona pare mai închisă.', rau: 'Hașurile rare lasă hârtia să se vadă. Pentru o zonă mai închisă, le facem mai dese sau le încrucișăm.' } },
  { c: 'B', poza: 'arata', t: 'Valorile dau viață formei. Un măr desenat doar cu contur pare plat, ca decupat din hârtie. Când lumina vine din stânga, lăsăm partea din stânga deschisă și închidem treptat partea din dreapta. Mărul devine rotund.', s: { obiecte: [IMG('m1', mar(false), 180, 165, 220, 220), IMG('m2', mar(true), 444, 165, 220, 220), et('f1', 'contur: pare plat', 180, 300, 18), et('f2', 'valori: pare rotund', 444, 300, 18), { k: 'soare', e: '💡', x: 330, y: 50, m: 44 }] } },
  { c: 'B', q: { text: 'Lumina vine din stânga. Unde pui valorile cele mai deschise pe măr?', var: ['în partea din stânga', 'în partea din dreapta', 'peste tot la fel'], corect: 'în partea din stânga', bine: 'Corect! Partea dinspre lumină rămâne deschisă, iar cea opusă devine tot mai închisă.', rau: 'Partea dinspre lumină este cea mai deschisă. Dacă lumina vine din stânga, partea din stânga rămâne deschisă.' } },

  // Atelierul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum la lucru! Ai nevoie de o foaie de desen, un creion moale, o gumă, o riglă și o ascuțitoare. Ascuțim creionul doar cu ascuțitoarea, niciodată cu cuțitul.', s: { obiecte: rand([['f', '📄', 'foaie'], ['cr', '✏️', 'creion moale'], ['r', '📏', 'riglă'], ['g', '🧽', 'gumă']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pasul unu: sus pe foaie, trasează cu rigla cinci pătrate la rând. Primul rămâne alb. Pe celelalte le hașurezi tot mai des, iar ultimele două le încrucișezi. Ai făcut scara valorilor.', s: { obiecte: [IMG('scara', SCARA, 312, 120, 480, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pasul doi: dedesubt, desenează un peisaj numai din linii. O linie orizontală pentru orizont, linii frânte pentru munți, curbe pentru dealuri, verticale pentru copaci. Apoi dă valori: cerul rămâne deschis, munții devin mai închiși.', s: { obiecte: [PEISAJ(null)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am desenat o furtună: munți din linii frânte, ploaie oblică și un fulger. Cerul l-am hașurat încrucișat, foarte închis!' },
  { c: 'B', q: { text: 'Ce valori are cerul înainte de furtună?', var: ['închise', 'foarte deschise', 'albe, fără nimic'], corect: 'închise', bine: 'Bravo! Norii grei de furtună fac cerul întunecat, deci valorile sunt închise.', rau: 'Înainte de furtună, norii grei întunecă cerul. Îl desenăm cu valori închise.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte elementele desenului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Punctul, linia și valoarea', randuri: ['Verticale: înălțime · orizontale: liniște · oblice: mișcare', 'Frânte: munți, fulger · curbe: dealuri, valuri', 'Puncte rare: deschis · puncte dese: închis', 'Valoarea: de la alb la negru', 'Hașuri dese sau încrucișate: mai închis'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Verticalele arată înălțimea, orizontalele liniștea, oblicele mișcarea. Valoarea merge de la alb la negru. Hașurile și punctele dese fac zona mai închisă.' });
  return [
    e('🌲 Trunchiurile copacilor le desenăm cu linii...', 'Cu ce linii desenăm trunchiurile copacilor?', 'verticale', ['orizontale', 'oblice']),
    e('Apa liniștită a unui lac o arătăm cu linii...', null, 'orizontale', ['frânte', 'verticale']),
    e('⛰️ Crestele munților le desenăm cu linii...', 'Cu ce linii desenăm crestele munților?', 'frânte', ['orizontale', 'drepte și paralele']),
    e('Cât de deschisă sau de închisă e o zonă din desen se numește...', null, 'valoare', ['contur', 'ritm']),
    e('Punctele rare fac o zonă...', null, 'deschisă', ['închisă', 'neagră']),
    e('Hașurile încrucișate fac zona...', null, 'mai închisă', ['mai deschisă', 'albă']),
  ];
}
