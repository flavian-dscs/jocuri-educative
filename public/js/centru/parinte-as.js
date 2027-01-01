// 🎒 Pagina familiei de la after-school (încărcat la nevoie din parinte.js): 🚶 de la ce școală și la ce oră e luat copilul,
// 📈 rapoartele lunare (cu „✓ Am citit”), 🏫 legătura cu școala, pentru temele de la învățătoare, și 🎓 cluburile copilului
// (săptămâna la care a ajuns clubul și ultimul mesaj al animatorului) și ☀️ tabăra / programul de vacanță (înscrierea pe săptămâni).
// Legătura o face doar familia, cu linkul paginii de părinți de la școală, și o desface oricând. After-school-ul vede doar
// titlurile temelor date prin sKOOLplay, lecțiile și termenul; școala nu vede nimic de la after-school.
import { h } from '../ui.js';
import { api } from './api.js';

const card = (titlu, ...c) => h('section', { class: 'g-card' }, titlu ? h('h2', {}, titlu) : null, ...c.filter(Boolean));
const eroare = (m) => h('p', { class: 'g-eroare', role: 'alert' }, m);

export async function sectiuni(loc, cod) {
  const B = `/after-school/p/${encodeURIComponent(cod)}`;
  let d;
  try { d = await api.get(`${B}/as`); } catch { return; }
  const reia = () => sectiuni(loc, cod);
  loc.replaceChildren(...[tabara(d, B, reia), cluburi(d), lunar(d, B, reia), tura(d), scoala(d, B, reia)].filter(Boolean));
}

/** ☀️ Tabăra și programul de vacanță: săptămânile, locurile libere, prețul; „Înscrieți” / „Renunțați” până începe săptămâna. */
function tabara(d, B, reia) {
  if (!d.tabara?.tabere?.length) return null;
  const err = h('div', { 'aria-live': 'polite' });
  const fa = async (e, fn) => {
    const b = e.currentTarget;
    b.disabled = true;
    try { await fn(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); b.disabled = false; }
  };
  const stare = (s) => (s.stare === 'inscris' ? h('span', { class: 'g-eticheta verde' }, '✓ Înscris')
    : s.stare === 'asteptare' ? h('span', { class: 'g-eticheta galben' }, `⏳ Pe lista de așteptare${s.loc_asteptare ? ` (locul ${s.loc_asteptare})` : ''}`) : null);
  const sapt = (s) => h('div', { class: 'g-lista' },
    h('p', {}, h('b', {}, `${s.interval}${s.tema ? ` · ${s.tema}` : ''}`), ' ', stare(s)),
    h('p', { class: 'g-mic' }, `${s.pret ? `${s.pret_text} pe săptămână` : 'Fără cost'} · ${s.libere ? `${s.libere} ${s.libere === 1 ? 'loc liber' : 'locuri libere'}` : 'locurile sunt ocupate (vă puteți trece pe lista de așteptare)'}`),
    s.zile.some((z) => z.activitati.length) ? h('details', {}, h('summary', { class: 'g-mic' }, 'Ce facem în fiecare zi'), h('ul', { class: 'g-lista' }, ...s.zile.map((z) => h('li', {}, h('b', {}, `${z.zi_text}: `), z.activitati.length ? z.activitati.map((a) => a.titlu).join(', ') : 'după tema săptămânii')))) : null,
    h('div', { class: 'g-rand' },
      s.poate_inscrie ? h('button', { class: 'g-btn mic', type: 'button', onclick: (e) => fa(e, () => api.post(`${B}/tabara/${s.id}`)) }, s.libere ? '☀️ Înscrieți copilul' : '⏳ Treceți-l pe lista de așteptare') : null,
      s.poate_renunta ? h('button', { class: 'g-btn alb mic', type: 'button', onclick: (e) => { if (confirm(`Renunțați la săptămâna ${s.interval}?`)) fa(e, () => api.del(`${B}/tabara/${s.id}`)); } }, 'Renunțați') : null));
  const el = card('☀️ Tabăra și programul de vacanță', ...d.tabara.tabere.map((t) => h('div', {},
    h('h3', {}, t.nume),
    t.descriere ? h('p', { class: 'g-text' }, t.descriere) : null,
    t.program_zi.length ? h('details', {}, h('summary', { class: 'g-mic' }, '🕗 Programul unei zile'), h('ul', { class: 'g-lista' }, ...t.program_zi.map((r) => h('li', {}, h('b', {}, `${r.ora} `), r.ce)))) : null,
    ...t.saptamani.map(sapt))),
  err,
  h('p', { class: 'g-mic' }, 'Prețul săptămânii intră în suma lunii în care începe săptămâna, la „💰 Cât aveți de plată”. Vă puteți răzgândi până în ziua dinaintea săptămânii; după aceea, vorbiți cu after-school-ul.'));
  el.id = 'tabara';
  return el;
}

