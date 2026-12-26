// Harta greșelilor pe unități: unitățile programei pe rânduri, copiii pe coloane, culoarea = cât de bine merge.
// Un clic pe o unitate: lecțiile grele și ce poți face (reia prin joc, lecția animată, fișă sau temă pentru cei de ajutat, test).
import { api } from '../api.js';
import { h, card, pageHead, modal } from '../ui.js';
import { procentBara } from '../materii-nume.js';
import { exerseazaLectia } from './raport.js';
import { fisaNoua } from './fisa.js';
import { temaNoua } from './teme.js';
import { testNou } from './evaluare.js';

const PERIOADE = [[30, 'Ultimele 30 de zile'], [90, 'Ultimele 3 luni'], [0, 'De la început']];
const ton = (p) => (p == null ? 'gol' : p >= 80 ? 'bine' : p >= 60 ? 'aproape' : 'greu');
const initiale = (e) => `${e.first_name} ${(e.last_name || '')[0] || ''}.`.trim();

export async function greseliPagina({ params }) {
  const q = new URLSearchParams(location.search);
  const zile = PERIOADE.some(([z]) => String(z) === q.get('zile')) ? Number(q.get('zile')) : 90;
  const r = await api.get(`/classes/${params.id}/greseli?zile=${zile}`);
  const c = r.clasa;
  const lucrate = r.materii.filter((m) => m.n);
  const nelucrate = r.materii.filter((m) => !m.n);
  const totalUnitati = lucrate.flatMap((m) => m.unitati);
  const grele = totalUnitati.filter((u) => u.n >= 5 && u.procent < 60).length;
  return h('div', { class: 'greseli' },
    pageHead('🧭 Harta greșelilor', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Harta greșelilor' }],
      sub: 'Fiecare unitate din programă, pe fiecare copil: verde = știe (80%+), galben = aproape (60–79%), roșu = are nevoie de ajutor. Apăsați pe o unitate ca să vedeți ce e greu și ce puteți face.',
    }),
    h('div', { class: 'raport-perioada' }, PERIOADE.map(([z, t]) => h('a', { class: `btn btn-sm ${z === zile ? 'btn-primary' : ''}`, href: `/clasa/${c.id}/greseli?zile=${z}`, 'data-link': '' }, t))),
    lucrate.length
      ? h('p', { class: 'greseli-rezumat' }, grele ? h('b', {}, `⚠️ ${grele} ${grele === 1 ? 'unitate merge greu' : 'unități merg greu'} (sub 60%).`) : h('b', {}, '🎉 Nicio unitate sub 60%.'), ' ', legenda())
      : h('div', { class: 'empty' }, 'Încă nu sunt răspunsuri în această perioadă. Harta se umple singură din jocuri, teme, bilete de ieșire și teste.'),
    ...lucrate.map((m) => materieCard(c, r, m)),
    nelucrate.length ? h('p', { class: 'muted small' }, `Fără răspunsuri încă: ${nelucrate.map((m) => m.materie).join(', ')}.`) : null,
  );
}

const legenda = () => h('span', { class: 'greseli-legenda' }, [['bine', '80%+'], ['aproape', '60–79%'], ['greu', 'sub 60%'], ['gol', 'nelucrat']].map(([k, t]) => h('span', {}, h('i', { class: `gc ${k}` }), t)));

function materieCard(c, r, m) {
  const elevi = r.elevi;
  return card(m.materie, h('div', { class: 'table-wrap greseli-wrap' }, h('table', { class: 'greseli-tabel' },
    h('thead', {}, h('tr', {},
      h('th', { class: 'greseli-unitate' }, 'Unitatea'),
      h('th', { class: 'greseli-clasa' }, 'Clasa'),
      elevi.map((e) => h('th', { class: 'greseli-elev', title: e.nume }, h('span', {}, initiale(e)))))),
    h('tbody', {}, m.unitati.map((u) => h('tr', { class: `clickable ${u.n ? '' : 'nelucrat'}`, tabindex: '0', role: 'button', onclick: () => detalii(c, r, u), onkeydown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), detalii(c, r, u)), title: 'Ce e greu și ce puteți face (apăsați pentru detalii)' },
      h('td', { class: 'greseli-unitate' }, h('b', {}, u.unitate), h('div', { class: 'muted small' }, u.grade === c.grade ? `${u.lectii.length} lecții` : `recapitulare din clasa ${u.grade || 'pregătitoare'}`, u.deAjutat.length ? ` · 🔴 ${u.deAjutat.length} de ajutat` : '', u.lectii.some((l) => l.animata) ? ' · 🎬' : '')),
      h('td', { class: 'greseli-clasa' }, u.n ? procentBara(h, u.procent) : h('span', { class: 'muted small' }, 'nelucrat')),
      elevi.map((e) => {
        const x = u.elevi[e.id];
        const p = x && x.n >= 3 ? x.procent : null;
        return h('td', { class: 'greseli-celula' }, h('i', { class: `gc ${x && x.n < 3 ? 'putin' : ton(p)}`, title: `${e.nume}: ${x ? `${x.procent}% corecte din ${x.n}${x.n < 3 ? ' (prea puține răspunsuri)' : ''}` : 'nu a lucrat'}` }, p == null ? '' : p));
      }),
    ))))));
}

