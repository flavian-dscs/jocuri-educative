// 🎭 Teatrul lui Kooli: playerul pentru copii. ▶️/⏸️ mare, subtitrări (pornite/oprite), bara cu capitole, volumul;
// pauzele de participare (copilul atinge răspunsul); se oprește singur când ecranul nu se vede; respectă
// prefers-reduced-motion; requestAnimationFrame, fără filtre grele (merge pe telefoane ieftine), pe orizontală și verticală.
// Vocile: doar fișiere înregistrate; până atunci, modul „după text”: gura se mișcă după literele replicii, cu subtitrare.
import { h } from '../ui.js';
import { fisierEpisod, MANIFEST_VOCI, caleVoce, PERSONAJE } from './catalog.mjs';
import { compileaza, stareLa, valideaza, seteazaPista } from './scena.mjs';
import { pistaDinAliniere, pistaDinAmplitudine } from './vizeme.mjs';
import { deseneazaCadru } from './cadru.mjs';
import { miniatura } from './fundaluri.mjs';
import { creeazaSunet, niveluriAudio } from './sunet.js';

const CHEIE_SUB = 'teatru:subtitrari';
const CHEIE_VOL = 'teatru:volum';
const citeste = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const scrie = (k, v) => { try { localStorage.setItem(k, v); } catch { /* fără spațiu */ } };
const FETE_SVG = {
  vesel: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#ffd21f" stroke="#1b2a5e" stroke-width="6"/><circle cx="36" cy="42" r="6" fill="#1b2a5e"/><circle cx="64" cy="42" r="6" fill="#1b2a5e"/><path d="M30 60 Q50 80 70 60" fill="none" stroke="#1b2a5e" stroke-width="6" stroke-linecap="round"/></svg>',
  trist: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#6aa8ff" stroke="#1b2a5e" stroke-width="6"/><circle cx="36" cy="42" r="6" fill="#1b2a5e"/><circle cx="64" cy="42" r="6" fill="#1b2a5e"/><path d="M32 72 Q50 56 68 72" fill="none" stroke="#1b2a5e" stroke-width="6" stroke-linecap="round"/></svg>',
  suparat: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#f2604f" stroke="#1b2a5e" stroke-width="6"/><circle cx="36" cy="46" r="6" fill="#1b2a5e"/><circle cx="64" cy="46" r="6" fill="#1b2a5e"/><path d="M24 28 L42 36 M76 28 L58 36" stroke="#1b2a5e" stroke-width="6" stroke-linecap="round"/><path d="M34 70 L66 70" stroke="#1b2a5e" stroke-width="6" stroke-linecap="round"/></svg>',
};

/** Încarcă episodul (date + manifestul vocilor) și îl verifică. */
export async function incarcaEpisod(id) {
  const [ep, voci] = await Promise.all([
    fetch(fisierEpisod(id)).then((r) => { if (!r.ok) throw new Error('episodul lipsește'); return r.json(); }),
    fetch(MANIFEST_VOCI).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
  ]);
  const gresit = valideaza(ep);
  if (gresit.length) throw Object.assign(new Error('Episodul are greșeli.'), { gresit });
  return { ep, voci: voci.voci || {} };
}

/**
 * Pornește playerul în `loc` (un element care ocupă ecranul). opt: { id, inapoi(), laFinal(), auto, inregistrare }.
 * Întoarce { opreste() }.
 */
