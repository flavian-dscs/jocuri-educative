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
  const t = textCurat(text);
  if (!t || !/[\p{L}\p{N}]/u.test(t)) return null;
  const id = VOCI[vocea(voce)].id;
  const gata = one('SELECT mp3 FROM voce_text WHERE voce = ? AND text = ?', id, t);
  if (gata) return Buffer.from(gata.mp3);
  const cheie = process.env.ELEVENLABS_API_KEY;
  if (!cheie) return null;
  const k = `${id}|${t}`;
  if (!inLucru.has(k)) {
    if (!poateCereNou(cine)) return null;
    inLucru.set(k, (async () => {
      try {
        const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${id}?output_format=mp3_44100_64`, {
          method: 'POST',
          headers: { 'xi-api-key': cheie, 'content-type': 'application/json', accept: 'audio/mpeg' },
          body: JSON.stringify({ text: t.replace(/\bKooli\b/g, 'Kuli'), model_id: VOCI.model, voice_settings: VOCI.setari }), // se rostește „Kuli”
          signal: AbortSignal.timeout(15000),
        });
        if (!r.ok) {
          console.warn('Kooli: vocea nu a mers', r.status, (await r.text()).slice(0, 200));
          return null;
        }
        const mp3 = Buffer.from(await r.arrayBuffer());
        if (mp3.length < 300) return null;
        run('INSERT INTO voce_text (voce, text, mp3) VALUES (?, ?, ?) ON CONFLICT (voce, text) DO NOTHING', id, t, mp3);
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

module.exports = { profil, salveaza, vocePentru, voceText, voceCopil, textCurat, FELURI, curat, VOCI };
