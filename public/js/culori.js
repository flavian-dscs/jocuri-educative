// 💦 Bătălia Culorilor: meniul jocului, Laboratorul lui Labo (întrebări din clasa copilului → cristale),
// echipamentul (stropitori și abilități deblocate cu cristale) și runda din parc (culori-joc.js, în 3D).
// Fără sânge și fără moarte: țintele stropite se spală și pleacă fericite.
import { h } from './ui.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import { ARME, ARME_VIITOARE, ABILITATI, ABILITATI_VIITOARE, TINTE, VALURI } from './culori-date.mjs';

let U = null; // uneltele din familie.js

function incarcaCss() {
  if (document.querySelector('link[href="/css/culori.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/culori.css' }));
}

const TINTE_INFO = [
  ['noroi', '🟤', 'Petele de noroi', 'Se târăsc și te murdăresc dacă ajung lângă tine. Stropite, se spală și devin flori.'],
  ['balon', '🎈', 'Monștrii din baloane', 'Plutesc în jurul tău. Stropiți, se sparg în confetti și bomboane.'],
  ['robot', '🤖', 'Roboțeii', 'Aruncă de departe cu vopsea. Stropiți, scot scântei colorate și dansează.'],
  ['extra', '👽', 'Extratereștrii pufoși', 'Sar și se feresc. Stropiți, chicotesc și pleacă acasă cu farfuria.'],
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

export async function culoriEcran(c, unelte) {
  U = unelte;
  incarcaCss();
  let st;
  try {
    st = await U.api(`/copii/${c.id}/culori`);
  } catch (e) {
    return greseala(c, e);
  }
  meniu(c, st);
}

// ---------------------------------------------------------------- 🏠 meniul
function meniu(c, st, mesaj = null) {
  const arma = ARME.find((a) => a.id === st.arma) || ARME[0];
  const abil = ABILITATI.find((a) => a.id === st.abilitate) || null;
  const r = st.record;
  const kooli = vorbitor(U.personajKooli(c), 'Kooli', mesaj || (r.runde
    ? `Bine ai revenit, ${c.first_name}! Recordul tău: ${r.val_max} ${r.val_max === 1 ? 'val' : 'valuri'} din ${VALURI}. Mergem să curățăm parcul?`
    : `Salut, ${c.first_name}! Parcul a fost murdărit de pete de noroi, monștri din baloane, roboței și extratereștri pufoși. Hai să-l spălăm cu stropitoarea! 💦`));
  U.pagina(
    bara('💦 Bătălia Culorilor', () => U.acasa(c), cristale(st.cristale)),
    kooli,
    st.testare ? h('p', { class: 'cul-testare' }, '🧪 Pe perioada testării, Laboratorul dă de 3 ori mai multe cristale pe zi.') : null,
    h('button', { class: 'cul-joaca', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st)) },
      h('span', { class: 'ic' }, '🌳'), h('b', {}, 'Joacă în parc'), h('small', {}, `Cu ${arma.icon} ${arma.nume}${abil ? ` și ${abil.icon} ${abil.nume}` : ''}`)),
    h('div', { class: 'cul-doua' },
      h('button', { class: 'cul-card lab', onclick: () => laborator(c, st) },
        h('span', { class: 'ic' }, '🧪'), h('b', {}, 'Laboratorul lui Labo'),
        h('small', {}, st.cristale_azi >= st.pe_zi ? 'Ai strâns toate cristalele de azi ✅' : `Răspunde la întrebări, câștigă cristale · azi ${st.cristale_azi}/${st.pe_zi}`)),
      h('button', { class: 'cul-card ech', onclick: () => echipament(c, st) },
        h('span', { class: 'ic' }, '🎒'), h('b', {}, 'Echipamentul meu'),
        h('small', {}, `${st.arme.filter((x) => x.are).length} din ${ARME.length} stropitori · ${st.abilitati.filter((x) => x.are).length} din ${ABILITATI.length} abilități`))),
    U.card(
      h('h3', { class: 'cul-h' }, '🏆 Recordurile mele'),
      h('div', { class: 'cul-recorduri' },
        h('div', {}, h('b', {}, `${r.val_max}/${VALURI}`), h('small', {}, 'valuri într-o rundă')),
        h('div', {}, h('b', {}, '⭐'.repeat(r.stele_max) + '☆'.repeat(3 - r.stele_max)), h('small', {}, 'cele mai multe steluțe')),
        h('div', {}, h('b', {}, String(r.curatate)), h('small', {}, 'ținte spălate')),
        h('div', {}, h('b', {}, String(r.runde)), h('small', {}, 'runde jucate')))),
    U.card(
      h('h3', { class: 'cul-h' }, '👀 Cine murdărește parcul'),
      h('div', { class: 'cul-tinte' }, ...TINTE_INFO.map(([, ic, nume, desc]) => h('div', { class: 'cul-tinta' }, h('span', { class: 'ic' }, ic), h('div', {}, h('b', {}, nume), h('small', {}, desc))))),
      h('p', { class: 'cul-mic' }, 'Nimeni nu se rănește: tot ce se întâmplă în parc se spală cu apă. 💧')));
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
  const labo = vorbitor('labo', 'Labo', mesaj || 'Alege cu ce intri în parc. Ce nu ai încă se deblochează cu cristale 💎, pentru totdeauna.');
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
      buton = h('button', { class: 'f-btn albastru mic', 'data-cale': 'alege', onclick: (e) => actiune(e.currentTarget, fel === 'arma' ? { arma: x.id } : { abilitate: x.id }, () => `Ai ales ${x.icon} ${x.nume}. Hai în parc!`) }, 'Alege');
    } else {
      const poate = st.cristale >= x.pret;
      buton = h('button', { class: `f-btn ${poate ? 'verde' : 'alb'} mic`, 'data-cale': 'deblocheaza', disabled: !poate, onclick: (e) => actiune(e.currentTarget, { obiect: cheie }, () => `Ai deblocat ${x.icon} ${x.nume}! E a ta pentru totdeauna. 🎉`) }, `🔓 ${x.pret} 💎`);
    }
    return h('div', { class: `cul-obiect${ales ? ' ales' : ''}${are ? '' : ' inchis'}` },
      h('span', { class: 'ic' }, x.icon),
      h('div', { class: 'txt' }, h('b', {}, x.nume), h('small', {}, x.desc), !are && st.cristale < x.pret ? h('small', { class: 'cul-lipsa' }, `Îți mai trebuie ${x.pret - st.cristale} 💎`) : null),
      buton);
  };
  const viitoare = (lista) => h('div', { class: 'cul-viitoare' }, h('small', {}, 'Vin curând: '), ...lista.map((x) => h('span', {}, `${x.icon} ${x.nume}`)));
  const are = (lista, id) => !!lista.find((x) => x.id === id)?.are;
  U.pagina(
    bara('🎒 Echipamentul meu', inapoi, cristale(st.cristale)),
    labo,
    U.card(h('h3', { class: 'cul-h' }, '💦 Stropitori'),
      ...ARME.map((x) => obiect('arma', x, are(st.arme, x.id), st.arma === x.id)),
      viitoare(ARME_VIITOARE)),
    U.card(h('h3', { class: 'cul-h' }, '✨ Abilități'), h('p', { class: 'cul-mic' }, 'Intri în parc cu o singură abilitate. Saltul dublu e mereu pornit când îl alegi.'),
      ...ABILITATI.map((x) => obiect('abilitate', x, are(st.abilitati, x.id), st.abilitate === x.id)),
      st.abilitate ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb mic', 'data-cale': 'alege', onclick: (e) => actiune(e.currentTarget, { abilitate: null }, () => 'Intri în parc fără abilitate.') }, 'Fără abilitate')) : null,
      viitoare(ABILITATI_VIITOARE)),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => laborator(c, st) }, '🧪 Câștigă cristale'),
      h('button', { class: 'f-btn verde', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st)) }, '🌳 Joacă în parc')));
}

