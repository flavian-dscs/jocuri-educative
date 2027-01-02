// 🏝️ Kooliland: „📜 Cum se joacă?”, câte o lecție scurtă pentru fiecare regulă, pe o insulă mică de 4 × 4
// (aceleași acasă și la tablă). Fiecare pas are o mică sarcină; la final rezolvăm împreună o insulă întreagă.
import * as K from './reguli.mjs';
import { LECTII, LECTIE_TABLA, VORBE } from './texte.mjs';
import { el, desen, partida, rc } from './tabla.mjs';

const din = (s) => Array.from(s, (c) => (c === 'k' ? 2 : c === 'x' ? 1 : 0));

/**
 * Lecțiile. o: { kooli (poza), spune(bula, vorbit, emotie), laGata() (ultimul pas, „Am înțeles”), apoiJoaca (textul
 * butonului de la final), confetti }. Întoarce nodul.
 */
export function lectii(o) {
  let i = 0;
  const T = K.pregateste(LECTIE_TABLA);
  const masa = el('div', { class: 'kl-lectie' });
  const puncte = el('div', { class: 'sj-puncte' });
  const inapoi = el('button', { class: 'f-btn alb kl-btn', type: 'button', onclick: () => arata(i - 1) }, '← Înapoi');
  const inainte = el('button', { class: 'f-btn verde kl-btn verde', type: 'button', onclick: () => (i < LECTII.length - 1 ? arata(i + 1) : o.laGata?.()) }, 'Mai departe →');
  const gata = (t = VORBE.lectieBine) => {
    o.spune(t, t, 'bravo');
    inainte.disabled = false;
  };
  const arata = (k) => {
    i = Math.max(0, Math.min(LECTII.length - 1, k));
    const p = LECTII[i];
    o.spune(p.sarcina ? `${p.t} ${p.sarcina.q}` : p.t, p.sarcina ? `${p.t} ${p.sarcina.q}` : p.t, i === LECTII.length - 1 ? 'bravo' : i % 2 ? 'curios' : null);
    puncte.replaceChildren(...LECTII.map((_, k2) => el('span', { class: k2 === i ? 'activ' : k2 < i ? 'trecut' : '' })));
    inapoi.disabled = i === 0;
    inainte.textContent = i === LECTII.length - 1 ? (o.apoiJoaca || '✅ Am înțeles') : 'Mai departe →';
    inainte.disabled = !!p.sarcina;
    if (!p.tabla) return masa.replaceChildren();
    const Tl = K.pregateste({ z: p.tabla.z, s: LECTIE_TABLA.s });
    const cel = din(p.tabla.cel);
    const lum = new Set((p.tabla.lum || []).flatMap((u) => (u.fel === 'rand' ? Tl.g.linii[u.k] : u.fel === 'coloana' ? Tl.g.coloane[u.k] : Tl.zone[u.k])));
    const s = p.sarcina;
    if (s?.tip === 'rezolva') {
      const joc = partida({ t: LECTIE_TABLA, op: { nivel: 'k4', greutate: 'normal' }, kooli: o.kooli, spune: o.spune, faPasul: o.faPasul, laGata: () => {
        o.confetti?.();
        gata(VORBE.rezolvat);
      } });
      return masa.replaceChildren(el('p', { class: 'kl-q' }, s.q), joc.nod);
    }
    let rezolvat = false;
    const deseneaza = (tinte = []) => rc(masa,
      s ? el('p', { class: 'kl-q' }, s.q) : null,
      desen({ T: Tl, cel, kooli: o.kooli, mic: true, numere: false, stare: (j) => [...(lum.has(j) ? ['lum'] : []), ...(tinte.includes(j) ? ['tinta'] : [])], onAtinge: s ? atinge : null }),
    );
    const atinge = (j) => {
      if (rezolvat) return;
      if (s.tip === 'atinge') {
        if (j !== s.bun) return o.spune(VORBE.lectieGresit, VORBE.lectieGresit, 'ganditor');
        cel[j] = 2;
        rezolvat = true;
        deseneaza();
        return gata();
      }
      if (s.tip === 'jur') {
        const jur = T.g.vecini[s.kooli];
        if (!jur.includes(j)) return o.spune(VORBE.nuLanga, VORBE.nuLanga, 'ganditor');
        cel[j] = cel[j] === 1 ? 0 : 1;
        rezolvat = jur.every((x) => cel[x] === 1);
        deseneaza();
        if (rezolvat) gata(VORBE.jurGata);
        return;
      }
      if (s.tip === 'ciclu') {
        if (j !== s.tinta) return o.spune(VORBE.atingeArata, VORBE.atingeArata);
        cel[j] = (cel[j] + 1) % 3;
        rezolvat = cel[j] === 2;
        deseneaza(rezolvat ? [] : [s.tinta]);
        if (rezolvat) gata();
        else if (cel[j] === 1) o.spune(VORBE.ciclulX, VORBE.ciclulX, 'curios');
      }
    };
    deseneaza(s?.tip === 'ciclu' ? [s.tinta] : []);
  };
  const nod = el('div', { class: 'kl kl-lectii' }, masa, puncte, el('div', { class: 'f-rand-btn kl-alege-tabla' }, inapoi, inainte));
  arata(0);
  return nod;
}
