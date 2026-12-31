// Planșa pictogramelor: fiecare emoji dat (sau toate dintr-un fișier) desenat ca pictogramă, într-un PNG.
// Folosire: node scripts/pictograme-plansa.mjs <iesire.png> [--fisier public/js/ilustratii/pictograme-corp.mjs] [--emoji "😊 👂 🧼"]
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pictograma } from '../public/js/ilustratii/pictograma.mjs';

const arg = (n) => process.argv.find((a, i) => process.argv[i - 1] === n);
const iesire = process.argv[2] || 'pictograme.png';
let lista = (arg('--emoji') || '').split(/\s+/).filter(Boolean);
if (arg('--fisier')) lista = [...lista, ...Object.keys((await import(pathToFileURL(path.resolve(arg('--fisier'))).href)).default)];
const celule = lista.map((e) => {
  const s = pictograma(e);
  return `<div class="c">${s || '<div class="gol">—</div>'}<b>${e}</b></div>`;
});
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;font:13px sans-serif;display:flex;flex-wrap:wrap;gap:6px;padding:6px;width:1100px;background:#fff}
.c{width:100px;text-align:center;background:#f6f1e6;border-radius:12px;padding:4px}.c svg{width:88px;height:88px}.gol{height:88px;line-height:88px;color:#c00}</style>${celule.join('')}
<script type="module">document.querySelectorAll('svg.picto').forEach((svg)=>{const b=svg.querySelector('.picto-g').getBBox();if(!b.width)return;const l=Math.max(b.width,b.height)*1.1;svg.setAttribute('viewBox',[b.x+b.width/2-l/2,b.y+b.height/2-l/2,l,l].join(' '))});</script>`;
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1110, height: 300 } });
await pg.setContent(html);
await pg.waitForTimeout(300);
await pg.screenshot({ path: iesire, fullPage: true });
await b.close();
console.log(`pictograme: ${iesire} · ${lista.length} · fără desen: ${lista.filter((e) => !pictograma(e)).join(' ') || '—'}`);
