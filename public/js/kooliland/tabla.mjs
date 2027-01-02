// 🏝️ Kooliland: tabla desenată (aceeași acasă, la lecții și la tablă, în clasă) și partida (atingerile, ✕ automat,
// ↶ înapoi, regulile încălcate în roșu, „💡 Ajutor cu Kooli”). Fără dependențe de aplicația din jur: primește poza lui
// Kooli și funcția prin care vorbește (doar propozițiile înregistrate; fără înregistrare, textul rămâne în bulă).
import * as K from './reguli.mjs';
import { ZONE, VORBE, explica, motivIncalcare } from './texte.mjs';

export const el = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) e.style.setProperty(p, x);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};

/** replaceChildren fără golurile (null, false) dintre copii. */
export const rc = (nod, ...x) => nod.replaceChildren(...x.flat().filter((y) => y != null && y !== false));

export function incarcaCss() {
  if (document.querySelector('link[href="/css/kooliland.css"]')) return;
  document.head.append(el('link', { rel: 'stylesheet', href: '/css/kooliland.css' }));
}

const DATE = new Map();
/** Tablele unei insule (fișierele statice făcute de scripts/kooliland-genereaza.mjs), cu greutatea lor. */
export function table(nivel) {
  if (!DATE.has(nivel)) DATE.set(nivel, fetch(`/js/kooliland/date/${nivel}.json`).then((r) => {
    if (!r.ok) throw new Error('Tablele nu s-au putut încărca. Verifică internetul.');
    return r.json();
  }).catch((e) => {
    DATE.delete(nivel);
    throw e;
  }));
  return DATE.get(nivel);
}
/** Tabla cu numărul `idx` dintre cele de greutatea `g` (numărul e „seed-ul” partidei, același ca pe server). */
export async function tabla(nivel, g, idx) {
  const d = await table(nivel);
  const v = d.table.filter((t) => t.g === g);
  return { t: v[idx], cate: v.length };
}

/**
 * Tabla desenată. o: { T, cel, kooli (poza lui Kooli), stare(i) → clase în plus, numere (rândurile și coloanele
 * numerotate), mic, onAtinge(i), onLung(i) }.
 */
export function desen(o) {
  const { T, cel } = o;
  const { n, zona } = T;
  const tbl = el('div', { class: `kl-tabla${o.mic ? ' mic' : ''}`, role: 'grid', 'aria-label': `Tabla de ${n} pe ${n}`, style: { '--n': n } });
  for (let i = 0; i < n * n; i++) {
    const r = Math.floor(i / n);
    const c = i % n;
    const z = zona[i];
    const cls = ['kl-c', `kl-z${z % 8}`];
    if (r > 0 && zona[i - n] !== z) cls.push('ms');
    if (r < n - 1 && zona[i + n] !== z) cls.push('mj');
    if (c > 0 && zona[i - 1] !== z) cls.push('mst');
    if (c < n - 1 && zona[i + 1] !== z) cls.push('md');
    if (o.stare) cls.push(...o.stare(i));
    const v = cel[i];
    const Z = ZONE[z % 8];
    const ce = v === 2 ? 'Kooli' : v === 1 ? '✕' : 'goală';
    const copil = [
      // numărul rândului, mic, în colțul primei căsuțe (ca tabla să rămână cât mai lată pe telefon)
      o.numere && c === 0 ? el('span', { class: 'kl-nr-r', 'aria-hidden': 'true' }, String(r + 1)) : null,
      v === 2 ? el('img', { class: 'kl-kooli', src: o.kooli, alt: '', draggable: 'false' }) : v === 1 ? el('span', { class: 'kl-x', 'aria-hidden': 'true' }, '✕') : null,
    ];
    const eticheta = `rândul ${r + 1}, coloana ${c + 1}, zona ${Z.nume} ${Z.model}: ${ce}`;
    if (!o.onAtinge) {
      tbl.append(el('span', { class: cls.join(' '), role: 'gridcell', 'aria-label': eticheta }, copil));
      continue;
    }
    const b = el('button', { class: cls.join(' '), type: 'button', 'aria-label': eticheta }, copil);
    let ceas = null;
    let lung = false;
    b.addEventListener('pointerdown', () => {
      lung = false;
      clearTimeout(ceas);
      if (o.onLung) ceas = setTimeout(() => {
        lung = true;
        o.onLung(i);
      }, 480);
    });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => clearTimeout(ceas));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('click', () => {
      if (lung) {
        lung = false;
        return;
      }
      o.onAtinge(i);
    });
    tbl.append(b);
  }
  if (!o.numere) return tbl;
  const sus = el('div', { class: 'kl-nr-sus', 'aria-hidden': 'true', style: { '--n': n } }, ...Array.from({ length: n }, (_, k) => el('span', {}, String(k + 1))));
  return el('div', { class: 'kl-tabla-loc' }, sus, tbl);
}

