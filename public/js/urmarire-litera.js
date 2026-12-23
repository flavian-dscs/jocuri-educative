// ✍️ Tabla de urmărit cu degetul (sau cu mouse-ul) o literă de mână, pe liniatura de caiet.
// Folosită de pasul `urm` din lecțiile animate (de ex. „Desenăm literele de mână”).
// Literele vin din cursiv.js (aceleași ca în „Scriem”): punctul verde = de unde pornim, săgețile = încotro.
// La „Gata!” comparăm desenul cu modelul: cât din literă e acoperit și cât s-a scris pe alături. Totul rămâne în browser.
import { deseneaza, ajutor, latimeGlifa, puncte, GLIFE } from './cursiv.js';

const CULOARE = '#2a6fdb';

/**
 * @param {string} litere  una sau mai multe litere de urmărit, despărțite de spațiu (de ex. „A a”)
 * @param {{ latime?: number, inaltime?: number, u?: number }} o  mărimea tablei (unități logice) și înălțimea unui rând (u)
 */
export function tablaDeUrmarit(litere, { latime = 624, inaltime = 404, u = 100 } = {}) {
  const lista = String(litere).split(/\s+/).filter((l) => GLIFE[l]);
  const W = latime;
  const H = inaltime;
  const baza = Math.round(H * 0.7); // linia de jos (roșie); sub ea rămâne loc pentru g, j, p
  const SPATIU = 0.55;
  const latimeTot = lista.reduce((s, l) => s + latimeGlifa(l), 0) + SPATIU * Math.max(0, lista.length - 1);
  const U = Math.min(u, (W - 60) / Math.max(1, latimeTot));
  const x0 = (W - latimeTot * U) / 2;
  const creion = Math.max(10, Math.round(U * 0.17));
  const dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);

  const panza = document.createElement('canvas');
  panza.className = 'urm-panza';
  const model = document.createElement('canvas'); // litera singură, pentru verificare
  const cerneala = document.createElement('canvas'); // doar ce a scris copilul
  for (const cv of [panza, model, cerneala]) {
    cv.width = W * dpr;
    cv.height = H * dpr;
  }
  const ctx = panza.getContext('2d');
  let animatie = 1; // cât din model s-a desenat (pentru „Arată-mi cum”)
  let anim = 0;
  let aScris = false;

  const fiecare = (fn) => {
    let x = x0;
    for (const l of lista) {
      fn(l, x);
      x += (latimeGlifa(l) + SPATIU) * U;
    }
  };

  function liniatura() {
    const linii = [[baza, '#e4572e', 2.5], [baza - U, '#b7c7e0', 1.5], [baza - 2 * U, '#b7c7e0', 1.5], [baza + U, '#dfe7f3', 1.5]];
    for (const [y, cul, l] of linii) {
      ctx.strokeStyle = cul;
      ctx.lineWidth = l;
      ctx.beginPath();
      ctx.moveTo(16, y);
      ctx.lineTo(W - 16, y);
      ctx.stroke();
    }
  }

  function redeseneaza() {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#fffdf6';
    ctx.fillRect(0, 0, W, H);
    liniatura();
    if (animatie < 1) {
      // „Uite cum o scriu”: litera apare trăsătură cu trăsătură, în ordinea scrierii
      const total = lista.length;
      let i = 0;
      fiecare((l, x) => {
        const parte = Math.max(0, Math.min(1, animatie * total - i));
        if (parte > 0) deseneaza(ctx, l, x, baza, U, { latime: Math.max(5, U * 0.12), culoare: '#1d2a4a', parte });
        i++;
      });
    } else {
      fiecare((l, x) => {
        deseneaza(ctx, l, x, baza, U, { latime: creion * 1.7, culoare: '#e7eef8' });
        deseneaza(ctx, l, x, baza, U, { latime: 3, culoare: '#9fb6d6', dash: [10, 10] });
        ajutor(ctx, l, x, baza, U, { marime: 1.05 });
      });
    }
    ctx.restore();
    ctx.drawImage(cerneala, 0, 0);
  }

  function masca(cx, latimeLinie) {
    cx.save();
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fiecare((l, x) => deseneaza(cx, l, x, baza, U, { latime: latimeLinie, culoare: '#000' }));
    cx.restore();
  }
  masca(model.getContext('2d'), creion);

  /** „Arată-mi cum”: animația scrierii (se întoarce când s-a terminat). */
  function arataCum() {
    cancelAnimationFrame(anim);
    const durata = lista.reduce((s, l) => s + 900 + 700 * GLIFE[l].s.length + 450 * latimeGlifa(l), 0);
    return new Promise((gata) => {
      const t0 = performance.now();
      const pas = (t) => {
        animatie = Math.min(1, (t - t0) / durata);
        redeseneaza();
        if (animatie < 1) anim = requestAnimationFrame(pas);
        else gata();
      };
      anim = requestAnimationFrame(pas);
    });
  }

  function sterge() {
    cerneala.getContext('2d').clearRect(0, 0, cerneala.width, cerneala.height);
    aScris = false;
    redeseneaza();
  }

  // ---------- scrisul ----------
  // offsetX/offsetY sunt în coordonatele tablei, chiar dacă scena e mărită sau întoarsă (telefon ținut vertical)
  const punct = (e) => [(e.offsetX / (panza.offsetWidth || W)) * W, (e.offsetY / (panza.offsetHeight || H)) * H];
  let ultim = null;
  function linie(a, b) {
    const cx = cerneala.getContext('2d');
    cx.save();
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.strokeStyle = CULOARE;
    cx.lineWidth = creion;
    cx.lineCap = 'round';
    cx.lineJoin = 'round';
    cx.beginPath();
    cx.moveTo(...a);
    cx.lineTo(...b);
    cx.stroke();
    cx.restore();
    aScris = true;
  }
  panza.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (animatie < 1) return;
    panza.setPointerCapture?.(e.pointerId);
    ultim = punct(e);
    linie(ultim, ultim);
    redeseneaza();
  });
  panza.addEventListener('pointermove', (e) => {
    if (!ultim) return;
    const p = punct(e);
    linie(ultim, p);
    ultim = p;
    redeseneaza();
  });
  const opreste = () => (ultim = null);
  panza.addEventListener('pointerup', opreste);
  panza.addEventListener('pointercancel', opreste);

  /** Cât din literă e acoperit, cât s-a scris pe alături și câte steluțe (0–3), ca în „Scriem”. */
  function verifica() {
    const pas = 3 * Math.round(dpr);
    const m = model.getContext('2d').getImageData(0, 0, model.width, model.height).data;
    const k = cerneala.getContext('2d').getImageData(0, 0, cerneala.width, cerneala.height).data;
    const toleranta = document.createElement('canvas');
    toleranta.width = model.width;
    toleranta.height = model.height;
    masca(toleranta.getContext('2d'), creion * 2.4);
    const t = toleranta.getContext('2d').getImageData(0, 0, toleranta.width, toleranta.height).data;
    let litereaPx = 0, acoperit = 0, scris = 0, alaturi = 0;
    for (let y = 0; y < model.height; y += pas) {
      for (let x = 0; x < model.width; x += pas) {
        const i = (y * model.width + x) * 4 + 3;
        const inLitera = m[i] > 128;
        const cuCerneala = k[i] > 128;
        if (inLitera) {
          litereaPx++;
          if (cuCerneala) acoperit++;
        }
        if (cuCerneala) {
          scris++;
          if (t[i] <= 128) alaturi++;
        }
      }
    }
    const acoperire = litereaPx ? acoperit / litereaPx : 0;
    const pe_alaturi = scris ? alaturi / scris : 1;
    const stele = !scris ? 0 : acoperire >= 0.5 && pe_alaturi <= 0.2 ? 3 : acoperire >= 0.35 && pe_alaturi <= 0.25 ? 2 : acoperire >= 0.2 && pe_alaturi <= 0.5 ? 1 : 0;
    panza.dataset.acoperire = acoperire.toFixed(2);
    panza.dataset.alaturi = pe_alaturi.toFixed(2);
    return { acoperire, pe_alaturi, stele };
  }

  /** Pentru teste și pentru Modul Predare: punctele literei, în coordonatele tablei (trăsătură cu trăsătură). */
  function trasee() {
    const r = [];
    fiecare((l, x) => {
      const g = puncteLitera(l);
      for (const tr of g) r.push(tr.map(([a, b]) => [x + a * U, baza - b * U]));
    });
    return r;
  }

  redeseneaza();
  return {
    el: panza, litere: lista, arataCum, sterge, verifica, trasee, redeseneaza,
    aScris: () => aScris,
    opreste: () => cancelAnimationFrame(anim),
  };
}

// punctele trăsăturilor (din cursiv.js, prin aceeași cale SVG)
function puncteLitera(l) {
  return (puncte(l)?.t || []).map((t) => t.p);
}
