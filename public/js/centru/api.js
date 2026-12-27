// 🧸 Portalul grădiniței: cererile către server (/api/...). Separat de portalul școlii (public/js/api.js).
async function cere(url, body, method) {
  const fel = method || (body ? 'POST' : 'GET');
  let r;
  try {
    r = await fetch(`/api${url}`, { method: fel, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Nu e conexiune la internet. Verificați și încercați din nou.');
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(d.error || 'A apărut o eroare.');
    e.status = r.status;
    throw e;
  }
  return d;
}
export const api = {
  get: (url) => cere(url),
  post: (url, body = {}) => cere(url, body),
  put: (url, body = {}) => cere(url, body, 'PUT'),
  del: (url) => cere(url, undefined, 'DELETE'),
};
