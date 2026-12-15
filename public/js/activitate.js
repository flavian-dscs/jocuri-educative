// Timpul activ în platformă: numărăm doar cât ecranul e atins (click, atingere, tastă, rotița mouse-ului).
// Dacă nimeni nu atinge ecranul 3 minute, contorul se oprește (contul rămâne deschis) până la următoarea atingere.
// Atingerile din jocuri (care stau în iframe) se numără și ele.
const PRAG = 3 * 60e3; // după 3 minute fără atingere, nu mai numărăm
const PAS = 5e3; // verificăm la 5 secunde
const TRIMITE = 60e3; // trimitem la server o dată pe minut
const CHEIE = 'je:activ-strans';
const EVENIMENTE = ['pointerdown', 'keydown', 'wheel', 'touchstart'];

let ultimaAtingere = Date.now();
let pornit = false;
let activ = false; // e cineva în cont (profesor sau director)
let orgCurent = () => null;
const ascultate = new WeakSet();
const atins = () => (ultimaAtingere = Date.now());
const strans = () => Number(localStorage.getItem(CHEIE)) || 0;
const pune = (s) => localStorage.setItem(CHEIE, String(Math.max(0, s)));

function asculta(win) {
  try {
    if (!win || ascultate.has(win.document)) return;
    ascultate.add(win.document);
    for (const e of EVENIMENTE) win.addEventListener(e, atins, { capture: true, passive: true });
  } catch {
    // iframe de pe alt site: nu avem acces (nu e cazul jocurilor noastre)
  }
}

async function trimite() {
  const s = strans();
  if (!s) return;
  try {
    const r = await fetch('/api/activitate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ secunde: s, org_id: orgCurent() }) });
    if (r.ok || r.status === 401) pune(strans() - s); // 401: contul s-a închis, nu mai avem cui să le dăm
  } catch {
    // fără internet: le păstrăm și le trimitem data viitoare
  }
}

/** Pornește contorul (o singură dată), pentru profesori și directori. */
export function pornesteContor(getOrgId) {
  orgCurent = getOrgId;
  if (!activ) atins(); // intrarea în cont e prima „atingere”
  activ = true;
  if (pornit) return;
  pornit = true;
  asculta(window);
  setInterval(() => {
    document.querySelectorAll('iframe').forEach((f) => asculta(f.contentWindow));
    if (activ && document.visibilityState === 'visible' && Date.now() - ultimaAtingere <= PRAG) pune(strans() + PAS / 1000);
  }, PAS);
  setInterval(trimite, TRIMITE);
  addEventListener('pagehide', () => {
    const s = strans();
    if (s && navigator.sendBeacon?.('/api/activitate', new Blob([JSON.stringify({ secunde: s, org_id: orgCurent() })], { type: 'application/json' }))) pune(strans() - s);
  });
}

/** La ieșirea din cont: trimitem ce a rămas, apoi oprim numărarea pentru contul acesta. */
export async function opresteContor() {
  activ = false;
  await trimite();
  localStorage.removeItem(CHEIE);
}
