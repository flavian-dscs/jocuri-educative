// 🤔 Ghicitori pentru cei mici (Acasă 3–6 ani, în 🎪 Joacă): ghicitoarea scrisă în bula lui Kooli (o citește părintele;
// se aude singură când e înregistrată), iar copilul atinge desenul potrivit dintre 3 (la 3 ani) sau 4 (la 4–5 ani).
// La o alegere greșită: doar „Mai încearcă!”; după a doua, desenul bun strălucește și Kooli spune răspunsul.
// Fiecare ghicitoare dezlegată e un abțibild în rândul rundei; runda terminată intră în jurnalul zilei (🌼 Poienița).
// Fără bănuți, fără ceas, fără serii. Încărcat doar când copilul deschide jocul (pornirea /mici nu crește).
import { h } from '../ui.js';
import { SPUNE as SM, LAUDE as LM } from '../mici/date.mjs';
import { spune, ton, opreste } from '../mici/voce.js';
import { NIVELURI, MICI, incarca, nivelDupaVarsta } from './reguli.mjs';
import { textRaspuns } from './texte.mjs';
import { desene, poza, potriveste, stil } from './ui.mjs';

const N_RUNDA = 5;
const amesteca = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const pauza = (ms) => new Promise((ok) => setTimeout(ok, ms));
let laudaRand = 0;

// ghicitorile văzute de curând (pe dispozitiv), ca runda următoare să aducă altele
const cheie = (o, n) => `gh-mici:${o.copil || 0}:${n}`;
const vazute = (o, n) => {
  try {
    return JSON.parse(localStorage.getItem(cheie(o, n)) || '[]');
  } catch {
    return [];
  }
};
const vazuta = (o, n, id) => {
  try {
    const v = vazute(o, n).filter((x) => x !== id);
    v.push(id);
    localStorage.setItem(cheie(o, n), JSON.stringify(v.slice(-40)));
  } catch { /* fără loc: nu contează */ }
};

