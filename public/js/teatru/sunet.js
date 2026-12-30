// 🎭 Teatrul lui Kooli: sunetul. Vocile sunt DOAR fișiere înregistrate (/audio/teatru/<cine>/<cheie>.mp3); fără vocea
// dispozitivului, niciodată. Muzica și efectele sunt sintetizate aici (melodii originale, scurte, blânde), ca episodul să
// meargă și fără niciun fișier. Totul trece printr-un singur volum (și prin înregistrarea MP4, dacă e pornită).

// melodiile: [nota MIDI, durata în bătăi]; 0 = pauză
const MELODII = {
  generic: { bpm: 112, val: 'triangle', note: [[67, 1], [72, 1], [76, 1], [79, 2], [76, 1], [77, 1], [79, 1], [81, 2], [79, 2], [76, 1], [72, 1], [74, 1], [76, 1], [72, 3], [0, 1]] },
  cantec: { bpm: 96, val: 'triangle', note: [[72, 1], [74, 1], [76, 2], [76, 1], [77, 1], [79, 2], [77, 1], [76, 1], [74, 1], [72, 1], [74, 3], [0, 1]] },
  blanda: { bpm: 72, val: 'sine', note: [[64, 2], [67, 2], [72, 4], [71, 2], [67, 2], [64, 4]] },
  vesela: { bpm: 120, val: 'triangle', note: [[72, 1], [76, 1], [79, 1], [76, 1], [77, 1], [81, 1], [79, 2], [76, 1], [72, 1], [74, 2]] },
  cautare: { bpm: 104, val: 'square', note: [[60, 0.5], [0, 0.5], [63, 0.5], [0, 0.5], [67, 0.5], [0, 0.5], [65, 1], [62, 0.5], [0, 0.5], [60, 1]] },
  final: { bpm: 90, val: 'triangle', note: [[72, 1], [76, 1], [79, 2], [84, 4]] },
};
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

export function creeazaSunet() {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = AC ? new AC() : null;
  const volum = ctx ? ctx.createGain() : null;
  const iesireInregistrare = ctx?.createMediaStreamDestination ? ctx.createMediaStreamDestination() : null;
  if (ctx) { volum.connect(ctx.destination); if (iesireInregistrare) volum.connect(iesireInregistrare); }
  let grupMuzica = null;
  const voci = new Map(); // cheie → { el, nod }

  function grupNou() {
    if (grupMuzica) { try { grupMuzica.disconnect(); } catch { /* deja */ } }
    grupMuzica = ctx.createGain();
    grupMuzica.gain.value = 0.16;
    grupMuzica.connect(volum);
    return grupMuzica;
  }
  /** Programează o melodie care a început la `t0` (secunde de episod), de la momentul `t` încolo, până la `t1`. */
  function melodie(id, t0, t1, t) {
    const M = MELODII[id];
    if (!ctx || !M) return;
    const g = grupMuzica || grupNou();
    const bat = 60 / M.bpm;
    const total = M.note.reduce((s, [, d]) => s + d, 0) * bat;
    let pos = 0;
    const acum = ctx.currentTime;
    // melodia se repetă cât ține bucata
    for (let rep = 0; t0 + rep * total < t1; rep++) {
      pos = t0 + rep * total;
      for (const [nota, d] of M.note) {
        const st = pos;
        const dur = d * bat;
        pos += dur;
        if (!nota || pos <= t || st >= t1) continue;
        const la = acum + Math.max(0, st - t);
        const o = ctx.createOscillator();
        const a = ctx.createGain();
        o.type = M.val;
        o.frequency.value = hz(nota);
        a.gain.setValueAtTime(0.0001, la);
        a.gain.exponentialRampToValueAtTime(M.val === 'square' ? 0.25 : 0.7, la + 0.03);
        a.gain.exponentialRampToValueAtTime(0.0001, la + Math.min(dur, t1 - st) * 0.95);
        o.connect(a).connect(g);
        o.start(la);
        o.stop(la + dur + 0.05);
      }
    }
  }
  /** Un efect scurt, acum (zgomot filtrat pentru „brrrum” și picături, o notă pentru clic). */
  function efect(id) {
    if (!ctx) return;
    const acum = ctx.currentTime;
    const g = ctx.createGain();
    g.connect(volum);
    if (id === 'brrrum' || id === 'picaturi' || id === 'fâș') {
      const dur = id === 'brrrum' ? 1.2 : id === 'fâș' ? 0.5 : 1.6;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (id === 'picaturi' ? (Math.random() < 0.004 ? 1 : 0.04) : 1);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const f = ctx.createBiquadFilter();
      f.type = id === 'brrrum' ? 'lowpass' : 'bandpass';
      f.frequency.value = id === 'brrrum' ? 110 : id === 'fâș' ? 1800 : 2400;
      g.gain.setValueAtTime(id === 'brrrum' ? 0.9 : 0.35, acum);
      g.gain.exponentialRampToValueAtTime(0.0001, acum + dur);
      src.connect(f).connect(g);
      src.start(acum);
      return;
    }
    const nota = { clic: 84, nota: 79, sclipici: 91, pas: 60 }[id] || 76;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = hz(nota);
    g.gain.setValueAtTime(0.0001, acum);
    g.gain.exponentialRampToValueAtTime(0.25, acum + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, acum + 0.25);
    o.connect(g);
    o.start(acum);
    o.stop(acum + 0.3);
  }
  /** Vocea înregistrată a unei replici (doar dacă e în manifest). */
  function voce(cheie, src) {
    let v = voci.get(cheie);
    if (!v) {
      const el = new Audio();
      el.preload = 'auto';
      el.crossOrigin = 'anonymous';
      el.src = src;
      let nod = null;
      try { if (ctx) { nod = ctx.createMediaElementSource(el); nod.connect(volum); } } catch { nod = null; }
      v = { el, nod };
      voci.set(cheie, v);
    }
    return v.el;
  }
  return {
    ctx,
    iesireInregistrare,
    porneste: () => ctx?.state === 'suspended' && ctx.resume().catch(() => {}),
    opreste: () => ctx?.state === 'running' && ctx.suspend().catch(() => {}),
    seteazaVolum: (v) => { if (volum) volum.gain.value = v; for (const { el, nod } of voci.values()) if (!nod) el.volume = v; },
    taieMuzica: () => { if (ctx) grupNou(); },
    melodie,
    efect,
    voce,
    inchide: () => { for (const { el } of voci.values()) { el.pause(); el.src = ''; } voci.clear(); ctx?.close().catch(() => {}); },
  };
}

/** Pista gurii din amplitudinea unui fișier audio (o dată, la încărcare): niveluri RMS la 1/60 s. */
export async function niveluriAudio(url, ctx) {
  const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!AC) return null;
  const buf = await (await fetch(url)).arrayBuffer();
  const audio = await (ctx || new AC(1, 44100, 44100)).decodeAudioData(buf);
  const d = audio.getChannelData(0);
  const pas = Math.floor(audio.sampleRate / 60);
  const out = [];
  for (let i = 0; i < d.length; i += pas) {
    let s = 0;
    for (let j = i; j < Math.min(d.length, i + pas); j++) s += d[j] * d[j];
    out.push(Math.sqrt(s / pas));
  }
  return out;
}
