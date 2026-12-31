// 👫 Ce au comun jocurile în grup (Lumea Cuburilor, Orașul sKOOLplay): legătura în direct și panoul cu cine e în joc.
import { h } from './ui.js';
import { intreaba } from './dialog-familie.js';

const adresa = (c, gid) => `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws/grup?copil=${c.id}&camera=${encodeURIComponent(gid)}`;

/**
 * Legătura cu camera: se reface singură dacă scade semnalul (de cel mult 6 ori).
 * bun(m, prima) la intrare și la fiecare reintrare; mesaj(m) pentru restul; cade(text) când nu mai merge;
 * reconectez() când încearcă din nou.
 */
export function legatura(c, gid, { bun, mesaj, cade, reconectez }) {
  let ws = null;
  let gata = false;
  let incercari = 0;
  let intrat = false;
  const leaga = () => {
    ws = new WebSocket(adresa(c, gid));
    let aIntratAcum = false;
    ws.onmessage = (e) => {
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m.t === 'bun') {
        aIntratAcum = true;
        incercari = 0;
        const prima = !intrat;
        intrat = true;
        return bun(m, prima);
      }
      if (intrat) mesaj(m);
    };
    ws.onclose = (e) => {
      if (gata) return;
      if (!aIntratAcum && !intrat) return cade('Nu am putut intra. Poate camera s-a închis sau invitația a expirat.');
      if (e.reason === 'alt telefon') return cade('Ai intrat în joc de pe alt telefon.');
      if (++incercari > 6) return cade('Am pierdut legătura. Verifică internetul.');
      reconectez?.();
      setTimeout(() => !gata && leaga(), 1500 * incercari);
    };
  };
  leaga();
  return {
    trimite(x) {
      if (ws?.readyState === 1) ws.send(JSON.stringify(x));
    },
    inchide() {
      gata = true;
      try {
        ws?.close(1000);
      } catch {
        /* deja închis */
      }
    },
  };
}

/**
 * Panoul „cine e aici”: gazda își invită prietenii și poate trimite pe cineva acasă.
 * o = { U, c, gid, d (mesajul „bun”), membri (Map id → info), unde ('pe insulă' / 'în oraș'), despre (textul pentru musafiri),
 *       alunga(id), inapoi: [text, onclick] }
 */
export function panouMembri(o) {
  const { U, c, gid, d, membri } = o;
  const panou = h('div', { class: 'lume-panou' });
  const mesaj = h('div', {});
  let invitati = d.invitati || [];
  const deseneaza = () => {
    const aici = [...membri.values()];
    panou.replaceChildren(
      h('h2', {}, `👫 ${o.unde[0].toUpperCase()}${o.unde.slice(1)}`),
      h('div', { class: 'grup-lista' },
        h('div', { class: 'grup-rand' }, U.avatar(d.eu, 40), h('b', {}, `${d.eu.first_name} (tu)`), d.eu_gazda ? h('small', {}, '🏠 gazda') : null),
        ...aici.map((x) => h('div', { class: 'grup-rand' }, U.avatar(x, 40), h('b', {}, x.nume || x.first_name), x.id === d.gazda.id ? h('small', {}, '🏠 gazda') : null,
          d.eu_gazda ? h('button', { class: 'f-btn alb mic', onclick: async () => {
            if (!(await intreaba(`Îl trimiți pe ${x.first_name} acasă? Nu mai poate intra azi, în camera asta.`))) return;
            o.alunga(x.id);
            deseneaza();
          } }, '🏠 Trimite acasă') : null))),
      d.eu_gazda
        ? h('div', {}, h('h2', {}, '✉️ Invită prieteni'),
          !(d.prieteni || []).length
            ? h('p', { class: 'f-mic' }, 'Încă nu ai prieteni în aplicație. Roagă-ți părinții să adauge un prieten (în zona părinților, la „Prieteni”).')
            : d.prieteni.every((p) => membri.has(p.id))
            ? h('p', { class: 'f-mic' }, 'Toți prietenii tăi sunt deja aici! 🎉')
            : h('div', { class: 'grup-lista' }, d.prieteni.filter((p) => !membri.has(p.id)).map((p) => h('div', { class: 'grup-rand' }, U.avatar(p, 40), h('b', {}, p.nume),
              invitati.includes(p.id) ? h('small', {}, '✉️ invitat') : h('button', { class: 'f-btn mic', onclick: async (e) => {
                e.currentTarget.disabled = true;
                try {
                  invitati = (await U.api(`/copii/${c.id}/grup/${gid}/invita`, { spre: p.id })).invitati;
                  d.invitati = invitati;
                  deseneaza();
                } catch (er) {
                  mesaj.replaceChildren(U.eroare(er.message));
                }
              } }, 'Invită')))),
          h('p', { class: 'f-mic' }, `Pot fi cel mult ${d.max} copii, cu tine cu tot. Intră doar prietenii pe care îi inviți.`))
        : h('p', { class: 'f-mic' }, o.despre),
      mesaj,
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: o.inapoi[1] }, o.inapoi[0])));
  };
  deseneaza();
  return panou;
}

/** Câți copii (cu tine), frumos scris. */
export const copii = (n) => `${n} ${n === 1 ? 'copil' : 'copii'}`;
