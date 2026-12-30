// 🏝️ Ținutul Meșterilor, insula 1 „Câmpia” (6–11 ani), pe motorul „Scânteia” (public/js/motor/).
// Jocul leagă pachetul de date (harta.mjs + *.json din dosarul acesta) de motor: lumea, personajele, misiunile,
// atelierul, construcțiile după plan, dialogul cu un singur vorbitor, salvarea. Premiile le dă doar serverul
// (server/tinutul.js), după ce verifică el însuși regulile.
// Se deschide din aplicația pentru familii (familie.js → porneste(copil, unelte)) sau direct din index.html.
import { Lume } from '../../js/motor/lume.mjs';
import { ID, BLOCURI, blocDinObiect, numeObiect, iconObiect } from '../../js/motor/blocuri.mjs';
import { Inventar, poateFace, fa } from '../../js/motor/inventar.mjs';
import * as K from '../../js/motor/constructii.mjs';
import * as Mi from '../../js/motor/misiuni.mjs';
import { Entitati, miscaJucator } from '../../js/motor/entitati.mjs';
import { Bucla } from '../../js/motor/nucleu.mjs';
import { Calitate, miscareRedusa } from '../../js/motor/calitate.mjs';
import { Randare, iconita } from '../../js/motor/randare3d.mjs';
import * as Mo from '../../js/motor/modele.mjs';
import { Intrare } from '../../js/motor/intrare.mjs';
import { Hud, h } from '../../js/motor/hud.mjs';
import * as Dl from '../../js/motor/dialog.mjs';
import { sunet, rosteste, opresteVocea, lipsa } from '../../js/motor/sunet.mjs';
import { Salvare } from '../../js/motor/salvare.mjs';
import { puneEmotie, kooliDupaVoce } from '../../js/emotii.js';
import * as H from './harta.mjs';

const { THREE } = Mo;
const AICI = new URL('.', import.meta.url).href;
const json = (f) => fetch(AICI + f).then((r) => (r.ok ? r.json() : Promise.reject(new Error(f))));
const RAZA_MANA = 6; // cât de departe ajunge copilul cu mâna (cuburi)

/**
 * Pornește jocul. c: copilul ({ id, first_name, voce? }); U: uneltele aplicației
 * { api(url, body, method), acasa(c), date? (cererea de start, pornită deja), cronometruJoc?, gataPeAzi?, confetti? }.
 */
