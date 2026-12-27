// 📤 Exportul pe elev: tabelul pentru raportările de proiect (de exemplu PRIMII), pe modul sau pe tot anul.
import { api } from '../api.js';
import { h, card } from '../ui.js';
import { descarcaFisier } from '../descarca.js';

export function exportEleviCard(c) {
  // fișierul vine de la server (cu toate coloanele); îl salvăm cu numele dat de server
  const descarca = (btn, perioada) => descarcaFisier(`/api/classes/${c.id}/export-elevi.csv?perioada=${encodeURIComponent(perioada)}`, { buton: btn });
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const arata = (perioada = '') => api.get(`/classes/${c.id}/export-elevi${perioada ? `?perioada=${encodeURIComponent(perioada)}` : ''}`).then((r) => {
    const col = (nume) => r.coloane.indexOf(nume);
    const [iNume, iPren, iZile, iEx, iProc] = ['Nume', 'Prenume', 'Zile cu activitate', 'Exerciții rezolvate', '% corecte'].map(col);
    const activi = r.randuri.filter((x) => x[iZile] > 0).length;
    body.replaceChildren(
      h('p', { class: 'muted small' }, 'Un rând pentru fiecare elev: zilele cu activitate, jocurile de la clasă, temele și testele, lecțiile terminate, exercițiile și procentul de răspunsuri corecte (total și pe materii), calificativele puse. Se deschide direct în Excel.'),
      h('div', { class: 'row', style: { gap: '8px', flexWrap: 'wrap', alignItems: 'center' } },
        h('select', { class: 'input', style: { maxWidth: '260px' }, onchange: (e) => arata(e.target.value) },
          r.perioade.map((p) => h('option', { value: p.id, selected: p.id === r.perioada.id, title: `${p.de} – ${p.pana}` }, p.nume))),
        h('button', { class: 'btn btn-primary btn-sm', onclick: (e) => descarca(e.currentTarget, r.perioada.id) }, '⬇️ Descarcă tabelul')),
      h('p', { class: 'small', style: { marginTop: '8px' } }, `${r.randuri.length} elevi · ${activi} activi în perioadă · ${r.coloane.length} coloane`),
      r.randuri.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'table small' },
        h('thead', {}, h('tr', {}, ['Elev', 'Zile active', 'Exerciții', '% corecte'].map((t) => h('th', {}, t)))),
        h('tbody', {}, r.randuri.slice(0, 5).map((x) => h('tr', {}, h('td', {}, `${x[iNume]} ${x[iPren]}`), h('td', {}, String(x[iZile])), h('td', {}, String(x[iEx])), h('td', {}, x[iProc] === '' ? '—' : `${x[iProc]}%`)))))) : null,
      r.randuri.length > 5 ? h('p', { class: 'muted small' }, `… și încă ${r.randuri.length - 5} elevi în fișier.`) : null,
    );
  }).catch((ex) => body.replaceChildren(h('div', { class: 'form-error' }, ex.message)));
  arata();
  return card('📤 Export pe elev (raportări de proiect)', body);
}
