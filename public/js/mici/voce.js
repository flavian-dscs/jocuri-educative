// 🧸 Vocea în aplicația celor mici: Kooli spune propozițiile înregistrate (fără vocea dispozitivului),
// iar sunetele reale (animale, dinozauri) se aud din fișierele lor. Tot ce vorbește se oprește când se schimbă ecranul.
import * as Kooli from '../kooli.js';

let sunetAcum = null;
let rand = 0; // o vorbire nouă o oprește pe cea veche
const vorbitori = new Set();

/** Elementul (de obicei poza lui Kooli) care se mișcă cât timp vorbește. */
export const vorbitor = (el) => (vorbitori.add(el), el);
const marcheaza = (da) => vorbitori.forEach((e) => (e.isConnected ? e.classList.toggle('m-vorbeste', da) : vorbitori.delete(e)));

export function opreste() {
  rand++;
  Kooli.cititor.opreste();
  try { sunetAcum?.pause(); } catch { /* nimic */ }
  sunetAcum = null;
  marcheaza(false);
}

/** Kooli spune textele, unul după altul (cu o mică pauză). Promite când a terminat sau când a fost oprit. */
export async function spune(...texte) {
  opreste();
  const id = rand;
  for (const t of texte.filter(Boolean)) {
    if (id !== rand) return false;
    marcheaza(true);
    await Kooli.spuneText(t);
    marcheaza(false);
    if (id !== rand) return false;
    await new Promise((ok) => setTimeout(ok, 180));
  }
  return id === rand;
}

/** Un sunet adevărat (animal, dinozaur); promite când s-a terminat (cel mult 6 secunde). */
export function sunet(url, volum = 0.7) {
  opreste();
  const id = rand;
  return new Promise((ok) => {
    const a = new Audio(url);
    a.volume = volum;
    sunetAcum = a;
    const gata = () => (clearTimeout(t), ok(id === rand));
    const t = setTimeout(() => (a.pause(), gata()), 6000);
    a.onended = gata;
    a.onerror = gata;
    a.play().catch(gata);
  });
}

/** Tonuri scurte (fără fișiere) pentru atingeri: blânde, fără buzzer de greșeală. */
let ac = null;
export function ton(fel = 'atinge') {
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const note = { atinge: [[660, 0.06]], bine: [[523, 0.1], [659, 0.1], [784, 0.16]], hmm: [[392, 0.12], [370, 0.14]] }[fel] || [[660, 0.06]];
    let t = ac.currentTime;
    for (const [f, d] of note) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + d + 0.02);
      t += d * 0.9;
    }
  } catch { /* fără sunet: nu e grav */ }
}
