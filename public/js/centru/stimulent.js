// 💶 Tabelul lunar pentru stimulentul educațional și „Masă sănătoasă” (grădinița de stat; încărcat la nevoie din portal.js).
// Din prezența deja notată: zilele prezent, absent cu motivul notat și fără motiv, pe fiecare copil; bifele (stimulent,
// „Masă sănătoasă”) le pune directorul. Porțiile „Masă sănătoasă” = zilele prezent ale copiilor bifați, pe zi și pe lună.
// Tabel de lucru, nu documentul oficial. Uneltele portalului vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, LUNI, scurt, pagina, card, nota, btn, mesaj, numeCopil;
const ia = (u) => ({ stare, B, LUNI, scurt, pagina, card, nota, btn, mesaj, numeCopil } = u);

const lunaPlus = (l, n) => { const [a, m] = l.split('-').map(Number); return new Date(Date.UTC(a, m - 1 + n, 15)).toISOString().slice(0, 7); };

export async function stimulentPagina(u, luna = null, grupaId = null, dupa = null) {
  if (u) ia(u);
  luna = luna || stare.info.zi.slice(0, 7);
  const r = await api.get(`${B}/${stare.org.id}/stimulent?luna=${luna}${grupaId ? `&grupa=${grupaId}` : ''}`);
  const t = r.tabel;
  const sus = h('div', { 'aria-live': 'polite' });
  if (dupa) mesaj(sus, dupa);
  const poate = r.poate_bifa;
  const [an, l] = luna.split('-').map(Number);
  const reia = (m) => stimulentPagina(null, luna, t?.grupa.id, m);
  const descarca = (toate) => { location.href = `/api${B}/${stare.org.id}/stimulent/luna/${luna}/tabel.csv${toate ? '' : `?grupa=${t.grupa.id}`}`; };
  const bifa = (c, cheie) => h('input', {
    type: 'checkbox', checked: c[cheie], disabled: !poate, 'aria-label': `${cheie === 'stimulent' ? 'Stimulent educațional' : 'Masă sănătoasă'}: ${numeCopil(c)}`,
    onchange: async (e) => {
      e.target.disabled = true;
      try { await api.put(`${B}/${stare.org.id}/stimulent/copii/${c.id}`, { [cheie]: e.target.checked }); await reia('✓ Salvat.'); } catch (ex) { mesaj(sus, ex.message, false); e.target.checked = !e.target.checked; e.target.disabled = false; }
    },
  });
  const tot = async (da) => { try { await api.put(`${B}/${stare.org.id}/stimulent/grupe/${t.grupa.id}/masa`, { masa: da }); await reia(da ? '✓ Toată grupa primește „Masă sănătoasă”.' : '✓ Grupa nu mai e bifată la „Masă sănătoasă”.'); } catch (ex) { mesaj(sus, ex.message, false); } };

  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, '💶 Stimulentul educațional și „Masă sănătoasă”'), h('p', { class: 'g-muted' }, 'Tabelul lunii, din prezența notată de educatoare.')),
    h('p', { class: 'g-alerta-info' }, h('b', {}, `${r.eticheta}.`), ' Aplicația nu hotărăște cine primește stimulentul: regulile sunt cele din Legea 248/2015 și din normele ei. Despre familie păstrăm doar bifa.'),
    sus,
    !t ? card(null, h('p', {}, 'Nicio grupă încă.')) : card(null,
      h('div', { class: 'g-scurtaturi nu-tipari' }, ...r.grupe.map((g) => btn(g.nume, () => stimulentPagina(null, luna, g.id), g.id === t.grupa.id ? 'mic' : 'alb mic'))),
      h('div', { class: 'g-rand nu-tipari' }, btn('◀', () => stimulentPagina(null, lunaPlus(luna, -1), t.grupa.id), 'alb mic'), h('b', {}, `${LUNI[l - 1]} ${an}`),
        luna < stare.info.zi.slice(0, 7) ? btn('▶', () => stimulentPagina(null, lunaPlus(luna, 1), t.grupa.id), 'alb mic') : null, h('span', { class: 'g-spatiu' }),
        btn('🖨️ Tipărește', () => print(), 'alb mic'), btn('⬇️ Pentru Excel', () => descarca(false), 'alb mic'), btn('⬇️ Toate grupele', () => descarca(true), 'alb mic')),
      h('h2', {}, `${stare.org.name} · ${t.grupa.nume} · ${LUNI[l - 1]} ${an}`),
      h('p', { class: 'g-mic' }, `Zile de grădiniță în lună (fără weekend și fără zilele libere trecute la hrană): ${t.zile.length} · zile cu prezența notată: ${t.zile_notate} · ${t.stimulent} ${t.stimulent === 1 ? 'copil bifat' : 'copii bifați'} pentru stimulent.`),
      h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel g-stimulent' },
        h('thead', {}, h('tr', {}, ...['Nr.', 'Copilul', 'Stimulent educațional', 'Prezent', 'Absent: boală', 'Absent: alt motiv notat', 'Absent: fără motiv notat', 'Absențe motivate (de completat)', 'Masă sănătoasă', 'Porții'].map((x) => h('th', {}, x)))),
        h('tbody', {}, ...t.copii.map((c) => h('tr', {},
          h('td', { class: 'g-nr' }, String(c.nr)), h('td', { class: 'g-cap' }, numeCopil(c)),
          h('td', { class: 'g-centrat', 'data-e': 'Stimulent' }, bifa(c, 'stimulent')),
          h('td', { 'data-e': 'Prezent' }, h('b', {}, String(c.prezent))), h('td', { 'data-e': 'Boală' }, String(c.absent_boala)), h('td', { 'data-e': 'Alt motiv' }, String(c.absent_alt_motiv)),
          h('td', { class: c.absent_fara_motiv ? 'g-rosu' : '', 'data-e': 'Fără motiv' }, String(c.absent_fara_motiv)),
          h('td', { class: 'g-de-completat' }, ''),
          h('td', { class: 'g-centrat', 'data-e': 'Masă sănătoasă' }, bifa(c, 'masa')),
          h('td', { 'data-e': 'Porții' }, c.masa ? String(c.portii_masa) : '0')))))),
      nota('„Absent: boală” și „alt motiv notat” sunt motivele trecute de educatoare la prezență (sau din anunțul de absență al părintelui). Dacă absența e motivată cu acte (adeverința medicală, cererea părintelui), scrieți de mână în coloana „Absențe motivate”: aplicația nu știe ce acte s-au adus.'),
      t.copii.some((c) => c.nenotat) ? nota(`⚠️ La unii copii lipsesc zile nenotate (cel mult ${Math.max(...t.copii.map((c) => c.nenotat))}): verificați prezența la „📅 Pe lună”, în grupă.`) : null),
    t ? card('🍎 „Masă sănătoasă”: porțiile pe zi',
      h('p', { class: 'g-mic' }, `${t.masa.copii} copii în program · ${t.masa.total} porții în lună (zilele prezent ale copiilor bifați).`),
      h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel g-luna' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Ziua'), ...t.masa.zile.map((z) => h('th', {}, scurt(z.zi))), h('th', {}, 'Total'))),
        h('tbody', {}, h('tr', {}, h('td', {}, 'Porții'), ...t.masa.zile.map((z) => h('td', {}, z.portii ? String(z.portii) : '')), h('td', {}, h('b', {}, String(t.masa.total))))))),
      poate ? h('div', { class: 'g-rand nu-tipari' }, btn('🍎 Toată grupa la „Masă sănătoasă”', () => tot(true), 'alb mic'), btn('Scoate grupa din „Masă sănătoasă”', () => confirm('Scoateți bifa „Masă sănătoasă” la toți copiii grupei?') && tot(false), 'alb mic')) : null,
      h('p', { class: 'doar-tipar g-semnaturi' }, 'Întocmit: ____________________', h('span', { class: 'g-spatiu' }), 'Director: ____________________')) : null,
    !poate ? nota('Bifele le pune directorul.') : null,
  );
}
