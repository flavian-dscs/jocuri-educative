// 🆕 Fereastra „Ce e nou”: apare o singură dată pe dispozitiv, la prima intrare după o versiune nouă.
// Se încarcă doar la nevoie (import dinamic), din portalul școlii, al grădiniței, al after-school-ului și din zona
// părintelui (aplicația de acasă). Copiii nu o văd. Administratorul platformei vede toate produsele și „🧪 Ce să testați”.
// Prima intrare pe un dispozitiv (fără nicio versiune văzută) nu arată fereastra, ca un cont nou să nu primească noutăți
// pe care nu le-a cerut; administratorul platformei o vede și atunci.
import { VERSIUNE } from './versiune.js';
import { NOI } from './noutati-date.mjs';

const CHEIE = 'noutati:vazut';
const PRODUSE = [['scoala', '🏫 Școala'], ['gradinita', '🧸 Grădinița'], ['afterSchool', '🎒 After-school'], ['familie', '👪 Aplicația de acasă']];

/** Textul cu **îngroșat** → noduri (fără innerHTML). */
function rand(text) {
  const li = document.createElement('li');
  text.split('**').forEach((bucata, i) => {
    if (!bucata) return;
    if (i % 2) { const b = document.createElement('b'); b.textContent = bucata; li.append(b); } else li.append(bucata);
  });
  return li;
}

function lista(titlu, puncte) {
  const sec = document.createElement('section');
  if (titlu) { const h = document.createElement('h3'); h.textContent = titlu; sec.append(h); }
  const ul = document.createElement('ul');
  puncte.forEach((p) => ul.append(rand(p)));
  sec.append(ul);
  return sec;
}

/**
 * @param {{ produs: 'scoala'|'gradinita'|'afterSchool'|'familie', superadmin?: boolean }} o
 * @returns {boolean} dacă a deschis fereastra
 */
export function aratNoutati({ produs, superadmin = false }) {
  if (typeof document === 'undefined') return false;
  let vazut = null;
  try { vazut = localStorage.getItem(CHEIE); } catch { return false; }
  const noteaza = () => { try { localStorage.setItem(CHEIE, String(VERSIUNE)); } catch {} };
  if (vazut !== null && Number(vazut) >= VERSIUNE) return false;
  if (vazut === null && !superadmin) { noteaza(); return false; }
  const v = NOI[VERSIUNE];
  const sectiuni = superadmin
    ? PRODUSE.filter(([k]) => v?.[k]?.length).map(([k, t]) => lista(t, v[k]))
    : v?.[produs]?.length ? [lista(null, v[produs])] : [];
  if (!sectiuni.length) { noteaza(); return false; }
  if (superadmin && v.deTestat?.length) sectiuni.push(lista('🧪 Ce să testați', v.deTestat));

  const st = document.createElement('style');
  st.textContent = `.noutati-umbra{position:fixed;inset:0;z-index:1000;background:#0007;display:flex;align-items:center;justify-content:center;padding:12px}
.noutati-cutie{background:#fff;color:#1f2937;max-width:640px;width:100%;max-height:88vh;overflow:auto;border-radius:16px;padding:18px 20px;box-shadow:0 10px 40px #0005;font:15px/1.45 system-ui,sans-serif}
.noutati-cutie h2{margin:0 0 4px;font-size:20px}.noutati-cutie h3{margin:14px 0 4px;font-size:16px}
.noutati-cutie ul{margin:4px 0;padding-left:20px}.noutati-cutie li{margin:4px 0}
.noutati-cutie .noutati-sub{color:#6b7280;font-size:13px;margin:0 0 6px}
.noutati-cutie button{margin-top:14px;min-height:44px;padding:8px 18px;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:600 15px system-ui,sans-serif;cursor:pointer}`;
  const umbra = document.createElement('div');
  umbra.className = 'noutati-umbra';
  umbra.setAttribute('role', 'dialog');
  umbra.setAttribute('aria-modal', 'true');
  const cutie = document.createElement('div');
  cutie.className = 'noutati-cutie';
  const titlu = document.createElement('h2');
  titlu.textContent = `🆕 Ce e nou în versiunea ${VERSIUNE}`;
  const sub = document.createElement('p');
  sub.className = 'noutati-sub';
  sub.textContent = `Publicată pe ${v.data}. Găsiți oricând lista în 📘 Manualul aplicației, la „Ce e nou”.`;
  const gata = document.createElement('button');
  gata.type = 'button';
  gata.textContent = 'Am înțeles';
  const inchide = () => { noteaza(); umbra.remove(); st.remove(); };
  gata.onclick = inchide;
  umbra.onclick = (e) => { if (e.target === umbra) inchide(); };
  cutie.append(titlu, sub, ...sectiuni, gata);
  umbra.append(cutie);
  document.head.append(st);
  document.body.append(umbra);
  gata.focus({ preventScroll: true });
  cutie.scrollTop = 0;
  return true;
}