/** 🎓 Cluburile copilului: „♟️ Clubul de șah · săptămâna 3 din 8” și ultimul mesaj al animatorului (nimic despre alți copii). */
function cluburi(d) {
  if (!d.cluburi?.length) return null;
  const el = card('🎓 Cluburi', ...d.cluburi.map((c) => h('div', { class: 'g-lista' },
    h('p', {}, h('b', {}, c.gata ? `${c.emoji} ${c.nume} · s-a încheiat` : `${c.emoji} ${c.nume} · săptămâna ${c.saptamana} din ${c.total}`), c.gata ? null : h('span', { class: 'g-mic' }, ` · „${c.titlu}”`)),
    c.mesaj ? h('p', { class: 'g-text' }, `✉️ Săptămâna ${c.mesaj.nr}: ${c.mesaj.text}`) : null)),
    h('p', { class: 'g-mic' }, 'La final, toți copiii clubului primesc aceeași diplomă de participare.'));
  el.id = 'club';
  return el;
}

function tura(d) {
  const t = d.tura;
  if (!t) return null;
  const el = card('🚶 De la școală la after-school',
    h('p', {}, `Animatorul trece pe la ${t.scoala}, la ora:`),
    h('ul', { class: 'g-lista' }, ...t.ore.map((x) => h('li', {}, h('b', {}, `${x.zi[0].toUpperCase()}${x.zi.slice(1)}: `), x.ora || '— nu vine'))),
    t.azi ? h('p', { class: 'g-ok' }, `✓ Azi a plecat de la școală cu animatorul la ${t.azi.la}.`) : null,
    // 🚶 „nu era la școală” (bifat de animator; familia a primit și notificarea): de lămurit cu after-school-ul
    t.lipsa ? h('p', { class: 'g-alerta', role: 'alert' }, `🚶 Azi, la ora preluării (${t.lipsa.la}), animatorul nu a găsit copilul la școală. Dacă știți de ce, vă rugăm să ne spuneți.`) : null,
    h('p', { class: 'g-mic' }, 'Dacă într-o zi nu vine sau îl ia altcineva, trimiteți „Anunț de absență” sau „Cine îl ia azi” de mai jos.'));
  el.id = 'tura';
  return el;
}

function lunar(d, B, reia) {
  if (!d.lunar?.length) return null;
  const [r, ...vechi] = d.lunar;
  const unul = (x) => h('div', { class: 'g-lista' },
    h('p', { class: 'g-text' }, x.text),
    x.nota ? h('p', { class: 'g-raspuns' }, '📝 ', x.nota) : null,
    x.citit ? h('span', { class: 'g-mic' }, '✓ Citit') : h('button', { class: 'g-btn mic', type: 'button', onclick: async (e) => { e.currentTarget.disabled = true; await api.post(`${B}/lunar/${x.id}/citit`).catch(() => {}); reia(); } }, '✓ Am citit'));
  return card(`📈 Luna ${r.luna_text}`, unul(r),
    vechi.length ? h('details', {}, h('summary', { class: 'g-mic' }, 'Lunile dinainte'), ...vechi.map((x) => h('div', {}, h('h3', {}, `Luna ${x.luna_text}`), unul(x)))) : null);
}

