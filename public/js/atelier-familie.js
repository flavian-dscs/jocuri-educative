// Atelierul de pictură de acasă: sute de planșe de colorat (pe categorii), pictat cu degetul, cu acuarele.
// - „🖌️ Pensula cuminte”: culoarea nu iese din contur; „🖐️ Pictez liber”: poate ieși (mai greu, mai mulți bănuți).
// - „❓ Pictez cu întrebări”: fiecare răspuns corect pictează singur o bucată din desen (ca „Pictorii isteți”).
// Picturile se salvează în „Picturile mele”; pentru o pictură frumoasă copilul primește bănuți.
import { anunta, intreaba } from './dialog-familie.js';
let U; // unelte din familie.js: h, pagina, paginaCentrata, card, api, acasa, eroare, ...
const h = (...a) => U.h(...a);

// ------------------------------------------------------------------ încărcare
let acuarelaGata = null;
function acuarela() {
  if (window.Acuarela) return Promise.resolve(window.Acuarela);
  acuarelaGata ||= new Promise((ok, nu) => {
    const s = document.createElement('script');
    s.src = '/games/shared/acuarela.js';
    s.onload = () => ok(window.Acuarela);
    s.onerror = () => ((acuarelaGata = null), nu(new Error('Nu am putut încărca acuarelele. Verifică internetul.')));
    document.head.append(s);
  });
  return acuarelaGata;
}
let indexGata = null;
const categorii = {};
const DOSAR = '/games/shared/planse/';
function catalog() {
  indexGata ||= fetch(DOSAR + 'index.json').then((r) => {
    if (!r.ok) throw new Error('Nu am putut încărca planșele.');
    return r.json();
  }).catch((e) => {
    indexGata = null;
    throw e;
  });
  return indexGata;
}
async function planseDin(cat) {
  if (cat === 'kooli') return (await acuarela()).inOrdine();
  if (cat === 'sezon') return (await import('./sezon/planse.mjs')).PLANSE; // 🌸 planșele de sezon (Ș4)
  categorii[cat] ||= fetch(DOSAR + cat + '.json').then((r) => {
    if (!r.ok) throw new Error('Nu am putut încărca planșele.');
    return r.json();
  }).catch((e) => {
    delete categorii[cat];
    throw e;
  });
  return categorii[cat];
}
async function plansa(cat, id) {
  const lista = await planseDin(cat);
  return lista.find((d) => d.id === id);
}

// ------------------------------------------------------------------ alegerile copilului (pe dispozitiv)
const cheie = (c, k) => `atelier:${c.id}:${k}`;
const citeste = (c, k, implicit) => {
  try {
    const v = localStorage.getItem(cheie(c, k));
    return v == null ? implicit : JSON.parse(v);
  } catch {
    return implicit;
  }
};
const scrie = (c, k, v) => {
  try {
    localStorage.setItem(cheie(c, k), JSON.stringify(v));
  } catch {
    /* fără spațiu: nu e grav */
  }
};

