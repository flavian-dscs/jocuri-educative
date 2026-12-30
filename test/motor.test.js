'use strict';
// ⚡ Motorul „Scânteia” (public/js/motor/) și pachetul 🏝️ Ținutul Meșterilor: logica pură (fără browser).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const M = require('../public/js/motor/lume.mjs');
const B = require('../public/js/motor/blocuri.mjs');
const K = require('../public/js/motor/constructii.mjs');
const Mi = require('../public/js/motor/misiuni.mjs');
const { Inventar, poateFace, fa, deCateOri } = require('../public/js/motor/inventar.mjs');
const Dl = require('../public/js/motor/dialog.mjs');
const { Entitati, miscaJucator } = require('../public/js/motor/entitati.mjs');
const H = require('../public/jocuri-mari/tinutul-mesterilor/harta.mjs');

const DOSAR = path.join(__dirname, '..', 'public', 'jocuri-mari', 'tinutul-mesterilor');
const date = (f) => JSON.parse(fs.readFileSync(path.join(DOSAR, f), 'utf8'));
const JOC = date('joc.json');
const MISIUNI = date('misiuni.json');
const PLANURI = date('planuri.json');
const RETETE = date('retete.json');
const DIALOG = date('dialog.json');

test('RLE: dus-întors, limite și date stricate', () => {
  const u = new Uint8Array(M.C3);
  assert.deepEqual([...M.rleCod(u)].slice(0, 2), [255, 0], 'o bucată goală: perechi de câte 255');
  assert.equal(M.rleCod(u).length, Math.ceil(4096 / 255) * 2);
  for (let i = 0; i < u.length; i++) u[i] = (i * 7919) % 33 > 20 ? (i % 32) + 1 : 0;
  const r = M.rleDecod(M.rleCod(u));
  assert.deepEqual([...r], [...u]);
  assert.deepEqual([...M.rleDecod(M.dinBase64(M.laBase64(M.rleCod(u))))], [...u], 'și prin base64');
  assert.throws(() => M.rleDecod(Uint8Array.from([10, 1])), 'prea scurt');
  assert.throws(() => M.rleDecod(Uint8Array.from([0, 1, ...M.rleCod(new Uint8Array(M.C3))])), 'n = 0 nu e voie');
  const strain = M.rleCod(new Uint8Array(M.C3).fill(200));
  assert.throws(() => M.rleDecod(strain), 'cub necunoscut');
});

test('ochiuri combinate (greedy): o placă de 16 × 16 are 6 fețe, nu 1536', () => {
  const L = new M.Lume({ x: 1, y: 1, z: 1 });
  for (let x = 0; x < 16; x++) for (let z = 0; z < 16; z++) L.set(x, 0, z, B.ID.piatra);
  const o = L.ochiuri(0, 0, 0, () => 0);
  assert.equal(o.opac.fete, 6);
  assert.equal(o.opac.idx.length, 36);
  // un cub singur: 6 fețe; două cuburi lipite: tot 6 (fețele comune dispar, celelalte se unesc)
  const L2 = new M.Lume({ x: 1, y: 1, z: 1 });
  L2.set(3, 3, 3, B.ID.piatra);
  assert.equal(L2.ochiuri(0, 0, 0, () => 0).opac.fete, 6);
  L2.set(4, 3, 3, B.ID.piatra);
  assert.equal(L2.ochiuri(0, 0, 0, () => 0).opac.fete, 6);
  // cuburi diferite nu se unesc: 2 tipuri lipite = 10 fețe
  L2.set(4, 3, 3, B.ID.scanduri);
  assert.equal(L2.ochiuri(0, 0, 0, () => 0).opac.fete, 10);
  // florile: plăci încrucișate, separate de cuburile pline; apa e transparentă
  L2.set(8, 8, 8, B.ID.flori);
  L2.set(10, 8, 8, B.ID.apa);
  const o2 = L2.ochiuri(0, 0, 0, () => 0);
  assert.ok(o2.cruce.fete >= 2);
  assert.equal(o2.transparent.fete, 6);
});

