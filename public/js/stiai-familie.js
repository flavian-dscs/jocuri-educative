// 💡 „Știai că?” în aplicația familiei: cartonașul zilei de pe ecranul de acasă și cele 5 curiozități
// pe care Sclipi le arată (și le citește) înainte de întrebările unei lecții.
import { h } from './ui.js';
import * as Kooli from './kooli.js';
import { sclipi, aprinde } from './sclipi.js';

const CSS = `
.st-azi { display:flex; gap:14px; align-items:center; background:linear-gradient(135deg,#fff7d1,#ffe9a3); border:3px solid #ffd24a; position:relative; overflow:hidden; }
.st-azi::after { content:''; position:absolute; inset:-40% auto auto -30%; width:60%; height:180%; background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent); transform:rotate(18deg); animation:st-luciu 5s ease-in-out infinite; pointer-events:none; }
@keyframes st-luciu { 0%,60% { left:-60%; } 100% { left:130%; } }
.st-azi .sclipi { flex:none; cursor:pointer; }
.st-azi .txt { flex:1; min-width:0; }
.st-azi .eticheta { font-weight:900; color:#b45309; font-size:1.05rem; display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
.st-azi .fapt { font-size:1.15rem; font-weight:700; color:#3b2a05; margin:6px 0 10px; line-height:1.35; }
.st-azi .fapt .em { font-size:1.6rem; margin-right:6px; vertical-align:-3px; }
.st-azi .butoane { display:flex; gap:8px; flex-wrap:wrap; }
.st-azi .butoane button { min-height:44px; border:0; border-radius:14px; padding:10px 14px; font-weight:800; font-size:1rem; cursor:pointer; box-shadow:0 3px 0 rgba(0,0,0,.18); }
.st-azi .stiam { background:#fff; color:#92400e; }
.st-azi .nou { background:#f59e0b; color:#fff; }
.st-azi .mai { background:#2563eb; color:#fff; }
.st-azi .asculta { background:#fff; color:#1d4ed8; }
.st-azi .zile { font-size:.85rem; color:#92400e; margin-top:8px; }
.st-azi .raspuns { font-weight:800; color:#065f46; margin:2px 0 8px; }
@media (max-width:520px) { .st-azi { align-items:flex-start; gap:8px; padding:14px; } .st-azi .sclipi { --sclipi:84px !important; } .st-azi .fapt { font-size:1.05rem; } .st-azi .butoane button { padding:8px 11px; font-size:.95rem; } .st-azi .eticheta small { display:none; } }

.st-ecran { max-width:640px; margin:0 auto; display:flex; flex-direction:column; gap:14px; align-items:center; text-align:center; }
.st-sus { display:flex; justify-content:space-between; align-items:center; width:100%; gap:8px; }
.st-sus h1 { font-size:1.2rem; margin:0; }
.st-puncte { display:flex; gap:7px; justify-content:center; }
.st-puncte i { width:14px; height:14px; border-radius:50%; background:#e2e8f0; display:block; transition:background .3s, transform .3s; }
.st-puncte i.da { background:#f59e0b; }
.st-puncte i.acum { transform:scale(1.35); background:#facc15; box-shadow:0 0 0 3px #fde68a; }
.st-scena { display:flex; align-items:flex-end; gap:6px; width:100%; justify-content:center; min-height:250px; }
.st-bula { background:#fff; border:4px solid #facc15; border-radius:26px; padding:18px 20px; position:relative; flex:1; max-width:440px; box-shadow:0 8px 24px rgba(245,158,11,.25); animation:st-pop .45s cubic-bezier(.3,1.5,.5,1); }
.st-bula::before { content:''; position:absolute; left:-18px; bottom:34px; border:14px solid transparent; border-right-color:#facc15; }
.st-bula .lbl { font-weight:900; color:#b45309; font-size:1rem; letter-spacing:.3px; }
.st-bula .em { font-size:3.4rem; line-height:1.1; margin:4px 0; display:block; animation:st-leagan 2.6s ease-in-out infinite; }
.st-bula .t { font-size:1.35rem; font-weight:800; color:#1e293b; line-height:1.35; }
@keyframes st-pop { 0% { transform:scale(.6); opacity:0; } 100% { transform:none; opacity:1; } }
@keyframes st-leagan { 0%,100% { transform:rotate(-6deg); } 50% { transform:rotate(6deg); } }
.st-scantei { position:fixed; inset:0; pointer-events:none; z-index:50; }
.st-scantei span { position:absolute; font-size:22px; animation:st-scanteie 1s ease-out forwards; }
@keyframes st-scanteie { 0% { transform:translate(0,0) scale(.4); opacity:1; } 100% { transform:translate(var(--x),var(--y)) scale(1.1); opacity:0; } }
.st-jos { display:flex; gap:10px; flex-wrap:wrap; justify-content:center; }
@media (max-width:520px) { .st-scena { flex-direction:column; align-items:center; } .st-bula::before { display:none; } .st-bula .t { font-size:1.2rem; } }
@media (prefers-reduced-motion: reduce) { .st-azi::after, .st-bula, .st-bula .em, .st-scantei span { animation:none !important; } }
`;
let stil = false;
function puneStil() {
  if (stil) return;
  stil = true;
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
}

