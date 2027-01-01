// 🔔 Notificările familiei pe pagina părinților (fără cont, cu linkul copilului): grădinița și after-school-ul
// (/gradinita/p/<cod>, /after-school/p/<cod>) și școala (/parinte/<cod>). Lista cu ce e nou (a ajuns, a plecat cu cine,
// raportul zilei, anunțuri, răspunsuri, suma de plată), „✓ Marchează citite”, ce vrea familia să primească și, dacă serverul
// are cheile pentru telefon, „🔔 Primiți notificări pe telefon” (pe mai multe telefoane, oprite oricând) și, dacă serverul
// trimite emailuri, „✉️ Pe email”: rezumatul zilei, seara, o dată pe zi (adresa se confirmă din emailul primit).
// Doar pentru adulți: pagina e a familiei. Notificările se șterg după 90 de zile.
// Folosit de public/js/centru/parinte.js și de public/parinte.html; cere doar h() din ui.js (primit ca parametru).

const STIL = `
.nf-card .nf-cap { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.nf-card .nf-cap h2 { margin: 0; }
.nf-numar { background: #e5484d; color: #fff; border-radius: 99px; padding: 1px 9px; font-size: .85rem; font-weight: 800; }
.nf-lista { list-style: none; padding: 0; margin: 10px 0 6px; display: grid; gap: 6px; }
.nf-item { border: 1px solid #e5e7eb; border-radius: 12px; padding: 8px 10px; background: #fff; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px 10px; cursor: default; }
.nf-item.nf-noua { border-color: #a5b4fc; background: #eef2ff; }
.nf-item[data-ancora] { cursor: pointer; }
.nf-ic { font-size: 1.3rem; line-height: 1.2; grid-row: span 3; }
.nf-titlu { font-weight: 800; overflow-wrap: anywhere; }
.nf-text { overflow-wrap: anywhere; }
.nf-cand { color: #6b7280; font-size: .82rem; }
.nf-mic { color: #6b7280; font-size: .88rem; margin: 6px 0; }
.nf-rand { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
.nf-btn { border: 1px solid #cbd5e1; background: #fff; border-radius: 12px; padding: 8px 14px; font: inherit; font-weight: 700; cursor: pointer; min-height: 44px; }
.nf-btn.nf-plin { background: #4f46e5; border-color: #4f46e5; color: #fff; }
.nf-btn:disabled { opacity: .6; cursor: default; }
.nf-pref { display: grid; gap: 4px; margin: 8px 0; }
.nf-pref label { display: flex; gap: 8px; align-items: center; min-height: 40px; }
.nf-pref input { width: 22px; height: 22px; }
.nf-card details > summary { cursor: pointer; font-weight: 700; min-height: 44px; display: flex; align-items: center; }
.nf-ok { color: #15803d; font-weight: 800; }
.nf-eroare { color: #b42318; font-weight: 700; }
.nf-clopotel { text-decoration: none; font-weight: 800; white-space: nowrap; }
.nf-email input[type=email] { flex: 1 1 220px; min-width: 0; min-height: 44px; border: 1px solid #cbd5e1; border-radius: 12px; padding: 8px 12px; font: inherit; }
`;
function stil() {
  if (document.getElementById('nf-stil')) return;
  const s = document.createElement('style');
  s.id = 'nf-stil';
  s.textContent = STIL;
  document.head.append(s);
}

