// 💦 Bătălia Culorilor: meniul jocului, Laboratorul lui Labo (întrebări din clasa copilului → cristale),
// echipamentul (stropitori și abilități deblocate cu cristale) și runda din parc (culori-joc.js, în 3D).
// Fără sânge și fără moarte: țintele stropite se spală și pleacă fericite.
import { h } from './ui.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import { ARME, ARME_VIITOARE, ABILITATI, ABILITATI_VIITOARE, COSTUME, TINTE, VALURI, LUMI, SEFI, STELE_DESCHIDE, PICTEAZA_SEC } from './culori-date.mjs';

let U = null; // uneltele din familie.js

/** Lumea aleasă (ținută pe telefon, pentru fiecare copil); dacă nu mai e deschisă, ultima deschisă. */
function lumeaAleasa(c, st) {
  const deschise = (st.lumi || [{ id: 'parc', deschisa: true }]).filter((l) => l.deschisa).map((l) => l.id);
  let id = null;
  try {
    id = localStorage.getItem(`cul-lume-${c.id}`);
  } catch { /* fără stocare */ }
  return LUMI.find((l) => l.id === (deschise.includes(id) ? id : deschise[deschise.length - 1])) || LUMI[0];
}
function alegeLumea(c, id) {
  try {
    localStorage.setItem(`cul-lume-${c.id}`, id);
  } catch { /* fără stocare */ }
}

function incarcaCss() {
  if (document.querySelector('link[href="/css/culori.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/culori.css' }));
}

const TINTE_INFO = [
  ['noroi', '🟤', 'Petele de noroi', 'Se târăsc și te murdăresc dacă ajung lângă tine. Stropite, se spală și devin flori.'],
  ['balon', '🎈', 'Monștrii din baloane', 'Plutesc în jurul tău. Stropiți, se sparg în confetti și bomboane.'],
  ['robot', '🤖', 'Roboțeii', 'Aruncă de departe cu vopsea. Stropiți, scot scântei colorate și dansează.'],
  ['extra', '👽', 'Extratereștrii pufoși', 'Sar și se feresc. Stropiți, chicotesc și pleacă acasă cu farfuria.'],
  ['sef', '👑', 'Șefii lumilor', 'La ultimul val, pe plajă, pe deal, în oraș și pe Lună vine un șef mare. E prietenos: spălat de tot, devine prietenul tău.'],
  ['lada', '📦', 'Lada-întrebare', 'Apare la valurile 3, 6 și 9. Răspunde bine și primești super-apă: stropești de două ori mai tare!'],
];

/** Personajul care vorbește (Kooli sau Labo), cu emoția lui animată. */
function vorbitor(nume, titlu, text) {
  const img = imgEmotie(nume, 'salut', 64, { apoi: 3000 });
  const bula = h('div', { class: 'cul-bula' }, text);
  const el = h('div', { class: 'cul-vorbitor' }, h('div', { class: 'cul-vorbitor-img' }, img), h('div', {}, h('b', {}, titlu), bula));
  el.spune = (t, stare = null) => {
    bula.textContent = t;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, nume, stare, { apoi: 2200 });
  };
  return el;
}
const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara cul-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));
const cristale = (n) => h('span', { class: 'f-pill cul-cristale' }, `💎 ${n}`);
const greseala = (c, e, inapoi) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi || (() => U.acasa(c)) }, '← Înapoi'))));

export async function culoriEcran(c, unelte, { grup = null } = {}) {
  U = unelte;
  incarcaCss();
  let st;
  try {
    st = await U.api(`/copii/${c.id}/culori`);
  } catch (e) {
    return greseala(c, e);
  }
  // invitat de un prieten: intră direct în camera lui
  if (grup) return st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st, 'valuri', { gid: grup });
  meniu(c, st);
}

/** Gazda deschide camera ei de Bătălia Culorilor și își invită prietenii. */
async function cuPrietenii(c, st) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  try {
    const d = await U.api(`/copii/${c.id}/grup`, { joc: 'culori' });
    runda(c, st, 'valuri', { gid: d.id });
  } catch (e) {
    meniu(c, st, e.message);
  }
}

