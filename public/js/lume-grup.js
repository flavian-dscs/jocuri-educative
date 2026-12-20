// 👫 Lumea Cuburilor împreună: până la 20 de prieteni construiesc în direct pe insula gazdei.
// Legătura e un WebSocket (/ws/grup); serverul verifică fiecare cub (din inventarul cui îl pune; un musafir
// scoate doar cuburile puse de el) și îl arată tuturor. Fără chat: doar reacții dintr-o listă.
import { h, alCui } from './ui.js';

let U = null; // uneltele din familie.js

const adresa = (c, gid) => `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws/grup?copil=${c.id}&camera=${encodeURIComponent(gid)}`;

/** Gazda deschide insula pentru prieteni (sau o regăsește pe cea deschisă) și intră în ea. */
export async function deschideInsula(c, unelte) {
  U = unelte;
  try {
    const cam = await U.api(`/copii/${c.id}/grup`, { joc: 'lume' });
    return lumeImpreuna(c, cam.id, unelte, { invita: !cam.membri.length });
  } catch (e) {
    alert(e.message);
  }
}

/** Ecranul jocului în grup (pentru gazdă și pentru musafiri). */
export async function lumeImpreuna(c, gid, unelte, { invita = false } = {}) {
  U = unelte;
  U.pagina(U.card(h('p', { class: 'f-centru' }, 'Intrăm pe insulă… 🏝️')));
  let L;
  try {
    L = await import('./lume.js');
  } catch {
    return eroare(c, 'Jocul nu s-a putut încărca. Verifică internetul.');
  }
  let ws = null;
  let lume = null;
  let ecran = null;
  let d = null; // ce a spus serverul la intrare
  let iesit = false;
  let incercari = 0;
  let ceas = null;
  const membri = new Map(); // id → info
  const aleMele = new Set(); // celulele cu cuburi puse de mine (doar pe acelea le pot scoate ca musafir)
  let tPoz = null;
  let ultimaPoz = '';

  const iesi = (unde, motiv = null) => {
    if (iesit) return;
    iesit = true;
    clearInterval(tPoz);
    ceas?.opreste();
    try {
      ws?.close(1000);
    } catch {
      /* deja închis */
    }
    lume?.distruge();
    ecran?.remove();
    document.body.classList.remove('lume-deschisa');
    if (motiv) return eroare(c, motiv, unde);
    unde();
  };
  const acasaLume = () => U.lumeEcran(c);

  const leaga = () => {
    ws = new WebSocket(adresa(c, gid));
    let aIntrat = false;
    ws.onmessage = (e) => {
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m.t === 'bun') {
        aIntrat = true;
        incercari = 0;
        return lume ? reintrare(m) : porneste(m);
      }
      if (!lume) return;
      if (m.t === 'intra') {
        membri.set(m.m.id, m.m);
        lume.jucator(m.m.id, { nume: m.m.first_name, avatarSVG: U.avatarSVG({ gender: m.m.gender, level: m.m.level, tinuta: m.m.tinuta }) });
        lume.mesaj(`👋 ${m.m.first_name} a venit pe insulă!`);
        deseneazaTitlu();
      } else if (m.t === 'iese') {
        const x = membri.get(m.id);
        membri.delete(m.id);
        lume.scoateJucator(m.id);
        if (x) lume.mesaj(`${x.first_name} a plecat acasă. 👋`);
        deseneazaTitlu();
      } else if (m.t === 'poz') {
        for (const [id, x, y, z, yaw] of m.l) lume.mutaJucator(id, x, y, z, yaw);
      } else if (m.t === 'cub') {
        if (m.de === d.eu.id) {
          if (m.v) aleMele.add(m.i);
          else aleMele.delete(m.i);
        } else aleMele.delete(m.i);
        lume.aplicaCub(m.i, m.v);
      } else if (m.t === 'inv') {
        lume.setInventar(m.inv);
      } else if (m.t === 'nu') {
        if (m.i != null) lume.aplicaCub(m.i, m.v);
        if (m.mesaj) lume.mesaj(m.mesaj);
      } else if (m.t === 'r') {
        lume.reactieJucator(m.id, m.text);
        const x = membri.get(m.id);
        if (x) lume.mesaj(`${x.first_name}: ${m.text}`);
      } else if (m.t === 'alungat') {
        iesi(acasaLume, `${d.gazda.first_name} te-a trimis acasă de pe insulă. Poți construi pe insula ta! 🏝️`);
      } else if (m.t === 'inchis') {
        iesi(acasaLume, m.motiv === 'gazda' ? `${d.gazda.first_name} a plecat, așa că insula s-a închis. Mulțumim că ați construit împreună! 👫` : 'Insula s-a închis.');
      }
    };
    ws.onclose = (e) => {
      if (iesit) return;
      if (!aIntrat && !lume) return iesi(acasaLume, 'Nu am putut intra pe insulă. Poate s-a închis sau invitația a expirat.');
      if (e.reason === 'alt telefon') return iesi(acasaLume, 'Ai intrat pe insulă de pe alt telefon.');
      // semnalul a căzut: încercăm din nou
      if (++incercari > 6) return iesi(acasaLume, 'Am pierdut legătura cu insula. Verifică internetul.');
      lume?.mesaj('📶 Reconectez…');
      setTimeout(() => !iesit && leaga(), 1500 * incercari);
    };
  };

  function reintrare(m) {
    d = m;
    lume.seteazaBlocuri(m.blocuri);
    lume.setInventar(m.inventar);
    aleMele.clear();
    for (const i of m.ale_mele || []) aleMele.add(i);
    for (const id of [...membri.keys()]) lume.scoateJucator(id);
    membri.clear();
    adaugaMembri(m);
    lume.mesaj('✓ Suntem din nou pe insulă!');
    deseneazaTitlu();
  }
  function adaugaMembri(m) {
    for (const x of m.membri) {
      if (x.id === m.eu.id) continue;
      membri.set(x.id, x);
      lume.jucator(x.id, { nume: x.first_name, avatarSVG: U.avatarSVG({ gender: x.gender, level: x.level, tinuta: x.tinuta }) });
    }
    for (const [id, x, y, z, yaw] of m.pozitii || []) lume.mutaJucator(id, x, y, z, yaw);
  }

  const titluEl = h('span', {});
  const ceiEl = h('small', {});
  function deseneazaTitlu() {
    if (!d) return;
    titluEl.textContent = d.eu_gazda ? '🏝️ Insula mea, cu prietenii' : `🏝️ Insula ${alCui(d.gazda.first_name, d.gazda.gender)}`;
    const n = membri.size + 1;
    ceiEl.textContent = `👫 ${n} ${n === 1 ? 'copil' : 'copii'} pe insulă · cel mult ${d.max}`;
  }

  function porneste(m) {
    d = m;
    if (m.ramas === 0) return iesi(() => U.gataPeAzi(c));
    for (const i of m.ale_mele || []) aleMele.add(i);
    document.querySelector('.lume-ecran')?.remove();
    const scena = h('div', { class: 'lume-scena' });
    const strat = h('div', { class: 'lume-strat' });
    ceas = U.cronometruJoc(c, m.ramas, () => iesi(() => U.gataPeAzi(c)));
    const moduri = h('div', { class: 'lume-moduri' });
    const deseneazaModuri = () => moduri.replaceChildren(
      ...[['construieste', '🏗️', 'Construiește'], ['exploreaza', '🚶', 'Explorează']].map(([md, ic, t]) => h('button', { class: lume?.mod === md ? 'ales' : '', onclick: () => (lume.setMod(md), deseneazaModuri()) }, ic, h('span', {}, ` ${t}`))));
    const inchideStrat = () => (strat.replaceChildren(), strat.classList.remove('deschis'));
    // 😀 reacțiile (fără chat)
    const reactii = () => {
      strat.classList.add('deschis');
      strat.replaceChildren(h('div', { class: 'lume-panou' },
        h('h2', {}, '😀 Spune-le prietenilor'),
        h('div', { class: 'grup-reactii' }, Object.entries(m.reactii).map(([k, t]) => h('button', { class: 'f-btn alb', onclick: () => {
          trimite({ t: 'r', k });
          lume.mesaj(`Tu: ${t}`);
          inchideStrat();
        } }, t))),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inchideStrat }, 'Închide'))));
    };
    // 👫 cine e pe insulă; gazda invită și poate trimite pe cineva acasă
    const prieteni = () => {
      strat.classList.add('deschis');
      const panou = h('div', { class: 'lume-panou' });
      const mesaj = h('div', {});
      const deseneaza = (invitati = []) => {
        const aici = [...membri.values()];
        panou.replaceChildren(
          h('h2', {}, '👫 Pe insulă'),
          h('div', { class: 'grup-lista' },
            h('div', { class: 'grup-rand' }, U.avatar(m.eu, 40), h('b', {}, `${m.eu.first_name} (tu)`), m.eu_gazda ? h('small', {}, '🏠 gazda') : null),
            ...aici.map((x) => h('div', { class: 'grup-rand' }, U.avatar(x, 40), h('b', {}, x.nume || x.first_name), x.id === m.gazda.id ? h('small', {}, '🏠 gazda') : null,
              m.eu_gazda ? h('button', { class: 'f-btn alb mic', onclick: () => {
                if (!confirm(`Îl trimiți pe ${x.first_name} acasă? Nu mai poate intra pe insulă azi, în camera asta.`)) return;
                trimite({ t: 'alunga', id: x.id });
                membri.delete(x.id);
                lume.scoateJucator(x.id);
                deseneazaTitlu();
                deseneaza(invitati);
              } }, '🏠 Trimite acasă') : null))),
          m.eu_gazda
            ? h('div', {}, h('h2', {}, '✉️ Invită prieteni'),
              (m.prieteni || []).length
                ? h('div', { class: 'grup-lista' }, m.prieteni.filter((p) => !membri.has(p.id)).map((p) => h('div', { class: 'grup-rand' }, U.avatar(p, 40), h('b', {}, p.nume),
                  invitati.includes(p.id) ? h('small', {}, '✉️ invitat') : h('button', { class: 'f-btn mic', onclick: async (e) => {
                    e.currentTarget.disabled = true;
                    try {
                      const r = await U.api(`/copii/${c.id}/grup/${gid}/invita`, { spre: p.id });
                      deseneaza(r.invitati);
                    } catch (er) {
                      mesaj.replaceChildren(U.eroare(er.message));
                    }
                  } }, 'Invită'))))
                : h('p', { class: 'f-mic' }, 'Încă nu ai prieteni în aplicație. Roagă-ți părinții să adauge un prieten (în zona părinților, la „Prieteni”).'),
              h('p', { class: 'f-mic' }, `Pot intra cel mult ${m.max} copii. Intră doar prietenii pe care îi inviți.`))
            : h('p', { class: 'f-mic' }, `Construiți împreună pe insula ${alCui(m.gazda.first_name, m.gazda.gender)}. Cuburile le aduci din inventarul tău și rămân pe insulă, ca un cadou. Poți scoate doar cuburile puse de tine.`),
          mesaj,
          h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: inchideStrat }, '🏗️ Construiește')));
      };
      strat.replaceChildren(panou);
      deseneaza(d.invitati || []);
    };
    const sus = h('div', { class: 'lume-sus' },
      h('button', { class: 'lume-btn', title: 'Ieși de pe insulă', onclick: () => iesi(acasaLume) }, '←'),
      h('div', { class: 'lume-titlu' }, titluEl, ceiEl),
      moduri,
      h('div', { class: 'lume-dreapta' }, ceas.pill,
        h('button', { class: 'lume-btn', title: 'Reacții', onclick: reactii }, '😀'),
        h('button', { class: 'lume-btn', title: 'Cine e pe insulă', onclick: prieteni }, '👫')));
    ecran = h('div', { class: 'lume-ecran grup' }, sus, scena, strat);
    Object.defineProperty(ecran, '__joc', { get: () => lume }); // pentru testele din browser
    Object.defineProperty(ecran, '__grup', { get: () => ({ membri, aleMele, d }) });
    document.body.append(ecran);
    document.body.classList.add('lume-deschisa');
    lume = new L.Lume(scena, {
      marime: m.marime,
      blocuri: m.blocuri,
      inventar: m.inventar,
      editabil: true,
      mod: 'exploreaza',
      avatarSVG: U.avatarSVG({ gender: m.eu.gender, level: m.eu.level, tinuta: m.eu.tinuta }),
      salveaza: async () => ({}),
      trimiteCub: (x) => trimite({ t: 'cub', ...x }),
      poateSapa: (i) => (m.eu_gazda || aleMele.has(i) ? null : 'Poți scoate doar cuburile puse de tine. 🙂'),
      laAlegere: (nume) => U.spune?.(nume),
    });
    deseneazaModuri();
    adaugaMembri(m);
    deseneazaTitlu();
    lume.mesaj(m.eu_gazda ? '👫 Insula ta e deschisă pentru prieteni!' : `👋 Ai venit pe insula ${alCui(m.gazda.first_name, m.gazda.gender)}!`);
    // unde sunt: de câteva ori pe secundă, doar când m-am mișcat
    tPoz = setInterval(() => {
      const p = lume.pozitia();
      const k = [p.x, p.y, p.z, p.yaw].map((n) => n.toFixed(2)).join();
      if (k === ultimaPoz) return;
      ultimaPoz = k;
      trimite({ t: 'p', ...p });
    }, 150);
    if (invita && m.eu_gazda) setTimeout(prieteni, 400);
  }

  const trimite = (x) => {
    if (ws?.readyState === 1) ws.send(JSON.stringify(x));
  };
  leaga();
}

function eroare(c, text, unde = null) {
  U.pagina(U.card(h('p', { class: 'f-centru' }, text), h('div', { class: 'f-rand-btn' },
    h('button', { class: 'btn-mare', onclick: () => (unde ? unde() : U.lumeEcran(c)) }, '🏝️ Lumea mea'),
    h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Drumul'))));
}
