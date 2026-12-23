'use strict';
// 👫 Jocurile în grup, în direct: până la 4 copii în aceeași cameră (Lumea Cuburilor, Orașul sKOOLplay, Bătălia Culorilor).
//  - gazda deschide camera și își invită prietenii (doar prietenii aprobați de părinți); intră doar cei invitați;
//  - fără chat: doar reacții dintr-o listă fixă; copiii apar cu prenumele, inițiala și avatarul;
//  - gazda poate trimite pe oricine acasă (nu mai poate intra în camera asta);
//  - legătura e un WebSocket (/ws/grup), cu cookie-ul părintelui, ca la orice cerere a aplicației;
//  - în Lumea Cuburilor fiecare cub e verificat aici: cine îl pune îl plătește din inventarul lui, iar un musafir
//    poate scoate doar cuburile puse de el. Insula gazdei stă în memorie cât e camera deschisă și se scrie în
//    baza de date la câteva secunde și la închidere.
//  - în Orașul sKOOLplay fiecare își conduce mașina în orașul lui (același plan pentru toți); se văd mașinile celor din
//    același cartier, reacțiile și anunțurile jocului (o tură terminată, un drum cu trenul).
//  - în Bătălia Culorilor telefonul gazdei „ține” valurile (țintele, șefii); serverul doar duce mai departe starea
//    țintelor, stropii prietenilor care le nimeresc și cine a spălat ce. Fiecare își primește pe server runda lui.
const crypto = require('node:crypto');
const { one, run } = require('./db');
const { HttpError } = require('./auth');

const MAX = 4; // pentru început (Flavian, 20 decembrie 2026); se poate ridica la 20 când mărim planul Render
const INVITATIE_MS = 10 * 60 * 1000; // o invitație ține 10 minute (cât e camera deschisă)
const GOALA_MS = 2 * 60 * 1000; // camera fără nimeni se închide
const GAZDA_PLEACA_MS = 25 * 1000; // gazda are puțin timp să revină (telefonul a pierdut semnalul)
const TIC_MS = 125; // pozițiile pleacă de 8 ori pe secundă
const SCRIE_MS = 3000;
const REACTII = {
  salut: '👋 Salut!', hai: '🏃 Hai după mine!', uite: '👀 Uite aici!', bravo: '👏 Bravo!',
  super: '🤩 Super!', haha: '😄 Haha!', inima: '❤️', stea: '⭐', ajutor: '🧱 Mă ajuți?', casa: '🏠 Facem o casă?',
};
const JOCURI = { lume: { titlu: 'Lumea Cuburilor împreună', icon: '🏝️' }, oras: { titlu: 'Orașul sKOOLplay împreună', icon: '🏙️' }, culori: { titlu: 'Bătălia Culorilor împreună', icon: '💦' } };
const SC = () => require('./setari-copil');
const reactiiPentru = (joc) => (joc === 'oras' ? Or().REACTII : REACTII);

const L = () => require('./lume');
const CO = () => require('./comunitate');
const F = () => require('./familie');
const Or = () => require('./oras');

const camere = new Map(); // id → cameră

const elev = (id) => one('SELECT * FROM students WHERE id = ? AND active = 1', Number(id));
function info(s) {
  const p = CO().public_(s);
  return { id: s.id, first_name: s.first_name, nume: p.nume, gender: s.gender, level: p.level, tinuta: p.tinuta };
}

function cameraGazdei(gazdaId, joc) {
  for (const c of camere.values()) if (c.gazda === gazdaId && c.joc === joc && !c.inchisa) return c;
  return null;
}

function stareCamera(c, s) {
  const acum = Date.now();
  return {
    id: c.id,
    joc: c.joc,
    ...JOCURI[c.joc],
    gazda: info(elev(c.gazda) || { id: c.gazda, first_name: '?' }),
    eu_gazda: s.id === c.gazda,
    max: MAX,
    membri: [...c.membri.values()].map((m) => m.info),
    invitati: [...c.invitati].filter(([, t]) => acum - t < INVITATIE_MS).map(([id]) => id),
    ...(c.joc === 'culori' ? { cl: c.cl || null } : {}),
  };
}

