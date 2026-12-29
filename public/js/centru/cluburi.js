// 🎓 Cluburile after-school-ului (încărcat la nevoie din portal.js): kiturile de club pe săptămâni (♟️ șahul, 🔬 micii
// exploratori, 🎭 povești și teatru, 🏗️ micii ingineri, 🎲 jocurile bunicilor). Administratorul sau animatorul pornește un
// kit pentru o grupă sau pentru câțiva copii (de exemplu, cei de la un opțional); apoi, la fiecare săptămână: fișa
// animatorului (scopul, materialele, planul de 45–60 de minute, ce e pe ecran și ce nu, sfaturile pentru CP–I și III–IV),
// „✓ Am făcut ședința” și mesajul pentru familii, trimis prin anunțurile și notificările lor. La final, aceeași diplomă de
// participare pentru toți, de tipărit. Fără clasament: nu se notează rezultate. Rutele: server/routes/as-cluburi.js.
import { h } from '../ui.js';
import { api } from './api.js';

const ROLURI = ['director', 'profesor'];
const zi = (s) => { const d = new Date(`${String(s).slice(0, 10)}T12:00:00Z`); return `${d.getUTCDate()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${d.getUTCFullYear()}`; };
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());

function incarcaCss() {
  if (document.querySelector('link[href="/css/cluburi.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/cluburi.css' }));
}

/** Intrarea: B/cluburi, B/cluburi/fise/<kit>, B/cluburi/<id>, B/cluburi/<id>/diploma. */
export async function cluburi(rest, u) {
  incarcaCss();
  const { stare, B, pagina, card, eroare, link } = u;
  if (!ROLURI.includes(stare.info.gradinita.role)) return pagina(card('🎓 Cluburi', eroare('Cluburile le folosesc administratorul și animatorii.'), link('← Prima pagină', B)));
  const baza = `${B}/${stare.org.id}/kituri`;
  const x = { ...u, baza };
  let m;
  if ((m = rest.match(/^\/fise\/([a-z]+)$/))) return fisePagina(x, m[1]);
  if ((m = rest.match(/^\/(\d+)\/diploma$/))) return diplomaPagina(x, Number(m[1]));
  if ((m = rest.match(/^\/(\d+)$/))) return clubPagina(x, Number(m[1]));
  return listaPagina(x);
}

const puncte = (c) => h('span', { class: 'kc-puncte', 'aria-label': `${c.facute} din ${c.total} ședințe făcute` },
  ...Array.from({ length: c.total }, (_, k) => h('span', { class: `kc-pct${k < c.facute ? ' gata' : k + 1 === c.saptamana && !c.gata ? ' acum' : ''}` })));
const linieClub = (c) => (c.gata ? `${c.kit.emoji} ${c.kit.nume} · s-a încheiat (${c.total} din ${c.total})` : `${c.kit.emoji} ${c.kit.nume} · săptămâna ${c.saptamana} din ${c.total}`);

// ---------------------------------------------------------------- lista: cluburile pornite și kiturile
async function listaPagina(u) {
  const { B, pagina, card, nota, link, btn } = u;
  const d = await api.get(u.baza);
  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, '🎓 Cluburi'), h('p', { class: 'g-muted' }, 'Kituri de club pe săptămâni: fișa animatorului pentru fiecare ședință, ce e pe ecran și ce nu, mesajul pentru familii și diploma de participare de la final.')),
    d.cluburi.length
      ? card('▶ Cluburile pornite', h('div', { class: 'kc-cluburi' }, ...d.cluburi.map((c) => h('a', { class: 'kc-club', href: `${B}/cluburi/${c.id}`, onclick: (e) => { e.preventDefault(); u.mergi(`${B}/cluburi/${c.id}`); } },
        h('b', {}, linieClub(c)),
        h('span', { class: 'g-mic' }, `${c.grupa ? c.grupa.nume : 'Copii aleși'} · ${c.copii} ${c.copii === 1 ? 'copil' : 'copii'}${c.optional ? ` · opționalul „${c.optional.nume}”` : ''}${c.animator ? ` · ${c.animator}` : ''}`),
        puncte(c)))))
      : nota('Niciun club pornit încă. Alegeți un kit de mai jos și apăsați „▶ Pornește clubul”.'),
    card('📦 Kiturile de club', h('div', { class: 'kc-kituri' }, ...d.kituri.map((k) => h('article', { class: 'kc-kit' },
      h('div', { class: 'kc-kit-emoji', 'aria-hidden': 'true' }, k.emoji),
      h('h3', {}, k.nume),
      h('p', {}, k.scurt),
      h('p', { class: 'g-mic' }, `${k.sedinte} săptămâni · ${k.durata} · ${k.pentru}`),
      k.complet ? null : h('p', { class: 'g-mic kc-usor' }, 'Fișe scurte: le completați cu ideile dumneavoastră.'),
      h('div', { class: 'g-rand' }, link('👀 Vezi fișele', `${B}/cluburi/fise/${k.id}`), btn('▶ Pornește clubul', () => porneste(u, d, k))))))),
    h('p', { class: 'g-mic' }, 'Fără clasament: în cluburi nu se notează rezultate și nu se face nicio listă. La final, toți copiii primesc aceeași diplomă de participare.'));
}

