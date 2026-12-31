// Bara școlii demo (doar pentru administratorul platformei, în timpul unei prezentări):
// arată în ce cont ești acum și te mută, fără parole, la director, la oricare învățător sau la părintele unei clase.
// Se încarcă pe toate paginile, dar nu face nimic dacă nu există cookie-ul „je_demo” (pus de server la intrarea în demo).
(function () {
  if (!/(?:^|;\s*)je_demo=1/.test(document.cookie)) return;
  const familie = location.pathname.startsWith('/familie');

  const el = (tag, attrs, ...copii) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const c of copii.flat()) if (c != null) n.append(c);
    return n;
  };
  const cere = async (url, body) => {
    const r = await fetch(`/api/demo${url}`, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `Eroare ${r.status}`);
    return d;
  };
  // datele contului vechi păstrate pentru lucrul fără internet nu trebuie să rămână după schimbare
  const mergiLa = async (url) => {
    try {
      if (window.caches) await caches.delete('je-api-v1');
    } catch {}
    location.href = url;
  };

  async function porneste() {
    let s;
    try {
      s = await cere('/stare');
    } catch {
      return;
    }
    if (!s.activ) return;
    const css = el('link', { rel: 'stylesheet', href: '/css/demo-bara.css' });
    document.head.append(css);

    const curent = s.conturi.find((c) => (familie ? c.tip === 'parinte' && c.id === s.parinte : c.tip === 'user' && c.id === s.eu.id));
    const panou = el('div', { class: 'demo-panou', hidden: '' });
    const sect = (titlu, lista) =>
      el('div', { class: 'demo-sectiune' },
        el('div', { class: 'demo-titlu' }, titlu),
        lista.map((c) => el('button', {
          class: `demo-cont${c === curent ? ' acum' : ''}`,
          type: 'button',
          onclick: async (ev) => {
            ev.currentTarget.disabled = true;
            try {
              const r = await cere('/schimba', { tip: c.tip, id: c.id });
              await mergiLa(r.url);
            } catch (e) {
              alert(e.message);
              ev.currentTarget.disabled = false;
            }
          },
        }, el('b', {}, c.nume), el('span', {}, c.rol))));
    const actiune = (text, url, intrebare, cls = '') => el('button', {
      class: `demo-actiune ${cls}`.trim(), type: 'button',
      onclick: async (ev) => {
        if (intrebare && !confirm(intrebare)) return;
        const btn = ev.currentTarget;
        btn.disabled = true;
        btn.textContent = 'Un moment…';
        try {
          const r = await cere(url, {});
          await mergiLa(r.url);
        } catch (e) {
          alert(e.message);
          btn.disabled = false;
          btn.textContent = text;
        }
      },
    }, text);
    panou.append(
      el('div', { class: 'demo-cap' }, el('b', {}, '🎬 Școala demo'), el('small', {}, 'Alege contul în care vrei să arăți platforma. Datele sunt de probă.')),
      sect('La școală', s.conturi.filter((c) => c.tip === 'user')),
      sect(`Acasă (aplicația pentru familii, Premium) · PIN părinte: ${s.pin}`, s.conturi.filter((c) => c.tip === 'parinte')),
      el('div', { class: 'demo-jos' },
        actiune('↻ Reîncarcă datele demo', '/reincarca', 'Datele școlii demo se refac de la capăt. Ce s-a schimbat în timpul prezentării se pierde. Continui?'),
        actiune('Ieși din demo', '/iesi', null, 'demo-iesi')),
    );
    const buton = el('button', {
      class: 'demo-buton', type: 'button', 'aria-expanded': 'false',
      onclick: () => {
        const deschis = panou.hidden;
        panou.hidden = !deschis;
        buton.setAttribute('aria-expanded', String(deschis));
      },
    }, el('span', { class: 'demo-ic' }, '🎬'), el('span', { class: 'demo-nume' }, curent ? `${curent.nume} · ${curent.rol.split(' · ')[0]}` : 'Școala demo', ' ▾'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panou.hidden) buton.click();
    });
    // în aplicația familiei, pe telefon, bara stă mică pe marginea din dreapta (doar 🎬), ca să nu acopere
    // butoanele de jos (de exemplu „Începe jocul”, testarea E-05)
    document.body.append(el('div', { class: `demo-bara${familie ? ' demo-margine' : ''}` }, panou, buton));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', porneste);
  else porneste();
})();