/** Gazda deschide camera (sau o regăsește pe cea deschisă) pentru un joc. */
function deschide(s, joc) {
  if (!Object.hasOwn(JOCURI, String(joc))) throw new HttpError(400, 'Jocul ăsta nu se poate juca în grup.');
  if (!SC().poateOnline(s.id)) throw new HttpError(403, 'Părinții tăi au oprit jocul în direct cu prietenii. Poți juca pe rând sau cu familia.');
  let c = cameraGazdei(s.id, joc);
  if (!c) {
    c = { id: crypto.randomBytes(8).toString('base64url'), joc, gazda: s.id, invitati: new Map(), alungati: new Set(), membri: new Map(), creat: Date.now(), atins: Date.now() };
    if (joc === 'lume') {
      const row = L().lumea(s);
      c.b = Uint8Array.from(Buffer.from(row.blocuri, 'base64'));
      c.alCui = new Map(); // celulă → cine a pus cubul (în camera asta)
      c.murdar = false;
    }
    camere.set(c.id, c);
  }
  c.atins = Date.now();
  return stareCamera(c, s);
}

function camera(id) {
  const c = camere.get(String(id || ''));
  if (!c || c.inchisa) throw new HttpError(404, 'Camera s-a închis.');
  return c;
}

/** Gazda își invită prietenii (pe rând sau mai mulți deodată). */
function invita(s, id, spre) {
  const c = camera(id);
  if (c.gazda !== s.id) throw new HttpError(403, 'Doar gazda poate invita.');
  const lista = (Array.isArray(spre) ? spre : [spre]).map(Number).filter(Boolean);
  for (const x of lista) {
    if (!CO().suntPrieteni(s.id, x) || !elev(x)) throw new HttpError(400, 'Poți invita doar prietenii.');
    if (c.alungati.has(x)) throw new HttpError(409, 'Ai trimis acasă acest prieten. Poate intra data viitoare.');
    if (!SC().poateOnline(x)) throw new HttpError(409, `${elev(x).first_name} nu poate juca acum în direct.`);
  }
  const acum = Date.now();
  // gazda + cei din cameră + invitațiile încă deschise + cei invitați acum (fiecare o singură dată)
  const locuri = new Set([c.gazda, ...c.membri.keys(), ...[...c.invitati].filter(([, t]) => acum - t < INVITATIE_MS).map(([x]) => x), ...lista]);
  if (locuri.size > MAX) throw new HttpError(409, `Încap cel mult ${MAX} copii, cu tine cu tot.`);
  for (const x of lista) c.invitati.set(x, acum);
  c.atins = acum;
  return stareCamera(c, s);
}

function refuza(s, id) {
  const c = camere.get(String(id || ''));
  if (c) c.invitati.delete(s.id);
  return { ok: true };
}

/** Invitațiile primite (le vede oriunde ar fi în aplicație, ca la jocurile online în doi). */
function invitatii(s) {
  if (!SC().poateOnline(s.id)) return [];
  const acum = Date.now();
  const out = [];
  for (const c of camere.values()) {
    const t = c.invitati.get(s.id);
    if (c.inchisa || !t || acum - t >= INVITATIE_MS || c.membri.has(s.id) || c.alungati.has(s.id)) continue;
    const g = elev(c.gazda);
    if (!g) continue;
    out.push({ id: c.id, joc: c.joc, ...JOCURI[c.joc], cu: CO().public_(g), membri: c.membri.size, expira_la: t + INVITATIE_MS });
  }
  return out;
}

/** O cameră a gazdei e deschisă: insula ei nu se salvează din altă parte (s-ar pierde cuburile prietenilor). */
const insulaDeschisa = (gazdaId) => !!cameraGazdei(gazdaId, 'lume');

// ---------------------------------------------------------------- legătura în direct
const trimite = (m, x) => {
  if (m.ws.readyState === 1) m.ws.send(typeof x === 'string' ? x : JSON.stringify(x));
};
const tuturor = (c, x, faraId = null) => {
  const t = JSON.stringify(x);
  for (const m of c.membri.values()) if (m.info.id !== faraId) trimite(m, t);
};