/** Câteva scântei care zboară din bec (fără să blocheze nimic). */
function scantei(el) {
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect();
  const strat = h('div', { class: 'st-scantei' });
  for (let i = 0; i < 9; i++) {
    const a = (Math.PI * 2 * i) / 9;
    const s = h('span', {}, ['✨', '⭐', '💛'][i % 3]);
    s.style.left = `${r.left + r.width / 2}px`;
    s.style.top = `${r.top + r.height * 0.35}px`;
    s.style.setProperty('--x', `${Math.cos(a) * 90}px`);
    s.style.setProperty('--y', `${Math.sin(a) * 90}px`);
    strat.append(s);
  }
  document.body.append(strat);
  setTimeout(() => strat.remove(), 1100);
}

const deCitit = (text) => `Știai că? ${text}`;

/**
 * Cartonașul „💡 Știai că…?” al zilei (ecranul de acasă). x = d.stiai de la /drum.
 * u: { api, laMaterie } — laMaterie() deschide materia „Știai că?” pe drum.
 */
export function cardStiaiAzi(c, x, u) {
  if (!x) return null;
  puneStil();
  const bec = sclipi({ px: 118, aprins: !!x.raspuns });
  const zona = h('div', { class: 'txt' });
  const sec = h('section', { class: 'f-card st-azi', 'aria-label': 'Știai că? – curiozitatea zilei' }, bec, zona);
  const asculta = () => {
    aprinde(bec);
    Kooli.spuneText(deCitit(x.text)).catch?.(() => {});
  };
  bec.addEventListener('click', asculta);
  const deseneaza = () => {
    const zile = x.pana_la_abtibild ? `🎁 Încă ${x.pana_la_abtibild === 1 ? 'o zi' : `${x.pana_la_abtibild} zile`} de „Știai că?” și primești un abțibild sclipitor!` : `🏆 Ai aflat ${x.zile} curiozități!`;
    zona.replaceChildren(...[
      h('div', { class: 'eticheta' }, '💡 Știai că…?', h('small', { style: 'font-weight:700;color:#a16207' }, 'Curiozitatea zilei, cu Sclipi')),
      h('div', { class: 'fapt' }, h('span', { class: 'em' }, x.emoji), x.text),
      x.raspuns
        ? h('div', { class: 'raspuns' }, x.raspuns === 'stiam' ? '😎 Știai deja! Ești un adevărat curios.' : '🤩 Acum știi ceva nou! Mâine Sclipi îți spune altceva.')
        : null,
      h('div', { class: 'butoane' },
        x.raspuns ? null : h('button', { class: 'stiam', onclick: () => raspunde('stiam') }, '😎 Știam!'),
        x.raspuns ? null : h('button', { class: 'nou', onclick: () => raspunde('nou') }, '🤩 Nu știam!'),
        h('button', { class: 'asculta', 'aria-label': 'Ascultă', onclick: asculta }, '🔊'),
        u.laMaterie ? h('button', { class: 'mai', onclick: u.laMaterie }, '✨ Vreau mai multe!') : null),
      h('div', { class: 'zile' }, zile),
    ].filter(Boolean));
  };
  async function raspunde(r) {
    aprinde(bec, r === 'stiam' ? 'bravo' : 'fericit'); // „Știam!” → te aplaudă; „Nu știam!” → se bucură
    scantei(bec);
    window.Joc?.sunet?.clopotel?.(1568);
    try {
      const y = await u.api(`/copii/${c.id}/stiai-azi`, { raspuns: r });
      Object.assign(x, y.fapt);
    } catch {
      x.raspuns = r; // fără internet: îl arătăm oricum
    }
    deseneaza();
  }
  deseneaza();
  // copiilor care încă nu citesc, Sclipi le spune singur curiozitatea (o dată pe zi)
  const cheie = `stiai-citit-${c.id}`;
  if (!Kooli.citesteSingur(c) && localStorage.getItem(cheie) !== x.zi) {
    setTimeout(() => {
      if (!sec.isConnected) return;
      try { localStorage.setItem(cheie, x.zi); } catch {}
      asculta();
    }, 2600);
  }
  return sec;
}