/** O unitate: lecțiile ei, cine are nevoie de ajutor și ce poți face. */
function detalii(c, r, u) {
  const nume = new Map(r.elevi.map((e) => [e.id, e]));
  const deAjutat = u.deAjutat.map((id) => ({ id, name: nume.get(id)?.nume, procent: u.elevi[id].procent })).sort((a, b) => a.procent - b.procent);
  const lectiiGrele = u.grele.length ? u.grele : u.lectii.filter((l) => l.n).map((l) => l.id);
  const m = modal({
    title: `🧭 ${u.unitate}`,
    wide: true,
    body: h('div', { class: 'stack' },
      h('div', { class: 'muted' }, `${u.materie}${u.grade === c.grade ? '' : ` · recapitulare din clasa ${u.grade || 'pregătitoare'}`} · ${u.n ? `${u.n} răspunsuri, ${u.procent}% corecte` : 'încă nelucrată'}`),
      h('div', { class: 'greu-lista' }, u.lectii.map((l) => h('div', { class: 'greu-item' },
        h('div', {}, h('div', { class: 'titlu' }, l.titlu, u.grele.includes(l.id) ? h('span', { class: 'badge bad', style: { marginLeft: '6px' } }, 'grea') : null), h('div', { class: 'muted small' }, l.n ? `${l.n} răspunsuri` : 'nelucrată')),
        l.n ? procentBara(h, l.procent) : h('span'),
        h('div', { class: 'actions', style: { flexWrap: 'nowrap' } },
          l.animata ? h('a', { class: 'btn btn-sm', href: `/lectie-animata.html?l=${l.animata.id}&mod=predare&clasa=${c.id}`, target: '_blank', rel: 'noopener', title: `Lecția animată „${l.animata.titlu}”, la tablă` }, '🎬 Lecția animată') : null,
          h('button', { class: 'btn btn-sm btn-accent', onclick: () => (m.close(), exerseazaLectia(c, l.id, l.titlu, u.subject)) }, '▶ Joc')),
      ))),
      deAjutat.length
        ? h('div', { class: 'bilet-grea' }, h('b', {}, `🔴 Au nevoie de ajutor (${deAjutat.length}): `), deAjutat.map((e) => `${e.name} (${e.procent}%)`).join(', '), '.')
        : u.n ? h('p', { class: 'muted small' }, 'Niciun copil sub 60% la această unitate (cu cel puțin 3 răspunsuri).') : null,
    ),
    actions: [
      deAjutat.length ? h('button', { class: 'btn', onclick: () => (m.close(), fisaNoua(c, { lessons: lectiiGrele, pentruElevi: deAjutat })) }, `📄 Fișă pentru cei ${deAjutat.length}`) : null,
      deAjutat.length ? h('button', { class: 'btn', onclick: () => (m.close(), temaNoua(c, { lessons: lectiiGrele, pentruElevi: deAjutat })) }, `📝 Temă pentru cei ${deAjutat.length}`) : null,
      u.grade === c.grade ? h('button', { class: 'btn btn-primary', onclick: () => (m.close(), testNou(c, { cheie: u.cheie, materie: u.materie, unitate: u.unitate, lectii: u.lectii, teste: [] })) }, '📋 Test de unitate') : null,
      h('button', { class: 'btn', onclick: () => m.close() }, 'Închide'),
    ].filter(Boolean),
  });
}
