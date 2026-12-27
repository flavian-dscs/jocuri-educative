// Harta progresului: drumul lecțiilor, ca o aventură. Aceeași hartă pentru copil, părinți și învățător.
//   hartaEl(h, date, { mod: 'elev' | 'parinte' | 'clasa' })
// date vine de la /api/.../harta (vezi server/harta.js).
import { avatar } from './avatar.js';
import { numeMaterie } from './materii-nume.js';
import { imgMascotaMaterie } from './mascote.js';

const ICON = {
  matematica: '🔢', romana: '📖', stiinte: '🔬', engleza: '🇬🇧', istorie: '🏰', geografie: '🌍', civica: '🤝', dezvoltare: '🌱', muzica: '🎵', arte: '🎨',
  logica: '🎲', rutiera: '🚦', siguranta: '⛑️', financiara: '💰', ecologie: '♻️', online: '💻', cultura: '💡', stiai: '💡', sah: '♟', traditii: '🏺', sport: '⚽', franceza: '🇫🇷', germana: '🇩🇪', spaniola: '🇪🇸', italiana: '🇮🇹', explorare: '🧭',
};
const CULOARE = { matematica: '#2563eb', romana: '#db2777', stiinte: '#059669', engleza: '#7c3aed', istorie: '#b45309', geografie: '#0891b2', stiai: '#d97706' };
const ZIGZAG = [0, 1, 2, 1, 0, -1, -2, -1];

export const iconMaterie = (s) => ICON[s] || '📘';

