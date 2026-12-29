// 🌸 Activitatea de sezon pentru cei mici, acasă (/mici, 3–6 ani): cât ține fereastra unui pachet (Mărțișorul,
// 1 Iunie…), pe ecranul de acasă apare un buton mare cu sărbătoarea. Înăuntru: câteva întrebări cu imagini (aceleași
// ca la Jocul grupei de la grădiniță; părintele citește întrebarea, copilul atinge imaginea), apoi o planșă de colorat
// a sărbătorii. Kooli spune doar propoziții înregistrate deja („Uite!”, „Bravo!”, „Mai încearcă!”): fără voce nouă.
// Se încarcă la nevoie din mici/app.js; conținutul (gradinita.js, planse.js) abia la apăsare.
import { h } from '../ui.js';
import './pachete.js';

const S = globalThis.SKOOL_SEZON;
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const CIFRE = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
const LAUDE = ['Bravo!', 'Foarte bine!', 'Perfect!', 'Corect!'];
const amesteca = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

function stil() {
  if (document.getElementById('stil-sezon-mici')) return;
  document.head.append(h('style', { id: 'stil-sezon-mici' }, `
    .m-sezon-btn { display: flex; align-items: center; gap: 14px; width: min(560px, 92vw); margin: 0 auto 12px; padding: 12px 18px; border: 0; border-radius: 26px; background: #fff; box-shadow: var(--m-umbra, 0 6px 0 #0000001a); border-left: 10px solid var(--sz, #e11d48); font: inherit; text-align: left; cursor: pointer; }
    .m-sezon-btn .m-sezon-ic { font-size: 54px; line-height: 1; }
    .m-sezon-btn b { display: block; font-size: 1.15rem; }
    .m-sezon-btn small { color: #6b7280; }
    .m-sezon-ecran { display: grid; justify-items: center; gap: 16px; width: min(760px, 94vw); margin: 0 auto; }
    .m-sezon-ecran .m-sezon-arata { font-size: 52px; letter-spacing: 6px; text-align: center; }
    .m-sezon-ecran .m-sezon-puncte { display: flex; gap: 6px; }
    .m-sezon-ecran .m-sezon-puncte span { width: 14px; height: 14px; border-radius: 99px; background: #e5e7eb; }
    .m-sezon-ecran .m-sezon-puncte span.gata { background: #34d399; }
  `));
}

/** Pachetul cu activitate pentru cei mici, activ azi (cel a cărui zi e mai aproape). */
export async function pachetAzi(zi = azi()) {
  if (!S.active(zi).length) return null;
  const { pachetAzi: pa } = await import('./gradinita.mjs');
  return pa(zi);
}

/** Butonul de pe ecranul de acasă; `loc` rămâne gol când nu e perioada niciunui pachet. */
export async function butonSezon(loc, u) {
  const p = await pachetAzi().catch(() => null);
  if (!p || !loc.isConnected) return;
  stil();
  loc.replaceChildren(h('button', { class: 'm-sezon-btn', type: 'button', style: `--sz:${p.culoare}`, 'aria-label': p.nume, onclick: () => deschide(p, u) },
    h('span', { class: 'm-sezon-ic', 'aria-hidden': 'true' }, p.icon),
    h('span', {}, h('b', {}, p.nume), h('small', {}, 'Ne jucăm de sărbătoare, apoi colorăm.'))));
}

/** Întrebările cu imagini: „alege” (imaginile din variante) și „numără” (cifrele, ca la grădiniță). */
function pregatite(lista) {
  return lista.map((q) => {
    if (q.fel !== 'numara') return q;
    const n = q.raspuns;
    const v = amesteca([n, ...amesteca([n - 2, n - 1, n + 1, n + 2].filter((x) => x >= 1 && x <= 10)).slice(0, 2)]);
    return { ...q, variante: v.map((x) => ({ emoji: CIFRE[x], nume: String(x) })), corect: v.indexOf(n) };
  });
}

async function deschide(p, u) {
  u.ton('atinge');
  if (!u.maiPoate()) return u.gataPeAzi();
  u.stat?.('mici', 'sezon');
  const { intrebariMici } = await import('./gradinita.mjs');
  const lista = pregatite((intrebariMici(azi())?.intrebari || []).filter((q) => q.nivel !== 3 || q.fel === 'numara')).slice(0, 5);
  u.activitate((loc, o) => {
    stil();
    let i = 0;
    const puncte = () => h('div', { class: 'm-sezon-puncte', 'aria-hidden': 'true' }, ...lista.map((_, k) => h('span', { class: k < i ? 'gata' : '' })));
    const coloram = async () => {
      const { inOrdine } = await import('./planse.mjs');
      const desen = inOrdine().find((d) => d.pachet === p.id) || inOrdine()[0];
      const { colorezEcran } = await import('../mici/colorez.js');
      return colorezEcran(loc, { ...o, desen, laFinal: () => u.acasa() });
    };
    const arata = () => {
      const q = lista[i];
      if (!q) { o.facut?.('joc', `sezon-${p.id}`, p.nume); return coloram(); } // 🌼 jocul de sezon intră în jurnalul zilei
      let gata = false;
      let incercari = 0;
      const butoane = q.variante.map((v, k) => h('button', { class: 'm-varianta', type: 'button', 'aria-label': v.nume, onclick: (e) => {
        if (gata) return;
        u.ton('atinge');
        if (k === q.corect) {
          gata = true;
          e.currentTarget.classList.add('bine');
          butoane.forEach((b, j) => j !== k && b.classList.add('stins'));
          u.ton('bine');
          o.bucurie(true);
          u.spune(LAUDE[Math.floor(Math.random() * LAUDE.length)]);
          setTimeout(() => { i += 1; if (loc.isConnected) arata(); }, 1400);
          return;
        }
        incercari += 1;
        e.currentTarget.classList.add('nu');
        u.spune('Mai încearcă!');
        if (incercari >= 2) butoane[q.corect].classList.add('arata');
      } }, h('span', { class: 'm-emo' }, v.emoji)));
      loc.replaceChildren(h('div', { class: 'm-sezon-ecran' },
        h('div', { class: 'm-azi-mare', 'aria-hidden': 'true' }, p.icon),
        h('p', { class: 'm-text-parinte' }, `${p.nume}. Întrebați: ${q.intrebare}`),
        q.arata ? h('div', { class: 'm-sezon-arata', 'aria-hidden': 'true' }, q.arata) : null,
        h('div', { class: `m-variante n${butoane.length}` }, ...butoane),
        puncte()));
      o.urechea(() => u.spune('Uite!'));
    };
    arata();
  });
}
