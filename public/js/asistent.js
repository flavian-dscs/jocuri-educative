// 💬 Kooli, asistentul sKOOLplay: butonul din colț și fereastra de chat (pentru adulți: școală, părinți, vizitatori).
// Răspunsurile vin de la /api/asistent (cu AI dacă e pornit pe server, altfel din ghidul sKOOLplay).
// Fără dependențe: merge la fel în aplicația școlii, în cea de acasă și în pagina părinților.

const SUGESTII = {
  scoala: ['Cum adaug elevii?', 'Cum invit un coleg din școală?', 'Cum folosesc jocurile la tablă?'],
  familie: ['Ce primesc cu Premium?', 'Cum leg contul de clasa copilului?', 'Cum e protejat copilul în aplicație?'],
  vizitator: ['Ce este sKOOLplay?', 'Cum încearcă școala mea gratuit?', 'Pe ce dispozitive merge?'],
  gradinita: ['Cum notez prezența?', 'Cum trimit linkul părinților?', 'Cum joc Jocul grupei pe proiector?'],
  after_school: ['Cum notez sosirea copiilor?', 'Cum leg tema de la învățătoare?', 'Cum văd cât are de plată o familie?'],
};
const CHEIE = 'kooli:asistent';
// Kooli: întâi poza lui (mică, se încarcă imediat), apoi, când a sosit, animația cu salutul (câteva sute de KB);
// dacă animația nu vine (conexiune lentă, fără internet), rămâne poza, niciodată un loc gol.
const IMG = '/img/mascote/kooli-192.webp';
const IMG_SALUT = '/img/mascote/emotii/kooli-salut.webp';
function salutaCand(...imgs) {
  try {
    const c = navigator.connection;
    if (c && (c.saveData || /(^|-)[23]g$/.test(c.effectiveType || ''))) return;
  } catch {}
  const a = new Image();
  a.onload = () => imgs.forEach((i) => (i.src = IMG_SALUT));
  // animația (~330 KB) vine abia după ce s-a încărcat pagina și browserul e liber: nu încetinește prima afișare
  const porneste = () => (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(() => { a.src = IMG_SALUT; }, { timeout: 4000 });
  if (document.readyState === 'complete') porneste();
  else window.addEventListener('load', porneste, { once: true });
}

function el(tag, props = {}, ...copii) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : String(c));
  return e;
}

const STIL = `
.ka-btn{position:fixed;right:10px;bottom:calc(66px + env(safe-area-inset-bottom));z-index:900;width:62px;height:62px;border-radius:50%;border:3px solid #fff;background:#2563eb;box-shadow:0 6px 18px rgba(15,23,42,.28);padding:0;cursor:pointer;display:grid;place-items:center;overflow:visible}
.ka-btn img{width:54px;height:54px;object-fit:contain;border-radius:50%}
.ka-btn:hover{transform:translateY(-2px)}
.ka-btn:focus-visible{outline:3px solid #f59e0b;outline-offset:3px}
.ka-btn .ka-eticheta{position:absolute;right:70px;white-space:nowrap;background:#1e293b;color:#fff;font:600 13px/1.2 system-ui,sans-serif;padding:7px 10px;border-radius:10px;opacity:0;pointer-events:none;transition:opacity .2s}
.ka-btn:hover .ka-eticheta,.ka-btn.ka-salut .ka-eticheta{opacity:1}
.ka-panou{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:901;width:min(390px,calc(100vw - 24px));height:min(580px,calc(100dvh - 24px));background:#fff;color:#0f172a;border-radius:18px;box-shadow:0 18px 50px rgba(15,23,42,.3);display:flex;flex-direction:column;overflow:hidden;font:15px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif}
.ka-panou[hidden],.ka-btn[hidden]{display:none}
.ka-sus{display:flex;align-items:center;gap:10px;padding:10px 12px;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff}
.ka-sus img{width:44px;height:44px;border-radius:50%;background:#fff}
.ka-sus b{display:block;font-size:16px}
.ka-sus small{opacity:.85}
.ka-inchide{margin-left:auto;background:rgba(255,255,255,.15);border:0;color:#fff;width:40px;height:40px;border-radius:12px;font-size:22px;cursor:pointer}
.ka-mesaje{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px;background:#f8fafc}
.ka-m{max-width:86%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere}
.ka-m.eu{align-self:flex-end;background:#2563eb;color:#fff;border-bottom-right-radius:4px}
.ka-m.kooli{align-self:flex-start;background:#fff;border:1px solid #e2e8f0;border-bottom-left-radius:4px}
.ka-m.scrie{color:#64748b;font-style:italic}
.ka-util{display:flex;gap:6px;margin-top:6px}
.ka-manual{display:flex;flex-direction:column;gap:4px;margin-top:8px;padding-top:6px;border-top:1px dashed #cbd5e1}
.ka-manual a{color:#1d4ed8;font-weight:600;text-decoration:underline}
.ka-art{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}.ka-manual a.ka-arata{font-weight:700;text-decoration:none;background:#fff7d6;border:1px solid #f5c542;border-radius:999px;padding:1px 8px;color:#7a4b00;font-size:.85em;white-space:nowrap}
.ka-util button{border:1px solid #e2e8f0;background:#fff;border-radius:8px;min-width:36px;min-height:32px;cursor:pointer}
.ka-util button[aria-pressed=true]{background:#dbeafe;border-color:#93c5fd}
.ka-sugestii{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px;background:#f8fafc}
.ka-sugestii button{border:1px solid #bfdbfe;background:#eff6ff;color:#1d4ed8;border-radius:999px;padding:7px 12px;font:inherit;font-size:14px;cursor:pointer;min-height:36px}
.ka-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #e2e8f0;background:#fff}
.ka-form textarea{flex:1;resize:none;border:1px solid #cbd5e1;border-radius:12px;padding:9px 11px;font:inherit;max-height:110px;min-height:44px}
.ka-form button{border:0;background:#2563eb;color:#fff;border-radius:12px;min-width:48px;font-size:20px;cursor:pointer}
.ka-form button:disabled{opacity:.5}
.ka-nota{padding:0 12px 10px;font-size:12px;color:#64748b;background:#fff}
.ka-nota a{color:#1d4ed8}
@media (max-width:480px){.ka-panou{right:0;bottom:0;width:100vw;height:min(100dvh,640px);border-radius:18px 18px 0 0}}
@media print{.ka-btn,.ka-panou{display:none!important}}
`;

