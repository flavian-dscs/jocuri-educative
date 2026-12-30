// Citirea cu voce tare la școală (poveștile de pe tablă, „Scriem”): vocea înregistrată a lui Kooli,
// aceeași ca în aplicația pentru familii. Fiecare propoziție e un mp3 publicat cu site-ul
// (public/js/voce-inregistrata.mjs); vocea dispozitivului nu se mai folosește deloc.
// Propozițiile care nu au încă fișier se sar; dacă nu se aude nimic, spunem asta, în loc să tăcem.
// Poveștile se citesc cu vocea lui Geo (voce: VOCE_POVESTI); o propoziție care nu are încă fișierul lui
// se citește cu înregistrarea lui Kooli, ca să nu rămână nimic mut până se fac înregistrările.
import { caiText, VOCE } from './voce-inregistrata.mjs';

export const areVoce = typeof Audio !== 'undefined';
let audio = null;
let curent = 0; // fiecare citire nouă o anulează pe cea veche
const lipsesc = new Set(); // fișierele altei voci care nu există (încă): nu le mai cerem în sesiunea asta
export function opreste() {
  curent++;
  if (audio) {
    audio.onended = audio.onerror = null;
    audio.pause();
  }
}

/** Redă un fișier; true = s-a auzit, false = lipsește sau nu pornește, null = oprit între timp. */
function reda(url, eu, rate) {
  return new Promise((gata) => {
    audio ||= new Audio();
    audio.src = url;
    audio.playbackRate = rate;
    audio.preservesPitch = true;
    audio.onended = () => gata(eu === curent ? true : null);
    audio.onerror = () => gata(eu === curent ? false : null);
    audio.play().catch((e) => gata(eu !== curent || e?.name === 'AbortError' ? null : false));
  });
}

/**
 * Citește pe rând o listă de texte. onPropozitie(i) la începutul fiecăreia, onGata() la final,
 * onEroare(motiv) dacă nu s-a auzit nimic ('fara-inregistrare' = vocea pentru text nu e încă gata).
 */
export async function citeste(texte, { lang = 'ro-RO', rate = 1, voce = VOCE, onPropozitie, onGata, onEroare } = {}) {
  opreste();
  const eu = curent;
  const viteza = rate < 0.9 ? 0.9 : 1; // vocea e deja rară și clară; pentru cei mici, puțin mai încet
  const cai = await Promise.all(texte.map((t) => caiText(lang, String(t || ''), voce)));
  const rezerva = voce === VOCE ? null : await Promise.all(texte.map((t) => caiText(lang, String(t || ''), VOCE)));
  let auzit = false;
  for (let i = 0; i < cai.length; i++) {
    if (eu !== curent) return;
    if (!cai[i].length) continue;
    onPropozitie?.(i);
    for (const [j, url] of cai[i].entries()) {
      let r = lipsesc.has(url) ? false : await reda(url, eu, viteza);
      if (r === false && rezerva) {
        r = await reda(rezerva[i][j], eu, viteza);
        if (r) lipsesc.add(url); // Kooli s-a auzit, deci fișierul lui Geo lipsește (nu sunetul)
      }
      if (r === null || eu !== curent) return;
      if (r) auzit = true;
    }
  }
  if (eu !== curent) return;
  if (!auzit && texte.some((t) => String(t || '').trim())) return onEroare?.('fara-inregistrare');
  onGata?.();
}

/** Explicația pentru profesor, când nu se aude nimic. */
export function sfatVoce() {
  return {
    titlu: 'Vocea pentru acest text nu e încă gata',
    text: 'Înregistrăm pe rând vocea povestitorului (Geo) pentru toate poveștile. Până atunci, textul se poate citi cu clasa.',
    pasi: ['Verifică întâi că sunetul nu e oprit și că boxele sunt pornite.', 'Dacă tot nu se aude, încearcă mai târziu: vocea se adaugă cu actualizările platformei.'],
  };
}
