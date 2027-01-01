// ✍️ Acordurile părinților în portalul centrelor (încărcat la nevoie din portal.js, ca pornirea să rămână mică):
// lista acordurilor (directorul o face din modelele propuse sau scrie unul), câte familii au răspuns, și fila grupei
// „✍️ Acordurile”: fiecare copil cu ✅ Da / ❌ Nu / — nedat, istoricul răspunsurilor și lista de tipărit pentru un acord.
// Fără răspuns înseamnă „Nu”. Uneltele portalului vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, app, t, pagina, card, nota, eroare, btn, link, dialog, mesaj, mergi, pune, numeCopil, grupaPagina;
const ia = (u) => ({ stare, B, app, t, pagina, card, nota, eroare, btn, link, dialog, mesaj, mergi, pune, numeCopil, grupaPagina } = u);

const SEMN = { da: ['verde', '✅', 'Da'], nu: ['rosu', '❌', 'Nu'], vechi: ['galben', '⚠️', 'Text vechi'], nedat: ['', '—', 'Nedat'] };
const cand = (la) => (la ? new Date(`${la.replace(' ', 'T')}Z`).toLocaleString('ro-RO', { timeZone: 'Europe/Bucharest', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
const legenda = () => nota(t('✅ Da · ❌ Nu · ⚠️ a răspuns la textul de dinainte (contează ca „Nu” până răspunde din nou) · — fără răspuns (contează ca „Nu”). Nimic nu se presupune: doar un „Da” la textul de acum înseamnă acord.'));

// ---------------------------------------------------------------- lista acordurilor centrului
export async function acorduriPagina(u, dupa = null) {
  if (u) ia(u);
  const r = await api.get(`${B}/${stare.org.id}/acorduri`);
  const poate = r.poate_schimba;
  const sus = h('div', { 'aria-live': 'polite' });
  if (dupa) mesaj(sus, dupa);
  const reia = (m) => acorduriPagina(null, m);
  const fa = async (fn, ok) => { try { await fn(); await reia(ok); } catch (e) { mesaj(sus, e.message, false); } };
  const active = r.acorduri.filter((a) => a.activ);
  const scoase = r.acorduri.filter((a) => !a.activ);

  const formular = (a, gata) => {
    const err = h('div');
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Titlul (îl vede părintele deasupra textului)', h('input', { name: 'titlu', maxLength: 120, required: true, value: a?.titlu || '' })),
      h('label', {}, 'Textul acordului (tot ce aprobă părintele)', h('textarea', { name: 'text', rows: 6, maxLength: 3000, required: true }, a?.text || '')),
      a ? h('p', { class: 'g-mic' }, 'Dacă schimbați textul, răspunsurile date până acum rămân în istoric „pentru textul vechi”, iar părinții sunt întrebați din nou. Dacă schimbați doar titlul, răspunsurile rămân valabile.') : null,
      err,
      h('div', { class: 'g-rand' }, h('button', { class: 'g-btn', type: 'submit' }, a ? '💾 Salvează acordul' : '+ Adaugă acordul'), gata ? h('button', { class: 'g-btn alb', type: 'button', onclick: gata }, 'Renunță') : null));
    f.onsubmit = async (e) => {
      e.preventDefault();
      const b = Object.fromEntries(new FormData(f));
      try {
        const x = a ? await api.put(`${B}/${stare.org.id}/acorduri/${a.id}`, b) : await api.post(`${B}/${stare.org.id}/acorduri`, b);
        await reia(a ? (x.versiune_noua ? '✓ Textul nou e salvat. Părinții sunt întrebați din nou.' : '✓ Titlul e salvat. Răspunsurile rămân valabile.') : '✓ Acordul e în listă. Părinții îl văd pe pagina lor.');
      } catch (ex) { err.replaceChildren(eroare(ex.message)); }
    };
    return f;
  };

  const unAcord = (a) => {
    const loc = h('div');
    const n = a.numar;
    return h('article', { class: 'g-acord-staff' },
      h('div', { class: 'g-rand' }, h('b', {}, a.titlu), h('span', { class: 'g-spatiu' }), a.versiune > 1 ? h('span', { class: 'g-mic' }, `textul nr. ${a.versiune}, din ${cand(a.schimbat_la)}`) : null),
      h('details', {}, h('summary', { class: 'g-mic' }, 'Textul întreg'), h('p', { class: 'g-text' }, a.text)),
      h('div', { class: 'g-rand' },
        h('span', { class: 'g-eticheta verde' }, `✅ Da: ${n.da}`), h('span', { class: 'g-eticheta rosu' }, `❌ Nu: ${n.nu}`),
        n.vechi ? h('span', { class: 'g-eticheta galben' }, `⚠️ Text vechi: ${n.vechi}`) : null, h('span', { class: 'g-eticheta' }, `— Nedat: ${n.nedat}`)),
      poate ? h('div', { class: 'g-rand' },
        btn('✏️ Schimbă textul', () => pune(loc, formular(a, () => loc.replaceChildren())), 'alb mic'),
        btn('🗑️ Scoate din listă', () => confirm(`Scoateți din listă acordul „${a.titlu}”? Părinții nu îl mai văd; răspunsurile date rămân în istoric.`) && fa(() => api.del(`${B}/${stare.org.id}/acorduri/${a.id}`), '✓ Acordul nu mai apare la părinți.'), 'alb mic')) : null,
      loc);
  };

  const nou = h('div');
  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, '✍️ Acordurile părinților'), h('p', { class: 'g-muted' }, t(`Părinții răspund „Da” sau „Nu” pe pagina copilului, cu numele lor ca semnătură. ${r.copii} copii în grupele pe care le vedeți.`))),
    sus,
    card(`Lista acordurilor (${active.length})`,
      active.length ? h('div', { class: 'g-lista' }, ...active.map(unAcord)) : h('p', { class: 'g-muted' }, t(poate ? 'Lista e goală. Adăugați mai jos acordurile pe care le cere grădinița.' : 'Directorul nu a pus încă acorduri în listă.')),
      legenda(),
      r.grupe.length ? h('div', {}, h('p', { class: 'g-mic' }, 'Pe fiecare copil, în grupă (de tipărit):'), h('div', { class: 'g-scurtaturi' }, ...r.grupe.map((g) => link(g.nume, `${B}/grupa/${g.id}/acorduri`)))) : null),
    poate ? card('➕ Adaugă un acord',
      r.modele.length ? h('div', {}, h('p', {}, h('b', {}, 'Modelele propuse')),
        h('ul', { class: 'g-lista g-modele' }, ...r.modele.map((m) => h('li', {},
          h('div', { class: 'g-rand' }, h('b', {}, m.titlu), h('span', { class: 'g-spatiu' }), btn('+ Adaugă', () => fa(() => api.post(`${B}/${stare.org.id}/acorduri`, { cheie: m.cheie }), `✓ „${m.titlu}” e în listă. Îl puteți schimba cu „✏️ Schimbă textul”.`), 'alb mic')),
          h('p', { class: 'g-mic' }, m.text))))) : null,
      h('p', { class: 'g-nota' }, t('⚖️ Textele propuse sunt un model propus, de verificat cu un jurist (regulamentul grădiniței, GDPR) înainte să le folosiți. Le puteți schimba oricum.')),
      h('div', {}, btn('✍️ Scrie un acord nou', () => pune(nou, formular(null, () => nou.replaceChildren())), 'alb'), nou)) : null,
    scoase.length ? card(null, h('details', {}, h('summary', {}, `Scoase din listă (${scoase.length})`),
      h('ul', { class: 'g-lista' }, ...scoase.map((a) => h('li', { class: 'g-rand' }, h('span', {}, a.titlu), h('span', { class: 'g-spatiu' }),
        poate ? btn('↩︎ Pune înapoi în listă', () => fa(() => api.put(`${B}/${stare.org.id}/acorduri/${a.id}`, { activ: true }), '✓ Acordul apare din nou la părinți.'), 'alb mic') : null))))) : null,
    nota(t('📷 Albumul grupei (fila „📷 Albumul” a fiecărei grupe) se folosește doar cu acordul „Fotografii în albumul grupei”: copiii fără „Da” nu pot fi bifați în fotografii, iar familiile lor nu văd albumul.')),
  );
}

