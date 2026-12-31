// 🤔 Ghicitori acasă (6–10 ani): o intrare a ei la jocurile copilului. Nivelul vine din clasa copilului, dar se poate
// alege oricare dintre cele 8 (3 ani → clasa a IV-a). Două feluri de răspuns: „🔘 Alege” (implicit la pregătitoare
// și în clasa I; la nivelurile de 3–5 ani, alegerea e între desene) și „⌨️ Scrie”, cu tastatura mare cu Ă Â Î Ș Ț
// (implicit de la clasa a II-a). „💡 Indiciu” oricând (a doua oară, și prima literă); la a doua greșeală, răspunsul se
// arată. Răspunsul îl verifică serverul (server/ghicitori.js), care dă și bănuții (unul pe ghicitoare dezlegată prima
// dată, cu plafon pe zi) și abțibildurile din album. Fără ceas care grăbește și fără clasament.
// Primește din familie.js: pagina, card, h, api, acasa, cronometruJoc, gataPeAzi, confetti, spune, kooli.
import { NIVELURI, ORDINE, incarca, variante, ordine } from './reguli.mjs';
import { SPUNE, LAUDE, textRaspuns } from './texte.mjs';
import { desene, poza, potriveste, stil, tastatura } from './ui.mjs';

const salvat = (c, k, implicit) => {
  try {
    return localStorage.getItem(`gh-${k}-${c.id}`) || implicit;
  } catch {
    return implicit;
  }
};
const salveaza = (c, k, v) => {
  try {
    localStorage.setItem(`gh-${k}-${c.id}`, v);
  } catch { /* nimic */ }
};
const modImplicit = (n) => (NIVELURI[n].poze ? 'poze' : NIVELURI[n].mod);