const CSS = `
.harta { --c: #2563eb; min-width: 0; overflow-x: clip; } /* balonul „Ești aici!” nu iese din ecranele foarte înguste */
.harta-materii { contain: inline-size; display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 10px; scrollbar-width: thin; }
.harta-materii button { flex: none; border: 2px solid #e5e7eb; background: #fff; border-radius: 14px; padding: 6px 12px; font: inherit; font-weight: 800; cursor: pointer; display: flex; gap: 6px; align-items: center; color: #334155; }
.harta-materii button small { color: #64748b; font-weight: 700; }
.harta-materii button.ales { border-color: var(--c); background: color-mix(in srgb, var(--c) 10%, #fff); color: var(--c); }
.harta-rezumat { font-weight: 800; margin: 4px 0 12px; color: #334155; }
.harta-rezumat .harta-bara { height: 10px; border-radius: 99px; background: #eef0f4; overflow: hidden; margin-top: 6px; }
.harta-rezumat .harta-bara span { display: block; height: 100%; background: linear-gradient(90deg, #facc15, #22c55e); border-radius: 99px; }
.harta-drum { display: grid; gap: 4px; padding-bottom: 8px; }
.harta-unitate { margin: 14px 0 8px; background: var(--c); color: #fff; border-radius: 16px; padding: 10px 14px; display: flex; justify-content: space-between; gap: 10px; align-items: center; box-shadow: 0 4px 0 color-mix(in srgb, var(--c) 70%, #000); }
.harta-unitate small { display: block; opacity: .85; font-weight: 700; font-size: .78rem; text-transform: uppercase; letter-spacing: .04em; }
.harta-unitate b { font-size: 1.05rem; }
.harta-unitate .steag { font-size: 1.6rem; flex: none; }
.harta-unitate .steag .mascota { display: block; width: 52px; height: 52px; margin: -10px -4px; filter: drop-shadow(0 2px 2px rgb(0 0 0 / 25%)); }
.harta-materii button .mascota { width: 30px; height: 30px; margin: -4px 0; }
.harta-unitate.gata { background: #16a34a; box-shadow: 0 4px 0 #166534; }
.harta-rand.deschis { z-index: 10; }
.harta-rand { display: flex; justify-content: center; position: relative; min-height: 96px; align-items: flex-start; }
.harta-film { position: absolute; top: -8px; right: -12px; font-size: 1rem; background: #fff; border-radius: 50%; width: 26px; height: 26px; display: grid; place-items: center; box-shadow: 0 2px 4px #0003; pointer-events: none; }
.harta-loc { position: relative; transform: translateX(calc(var(--x) * 46px)); display: flex; flex-direction: column; align-items: center; }
.harta-nod { width: 68px; height: 62px; border-radius: 50%; border: 0; cursor: pointer; font-size: 1.6rem; display: grid; place-items: center; background: #e5e7eb; box-shadow: 0 6px 0 #c4c8d0; color: #94a3b8; transition: transform .1s; }
.harta-nod:active { transform: translateY(4px); box-shadow: 0 2px 0 #c4c8d0; }
.harta-nod.s1, .harta-nod.s2 { background: #fde68a; box-shadow: 0 6px 0 #f59e0b; color: #92400e; }
.harta-nod.s3 { background: #facc15; box-shadow: 0 6px 0 #ca8a04; color: #fff; text-shadow: 0 1px 2px #a16207; }
.harta-nod.aici.s0 { background: var(--c); box-shadow: 0 6px 0 color-mix(in srgb, var(--c) 70%, #000); color: #fff; }
.harta-nod.aici { outline: 5px solid color-mix(in srgb, var(--c) 35%, transparent); outline-offset: 4px; animation: harta-puls 1.6s ease-in-out infinite; }
@keyframes harta-puls { 50% { outline-color: color-mix(in srgb, var(--c) 10%, transparent); } }
.harta-stele { font-size: .85rem; letter-spacing: 1px; margin-top: 8px; color: #d1d5db; line-height: 1; }
.harta-stele b { color: #f59e0b; font-weight: 400; }
.harta-eu { position: absolute; top: -6px; display: flex; align-items: center; gap: 4px; white-space: nowrap; pointer-events: none; }
.harta-eu.dreapta { left: 82px; } .harta-eu.stanga { right: 82px; flex-direction: row-reverse; }
.harta-eu .nor { background: #fff; border: 2px solid var(--c); color: var(--c); font-weight: 900; font-size: .8rem; border-radius: 10px; padding: 2px 8px; }
.harta-copii { position: absolute; top: 4px; display: flex; align-items: center; }
.harta-copii.dreapta { left: 80px; } .harta-copii.stanga { right: 80px; flex-direction: row-reverse; }
.harta-copii > span { margin-left: -10px; border-radius: 50%; background: #fff; border: 2px solid #fff; box-shadow: 0 1px 3px #0003; display: grid; }
.harta-copii .plus { width: 30px; height: 30px; place-items: center; font-weight: 900; font-size: .75rem; color: #334155; }
.harta-stiu { position: absolute; top: 74px; font-size: .7rem; font-weight: 800; color: #64748b; white-space: nowrap; }
.harta-info { position: absolute; z-index: 5; top: 104px; width: min(290px, 82vw); background: #fff; border: 2px solid var(--c); border-radius: 14px; padding: 10px 12px; box-shadow: 0 8px 24px #0002; text-align: left; font-size: .92rem; }
.harta-info b { display: block; margin-bottom: 2px; }
.harta-info .muted { color: #64748b; }
.harta-info .nume { margin-top: 6px; display: flex; flex-wrap: wrap; gap: 4px; }
.harta-info .nume span { background: #f1f5f9; border-radius: 99px; padding: 1px 8px; font-size: .82rem; font-weight: 700; }
.harta-nod.blocata { background: #eef0f4; box-shadow: 0 6px 0 #d5d9e0; font-size: 1.35rem; }
.harta-info .harta-btn { margin-top: 8px; display: block; width: 100%; border: 0; border-radius: 12px; padding: 10px; font: inherit; font-weight: 900; font-size: 1rem; cursor: pointer; background: var(--c); color: #fff; box-shadow: 0 4px 0 color-mix(in srgb, var(--c) 70%, #000); }
.harta-info .harta-btn.gri { background: #f1f5f9; color: #334155; box-shadow: 0 3px 0 #cbd5e1; }
.harta-info .premium { margin-top: 6px; font-weight: 800; color: #a16207; }
.harta-sari { flex: none; min-height: 44px; border: 2px solid #fff; background: transparent; color: #fff; border-radius: 12px; padding: 4px 12px; font: inherit; font-weight: 900; cursor: pointer; }
.harta-test { display: flex; justify-content: center; margin: 6px 0 4px; }
.harta-test button { display: flex; align-items: center; gap: 10px; border: 3px dashed #cbd5e1; background: #f8fafc; color: #64748b; border-radius: 18px; padding: 8px 16px; font: inherit; font-weight: 800; cursor: pointer; }
.harta-test button .ic { font-size: 1.8rem; filter: grayscale(1); opacity: .6; }
.harta-test button small { display: block; font-weight: 700; font-size: .78rem; }
.harta-test button > span:last-child { display: grid; text-align: left; }
.harta-test.deschis button { border: 3px solid var(--c); background: #fff; color: #1e293b; box-shadow: 0 4px 0 color-mix(in srgb, var(--c) 60%, #000); animation: harta-test-salt 1.6s ease-in-out infinite; }
.harta-test.deschis button .ic, .harta-test.facut button .ic { filter: none; opacity: 1; }
.harta-test.facut button { border: 3px solid #f5a524; background: #fffbeb; color: #78350f; box-shadow: 0 4px 0 #d97706; animation: none; }
@keyframes harta-test-salt { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@media (prefers-reduced-motion: reduce) { .harta-test.deschis button { animation: none; } }
.harta-final { text-align: center; margin-top: 10px; font-size: 3rem; filter: grayscale(1); opacity: .5; }
.harta-final.gata { filter: none; opacity: 1; }
.harta-final div { font-size: .9rem; font-weight: 800; color: #64748b; }
.harta-neincepute { margin-top: 12px; font-size: .88rem; color: #64748b; }
`;
function puneCss() {
  if (document.getElementById('harta-css')) return;
  const s = document.createElement('style');
  s.id = 'harta-css';
  s.textContent = CSS;
  document.head.append(s);
}