// ---------------------------------------------------------------- 🏠 meniul
function meniu(c, st, mesaj = null) {
  const arma = ARME.find((a) => a.id === st.arma) || ARME[0];
  const abil = ABILITATI.find((a) => a.id === st.abilitate) || null;
  const r = st.record;
  const lume = lumeaAleasa(c, st);
  const lumiSt = st.lumi || [];
  const prieteni = lumiSt.filter((l) => l.sef).map((l) => SEFI[LUMI.find((x) => x.id === l.id).sef]);
  const kooli = vorbitor(U.personajKooli(c), 'Kooli', mesaj || (r.runde
    ? `Bine ai revenit, ${c.first_name}! Recordul tău: ${r.val_max} ${r.val_max === 1 ? 'val' : 'valuri'} din ${VALURI}. Mergem să curățăm ${lume.loc}?`
    : `Salut, ${c.first_name}! Pete de noroi, monștri din baloane, roboței și extratereștri pufoși au murdărit ${lume.loc}. Hai să le spălăm cu stropitoarea! 💦`));
  U.pagina(
    bara('💦 Bătălia Culorilor', () => U.acasa(c), cristale(st.cristale)),
    kooli,
    st.testare ? h('p', { class: 'cul-testare' }, '🧪 Pe perioada testării, Laboratorul dă de 3 ori mai multe cristale pe zi.') : null,
    h('button', { class: 'cul-joaca', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st)) },
      h('span', { class: 'ic' }, lume.icon), h('b', {}, `Joacă: ${lume.nume}`), h('small', {}, `Cu ${arma.icon} ${arma.nume}${abil ? ` și ${abil.icon} ${abil.nume}` : ''}`)),
    U.card(
      h('h3', { class: 'cul-h' }, '🗺️ Lumile mele'),
      h('div', { class: 'cul-lumi' }, ...LUMI.map((l, i) => {
        const x = lumiSt.find((y) => y.id === l.id) || { stele: 0, deschisa: i === 0 };
        return h('button', {
          class: `cul-lume${l.id === lume.id ? ' aleasa' : ''}`, disabled: !x.deschisa,
          onclick: () => {
            alegeLumea(c, l.id);
            meniu(c, st, `Mergem în ${l.nume}! ${l.desc}`);
          },
        },
        h('span', { class: 'ic' }, x.deschisa ? l.icon : '🔒'), h('b', {}, l.nume),
        h('span', { class: 'stele' }, '⭐'.repeat(x.stele) + '☆'.repeat(3 - x.stele)),
        h('small', {}, x.deschisa ? (l.sef ? `👑 ${SEFI[l.sef].nume}${x.sef ? ' ✅' : ''}` : 'Fără șef') : `Se deschide cu ${'⭐'.repeat(STELE_DESCHIDE)} în ${LUMI[i - 1].nume}`));
      })),
      prieteni.length ? h('div', { class: 'cul-prieteni' }, h('small', {}, 'Prietenii mei: '), ...prieteni.map((p) => h('span', {}, `👑 ${p.nume}`))) : null),
    U.avatar ? h('button', { class: 'cul-joaca grup', onclick: () => cuPrietenii(c, st) },
      h('span', { class: 'ic' }, '👫'), h('b', {}, 'Joacă cu prietenii'),
      h('small', {}, `Până la 4 copii în ${lume.nume}, fiecare pe telefonul lui. Spălați împreună valurile!`)) : null,
    h('button', { class: 'cul-joaca pict', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st, 'picteaza')) },
      h('span', { class: 'ic' }, '🎨'), h('b', {}, 'Pictează cu Kooli'),
      h('small', {}, st.pictura?.runde ? `Cine colorează mai mult în ${PICTEAZA_SEC} de secunde? Ai câștigat de ${st.pictura.castigate} ori · record ${st.pictura.max}%` : `Cine colorează mai mult din ${lume.loc} în ${PICTEAZA_SEC} de secunde: tu sau Kooli?`)),
    h('div', { class: 'cul-doua' },
      h('button', { class: 'cul-card lab', onclick: () => laborator(c, st) },
        h('span', { class: 'ic' }, '🧪'), h('b', {}, 'Laboratorul lui Labo'),
        h('small', {}, st.cristale_azi >= st.pe_zi ? 'Ai strâns toate cristalele de azi ✅' : `Răspunde la întrebări, câștigă cristale · azi ${st.cristale_azi}/${st.pe_zi}`)),
      h('button', { class: 'cul-card ech', onclick: () => echipament(c, st) },
        h('span', { class: 'ic' }, '🎒'), h('b', {}, 'Echipamentul meu'),
        h('small', {}, `${st.arme.filter((x) => x.are).length} din ${ARME.length} stropitori · ${st.abilitati.filter((x) => x.are).length} din ${ABILITATI.length} abilități · ${(st.costume || []).filter((x) => x.are).length} din ${COSTUME.length} costume`))),
    U.card(
      h('h3', { class: 'cul-h' }, '🏆 Recordurile mele'),
      h('div', { class: 'cul-recorduri' },
        h('div', {}, h('b', {}, `${r.val_max}/${VALURI}`), h('small', {}, 'valuri într-o rundă')),
        h('div', {}, h('b', {}, '⭐'.repeat(r.stele_max) + '☆'.repeat(3 - r.stele_max)), h('small', {}, 'cele mai multe steluțe')),
        h('div', {}, h('b', {}, String(r.curatate)), h('small', {}, 'ținte spălate')),
        h('div', {}, h('b', {}, String(r.runde)), h('small', {}, 'runde jucate')))),
    U.card(
      h('h3', { class: 'cul-h' }, '👀 Cine murdărește lumile'),
      h('div', { class: 'cul-tinte' }, ...TINTE_INFO.map(([, ic, nume, desc]) => h('div', { class: 'cul-tinta' }, h('span', { class: 'ic' }, ic), h('div', {}, h('b', {}, nume), h('small', {}, desc))))),
      h('p', { class: 'cul-mic' }, 'Nimeni nu se rănește: tot ce se întâmplă în joc se spală cu apă. 💧')));
}

