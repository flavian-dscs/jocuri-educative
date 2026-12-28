// 🎲 Jocul grupei: 8 întrebări pe zi, pe aceleași subiecte ca „Ideea zilei”, pentru videoproiector, tabla interactivă sau
// televizorul din sală (Flavian, 28.12: „să le dăm și jocuri … educatorul să joace cu copiii … exact cum am făcut la școală”).
// Educatoarea citește întrebarea; copiii răspund atingând imaginile mari de jos, cu degetul mare (👍/👎) sau ridicând mâna,
// iar educatoarea apasă „✓ Au răspuns bine”. Toată grupa strânge stele împreună sau joacă în două echipe, pe rând.
// Nu se salvează nimic despre copii; conținutul: public/js/mici/continut/jocuri-grupa-*.mjs.
import { h } from '../ui.js';

const NIVELURI = { mica: 'Grupa mică', mijlocie: 'Grupa mijlocie', mare: 'Grupa mare' };
const ZILE = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri'];
const ECHIPE = [{ emoji: '🐻', nume: 'Ursuleții' }, { emoji: '🐰', nume: 'Iepurașii' }];

const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
};
const CIFRE = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
const NUMERE = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece'];

/** Întrebările zilei, potrivite grupei: la grupa mică fără cele de nivel 3; variantele amestecate de fiecare dată. */
export function pregateste(intrebari, nivel) {
  return intrebari.filter((q) => nivel !== 'mica' || !q.nivel || q.nivel < 3).map((q) => {
    if (q.fel === 'alege') {
      const v = amesteca(q.variante.map((x, k) => ({ ...x, bun: k === q.corect })));
      return { ...q, variante: v, corect: v.findIndex((x) => x.bun) };
    }
    if (q.fel === 'adevarat') return { ...q, intrebare: q.afirmatie, variante: [{ emoji: '👍', nume: 'Adevărat' }, { emoji: '👎', nume: 'Nu e adevărat' }], corect: q.corect ? 0 : 1 };
    if (q.fel === 'numara') {
      const n = q.raspuns;
      const altele = amesteca([n - 2, n - 1, n + 1, n + 2].filter((x) => x >= 1 && x <= 10 && x !== n)).slice(0, 2);
      const v = amesteca([n, ...altele]).map((x) => ({ emoji: CIFRE[x], nume: NUMERE[x], bun: x === n }));
      return { ...q, variante: v, corect: v.findIndex((x) => x.bun), indiciu: q.indiciu || 'Numărăm încet, cu degetul, de la stânga.' };
    }
    return { ...q };
  });
}

