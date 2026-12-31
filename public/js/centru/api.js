// 🧸 Portalul grădiniței: cererile către server (/api/...). Separat de portalul școlii (public/js/api.js).
// 📴 Fără internet (J07): contul, prima pagină, grupa, prezența zilei, planul grupei, programul și meniul se păstrează pe
// dispozitiv (același cache ca la școală, șters la ieșire și la schimbarea contului demo); fără internet vin de aici.
const CACHE_API = 'je-api-v1';
const B = '(?:gradinita|after-school)';
const PASTRAM = [`^/${B}/eu$`, `^/${B}/\\d+$`, `^/${B}/\\d+/grupe/\\d+(?:/plan|/prezenta\\?zi=[\\d-]+)?$`, `^/${B}/\\d+/saptamani(?:/[a-z-]+)?$`, `^/${B}/\\d+/meniu(?:\\?zi=[\\d-]+)?$`].map((r) => new RegExp(r));
const pastram = (url) => typeof caches !== 'undefined' && PASTRAM.some((r) => r.test(url));
export let dinMemorie = false; // ultima pagină a venit din memoria dispozitivului (fără internet)

async function cere(url, body, method) {
  const fel = method || (body ? 'POST' : 'GET');
  let r;
  try {
    r = await fetch(`/api${url}`, { method: fel, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch {
    const din = fel === 'GET' && pastram(url) ? await caches.match(`/api${url}`, { cacheName: CACHE_API }).catch(() => null) : null;
    if (din) { dinMemorie = true; window.dispatchEvent(new CustomEvent('fara-internet')); return din.json(); }
    throw new Error('Nu e conexiune la internet. Verificați și încercați din nou.');
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(d.error || 'A apărut o eroare.');
    e.status = r.status;
    throw e;
  }
  if (fel === 'GET') {
    dinMemorie = false;
    if (pastram(url)) caches.open(CACHE_API).then((c) => c.put(`/api${url}`, new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } }))).catch(() => {});
  }
  return d;
}
export const stergeMemoria = () => (typeof caches !== 'undefined' ? caches.delete(CACHE_API).catch(() => {}) : Promise.resolve());
export const api = {
  get: (url) => cere(url),
  post: (url, body = {}) => cere(url, body),
  put: (url, body = {}) => cere(url, body, 'PUT'),
  del: (url) => cere(url, undefined, 'DELETE'),
};
