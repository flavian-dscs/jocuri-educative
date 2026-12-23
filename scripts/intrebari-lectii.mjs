// Banca de întrebări pe lecțiile din programă: câte un fișier pentru fiecare lecție (public/intrebari/<id>.json),
// cu cel puțin 50 de întrebări pe fiecare nivel: ușor, normal, greu. Fișierul se încarcă doar când lecția e aleasă.
//
// Formatul: { "id": "1-romana-alfabetul", "titlu": "…", "clasa": 1, "materie": "romana",
//             "usor": [întrebare, …], "normal": […], "greu": […] }
// O întrebare: ["Textul întrebării?", "răspunsul corect", ["greșit 1", "greșit 2", "greșit 3"], "ajutor (opțional)", "🍎 (imagine, opțional)"]
// La CP: 2 variante greșite (3 de ales); la clasele I–IV: 3. „Adevărat / Fals” și „Da / Nu” au una.
//
//   node scripts/intrebari-lectii.mjs verifica [--strict] [fișiere…] → erorile (toate fișierele, dacă nu dai niciunul);
//        cu --strict, și răspunsul corect prea des cel mai lung e eroare (altfel doar ⚠)
//   node scripts/intrebari-lectii.mjs stadiu                 → câte lecții au banca completă, pe clase
//   node scripts/intrebari-lectii.mjs index [--verifica]     → public/intrebari/index.json (ce bănci există și de ce lecții țin)
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RADACINA, 'public/intrebari');
export const NIVELURI = ['usor', 'normal', 'greu'];
export const MINIM = 50;

export async function programa() {
  const lectii = new Map();
  for (const d of ['programe', 'optionale']) {
    const dir = path.join(RADACINA, 'curriculum', d);
    for (const f of (await readdir(dir)).filter((x) => x.endsWith('.json'))) {
      const p = JSON.parse(await readFile(path.join(dir, f), 'utf8'));
      for (const u of p.unitati || []) for (const l of u.lectii || []) lectii.set(l.id, { ...l, clasa: p.clasa, materie: p.materie, optional: d === 'optionale' });
    }
  }
  return lectii;
}

const DOAR_UNA = new Set(['adevărat', 'fals', 'da', 'nu']);
/** Erorile unui fișier (listă goală = e bun). */
// partea maximă de întrebări în care răspunsul corect e cel mai lung (la întâmplare ar fi 25–33%): copilul nu trebuie să-l poată ghici după lungime
const LUNG_MAX = 0.35;

export function verificaBanca(d, nume, lectii, { lungime = false } = {}) {
  const err = [];
  const e = (m) => err.push(`${nume}: ${m}`);
  if (!d || typeof d !== 'object') return [`${nume}: nu e un obiect JSON`];
  if (`${d.id}.json` !== nume) e(`id-ul „${d.id}” nu se potrivește cu numele fișierului`);
  const l = lectii?.get(d.id);
  if (lectii && !l) e(`lecția „${d.id}” nu e în programă (curriculum/)`);
  if (l && d.clasa !== l.clasa) e(`clasa ${d.clasa} ≠ ${l.clasa} din programă`);
  const cp = d.clasa === 0;
  const vazute = new Map();
  for (const n of NIVELURI) {
    const lista = d[n];
    if (!Array.isArray(lista)) {
      e(`lipsește nivelul „${n}”`);
      continue;
    }
    if (lista.length < MINIM) e(`${n}: doar ${lista.length} întrebări (minim ${MINIM})`);
    lista.forEach((q, i) => {
      const unde = `${n}[${i}]`;
      if (!Array.isArray(q) || q.length < 3) return e(`${unde}: trebuie [întrebare, corect, [greșite], ajutor?, imagine?]`);
      const [txt, corect, gresite, ajutor, imagine] = q;
      if (typeof txt !== 'string' || txt.trim().length < 3 || txt.length > 260) e(`${unde}: întrebarea lipsește sau e prea lungă`);
      if (typeof corect !== 'string' || !corect.trim()) e(`${unde}: răspunsul corect lipsește`);
      if (!Array.isArray(gresite) || gresite.some((g) => typeof g !== 'string' || !g.trim())) return e(`${unde}: variantele greșite trebuie să fie o listă de texte`);
      const cate = cp ? 2 : 3;
      const binar = DOAR_UNA.has(String(corect).toLowerCase()) && gresite.length === 1 && DOAR_UNA.has(gresite[0].toLowerCase());
      if (!binar && gresite.length !== cate) e(`${unde}: ${gresite.length} variante greșite (trebuie ${cate}${cp ? ' la CP' : ''})`);
      if (gresite.map((g) => g.trim().toLowerCase()).includes(String(corect).trim().toLowerCase())) e(`${unde}: răspunsul corect apare și printre cele greșite`);
      if (new Set(gresite.map((g) => g.trim().toLowerCase())).size !== gresite.length) e(`${unde}: variante greșite repetate`);
      if (ajutor != null && typeof ajutor !== 'string') e(`${unde}: ajutorul trebuie să fie text`);
      if (imagine != null && typeof imagine !== 'string') e(`${unde}: imaginea trebuie să fie text (emoji)`);
      if (/[şţŞŢ]/.test(JSON.stringify(q))) e(`${unde}: „ş/ţ” cu sedilă (scrie ș, ț cu virgulă)`);
      const cheie = `${String(txt).trim().toLowerCase()}|${String(corect).trim().toLowerCase()}`;
      if (vazute.has(cheie)) e(`${unde}: aceeași întrebare ca la ${vazute.get(cheie)}`);
      else vazute.set(cheie, unde);
    });
    // copilul nu trebuie să ghicească după lungime: răspunsul corect să nu fie mereu cel mai lung
    const cuVariante = lista.filter((q) => Array.isArray(q) && Array.isArray(q[2]) && q[2].length >= 2);
    const lung = cuVariante.filter((q) => String(q[1]).trim().length > Math.max(...q[2].map((g) => String(g).trim().length))).length;
    if (lungime && cuVariante.length >= 20 && lung / cuVariante.length > LUNG_MAX) e(`${n}: răspunsul corect e cel mai lung în ${Math.round((100 * lung) / cuVariante.length)}% din întrebări (maxim ${Math.round(100 * LUNG_MAX)}%): fă variantele greșite la fel de lungi`);
  }
  return err;
}

