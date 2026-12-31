// ☀️ Tabăra și programul de vacanță (after-school; încărcat la nevoie din portal.js). Administratorul sau recepția face
// programul (numele, descrierea, programul unei zile), apoi săptămânile (zilele, tema, locurile, prețul) și, la fiecare zi,
// activitățile din „💡 Idei după teme” (alese sau completate dintr-o atingere). Familiile înscriu copilul de pe pagina lor
// când înscrierile sunt deschise; peste locuri, copilul intră pe lista de așteptare. Prețul săptămânii intră în situația
// lunară de plată. Animatorii văd programul și notează prezența zilelor de tabără (cea obișnuită). Programul se tipărește.
// Rutele: server/routes/as-tabara.js; logica: server/as-tabara.js.
import { h } from '../ui.js';
import { api } from './api.js';

const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const plus = (zi, n) => { const d = new Date(`${zi}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const numeC = (c) => `${c.prenume} ${c.nume || ''}`.trim();
const locuriText = (s) => `${s.inscrisi} din ${s.locuri} ${s.locuri === 1 ? 'loc ocupat' : 'locuri ocupate'}${s.asteptare ? ` · ${s.asteptare} pe lista de așteptare` : ''}`;

function stil() {
  if (document.getElementById('tb-stil')) return;
  document.head.append(h('style', { id: 'tb-stil' }, `
.tb-sapt { border: 1px solid var(--g-linie, #e5e7eb); border-radius: 14px; padding: 12px 14px; margin: 10px 0; background: #fff; }
.tb-sapt h3 { margin: 0 0 4px; }
.tb-zile { display: grid; gap: 8px; margin-top: 8px; }
.tb-zi { border-left: 4px solid #f5a524; padding: 4px 10px; }
.tb-zi ul { margin: 4px 0; padding-left: 18px; }
.tb-zi li { margin: 2px 0; }
.tb-program { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px 12px; margin: 6px 0; }
.tb-program b { white-space: nowrap; }
.tb-rand-prog { display: grid; grid-template-columns: 110px minmax(0, 1fr) auto; gap: 6px; align-items: center; margin: 4px 0; }
.tb-rand-prog input { min-width: 0; }
.tb-copii li { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.tb-bife { max-height: 50vh; overflow: auto; display: grid; gap: 4px; }
.tb-tipar { max-width: 820px; margin: 0 auto; }
.tb-tipar .tb-sapt { break-inside: avoid; }
@media (max-width: 520px) { .tb-rand-prog { grid-template-columns: minmax(0, 1fr) auto; padding-bottom: 6px; border-bottom: 1px dashed #e5e7eb; } .tb-rand-prog input:nth-child(2) { grid-column: 1 / -1; grid-row: 2; } }
.tb-inapoi { align-self: flex-start; width: auto; display: inline-block; }
@media print { .tb-tipar .tb-sapt { border-color: #999; } }
`));
}

/** Intrarea: B/tabara, B/tabara/<id>, B/tabara/<id>/program (de tipărit). */
export async function tabara(rest, u) {
  stil();
  const { stare, B, pagina, card, eroare, link } = u;
  if (!['director', 'secretariat', 'profesor'].includes(stare.info.gradinita.role)) return pagina(card('☀️ Tabăra și vacanța', eroare('Tabăra o văd administratorul, recepția și animatorii.'), link('← Prima pagină', B)));
  const x = { ...u, baza: `${B}/${stare.org.id}/tabara` };
  let m;
  if ((m = rest.match(/^\/(\d+)\/program$/))) return tiparPagina(x, Number(m[1]));
  if ((m = rest.match(/^\/(\d+)$/))) return tabaraPagina(x, Number(m[1]));
  return listaPagina(x);
}

// ---------------------------------------------------------------- lista programelor
async function listaPagina(u) {
  const { B, pagina, card, nota, link, mergi } = u;
  const d = await api.get(u.baza);
  const err = h('div');
  const f = h('form', { class: 'g-form' },
    h('label', {}, 'Numele programului', h('input', { name: 'nume', maxLength: 80, required: true, placeholder: 'De exemplu: Tabăra de vară 2027' })),
    h('label', {}, 'Pe scurt, pentru familii (opțional)', h('textarea', { name: 'descriere', rows: 2, maxLength: 500, placeholder: 'De exemplu: luni–vineri, 8:00–17:00, cu gustările și prânzul incluse.' })),
    err, h('div', { class: 'g-rand' }, h('button', { class: 'g-btn', type: 'submit' }, '+ Fă programul')));
  f.onsubmit = async (e) => {
    e.preventDefault();
    try { const r = await api.post(u.baza, { ...Object.fromEntries(new FormData(f)), program_zi: d.program_implicit }); mergi(`${B}/tabara/${r.tabara.id}`); } catch (ex) { err.replaceChildren(u.eroare(ex.message)); }
  };
  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, '☀️ Tabăra și programul de vacanță'), h('p', { class: 'g-muted' }, 'Săptămâni de vacanță (iarna, intersemestrială, vara), cu tema, locurile și prețul fiecăreia, programul zilei și activitățile din „💡 Idei după teme”. Familiile înscriu copilul de pe pagina lor; prețul intră în situația lunară.')),
    d.tabere.length
      ? h('div', {}, ...d.tabere.map((t) => card(null,
        h('h2', {}, `☀️ ${t.nume}`),
        h('p', { class: 'g-mic' }, t.deschisa ? '🔓 Înscrierile familiilor sunt deschise.' : '🔒 Înscrierile familiilor sunt închise.'),
        t.saptamani.length ? h('ul', { class: 'g-lista' }, ...t.saptamani.map((s) => h('li', {}, h('b', {}, s.interval), s.tema ? ` · ${s.tema}` : '', h('span', { class: 'g-mic' }, ` · ${locuriText(s)} · ${s.pret_text}`)))) : h('p', { class: 'g-muted' }, 'Nicio săptămână încă.'),
        h('div', { class: 'g-rand' }, link('Deschide programul', `${B}/tabara/${t.id}`), link('🖨️ Programul de tipărit', `${B}/tabara/${t.id}/program`)))))
      : nota(d.poate.schimba ? 'Niciun program de vacanță încă. Faceți primul mai jos.' : 'Niciun program de vacanță încă. Îl face administratorul sau recepția.'),
    d.poate.schimba ? card('+ Program de vacanță nou', f) : null);
}

// ---------------------------------------------------------------- un program: săptămânile, zilele, copiii, prezența
async function tabaraPagina(u, id, deAratat = null) {
  const { B, pagina, card, nota, btn, link, dialog, mesaj, eroare } = u;
  const d = await api.get(`${u.baza}/${id}`);
  const t = d.tabara;
  const poate = d.poate.schimba;
  const mes = h('div');
  const reia = (text = null) => tabaraPagina(u, id, text);
  const fa = async (fn, text = null) => { try { const r = await fn(); return reia(text) && r; } catch (ex) { mesaj(mes, ex.message, false); } };

  function editeaza() {
    const err = h('div');
    const randuri = h('div');
    const rand = (r = { ora: '', ce: '' }) => {
      const el = h('div', { class: 'tb-rand-prog' },
        h('input', { type: 'time', value: r.ora, 'aria-label': 'Ora' }),
        h('input', { value: r.ce, maxLength: 80, 'aria-label': 'Ce se face', placeholder: 'De exemplu: Gustarea' }),
        btn('🗑️', () => el.remove(), 'alb mic'));
      return el;
    };
    randuri.append(...t.program_zi.map(rand));
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Numele programului', h('input', { name: 'nume', value: t.nume, maxLength: 80, required: true })),
      h('label', {}, 'Pe scurt, pentru familii', h('textarea', { name: 'descriere', rows: 2, maxLength: 500 }, t.descriere)),
      h('fieldset', {}, h('legend', {}, '🕗 Programul unei zile'), randuri, btn('+ Un rând', () => randuri.append(rand()), 'alb mic')),
      err);
    const dl = dialog('✏️ Programul de vacanță', f, btn('💾 Salvează programul', async () => {
      const program_zi = [...randuri.children].map((r) => ({ ora: r.children[0].value, ce: r.children[1].value })).filter((x) => x.ce.trim());
      try { await api.put(`${u.baza}/${id}`, { nume: f.elements.nume.value, descriere: f.elements.descriere.value, program_zi }); dl.close(); reia('✓ Programul e salvat.'); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
    }));
  }

  function saptForm(s = null) {
    const err = h('div');
    const zi0 = s?.de || (() => { let z = plus(azi(), 7); while (new Date(`${z}T12:00:00Z`).getUTCDay() !== 1) z = plus(z, 1); return z; })();
    const f = h('form', { class: 'g-form' },
      h('div', { class: 'g-rand' },
        h('label', {}, 'Prima zi', h('input', { type: 'date', name: 'de', value: zi0, required: true })),
        h('label', {}, 'Ultima zi', h('input', { type: 'date', name: 'pana', value: s?.pana || plus(zi0, 4), required: true }))),
      h('label', {}, 'Tema săptămânii (opțional)', h('input', { name: 'tema', value: s?.tema || '', maxLength: 80, placeholder: 'De exemplu: Micii exploratori' })),
      h('div', { class: 'g-rand' },
        h('label', {}, 'Locuri', h('input', { type: 'number', name: 'locuri', min: 1, max: 200, value: s?.locuri || 20, required: true })),
        h('label', {}, 'Prețul pe săptămână (lei)', h('input', { name: 'pret', inputmode: 'decimal', value: s ? String(s.pret / 100).replace('.', ',') : '', placeholder: '0' }))),
      h('p', { class: 'g-mic' }, 'Sâmbăta și duminica nu sunt zile de tabără. Prețul intră în situația lunară a lunii în care începe săptămâna.'), err);
    f.elements.de.addEventListener('change', () => { if (!s && f.elements.de.value) f.elements.pana.value = plus(f.elements.de.value, 4); });
    const dl = dialog(s ? `✏️ Săptămâna ${s.interval}` : '+ Săptămână nouă', f, h('div', { class: 'g-rand' },
      btn('💾 Salvează săptămâna', async () => {
        if (!f.reportValidity()) return;
        const b = { ...Object.fromEntries(new FormData(f)), locuri: Number(f.elements.locuri.value) };
        try { await (s ? api.put(`${u.baza}/${id}/saptamani/${s.id}`, b) : api.post(`${u.baza}/${id}/saptamani`, b)); dl.close(); reia('✓ Săptămâna e salvată.'); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }),
      s ? btn('🗑️ Scoate săptămâna', async () => {
        if (!confirm(`Scoateți săptămâna ${s.interval}?`)) return;
        try { await api.del(`${u.baza}/${id}/saptamani/${s.id}`); dl.close(); reia('✓ Săptămâna e scoasă.'); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }, 'alb') : null));
  }

  function adaugaActivitate(s, z) {
    const err = h('div');
    const alege = h('select', { 'aria-label': 'Activitatea' }, ...Object.entries(d.domenii).map(([k, nume]) => h('optgroup', { label: nume }, ...d.idei.filter((a) => a.domeniu === k).map((a) => h('option', { value: a.id }, `${a.titlu} (${a.minute} min)`)))));
    const dl = dialog(`💡 O activitate pentru ${z.zi_text}`, h('label', { class: 'g-form' }, 'Din „💡 Idei după teme”', alege), err,
      btn('+ Adaugă', async () => {
        try { await api.put(`${u.baza}/${id}/saptamani/${s.id}/activitati`, { zi: z.zi, ids: [...z.activitati.map((a) => a.id), alege.value] }); dl.close(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }));
  }

  function copii(s) {
    const err = h('div');
    const ale = new Set([...s.inscrisi_lista, ...s.asteptare_lista].map((c) => c.id));
    const bife = d.copii.filter((c) => !ale.has(c.id)).map((c) => h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', value: c.id }), ` ${numeC(c)}`, h('span', { class: 'g-mic' }, ` · ${[c.clasa_text, c.grupa].filter(Boolean).join(', ')}`)));
    const lista = (xs, gol) => (xs.length ? h('ul', { class: 'g-lista tb-copii' }, ...xs.map((c) => h('li', {}, h('b', {}, numeC(c)), h('span', { class: 'g-mic' }, [c.clasa_text, c.grupa].filter(Boolean).join(', ')), c.de_familie ? h('span', { class: 'g-eticheta' }, '✍️ de la familie') : null,
      poate ? btn('🗑️', async () => {
        if (!confirm(`Îl scoateți pe ${numeC(c)} din săptămâna ${s.interval}?`)) return;
        try { await api.del(`${u.baza}/${id}/saptamani/${s.id}/copii/${c.id}`); dl.close(); reia(`✓ ${c.prenume} e scos din săptămână.`); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }, 'alb mic') : null))) : h('p', { class: 'g-muted' }, gol));
    const dl = dialog(`👧 Copiii: ${s.interval}`,
      h('p', { class: 'g-mic' }, locuriText(s)),
      h('h3', {}, '✓ Înscriși'), lista(s.inscrisi_lista, 'Niciun copil înscris încă.'),
      s.asteptare_lista.length ? h('h3', {}, '⏳ Lista de așteptare (în ordinea înscrierii)') : null,
      s.asteptare_lista.length ? lista(s.asteptare_lista, '') : null,
      poate && bife.length ? h('details', {}, h('summary', {}, '+ Înscrieți copii'), h('div', { class: 'tb-bife' }, ...bife),
        btn('+ Înscrie copiii bifați', async () => {
          const ids = bife.map((l) => l.querySelector('input')).filter((i) => i.checked).map((i) => Number(i.value));
          if (!ids.length) return err.replaceChildren(eroare('Bifați copiii.'));
          try { await api.post(`${u.baza}/${id}/saptamani/${s.id}/copii`, { copii: ids }); dl.close(); reia('✓ Copiii sunt înscriși (peste locuri, pe lista de așteptare).'); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
        })) : null,
      err);
  }

  async function prezenta(s, zi = null) {
    const err = h('div');
    let p;
    try { p = await api.get(`${u.baza}/${id}/saptamani/${s.id}/prezenta${zi ? `?zi=${zi}` : ''}`); } catch (ex) { return mesaj(mes, ex.message, false); }
    const viitor = p.zi > p.azi;
    const bife = p.copii.map((c) => h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', value: c.id, checked: c.prezent !== false, disabled: viitor }), ` ${numeC(c)}`, c.prezent == null ? h('span', { class: 'g-mic' }, ' · nenotat') : null));
    const alegeZi = h('select', { 'aria-label': 'Ziua', onchange: () => { dl.close(); prezenta(s, alegeZi.value); } }, ...p.zile.map((z) => h('option', { value: z.zi, selected: z.zi === p.zi }, z.zi_text)));
    const dl = dialog(`📋 Prezența la tabără: ${s.interval}`,
      h('label', { class: 'g-form' }, 'Ziua', alegeZi),
      p.copii.length ? h('div', { class: 'tb-bife' }, ...bife) : h('p', { class: 'g-muted' }, 'Niciun copil înscris.'),
      h('p', { class: 'g-mic' }, viitor ? 'Ziua nu a venit încă: prezența se notează în ziua ei.' : 'Bifați copiii veniți. E aceeași prezență ca în zilele obișnuite (o vede și familia: „a ajuns”).'),
      err,
      !viitor && p.copii.length ? btn('💾 Salvează prezența', async () => {
        try { await api.put(`${u.baza}/${id}/saptamani/${s.id}/prezenta`, { zi: p.zi, copii: bife.map((l) => l.querySelector('input')).map((i) => ({ id: Number(i.value), prezent: i.checked })) }); dl.close(); mesaj(mes, '✓ Prezența e salvată.'); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }) : null);
  }

  const saptCard = (s) => h('section', { class: 'tb-sapt' },
    h('h3', {}, `${s.interval}${s.tema ? ` · ${s.tema}` : ''}`),
    h('p', { class: 'g-mic' }, `${locuriText(s)} · ${s.pret_text} pe săptămână`),
    h('div', { class: 'g-rand' },
      btn(`👧 Copiii (${s.inscrisi})`, () => copii(s), 'alb mic'),
      btn('📋 Prezența', () => prezenta(s), 'alb mic'),
      poate ? btn('✨ Completează din idei', () => fa(() => api.post(`${u.baza}/${id}/saptamani/${s.id}/completeaza`), '✓ Zilele fără activități au primit câte trei, din domenii diferite. Le puteți schimba.'), 'alb mic') : null,
      poate ? btn('✏️', () => saptForm(s), 'alb mic') : null),
    h('div', { class: 'tb-zile' }, ...s.zile.map((z) => h('div', { class: 'tb-zi' },
      h('b', {}, z.zi_text),
      z.activitati.length ? h('ul', {}, ...z.activitati.map((a) => h('li', {}, `💡 ${a.titlu} `, h('span', { class: 'g-mic' }, `(${a.minute} min)`),
        poate ? btn('✕', () => fa(() => api.put(`${u.baza}/${id}/saptamani/${s.id}/activitati`, { zi: z.zi, ids: z.activitati.filter((x) => x.id !== a.id).map((x) => x.id) })), 'alb mic') : null))) : h('p', { class: 'g-mic' }, 'Fără activități din bancă încă.'),
      poate && z.activitati.length < 5 ? btn('+ Activitate', () => adaugaActivitate(s, z), 'alb mic') : null))));

  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, `☀️ ${t.nume}`), t.descriere ? h('p', { class: 'g-muted' }, t.descriere) : null),
    h('p', {}, link('← Toate programele', `${B}/tabara`, 'g-btn alb mic tb-inapoi')),
    deAratat ? h('p', { class: 'g-ok', role: 'status' }, deAratat) : null,
    mes,
    card(null,
      h('p', {}, t.deschisa ? '🔓 Familiile pot înscrie copilul de pe pagina lor (la săptămânile care n-au început).' : '🔒 Înscrierile familiilor sunt închise: familiile văd doar săptămânile la care copilul e deja înscris.'),
      h('div', { class: 'g-rand' },
        poate ? btn(t.deschisa ? '🔒 Închide înscrierile' : '🔓 Deschide înscrierile', () => fa(() => api.put(`${u.baza}/${id}`, { deschisa: !t.deschisa }), t.deschisa ? '✓ Înscrierile sunt închise.' : '✓ Înscrierile sunt deschise: familiile văd programul pe pagina copilului.')) : null,
        poate ? btn('✏️ Programul zilei și numele', editeaza, 'alb') : null,
        link('🖨️ Programul de tipărit', `${B}/tabara/${id}/program`))),
    card('🕗 Programul unei zile', t.program_zi.length ? h('div', { class: 'tb-program' }, ...t.program_zi.flatMap((r) => [h('b', {}, r.ora), h('span', {}, r.ce)])) : nota('Programul zilei nu e scris încă.')),
    card('📅 Săptămânile', t.saptamani.length ? h('div', {}, ...t.saptamani.map(saptCard)) : nota('Nicio săptămână încă.'), poate ? btn('+ Săptămână nouă', () => saptForm()) : null),
    poate ? h('p', { class: 'g-mic' }, h('button', { class: 'g-btn alb mic', type: 'button', onclick: async () => {
      if (!confirm(`Scoateți programul „${t.nume}”? Lunile deja închise își păstrează suma.`)) return;
      try { await api.del(`${u.baza}/${id}`); u.mergi(`${B}/tabara`); } catch (ex) { mesaj(mes, ex.message, false); }
    } }, '🗑️ Scoate programul')) : null);
}

// ---------------------------------------------------------------- de tipărit
async function tiparPagina(u, id) {
  const { B, pagina, btn, link, stare } = u;
  const d = await api.get(`${u.baza}/${id}`);
  const t = d.tabara;
  pagina(h('div', { class: 'tb-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, link('← Înapoi la program', `${B}/tabara/${id}`, 'g-btn alb mic'), btn('🖨️ Tipărește', () => window.print())),
    h('h1', {}, `☀️ ${t.nume}`),
    h('p', {}, stare.org.name),
    t.descriere ? h('p', {}, t.descriere) : null,
    t.program_zi.length ? h('section', {}, h('h2', {}, '🕗 Programul unei zile'), h('div', { class: 'tb-program' }, ...t.program_zi.flatMap((r) => [h('b', {}, r.ora), h('span', {}, r.ce)]))) : null,
    ...t.saptamani.map((s) => h('section', { class: 'tb-sapt' },
      h('h2', {}, `${s.interval}${s.tema ? ` · ${s.tema}` : ''}`),
      h('div', { class: 'tb-zile' }, ...s.zile.map((z) => h('div', { class: 'tb-zi' }, h('b', {}, z.zi_text),
        z.activitati.length ? h('ul', {}, ...z.activitati.map((a) => h('li', {}, h('b', {}, a.titlu), ` (${a.minute} min)`, a.materiale?.length ? h('div', { class: 'g-mic' }, `Materiale: ${a.materiale.join(', ')}`) : null))) : h('p', { class: 'g-mic' }, 'Activitățile zilei, după tema săptămânii.'))))))));
}
