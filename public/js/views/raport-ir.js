// Raportul ÎR al școlii (pentru director și echipa PRIMII): pe clase, câți copii sunt în ÎR, grupele, PII-urile,
// ședințele și prezența, evaluarea inițială și progresul acelorași copii, citirea fluentă. Fără note și fără calificative.
import { api } from '../api.js';
import { h, card, pageHead } from '../ui.js';

const pct = (v) => (v == null ? '—' : `${v}%`);

export async function raportIrPagina({ params }) {
  const b = `/scoala/${params.orgId}`;
  let d;
  try {
    d = await api.get(`/orgs/${params.orgId}/ir/raport`);
  } catch (ex) {
    if (ex.status === 403) throw ex; // C-26: pagina „🔒 Nu aveți acces”, cu motivul serverului
    return h('div', { class: 'stack' }, pageHead('📈 Raportul ÎR', { crumbs: [{ label: 'Școala', href: b }, { label: 'Raportul ÎR' }] }), h('div', { class: 'form-error' }, ex.message));
  }
  const t = d.total;
  const materii = Object.entries(d.materii);
  const cifra = (n, eticheta) => h('div', { class: 'ir-cifra' }, h('b', {}, String(n)), h('span', {}, eticheta));
  const progres = (x) => {
    if (!x.reevaluati) return h('span', { class: 'muted small' }, x.evaluati ? 'fără reevaluare' : '—');
    const delta = x.la - x.de_la;
    return h('span', {}, `${x.de_la}% → ${x.la}% `, h('b', { class: delta > 0 ? 'ir-sus' : delta < 0 ? 'ir-jos' : '' }, `${delta > 0 ? '+' : ''}${delta}`), h('div', { class: 'muted small' }, `${x.au_crescut} din ${x.reevaluati} copii au crescut`));
  };
  return h('div', { class: 'stack raport-ir' },
    pageHead('📈 Raportul ÎR al școlii', {
      crumbs: [{ label: 'Școala', href: b }, { label: 'Raportul ÎR' }],
      sub: `${d.scoala}. Învățarea remedială la clasele CP–IV: copiii în ÎR, grupele, planurile individualizate, orele ținute, prezența și progresul (aceiași copii, la evaluarea inițială și la cea de progres). Fără note și fără calificative.`,
    }),
    h('div', { class: 'actions' }, h('button', { class: 'btn', onclick: () => window.print() }, '🖨️ Tipărește / PDF'), h('a', { class: 'btn', href: `${b}/primii?t=activitati`, 'data-link': '' }, '🎯 Evidența PRIMII')),
    h('div', { class: 'ir-cifre' },
      cifra(t.clase, 'clase CP–IV'), cifra(t.elevi, 'elevi'), cifra(t.in_ir, 'cu acordul părintelui'), cifra(t.in_grupe, 'în grupe ÎR'),
      cifra(t.grupe, 'grupe'), cifra(t.pii, 'planuri PII'), cifra(t.sedinte, 'ore remediale ținute'), cifra(t.teme_recuperare, 'teme de recuperare')),
    card('Pe clase', h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Clasa'), h('th', { class: 'num' }, 'Elevi'), h('th', { class: 'num' }, 'În grupe'), h('th', { class: 'num' }, 'Acord'), h('th', { class: 'num' }, 'PII'), h('th', { class: 'num' }, 'Ore'), h('th', { class: 'num' }, 'Prezență'), h('th', { class: 'num' }, 'Teme acasă'), h('th', {}, 'Citire fluentă'))),
      h('tbody', {}, d.clase.map((c) => h('tr', {},
        h('td', {}, h('a', { href: `/clasa/${c.id}/remediere`, 'data-link': '' }, c.nume)),
        h('td', { class: 'num' }, String(c.elevi)),
        h('td', { class: 'num' }, String(c.in_grupe)),
        h('td', { class: 'num' }, String(c.in_ir)),
        h('td', { class: 'num' }, String(c.pii)),
        h('td', { class: 'num' }, String(c.sedinte)),
        h('td', { class: 'num' }, pct(c.prezenta)),
        h('td', { class: 'num' }, String(c.teme_recuperare)),
        h('td', { class: 'muted small' }, c.fluenta ? `${c.fluenta.masurati} măsurați${c.fluenta.sub_reper != null ? `, ${c.fluenta.sub_reper} sub ${c.fluenta.reper[0]} cuv./min` : ''}` : '—'))))))),
    ...materii.map(([m, nume]) => card(`${nume}: evaluarea inițială și progresul`, h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Clasa'), h('th', { class: 'num' }, 'Evaluați'), h('th', { class: 'num' }, 'Cu nevoie de ÎR'), h('th', { class: 'num' }, 'Media inițială'), h('th', {}, 'Progresul (aceiași copii)'))),
      h('tbody', {}, d.clase.map((c) => {
        const x = c.materii[m];
        return h('tr', {}, h('td', {}, c.nume), h('td', { class: 'num' }, String(x.evaluati)), h('td', { class: 'num' }, x.evaluati ? String(x.nevoie) : '—'), h('td', { class: 'num' }, pct(x.initial)), h('td', {}, progres(x)));
      })))))),
    h('p', { class: 'muted small' }, 'Media e procentul de răspunsuri corecte la evaluare. „Cu nevoie de ÎR”: sub 60% în total sau o competență neformată. Reperele de citire fluentă sunt orientative (cuvinte corecte pe minut, la sfârșitul anului).'));
}