// ------------------------------------------------------------------ ecranul principal
export async function atelierEcran(unelte, c) {
  U = unelte;
  U.paginaCentrata(U.card(h('p', { class: 'f-centru' }, '🎨 Pregătim pensulele…')));
  let A, idx, d, desene;
  try {
    [A, idx, d, desene] = await Promise.all([acuarela(), catalog(), U.drumul(c), U.api(`/copii/${c.id}/desene`).catch(() => ({ desene: [] }))]);
  } catch (e) {
    return U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Înapoi'))));
  }
  if (d.ramas === 0) return U.gataPeAzi(c);
  const pictate = new Set(desene.desene.map((x) => x.desen));
  const lectii = lectiiPentruIntrebari(d);
  const cuIntrebari = c.grade > 0 && lectii.length > 0;
  let mod = citeste(c, 'mod', 'cuminte');
  if (mod === 'intrebari' && !cuIntrebari) mod = 'cuminte';
  let cat = citeste(c, 'categorie', 'animale');
  const SZ = await import('./sezon/planse.mjs').catch(() => null); // 🌸 de sezon: sărbătoarea care vine e prima
  const sezon = SZ ? { id: 'sezon', nume: 'De sezon', icon: '🌸', planse: SZ.catalog(SZ.inOrdine()) } : null;
  const CATEGORII = [{ id: 'kooli', nume: 'Ale lui Kooli', icon: '⭐', planse: A.inOrdine().map((x) => ({ id: x.id, nume: x.nume, icon: x.icon, zone: x.piese.length })) }, ...(sezon ? [sezon] : []), ...idx.categorii];
  if (!CATEGORII.some((x) => x.id === cat)) cat = 'animale';
  const total = CATEGORII.reduce((s, x) => s + x.planse.length, 0);

  const moduri = h('div', { class: 'at-moduri' });
  const chips = h('div', { class: 'at-chips' });
  const grila = h('div', { class: 'at-grila' });
  const desenModuri = () =>
    moduri.replaceChildren(
      ...[
        ['cuminte', '🖌️', 'Pensula cuminte', 'Culoarea nu iese din contur'],
        ['liber', '🖐️', 'Pictez liber', 'Mai greu: +2 💰 dacă e frumos'],
        cuIntrebari ? ['intrebari', '❓', 'Pictez cu întrebări', 'Răspunzi și se pictează singur'] : null,
      ].filter(Boolean).map(([m, ic, t, s]) => h('button', { class: `at-mod ${mod === m ? 'ales' : ''}`, onclick: () => ((mod = m), scrie(c, 'mod', m), desenModuri(), desenGrila()) }, h('span', { class: 'ic' }, ic), h('b', {}, t), h('small', {}, s))),
    );
  const desenChips = () =>
    chips.replaceChildren(...CATEGORII.map((x) => h('button', { class: `at-chip ${x.id === cat ? 'ales' : ''}`, onclick: () => ((cat = x.id), scrie(c, 'categorie', cat), desenChips(), desenGrila()) }, `${x.icon} ${x.nume}`)));
  function desenGrila() {
    const C = CATEGORII.find((x) => x.id === cat);
    // la întrebări: planșele cu prea multe zone ar ține prea mult
    const lista = C.planse.filter((p) => mod !== 'intrebari' || p.zone <= 24);
    grila.replaceChildren(
      ...lista.map((p) =>
        h('button', { class: `at-plansa ${pictate.has(p.id) ? 'facuta' : ''}`, title: p.nume, onclick: async () => {
          const desen = await plansa(cat, p.id).catch(() => null);
          if (!desen) return anunta('Nu am putut deschide planșa. Verifică internetul.');
          if (mod === 'intrebari') pictezCuIntrebari(c, desen, d, lectii);
          else pictez(c, desen, mod, d);
        } }, h('span', { class: 'em' }, p.icon), h('small', {}, p.nume), pictate.has(p.id) ? h('i', { class: 'bifa' }, '✓') : null),
      ),
    );
  }
  desenModuri();
  desenChips();
  desenGrila();
  const cron = U.cronometruJoc(c, d.ramas, () => U.gataPeAzi(c));
  U.pagina(
    h('div', { class: 'f-bara' },
      h('button', { class: 'btn-mic', title: 'Acasă', onclick: () => (cron.opreste(), U.acasa(c)) }, '←'),
      h('div', { class: 'nume' }, '🎨 Atelierul de pictură', h('small', {}, `${total} de planșe · 💰 ${d.elev.coins ?? 0}`)),
      h('div', { class: 'dreapta' }, cron.pill, h('button', { class: 'btn-mic', title: 'Picturile mele', onclick: () => (cron.opreste(), U.galerieDesene(c)) }, '🖼️'))),
    U.card(h('h2', {}, 'Cum pictezi azi?'), moduri),
    U.card(chips, grila, h('p', { class: 'f-mic f-centru at-credit' }, idx.credit)),
    U.kooli(c, 'atelier'),
  );
  setTimeout(() => chips.querySelector('.ales')?.scrollIntoView({ inline: 'center', block: 'nearest' }), 50);
}