// ---------------------------------------------------------------- fila grupei: fiecare copil, fiecare acord
export async function filaAcorduri(loc, g, _d, u) {
  if (u) ia(u);
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/acorduri`);
  if (!r.acorduri.length) {
    return pune(loc, card(null, h('p', {}, t('Lista acordurilor e goală.')), stare.info.gradinita.role === 'director' ? link('✍️ Acordurile părinților', `${B}/acorduri`) : nota(t('Lista o face directorul.'))));
  }
  const celula = (c, a) => {
    const x = c.acorduri[a.id];
    const [cls, ic, text] = SEMN[x.stare];
    return h('td', { class: `g-acord-cel ${cls}`, 'data-e': a.titlu, title: x.la ? `${text} · ${x.semnatura} · ${cand(x.la)}` : text }, h('span', { 'aria-hidden': 'true' }, ic), h('span', { class: 'g-sr' }, text));
  };
  const numar = (a, s) => r.copii.filter((c) => c.acorduri[a.id].stare === s).length;
  pune(loc, card(null,
    h('div', { class: 'g-rand nu-tipari' }, h('b', {}, `${r.copii.length} copii · ${r.acorduri.length} ${r.acorduri.length === 1 ? 'acord' : 'acorduri'}`), h('span', { class: 'g-spatiu' }),
      btn('🖨️ Tipărește tabelul', () => print(), 'alb mic')),
    h('h2', { class: 'doar-tipar' }, `${g.nume}: acordurile părinților`),
    legenda(),
    h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel g-matrice' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), ...r.acorduri.map((a, i) => h('th', { title: a.titlu }, h('span', { class: 'g-acord-nr' }, String(i + 1)), ' ', a.titlu)))),
      h('tbody', {}, ...r.copii.map((c) => h('tr', {},
        h('td', { class: 'g-cap' }, h('button', { class: 'g-nume-btn', type: 'button', onclick: () => istoric(g, c) }, numeCopil(c))),
        ...r.acorduri.map((a) => celula(c, a))))),
      h('tfoot', {}, h('tr', {}, h('td', { class: 'g-cap' }, h('b', {}, 'Da / total')), ...r.acorduri.map((a) => h('td', { 'data-e': a.titlu }, `${numar(a, 'da')} / ${r.copii.length}`)))))),
    h('p', { class: 'g-mic nu-tipari' }, 'Apăsați numele copilului: vedeți toate răspunsurile date, cu cine a semnat și când.')),
  card('🖨️ Lista pentru un acord', h('p', { class: 'g-mic' }, 'De exemplu, înainte de o ieșire: cine are acordul și cine nu, de tipărit.'),
    h('div', { class: 'g-scurtaturi' }, ...r.acorduri.map((a) => btn(a.titlu, () => listaAcord(g, a, r), 'alb mic')))));
}

async function istoric(g, c) {
  let r;
  try { r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/acorduri/copii/${c.id}`); } catch (e) { return alert(e.message); }
  dialog(`✍️ ${numeCopil(c)}: acordurile`,
    ...r.acorduri.map((a) => {
      const [cls, ic, text] = SEMN[a.stare];
      return h('div', { class: 'g-lista' },
        h('div', { class: 'g-rand' }, h('b', {}, a.titlu), a.activ ? null : h('span', { class: 'g-mic' }, ' (scos din listă)'), h('span', { class: 'g-spatiu' }), h('span', { class: `g-eticheta ${cls}` }, `${ic} ${text}`)),
        a.istoric.length
          ? h('ul', { class: 'g-lista g-linii' }, ...a.istoric.map((x) => h('li', {}, `${cand(x.la)} · ${x.da ? '✅ Da' : '❌ Nu'} · ${x.semnatura}`, x.pentru_textul_vechi ? h('span', { class: 'g-mic' }, ' · pentru textul vechi') : null,
            x.text ? h('details', {}, h('summary', { class: 'g-mic' }, 'Textul de atunci'), h('p', { class: 'g-mic g-text' }, x.text)) : null)))
          : h('p', { class: 'g-mic' }, 'Niciun răspuns încă (contează ca „Nu”).'));
    }));
}

