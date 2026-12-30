// 🌐 Cât din interfață e tradus, pe fiecare limbă și pe loturi de lucru (catalogul: public/js/limba/catalog.json).
//
//   node scripts/limbi-acoperire.mjs                      → procentele pe limbă și pe loturi
//   node scripts/limbi-acoperire.mjs hu --lot D2          → textele netraduse ale lotului D2, ca JSON de completat
//                                                          ({ "text românesc": "" }; fișierele în "_fisiere")
//   node scripts/limbi-acoperire.mjs hu --pune lot.json   → pune traducerile din lot.json în hu.json (verificate:
//                                                          locurile {n} și emoji-urile păstrate, doar chei din catalog)
// Loturile sunt pe grupe de fișiere, ca mai mulți traducători să lucreze deodată fără să se calce pe picioare.
// Dicționarele se scriu mereu în ordinea catalogului (îmbinările în git rămân curate).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public/js/limba');
const v = (re) => (f) => re.test(f);
/** Loturile de traducere: primul care se potrivește cu primul fișier al textului. */
export const LOTURI = [
  ['A', 'serverul: mesajele de eroare', (f) => f === 'server'],
  ['B', 'familia: js/familie.js', (f) => f === 'js/familie.js'],
  ['C', 'portalul grădiniței și al after-school-ului (js/centru)', v(/^js\/(centru|gradinita|after-school)\//)],
  ['D1', 'școala: administrare și înscriere', v(/^js\/views\/(platform|licente|scoli-gratuite|primii|primii-admin|inscriere-scoala|invita|utilizare|jurnal-tabel|export-elevi|asistent-intrebari)\.js$/)],
  ['D2', 'școala: evaluări și rapoarte', v(/^js\/views\/(evaluare|evaluare-nationala|evaluare-finala|raport|raport-cp|raport-en|raport-ir|raport-invatare|raport-zilnic|remediere|literatie|greseli|fisa|recap|saptamana|sedinta|diplome|rapoarte)\.js$/)],
  ['D3', 'școala: biroul și contabilitatea', v(/^js\/views\/(birou|secretariat|alop|cab|opme|forexebug|edusal|pco|calendar-director|adeverinta)\.js$/)],
  ['D4', 'școala: clasa și predarea (restul paginilor)', v(/^js\/views\//)],
  ['E', 'jocurile și modulele comune (js/*.js, piese, expediție, sezon)', (f) => /^js\//.test(f) && !/^js\/mici\//.test(f) && !['js/app.js', 'js/ui.js', 'js/api.js'].includes(f) && !f.startsWith('js/limba/')],
  ['F', 'comune (cadrul, autentificarea, ui.js), cei mici (js/mici), paginile HTML', () => true],
];
export const lotul = (fisiere) => LOTURI.find(([, , t]) => t(fisiere[0]))[0];

export const limbi = () => fs.readdirSync(DIR).filter((f) => /^[a-z]{2}\.json$/.test(f)).map((f) => f.slice(0, 2)).sort();
const catalog = () => JSON.parse(fs.readFileSync(path.join(DIR, 'catalog.json'), 'utf8')).texte;
const dictionar = (cod) => (fs.existsSync(path.join(DIR, `${cod}.json`)) ? JSON.parse(fs.readFileSync(path.join(DIR, `${cod}.json`), 'utf8')) : {});

export function acoperire() {
  const texte = catalog();
  const chei = Object.keys(texte);
  const out = {};
  for (const cod of limbi()) {
    const d = dictionar(cod);
    const loturi = {};
    let traduse = 0;
    for (const k of chei) {
      const l = (loturi[lotul(texte[k])] ||= { total: 0, traduse: 0 });
      l.total++;
      if (d[k]) { l.traduse++; traduse++; }
    }
    out[cod] = { total: chei.length, traduse, procent: Math.round((1000 * traduse) / chei.length) / 10, loturi, inPlus: Object.keys(d).filter((k) => !(k in texte)) };
  }
  return out;
}

const locuri = (s) => [...String(s).matchAll(/\{(\d+)\}/g)].map((m) => m[1]).sort().join();
const emoji = (s) => [...String(s).matchAll(/\p{Extended_Pictographic}/gu)].map((m) => m[0]).sort().join();

/** Pune traducerile unui lot în dicționar; întoarce { puse, respinse: [motive] }. */
export function pune(cod, lot) {
  const texte = catalog();
  const d = dictionar(cod);
  const respinse = [];
  let puse = 0;
  for (const [ro, tr] of Object.entries(lot)) {
    if (ro.startsWith('_') || typeof tr !== 'string' || !tr.trim()) continue;
    if (!(ro in texte)) respinse.push(`nu e în catalog: „${ro}”`);
    else if (locuri(ro) !== locuri(tr)) respinse.push(`locurile {n} diferă: „${ro}” → „${tr}”`);
    else if (emoji(ro) !== emoji(tr)) respinse.push(`emoji-urile diferă: „${ro}” → „${tr}”`);
    else { d[ro] = tr; puse++; }
  }
  const ordine = new Map(Object.keys(texte).map((k, i) => [k, i]));
  const sortat = Object.fromEntries(Object.keys(d).sort((a, b) => (ordine.get(a) ?? 1e9) - (ordine.get(b) ?? 1e9)).map((k) => [k, d[k]]));
  // o pereche pe rând (ca dicționarele de acum): îmbinările în git rămân curate
  fs.writeFileSync(path.join(DIR, `${cod}.json`), `{\n${Object.entries(sortat).map(([k, t]) => `${JSON.stringify(k)}: ${JSON.stringify(t)}`).join(',\n')}\n}\n`);
  return { puse, respinse };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv.slice(2);
  const cod = arg.find((x) => /^[a-z]{2}$/.test(x));
  const dupa = (o) => (arg.includes(o) ? arg[arg.indexOf(o) + 1] : null);
  if (cod && dupa('--lot')) {
    const id = dupa('--lot');
    const texte = catalog();
    const d = dictionar(cod);
    const lista = Object.keys(texte).filter((k) => lotul(texte[k]) === id && !d[k]);
    const out = { _limba: cod, _lot: id, _fisiere: [...new Set(lista.map((k) => texte[k][0]))], ...Object.fromEntries(lista.map((k) => [k, ''])) };
    process.stdout.write(`${JSON.stringify(out, null, 1)}\n`);
  } else if (cod && dupa('--pune')) {
    const r = pune(cod, JSON.parse(fs.readFileSync(dupa('--pune'), 'utf8')));
    console.log(`${cod}: ${r.puse} traduceri puse${r.respinse.length ? `, ${r.respinse.length} respinse:` : '.'}`);
    for (const m of r.respinse) console.log(`  ${m}`);
    if (r.respinse.length) process.exitCode = 1;
  } else {
    for (const [c, r] of Object.entries(acoperire())) {
      console.log(`${c}: ${r.traduse} din ${r.total} texte (${r.procent}%)${r.inPlus.length ? ` · ${r.inPlus.length} chei care nu mai sunt în catalog` : ''}`);
      for (const [id, nume] of LOTURI) { const x = r.loturi[id] || { total: 0, traduse: 0 }; console.log(`    ${id.padEnd(3)} ${String(x.traduse).padStart(5)} / ${String(x.total).padEnd(5)} ${nume}`); }
    }
  }
}
