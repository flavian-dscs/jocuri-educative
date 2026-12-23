// 🏷️ Versiunea aplicației, mică, în colțul din dreapta jos: așa știm ce versiune vede fiecare (la o eroare,
// în capturi). Numărul e cel din sw.js (CACHE = 'jocuri-vNNN'); testul versiune.test.js verifică să fie la fel.
// Dacă serverul are deja o versiune mai nouă, eticheta o arată și, la atingere, reîncarcă pagina.
export const VERSIUNE = 128;

let gata = false;
export function versiune() {
  if (gata || typeof document === 'undefined') return;
  gata = true;
  const st = document.createElement('style');
  st.textContent = `.versiune-app{position:fixed;right:6px;bottom:max(1px,env(safe-area-inset-bottom));z-index:46;font:600 10px/12px system-ui,sans-serif;color:#0008;background:#fff9;border-radius:6px;padding:0 4px;pointer-events:none;user-select:none}
.versiune-app.noua{pointer-events:auto;cursor:pointer;color:#fff;background:#d9480f;padding:2px 6px}
@media print{.versiune-app{display:none}}`;
  document.head.append(st);
  const el = document.createElement('div');
  el.className = 'versiune-app';
  el.textContent = `v${VERSIUNE}`;
  el.title = `sKOOLplay, versiunea ${VERSIUNE}`;
  document.body.append(el);
  fetch('/api/versiune', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d?.versiune || d.versiune <= VERSIUNE) return;
      el.classList.add('noua');
      el.textContent = `v${VERSIUNE} · e gata v${d.versiune}, atingeți pentru actualizare`;
      el.onclick = () => location.reload();
    })
    .catch(() => {});
}
/** Textul pentru subsolul paginii de autentificare. */
export const textVersiune = () => `v${VERSIUNE}`;