test('lumea: raza (cubul țintit), ciocnirea, export doar cu bucățile schimbate', () => {
  const baza = H.genereaza();
  const L = baza.copie();
  assert.equal(L.exporta(baza).length, 0, 'nimic schimbat: nimic de salvat');
  const hit = L.raza({ x: 20.5, y: 12, z: 40.5 }, { x: 0, y: -1, z: 0 }, 8);
  assert.equal(hit.y, H.SOL, 'raza în jos lovește iarba');
  assert.deepEqual(hit.prev, { x: 20, y: H.SOL + 1, z: 40 });
  assert.ok(L.ciocneste(20.5, H.SOL - 0.5, 40.5), 'în pământ: ciocnire');
  assert.ok(!L.ciocneste(20.5, H.SOL + 1, 40.5), 'pe iarbă: liber');
  L.set(20, 10, 40, B.ID.scanduri);
  const ex = L.exporta(baza);
  assert.equal(ex.length, 1);
  assert.deepEqual(ex.map((b) => [b.cx, b.cy, b.cz]), [[1, 0, 2]]);
  const L2 = baza.copie();
  L2.importa(ex);
  assert.equal(L2.get(20, 10, 40), B.ID.scanduri, 'importul pune înapoi');
  L.set(20, 10, 40, 0);
  assert.deepEqual(L.exporta(baza, new Set(['1,0,2'])), [{ cx: 1, cy: 0, cz: 2, rle: null }], 'înapoi ca la început: se șterge de pe server');
  // mișcarea copilului: merge înainte (spre -z la yaw 0) și nu trece prin cuburi
  const p = { x: 20.5, y: H.SOL + 1, z: 40.5, yaw: 0, vy: 0, jos: true };
  for (let k = 0; k < 30; k++) miscaJucator(L, p, { fx: 1 }, 1 / 30);
  assert.ok(p.z < 38.5, `a mers înainte (${p.z})`);
  assert.ok(Math.abs(p.y - (H.SOL + 1)) < 0.01, 'pe sol');
});

test('harta Câmpiei: insula, pârâul, ce se ia și ce nu', () => {
  const L = H.genereaza();
  assert.equal(L.get(40, H.SOL, 30), B.ID.apa, 'pârâul');
  assert.equal(L.get(H.FAR.bec[0], H.FAR.bec[1], H.FAR.bec[2]), B.ID.bec);
  assert.equal(L.get(...H.FAR.scanteie), B.ID.scanteie);
  assert.ok(!H.seIa(B.ID.bec, B.ID.bec, 16), 'becul farului nu se ia');
  assert.ok(!H.seIa(B.ID.iarba, B.ID.iarba, H.SOL), 'iarba insulei nu se sapă');
  assert.ok(H.seIa(B.ID.trunchi, B.ID.trunchi, 10), 'trunchiurile copacilor se iau');
  assert.ok(H.seIa(B.ID.scanduri, 0, 10), 'ce pune copilul se ia înapoi');
  assert.ok(!H.sePune(L, 40, H.SOL, 30), 'nu în apă');
  assert.ok(H.sePune(L, 40, H.SOL + 1, 30), 'deasupra apei da (podul)');
  for (const x of Object.values(JOC.personaje)) assert.ok(!L.solid(Math.floor(x.poz[0]), x.poz[1], Math.floor(x.poz[2])), 'personajele nu stau în cuburi');
});

test('construcțiile: fiecare plan e valid, gol nu trece, după fantomă trece', () => {
  const baza = H.genereaza();
  for (const [id, plan] of Object.entries(PLANURI)) {
    assert.deepEqual(K.planValid(plan), [], id);
    const L = baza.copie();
    assert.ok(!K.eGata(plan, L, baza), `${id}: gol nu e gata`);
    let s;
    let pasi = 0;
    while ((s = K.pasulUrmator(plan, L))) {
      L.set(s.x, s.y, s.z, B.ID[s.cheie]);
      pasi++;
    }
    assert.equal(pasi, plan.exemplu.length);
    assert.deepEqual(K.progres(plan, L), { puse: pasi, total: pasi });
    if (id === 'gradina') {
      assert.ok(!K.eGata(plan, L, baza), 'grădina fără flori nu e gata');
      L.set(15, 10, 46, B.ID.flori);
      assert.ok(!K.eGata(plan, L, baza), 'o floare singură nu e în oglindă');
      L.set(17, 10, 46, B.ID.flori);
    }
    assert.deepEqual(K.verifica(plan, L, baza).filter((r) => !r.ok).map((r) => r.text), [], `${id}: după exemplu, toate regulile bifate`);
  }
});

