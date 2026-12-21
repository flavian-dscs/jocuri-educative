// 🏅 Ești arbitru! Regulile sporturilor, cu Iepu: întâi regulile pe cartonașe, apoi copilul arbitrează
// situații din meci și decide ce se întâmplă. Situațiile și răspunsurile vin de la server (sporturi.js).
import { h } from './ui.js';
import { imgEmotie, arataEmotie } from './emotii.js';

let U = null; // uneltele din familie.js
let ceas = null;
const rc = (el, ...x) => el.replaceChildren(...x.filter((y) => y != null && y !== false));

function incarcaCss() {
  if (document.querySelector('link[href="/css/sporturi.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/sporturi.css' }));
}
const greseala = (c, e) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Înapoi'))));

function vorbitor(text) {
  const img = imgEmotie('iepu', 'salut', 60, { apoi: 3000 });
  const bula = h('div', { class: 'sp-bula' }, text);
  const el = h('div', { class: 'sp-vorbitor' }, h('div', { class: 'sp-vorbitor-img' }, img), h('div', {}, h('b', {}, 'Iepu, arbitrul'), bula));
  el.spune = (t, stare = null) => {
    bula.textContent = t;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, 'iepu', stare, { apoi: 2200 });
  };
  return el;
}

function bara(c, st, titlu, inapoi) {
  ceas?.opreste();
  ceas = st.ramas == null ? null : U.cronometruJoc(c, st.ramas, () => (st.ramas = 0));
  return h('div', { class: 'f-bara sp-bara' },
    h('button', { class: 'f-btn alb mic', onclick: () => (ceas?.opreste(), inapoi()) }, '←'),
    h('div', { class: 'nume' }, titlu),
    h('div', { class: 'dreapta' }, ceas?.pill, h('span', { class: 'f-pill sp-bani' }, `🪙 ${st.coins}`)));
}

export async function sporturiEcran(c, unelte) {
  U = unelte;
  incarcaCss();
  let st;
  try {
    st = await U.api(`/copii/${c.id}/sporturi`);
  } catch (e) {
    return greseala(c, e);
  }
  if (st.ramas === 0) return U.gataPeAzi(c);
  meniu(c, st);
}

// ---------------------------------------------------------------- 🏟️ meniul
function meniu(c, st, mesaj = null) {
  const nou = !st.sporturi.some((x) => x.am_reguli);
  const iepu = vorbitor(mesaj || (nou
    ? `Salut, ${c.first_name}! Eu sunt Iepu și azi tu ești arbitrul! Alege un sport: îți arăt regulile, apoi decizi tu ce se întâmplă în meci. 🟨`
    : `Bine ai revenit, arbitrule! Ce sport arbitrăm azi?`));
  U.pagina(
    bara(c, st, '🏅 Ești arbitru!', () => U.acasa(c)),
    iepu,
    h('div', { class: 'sp-grila' }, st.sporturi.map((x) => h('button', {
      class: 'sp-sport', style: `--cul:${x.culoare}`,
      onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : x.am_reguli ? sportEcran(c, st, x) : reguliEcran(c, st, x, true)),
    },
    h('span', { class: 'ic' }, x.ic),
    h('b', {}, x.nume),
    h('small', {}, x.aur ? '🥇 Fluierul de aur' : x.meciuri ? `Record: ${x.record} din ${st.pe_meci}` : x.am_reguli ? 'Gata de meci' : '📋 Întâi regulile')))),
    U.card(
      h('p', { class: 'sp-mic' }, `🪙 Un meci cu cel mult o greșeală aduce un bănuț; un meci fără greșeli aduce Fluierul de aur și încă un bănuț. Azi: ${st.bani_azi}/${st.bani_pe_zi} bănuți.`),
      st.testare ? h('p', { class: 'sp-mic' }, '🧪 Pe perioada testării, jocul e deschis pentru toți.') : null),
  );
}

function sportEcran(c, st, x) {
  U.pagina(
    bara(c, st, `${x.ic} ${x.nume}`, () => meniu(c, st)),
    vorbitor(x.aur ? `Ai deja Fluierul de aur la ${x.nume.toLowerCase()}! Mai arbitrezi un meci?` : `${x.intro}`),
    h('div', { class: 'sp-sport-mare', style: `--cul:${x.culoare}` }, h('span', { class: 'ic' }, x.ic), h('b', {}, x.nume),
      h('small', {}, x.meciuri ? `Meciuri arbitrate: ${x.meciuri} · decizii bune: ${x.bune} · record: ${x.record}/${st.pe_meci}` : 'Primul tău meci la acest sport')),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => joacaMeci(c, st, x) }, '🟨 Arbitrează un meci'),
      h('button', { class: 'f-btn albastru', onclick: () => reguliEcran(c, st, x, false) }, '📋 Regulile'),
      h('button', { class: 'f-btn alb', onclick: () => meniu(c, st) }, '← Alt sport')),
  );
}