// ---------------------------------------------------------------- 🌳 runda din parc (3D)
async function runda(c, st) {
  let M;
  try {
    M = await import('./culori-joc.js');
  } catch {
    return greseala(c, new Error('Jocul nu s-a putut încărca. Verifică internetul și încearcă din nou.'), () => meniu(c, st));
  }
  document.querySelector('.lume-ecran')?.remove();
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
  const valEl = h('span', {}, `🌊 Valul 1/${VALURI}`);
  const curatEl = h('small', {}, '🧽 0 spălate');
  const picEl = h('span', { class: 'lume-btn cul-picaturi' });
  let joc = null;
  let gata = false;
  let trimis = false;
  const ceas = U.cronometruJoc(c, st.ramas, () => termina(true));
  const ecran = h('div', { class: 'lume-ecran culori' },
    h('div', { class: 'lume-sus' },
      h('button', { class: 'lume-btn', title: 'Ieși din parc', onclick: () => termina(false) }, '←'),
      h('div', { class: 'lume-titlu' }, valEl, curatEl),
      h('div', { class: 'lume-dreapta' }, picEl, ceas.pill)),
    scena, kooliEl, strat);
  Object.defineProperty(ecran, '__joc', { get: () => joc }); // pentru testele din browser
  document.body.append(ecran);
  document.body.classList.add('lume-deschisa');
  const inchide = () => {
    ceas.opreste();
    joc?.distruge();
    ecran.remove();
    document.body.classList.remove('lume-deschisa');
  };
  const picaturi = (n, max) => picEl.replaceChildren(...Array.from({ length: max }, (_, k) => h('span', { class: k < n ? 'plin' : 'gol' }, '💧')));
  picaturi(5, 5);

  async function termina(dinTimp) {
    if (gata) return;
    gata = true;
    const rez = joc?.rezultat() || { valuri: 0, curatate: 0, secunde: 0 };
    joc?.setPauza(true);
    let r = null;
    if (!trimis) {
      trimis = true;
      try {
        r = await U.api(`/copii/${c.id}/culori/runda`, rez);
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
    strat.replaceChildren(h('div', { class: 'lume-panou' },
      h('div', { class: 'f-centru' }, imgEmotie(persK, stele ? 'bravo' : 'salut', 110)),
      h('h2', { class: 'f-centru' }, valuri >= VALURI ? '🌈 Tot parcul e curat!' : valuri ? `🌸 Ai curățat ${valuri} ${valuri === 1 ? 'val' : 'valuri'}!` : 'Pauză de joacă'),
      h('p', { class: 'f-centru oras-stele' }, '⭐'.repeat(stele) + '☆'.repeat(3 - stele)),
      h('p', { class: 'f-centru' }, `🧽 ${rez.curatate} ținte spălate${r?.record_nou ? ' · 🏆 Record nou!' : ''}`),
      h('p', { class: 'f-centru cul-mic' }, stele < 3 ? `Steluțele: ⭐ la 3 valuri, ⭐⭐ la 6, ⭐⭐⭐ la ${VALURI}.` : 'Ai toate steluțele! 🏆'),
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare', onclick: () => (inchide(), st.ramas === 0 ? U.gataPeAzi(c) : runda(c, st)) }, '🔁 Încă o rundă'),
        h('button', { class: 'f-btn albastru', onclick: () => (inchide(), laborator(c, st)) }, '🧪 Laboratorul'),
        h('button', { class: 'f-btn alb', onclick: () => (inchide(), meniu(c, st)) }, '← Meniu'))));
    if (stele === 3) U.confetti?.();
  }

  joc = new M.Arena(scena, {
    arma: st.arma,
    abilitate: st.abilitate,
    avatarSVG: st.eu?.emoji ? null : U.avatarSVG({ gender: st.eu?.gender, level: st.eu?.level, tinuta: st.eu?.tinuta }),
    emoji: st.eu?.emoji,
    kooliSrc: U.pozaKooli(c),
    laMesaj: (t, stare) => spune(t, stare),
    laVal: (n) => {
      if (n < VALURI) spune(['Super! Parcul începe să înflorească! 🌷', 'Bravo! Încă un val curat! 🌸', 'Ești un stropitor grozav! 💦'][n % 3], 'bravo');
    },
    laCuratat: (tip, total) => {
      curatEl.textContent = `🧽 ${total} spălate`;
      if (total === 1) spune(`Uite! ${TINTE[tip].nume} ${TINTE[tip].gata}`, 'fericit');
    },
    laMurdar: (n) => picaturi(n, 5),
    laHud: (s) => {
      valEl.textContent = s.val ? `🌊 Valul ${s.val}/${s.valuri} · încă ${s.ramase}` : `🌊 Valul 1/${s.valuri}`;
      picaturi(s.curat, s.curat_max);
    },
    laGata: () => termina(false),
  });
}