/** Lecțiile din care punem întrebări: cele parcurse; dacă nu sunt, cele deschise. */
function lectiiPentruIntrebari(d) {
  const toate = d.materii.flatMap((m) => m.unitati.flatMap((u) => u.lectii)).filter((l) => !l.doarAnimata && !l.blocata);
  const facute = toate.filter((l) => l.parcursa);
  return (facute.length >= 3 ? facute : toate).map((l) => l.id);
}

// ------------------------------------------------------------------ pictatul cu degetul
function pictez(c, desen, mod, d) {
  const A = window.Acuarela;
  const N = Math.min(1000, Math.max(600, Math.round(Math.min(innerWidth, innerHeight) * (devicePixelRatio || 1))));
  const P = new A.Plansa(desen, { marime: N, interactiv: true, peContur: mod !== 'liber', raza: 16 });
  const start = Date.now();
  // culorile: întâi cele ale modelului (ca să-l poată picta „la fel”), apoi ➕ toată cutia, apoi 🌈 orice culoare
  const deschisa = (cul) => { const [r, g, b] = [1, 3, 5].map((k) => parseInt(cul.slice(k, k + 2), 16)); return 0.2126 * r + 0.7152 * g + 0.0722 * b > 235; };
  const aleModelului = [...new Set(desen.piese.filter((p) => !p.fix).map((p) => p.culoare.toLowerCase()))].filter((x) => /^#[0-9a-f]{6}$/.test(x) && !deschisa(x)).slice(0, 10);
  const cutie = A.CULORI.map((k) => [k.c, k.nume]).filter(([x]) => !aleModelului.includes(x.toLowerCase()));
  const aleMele = citeste(c, 'culori-mele', []).filter((x) => /^#[0-9a-f]{6}$/.test(x)).slice(0, 6);
  if (aleModelului.length) P.culoare = aleModelului[0];
  let toataCutia = !aleModelului.length;
  const paleta = h('div', { class: 'at-paleta' });
  const curcubeu = h('div', { class: 'at-curcubeu-loc' });
  const alege = (cul) => ((P.culoare = cul), (P.unealta = 'pensula'), desenPaleta(), desenUnelte());
  const buton = ([cul, nume]) => h('button', { class: `at-culoare ${P.unealta === 'pensula' && P.culoare === cul ? 'aleasa' : ''}`, title: nume, 'aria-label': nume, style: { '--c': cul }, onclick: () => alege(cul) });
  const desenPaleta = () =>
    paleta.replaceChildren(
      ...(aleModelului.length ? [h('span', { class: 'at-eticheta' }, '🖼️ Ca în model')] : []),
      ...aleModelului.map((x) => buton([x, 'Culoarea din model'])),
      ...(toataCutia ? [h('span', { class: 'at-eticheta' }, '🎨 Alte culori'), ...cutie.map(buton), ...aleMele.map((x) => buton([x, 'Culoarea mea']))] : []),
      aleModelului.length ? h('button', { class: `at-culoare plus ${toataCutia ? 'deschis' : ''}`, title: toataCutia ? 'Mai puține culori' : 'Mai multe culori', 'aria-label': 'Mai multe culori', onclick: () => ((toataCutia = !toataCutia), desenPaleta()) }, toataCutia ? '−' : '➕') : null,
      h('button', { class: 'at-culoare curcubeu', title: 'Alege orice culoare', 'aria-label': 'Alege orice culoare', onclick: () => arataCurcubeu() }, '🌈'),
    );
  // curcubeul: atingi și tragi cu degetul până găsești nuanța dorită
  function arataCurcubeu() {
    if (curcubeu.firstChild) return curcubeu.replaceChildren();
    const W = 300, H = 150;
    const cv = h('canvas', { class: 'at-curcubeu', width: W, height: H });
    const x = cv.getContext('2d', { willReadFrequently: true });
    for (let i = 0; i < W; i++) {
      const g = x.createLinearGradient(0, 0, 0, H - 24);
      g.addColorStop(0, `hsl(${(i / W) * 360},95%,88%)`);
      g.addColorStop(0.5, `hsl(${(i / W) * 360},90%,52%)`);
      g.addColorStop(1, `hsl(${(i / W) * 360},85%,22%)`);
      x.fillStyle = g;
      x.fillRect(i, 0, 1, H - 24);
    }
    const gri = x.createLinearGradient(0, 0, W, 0);
    gri.addColorStop(0, '#ffffff');
    gri.addColorStop(1, '#111111');
    x.fillStyle = gri;
    x.fillRect(0, H - 24, W, 24);
    const mostra = h('span', { class: 'at-mostra', style: { background: P.culoare } });
    let ales = null;
    const ia = (e) => {
      const r = cv.getBoundingClientRect();
      const px = Math.max(0, Math.min(W - 1, ((e.clientX - r.left) / r.width) * W));
      const py = Math.max(0, Math.min(H - 1, ((e.clientY - r.top) / r.height) * H));
      const [R, G, B] = x.getImageData(px | 0, py | 0, 1, 1).data;
      ales = '#' + [R, G, B].map((v) => v.toString(16).padStart(2, '0')).join('');
      mostra.style.background = ales;
    };
    cv.addEventListener('pointerdown', (e) => (cv.setPointerCapture(e.pointerId), ia(e)));
    cv.addEventListener('pointermove', (e) => e.buttons && ia(e));
    const gata = h('button', { class: 'f-btn', onclick: () => {
      if (!ales) return;
      if (!aleMele.includes(ales)) aleMele.unshift(ales), aleMele.splice(6), scrie(c, 'culori-mele', aleMele);
      toataCutia = true;
      curcubeu.replaceChildren();
      alege(ales);
    } }, '✅ Asta vreau');
    curcubeu.replaceChildren(h('div', { class: 'at-curcubeu-cutie' }, h('b', {}, '🌈 Atinge curcubeul și alege culoarea ta'), cv, h('div', { class: 'at-rand' }, mostra, h('div', { style: { display: 'flex', gap: '6px' } }, h('button', { class: 'f-btn alb', onclick: () => curcubeu.replaceChildren() }, 'Închide'), gata))));
  }
  // modelul: cum ar putea arăta la final (atingi ca să-l vezi mare)
  const model = A.miniatura(desen, { marime: 240, pictat: true });
  const modelMare = h('div', { class: 'at-model-mare', onclick: () => modelMare.remove() }, h('div', {}, h('b', {}, '🖼️ Modelul'), model.cloneNode(true), h('small', {}, 'Atinge ca să te întorci la pictat')));
  modelMare.querySelector('canvas').getContext('2d').drawImage(model, 0, 0);
  const butonModel = h('button', { class: 'at-model', title: 'Modelul: așa poate arăta la final', onclick: () => document.body.append(modelMare) }, model, h('small', {}, 'Modelul'));
  const marimi = h('div', { class: 'at-marimi' });
  const unelte = h('div', { class: 'at-unelte' });
  const desenMarimi = () =>
    marimi.replaceChildren(...[[9, 'subțire'], [16, 'mijlocie'], [28, 'groasă']].map(([r, n]) => h('button', { class: `at-marime ${P.raza === r ? 'aleasa' : ''}`, title: `Pensula ${n}`, onclick: () => ((P.raza = r), desenMarimi()) }, h('i', { style: { width: `${r * 0.9}px`, height: `${r * 0.9}px` } }))));
  const desenUnelte = () =>
    unelte.replaceChildren(
      h('button', { class: `btn-mic ${P.unealta === 'apa' ? 'ales' : ''}`, title: 'Apa: deschide culoarea', onclick: () => ((P.unealta = P.unealta === 'apa' ? 'pensula' : 'apa'), desenUnelte(), desenPaleta()) }, '💧'),
      h('button', { class: `btn-mic ${P.peContur ? 'ales' : ''}`, title: P.peContur ? 'Pensula cuminte: nu iese din contur' : 'Pictez liber', onclick: () => ((P.peContur = !P.peContur), (mod = P.peContur ? 'cuminte' : 'liber'), scrie(c, 'mod', mod), desenUnelte()) }, P.peContur ? '🖌️' : '🖐️'),
      h('button', { class: 'btn-mic', title: 'Înapoi un pas', onclick: () => P.inapoi() }, '↩️'),
      h('button', { class: 'btn-mic', title: 'Șterge tot', onclick: async () => P.aPictat() && (await intreaba('Ștergi toată pictura?')) && P.sterge() }, '🗑️'),
    );
  desenPaleta();
  desenMarimi();
  desenUnelte();
  const iesi = async () => {
    if (P.aPictat() && !(await intreaba('Ieși fără să salvezi pictura?', { da: 'Da, ies', nu: 'Rămân' }))) return;
    cron.opreste();
    P.elibereaza();
    atelierEcran(U, c);
  };
  const cron = U.cronometruJoc(c, d.ramas, () => (P.aPictat() ? termina() : (P.elibereaza(), U.gataPeAzi(c))));
  async function termina() {
    if (!P.aPictat()) return anunta('Pictează puțin înainte! 🖌️');
    cron.opreste();
    const a = P.acoperire(0.9);
    a.model = P.caModelul().parte;
    const imagine = P.exporta('image/jpeg', 0.86, Math.min(900, N));
    const lucru = Math.round((Date.now() - start) / 1000);
    P.elibereaza();
    await salveaza(c, { imagine, desen, mod: P.peContur ? 'cuminte' : 'liber', a, sec: lucru });
  }
  U.pagina(
    h('div', { class: 'f-bara' },
      h('button', { class: 'btn-mic', title: 'Înapoi la planșe', onclick: iesi }, '←'),
      h('div', { class: 'nume' }, `${desen.icon} ${desen.nume}`),
      h('div', { class: 'dreapta' }, U.kooli(c, 'pictez', { inBara: true }), cron.pill, h('button', { class: 'btn-mic at-salvez', title: 'Am terminat: salvez pictura', onclick: termina }, '💾 Salvez'))),
    h('div', { class: 'at-sevalet' }, P.el),
    h('div', { class: 'at-cutie' }, h('div', { class: 'at-cutie-sus' }, butonModel, paleta), curcubeu, h('div', { class: 'at-rand' }, marimi, unelte)),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: termina }, '✅ Am terminat, salvez')),
  );
  app().firstChild.classList.add('at-pictez');
  const zi = new Date().toLocaleDateString('en-CA');
  if (citeste(c, 'model-spus', '') !== zi) {
    scrie(c, 'model-spus', zi);
    setTimeout(() => U.spune?.('Uite modelul! Poți să-l pictezi la fel, sau cu culorile tale. Cum îți place!'), 600);
  }
}
const app = () => document.getElementById('app');

