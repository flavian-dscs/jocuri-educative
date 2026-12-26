// Comunicarea cu serverul.
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function request(method, url, body) {
  const opts = { method, headers: {}, credentials: 'same-origin' };
  if (body !== undefined) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  let res;
  // prima cerere a contului a pornit deja din index.html: o folosim o singură dată
  const dinainte = method === 'GET' && url === '/auth/me' ? window.__contulMeu : null;
  if (dinainte) window.__contulMeu = null;
  try {
    res = (dinainte && (await dinainte)) || (await fetch('/api' + url, opts));
  } catch {
    throw new ApiError(0, 'Nu mă pot conecta la server. Verifică internetul.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new ApiError(res.status, data.error || `Eroare ${res.status}`);
    if (res.status === 401) window.dispatchEvent(new CustomEvent('auth:expired'));
    throw err;
  }
  return data;
}

// Ce păstrăm pe dispozitiv pentru tabla fără internet: contul, jocurile, clasele și întrebările lor.
// Se șterge la ieșirea din cont. Când nu e internet, răspunsul vine de aici (dacă pagina a fost deschisă înainte).
export const CACHE_API = 'je-api-v1';
const PASTRAM = [/^\/auth\/me$/, /^\/games$/, /^\/classes\/\d+$/, /^\/classes\/\d+\/questions$/, /^\/orgs\/\d+\/classes\?mine=1$/, /^\/orgs\/\d+\/calendar$/];
const pastram = (url) => typeof caches !== 'undefined' && PASTRAM.some((r) => r.test(url));
export let dinMemorie = false; // ultima pagină a venit din memoria dispozitivului (fără internet)

async function get(url) {
  try {
    const data = await request('GET', url);
    if (pastram(url)) caches.open(CACHE_API).then((c) => c.put('/api' + url, new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } }))).catch(() => {});
    return data;
  } catch (e) {
    if (e.status !== 0 || !pastram(url)) throw e;
    const r = await caches.match('/api' + url, { cacheName: CACHE_API }).catch(() => null);
    if (!r) throw e;
    dinMemorie = true;
    window.dispatchEvent(new CustomEvent('fara-internet'));
    return r.json();
  }
}
export const stergeMemoria = () => (typeof caches !== 'undefined' ? caches.delete(CACHE_API).catch(() => {}) : Promise.resolve());

export const api = {
  get,
  post: (url, body = {}) => request('POST', url, body),
  put: (url, body = {}) => request('PUT', url, body),
  del: (url) => request('DELETE', url),
};
