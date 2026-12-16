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
//   node scripts/voci-lectie.mjs toate [--proba]                     → vocile tuturor lecțiilor din index.mjs
//   (opțional: --B <voce> --CM <voce> --CF <voce> --model eleven_multilingual_v2, ca să schimbi vocile)
//
// La „genereaza”: replicile deja generate (același text, aceeași voce) nu se mai plătesc a doua oară.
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
  if (!r.ok) throw new Error(`${r.status} ${cale}: ${(await r.text()).slice(0, 300)}`);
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

async function tts(voce, text, model, setari) {
  const r = await cere(`/v1/text-to-speech/${voce}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: model, voice_settings: setari, ...(model === 'eleven_multilingual_v2' ? {} : { language_code: 'ro' }) }),
  });
  return Buffer.from(await r.arrayBuffer());
}

const [comanda, ...rest] = process.argv.slice(2);

async function genereaza(id, a) {
  const model = a.model || 'eleven_multilingual_v2';
  const C = await import('../public/js/lectii-animate/comun.mjs');
  const M = await import(`../public/js/lectii-animate/${id}.mjs`);
  const voci = { B: a.B || C.VOCI_MASCOTE[M.LECTIE.mascota], CM: a.CM || C.VOCE_BAIAT, CF: a.CF || C.VOCE_FATA };
  const dosar = path.join(RADACINA, 'public/audio/lectii', M.LECTIE.id);
  await mkdir(dosar, { recursive: true });
  const harta = {};
  let noi = 0, caractere = 0;
  for (const { cine, text } of C.replici(M)) {
    const voce = voci[cine];
    const fisier = createHash('sha1').update(`${voce}|${model}|${text}`).digest('hex').slice(0, 14) + '.mp3';
    harta[`${cine}|${text}`] = fisier;
    const unde = path.join(dosar, fisier);
    if (await access(unde).then(() => true, () => false)) continue;
    if (a.proba) { noi++, (caractere += text.length); continue; }
    await writeFile(unde, await tts(voce, text, model, SETARI[cine[0]]));
    noi++, (caractere += text.length);
    process.stdout.write(`✓ ${id} ${cine}  ${text.slice(0, 60)}\n`);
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
} else if (comanda === 'genereaza' || comanda === 'toate') {
  const a = argumente(rest);
  const { LISTA } = await import('../public/js/lectii-animate/index.mjs');
  const ids = comanda === 'toate' ? LISTA : [a.lectie || 'peste-10'];
  let total = 0;
  for (const id of ids) total += await genereaza(id, a);
  console.log(`\nÎn total: ${total} caractere ${a.proba ? 'de generat' : 'generate'}.`);
} else {
  console.log(await readFile(fileURLToPath(import.meta.url), 'utf8').then((s) => s.split('\n').filter((l) => l.startsWith('//')).join('\n')));
}