// ------------------------------------------------------------------ pictatul cu întrebări
async function pictezCuIntrebari(c, desen, d, lectii) {
  const A = window.Acuarela;
  U.paginaCentrata(U.card(h('p', { class: 'f-centru' }, '❓ Pregătim întrebările…')));
  try {
    await U.incarcaMotor(c?.grade);
  } catch (e) {
    return U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => atelierEcran(U, c) }, '← Înapoi'))));
  }
  const J = window.Joc;
  A.pregateste(desen);
  const zone = desen.dePictat;
  const pePas = Math.max(1, Math.ceil(zone.length / 10)); // cel mult 10 răspunsuri corecte
  const nevoie = Math.ceil(zone.length / pePas);
  const intrebari = U.genereaza(lectii, nevoie * 3);
  const P = new A.Plansa(desen, { marime: Math.min(900, Math.max(600, Math.round(innerWidth * (devicePixelRatio || 1)))) });
  const start = Date.now();
  let k = 0; // următoarea zonă
  let q = 0;
  let corecte = 0;
  let gata = false;
  const progres = h('div', { class: 'f-progres' });
  const zona = h('div', { class: 'f-zona' });
  const sevalet = h('div', { class: 'at-sevalet mic' }, P.el);
  const arataProgres = () => progres.replaceChildren(h('span', {}, `🖌️ ${Math.min(k, zone.length)} / ${zone.length}`), h('div', { class: 'bara-p' }, h('span', { style: { width: `${(100 * k) / zone.length}%` } })), h('span', {}, `⭐ ${corecte}`));
  const cron = U.cronometruJoc(c, d.ramas, () => ((gata = true), (P.oprit = true), J.opresteVocea(), P.elibereaza(), U.gataPeAzi(c)));
  const iesi = async () => {
    if (k && !(await intreaba('Ieși? Pictura neterminată nu se salvează.', { da: 'Da, ies', nu: 'Rămân' }))) return;
    gata = true;
    P.oprit = true;
    J.opresteVocea();
    cron.opreste();
    P.elibereaza();
    atelierEcran(U, c);
  };
  U.pagina(
    h('div', { class: 'f-bara' },
      h('button', { class: 'btn-mic', title: 'Înapoi la planșe', onclick: iesi }, '←'),
      h('div', { class: 'nume' }, `${desen.icon} ${desen.nume}`, h('small', {}, 'Răspunde și pictura se face singură')),
      h('div', { class: 'dreapta' }, U.kooli(c, 'lectie', { inBara: true }), cron.pill)),
    sevalet,
    U.card(progres, zona),
  );
  app().firstChild.classList.add('at-intrebari');
  arataProgres();
  function urmatoarea() {
    if (gata) return;
    const ex = intrebari[q++ % intrebari.length];
    if (!U.citesteSingur(c)) setTimeout(() => !gata && zona.firstChild?.isConnected && !zona.firstChild.classList.contains('raspuns-dat') && J.citeste(ex, zona.firstChild), 350);
    zona.replaceChildren(J.raspunsuri(ex, {
      taste: ['1', '2', '3', '4'],
      onRaspuns(corect) {
        if (gata) return;
        if (!corect) {
          J.sunet.gresit();
          sevalet.classList.remove('trist');
          void sevalet.offsetWidth;
          sevalet.classList.add('trist');
          return setTimeout(urmatoarea, 1800);
        }
        J.sunet.ok();
        corecte++;
        const acum = zone.slice(k, k + pePas);
        k += acum.length;
        arataProgres();
        sevalet.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        acum.reduce((p, i) => p.then(() => (gata ? null : P.picteazaPiesa(i, { durata: 700 }))), Promise.resolve()).then(async () => {
          if (gata) return;
          if (k >= zone.length) {
            gata = true;
            cron.opreste();
            J.opresteVocea();
            const imagine = P.exporta('image/jpeg', 0.86, 800);
            P.elibereaza();
            return salveaza(c, { imagine, desen, mod: 'intrebari', a: { pictate: zone.length, total: zone.length, parte: 1, iesit: 0 }, sec: Math.round((Date.now() - start) / 1000) });
          }
          setTimeout(urmatoarea, 200);
        });
      },
    }));
  }
  urmatoarea();
}

