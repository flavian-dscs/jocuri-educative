// Generează vocile personajelor pentru o lecție animată, cu ElevenLabs.
// Fișierele audio se salvează în public/audio/lectii/<lecție>/ și se publică odată cu site-ul,
// deci copiii nu au nevoie de ElevenLabs: aud aceleași voci pe orice telefon, tabletă sau calculator.
//
// Cheia ElevenLabs NU stă în cod: fie e salvată în setările mediului (secret de rețea pentru
// api.elevenlabs.io, adăugat automat la cereri), fie în variabila ELEVENLABS_API_KEY.
//
//   node scripts/voci-lectie.mjs voci                       → vocile din cont (cu id)
//   node scripts/voci-lectie.mjs cauta [femeie|barbat|copil] → voci în română din biblioteca publică
//   node scripts/voci-lectie.mjs mostra <voce_id> "text"    → o mostră în scratch, de ascultat
//   node scripts/voci-lectie.mjs genereaza --lectie <id> [--proba]   → vocile unei lecții (profesorul = mascota materiei)
//   node scripts/voci-lectie.mjs toate [--proba]                     → vocile tuturor lecțiilor din index.mjs (și ale variantelor Complete)
//   (varianta Completă a unei lecții: --lectie <id>-complet; vocile ei stau în dosarul public/audio/lectii/<id>-complet/)
//   (opțional: --B <voce> --CM <voce> --CF <voce> --model eleven_multilingual_v2, ca să schimbi vocile)
//
//   node scripts/voci-lectie.mjs genereaza --lectie <id> --din <dosar> [--lista lipsa.json]
//       → fără API: ia vocile din <dosar>/<cheie>.mp3 (generate prin MCP-ul ElevenLabs, la jumătate de preț);
//         ce lipsește scrie în lipsa.json ({ cheie, voce, model, text, setari, limba }), de generat prin MCP
//         și pus în <dosar> cu `node scripts/voci-lectie.mjs importa <dosar> <cheie>=<url> ...`. Se rulează din nou
//         până nu mai lipsește nimic (replicile scurte refăcute după transcriere apar ca încercări noi).
//
// La „genereaza”: replicile deja generate (același text, aceeași voce) nu se mai plătesc a doua oară.
//
// Limbile străine: o lecție cu LECTIE.limba („fr”, „de”, „en”) și lista STRAINE (cuvintele străine din replici)
// are replicile tăiate în bucăți: româna cu modelul obișnuit, cuvintele străine cu aceeași voce, dar cu limba
// fixată (eleven_turbo_v2_5 + language_code), ca „Bonjour” să sune franțuzește, nu românește.
// Bucățile se lipesc cu ffmpeg într-un singur fișier pe replică.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://api.elevenlabs.io';
// Fără cheie în mediu, trimitem un înlocuitor: proxy-ul mediului pune cheia adevărată.
const CHEIE = process.env.ELEVENLABS_API_KEY || 'cheia-din-setarile-mediului';

async function cere(cale, optiuni = {}) {
  const r = await fetch(API + cale, { ...optiuni, headers: { 'xi-api-key': CHEIE, ...(optiuni.headers || {}) } });
  if (!r.ok) {
    const text = (await r.text()).slice(0, 300);
    // abonamentul ElevenLabs și-a terminat caracterele din luna aceasta
    if (/quota_exceeded|exceeds your quota|character_limit/i.test(text)) throw Object.assign(new Error(`LIMITA: ${text}`), { limita: true });
    throw new Error(`${r.status} ${cale}: ${text}`);
  }
  return r;
}

function argumente(lista) {
  const a = {};
  for (let i = 0; i < lista.length; i++) if (lista[i].startsWith('--')) a[lista[i].slice(2)] = lista[i + 1] && !lista[i + 1].startsWith('--') ? lista[++i] : true;
  return a;
}

const SETARI = {
  B: { stability: 0.5, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 0.92 },
  C: { stability: 0.4, similarity_boost: 0.8, style: 0.4, use_speaker_boost: true, speed: 1.0 },
};

// Modul „--din”: vocile vin dintr-un dosar (generate prin MCP), nu din API.
let DIN = null;
const LIPSA = new Map();
const cheieMcp = (o) => createHash('sha1').update(JSON.stringify(o)).digest('hex').slice(0, 16);
async function ttsDin(voce, text, model, setari, { limba = 'ro', incercare = 1 } = {}) {
  const job = { voce, model, text: text.replace(/\bKooli\b/g, 'Kuli'), setari, ...(model === 'eleven_multilingual_v2' ? {} : { limba }), ...(incercare > 1 ? { incercare } : {}) };
  const cheie = cheieMcp(job);
  try {
    return await readFile(path.join(DIN, cheie + '.mp3'));
  } catch {
    LIPSA.set(cheie, { cheie, ...job });
    throw Object.assign(new Error('lipsă ' + cheie), { lipsa: true });
  }
}