test('construcțiile: podul greșit, moara fără apă, circuitul cu întrerupătorul deschis', () => {
  const baza = H.genereaza();
  // podul prea scurt (nu ajunge pe malul de dincolo)
  const L = baza.copie();
  const pod = PLANURI.pod;
  for (let x = 0; x < 6; x++) for (let z = 0; z < 2; z++) L.set(pod.zona.x + x, pod.zona.y, pod.zona.z + z, B.ID.scanduri);
  const r = K.verifica(pod, L, baza);
  assert.ok(!r.find((x) => x.text.includes('maluri')).ok, 'capetele nu stau pe maluri');
  assert.equal(r.find((x) => x.text.includes('14')).acum, 12);
  // moara cu roata pe uscat (fără apă dedesubt) nu trece
  const L2 = baza.copie();
  const m = PLANURI.moara;
  for (const [dx, dy, dz, k] of m.exemplu) L2.set(m.zona.x + dx, m.zona.y + dy, m.zona.z + dz, B.ID[k]);
  assert.ok(K.eGata(m, L2, baza));
  const [rx, ry, rz] = m.exemplu.find((e) => e[3] === 'roata');
  // roata mutată sus, pe casa morii (în locul unei scânduri): departe de apă
  L2.set(m.zona.x + rx, m.zona.y + ry, m.zona.z + rz, 0);
  L2.set(m.zona.x + 1, m.zona.y + 2, m.zona.z + 1, B.ID.roata);
  assert.ok(!K.verifica(m, L2, baza).find((x) => x.text.includes('apa')).ok, 'roata trebuie să atingă apa');
  // circuitul: cu întrerupătorul deschis becul nu arde; închis, arde; fără sârmă, nu
  const L3 = baza.copie();
  const c = PLANURI.circuit;
  for (const [dx, dy, dz, k] of c.exemplu) L3.set(c.zona.x + dx, c.zona.y + dy, c.zona.z + dz, B.ID[k]);
  const final = { ...c, reguli: c.la_final };
  assert.ok(K.eGata(c, L3, baza), 'circuitul construit');
  assert.ok(!K.eGata(final, L3, baza), 'deschis: becul nu arde');
  const [ix, iy, iz] = c.exemplu.find((e) => e[3] === 'intrerupator');
  L3.set(c.zona.x + ix, c.zona.y + iy, c.zona.z + iz, B.ID['intrerupator-inchis']);
  assert.ok(K.eGata(final, L3, baza), 'închis: becul arde');
  assert.ok(K.eGata(c, L3, baza), 'regulile construcției rămân bifate și cu întrerupătorul închis');
  L3.set(c.zona.x, c.zona.y, c.zona.z + 1, 0);
  assert.ok(!K.eGata(final, L3, baza), 'o sârmă lipsă taie drumul');
});

