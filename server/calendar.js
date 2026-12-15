'use strict';
// Calendarul școlar (România): modulele, vacanțele și zilele libere legale din anul școlar.
// 2026–2027: Ordinul ministrului educației nr. 3194/2026 (Monitorul Oficial nr. 126 din 16 februarie 2026).
// Vacanța intersemestrială e „mobilă”: o săptămână între 15 februarie și 7 martie 2027, aleasă de fiecare
// inspectorat județean. Școala o alege în platformă (organizations.vacanta_mobila = lunea săptămânii).
const { one } = require('./db');

const ANI = [
  {
    nume: '2026–2027',
    start: '2026-09-07',
    sfarsit: '2027-06-18',
    saptamani: 36,
    module: [
      ['2026-09-07', '2026-10-23'],
      ['2026-11-02', '2026-12-22'],
      ['2027-01-11', null], // până la vacanța mobilă
      [null, '2027-04-23'], // de după vacanța mobilă
      ['2027-05-05', '2027-06-18'],
    ],
    vacante: [
      ['2026-10-24', '2026-11-01', 'vacanța de toamnă'],
      ['2026-12-23', '2027-01-10', 'vacanța de iarnă'],
      ['2027-04-24', '2027-05-04', 'vacanța de Paște'],
      ['2027-06-19', '2027-09-05', 'vacanța de vară'],
    ],
    mobila: ['2027-02-15', '2027-02-22', '2027-03-01'], // lunile posibile pentru vacanța intersemestrială
    libere: [
      ['2026-11-30', 'Sfântul Andrei'],
      ['2026-12-01', 'Ziua Națională'],
      ['2027-01-24', 'Unirea Principatelor'],
      ['2027-06-01', 'Ziua Copilului'],
    ],
  },
];

function plus(zi, n) {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const ziSapt = (zi) => new Date(`${zi}T12:00:00Z`).getUTCDay(); // 0 = duminică
const luni = (zi) => plus(zi, -((ziSapt(zi) + 6) % 7));
const intre = (z, a, b) => (!a || z >= a) && (!b || z <= b);
const zileIntre = (a, b) => Math.round((new Date(`${b}T12:00:00Z`) - new Date(`${a}T12:00:00Z`)) / 864e5);

/** Anul școlar în care cade ziua (inclusiv vara de după el), sau null. */
const anul = (z) => ANI.find((a) => z >= plus(a.start, -70) && z <= plus(a.sfarsit, 80)) || null;

/** Vacanța mobilă a școlii: [luni, duminică] sau null dacă școala nu a ales-o. */
function mobila(an, lunea) {
  if (!an || !lunea || !an.mobila.includes(lunea)) return null;
  return [plus(lunea, -2), plus(lunea, 6)]; // de sâmbătă până duminica de după
}

function vacante(an, lunea) {
  const m = mobila(an, lunea);
  const v = [...an.vacante, ...(m ? [[m[0], m[1], 'vacanța intersemestrială']] : [])];
  if (an.start) v.push([plus(an.start, -70), plus(an.start, -1), 'vacanța de vară']);
  return v.sort((a, b) => a[0].localeCompare(b[0]));
}

/** Cum arată o zi: curs, weekend, vacanță sau zi liberă. `lunea` = vacanța mobilă aleasă de școală. */
function zi(z, lunea = null) {
  const an = anul(z);
  if (!an) return { zi: z, tip: ziSapt(z) % 6 === 0 ? 'weekend' : 'curs', anCunoscut: false };
  const v = vacante(an, lunea).find(([a, b]) => intre(z, a, b));
  if (v) return { zi: z, tip: 'vacanta', nume: v[2], pana: v[1], an: an.nume };
  if (ziSapt(z) % 6 === 0) return { zi: z, tip: 'weekend', an: an.nume };
  const l = an.libere.find(([d]) => d === z);
  if (l) return { zi: z, tip: 'libera', nume: l[1], an: an.nume };
  return { zi: z, tip: 'curs', an: an.nume };
}
const deScoala = (z, lunea = null) => zi(z, lunea).tip === 'curs';

/** Al câtelea modul (1–5) și a câta săptămână de cursuri (1–36) e ziua. */
function pozitie(z, lunea = null) {
  const an = anul(z);
  if (!an || z < an.start || z > an.sfarsit) return null;
  const m = mobila(an, lunea);
  const module = an.module.map(([a, b], i) => [a || (m ? plus(m[1], 1) : null), b || (m ? plus(m[0], -1) : null), i + 1]);
  let modul = module.find(([a, b]) => a && b && intre(z, a, b))?.[2] || null;
  if (!modul && !m && z >= an.module[2][0] && z <= an.module[3][1]) modul = '3–4'; // fără vacanța mobilă aleasă
  // săptămânile de cursuri: cele care au măcar o zi de curs (zilele libere nu scot săptămâna)
  let n = 0;
  for (let w = luni(an.start); w <= luni(z); w = plus(w, 7)) {
    const areCurs = [0, 1, 2, 3, 4].some((i) => {
      const d = plus(w, i);
      const t = zi(d, lunea).tip;
      return d >= an.start && d <= an.sfarsit && (t === 'curs' || t === 'libera');
    });
    if (areCurs) n++;
  }
  if (!m && z > plus(an.mobila.at(-1), 6)) n--; // vacanța mobilă nealeasă: tot o săptămână fără cursuri
  return { modul, saptamana: n || null, din: an.saptamani };
}

/** Următoarea vacanță (sau cea în care suntem). */
function urmatoareaVacanta(z, lunea = null) {
  const an = anul(z);
  if (!an) return null;
  const v = vacante(an, lunea).find(([, b]) => b >= z);
  if (!v) return null;
  return { nume: v[2], de: v[0], pana: v[1], peste: Math.max(0, zileIntre(z, v[0])) };
}

/** Rezumatul pentru pagini: ce e azi, poziția în an și următoarea vacanță. */
function rezumat(z, lunea = null) {
  const an = anul(z);
  return {
    azi: zi(z, lunea),
    pozitie: pozitie(z, lunea),
    vacanta: urmatoareaVacanta(z, lunea),
    an: an ? { nume: an.nume, start: an.start, sfarsit: an.sfarsit, mobileOptiuni: an.mobila, mobila: lunea && an.mobila.includes(lunea) ? lunea : null } : null,
  };
}

/** Vacanța mobilă aleasă de școală (lunea săptămânii) sau null. */
function mobilaScolii(orgId) {
  if (!orgId) return null;
  return one('SELECT vacanta_mobila FROM organizations WHERE id = ?', orgId)?.vacanta_mobila || null;
}

module.exports = { ANI, zi, deScoala, pozitie, urmatoareaVacanta, rezumat, mobilaScolii, plus, luni };