async function tts(voce, text, model, setari, optiuni = {}) {
  if (DIN) return ttsDin(voce, text, model, setari, optiuni);
  const { limba = 'ro', inainte, dupa } = optiuni;
  const r = await cere(`/v1/text-to-speech/${voce}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({
      text: text.replace(/\bKooli\b/g, 'Kuli'), // numele asistentului se rostește „Kuli”
      model_id: model,
      voice_settings: setari,
      ...(model === 'eleven_multilingual_v2' ? (/\d/.test(text) ? { apply_text_normalization: 'on' } : {}) : { language_code: limba }),
      ...(inainte ? { previous_text: inainte } : {}),
      ...(dupa ? { next_text: dupa } : {}),
    }),
  });
  return Buffer.from(await r.arrayBuffer());
}

const MODEL_STRAIN = 'eleven_turbo_v2_5';
/** Taie replica în bucăți: [{ text, strain }]. Semnele dintre două cuvinte străine rămân cu cel străin. */
function bucati(text, straine) {
  if (!straine?.length) return [{ text, strain: false }];
  const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]");
  const re = new RegExp(`(?<!\\p{L})(${[...straine].sort((a, b) => b.length - a.length).map(esc).join('|')})(?!\\p{L})`, 'giu');
  const out = [];
  let i = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > i) out.push({ text: text.slice(i, m.index), strain: false });
    out.push({ text: m[0], strain: true });
    i = m.index + m[0].length;
  }
  if (i < text.length) out.push({ text: text.slice(i), strain: false });
  // bucățile fără litere (spații, virgule, semne) se lipesc de cea de dinainte
  const lipite = [];
  for (const b of out) {
    if (!/\p{L}|\d/u.test(b.text) && lipite.length) lipite[lipite.length - 1].text += b.text;
    else if (lipite.length && lipite[lipite.length - 1].strain === b.strain) lipite[lipite.length - 1].text += b.text;
    else lipite.push({ ...b });
  }
  return lipite.map((b) => ({ ...b, text: b.text.trim() })).filter((b) => b.text);
}

/** O replică cu bucăți în două limbi: fiecare bucată separat, apoi lipite într-un mp3. */
async function ttsMixt(voce, parti, model, setari, limba) {
  if (parti.length === 1 && !parti[0].strain) return tts(voce, parti[0].text, model, setari);
  const { mkdtemp, rm } = await import('node:fs/promises');
  const { execFileSync } = await import('node:child_process');
  const os = await import('node:os');
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'voce-'));
  try {
    const fisiere = [];
    if (DIN) {
      // în modul „--din” verificăm toate bucățile, ca lista lipsurilor să le cuprindă pe toate dintr-o trecere
      let lipsa = null;
      for (const b of parti) await tts(voce, b.text, b.strain ? MODEL_STRAIN : model, setari, { limba }).catch((e) => { if (!e.lipsa) throw e; lipsa = e; });
      if (lipsa) throw lipsa;
    }
    for (const [k, b] of parti.entries()) {
      const opt = DIN ? { limba } : { limba, inainte: parti.slice(0, k).map((x) => x.text).join(' ') || undefined, dupa: parti.slice(k + 1).map((x) => x.text).join(' ') || undefined };
      const audio = b.strain ? await tts(voce, b.text, MODEL_STRAIN, setari, opt) : await tts(voce, b.text, model, setari, opt);
      const f = path.join(tmp, `${k}.mp3`);
      await writeFile(f, audio);
      fisiere.push(f);
    }
    const iesire = path.join(tmp, 'tot.mp3');
    const intrari = fisiere.flatMap((f) => ['-i', f]);
    const filtru = `${fisiere.map((_, k) => `[${k}:a]`).join('')}concat=n=${fisiere.length}:v=0:a=1`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...intrari, '-filter_complex', filtru, '-ar', '44100', '-ac', '1', '-b:a', '64k', iesire]);
    return await readFile(iesire);
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}

// Variantele de răspuns sunt replici foarte scurte („Doi.”, „masă.”), pe care vocea le mai încurcă: le ascultăm
// o dată cu transcrierea ElevenLabs și le refacem (de cel mult 3 ori) dacă nu se aude ce trebuie.
const simplu = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
function distanta(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = t;
    }
  }
  return d[b.length];
}
async function seAude(audio, text, C) {
  try {
    const fd = new FormData();
    fd.append('model_id', 'scribe_v1');
    fd.append('language_code', 'ro');
    fd.append('file', new Blob([audio], { type: 'audio/mpeg' }), 'v.mp3');
    const auzit = (await (await cere('/v1/speech-to-text', { method: 'POST', body: fd })).json()).text || '';
    // cifrele în cuvinte, de ambele părți; „două”/„o” = „doi”/„unu” (genul nu contează aici)
    const norm = (x) => simplu(String(x).replace(/(\d):00\b/g, '$1').replace(/\bcm\b/g, 'centimetri').replace(/\bkg\b/g, 'kilograme').replace(/\d+/g, (n) => C.inCuvinte(Number(n)))).replace(/doua/g, 'doi').replace(/una/g, 'unu');
    const a = norm(text);
    const b = norm(auzit);
    return { ok: a === b || distanta(a, b) <= Math.max(1, Math.floor(a.length / 6)), auzit };
  } catch (e) {
    if (e.limita) throw e;
    return { ok: true, auzit: '?' }; // fără transcriere: păstrăm ce avem
  }
}
const SCURT = 24;
// Pauza dintre replicile unui lot (generare MCP cu mai multe replici deodată), după care tăiem audio-ul.
const PAUZA = ' <break time="1.5s"/> '; // replicile până la atâtea caractere se verifică

const [comanda, ...rest] = process.argv.slice(2);

// Replicile foarte scurte, fără diacritice (variantele de răspuns: „car.”, „pat.”, „con.”, literele, silabele):
// modelul multilingv nu ține cont de limbă și le citește uneori englezește. Le facem cu modelul care
// respectă limba (eleven_turbo_v2_5 + language_code „ro”), cu aceeași voce.
const DIACRITICE_RO = /[ăâîșțşţ]/i;
function scurtaFaraDiacritice(text) {
  if (DIACRITICE_RO.test(text) || /\d/.test(text)) return false;
  const cuvinte = text.replace(/[^\p{L}\s]/gu, ' ').trim().split(/\s+/).filter(Boolean);
  return cuvinte.length > 0 && cuvinte.length <= 2;
}

async function genereaza(id, a) {
  const model = a.model || 'eleven_multilingual_v2';
  const C = await import('../public/js/lectii-animate/comun.mjs');
  const M = await import(`../public/js/lectii-animate/${id}.mjs`);
  const voci = { B: a.B || C.VOCI_MASCOTE[M.LECTIE.mascota], CM: a.CM || C.VOCE_BAIAT, CF: a.CF || C.VOCE_FATA };
  const dosar = path.join(RADACINA, 'public/audio/lectii', M.LECTIE.id);
  await mkdir(dosar, { recursive: true });
  const harta = {};
  let noi = 0, caractere = 0;
  const limba = M.LECTIE.limba;
  // vocile de dinainte (literele încă nerostite românește): rămân folosite până se înregistrează replica nouă
  const hartaVeche = await readFile(path.join(dosar, 'voci.json'), 'utf8').then(JSON.parse, () => ({}));
  const pastreazaVechea = (cine, text, vechi = []) => {
    for (const v of vechi) {
      const f = v !== text && hartaVeche[`${cine}|${v}`];
      if (f) harta[`${cine}|${v}`] = f;
    }
  };
  for (const { cine, text, vechi } of C.replici(M)) {
    const voce = voci[cine];
    const parti = limba ? bucati(text, M.STRAINE) : [{ text, strain: false }];
    const mixt = parti.some((b) => b.strain);
    const fixatRo = !mixt && scurtaFaraDiacritice(text);
    const modelR = fixatRo ? MODEL_STRAIN : model;
    const optR = fixatRo ? { limba: 'ro' } : {};
    const fisier = createHash('sha1').update(`${voce}|${modelR}|${text}${mixt ? `|${limba}|${MODEL_STRAIN}|${JSON.stringify(parti)}` : ''}${fixatRo ? '|ro' : ''}`).digest('hex').slice(0, 14) + (/\bKooli\b/.test(text) ? 'k' : '') + '.mp3';
    harta[`${cine}|${text}`] = fisier;
    const unde = path.join(dosar, fisier);
    if (await access(unde).then(() => true, () => false)) continue;
    if (a.proba) {
      pastreazaVechea(cine, text, vechi);
      noi++, (caractere += text.length);
      if (a.arata && mixt) console.log(`  ${cine}  ${parti.map((b) => (b.strain ? `[${b.text}]` : b.text)).join(' ')}`);
      continue;
    }
    let audio;
    try {
      audio = mixt ? await ttsMixt(voce, parti, model, SETARI[cine[0]], limba) : await tts(voce, text, modelR, SETARI[cine[0]], optR);
      // ultima încercare: cu propoziția de dinainte ca „context” (nu se aude, dar ajută vocea să spună cuvântul scurt românește)
      // (prin MCP nu există „context”: a treia și a patra încercare sunt doar mai stabile)
      for (let n = 1; !mixt && text.length <= SCURT && simplu(text).length > 1 && n <= 4; n++) {
        const v = await seAude(audio, text, C);
        if (v.ok) break;
        if (n === 4) {
          console.log(`  ⚠ „${text}” tot nu se aude bine („${v.auzit}”): rămâne așa, de ascultat`);
          break;
        }
        console.log(`  ↻ „${text}” s-a auzit „${v.auzit}”, îl refac`);
        audio = await tts(voce, text, modelR, n >= 3 ? { ...SETARI[cine[0]], stability: 0.75, style: 0.1 } : SETARI[cine[0]], { ...optR, ...(n === 3 ? { inainte: 'Răspunsul este:' } : {}), incercare: n + 1 });
      }
    } catch (e) {
      if (!e.lipsa) throw e;
      delete harta[`${cine}|${text}`];
      pastreazaVechea(cine, text, vechi);
      continue;
    }
    await writeFile(unde, audio);
    noi++, (caractere += text.length);
    process.stdout.write(`✓ ${id} ${cine}  ${mixt ? parti.map((b) => (b.strain ? `[${b.text}]` : b.text)).join(' ') : text}`.slice(0, 160) + '\n');
  }
  if (!a.proba) {
    await writeFile(path.join(dosar, 'voci.json'), JSON.stringify(harta, null, 1) + '\n');
    // fișierele care nu mai sunt folosite (text schimbat) se șterg
    const { readdir, unlink } = await import('node:fs/promises');
    const folosite = new Set(Object.values(harta));
    for (const f of await readdir(dosar)) if (f.endsWith('.mp3') && !folosite.has(f)) await unlink(path.join(dosar, f));
  }
  console.log(`${id}: ${noi} replici noi, ${caractere} caractere. Total replici: ${Object.keys(harta).length}.`);
  return caractere;
}

if (comanda === 'voci') {
  const { voices } = await (await cere('/v2/voices?page_size=100')).json();
  for (const v of voices) console.log(`${v.voice_id}  ${v.name}  ·  ${Object.values(v.labels || {}).join(', ')}`);
} else if (comanda === 'cauta') {
  const gen = { femeie: '&gender=female', barbat: '&gender=male', copil: '&age=young' }[rest[0]] || '';
  const { voices } = await (await cere(`/v1/shared-voices?page_size=40&language=ro${gen}`)).json();
  for (const v of voices) console.log(`${v.voice_id}  ${v.name}  ·  ${[v.gender, v.age, v.accent, v.use_case].filter(Boolean).join(', ')}  ·  ${v.preview_url || ''}`);
} else if (comanda === 'mostra') {
  const [voce, text = 'Bună! Eu sunt Cifo. Azi învățăm un truc grozav: cum adunăm când trecem peste zece.'] = rest;
  const a = argumente(rest.slice(2));
  const iesire = a.iesire || path.join(process.env.TMPDIR || '/tmp', `mostra-${voce}.mp3`);
  await writeFile(iesire, await tts(voce, text, a.model || 'eleven_multilingual_v2', SETARI.B));
  console.log(iesire);
} else if (comanda === 'loturi') {
  // loturi <iesire.json> <lipsa.json> ... [--max 12] [--reincercari]  → replicile lipsă, grupate pe voce și setări, câte cel
  // mult --max într-o singură generare MCP (despărțite de pauze lungi), ca să nu facem câte un apel pentru fiecare replică.
  // Cu --reincercari intră și replicile care trebuie refăcute (au propria cheie, deci nu se amestecă cu prima încercare).
  const [iesire, ...fis] = rest.filter((x, i, l) => !x.startsWith('--') && !(l[i - 1] || '').startsWith('--'));
  const a = argumente(rest);
  const max = Number(a.max) || 12;
  const grupe = new Map();
  for (const f of fis) for (const j of JSON.parse(await readFile(f, 'utf8'))) {
    if (j.incercare && !a.reincercari) continue;
    // bucățile străine (cuvintele englezești, cu modelul lor și limba fixată) intră în loturi separate, după limbă
    const g = JSON.stringify([j.voce, j.model, j.setari, j.limba || null]);
    if (!grupe.has(g)) grupe.set(g, new Map());
    grupe.get(g).set(j.cheie, j);
  }
  const loturi = [];
  for (const [g, jobs] of grupe) {
    const [voce, model, setari, limba] = JSON.parse(g);
    const l = [...jobs.values()];
    for (let i = 0; i < l.length; i += max) {
      const bucata = l.slice(i, i + max);
      loturi.push({ lot: loturi.length + 1, voce, model, setari, ...(limba ? { limba } : {}), chei: bucata.map((j) => j.cheie), prompt: bucata.map((j) => j.text).join(PAUZA) });
    }
  }
  await writeFile(iesire, JSON.stringify(loturi, null, 1) + '\n');
  console.log(`${loturi.length} loturi, ${loturi.reduce((n, l) => n + l.chei.length, 0)} replici → ${iesire}`);
} else if (comanda === 'taie') {
  // taie <dosar> <loturi.json> <lot> <url|->  → descarcă generarea unui lot (sau ia lot-<n>.mp3 deja descărcat, cu „-”),
  // o ascultă cu transcrierea ElevenLabs și o taie pe replici după cuvinte; zgomotele dintre replici rămân pe dinafară,
  // iar replicile care nu se aud cum trebuie nu se scriu (apar ca lipsă și se refac separat).
  const [dosar, fisLoturi, nr, url] = rest;
  const lot = JSON.parse(await readFile(fisLoturi, 'utf8')).find((l) => String(l.lot) === String(nr));
  const { execFileSync } = await import('node:child_process');
  const brut = path.join(dosar, `lot-${nr}.mp3`);
  if (url !== '-') {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`descărcare ${r.status}`);
    await writeFile(brut, Buffer.from(await r.arrayBuffer()));
  }
  const durata = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', brut], { encoding: 'utf8' }));
  const C = await import('../public/js/lectii-animate/comun.mjs');
  const jet = (t) => simplu(String(t).replace(/\d+/g, (n) => ' ' + C.inCuvinte(Number(n)) + ' ')).length ? String(t).replace(/\d+/g, (n) => ' ' + C.inCuvinte(Number(n)) + ' ').split(/\s+/).map(simplu).filter(Boolean) : [];
  const texte = lot.prompt.split(PAUZA.trim()).map((t) => t.trim());
  const fd = new FormData();
  fd.append('model_id', 'scribe_v1');
  fd.append('language_code', 'ro');
  fd.append('file', new Blob([await readFile(brut)], { type: 'audio/mpeg' }), 'v.mp3');
  const auzite = [];
  for (const w of ((await (await cere('/v1/speech-to-text', { method: 'POST', body: fd })).json()).words || []).filter((w) => w.type === 'word'))
    for (const j of jet(w.text)) auzite.push({ j, start: w.start, end: w.end });
  const seamana = (a, b) => a === b || (Math.max(a.length, b.length) >= 3 && distanta(a, b) <= Math.max(1, Math.floor(Math.max(a.length, b.length) / 3)));
  // potrivim, pe rând, cuvintele fiecărei replici cu cele auzite (căutăm puțin înainte, peste zgomote)
  let k = 0;
  const bucati = texte.map((t) => {
    const asteptate = jet(t);
    const gasite = [];
    for (const a of asteptate) {
      for (let d = 0; d < 6 && k + d < auzite.length; d++)
        if (seamana(a, auzite[k + d].j)) {
          gasite.push(auzite[k + d]);
          k += d + 1;
          break;
        }
    }
    return { t, ok: asteptate.length > 0 && gasite.length >= Math.ceil(asteptate.length * 0.75), de: gasite[0]?.start, pana: gasite[gasite.length - 1]?.end };
  });
  let scrise = 0;
  const rele = [];
  for (const [i, b] of bucati.entries()) {
    if (!b.ok) {
      rele.push(b.t);
      continue;
    }
    const inainte = bucati.slice(0, i).reverse().find((x) => x.pana != null)?.pana ?? 0;
    const dupa = bucati.slice(i + 1).find((x) => x.de != null)?.de ?? durata;
    const de = Math.max(inainte + 0.05, b.de - 0.15, 0);
    const pana = Math.min(dupa - 0.05, b.pana + 0.25, durata);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', brut, '-ss', de.toFixed(3), '-to', pana.toFixed(3), '-ar', '44100', '-ac', '1', '-b:a', '64k', path.join(dosar, lot.chei[i] + '.mp3')]);
    scrise++;
  }
  // replicile rele: le ștergem din cache (dacă un tăiat anterior le scrisese), ca să fie refăcute
  const { unlink } = await import('node:fs/promises');
  for (const [i, b] of bucati.entries()) if (!b.ok) await unlink(path.join(dosar, lot.chei[i] + '.mp3')).catch(() => {});
  console.log(`✓ lotul ${nr}: ${scrise}/${lot.chei.length} replici${rele.length ? ` · de refăcut: ${rele.map((t) => `„${t}”`).join(', ')}` : ''}`);
} else if (comanda === 'taie-tacere') {
  // taie-tacere <dosar> <loturi.json> <lot> <url|->  → ca „taie”, dar fără transcriere: împarte lotul după pauzele
  // lungi (<break time="1.5s"/>) găsite de ffmpeg. Lotul se scrie doar dacă sunt exact atâtea pauze lungi câte
  // despărțiri are și dacă fiecare bucată are o durată potrivită cu textul ei; altfel nu se scrie nimic (se reface).
  const [dosar, fisLoturi, nr, url] = rest;
  const lot = JSON.parse(await readFile(fisLoturi, 'utf8')).find((l) => String(l.lot) === String(nr));
  const { execFileSync } = await import('node:child_process');
  const brut = path.join(dosar, `lot-${path.basename(fisLoturi, ".json")}-${nr}.mp3`);
  if (url !== '-') {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`descărcare ${r.status}`);
    await writeFile(brut, Buffer.from(await r.arrayBuffer()));
  }
  const durata = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', brut], { encoding: 'utf8' }));
  // ffmpeg scrie tăcerile găsite în stderr
  const { spawnSync } = await import('node:child_process');
  const err = spawnSync('ffmpeg', ['-hide_banner', '-i', brut, '-af', 'silencedetect=noise=-38dB:d=0.35', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const C = await import('../public/js/lectii-animate/comun.mjs');
  const tacere = [];
  let start = null;
  for (const l of err.split('\n')) {
    const s = l.match(/silence_start: ([\d.]+)/);
    const e = l.match(/silence_end: ([\d.]+)/);
    if (s) start = Number(s[1]);
    if (e && start != null) tacere.push({ de: Math.max(0, start), pana: Number(e[1]), lung: Number(e[1]) - Math.max(0, start) }), (start = null);
  }
  // tăcerile de la început și de la sfârșit nu despart replici
  const interior = tacere.filter((t) => t.de > 0.05 && t.pana < durata - 0.05);
  const texte = lot.prompt.split(PAUZA.trim()).map((t) => t.trim());
  const n = texte.length;
  const alese = [...interior].sort((a, b) => b.lung - a.lung).slice(0, n - 1).sort((a, b) => a.de - b.de);
  const urmatoarea = [...interior].sort((a, b) => b.lung - a.lung)[n - 1];
  const prag = alese.length ? Math.min(...alese.map((t) => t.lung)) : Infinity;
  const motiv = alese.length !== n - 1 ? `${interior.length} pauze, trebuie ${n - 1}` : prag < 0.9 ? `pauză prea scurtă (${prag.toFixed(2)}s)` : urmatoarea && urmatoarea.lung > prag - 0.25 ? `pauze ambigue (${urmatoarea.lung.toFixed(2)}s / ${prag.toFixed(2)}s)` : null;
  const capete = [0, ...alese.flatMap((t) => [t.de, t.pana]), durata];
  const bucati = texte.map((t, i) => ({ t, de: capete[2 * i], pana: capete[2 * i + 1] }));
  // fiecare bucată: durata vorbită trebuie să se potrivească (aproximativ) cu lungimea textului
  const rele = motiv ? [] : bucati.filter((b) => {
    const litere = simplu(b.t.replace(/\d+/g, (x) => ' ' + C.inCuvinte(Number(x)) + ' ')).length || 1;
    const sec = b.pana - b.de;
    return sec < 0.25 || litere / sec > 30 || (litere > 6 && litere / sec < 2.5);
  });
  const litereDe = (t) => simplu(t.replace(/\d+/g, (x) => ' ' + C.inCuvinte(Number(x)) + ' ')).length || 1;
  const lungi = interior.filter((t) => t.lung >= 1);
  if (motiv && lungi.length < n - 1 && n - 1 - lungi.length <= 6) {
    // salvare parțială: vocea a sărit peste câteva pauze, deci unele bucăți au două replici lipite.
    // Bucățile dintre pauzele lungi se potrivesc cu replicile după durată; se scriu doar replicile care
    // ies singure în aceeași bucată în toate potrivirile aproape la fel de bune. Restul rămân lipsă.
    const cap = [0, ...lungi.flatMap((t) => [t.de, t.pana]), durata];
    const seg = lungi.map((_, i) => ({ de: cap[2 * i], pana: cap[2 * i + 1] })).concat([{ de: cap[2 * lungi.length], pana: durata }]);
    const m = seg.length;
    const lit = texte.map(litereDe);
    const viteza = lit.reduce((a, b) => a + b, 0) / seg.reduce((a, b) => a + b.pana - b.de, 0);
    const variante = [];
    const cauta = (i, j, grupuri) => {
      if (j === m) return i === n && variante.push(grupuri);
      for (let k = 1; i + k <= n - (m - j - 1); k++) cauta(i + k, j + 1, [...grupuri, [i, k]]);
    };
    cauta(0, 0, []);
    const cost = (g) => g.reduce((s, [i, k], j) => {
      const astept = lit.slice(i, i + k).reduce((a, b) => a + b, 0) / viteza + 0.45 * (k - 1);
      return s + Math.abs(Math.log((seg[j].pana - seg[j].de) / astept));
    }, 0);
    const cu = variante.map((g) => ({ g, c: cost(g) })).sort((a, b) => a.c - b.c);
    const bune = cu.filter((v) => v.c <= cu[0].c + 0.5);
    const sigure = cu[0].g.flatMap(([i, k], j) => (k === 1 && bune.every((v) => v.g[j][0] === i && v.g[j][1] === 1) ? [{ i, j }] : []))
      .filter(({ i, j }) => {
        const sec = seg[j].pana - seg[j].de;
        const r = lit[i] / sec / viteza;
        return sec >= 0.25 && lit[i] / sec <= 30 && !(lit[i] > 6 && lit[i] / sec < 2.5) && r > 0.55 && r < 1.8;
      });
    for (const { i, j } of sigure) {
      const de = Math.max(0, seg[j].de - (j ? 0.12 : 0));
      const pana = Math.min(durata, seg[j].pana + (j < m - 1 ? 0.2 : 0));
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', brut, '-ss', de.toFixed(3), '-to', pana.toFixed(3), '-ar', '44100', '-ac', '1', '-b:a', '64k', path.join(dosar, lot.chei[i] + '.mp3')]);
    }
    console.log(`◐ lotul ${nr}: ${sigure.length}/${n} replici salvate (${n - 1 - lungi.length} pauze sărite; restul se refac)`);
  } else if (motiv && /^pauze ambigue/.test(motiv)) {
    // pauze ambigue: printre pauzele lungi e și una din mijlocul unei replici. Încercăm toate alegerile de n-1
    // pauze dintre candidate și le potrivim cu replicile după durată; scriem doar replicile ale căror capete
    // sunt aceleași în toate alegerile aproape la fel de bune. Restul rămân lipsă (se refac).
    const cand = interior.filter((t) => t.lung >= Math.max(0.6, prag - 0.6)).sort((a, b) => a.de - b.de);
    const lit = texte.map(litereDe);
    const totLit = lit.reduce((a, b) => a + b, 0);
    const variante = [];
    if (cand.length - (n - 1) <= 6) {
      const alege = (start, ales) => {
        if (ales.length === n - 1) {
          const cap = [0, ...ales.flatMap((t) => [t.de, t.pana]), durata];
          const seg = texte.map((_, i) => ({ de: cap[2 * i], pana: cap[2 * i + 1] }));
          const viteza = totLit / seg.reduce((a, b) => a + b.pana - b.de, 0);
          const c = seg.reduce((s, b, i) => s + Math.abs(Math.log((b.pana - b.de) / (lit[i] / viteza))), 0);
          return variante.push({ seg, c, viteza });
        }
        for (let k = start; k <= cand.length - (n - 1 - ales.length); k++) alege(k + 1, [...ales, cand[k]]);
      };
      alege(0, []);
    }
    variante.sort((a, b) => a.c - b.c);
    const bune = variante.filter((v) => v.c <= (variante[0]?.c ?? 0) + 0.4);
    const sigure = variante.length ? texte.map((_, i) => i).filter((i) => {
      const s = variante[0].seg[i];
      const sec = s.pana - s.de;
      const r = lit[i] / sec / variante[0].viteza;
      return bune.every((v) => Math.abs(v.seg[i].de - s.de) < 0.01 && Math.abs(v.seg[i].pana - s.pana) < 0.01)
        && sec >= 0.25 && lit[i] / sec <= 30 && !(lit[i] > 6 && lit[i] / sec < 2.5) && r > 0.6 && r < 1.6;
    }) : [];
    for (const i of sigure) {
      const s = variante[0].seg[i];
      const de = Math.max(0, s.de - (i ? 0.12 : 0));
      const pana = Math.min(durata, s.pana + (i < n - 1 ? 0.2 : 0));
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', brut, '-ss', de.toFixed(3), '-to', pana.toFixed(3), '-ar', '44100', '-ac', '1', '-b:a', '64k', path.join(dosar, lot.chei[i] + '.mp3')]);
    }
    console.log(sigure.length ? `◐ lotul ${nr}: ${sigure.length}/${n} replici salvate (${motiv}; restul se refac)` : `✗ lotul ${nr}: nu s-a tăiat (${motiv})`);
  } else if (motiv) {
    console.log(`✗ lotul ${nr}: nu s-a tăiat (${motiv})`);
  } else {
    // pauzele se potrivesc: bucățile cu durată nepotrivită nu se scriu (se refac), celelalte da
    for (const [i, b] of bucati.entries()) {
      if (rele.includes(b)) continue;
      const de = Math.max(0, b.de - (i ? 0.12 : 0));
      const pana = Math.min(durata, b.pana + (i < n - 1 ? 0.2 : 0));
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', brut, '-ss', de.toFixed(3), '-to', pana.toFixed(3), '-ar', '44100', '-ac', '1', '-b:a', '64k', path.join(dosar, lot.chei[i] + '.mp3')]);
    }
    console.log(rele.length ? `◐ lotul ${nr}: ${n - rele.length}/${n} replici (durate nepotrivite: ${rele.map((b) => `„${b.t.slice(0, 30)}”`).join(', ')})` : `✓ lotul ${nr}: ${n}/${lot.chei.length} replici (după pauze)`);
  }
} else if (comanda === 'importa') {
  // importa <dosar> <cheie>=<url> ...  → descarcă vocile făcute prin MCP și le trece la formatul lecțiilor (mp3 mono 64k)
  const [dosar, ...perechi] = rest;
  const { execFileSync } = await import('node:child_process');
  await mkdir(dosar, { recursive: true });
  for (const p of perechi) {
    const i = p.indexOf('=');
    const cheie = p.slice(0, i), url = p.slice(i + 1);
    const r = await fetch(url);
    if (!r.ok) { console.error(`✗ ${cheie}: ${r.status}`); continue; }
    const brut = path.join(dosar, cheie + '.brut.mp3');
    await writeFile(brut, Buffer.from(await r.arrayBuffer()));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', brut, '-ar', '44100', '-ac', '1', '-b:a', '64k', path.join(dosar, cheie + '.mp3')]);
    (await import('node:fs/promises')).unlink(brut);
    console.log(`✓ ${cheie}`);
  }
} else if (comanda === 'genereaza' || comanda === 'toate') {
  const a = argumente(rest);
  if (a.din) DIN = path.resolve(a.din);
  const { LISTA, COMPLETE = [] } = await import('../public/js/lectii-animate/index.mjs');
  // „toate”: și variantele Complete (`<id>-complet`, cu vocile în dosarul lor)
  const ids = comanda === 'toate' ? [...LISTA, ...COMPLETE.map((id) => `${id}-complet`)] : [a.lectie || 'peste-10'];
  let total = 0;
  try {
    for (const id of ids) total += await genereaza(id, a);
  } catch (e) {
    if (!e.limita) throw e;
    // replicile generate până acum rămân pe disc și nu se mai plătesc la următoarea rulare
    console.error(`\n⛔ LIMITA ELEVENLABS ATINSĂ după ${total} caractere: ${e.message.slice(7)}`);
    process.exit(3);
  }
  console.log(`\nÎn total: ${total} caractere ${a.proba ? 'de generat' : 'generate'}.`);
  if (DIN) {
    const lipsa = [...LIPSA.values()];
    if (a.lista) await writeFile(a.lista, JSON.stringify(lipsa, null, 1) + '\n');
    console.log(`Lipsesc ${lipsa.length} voci (${lipsa.reduce((n, j) => n + j.text.length, 0)} caractere)${a.lista ? ` → ${a.lista}` : ''}.`);
  }
} else {
  console.log(await readFile(fileURLToPath(import.meta.url), 'utf8').then((s) => s.split('\n').filter((l) => l.startsWith('//')).join('\n')));
}