export async function pornestePlayer(loc, opt) {
  const { ep, voci } = await incarcaEpisod(opt.id);
  const tl = compileaza(ep, { voci });
  const mic = ep.varsta[0] < 6; // 3–6 ani: fără cuvântul colorat
  const faraMiscare = matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const ieftin = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 2;
  const sunet = creeazaSunet();
  let volum = Number(citeste(CHEIE_VOL, '0.8'));
  sunet.seteazaVolum(volum);
  let subtitrari = citeste(CHEIE_SUB, '1') === '1';

  // ---------------------------------------------------------------- interfața
  const canvas = h('canvas', { class: 'tk-panza', 'aria-label': ep.titlu, role: 'img' });
  const ctx = canvas.getContext('2d', { alpha: false });
  const sub = h('div', { class: 'tk-sub', 'aria-live': 'off' });
  const intrebare = h('div', { class: 'tk-intrebare', hidden: true });
  const mare = h('button', { class: 'tk-mare', type: 'button', 'aria-label': 'Pornește' }, '▶️');
  const scena = h('div', { class: 'tk-scena' }, canvas, intrebare, mare);
  const btnPlay = h('button', { class: 'tk-btn tk-play', type: 'button', 'aria-label': 'Pornește sau oprește' }, '▶️');
  const progres = h('span', { class: 'tk-progres' });
  const capitole = h('div', { class: 'tk-capitole', role: 'group', 'aria-label': 'Capitolele' },
    ...tl.capitole.map((c, i) => {
      const t1 = tl.capitole[i + 1]?.t0 ?? tl.durata;
      return h('button', { class: 'tk-capitol', type: 'button', title: c.titlu, 'aria-label': c.titlu, style: { flexGrow: String(Math.max(1, t1 - c.t0)) }, onclick: () => sari(c.t0 + 0.01) });
    }), progres);
  const btnSub = h('button', { class: `tk-btn tk-cc ${subtitrari ? 'pornit' : ''}`, type: 'button', 'aria-label': 'Subtitrări', 'aria-pressed': String(subtitrari), onclick: () => {
    subtitrari = !subtitrari;
    scrie(CHEIE_SUB, subtitrari ? '1' : '0');
    btnSub.classList.toggle('pornit', subtitrari);
    btnSub.setAttribute('aria-pressed', String(subtitrari));
    sub.hidden = !subtitrari;
  } }, 'CC');
  const vol = h('input', { class: 'tk-volum', type: 'range', min: '0', max: '1', step: '0.05', value: String(volum), 'aria-label': 'Volumul', oninput: (e) => {
    volum = Number(e.target.value);
    sunet.seteazaVolum(volum);
    scrie(CHEIE_VOL, String(volum));
    icVol.textContent = volum === 0 ? '🔇' : volum < 0.5 ? '🔉' : '🔊';
  } });
  const icVol = h('span', { class: 'tk-ic-vol', 'aria-hidden': 'true' }, volum === 0 ? '🔇' : volum < 0.5 ? '🔉' : '🔊');
  const btnIesi = h('button', { class: 'tk-btn tk-iesi', type: 'button', 'aria-label': 'Înapoi la desene', onclick: () => { opreste(); opt.inapoi?.(); } }, '✕');
  const btnRec = opt.inregistrare ? h('button', { class: 'tk-btn tk-rec', type: 'button', 'aria-label': 'Înregistrează (doar pentru noi)', onclick: () => inregistreaza() }, '⏺') : null;
  const bara = h('div', { class: 'tk-bara' }, btnPlay, capitole, btnSub, h('label', { class: 'tk-vol' }, icVol, vol), btnRec, btnIesi);
  const final = h('div', { class: 'tk-final', hidden: true });
  const radacina = h('div', { class: `tk ${mic ? 'tk-mic' : 'tk-mare-copil'}`, role: 'region', 'aria-label': `Desen animat: ${ep.titlu}` }, scena, sub, bara, final);
  sub.hidden = !subtitrari;
  loc.replaceChildren(radacina);

  // ---------------------------------------------------------------- mărimea pânzei
  let W = 0;
  let H = 0;
  let desenat = -1;
  const marime = () => {
    const r = scena.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, ieftin ? 1.5 : 2);
    W = Math.max(160, Math.min(1920, Math.round(r.width * dpr)));
    H = Math.round((W * 9) / 16);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; desenat = -1; }
  };
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(marime) : null;
  ro?.observe(scena);
  marime();

  // ---------------------------------------------------------------- vocile înregistrate (când există): pista gurii
  for (const r of tl.replici.filter((x) => x.audio)) {
    const cale = caleVoce(r.cine, r.text);
    if (r.aliniere) fetch(`${cale}.json`).then((x) => x.json()).then((al) => seteazaPista(r, pistaDinAliniere(al.alignment || al))).catch(() => {});
    else niveluriAudio(`${cale}.mp3`).then((n) => n && seteazaPista(r, pistaDinAmplitudine(n))).catch(() => {});
  }

  // ---------------------------------------------------------------- ceasul
  let t = 0;
  let merge = false;
  let ultim = 0;
  let raf = 0;
  let ultimDesen = 0;
  let tinut = false; // ținut pe loc: copilul ordonează pozele
  let interactiune = null;
  let sfxI = 0;
  const muzicaProgramata = new Set();
  let inregistrare = null;
  let terminat = false;

  function discontinuitate() {
    sunet.taieMuzica();
    muzicaProgramata.clear();
    sfxI = tl.sunete.findIndex((s) => s.t >= t);
    if (sfxI < 0) sfxI = tl.sunete.length;
    for (const r of tl.replici) if (r.audio) { const el = sunet.voce(r.cheie, `${caleVoce(r.cine, r.text)}.mp3`); el.pause(); }
  }
  function porneste() {
    if (terminat) { t = 0; terminat = false; final.hidden = true; }
    sunet.porneste();
    merge = true;
    ultim = performance.now();
    discontinuitate();
    mare.hidden = true;
    btnPlay.textContent = '⏸️';
    btnPlay.setAttribute('aria-label', 'Oprește');
  }
  function pauza() {
    merge = false;
    discontinuitate();
    mare.hidden = false;
    mare.textContent = '▶️';
    btnPlay.textContent = '▶️';
    btnPlay.setAttribute('aria-label', 'Pornește');
  }
  function sari(tt) {
    t = Math.max(0, Math.min(tl.durata - 0.05, tt));
    terminat = false;
    final.hidden = true;
    interactiune = null;
    intrebare.hidden = true;
    tinut = false;
    discontinuitate();
    desenat = -1;
  }
  mare.onclick = () => (merge ? pauza() : porneste());
  btnPlay.onclick = () => (merge ? pauza() : porneste());
  canvas.addEventListener('click', () => (merge ? pauza() : porneste()));
  const ascuns = () => { if (document.hidden && merge) pauza(); };
  document.addEventListener('visibilitychange', ascuns);
  const tasta = (e) => { if (e.key === ' ' && !/INPUT|BUTTON/.test(e.target.tagName)) { e.preventDefault(); merge ? pauza() : porneste(); } };
  document.addEventListener('keydown', tasta);

  // ---------------------------------------------------------------- pauza de participare
  function arataIntrebare(as) {
    const p = as.pas;
    interactiune = { pas: p, inceputa: false, gata: false, ultimaAtingere: performance.now(), urm: 0 };
    if (p.alegeri) {
      intrebare.replaceChildren(h('div', { class: 'tk-alegeri' }, ...p.alegeri.map((a) => h('button', { class: 'tk-alegere', type: 'button', 'aria-label': a.eticheta || a.id, html: FETE_SVG[a.fata] || '', onclick: (e) => {
        if (interactiune?.gata) return;
        sunet.efect('clic');
        e.currentTarget.classList.add('ales');
        interactiune.gata = true;
        setTimeout(() => sari(as.t1), 700); // răspunsul e al copilului: nu există „greșit” la emoții
      } }))));
    } else if (p.ordine) {
      const amestec = [...p.ordine].sort((a, b) => (a.amestec ?? 0) - (b.amestec ?? 0));
      intrebare.replaceChildren(h('div', { class: 'tk-ordine' }, ...amestec.map((o) => {
        const m = miniatura(o.loc, 192, 108);
        const b = h('button', { class: 'tk-poza', type: 'button', 'aria-label': o.eticheta || o.loc, onclick: () => {
          if (interactiune?.gata) return;
          interactiune.inceputa = true;
          interactiune.ultimaAtingere = performance.now();
          if (p.ordine[interactiune.urm]?.loc === o.loc) {
            sunet.efect('clic');
            b.classList.add('bine');
            b.dataset.nr = String(++interactiune.urm);
            if (interactiune.urm >= p.ordine.length) { interactiune.gata = true; sunet.efect('sclipici'); setTimeout(() => sari(as.t1), 800); }
          } else { sunet.efect('fâș'); b.classList.remove('nu'); void b.offsetWidth; b.classList.add('nu'); }
        } });
        if (m) { const c = h('canvas', { width: 192, height: 108 }); c.getContext('2d').drawImage(m, 0, 0); b.append(c); }
        return b;
      })));
    }
    intrebare.hidden = false;
    if (opt.auto) setTimeout(() => { if (interactiune?.pas === p && !interactiune.gata) intrebare.querySelector('button')?.click(); }, 400);
  }

  // ---------------------------------------------------------------- subtitrarea
  let subCheie = null;
  let subCuv = -2;
  function subtitrare(s) {
    const r = s.replica;
    const cheie = r ? `${s.pas?.t0}` : null;
    if (cheie !== subCheie) {
      subCheie = cheie;
      subCuv = -2;
      if (!r) { sub.replaceChildren(); sub.classList.remove('arata'); return; }
      const cine = r.cine ? PERSONAJE[r.cine].nume : '';
      const text = r.text.replace(/\s\/\s/g, ' / ');
      const parti = [];
      let i = 0;
      for (const [k, c] of (r.cuvinte || []).entries()) { parti.push(text.slice(i, c.i0)); parti.push(h('span', { class: 'tk-cuv', 'data-i': String(k) }, text.slice(c.i0, c.i1))); i = c.i1; }
      parti.push(text.slice(i));
      sub.replaceChildren(...(cine ? [h('b', { class: `tk-cine c-${r.cine}` }, cine)] : []), h('span', { class: 'tk-text' }, r.cantat ? '♪ ' : '', ...parti, r.cantat ? ' ♪' : ''));
      sub.classList.add('arata');
    }
    if (r && !mic && r.cuvant !== subCuv) {
      sub.querySelector('.tk-cuv.acum')?.classList.remove('acum');
      if (r.cuvant >= 0) sub.querySelector(`.tk-cuv[data-i="${r.cuvant}"]`)?.classList.add('acum');
      subCuv = r.cuvant;
    }
  }

  // ---------------------------------------------------------------- sunetul, în pas cu ceasul
  function sincronizeazaSunet(s) {
    for (const [i, m] of tl.muzici.entries()) {
      if (muzicaProgramata.has(i) || m.t1 <= t || m.t0 > t + 2) continue;
      muzicaProgramata.add(i);
      sunet.melodie(m.id, m.t0, m.t1, t);
    }
    while (sfxI < tl.sunete.length && tl.sunete[sfxI].t <= t) {
      if (t - tl.sunete[sfxI].t < 0.4) sunet.efect(tl.sunete[sfxI].id);
      sfxI++;
    }
    for (const r of tl.replici) {
      if (!r.audio) continue;
      const el = sunet.voce(r.cheie, `${caleVoce(r.cine, r.text)}.mp3`);
      const inauntru = t >= r.t0 && t < r.t1;
      if (inauntru && merge && !tinut) {
        const local = t - r.t0;
        if (el.paused) { el.currentTime = local; el.play().catch(() => {}); }
        else if (Math.abs(el.currentTime - local) > 0.25) el.currentTime = local;
      } else if (!el.paused) el.pause();
    }
    void s;
  }

  // ---------------------------------------------------------------- bucla
  function cadru(acum) {
    raf = requestAnimationFrame(cadru);
    if (merge) {
      const dt = Math.min(0.1, (acum - ultim) / 1000);
      if (!tinut) t += dt;
    }
    ultim = acum;
    if (t >= tl.durata - 0.02 && !terminat) return gata();
    if (ieftin && acum - ultimDesen < 30 && desenat >= 0 && merge) return; // telefon ieftin: cel mult ~30 de cadre pe secundă
    ultimDesen = acum;
    const s = stareLa(tl, t, { faraMiscare });
    // pauza de participare
    if (s.asteapta && !interactiune) arataIntrebare(s.asteapta);
    if (!s.asteapta && interactiune && !tinut) { interactiune = null; intrebare.hidden = true; }
    if (interactiune && s.asteapta) {
      const laCapat = t >= s.asteapta.t1 - 0.06;
      // copilul a început să ordoneze: așteptăm să termine (sau 25 s fără nicio atingere)
      tinut = laCapat && interactiune.inceputa && !interactiune.gata && performance.now() - interactiune.ultimaAtingere < 25000;
    } else tinut = false;
    if (merge || desenat !== t) {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);
      deseneazaCadru(ctx, s, W, H, { faraMiscare, tt: t });
      if (inregistrare) subtitrareInCadru(s);
      desenat = t;
    }
    subtitrare(s);
    if (merge) sincronizeazaSunet(s);
    progres.style.width = `${(100 * t) / tl.durata}%`;
  }
  raf = requestAnimationFrame(cadru);

  function gata() {
    terminat = true;
    pauza();
    mare.hidden = true;
    intrebare.hidden = true;
    sunet.efect('nota');
    if (inregistrare) { inregistrare.stop(); return; }
    const C = ep.cartonas || [];
    final.replaceChildren(h('div', { class: 'tk-final-card' },
      h('div', { class: 'tk-final-stele', 'aria-hidden': 'true' }, '🌟'),
      h('h2', {}, ep.titlu),
      ep.joaca ? h('p', { class: 'tk-joaca' }, `🌳 Acum, o joacă fără ecran: ${ep.joaca}`) : null,
      C.length ? h('details', { class: 'tk-cartonas' }, h('summary', {}, '🧲 Pentru părinte: întrebări la masă'), h('ol', {}, ...C.map((x) => h('li', {}, x)))) : null,
      h('div', { class: 'tk-final-btn' },
        h('button', { class: 'tk-btn mare', type: 'button', 'aria-label': 'Încă o dată', onclick: () => { final.hidden = true; sari(0); porneste(); } }, '🔁'),
        h('button', { class: 'tk-btn mare', type: 'button', 'aria-label': 'Înapoi la desene', onclick: () => { opreste(); opt.inapoi?.(); } }, '📺'))));
    final.hidden = false;
    opt.laFinal?.();
  }

  // ---------------------------------------------------------------- 🎥 înregistrarea (doar pentru noi: MP4/WebM pentru YouTube)
  function subtitrareInCadru(s) {
    if (!s.replica) return;
    const fs = Math.round(H / 18);
    ctx.font = `700 ${fs}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.lineWidth = fs / 5;
    ctx.strokeStyle = 'rgba(0,0,0,.75)';
    ctx.fillStyle = '#fff';
    const text = s.replica.text.replace(/\s\/\s/g, ' / ');
    ctx.strokeText(text, W / 2, H - fs * 0.6, W * 0.94);
    ctx.fillText(text, W / 2, H - fs * 0.6, W * 0.94);
  }
  function inregistreaza() {
    if (!canvas.captureStream || typeof MediaRecorder !== 'function') return alert('Browserul nu poate înregistra.');
    const flux = canvas.captureStream(30);
    for (const tr of sunet.iesireInregistrare?.stream.getAudioTracks() || []) flux.addTrack(tr);
    const tip = ['video/mp4;codecs=avc1', 'video/webm;codecs=vp9,opus', 'video/webm'].find((x) => MediaRecorder.isTypeSupported(x)) || '';
    const rec = new MediaRecorder(flux, tip ? { mimeType: tip, videoBitsPerSecond: 3_000_000 } : {});
    const bucati = [];
    rec.ondataavailable = (e) => e.data.size && bucati.push(e.data);
    rec.onstop = () => {
      inregistrare = null;
      const blob = new Blob(bucati, { type: rec.mimeType });
      const a = h('a', { href: URL.createObjectURL(blob), download: `${ep.id}.${rec.mimeType.includes('mp4') ? 'mp4' : 'webm'}` });
      document.body.append(a);
      a.click();
      a.remove();
    };
    opt.auto = true; // pauzele de participare trec singure
    sari(0);
    inregistrare = rec;
    rec.start(1000);
    porneste();
  }

  function opreste() {
    cancelAnimationFrame(raf);
    ro?.disconnect();
    document.removeEventListener('visibilitychange', ascuns);
    document.removeEventListener('keydown', tasta);
    sunet.inchide();
  }
  if (opt.auto) porneste();
  return { opreste, pauza, porneste, sari, get t() { return t; }, tl };
}
