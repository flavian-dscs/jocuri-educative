// Înregistrează replicile lui Kooli din aplicația familiei (public/js/kooli-replici.mjs) în /audio/kooli/.
// Cheia ElevenLabs: în variabila ELEVENLABS_API_KEY sau pusă de proxy-ul mediului (api.elevenlabs.io).
// Folosire: node scripts/voci-kooli.mjs [--tot]   (fără --tot, le face doar pe cele care lipsesc)
import fs from 'node:fs';
import path from 'node:path';
import { REPLICI } from '../public/js/kooli-replici.mjs';

const DOSAR = path.resolve('public/audio/kooli');
const VOCE = 'ANRS3e9rxJEXUpOhaPDb';
const CHEIE = process.env.ELEVENLABS_API_KEY || 'cheia-din-setarile-mediului';
const SETARI = { stability: 0.5, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 0.92 };
const tot = process.argv.includes('--tot');
fs.mkdirSync(DOSAR, { recursive: true });
for (const [cheie, r] of Object.entries(REPLICI)) {
  const unde = path.join(DOSAR, cheie + '.mp3');
  if (!tot && fs.existsSync(unde)) continue;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOCE}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': CHEIE, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({ text: r.rostit || r.text, model_id: 'eleven_multilingual_v2', voice_settings: SETARI }),
  });
  if (!res.ok) {
    const t = (await res.text()).slice(0, 300);
    if (/quota_exceeded|exceeds your quota|character_limit/i.test(t)) {
      console.error('LIMITA ElevenLabs atinsă:', t);
      process.exit(3);
    }
    throw new Error(`${res.status} ${cheie}: ${t}`);
  }
  fs.writeFileSync(unde, Buffer.from(await res.arrayBuffer()));
  console.log('✓', cheie);
}
console.log('GATA');