/** Deschide jocul peste pagină. `nivel`: mica / mijlocie / mare (grupa din care pornește), dacă îl știm. */
export async function jocGrupa({ saptamana, zi = 1, nivel = '', inchide }) {
  const { jocul } = await import('/js/mici/continut/jocuri-grupa-toate.mjs');
  const { titlu, emoji, zile } = await jocul(saptamana);
  if (!zile) throw new Error('Nu avem încă jocul grupei pentru această săptămână.');
  let ziua = Math.min(Math.max(1, Number(zi) || 1), zile.length);
  const st = { mod: localStorage.getItem('je:joc-grupa-mod') || 'grupa', nivel: NIVELURI[nivel] ? nivel : 'mijlocie' };
  let lista = [];
  let i = 0;
  let stele = [0, 0];
  let castigat = false; // steaua întrebării curente s-a dat deja

  const scena = h('div', { class: 'ac-scena jg-scena', 'aria-live': 'polite' });
  const scor = h('div', { class: 'jg-scor' });
  const progres = h('div', { class: 'ac-progres' });
  const alegZi = h('select', { class: 'ac-zi', 'aria-label': 'Ziua', onchange: (e) => { ziua = Number(e.target.value); start(); } },
    ...zile.map((_, k) => h('option', { value: k + 1, selected: k + 1 === ziua }, ZILE[k] || `Ziua ${k + 1}`)));
  const ecran = h('div', { class: 'ac-ecran jg-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Jocul grupei: ${titlu}` },
    h('div', { class: 'ac-sus' },
      h('span', { class: 'ac-titlu' }, `🎲 Jocul grupei · ${emoji} ${titlu}`), alegZi, scor, h('span', { class: 'ac-spatiu' }),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => { const r = document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.(); r?.catch?.(() => {}); } }, '⛶ Tot ecranul'),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => gata() }, '✕ Închide')),
    scena,
    h('div', { class: 'ac-jos' }, progres));
  const taste = (e) => {
    if (e.key === 'Escape' && !document.fullscreenElement) gata();
    else if ((e.key === 'ArrowRight' || e.key === 'Enter') && castigat) urmatoarea();
  };
  function gata() {
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    ecran.remove();
    document.body.classList.remove('ac-deschis');
    inchide?.();
  }
  const echipa = () => (st.mod === 'echipe' ? i % 2 : 0);
  function arataScor() {
    scor.replaceChildren(...(st.mod === 'echipe'
      ? ECHIPE.map((e, k) => h('span', { class: `jg-echipa${lista.length && i < lista.length && echipa() === k ? ' acum' : ''}` }, `${e.emoji} ${e.nume}: ⭐ ${stele[k]}`))
      : [h('span', { class: 'jg-echipa acum' }, `👫 Toată grupa: ⭐ ${stele[0]}`)]));
  }
  function stea() {
    if (castigat) return;
    castigat = true;
    stele[echipa()] += 1;
    arataScor();
  }
  function urmatoarea() { i += 1; castigat = false; arata(); }

  // ▶ alegerea: cine joacă și ce grupă
  function alegeri() {
    const rand = (titluR, camp, opt) => h('fieldset', { class: 'jg-alegeri' }, h('legend', {}, titluR),
      ...Object.entries(opt).map(([k, v]) => h('button', { type: 'button', class: `jg-chip${st[camp] === k ? ' activ' : ''}`, 'aria-pressed': st[camp] === k ? 'true' : 'false', onclick: () => { st[camp] = k; alegeri(); } }, v)));
    progres.replaceChildren();
    scor.replaceChildren();
    scena.classList.remove('joc');
    scena.replaceChildren(h('div', { class: 'ac-cadru' },
      h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, '🎲'),
      h('p', { class: 'ac-mare' }, `${ZILE[ziua - 1] || `Ziua ${ziua}`}: jucăm împreună!`),
      h('p', { class: 'ac-mic-text' }, 'Citiți întrebarea cu voce tare. Copiii răspund atingând imaginea, arătând 👍 sau 👎 ori ridicând mâna; dacă au răspuns bine din bancă, apăsați „✓ Au răspuns bine”.'),
      rand('Cine joacă', 'mod', { grupa: '👫 Toată grupa', echipe: `${ECHIPE[0].emoji} ${ECHIPE[0].nume} și ${ECHIPE[1].emoji} ${ECHIPE[1].nume}` }),
      rand('Grupa', 'nivel', NIVELURI),
      h('button', { class: 'jg-start', type: 'button', onclick: () => { localStorage.setItem('je:joc-grupa-mod', st.mod); start(true); } }, '▶ Începem')));
  }
  function start(direct = false) {
    lista = pregateste(zile[ziua - 1], st.nivel);
    i = 0; stele = [0, 0]; castigat = false;
    if (direct) arata(); else alegeri();
  }

  function arata() {
    progres.replaceChildren(...lista.map((_, k) => h('span', { class: `ac-punct${k === i ? ' acum' : k < i ? ' gata' : ''}` })));
    arataScor();
    if (i >= lista.length) return final();
    const q = lista[i];
    const randul = st.mod === 'echipe' ? h('p', { class: `jg-rand echipa-${echipa()}` }, `Răspund ${ECHIPE[echipa()].emoji} ${ECHIPE[echipa()].nume}`) : null;
    const urm = h('button', { class: 'jg-urm', type: 'button', hidden: true, onclick: urmatoarea }, i === lista.length - 1 ? 'Gata! 🎉' : 'Următoarea →');
    if (q.fel === 'misca') {
      scena.classList.remove('joc');
      castigat = false;
      scena.replaceChildren(h('div', { class: 'ac-cadru' },
        h('p', { class: 'jg-eticheta' }, '🤸 Pauză de mișcare: toată grupa!'),
        h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, q.emoji || '🤸'),
        h('p', { class: 'ac-mare' }, q.text),
        h('button', { class: 'jg-start', type: 'button', onclick: () => { if (!castigat) { castigat = true; stele = stele.map((n) => n + 1); arataScor(); } urmatoarea(); } }, '✅ Am făcut! O stea pentru toți')));
      return;
    }
    scena.classList.add('joc');
    const raspuns = h('p', { class: 'ac-raspuns', role: 'status' });
    const bine = (el) => {
      el?.classList.add('bine');
      raspuns.textContent = `Bravo! ${q.variante[q.corect].emoji} ${q.variante[q.corect].nume}`;
      raspuns.className = 'ac-raspuns bine';
      stea();
      urm.hidden = false;
      urm.focus();
    };
    const butoane = q.variante.map((v, k) => h('button', { class: `ac-varianta${q.fel === 'numara' ? ' jg-cifra' : ''}`, type: 'button', onclick: (e) => {
      if (k === q.corect) bine(e.currentTarget);
      else if (!castigat) {
        e.currentTarget.classList.add('nu');
        raspuns.textContent = q.indiciu ? `Mai încercăm! ${q.indiciu}` : 'Mai încercăm!';
        raspuns.className = 'ac-raspuns';
      }
    } }, h('span', { class: 'ac-emoji' }, v.emoji), h('span', {}, v.nume)));
    scena.replaceChildren(
      h('div', { class: 'ac-intrebare' },
        randul,
        h('p', { class: 'ac-mare' }, q.intrebare),
        q.fel === 'numara' ? h('p', { class: 'jg-numara', 'aria-label': `${q.raspuns} imagini` }, q.arata) : null,
        h('div', { class: 'jg-educatoare' },
          h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => bine(butoane[q.corect]) }, '✓ Au răspuns bine'),
          h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => { butoane[q.corect].classList.add('arata'); raspuns.textContent = `Răspunsul: ${q.variante[q.corect].emoji} ${q.variante[q.corect].nume}`; raspuns.className = 'ac-raspuns'; castigat = true; urm.hidden = false; } }, '👁 Arată răspunsul'),
          urm)),
      raspuns,
      h('div', { class: 'ac-variante' }, ...butoane));
  }

  function final() {
    scena.classList.remove('joc');
    const text = st.mod === 'echipe'
      ? `${ECHIPE[0].emoji} ${ECHIPE[0].nume}: ${stele[0]} ⭐ · ${ECHIPE[1].emoji} ${ECHIPE[1].nume}: ${stele[1]} ⭐`
      : `Grupa a strâns ${stele[0]} ${stele[0] === 1 ? 'stea' : 'stele'} ⭐`;
    scena.replaceChildren(h('div', { class: 'ac-cadru' },
      h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, '🎉'),
      h('p', { class: 'ac-mare' }, st.mod === 'echipe' ? 'Bravo, amândouă echipele!' : 'Bravo, grupa!'),
      h('p', { class: 'ac-cuvant' }, text),
      h('p', { class: 'ac-mic-text' }, 'Aplaudăm toți împreună! 👏'),
      h('div', { class: 'jg-educatoare' },
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => start(true) }, '🔁 Încă o dată'),
        ziua < zile.length ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => { ziua += 1; alegZi.value = String(ziua); start(true); } }, `${ZILE[ziua] || 'Ziua următoare'} →`) : null,
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => gata() }, '✕ Închide'))));
  }

  document.addEventListener('keydown', taste);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  start();
}
