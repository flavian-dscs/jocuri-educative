// ⚡ Motorul „Scânteia”: misiunile, ca graf de pași (cod pur, la fel pe telefon și pe server).
// O misiune: { id, titlu, icon, da (cine o dă), dupa: [misiuni de dinainte], pasi: [...], recompensa, programa: [...] }.
// Pașii (tip):
//   vorbeste  { cu, dialog, primeste? }   gata când dialogul cu personajul s-a terminat (primeste: obiecte date de el)
//   aduna     { obiect, cate }            gata când copilul are în inventar cel puțin atâtea
//   masoara   { intrebare, invata? }      gata la răspunsul bun (o întrebare care face parte din construcție)
//   observa   { experiment, invata }      gata după mini-experiment (adaugă „invata” la ce a aflat copilul)
//   construieste { plan }                 gata când regulile planului sunt bifate (pe server se verifică din nou)
//   porneste  { mecanism }                gata când copilul pornește mecanismul (roata, întrerupătorul)
//   ajungi    { unde, raza? }             gata când copilul ajunge acolo
//   du        { obiect, cate, la }        gata când îi dă personajului obiectele
// Fiecare pas are `text` (ținta de pe ecran), `de_ce` (de ce facem asta) și `unde` (spre ce arată săgeata).

export const TIPURI_PAS = ['vorbeste', 'aduna', 'masoara', 'observa', 'construieste', 'porneste', 'ajungi', 'du'];

export const stareNoua = () => ({ misiune: null, pas: 0, gata: [], aflate: [], trimise: [] });

/** Starea curată (de la server sau din IndexedDB): doar câmpurile cunoscute, cu valori bune. */
export function curata(lista, s) {
  const ids = new Set(lista.map((m) => m.id));
  const st = stareNoua();
  if (!s || typeof s !== 'object') return st;
  st.gata = [...new Set((Array.isArray(s.gata) ? s.gata : []).filter((x) => ids.has(x)))];
  st.trimise = [...new Set((Array.isArray(s.trimise) ? s.trimise : []).filter((x) => ids.has(x)))];
  st.aflate = [...new Set((Array.isArray(s.aflate) ? s.aflate : []).filter((x) => typeof x === 'string' && x.length < 60))].slice(0, 100);
  const m = lista.find((x) => x.id === s.misiune);
  if (m && !st.gata.includes(m.id)) {
    st.misiune = m.id;
    st.pas = Math.max(0, Math.min(m.pasi.length, Number.isInteger(s.pas) ? s.pas : 0));
  }
  return st;
}

/** Misiunile care se pot începe acum (cele de dinainte sunt gata). */
export const deschise = (lista, st) => lista.filter((m) => !st.gata.includes(m.id) && (m.dupa || []).every((d) => st.gata.includes(d)));

/** Misiunea în lucru: cea începută sau, dacă nu e niciuna, prima care se poate începe. */
export function curenta(lista, st) {
  return lista.find((m) => m.id === st.misiune) || deschise(lista, st)[0] || null;
}
/** Pasul de acum: { misiune, pas, i } sau null (totul e gata). Dacă toți pașii sunt făcuți: pas = null (se așteaptă premiul). */
export function pasCurent(lista, st) {
  const m = curenta(lista, st);
  if (!m) return null;
  const i = m.id === st.misiune ? st.pas : 0;
  return { misiune: m, i, pas: m.pasi[i] || null };
}

/** Se potrivește evenimentul cu pasul? (ev: { tip, … }) */
function potrivit(pas, ev) {
  if (!pas) return false;
  switch (pas.tip) {
    case 'vorbeste':
      return ev.tip === 'vorbit' && ev.cu === pas.cu;
    case 'masoara':
      return ev.tip === 'raspuns-bun' && ev.pas === pas.id;
    case 'observa':
      return ev.tip === 'observat' && ev.experiment === pas.experiment;
    case 'construieste':
      return ev.tip === 'construit' && ev.plan === pas.plan;
    case 'porneste':
      return ev.tip === 'pornit' && ev.mecanism === pas.mecanism;
    case 'du':
      return ev.tip === 'dat' && ev.la === pas.la && ev.obiect === pas.obiect;
    default:
      return false;
  }
}