// ---------------------------------------------------------------- 🧪 Laboratorul lui Labo
async function laborator(c, st) {
  const labo = vorbitor('labo', 'Labo', 'Bine ai venit în laboratorul meu! Fiecare răspuns bun îți aduce un cristal 💎. Cu cristalele deblochezi stropitori și abilități noi.');
  const pill = cristale(st.cristale);
  const zona = h('div', {});
  const inapoi = async () => {
    try {
      meniu(c, await U.api(`/copii/${c.id}/culori`));
    } catch {
      meniu(c, st);
    }
  };
  U.pagina(bara('🧪 Laboratorul lui Labo', inapoi, pill), labo, zona);
  const porneste = async () => {
    zona.replaceChildren(U.card(h('p', { class: 'f-centru' }, 'Labo pregătește întrebările… 🧪')));
    let set;
    try {
      set = await U.api(`/copii/${c.id}/culori/laborator`, {});
    } catch (e) {
      labo.spune(e.message, 'ganditor');
      zona.replaceChildren(U.card(h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare', onclick: () => echipament(c, st) }, '🎒 Echipamentul meu'),
        h('button', { class: 'f-btn alb', onclick: inapoi }, '← Înapoi'))));
      return;
    }
    intrebare(set, 0, 0);
  };
  const intrebare = (set, i, castigate) => {
    const q = set.intrebari[i];
    let nod;
    const variante = q.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      let r;
      try {
        r = await U.api(`/copii/${c.id}/culori/raspuns`, { set: set.set, i, ales: k });
      } catch (e) {
        nod.append(U.eroare(e.message));
        return;
      }
      variante[r.raspuns]?.classList.add('bine');
      if (!r.corect) variante[k].classList.add('rau');
      st.cristale = r.cristale;
      st.cristale_azi = r.cristale_azi;
      pill.textContent = `💎 ${r.cristale}`;
      if (r.cristal) {
        pill.classList.remove('cul-plus');
        void pill.offsetWidth;
        pill.classList.add('cul-plus');
      }
      const tot = castigate + r.cristal;
      labo.spune(r.corect
        ? (r.cristal ? ['Corect! Uite un cristal! 💎', 'Bravo, savantule! 💎', 'Exact! Încă un cristal! 💎'][i % 3] : 'Corect! Azi ai strâns deja toate cristalele, dar te antrenezi foarte bine.')
        : 'Hmm, nu e chiar asta. Uite răspunsul bun, în verde. Data viitoare îl știi!', r.corect ? 'bravo' : 'ganditor');
      const urm = r.gata
        ? h('div', { class: 'f-rand-btn' },
          r.cristale_azi < r.pe_zi ? h('button', { class: 'btn-mare', onclick: porneste }, '🧪 Încă un set') : null,
          h('button', { class: r.cristale_azi < r.pe_zi ? 'f-btn albastru' : 'btn-mare', onclick: () => echipament(c, st) }, '🎒 Deblochează echipament'),
          h('button', { class: 'f-btn alb', onclick: inapoi }, '← Meniu'))
        : h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => intrebare(set, i + 1, tot) }, 'Următoarea întrebare ➜'));
      if (r.gata) {
        labo.spune(`Gata setul! ${r.corecte} din ${r.din} răspunsuri bune${tot ? `, ${tot} ${tot === 1 ? 'cristal nou' : 'cristale noi'}` : ''}. Ai acum ${r.cristale} 💎.`, r.corecte >= r.din - 1 ? 'fericit' : 'salut');
        if (r.corecte === r.din) U.confetti?.();
      }
      nod.append(urm);
    } }, t));
    nod = U.card(
      h('div', { class: 'cul-progres' }, h('span', {}, `Întrebarea ${i + 1} din ${set.intrebari.length}`), h('span', {}, `💎 azi: ${st.cristale_azi}/${set.pe_zi}`)),
      U.kooliCiteste(c, q, () => nod), U.etichetaLectie(q),
      q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null,
      h('h2', { class: 'f-intrebare' }, q.prompt), U.butonSunet(q),
      h('div', { class: 'f-variante' }, variante));
    zona.replaceChildren(nod);
    if (i) labo.spune(['Următoarea! Gândește-te bine. 🤔', 'Hai că poți!', 'Citește cu atenție.', 'Încă una!'][i % 4], 'curios');
  };
  if (st.cristale_azi >= st.pe_zi) {
    labo.spune(`Azi ai strâns deja toate cele ${st.pe_zi} cristale. Te aștept mâine cu întrebări noi! Până atunci, poți folosi cristalele tale.`, 'salut');
    zona.replaceChildren(U.card(h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => echipament(c, st) }, '🎒 Echipamentul meu'),
      h('button', { class: 'f-btn alb', onclick: inapoi }, '← Meniu'))));
    return;
  }
  zona.replaceChildren(U.card(
    h('p', { class: 'f-centru' }, `${st.pe_set} întrebări din materia clasei tale. Azi poți câștiga încă ${st.pe_zi - st.cristale_azi} 💎.`),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: porneste }, '🧪 Începe'))));
}