/** Lista de tipărit pentru un acord: textul întreg, apoi fiecare copil cu răspunsul, semnătura și data. */
function listaAcord(g, a, r) {
  const da = r.copii.filter((c) => c.acorduri[a.id].stare === 'da').length;
  window.scrollTo(0, 0); // vederea de tipărit pornește de sus (butoanele ← Înapoi și 🖨️ Tipărește), nu de unde era pagina
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => grupaPagina(g.id, 'acorduri'), 'alb'), btn('🖨️ Tipărește', () => print())),
    h('h1', {}, a.titlu),
    h('p', { class: 'g-muted' }, `${stare.org.name} · ${g.nume} · ${new Date().toLocaleDateString('ro-RO', { timeZone: 'Europe/Bucharest' })} · ${da} din ${r.copii.length} copii au acordul`),
    h('p', { class: 'g-text g-mic' }, a.text),
    h('table', { class: 'g-tabel' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Nr.'), h('th', {}, 'Copilul'), h('th', {}, 'Răspunsul'), h('th', {}, 'Semnătura'), h('th', {}, 'Data'))),
      h('tbody', {}, ...r.copii.map((c, i) => {
        const x = c.acorduri[a.id];
        const [cls, ic, text] = SEMN[x.stare];
        return h('tr', {}, h('td', {}, String(i + 1)), h('td', {}, numeCopil(c)), h('td', { class: `g-acord-cel ${cls}` }, `${ic} ${x.stare === 'vechi' ? 'Text vechi (= Nu)' : x.stare === 'nedat' ? 'Nedat (= Nu)' : text}`), h('td', {}, x.stare === 'vechi' ? '' : x.semnatura || ''), h('td', {}, x.stare === 'vechi' ? '' : cand(x.la)));
      }))),
    h('p', { class: 'g-mic' }, t('Doar „✅ Da” înseamnă acord. Răspunsurile le dau părinții pe pagina copilului, din linkul primit de la grădiniță.'))));
  window.scrollTo(0, 0);
}
