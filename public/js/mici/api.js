// 🧸 Acasă 3–6 ani: cererile către server. Contul e același cu al aplicației familiei (/api/familie).
export async function api(url, body, method) {
  const fel = method || (body ? 'POST' : 'GET');
  let r;
  try {
    r = await fetch(`/api/familie${url}`, { method: fel, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Nu e conexiune la internet.');
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(d.error || 'A apărut o eroare.');
    e.status = r.status;
    throw e;
  }
  return d;
}
