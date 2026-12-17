// Înregistrează replicile lui Kooli din aplicația familiei (public/js/kooli-replici.mjs) cu ambele voci ale lui
// (server/kooli-voci.json): /audio/kooli/M/<cheie>.mp3 și /audio/kooli/F/<cheie>.mp3.
// Cheia ElevenLabs: în variabila ELEVENLABS_API_KEY sau pusă de proxy-ul mediului (api.elevenlabs.io).
// Folosire: node scripts/voci-kooli.mjs [--tot]   (fără --tot, le face doar pe cele care lipsesc sau s-au schimbat)
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { REPLICI, pentruVoce } from '../public/js/kooli-replici.mjs';

const VOCI = JSON.parse(fs.readFileSync(path.resolve('server/kooli-voci.json'), 'utf8'));
const CHEIE = process.env.ELEVENLABS_API_KEY || 'cheia-din-setarile-mediului';
const tot = process.argv.includes('--tot');
let caractere = 0;
for (const voce of ['M', 'F']) {
  const dosar = path.resolve('public/audio/kooli', voce);
  fs.mkdirSync(dosar, { recursive: true });
  // ce s-a înregistrat deja (text + voce), ca să refacem doar ce s-a schimbat
  const fIndex = path.join(dosar, 'index.json');
  const index = fs.existsSync(fIndex) ? JSON.parse(fs.readFileSync(fIndex, 'utf8')) : {};
  for (const [cheie, r] of Object.entries(REPLICI)) {
    const text = pentruVoce(r.rostit || r.text, voce).replace(/\bKooli\b/g, 'Kuli'); // „Kooli” se rostește „Kuli”
    const semn = createHash('sha1').update(`${VOCI[voce].id}|${VOCI.model}|${JSON.stringify(VOCI.setari)}|${text}`).digest('hex').slice(0, 12);
    const unde = path.join(dosar, cheie + '.mp3');
    if (!tot && index[cheie] === semn && fs.existsSync(unde)) continue;
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOCI[voce].id}?output_format=mp3_44100_64`, {
      method: 'POST',
      headers: { 'xi-api-key': CHEIE, 'content-type': 'application/json', accept: 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: VOCI.model, voice_settings: VOCI.setari }),
    });
    if (!res.ok) {
      const t = (await res.text()).slice(0, 300);
      if (/quota_exceeded|exceeds your quota|character_limit/i.test(t)) {
        console.error('LIMITA ElevenLabs atinsă:', t);
        fs.writeFileSync(fIndex, JSON.stringify(index, null, 1));
        process.exit(3);
      }
      throw new Error(`${res.status} ${voce}/${cheie}: ${t}`);
    }
    fs.writeFileSync(unde, Buffer.from(await res.arrayBuffer()));
    index[cheie] = semn;
    caractere += text.length;
    console.log('✓', voce, cheie);
  }
  fs.writeFileSync(fIndex, JSON.stringify(index, null, 1));
}
console.log('GATA', caractere, 'caractere');