// ---------------------------------------------------------------- 📋 regulile, pe cartonașe
function reguliEcran(c, st, x, primaData) {
  const carti = [{ ic: x.ic, t: x.intro }, ...x.reguli];
  let i = 0;
  const iepu = vorbitor(primaData ? `Înainte de meci, hai să învățăm regulile la ${x.nume.toLowerCase()}!` : `Regulile la ${x.nume.toLowerCase()}.`);
  const zona = h('div');
  const arata = () => {
    const k = carti[i];
    rc(zona,
      h('div', { class: 'sp-carton', style: `--cul:${x.culoare}` },
        h('span', { class: 'ic' }, k.ic),
        h('p', {}, k.t),
        h('div', { class: 'sp-puncte' }, carti.map((_, j) => h('span', { class: j < i ? 'trecut' : j === i ? 'activ' : '' })))),
      h('div', { class: 'f-rand-btn' },
        i ? h('button', { class: 'f-btn alb', onclick: () => (i--, arata()) }, '← Înapoi') : null,
        i < carti.length - 1
          ? h('button', { class: 'f-btn verde', onclick: () => (i++, arata()) }, 'Mai departe ➜')
          : h('button', { class: 'f-btn verde', onclick: async (e) => {
            e.currentTarget.disabled = true;
            try {
              st = await U.api(`/copii/${c.id}/sporturi/reguli`, { sport: x.id });
            } catch (err) {
              iepu.spune(err.message, 'ganditor');
              return;
            }
            const y = st.sporturi.find((z) => z.id === x.id);
            if (primaData) joacaMeci(c, st, y);
            else sportEcran(c, st, y);
          } }, primaData ? 'Am înțeles! Hai la meci 🟨' : 'Am înțeles! ✔')));
  };
  arata();
  U.pagina(bara(c, st, `📋 ${x.nume}`, () => meniu(c, st)), iepu, zona);
}

// ---------------------------------------------------------------- 🟨 meciul
async function joacaMeci(c, st, x) {
  let m;
  try {
    m = await U.api(`/copii/${c.id}/sporturi/meci`, { sport: x.id });
  } catch (e) {
    return meniu(c, st, e.message);
  }
  const iepu = vorbitor('Fluierul e la tine! Citește ce s-a întâmplat și alege decizia bună.');
  const zona = h('div');
  let bune = 0;
  const situatie = (i) => {
    const y = m.situatii[i];
    const urm = h('div');
    const variante = y.var.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      let r;
      try {
        r = await U.api(`/copii/${c.id}/sporturi/fluier`, { meci: m.meci, i, ales: k });
      } catch (e) {
        urm.append(U.eroare(e.message));
        return;
      }
      variante[r.raspuns]?.classList.add('bine');
      if (!r.corect) variante[k].classList.add('rau');
      if (r.corect) bune++;
      iepu.spune(r.corect ? ['Exact! Bună decizie! 🟢', 'Corect, arbitrule! 👏', 'Așa e! Fluier bun!'][i % 3] : 'Hmm, nu chiar. Uite decizia bună, în verde.', r.corect ? 'bravo' : 'ganditor');
      rc(urm,
        h('p', { class: `sp-explica ${r.corect ? 'bine' : 'rau'}` }, `📋 ${r.explica}`),
        h('div', { class: 'f-rand-btn' }, r.gata
          ? h('button', { class: 'btn-mare', onclick: () => final(c, r, x) }, '🏁 Fluierul final')
          : h('button', { class: 'btn-mare', onclick: () => situatie(i + 1) }, 'Următoarea situație ➜')));
    } }, t));
    rc(zona, U.card(
      h('div', { class: 'sp-progres' }, h('span', {}, `${x.ic} Situația ${i + 1} din ${m.situatii.length}`), h('span', {}, `✅ ${bune}`)),
      h('div', { class: 'sp-tabla', style: `--cul:${x.culoare}` }, h('span', { class: 'ic' }, '📣'), h('p', {}, y.s)),
      h('h2', { class: 'f-intrebare sp-intrebare' }, 'Ce decizi?'),
      h('div', { class: 'f-variante' }, variante),
      urm));
  };
  U.pagina(bara(c, st, `🟨 ${x.nume}`, () => meniu(c, st)), iepu, zona);
  situatie(0);
}

function final(c, r, x) {
  const g = r.gata;
  const y = r.sporturi.find((z) => z.id === x.id) || x;
  if (g.aur) U.confetti?.();
  U.pagina(
    bara(c, r, '🏁 Final de meci', () => meniu(c, r)),
    vorbitor(g.aur ? `Fără nicio greșeală! Ești un arbitru de nota zece! 🥇` : g.bune >= g.din - 1 ? 'Foarte bine arbitrat! Doar o mică scăpare.' : 'Bun meci! Mai citim o dată regulile și data viitoare ești și mai bun.'),
    U.card(
      h('div', { class: 'sp-scor' }, h('span', { class: 'ic' }, g.aur ? '🥇' : g.bune >= g.din - 1 ? '🥈' : '🟨'), h('b', {}, `${g.bune} din ${g.din} decizii bune`)),
      h('ul', { class: 'sp-premii' },
        g.bani ? h('li', {}, `🪙 +${g.bani} ${g.bani === 1 ? 'bănuț' : 'bănuți'}`) : g.bune >= g.din - 1 ? h('li', {}, '🪙 Azi ai strâns toți bănuții de arbitru. Mâine mai primești!') : null,
        g.aur_nou ? h('li', {}, `🥇 Fluierul de aur la ${x.nume.toLowerCase()}!`) : null),
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare', onclick: () => joacaMeci(c, r, y) }, '🟨 Încă un meci'),
        g.bune < g.din - 1 ? h('button', { class: 'f-btn albastru', onclick: () => reguliEcran(c, r, y, false) }, '📋 Regulile') : null,
        h('button', { class: 'f-btn alb', onclick: () => meniu(c, r) }, '← Alt sport'))),
  );
}
