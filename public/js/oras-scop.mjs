// 🎯 Orașul sKOOLplay: „ce am de făcut acum și de ce”. Copilul trebuie să știe mereu unde merge și de ce
// (cerut de Flavian, după ce copilul lui a întrebat în oraș: „Ce trebuie să fac acum? Unde merg? De ce?").
// Logica, fără interfață (testată în test/tutoriale.test.js); bannerul și săgeata le desenează familie.js (orasEcran).
// Ordinea: 1) tura de lucru pornită; 2) misiunea din „📋 Ce am de făcut”; 3) locul ales de copil pe 🗺️ hartă;
// 4) altfel, o propunere: o meserie neîncercată (sau cu cele mai puține stele) din cartier, cea mai apropiată,
//    pe Strada personajelor o casă unde copilul nu e încă prieten; săgeata portocalie îl duce acolo.

/** De ce facem fiecare misiune de pe Drumul mare (oras-misiuni.js). */
export const DE_CE_MISIUNE = {
  livrare: 'Cineva își așteaptă coletul. Înveți să te orientezi pe hartă.',
  pasager: 'Călătorul vrea să ajungă la timp. Înveți drumurile orașului.',
  cursa: 'Treci prin toate porțile, una după alta. Îți antrenezi atenția.',
  saritura: 'Iei viteză, sari, apoi frânezi la timp. Înveți să-ți controlezi mașina.',
  parcare: 'Un șofer bun parchează exact pe loc. Înveți să conduci încet și cu grijă.',
  puzzle: 'Piesele formează o poză a cartierului. Explorezi locuri noi.',
  tren: 'Trenul are mereu prioritate. Înveți o regulă de siguranță adevărată.',
};
const FINAL_MISIUNE = 'La final răspunzi la o întrebare.';

const mic = (t) => String(t || '').toLocaleLowerCase('ro-RO');

/**
 * Ce are copilul de făcut acum. o = {
 *   tura: { drum, meserie: { icon, nume }, la: clădirea sarcinii, k, n } | null,
 *   misiune: misiunea pornită (oras-misiuni.js: { tip, icon, nume, text }) | null,
 *   aleasa: clădirea aleasă pe hartă | null,
 *   cladiri, meserii (din /oras), prieteni: id-urile personajelor prietene, cartier: id,
 *   aici: id-ul clădirii la care stă acum, ocolite: Set de id-uri deja propuse, distanta(cl) → metri
 * }
 * → { fel: 'tura'|'misiune'|'harta'|'sugestie'|'liber', acum, deCe, tinta: id | null }
 */
export function scopOras(o) {
  const { tura, misiune, aleasa } = o;
  if (tura?.la) {
    const cl = tura.la;
    return {
      fel: 'tura',
      acum: `${tura.drum} ${cl.icon} ${cl.nume}. Urmează săgeata portocalie și oprește în cercul galben.`,
      deCe: `Acum ești ${mic(tura.meserie.nume)}: oamenii din oraș au nevoie de tine. La fiecare oprire răspunzi la o întrebare (sarcina ${tura.k + 1} din ${tura.n}).`,
      tinta: cl.id,
    };
  }
  if (misiune) {
    return {
      fel: 'misiune',
      acum: `${misiune.icon} ${misiune.text}`,
      deCe: `${DE_CE_MISIUNE[misiune.tip] || ''} ${FINAL_MISIUNE}`.trim(),
      tinta: null,
    };
  }
  const cladiri = o.cladiri || [];
  const meserieLa = (cl) => (o.meserii || []).find((m) => m.cladire === cl.id);
  if (aleasa) {
    const m = meserieLa(aleasa);
    return {
      fel: 'harta',
      acum: `Mergi la ${aleasa.icon} ${aleasa.nume}. Urmează săgeata portocalie.`,
      deCe: m ? `Acolo poți lucra ca ${mic(m.nume)}: o tură de lucru îți aduce stele ⭐ pentru oraș.` : 'Ai ales tu locul pe hartă.',
      tinta: aleasa.id,
    };
  }
  const p = propunere(o);
  if (p) return p;
  return {
    fel: 'liber',
    acum: 'Apasă 📋 și alege o misiune pe Drumul mare sau ia trenul de la 🚉 Gară spre alt cartier.',
    deCe: 'Ai lucrat peste tot aici. Bravo! Acum explorezi locuri noi.',
    tinta: null,
  };
}

/** Propunerea de acum (fără tură, misiune sau loc ales): cea mai apropiată clădire cu treabă. */
function propunere(o) {
  const ocolite = o.ocolite || new Set();
  const distanta = o.distanta || (() => 0);
  const libere = (o.cladiri || []).filter((cl) => cl.id !== o.aici && !ocolite.has(cl.id));
  const primaApropiata = (lista, cheie) => lista.map((x) => [cheie(x), distanta(x.cl), x]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0]?.[2] || null;
  // Strada personajelor: casele unde copilul nu e încă prieten
  const prieteni = new Set(o.prieteni || []);
  const case_ = libere.filter((cl) => cl.fel === 'casa' && cl.personaj && !prieteni.has(cl.personaj));
  if (case_.length) {
    const cl = primaApropiata(case_.map((cl) => ({ cl })), () => 0).cl;
    return {
      fel: 'sugestie',
      acum: `Du-te la ${cl.icon} ${cl.nume} (săgeata te duce acolo), bate la ușă și răspunde la întrebare.`,
      deCe: 'Fiecare personaj te învață materia lui. Cu un răspuns bun devii prietenul lui.',
      tinta: cl.id,
    };
  }
  // meseriile: întâi cele neîncercate, apoi cele cu mai puține stele (până la 3)
  const cuMeserie = libere.map((cl) => ({ cl, m: (o.meserii || []).find((m) => m.cladire === cl.id) })).filter((x) => x.m && x.m.stele < 3);
  const x = primaApropiata(cuMeserie, (y) => (y.m.ture ? 1 : 0) * 10 + y.m.stele);
  if (!x) return null;
  return {
    fel: 'sugestie',
    acum: `Du-te la ${x.cl.icon} ${x.cl.nume} (săgeata te duce acolo) și lucrează ca ${mic(x.m.nume)}: o tură de lucru.`,
    deCe: `${x.cl.nume} are nevoie de ajutor. La fiecare oprire răspunzi la o întrebare și aduni stele ⭐ pentru oraș.`,
    tinta: x.cl.id,
  };
}