/** Legenda zonelor: culoarea și modelul fiecăreia, cu numele (pentru cine nu deosebește culorile). */
export const legenda = (T) => el('ul', { class: 'kl-legenda', 'aria-label': 'Zonele' }, ...T.zone.map((_, k) => el('li', {}, el('i', { class: `kl-z${k % 8}` }), `${ZONE[k % 8].nume}, ${ZONE[k % 8].model}`)));

const unitateCelule = (T, u) => (u.fel === 'rand' ? T.g.linii[u.k] : u.fel === 'coloana' ? T.g.coloane[u.k] : T.zone[u.k]);

/**
 * O partidă pe o tablă. o: { t (tabla), op ({ nivel, greutate }), deLa (mutările de reluat), kooli (poza),
 * spune(bula, vorbit, emotie), laMutare(m, toate), laGata(st), autoX() (✕ automat în jurul lui Kooli, pornit?),
 * setAutoX(da), faPasul (butonul „✔ Fă pasul”, la tablă), mare (la tablă) }.
 * Întoarce { nod, st }.
 */
export function partida(o) {
  const st = K.kooliNou(o.t, o.op);
  const T = st.T;
  const mutari = [];
  const istoric = []; // grupurile de mutări, pentru ↶
  try {
    for (const m of o.deLa || []) {
      K.muta(st, m);
      mutari.push(m);
    }
  } catch { /* o mutare salvată nu se mai potrivește: continuăm de unde se poate */ }
  let mod = 'ciclu';
  let pas = null; // ajutorul arătat acum
  let rau = [];
  let nou = null;
  let gata = st.gata;
  const loc = el('div', { class: 'kl-masa' });
  const actiuni = el('div', { class: 'kl-actiuni' });
  const rest = el('span', { class: 'kl-rest', 'aria-live': 'polite' });

  const seteaza = (grup) => {
    // grup: [{ i, v }]; fiecare mutare trece prin reguli, ca pe server
    const inainte = grup.map((m) => ({ i: m.i, v: st.cel[m.i] }));
    for (const m of grup) {
      if (st.gata) break;
      K.muta(st, m);
      mutari.push(m);
    }
    istoric.push(inainte.reverse());
    o.laMutare?.(mutari);
  };
  const actualizeaza = () => {
    rau = K.incalcari(T, st.cel).celule;
  };
  const atinge = (i, direct = false) => {
    if (gata) return;
    const v0 = st.cel[i];
    let v;
    if (direct) v = v0 === 2 ? 0 : 2;
    else if (mod === 'x') v = v0 === 1 ? 0 : 1;
    else if (mod === 'kooli') v = v0 === 2 ? 0 : 2;
    else v = (v0 + 1) % 3;
    const grup = [{ i, v }];
    if (v === 2 && o.autoX?.()) for (const j of K.inJur(T, i)) if (st.cel[j] === 0) grup.push({ i: j, v: 1 });
    pas = null;
    seteaza(grup);
    actualizeaza();
    nou = v === 2 ? i : null;
    if (v === 2) {
      const m = K.incalcari(T, st.cel).motive.find((x) => x.a === i || x.b === i);
      if (m) {
        const e = motivIncalcare(m);
        o.spune(e.bula, e.vorbit, 'ganditor');
      }
    }
    deseneaza();
    if (st.gata) termina();
  };
  const inapoi = () => {
    if (gata) return;
    const g = istoric.pop();
    if (!g) return o.spune(VORBE.nimicInapoi, VORBE.nimicInapoi);
    for (const m of g) {
      K.muta(st, m);
      mutari.push(m);
    }
    o.laMutare?.(mutari);
    pas = null;
    nou = null;
    actualizeaza();
    deseneaza();
  };
  const ajutor = () => {
    if (gata) return;
    pas = K.ajutor(T, st.cel);
    let blocate = 0;
    if (pas.tehnica === 'ultimul') {
      // pasul „ultimul loc” vine doar când nu sunt greșeli: căsuțele blocate de la sine sunt cele lângă Kooli puși
      const b = K.blocheaza(T, st.cel);
      blocate = unitateCelule(T, pas.unitati[0]).filter((j) => st.cel[j] === 0 && b[j] === 1).length;
    }
    const e = explica(pas, { blocate });
    o.spune(e.bula, e.vorbit, 'curios');
    deseneaza();
  };
  const faPasul = () => {
    if (!pas || gata) return;
    const grup = [];
    if (pas.tip === 'pune') for (const i of pas.celule) grup.push({ i, v: 2 });
    else if (pas.tip === 'exclude') for (const i of pas.celule) grup.push({ i, v: 1 });
    else if (['incalca', 'gresit', 'xGresit'].includes(pas.tip)) for (const i of pas.celule) if (pas.tip !== 'incalca' || !T.solutie.includes(i)) grup.push({ i, v: 0 });
    if (pas.tip === 'pune' && o.autoX?.()) for (const i of pas.celule) for (const j of K.inJur(T, i)) if (st.cel[j] === 0) grup.push({ i: j, v: 1 });
    if (!grup.length) return;
    pas = null;
    seteaza(grup);
    actualizeaza();
    o.spune(VORBE.fa, VORBE.fa, 'bravo');
    deseneaza();
    if (st.gata) termina();
  };
  const termina = () => {
    gata = true;
    pas = null;
    deseneaza();
    o.laGata?.(st, mutari);
  };
  const stare = (i, b) => {
    const c = [];
    if (rau.includes(i)) c.push('rau');
    if (nou === i) c.push('nou');
    if (gata) c.push('gata');
    if (pas) {
      if ((pas.celule || []).includes(i)) c.push('tinta');
      if ((pas.unitati || []).some((u) => unitateCelule(T, u).includes(i))) c.push('lum');
      // căsuțele blocate de la sine (lângă Kooli sau pe rândul, coloana, zona lui): un ✕ șters, ca să se vadă de ce
      if (b && b[i] === 1 && st.cel[i] === 0 && (pas.unitati || []).some((u) => unitateCelule(T, u).includes(i))) c.push('umbra');
    }
    return c;
  };
  const butonMod = (id, eticheta, ...cont) => el('button', { type: 'button', 'aria-pressed': String(mod === id), 'aria-label': eticheta, title: eticheta, onclick: () => ((mod = id), deseneaza()) }, ...cont);
  const deseneaza = () => {
    const b = pas?.tehnica === 'ultimul' ? K.blocheaza(T, st.cel) : null;
    rc(loc,
      desen({
        T, cel: st.cel, kooli: o.kooli, numere: true,
        stare: (i) => stare(i, b),
        onAtinge: (i) => atinge(i), onLung: (i) => atinge(i, true),
      }),
      legenda(T),
    );
    const puse = st.cel.filter((v) => v === 2).length;
    rest.textContent = gata ? '🎉 Gata!' : puse >= T.n ? `Ai pus ${puse} Kooli din ${T.n}` : `Kooli puși: ${puse} din ${T.n}`;
    rc(actiuni,
      el('button', { class: 'f-btn kl-btn galben', type: 'button', onclick: ajutor, disabled: gata || null }, '💡 Ajutor cu Kooli'),
      o.faPasul && pas && ['pune', 'exclude', 'gresit', 'xGresit', 'incalca'].includes(pas.tip) ? el('button', { class: 'f-btn kl-btn', type: 'button', onclick: faPasul }, '✔ Fă pasul') : null,
      el('button', { class: 'f-btn alb kl-btn', type: 'button', onclick: inapoi, disabled: gata || !istoric.length || null, 'aria-label': 'Înapoi o mutare' }, '↶ Înapoi'),
      el('div', { class: 'kl-mod', role: 'group', 'aria-label': 'Ce pui la atingere' },
        butonMod('ciclu', 'Pe rând: ✕, apoi Kooli', '🔁'),
        butonMod('x', 'Doar ✕', '✕'),
        butonMod('kooli', 'Doar Kooli', el('img', { src: o.kooli, alt: '' }))),
      rest,
      o.setAutoX ? el('label', { class: 'kl-comut' }, el('input', { type: 'checkbox', checked: o.autoX() || null, onchange: (e) => o.setAutoX(e.target.checked) }), '✕ automat în jurul lui Kooli') : null,
    );
  };
  actualizeaza();
  deseneaza();
  const nod = el('div', { class: 'kl' }, loc, actiuni, el('p', { class: 'sj-mic kl-sfat' }, 'Atinge o dată pentru ✕, încă o dată pentru Kooli, a treia oară golești căsuța. Ține apăsat ca să pui direct Kooli.'));
  if (st.gata) setTimeout(termina, 0);
  return { nod, st, mutari };
}
