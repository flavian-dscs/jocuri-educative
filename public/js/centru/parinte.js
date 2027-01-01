// 🧸 Pagina părinților unui copil de la grădiniță (/gradinita/p/<cod>) sau de la after-school (/after-school/p/<cod>):
// fără cont, cu linkul personal primit de la centru. Familia vede raportul de seară, anunțurile (și confirmă că le-a citit),
// meniul săptămânii, ce are de plată (după închiderea lunii), când a sosit și când a plecat azi, lista celor care pot veni după
// copil (familia adaugă persoane și le scoate pe cele adăugate de ea), 🔔 notificările (lista, ce primește, telefonul) și trimite cereri educatoarei sau animatorului:
// absență, învoire, cine îl ia azi. Nimic de vânzare, nimic despre alți copii. La after-school și 🔐 codurile de predare
// (le vede doar familia); jos, doar invitația la aplicația gratuită
// pentru familii, cu codul centrului (zile de Premium, fără preț).
import { h } from '../ui.js';
import { api } from './api.js';
import CUVINTE from './cuvinte.js';
import { notificariFamilie, clopotel } from '../notificari-familie.js'; // 🔔 lista, preferințele și telefonul (comune cu școala)
import { textQr } from './predare-qr.mjs'; // ▦ codul de predare ca QR

const AS = location.pathname.startsWith('/after-school');
const B = AS ? '/after-school' : '/gradinita';
const tx = (x) => (AS ? CUVINTE.reduce((s, [a, b]) => s.split(a).join(b), String(x)) : x);

const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const data = (zi) => { const d = new Date(`${zi}T12:00:00Z`); return `${ZILE[d.getUTCDay()]}, ${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`; };
const scurt = (zi) => { const d = new Date(`${zi}T12:00:00Z`); return `${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`; };
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
/** Ziua României a unui moment salvat de server în UTC (un anunț de la 00:30 e de azi, nu de ieri). */
const ziRo = (ts) => { const d = new Date(`${String(ts).replace(' ', 'T')}Z`); return Number.isNaN(d.getTime()) ? String(ts).slice(0, 10) : new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(d); };
const card = (titlu, ...c) => h('section', { class: 'g-card' }, titlu ? h('h2', {}, titlu) : null, ...c.filter(Boolean));
/** Cardul cu un id, ca notificările să ducă la el (#azi, #seara, #anunturi, #cereri, #plata). */
const cuId = (id, el) => { if (el) el.id = id; return el; };
/** 📷 Albumul grupei (album-familie.js, încărcat la nevoie): doar dacă grădinița are acordul pentru fotografii. */
const album = (d, cod) => {
  if (!d.album) return null;
  const loc = h('div');
  import('./album-familie.js').then((m) => loc.replaceChildren(m.cardAlbum(d.album, cod, d.copil.prenume, { B, tx }))).catch(() => {});
  return loc;
};

/** 💊 Medicamentele și 🩹 incidentele (incidente-familie.js, încărcat la nevoie). */
const sanatate = (d, cod) => {
  if (!d.sanatate) return null;
  const loc = h('div');
  import('./incidente-familie.js').then((m) => loc.replaceChildren(m.cardSanatate(d.sanatate, cod, { B, tx, copil: d.copil.prenume }))).catch(() => {});
  return loc;
};

/** 🔁 Reînscrierea pentru anul școlar următor (reinscrieri.js, încărcat la nevoie): doar când centrul a pornit-o pentru grupă. */
const reinscriere = (d, cod, app, reia) => {
  if (!d.reinscriere) return null;
  const loc = h('div');
  import('./reinscrieri.js').then((m) => loc.replaceChildren(m.cardFamilie(d.reinscriere, d.copil.prenume, cod, { B, tx, app, reia }))).catch(() => {});
  return loc;
};

export async function parinte(app, cod, trimis = null, acordOk = null) {
  let d;
  try {
    d = await api.get(`${B}/p/${encodeURIComponent(cod)}`);
  } catch (e) {
    app.replaceChildren(h('main', { class: 'g-pagina g-centru' }, card(tx('🧸 Pagina părinților'), h('p', { class: 'g-eroare', role: 'alert' }, e.message))));
    return;
  }
  if (d.plecat) return (await import('./album-familie.js')).paginaPlecat(app, cod, d.plecat, { B, tx }); // 📦 copilul a plecat: doar arhiva
  const reia = (ok) => parinte(app, cod, typeof ok === 'string' ? ok : null);
  const reiaAcord = (ok) => parinte(app, cod, null, ok);
  const { copil } = d;
  const necitite = d.anunturi.filter((a) => !a.citit).length;
  const bara = h('span', {}, clopotel(h, d.notificari?.necitite || 0));
  const laSchimbare = (n) => bara.replaceChildren(clopotel(h, n));
  const deRaspuns = (d.acorduri || []).some((a) => a.stare === 'nedat' || a.stare === 'vechi'); // ✍️ sus, cât timp sunt acorduri fără răspuns
  const reinsSus = d.reinscriere?.deschisa && !d.reinscriere.raspuns; // 🔁 sus, cât timp familia n-a răspuns
  app.replaceChildren(h('div', { class: 'g-layout g-parinte' },
    h('header', { class: 'g-bara' }, h('span', { class: 'g-logo' }, tx('🧸 '), h('b', {}, copil.gradinita)), h('span', { class: 'g-spatiu' }), h('span', { class: 'g-muted' }, copil.grupa), bara),
    h('main', { class: 'g-pagina' },
      h('div', { class: 'g-titlu' }, h('h1', {}, `Bună ziua! Pagina copilului: ${copil.prenume}`), h('p', { class: 'g-muted' }, tx(`În ultimele 30 de zile: ${d.prezenta.prezente} zile la grădiniță${d.prezenta.absente ? `, ${d.prezenta.absente} ${d.prezenta.absente === 1 ? 'zi' : 'zile'} absent` : ''}.`))),
      cuId('cereri', cereri(d, cod, reia, trimis)), // ✉️ sus, chiar sub titlu (Flavian, 01.01.2027): absența, învoirea, cine îl ia
      d.sanatate?.incidente.some((i) => !i.vazut_la) ? cuId('sanatate', sanatate(d, cod)) : null, // 🩹 un incident neconfirmat: sus
      d.notificari ? notificariFamilie(h, { baza: `/api${B}/p/${encodeURIComponent(cod)}`, date: d.notificari, clasaCard: 'g-card', laSchimbare }) : null,
      deRaspuns ? acorduri(d, cod, reiaAcord, acordOk) : null,
      reinsSus ? cuId('reinscriere', reinscriere(d, cod, app, reia)) : null,
      saptamana(d),
      echipa(d),
      expeditie(d),
      cuId('azi', preluare(d, cod, reia)),
      teme(d),
      AS ? extraAS(cod) : null, // 📈 raportul lunar, 🚶 orele de preluare, 🏫 temele de la învățătoare (parinte-as.js)
      cuId('seara', seara(d, cod)),
      cuId('anunturi', anunturi(d, cod, necitite, reia)),
      d.sanatate?.incidente.some((i) => !i.vazut_la) ? null : cuId('sanatate', sanatate(d, cod)), // 💊 medicamentele și 🩹 incidentele
      cuId('album', album(d, cod)),
      cuId('plata', plata(d)),
      optionale(d),
      deRaspuns ? null : acorduri(d, cod, reiaAcord, acordOk),
      reinsSus ? null : cuId('reinscriere', reinscriere(d, cod, app, reia)),
      meniu(d),
      acasa(d),
      aziAcasa(d),
      h('p', { class: 'g-mic' }, tx('Linkul acestei pagini e doar pentru familia copilului: nu îl dați mai departe. Dacă l-ați pierdut sau a ajuns la altcineva, cereți grădiniței un link nou.')))));
  // deschisă dintr-o notificare de pe telefon (…#plata): la prima afișare, pagina merge la cardul potrivit
  if (!sarit && location.hash.length > 1) {
    sarit = true;
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ block: 'start' });
  }
}
let sarit = false;

