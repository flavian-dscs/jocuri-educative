// 🧩 Profilul de sprijin pe pagina elevului (încărcat la cerere de views/classroom.js) și 📄 Fișa de sprijin (A4).
// Doar comutatoare: fără diagnostic, fără text liber. Îl modifică învățătorul clasei și directorul; profesorii clasei îl văd.
import { api } from '../api.js';
import { h, card, modal, toast } from '../ui.js';
import { COMUTATOARE } from '../sprijin-reguli.mjs';
import { paginaFisa } from '../sprijin-fisa.mjs';

const data = (t) => (t ? `${t.slice(8, 10)}.${t.slice(5, 7)}.${t.slice(0, 4)}` : '');
const azi = () => new Date().toISOString().slice(0, 10);
const zileInUrma = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const titlu = (cheie) => {
  const c = COMUTATOARE.find((x) => x.cheie === cheie);
  return c ? `${c.ic} ${c.titlu}` : cheie;
};

/** Cardul de pe pagina elevului: se încarcă singur. s = elevul, clasa = {id, name}. */
export function cardSprijin(s, clasa) {
  const loc = h('div', { class: 'sprijin-loc' }, card('🧩 Profil de sprijin', h('p', { class: 'muted small' }, 'Se încarcă…')));
  let d;
  const deseneaza = () => {
    const p = d.profil;
    const salveaza = async (schimbare, inapoi) => {
      try {
        const r = await api.put(`/students/${s.id}/sprijin`, schimbare);
        Object.assign(d, r);
        toast('Profilul de sprijin a fost salvat.');
        deseneaza();
      } catch (ex) {
        toast(ex.message, 'error');
        inapoi?.();
      }
    };
    const rand = (c) => {
      const pornit = !!p[c.cheie];
      if (!d.poate_modifica) return h('li', { class: `sprijin-rand ${pornit ? 'pornit' : ''}` }, h('span', { class: 'sprijin-stare', 'aria-hidden': 'true' }, pornit ? '✅' : '–'), h('span', {}, h('b', {}, `${c.ic} ${c.titlu}`), pornit && c.valori ? ` (${c.valori.find(([v]) => v === p[c.cheie])?.[1]})` : '', h('small', { class: 'muted' }, c.desc)));
      if (c.valori) {
        const sel = h('select', { 'aria-label': c.titlu, onchange: () => salveaza({ [c.cheie]: Number(sel.value) }, () => (sel.value = String(p[c.cheie]))) },
          h('option', { value: '0', selected: !pornit }, 'oprit'), c.valori.map(([v, t]) => h('option', { value: String(v), selected: p[c.cheie] === v }, t)));
        return h('li', { class: `sprijin-rand ${pornit ? 'pornit' : ''}` }, h('span', { class: 'sprijin-stare', 'aria-hidden': 'true' }, c.ic), h('span', {}, h('b', {}, c.titlu), h('small', { class: 'muted' }, c.desc)), sel);
      }
      const inp = h('input', { type: 'checkbox', checked: pornit, onchange: () => salveaza({ [c.cheie]: inp.checked ? 1 : 0 }, () => (inp.checked = pornit)) });
      return h('li', { class: `sprijin-rand ${pornit ? 'pornit' : ''}` }, h('label', { class: 'sprijin-comutator' }, inp, h('span', {}, h('b', {}, `${c.ic} ${c.titlu}`), h('small', { class: 'muted' }, c.desc))));
    };
    const ist = d.istoric || [];
    loc.replaceChildren(card(
      h('span', {}, '🧩 Profil de sprijin', d.activ ? h('span', { class: 'badge info', style: { marginLeft: '8px' } }, 'activ') : null),
      h('div', { class: 'stack' },
        h('p', { class: 'muted small' }, 'Doar adaptări, fără diagnostic. Îl văd doar profesorii clasei și directorul; elevii și ceilalți părinți nu îl văd. Îl urmează pe elev în teme, fișele online, biletele de ieșire, testele, provocarea zilei și, dacă părintele a legat contul, acasă.'),
        h('ul', { class: 'sprijin-lista' }, COMUTATOARE.map(rand)),
        d.poate_modifica ? null : h('p', { class: 'muted small' }, 'Îl modifică învățătorul clasei sau directorul.'),
        d.acasa ? h('p', { class: 'small' }, '🏠 Părintele a legat contul de acasă: adaptările se aplică și în aplicația de acasă, iar părintele le vede („Setat de învățător”), fără să le poată schimba.') : null,
        ist.length
          ? h('details', { class: 'sprijin-istoric' }, h('summary', {}, `🕘 Istoricul (${ist.length})`),
              h('ul', {}, ist.map((r) => h('li', { class: 'small' }, h('b', {}, titlu(r.cheie)), r.cheie === 'timp_prelungit' ? ` (${r.valoare === 20 ? 'de 2 ori' : 'de 1,5 ori'})` : '', `: activ de la ${data(r.de_la)}`, r.pornit_de ? ` (${r.pornit_de})` : '', r.pana_la ? ` până la ${data(r.pana_la)}${r.oprit_de ? ` (${r.oprit_de})` : ''}` : ', și acum'))))
          : null,
        h('div', { class: 'actions' }, h('button', { class: 'btn', onclick: () => fisaSprijin(s, clasa, d) }, '📄 Fișa de sprijin'),
          d.pii && clasa ? h('a', { class: 'btn btn-ghost', href: `/clasa/${clasa.id}/remediere`, 'data-link': '' }, '📋 PII (învățarea remedială)') : null),
      ),
    ));
  };
  api.get(`/students/${s.id}/sprijin`).then((r) => ((d = r), deseneaza()), (ex) => loc.replaceChildren(card('🧩 Profil de sprijin', h('p', { class: 'muted small' }, ex.message))));
  return loc;
}

/** 📄 Fișa de sprijin: perioada aleasă, previzualizarea A4 și „Tipărește / PDF”. */
export function fisaSprijin(s, clasa, info = {}) {
  const de = h('input', { type: 'date', value: zileInUrma(90), max: azi() });
  const pana = h('input', { type: 'date', value: azi(), max: azi() });
  const frame = h('iframe', { class: 'ir-tipar sprijin-tipar', title: 'Fișa de sprijin' });
  const stare = h('p', { class: 'muted small' });
  const incarca = async () => {
    stare.textContent = 'Se pregătește fișa…';
    try {
      const d = await api.get(`/students/${s.id}/sprijin/fisa?de=${de.value}&pana=${pana.value}`);
      frame.srcdoc = paginaFisa(d);
      stare.textContent = d.pii ? 'Fișa se pune la dosar lângă PII (învățarea remedială).' : '';
    } catch (ex) {
      stare.textContent = ex.message;
    }
  };
  de.addEventListener('change', incarca);
  pana.addEventListener('change', incarca);
  modal({
    title: `📄 Fișa de sprijin: ${s.first_name} ${s.last_name}`,
    wide: true,
    body: h('div', { class: 'stack' },
      h('div', { class: 'actions' }, h('label', {}, 'De la ', de), h('label', {}, 'până la ', pana)),
      h('p', { class: 'muted small' }, 'Adaptările active în perioadă (de la … până la …) și cum a lucrat elevul: răspunsuri, corecte, cu „Fără grabă” și fără. Fără diagnostic. Se tipărește pe A4 sau se salvează ca PDF.'),
      stare, frame),
    actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')],
  });
  incarca();
  return info;
}
