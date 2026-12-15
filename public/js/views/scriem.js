// „Scriem”: copiii urmăresc cu degetul (sau cu mouse-ul) litera ori cifra mare de pe tablă / tabletă.
// La „Verifică” comparăm desenul cu modelul: cât din literă e acoperit și cât s-a scris pe alături. Totul rămâne în browser.
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';
import { sunet, confetti } from '../sunete.js';

const MARI = 'A Ă Â B C D E F G H I Î J K L M N O P R S Ș T Ț U V X Z'.split(' ');
const MICI = MARI.map((l) => l.toLowerCase());
const CIFRE = '0 1 2 3 4 5 6 7 8 9'.split(' ');
const EXEMPLE = {
  a: ['🐝', 'Albină'], ă: ['🦆', 'Rață'], â: ['✋', 'Mână'], b: ['🍌', 'Banană'], c: ['🐴', 'Cal'], d: ['🐬', 'Delfin'], e: ['🐘', 'Elefant'],
  f: ['🌸', 'Floare'], g: ['🦒', 'Girafă'], h: ['🗺️', 'Hartă'], i: ['🦔', 'Arici'], î: ['🍦', 'Înghețată'], j: ['🧸', 'Jucărie'], k: ['🥝', 'Kiwi'],
  l: ['🦁', 'Leu'], m: ['🍎', 'Măr'], n: ['☁️', 'Nor'], o: ['🥚', 'Ou'], p: ['🐟', 'Pește'], r: ['🦆', 'Rață'], s: ['☀️', 'Soare'],
  ș: ['🐭', 'Șoarece'], t: ['🚂', 'Tren'], ț: ['🐢', 'Țestoasă'], u: ['🐻', 'Urs'], v: ['🐮', 'Vacă'], x: ['🎹', 'Xilofon'], z: ['🦓', 'Zebră'],
};
const CULORI = ['#2a6fdb', '#e4572e', '#3aa55b', '#a35bd6'];
const FONT = (px) => `800 ${px}px "Nunito", "Segoe UI", Arial, sans-serif`;