/**
 * Cele 5 curiozități ale lecției, una câte una: Sclipi se aprinde, apare bula, vocea o citește.
 * u: { pagina, card, inapoi, gata } — gata() pornește întrebările.
 */
export function fapteLectie(c, l, info, u) {
  puneStil();
  const fapte = info.fapte || [];
  let i = 0;
  const bec = sclipi({ px: 190, aprins: false });
  const puncte = h('div', { class: 'st-puncte' }, ...fapte.map(() => h('i')));
  let bula = h('div', { class: 'st-bula' });
  const urm = h('button', { class: 'btn-mare' });
  const citesteAuto = !Kooli.citesteSingur(c);
  const asculta = () => Kooli.spuneText(deCitit(fapte[i][1])).catch?.(() => {});
  function arata() {
    const [em, t] = fapte[i];
    [...puncte.children].forEach((p, k) => (p.className = k < i ? 'da' : k === i ? 'acum' : ''));
    const noua = h('div', { class: 'st-bula' }, h('div', { class: 'lbl' }, `Știai că… (${i + 1} din ${fapte.length})`), h('span', { class: 'em' }, em), h('div', { class: 't' }, t));
    bula.replaceWith(noua); // o bulă nouă: animația pornește din nou
    bula = noua;
    urm.textContent = i < fapte.length - 1 ? 'Următoarea ▶' : '▶ La întrebări!';
    aprinde(bec, i ? 'curios' : 'salut', i ? 3600 : 4500); // te salută la prima, apoi îți arată fiecare curiozitate
    if (i) scantei(bec);
    window.Joc?.sunet?.clopotel?.(1568);
    if (citesteAuto) asculta();
  }
  urm.onclick = () => {
    Kooli.cititor.opreste();
    if (i < fapte.length - 1) {
      i++;
      arata();
    } else u.gata();
  };
  u.pagina(h('div', { class: 'st-ecran' },
    h('div', { class: 'st-sus' },
      h('button', { class: 'f-btn alb', onclick: () => (Kooli.cititor.opreste(), u.inapoi()) }, '← Drumul'),
      h('h1', {}, `💡 ${l.titlu}`),
      h('button', { class: 'f-btn alb', 'aria-label': 'Ascultă din nou', onclick: asculta }, '🔊')),
    puncte,
    h('div', { class: 'st-scena' }, bec, bula),
    h('p', { class: 'f-sub' }, 'Ascultă ce îți spune Sclipi. La final, 10 întrebări despre ce ai aflat!'),
    h('div', { class: 'st-jos' }, urm)));
  setTimeout(arata, 250);
}
