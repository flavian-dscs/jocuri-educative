// ▶️ Clipurile manualului: ce e comun între pagina manualului (playerul), scripts/clipuri-manual.mjs (care le face)
// și scripts/voci-texte.mjs (textele de citit cu vocea lui Kooli). Fără DOM aici.
// Clipurile stau în /manual/clipuri/<id>.webm; lista lor, în /manual/clipuri/index.json:
//   { "clipuri": { "<id articol>": { fisier, hash, durata, marime, rol, facut, voce: "", pasi: [{ t, text }] } } }
// „hash” e amprenta pașilor din care s-a făcut clipul: dacă pașii articolului se schimbă, clipul e „de refăcut”.
// „voce”: gol până înregistrăm vocea lui Kooli pentru pași; atunci devine vocea (de ex. „M”) și playerul o redă.

export const DOSAR_CLIPURI = '/manual/clipuri/';

/** Textul unui pas fără **îngroșare**. */
export const faraStele = (t) => String(t ?? '').replace(/\*\*/g, '');

/** Ce citește Kooli la un pas: textul fără îngroșare și fără emoji (ca Kooli.spuneText). */
export const textVorbit = (t) =>
  faraStele(t).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F1E6}-\u{1F1FF}]/gu, ' ').replace(/\s+/g, ' ').trim();

/** Amprenta pașilor unui articol (titlul și pașii), ca text scurt; se calculează cu SHA-1 dat de cine o cere. */
export const textAmprenta = (a) => JSON.stringify([a.titlu, a.pasi]);
