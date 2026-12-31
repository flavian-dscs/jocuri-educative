// Planșa de verificare a pieselor de ilustrație: toate piesele dintr-un fișier, în mai multe stări, într-o imagine PNG.
// Folosire: node scripts/ilustratii-plansa.mjs public/js/ilustratii/piese/<fisier>.mjs <iesire.png> [--doar 🦔,🐻]
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { createRequire } from 'node:module';
import { STIL } from '../public/js/ilustratii/desen.mjs';

const [fis, iesire = 'plansa.png'] = process.argv.slice(2);
const doar = (process.argv.find((a, i) => process.argv[i - 1] === '--doar') || '').split(',').filter(Boolean);
if (!fis) { console.error('folosire: node scripts/ilustratii-plansa.mjs <fisier.mjs> <iesire.png>'); process.exit(1); }
const piese = (await import(pathToFileURL(path.resolve(fis)).href)).default;

const STARI = { personaj: [{}, { ochi: 'grei' }, { poza: 'doarme', ochi: 'inchisi' }, { fata: 'mirat', v: 3 }], obiect: [{}], cer: [{}] };
const celule = [];
let erori = 0;
for (const [em, p] of Object.entries(piese)) {
  if (doar.length && !doar.includes(em)) continue;
  for (const o of STARI[p.tip] || [{}]) {
    let svg = '';
    try { svg = p.desen({ ...o }); } catch (e) { erori++; svg = `<text y="-40" font-size="10" fill="red" text-anchor="middle">EROARE ${String(e.message).slice(0, 40)}</text>`; }
    const s = p.tip === 'cer' ? 1.2 : Math.min(1.25, 100 / Math.max(20, p.h || 100));
    const y = p.tip === 'cer' ? 62 : 118;
    celule.push(`<div class="c"><svg viewBox="0 0 130 130"><rect width="130" height="130" fill="${p.tip === 'cer' ? '#1d2f63' : '#e9e2d0'}"/><line x1="0" y1="118" x2="130" y2="118" stroke="#0002"/><g transform="translate(65 ${y}) scale(${s})">${svg}</g></svg><b>${em} ${p.nume || ''}${o.poza || o.ochi || o.fata ? ' · ' + (o.poza || o.ochi || o.fata) : ''}</b></div>`);
  }
}
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;font:11px sans-serif;display:flex;flex-wrap:wrap;gap:4px;padding:4px;width:1100px}.c{width:130px}.c svg{width:130px;height:130px;display:block}b{display:block;font-weight:500;white-space:nowrap;overflow:hidden}</style><svg width="0" height="0" style="position:absolute">${STIL}</svg>${celule.join('')}`;

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1110, height: 400 } });
await pg.setContent(html);
await pg.waitForTimeout(400);
await pg.screenshot({ path: iesire, fullPage: true });
await b.close();
console.log(`planșă: ${iesire} · ${celule.length} celule · ${Object.keys(piese).length} piese${erori ? ` · ${erori} ERORI` : ''}`);
