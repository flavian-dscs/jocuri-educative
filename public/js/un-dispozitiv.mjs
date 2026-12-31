// 📱 Un profil de copil (acasă) e deschis pe un singur dispozitiv o dată (Flavian, 30.12.2026; server: POST
// /api/familie/copii/:id/dispozitiv). Cât timp profilul e deschis, dispozitivul trimite la 30 de secunde id-ul lui
// (ținut în localStorage). Cine deschide profilul îl ia; dispozitivul vechi află la pulsul următor și arată un mesaj
// liniștit, cu un buton care îl ia înapoi. O eroare sau lipsa internetului nu opresc niciodată nimic.
// Doar profilurile copiilor de acasă (familie.js, mici/app.js); zona părintelui și școala nu folosesc asta.
const CHEIE = 'jocuri:dispozitiv';
const BUN = /^[A-Za-z0-9_-]{8,64}$/;
const PULS_MS = 30000;
let inMemorie = null;
const nou = () => (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`).replace(/[^A-Za-z0-9_-]/g, '');

/** Id-ul acestui dispozitiv (același la fiecare deschidere a aplicației, cât timp browserul îl păstrează). */
export function idDispozitiv() {
  try {
    let id = localStorage.getItem(CHEIE);
    if (!id || !BUN.test(id)) {
      id = nou();
      localStorage.setItem(CHEIE, id);
    }
    return id;
  } catch {
    return (inMemorie ||= nou());
  }
}

/**
 * Paza profilului deschis pe ecran. porneste(copilId, { preia, laPreluat }): preia = true când copilul (sau părintele)
 * deschide acum profilul aici; false la o întoarcere automată (de exemplu după o lecție animată). laPreluat(prenume)
 * se cheamă o singură dată, când profilul s-a deschis pe alt dispozitiv; pulsul se oprește până la o nouă pornire.
 */
export function pazaProfil(api) {
  let copil = null;
  let t = null;
  let laPreluat = null;
  async function trimite(preia) {
    const id = copil;
    if (!id) return;
    try {
      const r = await api(`/copii/${id}/dispozitiv`, { dispozitiv: idDispozitiv(), preia });
      if (copil === id && r?.ok === false) {
        const f = laPreluat;
        opreste();
        f?.(r.prenume);
      }
    } catch { /* fără internet sau o eroare: nu oprim nimic */ }
  }
  const puls = () => {
    if (document.visibilityState === 'visible') trimite(false);
  };
  function opreste() {
    clearInterval(t);
    t = null;
    copil = null;
    laPreluat = null;
    document.removeEventListener('visibilitychange', puls);
  }
  function porneste(copilId, { preia = true, laPreluat: f = null } = {}) {
    if (copil === copilId && t) {
      if (f) laPreluat = f;
      return;
    }
    opreste();
    copil = copilId;
    laPreluat = f;
    t = setInterval(puls, PULS_MS);
    document.addEventListener('visibilitychange', puls);
    trimite(preia);
  }
  return { porneste, opreste, activ: () => copil };
}