let instanta = null;

/** Asistentul (o singură instanță pe pagină). public: 'scoala' | 'familie' | 'vizitator' | 'gradinita' | 'after_school'.
 *  manual: pagina manualului produsului (portalul centrelor: /gradinita/ajutor); implicit manualul școlii (/manual). */
export function asistent({ public: publicul = 'vizitator', manual = null } = {}) {
  if (instanta) {
    instanta.public = publicul;
    if (manual) instanta.manual = manual;
    return instanta;
  }
  document.head.append(el('style', {}, STIL));
  let conv = [];
  try {
    conv = JSON.parse(sessionStorage.getItem(CHEIE) || '[]').slice(-20);
  } catch {
    conv = [];
  }
  const salveaza = () => {
    try {
      sessionStorage.setItem(CHEIE, JSON.stringify(conv.slice(-20)));
    } catch {
      /* fără memorie: conversația ține cât e deschisă pagina */
    }
  };
  let config = null;
  const cereConfig = () => (config ||= fetch('/api/asistent/config').then((r) => r.json()).catch(() => ({ ai: false, contact: 'contact@digitalitysmart.ro' })));

  const mesaje = el('div', { class: 'ka-mesaje', 'aria-live': 'polite' });
  const sugestii = el('div', { class: 'ka-sugestii' });
  const camp = el('textarea', { rows: 1, placeholder: 'Scrieți întrebarea…', 'aria-label': 'Întrebarea pentru Kooli', maxlength: 1500 });
  const trimite = el('button', { type: 'submit', 'aria-label': 'Trimite', title: 'Trimite' }, '➤');
  const nota = el('div', { class: 'ka-nota' });
  const form = el('form', { class: 'ka-form' }, camp, trimite);
  const inchide = el('button', { class: 'ka-inchide', type: 'button', 'aria-label': 'Închide' }, '×');
  const panou = el('div', { class: 'ka-panou', role: 'dialog', 'aria-label': 'Kooli, asistentul sKOOLplay', hidden: true },
    el('div', { class: 'ka-sus' }, el('img', { src: IMG, alt: '' }), el('div', {}, el('b', {}, 'Kooli'), el('small', {}, 'Asistentul sKOOLplay')), inchide),
    mesaje, sugestii, form, nota);
  const buton = el('button', { class: 'ka-btn', type: 'button', 'aria-label': 'Întreabă-l pe Kooli', hidden: true },
    el('img', { src: IMG, alt: '' }), el('span', { class: 'ka-eticheta' }, 'Aveți o întrebare? Întrebați-l pe Kooli'));
  document.body.append(buton, panou);
  salutaCand(buton.querySelector('img'), panou.querySelector('.ka-sus img'));

  const bula = (m) => {
    const b = el('div', { class: `ka-m ${m.rol}` }, m.text);
    if (m.articole?.length) {
      // 📘 linkurile spre manual: se deschid în aplicație (data-link), fără să se reîncarce pagina
      // în portalul centrelor (instanta.manual), linkul deschide manualul lor, fără „👉 Arată-mi” (turul e al școlii)
      const alt = instanta.manual;
      b.append(el('div', { class: 'ka-manual' }, el('small', {}, '📘 În manual:'),
        ...m.articole.map((a) => el('span', { class: 'ka-art' },
          el('a', alt ? { href: `${alt}?a=${encodeURIComponent(a.id)}` } : { href: `/manual?a=${encodeURIComponent(a.id)}`, 'data-link': '' }, a.titlu),
          a.pasi === false || alt ? null : el('a', { class: 'ka-arata', href: `/manual?a=${encodeURIComponent(a.id)}&arata=1`, 'data-link': '', title: 'Vă arăt pe ecran ce să apăsați' }, '👉 Arată-mi')))));
    }
    if (m.rol === 'kooli' && m.id) {
      const vot = (v) => async (e) => {
        for (const x of e.currentTarget.parentNode.children) x.setAttribute('aria-pressed', 'false');
        e.currentTarget.setAttribute('aria-pressed', 'true');
        m.util = v;
        salveaza();
        fetch(`/api/asistent/${m.id}/util`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ util: v }) }).catch(() => {});
      };
      b.append(el('div', { class: 'ka-util' },
        el('button', { type: 'button', title: 'Răspuns util', 'aria-label': 'Răspuns util', 'aria-pressed': String(m.util === 1), onclick: vot(1) }, '👍'),
        el('button', { type: 'button', title: 'Nu m-a ajutat', 'aria-label': 'Nu m-a ajutat', 'aria-pressed': String(m.util === -1), onclick: vot(-1) }, '👎')));
    }
    return b;
  };
  const deseneaza = () => {
    const salut = { rol: 'kooli', text: instanta.public === 'scoala'
      ? 'Bună ziua! Sunt Kooli. Vă ajut cu orice despre sKOOLplay: clase și elevi, lecțiile și jocurile la tablă, colegii, perioada gratuită. Ce doriți să aflați?'
      : instanta.public === 'familie'
        ? 'Bună! Sunt Kooli. Vă ajut cu aplicația pentru acasă: contul copilului, Premium, siguranța și legătura cu clasa. Ce doriți să aflați?'
        : instanta.public === 'gradinita'
          ? 'Bună ziua! Sunt Kooli. Vă ajut cu portalul grădiniței: prezența, grupele, meniul, linkurile părinților și jocurile pe proiector. Ce doriți să aflați?'
          : instanta.public === 'after_school'
            ? 'Bună ziua! Sunt Kooli. Vă ajut cu portalul after-school-ului: sosirile, temele, tura de la școli, plățile și linkurile familiilor. Ce doriți să aflați?'
        : 'Bună ziua! Sunt Kooli, asistentul sKOOLplay. Vă spun ce face aplicația, cum o încearcă gratuit școala dumneavoastră și cum o folosiți acasă. Ce doriți să aflați?' };
    mesaje.replaceChildren(bula(salut), ...conv.map(bula));
    sugestii.replaceChildren(...(conv.length ? [] : SUGESTII[instanta.public] || SUGESTII.vizitator).map((s) => el('button', { type: 'button', onclick: () => intreaba(s) }, s)));
    mesaje.scrollTop = mesaje.scrollHeight;
  };
  async function intreaba(text) {
    text = String(text || '').trim();
    if (!text || trimite.disabled) return;
    conv.push({ rol: 'eu', text });
    camp.value = '';
    deseneaza();
    const scrie = el('div', { class: 'ka-m kooli scrie' }, 'Kooli scrie…');
    mesaje.append(scrie);
    mesaje.scrollTop = mesaje.scrollHeight;
    trimite.disabled = true;
    try {
      const r = await fetch('/api/asistent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ public: instanta.public, mesaje: conv.map(({ rol, text: t }) => ({ rol, text: t })) }) });
      const d = await r.json().catch(() => ({}));
      conv.push(r.ok ? { rol: 'kooli', text: d.text, id: d.id, articole: Array.isArray(d.articole) ? d.articole.slice(0, 3) : [] } : { rol: 'kooli', text: d.error || 'Nu am putut răspunde acum. Încercați din nou puțin mai târziu.' });
    } catch {
      conv.push({ rol: 'kooli', text: 'Nu am internet acum. Încercați din nou când revine conexiunea.' });
    } finally {
      trimite.disabled = false;
    }
    salveaza();
    deseneaza();
    camp.focus();
  }
  const deschide = async () => {
    buton.hidden = true;
    panou.hidden = false;
    deseneaza();
    camp.focus();
    const c = await cereConfig();
    nota.replaceChildren(c.ai ? 'Kooli răspunde automat și poate greși. ' : 'Răspunsuri din ghidul sKOOLplay. ', 'Ajutor de la echipă: ', el('a', { href: `mailto:${c.contact}` }, c.contact));
  };
  const ascunde = () => {
    panou.hidden = true;
    buton.hidden = !instanta.vizibil;
    buton.focus();
  };
  buton.addEventListener('click', deschide);
  inchide.addEventListener('click', ascunde);
  panou.addEventListener('keydown', (e) => e.key === 'Escape' && ascunde());
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    intreaba(camp.value);
  });
  camp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      intreaba(camp.value);
    }
  });

  instanta = {
    public: publicul,
    manual,
    vizibil: false,
    /** Arată / ascunde butonul (de ex. ascuns pe ecranele copilului). */
    arata(da = true) {
      instanta.vizibil = !!da;
      if (!da) panou.hidden = true;
      buton.hidden = !da || !panou.hidden;
      return instanta;
    },
    deschide,
  };
  return instanta;
}