/** Fereastra „▶ Pornește clubul”: pentru o grupă, pentru copiii unui opțional sau pentru copii aleși. */
function porneste(u, d, k) {
  const { B, dialog, btn, mesaj } = u;
  const loc = h('div');
  let fel = d.grupe.length ? 'grupa' : 'copii';
  const grupa = h('select', { 'aria-label': 'Grupa' }, ...d.grupe.map((g) => h('option', { value: g.id }, g.nume)));
  const optAles = h('select', { 'aria-label': 'Opționalul' }, ...d.optionale.map((o) => h('option', { value: o.id }, o.nume)));
  const legat = h('select', { 'aria-label': 'Legat de opționalul' }, h('option', { value: '' }, '— niciunul —'), ...d.optionale.map((o) => h('option', { value: o.id }, o.nume)));
  const bife = d.copii.map((c) => h('label', { class: 'kc-bifa' }, h('input', { type: 'checkbox', value: c.id }), ` ${c.nume}`, h('span', { class: 'g-mic' }, ` · ${[c.clasa_text, c.grupa].filter(Boolean).join(', ')}`)));
  const inceput = h('input', { type: 'date', value: azi(), 'aria-label': 'Prima ședință' });
  const animator = d.poate.alege_animator && d.animatori.length ? h('select', { 'aria-label': 'Animatorul clubului' }, h('option', { value: '' }, 'Eu'), ...d.animatori.map((a) => h('option', { value: a.id }, a.name))) : null;
  const zona = h('div', { class: 'kc-zona' });
  const fele = [['grupa', '🎒 O grupă', d.grupe.length], ['copii', '👧 Copii aleși', d.copii.length], ['optional', '📚 Copiii unui opțional', d.poate.din_optional && d.optionale.length]].filter((f) => f[2]);
  const alege = h('div', { class: 'kc-feluri', role: 'radiogroup', 'aria-label': 'Pentru cine' }, ...fele.map(([v, t]) => h('label', { class: 'kc-fel' }, h('input', { type: 'radio', name: 'kc-fel', value: v, checked: v === fel, onchange: () => { fel = v; arata(); } }), ` ${t}`)));
  function arata() {
    zona.replaceChildren(...[
      fel === 'grupa' ? h('label', { class: 'g-form' }, 'Grupa', grupa) : null,
      fel === 'copii' ? h('fieldset', { class: 'kc-copii' }, h('legend', {}, 'Copiii clubului'), ...bife) : null,
      fel === 'optional' ? h('label', { class: 'g-form' }, 'Opționalul (copiii înscriși acum)', optAles) : null,
      fel !== 'optional' && d.optionale.length ? h('label', { class: 'g-form' }, 'Legat de opționalul (dacă e cazul)', legat) : null].filter(Boolean));
  }
  arata();
  if (!fele.length) return dialog(`${k.emoji} ${k.nume}`, h('p', {}, 'Nu aveți încă nicio grupă cu copii. Clubul se pornește pentru o grupă sau pentru copiii din grupele dumneavoastră.'));
  const dl = dialog(`▶ ${k.emoji} ${k.nume}`,
    h('p', { class: 'g-mic' }, `${k.sedinte} ședințe, câte una pe săptămână. Pentru cine pornim clubul?`),
    alege, zona,
    h('label', { class: 'g-form' }, 'Prima ședință', inceput),
    animator ? h('label', { class: 'g-form' }, 'Animatorul clubului', animator) : null,
    loc,
    h('div', { class: 'g-rand' }, btn('▶ Pornește clubul', async (e) => {
      const b = { kit: k.id, inceput: inceput.value };
      if (fel === 'grupa') b.grupa_id = Number(grupa.value);
      if (fel === 'copii') b.copii = bife.map((l) => l.querySelector('input')).filter((i) => i.checked).map((i) => Number(i.value));
      if (fel === 'optional') b.din_optional = Number(optAles.value);
      if (fel !== 'optional' && legat.value) b.optional_id = Number(legat.value);
      if (animator?.value) b.animator_id = Number(animator.value);
      if (fel === 'copii' && !b.copii.length) return mesaj(loc, 'Bifați copiii clubului.', false);
      e.currentTarget.disabled = true;
      try {
        const r = await api.post(u.baza, b);
        dl.close();
        u.mergi(`${B}/cluburi/${r.id}`);
      } catch (ex) { mesaj(loc, ex.message, false); e.target.disabled = false; }
    })));
  return dl;
}