export async function ghicitoriEcran(c, ctx) {
  const { pagina, card, h, api, acasa } = ctx;
  stil();
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    [d] = await Promise.all([api(`/copii/${c.id}/ghicitori`), desene()]);
  } catch (e) {
    return pagina(card(h('div', { class: 'f-eroare' }, e.message || 'Ghicitorile nu s-au putut deschide.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Acasă'))));
  }
  if (d.ramas === 0) return ctx.gataPeAzi(c);
  const ceas = ctx.cronometruJoc ? ctx.cronometruJoc(c, d.ramas, () => ctx.gataPeAzi(c)) : null;
  const iesi = () => (ceas?.opreste?.(), acasa(c));
  const zi = (t) => ctx.spune?.(t)?.catch?.(() => {});
  let nivel = NIVELURI[salvat(c, 'nivel', '')] ? salvat(c, 'nivel', '') : d.nivel;
  let mod = salvat(c, `mod-${nivel}`, modImplicit(nivel));
  const rezolvate = new Set(d.rezolvate);
  const aratate = new Set(d.aratate);
  let curenta = null;
  let laudaRand = 0;

  const bani = h('span', { class: 'lume-btn' }, `💰 ${d.coins}`);
  const bara = () => h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', 'aria-label': 'Înapoi', onclick: iesi }, '←'),
    h('div', { class: 'nume' }, '🤔 Ghicitori', h('small', {}, NIVELURI[nivel].nume)), h('div', { class: 'dreapta' }, bani, ceas?.pill || null));

  // ghicitoarea următoare: întâi cele nedezlegate și nearătate, apoi cele arătate, apoi (nivel terminat) oricare
  async function urmatoarea() {
    const toate = ordine(await incarca(nivel), `${c.id}`);
    const noi = toate.filter((g) => !rezolvate.has(g.id) && !aratate.has(g.id) && g.id !== curenta?.id);
    const deReluat = toate.filter((g) => !rezolvate.has(g.id) && aratate.has(g.id) && g.id !== curenta?.id);
    const g = noi[0] || deReluat[0];
    if (!g) return nivelGata(toate);
    return ghicitoare(g, toate);
  }

  function nivele() {
    return h('div', { class: 'gh-nivele', role: 'group', 'aria-label': 'Nivelul' }, ...ORDINE.map((n) => h('button', {
      type: 'button', class: n === nivel ? 'activ' : null, 'aria-pressed': String(n === nivel),
      onclick: () => {
        nivel = n;
        salveaza(c, 'nivel', n);
        mod = salvat(c, `mod-${n}`, modImplicit(n));
        curenta = null;
        urmatoarea();
      },
    }, NIVELURI[n].scurt, h('small', {}, `${d.niveluri[n].rezolvate}/${d.niveluri[n].total}`))));
  }
  function moduri() {
    if (NIVELURI[nivel].poze) return null;
    return h('div', { class: 'gh-nivele', role: 'group', 'aria-label': 'Cum răspunzi' }, ...[['alege', '🔘 Alege'], ['scrie', '⌨️ Scrie']].map(([m, t]) => h('button', {
      type: 'button', class: m === mod ? 'activ' : null, 'aria-pressed': String(m === mod),
      onclick: () => ((mod = m), salveaza(c, `mod-${nivel}`, m), curenta && ghicitoare(curenta.g, curenta.toate)),
    }, t)));
  }
  const progres = () => {
    const x = d.niveluri[nivel];
    return h('div', {}, h('div', { class: 'gh-progres', 'aria-hidden': 'true' }, h('span', { style: { width: `${Math.round((100 * x.rezolvate) / x.total)}%` } })),
      h('p', { class: 'gh-mic' }, `${x.rezolvate} din ${x.total} ghicitori dezlegate la acest nivel · bănuți azi: ${Math.min(d.bani_azi, d.plafon)} din ${d.plafon}`));
  };
  const sus = h('section', { class: 'f-card' });
  const deseneazaSus = () => sus.replaceChildren(nivele(), moduri() || '', progres());
  const actualizeaza = (st) => {
    if (!st) return;
    d = { ...d, ...st };
    bani.textContent = `💰 ${st.coins}`;
    for (const id of st.rezolvate) rezolvate.add(id);
    for (const id of st.aratate) aratate.add(id);
    deseneazaSus();
  };

  function ghicitoare(g, toate) {
    curenta = { g, toate, id: g.id };
    let greseli = 0;
    let indicii = 0;
    let gata = false;
    let scris = '';
    const bula = h('div', { class: 'gh-bula', 'aria-live': 'polite' }, h('p', { class: 'gh-ghicitoare' }, g.text));
    const mesaj = h('div', { 'aria-live': 'polite' });
    const zona = h('div', { class: 'gh' });
    const btnIndiciu = h('button', { class: 'f-btn alb', onclick: cereIndiciu }, '💡 Indiciu');
    const btnArata = h('button', { class: 'f-btn alb', hidden: true, onclick: () => arata() }, '👀 Arată răspunsul');
    const btnAlta = h('button', { class: 'f-btn alb', onclick: () => urmatoarea() }, '⏭️ Altă ghicitoare');
    const actiuni = h('div', { class: 'f-rand-btn' }, btnIndiciu, btnArata, btnAlta);

    async function cereIndiciu() {
      indicii++;
      try {
        const x = await api(`/copii/${c.id}/ghicitori/indiciu`, { id: g.id });
        mesaj.replaceChildren(h('div', {}, h('p', { class: 'f-mic f-centru' }, `💡 ${x.indiciu}`), indicii > 1 && x.primaLitera ? h('p', { class: 'f-mic f-centru' }, `Prima literă: ${x.primaLitera}`) : null));
        zi(SPUNE.indiciu);
        if (indicii > 1) btnIndiciu.disabled = true;
      } catch (e) {
        mesaj.replaceChildren(h('p', { class: 'f-eroare' }, e.message));
      }
    }
    function laGata(x, bine) {
      gata = true;
      actiuni.replaceChildren(h('button', { class: 'f-btn', onclick: () => urmatoarea() }, '➡️ Următoarea ghicitoare'));
      const lauda = LAUDE[laudaRand++ % LAUDE.length];
      zona.querySelectorAll('button.gh-var, .m-varianta, .gh-taste button').forEach((b) => (b.disabled = true));
      mesaj.replaceChildren(h('div', { class: 'gh-gata' },
        poza(x.desen || g.desen, { eticheta: g.raspuns }),
        h('b', {}, bine ? `✅ ${g.raspuns}` : `${g.raspuns}`),
        h('p', { class: 'f-mic' }, bine ? lauda : `${SPUNE.arat} ${SPUNE.altaData}`),
        x.bani ? h('p', { class: 'f-ok' }, `+${x.bani} 💰 ${SPUNE.banut}`) : null,
        bine && x.plafon ? h('p', { class: 'f-mic' }, SPUNE.plafon) : null));
      potriveste(mesaj);
      if (bine) ctx.confetti?.();
      zi(bine ? lauda : textRaspuns(g));
    }
    async function trimite(text, buton) {
      if (gata || !String(text || '').trim()) return;
      try {
        const x = await api(`/copii/${c.id}/ghicitori/raspuns`, { id: g.id, raspuns: text });
        actualizeaza(x.stare);
        if (x.corect) {
          buton?.classList.add('bine');
          return laGata(x, true);
        }
        greseli++;
        buton?.classList.add('nu');
        if (buton) buton.disabled = true;
        if (x.arata) {
          zona.querySelectorAll('.gh-var, .m-varianta').forEach((b) => b.dataset.bun === '1' && b.classList.add('arata'));
          return laGata(x, false);
        }
        btnArata.hidden = false;
        mesaj.replaceChildren(h('p', { class: 'f-mic f-centru' }, `${SPUNE.aproape}${indicii ? '' : ' Poți cere și un indiciu.'}`));
        zi(SPUNE.maiIncearca);
        if (mod === 'scrie') casuta.classList.add('rau');
      } catch (e) {
        mesaj.replaceChildren(h('p', { class: 'f-eroare' }, e.message));
      }
    }
    async function arata() {
      try {
        const x = await api(`/copii/${c.id}/ghicitori/arata`, { id: g.id });
        actualizeaza(x.stare);
        laGata(x, false);
      } catch (e) {
        mesaj.replaceChildren(h('p', { class: 'f-eroare' }, e.message));
      }
    }

    let raspunsuri;
    const casuta = h('div', { class: 'gh-raspuns-scris gol', 'aria-live': 'polite' }, 'Scrie aici răspunsul');
    const deseneaza = () => {
      casuta.classList.toggle('gol', !scris);
      casuta.classList.remove('rau');
      casuta.textContent = scris || 'Scrie aici răspunsul';
    };
    if (NIVELURI[nivel].poze) {
      // 3–5 ani: alege desenul (ca la cei mici)
      const v = [g.desen, ...g.optiuni.slice(1)].sort(() => Math.random() - 0.5);
      raspunsuri = h('div', { class: 'gh-mici' }, h('div', { class: `m-variante n${v.length}` }, ...v.map((e) => {
        const b = h('button', { class: 'm-varianta', type: 'button', 'data-bun': e === g.desen ? '1' : '0', 'aria-label': e === g.desen ? g.raspuns : 'alt desen' }, poza(e));
        b.onclick = () => trimite(e === g.desen ? g.raspuns : '—', b);
        return b;
      })));
    } else if (mod === 'alege') {
      raspunsuri = h('div', { class: 'gh-variante' }, ...variante(g, toate).map((x) => {
        const b = h('button', { class: 'gh-var', type: 'button', 'data-bun': x.bun ? '1' : '0' }, nivel === 'cp' && x.desen ? poza(x.desen) : null, x.text);
        b.onclick = () => trimite(x.text, b);
        return b;
      }));
    } else {
      raspunsuri = h('div', { class: 'gh' }, casuta,
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => trimite(scris) }, '✓ Verifică')),
        tastatura({ pune: (l) => { if (!gata && scris.length < 40) { scris += l; deseneaza(); } }, sterge: () => { if (!gata) { scris = scris.slice(0, -1); deseneaza(); } }, trimite: () => trimite(scris) }));
    }

    zona.replaceChildren(
      h('div', { style: { display: 'flex', gap: '10px', alignItems: 'flex-start' } }, ctx.kooli ? ctx.kooli(64) : null,
        h('div', { style: { flex: '1' } }, bula)),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb mic', 'aria-label': 'Ascultă', title: 'Ascultă', onclick: () => zi(g.text) }, '🔊 Ascultă')),
      raspunsuri, mesaj, actiuni);
    deseneazaSus();
    pagina(bara(), sus, card(zona));
    potriveste(zona);
    zi(g.text);
  }

  function nivelGata(toate) {
    curenta = null;
    const z = h('div', { class: 'gh-gata' },
      h('div', { class: 'gh-abt mare' }, ...toate.slice(0, 12).map((g) => poza(g.desen))),
      h('b', {}, '🏆 Nivel terminat!'),
      h('p', { class: 'f-mic' }, SPUNE.nivelGata),
      h('p', { class: 'f-mic' }, 'Alege alt nivel de mai sus sau reia ghicitorile de aici, de plăcere.'),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => ghicitoare(toate[Math.floor(Math.random() * toate.length)], toate) }, '🔁 O ghicitoare la întâmplare')));
    deseneazaSus();
    pagina(bara(), sus, card(z));
    potriveste(z);
    zi(SPUNE.nivelGata);
  }

  await urmatoarea();
}
