// Citirea cu voce tare (Web Speech), făcută să meargă și pe calculatoarele de la clasă:
// - alege cea mai bună voce românească (vocile „Natural/Online” din Edge sunt cele mai clare);
// - citește propozițiile una câte una (Chrome pierde uneori coada lungă sau se oprește după ~15 s);
// - dacă dispozitivul nu are nicio voce în română, spune clar ce e de făcut, în loc să tacă.
const ARE = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
export const areVoce = ARE;

let vociGata = null;
/** Vocile se încarcă târziu în Chrome: așteptăm evenimentul, dar cel mult 2 secunde. */
export function voci() {
  if (!ARE) return Promise.resolve([]);
  const acum = speechSynthesis.getVoices();
  if (acum.length) return Promise.resolve(acum);
  vociGata ||= new Promise((ok) => {
    const gata = () => ok(speechSynthesis.getVoices());
    speechSynthesis.addEventListener?.('voiceschanged', gata, { once: true });
    setTimeout(gata, 2000);
  });
  return vociGata;
}
if (ARE) voci();

const scor = (v) => (/natural|neural|online/i.test(v.name) ? 3 : 0) + (/google|microsoft/i.test(v.name) ? 1 : 0) + (v.localService ? 0 : 0.5);
/** Cea mai bună voce pentru limbă (ex. 'ro-RO'), sau null dacă dispozitivul nu are niciuna. */
export function voceBuna(lista, lang = 'ro-RO') {
  const l = lang.toLowerCase();
  const pot = lista.filter((v) => v.lang.replace('_', '-').toLowerCase() === l || v.lang.toLowerCase().startsWith(l.slice(0, 2)));
  return pot.sort((a, b) => scor(b) - scor(a))[0] || null;
}

let curent = 0; // fiecare citire nouă o anulează pe cea veche
let tinViu = null;
export function opreste() {
  curent++;
  clearInterval(tinViu);
  if (ARE) speechSynthesis.cancel();
}

/**
 * Citește pe rând o listă de texte. onPropozitie(i) la începutul fiecăreia, onGata() la final,
 * onEroare(motiv) dacă nu se aude nimic ('fara-voce' = nu există voce în română).
 */
export async function citeste(texte, { lang = 'ro-RO', rate = 0.9, onPropozitie, onGata, onEroare } = {}) {
  if (!ARE) return onEroare?.('fara-suport');
  opreste();
  const eu = curent;
  const lista = await voci();
  if (eu !== curent) return;
  const v = voceBuna(lista, lang);
  // unele dispozitive nu dau lista de voci, dar vorbesc: atunci încercăm oricum
  if (!v && lista.length && lang.startsWith('ro')) {
    onEroare?.('fara-voce');
    return;
  }
  // Chrome tace dacă vorbim imediat după cancel(): o mică pauză.
  await new Promise((r) => setTimeout(r, 60));
  if (speechSynthesis.paused) speechSynthesis.resume();
  // Chrome pe Windows se oprește singur după ~15 secunde; un „resume” periodic îl ține treaz.
  tinViu = setInterval(() => {
    if (eu !== curent) return clearInterval(tinViu);
    if (speechSynthesis.speaking && !speechSynthesis.paused) {
      speechSynthesis.pause();
      speechSynthesis.resume();
    }
  }, 10000);
  const pastrate = []; // fără referință, Chrome aruncă rostirea și nu mai cheamă onend
  for (let i = 0; i < texte.length; i++) {
    if (eu !== curent) return;
    const t = String(texte[i] || '').trim();
    if (!t) continue;
    const pornit = await new Promise((gata) => {
      const u = new SpeechSynthesisUtterance(String(t).replace(/\bKooli\b/g, 'Kuli'));
      pastrate.push(u);
      u.lang = v?.lang || lang;
      if (v) u.voice = v;
      u.rate = rate;
      let a = false;
      // dacă nu pornește în 4 secunde, motorul de voce nu funcționează pe acest dispozitiv
      const paza = setTimeout(() => !a && gata(false), 4000);
      u.onstart = () => {
        a = true;
        clearTimeout(paza);
        if (eu === curent) onPropozitie?.(i);
      };
      u.onend = () => (clearTimeout(paza), gata(true));
      u.onerror = (e) => (clearTimeout(paza), gata(e.error === 'interrupted' || e.error === 'canceled' ? 'oprit' : a));
      speechSynthesis.speak(u);
    });
    if (pornit === 'oprit' || eu !== curent) return;
    if (!pornit) {
      clearInterval(tinViu);
      speechSynthesis.cancel();
      return onEroare?.('nu-porneste');
    }
  }
  clearInterval(tinViu);
  if (eu === curent) onGata?.();
}

/** Explicația pentru profesor, pe dispozitivul lui. */
export function sfatVoce(motiv) {
  const ua = navigator.userAgent;
  const edge = /Edg\//.test(ua);
  const android = /Android/i.test(ua);
  const win = /Windows/i.test(ua);
  const mac = /Mac OS X/i.test(ua) && !/Mobile/.test(ua);
  const ios = /iPhone|iPad/.test(ua);
  const pasi = [];
  if (motiv === 'fara-suport') pasi.push('Acest browser nu poate citi cu voce. Deschide platforma în Microsoft Edge sau Google Chrome.');
  else if (win && !edge) pasi.push('Cel mai simplu: deschide platforma în Microsoft Edge (e deja pe calculator). Edge are voci românești foarte clare: „Alina” și „Emil”.', 'Sau instalează vocea română în Windows: Setări → Oră și limbă → Vorbire → Adăugați voci → Română, apoi repornește browserul.');
  else if (win) pasi.push('Instalează vocea română în Windows: Setări → Oră și limbă → Vorbire → Adăugați voci → Română, apoi repornește browserul.');
  else if (android) pasi.push('Pe tablă sau pe tabletă (Android): Setări → Sistem → Limbă → Ieșire text în vorbire → „Serviciile Google de vorbire” → instalează datele vocale pentru Română.', 'Dacă nu găsești, instalează din Magazin Play aplicația „Serviciile Google de vorbire” (Speech Services by Google).');
  else if (mac) pasi.push('Pe Mac: Setări sistem → Accesibilitate → Conținut vorbit → Voce sistem → Gestionează vocile → Română (Ioana).');
  else if (ios) pasi.push('Pe iPad/iPhone: Configurări → Accesibilitate → Conținut vorbit → Voci → Română.');
  else pasi.push('Instalează o voce în limba română din setările dispozitivului (secțiunea „Text în vorbire”) sau deschide platforma în Microsoft Edge.');
  return {
    titlu: motiv === 'nu-porneste' ? 'Vocea nu pornește pe acest dispozitiv' : 'Lipsește vocea în limba română',
    text: motiv === 'nu-porneste' ? 'Am trimis textul către vocea calculatorului, dar nu a început să vorbească. Verifică întâi că sunetul nu e oprit și că boxele sunt pornite.' : 'Calculatorul acesta nu are instalată nicio voce românească, de aceea citirea nu se aude.',
    pasi,
  };
}