// ---------------------------------------------------------------- fișa unei ședințe
function sectiune(titlu, ...c) { return h('section', { class: 'kc-sec' }, h('h4', {}, titlu), ...c.filter(Boolean)); }
const lista = (xs) => h('ul', {}, ...xs.map((x) => h('li', {}, x)));

function fisa(u, s, parti) {
  const total = s.plan.reduce((n, p) => n + p.minute, 0);
  let t = 0;
  const ecran = s.ecran || {};
  return h('div', { class: 'kc-fisa' },
    h('p', { class: 'kc-scop' }, h('b', {}, '🎯 Scopul: '), s.scop),
    sectiune('🧰 Materiale', lista(s.materiale)),
    sectiune(`⏱️ Planul ședinței (${total} de minute)`, h('ol', { class: 'kc-plan' }, ...s.plan.map((p) => {
      const de = t;
      t += p.minute;
      return h('li', { class: `kc-parte ${p.parte}` }, h('span', { class: 'kc-min' }, `${de}–${t} min`), h('div', {}, h('b', {}, parti[p.parte] || p.parte), h('p', {}, p.text)));
    }))),
    h('div', { class: 'kc-doua' },
      sectiune('🖥️ Pe ecran', h('p', {}, ecran.text || 'Fără ecran.'), ecran.arata ? u.btn('🖥️ Pe proiector', () => proiector(ecran.arata, `${u.kit.emoji} ${u.kit.nume} · săptămâna ${s.nr}`), 'mic') : null),
      sectiune('✋ Fără ecran', h('p', {}, s.fara_ecran))),
    h('div', { class: 'kc-doua' },
      sectiune('👧 Pentru cei mici (CP–I)', h('p', {}, s.mici)),
      sectiune('🧒 Pentru cei mari (III–IV)', h('p', {}, s.mari))),
    s.idei?.length ? sectiune('💡 Din „Idei după teme”', h('div', { class: 'g-rand' }, ...s.idei.map((a) => u.btn(`💡 ${a.titlu}`, () => idee(u, a), 'alb mic')))) : null);
}

function idee(u, a) {
  u.dialog(`💡 ${a.titlu}`,
    h('p', { class: 'g-mic' }, `${a.minute} de minute`),
    a.materiale?.length ? sectiune('🧰 Materiale', lista(a.materiale)) : null,
    sectiune('👣 Pașii', h('ol', {}, ...a.pasi.map((p) => h('li', {}, p)))),
    a.grupa_mixta ? sectiune('👧🧒 Grupa amestecată', h('p', {}, a.grupa_mixta)) : null,
    a.mai_usor ? h('p', {}, h('b', {}, 'Mai ușor: '), a.mai_usor) : null,
    a.mai_greu ? h('p', {}, h('b', {}, 'Mai greu: '), a.mai_greu) : null);
}

async function proiector(arata, titlu) {
  try { (await import('./cluburi-ecran.js')).peProiector(arata, titlu); } catch (e) { alert(e.message); }
}

/** 🖨️ O singură fișă la tipar: celelalte ședințe se ascund până se închide fereastra de tipar. */
function tipareste(el) {
  el.open = true;
  el.classList.add('kc-tipar');
  document.body.classList.add('kc-tipar-una');
  const gata = () => { el.classList.remove('kc-tipar'); document.body.classList.remove('kc-tipar-una'); window.removeEventListener('afterprint', gata); };
  window.addEventListener('afterprint', gata);
  window.print();
}

// ---------------------------------------------------------------- fișele unui kit (înainte de pornire)
async function fisePagina(u, kitId) {
  const { B, pagina, link } = u;
  const d = await api.get(`${u.baza}/fise/${kitId}`);
  const k = d.kit;
  const x = { ...u, kit: k };
  pagina(
    h('div', { class: 'g-rand nu-tipari' }, link('← Cluburi', `${B}/cluburi`)),
    h('div', { class: 'g-titlu' }, h('h1', {}, `${k.emoji} ${k.nume}`), h('p', { class: 'g-muted' }, `${k.sedinte.length} săptămâni · ${k.durata} · ${k.pentru}`)),
    despre(x, k),
    ...k.sedinte.map((s) => sedintaEl(x, s, d.parti, null, s.nr === 1)));
}

