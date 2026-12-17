'use strict';
// Kooli, prietenul copilului în aplicația familiei:
// - profilul: dacă a văzut turul de la prima intrare și dacă știe să citească (și cât de repede);
// - salutul pe nume („Bună, Mara!”): îl cerem o singură dată de la ElevenLabs, cu vocea lui Kooli,
//   și îl păstrăm în baza de date pentru toți copiii cu același prenume. Fără cheie, aplicația
//   folosește salutul înregistrat „Bună, prietene!” / „Bună, prietenă!”.
const { one, run } = require('./db');

const VOCE = 'ANRS3e9rxJEXUpOhaPDb'; // vocea lui Kooli (aceeași ca în lecțiile animate)
const MODEL = 'eleven_multilingual_v2';
const SETARI = { stability: 0.5, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 0.92 };
const FELURI = { salut: (n) => `Bună, ${n}!`, revenit: (n) => `Bine ai revenit, ${n}!` };

function profil(studentId) {
  const r = one('SELECT intro_la, citeste, cuvinte_min FROM kooli_copil WHERE student_id = ?', studentId);
  return { intro: !!r?.intro_la, citeste: r?.citeste ?? null, cuvinte_min: r?.cuvinte_min ?? null };
}

function salveaza(studentId, { intro, citeste, cuvinte_min } = {}) {
  run('INSERT INTO kooli_copil (student_id) VALUES (?) ON CONFLICT (student_id) DO NOTHING', studentId);
  if (intro) run("UPDATE kooli_copil SET intro_la = COALESCE(intro_la, datetime('now')) WHERE student_id = ?", studentId);
  if (citeste === 0 || citeste === 1) run('UPDATE kooli_copil SET citeste = ?, cuvinte_min = ? WHERE student_id = ?', citeste, citeste ? cuvinte_min ?? null : null, studentId);
  return profil(studentId);
}

/** Prenumele, curățat: doar litere, spații și cratimă (ce ajunge la sinteza vocală). */
const curat = (nume) => String(nume || '').normalize('NFC').replace(/[^\p{L}\s-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30);

const inLucru = new Map(); // aceeași frază cerută de mai mulți deodată: o singură cerere
/** MP3-ul cu fraza pentru prenume, sau null dacă nu avem cheie / nu a mers. */
async function vocePentru(fel, prenume) {
  const nume = curat(prenume);
  if (!FELURI[fel] || !nume) return null;
  const text = FELURI[fel](nume);
  const gata = one('SELECT mp3 FROM voce_nume WHERE text = ?', text);
  if (gata) return Buffer.from(gata.mp3);
  const cheie = process.env.ELEVENLABS_API_KEY;
  if (!cheie) return null;
  if (!inLucru.has(text))
    inLucru.set(text, (async () => {
      try {
        const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOCE}?output_format=mp3_44100_64`, {
          method: 'POST',
          headers: { 'xi-api-key': cheie, 'content-type': 'application/json', accept: 'audio/mpeg' },
          body: JSON.stringify({ text, model_id: MODEL, voice_settings: SETARI }),
          signal: AbortSignal.timeout(15000),
        });
        if (!r.ok) {
          console.warn('Kooli: vocea pentru nume nu a mers', r.status, (await r.text()).slice(0, 200));
          return null;
        }
        const mp3 = Buffer.from(await r.arrayBuffer());
        if (mp3.length < 500) return null;
        run('INSERT INTO voce_nume (text, mp3) VALUES (?, ?) ON CONFLICT (text) DO NOTHING', text, mp3);
        return mp3;
      } catch (e) {
        console.warn('Kooli: vocea pentru nume nu a mers', e.message);
        return null;
      } finally {
        setTimeout(() => inLucru.delete(text), 1000);
      }
    })());
  return inLucru.get(text);
}

module.exports = { profil, salveaza, vocePentru, FELURI, curat };