function scrie(c) {
  if (c.joc !== 'lume' || !c.murdar) return;
  c.murdar = false;
  run("UPDATE lumi SET blocuri = ?, updated_at = datetime('now') WHERE student_id = ?", Buffer.from(c.b).toString('base64'), c.gazda);
}

function inchide(c, motiv) {
  if (c.inchisa) return;
  c.inchisa = true;
  scrie(c);
  tuturor(c, { t: 'inchis', motiv });
  for (const m of c.membri.values()) m.ws.close(1000, 'inchis');
  c.membri.clear();
  camere.delete(c.id);
}

const inventar = (id) => L().inventarDe(L().lumea({ id }));
const puneInventar = (id, inv) => run("UPDATE lumi SET inventar = ?, updated_at = datetime('now') WHERE student_id = ?", JSON.stringify(inv), id);

/** Un cub pus (v > 0) sau scos (v = 0) de copilul m. */
function cub(c, m, { x, y, z, v } = {}) {
  const { X, Y, Z, BLOCURI } = L();
  const APA = 10;
  [x, y, z, v] = [x, y, z, v].map((n) => Math.floor(Number(n)));
  if (![x, y, z, v].every(Number.isFinite) || x < 0 || z < 0 || x >= X || z >= Z || y < 1 || y >= Y || v < 0 || v >= BLOCURI.length) return { mesaj: 'Acolo nu se poate.' };
  const i = x + z * X + y * X * Z;
  const cur = c.b[i];
  const eu = m.info.id;
  const gazda = eu === c.gazda;
  if (v === 0) {
    if (!cur) return { mesaj: null };
    if (!gazda && c.alCui.get(i) !== eu) return { mesaj: 'Poți scoate doar cuburile puse de tine. 🙂' };
    const inv = inventar(eu);
    inv[cur] = (inv[cur] || 0) + 1;
    puneInventar(eu, inv);
    c.b[i] = 0;
    c.alCui.delete(i);
    m.inv = inv;
  } else {
    if (cur && cur !== APA) return { mesaj: 'Acolo e deja un cub.' };
    const inv = inventar(eu);
    if (!(inv[v] > 0)) return { mesaj: 'Nu mai ai cuburi de felul ăsta. Le aduci din ⛏️ Mină!' };
    inv[v]--;
    if (!inv[v]) delete inv[v];
    puneInventar(eu, inv);
    run('UPDATE lumi SET puse = puse + 1 WHERE student_id = ?', eu);
    if (cur === APA) {
      // apa de acolo ajunge înapoi la gazdă, ca atunci când construiește singură
      const ig = inventar(c.gazda);
      ig[APA] = (ig[APA] || 0) + 1;
      puneInventar(c.gazda, ig);
    }
    c.b[i] = v;
    c.alCui.set(i, eu);
    m.inv = inv;
  }
  c.murdar = true;
  return { i, v: c.b[i] };
}

