// Albumul cu abțibilduri al elevului: pagini, plicuri cu animație, dubluri, spatele abțibildului.
import { api } from '../api.js';
import { h, toast, modal, pageHead, card, fmtNum, alCui } from '../ui.js';
import { avatar } from '../avatar.js';
import { coins } from './school.js';

const RARITY = { comun: 'Comun', rar: 'Rar ★', legendar: 'Legendar 👑' };

/** Un abțibild lipit (sau locul gol din album, dacă elevul nu îl are). */
function sticker(st, color, { onclick, big } = {}) {
  if (!st.count && !st.fact)
    return h('div', { class: `sticker gol ${big ? 'mare' : ''}` }, h('div', { class: 'nr' }, `#${st.no}`), h('div', { class: 'nume' }, st.name));
  return h(
    'button',
    { class: `sticker ${st.rarity} ${big ? 'mare' : ''}`, style: { '--pag': color }, onclick, title: st.name },
    h('div', { class: 'nr' }, `#${st.no}`),
    st.count > 1 ? h('div', { class: 'dubluri' }, `×${st.count}`) : null,
    h('div', { class: 'emoji' }, st.icon),
    h('div', { class: 'nume' }, st.name),
    st.rarity !== 'comun' ? h('div', { class: 'raritate' }, RARITY[st.rarity]) : null,
  );
}

function arataSpatele(st, color) {
  modal({
    title: `#${st.no} · ${st.name}`,
    body: h(
      'div',
      { class: 'spate' },
      sticker({ ...st, count: 1 }, color, { big: true }),
      h('div', {}, h('div', { class: 'muted small' }, 'Pe spatele abțibildului scrie:'), h('p', { class: 'fapt' }, st.fact), h('div', { class: 'small muted' }, RARITY[st.rarity])),
    ),
  });
}

