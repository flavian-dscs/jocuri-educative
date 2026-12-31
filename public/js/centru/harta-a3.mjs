// 🖨️ Harta anului tipărită pe A3 (pe lat): afișul grupei pentru perete, din planul „🗓️ Anul grupei”.
// Cele 36 de săptămâni ca un drum șerpuit cu 36 de opriri (9 pe rând, 4 rânduri), fiecare cu imaginea și titlul temei,
// în culoarea temei anuale; săptămânile terminate au ✓, mascota grupei stă pe săptămâna de acum. Pe peretele clasei, copiii
// colorează cercul sau lipesc un abțibild când grupa termină o săptămână. Doar de privit: fără puncte, fără clasamente.
// Modulul nu importă nimic (h vine din an-grupa.js), ca așezarea să poată fi verificată în teste.

export const COLOANE_A3 = 9;
// Afișul, în milimetri: A3 pe lat (420 × 297) minus marginile paginii (10 mm), apoi capul, harta și legenda.
export const A3 = { lat: 400, inalt: 277, pad: 6, cap: 24, legenda: 16, spatiu: 4 };
const LAT_HARTA = A3.lat - 2 * 8; // padding lateral 8 mm
const INALT_HARTA = A3.inalt - 2 * A3.pad - A3.cap - A3.legenda - 2 * A3.spatiu;
const CERC = 25; // diametrul unei opriri (mm)
const SUS = 2; // de la marginea de sus a rândului până la cerc (mm)

/**
 * Opririle afișului: pentru fiecare săptămână din plan, rândul și coloana pe drumul șerpuit (rândurile pare spre dreapta,
 * cele impare spre stânga) și ce scrie pe ea. `r` e planul grupei (GET …/plan).
 */
export function opririA3(r, coloane = COLOANE_A3) {
  return r.sloturi.map((s, i) => {
    const rand = Math.floor(i / coloane);
    const col = rand % 2 ? coloane - 1 - (i % coloane) : i % coloane;
    const w = s.saptamana;
    return {
      slot: s.slot, rand, col, gol: !w, facut: !!(w && s.facut), curenta: s.slot === r.curenta,
      emoji: w ? w.emoji : '🌿', titlu: w ? w.titlu : 'Săptămână liberă', tema: w?.tema || null, temaText: w ? (r.teme?.[w.tema] || w.tema_text || '') : '',
    };
  });
}

/** Centrul cercului unei opriri pe hartă (mm, cu originea în colțul hărții). */
export function centruA3(o, randuri = 4, coloane = COLOANE_A3) {
  const latCol = LAT_HARTA / coloane;
  const inaltRand = INALT_HARTA / randuri;
  return [Math.round(((o.col + 0.5) * latCol) * 100) / 100, Math.round((o.rand * inaltRand + SUS + CERC / 2) * 100) / 100];
}

/** Liniile drumului dintre opriri: aprinse între două săptămâni terminate. */
export function drumA3(opriri, randuri = Math.max(1, Math.ceil(opriri.length / COLOANE_A3))) {
  return opriri.slice(1).map((b, i) => {
    const a = opriri[i];
    const [x1, y1] = centruA3(a, randuri);
    const [x2, y2] = centruA3(b, randuri);
    return { x1, y1, x2, y2, aprins: a.facut && b.facut };
  });
}

/**
 * Deschide afișul peste portal, cu „🖨️ Tipărește (A3, pe lat)” și „✕ Închide” (care nu se tipăresc).
 * `u`: { h, gradinita (numele), mascota, teme ({ id: nume }) }.
 */