function mesaj(c, m, d) {
  const acum = Date.now();
  c.atins = acum;
  m.t = acum;
  if (d.t === 'p') {
    const n = (k, lim) => Math.round(Math.max(-lim, Math.min(lim, Number(d[k]) || 0)) * 100) / 100;
    if (c.joc === 'oras') {
      // [x, z, direcția, viteza, cartierul, vehiculul, culoarea]
      const O = Or();
      const v = O.VEHICULE.find((x) => x.id === d.vehicul) || O.VEHICULE[0];
      const cul = O.CULORI.find((x) => x.id === d.culoare) || O.CULORI[0];
      const k = O.CARTIERE.some((x) => x.id === d.cartier) ? d.cartier : 'centru';
      m.poz = [n('x', 200), n('z', 200), n('h', 1000), n('v', 20), k, v.id, cul.hex];
    } else m.poz = [n('x', 200), n('y', 200), n('z', 200), n('yaw', 100)];
    m.pozNoua = true;
  } else if (d.t === 'cub' && c.joc === 'lume') {
    // cel mult 10 cuburi pe secundă de la un copil
    m.cuburi = (m.cuburi || []).filter((t) => acum - t < 1000);
    if (m.cuburi.length >= 10) return trimite(m, { t: 'nu', x: d.x, y: d.y, z: d.z, mesaj: 'Mai încet! 🙂' });
    m.cuburi.push(acum);
    const r = cub(c, m, d);
    if (r.i == null) {
      const { X, Z } = L();
      const i = Math.floor(d.x) + Math.floor(d.z) * X + Math.floor(d.y) * X * Z;
      return trimite(m, { t: 'nu', i, v: c.b[i] ?? 0, mesaj: r.mesaj });
    }
    tuturor(c, { t: 'cub', i: r.i, v: r.v, de: m.info.id });
    trimite(m, { t: 'inv', inv: m.inv });
  } else if (d.t === 'r') {
    const R = reactiiPentru(c.joc);
    if (!R[d.k] || acum - (m.r || 0) < 1200) return;
    m.r = acum;
    tuturor(c, { t: 'r', id: m.info.id, text: R[d.k] });
  } else if (d.t === 'anunt' && c.joc === 'oras') {
    // anunțurile le face jocul (nu copilul): o tură terminată, un drum cu trenul
    if (acum - (m.a || 0) < 1000) return;
    m.a = acum;
    const O = Or();
    if (d.tip === 'tura') {
      const x = O.MESERII_ORAS.find((y) => y.id === d.meserie);
      if (x) tuturor(c, { t: 'anunt', id: m.info.id, tip: 'tura', meserie: { id: x.id, icon: x.icon, nume: x.nume }, stele: Math.max(0, Math.min(3, Math.round(Number(d.stele) || 0))) }, m.info.id);
    } else if (d.tip === 'cartier') {
      const k = O.CARTIERE.find((y) => y.id === d.cartier);
      if (k) tuturor(c, { t: 'anunt', id: m.info.id, tip: 'cartier', cartier: { id: k.id, icon: k.icon, nume: k.nume } }, m.info.id);
    }
  } else if (c.joc === 'culori' && ['cl', 'tn', 'lov', 'cur', 'ar', 'gata'].includes(d.t)) {
    culori(c, m, d, acum);
  } else if (d.t === 'alunga') {
    if (m.info.id !== c.gazda) return;
    const al = c.membri.get(Number(d.id));
    c.alungati.add(Number(d.id));
    c.invitati.delete(Number(d.id));
    if (al) {
      trimite(al, { t: 'alungat' });
      al.ws.close(1000, 'alungat');
    }
  }
}

/** Bătălia Culorilor în grup: gazda pornește runda și trimite țintele; prietenii trimit doar stropii care nimeresc. */
function culori(c, m, d, acum) {
  const gazda = m.info.id === c.gazda;
  const num = (x, lim) => Math.max(-lim, Math.min(lim, Number(x) || 0));
  if (d.t === 'lov') {
    // un prieten a nimerit o țintă: doar gazda o spală (cel mult 30 de stropi pe secundă)
    if (gazda) return;
    m.lov = (m.lov || []).filter((t) => acum - t < 1000);
    if (m.lov.length >= 30) return;
    m.lov.push(acum);
    const g = c.membri.get(c.gazda);
    if (g) trimite(g, { t: 'lov', id: Math.floor(num(d.id, 1e6)), dmg: Math.max(0, Math.min(6, num(d.dmg, 6))), de: m.info.id });
    return;
  }
  if (!gazda) return; // restul le trimite doar telefonul gazdei
  if (d.t === 'cl') {
    const D = require('../public/js/culori-date.mjs');
    const lume = D.LUMI.some((x) => x.id === d.lume) ? d.lume : 'parc';
    c.cl = { lume, start: acum };
    return tuturor(c, { t: 'cl', lume }, m.info.id);
  }
  if (d.t === 'tn') {
    if (acum - (m.tn || 0) < 100) return;
    m.tn = acum;
    const l = (Array.isArray(d.l) ? d.l : []).slice(0, 60).map((x) => (Array.isArray(x) ? x.slice(0, 7).map((y) => (typeof y === 'string' ? y.slice(0, 2) : num(y, 1e6))) : null)).filter(Boolean);
    return tuturor(c, { t: 'tn', v: Math.floor(num(d.v, 20)), l }, m.info.id);
  }
  if (d.t === 'cur') return tuturor(c, { t: 'cur', id: Math.floor(num(d.id, 1e6)), de: Math.floor(num(d.de, 1e12)) }, m.info.id);
  if (d.t === 'ar') {
    const spre = c.membri.get(Number(d.spre));
    if (spre && spre !== m) trimite(spre, { t: 'ar', id: Math.floor(num(d.id, 1e6)), atins: d.atins ? 1 : 0 });
    return;
  }
  if (d.t === 'gata') {
    c.cl = null;
    tuturor(c, { t: 'gata', valuri: Math.max(0, Math.min(10, Math.floor(num(d.valuri, 10)))) }, m.info.id);
  }
}