test('rețetele: inventarul, ce lipsește, rețetele care cer o înțelegere', () => {
  const inv = new Inventar({ trunchi: 2, piatra: 1, gunoi: -3 });
  assert.deepEqual(inv.json(), { trunchi: 2, piatra: 1 });
  const sc = RETETE.find((r) => r.id === 'scanduri');
  assert.equal(deCateOri(inv, sc), 2);
  assert.ok(fa(inv, sc));
  assert.ok(fa(inv, sc));
  assert.ok(!fa(inv, sc), 'fără trunchiuri nu mai merge');
  assert.equal(inv.cate('scanduri'), 8);
  const roata = RETETE.find((r) => r.id === 'roata');
  assert.deepEqual(poateFace(inv, roata), { ok: false, lipsa: {}, neaflat: true }, 'roata cere experimentul cu apa');
  assert.ok(poateFace(inv, roata, new Set(['energia-apei'])).ok);
  assert.ok(fa(inv, roata, new Set(['energia-apei'])));
  assert.deepEqual(inv.json(), { scanduri: 4, roata: 1 });
  assert.deepEqual(poateFace(inv, RETETE.find((r) => r.id === 'gard')).ok, true);
  assert.deepEqual(poateFace(new Inventar(), sc).lipsa, { trunchi: 1 });
  for (const r of RETETE) {
    assert.ok(r.stii && r.titlu && r.icon, r.id);
    if (r.afla) assert.ok(r.nu_stii, `${r.id}: spune ce trebuie aflat întâi`);
    for (const k of [...Object.keys(r.din), ...Object.keys(r.da)]) assert.ok(B.DUPA_CHEIE[k] || B.OBIECTE[k], `${r.id}: obiect necunoscut ${k}`);
  }
});

test('misiunile: pachetul e valid și se joacă de la cap la coadă', () => {
  assert.deepEqual(Mi.valideaza(MISIUNI, { dialoguri: DIALOG, planuri: PLANURI, locuri: JOC.locuri, personaje: JOC.personaje }), []);
  const programa = new Set();
  for (const f of fs.readdirSync(path.join(__dirname, '..', 'curriculum', 'programe'))) {
    const j = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'curriculum', 'programe', f), 'utf8'));
    JSON.stringify(j).replace(/"id":"([^"]+)"/g, (_, id) => programa.add(id));
  }
  for (const m of MISIUNI) for (const c of m.programa) assert.ok(programa.has(c), `${m.id}: lecția ${c} nu e în programă`);

  let st = Mi.stareNoua();
  const inv = new Inventar();
  const ctx = { inventar: inv, aproape: () => false };
  assert.equal(Mi.pasCurent(MISIUNI, st).pas.tip, 'vorbeste');
  // un eveniment care nu se potrivește nu face nimic
  assert.equal(Mi.aplica(MISIUNI, st, { tip: 'vorbit', cu: 'labo' }, ctx).facute.length, 0);
  // podul, pas cu pas
  let r = Mi.aplica(MISIUNI, st, { tip: 'vorbit', cu: 'ursi' }, ctx);
  st = r.st;
  assert.equal(st.pas, 1);
  r = Mi.aplica(MISIUNI, st, null, { ...ctx, aproape: (u) => u === 'malul' });
  st = r.st;
  assert.equal(Mi.pasCurent(MISIUNI, st).pas.tip, 'masoara');
  st = Mi.aplica(MISIUNI, st, { tip: 'raspuns-bun', pas: 'latime' }, ctx).st;
  assert.ok(st.aflate.includes('masurare-lungime'));
  inv.pune('trunchi', 4);
  inv.pune('scanduri', 14);
  r = Mi.aplica(MISIUNI, st, null, ctx);
  st = r.st;
  assert.equal(r.facute.length, 2, 'trunchiurile și scândurile, deodată (le avea deja)');
  assert.equal(Mi.pasCurent(MISIUNI, st).pas.tip, 'construieste');
  st = Mi.aplica(MISIUNI, st, { tip: 'construit', plan: 'pod' }, ctx).st;
  r = Mi.aplica(MISIUNI, st, { tip: 'vorbit', cu: 'ursi' }, ctx);
  st = r.st;
  assert.equal(r.terminata.id, 'podul');
  assert.ok(Mi.asteaptaPremiu(MISIUNI, st), 'așteaptă premiul de la server');
  assert.equal(Mi.pasCurent(MISIUNI, st).pas, null);
  st = Mi.confirma(st, 'podul');
  assert.deepEqual(st.gata, ['podul']);
  assert.equal(Mi.curenta(MISIUNI, st).id, 'moara', 'urmează moara');
  assert.deepEqual(Mi.deschise(MISIUNI, st).map((m) => m.id), ['moara']);
  // starea venită din afară se curăță
  const c = Mi.curata(MISIUNI, { misiune: 'farul', pas: 99, gata: ['podul', 'inexistenta'], aflate: ['a'.repeat(80), 'ok'] });
  assert.deepEqual(c.gata, ['podul']);
  assert.deepEqual(c.aflate, ['ok']);
  assert.equal(c.pas, MISIUNI.find((m) => m.id === 'farul').pasi.length);
  // fiecare pas spune ce, de ce și (unde e cazul) unde
  for (const m of MISIUNI) for (const p of m.pasi) assert.ok(p.text && p.de_ce, `${m.id}/${p.tip}`);
});

