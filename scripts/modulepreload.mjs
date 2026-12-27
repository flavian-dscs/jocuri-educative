// Lista fișierelor de cod pe care pagina le va cere, pusă direct în <head> ca <link rel="modulepreload">.
// Fără ea, browserul descoperă modulele unul câte unul (abia după ce sosește cel dinainte), iar pe internet lent
// fiecare pas costă o călătorie dus-întors până la server. Cu ea, le cere pe toate deodată.
//
//   node scripts/modulepreload.mjs          → rescrie blocul din pagini
//   node scripts/modulepreload.mjs --check  → doar verifică (folosit de teste)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADACINA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
export const PAGINI = [
  { html: 'familie.html', intrare: '/js/familie.js' },
  { html: 'index.html', intrare: '/js/app.js' },
  // 🧸 produsele grădiniței: paginile lor, cu modulele lor
  { html: 'mici.html', intrare: '/js/mici/app.js' },
  { html: 'gradinita.html', intrare: '/js/gradinita/app.js' },
  // 🎒 after-school-ul: aceeași bază (js/centru/), altă pagină
  { html: 'after-school.html', intrare: '/js/after-school/app.js' },
];
const INCEPUT = '<!-- modulepreload: generat de scripts/modulepreload.mjs -->';
const SFARSIT = '<!-- /modulepreload -->';

// importurile statice (nu și cele dinamice, `import('…')`, care se încarcă doar la nevoie)
const IMPORT = /(?:^|[;\n])\s*(?:import|export)\s+(?:[\w*{}\s,$]+?\s+from\s+)?['"](\.{1,2}\/[^'"]+|\/[^'"]+)['"]/g;

export function modulePagina(intrare) {
  const vazute = new Set();
  const viziteaza = (url) => {
    if (vazute.has(url)) return;
    const fisier = path.join(RADACINA, url);
    if (!fs.existsSync(fisier)) return; // un import greșit nu intră în listă (pagina ar cere degeaba un fișier lipsă)
    vazute.add(url);
    const text = fs.readFileSync(fisier, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, spec] of text.matchAll(IMPORT)) viziteaza(path.posix.normalize(spec.startsWith('/') ? spec : path.posix.join(path.posix.dirname(url), spec)));
  };
  viziteaza(intrare);
  vazute.delete(intrare);
  // primul: fișierul de intrare (cel mai mare și de el depinde tot); pagina îl cere abia la sfârșitul lui <body>
  return [intrare, ...[...vazute].sort()];
}

const bloc = (lista) => [INCEPUT, ...lista.map((u) => `<link rel="modulepreload" href="${u}">`), SFARSIT].join('\n');

export function paginaLaZi({ html, intrare }) {
  const fisier = path.join(RADACINA, html);
  const text = fs.readFileSync(fisier, 'utf8');
  const nou = bloc(modulePagina(intrare));
  const i = text.indexOf(INCEPUT);
  const j = text.indexOf(SFARSIT);
  // prima dată: blocul se pune înainte de </head>
  const rezultat = i >= 0 && j > i ? text.slice(0, i) + nou + text.slice(j + SFARSIT.length) : text.replace('</head>', `${nou}\n</head>`);
  return { fisier, text, rezultat };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const verifica = process.argv.includes('--check');
  let gresite = 0;
  for (const p of PAGINI) {
    const { fisier, text, rezultat } = paginaLaZi(p);
    if (text === rezultat) continue;
    gresite++;
    if (verifica) console.error(`${p.html}: lista modulepreload nu e la zi (rulează node scripts/modulepreload.mjs)`);
    else (fs.writeFileSync(fisier, rezultat), console.log(`${p.html}: ${modulePagina(p.intrare).length} module`));
  }
  if (verifica && gresite) process.exit(1);
}