// ---------------------------------------------------------------- 🎒 echipamentul
function echipament(c, st, mesaj = null) {
  const labo = vorbitor('labo', 'Labo', mesaj || 'Alege cu ce intri în joc. Ce nu ai încă se deblochează cu cristale 💎, pentru totdeauna.');
  const inapoi = async () => {
    try {
      meniu(c, await U.api(`/copii/${c.id}/culori`));
    } catch {
      meniu(c, st);
    }
  };
  const actiune = async (b, corp, dupa) => {
    b.disabled = true;
    try {
      const r = await U.api(`/copii/${c.id}/culori/${b.dataset.cale}`, corp);
      echipament(c, r, dupa(r));
      if (r.deblocat) U.confetti?.();
    } catch (e) {
      b.disabled = false;
      labo.spune(e.message, 'ganditor');
    }
  };
  const obiect = (fel, x, are, ales) => {
    const cheie = `${fel}:${x.id}`;
    let buton;
    if (ales) buton = h('span', { class: 'cul-ales' }, '✅ Ales');
    else if (are) {
      buton = h('button', { class: 'f-btn albastru mic', 'data-cale': 'alege', onclick: (e) => actiune(e.currentTarget, { [fel]: x.id }, () => `Ai ales ${x.icon} ${x.nume}. Hai la joacă!`) }, 'Alege');
    } else {
      const poate = st.cristale >= x.pret;
      buton = h('button', { class: `f-btn ${poate ? 'verde' : 'alb'} mic`, 'data-cale': 'deblocheaza', disabled: !poate, onclick: (e) => actiune(e.currentTarget, { obiect: cheie }, () => `Ai deblocat ${x.icon} ${x.nume}! E a ta pentru totdeauna. 🎉`) }, `🔓 ${x.pret} 💎`);
    }
    return h('div', { class: `cul-obiect${ales ? ' ales' : ''}${are ? '' : ' inchis'}` },
      h('span', { class: 'ic' }, x.icon),
      h('div', { class: 'txt' }, h('b', {}, x.nume), h('small', {}, x.desc), !are && st.cristale < x.pret ? h('small', { class: 'cul-lipsa' }, `Îți mai trebuie ${x.pret - st.cristale} 💎`) : null),
      buton);
  };
  const viitoare = (lista) => (lista.length ? h('div', { class: 'cul-viitoare' }, h('small', {}, 'Vin curând: '), ...lista.map((x) => h('span', {}, `${x.icon} ${x.nume}`))) : null);
  const are = (lista, id) => !!lista.find((x) => x.id === id)?.are;
  U.pagina(
    bara('🎒 Echipamentul meu', inapoi, cristale(st.cristale)),
    labo,
    U.card(h('h3', { class: 'cul-h' }, '💦 Stropitori'),
      ...ARME.map((x) => obiect('arma', x, are(st.arme, x.id), st.arma === x.id)),
      viitoare(ARME_VIITOARE)),
    U.card(h('h3', { class: 'cul-h' }, '✨ Abilități'), h('p', { class: 'cul-mic' }, 'Intri în joc cu o singură abilitate. Saltul dublu e mereu pornit când îl alegi.'),
      ...ABILITATI.map((x) => obiect('abilitate', x, are(st.abilitati, x.id), st.abilitate === x.id)),
      st.abilitate ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb mic', 'data-cale': 'alege', onclick: (e) => actiune(e.currentTarget, { abilitate: null }, () => 'Intri în joc fără abilitate.') }, 'Fără abilitate')) : null,
      viitoare(ABILITATI_VIITOARE)),
    U.card(h('h3', { class: 'cul-h' }, '👕 Costume'), h('p', { class: 'cul-mic' }, 'Costumele sunt doar de frumusețe: le vezi pe personajul tău în joc.'),
      ...COSTUME.map((x) => obiect('costum', x, are(st.costume || [], x.id), st.costum === x.id)),
      st.costum ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb mic', 'data-cale': 'alege', onclick: (e) => actiune(e.currentTarget, { costum: null }, () => 'Intri în joc fără costum.') }, 'Fără costum')) : null),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => laborator(c, st) }, '🧪 Câștigă cristale'),
      h('button', { class: 'f-btn verde', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st)) }, `${lumeaAleasa(c, st).icon} Hai la joacă`)));
}

