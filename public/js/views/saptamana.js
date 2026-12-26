// Raportul săptămânal pentru părinți: apare vineri la 15:00 pe pagina părinților, iar învățătorul
// are pentru fiecare copil un mesaj gata de copiat în WhatsApp / SMS (cu mesajul lui pentru clasă și pentru copil).
import { api } from '../api.js';
import { h, card, table, modal, toast, alCui } from '../ui.js';
import { catalogLectii } from '../lectii.js';
import { numeMaterie } from '../materii-nume.js';
import { studentCell } from './school.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
export function intervalSaptamana(de, pana) {
  const [a, b] = [new Date(`${de}T12:00`), new Date(`${pana}T12:00`)];
  return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${LUNI[b.getMonth()]}` : `${a.getDate()} ${LUNI[a.getMonth()]} – ${b.getDate()} ${LUNI[b.getMonth()]}`;
}
const plusZile = (zi, n) => {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Textul pentru WhatsApp / SMS. */
export function mesajParinti(r, prenume, link, titlu, gen) {
  const t = (g) => titlu(g.lesson) || g.topic || numeMaterie(g.subject);
  const facute = r.teme.filter((x) => x.facuta).length;
  return [
    `📬 Săptămâna ${intervalSaptamana(r.week, r.pana)} – ${prenume}`,
    `🔥 Provocarea zilei: ${r.provocare.zile} din ${r.provocare.din} zile${r.provocare.total ? ` (în total: ${r.provocare.total === 1 ? 'o zi' : `${r.provocare.total} zile`})` : ''}`,
    r.teme.length ? `📝 Teme: ${facute} din ${r.teme.length} făcute${r.teme.filter((x) => !x.facuta).length ? ` (de făcut: ${r.teme.filter((x) => !x.facuta).map((x) => x.title).join(', ')})` : ''}` : null,
    r.lectii.length ? `📚 Am lucrat: ${r.lectii.map(titlu).filter(Boolean).join(', ')}` : null,
    r.bine.length ? `⭐ Îi merge bine: ${r.bine.map(t).join(', ')}` : null,
    r.exersat.length ? `🎯 Merită exersat acasă: ${r.exersat.map(t).join(', ')}` : null,
    r.comparatie ? `✓ Răspunsuri corecte: ${r.comparatie.elev}% (media clasei: ${r.comparatie.clasa}%)` : null,
    r.intreaba ? `💬 Întrebați-${gen === 'F' ? 'o' : 'l'} acasă: „${r.intreaba.prompt}” (răspuns: ${r.intreaba.answer})` : null,
    r.nota_clasa ? `✏️ ${r.nota_clasa}` : null,
    r.nota_elev ? `✏️ ${r.nota_elev}` : null,
    link ? `Detalii: ${link}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

export function saptamanaCard(c) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  let L = null;
  let week = null;
  let linkuri = null;
  const titlu = (id) => L?.gaseste(id)?.titlu || '';

  async function incarca() {
    let d;
    try {
      L ??= await catalogLectii().catch(() => null);
      d = await api.get(`/classes/${c.id}/saptamana${week ? `?week=${week}` : ''}`);
    } catch (ex) {
      return body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    week = d.week;
    const azi = new Date().toISOString().slice(0, 10);
    const notaClasa = h('textarea', { rows: 2, maxlength: 600, placeholder: 'Ex.: Săptămâna viitoare avem serbare. Vă mulțumesc pentru ajutor!', style: { width: '100%' } });
    notaClasa.value = d.nota_clasa;
    const comparatie = h('input', { type: 'checkbox', checked: d.comparatie, onchange: async (e) => (await api.put(`/classes/${c.id}/saptamana`, { comparatie: e.target.checked }), incarca()) });
    body.replaceChildren(...[
      h('div', { class: 'sapt-nav' },
        h('button', { class: 'btn btn-sm', onclick: () => ((week = plusZile(week, -7)), incarca()) }, '◀'),
        h('b', {}, `Săptămâna ${intervalSaptamana(d.week, d.pana)}`),
        h('button', { class: 'btn btn-sm', disabled: plusZile(week, 7) > azi, onclick: () => ((week = plusZile(week, 7)), incarca()) }, '▶'),
        h('span', { class: `badge ${d.vizibil ? 'good' : ''}` }, d.vizibil ? '✅ Se vede pe pagina părinților' : '⏳ Apare la părinți vineri, la 15:00'),
      ),
      h('div', { class: 'stack', style: { gap: '6px', marginTop: '10px' } },
        h('b', {}, '✏️ Mesajul dumneavoastră pentru toată clasa'),
        notaClasa,
        h('div', { class: 'actions' },
          h('button', { class: 'btn btn-sm btn-primary', onclick: async () => (await api.put(`/classes/${c.id}/saptamana`, { week, nota_clasa: notaClasa.value }), toast('Am salvat mesajul pentru clasă.'), incarca()) }, '💾 Salvează'),
          h('label', { class: 'small', style: { display: 'flex', gap: '6px', alignItems: 'center' } }, comparatie, 'Arată părinților și media clasei'),
        ),
      ),
      h('p', { class: 'small', style: { marginTop: '10px' } },
        h('b', {}, '📚 Ce ați lucrat: '), d.lectii.length ? d.lectii.map(titlu).filter(Boolean).join(', ') : 'nimic încă săptămâna aceasta',
        d.intreaba ? [h('br'), h('b', {}, '💬 Întrebați-i acasă: '), `„${d.intreaba.prompt}” (${d.intreaba.answer})`] : null,
      ),
      table(
        [
          { label: 'Elev', render: (s) => studentCell(s, 24) },
          { label: '🔥 Provocare', class: 'num', render: (s) => `${s.raport.provocare.zile} / ${s.raport.provocare.din}` },
          { label: '📝 Teme', class: 'num', render: (s) => (s.raport.teme.length ? `${s.raport.teme.filter((t) => t.facuta).length} / ${s.raport.teme.length}` : '—') },
          { label: '✓ Corecte', class: 'num', render: (s) => (s.raport.procent == null ? '—' : `${s.raport.procent}%`) },
          {
            label: '',
            render: (s) =>
              h('div', { class: 'actions', style: { flexWrap: 'nowrap' } },
                h('button', { class: `btn btn-sm ${s.raport.nota_elev ? 'btn-accent' : ''}`, title: s.raport.nota_elev || 'Scrieți un mesaj pentru părinții acestui copil', onclick: () => deschide(s) }, s.raport.nota_elev ? '✏️ Mesaj ✔' : '✏️ Mesaj'),
                h('button', { class: 'btn btn-sm', title: 'Copiază mesajul pentru WhatsApp / SMS', onclick: () => copiaza(s) }, '📋 WhatsApp'),
              ),
          },
        ],
        d.elevi,
        { onRow: (s) => deschide(s) },
      ),
    ].filter(Boolean));
  }

  async function link(s) {
    linkuri ??= (await api.post(`/classes/${c.id}/saptamana/linkuri`)).linkuri;
    return `${location.origin}/parinte/${linkuri[s.id]}`;
  }
  async function copiaza(s) {
    const text = mesajParinti(s.raport, s.first_name, await link(s), titlu, s.gender);
    try {
      await navigator.clipboard.writeText(text);
      toast(`Am copiat mesajul pentru părinții ${alCui(s.first_name, s.gender)}.`);
    } catch {
      prompt('Copiați mesajul:', text);
    }
  }

  async function deschide(s) {
    const nota = h('textarea', { rows: 3, maxlength: 600, placeholder: `Ex.: ${s.first_name} a citit foarte frumos săptămâna aceasta.`, style: { width: '100%' } });
    nota.value = s.raport.nota_elev;
    const pre = h('pre', { class: 'sapt-mesaj' });
    const lk = await link(s);
    const redeseneaza = () => (pre.textContent = mesajParinti({ ...s.raport, nota_elev: nota.value.trim() }, s.first_name, lk, titlu, s.gender));
    nota.addEventListener('input', redeseneaza);
    redeseneaza();
    const salveaza = async () => {
      await api.put(`/classes/${c.id}/saptamana`, { week, student_id: s.id, nota_elev: nota.value });
      s.raport.nota_elev = nota.value.trim();
    };
    const m = modal({
      title: `📬 Raportul ${alCui(s.first_name, s.gender)}`,
      wide: true,
      body: h('div', { class: 'stack' },
        h('b', {}, `✏️ Mesajul dumneavoastră pentru părinții ${alCui(s.first_name, s.gender)}`),
        nota,
        h('div', { class: 'muted small' }, 'Așa arată mesajul de copiat. Pe pagina părinților apare același raport, cu butoane de exersat.'),
        pre,
      ),
      actions: [
        h('button', { class: 'btn', onclick: () => m.close() }, 'Închide'),
        h('a', { class: 'btn', href: `https://wa.me/?text=${encodeURIComponent(pre.textContent)}`, target: '_blank', rel: 'noopener', onclick: (e) => (e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(pre.textContent)}`) }, '💬 Deschide WhatsApp'),
        h('button', { class: 'btn btn-primary', onclick: async () => { await salveaza(); await navigator.clipboard?.writeText(pre.textContent).catch(() => {}); toast('Am salvat și am copiat mesajul.'); m.close(); incarca(); } }, '💾 Salvează și copiază'),
      ],
    });
  }

  incarca();
  return card('📬 Raportul săptămânal pentru părinți', body);
}