// ------------------------------------------------------------------ salvarea și bănuții
const PRAG_MODEL = 0.7; // cât din desen trebuie să aibă culorile modelului ca să fie „la fel ca modelul”
const A = () => window.Acuarela;
async function salveaza(c, { imagine, desen, mod, a, sec }) {
  U.paginaCentrata(U.card(h('p', { class: 'f-centru' }, '🖼️ Punem pictura în ramă…')));
  // nota: cât din suprafața desenului e pictată (zonele mici nu cântăresc cât cele mari)
  const parte = a.parte ?? (a.total ? a.pictate / a.total : 0);
  const stele = parte >= 0.9 ? 3 : parte >= 0.6 ? 2 : parte >= 0.3 ? 1 : 0;
  let r;
  try {
    r = await U.api(`/copii/${c.id}/desene`, { imagine, desen: desen.id, titlu: desen.nume, mod, zone_pictate: Math.round(parte * a.total), zone_total: a.total, iesit: Math.round(a.iesit * 100) / 100, ca_modelul: Math.round((a.model ?? 0) * 100) / 100, sec });
  } catch (e) {
    return U.paginaCentrata(U.card(U.eroare(e.message), h('img', { class: 'at-rezultat-img', src: imagine, alt: desen.nume }),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => salveaza(c, { imagine, desen, mod, a, sec }) }, 'Încearcă din nou'), h('button', { class: 'f-btn alb', onclick: () => atelierEcran(U, c) }, 'Renunț'))));
  }
  // două drumuri bune: la fel ca modelul (cu un bănuț în plus) sau cu culorile lui (creativ)
  const caModelul = mod !== 'intrebari' && stele === 3 && (a.model ?? 0) >= PRAG_MODEL && a.iesit < 0.3; // și fără mult fundal pictat
  const mesaj = stele === 3
    ? caModelul
      ? 'Bravo, felicitări! Ai pictat exact ca modelul! 🎯'
      : mod === 'intrebari'
        ? 'Bravo! Ai pictat tot desenul!'
        : `Bravo! Ai pictat tot desenul cu culorile tale. Ești creativ! 🌈${mod === 'liber' && a.iesit < 0.12 ? ' Și n-ai ieșit din contur!' : ''}`
    : stele === 2 ? 'Foarte frumos! Mai erau câteva bucăți albe.' : stele === 1 ? 'Frumos început! Data viitoare pictează tot desenul.' : 'Am păstrat pictura. Pictează mai mult ca să primești bănuți!';
  if (r.bani) window.Joc?.sunet?.ok?.();
  U.spune?.(mesaj);
  U.paginaCentrata(U.card(
    h('div', { class: 'f-intro' },
      h('div', { class: 'at-stele' }, '⭐'.repeat(stele) + '☆'.repeat(3 - stele)),
      h('h1', {}, mesaj),
      mod === 'intrebari' ? h('img', { class: 'at-rezultat-img', src: imagine, alt: desen.nume })
        : h('div', { class: 'at-comparatie' },
          h('figure', {}, h('img', { class: 'at-rezultat-img', src: imagine, alt: desen.nume }), h('figcaption', {}, 'Pictura ta')),
          h('figure', { class: 'mic' }, A().miniatura(desen, { marime: 200, pictat: true }), h('figcaption', {}, 'Modelul'))),
      r.model ? h('p', { class: 'f-sub' }, '🎯 +1 bănuț pentru că ai urmat modelul') : null,
      r.bani ? h('p', { class: 'at-bani' }, `+${r.bani} 💰 bănuți`) : r.plafon ? h('p', { class: 'f-sub' }, 'Ai strâns toți bănuții de azi din atelier. Mâine primești alții! 🌙') : null,
      h('p', { class: 'f-sub' }, 'Pictura e în „Picturile mele”.')),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'f-btn', onclick: () => atelierEcran(U, c) }, '🎨 Încă o planșă'),
      h('button', { class: 'f-btn alb', onclick: () => U.galerieDesene(c) }, '🖼️ Picturile mele'))));
}