// materia din programă → materia din jocuri
const LIMBI = new Set(['engleza', 'franceza', 'germana', 'spaniola', 'italiana']);
export const MATERIE_JOC = { 'limba-moderna': 'engleza', 'educatie-fizica': 'sport', 'joc-miscare': 'sport' };

/** Indexul citit de jocuri: lecțiile cu bancă (clasa, materia din joc) și legătura lecțiilor animate / din catalog cu ele. */
export async function construiesteIndex() {
  const lectii = await programa();
  // doar băncile fără greșeli ajung în joc
  const gata = new Set();
  for (const f of await fisiere([])) {
    try {
      if (!verificaBanca(JSON.parse(await readFile(f, 'utf8')), path.basename(f), lectii).length) gata.add(path.basename(f, '.json'));
    } catch {}
  }
  const L = {};
  for (const id of [...gata].sort()) {
    const l = lectii.get(id);
    if (l) L[id] = [l.clasa, MATERIE_JOC[l.materie] || l.materie];
  }
  const leg = {};
  const DA = path.join(RADACINA, 'public/js/lectii-animate');
  const { LISTA } = await import(pathToFileURL(path.join(DA, 'index.mjs')));
  for (const f of LISTA) {
    const { LECTIE: a } = await import(pathToFileURL(path.join(DA, `${f}.mjs`)));
    const p = (a.programa || []).filter((x) => L[x]);
    if (!p.length) continue;
    for (const cheie of [a.id, a.catalog].filter(Boolean)) leg[cheie] = [...new Set([...(leg[cheie] || []), ...p])].sort();
    // „limba modernă” din programă e predată în limba lecției animate (engleză, franceză, germană, spaniolă sau italiană): banca merge la jocurile acelei limbi
    if (LIMBI.has(a.materie)) for (const x of p) if (lectii.get(x)?.materie === 'limba-moderna') L[x][1] = a.materie;
  }
  const ordonat = Object.fromEntries(Object.entries(leg).sort(([a], [b]) => (a < b ? -1 : 1)));
  return { lectii: L, leg: ordonat };
}

async function fisiere(lista) {
  if (lista.length) return lista.map((f) => path.resolve(f));
  return (await readdir(DOSAR).catch(() => [])).filter((f) => f.endsWith('.json') && f !== 'index.json').map((f) => path.join(DOSAR, f));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [comanda, ...rest] = process.argv.slice(2);
  const lectii = await programa();
  if (comanda === 'verifica') {
    let rele = 0;
    const strict = rest.includes('--strict'); // și verificarea lungimii (răspunsul corect să nu fie mereu cel mai lung)
    const toate = await fisiere(rest.filter((x) => x !== '--strict'));
    for (const f of toate) {
      let d;
      try {
        d = JSON.parse(await readFile(f, 'utf8'));
      } catch (x) {
        console.log(`${path.basename(f)}: JSON greșit (${x.message})`);
        rele++;
        continue;
      }
      const er = verificaBanca(d, path.basename(f), lectii, { lungime: true }).filter((m) => strict || !m.includes('cel mai lung'));
      const avert = strict ? [] : verificaBanca(d, path.basename(f), lectii, { lungime: true }).filter((m) => m.includes('cel mai lung'));
      if (avert.length) console.log(avert.map((m) => `⚠ ${m}`).join('\n'));
      if (er.length) rele++, console.log(er.slice(0, 12).join('\n') + (er.length > 12 ? `\n… și încă ${er.length - 12}` : ''));
    }
    console.log(`${toate.length - rele} din ${toate.length} fișiere sunt bune`);
    process.exit(rele ? 1 : 0);
  } else if (comanda === 'stadiu') {
    const gata = new Set((await fisiere([])).map((f) => path.basename(f, '.json')));
    const per = {};
    for (const l of lectii.values()) {
      const k = `${l.optional ? 'opțional ' : ''}clasa ${l.clasa}`;
      per[k] ||= [0, 0];
      per[k][1]++;
      if (gata.has(l.id)) per[k][0]++;
    }
    for (const [k, [a, b]] of Object.entries(per).sort()) console.log(`${k}: ${a} din ${b}`);
  } else if (comanda === 'index') {
    const text = JSON.stringify(await construiesteIndex()) + '\n';
    const f = path.join(DOSAR, 'index.json');
    if (rest.includes('--verifica')) {
      if ((await readFile(f, 'utf8').catch(() => '')) !== text) {
        console.error('public/intrebari/index.json nu e la zi: rulează node scripts/intrebari-lectii.mjs index');
        process.exit(1);
      }
      console.log('index.json e la zi');
    } else {
      const { writeFile } = await import('node:fs/promises');
      await writeFile(f, text);
      const d = JSON.parse(text);
      console.log(`index.json: ${Object.keys(d.lectii).length} bănci, ${Object.keys(d.leg).length} legături, ${text.length} octeți`);
    }
  } else console.log('folosire: verifica [fișiere…] | stadiu | index [--verifica]');
}
