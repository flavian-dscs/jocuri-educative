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
const NOI_PE_ZI = 400; // texte noi (negenerate încă) pe care le poate cere un copil într-o zi

const vocea = (v) => (v === 'F' ? 'F' : 'M');
/** Vocea lui Kooli pentru copil: cea aleasă; altfel, după copil (fetelor, Kooli fată). */
function voceCopil(studentId, gen) {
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
const textCurat = (t) =>
  String(t || '').normalize('NFC').replace(/[^\p{L}\p{N}\s.,;:!?'’()%-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, LUNGIME_MAX);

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
const DOAR_CALCUL = /^(?:[\d,.\s?!:;()-]|plus|minus|ori|împărțit|la|egal|cât|cu|ce|număr|mai|mic|mare|decât|sau|și)*$/iu;
/** Ce i se trimite lui ElevenLabs: `{ text, norm }` (norm: să citească el numerele din propoziție). */
function deRostit(t) {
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
    const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': cheie }, body: fd, signal: AbortSignal.timeout(15000) });
    return r.ok ? (await r.json()).text ?? null : null;
  } catch {
    return null;
  }
}

// cheia din baza de date: textul rostit; „v2|” = după ce am început să scriem numerele în cuvinte
// (clipurile de dinainte se șterg la pornire, ca să nu mai fie citite cele greșite)
const VERSIUNE = 'v2|';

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
async function voceText(text, voce, cine = 'oricine') {
  const curatat = textCurat(text);
  if (!curatat || !/[\p{L}\p{N}]/u.test(curatat)) return null;
  const { text: t, norm, numar } = deRostit(curatat);
  const cheieDb = `${VERSIUNE}${norm ? 'n|' : ''}${t}`;
  const id = VOCI[vocea(voce)].id;
  const gata = one('SELECT mp3 FROM voce_text WHERE voce = ? AND text = ?', id, cheieDb);
  if (gata) return Buffer.from(gata.mp3);
  const cheie = process.env.ELEVENLABS_API_KEY;
  if (!cheie) return null;
  const k = `${id}|${cheieDb}`;
  if (!inLucru.has(k)) {
    if (!poateCereNou(cine)) return null;
    inLucru.set(k, (async () => {
      try {
        const genereaza = async () => {
          const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${id}?output_format=mp3_44100_64`, {
            method: 'POST',
            headers: { 'xi-api-key': cheie, 'content-type': 'application/json', accept: 'audio/mpeg' },
            body: JSON.stringify({ text: t.replace(/\bKooli\b/g, 'Kuli'), model_id: VOCI.model, voice_settings: numar ? { ...VOCI.setari, ...SETARI_NUMAR } : VOCI.setari, ...(norm ? { apply_text_normalization: 'on' } : {}) }), // se rostește „Kuli”
            signal: AbortSignal.timeout(15000),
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
  if (!FELURI[fel] || !nume) return null;
  return voceText(FELURI[fel](nume), voce, cine);
}

module.exports = { profil, salveaza, vocePentru, voceText, voceCopil, textCurat, deRostit, inCuvinte, seAude, VERSIUNE, FELURI, curat, VOCI };