export async function albumPage({ params }) {
  let d = await api.get(`/students/${params.id}/album`);
  let pagina = d.pages[0].id;
  const root = h('div');

  const culoare = (pageId) => d.pages.find((p) => p.id === pageId)?.color || '#64748b';

  async function deschidePlic() {
    let r;
    try {
      r = await api.post(`/students/${params.id}/album/plic`);
    } catch (ex) {
      return toast(ex.message, 'error');
    }
    d = r;
    afiseazaPlic(r.opened, `Plicul ${alCui(r.student.first_name, r.student.gender)}`);
  }

  async function schimba() {
    let r;
    try {
      r = await api.post(`/students/${params.id}/album/schimb`);
    } catch (ex) {
      return toast(ex.message, 'error');
    }
    d = r;
    afiseazaPlic(r.swapped, `Schimb de dubluri`, `${r.rules.swapCost} dubluri au fost date la schimb pentru un abțibild care lipsea.`);
  }

  function afiseazaPlic(res, titlu, nota) {
    let intoarse = 0;
    const carti = res.stickers.map((st) => {
      const fata = h('div', { class: 'fata' }, sticker({ ...st, count: 1 }, culoare(st.page), { big: true }), h('div', { class: `eticheta-noua ${st.isNew ? 'nou' : ''}` }, st.isNew ? '✨ NOU!' : 'Dublură'));
      const c = h(
        'button',
        {
          class: `carte ${st.rarity}`,
          onclick: () => {
            if (c.classList.contains('intoarsa')) return;
            c.classList.add('intoarsa');
            if (++intoarse === carti.length) final.hidden = false;
          },
        },
        h('div', { class: 'interior' }, h('div', { class: 'dos' }, h('span', {}, '?'), h('small', {}, 'Apasă')), fata),
      );
      return c;
    });
    const final = h(
      'div',
      { class: 'plic-final', hidden: true },
      res.completed.map((p) => h('div', { class: 'pagina-completa' }, `🎉 Pagina „${p.title}” e completă! +${p.xp} XP`)),
      res.levelUp ? h('div', { class: 'pagina-completa' }, `⬆️ A urcat la nivelul ${res.levelUp.level}!`) : null,
    );
    const m = modal({
      title: `🎁 ${titlu}`,
      wide: true,
      body: h(
        'div',
        { class: 'plic' },
        nota ? h('p', { class: 'muted' }, nota) : h('p', { class: 'muted' }, 'Apasă pe fiecare abțibild ca să-l întorci.'),
        h('div', { class: 'carti' }, carti),
        final,
      ),
      actions: [
        h('button', { class: 'btn', onclick: () => carti.forEach((c) => c.click()) }, 'Întoarce-le pe toate'),
        h('button', { class: 'btn btn-accent', onclick: () => m.close() }, '📒 Lipește în album'),
      ],
      onClose: deseneaza,
    });
  }

  function deseneaza() {
    const s = d.student;
    const p = d.pages.find((x) => x.id === pagina);
    const poatePlic = s.coins >= d.rules.packPrice && s.active;
    const poateSchimb = d.duplicates >= d.rules.swapCost && d.owned < d.total && s.active;
    root.replaceChildren(
      pageHead(`📒 Albumul ${alCui(s.first_name, s.gender)}`, {
        crumbs: [...(d.class ? [{ label: d.class.name, href: `/clasa/${d.class.id}` }] : []), { label: s.first_name, href: `/elev/${s.id}` }, { label: 'Album' }],
        sub: 'Abțibildurile se cumpără cu bănuții câștigați în jocuri. Pe spatele fiecăruia e ceva de învățat.',
      }),
      h(
        'section',
        { class: 'card album-sus' },
        avatar(s, 64),
        h(
          'div',
          { class: 'album-stat' },
          h('div', { class: 'big' }, `${d.owned} / ${d.total}`),
          h('div', { class: 'muted small' }, 'abțibilduri lipite'),
          h('div', { class: 'xpbar' }, h('div', { style: { width: `${Math.round((d.owned / d.total) * 100)}%` } })),
        ),
        h('div', { class: 'album-stat' }, h('div', { class: 'big' }, coins(s.coins)), h('div', { class: 'muted small' }, 'bănuți')),
        h('div', { class: 'album-stat' }, h('div', { class: 'big' }, fmtNum(d.duplicates)), h('div', { class: 'muted small' }, 'dubluri')),
        h(
          'div',
          { class: 'actions' },
          h('button', { class: 'btn btn-accent btn-lg', disabled: !poatePlic, onclick: deschidePlic, title: poatePlic ? '' : `Un plic costă ${d.rules.packPrice} bănuți` }, `🎁 Deschide un plic · ${d.rules.packPrice} 💰`),
          h('button', { class: 'btn', disabled: !poateSchimb, onclick: schimba, title: `${d.rules.swapCost} dubluri = un abțibild care lipsește` }, `🔁 Schimbă ${d.rules.swapCost} dubluri`),
        ),
      ),
      h(
        'div',
        { class: 'album-file' },
        d.pages.map((x) =>
          h(
            'button',
            { class: `fila ${x.id === pagina ? 'activ' : ''} ${x.owned === x.total ? 'completa' : ''}`, style: { '--pag': x.color }, onclick: () => ((pagina = x.id), deseneaza()) },
            h('span', { class: 'fila-icon' }, x.icon),
            h('span', {}, x.title),
            h('span', { class: 'fila-nr' }, x.owned === x.total ? '✅' : `${x.owned}/${x.total}`),
          ),
        ),
      ),
      card(
        `${p.icon} ${p.title}`,
        h(
          'div',
          { class: 'album-pagina', style: { '--pag': p.color } },
          p.stickers.map((st) => sticker(st, p.color, { onclick: () => arataSpatele(st, p.color) })),
        ),
        h('span', { class: 'muted small' }, p.owned === p.total ? `Pagină completă! 🎉` : `Pagina completă aduce +${d.rules.pageXp} XP`),
      ),
      card(
        'Cum funcționează',
        h(
          'ul',
          {},
          h('li', {}, `Un plic costă ${d.rules.packPrice} bănuți și are ${d.rules.packSize} abțibilduri.`),
          h('li', {}, 'Unele abțibilduri sunt rare ★ sau legendare 👑 și apar mai greu.'),
          h('li', {}, `Abțibildurile care se repetă sunt dubluri. ${d.rules.swapCost} dubluri se pot schimba pe un abțibild care lipsește.`),
          h('li', {}, `Fiecare pagină completă aduce +${d.rules.pageXp} XP.`),
          h('li', {}, 'Apasă pe un abțibild lipit ca să citești ce scrie pe spatele lui.'),
        ),
      ),
    );
  }
  deseneaza();
  return root;
}
