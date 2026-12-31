// 🌙 Povestea de noapte a celor mici: doar sunet, cu ecranul care se întunecă încet (decizia lui Flavian, 27.12.2026).
// Nu intră în minutele zilei. Cu Premium, una în fiecare seară; în planul gratuit, una pe săptămână
// (regula e pe server, server/mici.js). Copilul nu aude și nu vede nimic despre Premium: dacă povestea săptămânii
// a fost ascultată, Kooli îi spune doar „Noapte bună!”. Poveștile: cele de noapte bună ale clasei pregătitoare,
// citite de Geo, povestitorul (vocea B de pe server, păstrată după prima citire; până pe 30.12.2026, Povestitoarea).
// Fără voce, textul apare mare, pentru părinte.
import { h } from '../ui.js';
import { SPUNE } from './date.mjs';
import { spune, opreste } from './voce.js';

const FISIERE = ['c0-01', 'c0-02', 'c0-03', 'c0-04', 'c0-05'];
const faraEmoji = (t) => String(t ?? '').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ').replace(/\s+/g, ' ').trim();
const propozitii = (t) => faraEmoji(t).split(/(?<=[.!?…])\s+/).filter((x) => /\p{L}/u.test(x));

async function alegePovestea(o) {
  const loturi = await Promise.all(FISIERE.map((f) => import(`../noapte/${f}.js`).then((m) => m.default).catch(() => [])));
  let toate = loturi.flat();
  if (o.varsta <= 4) toate = toate.filter((p) => (p.minute || 3) <= 3).concat(toate.filter((p) => (p.minute || 3) > 3)); // cele mai scurte întâi
  if (o.reia) { const aceeasi = toate.find((p) => p.id === o.reia); if (aceeasi) return aceeasi; }
  return toate.find((p) => !o.ascultate.includes(p.id)) || toate[Math.floor(Math.random() * toate.length)];
}

/** o: { copil, varsta, ascultate, api, laFinal } */
export async function noapteEcran(loc, o) {
  document.body.classList.add('m-noapte');
  const iesi = () => (opreste(), audio?.pause(), (audio = null), document.body.classList.remove('m-noapte'), o.laFinal());
  const lacat = h('button', { class: 'm-lacat-noapte', type: 'button', 'aria-label': 'Înapoi' }, '🏠');
  tineApasat(lacat, 1500, iesi); // ca să nu iasă din greșeală, în somn
  const somn = (mesaj) => {
    loc.replaceChildren(...[h('div', { class: 'm-luna-mare' }, '🌙'), mesaj && h('p', { class: 'm-noapte-text' }, mesaj), lacat].filter(Boolean));
    spune(SPUNE.noapteBuna);
  };
  loc.replaceChildren(h('div', { class: 'm-luna-mare' }, '🌙'));
  const poveste = await alegePovestea(o);
  try {
    await o.api(`/copii/${o.copil}/mici/noapte`, { poveste: poveste.id });
  } catch {
    return somn(); // povestea săptămânii a fost ascultată (sau e oprită): doar „Noapte bună!”
  }
  o.ascultate.unshift(poveste.id);
  const scena = h('div', { class: 'm-scena noapte' });
  // 🎨 ilustrațiile de carte, de noapte (scena cu emoji rămâne dacă nu se pot încărca)
  const desene = await import('../ilustratii/index.mjs').then((m) => m.ilustratiiCarte(poveste, { timp: 'noapte' })).catch(() => null);
  const text = h('p', { class: 'm-noapte-text ascuns' });
  loc.replaceChildren(scena, text, lacat);
  let vocea = true;
  for (const [i, pag] of poveste.pagini.entries()) {
    if (!loc.isConnected) return;
    let desen = null;
    try { desen = desene?.(i); } catch { desen = null; }
    scena.classList.toggle('ilustrata', !!desen);
    if (desen) scena.replaceChildren(h('div', { class: 'm-ilustratie', html: desen }));
    else scena.replaceChildren(...pag.scena.split(/\s+/).filter(Boolean).map((e, k) => h('span', { class: 'm-emo m-a-respira', style: { animationDelay: `${k * 0.6}s` } }, e)));
    document.body.style.setProperty('--m-intuneric', String(Math.min(0.85, (i / poveste.pagini.length) * 0.85)));
    if (vocea) {
      for (const p of propozitii(pag.text)) {
        if (!loc.isConnected) return;
        const ok = await reda(`/api/familie/copii/${o.copil}/voce.mp3?r=3&v=B&t=${encodeURIComponent(p)}`);
        if (!ok) {
          vocea = false;
          break;
        }
      }
    }
    if (!vocea) {
      // fără vocea lui Geo: textul, mare, pentru părintele care citește cu voce tare
      text.classList.remove('ascuns');
      text.textContent = pag.text;
      await new Promise((ok) => {
        const urm = h('button', { class: 'm-btn sageata', type: 'button', 'aria-label': 'Pagina următoare', onclick: () => (urm.remove(), ok()) }, '▶');
        loc.insertBefore(urm, lacat);
      });
    } else await new Promise((ok) => setTimeout(ok, 900));
  }
  somn();
}

let audio = null;
function reda(url) {
  try { audio?.pause(); } catch { /* nimic */ }
  return new Promise((ok) => {
    const a = new Audio(url);
    audio = a;
    a.volume = 0.8;
    a.onended = () => ok(true);
    a.onerror = () => ok(false);
    a.play().catch(() => ok(false));
  });
}

/** Ținut apăsat câteva secunde (lacătul părintelui, ieșirea din povestea de noapte). Inelul arată cât mai e. */
export function tineApasat(el, ms, laFinal) {
  let t = null;
  const opreste = () => (clearTimeout(t), el.classList.remove('apasat'));
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    el.style.setProperty('--m-tine', `${ms}ms`);
    el.classList.add('apasat');
    t = setTimeout(() => (opreste(), laFinal()), ms);
  });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) el.addEventListener(ev, opreste);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}
