// 📚 Banda „Aici sunt date de exemplu” de pe paginile contabilității și ale documentelor biroului, când administratorul
// platformei a pus date de exemplu în școală (server/date-exemplu.js). Întrebăm serverul o dată pe școală; fișa școlii
// din portalul platformei uită răspunsul după ce pune sau șterge datele.
import { api } from './api.js';
import { h } from './ui.js';

const PAGINI = /^\/scoala\/(\d+)\/(plata-cu-ora|alop|cab|opme|forexebug|salarii|rapoarte|documente-birou)(\/|$)/;
const stiute = new Map(); // orgId -> Promise<boolean>

export const TEXT_EXEMPLU = '📚 Aici sunt date de exemplu, ca să vedeți cum arată fluxul. Le șterge administratorul platformei.';

/** Uită ce știam despre școală (după încărcarea sau ștergerea datelor de exemplu). */
export function uitaExemplu(orgId) {
  stiute.delete(Number(orgId));
}

/** Banda pentru pagina de la `path` (sau nimic, dacă pagina nu e din contabilitate / documentele biroului). */
export function bandaExemplu(path) {
  const m = String(path || '').match(PAGINI);
  if (!m) return null;
  const orgId = Number(m[1]);
  if (!stiute.has(orgId)) stiute.set(orgId, api.get(`/orgs/${orgId}/date-exemplu`).then((r) => !!r.are, () => false));
  const loc = h('div', { class: 'banda-exemplu-loc' });
  stiute.get(orgId).then((are) => {
    if (!are) return;
    loc.replaceChildren(h('div', {
      class: 'banda-exemplu',
      role: 'note',
      style: { margin: '12px 32px 0', padding: '10px 16px', borderRadius: '14px', background: '#fff7e0', border: '2px solid #f5d27a', color: '#7a4b00', fontWeight: '700' },
    }, TEXT_EXEMPLU));
  });
  return loc;
}