function intra(c, s, ws) {
  const vechi = c.membri.get(s.id);
  if (vechi) {
    vechi.inlocuit = true;
    vechi.ws.close(1000, 'alt telefon');
  }
  const m = { ws, info: info(s), poz: null, t: Date.now() };
  c.membri.set(s.id, m);
  c.invitati.delete(s.id);
  clearTimeout(c.tGazda);
  c.atins = Date.now();
  const st = stareCamera(c, s);
  trimite(m, {
    t: 'bun', ...st, eu: m.info,
    ...(c.joc === 'lume' ? { marime: { X: L().X, Y: L().Y, Z: L().Z }, blocuri: Buffer.from(c.b).toString('base64'), inventar: inventar(s.id), ale_mele: [...c.alCui].filter(([, cine]) => cine === s.id).map(([i]) => i) } : {}),
    pozitii: [...c.membri.values()].filter((x) => x.poz && x !== m).map((x) => [x.info.id, ...x.poz]),
    reactii: reactiiPentru(c.joc),
    ramas: F().ramas(s.id),
    // gazda își vede prietenii, ca să-i poată invita din joc
    ...(s.id === c.gazda ? { prieteni: CO().prieteniDe(s.id).map((p) => CO().public_(p)) } : {}),
  });
  tuturor(c, { t: 'intra', m: m.info }, s.id);
  if (c.joc === 'oras') numaraOras(c);
  ws.on('message', (raw) => {
    if (raw.length > (c.joc === 'culori' ? 3800 : 2000)) return;
    let d;
    try {
      d = JSON.parse(raw);
    } catch {
      return;
    }
    if (d && typeof d === 'object' && c.membri.get(s.id) === m) {
      try {
        mesaj(c, m, d);
      } catch (e) {
        console.error('Grup:', e.message);
      }
    }
  });
  ws.on('close', () => {
    if (c.membri.get(s.id) !== m) return;
    c.membri.delete(s.id);
    tuturor(c, { t: 'iese', id: s.id });
    if (s.id === c.gazda && !c.inchisa) c.tGazda = setTimeout(() => !c.membri.has(c.gazda) && inchide(c, 'gazda'), GAZDA_PLEACA_MS);
    scrie(c);
  });
}

/** Un oraș cu prietenii (pentru abțibilduri): o dată pe cameră pentru fiecare copil, când sunt cel puțin doi. */
function numaraOras(c) {
  if (c.membri.size < 2) return;
  c.numarati ||= new Set();
  for (const m of c.membri.values()) {
    if (c.numarati.has(m.info.id)) continue;
    c.numarati.add(m.info.id);
    run('INSERT INTO oras_stare (student_id, impreuna) VALUES (?, 1) ON CONFLICT (student_id) DO UPDATE SET impreuna = impreuna + 1', m.info.id);
    const noi = require('./album-copil').verificaJocuri(m.info.id, ['oras']);
    if (noi.length) trimite(m, { t: 'abtibilduri', noi });
  }
}

