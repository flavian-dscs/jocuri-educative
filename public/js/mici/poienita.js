// 🌼 Poienița lui Kooli și 📒 Albumul cu descoperiri (Acasă 3–6 ani; docs/analiza-piata/jocuri-3-6.md, #1 și #2).
// O poieniță liniștită care se umple încet: după activitățile terminate apare uneori ceva nou (o floare, un copac care
// crește, un animal, iazul cu rațele, casa lui Kooli…). Ce apare alege aplicația (server/poienita.js); unele lucruri
// le pune copilul unde vrea. Nimic nu se ofilește și nimic nu dispare; o zi lipsă nu schimbă nimic.
// Atingi un lucru: se mișcă puțin, iar Kooli îi spune numele (doar cuvinte deja înregistrate) și se aude sunetul lui.
// Lucrurile care nu sunt fixe se pot muta cu degetul. Anotimpul urmează luna din calendar.
// Ușor pentru telefoanele slabe: emoji și CSS, fără canvas sau WebGL; animațiile se opresc la „mișcare redusă”.
// 📒 Albumul: fiecare lucru e un abțibild pe pagina lui (Flori, Animale, Copaci, Casa lui Kooli…), fără „12 din 20”;
// sub abțibild, pentru părinte: ce e și când a apărut („A apărut când ai ascultat povestea…”).
import { h } from '../ui.js';
import { SPUNE } from './date.mjs';
import { spune, sunet, ton, opreste } from './voce.js';

const PARTICULE = { iarna: '❄️', toamna: '🍂', primavara: '🌸', vara: '' };
const pauza = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Cât de mare se vede un lucru: mai mare în față (jos), mai mic spre orizont. */
function scara(e) {
  if (e.zona === 'cer') return e.marime;
  return e.marime * (0.72 + Math.max(0, Math.min(1, (e.y - 44) / 52)) * 0.55);
}

/** Trei locuri libere pe iarbă, depărtate între ele (copilul alege unde pune lucrul nou). */
function locuriLibere(ocupate, n = 3) {
  const libere = [];
  for (let y = 52; y <= 92; y += 8) {
    for (let x = 12; x <= 88; x += 9.5) {
      const peIaz = ((x - 26) / 28) ** 2 + ((y - 88) / 9) ** 2 < 1;
      const laCasa = x > 70 && y < 66;
      if (peIaz || laCasa) continue;
      if (ocupate.some((o) => Math.hypot(o.x - x, (o.y - y) * 1.3) < 9)) continue;
      libere.push({ x, y });
    }
  }
  if (!libere.length) return [{ x: 50, y: 70 }, { x: 30, y: 90 }, { x: 70, y: 90 }].slice(0, n);
  const ales = [libere[Math.floor(Math.random() * libere.length)]];
  while (ales.length < n && ales.length < libere.length) {
    let cel = null;
    let dist = -1;
    for (const l of libere) {
      const d = Math.min(...ales.map((a) => Math.hypot(a.x - l.x, a.y - l.y)));
      if (d > dist) (dist = d), (cel = l);
    }
    ales.push(cel);
  }
  return ales;
}

