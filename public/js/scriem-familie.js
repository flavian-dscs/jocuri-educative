// „✍️ Scriem” acasă: copilul urmărește cu degetul litera (sau cifra) mare, apoi apasă „Verifică”.
// Portat din varianta de la școală (views/scriem.js): același model, aceeași verificare
// (cât din literă e acoperit și cât s-a scris pe alături), aceleași litere de mână din cursiv.js.
// Totul rămâne în browser; progresul (litera la care a rămas și literele reușite) se ține pe dispozitiv.
// Vocea: DOAR ctx.spune (vocea înregistrată a aplicației), niciodată vocea dispozitivului.
import { h } from './ui.js';
import { deseneaza as deseneazaMana, ajutor as ajutorMana, latimeGlifa, puncte, GLIFE } from './cursiv.js';

const MARI = 'A Ă Â B C D E F G H I Î J K L M N O P R S Ș T Ț U V X Z'.split(' ');
const MICI = MARI.map((l) => l.toLowerCase());
const CIFRE = '0 1 2 3 4 5 6 7 8 9'.split(' ');
const SETURI = { mari: MARI, mici: MICI, cifre: CIFRE };
const NUME_SET = { mari: 'Litere mari', mici: 'Litere mici', cifre: 'Cifre' };
const EXEMPLE = {
  a: ['🐝', 'Albină'], ă: ['🦆', 'Rață'], â: ['✋', 'Mână'], b: ['🍌', 'Banană'], c: ['🐴', 'Cal'], d: ['🐬', 'Delfin'], e: ['🐘', 'Elefant'],
  f: ['🌸', 'Floare'], g: ['🦒', 'Girafă'], h: ['🗺️', 'Hartă'], i: ['🦔', 'Arici'], î: ['🍦', 'Înghețată'], j: ['🧸', 'Jucărie'], k: ['🥝', 'Kiwi'],
  l: ['🦁', 'Leu'], m: ['🍎', 'Măr'], n: ['☁️', 'Nor'], o: ['🥚', 'Ou'], p: ['🐟', 'Pește'], r: ['🦆', 'Rață'], s: ['☀️', 'Soare'],
  ș: ['🐭', 'Șoarece'], t: ['🚂', 'Tren'], ț: ['🐢', 'Țestoasă'], u: ['🐻', 'Urs'], v: ['🐮', 'Vacă'], x: ['🎹', 'Xilofon'], z: ['🦓', 'Zebră'],
};
const NUMERE = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const MERE = ['nimic în borcan', 'un măr', 'două mere', 'trei mere', 'patru mere', 'cinci mere', 'șase mere', 'șapte mere', 'opt mere', 'nouă mere'];
const CULORI = ['#2a6fdb', '#e4572e', '#3aa55b', '#a35bd6'];
const FONT = (px) => `800 ${px}px "Nunito", "Segoe UI", Arial, sans-serif`;

// pânza logică (se scalează în CSS): o singură literă mare pe un rând de caiet
const W = 600;
const H = 640;
const U = 160; // pixeli pe unitate (linia de jos → linia de mijloc)
const BAZA = 448; // linia de jos
const CREION = 19; // ≈ același raport creion / literă ca la școală (15 / 128)
// la literele de tipar (groase) creionul e mai gros, ca o singură trecere pe mijlocul literei să acopere destul
const CREION_TIPAR = 30;

const MESAJE = [
  'Mai încearcă, urmărește linia punctată. 🙂',
  'Bun început! ⭐',
  'Foarte bine! 👏',
  'Perfect! Ești un scriitor adevărat! 🏆',
];

// ------------------------------------------------------------------ memoria pe dispozitiv
const cheie = (c, k) => `je:scriem:${c.id}:${k}`;
function citeste(c, k, implicit) {
  try {
    const v = localStorage.getItem(cheie(c, k));
    return v == null ? implicit : { ...implicit, ...JSON.parse(v) };
  } catch {
    return implicit;
  }
}
function scrie(c, k, v) {
  try {
    localStorage.setItem(cheie(c, k), JSON.stringify(v));
  } catch {}
}

