// Vocea înregistrată a lui Kooli pentru textele citite (Muzeul, „Știai că?”, întrebările din jocuri, frazele aplicației).
// Fiecare propoziție e un mp3 făcut o dată (prin ElevenLabs) și publicat cu site-ul, în
// /audio/kooli/texte/<voce>/<xx>/<cheie>.mp3, unde cheia vine din limba și textul propoziției.
// Nu folosim niciodată vocea dispozitivului: o propoziție care nu are încă fișier se sare.
// Același modul îl folosește și scripts/voci-texte.mjs, care face fișierele: cheile trebuie să iasă la fel.

// Vocea de fată a lui Kooli e pe pauză: toți copiii îl aud pe Kooli băiat.
export const VOCE_FATA_PE_PAUZA = true;
export const VOCE = 'M';
// Geo (vocea B din server/kooli-voci.json, „Povestitorul”) citește toate poveștile (Flavian, 30.12.2026).
// Până are fișierul lui, o propoziție se citește cu înregistrarea lui Kooli (VOCE), ca să nu tacă nimic.
export const VOCE_POVESTI = 'B';
export const DOSAR = '/audio/kooli/texte/';

const curat = (t) => String(t ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
/** Textul tăiat în propoziții: după ! ? … mereu; după punct, doar înainte de o literă mare, o cifră sau ghilimele. */
export function propozitii(t) {
  return curat(t)
    .split(/(?<=[!?…])\s+|(?<=\.)\s+(?=[\p{Lu}\d„"«(])/u)
    .map((s) => s.trim())
    .filter((s) => /[\p{L}\p{N}]/u.test(s));
}
/** „ro-RO” → „ro”. */
export const limbaScurta = (lang = 'ro') => String(lang || 'ro').slice(0, 2).toLowerCase();

async function sha1(t) {
  const b = await globalThis.crypto.subtle.digest('SHA-1', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
/** Cheia fișierului unei propoziții. */
export const cheie = async (lang, propozitie) => (await sha1(`${limbaScurta(lang)}|${curat(propozitie)}`)).slice(0, 20);
/** Calea fișierului unei propoziții. */
export async function cale(lang, propozitie, voce = VOCE) {
  const k = await cheie(lang, propozitie);
  return `${DOSAR}${voce}/${k.slice(0, 2)}/${k}.mp3`;
}
/** Căile fișierelor pentru un text întreg (o cale pe propoziție, în ordine). */
export const caiText = (lang, text, voce = VOCE) => Promise.all(propozitii(text).map((p) => cale(lang, p, voce)));
