// 📊 Statisticile de utilizare: o secțiune deschisă (fără nume, fără ce face copilul acolo). Serverul numără aceeași
// persoană în aceeași secțiune cel mult o dată la 10 minute; aici nu mai trimitem nici noi mai des. Vezi server/statistici.js.
const trimise = new Map();
export function stat(produs, sectiune) {
  try {
    const k = `${produs}|${sectiune}`;
    const t = Date.now();
    if (t - (trimise.get(k) || 0) < 600000 || !navigator.onLine) return;
    trimise.set(k, t);
    fetch('/api/stat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', keepalive: true, body: JSON.stringify({ produs, sectiune }) }).catch(() => {});
  } catch {}
}
/** O ofertă Premium văzută sau apăsată, în aplicația familiei (doar locurile din server/statistici.js). */
export function carligPremium(carlig, ce = 'vazut') {
  try {
    fetch('/api/familie/stat/premium', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', keepalive: true, body: JSON.stringify({ carlig, ce }) }).catch(() => {});
  } catch {}
}
