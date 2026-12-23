// ▶️ „Vezi clipul”: clipul unui articol din manual (făcut cu scripts/clipuri-manual.mjs pe școala demo).
// Lista clipurilor (/manual/clipuri/index.json) se cere o singură dată, când se deschide manualul sau „Cum fac?”;
// clipul se descarcă doar când omul apasă butonul (nu intră în pregătirea pentru fără internet).
// Nu pornește singur: omul apasă ▶. Când pașii au vocea lui Kooli înregistrată (câmpul „voce” din index.json),
// playerul citește fiecare pas când clipul ajunge la el; până atunci, clipul are doar textul pasului, jos.
import { h, modal } from '../ui.js';
import { DOSAR_CLIPURI, textVorbit } from '../manual/clipuri.mjs';

let lista = null;
/** Clipurile manualului: { <id articol>: { fisier, hash, durata, voce, pasi: [{ t, text }] } }. */
export function clipuri() {
  lista ||= fetch(`${DOSAR_CLIPURI}index.json`, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : {}))
    .then((x) => x.clipuri || {})
    .catch(() => ((lista = null), {}));
  return lista;
}

const text = (s) => String(s).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? h('b', {}, p) : p));

/** Butonul „▶️ Vezi clipul” al unui articol: apare doar dacă articolul are clip. */
export function butonClip(a) {
  const b = h('button', { class: 'btn btn-sm', hidden: true, title: 'Un clip scurt cu pașii, pe ecran', onclick: () => clipuri().then((c) => c[a.id] && deschideClip(a, c[a.id])) }, '▶️ Vezi clipul');
  clipuri().then((c) => (b.hidden = !c[a.id]));
  return b;
}

/** Playerul: video cu controale, pașii dedesubt (apăsați pe un pas ca să săriți la el); ✕ sau Esc îl închid. */
export function deschideClip(a, clip) {
  const video = h('video', { class: 'clip-video', controls: true, playsInline: true, preload: 'metadata', src: `${DOSAR_CLIPURI}${clip.fisier}?v=${clip.hash}`, 'aria-label': `Clipul: ${a.titlu}` });
  const pasi = clip.pasi || [];
  const randuri = pasi.map((p) => h('li', { class: 'clip-pas', tabindex: 0, onclick: () => sari(p), onkeydown: (e) => e.key === 'Enter' && sari(p) }, text(p.text)));
  let curent = -1;
  let sunet = null;
  let coada = [];
  const sari = (p) => {
    video.currentTime = p.t + 0.05;
    video.play().catch(() => {});
  };
  const opresteVocea = () => {
    coada = [];
    sunet?.pause();
    sunet = null;
  };
  const urmatorul = () => {
    const u = coada.shift();
    if (!u || video.paused) return (sunet = null);
    sunet = new Audio(u);
    sunet.onended = urmatorul;
    sunet.onerror = urmatorul; // o propoziție fără fișier se sare
    sunet.play().catch(urmatorul);
  };
  // vocea lui Kooli pentru pasul la care a ajuns clipul (doar când există înregistrarea)
  const citeste = async (i) => {
    opresteVocea();
    if (!clip.voce || video.paused) return;
    const { caiText } = await import('../voce-inregistrata.mjs');
    coada = await caiText('ro', textVorbit(pasi[i].text), clip.voce);
    urmatorul();
  };
  video.addEventListener('timeupdate', () => {
    let i = -1;
    for (let k = 0; k < pasi.length; k++) if (video.currentTime + 0.05 >= pasi[k].t) i = k;
    if (i === curent) return;
    curent = i;
    randuri.forEach((r, k) => r.classList.toggle('activ', k === i));
    if (i >= 0) citeste(i);
  });
  video.addEventListener('pause', opresteVocea);
  video.addEventListener('play', () => curent >= 0 && !sunet && citeste(curent));
  video.addEventListener('error', () => mesaj.replaceChildren('Clipul nu s-a putut încărca (fără internet?). Pașii scriși sunt mai jos.'));

  const mesaj = h('p', { class: 'muted small' }, clip.voce ? '🔊 Kooli citește fiecare pas.' : 'Apăsați ▶ ca să porniți clipul. Pașii sunt scriși jos, pe ecran; apăsați pe un pas ca să săriți la el.');
  // Esc închide doar clipul (nu și fereastra „Cum fac?” de dedesubt)
  const esc = (e) => {
    if (e.key !== 'Escape' || document.fullscreenElement) return;
    e.stopPropagation();
    m.close();
  };
  const m = modal({
    title: `▶️ ${a.titlu}`,
    wide: true,
    body: h('div', { class: 'stack clip-manual' }, video, mesaj, pasi.length ? h('ol', { class: 'clip-pasi' }, randuri) : null),
    onClose: () => {
      removeEventListener('keydown', esc, true);
      opresteVocea();
      video.pause();
      video.removeAttribute('src');
      video.load();
    },
  });
  addEventListener('keydown', esc, true);
  m.el.classList.add('clip-fereastra');
  setTimeout(() => video.focus(), 50);
  return m;
}
