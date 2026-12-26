// Steluțele clasei, pe tablă: un clic pe copil = o steluță pentru motivul ales (ajutor, curaj, atenție…).
// Fără clasament și fără puncte luate înapoi: fiecare copil își vede steluțele, iar clasa strânge împreună spre o țintă.
import { api } from '../api.js';
import { h, card, pageHead, toast, formModal, timeAgo } from '../ui.js';
import { avatar } from '../avatar.js';
import { sunet, confetti } from '../sunete.js';

// iconița noastră pentru „Ordine și curățenie” (mătura lipsește pe multe table și tablete)
const icon = (e) => (e === '🧹' ? h('img', { class: 'emoji-rezerva', src: '/img/emoji/1f9f9.svg', alt: '🧹', draggable: false }) : e);

export async function stelePagina({ params }) {
  const [d, s0] = await Promise.all([api.get(`/classes/${params.id}`), api.get(`/classes/${params.id}/stele`)]);
  const c = d.class;
  const elevi = [...d.students].sort((a, b) => a.first_name.localeCompare(b.first_name, 'ro'));
  // prenumele care se repetă în clasă primesc inițiala numelui („Eva P.”, „Eva M.”), ca să se poată deosebi
  const repetate = new Set(elevi.map((e) => e.first_name).filter((n, i, t) => t.indexOf(n) !== i));
  const numeAfisat = (id, prenume) => {
    const e = elevi.find((x) => x.id === id);
    const p = e?.first_name ?? prenume;
    return e && repetate.has(p) && e.last_name ? `${p} ${e.last_name[0]}.` : p;
  };
  let st = s0;
  let motiv = localStorage.getItem('stele:motiv') || 'efort';
  let multi = false;
  const alesi = new Set();

  const motivEl = h('div', { class: 'stele-motive' });
  const progresEl = h('div', { class: 'stele-progres' });
  const grila = h('div', { class: 'stele-grila' });
  const recenteEl = h('div', { class: 'stele-recente' });
  const bara = h('div', { class: 'stele-anulare', hidden: true });
  const btnMulti = h('button', { class: 'btn', onclick: () => ((multi = !multi), alesi.clear(), deseneaza()) });
  const btnDa = h('button', { class: 'btn btn-primary', onclick: () => da([...alesi]) });
  const M = (id) => st.motive.find((m) => m.id === id) || st.motive[0];

  function deseneazaMotive() {
    motivEl.replaceChildren(...st.motive.map((m) => h('button', {
      class: `stele-motiv ${m.id === motiv ? 'ales' : ''}`,
      onclick: () => {
        motiv = m.id;
        localStorage.setItem('stele:motiv', motiv);
        sunet('clic');
        deseneazaMotive();
      },
    }, h('span', {}, icon(m.icon)), m.nume)));
  }

  function deseneazaProgres() {
    const k = st.clasa;
    const p = Math.min(100, (100 * k.saptamana) / k.tinta);
    progresEl.replaceChildren(
      h('div', { class: 'stele-progres-text' },
        h('b', {}, k.atinsa ? `🎉 Ați strâns ${k.saptamana} steluțe! Ținta e atinsă.` : `Clasa a strâns ${k.saptamana} din ${k.tinta} steluțe săptămâna aceasta`),
        k.premiu ? h('span', { class: 'stele-premiu' }, `🎁 ${k.premiu}`) : null,
        h('button', { class: 'btn btn-sm', onclick: tinta, title: 'Schimbă ținta și premiul' }, '✏️ Ținta')),
      h('div', { class: 'stele-bara' }, h('div', { class: 'stele-bara-plin', style: { width: `${Math.max(2, p)}%` } }), h('span', { class: 'stele-bara-stea', style: { left: `${p}%` } }, '⭐')),
    );
  }

  function deseneazaGrila() {
    btnMulti.textContent = multi ? '✖ Renunță la alegere' : '☑ Alege mai mulți copii';
    btnDa.hidden = !multi;
    btnDa.disabled = !alesi.size;
    btnDa.textContent = `⭐ Dă steluța (${alesi.size})`;
    grila.replaceChildren(...elevi.map((e) => {
      const x = st.elevi[e.id] || { azi: 0, saptamana: 0, total: 0 };
      return h('button', {
        class: `stele-copil ${alesi.has(e.id) ? 'ales' : ''}`,
        'data-id': e.id,
        onclick: () => {
          if (!multi) return da([e.id]);
          alesi.has(e.id) ? alesi.delete(e.id) : alesi.add(e.id);
          sunet('clic');
          deseneazaGrila();
        },
      },
      avatar(e, 64),
      h('span', { class: 'stele-nume' }, numeAfisat(e.id, e.first_name)),
      h('span', { class: 'stele-numar' }, '⭐ ', h('b', {}, x.saptamana)),
      x.azi ? h('span', { class: 'stele-azi' }, `+${x.azi} azi`) : null);
    }));
  }

  function deseneazaRecente() {
    recenteEl.replaceChildren(
      h('h3', {}, 'Ultimele steluțe'),
      st.recente.length
        ? h('div', {}, st.recente.map((r) => h('div', { class: 'stele-recent' },
            h('span', {}, icon(M(r.motiv).icon)), h('b', {}, numeAfisat(r.student_id, r.first_name)), h('span', { class: 'muted' }, M(r.motiv).nume), h('span', { class: 'muted small' }, timeAgo(r.created_at)),
            h('button', { class: 'btn btn-sm', title: 'Anulează steluța', onclick: () => anuleaza([r.id]) }, '↩'))))
        : h('div', { class: 'muted' }, 'Încă nicio steluță. Alegeți motivul de sus, apoi apăsați pe un copil.'),
    );
  }

  function deseneaza() {
    deseneazaMotive();
    deseneazaProgres();
    deseneazaGrila();
    deseneazaRecente();
  }

  function zboara(id) {
    const card = grila.querySelector(`[data-id="${id}"]`);
    if (!card) return;
    const stea = h('span', { class: 'stele-zbor' }, '⭐');
    card.append(stea);
    card.classList.add('primeste');
    setTimeout(() => (stea.remove(), card.classList.remove('primeste')), 900);
  }

  let ascunde;
  function arataAnulare(ids, text) {
    clearTimeout(ascunde);
    bara.hidden = false;
    bara.replaceChildren(h('span', {}, text), h('button', { class: 'btn btn-sm', onclick: () => anuleaza(ids) }, '↩ Anulează'));
    ascunde = setTimeout(() => (bara.hidden = true), 7000);
  }

  let ultimaSteluta = 0;
  async function da(ids) {
    if (!ids.length) return;
    // dublu-clic (sau o atingere prea lungă pe tablă): o singură steluță
    if (Date.now() - ultimaSteluta < 600) return;
    ultimaSteluta = Date.now();
    try {
      const r = await api.post(`/classes/${c.id}/stele`, { elevi: ids, motiv });
      st = r;
      sunet('stea');
      multi = false;
      alesi.clear();
      deseneaza();
      ids.forEach(zboara);
      const nume = ids.length === 1 ? numeAfisat(ids[0]) : `${ids.length} copii`;
      arataAnulare(r.date, `⭐ ${nume}: ${M(motiv).nume}`);
      if (r.tinta_atinsa_acum) setTimeout(() => (sunet('fanfara'), confetti(120), toast(`🎉 Bravo, clasa! Ați atins ținta de ${r.clasa.tinta} steluțe!${r.clasa.premiu ? ` Premiul: ${r.clasa.premiu}` : ''}`)), 500);
    } catch (ex) {
      toast(ex.message, 'error');
    }
  }

  async function anuleaza(ids) {
    try {
      st = await api.post(`/classes/${c.id}/stele/anuleaza`, { ids });
      bara.hidden = true;
      deseneaza();
      toast('Steluța a fost anulată.');
    } catch (ex) {
      toast(ex.message, 'error');
    }
  }

  function tinta() {
    formModal({
      title: '🎯 Ținta clasei pe săptămână',
      intro: 'Când clasa strânge împreună atâtea steluțe într-o săptămână, primește premiul. Ținta pornește de la zero în fiecare luni.',
      fields: [
        { name: 'tinta', label: 'Câte steluțe', type: 'number', value: st.clasa.tinta, required: true, min: 5, max: 1000 },
        { name: 'premiu', label: 'Premiul (opțional)', maxLength: 80, value: st.clasa.premiu, placeholder: 'ex. 10 minute de joacă în plus, o poveste aleasă de ei' },
      ],
      onSubmit: async (v, m) => {
        st = await api.put(`/classes/${c.id}/stele/tinta`, { tinta: Number(v.tinta), premiu: v.premiu });
        m.close();
        deseneaza();
      },
    });
  }

  deseneaza();
  const pagina = h('div', { class: 'stele-pagina' },
    pageHead('⭐ Steluțele clasei', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Steluțe' }],
      sub: 'Alegeți motivul, apoi apăsați pe copil. Steluțele se adună pentru toată clasa, spre ținta săptămânii.',
      actions: [h('button', { class: 'btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : pagina.requestFullscreen?.().catch(() => {})) }, '⛶ Ecran întreg')],
    }),
    motivEl,
    progresEl,
    h('div', { class: 'stele-actiuni' }, btnMulti, btnDa, h('button', { class: 'btn btn-accent', disabled: !elevi.length, onclick: () => da(elevi.map((e) => e.id)) }, '🌟 Steluță pentru toată clasa')),
    elevi.length ? grila : h('div', { class: 'empty' }, 'Clasa nu are încă elevi.'),
    recenteEl,
    bara);
  return pagina;
}

/** Steluțele copilului, pe profilul lui. */
export function steleElevCard(stele) {
  if (!stele) return null;
  return card(`⭐ Steluțe (${stele.total})`,
    stele.total
      ? h('div', { class: 'stele-elev' },
          h('p', {}, 'Săptămâna aceasta: ', h('b', {}, stele.saptamana)),
          h('div', { class: 'stele-elev-motive' }, stele.pe_motive.map((m) => h('span', { class: 'stele-pastila' }, icon(m.icon), ` ${m.nume}`, h('b', {}, ` × ${m.n}`)))))
      : h('div', { class: 'empty' }, 'Încă nicio steluță. Se dau din meniul clasei: „⭐ Steluțele clasei”.'));
}