/** o: din 🎪 Joacă (varsta, maiPoate, laFinal, urechea, bucurie, facut, inDrum, copil) */
export async function ghicitoriMici(loc, o) {
  stil();
  loc.replaceChildren(h('p', { class: 'gh-mic' }, '…'));
  await desene();
  let nivel = MICI.includes(o.nivel) ? o.nivel : nivelDupaVarsta(o.varsta || 5);
  const nRunda = o.inDrum ? 3 : N_RUNDA;

  async function runda() {
    const toate = await incarca(nivel);
    const vechi = new Set(vazute(o, nivel));
    const alese = [...amesteca(toate.filter((g) => !vechi.has(g.id))), ...amesteca(toate.filter((g) => vechi.has(g.id)))].slice(0, nRunda);
    const castigate = [];
    let i = 0;

    const urmatoarea = () => {
      if (!loc.isConnected) return;
      if (i >= alese.length || !o.maiPoate()) return final(castigate);
      intrebare(alese[i], i);
      i++;
    };

    function intrebare(g, k) {
      vazuta(o, nivel, g.id);
      let greseli = 0;
      let gata = false;
      const n = NIVELURI[nivel].variante;
      const variante = amesteca([g.desen, ...amesteca(g.optiuni.slice(1)).slice(0, n - 1)]);
      const bula = h('div', { class: 'gh-bula', 'aria-live': 'polite' }, g.text);
      const abt = h('div', { class: 'gh-abt', 'aria-label': 'Abțibildurile rundei' }, ...castigate.map((e) => poza(e)));
      const zice = () => spune(g.text);
      const butoane = variante.map((e) => {
        const b = h('button', { class: 'm-varianta', type: 'button', 'aria-label': e === g.desen ? `Răspunsul: ${g.raspuns}` : 'Alt desen' }, poza(e));
        b.onclick = async () => {
          if (b.disabled) return;
          if (e === g.desen) {
            if (gata) return urmatoarea(); // după ce i-am arătat răspunsul, atingerea lui duce mai departe
            gata = true;
            b.classList.add('bine');
            butoane.forEach((x) => x !== b && x.classList.add('stins'));
            ton('bine');
            o.bucurie?.();
            castigate.push(g.desen);
            abt.append(poza(g.desen));
            potriveste(abt);
            bula.textContent = `${LM[laudaRand++ % LM.length]} ${textRaspuns(g)}`;
            await spune(LM[(laudaRand - 1) % LM.length], textRaspuns(g));
            await pauza(500);
            return urmatoarea();
          }
          if (gata) return;
          greseli++;
          b.disabled = true;
          b.classList.add('nu');
          if (greseli < 2) {
            bula.replaceChildren(g.text, h('small', {}, `${SM.maiIncearca} Indiciu: ${g.indiciu}`));
            return spune(SM.maiIncearca);
          }
          // a doua oară: desenul bun strălucește, Kooli spune răspunsul; o atingere pe el duce mai departe
          gata = true;
          const bun = butoane[variante.indexOf(g.desen)];
          bun.classList.add('arata');
          butoane.forEach((x) => x !== bun && (x.disabled = true));
          bula.replaceChildren(textRaspuns(g), h('small', {}, 'Atinge desenul care strălucește.'));
          await spune(textRaspuns(g));
        };
        return b;
      });
      o.urechea?.(zice);
      loc.replaceChildren(h('div', { class: 'gh gh-mici' },
        h('div', { class: 'm-pasi' }, ...alese.map((_, j) => h('span', { class: j < k ? 'facut' : j === k ? 'acum' : '' }))),
        bula,
        h('div', { class: `m-variante n${butoane.length}` }, ...butoane),
        abt));
      potriveste(loc);
      zice();
    }

    function final(lista) {
      opreste();
      o.facut?.('joaca', 'ghicitori', `🤔 Ghicitori (${NIVELURI[nivel].nume})`); // 🌼 intră în jurnalul zilei
      o.bucurie?.(true);
      const abt = h('div', { class: 'gh-abt mare' }, ...lista.map((e) => poza(e)));
      loc.replaceChildren(h('div', { class: 'm-final gh' },
        h('div', { class: 'm-mare stele' }, '🌟'),
        abt,
        h('p', { class: 'm-text-parinte' }, lista.length ? `Abțibildurile rundei: ${lista.length} din ${alese.length} ghicitori dezlegate.` : 'Runda s-a terminat. Data viitoare le ghicim împreună!'),
        h('div', { class: 'm-rand' },
          o.maiPoate() ? h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Încă o rundă', onclick: () => (ton('atinge'), runda()) }, '🔁') : null,
          h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': o.inDrum ? 'Mai departe' : 'Înapoi la jocuri', onclick: () => (ton('atinge'), o.laFinal()) }, o.inDrum ? '➡️' : '🎪'))));
      potriveste(loc);
      spune(SM.felicitari);
    }

    // alegerea vârstei (pentru părinte), apoi prima ghicitoare
    loc.replaceChildren(h('div', { class: 'gh gh-mici' },
      h('div', { class: 'gh-bula' }, 'Hai la ghicitori! Eu spun ghicitoarea, tu atingi desenul potrivit.', h('small', {}, 'Pentru părinte: citiți-i copilului ghicitoarea din bulă; copilul atinge desenul. Nivelul se poate schimba aici:')),
      h('div', { class: 'gh-nivele', role: 'group', 'aria-label': 'Vârsta' }, ...MICI.map((x) => h('button', {
        type: 'button', class: x === nivel ? 'activ' : null, 'aria-pressed': String(x === nivel), onclick: () => ((nivel = x), ton('atinge'), runda()),
      }, NIVELURI[x].nume))),
      h('div', { class: 'm-rand' }, h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Începem', onclick: () => (ton('atinge'), urmatoarea()) }, '▶'))));
    o.urechea?.(() => {});
  }
  await runda();
}
