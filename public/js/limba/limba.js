// 🌐 Alegerea limbii: lista limbilor, selectorul „🌐 Română / English / Français / Magyar” și potrivirea cu contul.
// Se încarcă la nevoie (import('/js/limba/limba.js')): pornirea în română nu-l aduce.
// O limbă nouă (es, it, de): fișierul ei /js/limba/<cod>.json și un rând aici (și în server/limbi.js). Vezi docs/limbi.md.
export const LIMBI = [
  { cod: 'ro', nume: 'Română' },
  { cod: 'en', nume: 'English' },
  { cod: 'fr', nume: 'Français' },
  { cod: 'hu', nume: 'Magyar' },
];
const CHEIE = 'jocuri:limba';
const NOUA = 'jocuri:limba-noua';
// unde se ține limba în cont: 'cont' = contul școlii, al grădiniței și al after-school-ului; 'familie' = contul părintelui
const ADRESE = { cont: '/api/auth/limba', familie: '/api/familie/limba' };
/** `salveaza`: o funcție (cod) => Promise sau unul dintre numele din ADRESE. */
function salvare(salveaza) {
  if (typeof salveaza === 'function' || !ADRESE[salveaza]) return typeof salveaza === 'function' ? salveaza : null;
  return (limba) => fetch(ADRESE[salveaza], { method: 'PUT', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ limba }) });
}

export const limbaCurenta = () => window.Limba?.cod || 'ro';

/** Schimbă limba pe acest dispozitiv (și în cont, dacă e dat `salveaza`), apoi reîncarcă pagina în noua limbă. */
export async function schimbaLimba(cod, salveaza) {
  if (!LIMBI.some((l) => l.cod === cod)) return;
  const f = salvare(salveaza);
  try {
    localStorage.setItem(CHEIE, cod);
    // aleasă înainte de intrarea în cont (pagina de autentificare): după intrare, trece și în cont
    if (f) localStorage.removeItem(NOUA);
    else localStorage.setItem(NOUA, cod);
  } catch { /* fără localStorage: doar pentru pagina aceasta */ }
  if (f) await Promise.resolve(f(cod)).catch(() => {});
  location.reload();
}

/**
 * Selectorul compact. `salveaza` ('cont', 'familie' sau o funcție): păstrează alegerea și în contul omului.
 * Numele limbilor sunt scrise în limba lor și nu se traduc (data-fara-traducere).
 */
export function selectorLimba({ salveaza, clasa = '' } = {}) {
  const sel = document.createElement('select');
  sel.setAttribute('aria-label', 'Limba aplicației');
  sel.className = 'limba-select';
  Object.assign(sel.style, { font: 'inherit', padding: '4px 8px', borderRadius: '8px', border: '1px solid rgba(0,0,0,.25)', background: '#fff', color: '#1e2a4a', cursor: 'pointer' });
  for (const l of LIMBI) {
    const o = document.createElement('option');
    o.value = l.cod;
    o.setAttribute('data-fara-traducere', '');
    o.textContent = l.nume;
    o.selected = l.cod === limbaCurenta();
    sel.append(o);
  }
  sel.addEventListener('change', () => schimbaLimba(sel.value, salveaza));
  const el = document.createElement('label');
  el.className = `limba-selector ${clasa}`.trim();
  Object.assign(el.style, { display: 'inline-flex', alignItems: 'center', gap: '6px' });
  el.title = 'Limba aplicației';
  const ic = document.createElement('span');
  ic.setAttribute('aria-hidden', 'true');
  ic.textContent = '🌐';
  el.append(ic, sel);
  return el;
}

/**
 * După intrarea în cont: limba din cont are întâietate. Dacă e alta decât cea a dispozitivului, o punem și reîncărcăm
 * (o singură dată pe sesiune). Excepții: limba aleasă chiar acum pe pagina de intrare și contul fără limbă aleasă
 * primesc limba dispozitivului (care trece și în cont).
 */
export function potrivesteContul(dinCont, salveaza) {
  const aici = limbaCurenta();
  const f = salvare(salveaza);
  let noua = null;
  try { noua = localStorage.getItem(NOUA); localStorage.removeItem(NOUA); } catch { /* fără localStorage */ }
  if (noua === aici || !dinCont) {
    if (f && aici !== (dinCont || 'ro')) Promise.resolve(f(aici)).catch(() => {});
    return;
  }
  if (dinCont === aici || !LIMBI.some((l) => l.cod === dinCont)) return;
  try {
    if (sessionStorage.getItem('jocuri:limba-potrivita') === dinCont) return;
    sessionStorage.setItem('jocuri:limba-potrivita', dinCont);
    localStorage.setItem(CHEIE, dinCont);
  } catch { return; }
  location.reload();
}