/** 🎒 Ce are în plus pagina familiei de la after-school, încărcat la nevoie (parinte-as.js). */
function extraAS(cod) {
  const loc = h('div', { class: 'g-continut' });
  import('./parinte-as.js').then((m) => m.sectiuni(loc, cod)).catch(() => {});
  return loc;
}

// ✍️ Acordurile cerute de centru: tot textul, „Da” sau „Nu” cu numele ca semnătură; se pot schimba oricând (istoricul rămâne).
// Cât timp nu e răspuns (sau textul s-a schimbat), centrul îl socotește „Nu”.
const cand = (la) => (la ? new Date(`${la.replace(' ', 'T')}Z`).toLocaleString('ro-RO', { timeZone: 'Europe/Bucharest', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
const CHEIE_SEMN = 'je:centru:semnatura';
function acorduri(d, cod, reia, ok) {
  const lista = d.acorduri || [];
  if (!lista.length) return null;
  const n = lista.filter((a) => a.stare === 'nedat' || a.stare === 'vechi').length;
  const c = card(`✍️ Acordurile${n ? ` (${n} de răspuns)` : ''}`,
    ok ? h('p', { class: 'g-ok', role: 'status' }, ok) : null,
    h('p', { class: 'g-mic' }, tx('Citiți fiecare acord și răspundeți „Da” sau „Nu”, cu numele dumneavoastră ca semnătură. Răspunsul îl puteți schimba oricând, de aici. Cât timp nu răspundeți, grădinița îl socotește „Nu”.')),
    h('div', { class: 'g-lista' }, ...lista.map((a) => unAcord(a, cod, reia))));
  if (ok) requestAnimationFrame(() => c.scrollIntoView({ block: 'start' }));
  return c;
}
function unAcord(a, cod, reia) {
  const STARE = { da: ['verde', '✅ Ați răspuns: Da'], nu: ['rosu', '❌ Ați răspuns: Nu'], vechi: ['galben', '⚠️ Textul s-a schimbat: vă rugăm să răspundeți din nou'], nedat: ['galben', 'Fără răspuns încă (se socotește „Nu”)'] }[a.stare];
  const loc = h('div');
  const err = h('div', { 'aria-live': 'polite' });
  let semnTinut = '';
  try { semnTinut = localStorage.getItem(CHEIE_SEMN) || ''; } catch { /* fără localStorage */ }
  const formular = () => {
    const nume = h('input', { name: 'semnatura', maxLength: 80, required: true, autocomplete: 'name', value: a.ultim?.semnatura || semnTinut, placeholder: 'De exemplu: Ana Popescu, mama' });
    const trimite = async (raspuns, buton) => {
      if (!nume.reportValidity()) return;
      buton.disabled = true;
      try {
        await api.post(`${B}/p/${encodeURIComponent(cod)}/acorduri/${a.id}`, { raspuns, semnatura: nume.value, versiune: a.versiune });
        try { localStorage.setItem(CHEIE_SEMN, nume.value); } catch { /* fără localStorage */ }
        reia(`✓ Am primit răspunsul „${raspuns === 'da' ? 'Da' : 'Nu'}” la „${a.titlu}”.`);
      } catch (ex) { err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, ex.message)); buton.disabled = false; }
    };
    loc.replaceChildren(h('form', { class: 'g-form', onsubmit: (e) => e.preventDefault() },
      h('label', {}, 'Numele dumneavoastră (semnătura)', nume),
      h('p', { class: 'g-mic' }, 'Doar numele, fără CNP sau serie de buletin. Păstrăm data și ora răspunsului.'),
      h('div', { class: 'g-acord-butoane' },
        h('button', { class: 'g-btn', type: 'button', onclick: (e) => trimite('da', e.currentTarget) }, '✅ Da, sunt de acord'),
        h('button', { class: 'g-btn alb', type: 'button', onclick: (e) => trimite('nu', e.currentTarget) }, '❌ Nu sunt de acord'),
        a.stare === 'da' || a.stare === 'nu' ? h('button', { class: 'g-btn alb', type: 'button', onclick: () => loc.replaceChildren() }, 'Renunță') : null),
      err));
  };
  const el = h('article', { class: `g-acord ${a.stare}` },
    h('div', { class: 'g-rand' }, h('b', {}, a.titlu), h('span', { class: 'g-spatiu' }), h('span', { class: `g-eticheta ${STARE[0]}` }, STARE[1])),
    h('p', { class: 'g-text', 'data-fara-traducere': '' }, a.text),
    a.stare === 'vechi' ? h('p', { class: 'g-mic' }, `Textul s-a schimbat pe ${cand(a.schimbat_la)}. Răspunsul dat înainte era pentru textul vechi și nu mai contează.`) : null,
    a.stare === 'da' || a.stare === 'nu' ? h('div', { class: 'g-rand' }, h('span', { class: 'g-mic' }, `Semnat: ${a.ultim.semnatura}, ${cand(a.ultim.la)}.`), h('span', { class: 'g-spatiu' }),
      h('button', { class: 'g-btn alb mic', type: 'button', onclick: formular }, '✏️ Schimbă răspunsul')) : null,
    loc,
    a.istoric.length > 1 || a.stare === 'vechi' ? h('details', {}, h('summary', { class: 'g-mic' }, `Răspunsurile de până acum (${a.istoric.length})`),
      h('ul', { class: 'g-lista g-linii' }, ...a.istoric.map((x) => h('li', {}, `${cand(x.la)} · ${x.da ? 'Da' : 'Nu'} · ${x.semnatura}${x.pentru_textul_vechi ? ' · pentru textul vechi' : ''}`)))) : null);
  if (a.stare === 'nedat' || a.stare === 'vechi') formular();
  return el;
}

/** 🗺️ Expediția grupei: un singur rând, al grupei (nimic despre copil sau despre alți copii). */
function expeditie(d) {
  const x = d.expeditie;
  if (!x) return null;
  return h('section', { class: 'g-card g-expeditie' },
    h('div', { style: { display: 'flex', gap: '12px', alignItems: 'center' } },
      h('span', { 'aria-hidden': 'true', style: { fontSize: '40px', lineHeight: '1', width: '58px', height: '58px', display: 'grid', placeItems: 'center', background: '#fff7ed', border: '3px solid #fdba74', borderRadius: '50%', flex: 'none' } }, x.emoji),
      h('div', {},
        h('b', {}, x.gata ? `🏁 Grupa a ajuns la capătul expediției, la ${x.nume}!` : x.oprire ? `🗺️ Grupa a ajuns la ${x.nume}` : `🗺️ Grupa a pornit în expediție, din ${x.nume}`),
        h('div', { class: 'g-mic' }, `„${x.harta}”${x.oprire ? ` · oprirea ${x.oprire} din ${x.total_opriri}` : ''} · pașii sunt ai întregii grupe`))));
}

function anunturi(d, cod, necitite, reia) {
  return card(`📣 Anunțuri${necitite ? ` (${necitite} ${necitite === 1 ? 'nou' : 'noi'})` : ''}`,
    d.anunturi.length ? h('div', { class: 'g-lista' }, ...d.anunturi.map((a) => h('article', { class: `g-anunt ${a.citit ? '' : 'nou'}` },
      h('div', { class: 'g-rand' }, h('b', {}, (a.important ? '⭐ ' : '') + a.titlu), h('span', { class: 'g-spatiu' }), h('span', { class: 'g-mic' }, tx(`${a.autor}${a.toata ? ' · toată grădinița' : ''} · ${scurt(ziRo(a.created_at))}`))),
      h('p', { class: 'g-text', 'data-fara-traducere': '' }, a.text),
      a.citit ? h('span', { class: 'g-mic' }, '✓ Citit') : h('button', { class: 'g-btn mic', type: 'button', onclick: async (e) => { e.target.disabled = true; await api.post(`${B}/p/${encodeURIComponent(cod)}/citit/${a.id}`).catch(() => {}); reia(); } }, '✓ Am citit')))) : h('p', { class: 'g-muted' }, 'Niciun anunț încă.'));
}

function cereri(d, cod, reia, trimis) {
  const loc = h('div');
  const err = h('div');
  const alege = (t) => {
    const azi0 = azi();
    const f = h('form', { class: 'g-form' },
      h('p', { class: 'g-mic' }, t.ajutor),
      t.perioada ? h('div', { class: 'g-rand-form' },
        h('label', {}, 'De la', h('input', { type: 'date', name: 'de', value: azi0, required: true })),
        h('label', {}, 'Până la', h('input', { type: 'date', name: 'pana', value: azi0, required: true }))) : null,
      h('label', {}, t.id === 'preluare' ? 'Cine vine după copil și la ce oră' : tx('Mesajul pentru educatoare'), h('textarea', { name: 'text', rows: 3, maxLength: 2000, required: t.id !== 'absenta', placeholder: t.id === 'preluare' ? 'De exemplu: azi îl ia bunica, Maria Popescu, la ora 16.' : '' })),
      h('label', {}, 'Semnătura (cine scrie)', h('input', { name: 'semnatura', maxLength: 80, placeholder: 'De exemplu: mama, Ana Popescu' })),
      err,
      h('div', { class: 'g-rand' }, h('button', { class: 'g-btn', type: 'submit' }, '📤 Trimite'), h('button', { class: 'g-btn alb', type: 'button', onclick: () => loc.replaceChildren() }, 'Renunță')));
    f.onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api.post(`${B}/p/${encodeURIComponent(cod)}/cereri`, { tip: t.id, ...Object.fromEntries(new FormData(f)) });
        reia(tx(`✓ Am trimis: ${t.nume}. Îl vedeți mai jos, la „Ce ați trimis”; răspunsul educatoarei apare tot acolo.`));
      } catch (ex) { err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, ex.message)); }
    };
    loc.replaceChildren(h('h3', {}, `${t.ic} ${t.nume}`), f);
  };
  return card(tx('✉️ Către educatoare'),
    h('div', { class: 'g-scurtaturi' }, ...d.tipuri.map((t) => h('button', { class: 'g-btn alb', type: 'button', onclick: () => alege(t) }, `${t.ic} ${t.nume}`))),
    trimis ? h('p', { class: 'g-ok', role: 'status' }, trimis) : null,
    loc,
    // sus pe pagină, istoricul stă strâns; se deschide singur cât o cerere așteaptă răspuns (sau imediat după trimitere)
    d.cereri.length ? h('details', { class: 'g-lista', open: !!trimis || d.cereri.some((c) => c.stare === 'noua') }, h('summary', {}, h('b', {}, `Ce ați trimis (${d.cereri.length})`)), ...d.cereri.map((c) => h('article', { class: `g-cerere ${c.stare}` },
      h('div', { class: 'g-rand' }, h('b', {}, `${c.ic} ${c.tip_text}`), h('span', { class: 'g-spatiu' }), h('span', { class: `g-eticheta ${c.stare === 'rezolvata' ? 'verde' : c.stare === 'respinsa' ? 'rosu' : ''}` }, c.stare_text)),
      c.de ? h('p', {}, c.de === c.pana ? data(c.de) : `${scurt(c.de)} – ${scurt(c.pana)}`) : null,
      !AS && c.aviz ? h('p', { class: 'g-mic' }, '🩺 Copilul lipsește mai mult de 3 zile: la revenire, aduceți avizul epidemiologic de la medicul de familie.') : null,
      h('p', { class: 'g-text', 'data-fara-traducere': '' }, c.text),
      c.raspuns ? h('p', { class: 'g-raspuns' }, '💬 ', c.raspuns) : null))) : null);
}

