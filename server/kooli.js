'use strict';
// Kooli, prietenul copilului în aplicația familiei:
// - profilul: dacă a văzut turul de la prima intrare, dacă știe să citească (și cât de repede) și ce voce
//   i-a ales lui Kooli (băiat sau fată; vocile sunt în kooli-voci.json);
// - vocea lui Kooli pentru orice text: salutul pe nume („Bună, Mara!”), întrebările și variantele citite.
//   Fiecare text se cere o singură dată de la ElevenLabs, pentru fiecare voce, și se păstrează în baza de
//   date (pentru toți copiii). Fără cheie, aplicația folosește replicile înregistrate și vocea dispozitivului.
const { one, run } = require('./db');
const VOCI = require('./kooli-voci.json');

const FELURI = { salut: (n) => `Bună, ${n}!`, revenit: (n) => `Bine ai revenit, ${n}!` };
const LUNGIME_MAX = 240;
const NOI_PE_ZI = 1000; // texte noi (negenerate încă) pe care le poate cere un copil într-o zi (cele gata făcute nu se numără)

const vocea = (v) => (v === 'F' ? 'F' : 'M');
/** Vocea unui text: Kooli (M / F) sau, la povești, un povestitor (P = femeie, B = bărbat), cu setările lui. */
const voceCfg = (v) => (v === 'P' || v === 'B' ? VOCI[v] : VOCI[vocea(v)]);
/** Vocea lui Kooli pentru copil: cea aleasă; altfel, după copil (fetelor, Kooli fată). */
// Vocea de fată a lui Kooli e pe pauză (la fel ca în public/js/voce-inregistrata.mjs): toți copiii îl aud pe Kooli băiat.
const VOCE_FATA_PE_PAUZA = true;
function voceCopil(studentId, gen) {
  if (VOCE_FATA_PE_PAUZA) return 'M';
  const r = one('SELECT voce FROM kooli_copil WHERE student_id = ?', studentId);
  return r?.voce ? vocea(r.voce) : gen === 'F' ? 'F' : 'M';
}

function profil(studentId) {
  const r = one('SELECT intro_la, citeste, cuvinte_min, voce FROM kooli_copil WHERE student_id = ?', studentId);
  return { intro: !!r?.intro_la, citeste: r?.citeste ?? null, cuvinte_min: r?.cuvinte_min ?? null, voce: r?.voce ?? null };
}

function salveaza(studentId, { intro, citeste, cuvinte_min, voce } = {}) {
  run('INSERT INTO kooli_copil (student_id) VALUES (?) ON CONFLICT (student_id) DO NOTHING', studentId);
  if (intro) run("UPDATE kooli_copil SET intro_la = COALESCE(intro_la, datetime('now')) WHERE student_id = ?", studentId);
  if (citeste === 0 || citeste === 1) run('UPDATE kooli_copil SET citeste = ?, cuvinte_min = ? WHERE student_id = ?', citeste, citeste ? cuvinte_min ?? null : null, studentId);
  if (voce === 'M' || voce === 'F') run('UPDATE kooli_copil SET voce = ? WHERE student_id = ?', voce, studentId);
  return profil(studentId);
}

