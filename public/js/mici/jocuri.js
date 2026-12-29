// 🧸 Jocurile celor mici (faza 0): 🧩 Gândesc, 🔢 Numărăm și „Ce animal este?”.
// Cum e făcut un joc (după cercetare, docs/gradinita/C-acasa-3-6-ani.md §2): Kooli spune întrebarea (👂 o repetă),
// copilul atinge o imagine mare. Corect: un ton vesel, o laudă pentru efort. Greșit: fără buzzer și fără X roșu,
// doar „Mai încearcă!”; după 2 încercări răspunsul bun strălucește ușor, după 3 Kooli îl arată. Fără cronometru,
// fără puncte, fără bănuți. La final, o laudă și două butoane mari: 🔁 încă o dată și 🏠 acasă.
import { h } from '../ui.js';
import { SPUNE, LAUDE, NUMERE, CIFRE, ANIMALE, FRUCTE, LEGUME, LUCRURI, CHIPURI, FORME, pentruVarsta } from './date.mjs';
import { spune, sunet, ton, opreste } from './voce.js';

const alege = (l) => l[Math.floor(Math.random() * l.length)];
const amesteca = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const cateva = (l, n, fara = []) => amesteca(l.filter((x) => !fara.includes(x))).slice(0, n);
let laudaRand = 0;
const lauda = () => LAUDE[laudaRand++ % LAUDE.length];

