// Limita zilnică și fără internet (aplicația pentru familii).
// Când e internet, serverul numără timpul. Fără internet, telefonul ține minte ultima stare primită
// (cât timp mai rămăsese azi, limita contului și până când e plătit Premium) și numără singur minutele.
// Dacă Premium expiră între timp, contul trece la limita contului gratuit (10 minute pe zi) și offline.
const ziRo = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const cheieStare = (id) => `je_timp_${id}`;
const cheieFolosit = (id) => `je_timp_off_${id}`;
const citeste = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k) || 'null');
  } catch {
    return null;
  }
};
const scrie = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

/** Secundele folosite azi fără internet. */
function folositAzi(id) {
  const f = citeste(cheieFolosit(id));
  return f && f.zi === ziRo() ? f.sec : 0;
}

/** Ține minte starea primită de la server (răspunsul are `ramas` și `limite`). */
export function salveaza(id, d) {
  if (!id || !d?.limite) return;
  scrie(cheieStare(id), { ...d.limite, ramas: d.ramas ?? null, off0: d.limite.zi === ziRo() ? folositAzi(id) : 0 });
}

/** Adaugă timp folosit fără internet (în secunde). */
export function adauga(id, sec) {
  if (!id) return;
  const zi = ziRo();
  scrie(cheieFolosit(id), { zi, sec: folositAzi(id) + Math.max(0, Math.round(Number(sec) || 0)) });
}

/** Cât mai are copilul azi, fără internet (secunde; null = fără limită). */
export function ramasOffline(id) {
  const s = citeste(cheieStare(id));
  if (!s) return null;
  const premiumActiv = !!s.premium_pana && Date.now() < Date.parse(s.premium_pana);
  const lim = premiumActiv ? s.limita : s.fara_premium;
  if (lim == null) return null;
  const folosit = folositAzi(id);
  if (s.zi === ziRo()) {
    // ce rămăsese la ultima verificare (cu timpul câștigat azi); dacă între timp s-a schimbat limita, cel mult limita nouă
    const baza = lim === s.limita ? s.ramas ?? lim : Math.min(s.ramas ?? lim, lim);
    return Math.max(0, baza - Math.max(0, folosit - (s.off0 || 0)));
  }
  return Math.max(0, lim - folosit);
}
