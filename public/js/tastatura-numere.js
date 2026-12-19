// Tastatura de numere: copilul își construiește singur răspunsul (îl scrie), în loc să-l aleagă dintre variante.
// Folosită în lecția animată (exercițiile de la final) și în exercițiile din drumul de lecții.
//
//   import { tastaturaNumere, raspunsNumeric } from './tastatura-numere.js';
//   if (raspunsNumeric(ex.corect)) zona.append(tastaturaNumere({ corect: ex.corect, laRaspuns: (bine, scris) => … }));
//
// laRaspuns(bine, scris) se cheamă la „✓”; tastatura se blochează după răspuns (deblocheaza() o redeschide,
// pentru a doua încercare). Numerele se compară fără spații și fără zerouri în față („1 000” = „1000”).

const STIL = `
.tn { display: grid; gap: 10px; justify-items: center; margin: 10px auto; max-width: 340px; }
.tn-ecran { min-width: 180px; min-height: 58px; padding: 6px 16px; border: 3px solid #c7cede; border-radius: 14px; background: #fff;
  font-size: 2.2rem; font-weight: 800; letter-spacing: .06em; text-align: center; color: #1d2433; font-variant-numeric: tabular-nums; }
.tn-ecran.gol::after { content: '?'; color: #b6bdcc; }
.tn-taste { display: grid; grid-template-columns: repeat(3, 72px); gap: 8px; }
.tn-taste button { height: 58px; border: 0; border-radius: 14px; background: #eef2fb; color: #1d2433; font-size: 1.7rem; font-weight: 800;
  cursor: pointer; box-shadow: 0 3px 0 #c9d1e6; touch-action: manipulation; }
.tn-taste button:active { transform: translateY(2px); box-shadow: 0 1px 0 #c9d1e6; }
.tn-taste .tn-ok { background: #22c55e; color: #fff; box-shadow: 0 3px 0 #15803d; }
.tn-taste .tn-sterge { background: #fde68a; box-shadow: 0 3px 0 #d6b44a; }
.tn-taste button:disabled { opacity: .45; cursor: default; }
.tn.bine .tn-ecran { border-color: #22c55e; background: #ecfdf3; }
.tn.gresit .tn-ecran { border-color: #ef4444; background: #fef2f2; }
html.contrast-mare .tn-ecran, html.contrast-mare .tn-taste button { border: 2px solid #000; }
`;

function stil() {
  if (document.getElementById('tn-stil')) return;
  const s = document.createElement('style');
  s.id = 'tn-stil';
  s.textContent = STIL;
  document.head.append(s);
}

/** Forma „curată” a unui număr scris: fără spații și puncte de mii, fără zerouri în față. */
export function normalizeaza(v) {
  const t = String(v ?? '').replace(/[\s.\u00a0\u202f]/g, '');
  if (!/^\d+$/.test(t)) return null;
  return t.replace(/^0+(?=\d)/, '');
}

/** Răspunsul corect e un număr natural (cel mult 7 cifre)? Atunci copilul îl poate scrie la tastatură. */
export function raspunsNumeric(corect) {
  const n = normalizeaza(corect);
  return n !== null && n.length <= 7;
}

/**
 * Creează tastatura. opt: { corect, laRaspuns(bine, scris), maxCifre?, eticheta? }
 * Întoarce elementul, cu .deblocheaza() (încă o încercare) și .blocheaza().
 */
export function tastaturaNumere({ corect, laRaspuns, maxCifre, eticheta = 'Scrie răspunsul' } = {}) {
  stil();
  const tinta = normalizeaza(corect);
  const max = maxCifre || Math.max((tinta || '').length + 1, 2);
  let scris = '';
  let blocat = false;
  const el = document.createElement('div');
  el.className = 'tn';
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', eticheta);
  const ecran = document.createElement('div');
  ecran.className = 'tn-ecran gol';
  ecran.setAttribute('aria-live', 'polite');
  const taste = document.createElement('div');
  taste.className = 'tn-taste';
  const arata = () => {
    ecran.textContent = scris;
    ecran.classList.toggle('gol', !scris);
    ok.disabled = blocat || !scris;
  };
  const tasta = (text, cls, fn, aria) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    if (cls) b.className = cls;
    if (aria) b.setAttribute('aria-label', aria);
    b.addEventListener('click', () => {
      if (!blocat) fn();
    });
    return b;
  };
  for (const c of ['1', '2', '3', '4', '5', '6', '7', '8', '9']) taste.append(tasta(c, '', () => { if (scris.length < max) { scris = scris === '0' ? c : scris + c; arata(); } }));
  taste.append(tasta('⌫', 'tn-sterge', () => { scris = scris.slice(0, -1); arata(); }, 'Șterge'));
  taste.append(tasta('0', '', () => { if (scris.length < max && scris !== '0') { scris += '0'; arata(); } }));
  const ok = tasta('✓', 'tn-ok', () => {
    if (!scris) return;
    blocat = true;
    const bine = normalizeaza(scris) === tinta;
    el.classList.toggle('bine', bine);
    el.classList.toggle('gresit', !bine);
    for (const b of taste.querySelectorAll('button')) b.disabled = true;
    laRaspuns?.(bine, scris);
  }, 'Gata');
  taste.append(ok);
  el.append(ecran, taste);
  // tastatura fizică (calculator, tabletă cu tastatură)
  el.tabIndex = 0;
  el.addEventListener('keydown', (ev) => {
    if (blocat) return;
    if (/^\d$/.test(ev.key) && scris.length < max) { scris = scris === '0' ? ev.key : scris + ev.key; arata(); }
    else if (ev.key === 'Backspace') { scris = scris.slice(0, -1); arata(); }
    else if (ev.key === 'Enter') ok.click();
  });
  el.deblocheaza = () => {
    blocat = false;
    scris = '';
    el.classList.remove('bine', 'gresit');
    for (const b of taste.querySelectorAll('button')) b.disabled = false;
    arata();
  };
  el.blocheaza = () => {
    blocat = true;
    for (const b of taste.querySelectorAll('button')) b.disabled = true;
  };
  arata();
  return el;
}