test('dialogul: un singur vorbitor pe replică, emoții cunoscute, voce înregistrată sau text', () => {
  const personaje = Object.keys(JOC.personaje);
  for (const [id, d] of Object.entries(DIALOG)) assert.deepEqual(Dl.valideaza(d, personaje), [], id);
  assert.ok(Dl.valideaza({ noduri: [{ cine: ['kooli', 'ursi'], emotie: 'salut', text: 'Bună!', audio: 'auto' }] }, personaje).length, 'doi vorbitori pe o replică: greșit');
  assert.ok(Dl.valideaza({ noduri: [{ cine: 'profesorul', emotie: 'salut', text: 'Bună!', audio: 'auto' }] }, personaje).length, 'vorbitor necunoscut');
  assert.ok(Dl.valideaza({ noduri: [{ alegeri: [{ text: 'Da', spre: 'nicaieri' }] }] }, personaje).length, 'alegere fără drum');
  // nicio replică nu cere vocea dispozitivului: în motor nu există speechSynthesis
  for (const f of fs.readdirSync(path.join(__dirname, '..', 'public', 'js', 'motor'))) {
    const t = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'motor', f), 'utf8');
    assert.ok(!/speechSynthesis\.|SpeechSynthesisUtterance/.test(t), `${f}: fără voce sintetică`);
  }
  assert.ok(!/speechSynthesis\.|SpeechSynthesisUtterance/.test(fs.readFileSync(path.join(DOSAR, 'joc.mjs'), 'utf8')));
  // fiecare dialog se și aude în joc: dintr-un pas de misiune sau din joc.mjs
  const joc = fs.readFileSync(path.join(DOSAR, 'joc.mjs'), 'utf8');
  const folosite = new Set(MISIUNI.flatMap((m) => m.pasi.map((p) => p.dialog).filter(Boolean)));
  for (const id of Object.keys(DIALOG)) assert.ok(folosite.has(id) || joc.includes(`'${id}'`), `dialogul ${id} nu e folosit`);
  // textul rostit nu are emoji (cheile fișierelor înregistrate vin din el)
  assert.equal(Dl.deRostit('Fă 14 scânduri la 🔨 Atelier (✋ Ia) .'), 'Fă 14 scânduri la Atelier (Ia).');
});

test('entitățile: Kooli te urmează, locuitorii stau lângă casă', () => {
  const L = H.genereaza();
  const E = new Entitati(L);
  const k = E.adauga({ id: 'kooli', poz: { x: 16.5, y: 10, z: 35.5 }, viteza: 4, comportament: { fel: 'urmeaza' }, interact: { raza: 2.8 } });
  const u = E.adauga({ id: 'ursi', poz: { x: 33.5, y: 10, z: 36.5 }, viteza: 1, comportament: { fel: 'plimba', raza: 1.5 }, interact: { raza: 2.8 } });
  const copil = { x: 24.5, y: 10, z: 35.5, yaw: 0 };
  for (let i = 0; i < 90; i++) E.pas(1 / 30, copil);
  assert.ok(Math.hypot(k.poz.x - copil.x, k.poz.z - copil.z) < 3, 'Kooli a venit lângă copil');
  assert.ok(Math.hypot(u.poz.x - 33.5, u.poz.z - 36.5) < 2.5, 'Ursi rămâne lângă casa lui');
  assert.equal(E.aproape(33.6, 36.4).id, 'ursi');
  assert.equal(E.aproape(0, 0), null);
});