function despre(u, k) {
  return u.card('📖 Despre kit', h('p', {}, k.despre), sectiune('🧰 Pentru tot clubul', lista(k.materiale)), h('p', { class: 'g-mic' }, `De unde vine: ${k.sursa}`));
}

/** O ședință: rezumatul (săptămâna, titlul, starea) și, deschisă, fișa și butoanele. */
function sedintaEl(u, s, parti, st, deschisa, actiuni = null) {
  const el = h('details', { class: `g-card kc-sedinta${st?.facuta_la ? ' facuta' : ''}`, open: deschisa },
    h('summary', {}, h('span', { class: 'kc-sapt' }, `Săptămâna ${s.nr}`), h('b', {}, s.titlu),
      st ? h('span', { class: `g-eticheta ${st.facuta_la ? 'verde' : deschisa ? 'galben' : ''}` }, st.facuta_la ? `✓ Făcută pe ${zi(st.facuta_la)}` : deschisa ? 'Acum' : 'Urmează') : null));
  el.append(fisa(u, s, parti));
  el.append(h('div', { class: 'g-rand nu-tipari kc-actiuni' }, ...(actiuni ? actiuni(el) : []), u.btn('🖨️ Tipărește fișa', () => tipareste(el), 'alb mic')));
  return el;
}

// ---------------------------------------------------------------- clubul pornit
async function clubPagina(u, id, deschide = null) {
  const { B, pagina, card, link, btn, mesaj } = u;
  const d = await api.get(`${u.baza}/${id}`);
  const c = d.club;
  const k = d.kit;
  const x = { ...u, kit: k };
  const reia = (nr) => clubPagina(u, id, nr);
  const deschisa = deschide || (c.gata ? null : c.saptamana);
  const actiuni = (s, st) => (el) => {
    const loc = h('div', { class: 'kc-loc' });
    const bifa = st.facuta_la
      ? btn('↩︎ Nu am făcut-o încă', async (e) => { e.currentTarget.disabled = true; try { await api.put(`${u.baza}/${id}/sedinte/${s.nr}`, { facuta: false }); reia(s.nr); } catch (ex) { mesaj(loc, ex.message, false); } }, 'alb mic')
      : btn('✓ Am făcut ședința', async (e) => { e.currentTarget.disabled = true; try { await api.put(`${u.baza}/${id}/sedinte/${s.nr}`, { facuta: true }); reia(s.nr < c.total ? s.nr + 1 : s.nr); } catch (ex) { mesaj(loc, ex.message, false); } });
    const text = h('textarea', { rows: 3, maxLength: 600, 'aria-label': 'Mesajul pentru familii' }, s.familie);
    const mesajEl = st.mesaj_la
      ? h('div', { class: 'kc-mesaj trimis' }, h('b', {}, `✉️ Trimis familiilor pe ${zi(st.mesaj_la)}`), h('p', {}, st.mesaj))
      : h('div', { class: 'kc-mesaj' }, h('b', {}, '✉️ Mesajul săptămânii pentru familii'),
        h('p', { class: 'g-mic' }, c.grupa ? 'Ajunge ca anunț al grupei pe pagina familiei (și ca notificare, dacă familia le are pornite).' : 'Ajunge ca notificare pe pagina familiei fiecărui copil din club.'),
        text, btn('✉️ Trimite familiilor', async (e) => {
          if (!confirm(`Trimiteți mesajul săptămânii ${s.nr} familiilor celor ${c.copii} copii?`)) return;
          e.currentTarget.disabled = true;
          try { await api.post(`${u.baza}/${id}/sedinte/${s.nr}/mesaj`, { text: text.value }); reia(s.nr); } catch (ex) { mesaj(loc, ex.message, false); e.target.disabled = false; }
        }, 'mic'));
    el.querySelector('.kc-fisa').append(mesajEl);
    return [bifa, loc];
  };
  pagina(
    h('div', { class: 'g-rand nu-tipari' }, link('← Cluburi', `${B}/cluburi`)),
    h('div', { class: 'g-titlu' }, h('h1', {}, `${k.emoji} ${k.nume}`),
      h('p', { class: 'g-muted' }, `${c.grupa ? c.grupa.nume : 'Copii aleși'} · ${c.copii} ${c.copii === 1 ? 'copil' : 'copii'}${c.optional ? ` · opționalul „${c.optional.nume}”` : ''}${c.animator ? ` · animator: ${c.animator}` : ''} · din ${zi(c.inceput)}`)),
    card(null, h('div', { class: 'kc-progres' }, h('b', { class: 'kc-acum' }, c.gata ? '🎉 Clubul s-a încheiat' : `Săptămâna ${c.saptamana} din ${c.total}`), puncte(c),
      h('span', { class: 'g-mic' }, `${c.facute} din ${c.total} ședințe făcute`)),
      // un club pornit când kitul avea mai puține ședințe (de exemplu 6 din 8) rămâne cum a pornit
      c.din_kit > c.total ? h('p', { class: 'g-mic kc-scurt' }, `Clubul a pornit cu ${c.total} ședințe, înainte ca acest kit să aibă ${c.din_kit}, și rămâne cu ${c.total}: primele ${c.total - 1} și încheierea („${k.sedinte.at(-1).titlu}”). Cluburile pornite acum au ${c.din_kit} ședințe.`) : null),
    ...k.sedinte.map((s) => sedintaEl(x, s, d.parti, d.sedinte[s.nr - 1], s.nr === deschisa, actiuni(s, d.sedinte[s.nr - 1]))),
    card('🎓 Diploma de participare',
      h('p', {}, `Aceeași diplomă pentru toți cei ${c.copii} copii ai clubului, cu numele fiecăruia. Se tipărește după ultima ședință („${k.sedinte.at(-1).titlu}”).`),
      c.gata ? link('🖨️ Diplomele de participare', `${B}/cluburi/${id}/diploma`, 'g-btn') : h('button', { class: 'g-btn', type: 'button', disabled: true }, '🖨️ Diplomele de participare'),
      h('details', {}, h('summary', { class: 'g-mic' }, `Copiii clubului (${d.copii.length})`), h('ul', { class: 'g-lista' }, ...d.copii.map((y) => h('li', {}, y.nume, y.clasa_text ? h('span', { class: 'g-mic' }, ` · ${y.clasa_text}`) : null))))),
    despre(x, k),
    d.poate.opreste ? h('p', { class: 'nu-tipari' }, btn('⏹️ Oprește clubul', async () => {
      if (!confirm('Opriți clubul? Nu se mai vede în listă și nici pe pagina familiilor. Anunțurile trimise rămân.')) return;
      await api.del(`${u.baza}/${id}`).catch((e) => alert(e.message));
      u.mergi(`${B}/cluburi`);
    }, 'alb mic')) : null);
  if (deschide) document.querySelectorAll('.kc-sedinta')[deschide - 1]?.scrollIntoView({ block: 'start' });
}

