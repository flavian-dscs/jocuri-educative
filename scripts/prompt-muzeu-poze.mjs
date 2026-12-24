#!/usr/bin/env node
/*
 * 🏛️ Muzeul meu: promptul pentru ChatGPT cu desenele exponatelor care încă nu au ilustrație.
 * Citește sălile (public/js/muzeu/*.json, public/js/dinozauri/specii.json) și lista desenelor care există
 * (public/img/muzeu/imagini.json) și scrie docs/prompt-muzeu-poze/: README.md (pașii, regula de stil, comprimarea)
 * și câte un fișier pe sală, cu exponatele lipsă în grupuri de câte 5, gata de copiat în ChatGPT.
 *   node scripts/prompt-muzeu-poze.mjs
 * După ce vin pozele: node scripts/muzeu-importa-poze.mjs <sala> <arhiva.zip sau dosar>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(RAD, 'public');
const IESIRE = path.join(RAD, 'docs', 'prompt-muzeu-poze');
const GRUP = 5;

const imagini = JSON.parse(fs.readFileSync(path.join(PUB, 'img/muzeu/imagini.json'), 'utf8'));
const are = (sala, id) => (imagini[sala] || []).includes(id);
const fara = (t) => String(t).replace(/^[^\p{L}\p{N}]+/u, '').trim(); // fără emoji-ul din fața etichetei
const punct = (t) => (/[.!?…]$/.test(t) ? t : `${t}.`);

const SALI = [
  { id: 'dinozauri', nume: 'Lumea dinozaurilor', icon: '🦖' },
  { id: 'animale', nume: 'Animalele lumii', icon: '🐾' },
  { id: 'plante', nume: 'Lumea plantelor', icon: '🌿' },
  { id: 'arheologie', nume: 'Arheologia', icon: '🏺' },
  { id: 'spatiu', nume: 'Spațiul', icon: '🚀' },
  { id: 'roci', nume: 'Roci și cristale', icon: '💎' },
  { id: 'satul', nume: 'Satul de demult', icon: '🏡' },
  { id: 'inventii', nume: 'Invențiile', icon: '💡' },
];

const COMPRIMARE = `COMPRIMAREA (foarte important, o faci TU, la fiecare grup):
După ce termini imaginile unui grup, folosește Python (instrumentul de analiză/cod) și pentru FIECARE imagine:
1. o redimensionezi la exact 640×640 pixeli (LANCZOS);
2. o salvezi ca WebP, calitate 80 (dacă iese peste 150 KB, scazi calitatea la 70);
3. îi dai EXACT numele din paranteza exponatului, cu extensia .webp (ex. „arinul.webp”), litere mici, fără spații, fără diacritice;
4. pui toate pozele grupului într-o arhivă ZIP, direct în rădăcina ei (fără dosare), numită „<sala>-grupul-<număr>.zip” (ex. „plante-grupul-3.zip”);
5. îmi dai linkul de descărcare al arhivei și o listă scurtă: numele fiecărui fișier și mărimea lui în KB.
Nu-mi trimite PNG-urile mari; vreau doar arhiva cu WebP-urile comprimate.`;

const STIL_SALI = `Vreau o serie de ilustrații pentru un muzeu dintr-o aplicație educativă pentru copii de 6–11 ani. Sălile sunt: Animalele lumii, Lumea plantelor, Roci și cristale, Spațiul, Invențiile, Arheologia și Satul de demult. Totul trebuie să fie CÂT MAI APROAPE DE ADEVĂR: animale, plante, roci, obiecte și locuri reale, desenate corect (forme, culori, proporții, materiale), nu ca în desenele animate.

Reguli pentru FIECARE imagine:
- un singur subiect principal, întreg și ușor de recunoscut, în centru, ocupând cam 80% din imagine;
- stil ilustrație realistă, pictată, luminoasă și prietenoasă, aceeași în toată seria;
- animalele calme (stau, merg, mănâncă, se uită), fără sânge, fără pradă ucisă, fără gura larg deschisă, nimic înfricoșător;
- plantele și ciupercile otrăvitoare se desenează în locul lor din natură, fără oameni care le culeg sau le mănâncă;
- fundal simplu și deschis la culoare, cu doar un indiciu din locul în care trăiește sau se găsește subiectul;
- fără text, litere, cifre, etichete sau logo-uri (scrierile vechi de pe obiecte apar doar ca linii gravate, care nu se pot citi);
- OAMENII REALI (inventatori, astronauți, savanți, arheologi, regi): NU le desena chipul, un chip inventat nu le-ar semăna. Arată invenția, descoperirea, locul sau misiunea lor; dacă apare un om, e mic, din spate sau din profil, fără față;
- fără steaguri, simboluri religioase în prim-plan sau scene de luptă; obiceiurile se arată ca sărbători, cu oameni mici sau din spate;
- descrierea fiecărui exponat are câteva date și un fapt: desenează SUBIECTUL corect după realitate, nu ilustra faptul;
- format pătrat 1024×1024 la generare (apoi îl comprimi, vezi mai jos).

${COMPRIMARE}

Îți dau exponatele câte 5, în grupuri numerotate. Fă câte o imagine separată pentru fiecare, apoi comprimarea.`;

const STIL_DINO = `Vreau o serie de ilustrații științifice (paleoart) pentru sala dinozaurilor dintr-o aplicație educativă pentru copii de 6–11 ani. Trebuie să fie CÂT MAI APROAPE DE CE ȘTIU AZI PALEONTOLOGII, nu ca în filme.

Reguli pentru FIECARE imagine:
- un singur animal, întreg (de la vârful botului la vârful cozii), văzut din profil sau trei-sferturi, în poziția corectă științific (coada ținută în aer, nu târâtă pe jos; corpul orizontal la teropode);
- proporții, pene, solzi, creste și număr de degete corecte după fosilele cunoscute; culorile naturale și plauzibile (ca la animalele de azi);
- pterozaurii nu sunt dinozauri: aripă de piele întinsă pe al patrulea deget, corp acoperit cu „puf”; reptilele marine (plesiozauri, ihtiozauri, mozazauri) sunt în apă;
- stil realist, pictat, luminos și prietenos: animalul calm (merge, stă, se uită), fără sânge, fără pradă ucisă, fără gura larg deschisă în răget, nimic înfricoșător;
- fundal simplu și deschis la culoare, cu doar un indiciu din mediul în care trăia (plante din epoca lui, apă, nisip);
- fără oameni, fără text, litere, etichete sau logo-uri;
- descrierea are câteva date și un fapt: desenează ANIMALUL corect, nu ilustra faptul;
- format pătrat 1024×1024 la generare (apoi îl comprimi, vezi mai jos), animalul ocupă cam 80% din imagine.

${COMPRIMARE}

Îți dau speciile câte 5, în grupuri numerotate. Fă câte o imagine separată pentru fiecare, apoi comprimarea.`;

const ani = (m) => (m ? `acum ${m[0]}–${m[1]} milioane de ani` : '');
function descriereDino(s) {
  const lung = s.lungime_m ? `${s.lungime_tip === 'anvergura' ? 'anvergura aripilor' : 'lung de'} cam ${s.lungime_m} m` : '';
  const ce = s.dinozaur ? `dinozaur (${s.grup})` : `${s.grup}, NU dinozaur`;
  const parti = [ce, lung, s.perioada, ani(s.mil_ani), (s.continent || []).join(', '), s.hrana, s.arma ? `de remarcat: ${s.arma}` : ''].filter(Boolean);
  return `${s.nume} (${s.id}): ${parti.join('; ')}. ${punct(s.fapte?.[0] || '')}`.trim();
}
function descriereExponat(x, categorii) {
  const cat = categorii.get(x.categorie);
  const date = (x.date || []).map(([l, v]) => `${fara(l)}: ${v}`).join('; ');
  return `${x.nume} (${x.id})${cat ? ` [${fara(cat)}]` : ''}: ${date ? `${punct(date)} ` : ''}${punct(x.fapte?.[0] || '')}`.trim();
}

fs.mkdirSync(IESIRE, { recursive: true });
const rezumat = [];
for (const s of SALI) {
  let lista;
  let descrie;
  if (s.id === 'dinozauri') {
    lista = JSON.parse(fs.readFileSync(path.join(PUB, 'js/dinozauri/specii.json'), 'utf8')).specii;
    descrie = descriereDino;
  } else {
    const d = JSON.parse(fs.readFileSync(path.join(PUB, `js/muzeu/${s.id}.json`), 'utf8'));
    const categorii = new Map(d.categorii);
    lista = d.exponate;
    descrie = (x) => descriereExponat(x, categorii);
  }
  const lipsa = lista.filter((x) => !are(s.id, x.id));
  const grupuri = [];
  for (let i = 0; i < lipsa.length; i += GRUP) grupuri.push(lipsa.slice(i, i + GRUP));
  const corp = grupuri.map((g, k) => {
    const a = k * GRUP + 1;
    const randuri = g.map((x, j) => `${a + j}. ${descrie(x)}`).join('\n');
    return `### Grupul ${k + 1} (${a}–${a + g.length - 1})\n\n\`\`\`\nSala „${s.nume}”, grupul ${k + 1}. Fă imaginile ${a}–${a + g.length - 1}, apoi comprimarea: arhiva „${s.id}-grupul-${k + 1}.zip”.\n\n${randuri}\n\`\`\`\n`;
  }).join('\n');
  const text = `# ${s.icon} ${s.nume}: desenele care lipsesc (${lipsa.length})\n\n`
    + `Sala \`${s.id}\`. Într-un chat nou din ChatGPT: întâi **regula de stil ${s.id === 'dinozauri' ? 'pentru dinozauri' : 'pentru săli'}** din `
    + `[README](README.md), apoi câte un grup pe mesaj. Generat de \`node scripts/prompt-muzeu-poze.mjs\`; exponatele care au deja `
    + 'desen nu apar aici.\n\n' + (lipsa.length ? corp : 'Toate exponatele acestei săli au desen. 🎉\n');
  fs.writeFileSync(path.join(IESIRE, `${s.id}.md`), text);
  rezumat.push([s, lipsa.length, grupuri.length]);
}

const total = rezumat.reduce((n, [, l]) => n + l, 0);
const tabel = rezumat.map(([s, l, g]) => `| ${s.icon} [${s.nume}](${s.id}.md) | ${l} | ${g} |`).join('\n');
fs.writeFileSync(path.join(IESIRE, 'README.md'), `# 🏛️ Muzeul meu: promptul pentru desenele care lipsesc (${total})

Pentru ChatGPT (cu generare de imagini și cu Python/analiză de date pornite). ChatGPT face desenele **și le comprimă**:
640×640, WebP, câte o arhivă ZIP pe grup, cu numele exacte ale fișierelor. Le pun în aplicație cu
\`node scripts/muzeu-importa-poze.mjs <sala> <arhiva.zip>\`; până atunci exponatele apar cu emoji.

| Sala | Desene lipsă | Grupuri de câte ${GRUP} |
|---|---|---|
${tabel}
| **Total** | **${total}** | |

## Pașii

1. Deschide **un chat nou pentru fiecare sală** (stilul rămâne același în toată sala).
2. Trimite întâi **regula de stil** de mai jos (cea pentru săli sau cea pentru dinozauri).
3. Apoi trimite **câte un grup pe mesaj**, din fișierul sălii (blocurile „Grupul 1”, „Grupul 2”…).
4. La fiecare grup, ChatGPT îți dă o arhivă ZIP (ex. \`plante-grupul-3.zip\`). Descarc-o.
5. Dacă o poză nu e bună (subiect greșit, text pe ea, chip de om real), scrie: „Refă imaginea 12, [ce să schimbe],
   apoi comprimă-o la fel și dă-mi doar fișierul ei”.
6. Trimite-mi arhivele (aici, în chat, sau toate odată la final) și le pun în aplicație.

**Dacă ChatGPT spune că nu poate comprima pozele pe care le-a desenat** (nu le vede din Python): descarcă PNG-urile
grupului, încarcă-le înapoi în același chat și scrie: „Comprimă aceste poze după regula de comprimare de la început;
numele fișierelor sunt, în ordine: …” (numele din paranteze ale grupului).

## Regula de stil pentru săli (animale, plante, arheologie, spațiu, roci, satul, invenții)

\`\`\`
${STIL_SALI}
\`\`\`

## Regula de stil pentru dinozauri

\`\`\`
${STIL_DINO}
\`\`\`
`);
console.log(`docs/prompt-muzeu-poze: ${total} desene lipsă în ${rezumat.length} săli`);
for (const [s, l, g] of rezumat) console.log(`  ${s.id}: ${l} (${g} grupuri)`);