/** Prenumele, curățat: doar litere, spații și cratimă (ce ajunge la sinteza vocală). */
const curat = (nume) => String(nume || '').normalize('NFC').replace(/[^\p{L}\s-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30);
/** Un text de citit: litere, cifre și semnele obișnuite de punctuație; fără emoji și simboluri. */
// Semnele din matematică, în cuvinte (altfel s-ar pierde la curățare: „5 + 3” ar ajunge „5 3”, iar „<” n-ar
// mai avea nimic de spus). Un semn singur, ca variantă de răspuns, îl spunem pe nume: „Semnul mai mic.”
const SEMN_SINGUR = { __proto__: null, '<': 'Semnul mai mic', '>': 'Semnul mai mare', '=': 'Semnul: egal', '+': 'Semnul plus', '-': 'Semnul minus', '−': 'Semnul minus', '–': 'Semnul minus', '×': 'Semnul ori', x: 'Semnul ori', '·': 'Semnul ori', ':': 'Semnul împărțit', '÷': 'Semnul împărțit', '≤': 'Semnul mai mic sau egal', '≥': 'Semnul mai mare sau egal', '<=': 'Semnul mai mic sau egal', '>=': 'Semnul mai mare sau egal' };
// „Ce literă lipsește? p_ine”: cuvântul cu o literă lipsă îl spunem pe litere, iar locul gol e „liniuță”
// („pe, liniuță, i, en, e”). Citit întreg, vocea lipea literele („pine”) sau inventa un cuvânt („sw_ng” → „switching”).
const NUME_LITERE = { __proto__: null, a: 'a', b: 'be', c: 'ce', d: 'de', e: 'e', f: 'ef', g: 'ge', h: 'haș', i: 'i', j: 'je', k: 'ca', l: 'el', m: 'em', n: 'en', o: 'o', p: 'pe', q: 'chiu', r: 'er', s: 'es', t: 'te', u: 'u', v: 've', w: 'dublu ve', x: 'ics', y: 'i grec', z: 'ze', ă: 'ă', â: 'â', î: 'î', ș: 'șe', ş: 'șe', ț: 'țe', ţ: 'țe' };
const peLitere = (t) => String(t).replace(/[„“"«]?(\p{L}*)_(\p{L}*)[”"»]?/gu, (tot, a, b) => {
  if (!a && !b) return tot;
  const litere = (x) => [...x.toLowerCase()].map((l) => NUME_LITERE[l] || l);
  return ` ${[...litere(a), 'liniuță', ...litere(b)].join(', ')}. `;
});
// Cifrele romane și unitățile de măsură, spuse în română (vocea le citea englezește: „53 meters”,
// „persoana I” → „inițiativă”). Același cod e și în server/kooli.js și în public/games/shared/joc.js.
const rostireRo = (() => {
  const U = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
  const S = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
  const Z = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
  const cuv = (n, f = false) => {
    if (n < 10) return f && n === 2 ? 'două' : f && n === 1 ? 'o' : U[n];
    if (n < 20) return f && n === 12 ? 'douăsprezece' : S[n - 10];
    if (n < 100) return Z[Math.floor(n / 10)] + (n % 10 ? ` și ${f && n % 10 === 2 ? 'două' : f && n % 10 === 1 ? 'una' : U[n % 10]}` : '');
    if (n < 1000) return (Math.floor(n / 100) === 1 ? 'o sută' : `${cuv(Math.floor(n / 100), true)} sute`) + (n % 100 ? ` ${cuv(n % 100, f)}` : '');
    const m = Math.floor(n / 1000), r = n % 1000, d = m % 100;
    return (m === 1 ? 'o mie' : `${cuv(m, true)} ${m >= 20 && (d === 0 || d >= 20) ? 'de ' : ''}mii`) + (r ? ` ${cuv(r, f)}` : '');
  };
  const de = (n) => (n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? 'de ' : '');
  // [singular, plural, neutru (două grame), feminin (o sută)]
  const MAS = { mm: ['milimetru', 'milimetri'], cm: ['centimetru', 'centimetri'], dm: ['decimetru', 'decimetri'], m: ['metru', 'metri'], km: ['kilometru', 'kilometri'], g: ['gram', 'grame', 1], kg: ['kilogram', 'kilograme', 1], mg: ['miligram', 'miligrame', 1], l: ['litru', 'litri'], dl: ['decilitru', 'decilitri'], cl: ['centilitru', 'centilitri'], ml: ['mililitru', 'mililitri'], h: ['oră', 'ore', 1, 1], min: ['minut', 'minute', 1] };
  const cuUnitate = (n, z, [unu, multe, neutru, fem]) => {
    if (z) return `${cuv(n)} virgulă ${z.length > 2 ? [...z].map((c) => U[c]).join(' ') : cuv(Number(z))} ${multe}`;
    if (n === 1) return `${fem ? 'o' : 'un'} ${unu}`;
    if (!(n <= 999999)) return `${n} ${multe}`;
    return `${cuv(n, !!neutru)} ${de(n)}${multe}`;
  };
  const ROM = /^(?=[IVXLC])C{0,3}(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;
  const VAL = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  const dinRoman = (r) => [...r].reduce((a, c, i, t) => (VAL[c] < (VAL[t[i + 1]] || 0) ? a - VAL[c] : a + VAL[c]), 0);
  const ORD_F = ['', 'întâi', 'doua', 'treia', 'patra', 'cincea', 'șasea', 'șaptea', 'opta', 'noua', 'zecea', 'unsprezecea', 'douăsprezecea'];
  const ordF = (n) => ORD_F[n] || `${cuv(n)}a`;
  const ordM = (n) => (n === 1 ? 'întâi' : cuv(n).replace(/opt$/, 'optu') + 'lea');
  const LITERA = { I: 'i', V: 've', X: 'ics', L: 'el', C: 'ce' };
  return (t) => {
    let s = String(t)
      // „5 s, 2 z, 3 u” (sute, zeci, unități)
      .replace(/(\d+)\s*s\s*,\s*(\d+)\s*z\s*,\s*(\d+)\s*u\b/g, (_, a, b, c) => [[a, 'sută', 'sute'], [b, 'zece', 'zeci'], [c, 'unitate', 'unități']].map(([n, u1, um]) => (Number(n) === 1 ? `o ${u1}` : `${cuv(Number(n), true)} ${de(Number(n))}${um}`)).join(', '))
      // „= ? kg” → „= câte kilograme”
      .replace(/(?<!\p{L})\?\s*(mm|cm|dm|km|kg|mg|ml|dl|cl|min|m|g|l|h)(?![\p{L}\d²³’'])/gu, (_, u) => `${MAS[u][2] ? 'câte' : 'câți'} ${MAS[u][1]}`)
      // unități de măsură: „53 m” → „cincizeci și trei de metri”, „6 m²” → „șase metri pătrați”
      .replace(/(\d+)(?:,(\d+))?\s*(mm|cm|dm|km|m)²/g, (_, n, z, u) => `${cuUnitate(Number(n), z, MAS[u])} ${Number(n) === 1 && !z ? 'pătrat' : 'pătrați'}`)
      .replace(/(\d+)(?:,(\d+))?\s*(mm|cm|dm|km|kg|mg|ml|dl|cl|min|m|g|l|h)(?![\p{L}\d²³])/gu, (_, n, z, u) => cuUnitate(Number(n), z, MAS[u]))
      // cifrele romane: „al XV-lea”, „a III-a”, „persoana I”, „secolul XV”
      .replace(/\bal ([IVXLC]+)-lea\b/g, (x, r) => (ROM.test(r) ? `al ${ordM(dinRoman(r))}` : x))
      .replace(/\ba ([IVXLC]+)-a\b/g, (x, r) => (ROM.test(r) ? `a ${ordF(dinRoman(r))}` : x))
      .replace(/\b([Pp]ersoana|[Cc]lasa|[Ss]ecolul|[Pp]artea|[Cc]apitolul|[Ll]ecția|[Ee]tapa|[Gg]rupa|[Vv]olumul|[Aa]ctul) I(?![\p{L}-])/gu, '$1 întâi')
      .replace(/\b([Ss]ecolul|[Ss]ecolele) ([IVXLC]+)(?![\p{L}-])/gu, (x, w, r) => (ROM.test(r) ? `${w} al ${ordM(dinRoman(r))}` : x));
    // celelalte cifre romane („XXIV”, „I sau VI”): pe litere, ca să nu dea răspunsul („ics, ics, i, ve”)
    const romanesc = /[ăâîșțşţ]/i.test(s) || ROM.test(s.trim().replace(/[.?!]$/, ''));
    s = s.replace(/(^|[^\p{L}\d-])([IVXLC]+)(?![\p{L}\d-])/gu, (x, a, r) => (ROM.test(r) && (r.length > 1 || romanesc) ? `${a}${[...r].map((c) => LITERA[c]).join(', ')}` : x));
    return s;
  };
})();
function semne(t) {
  const s = rostireRo(peLitere(String(t ?? '').replace(/_{2,}/g, ' ... '))).replace(/<\/?[a-z][^<>]*>/gi, ' ').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ').trim(); // fără etichete HTML („<b>”)
  const singur = SEMN_SINGUR[s.replace(/[.!?]$/, '').trim()];
  if (singur) return `${singur}.`;
  return s
    .replace(/(\d)\s*\/\s*(?=\d)/g, '$1 supra ') // fracțiile: „7/10” → „7 supra 10” (altfel bara se pierdea: „șapte zece”)
    .replace(/(\d)\s*[x×·*]\s*(?=\d)/g, '$1 ori ')
    .replace(/(\d)(?:\s+:\s+|\s*÷\s*)(?=\d)/g, '$1 împărțit la ') // „12 : 3” (cu spații; „7:30” e o oră)
    .replace(/\+/g, ' plus ')
    .replace(/([\d?])(?:\s+[-−–]\s+|\s*−\s*)(?=[\d?])/g, '$1 minus ') // „101–102” (ani) rămâne
    .replace(/<=|≤/g, ' mai mic sau egal cu ')
    .replace(/>=|≥/g, ' mai mare sau egal cu ')
    .replace(/(\d)\s*<\s*(?=\d)/g, '$1 este mai mic decât ')
    .replace(/(\d)\s*>\s*(?=\d)/g, '$1 este mai mare decât ')
    .replace(/</g, ' mai mic decât ')
    .replace(/>/g, ' mai mare decât ')
    .replace(/[☐□▢⬜]/g, ' ... ')
    .replace(/=\s*\?(?=[\s)]|$)/g, ' egal cât ')
    .replace(/=/g, ' egal ')
    .replace(/(^|[\s(])\?(?=[\s)]|$)/g, '$1 ce număr ')
    .replace(/\s+/g, ' ')
    .trim();
}
const textCurat = (t) =>
  semne(String(t || '').normalize('NFC')).replace(/[^\p{L}\p{N}\s.,;:!?'’()%-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, LUNGIME_MAX);

// Cifrele singure („2”, „15”, „3 plus 4”) ElevenLabs le citește greșit („Dub”, „Foarte”, „One”): le scriem
// noi în cuvinte. În propoziții („Ana are 2 mere”) le lasă pe seama normalizării lui, care pune și genul corect.
const UNITATI = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const SPRE = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
const ZECI = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
/** 0…999 999 în cuvinte, cum se numără („doi”, „douăzeci și unu”); `fem`: „două”, „o” (pentru sute și mii). */
function inCuvinte(n, fem = false) {
  if (n < 10) return fem && n === 2 ? 'două' : fem && n === 1 ? 'o' : UNITATI[n];
  if (n < 20) return fem && n === 12 ? 'douăsprezece' : SPRE[n - 10];
  if (n < 100) return ZECI[Math.floor(n / 10)] + (n % 10 ? ` și ${fem && n % 10 === 2 ? 'două' : n % 10 === 1 && fem ? 'una' : UNITATI[n % 10]}` : '');
  if (n < 1000) {
    const s = Math.floor(n / 100), r = n % 100;
    return (s === 1 ? 'o sută' : `${inCuvinte(s, true)} sute`) + (r ? ` ${inCuvinte(r, fem)}` : '');
  }
  const m = Math.floor(n / 1000), r = n % 1000, d = m % 100;
  const mii = m === 1 ? 'o mie' : `${inCuvinte(m, true)} ${m >= 20 && (d === 0 || d >= 20) ? 'de ' : ''}mii`;
  return mii + (r ? ` ${inCuvinte(r, fem)}` : '');
}
const numar = (x) => {
  const [i, z] = x.split(',');
  const n = Number(i);
  if (!(n <= 999999)) return x;
  return inCuvinte(n) + (z ? ` virgulă ${z.length > 2 ? [...z].map((c) => UNITATI[c]).join(' ') : inCuvinte(Number(z))}` : '');
};
// doar numere și „operații” (variantele de răspuns, „3 plus 4”, „ce număr vine după 7”)
const DOAR_CALCUL = /^(?:[\d,.\s?!:;()-]|plus|minus|ori|împărțit|supra|la|egal|cât|cu|ce|număr|mai|mic|mare|decât|sau|și|este)*$/iu;
/** Ce i se trimite lui ElevenLabs: `{ text, norm }` (norm: să citească el numerele din propoziție). */
// literele singure se spun românește, ca la abecedar („bâ”, „pâ”, „zâ”), nu cum le-ar citi vocea (P → „pi”)
const { litereRo } = require('../public/js/litere-rostite.mjs');
function deRostit(t) {
  t = litereRo(t);
  if (!/\d/.test(t)) return { text: t, norm: false };
  if (!DOAR_CALCUL.test(t)) return { text: t, norm: true };
  let r = t.replace(/(\d)\.(?=\d{3}\b)/g, '$1').replace(/\d+(?:,\d+)?/g, numar).replace(/\s+/g, ' ').trim();
  r = r[0].toUpperCase() + r.slice(1);
  return { text: /[.!?]$/.test(r) ? r : `${r}.`, norm: false, numar: true };
}
// Un număr spus singur e un cuvânt scurt („Unu.”), pe care vocea îl mai încurcă („Alo?”): îl spune mai așezat
// și îl verificăm o dată, la generare (îl ascultăm cu transcrierea ElevenLabs); dacă nu se aude bine, îl refacem.
const SETARI_NUMAR = { stability: 0.7, style: 0.2 };
const INCERCARI_NUMAR = 3;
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
/** Transcrierea se potrivește cu ce trebuia spus? (cifrele din transcriere le scriem și ele în cuvinte) */
function seAude(asteptat, auzit) {
  const a = simplu(asteptat);
  const b = simplu(/\d/.test(auzit) ? deRostit(auzit).text : auzit);
  return a === b || distanta(a, b) <= Math.max(1, Math.floor(a.length / 6));
}
async function transcriere(mp3, cheie) {
  try {
    const fd = new FormData();
    fd.append('model_id', 'scribe_v1');
    fd.append('language_code', 'ro');
    fd.append('file', new Blob([mp3], { type: 'audio/mpeg' }), 'voce.mp3');
    const r = await cerere('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': cheie }, body: fd });
    return r.ok ? (await r.json()).text ?? null : null;
  } catch {
    return null;
  }
}

// cheia din baza de date: textul rostit; „v2|” = după ce am început să scriem numerele în cuvinte
// (clipurile de dinainte se șterg la pornire, ca să nu mai fie citite cele greșite)
const VERSIUNE = 'v2|';

// ElevenLabs primește doar câteva cereri deodată (după abonament); telefonul cere întrebarea și toate variantele
// odată, așa că le punem la rând aici. Dacă tot spune „prea multe” (429), mai încercăm puțin mai târziu.
const DEODATA = 3;
let ocupate = 0;
const laRand = [];
async function cuLoc(f) {
  if (ocupate >= DEODATA) await new Promise((ok) => laRand.push(ok));
  ocupate++;
  try {
    return await f();
  } finally {
    ocupate--;
    laRand.shift()?.();
  }
}
async function cerere(url, optiuni) {
  for (let n = 0; ; n++) {
    const r = await cuLoc(() => fetch(url, { ...optiuni, signal: AbortSignal.timeout(20000) }));
    if (r.status !== 429 || n >= 3) return r;
    await r.text().catch(() => {});
    await new Promise((ok) => setTimeout(ok, 700 * (n + 1)));
  }
}

const inLucru = new Map(); // același text cerut de mai mulți deodată: o singură cerere
const noiAzi = { zi: '', pe: new Map() };
function poateCereNou(cine) {
  const zi = new Date().toISOString().slice(0, 10);
  if (noiAzi.zi !== zi) Object.assign(noiAzi, { zi, pe: new Map() });
  const n = noiAzi.pe.get(cine) || 0;
  if (n >= NOI_PE_ZI) return false;
  noiAzi.pe.set(cine, n + 1);
  return true;
}

/** MP3-ul cu textul, cu vocea lui Kooli (M / F), sau null (fără cheie, text gol, prea multe cereri noi). */
/** opt.doarGata: doar o înregistrare păstrată deja (nu se cere voce nouă). */
async function voceText(text, voce, cine = 'oricine', opt = {}) {
  const curatat = textCurat(text);
  if (!curatat || !/[\p{L}\p{N}]/u.test(curatat)) return null;
  const { text: t, norm, numar } = deRostit(curatat);
  const cheieDb = `${VERSIUNE}${norm ? 'n|' : ''}${t}`;
  const cfg = voceCfg(voce);
  const id = cfg.id;
  const setari = cfg.setari || VOCI.setari;
  const gata = one('SELECT mp3 FROM voce_text WHERE voce = ? AND text = ?', id, cheieDb);
  if (gata) return Buffer.from(gata.mp3);
  if (opt.doarGata) return null;
  const cheie = process.env.ELEVENLABS_API_KEY;
  if (!cheie) return null;
  const k = `${id}|${cheieDb}`;
  if (!inLucru.has(k)) {
    if (!poateCereNou(cine)) return null;
    inLucru.set(k, (async () => {
      try {
        const genereaza = async () => {
          const r = await cerere(`https://api.elevenlabs.io/v1/text-to-speech/${id}?output_format=mp3_44100_64`, {
            method: 'POST',
            headers: { 'xi-api-key': cheie, 'content-type': 'application/json', accept: 'audio/mpeg' },
            body: JSON.stringify({ text: t.replace(/\bKooli\b/g, 'Kuli'), model_id: VOCI.model, voice_settings: numar ? { ...setari, ...SETARI_NUMAR } : setari, ...(norm ? { apply_text_normalization: 'on' } : {}) }), // se rostește „Kuli”
          });
          if (!r.ok) {
            console.warn('Kooli: vocea nu a mers', r.status, (await r.text()).slice(0, 200));
            return null;
          }
          const mp3 = Buffer.from(await r.arrayBuffer());
          return mp3.length < 300 ? null : mp3;
        };
        let mp3 = await genereaza();
        for (let n = 1; mp3 && numar && n < INCERCARI_NUMAR; n++) {
          const auzit = await transcriere(mp3, cheie);
          if (auzit == null || seAude(t, auzit)) break; // fără transcriere nu refacem la nesfârșit
          console.warn(`Kooli: „${t}” s-a auzit „${auzit}”, îl refac`);
          mp3 = (await genereaza()) || mp3;
        }
        if (!mp3) return null;
        run('INSERT INTO voce_text (voce, text, mp3) VALUES (?, ?, ?) ON CONFLICT (voce, text) DO NOTHING', id, cheieDb, mp3);
        return mp3;
      } catch (e) {
        console.warn('Kooli: vocea nu a mers', e.message);
        return null;
      } finally {
        setTimeout(() => inLucru.delete(k), 1000);
      }
    })());
  }
  return inLucru.get(k);
}

/** Salutul pe nume („Bună, Mara!” / „Bine ai revenit, Mara!”), cu vocea aleasă. */
function vocePentru(fel, prenume, voce = 'M', cine) {
  const nume = curat(prenume);
  if (!Object.hasOwn(FELURI, fel) || !nume) return null; // „__proto__” & co. nu sunt feluri de salut
  return voceText(FELURI[fel](nume), voce, cine);
}

module.exports = { VOCE_FATA_PE_PAUZA, profil, salveaza, vocePentru, voceText, voceCopil, textCurat, semne, deRostit, inCuvinte, seAude, VERSIUNE, FELURI, curat, VOCI };