async function cere(url, metoda = 'GET', body) {
  let r;
  try {
    r = await fetch(url, { method: metoda, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Nu e conexiune la internet. Încercați din nou.');
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Nu a mers. Încercați din nou.');
  return d;
}

const LUNI = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sept.', 'oct.', 'nov.', 'dec.'];
function cand(t) {
  const d = new Date(`${String(t).replace(' ', 'T')}Z`);
  if (Number.isNaN(d.getTime())) return '';
  const ora = d.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
  const azi = new Date();
  const ieri = new Date(Date.now() - 864e5);
  const aceeasi = (a, b) => a.toDateString() === b.toDateString();
  return aceeasi(d, azi) ? `azi, ${ora}` : aceeasi(d, ieri) ? `ieri, ${ora}` : `${d.getDate()} ${LUNI[d.getMonth()]}, ${ora}`;
}
const cheieOctet = (b64) => {
  const s = (b64 + '='.repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
};
const aceeasiCheie = (a, b) => {
  if (!a || !b) return false;
  const x = new Uint8Array(a);
  return x.length === b.length && x.every((v, i) => v === b[i]);
};
const poateTelefon = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

/** Clopoțelul din bara de sus: duce la card și arată câte sunt necitite. */
export function clopotel(h, n) {
  return h('a', { class: 'nf-clopotel', href: '#notificari', 'aria-label': n ? `Notificări: ${n} necitite` : 'Notificări' }, '🔔', n ? h('span', { class: 'nf-numar' }, String(n)) : null);
}

/**
 * Cardul „🔔 Notificări”. baza: adresa API a familiei (de ex. /api/gradinita/p/<cod> sau /api/parinte/<cod>);
 * date: ce a venit deja cu pagina (opțional); clasaCard: clasa cardului paginii (g-card / p-card).
 */
export function notificariFamilie(h, { baza, date = null, clasaCard = '', laSchimbare = null }) {
  stil();
  const loc = h('section', { class: `${clasaCard} nf-card`, id: 'notificari' }, h('h2', {}, '🔔 Notificări'), h('p', { class: 'nf-mic' }, 'Se încarcă…'));
  let D = date;
  let mesaj = null; // { ok: bool, text }
  let abonat = null; // telefonul acesta e abonat? (null: încă nu știm)
  let lucru = false;

  const pune = (x) => { D = x; laSchimbare?.(D.necitite); deseneaza(); };
  const fa = async (fn) => {
    if (lucru) return;
    lucru = true;
    try { await fn(); } catch (e) { mesaj = { ok: false, text: e.message }; deseneaza(); } finally { lucru = false; }
  };

  async function stareTelefon() {
    if (!D?.telefon?.disponibil || !poateTelefon()) return;
    try {
      const reg = await navigator.serviceWorker.getRegistration('/');
      const sub = reg && (await reg.pushManager.getSubscription());
      abonat = sub ? (await cere(`${baza}/notificari/telefon/stare`, 'POST', { endpoint: sub.endpoint })).abonat : false;
    } catch { abonat = false; }
    deseneaza();
  }
  const porneste = () => fa(async () => {
    mesaj = null;
    const p = await Notification.requestPermission();
    if (p !== 'granted') throw new Error('Notificările sunt blocate pentru această pagină. Le puteți permite din setările browserului (iconița de lângă adresă), apoi încercați din nou.');
    const reg = await navigator.serviceWorker.register('/sw.js');
    await navigator.serviceWorker.ready;
    const cheie = cheieOctet(D.telefon.cheie);
    let sub = await reg.pushManager.getSubscription();
    if (sub && !aceeasiCheie(sub.options?.applicationServerKey, cheie)) { await sub.unsubscribe().catch(() => {}); sub = null; } // abonament făcut cu alte chei
    if (!sub) {
      try { sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: cheie }); } catch { throw new Error('Browserul nu a putut porni notificările. Verificați internetul și încercați din nou.'); }
    }
    const x = await cere(`${baza}/notificari/telefon`, 'POST', { abonament: sub.toJSON() });
    abonat = true;
    mesaj = { ok: true, text: '✓ Gata: pe acest telefon primiți notificările. A plecat și un mesaj de probă.' };
    pune(x.notificari);
  });
  const opreste = () => fa(async () => {
    const reg = await navigator.serviceWorker.getRegistration('/');
    const sub = reg && (await reg.pushManager.getSubscription());
    // abonamentul browserului rămâne (îl poate folosi și aplicația pentru familii); serverul nu mai trimite nimic aici
    const x = await cere(`${baza}/notificari/telefon/opreste`, 'POST', { endpoint: sub?.endpoint || '' });
    abonat = false;
    mesaj = { ok: true, text: 'Pe acest telefon nu mai vin notificări. Lista de pe pagină rămâne.' };
    pune(x.notificari);
  });

  function item(n) {
    // atingerea duce la cardul potrivit de pe pagină (raportul, anunțurile, plata…), dacă e acolo
    const mergi = () => document.getElementById(n.ancora)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return h('li', { class: `nf-item ${n.citita ? '' : 'nf-noua'}`, 'data-ancora': n.ancora || null, onclick: n.ancora ? mergi : null },
      h('span', { class: 'nf-ic', 'aria-hidden': 'true' }, n.ic),
      h('span', { class: 'nf-titlu' }, n.titlu.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, ''), n.citita ? null : h('span', { class: 'nf-mic' }, ' · nouă')),
      n.text ? h('span', { class: 'nf-text' }, n.text) : null,
      h('span', { class: 'nf-cand' }, cand(n.created_at)));
  }

  function preferinte() {
    const f = h('form', { class: 'nf-pref' },
      ...D.preferinte.map((t) => h('label', {}, h('input', { type: 'checkbox', name: t.id, checked: t.pornit }), `${t.ic} ${t.nume}`)),
      h('div', { class: 'nf-rand' }, h('button', { class: 'nf-btn', type: 'submit' }, '💾 Salvează alegerile')));
    f.onsubmit = (e) => {
      e.preventDefault();
      fa(async () => {
        const tipuri = Object.fromEntries(D.preferinte.map((t) => [t.id, !!f.elements[t.id]?.checked]));
        const x = await cere(`${baza}/notificari/preferinte`, 'PUT', { tipuri });
        mesaj = { ok: true, text: '✓ Am salvat ce notificări primiți.' };
        pune(x.notificari);
      });
    };
    return h('details', {}, h('summary', {}, '⚙️ Ce notificări primiți'), h('p', { class: 'nf-mic' }, 'Ce nu bifați nu mai apare nici aici, nici pe telefon, nici pe email.'), f);
  }

  function telefon() {
    const t = D.telefon;
    if (!t?.disponibil) return null;
    if (!poateTelefon()) return h('p', { class: 'nf-mic' }, '📱 Browserul acesta nu primește notificări de la pagini. Pe iPhone, ele merg după ce adăugați pagina pe ecranul principal (Partajare → „Adaugă pe ecranul principal”) și o deschideți de acolo.');
    const cate = t.telefoane ? ` (${t.telefoane === 1 ? 'un telefon abonat' : `${t.telefoane} telefoane abonate`})` : '';
    if (abonat) return h('div', { class: 'nf-rand' }, h('span', { class: 'nf-ok' }, `📱 Pe acest telefon primiți notificările${cate}.`), h('button', { class: 'nf-btn', type: 'button', onclick: opreste }, '🔕 Opriți pe acest telefon'));
    return h('div', {},
      h('div', { class: 'nf-rand' }, h('button', { class: 'nf-btn nf-plin', type: 'button', onclick: porneste }, '🔔 Primiți notificări pe telefon')),
      h('p', { class: 'nf-mic' }, `Vin doar vești despre copil, de la ${baza.includes('/parinte/') ? 'școală' : 'centru'}, fără reclame${cate}. Le puteți primi pe mai multe telefoane: deschideți linkul pe fiecare și apăsați butonul.`));
  }

  // ✉️ pe email: rezumatul zilei, seara (doar dacă serverul trimite emailuri; pe paginile demo nu pleacă nimic)
  function email() {
    const e = D.email;
    const urgent = D.preferinte?.some((t) => t.id === 'tura' && t.pornit); // 🚶 after-school: vestea urgentă vine pe loc
    if (!e?.trimise) return null;
    const trimite = (corp, text) => fa(async () => {
      const x = await cere(`${baza}/notificari/email`, 'POST', corp);
      mesaj = { ok: true, text: x.deja ? '✓ Adresa era deja confirmată.' : text };
      pune(x.notificari);
    });
    const scoate = () => fa(async () => {
      if (!confirm('Scoateți adresa de email? Nu mai primiți emailuri; veștile rămân aici, pe pagină.')) return;
      const x = await cere(`${baza}/notificari/email`, 'DELETE');
      mesaj = { ok: true, text: 'Am scos adresa. Nu mai pleacă emailuri.' };
      pune(x.notificari);
    });
    let corp;
    if (e.demo) corp = [h('p', { class: 'nf-mic' }, 'Pe pagina demo emailurile nu pleacă.')];
    else if (!e.adresa) {
      const f = h('form', { class: 'nf-rand nf-email' }, h('input', { type: 'email', name: 'email', required: true, maxLength: 160, autocomplete: 'email', placeholder: 'adresa@exemplu.ro', 'aria-label': 'Adresa de email' }), h('button', { class: 'nf-btn nf-plin', type: 'submit' }, '✉️ Trimite emailul de confirmare'));
      f.onsubmit = (ev) => { ev.preventDefault(); trimite({ email: f.elements.email.value }, `✓ Am trimis un email la ${f.elements.email.value}. Deschideți-l și apăsați „✓ Confirm adresa”.`); };
      corp = [
        h('p', { class: 'nf-mic' }, `Nu aveți notificările pe telefon? Primiți seara (după ora ${e.ora}), o dată pe zi, un email cu ce nu ați citit încă aici${urgent ? ' („nu a fost la școală” vine imediat)' : ''}. Fără reclame; doar prenumele copilului și vestea.`),
        e.din_inscriere ? h('div', { class: 'nf-rand' }, h('button', { class: 'nf-btn', type: 'button', onclick: () => trimite({ din_inscriere: true }, `✓ Am trimis un email la ${e.din_inscriere}. Deschideți-l și apăsați „✓ Confirm adresa”.`) }, `✉️ Folosiți adresa din cererea de înscriere (${e.din_inscriere})`)) : null,
        f];
    } else if (!e.confirmat) {
      corp = [
        h('p', {}, `Am trimis un email de confirmare la ${e.adresa}. Deschideți-l și apăsați „✓ Confirm adresa”. Până atunci nu pleacă nimic.`),
        h('div', { class: 'nf-rand' }, h('button', { class: 'nf-btn', type: 'button', onclick: () => trimite({ retrimite: true }, `✓ Am trimis din nou emailul de confirmare la ${e.adresa}.`) }, '↻ Trimite din nou'), h('button', { class: 'nf-btn', type: 'button', onclick: scoate }, '🗑️ Scoate adresa'))];
    } else {
      const f = h('form', { class: 'nf-pref' },
        ...Object.entries(e.moduri).map(([k, v]) => h('label', {}, h('input', { type: 'radio', name: 'mod', value: k, checked: e.mod === k }), v)),
        h('div', { class: 'nf-rand' }, h('button', { class: 'nf-btn', type: 'submit' }, '💾 Salvează'), h('button', { class: 'nf-btn', type: 'button', onclick: scoate }, '🗑️ Scoate adresa')));
      f.onsubmit = (ev) => {
        ev.preventDefault();
        fa(async () => { const x = await cere(`${baza}/notificari/email`, 'PUT', { mod: f.elements.mod.value }); mesaj = { ok: true, text: '✓ Am salvat.' }; pune(x.notificari); });
      };
      corp = [
        h('p', { class: e.primeste ? 'nf-ok' : 'nf-mic' }, e.primeste ? `✉️ Seara (după ora ${e.ora}) primiți pe ${e.adresa} rezumatul zilei, dacă e ceva nou${urgent ? '; „nu a fost la școală” vine imediat' : ''}.` : e.mod === 'nu' ? `Pe ${e.adresa} nu vin emailuri (ați ales „Deloc”).` : `Acum nu vin emailuri pe ${e.adresa}: primiți notificările pe telefon.`),
        h('p', { class: 'nf-mic' }, 'Rezumatul pe email:'), f];
    }
    return h('details', { class: 'nf-email-bloc', open: !!e.adresa && !e.confirmat }, h('summary', {}, '✉️ Pe email'), ...corp.filter(Boolean));
  }

  function deseneaza() {
    if (!D) return;
    const noi = D.necitite;
    const [primele, vechi] = [D.lista.slice(0, 3), D.lista.slice(3)];
    loc.replaceChildren(...[
      h('div', { class: 'nf-cap' }, h('h2', {}, '🔔 Notificări'), noi ? h('span', { class: 'nf-numar' }, `${noi} ${noi === 1 ? 'nouă' : 'noi'}`) : null),
      D.lista.length
        ? h('ul', { class: 'nf-lista' }, ...primele.map(item))
        : h('p', { class: 'nf-mic' }, baza.includes('/parinte/')
          ? 'Aici apar veștile de la școală: raportul zilei, anunțurile, mesajele învățătorului și răspunsurile la cereri.'
          : 'Aici apar veștile despre copil: când a ajuns, când a plecat și cu cine, raportul zilei, anunțurile, răspunsurile la cereri și suma de plată.'),
      vechi.length ? h('details', {}, h('summary', {}, `Mai vechi (${vechi.length})`), h('ul', { class: 'nf-lista' }, ...vechi.map(item))) : null,
      noi ? h('div', { class: 'nf-rand' }, h('button', { class: 'nf-btn', type: 'button', onclick: () => fa(async () => { const x = await cere(`${baza}/notificari/citite`, 'POST', {}); mesaj = null; pune(x.notificari); }) }, '✓ Marchează citite')) : null,
      mesaj ? h('p', { class: mesaj.ok ? 'nf-ok' : 'nf-eroare', role: mesaj.ok ? 'status' : 'alert' }, mesaj.text) : null,
      telefon(),
      email(),
      preferinte(),
      h('p', { class: 'nf-mic' }, 'Notificările se șterg singure după 90 de zile.')].filter(Boolean)); // replaceChildren ar scrie „null”
  }

  if (D) { deseneaza(); stareTelefon(); }
  else cere(`${baza}/notificari`).then((x) => { pune(x.notificari); stareTelefon(); }).catch(() => loc.remove());
  return loc;
}