// ------------------------------------------------------------------ imaginile
const emo = (e, px = 0) => h('span', { class: 'm-emo', style: px ? { fontSize: `${px}px` } : {} }, e);
function pozaAnimal(a) {
  return a.img ? h('img', { class: 'm-poza', src: a.img, alt: '', draggable: 'false' }) : emo(a.emoji);
}
const CULOARE_FORMA = { cerc: '#ff8c42', triunghi: '#2f9e44', patrat: '#1f5fd1' };
function forma(id, cul = CULOARE_FORMA[id]) {
  const s = { cerc: '<circle cx="50" cy="50" r="40"/>', triunghi: '<polygon points="50,10 92,88 8,88"/>', patrat: '<rect x="14" y="14" width="72" height="72" rx="6"/>' }[id];
  const el = h('span', { class: 'm-forma' });
  el.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="${cul}" aria-hidden="true">${s}</svg>`;
  return el;
}

// ------------------------------------------------------------------ întrebările (generatoare, după vârstă)
// o întrebare: { text (ce spune Kooli), sus (ce se vede deasupra variantelor), variante: [{ el, nume?, corect }] }
const variantaDin = (x, corect) => ({ el: x.el || emo(x.emoji), nume: x.nume, corect });

const GEN = {
  numara(pv) {
    const n = 1 + Math.floor(Math.random() * pv.panaLa);
    const lucru = alege([...FRUCTE, ...LUCRURI.slice(0, 9)]);
    let numarat = 0;
    const obiecte = Array.from({ length: n }, () => {
      const b = h('button', { class: 'm-obiect', type: 'button' }, emo(lucru.emoji));
      b.onclick = () => {
        if (b.classList.contains('numarat')) return;
        b.classList.add('numarat');
        ton('atinge');
        spune(NUMERE[numarat++]);
      };
      return b;
    });
    const cifre = new Set([n]);
    while (cifre.size < Math.min(pv.variante, pv.panaLa)) cifre.add(1 + Math.floor(Math.random() * pv.panaLa));
    return {
      text: SPUNE.cateSunt,
      sus: h('div', { class: `m-numarat ${n > 6 ? 'multe' : ''}` }, ...obiecte),
      variante: amesteca([...cifre]).map((c) => ({ el: h('span', { class: 'm-cifra' }, String(c)), nume: CIFRE[c - 1], corect: c === n })),
    };
  },
  maiMare(pv, cuMulte = false, invers = false) {
    const x = alege([...ANIMALE.filter((a) => !a.img), ...FRUCTE, ...LUCRURI]);
    const n = cuMulte ? Math.max(3, pv.variante) : 2;
    const marimi = amesteca([44, 64, 88, 116].slice(4 - n));
    const tinta = invers ? Math.min(...marimi) : Math.max(...marimi);
    return {
      text: cuMulte ? (invers ? SPUNE.ceaMaiMica : SPUNE.celMaiMare) : SPUNE.maiMare,
      variante: marimi.map((px) => ({ el: emo(x.emoji, px), corect: px === tinta })),
    };
  },
  celMaiMare: (pv) => GEN.maiMare(pv, true),
  ceaMaiMica: (pv) => GEN.maiMare(pv, true, true),
  fruct(pv) {
    const leguma = pv.panaLa > 3 && Math.random() < 0.35;
    const bun = alege(leguma ? LEGUME : FRUCTE);
    const altele = cateva([...ANIMALE.filter((a) => !a.img), ...LUCRURI], pv.variante - 1);
    return { text: leguma ? SPUNE.oLeguma : SPUNE.unFruct, variante: amesteca([variantaDin(bun, true), ...altele.map((x) => variantaDin(x, false))]) };
  },
  culoare(pv) {
    const fel = alege(['fructRosu', 'fructGalben', 'legumaVerde', 'legumaRosie']);
    const [lista, cul] = { fructRosu: [FRUCTE, 'rosu'], fructGalben: [FRUCTE, 'galben'], legumaVerde: [LEGUME, 'verde'], legumaRosie: [LEGUME, 'rosu'] }[fel];
    const bun = alege(lista.filter((x) => x.culoare === cul));
    const altele = cateva(lista.filter((x) => x.culoare !== cul), pv.variante - 1);
    return { text: SPUNE[fel], variante: amesteca([variantaDin(bun, true), ...altele.map((x) => variantaDin(x, false))]) };
  },
  chip(pv) {
    const voie = pv.panaLa <= 3 ? CHIPURI.slice(0, 2) : pv.panaLa <= 5 ? CHIPURI.slice(0, 3) : CHIPURI;
    const bun = alege(voie);
    const altele = cateva(CHIPURI, Math.min(pv.variante, CHIPURI.length) - 1, [bun]);
    return { text: SPUNE[bun.cheie], variante: amesteca([bun, ...altele]).map((x) => ({ el: emo(x.emoji), corect: x === bun })) };
  },
  rotunda: () => ({ text: SPUNE.rotunda, variante: amesteca(FORME).map((f) => ({ el: forma(f.id), nume: f.nume, corect: f.id === 'cerc' })) }),
  colturi() {
    const trei = Math.random() < 0.5;
    return { text: trei ? SPUNE.treiColturi : SPUNE.patruColturi, variante: amesteca(FORME).map((f) => ({ el: forma(f.id), nume: f.nume, corect: f.colturi === (trei ? 3 : 4) })) };
  },
  urmeaza(pv) {
    const lung = pv.panaLa >= 10 && Math.random() < 0.5 ? 3 : 2;
    const piese = cateva([...FRUCTE, ...ANIMALE.filter((a) => !a.img)], lung);
    const model = pv.panaLa >= 10 && lung === 2 && Math.random() < 0.4 ? [piese[0], piese[0], piese[1]] : piese; // AAB
    const sir = [...model, ...model, ...model].slice(0, model.length * 2 + 1);
    const bun = sir.pop();
    const altele = cateva([...FRUCTE, ...ANIMALE.filter((a) => !a.img)], pv.variante - 1, [bun]);
    return {
      text: SPUNE.urmeaza,
      sus: h('div', { class: 'm-sir' }, ...sir.map((x) => emo(x.emoji)), h('span', { class: 'm-loc' }, '?')),
      variante: amesteca([variantaDin(bun, true), ...altele.map((x) => variantaDin(x, false))]),
    };
  },
  intrus(pv) {
    const n = Math.max(3, pv.variante);
    const grupe = [ANIMALE.filter((a) => !a.img), FRUCTE, LUCRURI];
    const [g1, g2] = cateva(grupe, 2);
    const la6 = pv.variante >= 4 && Math.random() < 0.4; // la 6 ani, mai greu: fructe și o legumă
    const aceiasi = la6 ? cateva(FRUCTE, n - 1) : cateva(g1, n - 1);
    const strain = la6 ? alege(LEGUME) : alege(g2);
    return { text: SPUNE.intrus, variante: amesteca([...aceiasi.map((x) => variantaDin(x, false)), variantaDin(strain, true)]) };
  },
  animal(pv) {
    const cuSunet = ANIMALE.filter((a) => a.sunet);
    const bun = alege(cuSunet);
    const altele = cateva(cuSunet, pv.variante - 1, [bun]);
    return {
      text: SPUNE.ceAnimal,
      inainte: async () => (await spune(SPUNE.asculta)) && sunet(bun.sunet),
      repeta: () => sunet(bun.sunet),
      sus: h('button', { class: 'm-difuzor', type: 'button', 'aria-label': 'Ascultă din nou', onclick: () => sunet(bun.sunet) }, '🔊'),
      variante: amesteca([bun, ...altele]).map((a) => ({ el: pozaAnimal(a), nume: a.nume, corect: a === bun })),
    };
  },
};

/** Ce întrebări are fiecare căsuță: 🧩 Gândesc (toate, fără numărat), 🔢 Numărăm, 🐾 Ce animal este. */
export function genereaza(fel, varsta) {
  const pv = pentruVarsta(varsta);
  if (fel === 'numaram') return GEN.numara(pv);
  if (fel === 'animal') return GEN.animal(pv);
  const tipuri = pv.tipuri.filter((t) => t !== 'numara' && GEN[t]);
  return GEN[alege(tipuri)](pv);
}

// ------------------------------------------------------------------ jocul: N întrebări, apoi lauda de final
/**
 * loc: elementul în care se desenează; o: { fel, varsta, n, kooli (poza lui, pentru emoții), laFinal(), maiPoate() }.
 * maiPoate(): false când s-a terminat timpul zilei (jocul se încheie după întrebarea de acum, nu la jumătate).
 */
export function joc(loc, o) {
  let i = 0;
  let intrebare = null;
  const urechea = () => intrebare && (intrebare.repeta && intrebare.inainte ? intrebare.inainte() : spune(intrebare.text));
  async function urmatoarea() {
    if (!loc.isConnected) return;
    if (i >= o.n || !o.maiPoate()) return final();
    i++;
    intrebare = genereaza(o.fel, o.varsta);
    let greseli = 0;
    let rezolvat = false;
    const butoane = intrebare.variante.map((v) => {
      const b = h('button', { class: 'm-varianta', type: 'button' }, v.el);
      b.onclick = async () => {
        if (rezolvat || b.disabled) return;
        if (v.corect) {
          rezolvat = true;
          b.classList.add('bine');
          butoane.forEach((x) => x !== b && x.classList.add('stins'));
          ton('bine');
          o.bucurie?.();
          await spune(v.nume, lauda());
          setTimeout(urmatoarea, 350);
          return;
        }
        greseli++;
        b.disabled = true;
        b.classList.add('nu');
        ton('hmm');
        const bun = butoane[intrebare.variante.findIndex((x) => x.corect)];
        if (greseli >= 2) bun.classList.add('indiciu'); // după 2 încercări, răspunsul bun strălucește ușor
        if (greseli >= 3 || butoane.every((x) => x.disabled || x === bun)) {
          bun.classList.add('arata'); // după 3 (sau când nu mai e altă variantă), Kooli îl arată: copilul îl atinge el
          await spune(SPUNE.uite, intrebare.variante.find((x) => x.corect).nume);
        } else await spune(SPUNE.maiIncearca);
      };
      return b;
    });
    const pasi = h('div', { class: 'm-pasi' }, ...Array.from({ length: o.n }, (_, k) => h('span', { class: k < i - 1 ? 'facut' : k === i - 1 ? 'acum' : '' })));
    loc.replaceChildren(...[
      pasi,
      intrebare.sus && h('div', { class: 'm-sus-joc' }, intrebare.sus),
      h('div', { class: `m-variante n${butoane.length}` }, ...butoane),
    ].filter(Boolean));
    if (intrebare.inainte) {
      if (await intrebare.inainte()) await spune(intrebare.text);
    } else spune(intrebare.text);
  }
  function final() {
    opreste();
    if (i >= o.n) o.facut?.('joc', o.fel); // 🌼 doar jocul terminat (nu cel oprit de minutele zilei)
    intrebare = null;
    o.bucurie?.(true);
    loc.replaceChildren(h('div', { class: 'm-final' },
      h('div', { class: 'm-mare' }, '🌟'),
      h('div', { class: 'm-rand' },
        o.maiPoate() && !o.faraReluare ? h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Încă o dată', onclick: () => ((i = 0), urmatoarea()) }, '🔁') : null,
        h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Mai departe', onclick: () => o.laFinal() }, o.faraReluare ? '➡️' : '🏠'))));
    spune(SPUNE.felicitari);
  }
  urmatoarea();
  return { urechea };
}