/**
 * Un eveniment din joc (sau doar o verificare a condițiilor, cu ev = null). ctx: { inventar: Inventar, aproape(unde, raza) }.
 * Întoarce { st (starea nouă), facute: [pașii terminați acum], terminata: misiunea terminată acum (sau null) }.
 */
export function aplica(lista, st0, ev, ctx = {}) {
  const st = { ...st0, gata: [...st0.gata], aflate: [...st0.aflate], trimise: [...(st0.trimise || [])] };
  const facute = [];
  let terminata = null;
  for (let paza = 0; paza < 50; paza++) {
    const c = pasCurent(lista, st);
    if (!c || !c.pas) break;
    const { misiune: m, pas } = c;
    let gata = ev && potrivit(pas, ev);
    if (!gata && pas.tip === 'aduna') gata = !!ctx.inventar?.are(pas.obiect, pas.cate || 1);
    if (!gata && pas.tip === 'ajungi') gata = !!ctx.aproape?.(pas.unde, pas.raza || 3);
    if (!gata) break;
    if (pas.invata && !st.aflate.includes(pas.invata)) st.aflate.push(pas.invata);
    facute.push(pas);
    ev = null; // un eveniment face un singur pas; ce urmează se verifică doar prin condiții
    st.misiune = m.id;
    st.pas = c.i + 1;
    if (st.pas >= m.pasi.length) {
      terminata = m;
      break;
    }
  }
  return { st, facute, terminata };
}

/** Misiunea terminată pe telefon: așteaptă confirmarea serverului (premiul). */
export const asteaptaPremiu = (lista, st) => {
  const m = lista.find((x) => x.id === st.misiune);
  return !!m && st.pas >= m.pasi.length && !st.gata.includes(m.id);
};
/** Serverul a dat premiul: misiunea trece la „gata”, iar următoarea începe de la primul pas. */
export function confirma(st0, id) {
  const st = { ...st0, gata: [...st0.gata] };
  if (!st.gata.includes(id)) st.gata.push(id);
  if (st.misiune === id) {
    st.misiune = null;
    st.pas = 0;
  }
  return st;
}

/** Verifică pachetul de misiuni (folosit de teste și de server la pornire). */
export function valideaza(lista, { dialoguri = {}, planuri = {}, locuri = {}, personaje = {} } = {}) {
  const e = [];
  const ids = new Set();
  for (const m of lista) {
    if (ids.has(m.id)) e.push(`misiune dublă: ${m.id}`);
    ids.add(m.id);
    for (const d of m.dupa || []) if (!ids.has(d)) e.push(`${m.id}: „dupa” trimite la o misiune de mai târziu sau inexistentă: ${d}`);
    if (!m.pasi?.length) e.push(`${m.id}: fără pași`);
    if (!m.programa?.length) e.push(`${m.id}: fără legătură cu programa`);
    for (const p of m.pasi || []) {
      if (!TIPURI_PAS.includes(p.tip)) e.push(`${m.id}: pas necunoscut ${p.tip}`);
      if (!p.text || !p.de_ce) e.push(`${m.id}: pasul ${p.tip} nu spune ce și de ce`);
      if (p.tip === 'vorbeste' && (!personaje[p.cu] || !dialoguri[p.dialog])) e.push(`${m.id}: dialog sau personaj lipsă (${p.cu}, ${p.dialog})`);
      if (p.tip === 'construieste' && !planuri[p.plan]) e.push(`${m.id}: plan lipsă ${p.plan}`);
      if (p.tip === 'du' && !personaje[p.la]) e.push(`${m.id}: personaj lipsă ${p.la}`);
      if (p.unde && !locuri[p.unde] && !personaje[p.unde] && !planuri[p.unde]) e.push(`${m.id}: „unde” necunoscut ${p.unde}`);
      if (p.tip === 'masoara' && (!p.id || !p.intrebare?.alegeri?.includes(p.intrebare.corect))) e.push(`${m.id}: întrebarea de măsurat e greșită`);
    }
  }
  return e;
}
