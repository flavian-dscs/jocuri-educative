// „Scriem”: copiii urmăresc cu degetul (sau cu mouse-ul) litera ori cifra mare de pe tablă / tabletă.
// La „Verifică” comparăm desenul cu modelul: cât din literă e acoperit și cât s-a scris pe alături. Totul rămâne în browser.
import { citeste as citesteVoce } from '../voce.js';
import { arataSfatVoce } from './povesti.js';
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';
import { sunet, confetti } from '../sunete.js';
import { deseneaza as deseneazaMana, ajutor as ajutorMana, latimeGlifa, GLIFE } from '../cursiv.js';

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

  // pagina 1: sus modelul cu punctul de pornire și săgețile, jos litera mare de urmărit
  // pagina 2: două rânduri mari de caiet, cu modelul la început și loc de scris de mai multe ori
  let scris = 'mana';
  let pagina = 1;
  let W = 900;
  let H = 640;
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
  let animatie = 1; // cât din model s-a desenat (pentru „Arată-mi cum”)

  // rândul de sus (model) și zona mare (pagina 1)
  const SUS = { u: 58, baza: 150, x: 40 };
  const JOS = { u: 128, baza: 540, sus: 250 };
  const mana = () => scris === 'mana' && GLIFE[litera()];

  function pregateste() {
    W = pagina === 1 ? 900 : 1100;
    H = pagina === 1 ? 700 : 1000;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const cv of [panza, model, cerneala]) {
      cv.width = W * dpr;
      cv.height = H * dpr;
    }
    panza.style.aspectRatio = `${W} / ${H}`;
    potriveste();
    marime = 400;
    creion = pagina === 1 ? 15 : 13;
  }

  const litera = () => lista[index];
  const yTipar = () => JOS.baza;
  const xMare = () => W / 2 - (latimeGlifa(litera()) * JOS.u) / 2;

  function deseneazaModel(cx, stil) {
    cx.save();
    cx.scale(dpr, dpr);
    if (mana()) {
      const x = xMare();
      if (stil === 'masca') deseneazaMana(cx, litera(), x, JOS.baza, JOS.u, { latime: creion, culoare: '#000' });
      else if (stil === 'toleranta') deseneazaMana(cx, litera(), x, JOS.baza, JOS.u, { latime: creion * 2.4, culoare: '#000' });
      else if (stil === 'plin') {
        deseneazaMana(cx, litera(), x, JOS.baza, JOS.u, { latime: creion * 1.7, culoare: '#e7eef8' });
        deseneazaMana(cx, litera(), x, JOS.baza, JOS.u, { latime: 3, culoare: '#9fb6d6', dash: [10, 10] });
        ajutorMana(cx, litera(), x, JOS.baza, JOS.u, { sageti: false, marime: 1.1 });
      } else if (stil === 'punctat') {
        deseneazaMana(cx, litera(), x, JOS.baza, JOS.u, { latime: 5, culoare: '#9fb6d6', dash: [2, 12] });
        ajutorMana(cx, litera(), x, JOS.baza, JOS.u, { sageti: false, marime: 1.1 });
      }
      cx.restore();
      return;
    }
    cx.font = FONT(marime);
    cx.textAlign = 'center';
    cx.textBaseline = 'alphabetic';
    const y = yTipar();
    if (stil === 'masca') {
      cx.fillStyle = '#000';
      cx.fillText(litera(), W / 2, y);
    } else if (stil === 'toleranta') {
      cx.lineJoin = 'round';
      cx.lineWidth = creion * 1.2;
      cx.fillText(litera(), W / 2, y);
      cx.strokeText(litera(), W / 2, y);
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

  // liniatura de caiet: linia de jos (roșie), mijloc, sus și sub rând
  function rand(baza, u, x1 = 20, x2 = W - 20) {
    const linii = [[baza, '#e4572e', 2], [baza - u, '#b7c7e0', 1.5], [baza - 2 * u, '#b7c7e0', 1.5], [baza + u, '#dfe7f3', 1.5]];
    for (const [y, cul, l] of linii) {
      ctx.strokeStyle = cul;
      ctx.lineWidth = l;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.stroke();
    }
  }

  // modelul complet, cu săgeți (și animația „Arată-mi cum”)
  function modelCuSageti(x, baza, u) {
    if (mana()) {
      deseneazaMana(ctx, litera(), x, baza, u, { latime: Math.max(5, u * 0.12), culoare: '#1d2a4a', parte: animatie });
      if (animatie >= 1) ajutorMana(ctx, litera(), x, baza, u);
      else ajutorMana(ctx, litera(), x, baza, u, { sageti: false });
      return latimeGlifa(litera()) * u;
    }
    ctx.font = FONT(u * 3.1);
    ctx.fillStyle = '#1d2a4a';
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.fillText(litera(), x, baza);
    return ctx.measureText(litera()).width;
  }

  function liniatura() {
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, W, H);
    if (pagina === 1) {
      // rândul de sus: modelul
      rand(SUS.baza, SUS.u);
      const w = modelCuSageti(SUS.x, SUS.baza, SUS.u);
      // copii punctate pe rândul de sus, ca în caiet
      if (mana()) {
        let x = SUS.x + w + SUS.u * 0.5;
        for (let i = 0; i < 2; i++) {
          deseneazaMana(ctx, litera(), x, SUS.baza, SUS.u, { latime: 3, culoare: '#9fb6d6', dash: [2, 8] });
          x += latimeGlifa(litera()) * SUS.u + SUS.u * 0.4;
        }
        ctx.fillStyle = '#4a5a78';
        ctx.font = '700 20px Nunito, Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const tx = Math.max(x + 10, 430);
        ctx.fillText('🟢 Pornește de la punctul verde', tx, SUS.baza - SUS.u * 1.35);
        ctx.fillText('➜ și mergi pe unde arată săgețile', tx, SUS.baza - SUS.u * 0.55);
      }
      ctx.strokeStyle = '#d7e2f1';
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, JOS.sus - 18);
      ctx.lineTo(W - 20, JOS.sus - 18);
      ctx.stroke();
      ctx.setLineDash([]);
      rand(JOS.baza, JOS.u);
    } else {
      // pagina 2: două rânduri mari, modelul la început, apoi copii punctate și loc liber
      const u = 130;
      [330, 810].forEach((baza, r) => {
        rand(baza, u);
        let x = 40;
        const w0 = modelCuSageti(x, baza, u);
        x += w0 + u * 0.45;
        const copii = r === 0 ? 3 : 1;
        for (let i = 0; i < copii; i++) {
          if (mana()) deseneazaMana(ctx, litera(), x, baza, u, { latime: 4, culoare: '#9fb6d6', dash: [2, 10] });
          else {
            ctx.save();
            ctx.font = FONT(u * 3.1);
            ctx.setLineDash([3, 10]);
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#9fb6d6';
            ctx.strokeText(litera(), x, baza);
            ctx.restore();
          }
          x += w0 + u * 0.45;
        }
      });
    }
    ctx.restore();
  }

  function redeseneaza() {
    ctx.clearRect(0, 0, panza.width, panza.height);
    liniatura();
    if (pagina === 1 && ghid !== 'fara') deseneazaModel(ctx, ghid);
    ctx.drawImage(cerneala, 0, 0);
  }

  let anim = 0;
  function aratamiCum() {
    if (!mana()) return;
    cancelAnimationFrame(anim);
    const t0 = performance.now();
    const durata = 900 + 900 * GLIFE[litera()].s.length + 500 * latimeGlifa(litera());
    const pas = (t) => {
      animatie = Math.min(1, (t - t0) / durata);
      redeseneaza();
      if (animatie < 1) anim = requestAnimationFrame(pas);
    };
    anim = requestAnimationFrame(pas);
  }

  function noua() {
    cancelAnimationFrame(anim);
    animatie = 1;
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
    btnVerifica.style.display = pagina === 1 ? '' : 'none';
    btnPagina.textContent = pagina === 1 ? '📄 Pagina 2: scriu mai mult' : '📄 Înapoi la pagina 1';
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
    // modelul „lărgit”: cât de departe de literă mai e voie să scrii
    const toleranta = h('canvas', { width: model.width, height: model.height });
    const tc = toleranta.getContext('2d');
    deseneazaModel(tc, 'toleranta');
    const t = tc.getImageData(0, 0, toleranta.width, toleranta.height).data;
    const y0 = Math.round((JOS.sus - 18) * dpr); // rândul de sus (modelul) nu se verifică
    let litereaPx = 0;
    let acoperit = 0;
    let scris = 0;
    let alaturi = 0;
    for (let y = y0; y < model.height; y += pas) {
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
    const l = litera();
    citesteVoce([/\d/.test(l) ? `cifra ${l}` : `litera ${l.toLowerCase()}${EXEMPLE[l.toLowerCase()] ? `, ca în ${EXEMPLE[l.toLowerCase()][1]}` : ''}`], { onEroare: arataSfatVoce });
  };

  function deseneazaFile() {
    file.replaceChildren(
      ...[['mari', 'A B C', 'Litere mari'], ['mici', 'a b c', 'Litere mici'], ['cifre', '1 2 3', 'Cifre']].map(([id, ic, nume]) =>
        h('button', { class: `unelte-fila ${setul === id ? 'aleasa' : ''}`, onclick: () => ((setul = id), (lista = { mari: MARI, mici: MICI, cifre: CIFRE }[id]), (index = 0), deseneazaFile(), noua()) }, h('span', {}, ic), nume)),
      h('span', { class: 'scriem-sep' }),
      ...[['mana', '✍️', 'De mână (ca la școală)'], ['tipar', '🔤', 'De tipar']].map(([id, ic, nume]) =>
        h('button', { class: `unelte-fila ${scris === id ? 'aleasa' : ''}`, onclick: () => ((scris = id), deseneazaFile(), noua()) }, h('span', {}, ic), nume)),
    );
  }

  function schimbaPagina() {
    pagina = pagina === 1 ? 2 : 1;
    pregateste();
    sunet('pagina');
    noua();
    panza.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  const btnCuloare = CULORI.map((cul) => h('button', { class: `scriem-culoare ${cul === culoare ? 'aleasa' : ''}`, style: { background: cul }, title: 'Culoarea creionului', onclick: (e) => { culoare = cul; btnCuloare.forEach((b) => b.classList.remove('aleasa')); e.currentTarget.classList.add('aleasa'); } }));
  const ghidSel = h('select', { onchange: (e) => ((ghid = e.target.value), redeseneaza()) },
    h('option', { value: 'plin' }, 'Model plin'), h('option', { value: 'punctat' }, 'Model punctat'), h('option', { value: 'fara' }, 'Fără model'));
  const btnVerifica = h('button', { class: 'btn btn-accent btn-lg', onclick: arataRezultat }, '✅ Verifică');
  const btnPagina = h('button', { class: 'btn btn-lg', onclick: schimbaPagina }, '');

  // foaia ia cât loc rămâne sub ea pe ecran, ca butoanele de dedesubt („Verifică”, „Următoarea ▶”) să se vadă fără derulare
  function potriveste() {
    const cutie = document.fullscreenElement || null;
    const sus = panza.isConnected ? panza.getBoundingClientRect().top + (cutie ? cutie.scrollTop : window.scrollY) : 330;
    const jos = (panza.nextElementSibling?.offsetHeight || 64) + 30; // rândul de butoane (pe un ecran mai îngust are două rânduri)
    const loc = Math.max(320, window.innerHeight - sus - jos - (document.querySelector('.demo-bara') ? 56 : 0));
    panza.style.width = `min(100%, ${Math.round((loc * W) / H)}px)`;
  }
  const laEcran = () => setTimeout(laSchimbare, 60);
  const laSchimbare = () => (panza.isConnected ? potriveste() : (window.removeEventListener('resize', laSchimbare), document.removeEventListener('fullscreenchange', laEcran)));
  window.addEventListener('resize', laSchimbare);
  document.addEventListener('fullscreenchange', laEcran);
  const candApare = () => (panza.isConnected ? potriveste() : requestAnimationFrame(candApare));
  requestAnimationFrame(candApare);

  pregateste();
  deseneazaFile();
  noua();

  const ecran = h('div', { class: 'scriem-pagina' },
    pageHead('✍️ Scriem literele și cifrele', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Scriem' }],
      sub: 'Sus vezi de unde pornești (punctul verde) și încotro mergi (săgețile). Scrieți cu degetul litera sau cifra de pe ecran, apoi apăsați „Verifică”.',
      actions: [h('button', { class: 'btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.().catch(() => {})) }, '⛶ Ecran întreg')],
    }),
    file,
    sir,
    h('div', { class: 'scriem-zona' },
      h('div', { class: 'scriem-stanga' },
        exemplu,
        h('button', { class: 'btn btn-lg', onclick: spune }, '🔊 Ascultă'),
        h('button', { class: 'btn btn-lg', onclick: aratamiCum }, '▶ Arată-mi cum'),
        h('div', { class: 'scriem-culori' }, btnCuloare),
        h('label', { class: 'small' }, 'Ajutor: ', ghidSel),
        rezultat),
      h('div', { class: 'scriem-centru' },
        panza,
        h('div', { class: 'scriem-butoane' },
          h('button', { class: 'btn btn-lg', onclick: () => ((index = (index - 1 + lista.length) % lista.length), noua()) }, '◀'),
          h('button', { class: 'btn btn-lg', onclick: () => (sunet('pop'), noua()) }, '🧽 Șterge'),
          btnVerifica,
          btnPagina,
          h('button', { class: 'btn btn-primary btn-lg', onclick: () => ((index = (index + 1) % lista.length), sunet('pagina'), noua()) }, 'Următoarea ▶')))));
  return ecran;
}
