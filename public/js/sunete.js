// Sunete scurte pentru paginile de pe tablă (fără fișiere: totul e generat în browser).
// Se pot opri din butonul 🔊 din meniul din stânga; alegerea se ține minte pe acest calculator
// și e aceeași cu butonul 🔊 din jocuri (cheia jocuri:sunet).
const CHEIE = 'jocuri:sunet';
let ac;
let general;

export const sunetePornite = () => localStorage.getItem(CHEIE) !== '0';
export function comutaSunete() {
  localStorage.setItem(CHEIE, sunetePornite() ? '0' : '1');
  window.dispatchEvent(new CustomEvent('sunete:schimbat'));
  if (sunetePornite()) sunet('clic');
  return sunetePornite();
}

function context() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ac = new C();
    const comp = ac.createDynamicsCompressor();
    general = ac.createGain();
    general.gain.value = 0.9;
    general.connect(comp).connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return ac;
}

/** Un ton simplu: frecvența (Hz), durata (s), după cât timp începe (s), volumul, forma undei; „spre” = alunecă spre altă frecvență. */
export function ton(frecventa, durata = 0.15, cand = 0, volum = 0.2, tip = 'sine', spre) {
  if (!sunetePornite()) return;
  try {
    const a = context();
    if (!a) return;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = tip;
    const s = a.currentTime + cand;
    o.frequency.setValueAtTime(frecventa, s);
    if (spre) o.frequency.exponentialRampToValueAtTime(spre, s + durata);
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(volum, s + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, s + durata);
    o.connect(g).connect(general);
    o.start(s);
    o.stop(s + durata + 0.02);
  } catch {
    /* fără sunet */
  }
}

const EFECTE = {
  clic: () => ton(900, 0.04, 0, 0.08, 'square'),
  corect: () => (ton(660, 0.12, 0, 0.22, 'triangle'), ton(880, 0.2, 0.1, 0.22, 'triangle')),
  gresit: () => ton(260, 0.3, 0, 0.16, 'sawtooth', 180),
  stea: () => [1047, 1319, 1568, 2093].forEach((f, i) => ton(f, 0.18, i * 0.06, 0.14, 'sine')),
  fanfara: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, i === 3 ? 0.5 : 0.22, i * 0.13, 0.25, 'triangle')),
  pop: () => ton(500, 0.08, 0, 0.2, 'sine', 1200),
  gong: () => [0, 0.35, 0.7].forEach((t) => ton(880, 0.3, t, 0.3, 'triangle')),
  tic: () => ton(660, 0.1, 0, 0.18),
  pagina: () => ton(1400, 0.07, 0, 0.05, 'triangle', 700),
  bifat: () => (ton(784, 0.08, 0, 0.18, 'triangle'), ton(1175, 0.14, 0.07, 0.18, 'triangle')),
};

/** Redă un efect după nume: clic, corect, gresit, stea, fanfara, pop, gong, tic, pagina, bifat. */
export function sunet(nume) {
  EFECTE[nume]?.();
}

/** Bucăți de confetti peste pagină (se opresc singure; nimic dacă cineva preferă mai puțină mișcare). */
export function confetti(n = 70) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const culori = ['#f2b01e', '#e4572e', '#3aa55b', '#2a6fdb', '#a35bd6', '#ff8fb1'];
  const strat = document.createElement('div');
  strat.className = 'confetti-strat';
  for (let i = 0; i < n; i++) {
    const b = document.createElement('i');
    b.style.left = `${Math.random() * 100}%`;
    b.style.background = culori[i % culori.length];
    b.style.animationDelay = `${Math.random() * 0.6}s`;
    b.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
    b.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    b.style.setProperty('--x', `${Math.random() * 200 - 100}px`);
    strat.append(b);
  }
  document.body.append(strat);
  setTimeout(() => strat.remove(), 3400);
}