// pozițiile, de câteva ori pe secundă; camerele uitate se închid
function tic() {
  const acum = Date.now();
  for (const c of camere.values()) {
    const noi = [...c.membri.values()].filter((m) => m.pozNoua);
    if (noi.length) {
      for (const m of noi) m.pozNoua = false;
      const l = noi.map((m) => [m.info.id, ...m.poz]);
      for (const m of c.membri.values()) {
        const pt = l.filter((p) => p[0] !== m.info.id);
        if (pt.length) trimite(m, { t: 'poz', l: pt });
      }
    }
    if (!c.membri.size && acum - c.atins > GOALA_MS) inchide(c, 'goala');
  }
}
let tScrie = 0;
function porneste() {
  if (porneste.pornit) return;
  porneste.pornit = true;
  setInterval(() => {
    tic();
    if (Date.now() - tScrie > SCRIE_MS) {
      tScrie = Date.now();
      for (const c of camere.values()) scrie(c);
    }
  }, TIC_MS).unref();
}

const cookieDin = (antet, nume) => {
  for (const p of String(antet || '').split(';')) {
    const [k, ...v] = p.trim().split('=');
    if (k === nume) return decodeURIComponent(v.join('='));
  }
  return null;
};

/** Leagă /ws/grup de serverul HTTP (o singură dată pe server). */
function ataseaza(server) {
  if (server.__grup) return;
  server.__grup = true;
  const { WebSocketServer } = require('ws');
  const wss = new WebSocketServer({ noServer: true, maxPayload: 4096 });
  porneste();
  server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url, 'http://x');
    if (url.pathname !== '/ws/grup') return;
    const refuz = (cod, text) => {
      socket.write(`HTTP/1.1 ${cod} ${text}\r\nConnection: close\r\n\r\n`);
      socket.destroy();
    };
    try {
      const token = cookieDin(req.headers.cookie, 'je_familie');
      const p = token && one('SELECT p.id FROM parent_sessions s JOIN parents p ON p.id = s.parent_id WHERE s.token = ? AND s.expires_at > ?', token, new Date().toISOString());
      if (!p) return refuz(401, 'Unauthorized');
      const s = one('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND f.student_id = ? AND s.active = 1', p.id, Number(url.searchParams.get('copil')));
      if (!s) return refuz(404, 'Not Found');
      if (!SC().poateOnline(s.id)) return refuz(403, 'Forbidden');
      const c = camere.get(String(url.searchParams.get('camera') || ''));
      if (!c || c.inchisa) return refuz(410, 'Gone');
      const invitat = c.invitati.has(s.id) && Date.now() - c.invitati.get(s.id) < INVITATIE_MS;
      if (s.id !== c.gazda && (c.alungati.has(s.id) || (!invitat && !c.membri.has(s.id)))) return refuz(403, 'Forbidden');
      // locul gazdei e păstrat mereu (poate reveni după ce i-a căzut semnalul)
      const musafiri = [...c.membri.keys()].filter((x) => x !== c.gazda).length;
      if (s.id !== c.gazda && !c.membri.has(s.id) && musafiri >= MAX - 1) return refuz(409, 'Conflict');
      if (F().ramas(s.id) === 0) return refuz(429, 'Too Many Requests');
      wss.handleUpgrade(req, socket, head, (ws) => {
        ws.on('pong', () => (ws.mort = false));
        intra(c, s, ws);
      });
    } catch (e) {
      console.error('Grup (intrare):', e.message);
      refuz(500, 'Error');
    }
  });
  // legăturile căzute (telefonul a intrat în tunel): ping la 20 de secunde
  setInterval(() => {
    for (const ws of wss.clients) {
      if (ws.mort) ws.terminate();
      else {
        ws.mort = true;
        ws.ping();
      }
    }
  }, 20000).unref();
}

/** Copilul e acum în camera asta de Bătălia Culorilor (pentru runda jucată împreună). */
const inCameraCulori = (gid, sid) => {
  const c = camere.get(String(gid || ''));
  return !!(c && !c.inchisa && c.joc === 'culori' && (c.membri.has(sid) || c.gazda === sid));
};

module.exports = { inCameraCulori, MAX, REACTII, JOCURI, deschide, invita, refuza, invitatii, insulaDeschisa, ataseaza, _camere: camere };