export async function scriemPagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  let setul = c.grade <= 1 ? 'mari' : 'mici';
  let lista = { mari: MARI, mici: MICI, cifre: CIFRE }[setul];
  let index = 0;
  let culoare = CULORI[0];
  let ghid = 'plin';

  const W = 720;
  const H = 560;
  const panza = h('canvas', { class: 'scriem-panza' });
  const ctx = panza.getContext('2d');
  const model = h('canvas'); // litera singură, pentru verificare
  const cerneala = h('canvas'); // doar ce a scris copilul
  const rezultat = h('div', { class: 'scriem-rezultat' });
  const exemplu = h('div', { class: 'scriem-exemplu' });
  const file = h('div', { class: 'scriem-file' });
  const sir = h('div', { class: 'scriem-sir' });
  let dpr = 1;
  let marime = 0;
  let creion = 0;

  function pregateste() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const cv of [panza, model, cerneala]) {
      cv.width = W * dpr;
      cv.height = H * dpr;
    }
    marime = H * 0.78;
    creion = Math.round(marime * 0.09);
  }

  const litera = () => lista[index];
  function deseneazaModel(cx, stil) {
    cx.save();
    cx.scale(dpr, dpr);
    cx.font = FONT(marime);
    cx.textAlign = 'center';
    cx.textBaseline = 'alphabetic';
    const y = H * 0.8;
    if (stil === 'masca') {
      cx.fillStyle = '#000';
      cx.fillText(litera(), W / 2, y);
    } else if (stil === 'plin') {
      cx.fillStyle = '#e7eef8';
      cx.fillText(litera(), W / 2, y);
      cx.setLineDash([10, 10]);
      cx.lineWidth = 3;
      cx.strokeStyle = '#9fb6d6';
      cx.strokeText(litera(), W / 2, y);
    } else if (stil === 'punctat') {
      cx.setLineDash([4, 12]);
      cx.lineCap = 'round';
      cx.lineWidth = 5;
      cx.strokeStyle = '#9fb6d6';
      cx.strokeText(litera(), W / 2, y);
    }
    cx.restore();
  }

  function liniatura() {
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, W, H);
    const linii = [[H * 0.8, '#e4572e', 2], [H * 0.8 - marime * 0.53, '#b7c7e0', 1.5], [H * 0.8 - marime * 0.73, '#b7c7e0', 1.5]];
    for (const [y, cul, l] of linii) {
      ctx.strokeStyle = cul;
      ctx.lineWidth = l;
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(W - 20, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function redeseneaza() {
    ctx.clearRect(0, 0, panza.width, panza.height);
    liniatura();
    if (ghid !== 'fara') deseneazaModel(ctx, ghid);
    ctx.drawImage(cerneala, 0, 0);
  }

  function noua() {
    const mc = model.getContext('2d');
    mc.clearRect(0, 0, model.width, model.height);
    deseneazaModel(mc, 'masca');
    cerneala.getContext('2d').clearRect(0, 0, cerneala.width, cerneala.height);
    rezultat.replaceChildren();
    const l = litera().toLowerCase();
    const ex = EXEMPLE[l];
    exemplu.replaceChildren(
      /\d/.test(l)
        ? h('div', {}, h('div', { class: 'scriem-ex-ic' }, l === '0' ? '🫙' : '🍎'.repeat(Number(l))), h('div', {}, l === '0' ? 'Zero: nimic în borcan' : `${l} ${Number(l) === 1 ? 'măr' : 'mere'}`))
        : ex ? h('div', {}, h('div', { class: 'scriem-ex-ic' }, ex[0]), h('div', {}, ex[1])) : null,
    );
    sir.replaceChildren(...lista.map((x, i) => h('button', { class: `scriem-mic ${i === index ? 'ales' : ''}`, onclick: () => ((index = i), noua()) }, x)));
    redeseneaza();
  }

  // ---------- scrisul ----------
  let ultim = null;
  const punct = (e) => {
    const r = panza.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  function linie(a, b) {
    const cx = cerneala.getContext('2d');
    cx.save();
    cx.scale(dpr, dpr);
    cx.strokeStyle = culoare;
    cx.lineWidth = creion;
    cx.lineCap = 'round';
    cx.lineJoin = 'round';
    cx.beginPath();
    cx.moveTo(...a);
    cx.lineTo(...b);
    cx.stroke();
    cx.restore();
  }
  panza.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    panza.setPointerCapture(e.pointerId);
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

  // ---------- verificarea ----------
  function verifica() {
    const pas = 3 * Math.round(dpr); // nu e nevoie de fiecare pixel
    const m = model.getContext('2d').getImageData(0, 0, model.width, model.height).data;
    const k = cerneala.getContext('2d').getImageData(0, 0, cerneala.width, cerneala.height).data;
    // modelul „lărgit”: cât de departe de literă mai e voie să scrii (jumătate de creion)
    const toleranta = h('canvas', { width: model.width, height: model.height });
    const tc = toleranta.getContext('2d');
    tc.save();
    tc.scale(dpr, dpr);
    tc.font = FONT(marime);
    tc.textAlign = 'center';
    tc.lineJoin = 'round';
    tc.lineWidth = creion * 1.2;
    tc.fillText(litera(), W / 2, H * 0.8);
    tc.strokeText(litera(), W / 2, H * 0.8);
    tc.restore();
    const t = tc.getImageData(0, 0, toleranta.width, toleranta.height).data;
    let litereaPx = 0;
    let acoperit = 0;
    let scris = 0;
    let alaturi = 0;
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
    return { acoperire, pe_alaturi, stele: !scris ? 0 : acoperire >= 0.5 && pe_alaturi <= 0.2 ? 3 : acoperire >= 0.35 && pe_alaturi <= 0.25 ? 2 : acoperire >= 0.2 && pe_alaturi <= 0.5 ? 1 : 0 };
  }

  function arataRezultat() {
    const r = verifica();
    panza.dataset.acoperire = r.acoperire.toFixed(2);
    panza.dataset.alaturi = r.pe_alaturi.toFixed(2);
    const mesaj = ['Mai încearcă o dată! Urmărește litera de la început. 🙂', 'Bun început! Mai acoperă puțin din literă.', 'Foarte bine! 👏', 'Perfect! Ești un scriitor adevărat! 🏆'][r.stele];
    rezultat.replaceChildren(h('div', { class: 'scriem-stele' }, '⭐'.repeat(r.stele) + '☆'.repeat(3 - r.stele)), h('div', {}, mesaj));
    if (r.stele === 3) (sunet('fanfara'), confetti(50));
    else sunet(r.stele ? 'corect' : 'gresit');
  }

  const spune = () => {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const l = litera();
    const u = new SpeechSynthesisUtterance(/\d/.test(l) ? `cifra ${l}` : `litera ${l.toLowerCase()}${EXEMPLE[l.toLowerCase()] ? `, ca în ${EXEMPLE[l.toLowerCase()][1]}` : ''}`);
    u.lang = 'ro-RO';
    const v = speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith('ro'));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  };

  function deseneazaFile() {
    file.replaceChildren(...[['mari', 'A B C', 'Litere mari'], ['mici', 'a b c', 'Litere mici'], ['cifre', '1 2 3', 'Cifre']].map(([id, ic, nume]) =>
      h('button', { class: `unelte-fila ${setul === id ? 'aleasa' : ''}`, onclick: () => ((setul = id), (lista = { mari: MARI, mici: MICI, cifre: CIFRE }[id]), (index = 0), deseneazaFile(), noua()) }, h('span', {}, ic), nume)));
  }

  const btnCuloare = CULORI.map((cul) => h('button', { class: `scriem-culoare ${cul === culoare ? 'aleasa' : ''}`, style: { background: cul }, title: 'Culoarea creionului', onclick: (e) => { culoare = cul; btnCuloare.forEach((b) => b.classList.remove('aleasa')); e.currentTarget.classList.add('aleasa'); } }));
  const ghidSel = h('select', { onchange: (e) => ((ghid = e.target.value), redeseneaza()) },
    h('option', { value: 'plin' }, 'Model plin'), h('option', { value: 'punctat' }, 'Model punctat'), h('option', { value: 'fara' }, 'Fără model'));

  pregateste();
  deseneazaFile();
  noua();

  const pagina = h('div', { class: 'scriem-pagina' },
    pageHead('✍️ Scriem literele și cifrele', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Scriem' }],
      sub: 'Urmărește litera cu degetul pe tablă sau pe tabletă, apoi apasă „Verifică”.',
      actions: [h('button', { class: 'btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : pagina.requestFullscreen?.().catch(() => {})) }, '⛶ Ecran întreg')],
    }),
    file,
    sir,
    h('div', { class: 'scriem-zona' },
      h('div', { class: 'scriem-stanga' },
        exemplu,
        h('button', { class: 'btn btn-lg', onclick: spune }, '🔊 Ascultă'),
        h('div', { class: 'scriem-culori' }, btnCuloare),
        h('label', { class: 'small' }, 'Ajutor: ', ghidSel),
        rezultat),
      h('div', { class: 'scriem-centru' },
        panza,
        h('div', { class: 'scriem-butoane' },
          h('button', { class: 'btn btn-lg', onclick: () => ((index = (index - 1 + lista.length) % lista.length), noua()) }, '◀'),
          h('button', { class: 'btn btn-lg', onclick: () => (sunet('pop'), noua()) }, '🧽 Șterge'),
          h('button', { class: 'btn btn-accent btn-lg', onclick: arataRezultat }, '✅ Verifică'),
          h('button', { class: 'btn btn-primary btn-lg', onclick: () => ((index = (index + 1) % lista.length), sunet('pagina'), noua()) }, 'Următoarea ▶')))));
  return pagina;
}