// textul pentru voce: fără emoji, cu cuvinte mici, ca să sune firesc
function textVorbit(set, l) {
  if (set === 'cifre') {
    const n = Number(l);
    const mere = MERE[n];
    return `Cifra ${NUMERE[n]}. ${mere[0].toUpperCase()}${mere.slice(1)}.`;
  }
  const mic = l.toLowerCase();
  const ex = EXEMPLE[mic];
  const inceput = set === 'mici' ? `Litera mică ${mic}.` : `Litera ${l}.`;
  return ex ? `${inceput} ${l.toUpperCase()}, ca în ${ex[1].toLowerCase()}.` : inceput;
}

export async function scriemEcran(c, ctx) {
  const grad = Number(c.grade) || 0;
  const potMana = grad >= 1;
  const alegeri = citeste(c, 'alegeri', { set: grad <= 1 ? 'mari' : 'mici', scris: potMana ? 'mana' : 'tipar', ghid: 'plin', culoare: CULORI[0] });
  let setul = SETURI[alegeri.set] ? alegeri.set : 'mari';
  let scris = potMana && alegeri.scris === 'mana' ? 'mana' : 'tipar';
  let ghid = ['plin', 'punctat', 'fara'].includes(alegeri.ghid) ? alegeri.ghid : 'plin';
  let culoare = CULORI.includes(alegeri.culoare) ? alegeri.culoare : CULORI[0];
  let lista = SETURI[setul];
  let stare = citeste(c, setul, { i: 0, gata: {} });
  let index = Math.min(Math.max(0, Number(stare.i) || 0), lista.length - 1);
  let sesiune = 0; // crește la fiecare literă nouă: anulează animațiile / trecerile vechi
  let blocat = false;

  const salveazaAlegeri = () => scrie(c, 'alegeri', { set: setul, scris, ghid, culoare });
  const salveazaStare = () => scrie(c, setul, { i: index, gata: stare.gata, ...(stare.felicitat ? { felicitat: true } : {}) });

  // ---------- pânzele: fundal (caiet + model + animație), cerneală (ce scrie copilul), model (masca pentru verificare)
  const fundal = h('canvas', { class: 'f-scr-fundal' });
  const cerneala = h('canvas', { class: 'f-scr-cerneala', 'aria-label': 'Aici scrii cu degetul' });
  const model = h('canvas');
  const fc = fundal.getContext('2d');
  const kc = cerneala.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  for (const cv of [fundal, cerneala, model]) {
    cv.width = W * dpr;
    cv.height = H * dpr;
  }
  const rezultat = h('div', { class: 'f-scr-rezultat', 'aria-live': 'polite' });
  const tabla = h('div', { class: 'f-scr-tabla' }, fundal, cerneala, rezultat);

  const litera = () => lista[index];
  const mana = () => scris === 'mana' && !!GLIFE[litera()];
  const xMana = () => W / 2 - (latimeGlifa(litera()) * U) / 2;

  function deseneazaModel(cx, stil) {
    cx.save();
    cx.scale(dpr, dpr);
    if (mana()) {
      const x = xMana();
      if (stil === 'masca') deseneazaMana(cx, litera(), x, BAZA, U, { latime: CREION, culoare: '#000' });
      else if (stil === 'toleranta') deseneazaMana(cx, litera(), x, BAZA, U, { latime: CREION * 2.4, culoare: '#000' });
      else if (stil === 'plin') {
        deseneazaMana(cx, litera(), x, BAZA, U, { latime: CREION * 1.7, culoare: '#e7eef8' });
        deseneazaMana(cx, litera(), x, BAZA, U, { latime: 3, culoare: '#9fb6d6', dash: [10, 10] });
        ajutorMana(cx, litera(), x, BAZA, U, { sageti: true, marime: 1 });
      } else if (stil === 'punctat') {
        deseneazaMana(cx, litera(), x, BAZA, U, { latime: 5, culoare: '#9fb6d6', dash: [2, 12] });
        ajutorMana(cx, litera(), x, BAZA, U, { sageti: false, marime: 1 });
      }
      cx.restore();
      return;
    }
    cx.font = FONT(U * 3.1);
    cx.textAlign = 'center';
    cx.textBaseline = 'alphabetic';
    const l = litera();
    if (stil === 'masca') {
      cx.fillStyle = '#000';
      cx.fillText(l, W / 2, BAZA);
    } else if (stil === 'toleranta') {
      cx.lineJoin = 'round';
      cx.lineWidth = CREION * 1.2;
      cx.fillText(l, W / 2, BAZA);
      cx.strokeText(l, W / 2, BAZA);
    } else if (stil === 'plin') {
      cx.fillStyle = '#e7eef8';
      cx.fillText(l, W / 2, BAZA);
      cx.setLineDash([10, 10]);
      cx.lineWidth = 3;
      cx.strokeStyle = '#9fb6d6';
      cx.strokeText(l, W / 2, BAZA);
    } else if (stil === 'punctat') {
      cx.setLineDash([4, 12]);
      cx.lineCap = 'round';
      cx.lineWidth = 5;
      cx.strokeStyle = '#9fb6d6';
      cx.strokeText(l, W / 2, BAZA);
    }
    cx.restore();
  }

  // liniatura de caiet: linia de jos (roșie), mijloc, sus și sub rând
  function caiet() {
    fc.save();
    fc.scale(dpr, dpr);
    fc.fillStyle = '#fff';
    fc.fillRect(0, 0, W, H);
    for (const [y, cul, l] of [[BAZA, '#e4572e', 2.5], [BAZA - U, '#b7c7e0', 2], [BAZA - 2 * U, '#b7c7e0', 2], [BAZA + U, '#dfe7f3', 2]]) {
      fc.strokeStyle = cul;
      fc.lineWidth = l;
      fc.beginPath();
      fc.moveTo(16, y);
      fc.lineTo(W - 16, y);
      fc.stroke();
    }
    fc.restore();
  }

  function redeseneaza() {
    fc.clearRect(0, 0, fundal.width, fundal.height);
    caiet();
    if (ghid !== 'fara') deseneazaModel(fc, ghid);
  }

  // ---------- „Arată-mi cum”: trăsăturile în ordine (de mână) sau litera care se umple (de tipar)
  let anim = 0;
  function punctLa(parte) {
    const g = puncte(litera());
    if (!g) return null;
    const total = g.t.reduce((s, t) => s + t.L, 0);
    let ramas = total * parte;
    for (const t of g.t) {
      if (ramas <= t.L) {
        const k = Math.min(t.p.length - 1, Math.round(((t.p.length - 1) * ramas) / t.L));
        return t.p[k];
      }
      ramas -= t.L;
    }
    const ult = g.t[g.t.length - 1].p;
    return ult[ult.length - 1];
  }

  function oprireAnimatie() {
    cancelAnimationFrame(anim);
    anim = 0;
    tabla.classList.remove('arata');
  }

  function aratamiCum() {
    oprireAnimatie();
    const s = sesiune;
    const eMana = mana();
    const durata = eMana ? 900 + 900 * GLIFE[litera()].s.length + 500 * latimeGlifa(litera()) : 1600;
    const t0 = performance.now();
    tabla.classList.add('arata');
    const pas = (t) => {
      if (s !== sesiune || !tabla.isConnected) return;
      const p = Math.min(1, (t - t0) / durata);
      fc.clearRect(0, 0, fundal.width, fundal.height);
      caiet();
      fc.save();
      fc.scale(dpr, dpr);
      if (eMana) {
        const x = xMana();
        deseneazaMana(fc, litera(), x, BAZA, U, { latime: 5, culoare: '#c9d6ea', dash: [2, 12] });
        deseneazaMana(fc, litera(), x, BAZA, U, { latime: CREION, culoare: '#1d2a4a', parte: Math.max(0.001, p) });
        ajutorMana(fc, litera(), x, BAZA, U, { sageti: false });
        const v = punctLa(p);
        if (v && p < 1) {
          fc.fillStyle = '#f59e0b';
          fc.strokeStyle = '#fff';
          fc.lineWidth = 4;
          fc.beginPath();
          fc.arc(x + v[0] * U, BAZA - v[1] * U, CREION * 0.9, 0, Math.PI * 2);
          fc.fill();
          fc.stroke();
        }
      } else {
        // umplere animată de sus în jos
        fc.font = FONT(U * 3.1);
        fc.textAlign = 'center';
        fc.textBaseline = 'alphabetic';
        fc.setLineDash([4, 12]);
        fc.lineCap = 'round';
        fc.lineWidth = 5;
        fc.strokeStyle = '#c9d6ea';
        fc.strokeText(litera(), W / 2, BAZA);
        const sus = BAZA - 2.6 * U;
        const jos = BAZA + 1.1 * U;
        const y = sus + (jos - sus) * p;
        fc.save();
        fc.beginPath();
        fc.rect(0, 0, W, y);
        fc.clip();
        fc.fillStyle = '#1d2a4a';
        fc.fillText(litera(), W / 2, BAZA);
        fc.restore();
        if (p < 1) {
          fc.strokeStyle = '#f59e0b';
          fc.lineWidth = 6;
          fc.setLineDash([]);
          fc.beginPath();
          fc.moveTo(W / 2 - 1.6 * U, y);
          fc.lineTo(W / 2 + 1.6 * U, y);
          fc.stroke();
        }
      }
      fc.restore();
      if (p < 1) anim = requestAnimationFrame(pas);
      else
        setTimeout(() => {
          if (s !== sesiune || !tabla.isConnected || !tabla.classList.contains('arata')) return;
          tabla.classList.remove('arata');
          redeseneaza();
        }, 700);
    };
    anim = requestAnimationFrame(pas);
  }

  // ---------- scrisul cu degetul
  let ultim = null;
  let degetul = null;
  const punct = (e) => {
    const r = cerneala.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  function linie(a, b) {
    kc.save();
    kc.scale(dpr, dpr);
    kc.strokeStyle = culoare;
    kc.lineWidth = mana() ? CREION : CREION_TIPAR;
    kc.lineCap = 'round';
    kc.lineJoin = 'round';
    kc.beginPath();
    kc.moveTo(...a);
    kc.lineTo(...b);
    kc.stroke();
    kc.restore();
  }
  cerneala.addEventListener('pointerdown', (e) => {
    if (degetul != null && degetul !== e.pointerId) return; // al doilea deget (sau palma) nu scrie
    e.preventDefault();
    if (tabla.classList.contains('arata')) (oprireAnimatie(), redeseneaza());
    degetul = e.pointerId;
    try {
      cerneala.setPointerCapture(e.pointerId);
    } catch {}
    ultim = punct(e);
    linie(ultim, ultim);
    if (rezultat.classList.contains('rau')) (rezultat.replaceChildren(), rezultat.classList.remove('rau'));
  });
  cerneala.addEventListener('pointermove', (e) => {
    if (!ultim || e.pointerId !== degetul) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents?.() || [e];
    for (const ev of evs.length ? evs : [e]) {
      const p = punct(ev);
      linie(ultim, p);
      ultim = p;
    }
  });
  const opreste = (e) => {
    if (e.pointerId !== degetul) return;
    ultim = null;
    degetul = null;
  };
  cerneala.addEventListener('pointerup', opreste);
  cerneala.addEventListener('pointercancel', opreste);
  cerneala.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---------- verificarea (ca la școală)
  function verifica() {
    const pas = 3 * Math.round(dpr);
    const m = model.getContext('2d').getImageData(0, 0, model.width, model.height).data;
    const k = kc.getImageData(0, 0, cerneala.width, cerneala.height).data;
    const toleranta = h('canvas', { width: model.width, height: model.height });
    const tc = toleranta.getContext('2d');
    deseneazaModel(tc, 'toleranta');
    const t = tc.getImageData(0, 0, toleranta.width, toleranta.height).data;
    let literaPx = 0;
    let acoperit = 0;
    let scrisPx = 0;
    let alaturi = 0;
    for (let y = 0; y < model.height; y += pas) {
      for (let x = 0; x < model.width; x += pas) {
        const i = (y * model.width + x) * 4 + 3;
        const inLitera = m[i] > 128;
        const cuCerneala = k[i] > 128;
        if (inLitera) {
          literaPx++;
          if (cuCerneala) acoperit++;
        }
        if (cuCerneala) {
          scrisPx++;
          if (t[i] <= 128) alaturi++;
        }
      }
    }
    const acoperire = literaPx ? acoperit / literaPx : 0;
    const peAlaturi = scrisPx ? alaturi / scrisPx : 1;
    const stele = !scrisPx ? 0 : acoperire >= 0.5 && peAlaturi <= 0.2 ? 3 : acoperire >= 0.35 && peAlaturi <= 0.25 ? 2 : acoperire >= 0.2 && peAlaturi <= 0.5 ? 1 : 0;
    return { acoperire, peAlaturi, stele, gol: !scrisPx };
  }


  async function laVerifica() {
    if (blocat) return;
    const r = verifica();
    tabla.dataset.acoperire = r.acoperire.toFixed(2);
    tabla.dataset.alaturi = r.peAlaturi.toFixed(2);
    tabla.dataset.stele = String(r.stele);
    if (!r.stele) {
      rezultat.classList.add('rau');
      rezultat.replaceChildren(h('div', { class: 'f-scr-indemn' }, r.gol ? 'Scrie întâi litera cu degetul, pe linia punctată. ☝️' : MESAJE[0]));
      ctx.sunet?.('gresit');
      tabla.classList.remove('clatina');
      void tabla.offsetWidth;
      tabla.classList.add('clatina');
      if (!r.gol) ctx.spune?.('Mai încearcă! Urmărește linia punctată.')?.catch?.(() => {});
      return;
    }
    blocat = true;
    const s = sesiune;
    const l = litera();
    const set = setul;
    rezultat.classList.remove('rau');
    rezultat.replaceChildren(h('div', { class: 'f-scr-stele' }, '⭐'.repeat(r.stele) + '☆'.repeat(3 - r.stele)), h('div', {}, MESAJE[r.stele]));
    stare.gata[l] = Math.max(stare.gata[l] || 0, r.stele);
    salveazaStare();
    deseneazaProgres();
    try {
      ctx.confetti?.();
    } catch {}
    ctx.sunet?.(r.stele === 3 ? 'fanfara' : 'corect');
    try {
      ctx.gata?.({ set, litera: l, scor: r.stele });
    } catch {}
    const vorba = Promise.resolve(ctx.spune?.('Bravo!')).catch(() => {});
    await Promise.all([new Promise((ok) => setTimeout(ok, 1700)), Promise.race([vorba, new Promise((ok) => setTimeout(ok, 3500))])]);
    if (s !== sesiune || !tabla.isConnected) return;
    // următoarea literă nereușită încă; dacă le-a făcut pe toate, mergem pur și simplu mai departe
    const toate = lista.every((x) => stare.gata[x]);
    let urm = (index + 1) % lista.length;
    if (!toate) while (stare.gata[lista[urm]]) urm = (urm + 1) % lista.length;
    mergiLa(urm, { felicitare: toate && lista.length > 0 && !stare.felicitat ? set : null });
  }

  // ---------- capul de literă: exemplul, „Ascultă”, „Arată-mi cum”
  const exemplu = h('div', { class: 'f-scr-exemplu' });
  const spuneLitera = () => Promise.resolve(ctx.spune?.(textVorbit(setul, litera()))).catch(() => {});

  function deseneazaExemplu() {
    const l = litera();
    if (setul === 'cifre') {
      const n = Number(l);
      exemplu.replaceChildren(
        h('div', { class: 'f-scr-ic', style: { fontSize: n <= 3 ? '' : n <= 6 ? '1.45rem' : '1.15rem' } }, n === 0 ? '🫙' : '🍎'.repeat(n)),
        h('div', { class: 'f-scr-text' }, h('b', {}, l), ` · ${MERE[n]}`),
      );
      return;
    }
    const ex = EXEMPLE[l.toLowerCase()];
    const cuvant = ex ? (setul === 'mici' ? ex[1].toLowerCase() : ex[1]) : '';
    exemplu.replaceChildren(
      h('div', { class: 'f-scr-ic' }, ex ? ex[0] : '✍️'),
      h('div', { class: 'f-scr-text' }, h('b', {}, l), ex ? ` ca în ${cuvant}` : ''),
    );
  }

  // ---------- progresul: puncte și grila de litere
  const puncteEl = h('div', { class: 'f-scr-puncte', 'aria-hidden': 'true' });
  const grila = h('div', { class: 'f-scr-grila' });
  const subtitlu = h('small', {});
  const titluGrila = h('h2', {});

  function deseneazaProgres() {
    const facute = lista.filter((x) => stare.gata[x]).length;
    subtitlu.textContent = `${NUME_SET[setul]} · ${facute} din ${lista.length} ⭐`;
    titluGrila.textContent = setul === 'cifre' ? '🔢 Alege cifra' : '🔤 Alege litera';
    puncteEl.replaceChildren(...lista.map((x, i) => h('span', { class: `${stare.gata[x] ? 'facut' : ''} ${i === index ? 'acum' : ''}` })));
    grila.replaceChildren(
      ...lista.map((x, i) =>
        h('button', { class: `f-scr-celula ${stare.gata[x] ? 'facut' : ''} ${i === index ? 'acum' : ''}`, 'aria-label': `${x}${stare.gata[x] ? ', reușită' : ''}`, onclick: () => mergiLa(i) },
          x, stare.gata[x] ? h('i', {}, '⭐') : null)),
    );
  }

  function mergiLa(i, { felicitare = null, fara_voce = false } = {}) {
    sesiune++;
    blocat = false;
    oprireAnimatie();
    index = (i + lista.length) % lista.length;
    salveazaStare();
    const mc = model.getContext('2d');
    mc.clearRect(0, 0, model.width, model.height);
    deseneazaModel(mc, 'masca');
    kc.clearRect(0, 0, cerneala.width, cerneala.height);
    rezultat.classList.remove('rau');
    rezultat.replaceChildren();
    delete tabla.dataset.stele;
    if (felicitare) {
      stare.felicitat = true;
      salveazaStare();
      rezultat.replaceChildren(h('div', { class: 'f-scr-stele' }, '🏆'), h('div', {}, `Ai scris toate: ${NUME_SET[felicitare].toLowerCase()}! Bravo!`));
    }
    deseneazaExemplu();
    deseneazaProgres();
    redeseneaza();
    if (!fara_voce) spuneLitera();
    const s = sesiune;
    setTimeout(() => s === sesiune && tabla.isConnected && aratamiCum(), 500);
  }

  // ---------- alegerile: setul, de mână / de tipar, ajutorul, culoarea
  const file = h('div', { class: 'f-scr-file', role: 'tablist' });
  function deseneazaFile() {
    file.replaceChildren(
      ...[['mari', 'A B C'], ['mici', 'a b c'], ['cifre', '1 2 3']].map(([id, ic]) =>
        h('button', { class: `f-scr-fila ${setul === id ? 'aleasa' : ''}`, role: 'tab', 'aria-selected': String(setul === id), 'data-set': id, onclick: () => alegeSet(id) }, h('b', {}, ic), h('span', {}, NUME_SET[id]))),
    );
  }
  function alegeSet(id) {
    if (id === setul) return;
    setul = id;
    lista = SETURI[id];
    stare = citeste(c, id, { i: 0, gata: {} });
    index = Math.min(Math.max(0, Number(stare.i) || 0), lista.length - 1);
    salveazaAlegeri();
    deseneazaFile();
    mergiLa(index);
  }

  const optiuni = h('div', { class: 'f-scr-optiuni' });
  function deseneazaOptiuni() {
    optiuni.replaceChildren(...[
      potMana
        ? h('div', { class: 'f-scr-grup' },
          ...[['mana', '✍️ De mână'], ['tipar', '🔤 De tipar']].map(([id, txt]) =>
            h('button', { class: `f-scr-chip ${scris === id ? 'ales' : ''}`, 'data-scris': id, onclick: () => { if (scris === id) return; scris = id; salveazaAlegeri(); deseneazaOptiuni(); mergiLa(index, { fara_voce: true }); } }, txt)))
        : null,
      h('div', { class: 'f-scr-grup' },
        ...[['plin', 'Model plin'], ['punctat', 'Punctat'], ['fara', 'Fără']].map(([id, txt]) =>
          h('button', { class: `f-scr-chip ${ghid === id ? 'ales' : ''}`, 'data-ghid': id, onclick: () => { ghid = id; salveazaAlegeri(); deseneazaOptiuni(); oprireAnimatie(); redeseneaza(); } }, txt))),
      h('div', { class: 'f-scr-grup' },
        ...CULORI.map((cul) => h('button', { class: `f-scr-culoare ${cul === culoare ? 'aleasa' : ''}`, style: { '--c': cul }, 'aria-label': 'Culoarea creionului', onclick: () => { culoare = cul; salveazaAlegeri(); deseneazaOptiuni(); } }))),
    ].filter(Boolean));
  }

  const sterge = () => {
    if (blocat) return;
    kc.clearRect(0, 0, cerneala.width, cerneala.height);
    rezultat.classList.remove('rau');
    rezultat.replaceChildren();
    ctx.sunet?.('pop');
  };

  const iesi = () => {
    sesiune++;
    oprireAnimatie();
    ctx.inapoi?.();
  };

  // fontul literelor de tipar trebuie să fie gata înainte de a desena masca
  try {
    await Promise.race([document.fonts?.ready, new Promise((ok) => setTimeout(ok, 1500))]);
  } catch {}

  deseneazaFile();
  deseneazaOptiuni();

  ctx.pagina(
    h('div', { class: 'f-bara' },
      h('button', { class: 'btn-mic', title: 'Înapoi', onclick: iesi }, '←'),
      h('div', { class: 'nume' }, '✍️ Scriem', subtitlu)),
    file,
    ctx.card(
      h('div', { class: 'f-scr-cap' },
        exemplu,
        h('div', { class: 'f-scr-ajutoare' },
          h('button', { class: 'f-scr-rotund', title: 'Ascultă', 'aria-label': 'Ascultă', onclick: spuneLitera }, '🔊'),
          h('button', { class: 'f-scr-rotund', title: 'Arată-mi cum', 'aria-label': 'Arată-mi cum', onclick: aratamiCum }, '▶'))),
      tabla,
      h('div', { class: 'f-scr-butoane' },
        h('button', { class: 'f-btn alb', 'aria-label': 'Litera de dinainte', onclick: () => mergiLa(index - 1) }, '◀'),
        h('button', { class: 'f-btn alb', 'aria-label': 'Șterge', onclick: sterge }, '🧽', h('span', { class: 'f-scr-txt' }, ' Șterge')),
        h('button', { class: 'f-btn f-scr-verifica', onclick: laVerifica }, '✅ Verifică'),
        h('button', { class: 'f-btn alb', 'aria-label': 'Litera următoare', onclick: () => mergiLa(index + 1) }, '▶')),
      puncteEl,
      optiuni),
    ctx.card(titluGrila, h('p', { class: 'f-mic' }, 'Ce ai scris bine are o steluță. Apasă pe oricare ca s-o scrii.'), grila),
  );

  mergiLa(index);
}