// ---------------------------------------------------------------- 🎓 diplomele, de tipărit
async function diplomaPagina(u, id) {
  const { B, pagina, card, eroare, link, btn } = u;
  let d;
  try { d = await api.get(`${u.baza}/${id}/diploma`); } catch (e) { return pagina(card('🎓 Diplomele de participare', eroare(e.message), link('← Înapoi la club', `${B}/cluburi/${id}`))); }
  pagina(
    h('div', { class: 'g-rand nu-tipari' }, link('← Înapoi la club', `${B}/cluburi/${id}`), btn('🖨️ Tipărește diplomele', () => window.print())),
    h('p', { class: 'g-mic nu-tipari' }, `${d.copii.length} diplome, câte una pe pagină: aceeași pentru toți copiii clubului.`),
    h('div', { class: 'kc-diplome' }, ...d.copii.map((nume) => h('article', { class: 'kc-diploma' },
      h('div', { class: 'kc-d-sus', 'aria-hidden': 'true' }, '🎓'),
      h('p', { class: 'kc-d-titlu' }, 'Diplomă de participare'),
      h('p', { class: 'kc-d-mic' }, 'pentru'),
      h('p', { class: 'kc-d-nume' }, nume),
      h('p', { class: 'kc-d-text' }, `care a participat la ${d.kit.emoji} ${d.kit.nume}, timp de ${d.kit.saptamani} săptămâni: ${d.kit.text}`),
      h('p', { class: 'kc-d-loc' }, `${d.centru} · ${zi(d.zi)}`),
      h('div', { class: 'kc-d-semn' }, h('span', {}, d.animator ? `Animator: ${d.animator}` : 'Animator'), h('span', {}, 'Administrator'))))));
}