// ---------------------------------------------------------------- 🌳 runda din parc (3D)
async function runda(c, st, mod = 'valuri', { gid = null } = {}) {
  const pict = mod === 'picteaza';
  let M;
  try {
    M = await import('./culori-joc.js');
  } catch {
    return greseala(c, new Error('Jocul nu s-a putut încărca. Verifică internetul și încearcă din nou.'), () => meniu(c, st));
  }
  document.querySelector('.lume-ecran')?.remove();
  let lume = lumeaAleasa(c, st);
  const persK = U.personajKooli(c);
  const scena = h('div', { class: 'lume-scena' });
  const strat = h('div', { class: 'lume-strat' });
  const kooliFata = h('div', { class: 'oras-kooli-fata' });
  const kooliText = h('div', { class: 'oras-kooli-text' });
  const kooliEl = h('div', { class: 'oras-kooli' }, kooliFata, kooliText);
  let ultimaStare = null;
  let tKooli = null;
  const spune = (text, stare = 'salut') => {
    kooliText.textContent = text;
    if (stare !== ultimaStare) {
      ultimaStare = stare;
      kooliFata.replaceChildren(imgEmotie(persK, stare, 58));
    }
    kooliEl.classList.add('vizibil');
    clearTimeout(tKooli);
    tKooli = setTimeout(() => kooliEl.classList.remove('vizibil'), 6000);
  };
  const valEl = h('span', {}, pict ? `🎨 Pictează cu Kooli` : `🌊 Valul 1/${VALURI}`);
  const curatEl = h('small', {}, pict ? `⏱ ${PICTEAZA_SEC} s` : '🧽 0 spălate');
  const picEl = h('span', { class: 'lume-btn cul-picaturi' });
  let joc = null;
  let gata = false;
  let trimis = false;
  const ceas = U.cronometruJoc(c, st.ramas, () => termina(true));
  // 👫 cu prietenii: legătura, cine e aici, pozițiile lor
  const G = gid ? { gid, membri: new Map(), avatare: new Map(), d: null, leg: null } : null;
  const prieteniEl = h('button', { class: 'lume-btn cul-prieteni-btn', title: 'Prietenii', onclick: () => G?.d && sala(true) }, '👫');
  const ecran = h('div', { class: `lume-ecran culori${pict ? ' pict' : ''}` },
    h('div', { class: 'lume-sus' },
      h('button', { class: 'lume-btn', title: 'Ieși din joc', onclick: () => termina(false) }, '←'),
      h('div', { class: 'lume-titlu' }, valEl, curatEl),
      h('div', { class: 'lume-dreapta' }, G ? prieteniEl : null, picEl, ceas.pill)),
    scena, kooliEl, strat);
  Object.defineProperty(ecran, '__joc', { get: () => joc }); // pentru testele din browser
  document.body.append(ecran);
  document.body.classList.add('lume-deschisa');
  const inchide = () => {
    ceas.opreste();
    if (G) {
      clearInterval(G.tPoz);
      clearInterval(G.tTinte);
      G.leg?.inchide();
    }
    joc?.distruge();
    ecran.remove();
    document.body.classList.remove('lume-deschisa');
  };
  const picaturi = (n, max) => picEl.replaceChildren(...Array.from({ length: max }, (_, k) => h('span', { class: k < n ? 'plin' : 'gol' }, '💧')));
  picaturi(5, 5);

  async function termina(dinTimp) {
    if (gata) return;
    gata = true;
    const rez = joc?.rezultat() || (pict ? { mod, eu: 0, kooli: 0, secunde: 0 } : { valuri: 0, curatate: 0, secunde: 0, lume: lume.id });
    if (G) {
      rez.grup = G.gid;
      // gazda pleacă sau a terminat: runda se termină pentru toți
      if (G.d?.eu_gazda && joc && !joc.oaspete) G.leg?.trimite({ t: 'gata', valuri: rez.valuri });
    }
    joc?.setPauza(true);
    let r = null;
    if (!trimis) {
      trimis = true;
      try {
        r = await U.api(`/copii/${c.id}/culori/${pict ? 'picteaza' : 'runda'}`, rez);
      } catch {
        /* fără internet: arătăm ce s-a jucat */
      }
    }
    const valuri = r?.valuri ?? rez.valuri;
    const stele = r?.stele ?? 0;
    if (r) Object.assign(st, r);
    if (dinTimp || r?.ramas === 0) {
      inchide();
      return U.gataPeAzi(c);
    }
    strat.classList.add('deschis');
    if (pict) {
      const eu = r?.eu ?? rez.eu;
      const ko = r?.kooli ?? rez.kooli;
      const complet = rez.secunde >= PICTEAZA_SEC - 2;
      strat.replaceChildren(h('div', { class: 'lume-panou' },
        h('div', { class: 'f-centru' }, imgEmotie(persK, eu > ko ? 'bravo' : 'salut', 110)),
        h('h2', { class: 'f-centru' }, !complet ? 'Pauză de pictat' : eu > ko ? '🏆 Ai colorat mai mult decât Kooli!' : eu === ko ? '🤝 Egalitate!' : '🎨 Kooli a colorat mai mult de data asta'),
        h('div', { class: 'cul-scor' },
          h('div', { class: 'eu' }, h('b', {}, `${eu}%`), h('small', {}, c.first_name)),
          h('div', { class: 'ko' }, h('b', {}, `${ko}%`), h('small', {}, 'Kooli'))),
        h('p', { class: 'f-centru oras-stele' }, '⭐'.repeat(stele) + '☆'.repeat(3 - stele)),
        r?.record_nou ? h('p', { class: 'f-centru cul-nou' }, '🏆 Record nou de pictat!') : null,
        h('p', { class: 'f-centru cul-mic' }, 'Steluțele: ⭐ la un sfert din teren, ⭐⭐ când îl întreci pe Kooli, ⭐⭐⭐ când îl întreci cu mult.'),
        h('div', { class: 'f-rand-btn' },
          h('button', { class: 'btn-mare', onclick: () => (inchide(), st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st, mod)) }, '🔁 Încă o dată'),
          h('button', { class: 'f-btn alb', onclick: () => (inchide(), meniu(c, st)) }, '← Meniu'))));
      if (eu > ko && complet) U.confetti?.();
      return;
    }
    strat.replaceChildren(h('div', { class: 'lume-panou' },
      h('div', { class: 'f-centru' }, imgEmotie(persK, stele ? 'bravo' : 'salut', 110)),
      h('h2', { class: 'f-centru' }, valuri >= VALURI ? `🌈 ${lume.curat}` : valuri ? `🌸 Ai curățat ${valuri} ${valuri === 1 ? 'val' : 'valuri'}!` : 'Pauză de joacă'),
      r?.prieten_nou ? h('p', { class: 'f-centru cul-nou' }, `👑 ${SEFI[lume.sef].nume} e acum prietenul tău!`) : null,
      r?.lume_noua ? h('p', { class: 'f-centru cul-nou' }, `🔓 S-a deschis o lume nouă: ${LUMI.find((l) => l.id === r.lume_noua).icon} ${LUMI.find((l) => l.id === r.lume_noua).nume}!`) : null,
      h('p', { class: 'f-centru oras-stele' }, '⭐'.repeat(stele) + '☆'.repeat(3 - stele)),
      h('p', { class: 'f-centru' }, `🧽 ${rez.curatate} ținte spălate${G ? ' de tine' : ''}${r?.record_nou ? ' · 🏆 Record nou!' : ''}`),
      h('p', { class: 'f-centru cul-mic' }, stele < 3 ? `Steluțele: ⭐ la 3 valuri, ⭐⭐ la 6, ⭐⭐⭐ la ${VALURI}.` : 'Ai toate steluțele! 🏆'),
      h('div', { class: 'f-rand-btn' },
        r?.lume_noua ? h('button', { class: 'btn-mare', onclick: () => (inchide(), alegeLumea(c, r.lume_noua), st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st)) }, `${LUMI.find((l) => l.id === r.lume_noua).icon} Hai în lumea nouă`) : null,
        h('button', { class: r?.lume_noua ? 'f-btn verde' : 'btn-mare', onclick: () => (inchide(), st.ramas === 0 ? U.gataPeAzi(c) : G ? runda(c, st, 'valuri', { gid: G.gid }) : runda(c, st)) }, G ? '🔁 Încă o rundă împreună' : '🔁 Încă o rundă'),
        h('button', { class: 'f-btn albastru', onclick: () => (inchide(), laborator(c, st)) }, '🧪 Laboratorul'),
        h('button', { class: 'f-btn alb', onclick: () => (inchide(), meniu(c, st)) }, '← Meniu'))));
    if (stele === 3 || r?.lume_noua || r?.prieten_nou) U.confetti?.();
  }

  // 📦 lada-întrebare: o întrebare peste joc; răspunsul bun dă super-apă
  async function lada(gataLada) {
    let q;
    try {
      q = await U.api(`/copii/${c.id}/culori/lada`, {});
    } catch {
      return gataLada(false);
    }
    if (gata) return;
    strat.classList.add('deschis');
    let nod;
    const variante = q.intrebare.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      let r = null;
      try {
        r = await U.api(`/copii/${c.id}/culori/lada/raspuns`, { set: q.set, ales: k });
      } catch { /* fără internet: fără super-apă */ }
      if (r) {
        variante[r.raspuns]?.classList.add('bine');
        if (!r.corect) variante[k].classList.add('rau');
        nod.append(h('p', { class: 'f-centru' }, r.corect ? '⚡ Corect! Primești super-apă!' : 'Nu e chiar asta. Răspunsul bun e în verde.'));
      }
      setTimeout(() => {
        strat.classList.remove('deschis');
        strat.replaceChildren();
        if (!gata) gataLada(!!r?.corect);
      }, r?.corect ? 1100 : 2200);
    } }, t));
    const x = q.intrebare;
    nod = h('div', { class: 'lume-panou cul-lada' },
      h('p', { class: 'f-centru' }, '📦 Lada-întrebare'),
      U.kooliCiteste(c, x, () => nod), U.etichetaLectie(x),
      x.visual ? h('div', { class: 'f-vizual' }, x.visual) : null,
      h('h2', { class: 'f-intrebare' }, x.prompt), U.butonSunet(x),
      h('div', { class: 'f-variante' }, variante));
    strat.replaceChildren(nod);
  }

  const pornesteJoc = () => {
  joc = new M.Arena(scena, {
    lume: lume.id,
    mod,
    grup: G ? { gazda: !!G.d.eu_gazda, eu: G.d.eu.id, trimite: (x) => G.leg?.trimite(x) } : null,
    costum: st.costum,
    arma: st.arma,
    abilitate: st.abilitate,
    avatarSVG: st.eu?.emoji ? null : U.avatarSVG({ gender: st.eu?.gender, level: st.eu?.level, tinuta: st.eu?.tinuta }),
    emoji: st.eu?.emoji,
    kooliSrc: U.pozaKooli(c),
    laMesaj: (t, stare) => spune(t, stare),
    laVal: (n) => {
      if (n < VALURI) spune(['Super! Parcul începe să înflorească! 🌷', 'Bravo! Încă un val curat! 🌸', 'Ești un stropitor grozav! 💦'][n % 3], 'bravo');
    },
    laCuratat: (tip, total, sef) => {
      curatEl.textContent = `🧽 ${total} spălate`;
      if (sef) spune(`Bravo! ${sef.nume} ${sef.gata} Acum e prietenul tău!`, 'bravo');
      else if (total === 1) spune(`Uite! ${TINTE[tip].nume} ${TINTE[tip].gata}`, 'fericit');
    },
    laLada: (gataLada) => lada(gataLada),
    laMurdar: (n) => picaturi(n, 5),
    laHud: (s) => {
      if (s.mod === 'picteaza') {
        valEl.textContent = `🎨 Tu ${s.eu}% · Kooli ${s.kooli}%`;
        curatEl.textContent = `⏱ ${s.timp} s`;
        return;
      }
      valEl.textContent = s.val ? `🌊 Valul ${s.val}/${s.valuri} · încă ${s.ramase}` : `🌊 Valul 1/${s.valuri}`;
      picaturi(s.curat, s.curat_max);
    },
    laGata: () => termina(false),
  });
  if (G) {
    for (const [id, p] of G.poz || []) aplicaAmic(id, p);
    // unde sunt (de câteva ori pe secundă) și, la gazdă, țintele
    G.tPoz = setInterval(() => {
      const p = { t: 'p', ...joc.pozitie() };
      const k = JSON.stringify(p);
      if (k === G.ultima) return;
      G.ultima = k;
      G.leg?.trimite(p);
    }, 150);
    if (G.d.eu_gazda) G.tTinte = setInterval(() => !joc.terminat && G.leg?.trimite(joc.stareTinte()), 125);
  }
  };
  if (!G) return pornesteJoc();

  // ---------------------------------------------------------------- 👫 sala de așteptare și legătura
  const numeDe = (id) => G.membri.get(id)?.first_name || 'Un prieten';
  const avatarDe = (x) => {
    if (!G.avatare.has(x.id)) G.avatare.set(x.id, U.avatarSVG({ gender: x.gender, level: x.level, tinuta: x.tinuta }));
    return G.avatare.get(x.id);
  };
  G.poz = new Map();
  function aplicaAmic(id, p) {
    const x = G.membri.get(id);
    if (!x || !joc) return;
    joc.setAmic(id, p, { nume: x.first_name, avatarSVG: avatarDe(x) });
  }
  const plecat = (text) => {
    if (joc && !joc.terminat && !gata) return joc.gataDeLaGazda(joc.valuriGata);
    if (gata) return;
    gata = true;
    inchide();
    U.pagina(U.card(h('p', { class: 'f-centru' }, text), h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => meniu(c, st) }, '💦 Bătălia Culorilor'),
      h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Drumul'))));
  };
  // sala: cine e aici, invitațiile (la gazdă) și butonul de start
  async function sala(inJoc = false) {
    const GC = await import('./grup-comun.js');
    const d = G.d;
    const startBtn = d.eu_gazda && !joc
      ? h('button', { class: 'btn-mare', onclick: () => {
        G.leg.trimite({ t: 'cl', lume: lume.id });
        strat.classList.remove('deschis');
        strat.replaceChildren();
        pornesteJoc();
      } }, `▶ Începem în ${lume.icon} ${lume.nume}!`)
      : null;
    const panou = GC.panouMembri({
      U, c, gid: G.gid, d, membri: G.membri,
      unde: `la ${lume.nume}`,
      despre: joc ? `Spălați împreună valurile lui ${d.gazda.first_name}. Fiecare își numără țintele spălate de el.` : `Așteptăm ca ${d.gazda.first_name} să pornească runda… 💦`,
      alunga: (id) => {
        G.leg.trimite({ t: 'alunga', id });
        G.membri.delete(id);
        joc?.setAmic(id, null);
      },
      inapoi: joc || !d.eu_gazda ? ['💦 Înapoi la joc', () => {
        if (!joc) return;
        strat.classList.remove('deschis');
        strat.replaceChildren();
        joc.setPauza(false);
      }] : ['← Ieși', () => termina(false)],
    });
    if (startBtn) panou.prepend(h('div', { class: 'f-rand-btn cul-start' }, startBtn));
    if (!joc && !d.eu_gazda) panou.querySelector('.btn-mare')?.remove();
    if (inJoc && joc) joc.setPauza(true);
    strat.classList.add('deschis');
    strat.replaceChildren(panou);
  }
  const GC = await import('./grup-comun.js');
  G.leg = GC.legatura(c, G.gid, {
    bun: (m, prima) => {
      G.d = m;
      if (m.ramas === 0) return plecat('Timpul de joacă de azi s-a terminat. ⏰');
      G.membri.clear();
      for (const x of m.membri) if (x.id !== m.eu.id) G.membri.set(x.id, x);
      for (const [id, x, y, z, yaw] of m.pozitii || []) G.poz.set(id, { x, y, z, yaw });
      if (!prima) return spune('✓ Suntem din nou împreună!', 'fericit');
      if (!m.eu_gazda) {
        // la musafir: jocul se face în lumea gazdei
        if (m.cl) {
          lume = LUMI.find((l) => l.id === m.cl.lume) || lume;
          pornesteJoc();
          spune(`Ai intrat în joc cu ${m.gazda.first_name}! Spălați împreună valurile. 💦`, 'fericit');
          return;
        }
      }
      sala();
    },
    mesaj: (m) => {
      if (m.t === 'intra') {
        G.membri.set(m.m.id, m.m);
        spune(`👋 A venit ${m.m.first_name}!`, 'fericit');
        if (!joc && strat.classList.contains('deschis')) sala();
      } else if (m.t === 'iese') {
        const x = G.membri.get(m.id);
        G.membri.delete(m.id);
        G.poz.delete(m.id);
        joc?.setAmic(m.id, null);
        if (x) spune(`${x.first_name} a plecat. 👋`, 'salut');
        if (!joc && strat.classList.contains('deschis')) sala();
      } else if (m.t === 'poz') {
        for (const [id, x, y, z, yaw] of m.l) {
          G.poz.set(id, { x, y, z, yaw });
          aplicaAmic(id, { x, y, z, yaw });
        }
      } else if (m.t === 'cl') {
        if (joc) return;
        lume = LUMI.find((l) => l.id === m.lume) || lume;
        strat.classList.remove('deschis');
        strat.replaceChildren();
        pornesteJoc();
        spune(`${G.d.gazda.first_name} a pornit runda în ${lume.icon} ${lume.nume}! Hai! 💦`, 'fericit');
      } else if (m.t === 'tn') joc?.aplicaTinte(m.v, m.l);
      else if (m.t === 'lov') joc?.lovitura(m.id, m.dmg, m.de);
      else if (m.t === 'cur') {
        joc?.curatata(m.id, m.de);
        if (m.de !== G.d.eu.id && G.membri.has(m.de) && Math.random() < 0.15) spune(`${numeDe(m.de)} a spălat o țintă! 💦`, 'fericit');
      } else if (m.t === 'ar') joc?.aruncaSpreMine(m.id, m.atins);
      else if (m.t === 'gata') joc?.gataDeLaGazda(m.valuri);
      else if (m.t === 'r') spune(`${numeDe(m.id)}: ${m.text}`, 'fericit');
      else if (m.t === 'abtibilduri') { /* le vede în album */ }
      else if (m.t === 'alungat') plecat(`${G.d.gazda.first_name} te-a trimis acasă din joc. Poți juca singur oricând! 💦`);
      else if (m.t === 'inchis') plecat(m.motiv === 'gazda' ? `${G.d.gazda.first_name} a plecat, așa că jocul împreună s-a închis. Mulțumim că ați jucat împreună! 👫` : 'Jocul împreună s-a închis.');
    },
    cade: (text) => plecat(text),
    reconectez: () => spune('📶 Reconectez…', 'ganditor'),
  });
  strat.classList.add('deschis');
  strat.replaceChildren(h('div', { class: 'lume-panou' }, h('p', { class: 'f-centru' }, 'Intrăm în joc cu prietenii… 📶')));
}