const steleText = (h, n) => h('div', { class: 'harta-stele', 'aria-label': `${n} din 3 stele` }, [0, 1, 2].map((i) => (i < n ? h('b', {}, '★') : '★')));

const STARE = ['Neîncepută', 'Începută: mai trebuie exersat', 'Aproape învățată', 'Învățată! ⭐'];

/** Harta. opt.mod: 'elev' (copilul își vede drumul), 'parinte', 'clasa' (învățătorul). */
export function hartaEl(h, date, opt = {}) {
  puneCss();
  const mod = opt.mod || 'elev';
  const clasa = mod === 'clasa';
  const elevi = new Map((date.elevi || []).map((e) => [e.id, e]));
  const materii = date.materii.filter((m) => m.total);
  let ales = materii.find((m) => m.subject === (opt.materie || date.deschide))?.subject || materii[0]?.subject;
  const rad = h('div', { class: 'harta' });
  const sus = h('div', { class: 'harta-materii', role: 'tablist' });
  const corp = h('div', {});
  rad.append(sus, corp);

  function deseneaza() {
    const m = materii.find((x) => x.subject === ales);
    rad.style.setProperty('--c', CULOARE[m.subject] || '#2563eb');
    sus.replaceChildren(
      ...materii.map((x) =>
        h('button', { type: 'button', role: 'tab', class: x.subject === ales ? 'ales' : '', 'aria-selected': String(x.subject === ales), onclick: () => ((ales = x.subject), deseneaza()) },
          imgMascotaMaterie(x.subject, 30), x.nume || numeMaterie(x.subject),
          clasa ? null : h('small', {}, `${x.stiute}/${x.total}`)),
      ),
    );
    corp.replaceChildren(...drum(m));
    // după ce harta e pusă în pagină: fila aleasă în vedere (doar bara de file se derulează)
    setTimeout(() => { const a = sus.querySelector('.ales'); if (a) sus.scrollLeft = a.offsetLeft - (sus.clientWidth - a.offsetWidth) / 2; }, 0);
  }

  function rezumat(m) {
    if (clasa) {
      const lucreaza = date.elevi.length - m.neincepute.length;
      return h('div', { class: 'harta-rezumat' }, `${lucreaza} din ${date.elevi.length} copii au început ${m.nume}. Apăsați pe o lecție ca să vedeți cine e acolo.`);
    }
    if (opt.drum) {
      const parcurse = m.unitati.reduce((a, u) => a + u.lectii.filter((l) => l.parcursa).length, 0);
      const cine = mod === 'elev' ? 'Ai parcurs' : `${date.elev.first_name} a parcurs`;
      return h('div', { class: 'harta-rezumat' },
        parcurse === m.total ? `🏆 ${cine} toată materia!` : `${cine} ${parcurse} din ${m.total} lecții · ⭐ ${m.stiute} învățate`,
        h('div', { class: 'harta-bara' }, h('span', { style: { width: `${Math.max(2, Math.round((100 * parcurse) / m.total))}%` } })));
    }
    const p = Math.round((100 * m.stiute) / m.total);
    const cine = mod === 'elev' ? 'Ai învățat' : `${date.elev.first_name} a învățat`;
    return h('div', { class: 'harta-rezumat' },
      m.stiute === m.total ? `🏆 ${cine} toată materia!` : `${cine} ${m.stiute} din ${m.total} lecții · ${m.unitatiGata} din ${m.unitati.length} unități gata`,
      h('div', { class: 'harta-bara' }, h('span', { style: { width: `${Math.max(2, p)}%` } })));
  }

  /** Aplicația pentru familii: lecții blocate / deschise, butoane de început și de deblocare. */
  function infoDrum(l, m) {
    const nume = date.elev.first_name;
    if (l.blocata)
      return [
        h('div', { class: 'muted' }, mod === 'elev' ? '🔒 Se deschide după ce termini lecția de dinainte.' : '🔒 Se deschide după lecția de dinainte.'),
        opt.onDeblocheaza ? (date.premium ? h('button', { type: 'button', class: 'harta-btn', onclick: () => opt.onDeblocheaza(l, true) }, `🔓 Deblochează pentru ${nume}`) : h('div', { class: 'premium' }, '⭐ Cu Premium o poți debloca acum, în ce ordine vrei.')) : null,
      ];
    const stare = l.sarita ? 'Sărită cu testul ⏩' : l.parcursa ? (l.stele === 3 ? 'Învățată! ⭐' : 'Parcursă ✓. Mai exersează ca să strângi toate stelele.') : l.stele ? 'Începută' : 'Nouă';
    // lecția animată cu variante (de la clasa a II-a): copilul alege De bază sau Aprofundată (intern „complet”);
    // la clasa a IV-a, și Completă (intern „integral”: lecția întreagă)
    const variante = (gri) => [
      h('button', { type: 'button', class: `harta-btn ${gri ? 'gri' : ''}`, onclick: () => opt.onAnimata(l, m, 'baza') }, `🌱 De bază${l.animata.nivel >= 1 ? ' ✓' : ''}`),
      h('button', { type: 'button', class: `harta-btn ${gri ? 'gri' : ''}`, onclick: () => opt.onAnimata(l, m, 'complet') }, `🚀 Aprofundată${l.animata.nivel >= 2 ? ' ✓' : ''}`),
      l.animata.integral ? h('button', { type: 'button', class: `harta-btn ${gri ? 'gri' : ''}`, onclick: () => opt.onAnimata(l, m, 'integral') }, `📚 Completă${l.animata.nivel === 3 ? ' ✓' : ''}`) : null,
    ];
    return [
      h('div', { class: 'muted' }, stare, l.deParinte ? ' · deblocată de părinte' : ''),
      // lecția animată vine înaintea exercițiilor (până o vede o dată), apoi rămâne de revăzut
      // pregătitoarea: lecția e chiar cea animată (cu exercițiile ei), fără exerciții separate
      l.doarAnimata
        ? [opt.onAnimata ? h('button', { type: 'button', class: 'harta-btn', onclick: () => opt.onAnimata(l, m) }, l.parcursa ? '🔁 Revezi lecția' : '🎬 Începe lecția') : null]
        : l.animata && opt.onAnimata && !l.animata.vazuta && !l.parcursa
        ? [l.animata.complet ? [h('div', { class: 'muted' }, '🎬 Începe cu lecția animată. Cum vrei s-o faci?'), ...variante(false)] : h('button', { type: 'button', class: 'harta-btn', onclick: () => opt.onAnimata(l, m) }, `🎬 Începe cu lecția animată`),
           opt.onLectie ? h('button', { type: 'button', class: 'harta-btn gri', onclick: () => opt.onLectie(l, m) }, '✏️ Direct la exerciții') : null]
        : [opt.onLectie ? h('button', { type: 'button', class: 'harta-btn', onclick: () => opt.onLectie(l, m) }, l.parcursa ? '🔁 Repetă lecția' : '▶ Începe lecția') : null,
           l.animata && opt.onAnimata ? (l.animata.complet ? [h('div', { class: 'muted' }, '🎬 Revezi lecția animată:'), ...variante(true)] : h('button', { type: 'button', class: 'harta-btn gri', onclick: () => opt.onAnimata(l, m) }, '🎬 Revezi lecția animată')) : null],
      opt.onDeblocheaza && l.deParinte && !l.parcursa ? h('button', { type: 'button', class: 'harta-btn gri', onclick: () => opt.onDeblocheaza(l, false) }, '🔒 Blochează la loc') : null,
    ];
  }

  function drum(m) {
    let i = 0;
    let deschis = null;
    const toate = m.unitati.flatMap((u) => u.lectii);
    const gataTot = clasa ? false : toate.every((l) => l.stele === 3);
    const out = [rezumat(m)];
    const cale = h('div', { class: 'harta-drum' });
    m.unitati.forEach((u, ui) => {
      const gata = clasa ? false : u.gata;
      cale.append(
        h('div', { class: `harta-unitate ${gata ? 'gata' : ''}` },
          h('div', {}, h('small', {}, `Unitatea ${ui + 1}`), h('b', {}, u.titlu)),
          clasa ? (u.gata ? h('span', { class: 'steag', title: `${u.gata} copii au terminat unitatea` }, `🏁 ${u.gata}`) : null)
            : u.sari && opt.onSari ? h('button', { type: 'button', class: 'harta-sari', onclick: () => opt.onSari(m, ui, u) }, '⏩ Sari aici')
            : h('span', { class: 'steag' }, gata ? '🏁' : imgMascotaMaterie(m.subject, 52))),
      );
      for (const l of u.lectii) {
        const x = ZIGZAG[i++ % ZIGZAG.length];
        const parte = x > 0 ? 'stanga' : 'dreapta';
        const eAici = !clasa && m.aici === l.id;
        const s = clasa ? (l.stiu ? 3 : l.lucreaza ? 1 : 0) : l.stele;
        const nod = l.blocata
          ? h('button', { type: 'button', class: 'harta-nod blocata', 'aria-label': `${l.titlu} (blocată)` }, '🔒')
          : h('button', { type: 'button', class: `harta-nod s${l.parcursa ? Math.max(s, 2) : s} ${eAici ? 'aici' : ''}`, 'aria-label': l.titlu }, eAici ? '▶' : l.sarita ? '⏩' : s === 3 || l.parcursa ? '✓' : '★');
        const loc = h('div', { class: 'harta-loc' }, nod, clasa ? null : steleText(h, s), !clasa && l.animata && !l.blocata ? h('span', { class: 'harta-film', title: l.animata.nivel === 3 ? 'Lecția animată Completă: făcută' : l.animata.nivel === 2 ? 'Lecția animată Aprofundată: făcută' : 'Are lecție animată' }, l.animata.nivel === 3 ? '📚' : l.animata.nivel === 2 ? '🚀' : '🎬') : null);
        loc.style.setProperty('--x', x);
        if (eAici)
          loc.append(h('div', { class: `harta-eu ${parte}` }, avatar(date.elev, 46), h('span', { class: 'nor' }, mod === 'elev' ? 'Ești aici!' : `${date.elev.first_name} e aici`)));
        if (clasa) {
          if (l.aici.length) loc.append(h('div', { class: `harta-copii ${parte}` }, l.aici.slice(0, 3).map((id) => h('span', { title: elevi.get(id)?.first_name }, avatar(elevi.get(id), 30))), l.aici.length > 3 ? h('span', { class: 'plus' }, `+${l.aici.length - 3}`) : null));
          loc.append(h('div', { class: 'harta-stiu' }, `${l.stiu}/${date.elevi.length} știu`));
        }
        nod.onclick = () => {
          const era = deschis?.dataset.id;
          if (deschis) deschis.closest('.harta-rand')?.classList.remove('deschis'), deschis.remove();
          deschis = null;
          if (era === l.id) return;
          deschis = h('div', { class: 'harta-info', 'data-id': l.id },
            h('b', {}, l.titlu),
            clasa
              ? [h('div', { class: 'muted' }, `${l.stiu} din ${date.elevi.length} copii o știu · ${l.lucreaza} lucrează la ea`),
                 l.aici.length ? h('div', { class: 'nume' }, h('div', { class: 'muted', style: { width: '100%' } }, 'Sunt acum aici:'), l.aici.map((id) => h('span', {}, `${elevi.get(id)?.first_name} ${elevi.get(id)?.last_name?.[0] || ''}.`))) : null]
              : opt.drum
                ? infoDrum(l, m)
                : h('div', { class: 'muted' }, STARE[s], s > 0 && s < 3 && mod === 'elev' ? '. La Provocarea zilei revin întrebări de aici.' : ''),
          );
          loc.append(deschis);
          rand.classList.add('deschis');
        };
        const rand = h('div', { class: 'harta-rand' }, loc);
        cale.append(rand);
      }
      // 🎓 testul unității (aplicația pentru familii): după ultima lecție, cu calificativul cel mai bun
      if (!clasa && u.test && opt.onTest) {
        const t = u.test;
        const cal = t.calificativ;
        cale.append(h('div', { class: `harta-test ${cal ? 'facut' : t.deschis ? 'deschis' : ''}` },
          h('button', { type: 'button', onclick: () => opt.onTest(m, u, ui) },
            h('span', { class: 'ic' }, cal ? cal.icon : '🎓'),
            h('span', {}, cal ? `Testul unității: ${cal.nume}` : 'Testul unității',
              h('small', {}, cal ? `${t.corecte} din ${t.total} · 🖨️ diploma` : t.deschis ? (mod === 'elev' ? 'E gata! Câștigi o diplomă' : 'Se poate da acum') : 'După ultima lecție din unitate'))),
        ));
      }
    });
    cale.append(h('div', { class: `harta-final ${gataTot ? 'gata' : ''}` }, '🏆', h('div', {}, clasa ? `Finalul drumului la ${m.nume}` : gataTot ? 'Toată materia, gata!' : `La final: toată materia ${m.nume}`)));
    out.push(cale);
    if (clasa && m.neincepute.length)
      out.push(h('div', { class: 'harta-neincepute' }, `Încă n-au început ${m.nume}: `, m.neincepute.map((id) => elevi.get(id)?.first_name).join(', ')));
    return out;
  }

  if (!materii.length) rad.append(h('p', {}, 'Nu avem încă lecții pentru această clasă.'));
  else deseneaza();
  return rad;
}