export async function porneste(c, U) {
  const t0 = performance.now();
  document.querySelector('.sc-ecran')?.remove();
  const ecran = h('div', { class: 'sc-ecran', 'data-joc': 'tinutul-mesterilor' }, h('p', { class: 'sc-incarca', style: 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800' }, 'Se încarcă Ținutul Meșterilor… 🏝️'));
  document.body.append(ecran);
  document.body.classList.add('sc-deschis');
  let d;
  let joc;
  let misiuni;
  let planuri;
  let retete;
  let dialoguri;
  try {
    [d, joc, misiuni, planuri, retete, dialoguri] = await Promise.all([U.date || U.api(`/copii/${c.id}/tinutul`), json('joc.json'), json('misiuni.json'), json('planuri.json'), json('retete.json'), json('dialog.json')]);
  } catch (e) {
    ecran.remove();
    document.body.classList.remove('sc-deschis');
    throw e;
  }
  if (d.ramas === 0 && U.gataPeAzi) {
    ecran.remove();
    document.body.classList.remove('sc-deschis');
    return U.gataPeAzi(c);
  }
  ecran.replaceChildren();

  // ---------------------------------------------------------------- lumea: cea generată + ce a schimbat copilul
  const baza = H.genereaza();
  const lume = baza.copie();
  const salvare = new Salvare({
    cheie: `${c.id}:${joc.id}`,
    trimite: (b) => U.api(`/copii/${c.id}/tinutul`, b, 'PUT'),
    laStare: (t) => hud?.stare(t),
  });
  const ales = await salvare.alege(d);
  lume.importa(ales.bucati);
  lume.schimbate.clear();
  for (const k of ales.deTrimis || []) lume.schimbate.add(k);
  const s0 = ales.stare || {};
  let st = Mi.curata(misiuni, { ...(s0.misiuni || {}), gata: d.gata });
  st.gata = [...d.gata];
  const inv = new Inventar(s0.inventar);
  const aflate = () => new Set(st.aflate);
  const p = { ...joc.start, ...(s0.poz || {}), vy: 0, jos: false };
  p.acasa = { ...joc.start };
  const ziua = { intro: !!s0.intro, salut: !!s0.salut };
  let bani = d.bani;
  let chei = d.chei;
  let cufarAzi = d.cufar;

  // ---------------------------------------------------------------- motorul
  const cal = new Calitate((n) => randare.setCalitate(n));
  const randare = new Randare(ecran, lume, cal);
  Mo.lumini(randare.scene);
  randare.tot();
  const ent = new Entitati(lume);
  const modele = new Map();
  const kooliM = c.kooli || kooliDupaVoce(c.voce);
  const personaje = {};
  for (const [id, x] of Object.entries(joc.personaje)) {
    const mascota = id === 'kooli' ? kooliM : x.mascota;
    personaje[id] = { nume: x.nume, mascota };
    ent.adauga({ id, poz: { x: x.poz[0], y: x.poz[1], z: x.poz[2] }, viteza: x.comportament === 'urmeaza' ? 4.4 : 1.1, comportament: { fel: x.comportament, raza: 1.6 }, interact: { raza: 2.8 } });
    const m = Mo.mascota(mascota, x.nume, id === 'kooli' ? 1.3 : 1.6);
    const semn = Mo.semn('❗');
    semn.position.y = (id === 'kooli' ? 1.3 : 1.6) + 0.85;
    semn.visible = false;
    m.add(semn);
    m.userData.semn = semn;
    randare.scene.add(m);
    modele.set(id, m);
  }
  const eu = Mo.mester(d.eu?.gender);
  randare.scene.add(eu);
  const cufarM = Mo.cufar();
  cufarM.position.set(...joc.cufar.poz);
  randare.scene.add(cufarM);
  // roata morii care se învârte (lângă cubul-roată, în apă) și lumina becului din far
  const zm = planuri.moara.zona;
  const roata = Mo.roataMorii();
  roata.position.set(zm.x + 3.1, zm.y - 0.25, zm.z + 1.5);
  roata.visible = false;
  randare.scene.add(roata);
  const bec = Mo.lumina(4.5);
  bec.position.set(H.FAR.bec[0] + 0.5, H.FAR.bec[1] + 0.5, H.FAR.bec[2] + 0.5);
  bec.visible = false;
  randare.scene.add(bec);
  // numerele de pe apă, la măsurat pârâul (1, 2, 3, 4, 5)
  const numere = new THREE.Group();
  for (let x = H.RAU.x0; x <= H.RAU.x1; x++) {
    const n = Mo.textSprite(String(x - H.RAU.x0 + 1), 0.55);
    n.material.depthTest = true;
    n.position.set(x + 0.5, H.SOL + 1.4, planuri.pod.zona.z + 1);
    numere.add(n);
  }
  numere.visible = false;
  randare.scene.add(numere);

  // ---------------------------------------------------------------- ce se vede peste joc
  let ocupat = false; // un dialog sau un panou e deschis
  let aleasa = null; // obiectul din mână
  const hud = new Hud(ecran, {
    laIesire: () => iesi(),
    laCeFac: () => ceFac(),
    laIntro: () => arataIntro(),
    laActiune: () => actiune(),
    laPune: () => pune(),
    laUrmator: () => puneFantoma(),
    laSari: () => (intrare.sari = true),
    laAtelier: () => atelier(),
    laObiect: (k) => {
      aleasa = aleasa === k ? null : k;
      deseneazaInventar();
      reimprospateaza();
    },
  });
  const ceas = U.cronometruJoc?.(c, d.ramas, () => iesi(() => U.gataPeAzi?.(c)), { tura: true });
  if (ceas?.pill) {
    hud.timp.replaceWith(ceas.pill);
    ceas.pill.classList.add('sc-pill');
  }
  const intrare = new Intrare(randare.renderer.domElement, {
    joy: hud.joy,
    trezeste: () => bucla.trezeste(),
    laAtingere: (x, y) => atingere(x, y),
    laTasta: (k) => {
      if (ocupat) return;
      if (k === 'e' || k === 'enter') actiune();
      else if (k === 'f') pune();
      else if (k === 'c') puneFantoma();
      else if (k === 'h') ceFac();
      else if (k === 'q') {
        const l = inv.lista().map(([x]) => x).filter((x) => blocDinObiect(x));
        aleasa = l.length ? l[(l.indexOf(aleasa) + 1) % l.length] : null;
        deseneazaInventar();
        reimprospateaza();
      }
    },
  });
  const deschide = () => {
    ocupat = true;
    ecran.classList.add('sc-ocupat');
    intrare.opreste(true);
  };
  const inchide = () => {
    ocupat = false;
    ecran.classList.remove('sc-ocupat');
    intrare.opreste(false);
    reimprospateaza();
    bucla.trezeste();
  };
  const vorbeste = (text, cine = 'kooli') => rosteste(text, personaje[cine]?.mascota || cine);

  // ---------------------------------------------------------------- unde e ținta, ce face pasul
  const loc = (unde) => {
    if (!unde) return null;
    if (joc.locuri[unde]) return joc.locuri[unde].poz;
    const e = ent.get(unde);
    if (e) return [e.poz.x, e.poz.y, e.poz.z];
    const pl = planuri[unde];
    if (pl) return [pl.zona.x + pl.zona.w / 2, pl.zona.y, pl.zona.z + pl.zona.d / 2];
    return null;
  };
  const dist = (q) => (q ? Math.hypot(q[0] - p.x, q[2] - p.z) : Infinity);
  const ctx = () => ({ inventar: inv, aproape: (unde, r) => dist(loc(unde)) <= r });
  const pasAcum = () => Mi.pasCurent(misiuni, st);
  const moaraMerge = () => st.gata.includes('moara') || (st.misiune === 'moara' && st.pas > misiuni.find((m) => m.id === 'moara').pasi.findIndex((x) => x.tip === 'porneste'));
  const becAprins = () => K.verifica({ ...planuri.circuit, reguli: planuri.circuit.la_final }, lume, baza).every((r) => r.ok);

  let salvareProgramata = null;
  const stareJoc = () => ({ misiuni: st, inventar: inv.json(), poz: { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2), yaw: +p.yaw.toFixed(3) }, ...ziua });
  const programeazaSalvare = (ms = 4000) => {
    clearTimeout(salvareProgramata);
    salvareProgramata = setTimeout(() => salveazaAcum(), ms);
  };
  let ultimaSalvare = 0;
  async function salveazaAcum() {
    clearTimeout(salvareProgramata);
    const doar = new Set(lume.schimbate);
    const delta = lume.exporta(baza, doar);
    const tot = lume.exporta(baza);
    lume.schimbate.clear();
    ultimaSalvare = performance.now();
    try {
      const ok = await salvare.salveaza({ tot, delta, stare: stareJoc() });
      if (!ok) for (const k of doar) lume.schimbate.add(k);
      return ok;
    } catch (e) {
      for (const k of doar) lume.schimbate.add(k);
      hud.mesaj(e.message || 'Nu s-a salvat.');
      return false;
    }
  }

  /** Un eveniment din joc → misiunile merg mai departe. */
  function eveniment(ev) {
    const inainte = pasAcum();
    const r = Mi.aplica(misiuni, st, ev, ctx());
    st = r.st;
    for (const pas of r.facute) {
      sunet('bifat');
      hud.mesaj(`✅ ${pas.text}`);
      if (pas.primeste) for (const [k, n] of Object.entries(pas.primeste)) inv.pune(k, n);
    }
    if (r.facute.length) {
      deseneazaInventar();
      programeazaSalvare();
    }
    if (r.terminata) termina(r.terminata);
    const dupa = pasAcum();
    if (r.facute.length && dupa?.pas && dupa.pas !== inainte?.pas) setTimeout(() => !ocupat && hud.mesaj(`🎯 ${dupa.pas.text}`, 3500), 1600);
    reimprospateaza();
    return r;
  }

  let terminaInCurs = false;
  async function termina(m) {
    if (terminaInCurs) return;
    terminaInCurs = true;
    try {
      await salveazaAcum();
      const r = await U.api(`/copii/${c.id}/tinutul/misiuni/${m.id}`, {});
      st = Mi.confirma(st, m.id);
      bani = r.bani;
      chei = r.chei;
      hud.setBani(bani);
      hud.setChei(chei);
      sunet('fanfara');
      U.confetti?.();
      programeazaSalvare(500);
      deschide();
      const urm = Mi.pasCurent(misiuni, st);
      const inchidePanou = hud.panou([
        h('h2', {}, `🎉 ${m.icon} ${m.titlu}: gata!`),
        h('p', {}, `🧠 Ce ai învățat: ${m.invata}`),
        h('p', { class: 'sc-premiu' }, r.deja ? 'Premiul l-ai primit deja.' : `Ai primit ${r.banuti ? `${r.banuti} 💰 ` : ''}și ${r.chei_noi} 🗝️ cheie de lume.`),
        r.plafon ? h('p', {}, 'Bănuții de azi din joc s-au strâns toți. Cheia o primești oricum!') : null,
        urm ? h('p', {}, `Următoarea: ${urm.misiune.icon} ${urm.misiune.titlu}. ${urm.pas?.text || ''}`) : h('p', {}, '🏝️ Ai terminat toate misiunile din Câmpia! Insula e a ta: construiește ce vrei.'),
        h('div', { class: 'rand' }, h('button', { class: 'sc-btn mare', onclick: () => inchidePanou() }, 'Mai departe ▶')),
      ], { laInchidere: inchide });
    } catch (e) {
      // 409: serverul a găsit ceva nebifat (de ex. o regulă a construcției): copilul poate repara
      hud.mesaj(e.status ? e.message : '📴 Premiul vine când revine internetul.', 4000);
    } finally {
      terminaInCurs = false;
      reimprospateaza();
    }
  }

  // ---------------------------------------------------------------- inventarul și atelierul
  const imgObiect = {};
  function deseneazaInventar() {
    if (aleasa && !inv.are(aleasa)) aleasa = null;
    hud.setInventar(inv.lista().map(([k, n]) => [k, n, { nume: numeObiect(k), icon: iconObiect(k), img: (imgObiect[k] ??= iconita(randare.at, k)) }]), aleasa);
  }
  function atelier() {
    if (ocupat) return;
    deschide();
    let inchideP;
    const continut = h('div');
    const desen = () => {
      continut.replaceChildren(
        h('h2', {}, '🔨 Atelierul'),
        h('p', {}, 'Aici transformi ce ai strâns în piese de construit.'),
        ...retete.map((r) => {
          const pf = poateFace(inv, r, aflate());
          const din = Object.entries(r.din).map(([k, n]) => `${n} ${iconObiect(k)} ${numeObiect(k)}`).join(' + ');
          const iese = Object.entries(r.da).map(([k, n]) => `${n} ${iconObiect(k)} ${numeObiect(k)}`).join(', ');
          return h('div', { class: 'sc-reteta', 'data-reteta': r.id },
            h('div', {}, h('b', {}, `${r.icon} ${r.titlu}`), h('small', {}, `${din} → ${iese}`), h('small', {}, pf.neaflat ? `🔒 ${r.nu_stii}` : r.stii),
              Object.keys(pf.lipsa).length && !pf.neaflat ? h('small', {}, `Îți mai trebuie: ${Object.entries(pf.lipsa).map(([k, n]) => `${n} ${numeObiect(k)}`).join(', ')}`) : null),
            h('button', { class: `sc-btn ${pf.ok ? 'verde' : ''}`, disabled: !pf.ok, onclick: () => {
              if (!fa(inv, r, aflate())) return;
              sunet('pop');
              hud.mesaj(`${r.icon} Ai făcut: ${iese}`);
              deseneazaInventar();
              eveniment(null);
              desen();
              programeazaSalvare();
            } }, 'Fă'));
        }),
        h('div', { class: 'rand' }, h('button', { class: 'sc-btn mare', onclick: () => inchideP() }, 'Gata ✓')));
    };
    desen();
    inchideP = hud.panou(continut, { laInchidere: inchide });
  }

  // ---------------------------------------------------------------- ținta privirii și acțiunile
  const ray = new THREE.Raycaster();
  const v2 = new THREE.Vector2();
  const ochi = new THREE.Vector3();
  let tinta = null; // cubul de luat
  let locPus = null; // unde se pune
  /** Raza din cameră prin punctul (nx, ny) de pe ecran (-1…1), pornind de lângă copil. */
  function razaDin(nx, ny) {
    v2.set(nx, ny);
    ray.setFromCamera(v2, randare.camera);
    // raza pornește din dreptul copilului (nu din cameră): frunzele sau zidul din spatele lui nu o opresc
    const dd = ray.ray.direction;
    const lang = Math.max(0, tinta3.clone().sub(ray.ray.origin).dot(dd) - 0.3);
    const o = ray.ray.origin.clone().addScaledVector(dd, lang);
    const luat = lume.raza(o, dd, RAZA_MANA + 2);
    const pus = lume.raza(o, dd, RAZA_MANA + 2, (v) => !!v);
    const aproape = (hit) => hit && Math.hypot(hit.x + 0.5 - p.x, hit.z + 0.5 - p.z) <= RAZA_MANA && Math.abs(hit.y - p.y) < 6;
    return { luat: aproape(luat) ? luat : null, pus: aproape(pus) && pus.prev ? pus.prev : null };
  }
  const seIaAici = (x, y, z) => H.seIa(lume.get(x, y, z), baza.get(x, y, z), y);
  const subCopil = (x, y, z) => Math.abs(x + 0.5 - p.x) < 0.8 && Math.abs(z + 0.5 - p.z) < 0.8 && y >= Math.floor(p.y) - 0 && y <= Math.floor(p.y + 1.6);

  function puneCub(x, y, z, cheie) {
    const v = blocDinObiect(cheie);
    if (!v || !inv.are(cheie) || !H.sePune(lume, x, y, z)) return false;
    // nu în locul unui personaj
    for (const e of ent.lista.values()) if (Math.floor(e.poz.x) === x && Math.floor(e.poz.z) === z && Math.abs(Math.floor(e.poz.y) - y) <= 1) return false;
    inv.ia(cheie);
    lume.set(x, y, z, v);
    if (subCopil(x, y, z)) {
      p.y = y + 1;
      p.vy = 0;
    }
    sunet('clic');
    dupaSchimbare();
    return true;
  }
  function iaCub(x, y, z) {
    if (!seIaAici(x, y, z)) return false;
    const v = lume.get(x, y, z);
    const b = BLOCURI[v];
    lume.set(x, y, z, 0);
    if (b.ia) inv.pune(b.ia);
    sunet('pop');
    hud.mesaj(`${b.icon} +1 ${numeObiect(b.ia)}`, 1400);
    dupaSchimbare();
    return true;
  }
  function dupaSchimbare() {
    deseneazaInventar();
    const c0 = pasAcum();
    if (c0?.pas?.tip === 'construieste') {
      const pl = planuri[c0.pas.plan];
      if (K.eGata(pl, lume, baza)) eveniment({ tip: 'construit', plan: pl.id });
    }
    eveniment(null);
    programeazaSalvare();
  }

  /** Ce face butonul mare acum. */
  function ceActiune() {
    const c0 = pasAcum();
    const pas = c0?.pas;
    // cel mai apropiat locuitor (Kooli e mereu lângă tine: cu el vorbești când are ceva de spus)
    let lang = null;
    for (const e of ent.lista.values()) if (e.id !== 'kooli' && Math.hypot(e.poz.x - p.x, e.poz.z - p.z) < 2.8 && (!lang || Math.hypot(e.poz.x - p.x, e.poz.z - p.z) < Math.hypot(lang.poz.x - p.x, lang.poz.z - p.z))) lang = e;
    if (lang) {
      const n = personaje[lang.id].nume;
      if (pas?.tip === 'du' && pas.la === lang.id && inv.are(pas.obiect, pas.cate)) return { ic: '🎁', t: `Dă-i lui ${n}`, sclipeste: true, f: () => da(pas) };
      if (pas?.tip === 'vorbeste' && pas.cu === lang.id) return { ic: '💬', t: `Vorbește cu ${n}`, sclipeste: true, f: () => dialogPas(pas) };
      if (pas?.tip === 'observa' && lang.id === 'labo') return { ic: '🔬', t: 'Experimentul', sclipeste: true, f: () => experiment(pas) };
      return { ic: '👋', t: n, f: () => hud.mesaj(`${n} îți face cu mâna. 👋 Uită-te sus: acolo scrie ce ai de făcut.`) };
    }
    if (pas?.tip === 'vorbeste' && pas.cu === 'kooli') return { ic: '💬', t: 'Vorbește cu Kooli', sclipeste: true, f: () => dialogPas(pas) };
    if (pas?.tip === 'observa' && dist(loc(pas.unde)) < 5) return { ic: '🔬', t: 'Experimentul', sclipeste: true, f: () => experiment(pas) };
    if (Math.hypot(joc.cufar.poz[0] - p.x, joc.cufar.poz[2] - p.z) < 2.4) return { ic: '🎁', t: cufarAzi ? 'Cufărul cu ghicitori' : 'Cufărul (mâine)', f: () => cufar() };
    if (pas?.tip === 'masoara' && dist(loc(pas.unde)) < 10) return { ic: '📏', t: 'Socotește', sclipeste: true, f: () => intrebare(pas) };
    if (pas?.tip === 'porneste' && pas.mecanism === 'roata' && dist(loc('moara')) < 7) return { ic: '⚙️', t: 'Pornește moara', sclipeste: true, f: () => pornesteMoara() };
    if (pas?.tip === 'porneste' && pas.mecanism === 'intrerupator' && dist(loc('circuit')) < 7) return { ic: '🔘', t: 'Închide întrerupătorul', sclipeste: true, f: () => comutator(true) };
    if (tinta && [ID.intrerupator, ID['intrerupator-inchis']].includes(tinta.v)) return { ic: '🔘', t: tinta.v === ID.intrerupator ? 'Închide' : 'Deschide', f: () => comutator(tinta.v === ID.intrerupator) };
    if (tinta && seIaAici(tinta.x, tinta.y, tinta.z)) return { ic: '✋', t: `Ia ${BLOCURI[tinta.v].nume.toLowerCase()}`, f: () => iaCub(tinta.x, tinta.y, tinta.z) };
    if (moaraMerge() && inv.are('grau') && dist(loc('moara')) < 7) return { ic: '⚙️', t: 'Macină grâul', f: () => macina() };
    return null;
  }
  let act = null;
  function actiune() {
    if (ocupat) return;
    act = ceActiune();
    act?.f();
  }
  function pune() {
    if (ocupat) return;
    if (!aleasa || !blocDinObiect(aleasa)) {
      aleasa = inv.lista().map(([k]) => k).find((k) => blocDinObiect(k)) || null;
      deseneazaInventar();
      if (!aleasa) return hud.mesaj('Nu ai nimic de pus. Ia ceva cu ✋ sau fă piese la 🔨 Atelier.');
    }
    if (!locPus) return hud.mesaj('Uită-te la locul unde vrei să pui (crucea din mijloc).');
    if (!puneCub(locPus.x, locPus.y, locPus.z, aleasa)) hud.mesaj('Aici nu se poate pune. 🙂');
  }
  function urmatorulFantoma() {
    const pas = pasAcum()?.pas;
    if (pas?.tip !== 'construieste') return null;
    const u = K.pasulUrmator(planuri[pas.plan], lume);
    if (!u) return null;
    return { ...u, are: inv.are(u.cheie), aproape: Math.hypot(u.x + 0.5 - p.x, u.z + 0.5 - p.z) < 9 };
  }
  function puneFantoma() {
    if (ocupat) return;
    const u = urmatorulFantoma();
    if (!u) return;
    if (!u.are) return hud.mesaj(`Îți trebuie ${numeObiect(u.cheie)}. Fă la 🔨 Atelier.`);
    if (!u.aproape) return hud.mesaj('Mergi mai aproape de fantomă (săgeata îți arată unde).');
    if (!puneCub(u.x, u.y, u.z, u.cheie)) hud.mesaj('Aici nu se poate pune acum.');
  }

  /** Atingere scurtă: pe un personaj (vorbește), pe un cub (ia) sau pe un loc (pune obiectul din mână). */
  function atingere(x, y) {
    if (ocupat) return;
    const r = randare.renderer.domElement.getBoundingClientRect();
    const nx = ((x - r.left) / r.width) * 2 - 1;
    const ny = -((y - r.top) / r.height) * 2 + 1;
    for (const [id, m] of modele) {
      if (id === 'kooli') continue;
      ochi.set(m.position.x, m.position.y + 0.8, m.position.z).project(randare.camera);
      const px = ((ochi.x + 1) / 2) * r.width;
      const py = ((1 - ochi.y) / 2) * r.height;
      if (ochi.z < 1 && Math.hypot(px - (x - r.left), py - (y - r.top)) < 60 && Math.hypot(m.position.x - p.x, m.position.z - p.z) < 6) {
        const e = ent.get(id);
        if (Math.hypot(e.poz.x - p.x, e.poz.z - p.z) > 2.8) return hud.mesaj(`Mergi mai aproape de ${personaje[id].nume}.`);
        return actiune();
      }
    }
    const t = razaDin(nx, ny);
    if (t.luat && seIaAici(t.luat.x, t.luat.y, t.luat.z)) return iaCub(t.luat.x, t.luat.y, t.luat.z);
    if (t.luat && [ID.intrerupator, ID['intrerupator-inchis']].includes(t.luat.v)) return comutator(t.luat.v === ID.intrerupator);
    if (t.pus && aleasa && blocDinObiect(aleasa)) puneCub(t.pus.x, t.pus.y, t.pus.z, aleasa);
  }

  // ---------------------------------------------------------------- dialogurile, întrebările, experimentul, mecanismele
  async function dialog(id) {
    const dd = dialoguri[id];
    if (!dd) return null;
    deschide();
    try {
      return await Dl.arata(dd, { el: ecran, personaje, rosteste: (t, m) => rosteste(t, m), opresteVocea, puneEmotie });
    } finally {
      inchide();
    }
  }
  async function dialogPas(pas) {
    await dialog(pas.dialog);
    eveniment({ tip: 'vorbit', cu: pas.cu });
  }
  async function da(pas) {
    if (!inv.ia(pas.obiect, pas.cate)) return;
    deseneazaInventar();
    if (pas.dialog) await dialog(pas.dialog);
    eveniment({ tip: 'dat', la: pas.la, obiect: pas.obiect });
  }
  function intrebare(pas) {
    const q = pas.intrebare;
    deschide();
    if (pas.id === 'latime') numere.visible = true;
    let inchideP;
    const exp = h('p', { class: 'sc-explica' });
    vorbeste(q.text);
    inchideP = hud.panou([
      h('h2', {}, '📏 Socotește'),
      h('p', {}, q.text),
      ...q.alegeri.map((a) => h('button', { class: 'sc-btn sc-alegere', onclick: (e) => {
        if (a === q.corect) {
          e.currentTarget.classList.add('bine');
          sunet('corect');
          exp.textContent = `✅ ${q.explica}`;
          setTimeout(() => {
            inchideP();
            eveniment({ tip: 'raspuns-bun', pas: pas.id });
          }, 1600);
        } else {
          e.currentTarget.classList.add('rau');
          e.currentTarget.disabled = true;
          sunet('gresit');
          exp.textContent = '🤔 Mai gândește-te o dată. Numără cu degetul pe ecran.';
        }
      } }, a)),
      exp,
      h('div', { class: 'rand' }, h('button', { class: 'sc-btn', onclick: () => inchideP() }, 'Mai târziu')),
    ], { jos: true, laInchidere: () => {
      opresteVocea();
      inchide();
    } });
  }
  /** 🔬 Experimentul lui Labo: apa care curge învârte roata cu palete (desen 2D, fără fișiere). */
  function experiment(pas) {
    deschide();
    const cv = h('canvas', { width: 320, height: 200, style: 'width:100%;max-width:420px;display:block;margin:8px auto;border-radius:14px;background:#e0f2fe' });
    const g = cv.getContext('2d');
    let apa = false;
    let unghi = 0;
    let vazut = 0;
    let raf;
    const redus = miscareRedusa();
    const deseneaza = () => {
      g.clearRect(0, 0, 320, 200);
      g.fillStyle = '#8b5a2b';
      g.fillRect(0, 150, 320, 50);
      if (apa) {
        g.fillStyle = '#3b82f6';
        g.fillRect(0, 0, 320, 0);
        for (let i = 0; i < 6; i++) {
          const y = ((performance.now() / (redus ? 60 : 8) + i * 30) % 150);
          g.fillRect(150, y, 20, 18);
        }
        g.fillStyle = '#60a5fa';
        g.fillRect(0, 140, 320, 12);
        unghi += redus ? 0.01 : 0.05;
        vazut++;
      }
      g.save();
      g.translate(200, 110);
      g.rotate(unghi);
      g.fillStyle = '#7a5230';
      g.beginPath();
      g.arc(0, 0, 10, 0, 7);
      g.fill();
      for (let k = 0; k < 8; k++) {
        g.rotate(Math.PI / 4);
        g.fillStyle = '#c49a5c';
        g.fillRect(-4, -44, 8, 36);
        g.fillRect(-12, -50, 24, 10);
      }
      g.restore();
      g.fillStyle = '#334155';
      g.fillRect(140, 0, 40, 6);
      raf = requestAnimationFrame(deseneaza);
    };
    deseneaza();
    let inchideP;
    const intreb = h('div', { style: 'display:none' });
    const buton = h('button', { class: 'sc-btn mare', onclick: () => {
      apa = !apa;
      buton.textContent = apa ? '⏹️ Oprește apa' : '💧 Dă drumul la apă';
      if (apa) setTimeout(() => (intreb.style.display = ''), 1500);
    } }, '💧 Dă drumul la apă');
    const exp = h('p');
    intreb.append(h('p', {}, h('b', {}, 'Ce învârte roata?')), ...['Apa care curge și împinge paletele', 'Roata se învârte singură', 'Vântul'].map((a, i) => h('button', { class: 'sc-btn sc-alegere', onclick: (e) => {
      if (i === 0) {
        e.currentTarget.classList.add('bine');
        sunet('corect');
        exp.textContent = '✅ Da! Apa care curge are energie. Împinge paletele, iar roata se învârte. Așa merge o moară de apă.';
        setTimeout(async () => {
          inchideP();
          await dialog('d-labo-moara'); // Labo trage concluzia și spune ce urmează
          eveniment({ tip: 'observat', experiment: pas.experiment });
        }, 2200);
      } else {
        e.currentTarget.classList.add('rau');
        e.currentTarget.disabled = true;
        sunet('gresit');
        exp.textContent = '🤔 Oprește apa și uită-te: roata se mai învârte?';
      }
    } }, a)), exp);
    inchideP = hud.panou([h('h2', {}, '🔬 Experimentul lui Labo'), h('p', {}, 'Dă drumul la apă și uită-te la roată.'), cv, h('div', { class: 'rand' }, buton), intreb,
      h('div', { class: 'rand' }, h('button', { class: 'sc-btn', onclick: () => inchideP() }, 'Mai târziu'))], { laInchidere: () => {
      cancelAnimationFrame(raf);
      void vazut;
      inchide();
    } });
  }
  function macina() {
    const n = inv.cate('grau');
    if (!n) return;
    inv.ia('grau', n);
    inv.pune('faina', n);
    sunet('stea');
    hud.mesaj(`⚙️ Moara a măcinat grâul: ${n} ${n === 1 ? 'pungă' : 'pungi'} de făină 🥣`, 3500);
    deseneazaInventar();
    eveniment(null);
    programeazaSalvare();
  }
  function pornesteMoara() {
    if (!K.eGata(planuri.moara, lume, baza)) return hud.mesaj('Moara nu e gata: uită-te la bifele din stânga.');
    eveniment({ tip: 'pornit', mecanism: 'roata' });
    roata.visible = true;
    macina();
  }
  function comutator(inchis) {
    const Z = planuri.circuit.zona;
    for (let z = Z.z - 1; z < Z.z + Z.d + 1; z++)
      for (let x = Z.x - 1; x <= Z.x + Z.w; x++) {
        const v = lume.get(x, Z.y, z);
        if (v === ID.intrerupator || v === ID['intrerupator-inchis']) {
          lume.set(x, Z.y, z, inchis ? ID['intrerupator-inchis'] : ID.intrerupator);
          sunet('clic');
          if (inchis) eveniment({ tip: 'pornit', mecanism: 'intrerupator' });
          dupaSchimbare();
          if (becAprins()) {
            sunet('stea');
            hud.mesaj('💡 Becul farului arde! Curentul are drumul întreg.', 3500);
          }
          return;
        }
      }
    hud.mesaj('Pune întâi întrerupătorul pe fantomă.');
  }
  async function cufar() {
    if (!cufarAzi) return hud.mesaj('🎁 Cufărul are o ghicitoare nouă mâine.');
    await dialog('d-cufar');
    let q;
    try {
      q = await U.api(`/copii/${c.id}/tinutul/cufar`);
    } catch (e) {
      if (e.status === 429) cufarAzi = false;
      return hud.mesaj(e.message);
    }
    deschide();
    let inchideP;
    const exp = h('p');
    inchideP = hud.panou([
      h('h2', {}, '🎁 Cufărul cu ghicitori'),
      h('p', {}, 'O ghicitoare pe zi. Dacă o știi, cufărul îți dă un bănuț.'),
      h('p', {}, h('b', {}, q.intrebare.prompt)),
      ...q.intrebare.choices.map((a, i) => h('button', { class: 'sc-btn sc-alegere', onclick: async (e) => {
        for (const b of e.currentTarget.parentElement.querySelectorAll('.sc-alegere')) b.disabled = true;
        try {
          const r = await U.api(`/copii/${c.id}/tinutul/cufar`, { set: q.set, ales: i });
          cufarAzi = false;
          e.currentTarget.classList.add(r.corect ? 'bine' : 'rau');
          sunet(r.corect ? 'corect' : 'gresit');
          exp.textContent = r.corect ? `✅ Bravo! ${r.banut ? '+1 💰' : ''}` : `Răspunsul era: ${q.intrebare.choices[r.raspuns]}. Mâine e altă ghicitoare!`;
          bani = r.bani;
          hud.setBani(bani);
        } catch (er) {
          exp.textContent = er.message;
        }
      } }, typeof a === 'string' ? a : String(a))),
      exp,
      h('div', { class: 'rand' }, h('button', { class: 'sc-btn mare', onclick: () => inchideP() }, 'Gata ✓')),
    ], { laInchidere: inchide });
  }

  // ---------------------------------------------------------------- 🧭 ținta mereu vizibilă
  function ceFac() {
    if (ocupat) return;
    const c0 = pasAcum();
    deschide();
    let inchideP;
    if (!c0) {
      inchideP = hud.panou([h('h2', {}, '🏝️ Câmpia e gata!'), h('p', {}, 'Ai ajutat pe toată lumea. Acum construiește ce vrei pe insulă.'), h('div', { class: 'rand' }, h('button', { class: 'sc-btn mare', onclick: () => inchideP() }, 'Bine!'))], { laInchidere: inchide });
      vorbeste('Ai ajutat pe toată lumea. Acum construiește ce vrei pe insulă.');
      return;
    }
    const { misiune: m, pas, i } = c0;
    const lipsa2 = [];
    if (pas?.tip === 'aduna') {
      const r = retete.find((x) => x.da[pas.obiect]);
      lipsa2.push(`Ai ${inv.cate(pas.obiect)} din ${pas.cate}.`);
      if (r) {
        const pf = poateFace(inv, r, aflate());
        lipsa2.push(pf.neaflat ? r.nu_stii : `La 🔨 Atelier: ${Object.entries(r.din).map(([k, n]) => `${n} ${numeObiect(k)}`).join(' + ')} → ${Object.entries(r.da).map(([k, n]) => `${n} ${numeObiect(k)}`).join('')}.`);
      }
    }
    if (pas?.tip === 'construieste') lipsa2.push('Cubul galben din fantomă e următorul. Butonul ✨ îl pune pentru tine, dacă ai piesa.');
    const unde = loc(pas?.unde);
    const numeLoc = pas?.unde ? joc.locuri[pas.unde]?.nume || personaje[pas.unde]?.nume || planuri[pas.unde]?.titlu : null;
    const text = pas ? `${pas.text}. ${pas.de_ce}` : 'Aștept răspunsul de la server pentru premiu.';
    inchideP = hud.panou([
      h('h2', {}, `🧭 ${m.icon} ${m.titlu}`),
      h('p', {}, h('b', {}, `Pasul ${Math.min(i + 1, m.pasi.length)} din ${m.pasi.length}: `), pas?.text || 'Gata!'),
      pas ? h('p', {}, `De ce? ${pas.de_ce}`) : null,
      numeLoc ? h('p', {}, `Unde? ${pas.busola ? 'Spre nord, cum arată busola 🧭' : `La ${numeLoc}, cam ${Math.round(dist(unde))} pași de aici. Săgeata portocalie îți arată drumul.`}`) : null,
      ...lipsa2.map((t) => h('p', {}, t)),
      h('p', {}, `🧠 Ce înveți: ${m.invata}`),
      h('div', { class: 'rand' }, h('button', { class: 'sc-btn mare', onclick: () => inchideP() }, 'Am înțeles!'), h('button', { class: 'sc-btn', onclick: () => vorbeste(text) }, '🔊 Ascultă')),
    ], { laInchidere: () => {
      opresteVocea();
      inchide();
    } });
    vorbeste(text);
    if (!asteapta && Mi.asteaptaPremiu(misiuni, st)) termina(m);
  }
  let asteapta = false;
  function arataIntro(apoi) {
    deschide();
    hud.intro(joc, { laGata: () => {
      opresteVocea();
      ziua.intro = true;
      inchide();
      programeazaSalvare(1000);
      apoi?.();
    }, rosteste: (t) => vorbeste(t) });
  }

  // ---------------------------------------------------------------- ce se vede acum (ținta, săgeata, butoanele)
  let fantomaCheie = '';
  function reimprospateaza() {
    const c0 = pasAcum();
    const pas = c0?.pas;
    if (!c0) hud.setTinta({ icon: '🏝️', titlu: 'Câmpia e gata!', text: 'Construiește ce vrei pe insulă.', de_ce: 'Ai ajutat pe toată lumea.' });
    else hud.setTinta({ icon: c0.misiune.icon, titlu: `${c0.misiune.titlu} · pasul ${Math.min(c0.i + 1, c0.misiune.pasi.length)} din ${c0.misiune.pasi.length}`, text: pas?.text || '🎁 Se trimite premiul…', de_ce: pas?.de_ce });
    // semnul „❗” deasupra celui cu care trebuie să vorbești
    for (const [id, m] of modele) m.userData.semn.visible = !!pas && ((pas.tip === 'vorbeste' && pas.cu === id) || (pas.tip === 'du' && pas.la === id) || (pas.tip === 'observa' && id === 'labo'));
    // fantoma și bifele planului
    const pl = pas?.tip === 'construieste' ? planuri[pas.plan] : null;
    if (pl) {
      const u = K.pasulUrmator(pl, lume);
      const lipsesc = (pl.exemplu || []).map(([x, y, z, k]) => [pl.zona.x + x, pl.zona.y + y, pl.zona.z + z, k]).filter(([x, y, z, k]) => {
        const v = lume.get(x, y, z);
        return v !== ID[k] && !(k === 'intrerupator' && v === ID['intrerupator-inchis']);
      });
      const ch = JSON.stringify([lipsesc, u]);
      if (ch !== fantomaCheie) {
        fantomaCheie = ch;
        randare.arataFantoma(lipsesc, u);
      }
      hud.setReguli(K.verifica(pl, lume, baza), `${pl.icon} ${pl.titlu}`);
    } else if (fantomaCheie) {
      fantomaCheie = '';
      randare.arataFantoma(null);
      hud.setReguli(null);
    } else hud.setReguli(null);
    numere.visible = pas?.tip === 'masoara' && pas.id === 'latime';
    roata.visible = moaraMerge();
    bec.visible = becAprins();
    act = ocupat ? null : ceActiune();
    hud.setActiune(act);
    const poate = aleasa && blocDinObiect(aleasa) ? numeObiect(aleasa) : inv.lista().some(([k]) => blocDinObiect(k)) ? 'Pune' : null;
    hud.setPune(poate ? `Pune ${aleasa ? poate.toLowerCase() : ''}`.trim() : null);
    const u = urmatorulFantoma();
    hud.setUrmator(u && u.are ? `Pune ${numeObiect(u.cheie).toLowerCase()} pe fantomă` : null);
    hud.setBusola(inv.are('busola') ? p.yaw : null);
    sageata();
  }
  function sageata() {
    const pas = pasAcum()?.pas;
    if (!pas || pas.busola) return hud.setSageata(null);
    const q = loc(pas.unde);
    if (!q) return hud.setSageata(null);
    const tyaw = Math.atan2(-(q[0] - p.x), -(q[2] - p.z));
    let rel = tyaw - p.yaw;
    while (rel > Math.PI) rel -= 2 * Math.PI;
    while (rel < -Math.PI) rel += 2 * Math.PI;
    hud.setSageata(rel, dist(q));
  }

  // ---------------------------------------------------------------- bucla
  let pitch = 0.42;
  let camDist = 4.4;
  let ceas2 = 0;
  let timp = 0;
  let sigur = { x: p.x, y: p.y, z: p.z };
  let avertizat = -9;
  const tinta3 = new THREE.Vector3();
  const camPoz = new THREE.Vector3();
  function pas(dt) {
    timp += dt;
    const i = intrare.citeste();
    let misc = false;
    if (i.dx || i.dy) {
      p.yaw -= i.dx * 0.0058;
      pitch = Math.max(-0.35, Math.min(1.1, pitch + i.dy * 0.004));
      misc = true;
    }
    const x0 = p.x;
    const z0 = p.z;
    if (miscaJucator(lume, p, i, dt)) misc = true;
    // pârâul și marea: fără pod nu se trece (copilul nu cade în apă)
    const sub = lume.get(Math.floor(p.x), Math.floor(p.y + 0.01) - 1, Math.floor(p.z));
    if (sub === ID.apa && p.y < H.SOL + 2.5) {
      p.x = x0;
      p.z = z0;
      if (timp - avertizat > 4) {
        avertizat = timp;
        hud.mesaj(st.gata.includes('podul') ? 'Trece pe pod! 🌉' : 'Apa e prea adâncă. Aici trebuie un pod! 🌉');
      }
    }
    if (p.jos) sigur = { x: p.x, y: p.y, z: p.z };
    if (p.y < H.SOL - 1) Object.assign(p, { ...sigur, vy: 0 });
    if (ent.pas(dt, p)) misc = true;
    for (const [id, m] of modele) {
      const e = ent.get(id);
      m.position.set(e.poz.x, e.poz.y, e.poz.z);
      Mo.leagana(m, e.merge, timp);
    }
    eu.position.set(p.x, p.y, p.z);
    eu.rotation.y = p.yaw;
    Mo.leagana(eu, Math.abs(i.fx) + Math.abs(i.sx) > 0.05, timp);
    if (roata.visible && Math.hypot(roata.position.x - p.x, roata.position.z - p.z) < 26 && !miscareRedusa()) {
      roata.rotation.x -= dt * 1.6; // (nu ține bucla trează: se oprește când adoarme lumea)
    }
    if (randare.urmMesh && !miscareRedusa()) {
      randare.urmMesh.material.opacity = 0.3 + 0.25 * (1 + Math.sin(timp * 5));
    }
    ceas2 += dt;
    if (ceas2 > 0.25) {
      ceas2 = 0;
      if (!ocupat) {
        const r = Mi.aplica(misiuni, st, null, ctx());
        if (r.facute.length) eveniment(null);
        else reimprospateaza();
      }
      if (lume.schimbate.size && performance.now() - ultimaSalvare > 20000) salveazaAcum();
    }
    if (randare.actualizeaza(4)) misc = true;
    return misc || intrare.activ();
  }
  function deseneaza() {
    // camera din spatele copilului, puțin de sus; se apropie dacă ar intra într-un cub
    tinta3.set(p.x, p.y + 1.75, p.z);
    const fx = Math.sin(p.yaw) * Math.cos(pitch);
    const fy = Math.sin(pitch);
    const fz = Math.cos(p.yaw) * Math.cos(pitch);
    let dd = 4.4;
    for (let k = 0.5; k <= 4.4; k += 0.25)
      if (lume.solid(Math.floor(tinta3.x + fx * k), Math.floor(tinta3.y + fy * k), Math.floor(tinta3.z + fz * k))) {
        dd = Math.max(0.6, k - 0.3);
        break;
      }
    camDist = dd;
    camPoz.set(tinta3.x + fx * dd, tinta3.y + fy * dd, tinta3.z + fz * dd);
    randare.camera.position.copy(camPoz);
    randare.camera.lookAt(tinta3);
    randare.camera.updateMatrixWorld(); // raza țintei pleacă din camera de acum, nu din cea a cadrului trecut
    eu.visible = dd > 1.2;
    // ținta din mijlocul ecranului
    const t = ocupat ? { luat: null, pus: null } : razaDin(0, 0);
    tinta = t.luat;
    locPus = t.pus;
    const iaSe = tinta && seIaAici(tinta.x, tinta.y, tinta.z);
    randare.arataTinta(iaSe ? tinta : locPus && aleasa ? { ...locPus } : null, iaSe ? '#111827' : '#facc15');
    randare.vedere(p.x, p.z);
    randare.deseneaza();
    if (!primulCadru) {
      primulCadru = performance.now();
      stat.primulCadru = Math.round(primulCadru);
      stat.incarcare = Math.round(primulCadru - t0);
    }
  }
  let primulCadru = 0;
  const stat = { fps: [], calitate: cal.cheie };
  const bucla = new Bucla({ pas, deseneaza, laFps: (f) => {
    stat.fps.push(f);
    if (stat.fps.length > 30) stat.fps.shift();
    cal.fps(f);
    stat.calitate = cal.cheie;
  } });

  // ---------------------------------------------------------------- ieșirea
  let iesit = false;
  async function iesi(apoi) {
    if (iesit) return;
    iesit = true;
    ceas?.opreste?.();
    opresteVocea();
    bucla.distruge();
    intrare.distruge();
    document.removeEventListener('visibilitychange', laAscundere);
    await salveazaAcum();
    randare.distruge();
    ecran.remove();
    document.body.classList.remove('sc-deschis');
    if (window.__tinutul === api) delete window.__tinutul;
    (apoi || (() => U.acasa?.(c)))();
  }
  const laAscundere = () => document.hidden && salveazaAcum();
  document.addEventListener('visibilitychange', laAscundere);

  // ---------------------------------------------------------------- start
  hud.setBani(bani);
  hud.setChei(chei);
  if (!ceas) hud.setTimp(d.ramas);
  deseneazaInventar();
  reimprospateaza();
  bucla.porneste();
  if (ales.local) hud.mesaj('💾 Am pus înapoi ce ai construit fără internet.');
  const inceput = async () => {
    if (!ziua.salut) {
      ziua.salut = true;
      await dialog('d-kooli-salut');
      programeazaSalvare(1000);
    }
    if (Mi.asteaptaPremiu(misiuni, st)) termina(misiuni.find((m) => m.id === st.misiune));
    const c0 = pasAcum();
    if (c0?.pas) hud.mesaj(`🎯 ${c0.pas.text}`, 4000);
  };
  if (!ziua.intro) arataIntro(inceput);
  else inceput();

  // pentru verificările automate (Playwright) și pentru depanare: doar citire și mutarea copilului
  const api = {
    stat,
    stare: () => ({ tintaCub: tinta && { x: tinta.x, y: tinta.y, z: tinta.z, v: tinta.v }, st: JSON.parse(JSON.stringify(st)), inventar: inv.json(), poz: { x: p.x, y: p.y, z: p.z, yaw: p.yaw }, bani, chei, tinta: hud.tinta.dataset.text, actiune: act?.t || null, ocupat, lipsaVoce: [...lipsa] }),
    muta: (x, y, z, yaw = p.yaw) => {
      Object.assign(p, { x, y, z, yaw, vy: 0 });
      bucla.trezeste();
    },
    priveste: (yaw, pt) => {
      p.yaw = yaw;
      if (pt != null) pitch = pt;
      bucla.trezeste();
    },
    actiune,
    pune,
    puneFantoma,
    salveaza: salveazaAcum,
    info: () => ({ ...randare.info(), fps: bucla.fps, calitate: cal.cheie, doarme: bucla.doarme }),
    iesi,
  };
  window.__tinutul = api;
  return api;
}
