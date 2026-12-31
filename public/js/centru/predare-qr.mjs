// 🔐 Codul de predare ca QR (after-school): ce scrie în QR-ul de pe pagina familiei („▦ QR”) și cum îl citește scanerul
// animatorului (scaneaza-qr.js). Fără DOM, ca să-l verifice și testele (test/centre-legaturi.test.js).
export const PREFIX_PREDARE = 'SKOOLPLAY-PREDARE:';
/** Textul QR-ului pentru un cod de 4 cifre. */
export const textQr = (cod) => `${PREFIX_PREDARE}${cod}`;
/** Codul de 4 cifre din textul unui QR de predare (SKOOLPLAY-PREDARE:1234) sau dintr-un text care e doar codul. */
export function codDinQr(text) {
  const m = String(text || '').trim().match(/^(?:SKOOLPLAY-PREDARE:)?(\d{4})$/i);
  return m ? m[1] : null;
}