export async function poienitaEcran(loc, o) {
  loc.replaceChildren(h('div', { class: 'm-incarca' }, '🌼'));
  let P;
  try {
    P = await o.api(`/copii/${o.copil}/mici/poienita`);
  } catch {
    return loc.replaceChildren(h('div', { class: 'm-final' }, h('div', { class: 'm-mare' }, '📡'), h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Încearcă din nou', onclick: () => poienitaEcran(loc, o) }, '🔄')));
  }
  const SP = P.spune;
  let vorbire = 0; // o atingere nouă oprește ce spunea Kooli înainte

  // ------------------------------------------------------------------ poienița
  function poienita() {
    opreste();
    const scena = h('div', { class: `m-poienita a-${P.anotimp}`, role: 'img', 'aria-label': 'Poienița lui Kooli' });
    const potriveste = () => scena.isConnected && (scena.style.fontSize = `${Math.min(scena.clientWidth, scena.clientHeight * 0.85) / 100}px`); // pe ecran lat, după înălțime
    new ResizeObserver(potriveste).observe(scena);
    const particula = PARTICULE[P.anotimp];
    scena.append(
      h('div', { class: 'm-p-cer' }),
      h('div', { class: 'm-p-deal' }),
      h('div', { class: 'm-p-iarba' }),
      ...(particula ? Array.from({ length: 7 }, (_, i) => h('span', { class: 'm-p-particula', 'aria-hidden': 'true', style: { left: `${6 + i * 14}%`, animationDelay: `${i * 1.3}s`, animationDuration: `${9 + (i % 3) * 2}s` } }, particula)) : []),
    );
    const el = new Map();
    const deVazut = P.elemente.filter((e) => !e.vazut);
    for (const e of P.elemente) {
      if (e.crescut) continue; // etapa de dinainte: în poieniță se vede etapa nouă (în album rămân toate)
      const x = deseneaza(e);
      if (!e.vazut) x.classList.add('ascuns');
      el.set(e.id, x);
      scena.append(x);
    }
    const kooli = h('button', { class: 'm-p-kooli', type: 'button', 'aria-label': 'Kooli', style: { left: '50%', top: '66%', zIndex: 66 } },
      h('img', { src: o.poza, alt: '', draggable: 'false' }));
    kooli.onclick = () => (ton('atinge'), joaca(kooli), o.bucurie?.(), spune(SP.ceFrumos));
    scena.append(kooli);
    loc.replaceChildren(scena, h('div', { class: 'm-rand' },
      h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Albumul cu descoperiri', onclick: () => (ton('atinge'), album()) }, '📒')));
    potriveste();
    o.urechea(() => spune(P.elemente.length ? SP.uite : SPUNE.bineAiVenit));
    if (deVazut.length) {
      o.api(`/copii/${o.copil}/mici/poienita/vazut`, { elemente: deVazut.map((e) => e.id) }).catch(() => {});
      for (const e of deVazut) e.vazut = true;
      sosiri(scena, deVazut.filter((e) => el.has(e.id)), el);
    } else spune(P.elemente.length ? SP.uite : SPUNE.bineAiVenit);
  }

  /** Un lucru din poieniță: un buton (emoji, desenul iazului sau desenul din Muzeu) la locul lui. */
  function deseneaza(e) {
    const s = scara(e);
    const b = h('button', {
      class: `m-p-el z-${e.zona} ${e.desen ? `d-${e.desen}` : ''} an-${e.anim} ${e.fix ? 'fix' : ''}`, type: 'button', 'aria-label': e.eticheta,
      style: { left: `${e.x}%`, top: `${e.y}%`, '--s': s.toFixed(2), zIndex: e.desen === 'iaz' ? 3 : e.zona === 'cer' ? 4 : Math.round(e.y) },
    }, e.desen ? null : e.img ? h('img', { src: e.img, alt: '', draggable: 'false' }) : h('span', { class: 'm-p-emo' }, e.emoji),
    e.peste ? h('span', { class: 'm-p-peste', 'aria-hidden': 'true' }, e.peste) : null);
    atingere(b, e);
    return b;
  }

  /** Atingere: mișcare + nume + sunet. Tras cu degetul (dacă nu e fix): se mută, iar locul se ține minte. */
  function atingere(b, e) {
    let start = null;
    let trage = false;
    b.addEventListener('pointerdown', (ev) => {
      start = { x: ev.clientX, y: ev.clientY };
      trage = false;
      if (!e.fix) b.setPointerCapture?.(ev.pointerId);
    });
    b.addEventListener('pointermove', (ev) => {
      if (!start || e.fix) return;
      if (!trage && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 12) return;
      trage = true;
      b.classList.add('trage');
      const r = b.parentElement.getBoundingClientRect();
      const [y0, y1] = e.zona === 'cer' ? [4, 36] : [44, 96];
      e.x = Math.min(96, Math.max(4, ((ev.clientX - r.left) / r.width) * 100));
      e.y = Math.min(y1, Math.max(y0, ((ev.clientY - r.top) / r.height) * 100 + 4));
      b.style.left = `${e.x}%`;
      b.style.top = `${e.y}%`;
      b.style.setProperty('--s', scara(e).toFixed(2));
      b.style.zIndex = e.zona === 'cer' ? 4 : Math.round(e.y);
    });
    const gata = () => {
      if (!start) return;
      start = null;
      if (trage) {
        b.classList.remove('trage');
        o.api(`/copii/${o.copil}/mici/poienita/${e.id}`, { x: e.x, y: e.y }, 'PUT').catch(() => {});
        return;
      }
      atinge(b, e);
    };
    b.addEventListener('pointerup', gata);
    b.addEventListener('pointercancel', () => ((start = null), b.classList.remove('trage')));
    b.addEventListener('keydown', (ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), atinge(b, e)));
  }

  async function atinge(b, e) {
    ton('atinge');
    joaca(b);
    const id = ++vorbire;
    const ok = e.nume ? await spune(e.nume) : true;
    if (ok && id === vorbire && e.sunet) await sunet(e.sunet, 0.55);
  }
  const joaca = (b) => (b.classList.remove('joc'), void b.offsetWidth, b.classList.add('joc'));

  /** Sosirile, una câte una: lucrul nou crește încet la locul lui; unele le pune copilul (alege din 3 locuri). */
  async function sosiri(scena, lista, el) {
    for (const e of lista) {
      if (!scena.isConnected) return;
      const b = el.get(e.id);
      await pauza(600);
      if (e.alege) {
        await alegeLoc(scena, b, e);
      } else {
        b.classList.remove('ascuns');
        b.classList.add('soseste');
        await spune(SP.uite, e.nume);
        if (e.sunet && scena.isConnected) await sunet(e.sunet, 0.55);
      }
      if (!scena.isConnected) return;
      await pauza(700);
    }
  }

  function alegeLoc(scena, b, e) {
    return new Promise((gata) => {
      const ocupate = [...P.elemente.filter((x) => x.id !== e.id && !x.crescut && x.zona !== 'cer'), { x: 50, y: 66 }, { x: 50, y: 58 }, { x: 50, y: 51 }]; // și locul lui Kooli
      const locuri = locuriLibere(ocupate);
      b.classList.remove('ascuns');
      b.classList.add('asteapta'); // plutește sus, în mijloc, până alege copilul
      const butoane = locuri.map((l) => h('button', {
        class: 'm-p-loc', type: 'button', 'aria-label': 'Aici', style: { left: `${l.x}%`, top: `${l.y}%` },
        onclick: () => {
          ton('bine');
          butoane.forEach((x) => x.remove());
          e.x = l.x;
          e.y = l.y;
          b.classList.remove('asteapta');
          b.style.left = `${l.x}%`;
          b.style.top = `${l.y}%`;
          b.style.setProperty('--s', scara(e).toFixed(2));
          b.style.zIndex = Math.round(l.y);
          b.classList.add('soseste');
          o.api(`/copii/${o.copil}/mici/poienita/${e.id}`, { x: l.x, y: l.y }, 'PUT').catch(() => {});
          o.urechea(() => spune(SP.uite));
          spune(SP.ceFrumos).then(gata);
        },
      }, '✨'));
      scena.append(...butoane);
      o.urechea(() => spune(SP.unde));
      spune(SP.uite, e.nume, SP.unde);
    });
  }

  // ------------------------------------------------------------------ 📒 albumul
  function album(grup = P.grupuri[0]?.id) {
    opreste();
    const lista = P.elemente.filter((e) => e.grup === grup);
    const pagina = h('div', { class: 'm-album' },
      h('div', { class: 'm-file' },
        h('button', { class: 'm-fila joc', type: 'button', 'aria-label': 'Înapoi în poieniță', onclick: () => (ton('atinge'), poienita()) }, '🌼'),
        ...P.grupuri.map((g) => h('button', { class: `m-fila ${g.id === grup ? 'aleasa' : ''}`, type: 'button', 'aria-label': g.titlu, onclick: () => (ton('atinge'), album(g.id)) }, g.emoji))),
      lista.length ? h('div', { class: 'm-album-pagina' }, ...lista.map((e) => {
        const b = h('button', { class: 'm-abtibild', type: 'button', 'aria-label': e.eticheta },
          h('span', { class: 'm-abtibild-poza' }, e.img ? h('img', { src: e.img, alt: '', draggable: 'false' }) : e.desen === 'iaz' ? h('span', { class: 'm-abtibild-iaz' }) : e.emoji,
            e.peste ? h('span', { class: 'm-p-peste' }, e.peste) : null));
        b.onclick = () => atinge(b, e);
        return h('figure', { class: 'm-abtibild-loc' }, b,
          h('figcaption', { class: 'm-text-parinte' }, h('strong', {}, e.eticheta), h('br'), e.cum, ` (${e.data})`));
      }))
        : h('div', { class: 'm-final' }, h('div', { class: 'm-mare' }, '🌱'), h('p', { class: 'm-text-parinte' }, 'Albumul se umple pe măsură ce apar lucruri noi în poieniță.')),
    );
    loc.replaceChildren(pagina);
    o.urechea(() => spune(SP.uite));
  }

  poienita();
}