function scoala(d, B, reia) {
  const s = d.scoala;
  const loc = h('div');
  if (s.legat) {
    return card('🏫 Temele de la învățătoare',
      h('p', {}, 'Copilul este legat de elevul ', h('b', {}, `${s.elev.prenume} ${s.elev.initiala ? `${s.elev.initiala}.` : ''}`.trim()), `${s.elev.clasa ? `, ${s.elev.clasa}` : ''}${s.elev.scoala ? `, ${s.elev.scoala}` : ''}.`),
      h('p', { class: 'g-mic' }, 'Animatorul vede, la teme, doar titlurile temelor date prin sKOOLplay, lecțiile și termenul. Nu vede notele, rezultatele, mesajele sau alte date de la școală. Școala nu vede nimic de la after-school.'),
      loc,
      h('button', { class: 'g-btn alb', type: 'button', onclick: async (e) => {
        if (!confirm('Desfaceți legătura? After-school-ul nu mai vede temele de la învățătoare.')) return;
        e.currentTarget.disabled = true;
        try { await api.del(`${B}/scoala`); reia(); } catch (ex) { loc.replaceChildren(eroare(ex.message)); }
      } }, 'Desface legătura'));
  }
  const link = h('input', { name: 'link', maxLength: 300, placeholder: 'https://…/parinte/…', 'aria-label': 'Linkul paginii de părinți de la școală', autocomplete: 'off' });
  const verifica = async (e) => {
    e.preventDefault();
    try {
      const { elev } = (await api.post(`${B}/scoala`, { link: link.value, doar_verifica: true }));
      const acord = h('input', { type: 'checkbox' });
      const err = h('div', { 'aria-live': 'polite' }); // o singură eroare, nu una nouă la fiecare apăsare
      loc.replaceChildren(h('div', { class: 'g-nota' },
        h('p', {}, 'Linkul este al elevului ', h('b', {}, `${elev.prenume} ${elev.initiala ? `${elev.initiala}.` : ''}`.trim()), `${elev.clasa ? `, ${elev.clasa}` : ''}${elev.scoala ? `, ${elev.scoala}` : ''}.`),
        h('label', { class: 'g-bifa' }, acord, ' Sunt de acord ca after-school-ul să vadă titlurile temelor date prin sKOOLplay, lecțiile și termenul (nu notele, rezultatele sau mesajele).'),
        h('div', { class: 'g-rand' }, h('button', { class: 'g-btn', type: 'button', onclick: async (ev) => {
          const b = ev.currentTarget; // după await, ev.currentTarget e null: butonul se ține de la început
          b.disabled = true;
          try { await api.post(`${B}/scoala`, { link: link.value, acord: acord.checked }); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); b.disabled = false; }
        } }, '✓ Da, leagă'), h('button', { class: 'g-btn alb', type: 'button', onclick: () => loc.replaceChildren() }, 'Renunță')), err));
    } catch (ex) { loc.replaceChildren(eroare(ex.message)); }
  };
  return card('🏫 Temele de la învățătoare (dacă școala folosește sKOOLplay)',
    h('p', { class: 'g-mic' }, 'Dacă învățătoarea dă temele prin sKOOLplay, animatorul le poate vedea la after-school, ca să știe ce are copilul de făcut. Lipiți aici linkul paginii de părinți primit de la învățătoare. Legătura o desfaceți oricând.'),
    h('form', { class: 'g-rand', onsubmit: verifica }, link, h('button', { class: 'g-btn alb', type: 'submit' }, '🔍 Verifică linkul')),
    loc);
}
