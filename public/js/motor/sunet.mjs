// ⚡ Motorul „Scânteia”: sunetele și vocile.
//  - efectele: tonurile generate în browser din public/js/sunete.js (fără fișiere);
//  - vocile: DOAR fișierele înregistrate (public/js/voce-inregistrata.mjs): Kooli cu vocea lui (dosarul M), mascotele cu
//    dosarul lor (de ex. poni), dacă există. Niciodată vocea dispozitivului (speechSynthesis).
//    O replică fără fișier rămâne doar scrisă pe ecran și intră în lista de înregistrat (docs/motor-scanteia.md,
//    scripts/tinutul-voci.mjs o face din dialog.json).
import { ton, sunet as sunetScurt, sunetePornite } from '../sunete.js';
import { caiText, VOCE } from '../voce-inregistrata.mjs';
import { deRostit } from './dialog.mjs';

export { ton, sunetePornite };
export const sunet = (n) => sunetScurt(n);

// vocea fiecărui personaj: Kooli = vocea lui de băiat (M); mascotele: dosarul cu numele lor
export const voceaLui = (cine) => (cine === 'kooli' || cine === 'koolif' ? VOCE : cine);

let audio = null;
let curent = 0;
export const lipsa = new Set(); // replicile fără fișier din sesiunea asta (de înregistrat)
// personajele care au deja un dosar de voci înregistrate (celelalte nu cer fișiere degeaba)
const CU_VOCE = new Set(['kooli', 'koolif', 'poni']);

export function opresteVocea() {
  curent++;
  if (audio) {
    audio.onended = audio.onerror = null;
    audio.pause();
  }
}
function reda(url, eu) {
  return new Promise((gata) => {
    audio ||= new Audio();
    audio.src = url;
    audio.onended = () => gata(eu === curent ? true : null);
    audio.onerror = () => gata(eu === curent ? false : null);
    audio.play().catch(() => gata(eu === curent ? false : null));
  });
}
/**
 * Rostește o replică cu vocea înregistrată a personajului („audio”: „auto” = fișierul făcut după text, dacă există).
 * Întoarce true dacă s-a auzit ceva, false dacă replica nu are încă înregistrare (rămâne doar scrisă).
 */
export async function rosteste(text0, cine = 'kooli') {
  opresteVocea();
  const text = deRostit(text0);
  const eu = curent;
  if (!sunetePornite() || !text) return false;
  if (!CU_VOCE.has(cine)) {
    lipsa.add(`${cine}: ${text}`);
    return false;
  }
  const cai = await caiText('ro', text, voceaLui(cine));
  let auzit = false;
  for (const url of cai) {
    if (eu !== curent) return auzit;
    const r = await reda(url, eu);
    if (r === null) return auzit;
    if (r) auzit = true;
  }
  if (!auzit) lipsa.add(`${cine}: ${text}`);
  return auzit;
}