export function tiparesteHartaA3(r, g, u) {
  const { h } = u;
  document.querySelector('.ha-tipar')?.remove();
  const opriri = opririA3(r);
  const randuri = Math.max(1, Math.ceil(opriri.length / COLOANE_A3));
  const cuTema = opriri.filter((o) => !o.gol).length;
  const facute = opriri.filter((o) => o.facut).length;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'ha-a3-drum');
  svg.setAttribute('viewBox', `0 0 ${LAT_HARTA} ${INALT_HARTA}`);
  svg.setAttribute('aria-hidden', 'true');
  // doar numere în desen: liniile se scriu ca text SVG fără nimic venit de la utilizator
  svg.innerHTML = drumA3(opriri, randuri).map((l) => `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" class="${l.aprins ? 'aprins' : 'stins'}"/>`).join('');
  const lista = h('ol', { class: 'ha-a3-opriri', style: { gridTemplateRows: `repeat(${randuri}, minmax(0, 1fr))` } }, ...opriri.map((o) => h('li', {
    class: `ha-a3-oprire${o.tema ? ` tema-h-${o.tema}` : ''}${o.gol ? ' gol' : ''}${o.facut ? ' facut' : ''}${o.curenta ? ' curenta' : ''}`,
    style: { gridRow: String(o.rand + 1), gridColumn: String(o.col + 1) },
  },
  h('span', { class: 'ha-a3-cerc' }, o.emoji,
    h('span', { class: 'ha-a3-nr' }, String(o.slot)),
    o.facut ? h('span', { class: 'ha-a3-bifa', 'aria-label': 'făcută' }, '✓') : null,
    o.curenta && u.mascota ? h('span', { class: 'ha-a3-mascota', 'aria-label': 'săptămâna aceasta' }, u.mascota) : null),
  h('span', { class: 'ha-a3-nume' }, o.titlu),
  o.temaText ? h('span', { class: 'ha-a3-tema' }, o.temaText) : null)));
  const teme = Object.entries(r.teme || {});
  const afis = h('section', { class: 'ha-a3', 'aria-label': `Harta anului ${g.nume}, de tipărit pe A3` },
    h('header', { class: 'ha-a3-cap' },
      h('div', {}, h('h1', {}, `🗺️ Harta anului · ${g.nume}`),
        h('p', {}, `${u.gradinita ? `${u.gradinita} · ` : ''}Anul școlar 2026–2027 · 36 de săptămâni · ${facute} din ${cuTema} făcute`)),
      h('p', { class: 'ha-a3-indemn' }, 'Când terminăm o săptămână, colorăm cercul ei sau lipim un abțibild. ⭐')),
    h('div', { class: 'ha-a3-harta' }, svg, lista),
    h('footer', { class: 'ha-a3-legenda' }, ...teme.map(([k, v]) => h('span', { class: `tema-h-${k}` }, v)),
      h('span', { class: 'gol' }, '🌿 săptămână liberă')));

  const loc = h('div', { class: 'ha-a3-loc' }, afis);
  const inchide = () => {
    el.remove();
    document.body.classList.remove('ha-tiparire');
    window.removeEventListener('resize', scara);
    document.removeEventListener('keydown', esc);
  };
  const el = h('div', { class: 'ha-tipar', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Harta anului pe A3: ${g.nume}` },
    h('div', { class: 'ha-tipar-sus nu-tipari' },
      h('b', {}, '🖨️ Harta anului pe A3'),
      h('span', { class: 'g-mic' }, 'La tipărire alegeți hârtia A3 și „pe lat” (landscape); fără A3, „Potrivește în pagină” o micșorează pe A4.'),
      h('span', { class: 'g-spatiu' }),
      h('button', { type: 'button', class: 'g-btn', onclick: () => window.print() }, '🖨️ Tipărește (A3, pe lat)'),
      h('button', { type: 'button', class: 'g-btn alb', onclick: () => inchide() }, '✕ Închide')),
    loc);
  // pe ecran, afișul se micșorează cât să încapă pe lățime (pe hârtie are mărimea lui)
  function scara() {
    const mm = 96 / 25.4;
    const s = Math.min(1, (el.clientWidth - 24) / (A3.lat * mm));
    loc.style.setProperty('--s', String(Math.max(0.2, s)));
  }
  const esc = (e) => { if (e.key === 'Escape') inchide(); };
  document.addEventListener('keydown', esc);
  window.addEventListener('resize', scara);
  document.body.classList.add('ha-tiparire');
  document.body.append(el);
  scara();
  el.querySelector('button')?.focus();
  return { inchide };
}