// 🌙 Raportul de seară: ce a făcut copilul azi, două întrebări pentru drum și un joc de 5 minute pentru acasă
function zi1(r) {
  return h('div', { class: 'g-seara' },
    r.tema ? h('p', { class: 'g-mic' }, `${AS ? 'Activitatea zilei' : 'Tema zilei'}: ${r.tema}`) : null,
    h('p', { class: 'g-text', 'data-fara-traducere': '' }, r.text),
    r.stare || r.masa || r.somn || r.bife.length ? h('div', { class: 'g-rand' }, ...[r.stare ? `${r.stare.ic} ${r.stare.nume}` : null, r.masa ? `🍽️ ${r.masa}` : null, r.somn ? `😴 ${r.somn}` : null, ...r.bife.map((b) => `${b.ic} ${b.nume}`)].filter(Boolean).map((t) => h('span', { class: 'g-eticheta' }, t))) : null,
    r.intrebari.length ? h('div', {}, h('b', {}, '❓ Pe drum spre casă, întrebați:'), h('ul', { class: 'g-intrebari' }, ...r.intrebari.map((q) => h('li', {}, q)))) : null,
    r.joc ? h('div', {}, h('b', {}, AS ? '🏡 Seara, 10 minute acasă: ' : '🎲 Un joc de 5 minute acasă: '), r.joc) : null);
}
function seara(d, cod) {
  if (!d.seara?.length) return null;
  const [r, ...vechi] = d.seara;
  if (!r.citit) api.post(`${B}/p/${encodeURIComponent(cod)}/seara/${r.id}/citit`).catch(() => {});
  return card(tx(`🌙 ${r.zi === azi() ? 'Ziua de azi' : scurt(r.zi)} la grădiniță`),
    zi1(r),
    vechi.length ? h('details', {}, h('summary', { class: 'g-mic' }, 'Zilele dinainte'), ...vechi.map((x) => h('div', { class: 'g-lista' }, h('h3', {}, data(x.zi)), zi1(x)))) : null);
}

// 💰 Cât aveți de plată: doar lunile închise de grădiniță (contribuția pentru hrană); plata se face la grădiniță
const lei = (b) => `${(Number(b || 0) / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const lunaAnt = (l) => { const [a, m] = l.split('-').map(Number); return new Date(Date.UTC(a, m - 2, 15)).toISOString().slice(0, 7); };
/** 🚪 Când a sosit și când a plecat azi (cu cine), și cine are voie să-l ia (fără telefoane). Familia adaugă persoane
 * pe listă și le scoate doar pe cele adăugate de ea; pe cele trecute de grădiniță le scoate grădinița. */
function preluare(d, cod, reia) {
  const p = d.preluare;
  if (!p) return null;
  const a = p.azi;
  const err = h('div');
  const loc = h('div');
  const url = `${B}/p/${encodeURIComponent(cod)}/persoane`;
  const deschide = h('button', { class: 'g-btn alb', type: 'button', onclick: () => { deschide.style.display = 'none'; formular(); } }, '+ Adaugă o persoană');
  const formular = () => {
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Numele și prenumele', h('input', { name: 'nume', maxLength: 60, required: true, autocomplete: 'off', placeholder: 'De exemplu: Elena Popescu' })),
      h('label', {}, 'Cine este', h('select', { name: 'relatie' }, h('option', { value: '' }, '—'), ...(p.relatii || []).map((r) => h('option', { value: r }, r)))),
      h('label', {}, tx('Telefonul (opțional, îl vede doar grădinița)'), h('input', { name: 'telefon', type: 'tel', maxLength: 20 })),
      h('p', { class: 'g-mic' }, 'Nu scrieți CNP-ul, data nașterii sau seria buletinului: la plecare, educatoarea verifică actul de identitate.'),
      err,
      h('div', { class: 'g-rand' }, h('button', { class: 'g-btn', type: 'submit' }, '+ Adaugă pe listă'), h('button', { class: 'g-btn alb', type: 'button', onclick: () => { loc.replaceChildren(); deschide.style.display = ''; } }, 'Renunță')));
    f.onsubmit = async (e) => {
      e.preventDefault();
      try { await api.post(url, Object.fromEntries(new FormData(f))); reia(); } catch (ex) { err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, ex.message)); }
    };
    loc.replaceChildren(f);
  };
  const scoate = async (x, buton) => {
    if (!confirm(`Scoateți de pe listă: ${x.nume}?`)) return;
    buton.disabled = true;
    try { await api.del(`${url}/${x.id}`); reia(); } catch (ex) { err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, ex.message)); buton.disabled = false; }
  };
  return card(tx('🚪 Azi la grădiniță'),
    !a && [0, 6].includes(new Date(`${azi()}T12:00:00Z`).getUTCDay()) ? null : h('p', {}, tx(!a ? (p.absent_azi ? `Pentru azi, grădinița a notat o absență pentru ${d.copil.prenume}.` : `${d.copil.prenume} nu a ajuns încă azi la grădiniță.`) : a.plecat_la ? `A sosit la ${a.sosit_la} și a plecat la ${a.plecat_la}, cu ${a.luat_de}.` : `A sosit la ${a.sosit_la}. E la grădiniță.`)),
    oraSosire(d, cod, reia),
    h('h3', {}, '👥 Cine poate veni după copil'),
    p.persoane.length
      ? h('ul', { class: 'g-lista g-persoane' }, ...p.persoane.map((x) => h('li', { class: 'g-rand' },
        h('span', {}, h('b', {}, x.nume), x.relatie ? ` (${x.relatie})` : ''),
        h('span', { class: 'g-spatiu' }),
        x.de_familie ? h('span', { class: 'g-mic' }, 'adăugată de dumneavoastră') : h('span', { class: 'g-mic' }, tx('trecută de grădiniță')),
        x.de_familie ? h('button', { class: 'g-btn alb mic', type: 'button', 'aria-label': `Scoate de pe listă: ${x.nume}`, onclick: (e) => scoate(x, e.currentTarget) }, '🗑️') : null)))
      : h('p', { class: 'g-muted' }, 'Nu e nimeni pe listă încă.'),
    err,
    p.persoane.length < (p.max || 8) ? h('div', {}, deschide, loc) : h('p', { class: 'g-mic' }, `Pe listă pot fi cel mult ${p.max} persoane.`),
    h('p', { class: 'g-mic' }, tx('Dacă azi vine altcineva, o singură dată, scrieți mai jos, la „🚸 Cine îl ia azi”, numele și prenumele persoanei. Pe cineva trecut de grădiniță îl scoate de pe listă doar educatoarea: scrieți-i la „✉️ Alt mesaj pentru educatoare”.')),
    AS ? coduriPredare(d, cod, reia) : null);
}
/** 🕗 Ora la care ajunge de obicei copilul (opțional): dacă într-o zi întârzie mult, personalul vede și vă poate suna. */
function oraSosire(d, cod, reia) {
  const p = d.preluare;
  const ora = h('input', { type: 'time', value: p.ora_sosire || '', 'aria-label': 'Ora obișnuită de sosire' });
  const mes = h('div', { 'aria-live': 'polite' });
  const salveaza = async (v, buton) => {
    buton.disabled = true;
    try { await api.put(`${B}/p/${encodeURIComponent(cod)}/ora-sosire`, { ora: v }); reia(); } catch (ex) { mes.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, ex.message)); buton.disabled = false; }
  };
  return h('details', { class: 'g-ora-obisnuita' },
    h('summary', {}, p.ora_sosire ? `🕗 De obicei ajunge la ${p.ora_sosire}` : '🕗 La ce oră ajunge de obicei? (opțional)'),
    h('p', { class: 'g-mic' }, tx(`Dacă într-o zi ${d.copil.prenume} nu ajunge la 15 minute după ora aceasta și nu ați anunțat absența, educatoarea vede în portal că nu a ajuns încă și vă poate suna. Nu primiți niciun mesaj automat.`)),
    h('div', { class: 'g-rand' }, ora,
      h('button', { class: 'g-btn alb mic', type: 'button', onclick: (e) => salveaza(ora.value, e.currentTarget) }, '💾 Salvează ora'),
      p.ora_sosire ? h('button', { class: 'g-btn alb mic', type: 'button', onclick: (e) => salveaza('', e.currentTarget) }, 'Fără oră') : null),
    mes);
}
/** 🔐 Codurile de predare: doar familia le vede. Fiecare persoană de pe listă are un cod; „cod de o zi” pentru cineva care vine o dată. */
function coduriPredare(d, cod, reia) {
  const p = d.preluare;
  const err = h('div');
  const baza = `${B}/p/${encodeURIComponent(cod)}/predare`;
  const fa = async (fn) => { try { await fn(); reia(); } catch (e) { err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, e.message)); } };
  const f = h('form', { class: 'g-form g-rand-form' },
    h('label', {}, 'Numele și prenumele', h('input', { name: 'nume', maxLength: 60, required: true, placeholder: 'De exemplu Dan Ionescu' })),
    h('label', {}, 'Cine este', h('select', { name: 'relatie' }, h('option', { value: '' }, '—'), ...(p.relatii || []).map((r) => h('option', { value: r }, r)))),
    h('button', { class: 'g-btn alb', type: 'submit' }, '+ Fă un cod de o zi'));
  f.onsubmit = (e) => { e.preventDefault(); fa(() => api.post(`${baza}/zi`, Object.fromEntries(new FormData(f)))); };
  // ▦ codul și ca QR (animatorul îl scanează de pe telefonul persoanei, unde telefonul lui are cameră); 📤 codul de o zi se trimite
  const qr = (x) => h('button', { class: 'g-btn alb mic', type: 'button', 'aria-label': `Codul ca QR: ${x.nume}`, onclick: (e) => {
    const b = e.currentTarget;
    const img = b.parentElement.querySelector('.g-qr-predare');
    if (img) return img.remove();
    b.after(h('img', { class: 'g-qr-predare', src: `/api/qr.svg?text=${encodeURIComponent(textQr(x.cod))}`, alt: `QR cu codul ${x.cod}`, width: 160, height: 160 }));
  } }, '▦ QR');
  const textZi = (x) => `Codul pentru ${d.copil.prenume} de la ${d.copil.gradinita || 'after-school'}: ${x.cod}. Merge doar azi: spuneți-l animatorului la plecare.`;
  const trimite = (x) => h('button', { class: 'g-btn alb mic', type: 'button', onclick: async (e) => {
    if (navigator.share) { try { await navigator.share({ text: textZi(x) }); } catch {} return; }
    try { await navigator.clipboard.writeText(textZi(x)); e.currentTarget.textContent = '✓ Copiat'; } catch { prompt('Copiați mesajul:', textZi(x)); }
  } }, '📤 Trimite');
  return h('details', { class: 'g-predare', id: 'predare', open: !!p.coduri_zi?.length || location.hash === '#predare' },
    h('summary', {}, h('b', {}, '🔐 Codurile de predare')),
    h('p', { class: 'g-mic' }, `Fiecare persoană care poate veni după ${d.copil.prenume} are un cod de 4 cifre. Spuneți-i codul ei: la plecare, animatorul îl cere și îl tastează, iar aplicația îi arată numele persoanei. Codurile le vedeți doar dumneavoastră, pe această pagină.`),
    p.persoane.length
      ? h('ul', { class: 'g-lista' }, ...p.persoane.map((x) => h('li', {}, `${x.nume}${x.relatie ? ` (${x.relatie})` : ''}: `, h('b', { class: 'g-cod' }, x.cod || '—'), ' ', x.cod ? qr(x) : null, ' ',
        h('button', { class: 'g-btn alb mic', type: 'button', onclick: () => confirm(`Faceți un cod nou pentru ${x.nume}? Codul vechi nu mai merge.`) && fa(() => api.post(`${baza}/${x.id}/cod-nou`)) }, '🔄 Cod nou'))))
      : null,
    p.coduri_zi?.length
      ? h('div', {}, h('p', { class: 'g-mic' }, h('b', {}, 'Coduri de o zi (merg doar azi):')),
        h('ul', { class: 'g-lista' }, ...p.coduri_zi.map((x) => h('li', {}, `${x.nume}${x.relatie ? ` (${x.relatie})` : ''}: `, h('b', { class: 'g-cod' }, x.cod), ' ', trimite(x), ' ', qr(x), ' ',
          h('button', { class: 'g-btn alb mic', type: 'button', onclick: () => fa(() => api.del(`${baza}/zi/${x.id}`)) }, '🗑️ Șterge')))))
      : null,
    h('p', { class: 'g-mic' }, 'Vine azi cineva care nu e pe listă? Faceți-i un cod de o zi și trimiteți-i-l cu „📤 Trimite” (merge doar azi). Animatorul vede numele persoanei, nu codul. Cu „▦ QR”, codul se poate arăta și ca imagine, pentru animatorul care îl scanează.'),
    f, err);
}
/** 📚 After-school: temele de azi, cum au rămas și cât ajutor a trebuit (fără note: nu e catalog). */
function teme(d) {
  const x = d.preluare?.teme;
  if (!x?.length) return null;
  if (x.some((t) => t.materie === 'toate')) return card('📚 Temele de azi', h('p', {}, 'Azi nu a avut teme de făcut la after-school.'));
  return card('📚 Temele de azi',
    h('ul', { class: 'g-lista g-teme' }, ...x.map((t) => h('li', {}, h('b', {}, `${t.materie_text}: `), `${t.stare_text}`, t.ajutor ? ` · ${t.ajutor_text.toLowerCase()}` : '', t.nota ? h('div', { class: 'g-mic' }, t.nota) : null))),
    x.some((t) => t.stare === 'acasa' || t.stare === 'partial') ? h('p', { class: 'g-mic' }, 'Ce a rămas „pentru acasă” sau „parțial” se termină acasă, în seara aceasta.') : null);
}

/** 📲 After-school: invitația la aplicația pentru familii (gratuită), cu codul centrului; fără preț. */
function acasa(d) {
  const a = d.acasa;
  if (!a) return null;
  return card('📲 Și acasă, în aplicația sKOOLplay',
    h('p', {}, `Aplicația pentru familii este gratuită. Raportul de seară și anunțurile vin și pe telefon, iar ${d.copil.prenume} are lecții și jocuri pentru clasa sa, de făcut acasă.`),
    h('p', {}, 'Codul after-school-ului: ', h('b', { class: 'g-cod' }, a.cod), a.demo ? ' (centru demo: codul arată doar cum funcționează)' : ` · ${a.zile} de zile de Premium, o singură dată pe familie, fără card.`),
    h('a', { class: 'g-btn', href: a.link }, '📲 Deschide aplicația pentru familii'),
    h('p', { class: 'g-mic' }, 'Linkul leagă copilul de contul dumneavoastră și pune codul singur. Animatorul nu vede nimic din ce face copilul acasă.'));
}

/** 🌉 Grădiniță: invitația să lege aplicația de acasă (3–6 ani) de tema grupei. Apare doar cu aplicația de acasă pornită. */
function aziAcasa(d) {
  if (!d.azi_acasa) return null;
  return card('🌉 Azi la grădiniță, și acasă',
    h('p', {}, `În aplicația sKOOLplay pentru acasă (3–6 ani), ${d.copil.prenume} poate găsi în fiecare zi tema de azi a grupei, cu 1–2 jocuri pe aceeași temă: aceeași idee la grădiniță și acasă.`),
    h('p', {}, 'Cum: în aplicație, la ⚙️ setările copilului, la „🌉 Azi la grădiniță”, lipiți linkul acestei pagini și bifați acordul.'),
    h('a', { class: 'g-btn', href: '/familie' }, '📲 Deschide aplicația pentru familii'),
    h('p', { class: 'g-mic' }, 'Spre acasă merge doar tema săptămânii și ziua. Nimic despre prezență, rapoarte sau alți copii; grădinița nu vede nimic din ce face copilul acasă. Legătura se desface oricând, din aceeași setare.'));
}

/** Din ce se compune suma unei luni închise, plățile primite și restul. */
function lunaPlata(x, d) {
  const P = x.taxa || x.program_text; // 🏡 privată / 🎒 after-school: taxa (abonamentul), masa, opționalele
  const rand = (text, suma) => h('li', { class: 'g-rand' }, h('span', {}, text), h('span', { class: 'g-spatiu' }), h('span', { class: 'g-nowrap' }, suma));
  const optionale = x.optionale || [];
  return h('div', { class: 'g-plata' },
    h('span', {}, `${P ? 'De plată' : 'Contribuția pentru hrană'}, ${numeLuna(x.luna)}:`),
    h('span', { class: 'g-suma' }, h('b', {}, x.de_plata < 0 ? '0 lei' : lei(x.de_plata)), ' ',
      x.stare === 'platit' ? h('span', { class: 'g-eticheta verde' }, '✓ Plătit') : x.stare === 'partial' ? h('span', { class: 'g-eticheta galben' }, 'Plătit parțial') : x.stare === 'neplatit' ? h('span', { class: 'g-eticheta' }, 'Neplătit încă') : null),
    h('details', { class: 'g-compozitie', open: x.stare !== 'platit' }, h('summary', { class: 'g-mic' }, 'Din ce se compune'),
      h('ul', { class: 'g-lista g-linii' },
        x.program_text && x.taxa ? rand(x.program_text, lei(x.taxa)) : null,
        x.taxa && !x.program_text ? rand('Taxa lunară', lei(x.taxa)) : null,
        x.brut ? rand(tx(`${P ? 'Masa: ' : ''}${x.zile} zile de grădiniță × ${lei(x.tarif)}`), lei(x.brut)) : null,
        x.report_zile ? rand(`Minus ${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} de absență din ${numeLuna(lunaAnt(x.luna))}`, `−${lei(x.report_bani)}`) : null,
        ...optionale.map((o) => rand(o.grup || o.tabara ? o.nume : `Opțional: ${o.nume}`, lei(o.pret))),
        x.frati ? rand('Reducerea pentru frați', `−${lei(x.frati)}`) : null,
        x.scutire ? rand(`${P ? 'Reducere' : 'Scutire'}: ${x.scutire}%`, `−${lei(x.reducere || 0)}`) : null, // suma în lei, ca rândurile să dea totalul (testarea v139)
        x.credit ? rand('Plătit în plus luna trecută', `−${lei(x.credit)}`) : null, // 💵 se scade singur, după reducere
        rand(h('b', {}, 'Total de plată'), h('b', {}, x.de_plata < 0 ? '0 lei' : lei(x.de_plata))))),
    x.de_plata < 0 ? h('span', { class: 'g-mic' }, `Rămân ${lei(-x.de_plata)} în avans, pentru luna următoare.`) : null,
    x.credit_ramas ? h('span', { class: 'g-mic' }, `Din ce ați plătit în plus rămân ${lei(x.credit_ramas)}; se scad din luna următoare.`) : null,
    x.plati?.length ? h('div', {}, h('b', { class: 'g-mic' }, 'Plățile primite:'),
      h('ul', { class: 'g-lista g-linii' }, ...x.plati.map((p) => h('li', { class: 'g-rand' }, h('span', {}, `${scurt(p.zi)} · ${p.metoda_text}${p.document ? ` · nr. ${p.document}` : ''}`), h('span', { class: 'g-spatiu' }), h('span', { class: 'g-nowrap' }, lei(p.suma)))))) : null,
    x.stare === 'nimic' ? null : h('span', {}, x.plus ? `Ați plătit cu ${lei(x.plus)} mai mult; suma se scade din luna următoare.` : x.rest ? h('b', {}, `Rest de plată: ${lei(x.rest)}`) : '✓ Nu mai aveți nimic de plată pentru această lună.'),
    x.rest && d.plata.cont && x !== d.plata.luni[0] ? h('span', { class: 'g-mic' }, 'La detaliile plății scrieți: ', h('b', {}, x.referinta)) : null);
}
function plata(d) {
  if (!d.plata) return null;
  const [x, ...vechi] = d.plata.luni;
  return card('💰 Cât aveți de plată',
    lunaPlata(x, d),
    d.plata.cont ? h('p', { class: 'g-mic' }, h('b', {}, '🏦 Contul pentru plată: '), d.plata.cont, h('br'), h('b', {}, 'La detaliile plății scrieți: '), x.referinta || d.plata.referinta) : null,
    h('p', { class: 'g-mic' }, tx(`${d.plata.regula}${d.plata.ora_limita ? ` Absența se anunță aici, la „🤒 Anunț de absență”, până la ora ${d.plata.ora_limita} în ziua respectivă.` : ''}${d.plata.nota ? ` ${d.plata.nota.replace(/\.$/, '')}.` : ''} ${d.plata.cont ? 'Plătiți în contul de mai sus sau la grădiniță, cum ați stabilit' : 'Plata se face la grădiniță, cum v-a spus secretariatul'}; pentru întrebări, vorbiți cu secretariatul sau cu contabilitatea. Plățile apar aici după ce le trece grădinița.`)),
    vechi.length ? h('details', {}, h('summary', { class: 'g-mic' }, 'Lunile dinainte'),
      ...vechi.map((v) => h('details', { class: 'g-luna-veche' }, h('summary', {}, `${numeLuna(v.luna)}: ${v.de_plata < 0 ? '0 lei' : lei(v.de_plata)}${v.stare === 'platit' ? ' · ✓ plătit' : v.stare === 'partial' ? ` · rest ${lei(v.rest)}` : v.stare === 'neplatit' ? ' · neplătit' : ''}`), lunaPlata(v, d)))) : null);
}

/** 📚 Opționalele: cele la care e înscris copilul (descrierea, orarul, prețul) și, strânse, celelalte ale centrului. Doar informație. */
function optionale(d) {
  const o = d.optionale;
  if (!o) return null;
  const unul = (x) => h('li', {},
    h('div', { class: 'g-rand' }, h('b', {}, x.nume), h('span', { class: 'g-spatiu' }), h('span', { class: 'g-nowrap' }, `${lei(x.pret)} pe lună`)),
    x.orar || x.profesor || x.varsta ? h('div', { class: 'g-mic' }, [x.orar ? `🕒 ${x.orar}` : '', x.profesor ? `cu ${x.profesor}` : '', x.varsta ? `pentru ${x.varsta}` : ''].filter(Boolean).join(' · ')) : null,
    x.descriere ? h('div', { class: 'g-text' }, x.descriere) : null);
  return card('📚 Opționalele',
    o.ale.length
      ? h('div', {}, h('p', {}, `${d.copil.prenume} participă la:`), h('ul', { class: 'g-lista g-optionale' }, ...o.ale.map(unul)))
      : h('p', { class: 'g-muted' }, `${d.copil.prenume} nu participă la niciun opțional.`),
    o.altele.length ? h('details', {}, h('summary', { class: 'g-mic' }, tx(`Celelalte opționale ale grădiniței (${o.altele.length})`)), h('ul', { class: 'g-lista g-optionale' }, ...o.altele.map(unul))) : null,
    h('p', { class: 'g-mic' }, tx('Prețul opționalelor intră în suma lunii. Pentru înscriere, renunțare sau întrebări, vorbiți cu directorul grădiniței.')));
}

function meniu(d) {
  const al = d.alergeni;
  const zile = d.meniu.zile.filter((z) => z.mese.some((m) => m.fel));
  return card('🍽️ Meniul săptămânii',
    zile.length ? h('div', { class: 'g-meniu' }, ...zile.map((z) => h('div', { class: `g-meniu-zi ${z.zi === azi() ? 'azi' : ''}` },
      h('h3', {}, data(z.zi)),
      ...z.mese.filter((m) => m.fel).map((m) => h('div', { class: 'g-masa' }, h('span', { class: 'g-mic' }, m.masa_text), h('span', {}, m.fel), m.alergeni.length ? h('span', { class: 'g-mic' }, '⚠️ ' + m.alergeni.map((a) => al[a]).join(', ')) : null))))) : h('p', { class: 'g-muted' }, 'Meniul acestei săptămâni nu e trecut încă.'),
    h('p', { class: 'g-mic' }, tx('Copilul are o alergie? Spuneți-i educatoarei (sau scrieți-i aici, la „Alt mesaj”): o trece în fișa copilului, pe care o văd doar educatoarea și directorul.')));
}

/** 👥 Echipa grupei: educatoarele și ajutorul (îngrijitoarea, profesorul de sprijin), ca familia să știe cine e cu copilul. */
/** 🗓️ Ce face grupa săptămâna aceasta (din planificarea anului a educatoarei). */
function saptamana(d) {
  const s = d.saptamana;
  if (!s) return null;
  return card(`🗓️ Săptămâna aceasta la grupă: ${s.emoji} ${s.titlu}`,
    h('p', { class: 'g-muted' }, `Tema anuală: „${s.tema_text}”`),
    s.parinti ? h('p', {}, s.parinti) : null,
    s.cuvinte.length ? h('p', {}, h('b', {}, 'Cuvintele noi: '), s.cuvinte.join(', ')) : null,
    s.weekend ? h('p', {}, h('b', {}, 'Pentru weekend: '), s.weekend) : null,
    povestiSaptamanii(s.id),
    h('p', { class: 'g-mic' }, `Dacă folosiți sKOOLplay acasă (3–6 ani), la „📚 Împreună” alegeți săptămâna „${s.emoji} ${s.titlu}”: același subiect, în aceeași zi, și aceleași povești.`));
}
/** 📖 Titlurile poveștilor pe care le citește educatoarea săptămâna aceasta (textele întregi sunt acasă, la „📚 Împreună”). */
function povestiSaptamanii(id) {
  const loc = h('p');
  if (id) {
    import('/js/mici/continut/povesti-toate.mjs').then((m) => m.aleSaptamanii(id)).then((l) => {
      if (!l.length) return;
      // cu multe povești (până la 5 pe vârstă), doar numărul și primele titluri: textele sunt acasă, la „📚 Împreună”
      const n3 = l.filter((p) => p.varsta === 3).length;
      const n4 = l.filter((p) => p.varsta === 4).length;
      const titluri = (x, si = ', ') => x.map((p) => `${p.emoji} „${p.titlu}”`).join(si);
      // câte una pe grupă: mică (3 ani), mijlocie (4 ani), mare (5–6 ani, care ascultă și pe cele de 4 ani)
      const exemple = [l.find((p) => p.varsta === 3), l.find((p) => p.varsta === 4), l.find((p) => p.varsta >= 5)].filter(Boolean);
      const cate = l.length <= 3 ? `${titluri(l)}.`
        : `${l.length} (${n3} pentru grupa mică, ${n4} pentru grupa mijlocie, ${l.length - n3 - n4} pentru grupa mare), printre ele ${titluri(exemple, ', ')}. Toate sunt și acasă, la „📚 Împreună”.`;
      loc.replaceChildren(h('b', {}, '📖 Poveștile săptămânii: '), cate, ' Întrebați-l pe copil ce s-a întâmplat în poveste, la început, la mijloc și la sfârșit.');
    }).catch(() => {});
  }
  return loc;
}

function echipa(d) {
  const e = d.echipa;
  if (!e || (!e.educatoare.length && !e.ajutor.length)) return null;
  const oameni = [...e.educatoare.map((n) => [n, tx('Educatoare')]), ...e.ajutor.map((a) => [a.nume, tx(a.rol_text)])];
  return card(tx(`👥 Echipa grupei (${oameni.length} ${oameni.length === 1 ? 'persoană' : 'persoane'})`),
    h('ul', { class: 'g-echipa' }, ...oameni.map(([n, r]) => h('li', {}, h('b', {}, n), h('span', { class: 'g-mic' }, ` · ${r}`)))));
}
