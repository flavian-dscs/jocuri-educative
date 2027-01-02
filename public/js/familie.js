// Aplicația pentru familii: contul părintelui, profilurile copiilor, zona părintelui (cu PIN),
// drumul lecțiilor (deblocate pe rând) și lecțiile propriu-zise.
import { h, cuOchi, alCui } from './ui.js';
import { intrebareDeUnde, uitaSursa, tineMinteGoogle, trimiteDupaGoogle } from './de-unde.js';
import { carligPremium } from './stat.js';
import { avatar, avatarSVG } from './avatar.js';
import { hartaEl, iconMaterie } from './harta.js';
import * as Kooli from './kooli.js';
import { asistent } from './asistent.js';
import { versiune } from './versiune.js';
import { tastaturaNumere, raspunsNumeric } from './tastatura-numere.js';
import { cardStiaiAzi, fapteLectie } from './stiai-familie.js';
import * as TimpOffline from './timp-offline.mjs';
import { pazaProfil } from './un-dispozitiv.mjs';
import { imgMascota, srcMascota } from './mascote.js';
import { documentRaport } from './raport-anual-tipar.js';
/** Kooli mic, în locul unui emoji (în titluri, mesaje și pe roata jocurilor). */
const kooliMic = (px = 28) => imgMascota(Kooli.personajKooli(), px, 'f-kooli-mic');
const cuKooli = (text) => h('span', { class: 'f-cu-kooli' }, kooliMic(24), text);
document.head.append(Object.assign(document.createElement('style'), { textContent: '.f-cu-kooli{display:inline-flex;align-items:center;gap:6px;vertical-align:middle}.f-kooli-mic{object-fit:contain;flex:none}' }));
import { imgEmotie, arataEmotie } from './emotii.js';
import * as NPot from './nivel-potrivit.js'; // 🎯 nivelul potrivit, singur (F1)
import { COMUTATOARE as SPRIJIN_COMUTATOARE, maiPutine } from './sprijin-reguli.mjs'; // 🧩 profilul de sprijin
import { anunta, intreaba, cere } from './dialog-familie.js'; // 💬 ferestrele aplicației (nu alert/confirm ale browserului)

// Modulele mari, deschise rar (poveștile, muzeul, atelierul de pictură), nu se descarcă la pornire, ca drumul copilului
// să apară mai repede pe internet lent. Se încarcă la prima deschidere sau, în liniște, după ce s-a arătat drumul
// (ca să meargă apoi și fără internet).
const MODULE_TARZII = { povesti: () => import('./povesti-familie.js'), muzeu: () => import('./muzeu.js'), atelier: () => import('./atelier-familie.js'), en: () => import('./en-acasa.js') };
const modul = (nume) =>
  MODULE_TARZII[nume]().catch((e) => {
    anunta('Nu am putut deschide. Verifică internetul și încearcă din nou.');
    throw e;
  });
let tarziiCerute = false;
function aduModuleleTarzii() {
  if (tarziiCerute) return;
  tarziiCerute = true;
  const aduna = () => Object.values(MODULE_TARZII).forEach((f) => f().catch(() => {}));
  setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(aduna, { timeout: 8000 }) : aduna()), 3000);
}
// starea „noapte bună” blocată se citește direct (aceeași cheie ca în povesti-familie.js), fără să încărcăm modulul
const noapteBlocataAici = () => {
  try {
    return !!JSON.parse(localStorage.getItem('je:noapte') || 'null')?.blocat;
  } catch {
    return false;
  }
};

const app = document.getElementById('app');
NPot.leaga(api);
versiune();
const CLASE = { 0: 'Clasa pregătitoare', 1: 'Clasa I', 2: 'Clasa a II-a', 3: 'Clasa a III-a', 4: 'Clasa a IV-a' };
// 🧸 copiii de 3–6 ani (Acasă 3–6 ani) au pagina lor, /mici: nimic din ce urmează nu se încarcă pentru ei
const esteMic = (c) => c?.nivel === 'gradinita';
const clasaText = (c) => (esteMic(c) ? `${c.varsta} ani · grădiniță` : CLASE[c.grade] || '');
const laMici = (c, ce = '') => location.assign(`/mici?copil=${c.id}${ce}`);
const SCRIPTURI = ['lectii', 'lectii-matematica', 'lectii-romana', 'lectii-stiinte', 'lectii-istorie-geografie', 'lectii-alte-materii', 'lectii-extracurricular', 'lectii-cp', 'lectii-stiai', 'plus-matematica', 'plus-romana', 'plus-limbi', 'plus-stiinte', 'plus-arte', 'plus-extra', 'banca', 'banca-romana', 'banca-engleza', 'banca-stiinte', 'banca-societate', 'banca-arte', 'banca-potrivire', 'banca-extracurricular', 'banca-cp', 'materii', 'banca-lectii', 'vizual', 'intrebari', 'raport', 'joc'];
let EU = null; // răspunsul de la /eu
const PRAG = 8; // răspunsuri corecte din 10 ca să deschidă lecția următoare (la fel ca pe server)
let materieAleasa = {}; // pe copil: ultima materie deschisă

// titlul ecranului (fără rândul mic de sub el): dacă se schimbă, e alt ecran și începe de sus
const titluEcran = () => app.querySelector('.f-bara .nume')?.firstChild?.textContent ?? null;
// 💬 asistentul Kooli e doar pentru adulți: la intrare și în zona părintelui, nu pe ecranele copilului
let ecranAdult = false;
const asistentul = () => {
  asistent({ public: 'familie' }).arata(ecranAdult);
  ecranAdult = false;
};
const pagina = (...k) => {
  const inainte = titluEcran();
  app.replaceChildren(h('main', { class: 'f-pagina' }, ...k));
  if (titluEcran() !== inainte) scrollTo(0, 0);
  asistentul();
};
// ecranele scurte (cine învață, PIN-ul): la mijlocul ecranului, aproape de degetele copiilor
const paginaCentrata = (...k) => (app.replaceChildren(h('main', { class: 'f-pagina centru' }, ...k)), asistentul());
const card = (...k) => h('section', { class: 'f-card' }, ...k);
// ↩️ După un joc cu un prieten, copilul revine pe ecranul de pe care a plecat (testarea E-06), nu la „Prietenii”:
// ecranul de acum se păstrează așa cum era și se pune la loc; dacă nu se mai poate, merge la `rezerva`.
function ecranulDeAcum(rezerva) {
  const ecran = app.firstElementChild;
  return () => {
    if (ecran && !ecran.isConnected && !ecran.querySelector('.se-incarca')) (app.replaceChildren(ecran), asistentul());
    else rezerva();
  };
}
const min = (sec) => Math.max(0, Math.ceil(sec / 60));
Kooli.configureaza({ api: (url, body, method) => api(url, body, method) });

// 502/503/504 fără mesaj de la noi: serverul repornește (o actualizare durează cam un minut)
const SE_ACTUALIZEAZA = 'Aplicația se actualizează chiar acum. Mai încearcă peste un minut.';
const inActualizare = (status, d) => [502, 503, 504].includes(status) && !d?.error;
async function api(url, body, method) {
  const fel = method || (body ? 'POST' : 'GET');
  let r;
  let d;
  // o citire (GET) se reîncearcă singură de câteva ori, cât timp serverul repornește; o trimitere nu, ca să nu se dubleze
  for (let incercare = 0; ; incercare++) {
    try {
      r = await fetch(`/api/familie${url}`, { method: fel, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    } catch {
      throw new Error('Nu e conexiune la internet. Verifică și încearcă din nou.');
    }
    d = await r.json().catch(() => ({}));
    if (!(fel === 'GET' && inActualizare(r.status, d) && incercare < 4)) break;
    await new Promise((ok) => setTimeout(ok, 1500 * (incercare + 1)));
  }
  if (!r.ok) {
    const e = new Error(d.error || (inActualizare(r.status, d) ? SE_ACTUALIZEAZA : 'A apărut o eroare.'));
    e.status = r.status;
    throw e;
  }
  if (d?.abtibilduri_noi?.length) arataAbtibilduriNoi(d.abtibilduri_noi); // abțibilduri câștigate acum într-un joc
  return d;
}
const eroare = (m) => h('div', { class: 'f-eroare' }, m);
// 🌐 limba aplicației: aleasă de părinte (pe ecranul de intrare sau în zona lui) și ținută în cont; copiii o au pe
// dispozitivele familiei. Selectorul și potrivirea cu contul: window.Limba (js/limba/start.js).

// =================================================================== aplicația pe telefon
// instalarea: Android/Chrome ne dă un eveniment; pe iPhone se adaugă din meniul Share
let promptInstalare = null;
// în aplicația din magazin (Capacitor) nu mai propunem instalarea
const instalata = () => !!window.APLICATIE || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  promptInstalare = e;
  document.querySelectorAll('.f-instaleaza').forEach((x) => x.replaceWith(bannerInstalare()));
});
window.addEventListener('appinstalled', () => {
  promptInstalare = null;
  document.querySelectorAll('.f-instaleaza').forEach((x) => x.remove());
});
function bannerInstalare() {
  if (instalata() || localStorage.getItem('je_fara_instalare')) return h('div', { class: 'f-instaleaza', hidden: true });
  const ascunde = h('button', { class: 'f-x', title: 'Nu acum', onclick: (e) => (localStorage.setItem('je_fara_instalare', '1'), e.target.closest('.f-instaleaza').remove()) }, '×');
  if (promptInstalare)
    return h('div', { class: 'f-instaleaza' }, h('img', { src: '/img/icon-192.png', alt: '' }), h('div', {}, h('b', {}, 'Pune aplicația pe telefon'), h('small', {}, 'Se deschide dintr-o atingere, ca orice aplicație.')),
      h('button', { class: 'f-btn', onclick: async () => {
        const e = promptInstalare;
        promptInstalare = null;
        await e.prompt();
        await e.userChoice.catch(() => {});
        document.querySelectorAll('.f-instaleaza').forEach((x) => x.remove());
      } }, '📲 Instalează aplicația'), ascunde);
  if (ios())
    return h('div', { class: 'f-instaleaza' }, h('img', { src: '/img/icon-192.png', alt: '' }), h('div', {}, h('b', {}, 'Pune aplicația pe iPhone'), h('small', {}, 'Apasă butonul Partajează ', h('span', { class: 'f-share' }, '⬆️'), ' din Safari, apoi „Adaugă pe ecranul principal”.')), ascunde);
  return h('div', { class: 'f-instaleaza', hidden: true });
}

// notificările: cerem voie, abonăm telefonul la server
const pushPosibil = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const b64 = (s) => Uint8Array.from(atob((s + '='.repeat((4 - (s.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
// fără service worker (navigare privată, browser care nu-l pornește) `ready` nu se rezolvă niciodată: renunțăm după 3 s
const swGata = () => Promise.race([navigator.serviceWorker.ready, new Promise((_, nu) => setTimeout(() => nu(new Error('Notificările nu se pot porni în acest browser. Deschideți aplicația din Chrome sau Safari (sau instalați-o pe ecranul principal).')), 3000))]);
async function abonamentTelefon() {
  if (!pushPosibil()) return null;
  const reg = await swGata().catch(() => null);
  return reg ? reg.pushManager.getSubscription() : null;
}
async function activeazaNotificari() {
  if (Notification.permission === 'denied') throw new Error('Notificările sunt blocate pentru acest site. Le puteți porni din setările telefonului (Notificări → browserul sau aplicația).');
  const voie = await Notification.requestPermission();
  if (voie !== 'granted') throw new Error('Nu ai dat voie pentru notificări.');
  const { cheie } = await api('/push/cheie');
  const reg = await swGata();
  const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(cheie) }));
  await api('/push/abonare', { abonament: sub.toJSON() });
}
async function opresteNotificari() {
  const sub = await abonamentTelefon();
  if (sub) {
    await api('/push/dezabonare', { endpoint: sub.endpoint }).catch(() => {});
    await sub.unsubscribe().catch(() => {});
  }
}

// fără internet: drumul ultima dată văzut rămâne pe telefon, iar lecțiile terminate se trimit când revine conexiunea
const COADA = 'je_coada_lectii';
const coada = () => JSON.parse(localStorage.getItem(COADA) || '[]');
const puneInCoada = (x) => localStorage.setItem(COADA, JSON.stringify([...coada(), x].slice(-20)));
async function trimiteCoada() {
  const lista = coada();
  if (!lista.length || !navigator.onLine) return 0;
  const ramase = [];
  let trimise = 0;
  for (const x of lista) {
    try {
      await api(x.url, x.body);
      trimise++;
    } catch (e) {
      if (!e.status) ramase.push(x); // tot fără internet; erorile serverului (ex. lecție deja salvată) nu le mai reîncercăm
    }
  }
  localStorage.setItem(COADA, JSON.stringify(ramase));
  return trimise;
}
window.addEventListener('online', () => trimiteCoada());
async function drumul(c) {
  try {
    const d = await api(`/copii/${c.id}/drum`);
    localStorage.setItem(`je_drum_${c.id}`, JSON.stringify(d));
    TimpOffline.salveaza(c.id, d);
    return d;
  } catch (e) {
    const vechi = !e.status && localStorage.getItem(`je_drum_${c.id}`);
    // fără internet: limita de azi o socotește telefonul (și contul gratuit rămâne la 15 minute pe zi)
    if (vechi) return { ...JSON.parse(vechi), offline: true, ramas: TimpOffline.ramasOffline(c.id) };
    throw e;
  }
}

async function porneste() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  // 🎒 venit de pe pagina after-school-ului („Deschide aplicația pentru familii”): ținem minte copilul până după intrarea în cont
  const centru = new URLSearchParams(location.search).get('centru');
  if (centru && /^[A-Za-z0-9_-]{20,40}$/.test(centru)) {
    try { sessionStorage.setItem(CHEIE_CENTRU, centru); } catch {}
    history.replaceState(null, '', '/familie');
  }
  trimiteCoada().catch(() => {});
  try {
    // cererea pornită devreme din pagină (o singură dată); dacă n-a mers, o facem din nou aici
    const devreme = window.EU_DEVREME ? await window.EU_DEVREME : null;
    window.EU_DEVREME = null;
    EU = devreme || (await api('/eu'));
  } catch (e) {
    return paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: porneste }, 'Încearcă din nou'))));
  }
  const resetare = new URLSearchParams(location.search).get('resetare');
  if (resetare) return parolaNoua(resetare);
  if (!EU.parinte) return intrare();
  window.Limba?.cont(EU.parinte.limba, 'familie');
  trimiteDupaGoogle((sursa) => api('/sursa', { sursa })); // 📣 contul abia făcut cu Google: codul UTM și răspunsul ales
  ascultaFamilia(); // ⚔️ invitațiile la duelul live părinte–copil, pe orice ecran
  const plata = new URLSearchParams(location.search).get('plata');
  if (plata) {
    history.replaceState(null, '', '/familie');
    if (plata === 'ok') return cerePinDacaTrebuie(() => asteaptaPremium(0));
    return cerePinDacaTrebuie(() => zonaParinte('Plata a fost anulată. Nu s-a plătit nimic.'));
  }
  if (!EU.copii.length || centruDeLegat()) return cerePinDacaTrebuie(() => zonaParinte());
  // din pagina celor mici (/mici), „👪 Părinte”: direct la zona părintelui (cu PIN, dacă e pus)
  if (new URLSearchParams(location.search).get('zona') === '1') {
    history.replaceState(null, '', '/familie');
    return cerePinDacaTrebuie(() => zonaParinte());
  }
  // 🌙 povestea de noapte bună blocată rămâne blocată și după o reîncărcare a paginii
  if (noapteBlocataAici()) {
    const P = await modul('povesti').catch(() => null);
    const noapte = P?.noapteBlocata();
    if (noapte) return P.noapteEcran(ctxNoapte(), noapte);
  }
  // întoarcerea din lecția animată: direct la copil
  const inapoi = EU.copii.find((c) => String(c.id) === new URLSearchParams(location.search).get('copil'));
  if (inapoi && esteMic(inapoi)) return laMici(inapoi);
  if (inapoi) {
    pazesteProfilul(inapoi, false); // întoarcerea din lecția animată: nu ia profilul de pe alt dispozitiv
    await incarcaCufar(inapoi); // ce jocuri are deschise (și dacă intră direct la „Hai la joacă”)
    const q = new URLSearchParams(location.search);
    const lectiaDupa = q.get('lectie');
    const joc = q.get('joc');
    const din = q.get('din');
    // varianta lecției animate de dinainte (De bază: întrebări simple; Aprofundată „complet” și Completă „integral”: simple și mai grele)
    const nivel = ['baza', 'complet', 'integral'].includes(q.get('nivel')) ? q.get('nivel') : null;
    history.replaceState(null, '', '/familie');
    // după lecția animată: „Cu cine joci?”, cu întrebările lecției
    const roata = q.get('roata') === '1';
    if (joc === 'lectie' && /^[\w-]{1,80}$/.test(din || '')) return api(`/copii/${inapoi.id}/lectie-joc`, { lectie: din, nivel: nivel || 'baza' }).catch(() => {}).then(() => (roata ? ((domeniuAles[inapoi.id] = 'lectie'), roataJocurilor(inapoi)) : joacaEcran(inapoi, 'lectie')));
    if (joc) return joacaEcran(inapoi, /^[a-z]{2,20}$/.test(joc) ? joc : 'auto');
    return acasa(inapoi, null, lectiaDupa, nivel);
  }
  return cineInvata();
}

// 📱 Un profil de copil pe un singur dispozitiv o dată (un-dispozitiv.mjs): dispozitivul care deschide profilul îl ia;
// cel vechi arată un mesaj liniștit și îl poate lua înapoi oricând. Zona părintelui nu e păzită.
const paza = pazaProfil(api);
const pazesteProfilul = (c, preia = true) => paza.porneste(c.id, { preia, laPreluat: (prenume) => profilPreluat(c, prenume) });
function profilPreluat(c, prenume) {
  jlInchide();
  opresteAscultarea();
  paginaCentrata(card(
    h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '📱'),
      h('h1', {}, `Profilul ${alCui(prenume || c.first_name, c.gender)} s-a deschis pe alt dispozitiv.`),
      h('p', { class: 'f-sub' }, 'Un profil merge pe un singur dispozitiv o dată. Dacă vrei să continui aici, apasă butonul de mai jos.')),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => acasa(c) }, '▶ Continuă aici'),
      h('button', { class: 'f-btn alb', onclick: cineInvata }, '← Alt profil'))));
}

const cerePinDacaTrebuie = (apoi) => (EU.zona ? apoi() : cerePin(apoi));
/** După plată, Stripe ne anunță în câteva secunde; până atunci așteptăm puțin. */
async function asteaptaPremium(incercare) {
  try {
    EU = await api('/eu');
  } catch {}
  if (EU?.parinte?.plan?.abonament || incercare >= 6) return zonaParinte(EU?.parinte?.plan?.abonament ? '🎉 Mulțumim! Premium e activ pentru copiii aleși.' : 'Mulțumim! Plata se confirmă în câteva minute; Premium pornește singur.');
  paginaCentrata(card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⏳'), h('h1', {}, 'Confirmăm plata…'), h('p', { class: 'f-sub' }, 'Durează doar câteva secunde.'))));
  setTimeout(() => asteaptaPremium(incercare + 1), 2000);
}

// =================================================================== intrarea în cont
function intrare(tab = 'nou') {
  ecranAdult = true;
  const err = new URLSearchParams(location.search).get('eroare');
  const mesaj = h('div', {}, err ? eroare(err) : null);
  const nou = tab === 'nou';
  const acord = h('input', { type: 'checkbox', name: 'acord', required: true });
  // Google nu permite autentificarea din aplicații încorporate (WebView), deci în aplicație o ascundem
  const google = EU?.google && !window.APLICATIE ? h('a', { class: 'f-btn google', href: '/api/familie/google' }, h('b', { style: { color: '#4285f4' } }, 'G'), 'Continuă cu Google') : null;
  // 📣 „De unde ați aflat de noi?” (opțional), doar la contul nou; pleacă odată cu contul, împreună cu codul UTM al linkului
  const deUnde = nou ? intrebareDeUnde('familie') : null;
  if (google && nou) {
    google.onclick = (ev) => {
      if (!acord.checked) {
        ev.preventDefault();
        mesaj.replaceChildren(eroare('Bifează mai întâi că ești de acord cu Termenii și Politica de confidențialitate.'));
      } else tineMinteGoogle(deUnde.valoare());
    };
  }
  const f = h('form', { class: 'f-form' },
    nou ? h('label', {}, 'Numele dumneavoastră', h('input', { name: 'name', autocomplete: 'name', placeholder: 'ex. Maria Popescu' })) : null,
    h('label', {}, 'Email', h('input', { name: 'email', type: 'email', autocomplete: 'email', required: true })),
    h('label', {}, 'Parola', cuOchi(h('input', { name: 'password', type: 'password', autocomplete: nou ? 'new-password' : 'current-password', required: true, minLength: nou ? 8 : undefined, placeholder: nou ? 'cel puțin 8 caractere' : '' }))),
    deUnde?.el,
    nou ? h('label', { class: 'f-acord' }, acord, h('span', {}, 'Sunt părintele sau tutorele copiilor pe care îi adaug și sunt de acord cu ', h('a', { href: '/termeni', target: '_blank' }, 'Termenii'), ' și cu ', h('a', { href: '/confidentialitate', target: '_blank' }, 'Politica de confidențialitate'), '.')) : null,
    h('button', { class: 'f-btn', type: 'submit' }, nou ? 'Creează contul' : 'Intră în cont'),
    nou ? null : h('button', { type: 'button', class: 'f-link', onclick: () => amUitat() }, 'Am uitat parola'),
  );
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    const v = Object.fromEntries(new FormData(f));
    if (nou) Object.assign(v, { acord: acord.checked, sursa: deUnde.valoare() });
    try {
      await api(nou ? '/inscriere' : '/login', v);
      if (nou) uitaSursa();
      history.replaceState(null, '', '/familie');
      porneste();
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  pagina(
    card(
      h('div', { class: 'f-erou' }, h('div', { class: 'logo' }, h('img', { class: 'f-sigla', src: '/img/logo/skoolplay.webp', alt: 'sKOOLplay' }), h('small', { class: 'f-by' }, 'by sKOOLvers')), h('h1', {}, 'Învățăm acasă, prin joacă'), h('p', { class: 'f-sub' }, 'Lecțiile din programă, de la clasa pregătitoare până în clasa a IV-a, pas cu pas. Copilul înaintează pe o hartă, iar dumneavoastră vedeți tot ce învață.')),
      window.Limba?.loc('f-limba'),
      h('div', { class: 'f-tab', style: { marginTop: '14px' } },
        h('button', { type: 'button', class: nou ? 'ales' : '', onclick: () => intrare('nou') }, 'Cont nou'),
        h('button', { type: 'button', class: nou ? '' : 'ales', onclick: () => intrare('cont') }, 'Am deja cont')),
      mesaj,
      f,
      google ? [h('div', { class: 'f-sau' }, 'sau'), google] : null,
    ),
    h('p', { class: 'f-mic f-centru' }, 'Contul este al părintelui. Copiii folosesc aplicația din profilul lor, fără email și fără parolă.'),
    h('div', { class: 'f-rand-btn' }, h('button', { type: 'button', class: 'f-btn alb', onclick: () => ajutor(() => intrare(tab), 'familie-cont-nou') }, '📘 Cum încep?')),
    legaturiLegale(),
  );
}

/** 📘 Ajutorul pentru părinți (articolele manualului, cu clipuri): din zona părintelui și de pe ecranul de intrare. */
function ajutor(inapoi, idArticol = null) {
  ecranAdult = true;
  import('./ajutor-familie.js').then((A) => A.ajutorFamilie({ pagina, card, inapoi }, idArticol)).catch((e) => anunta(e.message));
}

const legaturiLegale = () => h('p', { class: 'f-mic f-centru' }, h('a', { href: '/siguranta', target: '_blank' }, '🛡️ Cum îl protejăm pe copil'), ' · ', h('a', { href: '/termeni', target: '_blank' }, 'Termeni și condiții'), ' · ', h('a', { href: '/confidentialitate', target: '_blank' }, 'Confidențialitate'));

function amUitat() {
  const mesaj = h('div', {});
  const f = h('form', { class: 'f-form' },
    h('label', {}, 'Emailul contului', h('input', { name: 'email', type: 'email', autocomplete: 'email', required: true })),
    h('button', { class: 'f-btn', type: 'submit' }, 'Trimiteți-mi linkul'));
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    const email = new FormData(f).get('email');
    try {
      await api('/am-uitat', { email });
      f.replaceChildren(h('p', {}, '✉️ Dacă există un cont cu adresa ', h('b', {}, email), ', am trimis acolo un link pentru o parolă nouă. Linkul merge o oră.'), h('p', { class: 'f-mic' }, 'Nu vedeți emailul? Uitați-vă și în Spam sau Promoții.'));
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  paginaCentrata(card(h('h1', {}, 'Am uitat parola'), h('p', { class: 'f-sub' }, 'Vă trimitem pe email un link cu care vă alegeți o parolă nouă.'), mesaj, f, h('button', { type: 'button', class: 'f-link', onclick: () => intrare('cont') }, '← Înapoi')), legaturiLegale());
}

async function parolaNoua(token) {
  let info;
  try {
    info = await api(`/resetare/${encodeURIComponent(token)}`);
  } catch (e) {
    history.replaceState(null, '', '/familie');
    return paginaCentrata(card(h('h1', {}, 'Linkul nu mai merge'), eroare(e.message), h('button', { type: 'button', class: 'f-btn', onclick: amUitat }, 'Cer un link nou')));
  }
  const mesaj = h('div', {});
  const f = h('form', { class: 'f-form' },
    h('label', {}, 'Parola nouă', cuOchi(h('input', { name: 'password', type: 'password', autocomplete: 'new-password', required: true, minLength: 8, placeholder: 'cel puțin 8 caractere' }))),
    h('label', {}, 'Repetați parola', cuOchi(h('input', { name: 'confirm', type: 'password', autocomplete: 'new-password', required: true }))),
    h('button', { class: 'f-btn', type: 'submit' }, 'Salvez și intru'));
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    const v = Object.fromEntries(new FormData(f));
    if (v.password !== v.confirm) return mesaj.replaceChildren(eroare('Parolele nu coincid.'));
    try {
      await api('/resetare', { token, password: v.password });
      history.replaceState(null, '', '/familie');
      porneste();
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  paginaCentrata(card(h('h1', {}, 'Parolă nouă'), h('p', { class: 'f-sub' }, 'Pentru contul ', h('b', {}, info.email), '.'), mesaj, f));
}

// =================================================================== cine învață azi?
function cineInvata() {
  paza.opreste();
  opresteAscultarea();
  jlInchide();
  paginaCentrata(
    bannerInstalare(),
    card(
      h('h1', {}, 'Cine învață azi?'),
      h('div', { class: 'f-profiluri' },
        EU.copii.map((c) => h('button', { class: 'f-profil', onclick: () => (esteMic(c) ? laMici(c) : acasa(c)) }, c.fise_noi ? h('span', { class: 'f-insigna', title: 'Fișe de făcut' }, `📝 ${c.fise_noi}`) : c.comunitate_noi ? h('span', { class: 'f-insigna', title: 'De la prieteni' }, `🏆 ${c.comunitate_noi}`) : null, avatar(c, 70), c.first_name, h('small', {}, clasaText(c)))),
        h('button', { class: 'f-profil', onclick: () => cerePin(zonaParinte) }, EU.necitite || EU.cereri_prieteni ? h('span', { class: 'f-insigna rosu', title: 'Mesaje și cereri noi' }, `🔔 ${EU.necitite + (EU.cereri_prieteni || 0)}`) : null, h('span', { class: 'parinte' }, '👪'), 'Părinte', h('small', {}, EU.parinte.are_pin ? '🔒 cu PIN' : 'setări'))),
    ),
    EU.copii.length ? Kooli.colt(null, 'cine') : null,
  );
}

// =================================================================== PIN
function cerePin(apoi) {
  if (!EU.parinte.are_pin || EU.zona) return apoi();
  let pin = '';
  const casute = h('div', { class: 'f-pin' });
  const mesaj = h('div', {});
  const deseneaza = () => casute.replaceChildren(...[0, 1, 2, 3].map((i) => h('span', { class: i < pin.length ? 'plin' : '' }, i < pin.length ? '●' : '')));
  async function apasa(k) {
    if (k === '⌫') pin = pin.slice(0, -1);
    else if (pin.length < 4) pin += k;
    deseneaza();
    if (pin.length === 4) {
      try {
        await api('/pin/verifica', { pin });
        EU.zona = true;
        document.removeEventListener('keydown', laTasta);
        apoi();
      } catch (e) {
        pin = '';
        deseneaza();
        mesaj.replaceChildren(eroare(e.message));
      }
    }
  }
  deseneaza();
  // pe calculator sau pe o tabletă cu tastatură, PIN-ul se poate tasta (cifrele, Backspace; Escape = înapoi)
  const laTasta = (e) => {
    if (!casute.isConnected) return document.removeEventListener('keydown', laTasta);
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) (e.preventDefault(), apasa(e.key));
    else if (e.key === 'Backspace') (e.preventDefault(), apasa('⌫'));
    else if (e.key === 'Escape') (document.removeEventListener('keydown', laTasta), cineInvata());
  };
  document.addEventListener('keydown', laTasta);
  paginaCentrata(
    card(
      h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🔒'), h('h1', {}, 'Zona părintelui'), h('p', { class: 'f-sub' }, 'Scrieți PIN-ul de 4 cifre.')),
      casute,
      mesaj,
      h('div', { class: 'f-taste' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k) => (k ? h('button', { type: 'button', onclick: () => apasa(k) }, k) : h('span', {})))),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: cineInvata }, '← Înapoi')),
      h('p', { class: 'f-mic f-centru' }, 'Ați uitat PIN-ul? ', h('button', { class: 'f-link', onclick: iesi }, 'Ieșiți din cont'), ' și intrați din nou: după intrare puteți pune un PIN nou.'),
    ),
  );
}

async function iesi() {
  opresteAscultarea();
  opresteFamilia();
  await api('/logout', {}).catch(() => {});
  EU = null;
  porneste();
}

// =================================================================== zona părintelui
/** Zona părintelui: copilul citește singur întrebările sau i le citește Kooli? (copilul poate schimba și el, din Kooli) */
function butonCitit(c) {
  const eticheta = () => (Kooli.citesteSingur(c) ? '📖 Citește singur' : '🔊 Îi citește Kooli');
  const b = h('button', { class: 'btn-mic', title: 'Întrebările: le citește singur sau i le citește Kooli cu voce tare. Apăsați ca să schimbați.', onclick: async () => {
    const citeste = Kooli.citesteSingur(c) ? 0 : 1;
    b.disabled = true;
    try {
      c.kooli = (await api(`/copii/${c.id}/kooli`, { citeste })).kooli;
    } catch (e) {
      anunta(e.message);
    }
    b.disabled = false;
    b.textContent = eticheta();
  } }, eticheta());
  return b;
}

/** Setările de siguranță și accesibilitate ale unui copil (zona părintelui). */
/** 🧸 Un copil de 3–6 ani în zona părintelui: setările lui sunt în pagina celor mici (/mici), după poarta părintelui. */
function copilMicInZona(c) {
  return h('div', { class: 'f-copil' },
    avatar(c, 52),
    h('div', { class: 'info' }, h('b', {}, c.first_name), h('div', {}, `🧸 ${clasaText(c)}`), h('div', { class: 'f-mic' }, 'Interfața celor mici: totul e citit cu voce.')),
    h('div', { class: 'act' },
      h('button', { class: 'btn-mic', title: 'Prenumele, fată/băiat, vârsta, ziua de naștere', onclick: () => profilCopil(c) }, '✏️ Modifică'),
      h('button', { class: 'btn-mic', onclick: () => laMici(c) }, '🧸 Deschide'),
      h('button', { class: 'btn-mic', onclick: () => laMici(c, '&parinte=1') }, '⚙️ Setări')));
}

// ---------- ✏️ profilul copilului, 🎂 ziua de naștere (fără an) și 🌱 „a crescut?” (Flavian, 30.12.2026)
const LUNI_AN = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ziNastereText = (ll) => (ll ? `${Number(ll.slice(3))} ${LUNI_AN[Number(ll.slice(0, 2)) - 1]}` : '');
const luiEi = (c) => (c.gender === 'F' ? 'ei' : 'lui');
/** Ziua de naștere: ziua și luna (fără an), opțional. Întoarce [elementul, () => 'LL-ZZ' sau '']. */
function alegeZiNastere(c, disabled = false) {
  const [ll, zz] = c.zi_nastere ? c.zi_nastere.split('-').map(Number) : [0, 0];
  const zi = h('select', { name: 'zi_zi', 'aria-label': 'Ziua', disabled }, h('option', { value: '' }, 'ziua'), Array.from({ length: 31 }, (_, i) => h('option', { value: i + 1, selected: i + 1 === zz }, i + 1)));
  const luna = h('select', { name: 'zi_luna', 'aria-label': 'Luna', disabled }, h('option', { value: '' }, 'luna'), LUNI_AN.map((n, i) => h('option', { value: i + 1, selected: i + 1 === ll }, n)));
  const el = h('div', { class: 'f-zi-nastere' },
    h('b', {}, '🎂 Ziua de naștere ', h('small', {}, '(opțional)')),
    h('p', { class: 'f-mic' }, `Doar ziua și luna, fără an. O cerem ca să-i facem o bucurie de ziua ${luiEi(c)}: în ziua aceea, când deschide aplicația, ${c.first_name || 'copilul'} e întâmpinat${c.gender === 'F' ? 'ă' : ''} cu „La mulți ani!”. Nu e obligatorie și o puteți șterge oricând.`),
    h('div', { class: 'f-rand-btn' }, zi, luna,
      h('button', { class: 'btn-mic', type: 'button', disabled, onclick: () => ((zi.value = ''), (luna.value = '')) }, 'Fără zi de naștere')));
  const valoare = () => (zi.value && luna.value ? `${luna.value}-${zi.value}` : '');
  return [el, valoare, () => (!zi.value) !== (!luna.value)];
}
/** ✏️ Modifică: prenumele, fată/băiat, clasa (sau vârsta, la 3–6 ani), ziua de naștere; și scoaterea din cont. */
function profilCopil(c) {
  const m = h('div', {});
  const mic = esteMic(c);
  const blocat = !c.din_familie;
  const [ziEl, ziValoare, ziPeJumatate] = alegeZiNastere(c, blocat);
  const f = h('form', { class: 'f-form' },
    blocat ? h('div', { class: 'f-ok galben' }, `🏫 ${c.first_name} e legat${c.gender === 'F' ? 'ă' : ''} de clasa de la școală${c.clasa ? ` (${c.clasa})` : ''}: prenumele și clasa le schimbă învățătorul, în catalogul clasei. Dacă numele e greșit, spuneți-i învățătorului; după ce îl corectează, apare corect și aici.`) : null,
    h('label', {}, 'Prenumele copilului', h('input', { name: 'first_name', required: true, maxLength: 40, autocomplete: 'off', value: c.first_name, disabled: blocat })),
    h('div', { class: 'f-gen' }, h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'F', checked: c.gender === 'F', disabled: blocat }), '👧 Fată'), h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'M', checked: c.gender === 'M', disabled: blocat }), '👦 Băiat')),
    blocat ? null : mic
      ? h('label', {}, 'Vârsta', h('select', { name: 'varsta' }, [3, 4, 5, 6].map((v) => h('option', { value: v, selected: v === c.varsta }, `${v} ani`))))
      : h('label', {}, 'Clasa', h('select', { name: 'grade' }, [0, 1, 2, 3, 4].map((g) => h('option', { value: g, selected: g === c.grade }, CLASE[g])))),
    blocat ? null : ziEl,
    blocat ? null : h('button', { class: 'f-btn', type: 'submit' }, '💾 Salvează'));
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    const b = f.querySelector('button[type=submit]');
    if (b.disabled) return;
    if (ziPeJumatate()) return m.replaceChildren(eroare('La ziua de naștere alegeți și ziua, și luna (sau „Fără zi de naștere”).'));
    b.disabled = true;
    const v = Object.fromEntries(new FormData(f));
    const date = { first_name: v.first_name, gender: v.gender, zi_nastere: ziValoare() };
    if (mic) date.varsta = v.varsta; else date.grade = v.grade;
    try {
      const r = await api(`/copii/${c.id}`, date, 'PUT');
      zonaParinte(`Salvat ✓ ${r.copil.first_name}: ${clasaText(r.copil)}${r.copil.zi_nastere ? ` · 🎂 ${ziNastereText(r.copil.zi_nastere)}` : ''}.`);
    } catch (ex) { m.replaceChildren(eroare(ex.message)); b.disabled = false; }
  };
  const scoate = h('button', { class: 'btn-mic', type: 'button', onclick: async (e) => {
    const btn = e.currentTarget;
    const scris = await cere(c.din_familie
      ? `Tot ce a făcut ${c.first_name} în aplicație se șterge și nu se mai poate recupera.\n\nScrieți prenumele „${c.first_name}” ca să confirmați:`
      : `Rămâne în clasa de la școală, cu tot progresul; doar nu îl mai vedeți aici.\n\nScrieți prenumele „${c.first_name}” ca să confirmați:`,
    { titlu: c.din_familie ? 'Scoateți copilul din cont?' : 'Scoateți copilul din acest cont?', da: 'Scoate copilul', pericol: true, placeholder: c.first_name });
    if (scris == null) return;
    btn.disabled = true;
    try { await api(`/copii/${c.id}`, { confirmare: scris }, 'DELETE'); zonaParinte(`${c.first_name} nu mai este în cont.`); } catch (ex) { m.replaceChildren(eroare(ex.message)); btn.disabled = false; }
  } }, '🗑️ Scoate copilul din cont');
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => zonaParinte() }, '←'), h('div', { class: 'nume' }, `✏️ ${c.first_name}`, h('small', {}, 'Prenumele, fată/băiat, ' + (mic ? 'vârsta' : 'clasa') + ', ziua de naștere'))),
    card(h('div', { class: 'f-copil' }, avatar(c, 52), h('div', { class: 'info' }, h('b', {}, c.first_name), h('div', {}, mic ? `🧸 ${clasaText(c)}` : CLASE[c.grade]), c.zi_nastere ? h('div', {}, `🎂 ${ziNastereText(c.zi_nastere)}`) : null)), m, f),
    cardCp(c, true), // 🎒 6 ani: trece acum / mai rămâne la cei mici (amânarea); după trecere, cât e la CP: înapoi la cei mici
    card(h('h2', {}, '🗑️ Scoaterea din cont'), h('p', { class: 'f-mic' }, c.din_familie ? 'Copilul și tot ce a făcut în aplicație se șterg.' : 'Copilul rămâne în clasa de la școală; doar nu îl mai vedeți în acest cont.'), scoate));
}
/** 🌱 O dată pe an, de la 1 septembrie (până răspunde părintele): „A trecut … în clasa următoare?” / la 3–6 ani
 *  „A trecut … la grupa următoare? Are acum … ani?”. Nimic nu se schimbă fără „Da”; „Nu acum” = nu mai întrebăm anul acesta. */
function cardCrestere(c) {
  const q = c.crestere;
  if (!q || !c.din_familie) return null;
  const m = h('div', {});
  const intrebare = q.fel === 'clasa' ? `A trecut ${c.first_name} în ${CLASE[q.nou].replace(/^C/, 'c')}?` : `A trecut ${c.first_name} la grupa următoare? Are acum ${q.nou} ani?`;
  const explic = q.fel === 'clasa'
    ? `A început un an școlar nou. Cu „Da”, lecțiile și jocurile ${alCui(c.first_name, c.gender)} trec la ${CLASE[q.nou].replace(/^C/, 'c')}; tot ce a făcut până acum rămâne păstrat.`
    : `A început un an nou de grădiniță. Cu „Da”, jocurile se potrivesc vârstei de ${q.nou} ani.${q.nou === 6 ? ` La 6 ani, pe 15 septembrie, ${c.first_name} trece ${c.gender === 'F' ? 'singură' : 'singur'} la clasa pregătitoare, cu tot ce are.` : ''}`;
  const raspunde = async (e, raspuns) => {
    e.currentTarget.disabled = true;
    try {
      const r = await api(`/copii/${c.id}/crestere`, { raspuns });
      zonaParinte(raspuns === 'da' ? `🎉 Gata: ${r.copil.first_name}, ${clasaText(r.copil)}.` : `Bine, nu mai întrebăm anul acesta. ${q.fel === 'clasa' ? 'Clasa' : 'Vârsta'} se poate schimba oricând din „✏️ Modifică”.`);
    } catch (ex) { m.replaceChildren(eroare(ex.message)); }
  };
  return h('section', { class: 'f-card f-crestere' },
    h('h2', {}, `${q.fel === 'clasa' ? '🎒' : '🧸'} ${intrebare}`),
    h('p', { class: 'f-mic' }, explic, ' Nu schimbăm nimic fără dumneavoastră; cu „Nu acum” nu mai întrebăm anul acesta.'),
    m,
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'f-btn', onclick: (e) => raspunde(e, 'da') }, q.fel === 'clasa' ? `✅ Da, e în ${CLASE[q.nou].replace(/^C/, 'c')}` : `✅ Da, are ${q.nou} ani`),
      h('button', { class: 'f-btn alb', onclick: (e) => raspunde(e, 'nu') }, 'Nu acum')));
}
/** 🎒 De la cei mici la clasa pregătitoare (Flavian, 01.01.2027): pe 15 septembrie, copilul de 6 ani trece singur la
 *  școlari, cu tot ce are; părintele îl poate trece acum sau îl poate lăsa încă un an la cei mici (trecere-cp.mjs,
 *  încărcat doar când e ceva de arătat). `mereu`: și fără propunere (pe pagina ✏️ a copilului). */
function cardCp(c, mereu = false) {
  if (!c.cp || !c.din_familie) return null;
  const loc = h('div', {});
  import('./trecere-cp.mjs')
    .then((T) => loc.replaceChildren(T.cardTrecere(c, { api, stil: 'f', mereu, gata: (_copil, mesaj) => zonaParinte(mesaj || undefined), deLaMici }) || ''))
    .catch(() => loc.remove());
  return loc;
}
/** 🧸 Ce a adus copilul de la cei mici (albumul, „Gata pentru CP”, poveștile), după trecerea la școlari. */
const deLaMici = (c) => import('./trecere-cp.mjs').then((T) => T.deLaMiciEcran(c, { api, pagina, inapoi: () => zonaParinte() })).catch((e) => anunta(e.message));
/** 🎂 De ziua copilului (dacă părintele a pus-o): o dată pe zi, baloane, confetti și „La mulți ani!” (vocea înregistrată). */
function laMultiAni(c) {
  const cheie = `ziua-${c.id}-${new Date().toDateString()}`;
  try { if (localStorage.getItem(cheie)) return Promise.resolve(); localStorage.setItem(cheie, '1'); } catch { /* fără memorie: o arătăm */ }
  return new Promise((gata) => {
    const strat = h('div', { class: 'f-descoperire f-ziua', role: 'dialog', 'aria-label': 'La mulți ani!' });
    const inchide = () => (strat.remove(), gata());
    for (let k = 0; k < 14; k++) strat.append(h('span', { class: 'f-balon', 'aria-hidden': 'true', style: { left: `${4 + Math.random() * 88}%`, animationDelay: `${Math.random() * 1.6}s`, filter: `hue-rotate(${Math.round(Math.random() * 360)}deg)` } }, '🎈'));
    strat.append(h('div', { class: 'f-descoperire-in' },
      h('div', { class: 'ic' }, '🎂'),
      h('h2', {}, `La mulți ani, ${c.first_name}!`),
      h('p', {}, 'Azi e ziua ta! Îți dorim o zi plină de bucurie, joacă și zâmbete. 🎈🎁'),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: inchide }, '🎉 Mulțumesc!'))));
    document.body.append(strat);
    confettiSimplu();
    Kooli.spuneText('La mulți ani!').catch(() => {});
  });
}

async function setariCopil(c, salvat = '') {
  let d;
  try {
    d = await api(`/copii/${c.id}/setari`);
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  const mesaj = h('div', {}, salvat ? h('div', { class: 'f-ok' }, salvat) : null); // ora de culcare, timpul în plus: „Salvat ✓” și după redesenare
  const salveaza = async (camp, v) => {
    try {
      const r = await api(`/copii/${c.id}/setari`, { [camp]: v }, 'PUT');
      d.setari = r.setari;
      d.alese = r.alese;
      c.setari = r.setari;
      if (r.bonus) Object.assign(d.bonus, r.bonus);
      if (camp === 'bonus' || camp === 'culcare' || camp === 'jl' || camp === 'jl_regula') return setariCopil(c, 'Salvat ✓');
      mesaj.replaceChildren(h('div', { class: 'f-ok' }, 'Salvat ✓'));
      aplicaAccesibilitate(c);
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
      setTimeout(() => setariCopil(c), 1500);
    }
  };
  const comutator = (camp, titlu, desc) => h('label', { class: 'f-comutator' },
    h('input', { type: 'checkbox', checked: !!d.alese[camp], onchange: (ev) => salveaza(camp, ev.target.checked ? 1 : 0) }),
    h('span', {}, h('b', {}, titlu), h('small', {}, desc)));
  const radio = (camp, valoare, curent, titlu, desc, dezactivat) => h('label', {},
    h('input', { type: 'radio', name: camp, value: String(valoare), checked: curent === valoare, disabled: !!dezactivat, onchange: () => salveaza(camp, valoare) }),
    h('span', {}, titlu, desc ? h('small', {}, desc) : null));
  const ft = d.alese.fara_timp;
  const lim = d.alese.limita_min;
  const minGratuit = Math.round(EU.limita / 60);
  const JLm = d.joaca_libera ? await jlModul().catch(() => null) : null; // 🎈 cardul joacei libere
  const optLimita = d.limite.map((m) => {
    const blocat = !d.premium && (m === 0 || m > minGratuit);
    return radio('limita_min', m, lim, m === 0 ? 'Fără limită' : `${m} minute pe zi`, blocat ? 'cu Premium' : null, blocat);
  });
  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, `⚙️ Setări pentru ${c.first_name}`, h('small', {}, CLASE[c.grade])), h('div', { class: 'dreapta' }, h('button', { class: 'f-btn', onclick: () => zonaParinte() }, '← Înapoi'))),
    mesaj,
    card(h('h2', {}, '⏱️ Timpul pe zi'),
      h('p', { class: 'f-mic' }, `Recomandat pentru vârsta ${alCui(c.first_name, c.gender)}: ${d.setari.recomandare}. Cu 2 minute înainte de final, copilul e anunțat, iar ce a început termină liniștit.`),
      h('div', { class: 'f-alege' }, radio('limita_min', null, lim, d.premium ? 'Implicit: fără limită' : `Implicit: ${minGratuit} minute pe zi`, null), ...optLimita)),
    cardTimpBonus(c, d, salveaza, radio),
    JLm ? JLm.cardParinte(c, d, salveaza, radio, { h, card }) : null,
    card(h('h2', {}, '🌙 Ora de culcare'),
      h('p', { class: 'f-mic' }, `De la ora aleasă și până dimineață, aplicația ${alCui(c.first_name, c.gender)} se închide singură: în loc de lecții și jocuri apare „Noapte bună”, cu Kooli care doarme. Somnul bun ajută la învățat.`),
      h('div', { class: 'f-alege' },
        radio('culcare', null, d.alese.culcare, 'Oprită'),
        ...(d.culcare_opt || []).map((t) => radio('culcare', t, d.alese.culcare, `de la ${oraScrisa(t)}`))),
      d.alese.culcare ? h('div', {}, h('h3', {}, 'Se redeschide dimineața la'),
        h('div', { class: 'f-alege' }, ...(d.trezire_opt || []).map((t) => radio('trezire', t, d.alese.trezire, oraScrisa(t))))) : null),
    card(h('h2', {}, '🐢 Fără cronometru'),
      h('p', { class: 'f-mic' }, 'Fără bara de timp la întrebări și fără puncte pentru viteză. Ajută copiii care gândesc mai încet, pe cei cu dislexie, ADHD sau emoții la teste. Implicit e pornit la pregătitoare și clasa I.'),
      d.setari.sprijin?.scoala?.fara_graba ? h('p', { class: 'f-ok' }, 'Setat de învățător: 🐢 Fără grabă. Acasă e tot fără cronometru, oricare ar fi alegerea de mai jos.') : null,
      h('div', { class: 'f-alege' },
        radio('fara_timp', null, ft, `După vârstă (acum: ${d.setari.fara_timp ? 'fără cronometru' : 'cu cronometru'})`),
        radio('fara_timp', 1, ft, 'Mereu fără cronometru'),
        radio('fara_timp', 0, ft, 'Cu cronometru'))),
    NPot.cardParinte(c, card),
    card(h('h2', {}, '🗝️ Jocurile se deschid treptat'),
      h('p', { class: 'f-mic' }, `Ca să nu fie copleșit(ă), ${c.first_name} începe cu câteva jocuri. Altele le descoperă după lecții, iar pe unele le alege singur(ă) cu cheile câștigate învățând. Lecțiile, poveștile și întrebările de la „Hai la joacă” sunt mereu deschise.`),
      comutator('toate_jocurile', 'Deschide toate jocurile acum', 'fără deblocare treptată'),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => jocuriParinte(c) }, '🎲 Ce jocuri are acasă'))),
    cardSprijinAcasa(c, d, salveaza, comutator),
    card(h('h2', {}, '👓 Citit și auzit mai ușor'),
      // 🧩 pornit de învățător în profilul de sprijin: bifat și fără schimbare de aici
      d.setari.sprijin?.scoala?.scris_usor
        ? h('label', { class: 'f-comutator' }, h('input', { type: 'checkbox', checked: true, disabled: true }), h('span', {}, h('b', {}, 'Scris pentru dislexie'), h('small', {}, 'pornit de învățător (🧩 profilul de sprijin)')))
        : comutator('dislexie', 'Scris pentru dislexie', 'litere mai rotunde, rânduri și spații mai mari'),
      comutator('contrast', 'Contrast mare', 'culori mai puternice, contur la butoane'),
      comutator('voce_lenta', 'Voce mai lentă', 'vocile din lecții și jocuri vorbesc mai rar')),
    card(h('h2', {}, '🌐 Jocul în direct cu prietenii'),
      h('p', { class: 'f-mic' }, `Când e pornit, ${c.first_name} poate juca în același timp cu prietenii aprobați de dumneavoastră: Lumea Cuburilor, Orașul sKOOLplay și Bătălia Culorilor împreună, duelul live și șahul live. Fără chat, doar reacții dintr-o listă.`),
      h('p', { class: 'f-mic' }, 'Dacă îl opriți, copilul nu mai primește și nu mai trimite invitații în direct. Jocurile pe rând cu prietenii și duelurile cu familia rămân.'),
      comutator('online', 'Jocul în direct cu prietenii', 'camerele de joc împreună, duelul live, șahul live')),
    card(h('h2', {}, '🎤 Repetarea la microfon'),
      h('p', { class: 'f-mic' }, `La lecțiile de limbi străine (engleză, franceză, germană, spaniolă, italiană), după răspuns, ${c.first_name} poate apăsa „🎤 Spune și tu” și repetă cuvântul. Aplicația îi spune dacă l-a pronunțat bine (cel mult 3 încercări, fără să piardă puncte).`),
      h('p', { class: 'f-mic' }, '🔒 Vocea copilului nu se înregistrează, nu se salvează și nu se trimite la noi sau altundeva: este recunoscută doar pe telefon, tabletă sau calculator. Microfonul pornește doar când copilul apasă butonul și se oprește singur după câteva secunde.'),
      comutator('microfon', 'Repetarea la microfon', 'butonul „🎤 Spune și tu” la cuvintele din limbile străine'),
      stareMicrofonAici()),
    cardCitescVoce(c),
  );
}

/**
 * 🧩 Profilul de sprijin acasă: aceleași comutatoare ca la școală, fără diagnostic.
 *  - copilul legat de clasă: le pune învățătorul; aici doar se văd („Setat de învățător: …”);
 *  - copilul doar de acasă: le alege părintele (🐢 Fără grabă și 🔤 scrisul sunt „Fără cronometru” și „Scris pentru
 *    dislexie” din cardurile de alături).
 */
function cardSprijinAcasa(c, d, salveaza, comutator) {
  const sp = d.setari.sprijin || {};
  const cc = (cheie) => SPRIJIN_COMUTATOARE.find((x) => x.cheie === cheie);
  const intro = h('p', { class: 'f-mic' }, `Adaptări pentru ${c.first_name}, fără diagnostic: se aplică la întrebările din lecții, „Hai la joacă”, marea provocare, testul de unitate și jocurile de acasă.`);
  if (sp.legat) {
    const pornite = SPRIJIN_COMUTATOARE.filter((x) => sp.scoala?.[x.cheie]);
    return card(h('h2', {}, '🧩 Profilul de sprijin'), intro,
      h('p', { class: 'f-ok' }, pornite.length ? `Setat de învățător: ${sp.de_la_scoala.join(', ')}.` : 'Setat de învățător: nicio adaptare pornită acum.'),
      pornite.length ? h('ul', { class: 'f-mic' }, pornite.map((x) => h('li', {}, h('b', {}, `${x.ic} ${x.titlu}: `), x.desc))) : null,
      h('p', { class: 'f-mic' }, `${c.first_name} e legat(ă) de clasa de la școală, așa că profilul de sprijin îl stabilește învățătorul și e același acasă și la școală. Dacă ceva nu se potrivește, vorbiți cu învățătorul.`));
  }
  const t = cc('timp_prelungit');
  const timp = h('select', { 'aria-label': t.titlu, onchange: (ev) => salveaza('timp_prelungit', Number(ev.target.value)) },
    h('option', { value: '0', selected: !d.alese.timp_prelungit }, 'oprit'), t.valori.map(([v, txt]) => h('option', { value: String(v), selected: d.alese.timp_prelungit === v }, txt)));
  const sw = (cheie) => comutator(cheie, `${cc(cheie).ic} ${cc(cheie).titlu}`, cc(cheie).desc);
  return card(h('h2', {}, '🧩 Profilul de sprijin'), intro,
    h('label', { class: 'f-comutator' }, h('span', {}, h('b', {}, `${t.ic} ${t.titlu}`), h('small', {}, `${t.desc} (la „Hai la joacă” și la jocurile cu cronometru)`)), timp),
    sw('variante_putine'), sw('citite_kooli'), sw('tema_usoara'),
    h('p', { class: 'f-mic' }, '🐢 „Fără grabă” este „Fără cronometru” de mai sus, iar 🔤 „Scris ușor de citit” este „Scris pentru dislexie” de mai jos. Dacă legați contul de clasa de la școală, profilul îl stabilește învățătorul.'));
}

/**
 * 🎲 Zona părintelui: ce jocuri are copilul acasă, unde le găsește, cu cine le poate juca și ce e încă închis în cufăr
 * (Flavian, 28.12: „nu-mi dau seama care sunt jocurile pentru acasă”).
 */
const MODURI_PARINTE = { singur: 'singur', kooli: 'cu Kooli', familie: 'cu familia (pe același telefon)', online: 'cu un prieten (online)' };
async function jocuriParinte(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let lista;
  let cf;
  try {
    [lista, cf] = await Promise.all([catalogJocuri(null, { toate: true }), api(`/copii/${c.id}/cufar`)]);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => zonaParinte() }, '← Înapoi'))));
  }
  // întâi cele deschise, apoi cele care se deschid mai târziu
  lista = [...lista].sort((x, y) => !!lacatJoc(cf, x.id) - !!lacatJoc(cf, y.id));
  const stareJoc = (id) => {
    const j = lacatJoc(cf, id);
    if (!j) return h('span', { class: 'f-jc-stare deschis' }, '✅ Deschis');
    return h('span', { class: 'f-jc-stare' }, j.cum === 'descoperire' ? `🔒 Se deschide singur după ${j.prag} lecții (acum: ${cf.lectii})` : '🔑 Îl alege copilul din cufăr, cu chei');
  };
  const rand = (icon, titlu, sub, id) => h('div', { class: 'f-jc-rand' }, h('span', { class: 'ic' }, icon), h('div', {}, h('b', {}, titlu), sub ? h('small', {}, sub) : null), stareJoc(id));
  const deschise = lista.filter((g) => !lacatJoc(cf, g.id)).length;
  const aleAplicatiei = cf.jocuri.filter((j) => j.fel === 'app');
  const inchise = cf.jocuri.some((j) => !j.deschis) && !cf.toate;
  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, `🎲 Jocurile ${alCui(c.first_name, c.gender)} acasă`, h('small', {}, `${deschise} din ${lista.length} jocuri ale clasei sunt deschise`)), h('div', { class: 'dreapta' }, h('button', { class: 'f-btn', onclick: () => zonaParinte() }, '← Înapoi'))),
    card(h('h2', {}, '📍 Unde le găsește copilul'),
      h('p', {}, `Pe ecranul ${alCui(c.first_name, c.gender)}, butonul „🎲 Jocurile clasei”. Îl găsește și în „🎮 Hai la joacă”. Sunt aceleași ${lista.length} jocuri ca la școală (jocurile copilăriei și jocurile noi), cu întrebările clasei lui.`),
      h('p', { class: 'f-mic' }, 'Copilul alege jocul, apoi cu cine joacă: singur, cu Kooli (Kooli este adversarul), cu familia (pe rând, pe același telefon, cu dumneavoastră, bunicii sau un frate) sau cu un prieten (online, fiecare pe telefonul lui, doar cu prietenii aprobați de dumneavoastră). Unele jocuri au nevoie de un adversar, deci nu au modul „singur”.'),
      h('p', { class: 'f-mic' }, 'Timpul petrecut în jocuri intră în limita pe zi aleasă de dumneavoastră.')),
    card(h('h2', {}, `🎲 Jocurile clasei (${lista.length})`), h('div', { class: 'f-jc-lista' }, lista.map((g) => rand(g.icon, g.titlu, g.moduri.map((m) => MODURI_PARINTE[m] || m).join(' · '), g.id)))),
    aleAplicatiei.length ? card(h('h2', {}, `🧩 Jocurile aplicației (${aleAplicatiei.length})`), h('p', { class: 'f-mic' }, 'Au butonul lor pe ecranul copilului. Lecțiile, poveștile, Scriem, atelierul de pictură, albumul și întrebările de la „Hai la joacă” sunt mereu deschise.'),
      h('div', { class: 'f-jc-lista' }, aleAplicatiei.map((j) => rand(j.icon, j.titlu, null, j.id)))) : null,
    inchise ? card(h('h2', {}, '🗝️ De ce sunt unele închise?'),
      h('p', { class: 'f-mic' }, `Ca să nu fie copleșit(ă), ${c.first_name} începe cu câteva jocuri. Altele se deschid singure după lecții, iar pe unele le alege cu cheile câștigate învățând (o cheie pentru fiecare lecție; la fiecare ${cf.chei.cost} chei, un joc nou). Dacă doriți, le puteți deschide pe toate din Setări.`),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => setariCopil(c) }, '⚙️ Setări'))) : null,
  );
}

/** 📖 Citesc cu voce tare, în setările copilului: explicația, acordul, săptămâna (citire-voce.js). */
function cardCitescVoce(c) {
  const loc = h('div', {});
  import('./citire-voce.js').then((CV) => {
    const el = CV.cardParinte(c, { api, card, intreaba: (t) => intreaba(t, { da: 'Șterg', pericol: true }) });
    if (el) loc.replaceWith(el);
  }).catch(() => loc.replaceChildren(card(h('h2', {}, '📖 Citesc cu voce tare'), eroare('Nu s-a putut încărca. Verificați internetul.'))));
  return loc;
}
/** Pe ce limbi poate asculta ACEST dispozitiv (doar recunoaștere pe dispozitiv). */
function stareMicrofonAici() {
  const loc = h('p', { class: 'f-mic' }, 'Verific dacă merge pe acest dispozitiv…');
  const NUME = { engleza: 'engleză', franceza: 'franceză', germana: 'germană', spaniola: 'spaniolă', italiana: 'italiană' };
  import('./repeta-microfon.mjs').then(async (R) => {
    const stari = await Promise.all(Object.keys(NUME).map(async (m) => [m, (await R.stareDispozitiv(m)).stare]));
    const merg = stari.filter(([, s]) => s !== 'nu').map(([m]) => NUME[m]);
    loc.textContent = merg.length
      ? `📱 Pe acest dispozitiv merge pentru: ${merg.join(', ')}.${stari.some(([, s]) => s === 'descarca') ? ' Prima dată, dispozitivul își aduce limba (o singură dată).' : ''}`
      : '📱 Pe acest dispozitiv nu merge încă: are nevoie de un browser care recunoaște vocea direct pe dispozitiv (de exemplu Chrome nou pe calculator). Unde nu merge, butonul nu apare.';
  }).catch(() => (loc.textContent = '📱 Pe acest dispozitiv nu merge încă.'));
  return loc;
}

// timpul câștigat cu întrebări: doar dacă îl pornește părintele
function cardTimpBonus(c, d, salveaza, radio) {
  const b = d.bonus;
  if (!b) return null;
  const faraLimita = d.alese.limita_min === 0 || (d.alese.limita_min == null && d.premium);
  const zile = (b.istoric || []).filter((z) => z.incercari);
  return card(h('h2', {}, '🎯 Timp câștigat cu întrebări'),
    h('p', { class: 'f-mic' }, `Când se termină timpul de azi, ${c.first_name} poate răspunde la un set de 5 întrebări din materia clasei. Dacă răspunde bine la câte ați ales, primește câteva minute în plus. Hotărâți voi dacă vreți asta.`),
    faraLimita ? h('p', { class: 'f-mic' }, 'ℹ️ Acum nu e nicio limită pe zi, deci timpul câștigat nu se folosește până nu alegeți o limită.') : null,
    h('label', { class: 'f-comutator' },
      h('input', { type: 'checkbox', checked: !!b.activ, onchange: (ev) => salveaza('bonus', ev.target.checked ? 1 : 0) }),
      h('span', {}, h('b', {}, 'Poate câștiga timp în plus'), h('small', {}, 'apare pe ecranul „Gata pe azi!”'))),
    b.activ ? h('div', {},
      h('h3', {}, 'Câte răspunsuri corecte din 5?'),
      h('div', { class: 'f-alege' }, ...b.praguri.map((n) => radio('bonus_prag', n, b.prag, `${n} din 5`, n === 3 ? 'mai ușor' : n === 5 ? 'toate corecte' : 'recomandat'))),
      h('h3', {}, 'Câte minute primește?'),
      h('div', { class: 'f-alege' }, ...b.minute_opt.map((n) => radio('bonus_min', n, b.minute, `${n} minute`))),
      h('h3', {}, 'De câte ori pe zi?'),
      h('div', { class: 'f-alege' }, ...b.seturi_opt.map((n) => radio('bonus_seturi', n, b.seturi, n === 1 ? 'o dată' : `de ${n} ori`, `cel mult ${n * b.minute} minute în plus pe zi`))),
      zile.length ? h('p', { class: 'f-mic' }, `Ultimele zile: ${zile.map((z) => `${z.zi.slice(8, 10)}.${z.zi.slice(5, 7)}: ${z.castigate}/${z.incercari} seturi, +${z.minute} min`).join(' · ')}`) : null) : null);
}

async function zonaParinte(mesajSus) {
  paza.opreste(); // 📱 zona părintelui nu ține profilul copilului
  opresteAscultarea();
  jlInchide();
  // fontul pentru dislexie și contrastul mare sunt ale copilului: zona părintelui își păstrează aspectul
  document.documentElement.classList.remove('scris-dislexie', 'contrast-mare', 'voce-lenta');
  try {
    EU = await api('/eu');
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  if (!EU.parinte) return intrare('cont');
  if (!EU.zona) return cerePin(zonaParinte);
  ecranAdult = true;
  import('./noutati-fereastra.mjs').then((m) => m.aratNoutati({ produs: 'familie' })).catch(() => {}); // 🆕 Ce e nou, doar pentru părinte
  const p = EU.parinte;
  const sus = h('div', {}, mesajSus ? h('div', { class: 'f-ok' }, mesajSus) : null);

  // PIN-ul: prima dată îl cerem înainte de orice
  const pinForm = h('form', { class: 'f-form' },
    h('label', {}, p.are_pin ? 'PIN nou (4 cifre)' : 'Alegeți un PIN de 4 cifre', h('input', { name: 'pin', inputMode: 'numeric', pattern: '[0-9]{4}', maxLength: 4, required: true, autocomplete: 'off' })),
    h('button', { class: 'f-btn albastru', type: 'submit' }, p.are_pin ? 'Schimbă PIN-ul' : 'Salvează PIN-ul'));
  const pinMesaj = h('div', {});
  pinForm.onsubmit = async (ev) => {
    ev.preventDefault();
    try {
      await api('/pin', { pin: new FormData(pinForm).get('pin') }, 'PUT');
      zonaParinte('PIN-ul a fost salvat. Copiii nu pot intra aici fără el.');
    } catch (e) {
      pinMesaj.replaceChildren(eroare(e.message));
    }
  };
  const cardPin = card(h('h2', {}, '🔒 PIN-ul părintelui'), h('p', { class: 'f-mic' }, 'Cu PIN-ul, copiii folosesc aplicația liniștiți, dar nu pot intra la setări, deblocări sau plăți.'), pinMesaj, pinForm);
  if (!p.are_pin)
    return pagina(card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '👋'), h('h1', {}, `Bun venit${p.name ? `, ${p.name.split(' ')[0]}` : ''}!`), h('p', { class: 'f-sub' }, 'Primul pas: un PIN pentru zona părintelui.'))), cardPin);

  // copiii
  const copilMesaj = h('div', {});
  const copilForm = h('form', { class: 'f-form' },
    h('label', {}, 'Prenumele copilului', h('input', { name: 'first_name', required: true, maxLength: 40, autocomplete: 'off' })),
    EU.mici
      // 🧸 întâi vârsta: 3–6 ani primesc interfața celor mici, în care totul e citit; de la clasa pregătitoare, clasa
      ? h('label', {}, 'Câți ani are sau în ce clasă e?', h('select', { name: 'grade' },
        h('optgroup', { label: 'Grădiniță (totul e citit cu voce)' }, [3, 4, 5, 6].map((v) => h('option', { value: `v${v}` }, v === 6 ? '6 ani, la grădiniță (grupa mare)' : `${v} ani`))),
        h('optgroup', { label: 'Școală' }, [0, 1, 2, 3, 4].map((g) => h('option', { value: g, selected: g === 1 }, CLASE[g])))))
      : h('label', {}, 'Clasa', h('select', { name: 'grade' }, [0, 1, 2, 3, 4].map((g) => h('option', { value: g, selected: g === 1 }, CLASE[g])))),
    h('div', { class: 'f-gen' }, h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'F', required: true }), '👧 Fată'), h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'M' }), '👦 Băiat')),
    h('button', { class: 'f-btn', type: 'submit' }, '+ Adaugă copilul'));
  copilForm.onsubmit = async (ev) => {
    ev.preventDefault();
    // un dublu-clic pe „Adaugă copilul” nu adaugă copilul de două ori
    const btn = copilForm.querySelector('button[type=submit]');
    if (btn.disabled) return;
    btn.disabled = true;
    try {
      const date = Object.fromEntries(new FormData(copilForm));
      if (/^v\d$/.test(date.grade)) (date.varsta = Number(date.grade.slice(1)), delete date.grade);
      const r = await api('/copii', date);
      zonaParinte(`${r.copil.first_name} a fost adăugat${r.copil.gender === 'F' ? 'ă' : ''}. Apăsați „Gata” și alegeți-i profilul.`);
    } catch (e) {
      btn.disabled = false;
      copilMesaj.replaceChildren(eroare(e.message));
    }
  };
  const legaForm = (id) => {
    const m = h('div', {});
    const f = h('form', { class: 'f-form' },
      h('label', {}, 'Linkul pentru părinți, primit de la învățător', h('input', { name: 'link', required: true, placeholder: 'https://…/parinte/…', autocomplete: 'off' })),
      h('button', { class: 'f-btn albastru', type: 'submit' }, '🏫 Leagă'));
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      const link = new FormData(f).get('link');
      try {
        // 1. al cui e linkul? 2. părintele confirmă (mai ales dacă numele diferă) 3. abia apoi legăm (nu se poate anula)
        const v = await api(`/copii/${id}/leaga`, { link, doar_verifica: 1 });
        const eu = EU.copii.find((x) => String(x.id) === String(id));
        const altNume = eu && v.copil.first_name.trim().toLowerCase() !== String(eu.first_name || '').trim().toLowerCase();
        const unde = [v.copil.clasa && (/^clasa\b/i.test(v.copil.clasa) ? v.copil.clasa : `clasa ${v.copil.clasa}`), v.copil.scoala].filter(Boolean).join(', ');
        const text = `Linkul este pentru ${v.copil.first_name} ${v.copil.last_initial ? `${v.copil.last_initial}.` : ''}${unde ? ` (${unde})` : ''}.`
          + (altNume ? `\n\n⚠️ Atenție: în aplicație copilul se numește ${eu.first_name}. Dacă nu e același copil, apăsați „Anulează”.` : '')
          + (eu ? `\n\nDupă legare, tot ce a făcut ${eu.first_name} în aplicație trece la contul de la școală. Legarea nu se mai poate anula.` : '')
          + '\n\nContinuați?';
        if (!(await intreaba(text, { da: '🏫 Leagă', nu: 'Anulează' }))) return;
        const r = await api(`/copii/${id}/leaga`, { link });
        zonaParinte(r.unit ? `Gata! ${r.copil.first_name} e legat de clasa de la școală. Tot ce a făcut în aplicație a fost păstrat.` : `${r.copil.first_name} a fost adăugat din clasa de la școală.`);
      } catch (e) {
        m.replaceChildren(eroare(e.message));
      }
    };
    return [m, f];
  };

  const listaCopii = EU.copii.map((c) => {
    const leaga = h('div', {});
    return h('div', {},
      esteMic(c) ? copilMicInZona(c) : h('div', { class: 'f-copil' },
        avatar(c, 52),
        h('div', { class: 'info' }, h('b', {}, c.first_name), h('div', {}, esteMic(c) ? `🧸 ${clasaText(c)}` : [CLASE[c.grade], ` · Nivelul ${c.level} · 💰 ${c.coins}`]), h('div', {}, c.clasa ? `🏫 ${c.clasa}` : 'Nelegat de o clasă'), limitaCopil(c, p) == null || c.ramas == null ? null : h('div', {}, `⏱️ azi: ${min(c.ramas)} din ${min(limitaCopil(c, p))} minute rămase`), c.joaca_libera?.activ ? h('div', {}, `🎈 joacă liberă azi: ${c.joaca_libera.folosit_min} din ${c.joaca_libera.minute} minute`) : null),
        h('div', { class: 'act' },
          h('button', { class: 'btn-mic', title: c.din_familie ? 'Prenumele, fată/băiat, clasa, ziua de naștere; scoaterea copilului din cont' : 'Copilul e legat de școală: prenumele și clasa le schimbă învățătorul', onclick: () => profilCopil(c) }, '✏️ Modifică'),
          h('button', { class: 'btn-mic', onclick: () => promisiuneParinte(c) }, c.promisiune ? `${c.promisiune.emoji} ${c.promisiune.adunate}/${c.promisiune.tinta} ⭐` : '🎁 Promisiunea'),
          h('button', { class: 'btn-mic', onclick: () => raportParinte(c) }, '📊 Săptămâna'),
          c.cp?.fel === 'trecut' ? h('button', { class: 'btn-mic', title: 'Albumul, „Gata pentru clasa pregătitoare”, poveștile ascultate', onclick: () => deLaMici(c) }, '🧸 De la cei mici') : null,
          ...(c.centre || []).map((x) => h('a', { class: 'btn-mic', href: x.pagina, target: '_blank', rel: 'noopener', style: { textDecoration: 'none' }, title: `Pagina copilului la ${x.centru}: raportul de seară, temele, anunțurile, cererile` }, '🎒 After-school', x.raport && !x.raport.citit ? h('b', { class: 'f-nr' }, 1) : null)),
          c.scoala ? h('a', { class: 'btn-mic', href: c.scoala.pagina, target: '_blank', rel: 'noopener', style: { textDecoration: 'none' }, title: 'Anunțurile școlii, mesajele cu învățătorul și cererile (învoire, absență, adeverință)' }, '🏫 Școala', c.scoala.noi ? h('b', { class: 'f-nr' }, c.scoala.noi) : null) : null,
          c.rapoarte_anuale ? h('button', { class: 'btn-mic', title: 'Raportul anual de evaluare, trimis de învățător', onclick: () => raportAnualParinte(c) }, '📋 Raportul anual') : null,
          c.en_de_corectat != null ? h('button', { class: 'btn-mic', title: 'Testele de antrenament pentru Evaluarea Națională: rezultatele și corectarea cu baremul', onclick: () => modul('en').then((M) => M.enParinte(c, ctxEn(c))) }, '📝 Evaluarea Națională', c.en_de_corectat ? h('b', { class: 'f-nr' }, c.en_de_corectat) : null) : null,
          h('button', { class: 'btn-mic', onclick: () => modul('povesti').then((P) => P.noapteBunaParinte(ctxNoapte(), { copilId: c.id })) }, '🌙 Noapte bună'),
          h('button', { class: 'btn-mic', onclick: () => hartaMeaParinte(c) }, '🧭 Harta mea'),
          h('button', { class: 'btn-mic', onclick: () => drumParinte(c) }, '🗺️ Drumul'),
          h('button', { class: 'btn-mic', title: 'Ce jocuri are copilul acasă, cu cine le poate juca și când se deschid', onclick: () => jocuriParinte(c) }, '🎲 Jocurile acasă'),
          butonCitit(c),
          h('button', { class: 'btn-mic', onclick: () => setariCopil(c) }, '⚙️ Setări'),
          h('button', { class: 'btn-mic', title: 'Duel live: dumneavoastră pe telefonul dumneavoastră, copilul pe al lui', onclick: () => duelParinteAlege(c) }, `⚔️ ${c.gender === 'F' ? 'Provoac-o' : 'Provoacă-l'} pe ${c.first_name} la duel`),
          c.clasa ? null : h('button', { class: 'btn-mic', onclick: () => leaga.replaceChildren(...legaForm(c.id)) }, '🏫 Leagă de școală'))),
      ...(c.centre || []).filter((x) => x.raport || x.acasa).map((x) => h('div', { class: 'f-centru-raport' },
        x.raport ? [h('b', {}, `🎒 ${x.centru} · ${dataRo(`${x.raport.zi}T12:00:00Z`)}`), h('p', {}, x.raport.text),
          x.raport.joc ? h('p', { class: 'f-mic' }, h('b', {}, '🏡 Seara, 10 minute acasă: '), x.raport.joc) : null] : h('b', {}, `🎒 ${x.centru}`),
        // 📚 Continuați acasă: materiile temelor de la after-school → harta copilului pe materia aceea („🎯 Exersează asta”)
        x.acasa ? h('div', { class: 'f-centru-acasa', style: { display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center', marginTop: '6px' } }, h('span', { class: 'f-mic' }, h('b', {}, '📚 Continuați acasă: '), `temele de la after-school (${dataRo(`${x.acasa.zi}T12:00:00Z`)}) au fost la `),
          ...x.acasa.materii.map((m) => h('button', { class: 'btn-mic', title: `Harta lui ${c.first_name} la această materie: alegeți o unitate și apăsați „🎯 Exersează asta”`, onclick: () => hartaMeaParinte(c, m.subject) }, `🧭 ${m.nume}${m.ramas ? ' (a rămas ceva)' : ''}`))) : null)),
      leaga);
  });
  const adaugaScoala = h('div', {});
  const adaugaCentru = h('div', {});
  const cardNotif = card(h('h2', {}, '🔔 Mesaje'), h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…'));
  incarcaMesaje(cardNotif);
  const pref = p.email_pref || 'seara';
  const optiune = (v, titlu, desc) => h('label', {}, h('input', { type: 'radio', name: 'email_pref', value: v, checked: pref === v, onchange: async () => {
    try {
      await api('/setari', { email_pref: v }, 'PUT');
      EU.parinte.email_pref = v;
    } catch (e) {
      anunta(e.message);
    }
  } }), h('span', {}, titlu, h('small', {}, desc)));
  const cardEmail = card(h('h2', {}, '✉️ Emailuri'), h('p', { class: 'f-mic' }, `Mesajele apar mereu aici, în aplicație. Pe email (${p.email}) le primiți:`),
    h('div', { class: 'f-alege' },
      optiune('fiecare', 'După fiecare lecție', 'imediat ce copilul termină o lecție sau o fișă'),
      optiune('seara', 'Un singur email seara (recomandat)', 'la ora 19, cu tot ce a făcut copilul în ziua aceea'),
      optiune('niciodata', 'Fără emailuri', 'doar în aplicație')));

  const cardPrieteni = card(h('h2', {}, '👫 Prietenii copiilor'), h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…'));
  const cardChat = card(h('h2', {}, '💬 Chatul copiilor'), h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…'));
  if (EU.copii.length) chatParinte(cardChat);
  if (EU.copii.length) prieteniParinte(cardPrieteni);
  const cardConcurs = h('div', {});
  if (EU.copii.length) concursParinte(cardConcurs);
  const cardTelefon = card(h('h2', {}, '📲 Notificări pe telefon'), h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…'));
  telefon(cardTelefon);
  // 🏕️ „Cercetașul de weekend”: ideea de ieșire în natură a fiecărui copil (cercetas/parinte.mjs, încărcat la nevoie)
  const cardCercetas = card(h('h2', {}, '🏕️ Cercetașul de weekend'), h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…'));
  if (EU.copii.length) import('./cercetas/parinte.mjs').then((m) => m.weekendParinte(cardCercetas, { copii: EU.copii, api })).catch(() => cardCercetas.remove());

  const cardCopii = card(h('h2', {}, `👧👦 Copiii (${EU.copii.length})`), EU.copii.length ? listaCopii : h('p', { class: 'f-sub' }, 'Primul pas: adăugați copilul care învață. 👇'), h('h2', { style: { marginTop: '16px' } }, '+ Copil nou'), copilMesaj, copilForm,
    h('p', { class: 'f-mic', style: { marginTop: '14px' } }, 'Copilul are deja cont la școală? ', h('button', { class: 'f-link', onclick: () => adaugaScoala.replaceChildren(...legaForm('nou')) }, 'Adaugă-l cu linkul de la învățător')), adaugaScoala,
    h('p', { class: 'f-mic' }, 'Merge la un after-school cu sKOOLplay? ', h('button', { class: 'f-link', onclick: () => adaugaCentru.replaceChildren(formCentru()) }, 'Leagă-l cu linkul de la after-school')), adaugaCentru);
  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, '👪 Zona părintelui', h('small', {}, p.email)), h('div', { class: 'dreapta' }, h('button', { class: 'btn-mic', title: 'Cum fac? Ajutorul aplicației, pas cu pas, cu clipuri', onclick: () => ajutor(() => zonaParinte()) }, '📘 Ajutor'), h('button', { class: 'f-btn', onclick: inchideZona }, 'Gata ✓'))),
    sus,
    ...EU.copii.map(cardCrestere), // 🌱 „A trecut în clasa următoare?” / „A împlinit … ani?”
    ...EU.copii.map((c) => cardCp(c)), // 🎒 la 6 ani: „… începe clasa pregătitoare” / „… a trecut în clasa pregătitoare”
    legareCentru(centruDeLegat(), true),
    // părinte nou: întâi adaugă copilul, restul după
    EU.copii.length ? null : cardCopii,
    bannerInstalare(),
    EU.copii.length ? cardNotif : null,
    cardConcurs,
    cardPlan(),
    EU.copii.length ? cardCopii : null,
    EU.copii.length ? cardPrieteni : null,
    EU.copii.length ? cardChat : null,
    EU.copii.length ? cardCercetas : null,
    card(h('h2', {}, '🛡️ Cum îl protejăm pe copilul dumneavoastră'),
      h('p', { class: 'f-mic' }, 'Fără reclame, fără străini, cu timpul și ora de culcare alese de voi. Pe scurt și pe înțeles, tot ce face aplicația pentru siguranța copilului.'),
      h('a', { class: 'f-btn alb', href: '/siguranta', target: '_blank' }, 'Citește')),
    cardTelefon,
    cardEmail,
    cardPin,
    card(h('h2', {}, '🌐 Limba aplicației'), h('p', { class: 'f-mic' }, 'Meniurile, butoanele și mesajele apar în limba aleasă, și pentru copii, pe dispozitivele familiei. Lecțiile, poveștile și vocea lui Kooli rămân deocamdată în limba română.'), window.Limba?.loc('f-limba', 'familie')),
    card(h('h2', {}, '⚙️ Contul'), h('p', { class: 'f-mic' }, p.name ? `${p.name} · ` : '', p.email), h('button', { class: 'f-btn alb', onclick: iesi }, 'Ieși din cont'),
      h('p', { class: 'f-mic' }, h('a', { href: '/siguranta', target: '_blank' }, '🛡️ Cum îl protejăm'), ' · ', h('a', { href: '/confidentialitate', target: '_blank' }, 'Confidențialitate'), ' · ', h('a', { href: '/termeni', target: '_blank' }, 'Termeni'), ' · ', h('button', { class: 'f-link', onclick: stergeContul }, 'Șterge contul'))),
  );
  // a venit cu o confirmare (copil legat, PIN schimbat…): urcăm la ea, altfel pe telefon rămâne sub ecran
  if (mesajSus) scrollTo(0, 0);
}

function stergeContul() {
  const p = EU.parinte;
  const mesaj = h('div', {});
  const f = h('form', { class: 'f-form' },
    p.are_parola ? h('label', {}, 'Parola contului', cuOchi(h('input', { name: 'password', type: 'password', autocomplete: 'current-password', required: true }))) : null,
    h('label', {}, 'Scrieți ȘTERGE ca să confirmați', h('input', { name: 'confirmare', required: true, autocomplete: 'off' })),
    h('button', { class: 'f-btn rosu', type: 'submit' }, 'Șterge definitiv contul'));
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    try {
      await api('/cont/sterge', Object.fromEntries(new FormData(f)));
      EU = null;
      pagina(card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '👋'), h('h1', {}, 'Contul a fost șters'), h('p', { class: 'f-sub' }, 'Am șters contul dumneavoastră, profilurile copiilor și tot progresul lor. Copiile de siguranță se șterg singure în cel mult 14 zile.'),
        h('div', { class: 'f-rand-btn' }, h('a', { class: 'f-btn', href: '/familie' }, '← Înapoi la început')))));
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  pagina(card(
    h('h1', {}, 'Șterge contul'),
    h('p', {}, 'Se șterg definitiv contul dumneavoastră, profilurile copiilor, lecțiile făcute, prietenii, mesajele și tot ce au câștigat. Nu se mai poate recupera.'),
    h('p', { class: 'f-mic' }, 'Dacă un copil este legat și de o clasă de la școală, contul lui de la școală rămâne; doar legătura cu dumneavoastră dispare.'),
    mesaj, f,
    h('button', { type: 'button', class: 'f-link', onclick: () => zonaParinte() }, '← Înapoi, nu șterg')));
}

// =================================================================== comunitatea
const mic = (c, n = 30) => avatar(c, n);
/** Zona părintelui: codurile copiilor, cererile de prietenie de aprobat, prietenii și colegii de clasă. */
async function prieteniParinte(el) {
  let d;
  try {
    d = await api('/prieteni');
  } catch (e) {
    return el.replaceChildren(h('h2', {}, '👫 Prietenii copiilor'), eroare(e.message));
  }
  const mesaj = h('div', {});
  // mesajul apare lângă copilul la care s-a apăsat (pe telefon, cardul e lung: sus nu s-ar vedea)
  const loc = (cid) => (cid && el.querySelector(`.f-prieteni-mesaj[data-copil="${cid}"]`)) || el.querySelector('.f-prieteni-mesaj');
  const arata = (cid, nod) => {
    const unde = loc(cid);
    if (!unde) return mesaj.replaceChildren(nod);
    unde.replaceChildren(nod);
    unde.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const actiune = async (fn, text, cid = null) => {
    try {
      const r = await fn();
      await prieteniParinte(el);
      if (typeof text === 'function') text = text(r);
      if (text) arata(cid, h('div', { class: 'f-ok' }, text));
    } catch (e) {
      arata(cid, eroare(e.message));
    }
  };
  const rand = (x, ...butoane) => h('div', { class: 'f-prieten' }, mic(x), h('span', { class: 'n' }, x.nume), ...butoane);
  const copil = (c) => {
    const f = h('form', { class: 'f-cod-form' },
      h('input', { name: 'cod', placeholder: 'Codul prietenului', required: true, maxLength: 20, autocomplete: 'off', autocapitalize: 'characters' }),
      h('button', { class: 'f-btn albastru', type: 'submit' }, 'Trimite'));
    f.onsubmit = (ev) => {
      ev.preventDefault();
      const cod = new FormData(f).get('cod');
      actiune(() => api('/prieteni/cerere', { copil: c.id, cod }), (r) => (r.prieteni ? `${c.first_name} și ${r.copil.first_name} sunt acum prieteni! 🎉` : `Am trimis cererea. ${r.copil.first_name} apare la prieteni după ce aprobă părintele lui/ei.`), c.id);
    };
    return h('div', { class: 'f-prieteni-copil' },
      h('div', { class: 'f-copil-cap' }, mic(c, 40), h('b', {}, c.first_name)),
      h('div', { class: 'f-cod' }, h('span', {}, 'Codul de prieten: '), h('b', {}, c.cod),
        navigator.clipboard ? h('button', { class: 'f-link', onclick: (e) => navigator.clipboard.writeText(c.cod).then(() => (e.target.textContent = 'Copiat ✓')) }, 'Copiază') : null),
      c.primite.length ? h('div', { class: 'f-cereri' }, h('b', {}, '🔔 Vor să fie prieteni cu ', c.first_name, ':'),
        c.primite.map((x) => rand(x,
          h('button', { class: 'btn-mic verde', onclick: () => actiune(() => api(`/prieteni/cerere/${x.cerere}`, { accepta: true }), `${c.first_name} și ${x.first_name} sunt acum prieteni! 🎉`) }, '✓ Aprob'),
          h('button', { class: 'btn-mic', onclick: () => actiune(() => api(`/prieteni/cerere/${x.cerere}`, { accepta: false })) }, 'Nu')))) : null,
      c.prieteni.length ? c.prieteni.map((x) => rand(x, h('button', { class: 'f-link', onclick: async () => (await intreaba(`Scoateți prietenia dintre ${c.first_name} și ${x.first_name}?`)) && actiune(() => api('/prieteni/sterge', { copil: c.id, prieten: x.id })) }, 'Scoate'))) : h('p', { class: 'f-mic' }, 'Niciun prieten încă.'),
      c.trimise.map((x) => rand(x, h('small', { class: 'f-mic' }, 'așteaptă aprobarea'), h('button', { class: 'f-link', onclick: () => actiune(() => api('/prieteni/sterge', { copil: c.id, prieten: x.id })) }, 'Retrage'))),
      c.colegi.length ? h('div', { class: 'f-cereri' }, h('b', {}, '🏫 Colegi de clasă care folosesc aplicația:'),
        c.colegi.map((x) => rand(x, h('button', { class: 'btn-mic', onclick: () => actiune(() => api('/prieteni/cerere', { copil: c.id, cod: x.cod }), `Am trimis cererea către părintele lui/ei ${x.first_name}.`, c.id) }, '+ Cerere')))) : null,
      f,
      h('div', { class: 'f-prieteni-mesaj', 'data-copil': c.id }));
  };
  el.replaceChildren(
    h('h2', {}, '👫 Prietenii copiilor'),
    h('p', { class: 'f-mic' }, 'Copiii pot fi prieteni doar dacă aprobă ambii părinți. Dați codul copilului dumneavoastră părintelui unui prieten, sau scrieți aici codul primit de la el. Prietenii își văd doar prenumele, avatarul și progresul și își pot trimite reacții gata scrise (👏 🔥 💪 ⭐). Chatul dintre ei îl porniți sau îl opriți mai jos.'),
    h('div', { class: 'f-prieteni-mesaj' }),
    mesaj,
    ...d.copii.map(copil),
  );
}

/** Ecranul copilului: recordul lui, ținta comună, prietenii care au jucat (fără clasament) și prietenii. */
async function comunitate(c, tab = 'record') {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  let du = { dueluri: [], prieteni: [] };
  try {
    [d, du] = await Promise.all([api(`/copii/${c.id}/comunitate`), api(`/copii/${c.id}/dueluri`).catch(() => du)]);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  c.comunitate_noi = 0;
  const mesaj = h('div', {});
  const greseala = (e) => mesaj.replaceChildren(eroare(e.message));
  const sus = h('div', { class: 'f-bara' },
    h('button', { class: 'btn-mic', onclick: () => acasa(c) }, '←'),
    h('div', { class: 'nume' }, '🏅 Recordul și prietenii', h('small', {}, tintaText(d.saptamana))),
    h('div', { class: 'dreapta' }, mic(c, 40)));
  const duelNoi = du.dueluri.filter((x) => (x.randul_meu && !x.eu_am_provocat) || x.nou).length;
  const noiPrieteni = d.reactii_noi + (d.mesaje_noi || 0) + duelNoi;
  const tabs = h('div', { class: 'f-tab' },
    h('button', { class: tab === 'record' ? 'ales' : '', onclick: () => comunitate(c, 'record') }, '🏅 Recordul meu'),
    h('button', { class: tab === 'prieteni' ? 'ales' : '', onclick: () => comunitate(c, 'prieteni') }, '👫 Prieteni', noiPrieteni ? h('b', { class: 'f-nr' }, noiPrieteni) : null));

  // ținta săptămânii (doar a copilului; prietenii nu o văd): zilele nu se pierd, săptămânile reușite se adună
  const S = d.saptamana;
  const tinta = S ? h('div', { class: 'f-serie', style: { marginBottom: '12px' } },
    h('div', { class: 'f-zile' }, Array.from({ length: S.tinta }, (_, i) => h('span', { class: i < S.zile ? 'da' : '' }, i < S.zile ? '🔥' : '·'))),
    h('p', { class: 'f-sub f-centru' }, tintaText(S)),
    h('p', { class: 'f-mic f-centru' }, S.zile >= S.tinta ? 'Ai atins ținta săptămânii! 🎉 Orice zi în plus e un bonus.' : 'Ținta: 3 zile în care înveți, oricare din săptămână. Dacă una lipsește, nu se pierde nimic.')) : null;
  // recordul personal, obiectivul comun cu prietenii și cine a jucat săptămâna asta (fără clasament)
  const record = () => {
    const R = d.record;
    const I = d.impreuna;
    const best = R.cea_mai_buna;
    const lectiiText = (n) => (n === 1 ? 'o lecție' : `${n} ${n === 0 || (n % 100 >= 1 && n % 100 <= 19) ? '' : 'de '}lecții`);
    const umple = h('i', { style: { width: `${Math.min(100, Math.round((100 * I.lectii) / Math.max(1, I.tinta)))}%` } });
    return [
      h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🏅'), h('h2', {}, 'Recordul tău'),
        best
          ? h('p', { class: 'f-sub' }, `Cea mai bună săptămână: ${lectiiText(best.lectii)} și ${best.xp} XP.`)
          : h('p', { class: 'f-sub' }, 'Prima ta săptămână aici: ce faci acum devine recordul tău!'),
        h('p', { class: 'f-sub' }, `Săptămâna asta: ${lectiiText(R.acum.lectii)} și ${R.acum.xp} XP.`),
        best ? h('p', { class: 'f-mic' }, R.acum.xp > best.xp ? '🎉 Ți-ai bătut recordul! Bravo!' : `Încă ${best.xp - R.acum.xp + 1} XP și îți bați recordul.`) : null),
      h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🤝'), h('h2', {}, 'Împreună cu prietenii'),
        h('p', { class: 'f-sub' }, I.copii > 1 ? `Tu și prietenii tăi ați făcut ${lectiiText(I.lectii)} săptămâna asta. Ținta voastră: ${I.tinta}.` : `Ai făcut ${lectiiText(I.lectii)} săptămâna asta. Ținta ta: ${I.tinta}.`),
        h('div', { class: 'f-bara-progres' }, umple),
        h('p', { class: 'f-mic' }, I.lectii >= I.tinta ? '🎉 Ați atins ținta împreună!' : I.copii > 1 ? 'Fiecare lecție a fiecăruia vă apropie de țintă.' : 'Când ai prieteni în aplicație, lecțiile voastre se adună aici.')),
      // 👋 doar numele, în ordine alfabetică, fără cifre
      h('div', { class: 'f-intro f-au-jucat' }, h('div', { class: 'ic' }, '👋'), h('h2', {}, 'Prietenii care au jucat săptămâna asta'),
        d.au_jucat.length
          ? h('div', { class: 'f-au-jucat-lista' }, d.au_jucat.map((x) => h('span', { class: 'f-au-jucat-nume' }, mic(x, 30), x.nume)))
          : h('p', { class: 'f-mic' }, d.prieteni.length ? 'Încă niciunul. Trimite-le o reacție: „💪 Hai că poți!”' : 'Când ai prieteni în aplicație, îi vezi aici.')),
    ];
  };

  const prieteni = () => {
    const prov = d.provocari.map((p) => {
      const cu = p.cu?.first_name || 'prietenul tău';
      if (p.stare === 'propusa' && !p.eu_am_provocat)
        return h('div', { class: 'f-provocare' }, h('b', {}, `🤝 ${cu} te invită la un țel comun!`), h('span', { class: 'f-mic' }, `Împreună, ${p.tinta} lecții până duminică seara. Fiecare lecție a voastră se adună.`),
          h('div', { class: 'f-rand-btn' },
            h('button', { class: 'f-btn', onclick: () => api(`/copii/${c.id}/provocare/${p.id}`, { accepta: true }).then(() => comunitate(c, 'prieteni'), greseala) }, 'Accept!'),
            h('button', { class: 'f-btn alb', onclick: () => api(`/copii/${c.id}/provocare/${p.id}`, { accepta: false }).then(() => comunitate(c, 'prieteni'), greseala) }, 'Altă dată')));
      if (p.stare === 'propusa') return h('div', { class: 'f-provocare' }, h('b', {}, `🤝 L-ai invitat pe ${cu} la un țel comun`), h('span', { class: 'f-mic' }, 'Așteptăm să accepte.'));
      const bara = h('div', { class: 'f-tel-bara', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(p.tinta), 'aria-valuenow': String(p.impreuna) }, h('i', { style: `width:${Math.round((100 * p.impreuna) / p.tinta)}%` }));
      if (p.stare === 'acceptata')
        return h('div', { class: 'f-provocare activa' }, h('b', {}, `🤝 Țelul comun cu ${cu}`), bara, h('span', { class: 'f-mic' }, p.atins ? `Gata! Împreună ați făcut ${p.tinta} lecții. 🎉` : `Împreună: ${p.impreuna} din ${p.tinta} lecții săptămâna aceasta`));
      return h('div', { class: 'f-provocare' }, h('b', {}, p.atins ? `🤝 Ați atins țelul împreună cu ${cu}!` : `🤝 Țelul comun cu ${cu}: ${p.impreuna} din ${p.tinta} lecții`), h('span', { class: 'f-mic' }, p.atins ? 'săptămâna trecută · bravo amândurora!' : 'săptămâna trecută · data viitoare încercați din nou'));
    });
    const duelCu = new Map(du.prieteni.map((x) => [x.id, x]));
    const dueluri = du.dueluri.map((x) => {
      const cu = x.cu?.first_name || 'prietenul tău';
      const dom = `${x.domeniu.icon} ${x.domeniu.nume}`;
      const joaca = () => duelJoc(c, x.id);
      if (x.randul_meu && !x.eu_am_provocat)
        return h('div', { class: 'f-provocare duel nou' }, h('b', {}, `⚔️ ${cu} te provoacă la duel: ${dom}!`), h('span', { class: 'f-mic' }, `${cu} a răspuns deja. Acum e rândul tău: aceleași ${du.n} întrebări.`),
          h('div', { class: 'f-rand-btn' },
            h('button', { class: 'f-btn', onclick: joaca }, '⚔️ Joacă!'),
            h('button', { class: 'f-btn alb', onclick: () => api(`/copii/${c.id}/duel/${x.id}/refuz`, {}).then(() => comunitate(c, 'prieteni'), greseala) }, 'Altă dată')));
      if (x.randul_meu) return h('div', { class: 'f-provocare duel' }, h('b', {}, `⚔️ Duelul cu ${cu}: ${dom}`), h('span', { class: 'f-mic' }, 'Nu l-ai terminat.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: joaca }, '▶ Continuă')));
      if (x.stare === 'asteapta') return h('div', { class: 'f-provocare duel' }, h('b', {}, `⚔️ L-ai provocat pe ${cu}: ${dom}`), h('span', { class: 'f-mic' }, `Tu: ${x.eu} din ${du.n}. Așteptăm să joace și ${cu}.`));
      const titlu = x.castigat === true ? `🏆 Ai câștigat duelul cu ${cu}!` : x.castigat === 'egal' ? `🤝 Egalitate cu ${cu}` : `⚔️ ${cu} a câștigat duelul`;
      const scor = duelCu.get(x.cu?.id)?.scor;
      return h('div', { class: `f-provocare duel ${x.nou ? 'nou' : ''}` }, h('b', {}, titlu), h('span', { class: 'f-mic' }, `${dom} · Tu ${x.eu} – ${x.el} ${cu}${scor ? ` · Scor general: ${scor.eu} – ${scor.el}` : ''}`),
        x.revansa && duelCu.has(x.cu?.id) ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => duelAlege(c, x.cu, duelCu.get(x.cu.id), 'rand') }, '🔁 Revanșa! Alege tu domeniul')) : null);
    });
    const lista = d.prieteni.map((x) => {
      const activa = d.provocari.some((p) => p.cu?.id === x.id && ['propusa', 'acceptata'].includes(p.stare));
      const dx = duelCu.get(x.id);
      return h('div', { class: 'f-prieten mare' },
        mic(x, 44),
        h('div', { class: 'info' }, h('b', {}, x.nume), h('small', {}, `Nivelul ${x.level}`),
          x.reactie_azi
            ? h('small', { class: 'f-trimis' }, '✓ I-ai trimis o reacție azi')
            : h('div', { class: 'f-reactii' }, Object.entries(d.reactii).map(([tip, text]) => h('button', { title: text, onclick: () => api(`/copii/${c.id}/reactie`, { spre: x.id, tip }).then(() => comunitate(c, 'prieteni'), greseala) }, text.split(' ')[0])))),
        dx ? h('button', { class: 'f-btn duel', title: `Duel cu ${x.first_name}: live sau pe rând, tu alegi domeniul`, onclick: () => duelAlege(c, x, dx) }, '⚔️ Duel', dx.scor.jucate ? h('small', {}, ` ${dx.scor.eu}–${dx.scor.el}`) : null) : null,
        h('button', { class: 'btn-mic', title: `Chat cu ${x.first_name}`, onclick: () => chat(c, x) }, '💬', x.mesaje_noi ? h('b', { class: 'f-nr' }, x.mesaje_noi) : null),
        activa ? null : h('button', { class: `btn-mic ${d.premium ? '' : 'blocat'}`, title: d.premium ? 'Țelul comun al săptămânii: împreună, 10 lecții până duminică' : 'Țelul comun nu e deschis încă', onclick: () => (d.premium ? api(`/copii/${c.id}/provocare`, { spre: x.id }).then(() => comunitate(c, 'prieteni'), greseala) : mesaj.replaceChildren(h('div', { class: 'f-ok galben' }, '⭐ Țelul comun nu e deschis încă.'))) }, d.premium ? '📚' : '📚⭐'));
    });
    return [
      d.primite.length ? h('div', { class: 'f-primite' }, h('h3', { class: 'f-h3' }, '💌 De la prieteni'), d.primite.slice(0, 6).map((r) => h('div', { class: `f-reactie ${r.noua ? 'noua' : ''}` }, mic(r.de_la, 30), h('span', {}, h('b', {}, r.de_la.first_name), ` ți-a trimis: ${r.text}`)))) : null,
      dueluri.length ? [h('h3', { class: 'f-h3' }, '⚔️ Dueluri'), ...dueluri] : null,
      prov.length ? [h('h3', { class: 'f-h3' }, '📚 Țelul comun al săptămânii (lecții)'), ...prov] : null,
      h('h3', { class: 'f-h3' }, `👫 Prietenii tăi (${d.prieteni.length})`),
      lista.length ? lista : h('p', { class: 'f-mic' }, 'Încă nu ai prieteni aici. Roagă-ți părintele să-ți adauge prieteni din zona părintelui.'),
      h('p', { class: 'f-mic f-centru' }, 'Codul tău de prieten: ', h('b', {}, d.cod), '. Părinții îl folosesc ca să vă facă prieteni.'),
      d.insigne.length ? [h('h3', { class: 'f-h3' }, '🎖️ Insignele tale'), h('div', { class: 'f-insigne' }, d.insigne.map((i) => h('span', {}, i.titlu)))] : null,
    ];
  };
  pagina(sus, card(tabs, mesaj, h('div', { style: { marginTop: '12px' } }, tab === 'prieteni' ? prieteni() : [tinta, record()])));
}
/** „🔥 2 din 3 zile săptămâna asta · ⭐ 5 săptămâni reușite” (ținta săptămânii, doar a copilului). */
function tintaText(s) {
  if (!s) return '';
  const reusite = s.reusite ? ` · ⭐ ${s.reusite === 1 ? 'o săptămână reușită' : `${s.reusite} ${s.reusite % 100 >= 1 && s.reusite % 100 <= 19 ? '' : 'de '}săptămâni reușite`}` : '';
  return `🔥 ${Math.min(s.zile, s.tinta)} din ${s.tinta} zile săptămâna asta${reusite}`;
}

// =================================================================== duelul cu prietenul
// Cel care provoacă alege domeniul; amândoi răspund la aceleași întrebări (de la clasa celui mai mic dintre ei).
const NUME_CLASA = ['pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];
function duelAlege(c, prieten, info, mod = 'live') {
  const mesaj = h('div', {});
  const alege = async (dom, btn) => {
    btn.disabled = true;
    try {
      if (mod === 'live') duelLive(c, (await api(`/copii/${c.id}/duel-live`, { spre: prieten.id, domeniu: dom.id })).id);
      else duelJoc(c, null, await api(`/copii/${c.id}/duel`, { spre: prieten.id, domeniu: dom.id }));
    } catch (e) {
      btn.disabled = false;
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  const corect = info.mai_mic ? ' Este clasa celui mai mic dintre voi, ca duelul să fie corect pentru amândoi.' : '';
  const n = info.n || 5;
  const MODURI = {
    live: ['⚡ Live', `Jucați amândoi în același timp, fiecare pe telefonul lui. ${prieten.first_name} primește invitația și, după ce acceptă, începe duelul: ${n} întrebări, aceleași pentru amândoi.`],
    rand: ['📨 Pe rând', `Răspunzi tu acum la ${n} întrebări, apoi ${prieten.first_name} răspunde la aceleași, când poate. Rezultatul îl vedeți după ce joacă amândoi.`],
    joc: ['🎲 Un joc', `Alege jocul: ${prieten.first_name} primește invitația și, după ce acceptă, jucați împreună, fiecare pe telefonul lui.`],
  };
  if (mod === 'joc') {
    const grila = h('div', { class: 'f-joaca jocuri clasice' }, h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…'));
    // jocurile aplicației (cursa pe traseu), apoi jocurile copilăriei
    const minaBtn = h('button', { class: 'f-joaca-opt clasic', onclick: async () => {
      minaBtn.disabled = true;
      try {
        await minaOnlineInvita(c, prieten, () => duelAlege(c, prieten, info, 'joc'));
      } catch (e) {
        minaBtn.disabled = false;
        anunta(e.message);
      }
    } }, h('span', { class: 'ic' }, '⛏️'), h('b', {}, 'Mina împreună'), h('small', {}, 'Săpați amândoi până la comoară'));
    const magazinBtn = h('button', { class: 'f-joaca-opt clasic', onclick: async () => {
      magazinBtn.disabled = true;
      try {
        await magazinOnlineInvita(c, prieten, () => duelAlege(c, prieten, info, 'joc'));
      } catch (e) {
        magazinBtn.disabled = false;
        anunta(e.message);
      }
    } }, h('span', { class: 'ic' }, '🏪'), h('b', {}, 'Magazinul în doi'), h('small', {}, 'Aceiași clienți: cine servește mai mulți?'));
    const orasBtn = h('button', { class: 'f-joaca-opt clasic', onclick: async () => {
      orasBtn.disabled = true;
      try {
        await orasOnlineInvita(c, prieten);
      } catch (e) {
        orasBtn.disabled = false;
        anunta(e.message);
      }
    } }, h('span', { class: 'ic' }, '🏙️'), h('b', {}, 'Orașul sKOOLplay împreună'), h('small', {}, 'Conduceți prin oraș și vă trimiteți reacții'));
    const aleAplicatiei = () => [jocDeschis('oras') ? orasBtn : null, h('button', { class: 'f-joaca-opt clasic', onclick: () => traseuDoiNivel(c, 'online', prieten, () => duelAlege(c, prieten, info, 'joc')) }, h('span', { class: 'ic' }, '🏃'), h('b', {}, 'Cursă pe traseu'), h('small', {}, 'Traseul cu obstacole: cine ajunge primul?')), minaBtn, magazinBtn].filter(Boolean);
    catalogJocuri('online').then((l) => grila.replaceChildren(...aleAplicatiei(), ...l.map((g) => {
      const b = h('button', { class: 'f-joaca-opt clasic', onclick: () => invitaLaJoc(c, prieten, g, b, () => duelAlege(c, prieten, info, 'joc')) }, h('span', { class: 'ic' }, g.icon), h('b', {}, g.titlu), h('small', {}, g.descriere));
      return b;
    })));
    return pagina(
      h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => comunitate(c, 'prieteni') }, '←'), h('div', { class: 'nume' }, `🎲 Joc cu ${prieten.first_name}`, h('small', {}, 'Online, fiecare pe telefonul lui'))),
      card(
        h('div', { class: 'f-tab f-moduri' }, Object.entries(MODURI).map(([k, [t]]) => h('button', { class: k === mod ? 'ales' : '', onclick: () => duelAlege(c, prieten, info, k) }, t))),
        h('p', { class: 'f-sub f-centru' }, MODURI.joc[1]),
        grila,
      ),
    );
  }
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => comunitate(c, 'prieteni') }, '←'), h('div', { class: 'nume' }, `⚔️ Duel cu ${prieten.first_name}`, h('small', {}, 'Tu alegi domeniul'))),
    card(
      h('div', { class: 'f-tab f-moduri' }, Object.entries(MODURI).map(([k, [t]]) => h('button', { class: k === mod ? 'ales' : '', onclick: () => duelAlege(c, prieten, info, k) }, t))),
      h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, mod === 'live' ? '⚡' : '⚔️'), h('h1', {}, adult ? 'Alegeți domeniul' : 'Alege domeniul!'),
        h('p', { class: 'f-sub' }, `${MODURI[mod][1]} Câștigă cine are mai multe corecte; la egalitate, cine e mai rapid.`),
        h('p', { class: 'f-mic' }, `Întrebări de ${NUME_CLASA[info.clasa] || `clasa ${info.clasa}`}.${corect}`),
        info.scor.jucate ? h('p', { class: 'f-mic' }, `Scorul vostru: tu ${info.scor.eu} – ${info.scor.el} ${prieten.first_name}`) : null),
      mesaj,
      h('div', { class: 'f-domenii' }, info.domenii.map((dom) => {
        const b = h('button', { class: 'f-domeniu', onclick: () => alege(dom, b) }, h('span', { class: 'ic' }, dom.icon), h('b', {}, dom.nume));
        return b;
      })),
    ),
  );
}

// =================================================================== duelul LIVE
// Invitația → prietenul acceptă → amândoi joacă deodată. Telefonul întreabă serverul starea cam o dată pe secundă;
// ceasul e al serverului (ținem minte diferența față de ceasul telefonului).
// `cum`: cu cine și de pe ce telefon (cu prietenul; cu părintele, de pe telefonul copilului sau al părintelui).
/** Fața din duel: avatarul copilului sau, pentru părinte, emoji-ul lui (👩 👨 👵 👴 👪). */
const fataDuel = (x, n) => (x?.ic ? h('span', { class: 'f-fata-parinte', style: { fontSize: `${Math.round(n * 0.75)}px`, width: `${n}px`, height: `${n}px` } }, x.ic) : mic(x, n));
const duelCuPrietenul = (c, id) => ({
  cere: (act = '', body) => api(`/copii/${c.id}/duel-live/${id}${act}`, body),
  inapoi: () => comunitate(c, 'prieteni'),
  inapoiText: '👫 La prieteni',
  citeste: true,
  inca: async (st) => {
    const du = await api(`/copii/${c.id}/dueluri`).catch(() => null);
    const info = du?.prieteni.find((x) => x.id === st.cu.id);
    info ? duelAlege(c, st.cu, { ...info, n: du.n }, 'live') : comunitate(c, 'prieteni');
  },
});
async function duelLive(c, id, cum = duelCuPrietenul(c, id)) {
  document.body.classList.add('duel-live-deschis');
  const radacina = h('div', { class: 'f-live' });
  let st = null;
  let dif = 0; // ceasul serverului - ceasul telefonului
  let cheie = '';
  let oprit = false;
  let trimis = -1; // ultima întrebare la care am răspuns (până vine confirmarea)
  const acum = () => Date.now() + dif;
  const iesire = () => {
    oprit = true;
    document.body.classList.remove('duel-live-deschis');
    Kooli.cititor.opreste();
    cum.inapoi();
  };
  const inapoi = (t = cum.inapoiText) => h('button', { class: 'f-btn alb', onclick: iesire }, t);
  // eu: copilul (avatarul lui) sau, pe telefonul părintelui, părintele
  const fataEu = (n) => (st?.eu ? fataDuel(st.eu, n) : mic(c, n));
  const bara = (titlu, mic_) => h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Ieși', onclick: iesire }, '←'), h('div', { class: 'nume' }, titlu, mic_ ? h('small', {}, mic_) : null));
  const preia = async () => {
    try {
      const d = await cum.cere();
      dif = d.acum - Date.now();
      st = d;
    } catch (e) {
      if (e.status === 404) return (oprit = true), pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, inapoi())));
    }
  };
  const tabelaScor = () => h('div', { class: 'f-live-scor' },
    h('span', { class: 'eu' }, fataEu(38), h('b', {}, st.scor.eu)),
    h('span', { class: 'vs' }, 'vs'),
    h('span', { class: 'el' }, h('b', {}, st.scor.el), fataDuel(st.cu, 38)));
  const timp = h('div', { class: 'f-timp' }, h('span', {}));
  const numar = h('div', { class: 'f-live-numar' });
  const elRaspuns = h('p', { class: 'f-live-stare el' });
  const faza = () => {
    if (!st) return 'incarc';
    if (st.stare !== 'joc') return st.stare;
    if (st.intrebare) return st.ales != null || trimis === st.i ? 'astept' : 'intrebare';
    return st.istoric.length ? 'rezultat' : 'start';
  };
  const deseneaza = () => {
    const f = faza();
    // „a răspuns și el” nu redesenează întrebarea (Kooli ar începe să citească din nou): se schimbă doar rândul de jos
    const k = `${f}|${st?.i}|${st?.ales}|${f === 'astept' ? st?.el_a_raspuns : ''}|${st?.istoric.length}`;
    if (k !== cheie) {
      cheie = k;
      const cu = st?.cu?.first_name || 'prietenul tău';
      const dom = st ? `${st.domeniu.icon} ${st.domeniu.nume}` : '';
      if (f === 'incarc') pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
      else if (f === 'invitat' && st.eu_am_provocat)
        pagina(bara(`⚡ Duel live cu ${cu}`, dom), card(h('div', { class: 'f-intro' }, h('div', { class: 'f-live-astept' }, fataEu(64), h('span', { class: 'puncte' }, '⚡'), fataDuel(st.cu, 64)), h('h1', {}, `Așteptăm să accepte ${cu}…`),
          h('p', { class: 'f-sub' }, `${cu} a primit invitația. Duelul începe când acceptă.`), numar),
          h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => cum.cere('/refuz', {}).then(iesire, iesire) }, '✖ Renunț'))));
      else if (f === 'invitat')
        pagina(bara(`⚡ Duel live cu ${cu}`, dom), card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⚡'), h('h1', {}, `${cu} te provoacă la duel live!`), h('p', { class: 'f-sub' }, dom)),
          h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => cum.cere('/accept', {}).then((d) => ((st = d), deseneaza()), (e) => anunta(e.message)) }, '✅ Accept!'),
            h('button', { class: 'f-btn alb', onclick: () => cum.cere('/refuz', {}).then(iesire, iesire) }, 'Nu acum'))));
      else if (['refuzat', 'anulat', 'expirat'].includes(f)) {
        oprit = true;
        document.body.classList.remove('duel-live-deschis');
        const altfel = st.parinte ? 'Încercați puțin mai târziu!' : 'Încearcă mai târziu sau provoacă-l la un duel pe rând!';
        const text = f === 'refuzat' ? (st.eu_am_provocat ? `${cu} nu poate acum. ${altfel}` : 'Ai refuzat invitația.')
          : f === 'expirat' ? (st.eu_am_provocat ? `${cu} nu a răspuns la timp. Poate nu e acum în aplicație${st.parinte ? ' (aplicația familiei, cu același cont, pe celălalt telefon)' : ''}. ${st.parinte ? altfel : 'Încearcă un duel pe rând!'}` : 'Invitația a expirat.') : 'Invitația a fost anulată.';
        pagina(card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⏳'), h('h1', {}, 'Duelul nu a început'), h('p', { class: 'f-sub' }, text)), h('div', { class: 'f-rand-btn' }, inapoi())));
      } else if (f === 'start')
        pagina(bara(`⚡ Duel live cu ${cu}`, dom), card(tabelaScor(), h('div', { class: 'f-intro' }, h('h1', {}, 'Pregătește-te!'), h('div', { class: 'f-live-numaratoare' }, numar), h('p', { class: 'f-sub' }, `${st.n} întrebări, ${st.sec} secunde fiecare. Cine răspunde corect și repede câștigă!`))));
      else if (f === 'intrebare' || f === 'astept') {
        const q = st.intrebare;
        let nod = null;
        const variante = q.choices.map((t, n) => h('button', { class: `f-varianta ${st.ales === n ? 'ales' : ''}`, disabled: f === 'astept', onclick: () => raspunde(n) }, t));
        const stareEl = f === 'astept' ? h('p', { class: 'f-live-stare' }, st.el_a_raspuns ? '⏳ Ați răspuns amândoi…' : `⏳ Așteptăm răspunsul lui ${cu}…`) : elRaspuns;
        elRaspuns.textContent = '';
        pagina(bara(`⚡ ${dom}`, `Duel live cu ${cu} · întrebarea ${st.i + 1} din ${st.n}`),
          (nod = card(tabelaScor(), timp, f === 'intrebare' && cum.citeste ? kooliCiteste(c, q, () => nod) : null, etichetaLectie(q), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q),
            h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante), stareEl)));
      } else if (f === 'rezultat') {
        Kooli.cititor.opreste();
        const r = st.istoric[st.istoric.length - 1];
        const bineEu = r.eu === r.corect;
        const bineEl = r.el === r.corect;
        const variante = r.choices.map((t, n) => h('div', { class: `f-varianta ${n === r.corect ? 'bine' : n === r.eu ? 'rau' : ''}` }, t,
          n === r.eu ? h('span', { class: 'f-live-cine eu' }, 'tu') : null, n === r.el ? h('span', { class: 'f-live-cine el' }, cu) : null));
        const sec = (x) => (x == null ? '' : ` (${(x / 1000).toFixed(1)} s)`);
        pagina(bara(`⚡ ${dom}`, `Duel live cu ${cu} · întrebarea ${st.istoric.length} din ${st.n}`),
          card(tabelaScor(), h('h2', { class: 'f-intrebare' }, r.prompt), h('div', { class: 'f-variante' }, variante),
            h('div', { class: 'f-live-verdict' },
              h('span', { class: bineEu ? 'bine' : 'rau' }, bineEu ? `✅ Tu: corect${sec(r.eu_ms)}` : r.eu < 0 ? '⏰ Tu: fără răspuns' : '❌ Tu: greșit'),
              h('span', { class: bineEl ? 'bine' : 'rau' }, bineEl ? `✅ ${cu}: corect${sec(r.el_ms)}` : r.el < 0 ? `⏰ ${cu}: fără răspuns` : `❌ ${cu}: greșit`)),
            h('p', { class: 'f-mic f-centru' }, 'Urmează întrebarea următoare…')));
      } else if (f === 'gata') {
        oprit = true;
        document.body.classList.remove('duel-live-deschis');
        const R = st.rezultat;
        const [ic, titlu] = R.castigat === true ? ['🏆', 'Ai câștigat duelul live!'] : R.castigat === 'egal' ? ['🤝', 'Egalitate!'] : ['💪', `${cu} a câștigat de data asta`];
        const egal = st.scor.eu === st.scor.el;
        const text = `Tu ${st.scor.eu} – ${st.scor.el} ${cu}${egal && R.castigat !== 'egal' ? (R.castigat ? ' (ai fost mai rapid!)' : ` (${cu} a fost mai rapid)`) : ''}`;
        const s = R.scor_total;
        pagina(card(
          h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, ic), h('h1', {}, titlu), h('p', { class: 'f-sub' }, text), h('p', { class: 'f-mic' }, dom),
            s.jucate ? h('div', { class: 'f-scor' }, h('span', {}, 'Tu', h('b', {}, s.eu)), h('span', {}, 'dueluri câștigate'), h('span', {}, cu, h('b', {}, s.el))) : null),
          h('div', { class: 'f-rand-btn' },
            h('button', { class: 'btn-mare', onclick: () => cum.inca(st) }, '🔁 Încă un duel!'),
            h('button', { class: 'f-btn alb', onclick: cum.inapoi }, cum.inapoiText)),
        ));
      }
    }
    // ce se schimbă în fiecare clipă: cronometrul, numărătoarea
    if (!st) return;
    if (f === 'invitat' && st.expira_la) numar.textContent = `Mai așteptăm ${Math.max(0, Math.ceil((st.expira_la - acum()) / 1000))} s`;
    if (f === 'start') numar.textContent = String(Math.min(3, Math.max(1, Math.ceil((st.deschis_la - acum()) / 1000))));
    if (f === 'intrebare') elRaspuns.textContent = st.el_a_raspuns ? `⚡ ${st.cu.first_name} a răspuns deja!` : '';
    if (f === 'intrebare' || f === 'astept') {
      const ramas = Math.max(0, st.deschis_la + st.sec * 1000 - acum());
      timp.firstChild.style.width = `${(ramas / (st.sec * 1000)) * 100}%`;
    }
  };
  const raspunde = async (n) => {
    if (trimis === st.i) return;
    trimis = st.i;
    Kooli.cititor.opreste();
    st = { ...st, ales: n };
    deseneaza();
    try {
      const d = await cum.cere('/raspuns', { i: trimis, ales: n });
      dif = d.acum - Date.now();
      st = d;
    } catch {
      await preia();
    }
    deseneaza();
  };
  await preia();
  deseneaza();
  // bucla: întrebăm serverul des; desenăm de mai multe ori pe secundă (cronometrul)
  let ultima = 0;
  const pas = async () => {
    if (oprit || !document.body.classList.contains('duel-live-deschis')) return;
    if (!app.contains(document.querySelector('.f-pagina'))) return;
    const f = faza();
    const des = f === 'invitat' ? 1500 : 800;
    // momentele hotărâte de ceas: începe întrebarea / se termină timpul
    const urmeaza = st?.stare === 'joc' && ((f !== 'intrebare' && f !== 'astept' && acum() >= st.deschis_la) || ((f === 'intrebare' || f === 'astept') && acum() >= st.deschis_la + st.sec * 1000));
    if (Date.now() - ultima > des || urmeaza) {
      ultima = Date.now();
      await preia();
    }
    if (oprit) return;
    deseneaza();
    setTimeout(pas, 200);
  };
  pas();
}

// =================================================================== invitațiile la duel live, oriunde ar fi copilul în aplicație
let ascult = null;
function ascultaDueluri(c) {
  if (ascult?.id === c.id) return;
  opresteAscultarea();
  const a = { id: c.id, vazute: new Set(), t: null };
  ascult = a;
  const tic = async () => {
    if (ascult !== a || document.hidden || document.body.classList.contains('duel-live-deschis') || document.body.classList.contains('joc-clasic-deschis') || document.querySelector('.f-invitatie')) return;
    let d;
    let jo;
    try {
      [d, jo] = await Promise.all([api(`/copii/${c.id}/duel-live`), api(`/copii/${c.id}/joc-online`).catch(() => null)]);
    } catch {
      return;
    }
    if (ascult !== a) return;
    const inv = d.invitatii.find((x) => !a.vazute.has(x.id));
    const invJoc = jo?.invitatii.find((x) => !a.vazute.has(`o${x.id}`));
    const invGrup = jo?.grupuri?.find((x) => !a.vazute.has(`g${x.id}`));
    const invSah = jo?.sah?.find((x) => !a.vazute.has(`s${x.id}`));
    // deja pe insula aceea: nu-l mai invităm
    if (invSah && !inv && !invJoc) {
      a.vazute.add(`s${invSah.id}`);
      arataInvitatiaLaSah(c, invSah, jo.acum - Date.now());
    } else if (invGrup && document.querySelector('.lume-ecran.grup')) a.vazute.add(`g${invGrup.id}`);
    else if (invGrup && !inv && !invJoc) {
      a.vazute.add(`g${invGrup.id}`);
      arataInvitatiaLaGrup(c, invGrup, jo.acum - Date.now());
    } else if (invJoc && !inv) {
      a.vazute.add(`o${invJoc.id}`);
      arataInvitatiaLaJoc(c, invJoc, jo.acum - Date.now());
    } else if (inv) {
      a.vazute.add(inv.id);
      arataInvitatia(c, inv, d.acum - Date.now());
    } else if (d.in_joc && !a.vazute.has(`joc${d.in_joc}`)) {
      a.vazute.add(`joc${d.in_joc}`);
      arataInvitatia(c, { id: d.in_joc, reia: true });
    }
  };
  a.t = setInterval(tic, 4000);
  tic();
}
function opresteAscultarea() {
  if (ascult) clearInterval(ascult.t);
  ascult = null;
  document.querySelector('.f-invitatie:not(.familie)')?.remove(); // invitațiile din familie rămân (pentru părinte)
}
function arataInvitatia(c, inv, dif = 0) {
  const inchide = () => (clearInterval(t), el.remove());
  const deschide = () => {
    inchide();
    // după duel, copilul revine pe ecranul pe care era când a venit invitația (E-06)
    const cum = duelCuPrietenul(c, inv.id);
    duelLive(c, inv.id, { ...cum, inapoi: ecranulDeAcum(cum.inapoi), inapoiText: '← Înapoi' });
  };
  const ceas = h('small', {});
  const el = inv.reia
    ? h('div', { class: 'f-invitatie', role: 'dialog' }, h('div', { class: 'ic' }, '⚡'), h('div', { class: 'txt' }, h('b', {}, 'Ai un duel live început!'), h('span', {}, 'Prietenul tău te așteaptă.')),
      h('div', { class: 'btn' }, h('button', { class: 'f-btn', onclick: deschide }, '▶ Înapoi la duel'), h('button', { class: 'f-btn alb', onclick: inchide }, '✖')))
    : h('div', { class: 'f-invitatie', role: 'dialog' }, mic(inv.cu, 52),
      h('div', { class: 'txt' }, h('b', {}, `⚡ ${inv.cu.first_name} te provoacă la duel live!`), h('span', {}, `${inv.domeniu.icon} ${inv.domeniu.nume}`), ceas),
      h('div', { class: 'btn' },
        h('button', { class: 'f-btn', onclick: () => api(`/copii/${c.id}/duel-live/${inv.id}/accept`, {}).then(deschide, (e) => ((ceas.textContent = e.message), setTimeout(inchide, 2500))) }, '✅ Accept!'),
        h('button', { class: 'f-btn alb', onclick: () => (api(`/copii/${c.id}/duel-live/${inv.id}/refuz`, {}).catch(() => {}), inchide()) }, 'Nu acum')));
  const t = setInterval(() => {
    if (!el.isConnected) return clearInterval(t);
    if (inv.expira_la) {
      const s = Math.ceil((inv.expira_la - (Date.now() + dif)) / 1000);
      if (s <= 0) return inchide();
      ceas.textContent = `Mai ai ${s} secunde să accepți`;
    }
  }, 500);
  document.body.append(el);
  if (!inv.reia) Kooli.spuneText(`${inv.cu.first_name} te provoacă la un duel live! Accepți?`).catch?.(() => {});
}

// =================================================================== ⚔️ duelul live părinte–copil (același cont, două telefoane)
// Telefonul părintelui ține tokenul duelului (în memorie și în sessionStorage, ca să nu-l piardă la o reîncărcare);
// după el serverul știe că acel telefon e „părintele”. Celălalt telefon joacă drept copilul ales pe el, ca peste tot.
const TOK_DUEL = 'je_duel_parinte';
const tokenuriDuel = (() => {
  try {
    return JSON.parse(sessionStorage.getItem(TOK_DUEL) || '{}');
  } catch {
    return {};
  }
})();
function tinTokenul(id, t) {
  tokenuriDuel[id] = t;
  try {
    sessionStorage.setItem(TOK_DUEL, JSON.stringify(tokenuriDuel));
  } catch {}
}
const copilDupaId = (id) => EU?.copii.find((x) => x.id === id);
const LIVE_CU = { Mama: 'ei', Tata: 'lui', Bunica: 'ei', Bunicul: 'lui' }; // cu cine din familie se poate juca live
/** Duelul de pe telefonul părintelui (cu tokenul duelului). */
const duelPeTelefonulParintelui = (c, id, t, inapoi) => ({
  cere: (act = '', body) => api(`/duel-parinte/${id}${act}${body ? '' : `?t=${encodeURIComponent(t)}`}`, body && { ...body, t }),
  inapoi,
  inapoiText: '← Înapoi',
  citeste: false,
  inca: () => cerePin(() => duelParinteAlege(c)),
});
/** Duelul cu părintele, de pe telefonul copilului. */
const duelCuParintele = (c, id) => ({
  cere: (act = '', body) => api(`/copii/${c.id}/duel-parinte/${id}${act}`, body),
  inapoi: () => joacaEcran(c),
  inapoiText: '🎮 La joacă',
  citeste: true,
  inca: (st) => duelParinteCopil(c, { nume: st.cu.first_name, ic: st.cu.ic }),
});
/** Unde se întoarce telefonul părintelui după un duel acceptat din invitație: unde era. */
function revinoAici() {
  const aici = ascult?.id ? copilDupaId(ascult.id) : null;
  return aici ? () => acasa(aici) : () => (EU?.zona ? zonaParinte() : cineInvata());
}
/** Alegerea domeniului (ca la duelul cu prietenul). */
function ecranDomeniiDuel({ bara, ic, text, scor, info, alege, adult = false }) {
  const mesaj = h('div', {});
  if (adult) ecranAdult = true;
  pagina(bara, card(
    h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, ic), h('h1', {}, adult ? 'Alegeți domeniul' : 'Alege domeniul!'), h('p', { class: 'f-sub' }, `${text} Câștigă cine are mai multe corecte; la egalitate, cine e mai rapid.`),
      h('p', { class: 'f-mic' }, `${info.n} întrebări de ${NUME_CLASA[info.clasa] || `clasa ${info.clasa}`}, ${info.sec} secunde fiecare.`), scor ? h('p', { class: 'f-mic' }, scor) : null),
    mesaj,
    h('div', { class: 'f-domenii' }, info.domenii.map((dom) => {
      const b = h('button', { class: 'f-domeniu', onclick: async () => {
        b.disabled = true;
        try {
          await alege(dom);
        } catch (e) {
          b.disabled = false;
          mesaj.replaceChildren(eroare(e.message));
        }
      } }, h('span', { class: 'ic' }, dom.icon), h('b', {}, dom.nume));
      return b;
    })),
  ));
  if (!adult) introJoc('duel');
}
/** Zona părintelui: „⚔️ Provoacă-l pe … la duel”: părintele alege domeniul și trimite invitația pe telefonul copilului. */
async function duelParinteAlege(c) {
  opresteAscultarea();
  let info;
  try {
    info = await api(`/duel-parinte/copil/${c.id}`);
  } catch (e) {
    if (e.status === 403) return (EU.zona = false), cerePin(() => duelParinteAlege(c));
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => zonaParinte() }, '← Zona părintelui'))));
  }
  const lui = c.gender === 'F' ? 'ei' : 'lui';
  const s = info.scor;
  ecranDomeniiDuel({
    adult: true,
    bara: h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => zonaParinte() }, '←'), h('div', { class: 'nume' }, `⚔️ Duel live cu ${c.first_name}`, h('small', {}, 'Fiecare pe telefonul lui'))),
    ic: '⚔️',
    text: `Dumneavoastră jucați pe telefonul dumneavoastră, ${c.first_name} pe al ${lui}: pe telefonul ${lui} să fie deschisă aplicația sKOOLplay, în contul familiei, pe profilul ${lui}. Invitația apare acolo oriunde ar fi; după ce acceptă, răspundeți deodată la aceleași întrebări.`,
    scor: s.jucate ? `Scorul vostru: ${c.first_name} ${s.copil} – ${s.parinte} părinții` : null,
    info,
    alege: async (dom) => {
      const r = await api('/duel-parinte', { copil: c.id, domeniu: dom.id });
      tinTokenul(r.id, r.token);
      duelLive(c, r.id, duelPeTelefonulParintelui(c, r.id, r.token, () => zonaParinte()));
    },
  });
}
/** Copilul: „👪 Cu mama sau tata” → „📱 Pe telefoane diferite (live)”. */
async function duelParinteCopil(c, partener) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let info;
  try {
    info = await api(`/copii/${c.id}/duel-parinte`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => joacaCuCine(c) }, '← Înapoi'))));
  }
  const s = info.scor;
  const al = LIVE_CU[partener.nume] || 'lui';
  ecranDomeniiDuel({
    bara: h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => (LIVE_CU[partener.nume] ? familieCeJucam(c, partener) : joacaCuCine(c)) }, '←'), h('div', { class: 'nume' }, `${partener.ic || '👪'} Duel live cu ${partener.nume}`, h('small', {}, 'Pe telefoane diferite'))),
    ic: '📱',
    text: `Tu joci pe telefonul tău, ${partener.nume} pe al ${al}, cu aplicația sKOOLplay deschisă în contul familiei. Invitația apare acolo; după ce acceptă, răspundeți deodată la aceleași întrebări.`,
    scor: s.jucate ? `Scorul cu părinții: tu ${s.copil} – ${s.parinte}` : null,
    info,
    alege: async (dom) => {
      const r = await api(`/copii/${c.id}/duel-parinte`, { domeniu: dom.id, cine: partener.nume });
      duelLive(c, r.id, duelCuParintele(c, r.id));
    },
  });
}
/** Invitațiile duelului cu părintele, pe orice ecran al aplicației familiei (pe telefonul copilului și al părintelui). */
let ascultFam = null;
function ascultaFamilia() {
  if (ascultFam) return;
  const vazute = new Set();
  const ocupat = () => document.hidden || document.body.classList.contains('duel-live-deschis') || document.body.classList.contains('joc-clasic-deschis') || !!document.querySelector('.f-invitatie');
  const tic = async () => {
    if (!EU?.parinte || ocupat()) return;
    const aici = ascult?.id || null; // copilul ales pe telefonul ăsta (niciunul: „Cine învață azi?”, zona părintelui)
    let d;
    try {
      d = await api(`/duel-parinte${aici ? `?copil=${aici}` : ''}`);
    } catch {
      return;
    }
    if (!ascultFam || ocupat()) return;
    const dif = d.acum - Date.now();
    const c = aici ? copilDupaId(aici) : null;
    const laCopil = c && d.pentru_copil.find((x) => !tokenuriDuel[x.id] && !vazute.has(`c${x.id}`));
    const laParinte = d.pentru_parinte.find((x) => !vazute.has(`p${x.id}`) && copilDupaId(x.copil));
    const reiaParinte = d.in_joc.find((x) => tokenuriDuel[x.id] && !vazute.has(`r${x.id}`) && copilDupaId(x.copil));
    const reiaCopil = c && d.copil_in_joc && !tokenuriDuel[d.copil_in_joc] && !vazute.has(`r${d.copil_in_joc}`) ? d.copil_in_joc : null;
    if (laCopil) {
      vazute.add(`c${laCopil.id}`);
      invitatieDuelFamilie({
        fata: fataDuel(laCopil.cu, 52), titlu: `${laCopil.cu.ic} ${laCopil.cu.first_name} te provoacă la duel!`, sub: `⚡ Live, fiecare pe telefonul lui · ${laCopil.domeniu.icon} ${laCopil.domeniu.nume}`,
        expira_la: laCopil.expira_la, dif, rostit: `${laCopil.cu.first_name === 'Mama/Tata' ? 'Mama sau tata' : laCopil.cu.first_name} te provoacă la un duel live! Accepți?`,
        accepta: () => api(`/copii/${c.id}/duel-parinte/${laCopil.id}/accept`, {}).then(() => duelLive(c, laCopil.id, duelCuParintele(c, laCopil.id))),
        refuza: () => api(`/copii/${c.id}/duel-parinte/${laCopil.id}/refuz`, {}),
      });
    } else if (laParinte) {
      vazute.add(`p${laParinte.id}`);
      const copil = copilDupaId(laParinte.copil);
      const inapoi = revinoAici();
      invitatieDuelFamilie({
        fata: mic(laParinte.cu, 52), titlu: `⚡ ${laParinte.cu.first_name} te provoacă la duel live!`, sub: `${laParinte.ic} Pentru ${laParinte.pentru} · ${laParinte.domeniu.icon} ${laParinte.domeniu.nume}`,
        expira_la: laParinte.expira_la, dif,
        accepta: () => api(`/duel-parinte/${laParinte.id}/accept`, {}).then((r) => {
          tinTokenul(r.id, r.token);
          duelLive(copil, r.id, duelPeTelefonulParintelui(copil, r.id, r.token, inapoi));
        }),
        refuza: () => api(`/duel-parinte/${laParinte.id}/refuz`, {}),
      });
    } else if (reiaParinte || reiaCopil) {
      const did = reiaParinte ? reiaParinte.id : reiaCopil;
      vazute.add(`r${did}`);
      const copil = reiaParinte ? copilDupaId(reiaParinte.copil) : c;
      const inapoi = revinoAici();
      invitatieDuelFamilie({
        fata: h('div', { class: 'ic' }, '⚡'), titlu: 'Ai un duel live început!', sub: reiaParinte ? `${copil.first_name} te așteaptă.` : 'Te așteaptă cineva din familie.', reia: true,
        accepta: async () => duelLive(copil, did, reiaParinte ? duelPeTelefonulParintelui(copil, did, tokenuriDuel[did], inapoi) : duelCuParintele(copil, did)),
      });
    }
  };
  ascultFam = { t: setInterval(tic, 4000) };
  tic();
}
function opresteFamilia() {
  if (ascultFam) clearInterval(ascultFam.t);
  ascultFam = null;
}
/** Fereastra mică de invitație (ca la invitația de la prieten), cu ceasul până expiră. */
function invitatieDuelFamilie({ fata, titlu, sub, expira_la, dif = 0, accepta, refuza, reia = false, rostit }) {
  const inchide = () => (clearInterval(t), el.remove());
  const ceas = h('small', {});
  const el = h('div', { class: 'f-invitatie familie', role: 'dialog' }, fata,
    h('div', { class: 'txt' }, h('b', {}, titlu), h('span', {}, sub), ceas),
    h('div', { class: 'btn' },
      h('button', { class: 'f-btn', onclick: () => {
        inchide();
        accepta().catch((e) => anunta(e.message));
      } }, reia ? '▶ Înapoi la duel' : '✅ Accept!'),
      h('button', { class: 'f-btn alb', onclick: () => (refuza?.().catch(() => {}), inchide()) }, reia ? '✖' : 'Nu acum')));
  const t = setInterval(() => {
    if (!el.isConnected) return clearInterval(t);
    if (expira_la) {
      const sec = Math.ceil((expira_la - (Date.now() + dif)) / 1000);
      if (sec <= 0) return inchide();
      ceas.textContent = `Mai ai ${sec} secunde să accepți`;
    }
  }, 500);
  document.body.append(el);
  if (rostit) Kooli.spuneText(rostit).catch?.(() => {});
}

async function duelJoc(c, id, joc) {
  if (!joc) {
    pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
    try {
      joc = await api(`/copii/${c.id}/duel/${id}`);
    } catch (e) {
      return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => comunitate(c, 'prieteni') }, '← Prieteni'))));
    }
  }
  let i = joc.urmatoarea || 0;
  let corecte = 0;
  let gata = false;
  const titlu = `⚔️ ${joc.domeniu.icon} ${joc.domeniu.nume}`;
  await api(`/copii/${c.id}/duel/${joc.id}/start`, {}).catch(() => {});
  function arata() {
    if (gata) return;
    const q = joc.intrebari[i];
    const k = i;
    let cardQ = null;
    let raspuns = false;
    let variante = [];
    const trimite = async (ales, btn) => {
      if (raspuns) return;
      raspuns = true;
      Kooli.cititor.opreste();
      variante.forEach((b) => (b.disabled = true));
      btn?.classList.add('ales');
      let r;
      try {
        r = await api(`/copii/${c.id}/duel/${joc.id}/raspuns`, { i: k, ales });
      } catch (e) {
        return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => comunitate(c, 'prieteni') }, '← Prieteni'))));
      }
      if (r.corect) corecte++;
      variante[r.raspuns]?.classList.add('bine');
      if (!r.corect) btn?.classList.add('rau');
      await new Promise((ok) => setTimeout(ok, 1000));
      if (r.gata) return (gata = true), duelRezultat(c, r.rezultat);
      i++;
      arata();
    };
    variante = q.choices.map((t, n) => h('button', { class: 'f-varianta', onclick: (e) => trimite(n, e.currentTarget) }, t));
    const bara = h('div', { class: 'f-timp' }, h('span', {}));
    pagina(
      h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, titlu, h('small', {}, `Duel cu ${joc.cu.first_name} · întrebarea ${i + 1} din ${joc.intrebari.length}`)), h('div', { class: 'dreapta' }, h('span', { class: 'f-pill' }, `✅ ${corecte}`))),
      (cardQ = card(bara, kooliCiteste(c, q, () => cardQ), etichetaLectie(q), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q),
        h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante))),
    );
    bara.firstChild.style.animation = `f-golire ${joc.sec}s linear forwards`;
    setTimeout(() => k === i && !raspuns && variante[0].isConnected && trimite(-1, null), joc.sec * 1000);
  }
  arata();
}
function duelRezultat(c, r) {
  const cu = r.cu.first_name;
  let ic, titlu, text;
  if (r.stare !== 'gata') [ic, titlu, text] = ['📨', `${r.eu.scor} din ${r.din} corecte!`, `Acum e rândul lui ${cu}. Rezultatul îl vezi la Prieteni, după ce joacă și ${cu}.`];
  else if (r.castigat === true) [ic, titlu, text] = ['🏆', 'Ai câștigat duelul!', `Tu ${r.eu.scor} – ${r.el.scor} ${cu}${r.eu.scor === r.el.scor ? ' (ai fost mai rapid!)' : ''}`];
  else if (r.castigat === 'egal') [ic, titlu, text] = ['🤝', 'Egalitate!', `Tu ${r.eu.scor} – ${r.el.scor} ${cu}, chiar și la timp!`];
  else [ic, titlu, text] = ['💪', `${cu} a câștigat de data asta`, `Tu ${r.eu.scor} – ${r.el.scor} ${cu}${r.eu.scor === r.el.scor ? ` (${cu} a fost mai rapid)` : ''}. Cere revanșa!`];
  const s = r.scor_total;
  pagina(card(
    h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, ic), h('h1', {}, titlu), h('p', { class: 'f-sub' }, text), h('p', { class: 'f-mic' }, `${r.domeniu.icon} ${r.domeniu.nume}`),
      s.jucate ? h('div', { class: 'f-scor' }, h('span', {}, 'Tu', h('b', {}, s.eu)), h('span', {}, 'dueluri câștigate'), h('span', {}, cu, h('b', {}, s.el))) : null),
    h('div', { class: 'f-rand-btn' },
      r.revansa ? h('button', { class: 'btn-mare', onclick: async () => {
        const du = await api(`/copii/${c.id}/dueluri`).catch(() => null);
        const info = du?.prieteni.find((x) => x.id === r.cu.id);
        info ? duelAlege(c, r.cu, { ...info, n: du.n }, 'rand') : comunitate(c, 'prieteni');
      } }, '🔁 Revanșa! Alege tu domeniul') : null,
      h('button', { class: r.revansa ? 'f-btn alb' : 'btn-mare', onclick: () => comunitate(c, 'prieteni') }, '👫 La prieteni')),
  ));
}

// =================================================================== chatul
const oraMesaj = (t) => new Date(t.replace(' ', 'T') + 'Z').toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
const ziMesaj = (t) => new Date(t.replace(' ', 'T') + 'Z').toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });
function bule(mesaje, { numeEu, numeEl, onRaport, parinte = false }) {
  let zi = '';
  const out = [];
  for (const m of mesaje) {
    const z = ziMesaj(m.cand);
    if (z !== zi) out.push(h('div', { class: 'f-chat-zi' }, (zi = z)));
    out.push(h('div', { class: `f-bula ${m.al_meu ? 'eu' : 'el'} ${m.blocat ? 'blocat' : ''}` },
      parinte ? h('small', { class: 'cine' }, m.al_meu ? numeEu : numeEl) : null,
      h('span', { class: 't', 'data-fara-traducere': '' }, m.text),
      h('small', { class: 'cand' }, oraMesaj(m.cand),
        m.blocat ? (parinte ? ` · 🚫 oprit de filtru (${m.motiv})` : ' · 🚫 nu a fost trimis') : '',
        m.raportat ? ' · 🚩 raportat' : ''),
      !m.al_meu && !m.raportat && onRaport ? h('button', { class: 'f-raport', title: 'Raportează mesajul', onclick: () => onRaport(m) }, '🚩') : null));
  }
  return out;
}

/** Ecranul de chat al copilului cu un prieten. */
async function chat(c, x) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  const lista = h('div', { class: 'f-chat-lista' });
  const jos = h('div', { class: 'f-chat-jos' });
  const mesaj = h('div', {});
  const greseala = (e) => mesaj.replaceChildren(eroare(e.message));
  const raporteaza = async (m) => {
    if (!(await intreaba(`Raportezi mesajul „${m.text}”?\n\nChatul cu ${x.first_name} se oprește, iar părinții voștri află. Un adult îl verifică.`))) return;
    try {
      await api(`/copii/${c.id}/chat/${x.id}/raporteaza`, { mesaj: m.id });
      mesaj.replaceChildren(h('div', { class: 'f-ok' }, 'Mulțumim că ne-ai spus! Un adult verifică mesajul. 💛'));
      await incarca();
    } catch (e) {
      greseala(e);
    }
  };
  const trimite = async (body, dupa) => {
    try {
      await api(`/copii/${c.id}/chat/${x.id}`, body);
      mesaj.replaceChildren();
      dupa?.();
    } catch (e) {
      greseala(e);
    }
    await incarca();
  };
  const compune = () => {
    if (!d.poate) return h('div', { class: `f-chat-inchis ${d.motiv === 'premium' ? 'premium' : ''}` }, d.text);
    const fraze = h('div', { class: 'f-fraze' }, d.fraze.map((f, i) => h('button', { onclick: () => trimite({ fraza: i }) }, f)));
    const emoji = h('div', { class: 'f-emoji' }, d.emoji.map((e) => h('button', { onclick: () => trimite({ emoji: e }) }, e)));
    if (d.mod !== 'text') return h('div', {}, fraze, emoji);
    const intrare = h('input', { maxLength: d.max, placeholder: `Scrie-i ${alCui(x.first_name, x.gender)}…`, enterKeyHint: 'send', autocomplete: 'off' });
    const f = h('form', { class: 'f-chat-form' }, intrare, h('button', { class: 'f-btn', type: 'submit' }, '➤'));
    f.onsubmit = (ev) => {
      ev.preventDefault();
      if (intrare.value.trim()) trimite({ text: intrare.value }, () => (intrare.value = ''));
    };
    return h('div', {}, fraze, emoji, f, h('p', { class: 'f-mic f-centru' }, '🛡️ Fără linkuri, numere de telefon, adrese sau cuvinte urâte. Părinții pot citi conversația.'));
  };
  let ultim = '';
  async function incarca(prima = false) {
    try {
      d = await api(`/copii/${c.id}/chat/${x.id}`);
    } catch (e) {
      return greseala(e);
    }
    const semn = JSON.stringify([d.mesaje.map((m) => [m.id, m.raportat]), d.poate, d.motiv]);
    if (semn === ultim && !prima) return;
    const schimbatJos = prima || JSON.parse(ultim || '[0,0,0]')[1] !== d.poate;
    ultim = semn;
    lista.replaceChildren(...(d.mesaje.length ? bule(d.mesaje, { onRaport: raporteaza }) : [h('p', { class: 'f-mic f-centru' }, `Spune-i ceva frumos ${alCui(x.first_name, x.gender)}! 👋`)]));
    if (schimbatJos) jos.replaceChildren(compune());
    lista.scrollTop = lista.scrollHeight;
  }
  pagina(
    h('div', { class: 'f-bara' },
      h('button', { class: 'btn-mic', onclick: () => comunitate(c, 'prieteni') }, '←'),
      mic(x, 40),
      h('div', { class: 'nume' }, x.first_name, h('small', {}, `Nivelul ${x.level}`))),
    card(lista, mesaj, jos),
  );
  await incarca(true);
  const t = setInterval(() => (lista.isConnected ? incarca() : clearInterval(t)), 5000);
}

/** Zona părintelui: pornește/oprește chatul și citește toate conversațiile copiilor. */
async function chatParinte(el) {
  let d;
  try {
    d = await api('/chat');
  } catch (e) {
    return el.replaceChildren(h('h2', {}, '💬 Chatul copiilor'), eroare(e.message));
  }
  const copil = (c) => {
    const comuta = h('label', { class: 'f-comutator' }, h('input', { type: 'checkbox', checked: !c.chat_oprit, onchange: async (e) => {
      try {
        await api(`/chat/${c.id}`, { oprit: !e.target.checked }, 'PUT');
        c.chat_oprit = !e.target.checked;
        const ok = h('small', { class: 'f-salvat', role: 'status' }, e.target.checked ? ' Salvat ✓ Chatul e pornit.' : ' Salvat ✓ Chatul e oprit.');
        e.target.closest('label')?.querySelector('.f-salvat')?.remove();
        e.target.closest('label')?.append(ok);
        setTimeout(() => ok.remove(), 3000);
      } catch (err) {
        e.target.checked = !e.target.checked;
        anunta(err.message);
      }
    } }), h('span', {}, `${c.first_name} poate folosi chatul`, h('small', {}, c.mod === 'text' ? 'De la clasa a II-a: fraze gata făcute, emoji și text scurt (filtrat).' : 'Pregătitoare și clasa I: doar fraze gata făcute și emoji.')));
    const conv = c.conversatii.map((v) => {
      const corp = h('div', { class: 'f-chat-lista parinte', hidden: true });
      return h('div', { class: 'f-conv' },
        h('button', { class: 'f-conv-cap', onclick: async () => {
          corp.hidden = !corp.hidden;
          if (!corp.hidden && !corp.childElementCount) {
            try {
              const m = await api(`/chat/${c.id}/${v.prieten.id}`);
              corp.replaceChildren(...bule(m.mesaje, { numeEu: c.first_name, numeEl: v.prieten.first_name, parinte: true }));
            } catch (e) {
              corp.replaceChildren(eroare(e.message));
            }
          }
        } },
          mic(v.prieten, 34),
          h('span', { class: 't' }, h('b', {}, `${c.first_name} și ${v.prieten.first_name}`), h('small', {}, `${v.total} mesaje${v.blocate ? ` · 🚫 ${v.blocate} oprite de filtru` : ''}${v.raportat ? ' · 🚩 raportat, chat oprit' : ''} · ultimul: ${v.ultim.al_lui ? '' : `${v.prieten.first_name}: `}„${v.ultim.text.slice(0, 40)}”`)),
          h('span', {}, '▾')),
        corp);
    });
    return h('div', { class: 'f-prieteni-copil' }, h('div', { class: 'f-copil-cap' }, mic(c, 40), h('b', {}, c.first_name)), comuta, conv.length ? conv : h('p', { class: 'f-mic' }, 'Nicio conversație încă.'));
  };
  el.replaceChildren(
    h('h2', {}, '💬 Chatul copiilor'),
    h('p', { class: 'f-mic' }, `Copiii pot vorbi doar cu prietenii aprobați, între ${d.ore.de_la}:00 și ${d.ore.pana_la}:00 (Premium). Linkurile, numerele, adresele, numele altor aplicații și cuvintele urâte sunt oprite, iar dumneavoastră sunteți anunțat. Aici puteți citi tot.`),
    ...d.copii.map(copil),
  );
}

// =================================================================== concursul național
const FAZE_K = {
  anuntat: 'Înscrieri deschise',
  calificare: 'Calificarea',
  dupa_calificare: 'Urmează semifinala',
  semifinala: 'Semifinala',
  dupa_semifinala: 'Urmează finala',
  finala: 'Finala',
  incheiat: 'Rezultatele',
};
const dataK = (d) => new Date(d.length === 10 ? `${d}T12:00:00` : d).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long' });
const oraK = (d) => new Date(d).toLocaleString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const timpK = (ms) => (ms >= 60000 ? `${Math.floor(ms / 60000)} min ${Math.round((ms % 60000) / 1000)} s` : `${Math.round(ms / 1000)} s`);

/** Pe harta copilului: un banner când e concurs (doar dacă e înscris sau se poate înscrie). */
function bannerConcurs(c) {
  const el = h('div', {});
  if (c.grade === 0) return el; // concursul e pentru clasele I–IV
  api(`/copii/${c.id}/concurs`).then((d) => {
    if (!d.concurs || (!d.inscris && !['anuntat', 'calificare'].includes(d.concurs.faza))) return;
    let text = FAZE_K[d.concurs.faza];
    if (d.inscris && d.concurs.faza === 'calificare') text = d.calificare.azi < d.incercari_pe_zi ? 'Setul de azi te așteaptă!' : `Punctajul tău: ${d.calificare.scor}`;
    if (d.inscris && d.concurs.faza === 'semifinala' && d.semifinala.calificat && !d.semifinala.facut) text = 'Semifinala a început! Intră acum!';
    if (d.inscris && d.concurs.faza === 'finala' && d.finala.calificat && !d.finala.facut) text = 'Finala a început! Intră acum!';
    el.replaceChildren(h('button', { class: 'f-concurs-banner', onclick: () => concursEcran(c) }, h('span', { class: 'ic' }, '🏆'), h('span', {}, h('b', {}, d.concurs.nume), h('small', {}, text)), h('span', {}, '›')));
  }).catch(() => {});
  return el;
}

async function concursEcran(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/concurs`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  const sus = h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '🏆 Concursul național', h('small', {}, d.concurs ? d.concurs.nume : '')), h('div', { class: 'dreapta' }, mic(c, 40)));
  if (!d.concurs) return pagina(sus, card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🏆'), h('h1', {}, 'Nicio ediție acum'), h('p', { class: 'f-sub' }, 'Îți spunem când începe următorul concurs!'))));
  const K = d.concurs;
  const mesaj = h('div', {});
  const pasi = [
    ['calificare', '1. Calificare', `${dataK(K.calif_start)} – ${dataK(K.calif_end)}`],
    ['semifinala', '2. Semifinala', dataK(K.semi_at)],
    ['finala', '3. Finala', dataK(K.finala_at)],
    ['incheiat', '4. Premii', '🎁'],
  ];
  const ordine = ['anuntat', 'calificare', 'dupa_calificare', 'semifinala', 'dupa_semifinala', 'finala', 'incheiat'];
  const idx = ordine.indexOf(K.faza);
  const timeline = h('div', { class: 'f-etape' }, pasi.map(([f, t, z]) => h('div', { class: `f-etapa ${ordine.indexOf(f) === idx ? 'acum' : ordine.indexOf(f) < idx ? 'gata' : ''}` }, h('b', {}, t), h('small', {}, z))));
  const porneste = async (antrenament = false) => {
    try {
      const r = await api(`/copii/${c.id}/concurs/start`, { antrenament });
      proba(c, r.incercare);
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  const corp = [];
  if (!d.inscris) {
    corp.push(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '📝'), h('h2', {}, 'Vrei să participi?'), h('p', { class: 'f-sub' }, ['anuntat', 'calificare'].includes(K.faza) ? 'Roagă-ți părintele să te înscrie, din zona părintelui (👪). Durează un minut!' : 'Înscrierile s-au încheiat. Te așteptăm la ediția următoare!')));
  } else if (d.descalificat) {
    corp.push(h('p', { class: 'f-sub f-centru' }, 'Participarea ta la această ediție a fost oprită. Părinții tăi au mai multe detalii.'));
  } else {
    const Q = d.calificare;
    if (K.faza === 'anuntat') corp.push(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⏳'), h('h2', {}, 'Ești înscris!'), h('p', { class: 'f-sub' }, `Calificarea începe pe ${dataK(K.calif_start)}. Până atunci, exersează pe hartă!`)));
    if (K.faza === 'calificare') {
      corp.push(h('div', { class: 'f-scoruri' },
        h('div', {}, h('b', {}, Q.scor), h('small', {}, `puncte (cele mai bune ${K.zile} zile)`)),
        h('div', {}, h('b', {}, Q.loc ? `${Q.loc}` : '–'), h('small', {}, `locul, din ${Q.din}`)),
        h('div', {}, h('b', {}, Q.zile), h('small', {}, 'zile jucate'))));
      corp.push(h('p', { class: 'f-mic f-centru' }, `Primii 10% merg în semifinală (acum: primii ${Q.locuri}). Câte un set de 10 întrebări pe zi; contează cele mai bune ${K.zile} zile.`));
      corp.push(Q.azi < d.incercari_pe_zi
        ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => porneste() }, `▶ Setul de azi${d.incercari_pe_zi > 1 ? ` (${Q.azi + 1}/${d.incercari_pe_zi})` : ''}`))
        : h('div', { class: 'f-ok' }, '✅ Ai jucat azi. Revino mâine pentru un set nou!'));
    }
    if (K.faza === 'dupa_calificare' || ((K.faza === 'semifinala' || K.faza === 'dupa_semifinala') && !d.semifinala.calificat))
      corp.push(Q.calificat
        ? h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🎉'), h('h2', {}, 'Te-ai calificat în semifinală!'), h('p', { class: 'f-sub' }, `Semifinala: ${oraK(K.semi_at)}. Ai ${K.start_min} minute să intri, apoi 20 de minute pentru 20 de întrebări.`))
        : h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '💪'), h('h2', {}, 'Ai terminat calificarea!'), h('p', { class: 'f-sub' }, `Ai strâns ${Q.scor} puncte${Q.loc ? ` (locul ${Q.loc} din ${Q.din})` : ''}. De data asta nu a fost destul pentru semifinală, dar la ediția următoare poți reuși!`)));
    const proba2 = (f, D, ora, titlu) => {
      if (!D.calificat) return;
      if (K.faza === f && !D.facut) corp.push(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⏱️'), h('h2', {}, `${titlu} a început!`), h('p', { class: 'f-sub' }, '20 de întrebări, 20 de minute. Toți copiii din clasa ta au aceleași întrebări. Succes!'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => porneste() }, `▶ Începe ${titlu.toLowerCase()}`))));
      else if (D.facut) corp.push(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, D.loc && D.loc <= 3 && K.faza === 'incheiat' && f === 'finala' ? ['🥇', '🥈', '🥉'][D.loc - 1] : '✅'), h('h2', {}, `${titlu}: ${D.scor ?? 0} din 20`), h('p', { class: 'f-sub' }, D.loc ? `Locul ${D.loc} din ${D.din} · ${timpK(D.timp)}` : 'Rezultatul apare în câteva minute.')));
      else if (ordine.indexOf(K.faza) < ordine.indexOf(f)) corp.push(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '📅'), h('h2', {}, f === 'finala' ? '🎉 Ești în finală!' : 'Ești în semifinală!'), h('p', { class: 'f-sub' }, `${titlu}: ${oraK(ora)}. Ai ${K.start_min} minute să intri.`)));
    };
    proba2('semifinala', d.semifinala, K.semi_at, 'Semifinala');
    if (d.semifinala.facut && d.semifinala.finalist === false) corp.push(h('p', { class: 'f-sub f-centru' }, 'Nu ai intrat în finală de data asta, dar ai ajuns în semifinală. Bravo! 🎖️'));
    proba2('finala', d.finala, K.finala_at, 'Finala');
    if (K.faza === 'incheiat' && d.finala.facut) corp.push(h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn albastru', onclick: () => diploma(c, d) }, '🖨️ Diploma mea')));
    if (K.faza !== 'incheiat' && d.premium)
      corp.push(h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => porneste(true) }, '🎯 Antrenament (nu se punctează)')));
  }
  const cl = d.clasament;
  const clasament = cl && cl.top.length
    ? card(h('h2', {}, `📊 Clasament – ${FAZE_K[cl.faza] || cl.faza}, ${CLASE[d.grade]}`),
      h('div', { class: 'f-clasament' }, cl.top.map((r) => h('div', { class: `f-loc ${r.eu ? 'eu' : ''}` }, h('span', { class: 'nr' }, r.loc <= 3 ? ['🥇', '🥈', '🥉'][r.loc - 1] : r.loc), mic(r, 30), h('span', { class: 'n' }, r.nume, h('small', {}, ` ${r.oras}`)), h('b', {}, `${r.scor} p`))),
        cl.eu && !cl.top.some((r) => r.eu) ? [h('div', { class: 'f-zona' }, '…'), h('div', { class: 'f-loc eu' }, h('span', { class: 'nr' }, cl.eu.loc), mic(c, 30), h('span', { class: 'n' }, 'Tu'), h('b', {}, `${cl.eu.scor} p`))] : null))
    : null;
  const premii = K.parteneri.length ? card(h('h2', {}, '🎁 Premii și parteneri'), h('div', { class: 'f-parteneri' }, K.parteneri.map((p) => h('div', { class: 'f-partener' }, p.logo ? h('img', { src: p.logo, alt: '' }) : h('span', { class: 'ic' }, '🤝'), h('div', {}, h('b', {}, p.nume), p.premiu ? h('small', {}, p.premiu) : null)))), h('p', { class: 'f-mic' }, 'Locurile 1–3 din fiecare clasă primesc premiile. Finaliștii primesc diplomă, toți participanții o insignă.')) : null;
  const scoli = d.scoli?.length ? card(h('h2', {}, '🏫 Școlile cu cei mai mulți ' + (idx > 1 ? 'semifinaliști' : 'participanți')), d.scoli.map((x, i) => h('div', { class: 'f-loc' }, h('span', { class: 'nr' }, i + 1), h('span', { class: 'n' }, x.nume, x.oras ? h('small', {}, ` ${x.oras}`) : null), h('b', {}, x.n)))) : null;
  pagina(sus, card(h('h1', { class: 'f-centru' }, K.nume), timeline, mesaj, ...corp), clasament, premii, scoli);
}

/** Proba: o întrebare pe ecran, cu timpul rămas. Răspunsurile se trimit pe rând și se corectează pe server. */
function proba(c, inc) {
  const decalaj = Date.parse(inc.acum) - Date.now(); // ceasul telefonului poate fi greșit
  const sfarsit = Date.parse(inc.ends_at) - decalaj;
  const titlu = { calificare: 'Calificare', antrenament: '🎯 Antrenament', semifinala: 'Semifinala', finala: 'Finala' }[inc.faza];
  let i = 0;
  while (inc.raspunsuri[i] != null) i++;
  let ceas = null;
  let liveEl = h('div', {});
  let gataDeja = false;
  const termina = async () => {
    if (gataDeja) return;
    gataDeja = true;
    clearInterval(ceas);
    pagina(card(h('p', { class: 'f-centru' }, 'Se salvează…')));
    try {
      rezultatProba(c, inc, await api(`/copii/${c.id}/concurs/gata`, { incercare: inc.id }));
    } catch (e) {
      gataDeja = false;
      pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: termina }, 'Încearcă din nou'))));
    }
  };
  const bara = h('div', { class: 'f-timp' }, h('span', {}));
  const ramas = h('b', {});
  function arata() {
    if (i >= inc.intrebari.length) return termina();
    const q = inc.intrebari[i];
    const inceput = Date.now();
    let cardQ = null;
    const variante = q.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async (e) => {
      variante.forEach((b) => (b.disabled = true));
      e.currentTarget.classList.add('ales');
      try {
        const r = await api(`/copii/${c.id}/concurs/raspuns`, { incercare: inc.id, i, ales: k });
        if (r.corect != null) {
          variante[r.corectIndex].classList.add('bine');
          if (!r.corect) e.currentTarget.classList.add('rau');
          await new Promise((ok) => setTimeout(ok, 900));
        }
        if (r.live) liveEl = liveFinala(r.live);
      } catch (err) {
        if (/Timpul/.test(err.message)) return termina();
      }
      i++;
      arata();
    } }, t));
    pagina(
      h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, titlu, h('small', {}, `Întrebarea ${i + 1} din ${inc.intrebari.length}`)), h('div', { class: 'dreapta' }, h('span', { class: 'f-pill timp' }, '⏱️ ', ramas))),
      (cardQ = card(bara, kooliCiteste(c, q, () => cardQ), etichetaLectie(q), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q), h('div', { class: 'f-variante' }, variante))),
      inc.faza === 'finala' ? liveEl : null,
    );
    // la calificare și antrenament: 30 de secunde pe întrebare, apoi trecem mai departe
    if (inc.sec_pe_intrebare) {
      const k = i;
      setTimeout(() => k === i && !gataDeja && variante[0].isConnected && (i++, arata()), inc.sec_pe_intrebare * 1000);
      bara.firstChild.style.animation = `f-golire ${inc.sec_pe_intrebare}s linear forwards`;
    } else bara.hidden = true;
    void inceput;
  }
  const tic = () => {
    const ms = sfarsit - Date.now();
    if (ms <= 0) return termina();
    ramas.textContent = `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')}`;
  };
  ceas = setInterval(tic, 500);
  tic();
  arata();
}
function liveFinala(l) {
  return card(h('h3', { class: 'f-h3' }, `📡 Clasament live · ești pe locul ${l.loc} din ${l.din}`), h('div', { class: 'f-clasament' }, l.top.map((r) => h('div', { class: `f-loc ${r.eu ? 'eu' : ''}` }, h('span', { class: 'nr' }, r.loc), h('span', { class: 'n' }, r.nume, h('small', {}, ` ${r.oras}`)), h('b', {}, `${r.corecte} ✓`)))));
}
function rezultatProba(c, inc, r) {
  const bravo = r.corecte >= r.total * 0.8 ? '🌟' : r.corecte >= r.total / 2 ? '👏' : '💪';
  pagina(card(
    h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, bravo), h('h1', {}, `${r.corecte} din ${r.total} corecte`), h('p', { class: 'f-sub' }, `Timp: ${timpK(r.timp_ms || 0)}`),
      inc.faza === 'calificare' ? h('p', { class: 'f-sub' }, 'Punctajul se adună la calificare. Revino mâine pentru un set nou!') : null,
      ['semifinala', 'finala'].includes(inc.faza) ? h('p', { class: 'f-sub' }, 'Rezultatele finale apar după ce termină toți copiii. Bravo că ai participat!') : null),
    r.recap ? h('div', { class: 'f-recap' }, r.recap.map((q) => h('div', { class: `f-recap-rand ${q.bine ? 'bine' : 'rau'}` }, h('span', {}, q.bine ? '✅' : '❌'), h('span', {}, `${q.visual ? `${q.visual} ` : ''}${q.prompt}`, h('small', {}, q.bine ? q.corect : `${q.ales ? `Ai ales: ${q.ales} · ` : 'Fără răspuns · '}Corect: ${q.corect}`))))) : null,
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => concursEcran(c) }, '🏆 Înapoi la concurs')),
  ));
}
function diploma(c, d) {
  const F = d.finala;
  const titlu = F.loc && F.loc <= 3 ? `Locul ${['I', 'al II-lea', 'al III-lea'][F.loc - 1]}` : 'Finalist';
  const foaie = h('div', { class: 'f-tipar f-diploma' },
    h('div', { class: 'cadru' },
      h('div', { class: 'sigla' }, h('img', { src: '/img/logo/skoolplay.webp', alt: 'sKOOLplay' })),
      h('h1', {}, 'DIPLOMĂ'),
      h('p', {}, 'se acordă elevului / elevei'),
      h('h2', {}, c.first_name),
      h('p', {}, `pentru ${titlu.toLowerCase().startsWith('locul') ? `obținerea ${titlu === 'Locul I' ? 'locului I' : titlu.replace('Locul', 'locului')}` : 'calificarea în finală'} la`),
      h('h3', {}, d.concurs.nume),
      h('p', {}, `${CLASE[d.grade]} · ${F.scor} din 20 de răspunsuri corecte`),
      h('p', { class: 'mic' }, `sKOOLplay · ${new Date(d.concurs.finala_at).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })}`)));
  document.querySelector('.f-tipar')?.remove();
  document.body.append(foaie);
  window.print();
}

/** Zona părintelui: înscrierea la concurs și, pentru câștigători, datele pentru premiu. */
async function concursParinte(el) {
  let d;
  try {
    d = await api('/concurs');
  } catch {
    return;
  }
  if (!d.concurs) return el.replaceChildren();
  const K = d.concurs;
  const deschis = ['anuntat', 'calificare'].includes(K.faza);
  const mesaj = h('div', {});
  const copil = (x) => {
    if (x.premiu) {
      if (x.premiu.confirmat) return h('div', { class: 'f-ok' }, `🏆 ${x.first_name} a luat locul ${x.premiu.loc}! Datele pentru premiu au fost trimise. Vă contactăm noi.`);
      const f = h('form', { class: 'f-form' },
        h('p', {}, h('b', {}, `🏆 Felicitări! ${x.first_name} a luat locul ${x.premiu.loc}!`), ' Ca să primiți premiul, completați datele:'),
        h('label', {}, 'Numele complet al copilului', h('input', { name: 'nume_complet', required: true, maxLength: 100 })),
        h('label', {}, 'Telefonul părintelui', h('input', { name: 'telefon', required: true, maxLength: 30, inputMode: 'tel' })),
        h('label', {}, 'Adresa pentru premiu', h('input', { name: 'adresa', required: true, maxLength: 300 })),
        h('button', { class: 'f-btn', type: 'submit' }, 'Trimite datele'));
      f.onsubmit = async (ev) => {
        ev.preventDefault();
        try {
          await api('/concurs/contact', { copil: x.id, ...Object.fromEntries(new FormData(f)) });
          concursParinte(el);
        } catch (e) {
          mesaj.replaceChildren(eroare(e.message));
        }
      };
      return f;
    }
    if (x.inscris) return h('div', { class: 'f-prieten' }, mic(x, 34), h('span', { class: 'n' }, x.first_name), h('small', { class: 'f-trimis' }, `✓ Înscris${x.gender === 'F' ? 'ă' : ''} · ${x.oras}`));
    if (!deschis || !x.grade || x.grade > 4) return null;
    const f = h('form', { class: 'f-concurs-form' },
      h('div', { class: 'f-prieten' }, mic(x, 34), h('span', { class: 'n' }, x.first_name)),
      h('input', { name: 'oras', required: true, maxLength: 60, placeholder: 'Orașul (apare în clasament)' }),
      h('label', { class: 'f-acord' }, h('input', { type: 'checkbox', name: 'acord', required: true }), 'Sunt de acord cu regulamentul și ca prenumele, inițiala și orașul copilului să apară în clasament.'),
      h('button', { class: 'f-btn', type: 'submit' }, `Înscrie-l${x.gender === 'F' ? 'o' : ''} pe ${x.first_name}`));
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      try {
        await api('/concurs/inscriere', { copil: x.id, oras: new FormData(f).get('oras'), acord: true });
        concursParinte(el);
      } catch (e) {
        mesaj.replaceChildren(eroare(e.message));
      }
    };
    return f;
  };
  el.replaceChildren(card(
    h('h2', {}, `🏆 ${K.nume}`),
    h('p', { class: 'f-mic' }, `Calificare: ${dataK(K.calif_start)} – ${dataK(K.calif_end)} (online, câte 10 întrebări pe zi, la Matematică și Română). Semifinala: ${oraK(K.semi_at)}. Finala: ${oraK(K.finala_at)}. Participarea este gratuită; cu Premium copilul are 2 încercări pe zi la calificare și seturi de antrenament.`),
    K.parteneri.length ? h('p', { class: 'f-mic' }, h('b', {}, '🎁 Premii: '), K.parteneri.map((p) => `${p.nume}${p.premiu ? ` (${p.premiu})` : ''}`).join(' · ')) : null,
    K.regulament ? h('details', {}, h('summary', {}, 'Regulamentul'), h('p', { class: 'f-mic', style: { whiteSpace: 'pre-wrap' } }, K.regulament)) : null,
    mesaj,
    h('div', { class: 'f-prieteni-copil' }, d.copii.map(copil)),
  ));
}

// =================================================================== Premium
const lei = (bani) => `${(bani / 100).toLocaleString('ro-RO', { minimumFractionDigits: bani % 100 ? 2 : 0, maximumFractionDigits: 2 })} lei`;
const dataRo = (iso) => new Date(iso).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });
// Ce e diferit între planuri (aceleași valori ca pe server: limita pe zi, fișe, chat, concurs, mina, magazin, animăluțe, traseu, garderoba)
const comparatiePlanuri = () => [
  ['⏱️ Timp pe zi', `${min(EU.limita)} minute de copil`, 'Fără limită, sau cât alegeți voi'],
  ['🗺️ Lecțiile', 'Pe rând, în ordinea programei', 'Și în ce ordine vreți voi'],
  ['📝 Fișe de lucru', 'Una pe săptămână', 'Toate, pe tabletă sau tipărite'],
  ['📝 Antrenament pentru Evaluarea Națională (a II-a, a IV-a)', 'Primul test din fiecare probă', 'Toate testele (4 pe probă)'],
  ['💬 Chat cu prietenii aprobați', '—', 'Între 8:00 și 20:00, cu filtru'],
  ['🤝 Țelul comun al săptămânii cu un prieten', '—', '✓'],
  ['🏆 Concursul', 'O încercare pe zi', 'Două pe zi și seturi de antrenament'],
  ['🎮 Bănuți din întrebările jocurilor', 'Până la 10 pe zi', 'Până la 30 pe zi'],
  ['⛏️ Mina din Lumea Cuburilor', '15 răspunsuri cu cuburi pe zi', '80 pe zi'],
  ['🏪 Magazinul meu', '15 clienți pe zi', '60 pe zi și Magazinul de jucării'],
  ['🥚 Animăluțele mele', 'Un ou la 3 lecții', 'Un ou la 2 lecții și mai multă hrană'],
  ['🔴 Traseul cu obstacole', 'Ușor și Mediu', 'Și traseul Greu'],
  ['👕 Garderoba', 'Toate hainele obișnuite', 'Și 5 obiecte speciale'],
];
function tabelPlanuri() {
  return h('div', { class: 'f-comparatie' },
    h('p', { class: 'f-mic' }, '📚 Toate lecțiile, poveștile, Muzeul, Școala de șah și jocurile sunt și în planul gratuit, în limita de timp pe zi. Premium adaugă timp și câteva lucruri în plus:'),
    h('table', {},
      h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Gratuit'), h('th', { class: 'premium' }, '⭐ Premium'))),
      h('tbody', {}, comparatiePlanuri().map(([ce, g, p]) => h('tr', {}, h('th', { scope: 'row' }, ce), h('td', {}, g), h('td', { class: 'premium' }, p))))),
    h('p', { class: 'f-mic' }, EU.parinte?.plan?.promotie === false
      ? 'Premium se alege pe copil; pentru frați: al doilea copil −25%, al treilea și următorii −40%. Fără reclame în ambele planuri.'
      : 'Premium se alege pe copil: fiecare copil are abonamentul lui. Fără reclame în ambele planuri.'));
}
// 🎒 Puntea cu after-school-ul: copilul de la centru (linkul de pe bilet sau butonul de pe pagina centrului) și codul centrului
const CHEIE_CENTRU = 'je_centru';
function centruDeLegat() {
  try { return sessionStorage.getItem(CHEIE_CENTRU); } catch { return null; }
}
function uitaCentru() {
  try { sessionStorage.removeItem(CHEIE_CENTRU); } catch {}
}
/** Formularul „Leagă-l cu linkul de la after-school”: întâi linkul, apoi confirmarea. */
function formCentru() {
  const loc = h('div', {});
  const f = h('form', { class: 'f-form' },
    h('label', {}, 'Linkul copilului, primit de la after-school (e și pe bilet)', h('input', { name: 'link', required: true, placeholder: 'https://…/after-school/p/…', autocomplete: 'off' })),
    h('button', { class: 'f-btn albastru', type: 'submit' }, '🎒 Mai departe'));
  f.onsubmit = (ev) => {
    ev.preventDefault();
    loc.replaceChildren(legareCentru(new FormData(f).get('link'), false));
  };
  return h('div', {}, f, loc);
}
/** Cardul de legare: al cui e linkul, cu ce copil din cont îl legăm (sau unul nou, cu clasa de la centru). */
function legareCentru(link, sus) {
  if (!link) return null;
  const loc = h('div', {}, h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…'));
  const gata = () => { if (sus) uitaCentru(); };
  api('/copii/nou/leaga-centru', { link, doar_verifica: 1 }).then((v) => {
    const mari = EU.copii.filter((c) => !esteMic(c));
    // ⚠️ bifat dinainte doar copilul cu același prenume (testarea v139: un frate primea raportul altui copil)
    const acelasi = (c) => String(c.first_name || '').trim().toLowerCase() === String(v.copil.prenume || '').trim().toLowerCase();
    const potrivit = mari.find(acelasi);
    const alege = h('div', { class: 'f-alege' },
      ...mari.map((c) => h('label', {}, h('input', { type: 'radio', name: 'cine', value: c.id, checked: c === potrivit }), h('span', {}, `Este ${c.first_name}`, h('small', {}, `${CLASE[c.grade]} în aplicație`)))),
      h('label', {}, h('input', { type: 'radio', name: 'cine', value: 'nou', checked: !mari.length }), h('span', {}, `Adaugă-l/o pe ${v.copil.prenume} ca un copil nou`, h('small', {}, `cu clasa de la after-school${v.copil.clasa ? ` (${v.copil.clasa})` : ''}`))));
    const gen = h('div', { class: 'f-gen' }, h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'F' }), '👧 Fată'), h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'M' }), '👦 Băiat'));
    const err = h('div', {});
    const f = h('form', { class: 'f-form' }, alege, gen, err,
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', type: 'submit' }, '🔗 Leagă'), sus ? h('button', { class: 'f-btn alb', type: 'button', onclick: () => (uitaCentru(), loc.closest('.f-card')?.remove()) }, 'Nu acum') : null));
    const arataGen = () => { gen.style.display = new FormData(f).get('cine') === 'nou' ? '' : 'none'; };
    f.onchange = arataGen;
    arataGen();
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      const d = new FormData(f);
      const cine = d.get('cine');
      if (!cine) { err.replaceChildren(eroare(`Alegeți cine este ${v.copil.prenume}: unul dintre copiii din cont sau un copil nou.`)); return; }
      const ales = mari.find((c) => String(c.id) === String(cine));
      if (ales && !acelasi(ales) && !(await intreaba(`⚠️ La after-school copilul se numește ${v.copil.prenume}, iar în aplicație ${ales.first_name}. E același copil? Dacă nu, apăsați „Anulează” și alegeți „copil nou”.`, { da: 'Da, e același copil', nu: 'Anulează' }))) return;
      const btn = f.querySelector('button[type=submit]');
      btn.disabled = true;
      try {
        const r = await api(`/copii/${cine}/leaga-centru`, { link, gender: d.get('gender') || undefined });
        gata();
        zonaParinte(`🎒 Gata! ${r.copil.first_name} e legat${r.copil.gender === 'F' ? 'ă' : ''} de ${r.centru}: raportul de seară apare la copil, în zona părintelui.`
          + (r.premium ? ` 🎁 Cu codul after-school-ului ați primit ${r.premium.zile} de zile de Premium, până pe ${dataRo(r.premium.premium_until)}. Fără card: la final nu se plătește nimic.` : ''));
      } catch (e) {
        btn.disabled = false;
        err.replaceChildren(eroare(e.message));
      }
    };
    loc.replaceChildren(...[
      h('p', {}, `Linkul este pentru ${v.copil.prenume}${v.copil.initiala ? ` ${v.copil.initiala}.` : ''}${v.copil.clasa ? `, ${v.copil.clasa}` : ''}, ${v.copil.grupa || 'after-school'} · ${v.copil.centru}.`),
      v.zile ? h('p', { class: 'f-ok' }, `🎁 La legare primiți și ${v.zile} de zile de Premium din partea after-school-ului, fără card.`) : null,
      h('p', { class: 'f-mic' }, 'Legarea nu mută nimic: after-school-ul nu vede ce face copilul acasă, iar dumneavoastră vedeți aici raportul de seară și pagina copilului de la after-school.'),
      f].filter(Boolean));
  }).catch((e) => loc.replaceChildren(...[eroare(e.message), sus ? h('button', { class: 'f-btn alb', onclick: () => (uitaCentru(), loc.closest('.f-card')?.remove()) }, 'Închide') : null].filter(Boolean)));
  return sus ? card(h('h2', {}, '🎒 Copilul de la after-school'), loc) : loc;
}
/** „Aveți un cod de la un after-school?”: zile de Premium, o singură dată pe familie. */
function formCodCentru(greseala) {
  const f = h('form', { class: 'f-form' },
    h('label', {}, 'Codul primit de la after-school', h('input', { name: 'cod', required: true, maxLength: 24, autocomplete: 'off', autocapitalize: 'characters' })),
    h('button', { class: 'f-btn alb', type: 'submit' }, 'Folosește codul'));
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    try {
      const r = await api('/plan/cod', { cod: new FormData(f).get('cod') });
      zonaParinte(`🎁 Codul de la ${r.centru} a mers: Premium e activ până pe ${dataRo(r.premium_until)}. Fără card: la final nu se plătește nimic.`);
    } catch (e) {
      greseala(e);
    }
  };
  return h('details', { class: 'f-cod-centru' }, h('summary', { class: 'f-mic' }, '🎒 Aveți un cod de la un after-school?'), f);
}

// ⭐ Premium pe copil (Flavian, 30.12.2026): prețul fiecărui copil vine de la server (pl.pe_copil[plan][i] = { bani, reducere }),
// în ordinea copiilor bifați: în promoție fiecare copil la prețul promoțional; după promoție −25% la al doilea, −40% de la al treilea
const totalCopii = (pl, plan, n) => pl.pe_copil[plan].slice(0, n).reduce((a, x) => a + x.bani, 0);
const nrCopii = (n) => (n === 1 ? 'un copil' : `${n} copii`);
const alCatelea = (i) => (i === 0 ? 'primul copil' : i === 1 ? 'al doilea copil' : 'al treilea copil și următorii');
/** Bifele „Pentru cine plătiți Premium?”, cu prețul fiecărui copil și totalul, actualizate pe loc. */
function alegeCopiiPremium(pl, bifati, laSchimbare) {
  const lista = h('div', { class: 'f-alege' });
  const rand = (c) => h('label', {}, h('input', { type: 'checkbox', value: c.id, checked: bifati.includes(c.id), onchange: actualizeaza }),
    h('span', {}, c.first_name, h('small', { class: 'f-pret-copil' })));
  lista.append(...EU.copii.map(rand));
  const alesi = () => [...lista.querySelectorAll('input:checked')].map((x) => Number(x.value));
  function actualizeaza() {
    const ids = alesi();
    for (const inp of lista.querySelectorAll('input')) {
      const i = ids.indexOf(Number(inp.value));
      const x = i >= 0 ? pl.pe_copil.luna[i] : null;
      inp.closest('label').querySelector('.f-pret-copil').textContent = x
        ? `${lei(x.bani)} / lună${x.reducere ? ` · ${alCatelea(i)}: −${x.reducere}%` : ''}`
        : 'fără Premium plătit';
    }
    laSchimbare?.(ids);
  }
  queueMicrotask(actualizeaza);
  return { el: lista, alesi, actualizeaza };
}
function cardPlan() {
  const p = EU.parinte;
  const pl = p.plan;
  const mesaj = h('div', {});
  const greseala = (e) => mesaj.replaceChildren(eroare(e.message));
  const ab = pl.abonament;
  const P = pl.preturi;
  // copiii bifați la început: cei acoperiți de abonament; fără abonament, toți copiii din cont
  const alegere = alegeCopiiPremium(pl, ab ? ab.acoperiti : EU.copii.map((c) => c.id), (ids) => arataPreturi(ids));
  const plateste = async (plan, btn) => {
    btn.disabled = true;
    try {
      const r = await api('/plan/plata', { plan, copii: alegere.alesi() });
      location.href = r.url;
    } catch (e) {
      btn.disabled = false;
      greseala(e);
    }
  };
  const gestioneaza = async (e) => {
    e.target.disabled = true;
    try {
      location.href = (await api('/plan/portal', {})).url;
    } catch (err) {
      e.target.disabled = false;
      greseala(err);
    }
  };
  // fără plată online pornită, butoanele nu promit ce nu se poate: sunt oprite și scriu „În curând”
  const butoane = [];
  const butonPlata = (plan, clasa, text) => {
    const b = pl.plata
      ? h('button', { class: clasa, onclick: (e) => plateste(plan, e.target) }, text)
      : h('button', { class: `${clasa} f-curand`, disabled: true, 'aria-disabled': 'true' }, 'În curând');
    if (pl.plata) butoane.push(b);
    return b;
  };
  const pretLuna = h('div', { class: 'pret' });
  const pretAn = h('div', { class: 'pret' });
  const pentruLuna = h('small', {});
  const pentruAn = h('small', {});
  const economieEl = h('span', { class: 'eticheta' }, 'Recomandat');
  const totalEl = h('p', { class: 'f-mic f-centru' });
  function arataPreturi(ids) {
    const n = Math.max(1, ids.length);
    const L = totalCopii(pl, 'luna', n);
    const A = totalCopii(pl, 'an', n);
    pretLuna.replaceChildren(lei(L), h('small', {}, ' / lună'));
    pretAn.replaceChildren(lei(A), h('small', {}, ' / an'));
    pentruLuna.textContent = `pentru ${nrCopii(n)}`;
    pentruAn.textContent = `pentru ${nrCopii(n)}, adică ${lei(Math.round(A / 12))} pe lună`;
    const economie = Math.round((1 - A / (L * 12)) * 100);
    economieEl.textContent = economie > 0 ? `Economisiți ${economie}%` : 'Recomandat';
    totalEl.textContent = ids.length ? `Total: ${lei(L)} pe lună sau ${lei(A)} pe an, pentru ${nrCopii(ids.length)}.` : 'Bifați copiii pentru care vreți Premium.';
    const acelasi = ab && ab.copii === ids.length;
    for (const b of butoane) b.disabled = !ids.length || (acelasi && b.dataset.plan === ab.plan);
    if (ab) arataSchimbare(ids);
  }
  const cineText = EU.copii.length
    ? h('p', { class: 'f-mic' }, ab ? 'Copiii acoperiți de abonament:' : 'Pentru cine plătiți Premium? Bifați copiii:')
    : h('p', { class: 'f-mic' }, 'Adăugați mai întâi copilul (mai jos, la „Copiii”), apoi alegeți Premium pentru el.');
  const regulaPret = pl.promotie
    ? `🎉 Ofertă de lansare: ${lei(pl.pe_copil.luna[0].bani)} pe lună (sau ${lei(pl.pe_copil.an[0].bani)} pe an) pentru fiecare copil${P.luna.bani < P.luna.intreg ? `, în loc de ${lei(P.luna.intreg)}` : ''}. Prețul rămâne același cât timp abonamentul e activ.`
    : `Premium se plătește pe copil: primul copil ${lei(pl.pe_copil.luna[0].bani)} pe lună, al doilea copil −${pl.pe_copil.luna[1].reducere}%, al treilea și următorii −${pl.pe_copil.luna[2].reducere}%.`;
  const lbLuna = butonPlata('luna', 'f-btn albastru', ab ? 'Schimb pe lunar' : 'Aleg lunar');
  const lbAn = butonPlata('an', 'f-btn', ab ? 'Schimb pe anual' : 'Aleg anual');
  lbLuna.dataset.plan = 'luna';
  lbAn.dataset.plan = 'an';
  const oferte = h('div', {},
    h('div', { class: pl.promotie ? 'f-lansare' : 'f-mic' }, regulaPret),
    h('div', { class: 'f-oferte' },
      h('div', { class: 'f-oferta' }, h('b', {}, 'Lunar'), pretLuna, pentruLuna, lbLuna),
      h('div', { class: 'f-oferta recomandat' }, economieEl, h('b', {}, 'Anual'), pretAn, pentruAn, lbAn)),
    h('p', { class: 'f-mic f-centru' }, pl.plata ? '🔒 Plată sigură cu cardul, Apple Pay sau Google Pay. Se reînnoiește automat; îl puteți opri oricând, dintr-un clic.' : '⏳ Abonamentul Premium se va putea cumpăra din aplicație în curând. Până atunci, toate lecțiile și jocurile sunt în planul gratuit, în limita de timp pe zi.'));
  const regulaDispozitiv = h('p', { class: 'f-mic' }, '📱 Fiecare copil Premium are profilul lui, deschis pe un singur dispozitiv o dată. Doi frați pe aceeași tabletă sunt doi copii; dacă profilul se deschide pe alt telefon, cel vechi îl poate lua înapoi dintr-un buton.');
  const alegeCopii = EU.copii.length ? [cineText, alegere.el, totalEl] : [cineText];
  // ---------- cu abonament: alt copil (fără plată) sau alt număr de copii (abonament nou) ----------
  const schimbare = h('div', {});
  function arataSchimbare(ids) {
    if (!ab) return;
    const scosi = ab.acoperiti.filter((id) => !ids.includes(id));
    const acelasi = ids.length === ab.acoperiti.length && !scosi.length;
    const k = [];
    if (!acelasi && ids.length <= ab.copii && ids.length) {
      const blocat = scosi.length && ab.schimbare_de_la;
      k.push(h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', disabled: !!blocat, onclick: async (e) => {
        e.target.disabled = true;
        try {
          await api('/plan/copii', { copii: ids }, 'PUT');
          zonaParinte('✓ Am salvat copiii acoperiți de abonament.');
        } catch (err) {
          e.target.disabled = false;
          greseala(err);
        }
      } }, '✓ Salvează copiii aleși')),
      h('p', { class: 'f-mic' }, blocat
        ? `Un copil acoperit se poate înlocui cu altul o dată la ${pl.zile_schimbare} de zile: de pe ${dataRo(ab.schimbare_de_la)}. Un loc liber îl puteți completa oricând.`
        : `Fără plată nouă: abonamentul rămâne pentru ${nrCopii(ab.copii)}. Un copil acoperit se poate înlocui cu altul o dată la ${pl.zile_schimbare} de zile; un loc liber îl completați oricând.`));
    }
    if (ids.length && ids.length !== ab.copii) {
      k.push(h('p', { class: 'f-mic' }, `Pentru ${nrCopii(ids.length)} (acum plătiți pentru ${nrCopii(ab.copii)}): alegeți mai jos abonamentul nou. Abonamentul de acum se oprește singur când plata nouă trece, iar partea lui neconsumată rămâne credit în cont și se scade din plățile următoare. Nu plătiți de două ori.`));
    }
    schimbare.replaceChildren(...k);
  }
  let continut;
  if (ab) {
    const pana = ab.pana || p.premium_until;
    continut = [
      h('div', { class: 'f-plan premium' }, h('b', {}, `⭐ Premium ${ab.plan === 'an' ? 'anual' : 'lunar'} pentru ${nrCopii(ab.copii)}`),
        h('span', { class: 'f-mic' }, ab.anulat ? `Abonamentul e oprit. Premium rămâne activ până pe ${dataRo(pana)}.` : `Se reînnoiește automat${pana ? ` (următoarea plată în jur de ${dataRo(new Date(new Date(pana).getTime() - 864e5))})` : ''}.`),
        ab.stare === 'past_due' ? h('span', { class: 'f-mic', style: { color: '#b45309' } }, '⚠️ Ultima plată nu a trecut. Verifică datele cardului.') : null),
      ...alegeCopii,
      schimbare,
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: gestioneaza }, '⚙️ Gestionează abonamentul')),
      h('p', { class: 'f-mic' }, 'La „Gestionează abonamentul”: cardul, facturile și oprirea abonamentului.'),
      ab.anulat ? null : h('details', { class: 'f-comparatie-ascuns' }, h('summary', {}, 'Alt număr de copii sau alt plan'), oferte),
      regulaDispozitiv,
    ];
  } else if (p.premium && pl.bun_venit) {
    // 🎁 cele 7 zile de Premium de bun venit (primite singure, la crearea contului)
    const z = pl.bun_venit.zile;
    continut = [
      h('div', { class: 'f-plan premium' }, h('b', {}, `🎁 Premium gratuit: ${z === 1 ? 'ultima zi' : `încă ${z} zile`}`),
        h('span', { class: 'f-mic' }, `Bun venit! Primele ${pl.zile_proba} zile toți copiii din cont au tot ce are Premium, fără limită de timp, ca să vedeți ce primesc. Până pe ${dataRo(pl.bun_venit.pana)}. Fără card: la final nu se plătește nimic, contul trece singur pe planul gratuit (${min(EU.limita)} minute pe zi).`)),
      h('details', { class: 'f-comparatie-ascuns' }, h('summary', {}, 'Ce rămâne după, fără abonament?'), tabelPlanuri()),
      ...alegeCopii,
      oferte,
      regulaDispozitiv,
    ];
  } else if (p.premium) {
    const gratuit = p.premium_until && p.premium_until > new Date().toISOString();
    const pana = [p.premium_until, p.abonament_pana].filter(Boolean).sort().pop();
    continut = [
      h('div', { class: 'f-plan premium' }, h('b', {}, '⭐ Premium'), h('span', { class: 'f-mic' }, `${gratuit ? 'Activ pentru toți copiii din cont' : 'Activ pentru copiii plătiți'} până pe ${dataRo(pana)}. Ca să rămână după aceea, alegeți un abonament:`)),
      h('details', { class: 'f-comparatie-ascuns' }, h('summary', {}, 'Ce rămâne după, fără abonament?'), tabelPlanuri()),
      ...alegeCopii,
      oferte,
      regulaDispozitiv,
    ];
  } else {
    continut = [
      h('div', { class: 'f-plan' }, h('b', {}, 'Planul gratuit'), h('span', { class: 'f-mic' }, `${min(EU.limita)} minute pe zi pentru fiecare copil, lecțiile în ordine, o fișă pe săptămână (după 3 zile de învățat în săptămâna aceea).`)),
      tabelPlanuri(),
      pl.proba
        ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: async (e) => {
          e.target.disabled = true;
          try {
            const r = await api('/plan/proba', {});
            zonaParinte(`🎉 Premium e pornit gratuit până pe ${dataRo(r.premium_until)}, pentru toți copiii din cont. Nu aveți nevoie de card.`);
          } catch (err) {
            e.target.disabled = false;
            greseala(err);
          }
        } }, `🎁 Încearcă ${pl.zile_proba} zile gratuit`), h('small', { class: 'f-mic f-centru', style: { width: '100%' } }, 'Fără card. Nu se plătește nimic la final.'))
        : null,
      ...alegeCopii,
      oferte,
      regulaDispozitiv,
    ];
  }
  if (!p.premium) carligPremium('card_plan'); // 📊 cardul văzut de o familie fără Premium
  return card(h('h2', { id: 'f-planul' }, '⭐ Planul dumneavoastră'), mesaj, ...continut, ab || !pl.cod_centru ? null : formCodCentru(greseala)); // codul apare doar cât e pornit after-school-ul
}

/** Cardul „Notificări pe telefon”: pornirea pe acest telefon, mesaje după lecții și mementoul zilnic al copiilor. */
async function telefon(el) {
  const p = EU.parinte;
  const mesaj = h('div', {});
  const arata = (k) => el.replaceChildren(h('h2', {}, '📲 Notificări pe telefon'), mesaj, ...k.filter((x) => x != null));
  const greseala = (e) => mesaj.replaceChildren(eroare(e.message));
  if (!pushPosibil()) {
    return arata([h('p', { class: 'f-mic' }, ios() && !instalata()
      ? 'Pe iPhone, notificările merg doar după ce pui aplicația pe ecranul principal (Partajează ⬆️ → „Adaugă pe ecranul principal”), cu iOS 16.4 sau mai nou. Apoi deschide aplicația de acolo și revino aici.'
      : 'Browserul acesta nu poate primi notificări. Încearcă din Chrome (Android) sau din aplicația instalată pe iPhone.')]);
  }
  const sub = await abonamentTelefon().catch(() => null);
  const activ = !!sub && Notification.permission === 'granted';
  if (sub && activ) api('/push/abonare', { abonament: sub.toJSON() }).catch(() => {}); // ținem abonamentul la zi
  const comuta = h('label', { class: 'f-comutator' }, h('input', { type: 'checkbox', checked: p.push_lectii, onchange: async (e) => {
    try {
      await api('/setari', { push_lectii: e.target.checked }, 'PUT');
      p.push_lectii = e.target.checked;
    } catch (err) {
      greseala(err);
    }
  } }), h('span', {}, 'Când copilul termină o lecție sau o fișă', h('small', {}, 'cu stelele primite; ce puteți discuta găsiți la „Mesaje”')));
  const ore = [null, 15, 16, 17, 18, 19, 20];
  const mementouri = EU.copii.map((c) => h('label', { class: 'f-memento' }, avatar(c, 34), h('span', {}, c.first_name),
    h('select', { onchange: async (e) => {
      try {
        const r = await api(`/copii/${c.id}/memento`, { ora: e.target.value || null }, 'PUT');
        c.memento_ora = r.memento_ora;
        mesaj.replaceChildren(h('div', { class: 'f-ok' }, r.memento_ora == null ? `Mementoul pentru ${c.first_name} e oprit.` : `${c.first_name} primește un memento la ${r.memento_ora}:00, doar în zilele în care n-a învățat încă.`));
      } catch (err) {
        greseala(err);
      }
    } }, ore.map((o) => h('option', { value: o ?? '', selected: (c.memento_ora ?? null) === o }, o == null ? 'Fără memento' : `la ${o}:00`)))));
  arata([
    activ
      ? h('div', { class: 'f-plan' }, h('b', {}, '✅ Pornite pe acest telefon'), h('span', { class: 'f-mic' }, `${p.telefoane > 1 ? `Primești notificări pe ${p.telefoane} dispozitive. ` : ''}`),
          h('div', { class: 'f-rand-btn' },
            h('button', { class: 'btn-mic', onclick: async () => { try { const r = await api('/push/test', {}); mesaj.replaceChildren(h('div', { class: 'f-ok' }, r.trimise ? 'Am trimis o notificare de probă. Ar trebui să apară în câteva secunde.' : 'Nu am putut trimite. Încearcă să oprești și să pornești din nou.')); } catch (e) { greseala(e); } } }, '🔔 Trimite una de probă'),
            h('button', { class: 'btn-mic', onclick: async () => (await opresteNotificari(), telefon(el)) }, 'Oprește pe acest telefon')))
      : h('div', {}, h('p', { class: 'f-mic' }, 'Porniți notificările ca să aflați imediat când copilul termină o lecție și ca el să primească un memento prietenos în zilele în care uită.'),
          h('button', { class: 'f-btn', onclick: async (e) => {
            e.target.disabled = true;
            try {
              await activeazaNotificari();
              EU.parinte.telefoane = (EU.parinte.telefoane || 0) + 1;
              await telefon(el);
              mesaj.replaceChildren(h('div', { class: 'f-ok' }, 'Gata! Notificările sunt pornite pe acest telefon.'));
            } catch (err) {
              e.target.disabled = false;
              greseala(err);
            }
          } }, '🔔 Pornesc notificările')),
    h('h3', { class: 'f-h3' }, 'Ce primiți'),
    comuta,
    EU.copii.length ? h('h3', { class: 'f-h3' }, '⏰ Memento zilnic pentru copii') : null,
    EU.copii.length ? h('p', { class: 'f-mic' }, 'Un mesaj scurt pe acest telefon („🦉 Ana, e timpul pentru o lecție!”), doar dacă în ziua aceea copilul n-a învățat încă. Îl ajută să ajungă la ținta săptămânii (3 zile).') : null,
    ...mementouri,
  ]);
}

const srcDesen = (studentId, id) => `/api/familie/copii/${studentId}/desene/${id}/imagine`;
/** Mesajul „X a pictat…”: pictura se vede direct, cu buton de descărcare. */
function mesajDesen(n, cand) {
  const src = srcDesen(n.student_id, n.data.desen);
  const corp = h('div', { class: 'f-idei', hidden: true },
    h('img', { class: 'f-desen-mare', src, alt: n.data.titlu, loading: 'lazy' }),
    h('div', { class: 'f-idee' }, 'Lăudați culorile și întrebați ce a vrut să picteze. Picturile se adună în galeria copilului (butonul 🎨 de pe pagina copilului).'),
    h('a', { class: 'f-btn alb', href: src, download: `${n.data.titlu}.jpg` }, '⬇️ Descarcă pictura'));
  const el = h('div', { class: `f-notif ${n.citita ? '' : 'noua'}` },
    h('button', { onclick: () => {
      corp.hidden = !corp.hidden;
      if (!n.citita) {
        n.citita = true;
        el.classList.remove('noua');
        api('/notificari/citite', { ids: [n.id] }).then(noiCitite).catch(() => {});
      }
    } },
      h('span', { class: 'ic' }, '🎨'),
      h('span', { class: 't' }, h('b', {}, n.title), h('small', {}, `Pictură de la școală · ${cand(n.created_at)}`)),
      h('span', {}, '▾')),
    corp);
  return el;
}

/** Galeria copilului: picturile din Atelierul de pictură al clasei. */
async function galerieDesene(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă picturile…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/desene`);
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  const cand = (t) => new Date(t.replace(' ', 'T') + 'Z').toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '🖼️ Picturile mele', h('small', {}, 'Din Atelierul de pictură, de acasă și de la școală')), h('div', { class: 'dreapta' }, h('button', { class: 'btn-mic', title: 'Atelierul de pictură', onclick: () => atelier(c) }, '🎨'))),
    card(d.desene.length
      ? h('div', { class: 'f-desene' }, d.desene.map((x) => {
          const src = srcDesen(c.id, x.id);
          const sterge = async (e) => {
            if (!(await intreaba(`Ștergi pictura „${x.titlu}”?`))) return;
            await api(`/copii/${c.id}/desene/${x.id}`, null, 'DELETE').catch(() => {});
            e.target.closest('figure').remove();
          };
          return h('figure', {}, h('a', { href: src, target: '_blank', rel: 'noopener' }, h('img', { src, alt: x.titlu, loading: 'lazy' })), h('figcaption', {}, h('b', {}, x.titlu), h('small', {}, `${x.acasa ? '🏠' : '🏫'} ${cand(x.created_at)}`), h('a', { class: 'f-link', href: src, download: `${x.titlu}.jpg` }, '⬇️ Descarcă'), x.acasa ? h('button', { class: 'f-link', onclick: sterge }, '🗑️ Șterge') : null));
        }))
      : h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🎨'), h('p', { class: 'f-sub' }, 'Încă nu sunt picturi. Intră în Atelierul de pictură și alege o planșă!'), h('button', { class: 'f-btn', onclick: () => atelier(c) }, '🎨 Atelierul de pictură'))),
  );
}

/** Mesajele pentru părinte: după fiecare lecție, cu ce să discute acasă. */
/** După ce un mesaj e citit: contorul din titlul „🔔 Mesaje (N noi)” scade pe loc. */
function noiCitite(r) {
  EU.necitite = r.necitite;
  document.querySelectorAll('.f-noi-nr').forEach((e) => (e.textContent = r.necitite ? ` (${r.necitite} noi)` : ''));
}

async function incarcaMesaje(cardNotif) {
  let d;
  try {
    d = await api('/notificari');
  } catch (e) {
    return cardNotif.replaceChildren(h('h2', {}, '🔔 Mesaje'), eroare(e.message));
  }
  const cand = (t) => new Date(t.replace(' ', 'T') + 'Z').toLocaleString('ro-RO', { weekday: 'long', hour: '2-digit', minute: '2-digit' });
  const stele = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n);
  const element = (n) => {
    const x = n.data;
    if (n.kind === 'desen') return mesajDesen(n, cand);
    if (n.kind === 'scoala') {
      const copil = EU.copii.find((c) => c.id === n.student_id);
      return h('div', { class: `f-notif ${n.citita ? '' : 'noua'}` },
        h('button', { onclick: () => {
          if (!n.citita) api('/notificari/citite', { ids: [n.id] }).then(noiCitite).catch(() => {});
          n.citita = true;
          if (copil?.scoala) window.open(copil.scoala.pagina, '_blank', 'noopener');
          incarcaMesaje(cardNotif);
        } },
          h('span', { class: 'ic' }, '🏫'),
          h('span', { class: 't' }, h('b', {}, n.title), h('small', {}, `${x.text || ''} · ${cand(n.created_at)}`)),
          h('span', {}, '')));
    }
    if (n.kind === 'premium') {
      return h('div', { class: `f-notif ${n.citita ? '' : 'noua'}` },
        h('button', { onclick: () => {
          if (!n.citita) api('/notificari/citite', { ids: [n.id] }).then(noiCitite).catch(() => {});
          n.citita = true;
          incarcaMesaje(cardNotif);
        } },
          h('span', { class: 'ic' }, '⭐'),
          h('span', { class: 't' }, h('b', {}, n.title), h('small', {}, `${x.text || ''} · ${cand(n.created_at)}`)),
          h('span', {}, '')));
    }
    if (n.kind === 'saptamana' || n.kind === 'promisiune' || n.kind === 'animata') {
      const copil = EU.copii.find((c) => c.id === n.student_id);
      const ic = n.kind === 'saptamana' ? '📊' : n.kind === 'promisiune' ? '🎉' : x.icon || '🎬';
      const sub = n.kind === 'saptamana' ? `${x.minute} minute · ${x.lectii.length + x.animate.length} lecții · ${cand(n.created_at)}` : n.kind === 'animata' ? `${stele(x.stele)} ${x.correct} din ${x.total} · ${x.materie} · ${cand(n.created_at)}` : `Promisiunea s-a împlinit · ${cand(n.created_at)}`;
      return h('div', { class: `f-notif ${n.citita ? '' : 'noua'}` },
        h('button', { onclick: () => {
          if (!n.citita) api('/notificari/citite', { ids: [n.id] }).then(noiCitite).catch(() => {});
          if (n.kind === 'saptamana' && copil) return raportParinte(copil, x.de);
          if (n.kind === 'promisiune' && copil) return promisiuneParinte(copil);
          n.citita = true;
          incarcaMesaje(cardNotif);
        }, ...(n.kind === 'animata' ? { style: { cursor: 'default' }, title: 'Lecția animată a fost terminată; detaliile sunt pe rând.' } : {}) },
          h('span', { class: 'ic' }, ic),
          h('span', { class: 't' }, h('b', {}, n.title), h('small', {}, sub)),
          h('span', {}, n.kind === 'animata' ? '' : '›')));
    }
    const corp = h('div', { class: 'f-idei', hidden: true },
      (x.idei || []).map((i) => {
        const r = i.raspuns ? h('button', { class: 'f-link', onclick: (ev) => ev.currentTarget.replaceWith(h('b', { style: { color: '#137a48', display: 'inline' } }, `Răspuns: ${i.raspuns}`)) }, 'Vezi răspunsul') : null;
        return h('div', { class: 'f-idee' }, h('b', {}, `${i.icon} ${i.nume}`), i.text, r ? h('div', {}, r) : null);
      }),
      (x.greseli || []).length ? h('div', { class: 'f-idee' }, h('b', {}, '🎯 I-a fost mai greu'), x.greseli.map((g) => h('div', {}, `„${g.prompt}” → ${g.answer}`))) : null,
      n.kind === 'fisa' ? h('div', { class: 'f-idee' }, 'Lăudați copilul pentru că a terminat fișa! Fișele se pot și tipări, din profilul copilului (📝).') : null);
    const el = h('div', { class: `f-notif ${n.citita ? '' : 'noua'}` },
      h('button', { onclick: () => {
        corp.hidden = !corp.hidden;
        if (!n.citita) {
          n.citita = true;
          el.classList.remove('noua');
          api('/notificari/citite', { ids: [n.id] }).then(noiCitite).catch(() => {});
        }
      } },
        h('span', { class: 'ic' }, n.kind === 'fisa' ? '📝' : iconMaterie(x.subject)),
        h('span', { class: 't' }, h('b', {}, n.title), h('small', {}, `${stele(x.stele)} ${x.correct} din ${x.total} · ${cand(n.created_at)}`)),
        h('span', {}, '▾')),
      corp);
    return el;
  };
  cardNotif.replaceChildren(h('div', {},
    h('h2', {}, '🔔 Mesaje', h('span', { class: 'f-noi-nr' }, d.necitite ? ` (${d.necitite} noi)` : '')),
    d.notificari.length
      ? [h('p', { class: 'f-mic' }, 'După fiecare lecție: cum a mers și ce puteți discuta acasă. Apăsați pe un mesaj.'), d.notificari.map(element), d.necitite ? h('button', { class: 'f-link', onclick: async () => (await api('/notificari/citite', {}), (EU.necitite = 0), incarcaMesaje(cardNotif)) }, 'Marchează toate ca citite') : null]
      : h('p', { class: 'f-mic' }, 'Aici apar mesajele după fiecare lecție terminată de copil, cu idei despre ce să discutați acasă.'),
  ));
}

async function inchideZona() {
  await api('/pin/inchide', {}).catch(() => {});
  EU.zona = false;
  porneste();
}

// =================================================================== Promisiunea și raportul săptămânii
const steluteText = (n) => (n === 1 ? 'o steluță' : `${n}${n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : ''} steluțe`);
/** Bara Promisiunii (premiul, câte steluțe are, câte mai are); se umple animat de la `inainte`. */
function baraPromisiune(pr, inainte = pr.adunate, sarbatoare = false, { parinte = false } = {}) {
  const umple = h('i', { style: { width: `${Math.round((Math.max(0, Math.min(inainte, pr.tinta)) / pr.tinta) * 100)}%` } });
  setTimeout(() => (umple.style.width = `${pr.procent}%`), 150);
  if (sarbatoare) setTimeout(() => window.Joc?.sunet?.victorie?.(), 600);
  return h('div', { class: `f-promisiune ${pr.atinsa ? 'atinsa' : ''}` },
    h('div', { class: 'em' }, pr.emoji),
    h('div', { class: 'txt' },
      h('b', {}, pr.atinsa ? (parinte ? `Premiul a fost câștigat: ${pr.premiu}! 🎉` : `Ai câștigat: ${pr.premiu}! 🎉`) : `Promisiunea: ${pr.premiu}`),
      h('div', { class: 'f-bara-progres' }, umple),
      // în zona părintelui i se vorbește părintelui („mai are”), pe ecranul copilului, copilului („mai ai”)
      h('small', {}, pr.atinsa ? (parinte ? 'A adunat toate steluțele. 🥳' : 'Ai adunat toate steluțele! Spune-i mamei sau tatălui. 🥳') : `${pr.adunate} din ${pr.tinta} ⭐ · mai ${parinte ? 'are' : 'ai'} ${steluteText(pr.ramas)}`)));
}
const promisiuneCopil = (c, pr) => baraPromisiune(pr);

/** Zona părintelui: promisiunea copilului (pune, schimbă, „am dat premiul”). */
async function promisiuneParinte(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/promisiune`);
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  const pr = d.promisiune;
  const mesaj = h('div', {});
  const bara = h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => zonaParinte() }, '←'), h('div', { class: 'nume' }, `🎁 Promisiunea pentru ${c.first_name}`, h('small', {}, 'un obiectiv cu premiu, pe care copilul îl vede crescând')));
  const actiune = async (url, body, method, ok) => {
    try {
      const r = await api(url, body, method);
      c.promisiune = r.promisiune;
      zonaParinte(ok);
    } catch (e) {
      if (e.status === 403) return cerePin(() => promisiuneParinte(c));
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  // formularul: premiul, emoji și câte steluțe
  let emoji = pr?.emoji || '🎁';
  const emojiuri = h('div', { class: 'f-emojiuri' }, d.emoji.map((e) => h('button', { type: 'button', class: e === emoji ? 'ales' : '', onclick: (ev) => ((emoji = e), ev.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('ales', b === ev.currentTarget))) }, e)));
  const tinta = h('input', { name: 'tinta', type: 'number', min: d.tinta.min, max: d.tinta.max, value: pr?.tinta || 100, required: true, inputMode: 'numeric' });
  const estimare = h('small', { class: 'f-mic' });
  const ritm = pr?.ritm ?? null;
  const calcEst = () => {
    const n = Number(tinta.value) || 0;
    estimare.textContent = ritm ? `În ritmul de acum (~${String(ritm).replace('.', ',')} ⭐ pe zi), ar dura cam ${Math.max(1, Math.ceil(n / ritm))} zile.` : 'O lecție bine făcută aduce 1–3 steluțe. Cu 2–3 lecții pe zi, 100 de steluțe înseamnă cam 2–3 săptămâni.';
  };
  tinta.oninput = calcEst;
  calcEst();
  const repede = h('div', { class: 'f-alege-rapid' }, [30, 50, 100, 200, 300].map((n) => h('button', { type: 'button', class: 'btn-mic', onclick: () => ((tinta.value = n), calcEst()) }, `${n} ⭐`)));
  const form = h('form', { class: 'f-form' },
    h('label', {}, 'Premiul', h('input', { name: 'premiu', required: true, maxLength: 60, value: pr?.premiu || '', placeholder: 'de exemplu: bicicleta, o zi la parc, o înghețată', autocomplete: 'off' })),
    h('div', {}, h('div', { class: 'f-eticheta' }, 'Iconița premiului'), emojiuri),
    h('label', {}, 'Câte steluțe trebuie să adune', tinta), repede, estimare,
    h('button', { class: 'f-btn', type: 'submit' }, pr ? '💾 Salvează schimbarea' : '🎁 Pune promisiunea'));
  form.onsubmit = (ev) => {
    ev.preventDefault();
    const premiu = new FormData(form).get('premiu');
    actiune(`/copii/${c.id}/promisiune`, { tinta: Number(tinta.value), premiu, emoji }, 'PUT', pr ? 'Promisiunea a fost schimbată. Progresul s-a păstrat.' : `Gata! ${c.first_name} vede promisiunea pe ecranul de start și cât mai are.`);
  };
  const istoric = d.istoric.length
    ? card(h('h2', {}, '🏆 Promisiuni împlinite'), d.istoric.map((x) => h('div', { class: 'f-istoric' }, h('span', {}, x.emoji), h('b', {}, x.premiu), h('small', {}, `${x.tinta} ⭐ · ${new Date(x.atinsa_la.replace(' ', 'T') + 'Z').toLocaleDateString('ro-RO', { day: 'numeric', month: 'long' })}`))))
    : null;
  pagina(
    bara,
    mesaj,
    pr ? card(baraPromisiune(pr, pr.adunate, false, { parinte: true }), pr.atinsa
      ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => actiune(`/copii/${c.id}/promisiune/primit`, {}, 'POST', `Bravo, ${c.first_name}! Acum puteți pune o promisiune nouă.`) }, '✓ Am dat premiul'))
      : h('p', { class: 'f-mic f-centru' }, pr.zile ? `În ritmul de acum, mai are cam ${pr.zile} ${pr.zile === 1 ? 'zi' : 'zile'}.` : 'Steluțele vin din lecții (1–3 pentru fiecare lecție reușită), din fișe și din lecțiile animate.')) : null,
    pr?.atinsa ? null : card(h('h2', {}, pr ? '✏️ Schimbă promisiunea' : '🎁 Pune o promisiune'),
      pr ? null : h('p', { class: 'f-mic' }, `Alegeți un premiu și câte steluțe trebuie să adune ${c.first_name}. Copilul vede în aplicație cum se umple bara și cât mai are. Când ajunge, vă anunțăm.`),
      form),
    pr && !pr.atinsa ? h('p', { class: 'f-centru' }, h('button', { class: 'f-link', onclick: async () => (await intreaba('Anulați promisiunea? Steluțele adunate până acum nu se mai numără pentru ea.')) && actiune(`/copii/${c.id}/promisiune/anuleaza`, {}, 'POST', 'Promisiunea a fost anulată.') }, 'Anulează promisiunea')) : null,
    istoric,
  );
}

/** Zona părintelui: raportul săptămânii (zilele, steluțele, lecțiile, ce a fost greu, ce s-a făcut la școală). */
/** 📋 Raportul anual de evaluare (CP, clasa I), trimis de învățător: de citit și de tipărit. */
async function raportAnualParinte(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă raportul…')));
  let r;
  try {
    r = await api(`/copii/${c.id}/raport-anual`);
  } catch (e) {
    if (e.status === 403) return cerePin(() => raportAnualParinte(c));
    return pagina(card(eroare(e.message)));
  }
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => zonaParinte() }, '← Înapoi');
  if (!r.rapoarte.length) return pagina(card(h('h2', {}, '📋 Raportul anual'), h('p', {}, 'Învățătorul nu a trimis încă raportul.'), inapoi));
  pagina(
    card(h('h2', {}, `📋 Raportul anual de evaluare · ${c.first_name}`),
      h('p', { class: 'f-mic' }, 'Pe cele patru domenii de dezvoltare: ce competențe a atins copilul singur, cu sprijin sau încă nu, plus punctele tari și ce e de lucrat. Raportul e confidențial: îl vedeți doar dumneavoastră și școala.'),
      inapoi),
    ...r.rapoarte.map((t) => {
      const titlu = `Raport de evaluare · ${t.raport.nume} · ${t.an}`;
      const frame = h('iframe', { title: titlu, style: { width: '100%', height: '70vh', border: '1px solid #e5e7eb', borderRadius: '10px', background: '#fff' } });
      frame.srcdoc = documentRaport(titlu, { ...t, niveluri: t.niveluri_nume }, [t.raport]);
      return card(h('h2', {}, `Finalul ${t.nume_clasa} · ${t.an}`), h('p', { class: 'f-mic' }, `${t.clasa} · ${t.scoala}`), frame,
        h('button', { class: 'f-btn', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF'));
    }),
  );
}

async function raportParinte(c, de = '') {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă raportul…')));
  let r;
  try {
    r = await api(`/copii/${c.id}/raport${de ? `?de=${de}` : ''}`);
  } catch (e) {
    if (e.status === 403) return cerePin(() => raportParinte(c, de));
    return pagina(card(eroare(e.message)));
  }
  const zi = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const muta = (n) => {
    const d = new Date(`${r.de}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 7 * n);
    return d.toISOString().slice(0, 10);
  };
  const lista = (titlu, items) => (items.length ? card(h('h2', {}, titlu), items) : null);
  const element = (ic, text, mic) => h('div', { class: 'f-rand-raport' }, h('span', { class: 'ic' }, ic), h('div', {}, h('b', {}, text), mic ? h('small', {}, mic) : null));
  const a = c.gender === 'F' ? 'a' : 'ul';
  const comp = r.stele_trecuta || r.stele ? (r.stele > r.stele_trecuta ? `📈 cu ${r.stele - r.stele_trecuta} mai multe decât săptămâna dinainte` : r.stele < r.stele_trecuta ? `săptămâna dinainte: ${r.stele_trecuta} ⭐` : 'la fel ca săptămâna dinainte') : '';
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => zonaParinte() }, '←'), h('div', { class: 'nume' }, `📊 Săptămâna ${alCui(c.first_name, c.gender)}`, h('small', {}, `${zi(r.de)} – ${zi(r.pana)}${r.curenta ? ' · în curs' : ''}`))),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mic', onclick: () => raportParinte(c, muta(-1)) }, '‹ Săptămâna dinainte'), r.curenta ? null : h('button', { class: 'btn-mic', onclick: () => raportParinte(c, muta(1)) }, 'Săptămâna următoare ›')),
    card(
      h('div', { class: 'f-sapt' }, r.zile.map((z) => h('div', { class: `zi ${z.activ ? 'activ' : ''}`, title: z.activ ? `${z.min} minute · ${z.stele} ⭐` : 'n-a învățat' }, h('i', {}, z.activ ? '✓' : ''), h('small', {}, z.nume)))),
      h('div', { class: 'f-cifre' },
        h('div', {}, h('b', {}, r.zile_active), h('small', {}, r.zile_active === 1 ? 'zi de învățat' : 'zile de învățat')),
        h('div', {}, h('b', {}, r.minute), h('small', {}, 'minute')),
        h('div', {}, h('b', {}, `${r.stele} ⭐`), h('small', {}, 'steluțe')),
        h('div', {}, h('b', {}, r.lectii.length + r.animate.length), h('small', {}, 'lecții'))),
      comp ? h('p', { class: 'f-mic f-centru' }, comp) : null,
      r.promisiune ? baraPromisiune(r.promisiune, r.promisiune.adunate, false, { parinte: true }) : h('p', { class: 'f-mic f-centru' }, h('button', { class: 'f-link', onclick: () => promisiuneParinte(c) }, `🎁 Puneți o promisiune: un premiu pentru care ${c.first_name} adună steluțe`)),
      !r.zile_active && !r.stele ? h('p', { class: 'f-sub' }, r.curenta ? 'Săptămâna abia a început: aici apare tot ce face copilul în aplicație.' : 'În săptămâna asta nu a învățat în aplicație.') : null),
    lista('📚 Lecții parcurse', [
      ...r.lectii.map((l) => element('📗', l.titlu, `${'⭐'.repeat(l.stele)}${l.ori > 1 ? ` · de ${l.ori} ori` : ''}`)),
      ...r.animate.map((l) => element(l.icon, l.titlu, `lecție animată · ${l.materie} · ${'⭐'.repeat(l.stele)}`)),
      r.fise ? element('📝', `${r.fise} ${r.fise === 1 ? 'fișă terminată' : 'fișe terminate'}`) : null,
    ].filter(Boolean)),
    r.provocare || r.timp_bonus ? lista('🏆 Provocări', [
      r.provocare ? element(r.provocare.medalie?.icon || '💪', `Marea provocare a săptămânii: ${r.provocare.corecte} din ${r.provocare.total}`, r.provocare.medalie ? `${r.provocare.medalie.nume} · ${r.provocare.incercari === 1 ? 'din prima încercare' : `din ${r.provocare.incercari} încercări`}` : 'încă fără medalie · recapitulați împreună lecțiile săptămânii') : null,
      r.timp_bonus ? element('🎯', `Timp câștigat cu întrebări: +${r.timp_bonus.minute} minute`, `${r.timp_bonus.castigate} din ${r.timp_bonus.seturi} seturi reușite`) : null,
    ].filter(Boolean)) : null,
    r.joaca_libera ? lista('🎈 Joacă liberă', [
      element('🎈', `${r.joaca_libera.minute} minute de joacă liberă în săptămâna asta`, `${r.curenta ? `azi: ${r.joaca_libera.azi_min} minute · ` : ''}${r.joaca_libera.zile === 1 ? 'într-o zi' : `în ${r.joaca_libera.zile} zile`}`),
      ...r.joaca_libera.jocuri.map((j) => element(j.icon, j.titlu, `${j.min} minute`)),
    ]) : null,
    r.unitati ? lista('🎓 Testele unităților', r.unitati.map((x) => element(x.calificativ?.icon || '🎓', `${x.unitate} (${x.materie})`, `${x.calificativ?.nume || ''} · ${x.corecte} din ${x.total} corecte`))) : null,
    r.scoala ? lista('🏫 La școală', [...r.scoala.lectii.map((l) => element(l.icon, `La tablă: ${l.titlu}`, 'lecție animată predată la clasă')), ...r.scoala.stele.map((m) => element(m.icon, m.nume, 'steluță de la învățător'))]) : null,
    lista('🎯 De exersat împreună', r.de_exersat.map((g) => element('🎯', `„${g.prompt}”`, `Răspuns: ${g.answer} · ${g.lectie}`))),
    lista(`💬 Întrebați-${a === 'a' ? 'o' : 'l'} acasă`, r.idei.map((i) => element(i.icon, i.nume, i.text))),
    h('p', { class: 'f-mic f-centru' }, 'Duminică seara primiți raportul și pe email (după alegerea de la ✉️ Emailuri) și pe telefon.'),
  );
}

/** 🧭 Harta mea: pe fiecare materie, unitățile colorate după cât de bine le știe copilul, cu „Exersează asta”. */
async function hartaMeaParinte(c, materie = null) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă harta…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/harta-mea`);
  } catch (e) {
    if (e.status === 403) return cerePin(() => hartaMeaParinte(c, materie));
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => zonaParinte() }, '← Înapoi'))));
  }
  const ales = d.materii.find((m) => m.subject === materie) || d.materii.find((m) => m.galben) || d.materii[0];
  const CUL = { verde: ['🟢', 'Știe bine'], galben: ['🟡', 'Mai exersează'], albastru: ['🔵', 'Învață acum'], gri: ['⚪', 'Încă nu a ajuns'] };
  const trimite = async (m, u, anuleaza = false) => {
    try {
      await api(`/copii/${c.id}/exerseaza`, anuleaza ? { materie: '', unitate: '' } : { materie: m.subject, unitate: u.titlu });
      hartaMeaParinte(c, m.subject);
    } catch (e) {
      if (e.status === 403) return cerePin(() => hartaMeaParinte(c, m.subject));
      anunta(e.message);
    }
  };
  const unitate = (m, u, i) => h('div', { class: `f-hm-unit ${u.culoare}` },
    h('div', { class: 'f-hm-cap' }, h('span', { class: 'f-hm-nr' }, i + 1), h('div', {}, h('b', {}, u.titlu), h('small', {}, u.motiv))),
    u.culoare === 'gri' ? null : h('div', { class: 'f-hm-detalii' },
      h('span', {}, `📗 ${u.parcurse}/${u.lectii} lecții`),
      u.procent != null ? h('span', {}, `✅ ${u.procent}% corecte`) : null,
      u.test?.calificativ ? h('span', {}, `🎓 ${u.test.calificativ.icon} ${u.test.calificativ.nume}`) : u.test?.deschis ? h('span', {}, '🎓 testul se poate da') : null),
    h('div', { class: 'f-hm-act' },
      u.test?.diploma ? h('button', { class: 'btn-mic', onclick: () => diplomaUnitate(c, u.test.diploma) }, '🖨️ Diploma') : null,
      u.recomandata
        ? [h('span', { class: 'f-hm-trimis' }, `🎯 Trimis ${alCui(c.first_name, c.gender)}`), h('button', { class: 'btn-mic', onclick: () => trimite(m, u, true) }, 'Anulează')]
        : u.culoare === 'galben' ? h('button', { class: 'btn-mic f-hm-ex', onclick: () => trimite(m, u) }, '🎯 Exersează asta') : null));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => zonaParinte() }, '←'), h('div', { class: 'nume' }, `🧭 Harta ${alCui(c.first_name, c.gender)}`, h('small', {}, CLASE[d.grade]))),
    card(
      h('div', { class: 'f-hm-tab' }, ...d.materii.map((m) => h('button', { class: `f-hm-chip ${m === ales ? 'activ' : ''}`, onclick: () => hartaMeaParinte(c, m.subject) },
        m.nume, m.galben ? h('b', { class: 'galben' }, m.galben) : m.verde ? h('b', {}, `${m.verde}✓`) : null))),
      h('div', { class: 'f-hm-legenda' }, ...Object.values(CUL).map(([ic, t]) => h('span', {}, `${ic} ${t}`))),
      d.recomandare && d.recomandare.materie !== ales?.subject ? h('p', { class: 'f-mic' }, `🎯 ${c.first_name} are de exersat „${d.recomandare.unitate}”.`) : null,
      ales ? h('div', { class: 'f-hm-lista' }, ...ales.unitati.map((u, i) => unitate(ales, u, i))) : h('p', {}, 'Nu avem încă lecții pentru această clasă.'),
      h('p', { class: 'f-mic' }, `Verde: a terminat unitatea și a luat Bine sau Foarte bine la testul ei. Galben: are lecții cu greșeli sau fără toate stelele. Cu „Exersează asta”, ${c.first_name} vede unitatea pe ecranul de start, la „De exersat azi”.`),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => drumParinte(c) }, '🗺️ Vezi drumul lecție cu lecție'))),
  );
}

/** Drumul copilului văzut de părinte (cu deblocare, la Premium). */
async function drumParinte(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă drumul…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/drum`);
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  const desen = () =>
    pagina(
      h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => zonaParinte() }, '←'), h('div', { class: 'nume' }, `🗺️ Drumul: ${c.first_name}`, h('small', {}, d.premium ? '⭐ Premium: apasă pe o lecție blocată ca s-o deblochezi' : 'Lecțiile se deschid în ordine'))),
      card(hartaEl(h, d, {
        mod: 'parinte',
        drum: true,
        materie: materieAleasa[c.id],
        async onDeblocheaza(l, da) {
          try {
            d = await api(`/copii/${c.id}/deblocheaza`, { lesson: l.id, deblocata: da });
            materieAleasa[c.id] = l.id.split('-')[1];
            desen();
          } catch (e) {
            if (e.status === 403) return cerePin(() => drumParinte(c));
            anunta(e.message);
          }
        },
      })),
    );
  desen();
}

// =================================================================== copilul: drumul
// =================================================================== jocurile
/**
 * Timpul în jocuri intră în limita zilnică: trimitem câte 20 s cât timp ecranul e deschis.
 * Când timpul se termină, nu tăiem brusc: copilul termină ce a început.
 *  - opt.tura: jocul are ture (întrebări rapide, meserii): tura începută se termină, iar tura următoare
 *    nu mai pornește (serverul răspunde 429 → „Gata pe azi”);
 *  - altfel (lumea, animăluțele, magazinul): exercițiile noi nu mai pornesc (429), iar „Gata pe azi” vine
 *    după un minut și jumătate de răgaz, cu o notă blândă până atunci.
 */
function cronometruJoc(c, ramas, laFinal, opt = {}) {
  // 🎈 jocul e deschis de pe tabla joacei libere: ceasul ei numără (și timpul pe zi), aici doar arătăm minutele
  // (finalul jocului, cu curățenia lui, îl cheamă tot ceasul joacei libere: laFinal)
  if (jlSes && jlSes.copil === c?.id) return (Object.assign(jlSes, { laFinal, tura: !!opt.tura }), { pill: h('span', { class: 'lume-btn timp f-jl-pill' }, `🎈 ${min(jlSes.ramas)} min`), opreste: () => {} });
  const pill = h('span', { class: 'lume-btn timp' });
  const arata = (r) => {
    pill.style.display = r == null ? 'none' : '';
    pill.textContent = `⏱️ ${r > 0 ? Math.max(1, Math.ceil(r / 60)) : 0} min`; // „1 min” doar cât mai e timp
    pill.classList.toggle('putin', r != null && r < 120);
    avertismentTimp(c, r);
  };
  arata(ramas);
  let oprit = false;
  let ragaz = null;
  const t = ramas == null ? null : setInterval(async () => {
    if (!oprit && !pill.isConnected) {
      // ecranul s-a închis
      oprit = true;
      clearInterval(t);
      return;
    }
    if (oprit || document.visibilityState !== 'visible') return;
    try {
      let r;
      try {
        r = await api(`/copii/${c.id}/joc/timp`, { sec: 20 });
      } catch (e) {
        if (e.status) throw e;
        TimpOffline.adauga(c.id, 20); // fără internet: numără telefonul
        r = { ramas: TimpOffline.ramasOffline(c.id) };
        if (r.ramas == null) return;
      }
      arata(r.ramas);
      if (r.ramas === 0 && !oprit) {
        oprit = true;
        clearInterval(t);
        bulaTimp('Timpul de azi s-a terminat. Termină liniștit ce ai început! 🌙');
        if (!opt.tura) ragaz = setTimeout(() => pill.isConnected && laFinal(), 90000);
      }
    } catch {
      /* fără internet: încercăm din nou */
    }
  }, 20000);
  return { pill, opreste: () => ((oprit = true), clearInterval(t), clearTimeout(ragaz)) };
}

// ❓ „Cum se joacă”: la prima deschidere a unui joc, prezentarea lui (ce ai de făcut, cum joci, ce înveți, povestea),
// iar în bara jocului butonul ❓ care o redeschide (tutorial.mjs + tutoriale-date.mjs, încărcate doar la nevoie)
const introJoc = (id, radacina) => import('./tutorial.mjs').then((T) => T.pentruEcran(id, radacina)).catch(() => {});

// 🔧 Piese de construit (atelierul 3D + fișe pentru piese adevărate; modulul se încarcă doar când copilul îl deschide)
async function pieseFamilie(c) {
  if (jlPoarta(c, 'piese')) return;
  try {
    const { pieseEcran } = await import('./piese/acasa.mjs');
    await pieseEcran(c, { pagina, card, h, api, acasa, cronometruJoc, gataPeAzi, confetti: confettiSimplu });
    introJoc('piese');
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Piesele de construit nu s-au putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}

// 🏝️ Ținutul Meșterilor (jocul mare pe motorul „Scânteia”, public/jocuri-mari/tinutul-mesterilor/; se încarcă doar
// când copilul îl deschide). Butonul apare doar dacă serverul spune că jocul e deschis (comutatorul `tinutul` din
// platformă sau familiile din școala demo); oprit, ruta răspunde 404 și în meniu nu apare nimic.
const tinutulDeschis = {};
function tinutulBtn(c) {
  const loc = h('span', { class: 'f-joc-loc', style: 'display:contents' });
  const arata = () => loc.replaceChildren(h('button', { class: 'f-joc tinutul', onclick: () => tinutulFamilie(c) }, h('span', { class: 'ic' }, '🏝️'), h('b', {}, 'Ținutul Meșterilor'), h('small', {}, 'Construiește și ajută-i pe locuitori')));
  tinutulDeschis[c.id] ??= fetch(`/api/familie/copii/${c.id}/tinutul/deschis`).then((r) => r.ok).catch(() => false);
  tinutulDeschis[c.id].then((da) => da && arata());
  return loc;
}
async function tinutulFamilie(c) {
  if (c.ramas === 0) return gataPeAzi(c);
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă Ținutul Meșterilor… 🏝️')));
  try {
    const M = await import('/jocuri-mari/tinutul-mesterilor/joc.mjs');
    await M.porneste({ ...c, kooli: Kooli.personajKooli(c) }, { api, acasa, cronometruJoc, gataPeAzi, confetti: confettiSimplu });
  } catch (e) {
    console.error(e);
    pagina(card(eroare(e.status === 404 ? 'Jocul nu e deschis încă.' : e.message || 'Jocul nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}

// 🧪 Experimentele lui Labo (laboratorul pe ecran + „Facem împreună acasă”; modulul se încarcă doar când copilul îl deschide)
async function experimenteFamilie(c) {
  try {
    const { experimenteEcran } = await import('./experimente/acasa.mjs');
    await experimenteEcran(c, { pagina, card, h, api, acasa, cronometruJoc, gataPeAzi, confetti: confettiSimplu });
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Experimentele nu s-au putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}

// 🏕️ Cercetaș: siguranța în natură, pe vârste (cercetas/acasa.mjs, încărcat doar când copilul îl deschide)
async function cercetasFamilie(c) {
  try {
    const { cercetasEcran } = await import('./cercetas/acasa.mjs');
    await cercetasEcran(c, { pagina, card, h, api, acasa, cronometruJoc, gataPeAzi, confetti: confettiSimplu });
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Cercetașul nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}

// ♟️ Școala de șah (modulul sah.js, încărcat doar când copilul o deschide)
async function sahFamilie(c) {
  if (jlPoarta(c, 'sah')) return;
  try {
    const { sahEcran } = await import('./sah.js');
    await sahEcran(c, { pagina, api, acasa, confetti: confettiSimplu, cronometruJoc, gataPeAzi });
    introJoc('sah');
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Școala de șah nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}

async function cartileFamilie(c) {
  if (jlPoarta(c, 'cartile')) return;
  try {
    const { cartileEcran } = await import('./cartile.js');
    await cartileEcran(c, { pagina, api, acasa, card, eroare, confetti: confettiSimplu, cronometruJoc, gataPeAzi, personajKooli: Kooli.personajKooli });
    introJoc('cartile');
  } catch (e) {
    pagina(card(eroare(e.message || 'Jocul nu s-a putut deschide.')));
  }
}
// 🎓 Școala jocurilor lui Kooli: Kooli îl învață pe copil jocurile clasice (🁫 Domino, 🔢 Sudoku, 🧩 Integrame, 🏝️ Kooliland), apoi joacă împreună
async function scoalaJocuriFamilie(c) {
  if (jlPoarta(c, 'scoala-jocuri')) return;
  try {
    const { scoalaJocuriEcran } = await import('./scoala-jocuri.js');
    await scoalaJocuriEcran(c, { pagina, api, acasa, card, eroare, confetti: confettiSimplu, cronometruJoc, gataPeAzi, personajKooli: Kooli.personajKooli, pozaKooli: Kooli.pozaKooli, spune: (t, o) => Kooli.spuneText(t, o), intro: () => introJoc('kooliland') });
    introJoc('scoala-jocuri');
  } catch (e) {
    pagina(card(eroare(e.message || 'Școala jocurilor nu s-a putut deschide.')));
  }
}
// 🧩 Codez cu Kooli: codare prin blocuri (mașinuța, roboțelul, creionul), de la grădiniță la clasa a IV-a
async function codareFamilie(c) {
  try {
    const { codareEcran } = await import('./codare/ecran.mjs');
    const rad = h('div', { class: 'cd-rad' });
    pagina(rad);
    await codareEcran(rad, { copil: c, api, spune: (t) => Kooli.spuneText(t, { voce: 'M' }), kooli: (px) => imgEmotie(Kooli.personajKooli(c), 'salut', px, { apoi: 3000 }), inapoi: () => acasa(c), confetti: confettiSimplu });
    introJoc('codare');
  } catch (e) {
    pagina(card(eroare(e.message || 'Codez cu Kooli nu s-a putut deschide.')));
  }
}
// 🤔 Ghicitori (3 ani → clasa a IV-a; modulul public/js/ghicitori/acasa.mjs se încarcă doar când copilul îl deschide)
async function ghicitoriFamilie(c) {
  try {
    const { ghicitoriEcran } = await import('./ghicitori/acasa.mjs');
    await ghicitoriEcran(c, { pagina, card, h, api, acasa, cronometruJoc, gataPeAzi, confetti: confettiSimplu, spune: (t) => Kooli.spuneText(t, { voce: 'M' }), kooli: (px) => imgEmotie(Kooli.personajKooli(c), 'salut', px, { apoi: 3000 }) });
  } catch (e) {
    console.error(e);
    pagina(card(eroare(e.message || 'Ghicitorile nu s-au putut deschide.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}
async function gradinaFamilie(c) {
  if (jlPoarta(c, 'gradina')) return;
  try {
    const { gradinaEcran } = await import('./gradina.js');
    await gradinaEcran(c, { pagina, api, acasa, card, eroare, confetti: confettiSimplu, cronometruJoc, gataPeAzi, kooliCiteste, etichetaLectie, butonSunet });
    introJoc('gradina');
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Grădina nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}
async function sporturiFamilie(c) {
  try {
    const { sporturiEcran } = await import('./sporturi.js');
    await sporturiEcran(c, { pagina, api, acasa, card, eroare, confetti: confettiSimplu, cronometruJoc, gataPeAzi });
    introJoc('sporturi');
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Jocul nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}
async function culoriFamilie(c, grup = null) {
  if (jlPoarta(c, 'culori')) return;
  try {
    const { culoriEcran } = await import('./culori.js');
    await culoriEcran(c, { pagina, api, acasa, card, eroare, confetti: confettiSimplu, cronometruJoc, gataPeAzi, kooliCiteste, etichetaLectie, butonSunet, avatarSVG, avatar, personajKooli: Kooli.personajKooli, pozaKooli: Kooli.pozaKooli }, { grup });
    introJoc('culori');
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Bătălia Culorilor nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}

// uneltele de care are nevoie Atelierul de pictură (modulul atelier-familie.js)
const unelteAtelier = () => ({ h, pagina, paginaCentrata, card, api, acasa, eroare, drumul, gataPeAzi, cronometruJoc, galerieDesene, incarcaMotor, genereaza, kooli: Kooli.colt, citesteSingur: Kooli.citesteSingur, spune: Kooli.spuneText });
const atelier = (c) => modul('atelier').then((A) => A.atelierEcran(unelteAtelier(), c)).then(() => introJoc('atelier'));

// =================================================================== De-a meseriile
// Copilul alege o meserie și face o tură de lucru (5–12 sarcini), îmbrăcat în uniforma ei. 50 de niveluri pe meserie,
// în 5 trepte de câte 10 (la fiecare treaptă, o abilitate nouă; la nivelul 10, 20… „🏆 Tura mare”).
const steleText = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n);
async function meseriiEcran(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/meserii`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const castigate = d.meserii.filter((m) => m.stele === 3).length;
  const niveluri = d.meserii.reduce((n, m) => n + m.terminate, 0);
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '👷 De-a meseriile', h('small', {}, `${castigate} din ${d.meserii.length} uniforme · ${niveluri} niveluri trecute`)), h('div', { class: 'dreapta' }, mic(c, 40))),
    card(h('p', { class: 'f-sub f-centru' }, `Alege o meserie! Fiecare are ${d.nivele.length} de niveluri, de la Ucenic la ${d.nivele[d.nivele.length - 1].titlu}. Cu cel puțin 2 stele treci la nivelul următor, iar cu toate sarcinile corecte câștigi uniforma. ${d.banuti.ramase_azi ? `O tură bună: 💰 +${d.banuti.pe_tura} bănuți.` : 'Azi ai primit bănuții de ture; mâine primești din nou.'}`)),
    h('div', { class: 'f-meserii' }, d.meserii.map((m) =>
      h('button', { class: `f-meserie ${m.stele === 3 ? 'castigata' : ''} ${m.terminate === d.nivele.length ? 'legenda' : ''}`, onclick: () => meserieNiveluri(c, m, d) },
        h('div', { class: 'av' }, avatar({ ...c, tinuta: { ...(c.tinuta || {}), cap: m.uniforma } }, 64), h('span', { class: 'ic' }, m.icon)),
        h('b', {}, m.nume),
        h('small', {}, m.terminate ? `Nivelul ${m.terminate} · ${m.titlu}` : m.loc),
        h('div', { class: 'f-nivel-bara', title: `${m.terminate} din ${d.nivele.length} niveluri` }, h('span', { style: { width: `${(100 * m.terminate) / d.nivele.length}%` } })),
        m.stele === 3 ? h('span', { class: 'f-pill' }, '🏅 Uniforma e a ta') : null))),
  );
  if (Kooli.citesteSingur && !Kooli.citesteSingur(c)) Kooli.spuneText('Ce vrei să fii azi? Alege o meserie!').catch?.(() => {});
  introJoc('meserii');
}

/** Cele 50 de niveluri ale unei meserii, pe trepte de câte 10 (file sus): stelele de la fiecare, lacăt la cele încă
 *  închise. Se deschide treapta nivelului de acum. */
function meserieNiveluri(c, m, d, treapta) {
  const mesaj = h('div', {});
  const porneste = async (nivel, b) => {
    b.disabled = true;
    try {
      meserieTura(c, await api(`/copii/${c.id}/meserii/start`, { meserie: m.id, nivel }), d);
    } catch (e) {
      if (e.status === 429) return gataPeAzi(c);
      b.disabled = false;
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  const eu = { ...c, tinuta: { ...(c.tinuta || {}), cap: m.uniforma } };
  const trepte = d.trepte || [{ nr: 1, icon: '🧰', nume: 'Nivelurile', abilitate: '', de_la: 1, pana_la: d.nivele.length }];
  const tr = trepte.find((x) => x.nr === treapta) || trepte.find((x) => m.deschis >= x.de_la && m.deschis <= x.pana_la) || trepte[0];
  const insigne = (d.insigne_la || [5, 10]).join(', ').replace(/, (\d+)$/, ' și $1');
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Meseriile', onclick: () => meseriiEcran(c) }, '←'), h('div', { class: 'nume' }, `${m.icon} ${m.nume}`, h('small', {}, `${m.terminate} din ${d.nivele.length} de niveluri · ${m.titlu}`))),
    card(h('div', { class: `f-meserie-scena ${m.id}` }, h('div', { class: 'f-meserie-eu' }, avatar(eu, 96)), h('div', { class: 'f-meserie-obiect mic' }, m.titlu), h('span', { class: 'fundal' }, m.fundal)),
      h('p', { class: 'f-mic f-centru' }, `Treci un nivel cu cel puțin 2 stele ⭐⭐. La fiecare nivel nou primești bănuți, iar la nivelurile ${insigne}, câte o insignă!`)),
    mesaj,
    // treptele: câte 10 niveluri; o filă pe treaptă, cu nivelurile trecute din ea
    trepte.length > 1 ? h('div', { class: 'f-trepte' }, trepte.map((x) => {
      const trecute = m.niveluri.slice(x.de_la - 1, x.pana_la).filter((st) => st >= 2).length;
      const inchisa = x.de_la > m.deschis;
      return h('button', { class: `f-treapta ${x.nr === tr.nr ? 'aleasa' : ''} ${inchisa ? 'inchisa' : ''} ${trecute === 10 ? 'gata' : ''}`, title: `${x.nume}: nivelurile ${x.de_la}–${x.pana_la}`, onclick: () => meserieNiveluri(c, m, d, x.nr) },
        h('span', { class: 'ic' }, inchisa ? '🔒' : x.icon), h('b', {}, `${x.de_la}–${x.pana_la}`), h('small', {}, `${trecute}/10`));
    })) : null,
    trepte.length > 1 ? h('p', { class: 'f-mic f-centru f-treapta-nume' }, `${tr.icon} ${tr.nume}${tr.nr > 1 ? ` · abilitate nouă: ${tr.abilitate}` : ''}`) : null,
    h('div', { class: 'f-niveluri' }, d.nivele.filter((n) => n.nivel >= tr.de_la && n.nivel <= tr.pana_la).map((n) => {
      const st = m.niveluri[n.nivel - 1];
      const inchis = n.nivel > m.deschis;
      const b = h('button', { class: `f-nivel ${inchis ? 'inchis' : ''} ${n.nivel === m.deschis && st < 2 ? 'acum' : ''} ${st >= 2 ? 'trecut' : ''} ${n.mare ? 'mare' : ''}`, disabled: inchis, onclick: () => porneste(n.nivel, b) },
        h('span', { class: 'nr' }, inchis ? '🔒' : n.nivel),
        h('b', {}, n.mare ? `🏆 ${n.titlu}` : n.titlu),
        h('span', { class: 'stele' }, steleText(st)),
        h('small', {}, `${n.sarcini} sarcini${n.sec ? ` · ⏱️ ${n.sec} s` : ''}`));
      return b;
    })),
  );
  setTimeout(() => document.querySelector('.f-nivel.acum')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
}

function meserieTura(c, t, info) {
  const m = t.meserie;
  const eu = { ...c, tinuta: { ...(c.tinuta || {}), cap: m.uniforma } }; // în tură poartă uniforma meseriei
  let i = 0;
  let corecte = 0;
  const ceas = cronometruJoc(c, info.ramas, () => gataPeAzi(c), { tura: true });
  // de la nivelul 4 e cronometru (dacă nu e „fără cronometru”: atunci serverul trimite sec = 0); copiilor cărora le citește Kooli le dăm timp și pentru citit
  const sec = t.sec ? t.sec + (Kooli.citesteSingur(c) ? 0 : 15) : 0;
  const inapoi = () => (ceas.opreste(), Kooli.cititor.opreste(), meseriiEcran(c));
  const arata = () => {
    const x = t.sarcini[i];
    const k = i;
    let raspuns = false;
    let nod = null;
    const trimite = async (n, btn) => {
      if (raspuns) return;
      raspuns = true;
      Kooli.cititor.opreste();
      variante.forEach((b) => (b.disabled = true));
      let r;
      try {
        r = await api(`/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i: k, ales: n });
      } catch (e) {
        return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi }, '← Meseriile'))));
      }
      if (r.corect) corecte++;
      NPot.tine(c, r.nivel_potrivit); // 🎯 contează pentru tura următoare
      variante[r.raspuns]?.classList.add('bine');
      if (!r.corect) btn?.classList.add('rau');
      persoana.classList.add(r.corect ? 'bucuros' : 'trist');
      await new Promise((ok) => setTimeout(ok, r.corect ? 900 : 1800));
      if (r.gata) return (ceas.opreste(), meserieFinal(c, m, r.rezultat, info));
      i++;
      arata();
    };
    const variante = x.choices.map((v, n) => h('button', { class: 'f-varianta', onclick: (e) => trimite(n, e.currentTarget) }, v));
    const persoana = h('div', { class: 'f-meserie-eu' }, avatar(eu, 96));
    const bara = sec ? h('div', { class: 'f-timp' }, h('span', {})) : null;
    pagina(
      h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Ieși', onclick: inapoi }, '←'), h('div', { class: 'nume' }, `${m.icon} ${m.nume} · nivelul ${t.nivel}`, h('small', {}, `${m.loc} · sarcina ${i + 1} din ${t.sarcini.length}`)), h('div', { class: 'dreapta' }, ceas.pill, t.nivel_potrivit ? h('span', { class: 'f-pill', title: 'Nivelul numerelor (se potrivește singur)' }, NPot.eticheta(t.nivel_potrivit.nivel)) : null, h('span', { class: 'f-pill' }, `✅ ${corecte}`))),
      // la prima sarcină: tura mare (nivelul 10, 20…) sau abilitatea nouă a treptei (nivelul 11, 21…)
      i === 0 && (t.mare || t.abilitate_noua) ? h('div', { class: 'f-ok galben f-centru' }, t.mare ? `🏆 Tura mare! Câte puțin din tot ce ai învățat la ${m.nume.toLowerCase()}.` : `${t.treapta?.icon || '✨'} Abilitate nouă: ${t.abilitate_noua}!`) : null,
      (nod = card(
        h('div', { class: `f-meserie-scena ${m.id}` }, persoana, h('div', { class: 'f-meserie-obiect' }, x.scena), h('span', { class: 'fundal' }, m.fundal)),
        h('div', { class: 'f-meserie-progres' }, t.sarcini.map((_, k2) => h('i', { class: k2 < i ? 'facut' : k2 === i ? 'acum' : '' }))),
        bara,
        kooliCiteste(c, { prompt: x.text, rostit: x.rostit, choices: x.choices }, () => nod),
        h('h2', { class: 'f-intrebare' }, x.text),
        h('div', { class: `f-variante ${x.choices.length > 2 && x.choices.every((v) => String(v).length <= 28) ? 'doua' : ''}` }, variante),
      )),
    );
    if (sec) {
      bara.firstChild.style.animation = `f-golire ${sec}s linear forwards`;
      setTimeout(() => k === i && !raspuns && nod.isConnected && trimite(-1, null), sec * 1000);
    }
  };
  arata();
}
function meserieFinal(c, m, r, info) {
  if (r.coins != null) c.coins = r.coins;
  if (r.uniforma) c.tinuta = { ...(c.tinuta || {}) }; // uniforma e acum în garderobă (o îmbracă de acolo)
  const [titlu, text] = r.stele === 3 ? ['Tură perfectă!', `Ai făcut toate cele ${r.din} sarcini corect.`]
    : r.stele === 2 ? ['Bravo, nivel trecut!', `${r.corecte} din ${r.din} sarcini corecte. Pentru toate stelele, mai încearcă o dată!`]
      : r.stele === 1 ? ['Aproape!', `${r.corecte} din ${r.din} sarcini corecte. Ai nevoie de 2 stele ca să treci nivelul. Mai încearcă!`]
        : ['Mai exersează puțin!', `${r.corecte} din ${r.din} sarcini corecte. Fiecare meserie se învață cu răbdare!`];
  const start = async (nivel, b) => {
    b.disabled = true;
    try {
      const info2 = await api(`/copii/${c.id}/meserii`);
      if (info2.ramas === 0) return gataPeAzi(c); // timpul s-a terminat în tura de acum: tura nouă nu mai pornește
      meserieTura(c, await api(`/copii/${c.id}/meserii/start`, { meserie: m.id, nivel }), info2);
    } catch (e) {
      if (e.status === 429) return gataPeAzi(c);
      b.disabled = false;
      b.after(eroare(e.message));
    }
  };
  const btnUrm = r.deblocat ? h('button', { class: 'btn-mare', onclick: (e) => start(r.deblocat, e.currentTarget) }, `▶ Nivelul ${r.deblocat}`) : null;
  const btnIar = h('button', { class: r.deblocat ? 'f-btn' : 'btn-mare', onclick: (e) => start(r.nivel, e.currentTarget) }, `🔁 Nivelul ${r.nivel} din nou`);
  pagina(card(
    h('div', { class: 'f-intro' },
      h('div', { class: 'f-meserie-eu mare' }, avatar({ ...c, tinuta: { ...(c.tinuta || {}), cap: m.uniforma } }, 130)),
      h('p', { class: 'f-mic' }, `${m.icon} ${m.nume} · nivelul ${r.nivel}`),
      h('div', { class: 'f-stele-mari' }, steleText(r.stele)), h('h1', {}, titlu), h('p', { class: 'f-sub' }, text),
      r.ultimul && r.trecut ? h('div', { class: 'f-ok galben' }, `🏆 Ai terminat toate nivelurile! Ești ${m.nume.toLowerCase()}: ${r.titlu}!`)
        : r.deblocat ? h('div', { class: 'f-ok' }, `🔓 Ai deblocat nivelul ${r.deblocat}! Acum ești „${r.titlu}”.`) : null,
      r.treapta_noua ? h('div', { class: 'f-ok galben' }, `${r.treapta_gata?.icon || '🏆'} Ai terminat o treaptă! Urmează ${r.treapta_noua.icon} ${r.treapta_noua.nume}, cu ceva nou de învățat: ${r.treapta_noua.abilitate}.`) : null,
      r.bani || r.bani_nivel ? h('p', { class: 'f-ok' }, `💰 +${r.bani + r.bani_nivel} bănuți!${r.bani_nivel ? ` (${r.bani_nivel} pentru nivelul nou)` : ''}`) : null,
      ...(r.insigne || []).map((x) => h('div', { class: 'f-ok galben' }, `🎖️ Insignă nouă: „${x}”`)),
      r.uniforma ? h('div', { class: 'f-ok galben' }, `🏅 Ai câștigat uniforma de ${m.nume.toLowerCase()} și insigna „${r.uniforma.insigna}”! O găsești în garderobă.`) : null,
      // 🎯 nivelul numerelor (la matematică) pentru tura următoare; „Vreau mai greu” urcă pe loc
      NPot.rand(c, 'matematica')),
    h('div', { class: 'f-rand-btn' },
      btnUrm, btnIar,
      r.uniforma ? h('button', { class: 'f-btn', onclick: () => garderoba(c, 'cap') }, '👕 La garderobă') : null,
      h('button', { class: 'f-btn alb', onclick: async () => {
        const d = await api(`/copii/${c.id}/meserii`).catch(() => null);
        const x = d?.meserii.find((y) => y.id === m.id);
        x ? meserieNiveluri(c, x, d) : meseriiEcran(c);
      } }, '🗺️ Nivelurile')),
  ));
  if (r.stele === 3 || r.deblocat || (r.ultimul && r.trecut)) confettiSimplu();
}
// =================================================================== 🏙️ Orașul sKOOLplay
// Copilul conduce prin centrul orașului (3D, modulul oras.js). La o clădire cu meserie începe o tură de lucru:
// la fiecare sarcină conduce până la clădirea arătată de săgeată și acolo răspunde la o întrebare.
// Kooli stă în dreapta, în mașină, și îi spune ce are de făcut (cu emoțiile lui; trist doar la un răspuns greșit).
// Locurile de vizitat din cartiere (fără meserie): Kooli spune ceva interesant
const ORAS_LOCURI = {
  'loc-joaca': 'Pe tobogan coborâm pe rând și cu picioarele înainte. Așa nu se lovește nimeni! 🛝',
  farul: 'Farul luminează noaptea, ca vapoarele să găsească drumul spre port și să nu se lovească de mal. 🗼',
  fantana: 'Pe vremuri, oamenii de la sat scoteau apa din fântână cu găleata. Apa era rece și bună! 🪣',
  'piata-personaje': 'Aici, în Piața personajelor, ne adunăm toți la serbări. Fiecare personaj are casa lui pe stradă: intră și salută-i! ⛲',
  carusel: 'Caruselul se învârte încet, iar căluții urcă și coboară. Ne ținem bine și stăm pe căluț până se oprește! 🎠',
};
/** 👫 Invitația în oraș: prietenul primește invitația, iar orașul se deschide și îl așteaptă. */
async function orasOnlineInvita(c, prieten) {
  await orasGrup(c, 'centru', prieten.id);
}
/** 👫 Orașul cu prietenii (până la 20): gazda deschide camera, invită (pe cine a ales sau din panou) și intră. */
async function orasGrup(c, cartierId = 'centru', spre = null) {
  const cam = await api(`/copii/${c.id}/grup`, { joc: 'oras' });
  if (spre) await api(`/copii/${c.id}/grup/${cam.id}/invita`, { spre });
  orasEcran(c, cartierId, { grup: cam.id, invita: !spre && !cam.membri.length });
}
async function orasEcran(c, cartierId = 'centru', { grup = null, invita = false } = {}) {
  if (jlPoarta(c, 'oras')) return;
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă orașul… 🏙️')));
  let d;
  let M;
  let S; // 🎯 ce am de făcut acum (oras-scop.mjs)
  try {
    [d, M, S] = await Promise.all([api(`/copii/${c.id}/oras?cartier=${encodeURIComponent(cartierId)}`), import('./oras.js'), import('./oras-scop.mjs')]);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  document.querySelector('.lume-ecran')?.remove();
  const persK = Kooli.personajKooli(c);
  const scena = h('div', { class: 'lume-scena' });
  const strat = h('div', { class: 'lume-strat' });
  let dupaId = new Map(d.cladiri.map((x) => [x.id, x]));
  const meserieLa = (cl) => d.meserii.find((m) => m.cladire === cl.id);
  const st3 = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n);
  let joc = null;
  let tura = null; // { t, k, corecte }
  // 👫 cu prietenii (în grup): cine e în oraș și unde e fiecare
  const G = grup ? { gid: grup, leg: null, d: null, membri: new Map(), poz: new Map(), avatare: new Map(), gata: false, tPoz: null, ultima: '' } : null;
  const numeDe = (id) => G?.membri.get(id)?.first_name || 'prietenul tău';
  const ceas = cronometruJoc(c, d.ramas, () => iesi(() => gataPeAzi(c)));
  const iesi = (unde) => {
    ceas.opreste();
    if (G && !G.gata) {
      G.gata = true;
      clearInterval(G.tPoz);
      G.leg?.inchide();
    }
    joc?.distruge();
    ecran.remove();
    document.body.classList.remove('lume-deschisa');
    unde();
  };
  // Kooli, în colț: o replică scurtă, cu emoția potrivită
  const kooliFata = h('div', { class: 'oras-kooli-fata' });
  const kooliText = h('div', { class: 'oras-kooli-text' });
  const kooliEl = h('div', { class: 'oras-kooli' }, kooliFata, kooliText);
  let ultimaStare = null;
  const spune = (text, stare = 'salut') => {
    kooliText.textContent = text;
    if (stare !== ultimaStare) {
      ultimaStare = stare;
      kooliFata.replaceChildren(imgEmotie(persK, stare, 58));
    }
    kooliEl.classList.add('vizibil');
  };
  const titluEl = h('span', {});
  const deseneazaTitlu = () => titluEl.replaceChildren(d.cartier.id === 'centru' ? '🏙️ Orașul sKOOLplay' : `${d.cartier.icon} ${d.cartier.nume}`);
  deseneazaTitlu();
  const steleEl = h('small', {});
  const deseneazaStele = () => steleEl.replaceChildren(`⭐ ${d.stele} din ${d.stele_max} · 🚦 ${d.semafor.opriri}/${d.semafor.permis}`);
  deseneazaStele();
  const turaEl = h('div', { class: 'oras-tura' });
  // 🎯 „Acum: …” + „De ce: …”, cu busola spre țintă: copilul știe mereu ce are de făcut (bannerul din stânga sus)
  const busola = h('span', { class: 'oras-busola', 'aria-hidden': 'true' }, '⬆');
  const scopAcum = h('b', {});
  const scopUnde = h('small', { class: 'unde' });
  const scopDeCe = h('span', {});
  const btnAltceva = h('button', { class: 'oras-scop-btn', type: 'button', title: 'Alt loc unde e nevoie de ajutor', onclick: (e) => (e.stopPropagation(), altaPropunere()) }, '🔀 Altceva');
  const scopEl = h('div', { class: 'oras-scop', role: 'status', 'aria-live': 'polite', title: 'Atinge ca să vezi mai mult sau mai puțin', onclick: () => scopEl.classList.toggle('mic') },
    busola,
    h('div', { class: 'txt' },
      h('span', { class: 'acum' }, '🎯 Acum: ', scopAcum),
      scopUnde,
      h('span', { class: 'dece-rand' }, '💡 De ce: ', scopDeCe),
      h('span', { class: 'oras-scop-btns' }, btnAltceva,
        h('button', { class: 'oras-scop-btn', type: 'button', onclick: (e) => (e.stopPropagation(), import('./tutorial.mjs').then((T) => T.intro('oras', { forta: true })).catch(() => {})) }, '❓ Cum se joacă'))));
  const sus = h('div', { class: 'lume-sus' },
    h('button', { class: 'lume-btn', title: 'Ieși din oraș', onclick: () => iesi(() => inapoiSau(c)) }, '←'),
    h('div', { class: 'lume-titlu' }, titluEl, steleEl),
    h('div', { class: 'lume-dreapta' }, ceas.pill,
      G ? h('button', { class: 'lume-btn', title: 'Reacții pentru prieteni', onclick: () => reactii() }, '😊') : null,
      G ? h('button', { class: 'lume-btn', title: 'Cine e în oraș', onclick: () => membriPanou() }, '👫')
        : h('button', { class: 'lume-btn impreuna', title: 'Joacă în oraș cu prietenii', onclick: async (e) => {
          e.currentTarget.disabled = true;
          try {
            const cart = d.cartier.id;
            const cam = await api(`/copii/${c.id}/grup`, { joc: 'oras' });
            iesi(() => orasEcran(c, cart, { grup: cam.id, invita: !cam.membri.length }));
          } catch (er) {
            e.currentTarget.disabled = false;
            spune(er.message, 'ganditor');
          }
        } }, '👫', h('span', { class: 't' }, ' Împreună')),
      h('button', { class: 'lume-btn', title: 'Harta: alege unde mergi', onclick: () => harta() }, '🗺️')));
  // 👫 cu prietenii: câți sunt în oraș și reacțiile (fără chat)
  const prietenEl = h('div', { class: 'oras-prieten' });
  const reactiiEl = h('div', { class: 'oras-reactii' });
  // sub bara de sus: scena 3D și etichetele ei (tura, prietenii, reacțiile), măsurate de la marginea scenei
  const zona = h('div', { class: 'oras-zona' }, scena, turaEl, scopEl, G ? prietenEl : null, G ? reactiiEl : null);
  const ecran = h('div', { class: `lume-ecran oras cu-scop ${G ? 'grup' : ''}` }, sus, zona, kooliEl, strat);
  document.body.append(ecran);
  document.body.classList.add('lume-deschisa');

  const panou = (...copii) => {
    joc?.setPauza(true);
    strat.classList.add('deschis');
    const p = h('div', { class: 'lume-panou' }, ...copii);
    strat.replaceChildren(p);
    return p;
  };
  const inchide = () => {
    strat.classList.remove('deschis');
    strat.replaceChildren();
    joc?.setPauza(false);
  };
  const deseneazaTura = () => {
    if (!tura) return turaEl.classList.remove('vizibil');
    const m = tura.t.meserie;
    turaEl.replaceChildren(h('b', {}, `${m.icon} ${m.nume}`), h('span', {}, ` · sarcina ${Math.min(tura.k + 1, tura.t.sarcini.length)} din ${tura.t.sarcini.length}`));
    turaEl.classList.add('vizibil');
  };

  // 🗺️ harta: toate clădirile, pe rânduri, ca pe stradă; atingi una și săgeata te duce acolo
  function harta() {
    if (tura) return spune('Mai întâi terminăm tura! Urmează săgeata portocalie. 🧡', 'curios');
    const rand = (r) => h('div', { class: 'oras-harta-rand' }, d.cladiri.filter((x) => x.rand === r).sort((a, b) => a.col - b.col).map((x) => {
      const m = meserieLa(x);
      const prieten = x.personaj && d.case?.prieteni.includes(x.personaj);
      return h('button', { class: `oras-harta-cl ${x.fel === 'apa' ? 'apa' : ''}`, style: { background: x.culoare }, onclick: () => {
        inchide();
        joc.setTinta(x.id);
        spune(`Mergem la ${x.icon} ${x.nume}! Urmează săgeata portocalie.`, 'curios');
      } }, h('span', { class: 'ic' }, x.icon), h('b', {}, x.nume), m ? h('small', {}, st3(m.stele)) : prieten ? h('small', {}, '💛 prieteni') : null);
    }));
    const randuri = [];
    for (let r = 0; r < d.cartier.rows; r++) {
      if (d.cartier.id === 'centru' && r === 2) randuri.push(h('div', { class: 'oras-bulevard' }, '🚦 Bulevardul Meseriilor 🚦'));
      randuri.push(rand(r));
    }
    panou(h('h2', {}, `🗺️ ${d.cartier.icon} ${d.cartier.nume}: unde mergem?`), ...randuri,
      h('p', { class: 'f-mic f-centru' }, '🚉 Cu trenul de la gară ajungi în celelalte cartiere.'),
      h('button', { class: 'f-btn alb', onclick: inchide }, 'Înapoi la volan'));
  }

  // ajuns la o clădire (fără tură)
  function laCladire(cl) {
    if (joc.tinta?.id === cl.id) joc.setTinta(null);
    if (cl.id === 'casa') {
      const facute = d.meserii.filter((m) => m.ture);
      return panou(h('h2', {}, '🏠 Casa mea'),
        h('p', {}, facute.length ? `Meseriile în care ai lucrat în oraș (${facute.length} din ${d.meserii.length}):` : 'Încă n-ai lucrat în nicio meserie. Mergi la o clădire și începe o tură!'),
        facute.length ? h('div', { class: 'oras-insigne' }, facute.map((m) => h('span', { class: 'f-pill' }, `${m.icon} ${m.nume} ${st3(m.stele)}`))) : null,
        h('p', { class: 'f-mic' }, `🏡 Kooli, Bipo, Cifo și ceilalți te așteaptă în casele lor, pe Strada personajelor: ia trenul de la 🚉 Gară! Ești prieten cu ${d.case?.prieteni.length || 0} din ${d.case?.total || 21}.`),
        h('div', { class: 'f-rand-btn' },
          h('button', { class: 'btn-mare', onclick: inchide }, '🚗 La volan'),
          h('button', { class: 'f-btn alb', onclick: deschideGaraj }, '🔧 Garajul meu')));
    }
    if (cl.id.startsWith('gara')) return gara(cl);
    if (cl.fel === 'casa') return casaPersonaj(cl);
    if (cl.fel === 'loc') {
      spune(ORAS_LOCURI[cl.id] || `Am ajuns la ${cl.icon} ${cl.nume}!`, 'curios');
      return panou(h('div', { class: 'oras-cl-sus', style: { background: cl.culoare } }, h('span', { class: 'ic' }, cl.icon), h('div', {}, h('h2', {}, cl.nume), h('div', {}, 'Un loc de vizitat'))),
        h('p', {}, ORAS_LOCURI[cl.id] || ''),
        h('button', { class: 'btn-mare', onclick: inchide }, '🚗 La volan'));
    }
    const m = meserieLa(cl);
    if (!m) return;
    spune(`Am ajuns la ${cl.icon} ${cl.nume}! Vrei să fii ${m.nume.toLowerCase()}?`, 'curios');
    const mesaj = h('div', {});
    panou(h('div', { class: 'oras-cl-sus', style: { background: cl.culoare } }, h('span', { class: 'ic' }, cl.icon), h('div', {}, h('h2', {}, cl.nume), h('div', {}, `Meseria: ${m.icon} ${m.nume}`))),
      h('p', { class: 'f-centru oras-stele' }, st3(m.stele)),
      h('p', {}, `O tură de lucru: ${d.sarcini_pe_tura} sarcini prin oraș. La fiecare, conduci până unde arată săgeata și răspunzi la o întrebare.`),
      d.banuti.ramase_azi ? h('p', { class: 'f-mic' }, `💰 +${d.banuti.pe_tura} bănuți pentru o tură bună (încă ${d.banuti.ramase_azi} azi)`) : h('p', { class: 'f-mic' }, 'Azi ai adunat toți bănuții din oraș. Stelele se adună în continuare! ⭐'),
      mesaj,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare', onclick: async (e) => {
          e.currentTarget.disabled = true;
          try {
            incepeTura(await api(`/copii/${c.id}/oras/start`, { meserie: m.id }));
          } catch (er) {
            e.currentTarget.disabled = false;
            mesaj.replaceChildren(eroare(er.message));
          }
        } }, '▶ Începe tura'),
        h('button', { class: 'f-btn alb', onclick: () => (inchide(), spune('Bine, ne plimbăm! Alege altă clădire.', 'salut')) }, 'Mai târziu')));
  }

  // 🏡 casa unui personaj: te salută, îți spune cine e și ce predă (doar text, fără voce nouă), te duce la lecțiile
  // materiei lui și îți pune o întrebare din materie (1 bănuț pentru un răspuns bun, o dată pe zi la fiecare casă)
  async function casaPersonaj(cl) {
    spune(`Am ajuns la ${cl.icon} ${cl.nume}! Hai să batem la ușă. 🚪`, 'fericit');
    panou(h('p', { class: 'f-centru' }, 'Cioc, cioc! 🚪'));
    let v;
    try {
      v = await api(`/copii/${c.id}/oras/casa`, { personaj: cl.personaj });
    } catch (e) {
      if (e.status === 429) return iesi(() => gataPeAzi(c));
      return panou(eroare(e.message), h('button', { class: 'btn-mare', onclick: inchide }, '🚗 La volan'));
    }
    const p = v.personaj;
    // la Kooli acasă: doar Kooli-ul ales de copil (băiat sau fată)
    const cine = p.id === 'kooli' ? persK : p.id;
    const fata = imgEmotie(cine, 'salut', 150, { cls: 'oras-casa-img' });
    const fete = h('div', { class: 'oras-casa-fete' }, fata);
    const zonaQ = h('div', { class: 'oras-casa-q' });
    const bani = v.banuti;
    const despreBani = () => (bani.aici_azi ? `Azi ai primit deja bănuțul de la ${p.nume}. Poți răspunde din nou, pentru antrenament! 💪`
      : bani.ramase_azi ? `💰 Un răspuns bun: +${bani.pe_raspuns} bănuț (încă ${bani.ramase_azi} ${bani.ramase_azi === 1 ? 'casă' : 'case'} azi)`
        : 'Azi ai adunat toți bănuții de la case. Răspunde pentru antrenament! 💪');
    const lectii = v.are_lectii ? h('button', { class: 'f-btn alb', onclick: () => iesi(() => ((materieAleasa[c.id] = p.materie), acasa(c))) }, `📚 Lecțiile lui ${p.nume}`) : null;
    function intrebarea() {
      const q = v.intrebare;
      let nod = null;
      const variante = q.choices.map((txt, i) => h('button', { class: 'f-varianta', onclick: async () => {
        variante.forEach((b) => (b.disabled = true));
        let r;
        try {
          r = await api(`/copii/${c.id}/oras/casa/raspuns`, { vizita: v.vizita, ales: i });
        } catch (e) {
          return zonaQ.append(eroare(e.message));
        }
        variante[r.raspuns]?.classList.add('bine');
        window.Joc?.sunet?.[r.corect ? 'ok' : 'gresit']?.();
        d.case = r.case;
        d.coins = r.coins;
        arataEmotie(fata, cine, r.corect ? 'bravo' : 'trist');
        if (r.corect) spune(`Bravo! Ai răspuns bine, iar ${p.nume} se bucură! 🎉`, 'bravo');
        else {
          variante[i].classList.add('rau');
          spune(`Nu-i nimic! Răspunsul bun era: ${q.choices[r.raspuns]}. Data viitoare iese! 💪`, 'trist');
        }
        zonaQ.append(
          r.bani ? h('div', { class: 'lume-rezultat' }, h('span', { class: 'mare' }, `💰 +${r.bani}`), h('b', {}, `bănuț de la ${p.nume}!`)) : null,
          r.insigna ? h('div', { class: 'lume-rezultat' }, h('span', { class: 'mare' }, '🏅'), h('b', {}, `Insignă nouă: ${r.insigna}`)) : null,
          h('div', { class: 'f-rand-btn' },
            h('button', { class: 'btn-mare', onclick: () => casaPersonaj(cl) }, '🔁 Încă o întrebare'),
            h('button', { class: 'f-btn alb', onclick: () => (inchide(), spune('Pe cine vizităm acum? 🏡', 'curios')) }, '🚗 La volan')));
        zonaQ.lastElementChild?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
        if (r.insigna) confettiSimplu();
      } }, txt));
      zonaQ.replaceChildren(h('h3', {}, `❓ Întrebarea lui ${p.nume}`), h('p', { class: 'f-mic' }, despreBani()),
        (nod = h('div', {}, kooliCiteste(c, q, () => nod), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt))),
        h('div', { class: 'f-variante' }, variante));
    }
    if (v.intrebare) {
      zonaQ.append(h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare', onclick: intrebarea }, `❓ Întrebarea lui ${p.nume}`),
        h('button', { class: 'f-btn alb', onclick: inchide }, '🚗 La volan')));
    } else zonaQ.append(h('button', { class: 'btn-mare', onclick: inchide }, '🚗 La volan'));
    const pan = panou(h('div', { class: 'oras-cl-sus oras-casa-sus', style: { background: p.perete, borderColor: p.acoperis } }, h('span', { class: 'ic' }, p.icon), h('div', {}, h('h2', {}, cl.nume), h('div', {}, p.materie === 'amestec' ? 'Kooli băiat și Kooli fată' : `Materia: ${p.despre}`))),
      fete,
      h('p', { class: 'oras-casa-replica' }, p.replica),
      lectii,
      zonaQ);
    pan.classList.add('oras-casa');
  }

  // 🚉 gara: trenul duce în celelalte cartiere (se deschid cu stelele de oraș)
  function gara(cl) {
    const alte = d.cartiere.filter((k) => k.id !== d.cartier.id);
    spune('Unde mergem cu trenul? 🚆', 'curios');
    panou(h('h2', {}, `🚉 ${cl.nume}`),
      h('p', {}, 'Alege unde mergi cu trenul. Cartierele noi se deschid cu stelele adunate în oraș.'),
      h('div', { class: 'oras-gara' }, alte.map((k) => h('button', {
        class: `oras-gara-k ${k.deschis ? '' : 'inchis'}`,
        disabled: !k.deschis,
        onclick: () => calatoreste(k.id),
      }, h('span', { class: 'ic' }, k.deschis ? k.icon : '🔒'), h('b', {}, k.nume),
      h('small', {}, k.deschis ? (k.id === 'centru' ? 'Înapoi acasă, în centru' : k.case ? `🏡 ${k.case} de case · ești prieten cu ${d.case?.prieteni.length || 0}` : `⭐ ${k.stele} din ${k.stele_max} · ${k.incercate} din ${k.meserii} meserii`) : `Se deschide la ${k.prag} ⭐ (ai ${d.stele})`),
      k.testare ? h('small', { class: 'oras-test' }, 'deschis pentru testare') : null))),
      h('button', { class: 'f-btn alb', onclick: inchide }, '🚗 Rămân aici'));
  }
  async function calatoreste(id) {
    const tren = h('div', { class: 'oras-tren' }, h('span', {}, '🚆💨'));
    panou(h('h2', { class: 'f-centru' }, 'Toată lumea în tren!'), tren, h('p', { class: 'f-centru' }, 'Tu-tuuu! 🎶'));
    let nou;
    try {
      [nou] = await Promise.all([api(`/copii/${c.id}/oras?cartier=${encodeURIComponent(id)}`), new Promise((r) => setTimeout(r, 1400))]);
    } catch (e) {
      return panou(eroare(e.message), h('button', { class: 'f-btn alb', onclick: inchide }, '🚗 La volan'));
    }
    Object.assign(d, nou);
    dupaId = new Map(d.cladiri.map((x) => [x.id, x]));
    joc?.distruge();
    joc = creeazaJoc(d.cladiri.find((x) => x.id.startsWith('gara'))?.id);
    if (G) {
      trimiteG({ t: 'anunt', tip: 'cartier', cartier: d.cartier.id });
      for (const id of G.membri.keys()) aplicaAmic(id);
      deseneazaGrup();
    }
    deseneazaTitlu();
    deseneazaStele();
    inchide();
    const k = d.cartier;
    spune(k.id === 'centru' ? 'Am ajuns acasă, în centrul orașului! 🏙️' : k.id === 'personaje' ? 'Bine ai venit pe 🏡 Strada personajelor! Aici are fiecare personaj casa lui. Oprește în cercul galben din fața unei case și intră!' : `Bine ai venit în ${k.icon} ${k.nume}! Aici sunt 6 meserii noi. Unde mergem prima dată?`, 'fericit');
  }
  // 🔧 garajul: vehicule și culori, cumpărate o singură dată cu bănuți
  async function deschideGaraj() {
    try {
      Object.assign(d, await api(`/copii/${c.id}/oras?cartier=${d.cartier.id}`)); // bănuții câștigați între timp
    } catch {
      /* rămâne ce știam */
    }
    garaj();
  }
  function garaj() {
    const G = d.garaj;
    const mesaj = h('div', {});
    const alege = async (corp) => {
      try {
        const r = await api(`/copii/${c.id}/oras/garaj`, corp);
        d.garaj = r.garaj;
        d.coins = r.coins;
        joc.setVehicul(r.garaj.vehicul, r.garaj.hex);
        if (r.cumparat) {
          window.Joc?.sunet?.ok?.();
          spune('Super! Arată minunat! 🤩', 'bravo');
        }
        garaj();
      } catch (e) {
        mesaj.replaceChildren(eroare(e.message));
      }
    };
    const pret = (x) => (x.are ? '' : ` · 💰 ${x.pret}`);
    panou(h('h2', {}, '🔧 Garajul meu'),
      h('p', { class: 'f-centru' }, `💰 Ai ${d.coins} bănuți`),
      h('h3', {}, 'Cu ce conduci?'),
      h('div', { class: 'oras-garaj' }, G.vehicule.map((v) => h('button', {
        class: `oras-garaj-x ${G.vehicul === v.id ? 'ales' : ''} ${v.are ? '' : 'nou'}`,
        onclick: () => alege({ vehicul: v.id }),
      }, h('span', { class: 'ic' }, v.icon), h('small', {}, v.nume + pret(v))))),
      h('h3', {}, 'Ce culoare?'),
      h('div', { class: 'oras-garaj' }, G.culori.map((x) => h('button', {
        class: `oras-garaj-x ${G.culoare === x.id ? 'ales' : ''} ${x.are ? '' : 'nou'}`,
        onclick: () => alege({ culoare: x.id }),
      }, h('span', { class: 'oras-bulina', style: { background: x.hex } }), h('small', {}, x.nume + pret(x))))),
      h('p', { class: 'f-mic' }, 'Ce cumperi rămâne al tău. Mașina de pompieri e mereu roșie! 🚒'),
      mesaj,
      h('button', { class: 'btn-mare', onclick: inchide }, '🚗 La volan'));
  }

  // 😊 reacțiile: o listă fixă, fără text scris (nu oprește jocul)
  function reactii() {
    if (reactiiEl.classList.toggle('vizibil') === false) return;
    const aici = [...G.membri.values()].filter((x) => joc.vadAmic(x.id));
    reactiiEl.replaceChildren(
      ...Object.entries(G.d?.reactii || {}).map(([k, t]) => h('button', { class: 'oras-reactie', onclick: () => {
        trimiteG({ t: 'r', k });
        reactiiEl.classList.remove('vizibil');
        spune(`Le-ai trimis prietenilor: ${t}`, 'fericit');
      } }, t)),
      ...aici.slice(0, 3).map((x) => h('button', { class: 'oras-reactie mergi', onclick: () => {
        reactiiEl.classList.remove('vizibil');
        if (tura) return spune('Mai întâi terminăm tura! Urmează săgeata portocalie. 🧡', 'curios');
        if (joc.urmeazaPrieten(true, x.id)) spune(`Mergem la ${x.first_name}! Urmează săgeata portocalie. 👫`, 'curios');
      } }, `📍 Mergi la ${x.first_name}`)),
      ...(!aici.length && G.membri.size ? [h('small', { class: 'oras-reactii-nota' }, 'Prietenii sunt în alt cartier. Luați trenul de la gară! 🚉')] : []));
  }
  // 👫 cine e în oraș; gazda invită și poate trimite pe cineva acasă
  async function membriPanou() {
    if (!G.d) return spune('Încă intrăm în oraș… 📶', 'ganditor');
    const GC = await import('./grup-comun.js');
    panou(GC.panouMembri({
      U: unelteGrup(), c, gid: G.gid, d: G.d, membri: G.membri,
      unde: 'în oraș',
      despre: `Conduceți împreună prin orașul ${G.d.gazda.gender === 'F' ? 'ei' : 'lui'} ${G.d.gazda.first_name}. Vă vedeți mașinile când sunteți în același cartier. Fiecare își face turele lui și își câștigă stelele lui.`,
      alunga: (id) => {
        trimiteG({ t: 'alunga', id });
        G.membri.delete(id);
        joc.scoateAmic(id);
        deseneazaGrup();
      },
      inapoi: ['🚗 La volan', inchide],
    }));
  }
  const avatarDe = (x) => {
    if (!G.avatare.has(x.id)) G.avatare.set(x.id, avatarSVG({ gender: x.gender, level: x.level, tinuta: x.tinuta }));
    return G.avatare.get(x.id);
  };
  // mașina unui prieten: doar dacă e în același cartier cu mine
  function aplicaAmic(id) {
    const x = G.membri.get(id);
    const p = G.poz.get(id);
    if (!x || !joc) return;
    joc.setAmic(id, p && p.cartier === d.cartier.id ? p : null, { nume: x.first_name, avatarSVG: avatarDe(x) });
  }
  const deseneazaGrup = () => {
    if (!G) return;
    const n = G.membri.size + 1;
    const aici = [...G.poz.entries()].filter(([id, p]) => G.membri.has(id) && p.cartier === d.cartier.id).length;
    prietenEl.replaceChildren(h('span', {}, '👫'),
      h('span', {}, !G.d ? 'Intrăm în oraș…' : n === 1 ? (G.d.eu_gazda ? 'Apasă 👫 ca să inviți prieteni' : 'Doar tu, deocamdată') : `${n} copii în oraș${aici ? ` · ${aici} aici` : ''}`));
    prietenEl.classList.add('vizibil');
  };
  const trimiteG = (x) => G?.leg?.trimite(x);
  const plecat = (text) => iesi(() => pagina(card(h('p', { class: 'f-centru' }, text), h('div', { class: 'f-rand-btn' },
    h('button', { class: 'btn-mare', onclick: () => orasEcran(c) }, '🏙️ Orașul meu'),
    h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul')))));
  async function conecteazaGrup() {
    const GC = await import('./grup-comun.js');
    if (G.gata) return;
    G.leg = GC.legatura(c, G.gid, {
      bun: (m, prima) => {
        G.d = m;
        if (m.ramas === 0) return iesi(() => gataPeAzi(c));
        const ramasi = new Set(m.membri.map((x) => x.id));
        for (const id of G.membri.keys()) if (!ramasi.has(id)) joc.scoateAmic(id);
        G.membri.clear();
        for (const x of m.membri) if (x.id !== m.eu.id) G.membri.set(x.id, x);
        for (const [id, x, z, hh, v, cartier, vehicul, hex] of m.pozitii || []) G.poz.set(id, { x, z, h: hh, v, cartier, vehicul, hex });
        for (const id of G.membri.keys()) aplicaAmic(id);
        deseneazaGrup();
        if (!prima) return spune('✓ Suntem din nou în oraș cu prietenii!', 'fericit');
        spune(m.eu_gazda ? (G.membri.size ? 'Orașul tău e deschis pentru prieteni! Apasă 😊 ca să le trimiți o reacție.' : 'Orașul tău e deschis pentru prieteni! Apasă 👫 ca să-i inviți.')
          : `Ai venit în oraș cu ${m.gazda.first_name}! Mașinile cu nume sunt ale prietenilor. Apasă 😊 ca să le trimiți o reacție.`, 'fericit');
        if (invita && m.eu_gazda && !G.membri.size) setTimeout(membriPanou, 400);
      },
      mesaj: (m) => {
        if (m.t === 'intra') {
          G.membri.set(m.m.id, m.m);
          aplicaAmic(m.m.id);
          spune(`👋 A venit ${m.m.first_name} în oraș!`, 'fericit');
        } else if (m.t === 'iese') {
          const x = G.membri.get(m.id);
          G.membri.delete(m.id);
          G.poz.delete(m.id);
          joc.scoateAmic(m.id);
          if (x) spune(`${x.first_name} a plecat din oraș. 👋`, 'salut');
        } else if (m.t === 'poz') {
          for (const [id, x, z, hh, v, cartier, vehicul, hex] of m.l) {
            const fost = G.poz.get(id)?.cartier;
            G.poz.set(id, { x, z, h: hh, v, cartier, vehicul, hex });
            aplicaAmic(id);
            if (fost !== cartier) deseneazaGrup();
          }
          return;
        } else if (m.t === 'r') {
          joc.reactiePrieten(m.text, m.id);
          if (m.id !== G.d.eu.id) spune(`${numeDe(m.id)}: ${m.text}`, 'fericit');
        } else if (m.t === 'anunt') {
          if (m.tip === 'tura') spune(`${numeDe(m.id)} a terminat o tură de ${m.meserie.icon} ${m.meserie.nume}: ${st3(m.stele)}`, m.stele ? 'bravo' : 'salut');
          else if (m.tip === 'cartier') spune(`${numeDe(m.id)} a plecat cu trenul în ${m.cartier.icon} ${m.cartier.nume}. 🚆`, 'curios');
        } else if (m.t === 'abtibilduri') {
          arataAbtibilduriNoi(m.noi);
        } else if (m.t === 'alungat') {
          return plecat(`${G.d.gazda.first_name} te-a trimis acasă din oraș. Poți conduce în orașul tău! 🏙️`);
        } else if (m.t === 'inchis') {
          return plecat(m.motiv === 'gazda' ? `${G.d.gazda.first_name} a plecat, așa că orașul cu prietenii s-a închis. Mulțumim că ați condus împreună! 👫` : 'Orașul cu prietenii s-a închis.');
        }
        deseneazaGrup();
      },
      cade: (text) => plecat(text.replace('Nu am putut intra.', 'Nu am putut intra în oraș.')),
      reconectez: () => spune('📶 Reconectez…', 'ganditor'),
    });
    // unde sunt: de câteva ori pe secundă, doar când m-am mișcat
    G.tPoz = setInterval(() => {
      if (!joc) return;
      const p = { t: 'p', ...joc.pozitie(), cartier: d.cartier.id, vehicul: d.garaj.vehicul, culoare: d.garaj.culoare };
      const k = JSON.stringify(p);
      if (k === G.ultima) return;
      G.ultima = k;
      trimiteG(p);
    }, 150);
  }

  function incepeTura(t) {
    tura = { t, k: 0, corecte: 0 };
    inchide();
    urmatoarea();
  }
  function urmatoarea() {
    const x = tura.t.sarcini[tura.k];
    const cl = dupaId.get(x.la);
    joc.setTinta(cl.id, { tura: true });
    deseneazaTura();
    spune(`${tura.t.drum} ${cl.icon} ${cl.nume}! Urmează săgeata portocalie.`, tura.k ? 'curios' : 'salut');
  }

  // ajuns la clădirea sarcinii: întrebarea
  function laTinta() {
    const k = tura.k;
    const x = tura.t.sarcini[k];
    const variante = x.choices.map((txt, i) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      let r;
      try {
        r = await api(`/copii/${c.id}/oras/raspuns`, { tura: tura.t.tura, i: k, ales: i });
      } catch (e) {
        variante.forEach((b) => (b.disabled = false));
        return p.append(eroare(e.message));
      }
      variante[r.raspuns]?.classList.add('bine');
      window.Joc?.sunet?.[r.corect ? 'ok' : 'gresit']?.();
      if (r.corect) {
        tura.corecte++;
        spune(['Bravo! 🎉', 'Perfect!', 'Așa da!', 'Ești un adevărat profesionist!'][k % 4], 'bravo');
      } else {
        variante[i].classList.add('rau');
        spune(`Nu-i nimic! Răspunsul bun era: ${x.choices[r.raspuns]}. Data viitoare iese! 💪`, 'trist');
      }
      tura.k++;
      const gata = () => (r.gata ? rezultat(r.rezultat) : (inchide(), urmatoarea()));
      if (r.corect && !r.gata) setTimeout(gata, 900);
      else p.append(h('button', { class: 'btn-mare', onclick: gata }, r.gata ? 'Vezi cum a mers tura' : 'Mai departe 🚗'));
    } }, txt));
    spune('Hai să ne gândim împreună… 🤔', 'ganditor');
    const p = panou(
      h('div', { class: 'lume-mina-sus' }, h('b', {}, `${tura.t.meserie.icon} Sarcina ${k + 1} din ${tura.t.sarcini.length}`)),
      x.scena ? h('div', { class: 'f-vizual' }, x.scena) : null,
      h('h2', { class: 'f-intrebare' }, x.text),
      h('div', { class: 'f-variante' }, variante));
    p.classList.add('mina');
  }

  async function rezultat(r) {
    const m = tura.t.meserie;
    tura = null;
    deseneazaTura();
    if (G) trimiteG({ t: 'anunt', tip: 'tura', meserie: m.id, stele: r.stele });
    joc.setTinta(null);
    try {
      Object.assign(d, await api(`/copii/${c.id}/oras?cartier=${d.cartier.id}`));
      deseneazaStele();
    } catch {
      /* rămân stelele de dinainte */
    }
    spune(r.stele === 3 ? 'Tură perfectă! Sunt mândru de tine! 🏆' : r.stele ? 'Tură reușită! Mai facem una?' : 'Am terminat tura. Data viitoare iese și mai bine!', r.stele ? 'fericit' : 'salut');
    panou(h('div', { class: 'f-centru' }, imgEmotie(persK, r.stele ? 'bravo' : 'salut', 110)),
      h('h2', { class: 'f-centru' }, `${m.icon} ${m.nume}: tura e gata!`),
      h('p', { class: 'f-centru oras-stele' }, st3(r.stele)),
      h('p', { class: 'f-centru' }, `${r.corecte} din ${r.din} răspunsuri bune`),
      r.bani ? h('div', { class: 'lume-rezultat' }, h('span', { class: 'mare' }, `💰 +${r.bani}`), h('b', {}, 'bănuți pentru tura bună!')) : null,
      r.insigna ? h('div', { class: 'lume-rezultat' }, h('span', { class: 'mare' }, '🏅'), h('b', {}, `Insignă nouă: ${r.insigna}`)) : null,
      r.uniforma ? h('p', { class: 'f-centru' }, '👕 Ai primit și uniforma meseriei! O găsești la garderobă.') : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare', onclick: async (e) => {
          e.currentTarget.disabled = true;
          try {
            incepeTura(await api(`/copii/${c.id}/oras/start`, { meserie: m.id }));
          } catch (er) {
            e.currentTarget.replaceWith(eroare(er.message));
          }
        } }, '🔁 Încă o tură'),
        h('button', { class: 'f-btn alb', onclick: () => (inchide(), spune('Unde mergem acum? Alege o clădire sau deschide harta 🗺️.', 'curios')) }, '🚗 Plimbă-te prin oraș')));
    if (r.stele === 3) confettiSimplu();
  }

  // 🎯 ce am de făcut acum (oras-scop.mjs): tura, misiunea, locul ales pe hartă sau, altfel, o propunere a noastră,
  // cu săgeata portocalie spre ea. După o tură sau o misiune terminată, propunerea următoare vine singură.
  const ocolite = new Set(); // locurile propuse deja (copilul a ajuns acolo sau a cerut 🔀 Altceva)
  let propusa = null; // clădirea propusă de noi (nu aleasă de copil)
  let cheieScop = '';
  let primulScop = true;
  let tScopMic = null;
  function altaPropunere() {
    if (propusa) ocolite.add(propusa);
    if (propusa && joc?.tinta?.id === propusa) joc.setTinta(null);
    propusa = null;
    actualizeazaScop();
  }
  function calculeazaScop(m) {
    const x = tura ? tura.t.sarcini[tura.k] : null;
    return S.scopOras({
      tura: x ? { drum: tura.t.drum, meserie: tura.t.meserie, la: dupaId.get(x.la), k: tura.k, n: tura.t.sarcini.length } : null,
      misiune: m,
      aleasa: !tura && joc.tinta && joc.tinta.id !== propusa ? joc.tinta : null,
      cladiri: d.cladiri,
      meserii: d.meserii,
      prieteni: d.case?.prieteni,
      aici: joc.laOprire,
      ocolite,
      distanta: (cl) => {
        const o = M.oprire(cl, joc.g);
        return Math.hypot(o.x - joc.p.x, o.z - joc.p.z);
      },
    });
  }
  function actualizeazaScop() {
    if (!joc || !S) return;
    const m = joc.misiuni?.mem?.activa || null;
    // o tură, o misiune sau un prieten de urmat au întâietate: propunerea noastră se retrage
    if (propusa && (tura || m || joc.urmez != null)) {
      if (!tura && joc.tinta?.id === propusa) joc.setTinta(null);
      propusa = null;
    }
    // ținta propusă s-a șters (copilul a ajuns acolo) sau copilul a ales alt loc pe hartă
    if (propusa && joc.tinta?.id !== propusa) {
      ocolite.add(propusa);
      propusa = null;
    }
    let sc = calculeazaScop(m);
    if (sc.fel === 'liber' && ocolite.size) {
      ocolite.clear(); // am trecut pe la toate: o luăm de la capăt
      sc = calculeazaScop(m);
    }
    if (sc.fel === 'sugestie' && !joc.pauza && joc.urmez == null) {
      if (joc.tinta?.id !== sc.tinta) joc.setTinta(sc.tinta);
      propusa = sc.tinta;
    }
    const cheie = `${sc.fel}|${sc.acum}`;
    if (cheie !== cheieScop) {
      cheieScop = cheie;
      scopAcum.textContent = sc.acum;
      scopDeCe.textContent = sc.deCe;
      btnAltceva.hidden = sc.fel !== 'sugestie';
      scopEl.classList.remove('mic');
      scopEl.classList.remove('nou');
      void scopEl.offsetWidth;
      scopEl.classList.add('nou');
      clearTimeout(tScopMic);
      if (matchMedia('(max-width: 560px)').matches) tScopMic = setTimeout(() => scopEl.classList.add('mic'), 12000); // pe telefon se strânge, ca să se vadă drumul
      if (!primulScop && (sc.fel === 'sugestie' || sc.fel === 'liber') && !joc.pauza) spune(`🎯 ${sc.acum}`, 'curios');
      primulScop = false;
    }
    const unde = joc.tintaEl?.classList.contains('vizibil') ? joc.tintaEl.textContent : '';
    scopUnde.textContent = unde;
    scopUnde.hidden = !unde;
  }
  // 🧭 busola din banner arată spre țintă, față de ce vede copilul (0 = drept înainte)
  let unghiBusola = 0;
  let ticScop = 0;
  const tScop = setInterval(() => {
    if (!ecran.isConnected) return clearInterval(tScop);
    const dir = joc?.directieTinta?.();
    busola.style.visibility = dir ? '' : 'hidden';
    if (dir) {
      const dif = Math.atan2(Math.sin(dir.unghi - unghiBusola), Math.cos(dir.unghi - unghiBusola));
      unghiBusola += dif;
      busola.style.transform = `rotate(${unghiBusola}rad)`;
    }
    if (ticScop++ % 3 === 0) actualizeazaScop();
  }, 200);

  const eu = d.eu;
  const creeazaJoc = (start) => new M.Oras(scena, {
    cladiri: d.cladiri,
    kooli: persK,
    cartier: d.cartier,
    start,
    vehicul: d.garaj?.vehicul,
    culoare: d.garaj?.hex,
    dx: G ? (c.id % 6) * 4 : 0, // cu prietenii: fiecare pornește puțin mai încolo, să nu stea unul peste altul
    laPrieten: (id) => spune(`Ai ajuns lângă ${numeDe(id)}! 🤝 Trimite-i o reacție cu 😊.`, 'fericit'),
    numeAmic: numeDe,
    avatarSVG: eu.emoji ? null : avatarSVG({ gender: eu.gender, level: eu.level, tinuta: eu.tinuta }),
    emoji: eu.emoji,
    kooliSrc: Kooli.pozaKooli(c),
    laCladire,
    laTinta,
    laMesaj: (t, stare) => spune(t, stare),
    // 📋 misiunile de pe Drumul mare și 🧩 piesele de puzzle (oras-misiuni.js)
    misiuni: { copil: c.id, api: (u, corp) => api(`/copii/${c.id}/oras${u}`, corp), laBani: (n) => (d.coins = n) },
    laSemafor: async () => {
      try {
        const r = await api(`/copii/${c.id}/oras/semafor`, { opriri: 1 });
        d.semafor = { opriri: r.opriri, permis: r.permis };
        deseneazaStele();
        spune(r.opriri >= r.permis ? 'Ai oprit frumos la roșu. Ești un șofer de nota 10! 🪪' : `Bravo, ai așteptat verdele! 🚦 (${r.opriri} din ${r.permis} pentru Permisul de conducere)`, 'bravo');
      } catch {
        /* fără internet: doar nu numărăm */
      }
    },
  });
  joc = creeazaJoc(d.cartier.id === 'centru' ? 'casa' : d.cladiri.find((x) => x.id.startsWith('gara'))?.id);
  Object.defineProperty(ecran, '__joc', { get: () => joc }); // pentru testele din browser
  if (G) {
    Object.defineProperty(ecran, '__grup', { get: () => G }); // pentru testele din browser
    deseneazaGrup();
    conecteazaGrup();
    spune('Intrăm în oraș cu prietenii… 👫', 'salut');
  } else spune(`Bună, ${c.first_name}! Eu stau lângă tine, în dreapta. Sus, în stânga, scrie mereu ce ai de făcut. Urmează săgeata portocalie! 🚗`, 'salut');
  actualizeazaScop();
  introJoc('oras', ecran);
}

// câteva steluțe care cad, fără bibliotecă
function confettiSimplu() {
  for (let k = 0; k < 24; k++) {
    const e = h('span', { class: 'f-confetti', style: { left: `${Math.random() * 100}vw`, animationDelay: `${Math.random() * 0.6}s` } }, ['⭐', '🎉', '✨', '🏅'][k % 4]);
    document.body.append(e);
    setTimeout(() => e.remove(), 2600);
  }
}

// =================================================================== joacă acasă: singur, cu un prieten sau cu mama/tata
// Acasă nu există echipe (Roșie/Albastră e pentru clasă). Copilul joacă singur, își provoacă un prieten
// (duel live, fiecare pe telefonul lui) sau joacă pe rând cu mama, tata ori fratele, pe același telefon.
// punctele nu mai au bonus de viteză (B3), deci recordul vechi nu mai e comparabil: cheie nouă
const recordCheie = (c) => `joaca-record2-${c.id}`;
const recordul = (c) => Number(localStorage.getItem(recordCheie(c)) || 0);
const PARTENERI = [['👩', 'Mama'], ['👨', 'Tata'], ['👦', 'Fratele'], ['👧', 'Sora'], ['👵', 'Bunica'], ['👴', 'Bunicul']];
const domeniuAles = {};
async function joacaEcran(c, materie) {
  ascultaDueluri(c);
  if (materie) domeniuAles[c.id] = materie;
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/joc-acasa?domeniu=${encodeURIComponent(domeniuAles[c.id] || 'auto')}&n=3`);
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c);
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Acasă'))));
  }
  domeniuAles[c.id] = d.domeniu.id;
  // alt domeniu decât lecția: și celelalte jocuri (Mina, traseul, magazinul) revin la întrebările obișnuite
  const alegeDomeniu = async (x) => {
    if (d.lectie && x.id !== 'lectie') await api(`/copii/${c.id}/lectie-joc`, null, 'DELETE').catch(() => {});
    joacaEcran(c, x.id);
  };
  const alegeri = h('div', { class: 'f-domenii' }, d.domenii.map((x) => h('button', { class: `f-domeniu ${x.id === d.domeniu.id ? 'ales' : ''} ${x.lectie ? 'lectie' : ''}`, onclick: () => alegeDomeniu(x) }, h('span', { class: 'ic' }, x.icon), x.nume)));
  const dinLectie = d.domeniu.id === 'lectie' && d.lectie;
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Acasă', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '🎮 Hai la joacă!', h('small', {}, `${d.domeniu.icon} ${d.domeniu.nume}`))),
    dinLectie ? bannerLectie(d) : null,
    card(butonRoata(c, 'oricare', null, dinLectie ? 'Te joci cu lecția de azi: învârte roata și joacă ce iese!' : 'Nu știi ce să joci? Învârte roata și joacă ce iese!')),
    // 🎲 jocurile de la școală, toate într-un loc (înainte erau doar în josul ecranelor de mai jos)
    card(h('button', { class: 'f-jc-intrare', onclick: () => jocurileClasei(c, () => joacaEcran(c)) }, h('span', { class: 'ic' }, '🎲'),
      h('div', {}, h('b', {}, 'Jocurile clasei'), h('small', {}, 'Ca la școală: Șotron, Vapoare, Quiz Arena, Escape Classroom…')))),
    card(
      h('h2', { class: 'f-centru' }, 'Cu cine joci acum?'),
      h('div', { class: 'f-joaca' },
        h('button', { class: 'f-joaca-opt singur', onclick: () => alegeJoc(c) }, h('span', { class: 'ic' }, '🎯'), h('b', {}, 'Singur'), h('small', {}, 'Alegi jocul: întrebări, Mina, traseu, magazin sau jocurile clasei')),
        h('button', { class: 'f-joaca-opt prieten', onclick: () => comunitate(c, 'prieteni') }, h('span', { class: 'ic' }, '⚔️'), h('b', {}, 'Cu un prieten'), h('small', {}, 'Duel sau joc online, fiecare pe telefonul lui')),
        h('button', { class: 'f-joaca-opt familie', onclick: () => joacaCuCine(c) }, h('span', { class: 'ic' }, '👪'), h('b', {}, 'Cu familia'), h('small', {}, 'Mama, tata, fratele, sora sau bunicii – pe rând, sau live cu mama și tata')),
        h('button', { class: 'f-joaca-opt kooli', onclick: () => joacaKooliNivel(c) }, h('img', { class: 'ic-kooli', src: Kooli.pozaKooli(), alt: '' }), h('b', {}, 'Cu Kooli'), h('small', {}, 'Fiecare în ritmul lui sau cursă: alegi tu!'))),
    ),
    card(h('p', { class: 'f-mic' }, 'Din ce să fie întrebările?'), alegeri),
    Kooli.colt(c, 'acasa'),
  );
  if (!Kooli.citesteSingur(c)) Kooli.spuneText(`${dinLectie ? 'Acum ne jucăm cu întrebările din lecția ta! ' : ''}Cu cine joci acum? Singur, cu un prieten, cu mama, cu tata, cu fratele, cu sora, cu bunicii sau cu mine, Kooli?`).catch(() => {});
}

// ------------------------------------------------------------------- „Din lecția de azi” și comoara ei
// După o lecție, toate jocurile folosesc întrebările ei. Răspunsurile bune aduc bănuți 💰 (1 la 2 răspunsuri bune),
// singura monedă pe care o vede copilul; cu ei își cumpără și cuburi pentru insulă.
const inapoiLa = {}; // copil → unde se întoarce din Mina, traseu sau magazin, dacă a venit din „Ce joc alegi?”
const inapoiSau = (c) => {
  const f = inapoiLa[c.id];
  delete inapoiLa[c.id];
  return f ? f() : acasa(c);
};
const comoaraText = (k) => `La fiecare ${k.la_banut} răspunsuri bune: 💰 +1 bănuț (azi ${k.azi}/${k.max})`;
function bannerLectie(d) {
  return card(h('div', { class: 'f-lectie-joc' },
    h('span', { class: 'ic' }, d.lectie.icon),
    h('div', {}, h('b', {}, 'Ne jucăm cu lecția de azi'), h('div', {}, d.lectie.titlu), d.comoara ? h('small', {}, comoaraText(d.comoara)) : null)));
}
/** Răsplata la sfârșitul unui joc cu întrebări din lecție: bănuți (se arată când vin de la server). */
function comoaraFinal(c, d, corecte) {
  if (d?.domeniu?.id !== 'lectie') return null;
  const nod = h('div', { class: 'f-comoara' }, '💰 …');
  api(`/copii/${c.id}/lectie-joc/rasplata`, { corecte })
    .then((r) => {
      if (r.bani != null) c.coins = r.bani;
      nod.replaceChildren(...(r.banuti
        ? [h('span', { class: 'mare' }, `💰 +${r.banuti}`), h('div', {}, h('b', {}, r.banuti === 1 ? 'bănuț pentru răspunsurile bune!' : 'bănuți pentru răspunsurile bune!'), h('small', {}, `Din lecții ai adunat până acum ${banutiText(r.comoara.banuti)}. Cu ei poți cumpăra cuburi pentru insulă.`)), h('button', { class: 'f-btn', onclick: () => lumeEcran(c) }, '🏝️ Construiește')]
        : [h('div', {}, r.comoara.azi >= r.comoara.max ? 'Ai adunat azi toți bănuții din lecții. Revino mâine! 🌙' : `Două răspunsuri bune din lecție aduc un bănuț! 💰`)]));
    })
    .catch(() => nod.remove());
  return nod;
}
const banutiText = (n) => (n === 1 ? 'un bănuț' : `${n}${n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : ''} bănuți`);
/** Mesajul mic de după un răspuns bun din lecție în traseu sau magazin: bănuțul primit (la fiecare al doilea). */
const comoaraMica = (r) => (r?.banuti ? h('div', { class: 'f-recompensa' }, h('span', {}, `💰 +${r.banuti} ${r.banuti === 1 ? 'bănuț' : 'bănuți'}`)) : null);
/** Eticheta „din lecția …” deasupra întrebării. */
const etichetaLectie = (q) => (q?.lectie ? h('div', { class: 'f-din-lectie' }, `${q.lectie.icon} Din lecția: ${q.lectie.titlu}`) : null);
/** Butonul pentru sunetul întrebării (ex. „Ascultă! Ce animal se aude?”). */
function butonSunet(q) {
  if (!q?.sunet) return null;
  const a = new Audio(q.sunet);
  return h('button', { class: 'f-btn alb f-sunet-q', type: 'button', onclick: () => (Kooli.cititor.opreste(), (a.currentTime = 0), a.play().catch(() => {})) }, '🔊 Ascultă sunetul');
}

/** „Singur”: ce joc alegi? Toate folosesc întrebările de acum (din lecția de azi, dacă e aleasă). */
async function alegeJoc(c) {
  let d = null;
  try {
    d = await api(`/copii/${c.id}/lectie-joc`);
  } catch {}
  const lectie = domeniuAles[c.id] === 'lectie' ? d?.lectie : null;
  const rec = recordul(c);
  const dupa = () => (inapoiLa[c.id] = () => alegeJoc(c));
  const opt = (cls, ic, titlu, sub, fa) => h('button', { class: `f-joaca-opt ${cls}`, onclick: () => (dupa(), fa()) }, h('span', { class: 'ic' }, ic), h('b', {}, titlu), h('small', {}, sub));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => joacaEcran(c) }, '←'), h('div', { class: 'nume' }, '🎯 Ce joc alegi?', h('small', {}, lectie ? `Cu întrebările din: ${lectie.titlu}` : 'Alege alt joc de fiecare dată!'))),
    lectie ? bannerLectie(d) : null,
    card(butonRoata(c, 'singur')),
    card(h('div', { class: 'f-joaca jocuri' },
      opt('singur', '⚡', 'Întrebări rapide', rec ? `Bate-ți recordul: ${rec} puncte!` : 'Contra cronometrului', () => (delete inapoiLa[c.id], joacaSingur(c))),
      jocDeschis('lume') ? opt('mina', '⛏️', 'Mina din Lumea Cuburilor', 'Răspunzi și sapi cuburi pentru insula ta', () => lumeEcran(c, null, { mina: true })) : null,
      jocDeschis('traseu') ? opt('traseu', '🏃', 'Traseul cu obstacole', 'La fiecare 🚩 o întrebare', () => traseuEcran(c)) : null,
      jocDeschis('traseu-meu') ? opt('traseu-meu', '🛠️', 'Traseele prietenilor', 'Sau construiește-ți unul', () => traseeMeleEcran(c)) : null,
      jocDeschis('magazin') ? opt('magazin', '🏪', 'Magazinul meu', lectie ? 'Clienții te întreabă și din lecție!' : 'Vinde și dă restul', () => magazinEcran(c)) : null,
      jocDeschis('animale') ? opt('animale', '🥚', 'Animăluțele mele', 'Hrănește-le cu răspunsuri bune', () => animaleEcran(c)) : null,
      jocDeschis('piese') ? opt('piese', '🔧', 'Piese de construit', 'Construiește pas cu pas sau liber', () => pieseFamilie(c)) : null,
      jocDeschis('experimente') ? opt('experimente', '🧪', 'Experimentele lui Labo', 'Pe ecran, apoi acasă cu un adult', () => experimenteFamilie(c)) : null)),
    cardJocuri('singur', (g) => deschideJocClasic(c, g, { mod: 'singur' }, () => alegeJoc(c))),
    butonCufar(c),
    Kooli.colt(c, 'acasa'),
  );
  if (!Kooli.citesteSingur(c)) Kooli.spuneText('Ce joc alegi? Întrebări rapide, Mina din Lumea Cuburilor, traseul cu obstacole, magazinul sau animăluțele?').catch(() => {});
}

/** Cu cine joacă pe același telefon: părinții, bunicii sau un frate (alt profil din familie). */
function joacaCuCine(c) {
  const frati = EU.copii.filter((x) => x.id !== c.id);
  let numeAlt;
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => joacaEcran(c) }, '←'), h('div', { class: 'nume' }, '👪 Cu cine din familie joci?', h('small', {}, 'Pe rând, pe același telefon'))),
    card(
      h('div', { class: 'f-joaca parteneri' },
        PARTENERI.map(([ic, nume]) => h('button', { class: 'f-joaca-opt familie', onclick: () => familieCeJucam(c, { nume, ic }) }, h('span', { class: 'ic' }, ic), h('b', {}, nume))),
        frati.map((f) => h('button', { class: 'f-joaca-opt frate', onclick: () => familieCeJucam(c, { nume: f.first_name, copil: f }) }, h('span', { class: 'ic' }, avatar(f, 44)), h('b', {}, f.first_name), h('small', {}, 'cu întrebările clasei lui')))),
      h('form', { class: 'f-joaca-alt', onsubmit: (e) => {
        e.preventDefault();
        const n = numeAlt.value.trim().slice(0, 20);
        if (n) familieCeJucam(c, { nume: n, ic: '🙂' });
      } }, (numeAlt = h('input', { placeholder: 'Alt nume (ex. Mătușa Ana)', maxlength: 20 })), h('button', { class: 'f-btn' }, 'Joacă ▶')),
    ),
  );
}

const SEC_JOACA = 20;
/** „Fără cronometru” (A3): ales de părinte sau implicit la pregătitoare și clasa I. */
const faraTimp = (c) => !!c?.setari?.fara_timp;
/**
 * O întrebare cu cronometru; răspunsul se verifică pe loc (întrebările vin cu răspunsul corect).
 * Cu faraTimp: fără bara de timp și fără să pice la expirare (copilul răspunde în ritmul lui).
 */
function intrebareJoaca(c, q0, { sus, laRaspuns, faraTimp: liber = false }) {
  // 🧩 profilul de sprijin: 🔢 cel mult 3 variante (mereu cu cea corectă) și ⏳ timp prelungit
  const q = c?.setari?.variante_putine ? maiPutine(q0) : q0;
  const SEC = SEC_JOACA * (c?.setari?.timp_prelungit || 1);
  let raspuns = false;
  let nod = null;
  const start = Date.now();
  const trimite = async (n, btn) => {
    if (raspuns) return;
    raspuns = true;
    Kooli.cititor.opreste();
    variante.forEach((b) => (b.disabled = true));
    const corect = n === q.corect;
    variante[q.corect]?.classList.add('bine');
    if (!corect) btn?.classList.add('rau');
    window.Joc?.sunet?.[corect ? 'ok' : 'gresit']?.();
    const sec = Math.max(0, SEC - (Date.now() - start) / 1000);
    await new Promise((ok) => setTimeout(ok, corect ? 900 : 1700));
    if (nod.isConnected) laRaspuns(corect, sec);
  };
  const variante = q.choices.map((v, n) => h('button', { class: 'f-varianta', onclick: (e) => trimite(n, e.currentTarget) }, v));
  const bara = liber ? null : h('div', { class: 'f-timp' }, h('span', {}));
  nod = card(bara, kooliCiteste(c, q, () => nod), etichetaLectie(q), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q),
    h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante));
  pagina(...sus, nod);
  if (liber) return;
  bara.firstChild.style.animation = `f-golire ${SEC}s linear forwards`;
  setTimeout(() => !raspuns && nod.isConnected && trimite(-1, null), SEC * 1000);
}

async function joacaSingur(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/joc-acasa?domeniu=${encodeURIComponent(domeniuAles[c.id] || 'auto')}&n=10`);
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c);
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => joacaEcran(c) }, '← Înapoi'))));
  }
  incarcaMotor().catch(() => {}); // sunetele
  let iesit = false;
  const ceas = cronometruJoc(c, d.ramas, () => ((iesit = true), gataPeAzi(c)), { tura: true });
  // 🎯 nivelul potrivit (F1): fiecare răspuns la o întrebare din bancă contează pe materia ei; când nivelul se schimbă
  // (sau copilul cere „💪 Vreau mai greu”), întrebările rămase din materia aceea se schimbă cu altele, la noul nivel
  NPot.primeste(c, d.nivel_potrivit);
  let anunt = null;
  const cuRabdare = (p, ms, gol) => Promise.race([p, new Promise((ok) => setTimeout(() => ok(gol), ms))]);
  const inlocuieste = async (materie, nivel) => {
    const unde = [];
    for (let j = i + 1; j < coada.length; j++) if (!coada[j].reluare && coada[j].q.materie === materie && coada[j].q.nivel !== nivel) unde.push(j);
    if (!unde.length) return;
    const noi = await cuRabdare(NPot.intrebariNoi(c, materie, unde.length), 2500, []);
    noi.forEach((q, k) => unde[k] > i && (coada[unde[k]] = { q, reluare: false }));
  };
  // Punctele vin din răspunsurile corecte și din efort, nu din viteză (B3):
  //  +10 pentru un răspuns corect, +5 în plus de la al 3-lea răspuns corect la rând;
  //  la final, întrebările greșite revin o dată („A doua încercare”): +5 pentru fiecare reușită, pentru că n-a renunțat.
  const PUNCTE = { corect: 10, serie: 5, reluare: 5 };
  const coada = d.intrebari.map((q) => ({ q, reluare: false }));
  const prima = d.intrebari.length;
  let i = 0;
  let puncte = 0;
  let corecte = 0;
  let reluate = 0;
  let serie = 0;
  let celMaiLung = 0;
  const pas = () => {
    if (i >= coada.length) return (ceas.opreste(), joacaSingurFinal(c, { puncte, corecte, reluate, din: prima, serie: celMaiLung, d }));
    const x = coada[i];
    const unde = x.reluare ? `A doua încercare: ${i - prima + 1} din ${coada.length - prima}` : `Întrebarea ${i + 1} din ${prima}`;
    const sus = [h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Ieși', onclick: () => ((iesit = true), ceas.opreste(), Kooli.cititor.opreste(), joacaEcran(c)) }, '←'),
      h('div', { class: 'nume' }, `🎯 ${d.domeniu.icon} ${d.domeniu.nume}`, h('small', {}, unde)),
      h('div', { class: 'dreapta' }, ceas.pill, serie >= 2 ? h('span', { class: 'f-pill foc' }, `🔥 ${serie}`) : null, h('span', { class: 'f-pill' }, `⭐ ${puncte}`)))];
    if (x.reluare && i === prima) sus.push(card(h('p', { class: 'f-ok galben f-centru' }, '💪 Hai să mai încercăm o dată întrebările grele! Fiecare reușită acum: ⭐ +5.')));
    if (anunt) (sus.push(anunt), (anunt = null));
    if (!x.reluare) sus.push(NPot.rand(c, x.q.materie, (r) => inlocuieste(r.materie, r.nivel)));
    intrebareJoaca(c, x.q, { sus, faraTimp: faraTimp(c), laRaspuns: async (ok) => {
      if (ok) {
        serie++;
        celMaiLung = Math.max(celMaiLung, serie);
        if (x.reluare) (reluate++, (puncte += PUNCTE.reluare));
        else (corecte++, (puncte += PUNCTE.corect + (serie >= 3 ? PUNCTE.serie : 0)));
      } else {
        serie = 0;
        if (!x.reluare) coada.push({ q: x.q, reluare: true });
      }
      if (x.q.materie && !x.reluare) {
        const r = await cuRabdare(NPot.raporteaza(c, x.q.materie, ok), 2500, null);
        if (r?.schimbat) (anunt = NPot.anuntUrcare(r)), await inlocuieste(r.materie, r.nivel);
      }
      if (iesit) return;
      i++;
      pas();
    } });
  };
  pas();
  introJoc('rapide');
}
function joacaSingurFinal(c, r) {
  const vechi = recordul(c);
  const nou = r.puncte > vechi;
  if (nou) localStorage.setItem(recordCheie(c), String(r.puncte));
  pagina(card(
    h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, nou ? '🏆' : r.corecte >= r.din / 2 ? '🌟' : '💪'),
      h('h1', {}, nou ? (vechi ? 'Record nou!' : 'Primul tău record!') : `${r.puncte} puncte!`),
      h('p', { class: 'f-sub' }, `${r.corecte} din ${r.din} corecte${r.reluate ? ` · încă ${r.reluate} la a doua încercare 💪` : ''}${r.serie >= 3 ? ` · cea mai lungă serie: 🔥 ${r.serie}` : ''}`),
      h('div', { class: 'f-scor' }, h('span', {}, 'Acum', h('b', {}, r.puncte)), h('span', {}, 'Recordul tău', h('b', {}, Math.max(vechi, r.puncte))))),
    comoaraFinal(c, r.d, r.corecte + (r.reluate || 0)),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => joacaSingur(c) }, '🔁 Încă o dată'),
      h('button', { class: 'f-btn', onclick: () => alegeJoc(c) }, '🎯 Alt joc'),
      h('button', { class: 'f-btn', onclick: () => joacaEcran(c) }, '👪 Cu altcineva'),
      h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🏠 Acasă')),
  ));
  if (nou) confettiSimplu();
}

/** Pe rând, pe același telefon: copilul și partenerul (mama, tata, un frate) răspund alternativ, câte 5 întrebări fiecare. */
async function joacaFamilie(c, partener) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  const dom = encodeURIComponent(domeniuAles[c.id] || 'auto');
  let eu, el;
  try {
    eu = await api(`/copii/${c.id}/joc-acasa?domeniu=${dom}&n=5`);
    // fratele primește întrebări de la clasa lui; mama și tata, de la clasa copilului (să vadă ce învață)
    el = partener.copil ? await api(`/copii/${partener.copil.id}/joc-acasa?domeniu=${dom}&n=5`).catch(() => null) : null;
    if (!el) el = await api(`/copii/${c.id}/joc-acasa?domeniu=${dom}&n=5`);
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c);
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => joacaEcran(c) }, '← Înapoi'))));
  }
  incarcaMotor().catch(() => {});
  const ceas = cronometruJoc(c, eu.ramas, () => gataPeAzi(c), { tura: true });
  const n = Math.min(eu.intrebari.length, el.intrebari.length);
  const scor = [0, 0];
  // „fără cronometru” ține de cel care răspunde: copilul (sau fratele) cu fara_timp n-are limită la rândul lui;
  // adulții și copiii fără fara_timp au cele 20 s. Câștigă cine are mai multe răspunsuri corecte (fără viteză).
  const liber = [faraTimp(c), !!partener.copil && faraTimp(partener.copil)];
  const fataEl = () => (partener.copil ? avatar(partener.copil, 36) : h('span', { class: 'f-joaca-fata' }, partener.ic));
  let k = 0; // tura: pare = copilul, impare = partenerul
  const pas = () => {
    if (k >= 2 * n) return (ceas.opreste(), joacaFamilieFinal(c, partener, scor, eu));
    const cine = k % 2;
    const q = (cine ? el : eu).intrebari[Math.floor(k / 2)];
    const tabela = h('div', { class: 'f-joaca-tabela' },
      h('div', { class: `jucator ${cine === 0 ? 'rand' : ''}` }, avatar(c, 36), h('span', { class: 'cine' }, c.first_name), h('b', {}, scor[0])),
      h('div', { class: 'vs' }, `${Math.floor(k / 2) + 1}/${n}`),
      h('div', { class: `jucator ${cine === 1 ? 'rand' : ''}` }, fataEl(), h('span', { class: 'cine' }, partener.nume), h('b', {}, scor[1])));
    const sus = [h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Ieși', onclick: () => (ceas.opreste(), Kooli.cititor.opreste(), joacaEcran(c)) }, '←'),
      h('div', { class: 'nume' }, `👪 ${eu.domeniu.icon} ${eu.domeniu.nume}`, h('small', {}, `E rândul: ${cine ? partener.nume : c.first_name}`)), h('div', { class: 'dreapta' }, ceas.pill)), tabela];
    intrebareJoaca(c, q, { sus, faraTimp: liber[cine], laRaspuns: (ok) => {
      if (ok) scor[cine]++;
      // 🎯 nivelul potrivit: contează doar răspunsurile copilului (și ale fratelui, pe materia lui), nu ale adulților
      const copilRaspunde = cine === 0 ? c : partener.copil;
      if (copilRaspunde && q.materie) NPot.raporteaza(copilRaspunde, q.materie, ok);
      k++;
      pas();
    } });
  };
  pas();
}
function joacaFamilieFinal(c, partener, scor, eu) {
  const [a, b] = scor;
  // la egalitate de răspunsuri corecte e egalitate (viteza nu mai contează)
  const castiga = a !== b ? (a > b ? 0 : 1) : -1;
  const [ic, titlu] = castiga === -1 ? ['🤝', 'Egalitate!'] : castiga === 0 ? ['🏆', `Ai câștigat, ${c.first_name}!`] : ['🏆', `A câștigat ${partener.nume}!`];
  pagina(card(
    h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, ic), h('h1', {}, titlu),
      h('p', { class: 'f-sub' }, castiga === -1 ? 'Același număr de răspunsuri corecte. Bravo amândurora!' : castiga === 1 ? 'Cere revanșa!' : 'Bravo! Ce zici, mai jucați o dată?'),
      h('div', { class: 'f-scor' }, h('span', {}, c.first_name, h('b', {}, a)), h('span', {}, 'corecte'), h('span', {}, partener.nume, h('b', {}, b)))),
    comoaraFinal(c, eu, a),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => joacaFamilie(c, partener) }, '🔁 Revanșa!'),
      h('button', { class: 'f-btn', onclick: () => joacaCuCine(c) }, '👪 Alt jucător'),
      h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🏠 Acasă')),
  ));
  if (castiga === 0) confettiSimplu();
}

// =================================================================== jocurile clasei, jucate acasă
// X și 0, Șotron, Vapoare…: aceleași jocuri ca la școală, în patru moduri: singur, cu Kooli, cu familia
// (pe rând, pe același telefon) sau online cu un prieten (fiecare pe telefonul lui). Jocul se deschide peste
// aplicație; timpul din el intră în limita zilnică, ca la celelalte jocuri.
let jocuriClasice = null;
async function catalogJocuri(mod, { toate = false } = {}) {
  if (!jocuriClasice) jocuriClasice = (await api('/jocuri-clasice').catch(() => null))?.jocuri || null;
  return (jocuriClasice || []).filter((g) => (!mod || g.moduri.includes(mod)) && (toate || jocDeschis(g.id)));
}
/** Butoanele jocurilor clasei (în „Ce joc alegi?”, la Kooli, la familie, la prieten). */
const butoaneJocuri = (lista, laAlegere) =>
  lista.map((g) => h('button', { class: 'f-joaca-opt clasic', onclick: () => laAlegere(g) }, h('span', { class: 'ic' }, g.icon), h('b', {}, g.titlu), h('small', {}, g.descriere)));
/** Cardul „🎲 Jocurile clasei” pentru un mod; se umple când vine catalogul. */
function cardJocuri(mod, laAlegere, titlu = '🎲 Jocurile clasei') {
  const grila = h('div', { class: 'f-joaca jocuri clasice' });
  const c = card(h('h2', { class: 'f-centru' }, titlu), grila);
  c.style.display = 'none';
  catalogJocuri(mod).then((l) => {
    if (!l.length) return;
    grila.replaceChildren(...butoaneJocuri(l, laAlegere));
    c.style.display = '';
  });
  return c;
}

// ------------------------------------------------------------------- 🎲 Jocurile clasei, toate într-un loc
// Flavian (28.12): „nu văd jocurile pentru școlari acasă”. Jocurile clasei stăteau doar în josul ecranelor „Singur”,
// „Cu Kooli”, „Cu familia” și la prieteni. Aici sunt toate, cu modurile fiecăruia; cele încă închise spun când se
// deschid (lecții sau chei din cufăr). Copilul nu vede aici nimic despre plăți.
const MODURI_CLASA = { singur: '🎯 singur', kooli: 'cu Kooli', familie: '👪 cu familia', online: '🌐 cu un prieten' };
/** Jocul e încă închis în cufăr? Întoarce intrarea din cufăr (cum se deschide), altfel null. */
function lacatJoc(cf, id) {
  const j = cf && !cf.toate ? cf.jocuri.find((x) => x.id === id) : null;
  return j && !j.deschis ? j : null;
}
/** Eticheta modului pe plăcuța jocului (Kooli cu poza lui). */
const etichetaMod = (m) => h('span', {}, m === 'kooli' ? [kooliMic(14), ' ', MODURI_CLASA.kooli] : MODURI_CLASA[m] || m);

/** Ecranul „🎲 Jocurile clasei”: aceleași jocuri ca la școală; alegi jocul, apoi cu cine joci. */
async function jocurileClasei(c, inapoi = () => acasa(c)) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  const [lista, cf] = await Promise.all([catalogJocuri(null, { toate: true }), incarcaCufar(c)]);
  const aici = () => jocurileClasei(c, inapoi);
  const mesaj = h('div', {});
  const explica = (g, j) => {
    const text = j.cum === 'descoperire'
      ? `${g.titlu} se deschide singur după ${j.prag} lecții terminate. Ai terminat ${cf.lectii}: mai ai ${Math.max(1, j.prag - cf.lectii)}! 💪`
      : `${g.titlu} îl alegi tu din cufăr: la fiecare ${cf.chei.cost} chei 🔑 alegi un joc nou. Fiecare lecție terminată îți dă o cheie.`;
    mesaj.replaceChildren(card(h('div', { class: 'f-ok galben' }, text), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => cufarEcran(c) }, '🗝️ Cufărul cu jocuri'))));
    mesaj.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  const placa = (g) => {
    const j = lacatJoc(cf, g.id);
    return h('button', { class: `f-jc-joc ${j ? 'inchis' : ''}`, onclick: () => (j ? explica(g, j) : jocClasaAles(c, g, aici)) },
      h('span', { class: 'ic' }, g.icon), h('b', {}, g.titlu),
      j ? h('small', { class: 'f-jc-lacat' }, j.cum === 'descoperire' ? `🔒 după ${j.prag} lecții` : '🔑 din cufăr, cu chei') : null,
      h('span', { class: 'f-jc-moduri' }, g.moduri.map(etichetaMod)));
  };
  const deschise = lista.filter((g) => !lacatJoc(cf, g.id));
  const inchise = lista.filter((g) => lacatJoc(cf, g.id));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'), h('div', { class: 'nume' }, '🎲 Jocurile clasei', h('small', {}, 'Ca la școală, acum și acasă'))),
    card(h('p', { class: 'f-centru' }, `Aceleași jocuri ca la școală, cu întrebările clasei tale. Alege un joc, apoi cu cine joci: singur, cu Kooli, cu familia sau cu un prieten.`)),
    mesaj,
    lista.length ? null : card(h('p', { class: 'f-centru' }, 'Jocurile nu s-au încărcat. Mai încearcă o dată.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: aici }, '🔄 Încearcă din nou'))),
    deschise.length ? card(h('h2', {}, `▶ Poți juca acum (${deschise.length})`), h('div', { class: 'f-jc-grila' }, deschise.map(placa))) : null,
    inchise.length ? card(h('h2', {}, `🔒 Se deschid mai târziu (${inchise.length})`), h('p', { class: 'f-mic' }, 'Le deschizi învățând: unele apar singure după lecții, pe altele le alegi tu din cufăr, cu cheile. Apasă pe un joc ca să afli când.'), h('div', { class: 'f-jc-grila' }, inchise.map(placa))) : null,
    Kooli.colt(c, 'acasa'),
  );
  if (!Kooli.citesteSingur(c)) Kooli.spuneText('Acestea sunt jocurile de la școală. Alege un joc, apoi cu cine joci!').catch(() => {});
}

/** Un joc al clasei ales: cu cine joci? (doar modurile în care se poate juca jocul acesta) */
function jocClasaAles(c, g, inapoi) {
  const aici = () => jocClasaAles(c, g, inapoi);
  const porneste = (mod, cu = '') => deschideJocClasic(c, g, { mod, cu }, aici);
  const panou = h('div', {});
  const cuFamilia = () => {
    const frati = EU.copii.filter((x) => x.id !== c.id);
    panou.replaceChildren(card(h('h2', { class: 'f-centru' }, '👪 Cu cine din familie?'), h('p', { class: 'f-mic f-centru' }, 'Pe rând, pe același telefon'),
      h('div', { class: 'f-joaca parteneri' },
        PARTENERI.map(([ic, nume]) => h('button', { class: 'f-joaca-opt familie', onclick: () => porneste('familie', nume) }, h('span', { class: 'ic' }, ic), h('b', {}, nume))),
        frati.map((f) => h('button', { class: 'f-joaca-opt frate', onclick: () => porneste('familie', f.first_name) }, h('span', { class: 'ic' }, avatar(f, 44)), h('b', {}, f.first_name))))));
    panou.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const cuPrieten = async () => {
    panou.replaceChildren(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
    let prieteni = [];
    try {
      prieteni = (await api(`/copii/${c.id}/comunitate`)).prieteni || [];
    } catch {}
    panou.replaceChildren(card(h('h2', { class: 'f-centru' }, '🌐 Cu ce prieten?'), h('p', { class: 'f-mic f-centru' }, 'Prietenul primește invitația și jucați deodată, fiecare pe telefonul lui.'),
      prieteni.length
        ? h('div', { class: 'f-joaca parteneri' }, prieteni.map((x) => {
          const b = h('button', { class: 'f-joaca-opt prieten', onclick: () => invitaLaJoc(c, x, g, b, () => jocClasaAles(c, g, inapoi)) }, h('span', { class: 'ic' }, mic(x, 44)), h('b', {}, x.first_name || x.nume));
          return b;
        }))
        : h('p', { class: 'f-centru' }, 'Încă nu ai prieteni în aplicație. Roagă-i pe mama sau pe tata să-ți adauge un prieten.')));
    panou.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const BUTOANE = {
    singur: () => h('button', { class: 'f-joaca-opt singur', onclick: () => porneste('singur') }, h('span', { class: 'ic' }, '🎯'), h('b', {}, 'Singur'), h('small', {}, 'În ritmul tău')),
    kooli: () => h('button', { class: 'f-joaca-opt kooli', onclick: () => porneste('kooli', 'Kooli') }, h('img', { class: 'ic-kooli', src: Kooli.pozaKooli(), alt: '' }), h('b', {}, 'Cu Kooli'), h('small', {}, 'Kooli e adversarul tău')),
    familie: () => h('button', { class: 'f-joaca-opt familie', onclick: cuFamilia }, h('span', { class: 'ic' }, '👪'), h('b', {}, 'Cu familia'), h('small', {}, 'Pe rând, pe același telefon')),
    online: () => h('button', { class: 'f-joaca-opt prieten', onclick: cuPrieten }, h('span', { class: 'ic' }, '🌐'), h('b', {}, 'Cu un prieten'), h('small', {}, 'Fiecare pe telefonul lui')),
  };
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'), h('div', { class: 'nume' }, `${g.icon} ${g.titlu}`, h('small', {}, 'Cu cine joci?'))),
    card(h('p', { class: 'f-centru' }, g.descriere)),
    card(h('h2', { class: 'f-centru' }, 'Cu cine joci?'), h('div', { class: 'f-joaca' }, g.moduri.filter((m) => BUTOANE[m]).map((m) => BUTOANE[m]()))),
    panou,
  );
  if (!Kooli.citesteSingur(c)) Kooli.spuneText(`${g.titlu}. Cu cine joci?`).catch(() => {});
}

/**
 * Deschide un joc al clasei peste aplicație.
 * opt.mod: 'singur' | 'kooli' | 'familie' | 'online'; opt.cu: numele celuilalt; opt.online: starea jocului online.
 */
async function deschideJocClasic(c, g, { mod, cu = '', online = null }, inapoi = () => joacaEcran(c)) {
  let ramas = null;
  try {
    ramas = (await api(`/copii/${c.id}/joc/timp`, { sec: 0 })).ramas;
  } catch {}
  if (ramas === 0) {
    if (online) api(`/copii/${c.id}/joc-online/${online.id}/iesire`, {}).catch(() => {});
    return gataPeAzi(c);
  }
  Kooli.cititor.opreste();
  const q = new URLSearchParams({ mod, clasa: String(online?.clasa ?? c.grade ?? 2), eu: c.first_name, cu, lent: faraTimp(c) ? '1' : '0', kooli: modKooli(c) });
  // 🧩 profilul de sprijin în jocurile clasei jucate acasă: ⏳ timp prelungit și 🔢 mai puține variante (nu online)
  if ((c.setari?.timp_prelungit || 1) > 1) q.set('timp', String(c.setari.timp_prelungit));
  if (c.setari?.variante_putine && !online) q.set('putine', '1');
  if (c.setari?.citite_kooli) q.set('citeste', '1');
  if (online) for (const [k, v] of Object.entries({ online: online.id, copil: c.id, parte: online.eu, seed: online.seed })) q.set(k, String(v));
  // 🎯 nivelul potrivit pe materie (nu online: acolo cele două telefoane trebuie să aibă aceleași întrebări)
  if (!online) {
    await NPot.incarca(c);
    const nv = NPot.parametruJoc(c);
    if (nv) q.set('niveluri', nv);
  }
  const cadru = h('iframe', { class: 'f-joc-cadru', src: `${g.url || `/games/${g.id}/index.html`}?${q}#acasa`, allow: 'fullscreen; autoplay', title: g.titlu || '' });
  const np = online ? null : NPot.legaJoc(c, cadru);
  let inchis = false;
  const inchide = (gataTimpul) => {
    if (inchis) return;
    inchis = true;
    ceas.opreste();
    removeEventListener('message', laMesaj);
    strat.remove();
    document.body.classList.remove('joc-clasic-deschis');
    if (online) api(`/copii/${c.id}/joc-online/${online.id}/iesire`, {}).catch(() => {});
    gataTimpul ? gataPeAzi(c) : inapoi();
  };
  const ceas = cronometruJoc(c, ramas, () => inchide(true));
  const strat = h('div', { class: 'f-joc-strat' }, cadru, ramas == null ? null : h('div', { class: 'f-joc-timp' }, ceas.pill), np?.nod);
  function laMesaj(e) {
    if (e.origin !== location.origin || e.source !== cadru.contentWindow) return;
    const m = e.data;
    if (m?.type === 'jocuri:iesire') return inchide(false);
    if (m?.type === 'jocuri:raspuns') return np?.laMesaj(m);
    if (m?.type === 'jocuri:acasa') api(`/copii/${c.id}/joc-clasic/rezultat`, { joc: m.game, mod: m.mod, castigat: m.castigat, corecte: m.corecte, total: m.total }).catch(() => {});
  }
  addEventListener('message', laMesaj);
  document.body.classList.add('joc-clasic-deschis');
  document.body.append(strat);
}

// =================================================================== 🎡 Roata jocurilor
// Copilul nu alege: învârte roata și joacă ce iese (o singură dată mai poate învârti). Pe „Hai la joacă”
// (orice joc: singur sau, la jocurile cu adversar, cu Kooli), în fiecare mod și direct după o lecție.
const ROATA_CULORI = ['#ff8a8f', '#ffd166', '#7fd18b', '#7fb2ff', '#c29bff', '#ffb26b', '#5fd3c8', '#f78fd0'];
async function jocuriPentruRoata(c, mod, partener) {
  const pool = [];
  const app = (id, icon, titlu, porneste) => pool.push({ id, icon, titlu, porneste });
  if (mod === 'oricare' || mod === 'singur') {
    app('rapide', '⚡', 'Întrebări rapide', () => joacaSingur(c));
    if (jocDeschis('lume')) app('mina', '⛏️', 'Mina din Lumea Cuburilor', () => ((inapoiLa[c.id] = () => joacaEcran(c)), lumeEcran(c, null, { mina: true })));
    if (jocDeschis('traseu')) app('traseu', '🏃', 'Traseul cu obstacole', () => ((inapoiLa[c.id] = () => joacaEcran(c)), traseuEcran(c)));
    if (jocDeschis('magazin')) app('magazin', '🏪', 'Magazinul meu', () => ((inapoiLa[c.id] = () => joacaEcran(c)), magazinEcran(c)));
    if (jocDeschis('oras')) app('oras', '🏙️', 'Orașul sKOOLplay', () => ((inapoiLa[c.id] = () => joacaEcran(c)), orasEcran(c)));
    if (jocDeschis('sah')) app('sah', '♟️', 'Școala de șah', () => ((inapoiLa[c.id] = () => joacaEcran(c)), sahFamilie(c)));
    if (jocDeschis('culori')) app('culori', '💦', 'Bătălia Culorilor', () => ((inapoiLa[c.id] = () => joacaEcran(c)), culoriFamilie(c)));
    if (jocDeschis('cartile')) app('cartile', '🃏', 'Cărțile lui Kooli', () => ((inapoiLa[c.id] = () => joacaEcran(c)), cartileFamilie(c)));
    if (jocDeschis('scoala-jocuri')) app('scoala-jocuri', '🎓', 'Școala jocurilor', () => ((inapoiLa[c.id] = () => joacaEcran(c)), scoalaJocuriFamilie(c)));
    app('codare', '🧩', 'Codez cu Kooli', () => ((inapoiLa[c.id] = () => joacaEcran(c)), codareFamilie(c)));
    if (jocDeschis('piese')) app('piese', '🔧', 'Piese de construit', () => ((inapoiLa[c.id] = () => joacaEcran(c)), pieseFamilie(c)));
    if (jocDeschis('experimente')) app('experimente', '🧪', 'Experimentele lui Labo', () => ((inapoiLa[c.id] = () => joacaEcran(c)), experimenteFamilie(c)));
    if (jocDeschis('gradina')) app('gradina', '🌱', 'Grădina mea', () => ((inapoiLa[c.id] = () => joacaEcran(c)), gradinaFamilie(c)));
    if (jocDeschis('sporturi')) app('sporturi', '🏅', 'Ești arbitru!', () => ((inapoiLa[c.id] = () => joacaEcran(c)), sporturiFamilie(c)));
  }
  if (mod === 'oricare' || mod === 'kooli') {
    const v = victoriiKooli(c);
    const niv = KOOLI_NIVELE.find((n) => !v[n.id]) || KOOLI_NIVELE[1];
    app('kooli-intrebari', '', `Întrebări cu ${niv.nume}`, () => joacaCuKooli(c, niv));
    pool[pool.length - 1].poza = srcMascota(Kooli.personajKooli());
  }
  if (mod === 'familie') app('familie-intrebari', '❓', 'Întrebări pe rând', () => joacaFamilie(c, partener));
  const inapoi = mod === 'kooli' ? () => joacaKooliNivel(c) : mod === 'familie' ? () => familieCeJucam(c, partener) : mod === 'singur' ? () => alegeJoc(c) : () => joacaEcran(c);
  for (const g of await catalogJocuri()) {
    // „oricare”: singur dacă se poate, altfel cu Kooli (X și 0, Vapoare…)
    const m = mod === 'oricare' ? (g.moduri.includes('singur') ? 'singur' : g.moduri.includes('kooli') ? 'kooli' : null) : g.moduri.includes(mod) ? mod : null;
    if (!m) continue;
    const cu = m === 'kooli' ? 'Kooli' : m === 'familie' ? partener?.nume || '' : '';
    pool.push({ id: g.id, icon: g.icon, titlu: g.titlu, cu: m === 'kooli' && mod === 'oricare' ? 'cu Kooli' : null, porneste: () => deschideJocClasic(c, g, { mod: m, cu }, inapoi) });
  }
  return { pool, inapoi };
}

/** Un „tic” scurt la fiecare felie (fără fișiere de sunet). */
let roataAudio = null;
function ticRoata() {
  try {
    roataAudio ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = roataAudio.createOscillator();
    const g = roataAudio.createGain();
    o.frequency.value = 1400;
    g.gain.setValueAtTime(0.06, roataAudio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, roataAudio.currentTime + 0.04);
    o.connect(g).connect(roataAudio.destination);
    o.start();
    o.stop(roataAudio.currentTime + 0.05);
  } catch {}
}

function roataSVG(felii) {
  const n = felii.length;
  const R = 150;
  const pct = (a, r = R) => [160 + r * Math.sin(a), 160 - r * Math.cos(a)];
  const parti = felii.map((f, k) => {
    const a0 = (k / n) * 2 * Math.PI;
    const a1 = ((k + 1) / n) * 2 * Math.PI;
    const [x0, y0] = pct(a0);
    const [x1, y1] = pct(a1);
    const [tx, ty] = pct((a0 + a1) / 2, R * 0.66);
    const rot = (((a0 + a1) / 2) * 180) / Math.PI;
    return `<path d="M160 160 L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 ${n === 1 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${ROATA_CULORI[k % ROATA_CULORI.length]}" stroke="#fff" stroke-width="3"/>`
      + (f.poza
        ? `<image href="${f.poza}" x="${(tx - 22).toFixed(1)}" y="${(ty - 22).toFixed(1)}" width="44" height="44" transform="rotate(${rot.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})"/>`
        : `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="${n > 8 ? 30 : 36}" text-anchor="middle" dominant-baseline="central" transform="rotate(${rot.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${f.icon}</text>`);
  });
  return `<svg viewBox="0 0 320 320" width="100%" height="100%" aria-hidden="true"><circle cx="160" cy="160" r="158" fill="#fff"/>${parti.join('')}<circle cx="160" cy="160" r="${R}" fill="none" stroke="#2b2f45" stroke-width="5"/>`
    + `${felii.map((_, k) => { const [x, y] = pct((k / n) * 2 * Math.PI, R - 2); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#ffe27a" stroke="#c47a00"/>`; }).join('')}<circle cx="160" cy="160" r="26" fill="#2b2f45"/><circle cx="160" cy="160" r="18" fill="#ffd166"/></svg>`;
}

/**
 * Roata: mod = 'oricare' | 'singur' | 'kooli' | 'familie' (partener pentru familie).
 * Câștigătorul e ales înainte de învârtire; roata doar îl arată. Se poate învârti încă o dată, o singură dată.
 */
async function roataJocurilor(c, mod = 'oricare', partener = null, incaOData = 1) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  const { pool, inapoi } = await jocuriPentruRoata(c, mod, partener);
  if (!pool.length) return inapoi();
  // nu iese același joc ca data trecută (dacă sunt destule)
  const cheie = `je:roata:${c.id}`;
  let ultim = null;
  try {
    ultim = localStorage.getItem(cheie);
  } catch {}
  const amestec = [...pool].sort(() => Math.random() - 0.5);
  const felii = amestec.filter((x) => pool.length < 4 || x.id !== ultim).slice(0, 8);
  const k = Math.floor(Math.random() * felii.length);
  const ales = felii[k];
  const seg = 360 / felii.length;
  const tinta = 360 * 6 + (360 - (k + 0.5) * seg) + (Math.random() - 0.5) * seg * 0.6;
  const roata = h('div', { class: 'f-roata-disc', html: roataSVG(felii) });
  const buton = h('button', { class: 'btn-mare f-roata-btn' }, '🎡 Învârte!');
  const rezultat = h('div', { class: 'f-roata-rez', 'aria-live': 'polite' });
  const cine = mod === 'kooli' ? 'cu Kooli' : mod === 'familie' ? `cu ${partener?.nume || 'familia'}` : mod === 'singur' ? 'singur' : '';
  let invartita = false;
  const invarte = () => {
    if (invartita) return;
    invartita = true;
    buton.disabled = true;
    buton.textContent = '🎡 Se învârte…';
    roata.style.transition = 'transform 4.2s cubic-bezier(.12,.72,.12,1)';
    roata.style.transform = `rotate(${tinta}deg)`;
    try {
      navigator.vibrate?.(10);
    } catch {}
    // tic la fiecare felie care trece pe sub săgeată
    let felie = 0;
    const urmareste = () => {
      if (!roata.isConnected) return;
      const m = getComputedStyle(roata).transform;
      if (m && m !== 'none') {
        const [a, b] = m.slice(7, -1).split(',').map(Number);
        const unghi = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
        const f = Math.floor(unghi / seg);
        if (f !== felie) (felie = f), ticRoata();
      }
      if (invartita && !rezultat.childElementCount) requestAnimationFrame(urmareste);
    };
    requestAnimationFrame(urmareste);
    setTimeout(() => {
      try {
        localStorage.setItem(cheie, ales.id);
      } catch {}
      confettiSimplu();
      buton.remove();
      rezultat.replaceChildren(
        h('div', { class: 'f-roata-castig' }, h('span', { class: 'ic' }, ales.poza ? kooliMic(44) : ales.icon), h('div', {}, h('small', {}, 'Ți-a ieșit:'), h('b', {}, ales.titlu), ales.cu || (cine && mod !== 'oricare') ? h('small', {}, ales.cu || cine) : null)),
        h('div', { class: 'f-rand-btn' },
          h('button', { class: 'btn-mare', onclick: () => ales.porneste() }, '▶ Joacă!'),
          incaOData > 0 ? h('button', { class: 'f-btn alb', onclick: () => roataJocurilor(c, mod, partener, incaOData - 1) }, '🔁 Mai învârt o dată') : null),
        incaOData > 0 ? h('p', { class: 'f-mic f-centru' }, 'Poți învârti încă o dată, o singură dată.') : h('p', { class: 'f-mic f-centru' }, 'Roata a hotărât! 🎉'),
      );
    }, 4400);
  };
  buton.onclick = invarte;
  roata.onclick = invarte;
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'), h('div', { class: 'nume' }, '🎡 Roata jocurilor', h('small', {}, `Nu alegi tu: roata alege${cine ? ` un joc ${cine}` : ''}!`))),
    h('section', { class: 'f-card f-roata-card' },
      h('div', { class: 'f-roata' }, h('div', { class: 'f-roata-sageata' }), roata),
      h('div', { class: 'f-roata-legenda' }, ...felii.map((f) => h('span', { class: f.poza ? 'f-cu-kooli' : null }, f.poza ? kooliMic(18) : f.icon, ' ', f.titlu))),
      buton, rezultat),
  );
}
/** Butonul care duce la roată (pe ecranele de alegere). */
const butonRoata = (c, mod, partener, text = 'Nu știi ce să joci? Învârte roata și joacă ce iese!') =>
  h('button', { class: 'f-roata-intrare', onclick: () => roataJocurilor(c, mod, partener) }, h('span', { class: 'ic' }, '🎡'), h('div', {}, h('b', {}, 'Roata jocurilor'), h('small', {}, text)));

/** Cu familia: după ce a ales cu cine joacă, alege ce joacă. */
function familieCeJucam(c, partener) {
  const live = !partener.copil && LIVE_CU[partener.nume];
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => joacaCuCine(c) }, '←'), h('div', { class: 'nume' }, `👪 Joci cu ${partener.nume}`, h('small', {}, 'Ce jucați? Pe rând, pe același telefon'))),
    // ⚔️ mama, tata, bunicii pot juca și de pe telefonul lor (același cont al familiei): duel live
    live ? card(h('div', { class: 'f-joaca' }, h('button', { class: 'f-joaca-opt familie live', onclick: () => duelParinteCopil(c, partener) }, h('span', { class: 'ic' }, '📱'), h('b', {}, 'Pe telefoane diferite (live)'), h('small', {}, `Duel: tu pe telefonul tău, ${partener.nume} pe al ${live}, deodată`)))) : null,
    card(butonRoata(c, 'familie', partener, `Roata alege ce jucați tu și ${partener.nume}!`)),
    card(h('div', { class: 'f-joaca jocuri' },
      h('button', { class: 'f-joaca-opt familie', onclick: () => joacaFamilie(c, partener) }, h('span', { class: 'ic' }, '❓'), h('b', {}, 'Întrebări pe rând'), h('small', {}, 'Câte 5 întrebări fiecare')),
      jocDeschis('traseu') ? h('button', { class: 'f-joaca-opt familie', onclick: () => traseuDoiNivel(c, 'familie', partener, () => familieCeJucam(c, partener)) }, h('span', { class: 'ic' }, '🏃'), h('b', {}, 'Cursă pe traseu'), h('small', {}, 'Pe rând: câștigă timpul mai bun')) : null,
      jocDeschis('lume') ? h('button', { class: 'f-joaca-opt familie', onclick: () => minaPeRand(c, 'familie', partener) }, h('span', { class: 'ic' }, '⛏️'), h('b', {}, 'Mina împreună'), h('small', {}, 'Pe rând, săpați până la comoară')) : null,
      jocDeschis('magazin') ? h('button', { class: 'f-joaca-opt familie', onclick: () => magazinFamilie(c, partener) }, h('span', { class: 'ic' }, '🏪'), h('b', {}, 'De-a magazinul'), h('small', {}, 'Unul cumpără, celălalt vinde și dă restul')) : null)),
    cardJocuri('familie', (g) => deschideJocClasic(c, g, { mod: 'familie', cu: partener.nume }, () => familieCeJucam(c, partener))),
  );
}

/** Online cu un prieten: invitația pleacă, iar jocul se deschide și așteaptă să intre și prietenul. */
async function invitaLaJoc(c, prieten, g, btn, inapoi = () => comunitate(c, 'prieteni')) {
  if (btn) btn.disabled = true;
  try {
    const st = await api(`/copii/${c.id}/joc-online`, { spre: prieten.id, joc: g.id });
    // jocul se deschide peste ecran; la ieșire, copilul revine de unde a invitat
    deschideJocClasic(c, g, { mod: 'online', cu: prieten.first_name, online: st }, () => (btn && (btn.disabled = false), inapoi()));
  } catch (e) {
    if (btn) btn.disabled = false;
    anunta(e.message);
  }
}
/** Invitația live la o partidă de șah de la un prieten: „Joc!” deschide partida în Școala de șah. */
function arataInvitatiaLaSah(c, inv, dif = 0) {
  const inchide = () => (clearInterval(t), el.remove());
  const ceas = h('small', {});
  const unelte = { pagina, api, acasa, confetti: confettiSimplu, cronometruJoc, gataPeAzi };
  const accepta = async () => {
    try {
      await api(`/copii/${c.id}/sah/prieteni/${inv.id}/accept`, {});
      inchide();
      const { sahPrieten } = await import('./sah.js');
      await sahPrieten(c, unelte, inv.id);
    } catch (e) {
      ceas.textContent = e.message;
      setTimeout(inchide, 2500);
    }
  };
  const el = h('div', { class: 'f-invitatie', role: 'dialog' }, mic(inv.cu, 52),
    h('div', { class: 'txt' }, h('b', {}, `♟️ ${inv.cu.first_name} te invită la o partidă de șah!`), h('span', {}, `Live, acum · tu ai ${inv.eu === 'w' ? 'albele ⚪' : 'negrele ⚫'}`), ceas),
    h('div', { class: 'btn' },
      h('button', { class: 'f-btn', onclick: accepta }, '✅ Joc!'),
      h('button', { class: 'f-btn alb', onclick: () => (api(`/copii/${c.id}/sah/prieteni/${inv.id}/refuz`, {}).catch(() => {}), inchide()) }, 'Nu acum')));
  const t = setInterval(() => {
    if (!el.isConnected) return clearInterval(t);
    if (inv.expira_la) {
      const s = Math.ceil((inv.expira_la - (Date.now() + dif)) / 1000);
      if (s <= 0) return inchide();
      ceas.textContent = `Mai ai ${s} secunde să accepți`;
    }
  }, 500);
  document.body.append(el);
  Kooli.spuneText(`${inv.cu.first_name} te invită la o partidă de șah! Joci?`).catch?.(() => {});
}

function arataInvitatiaLaJoc(c, inv, dif = 0) {
  const inchide = () => (clearInterval(t), el.remove());
  const ceas = h('small', {});
  const accepta = async () => {
    try {
      const st = await api(`/copii/${c.id}/joc-online/${inv.id}/accept`, {});
      inchide();
      // după joc, copilul revine pe ecranul pe care era când a venit invitația (E-06)
      st.revino = ecranulDeAcum(() => acasa(c));
      if (st.joc === 'traseu') return traseuOnline(c, st);
      if (st.joc === 'mina') return minaOnline(c, st);
      if (st.joc === 'magazin') return magazinOnline(c, st);
      if (st.joc === 'oras') return orasEcran(c); // (invitațiile vechi, în doi; acum orașul se joacă în grup)
      const g = (await catalogJocuri(null, { toate: true })).find((x) => x.id === st.joc) || { id: st.joc, titlu: st.titlu };
      // jocul clasei se deschide peste ecran: la ieșire, ecranul de dedesubt rămâne cum era
      const sub = app.firstElementChild;
      deschideJocClasic(c, g, { mod: 'online', cu: inv.cu.first_name, online: st }, () => (sub?.isConnected ? null : acasa(c)));
    } catch (e) {
      ceas.textContent = e.message;
      setTimeout(inchide, 2500);
    }
  };
  const el = h('div', { class: 'f-invitatie', role: 'dialog' }, mic(inv.cu, 52),
    h('div', { class: 'txt' }, h('b', {}, `${inv.icon} ${inv.cu.first_name} te invită să jucați ${inv.titlu}!`), h('span', {}, 'Online, fiecare pe telefonul lui'), ceas),
    h('div', { class: 'btn' },
      h('button', { class: 'f-btn', onclick: accepta }, '✅ Hai!'),
      h('button', { class: 'f-btn alb', onclick: () => (api(`/copii/${c.id}/joc-online/${inv.id}/refuz`, {}).catch(() => {}), inchide()) }, 'Nu acum')));
  const t = setInterval(() => {
    if (!el.isConnected) return clearInterval(t);
    if (inv.expira_la) {
      const s = Math.ceil((inv.expira_la - (Date.now() + dif)) / 1000);
      if (s <= 0) return inchide();
      ceas.textContent = `Mai ai ${s} secunde să accepți`;
    }
  }, 500);
  document.body.append(el);
  Kooli.spuneText(`${inv.cu.first_name} te invită să jucați ${inv.titlu}! Vii?`).catch?.(() => {});
}

// ------------------------------------------------------------------- joacă cu Kooli (calculatorul)
// Copilul alege cum joacă (se ține minte pe dispozitiv, pe copil):
//  - 🐢 „Fiecare în ritmul lui” (implicit): copilul alege primul, apoi Kooli își spune răspunsul; fiecare răspuns corect e un punct;
//  - ⚡ „Cursă”: cine răspunde corect primul ia punctul; Kooli răspunde după timpii nivelului, cu bară de timp.
// Kooli greșește uneori, după nivelul ales. Copiilor care nu citesc încă, Kooli le citește întâi întrebarea.
const KOOLI_NIVELE = [
  { id: 'usor', ic: '🐣', nume: 'Kooli începător', desc: 'Mai greșește și el', corect: 0.6, sec: [10, 15] },
  { id: 'mediu', ic: '🦊', nume: 'Kooli isteț', desc: 'Atent, greșește mai rar', corect: 0.75, sec: [7, 11] },
  { id: 'greu', ic: '🚀', nume: 'Kooli campion', desc: 'Știe aproape tot, greșește foarte rar', corect: 0.9, sec: [4, 7.5] },
];
// cum joacă copilul cu Kooli: 'calm' (implicit) sau 'cursa'
const modKooli = (c) => {
  try {
    return localStorage.getItem(`kooli-mod-${c.id}`) === 'cursa' ? 'cursa' : 'calm';
  } catch {
    return 'calm';
  }
};
const KOOLI_N = 10;
const victoriiKooli = (c) => {
  try {
    return JSON.parse(localStorage.getItem(`kooli-victorii-${c.id}`) || '{}');
  } catch {
    return {};
  }
};
function joacaKooliNivel(c) {
  const v = victoriiKooli(c);
  // îl îndemnăm spre nivelul următor pe care nu l-a bătut încă
  const recomandat = KOOLI_NIVELE.find((n) => !v[n.id]) || KOOLI_NIVELE[2];
  const cursa = modKooli(c) === 'cursa';
  const alegeMod = (m) => {
    try {
      localStorage.setItem(`kooli-mod-${c.id}`, m);
    } catch {}
    joacaKooliNivel(c);
  };
  const moduri = h('div', { class: 'f-rand-btn' },
    h('button', { class: cursa ? 'f-btn alb' : 'f-btn', 'aria-pressed': String(!cursa), onclick: () => alegeMod('calm') }, '🐢 Fiecare în ritmul lui'),
    h('button', { class: cursa ? 'f-btn' : 'f-btn alb', 'aria-pressed': String(cursa), onclick: () => alegeMod('cursa') }, '⚡ Cursă: cine răspunde corect primul ia punctul'));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => joacaEcran(c) }, '←'), h('div', { class: 'nume' }, h('span', { class: 'f-cu-kooli' }, kooliMic(), 'Joci cu Kooli'), h('small', {}, cursa ? 'Cine răspunde corect primul ia punctul' : 'Fiecare răspuns corect e un punct'))),
    card(
      h('p', { class: 'f-mic' }, 'Cum vrei să jucăm?'), moduri,
      // copilul fără cronometru poate alege și cursa; doar îi spunem blând ce e mai ușor
      faraTimp(c) ? h('p', { class: 'f-mic f-centru' }, 'Fără grabă e mai ușor de gândit 🙂') : null),
    card(
      h('div', { class: 'f-kooli-intro' }, h('img', { src: Kooli.pozaKooli(), alt: 'Kooli' }), h('p', {}, cursa
        ? `Hai, ${c.first_name}, să vedem cine e mai rapid! Răspundem amândoi la aceleași ${KOOLI_N} întrebări. Dacă răspunzi corect înaintea mea, punctul e al tău!`
        : `Hai, ${c.first_name}, să ne jucăm! Răspundem amândoi la aceleași ${KOOLI_N} întrebări. Tu alegi primul, fără grabă, apoi spun și eu. Fiecare răspuns corect e un punct!`)),
      h('div', { class: 'f-joaca' }, KOOLI_NIVELE.map((n) => h('button', { class: `f-joaca-opt kooli-${n.id} ${n === recomandat ? 'recomandat' : ''}`, onclick: () => joacaCuKooli(c, n) },
        h('span', { class: 'ic' }, n.ic), h('b', {}, n.nume), h('small', {}, n.desc),
        v[n.id] ? h('small', { class: 'f-kooli-batut' }, `🏆 L-ai bătut ${v[n.id] === 1 ? 'o dată' : v[n.id] === 2 ? 'de două ori' : `de ${v[n.id]} ori`}`) : n === recomandat ? h('small', { class: 'f-kooli-batut' }, '👉 Încearcă aici!') : null))),
    ),
    card(butonRoata(c, 'kooli', null, 'Roata alege ce jucăm noi doi!')),
    jocDeschis('traseu') ? card(h('div', { class: 'f-joaca jocuri' },
      h('button', { class: 'f-joaca-opt kooli', onclick: () => traseuDoiNivel(c, 'kooli', null, () => joacaKooliNivel(c)) }, h('span', { class: 'ic' }, '🏃'), h('b', {}, 'Cursă pe traseu'), h('small', {}, 'Cine ajunge primul la 🏆?')),
      jocDeschis('lume') ? h('button', { class: 'f-joaca-opt kooli', onclick: () => minaPeRand(c, 'kooli', KOOLI_NIVELE[0]) }, h('span', { class: 'ic' }, '⛏️'), h('b', {}, 'Mina împreună'), h('small', {}, 'Săpăm până la comoară; mă ajuți când greșesc')) : null,
      jocDeschis('magazin') ? h('button', { class: 'f-joaca-opt kooli', onclick: () => magazinKooliNivel(c) }, h('span', { class: 'ic' }, '🏪'), h('b', {}, 'Magazinul în doi'), h('small', {}, 'Cine servește mai mulți clienți în 3 minute?')) : null)) : null,
    cardJocuri('kooli', (g) => deschideJocClasic(c, g, { mod: 'kooli', cu: 'Kooli' }, () => joacaKooliNivel(c)), '🎲 Sau un joc al clasei cu Kooli'),
  );
}

async function joacaCuKooli(c, niv) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/joc-acasa?domeniu=${encodeURIComponent(domeniuAles[c.id] || 'auto')}&n=${KOOLI_N}`);
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c);
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => joacaKooliNivel(c) }, '← Înapoi'))));
  }
  incarcaMotor().catch(() => {});
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c), { tura: true });
  const citimNoi = !Kooli.citesteSingur(c);
  // implicit fără cursă (B3): copilul răspunde primul, în ritmul lui; Kooli își spune răspunsul abia după el
  // (după o pauză lungă doar anunță că a ales, fără să-l arate). Fiecare răspuns corect e un punct.
  // Dacă și-a ales „cursa”: cine răspunde corect primul ia punctul (Kooli răspunde după timpii nivelului).
  const cursa = modKooli(c) === 'cursa';
  const scor = [0, 0]; // [copilul, Kooli]
  let i = 0;
  const pas = () => {
    if (i >= d.intrebari.length) return (ceas.opreste(), joacaKooliFinal(c, niv, scor, d, cursa));
    const q = d.intrebari[i];
    let gata = false;
    let ceasKooli = null;
    let ceasLimita = null;
    let kooliGresit = -1;
    const bara = cursa ? h('div', { class: 'f-timp' }, h('span', {})) : null;
    const tabela = h('div', { class: 'f-joaca-tabela' },
      h('div', { class: 'jucator' }, avatar(c, 36), h('span', { class: 'cine' }, c.first_name), h('b', {}, scor[0])),
      h('div', { class: 'vs' }, `${i + 1}/${d.intrebari.length}`),
      h('div', { class: 'jucator' }, h('img', { class: 'f-joaca-kooli', src: Kooli.pozaKooli(), alt: '' }), h('span', { class: 'cine' }, 'Kooli'), h('b', {}, scor[1])));
    const gand = h('div', { class: 'f-kooli-gand' }, h('img', { src: Kooli.pozaKooli(), alt: '' }), h('span', {}, citimNoi ? '👂 Ascultă întrebarea…' : ['Mă gândesc', h('i', { class: 'puncte' }, '...')]));
    // Kooli își arată emoția: se gândește, se bucură de punct, te aplaudă când câștigi.
    // E trist doar când are un motiv: chiar el a greșit sau n-a știut răspunsul.
    const EMOTIE_JOC = { '': 'ganditor', castiga: 'fericit', gresit: 'curios', pierde: 'bravo' };
    const kooliZice = (text, fel = '', stare = EMOTIE_JOC[fel]) => {
      gand.className = `f-kooli-gand ${fel}`;
      arataEmotie(gand.firstChild, Kooli.personajKooli(c), stare ?? null, { mare: false });
      gand.lastChild.replaceChildren(...[].concat(text)); // text sau listă (text + puncte animate)
    };
    const punct = (k) => {
      scor[k]++;
      tabela.children[k === 0 ? 0 : 2].classList.add('punct');
      tabela.children[k === 0 ? 0 : 2].querySelector('b').textContent = scor[k];
    };
    // ---- cursa: Kooli răspunde singur după timpii nivelului; dacă greșește, copilul mai are o șansă ----
    const inchide = (castigator) => {
      gata = true;
      clearTimeout(ceasKooli);
      clearTimeout(ceasLimita);
      Kooli.cititor.opreste();
      variante.forEach((b) => (b.disabled = true));
      variante[q.corect]?.classList.add('bine');
      if (bara) bara.firstChild.style.animationPlayState = 'paused';
      if (castigator != null) punct(castigator);
      setTimeout(() => nod.isConnected && (i++, pas()), castigator === 0 ? 1300 : 2100);
    };
    const raspundeKooli = () => {
      if (gata) return;
      const altele = q.choices.map((_, k) => k).filter((k) => k !== q.corect && !variante[k].classList.contains('rau'));
      const ales = Math.random() < niv.corect || !altele.length ? q.corect : altele[Math.floor(Math.random() * altele.length)];
      variante[ales].classList.add('kooli-ales');
      if (ales === q.corect) {
        window.Joc?.sunet?.gresit?.();
        kooliZice(h('b', {}, `Eu zic: ${q.choices[ales]}! Punctul e al meu! 😎`), 'castiga');
        inchide(1);
      } else {
        kooliGresit = ales;
        variante[ales].classList.add('rau');
        variante[ales].disabled = true;
        kooliZice(h('b', {}, 'Hopa, am greșit! Acum e rândul tău! 🙈'), 'gresit', 'trist');
      }
    };
    const pornesteCursa = () => {
      kooliZice(['Mă gândesc', h('i', { class: 'puncte' }, '...')]);
      const [a, b] = niv.sec;
      const limita = SEC_JOACA + 5;
      bara.firstChild.style.animation = `f-golire ${limita}s linear forwards`;
      ceasKooli = setTimeout(raspundeKooli, (a + Math.random() * (b - a)) * 1000);
      ceasLimita = setTimeout(() => {
        if (gata) return;
        kooliZice('Timpul a trecut! Nimeni nu ia punctul.', 'gresit');
        inchide(null);
      }, limita * 1000);
    };
    // 🎯 răspunsurile copilului contează la nivelul potrivit (F1); ale lui Kooli, nu
    const numara = (ok) => q.nivel && q.materie && NPot.raporteaza(c, q.materie, ok);
    const alegeCursa = (n, btn) => {
      if (n === kooliGresit) return;
      numara(n === q.corect);
      if (n === q.corect) {
        window.Joc?.sunet?.ok?.();
        kooliZice(h('b', {}, kooliGresit >= 0 ? 'Bravo, tu ai știut! 👏' : 'Ai fost mai rapid ca mine! 😮'), 'pierde');
        return inchide(0);
      }
      // a greșit: Kooli mai are o șansă să răspundă
      window.Joc?.sunet?.gresit?.();
      btn.classList.add('rau');
      gata = true;
      clearTimeout(ceasKooli);
      clearTimeout(ceasLimita);
      Kooli.cititor.opreste();
      variante.forEach((b) => (b.disabled = true));
      if (kooliGresit >= 0) {
        kooliZice('Am greșit amândoi! Uite răspunsul corect. 🤝', 'gresit', 'trist');
        return inchide(null);
      }
      kooliZice(['Hmm, acum încerc eu', h('i', { class: 'puncte' }, '...')]);
      setTimeout(() => {
        gata = false;
        raspundeKooli();
        if (!gata) {
          kooliZice('Nici eu n-am știut! Uite răspunsul corect. 🤝', 'gresit', 'trist');
          inchide(null);
        }
      }, 1200);
    };
    const pornesteKooli = () => {
      if (gata) return;
      if (cursa) return pornesteCursa();
      kooliZice('Răspunde liniștit, nu ne grăbim! Apoi spun și eu. 🙂');
      ceasKooli = setTimeout(() => !gata && kooliZice('Eu am ales! Aștept să alegi și tu, cât ai nevoie. 😊'), 40000);
    };
    const alege = (n, btn) => {
      if (gata) return;
      if (cursa) return alegeCursa(n, btn);
      gata = true;
      clearTimeout(ceasKooli);
      Kooli.cititor.opreste();
      variante.forEach((b) => (b.disabled = true));
      const ok = n === q.corect;
      numara(ok);
      window.Joc?.sunet?.[ok ? 'ok' : 'gresit']?.();
      if (!ok) btn.classList.add('rau');
      kooliZice(['Acum spun și eu', h('i', { class: 'puncte' }, '...')]);
      setTimeout(() => {
        if (!nod.isConnected) return;
        const altele = q.choices.map((_, k) => k).filter((k) => k !== q.corect);
        const ales = Math.random() < niv.corect || !altele.length ? q.corect : altele[Math.floor(Math.random() * altele.length)];
        const kOk = ales === q.corect;
        variante[ales].classList.add('kooli-ales');
        variante[q.corect]?.classList.add('bine');
        if (ok) punct(0);
        if (kOk) punct(1);
        const eu = q.choices[ales];
        kooliZice(h('b', {}, ok && kOk ? `Și eu am zis: ${eu}! Câte un punct pentru fiecare! 🤝` : ok ? `Eu am zis: ${eu}. Tu ai știut! Bravo! 👏` : kOk ? `Eu am zis: ${eu}. Data viitoare o știi și tu! 💪` : 'Am greșit amândoi! Uite răspunsul corect. 🤝'), ok ? 'pierde' : kOk ? 'castiga' : 'gresit', !ok && !kOk ? 'trist' : undefined);
        setTimeout(() => nod.isConnected && (i++, pas()), 2300);
      }, 1100);
    };
    const variante = q.choices.map((v, n) => h('button', { class: 'f-varianta', onclick: (e) => alege(n, e.currentTarget) }, v));
    const sus = [h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Ieși', onclick: () => ((gata = true), clearTimeout(ceasKooli), clearTimeout(ceasLimita), ceas.opreste(), Kooli.cititor.opreste(), joacaKooliNivel(c)) }, '←'),
      h('div', { class: 'nume' }, h('span', { class: 'f-cu-kooli' }, kooliMic(), `${niv.ic} ${niv.nume}`), h('small', {}, `${d.domeniu.icon} ${d.domeniu.nume}`)), h('div', { class: 'dreapta' }, ceas.pill)), tabela];
    const ex = { subject: q.subject, visual: q.rostit ? null : q.visual, prompt: q.rostit || q.prompt, choices: q.choices || [] };
    const buton = h('button', { class: 'f-citeste', type: 'button', title: 'Kooli citește întrebarea', 'aria-label': 'Kooli citește întrebarea', onclick: (e) => (e.stopPropagation(), Kooli.cititor.citeste(ex, nod)) }, '🔊');
    const nod = card(bara, gand, buton, etichetaLectie(q), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q),
      h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante));
    pagina(...sus, nod);
    if (citimNoi) {
      // întâi Kooli citește întrebarea, apoi pornește (la cursă, abia atunci începe să se gândească: altfel n-ar fi corect)
      setTimeout(() => {
        if (gata || !nod.isConnected) return;
        Promise.race([Kooli.cititor.citeste(ex, nod), new Promise((ok) => setTimeout(ok, 25000))]).catch(() => {}).then(() => nod.isConnected && pornesteKooli());
      }, 400);
    } else pornesteKooli();
  };
  pas();
  introJoc('kooli-intrebari');
}
function joacaKooliFinal(c, niv, scor, d, cursa = false) {
  const [a, b] = scor;
  const castiga = a !== b ? (a > b ? 0 : 1) : -1;
  if (castiga === 0) {
    const v = victoriiKooli(c);
    v[niv.id] = (v[niv.id] || 0) + 1;
    localStorage.setItem(`kooli-victorii-${c.id}`, JSON.stringify(v));
  }
  const urm = KOOLI_NIVELE[KOOLI_NIVELE.indexOf(niv) + 1];
  const [ic, titlu, sub] = castiga === 0
    ? ['🏆', `L-ai bătut pe Kooli, ${c.first_name}!`, urm ? `${cursa ? 'Ai fost mai rapid ca' : 'Ai știut mai multe răspunsuri decât'} ${niv.nume}! Încearcă acum ${urm.nume} ${urm.ic}!` : 'L-ai bătut chiar pe Kooli campion! Ești un adevărat campion!']
    : castiga === 1
      ? ['🏅', 'Kooli a câștigat de data asta!', 'Mai încearcă: cu fiecare joc știi tot mai multe! 💪']
      : ['🤝', 'Egalitate!', 'Sunteți la fel de buni! Cine câștigă revanșa?'];
  pagina(card(
    h('div', { class: 'f-intro' }, h('div', { class: 'ic f-kooli-final' }, imgEmotie(Kooli.personajKooli(c), castiga === 0 ? 'bravo' : 'fericit', 140), h('span', {}, ic)), h('h1', {}, titlu), h('p', { class: 'f-sub' }, sub),
      h('div', { class: 'f-scor' }, h('span', {}, c.first_name, h('b', {}, a)), h('span', {}, 'puncte'), h('span', {}, 'Kooli', h('b', {}, b)))),
    comoaraFinal(c, d, a),
    h('div', { class: 'f-rand-btn' },
      castiga === 0 && urm ? h('button', { class: 'btn-mare', onclick: () => joacaCuKooli(c, urm) }, `${urm.ic} ${urm.nume}`) : h('button', { class: 'btn-mare', onclick: () => joacaCuKooli(c, niv) }, '🔁 Revanșa!'),
      castiga === 0 && urm ? h('button', { class: 'f-btn', onclick: () => joacaCuKooli(c, niv) }, '🔁 Încă o dată') : null,
      h('button', { class: 'f-btn', onclick: () => joacaEcran(c) }, '👪 Cu altcineva'),
      h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🏠 Acasă')),
  ));
  if (castiga === 0) confettiSimplu();
  Kooli.spuneText(castiga === 0 ? `Bravo, ${c.first_name}! M-ai bătut!` : castiga === 1 ? 'Am câștigat eu de data asta! Mai jucăm?' : 'Egalitate! Mai jucăm o dată?').catch(() => {});
}

// =================================================================== 🎈 Joacă liberă (pusă de părinte)
// Cât e pornită, jocurile ei (aceleași id-uri ca în server/joaca-libera.js) apar doar pe tabla „🎈 Joacă liberă”, care se
// deschide după lecțiile de azi; minutele se numără pe server (/joaca-libera/timp). Tabla, ceasul și cardul din setări
// sunt în joaca-libera.mjs (se încarcă doar când e nevoie). Lecțiile și jocurile cu întrebări rămân mereu deschise.
const JL_JOCURI = ['lume', 'oras', 'culori', 'piese', 'cartile', 'scoala-jocuri', 'sah', 'gradina', 'traseu-meu'];
let jlCurent = null; // starea joacei libere a copilului de acum (vine cu /cufar): { activ, deschis, motiv, … , copil }
let jlSes = null; // jocul deschis acum de pe tabla joacei libere: { copil, joc, ramas, opreste }
const jlModul = () => import('./joaca-libera.mjs');
/** Jocul ține de joaca liberă pornită și nu e chiar jocul deschis acum de pe tablă? */
const jlAscuns = (id) => !!jlCurent?.activ && JL_JOCURI.includes(id) && !(jlSes && jlSes.copil === jlCurent.copil && jlSes.joc === id);
/** Poarta fiecărui joc al joacei libere: venit din altă parte (cufăr, prieteni, roată), ajunge pe tabla joacei libere. */
function jlPoarta(c, id) {
  if (!(jlCurent?.activ && jlCurent.copil === c.id && JL_JOCURI.includes(id))) return false;
  if (jlSes?.copil === c.id && jlSes.joc === id) return false;
  joacaLiberaEcran(c);
  return true;
}
/** Ce scrie pe butonul „🎈 Joacă liberă” (și pe tablă). */
function jlText(st) {
  const p = st.progres || {};
  const rest = Math.max(0, (p.trebuie || 0) - (p.facut || 0));
  if (st.deschis) return `Mai ai ${min(st.ramas_sec)} min de joacă azi`;
  if (st.motiv === 'blocat') return p.fel === 'minute' ? `Mai învață ${rest} min și se deschide! 🔓` : `Mai ai ${rest === 1 ? 'o lecție' : `${rest} lecții`} și se deschide! 🔓`;
  if (st.motiv === 'devreme') return `Se deschide azi de la ora ${String(st.de).replace(/^0/, '')} 🔓`;
  return 'Gata joaca pe azi! Mâine iar. 🌙';
}
const JL_LANSARE = { lume: (c) => lumeEcran(c), oras: (c) => orasEcran(c), culori: (c) => culoriFamilie(c), piese: (c) => pieseFamilie(c), cartile: (c) => cartileFamilie(c), 'scoala-jocuri': (c) => scoalaJocuriFamilie(c), sah: (c) => sahFamilie(c), gradina: (c) => gradinaFamilie(c), 'traseu-meu': (c) => traseeMeleEcran(c) };
/** Închide jocul deschis de pe tablă (ceasul se oprește). */
function jlInchide() {
  jlSes?.opreste?.();
  jlSes = null;
  document.querySelectorAll('.f-jl-plutitor').forEach((x) => x.remove());
}
const jlUnelte = () => ({
  h, pagina, card, api, acasa, eroare, min, bulaTimp, gataPeAzi, cineInvata, confetti: confettiSimplu,
  spune: (c, t) => (Kooli.citesteSingur(c) ? Promise.resolve() : Kooli.spuneText(t).catch(() => {})),
  kooli: Kooli.colt,
  sesiune: () => jlSes,
  inchide: jlInchide,
  // jocul ales de pe tablă: serverul a spus da; pornim ceasul și deschidem jocul
  deschide: (c, joc, st, ceas) => {
    jlSes = { copil: c.id, joc, ramas: st.ramas_sec, opreste: ceas.opreste };
    jlCurent = { ...st, copil: c.id };
    JL_LANSARE[joc]?.(c);
  },
  stare: (c, st) => (jlCurent = { ...st, copil: c.id }),
});
async function joacaLiberaEcran(c) {
  jlInchide();
  try {
    const M = await jlModul();
    await M.tablaJoacaLibera(c, jlUnelte());
  } catch (e) {
    console.error(e);
    pagina(card(h('p', { class: 'f-centru' }, 'Joaca liberă nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}

// =================================================================== 🗝️ Cufărul cu jocuri
// Jocurile se deschid treptat: câteva de la început, altele se descoperă după lecții, iar pe altele
// copilul le alege cu 🔑 chei (o cheie pe lecție; la fiecare 3 chei strânse mai alege un joc). Cheile sunt progres:
// nu se cheltuie, doar cresc. Starea vine de la server (/cufar) la fiecare intrare acasă.
const cufar = {}; // copil → starea cufărului
let cufarCurent = null; // al copilului care se joacă acum
const cufarLaOra = {}; // când a venit ultima dată de la server
async function incarcaCufar(c) {
  // tocmai l-am cerut (de ex. la întoarcerea din lecție, chiar înainte de ecranul de acasă): nu-l mai cerem o dată
  if (!(cufar[c.id] && Date.now() - (cufarLaOra[c.id] || 0) < 5000)) {
    try {
      cufar[c.id] = await api(`/copii/${c.id}/cufar`);
      cufarLaOra[c.id] = Date.now();
    } catch {}
  }
  cufarCurent = cufar[c.id] || null;
  jlCurent = cufarCurent?.joaca_libera ? { ...cufarCurent.joaca_libera, copil: c.id } : null; // 🎈 joaca liberă vine tot de aici
  return cufarCurent;
}
/** Jocul e deschis pentru copilul de acum? (jocurile pe care cufărul nu le cunoaște sunt deschise) */
function jocDeschis(id) {
  if (jlAscuns(id)) return false; // 🎈 cât e pornită joaca liberă, jocurile ei sunt doar pe tabla ei
  const cf = cufarCurent;
  if (!cf || cf.toate) return true;
  if (!cf.jocuri.some((j) => j.id === id)) return true;
  return cf.deschise.includes(id);
}
/** Butonul spre cufăr, sub listele de jocuri. */
function butonCufar(c) {
  const cf = cufar[c.id];
  if (!cf || cf.toate) return null;
  const inchise = cf.jocuri.filter((j) => !j.deschis).length;
  if (!inchise) return null;
  return card(h('button', { class: 'f-cufar-intrare', onclick: () => cufarEcran(c) }, h('span', { class: 'ic' }, '🗝️'),
    h('div', {}, h('b', {}, `Încă ${inchise} jocuri te așteaptă în cufăr`), h('small', {}, cf.chei.de_ales ? 'Poți alege un joc nou acum! 🔑' : 'Le descoperi învățând: fiecare lecție îți dă o cheie 🔑'))));
}
const deschideJocCufar = (c, j) => {
  if (j.fel === 'clasa') return catalogJocuri(null, { toate: true }).then((l) => {
    const g = l.find((x) => x.id === j.id);
    if (!g) return cufarEcran(c);
    const m = g.moduri.includes('singur') ? 'singur' : 'kooli';
    deschideJocClasic(c, g, { mod: m, cu: m === 'kooli' ? 'Kooli' : '' }, () => cufarEcran(c));
  });
  inapoiLa[c.id] = () => cufarEcran(c);
  return ({ animale: animaleEcran, traseu: traseuEcran, magazin: magazinEcran, lume: lumeEcran, meserii: meseriiEcran, 'traseu-meu': traseeMeleEcran, oras: orasEcran, sah: sahFamilie, culori: culoriFamilie, cartile: cartileFamilie, gradina: gradinaFamilie, sporturi: sporturiFamilie })[j.id]?.(c);
};
/** Ecranul cufărului: cheile, următoarea descoperire, jocurile deschise și cele încă închise. */
async function cufarEcran(c, deschisAcum = null) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  const cf = await incarcaCufar(c);
  if (!cf) return acasa(c);
  const mesaj = h('div');
  const deschide = async (j) => {
    try {
      // serverul trimite starea nouă a cufărului: o păstrăm, altfel ecranul ar arăta copia veche (cea de acum < 5 s)
      cufar[c.id] = await api(`/copii/${c.id}/cufar/deschide`, { joc: j.id });
      cufarLaOra[c.id] = Date.now();
      cufarEcran(c, j.id);
    } catch (e) {
      mesaj.replaceChildren(h('div', { class: 'f-ok galben' }, e.message));
    }
  };
  const poate = cf.chei.de_ales > 0;
  const placa = (j) => {
    if (j.deschis) return h('button', { class: `f-cufar-joc deschis ${j.id === deschisAcum ? 'abia' : ''}`, onclick: () => deschideJocCufar(c, j) }, h('span', { class: 'ic' }, j.icon), h('b', {}, j.titlu), h('small', {}, '▶ Joacă'));
    if (j.cum === 'chei')
      return h('button', { class: `f-cufar-joc chei ${poate ? 'poate' : ''}`, onclick: () => (poate ? deschide(j) : mesaj.replaceChildren(h('div', { class: 'f-ok galben' }, `Următorul joc se deschide la ${cf.chei.urmatorul_la} chei 🔑. Fiecare lecție terminată îți dă una!`))) },
        h('span', { class: 'ic' }, j.icon), h('b', {}, j.titlu), h('small', {}, poate ? '🔑 Deschide-l!' : `🔒 la ${cf.chei.urmatorul_la} chei`));
    return h('div', { class: 'f-cufar-joc ascuns' }, h('span', { class: 'ic' }, '❓'), h('b', {}, 'Joc secret'), h('small', {}, `după ${j.prag} lecții`));
  };
  const deschise = cf.jocuri.filter((j) => j.deschis);
  const cuChei = cf.jocuri.filter((j) => !j.deschis && j.cum === 'chei');
  const secrete = cf.jocuri.filter((j) => !j.deschis && j.cum === 'descoperire');
  const urm = cf.urmatoarea;
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '🗝️ Cufărul cu jocuri', h('small', {}, `${deschise.length} din ${cf.jocuri.length} jocuri deschise`))),
    card(h('div', { class: 'f-cufar-cap' },
      h('div', { class: `f-cufar-mare ${deschisAcum ? 'deschis' : ''}` }, deschisAcum ? '🎁' : '🧰'),
      h('div', {}, h('div', { class: 'f-cufar-chei' }, `🔑 × ${cf.chei.castigate}`), h('small', {}, `Ai terminat ${cf.lectii} ${cf.lectii === 1 ? 'lecție' : 'lecții'}. Fiecare lecție îți dă o cheie, o medalie la Marea provocare îți dă două, iar testul unității cu Bine sau Foarte bine îți dă una sau două. Cheile rămân ale tale: nu se cheltuie.`))),
      urm ? h('div', { class: 'f-cufar-urm' }, h('div', {}, `❓ Următorul joc secret apare după încă ${urm.lipsa} ${urm.lipsa === 1 ? 'lecție' : 'lecții'}`), h('div', { class: 'f-cufar-bara' }, h('span', { style: { width: `${Math.round(((urm.prag - urm.lipsa) / urm.prag) * 100)}%` } }))) : null,
      mesaj),
    cuChei.length ? card(h('h2', {}, '🔑 Alege tu ce deschizi'), h('p', { class: 'f-mic' }, cf.chei.de_ales ? `Poți alege ${cf.chei.de_ales === 1 ? 'un joc' : `${cf.chei.de_ales} jocuri`} acum. La fiecare ${cf.chei.cost} chei strânse, mai alegi unul.` : `La fiecare ${cf.chei.cost} chei strânse, mai alegi un joc. Următorul: la ${cf.chei.urmatorul_la} chei.`), h('div', { class: 'f-cufar-grila' }, cuChei.map(placa))) : null,
    secrete.length ? card(h('h2', {}, '❓ Jocuri secrete'), h('p', { class: 'f-mic' }, 'Se deschid singure când termini lecțiile. Ce o fi?'), h('div', { class: 'f-cufar-grila' }, secrete.map(placa))) : null,
    card(h('h2', {}, '✅ Jocurile tale'), h('div', { class: 'f-cufar-grila' }, deschise.map(placa))),
  );
  if (deschisAcum) {
    confettiSimplu();
    const j = cf.jocuri.find((x) => x.id === deschisAcum);
    if (j) Kooli.spuneText(`Ai deschis ${j.titlu}! Hai să-l încercăm!`).catch(() => {});
    setTimeout(() => document.querySelector('.f-cufar-joc.abia')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 400);
  }
}
/** „Ai descoperit un joc nou!”, o singură dată pentru fiecare descoperire. */
function descoperireNoua(c) {
  const cf = cufar[c.id];
  const j = cf?.nou?.[0];
  if (!j || document.querySelector('.f-descoperire')) return;
  api(`/copii/${c.id}/cufar/vazut`, {}).then((r) => (cufar[c.id] = cufarCurent = r)).catch(() => {});
  const strat = h('div', { class: 'f-descoperire', role: 'dialog', 'aria-label': 'Joc nou descoperit' });
  const inchide = () => strat.remove();
  strat.append(h('div', { class: 'f-descoperire-in' },
    h('div', { class: 'f-descoperire-raze' }),
    h('div', { class: 'ic' }, j.icon),
    h('small', {}, '🎉 Ai descoperit un joc nou!'),
    h('h2', {}, j.titlu),
    cf.nou.length > 1 ? h('p', { class: 'f-mic' }, `Și încă ${cf.nou.length - 1} te așteaptă în cufăr!`) : null,
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => (inchide(), deschideJocCufar(c, j)) }, '▶ Joacă acum'),
      h('button', { class: 'f-btn alb', onclick: inchide }, 'Mai târziu'))));
  document.body.append(strat);
  confettiSimplu();
  Kooli.spuneText(`Uau! Ai descoperit un joc nou: ${j.titlu}!`).catch(() => {});
}

// 📚 Povești și ✍️ Scriem (module separate; aici doar le dăm uneltele aplicației)
const ctxPovesti = (c) => ({ pagina, card, api, inapoi: () => acasa(c), voceKooli: Kooli.voceKooli, confetti: confettiSimplu, kooliPoza: Kooli.pozaKooli(c) });
const povestiEcran = (c) => (Kooli.cititor?.opreste?.(), modul('povesti').then((P) => P.raftPovesti(c, ctxPovesti(c))));
/** Uneltele ecranului de noapte bună (pornit de părinte, ieșire cu PIN). */
const ctxNoapte = () => ({
  ...ctxPovesti(null),
  inapoi: () => zonaParinte(),
  copii: EU.copii,
  arePin: () => !!EU.parinte?.are_pin,
  setPin: async (pin) => (await api('/pin', { pin }, 'PUT'), (EU.parinte.are_pin = true)),
  inchideZona: async () => (await api('/pin/inchide', {}).catch(() => {}), (EU.zona = false)),
  zonaDeschisa: () => (EU.zona = true),
  dupaIesire: () => zonaParinte(),
});
// poveștile de noapte bună alese de copil la ora de culcare: la ieșire, înapoi la „Noapte bună”
const ctxNoapteCopil = (c) => ({ ...ctxNoapte(), copii: [c], inapoi: () => acasa(c), dupaIesire: () => acasa(c) });
/** 📖 Citesc cu voce tare (pilot): copilul citește o carte, telefonul luminează cuvintele citite. Nimic înregistrat. */
async function citescFamilie(c) {
  Kooli.cititor?.opreste?.();
  try {
    const CV = await import('./citire-voce.js');
    // 🔊 la un cuvânt: doar înregistrarea care există deja pe server (Geo, vocea poveștilor), fără voce nouă
    const inregistrare = async (cuv) => {
      const url = `/api/familie/copii/${c.id}/voce.mp3?gata=1&r=3&v=B&t=${encodeURIComponent(cuv)}`;
      const r = await fetch(url).catch(() => null);
      return r?.ok ? URL.createObjectURL(await r.blob()) : null;
    };
    await CV.citescEcran(c, { pagina, api, inapoi: () => acasa(c), confetti: confettiSimplu, kooliPoza: Kooli.pozaKooli(c), citesteNormal: () => povestiEcran(c), inregistrare });
  } catch {
    pagina(card(h('p', { class: 'f-centru' }, '📖 „Citesc cu voce tare” nu s-a putut deschide. Verifică internetul.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}
/** ⚡ Kooli Fulger: benzile desenate animate, volumul clasei copilului (și cele de dinainte). */
async function benziFamilie(c) {
  Kooli.cititor?.opreste?.();
  const loc = h('div', {});
  pagina(loc);
  try {
    const { raftBenzi } = await import('./benzi-cititor.js');
    await raftBenzi(loc, { clasa: c.grade ?? 0, cine: `copil-${c.id}`, inapoi: () => acasa(c), laCitit: () => confettiSimplu() });
  } catch {
    pagina(card(h('p', { class: 'f-centru' }, '⚡ Kooli Fulger vine curând!'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}
/** 📺 Desene cu Kooli (🎭 Teatrul lui Kooli): episoade de 5 minute, desenate în aplicație. Doar cu comutatorul DESENE. */
async function deseneFamilie(c) {
  Kooli.cititor?.opreste?.();
  let ramas = null;
  try {
    ramas = (await api(`/copii/${c.id}/joc/timp`, { sec: 0 })).ramas;
  } catch {}
  if (ramas === 0) return gataPeAzi(c);
  try {
    const { deschideDesene } = await import('./teatru/ecran.js');
    // minutele de desene intră în timpul de ecran al zilei (⏱️ în colț); la final, „Gata pe azi”
    let d = null;
    const ceas = cronometruJoc(c, ramas, () => { d?.inchide(); gataPeAzi(c); });
    d = deschideDesene({ varsta: (c.grade ?? 0) + 6, insigna: ceas.pill, inapoi: () => { ceas.opreste(); acasa(c); } });
  } catch {
    pagina(card(h('p', { class: 'f-centru' }, '📺 Desenele vin curând!'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}
async function scriemFamilie(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  try {
    const [{ scriemEcran }, { sunet }] = await Promise.all([import('./scriem-familie.js'), import('./sunete.js')]);
    await scriemEcran(c, { pagina, card, inapoi: () => acasa(c), spune: (t) => Kooli.spuneText(t), confetti: confettiSimplu, sunet, gata: (x) => api(`/copii/${c.id}/scriem`, x).catch(() => null) });
    introJoc('scriem');
  } catch {
    pagina(card(h('p', { class: 'f-centru' }, '✍️ „Scriem” vine curând!'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  }
}
function jocuriCard(c) {
  const cf = cufar[c.id];
  // jocurile aplicației: doar cele deschise; restul așteaptă în Cufăr
  const daca = (id, el) => (jocDeschis(id) ? el : null);
  // ce nu-și verifică singur timpul de azi: după ce s-a terminat, „Gata pe azi!” (cu oferta de timp câștigat)
  const cuTimp = (f) => () => (c.ramas === 0 ? gataPeAzi(c) : f());
  const jl = jlCurent?.activ && jlCurent.copil === c.id ? jlCurent : null;
  return h('div', { class: 'f-jocuri' },
    // 🎈 joaca liberă pusă de părinte: un singur buton mare, închis până la lecțiile de azi
    jl ? h('button', { class: `f-joc joaca-libera ${jl.deschis ? 'deschisa' : 'inchisa'}`, onclick: () => joacaLiberaEcran(c) }, h('span', { class: 'ic' }, jl.deschis ? '🎈' : '🔒'), h('b', {}, '🎈 Joacă liberă'), h('small', {}, jlText(jl))) : null,
    h('button', { class: 'f-joc joaca', onclick: () => joacaEcran(c) }, h('span', { class: 'ic' }, '🎮'), h('b', {}, 'Hai la joacă'), h('small', {}, 'Singur, cu Kooli, cu un prieten sau cu familia')),
    h('button', { class: 'f-joc clasa', onclick: () => jocurileClasei(c) }, h('span', { class: 'ic' }, '🎲'), h('b', {}, 'Jocurile clasei'), h('small', {}, 'Ca la școală: Șotron, Vapoare, X și 0…')),
    h('button', { class: 'f-joc atelier', onclick: () => atelier(c) }, h('span', { class: 'ic' }, '🎨'), h('b', {}, 'Atelierul de pictură'), h('small', {}, 'Sute de planșe de pictat')),
    h('a', { class: 'f-joc lectii', href: `/lectie-animata.html?copil=${c.id}` }, h('span', { class: 'ic' }, '🎬'), h('b', {}, 'Lecții animate'), h('small', {}, 'Cu profesorii materiilor ⭐')),
    h('button', { class: 'f-joc povesti', onclick: cuTimp(() => povestiEcran(c)) }, h('span', { class: 'ic' }, '📚'), h('b', {}, 'Povești'), h('small', {}, 'Ascultă, citește, răspunde')),
    // 📖 Citesc cu voce tare: doar dacă l-a pornit părintele (acordul din ⚙️ Setări)
    c.citire_voce ? h('button', { class: 'f-joc citesc', onclick: cuTimp(() => citescFamilie(c)) }, h('span', { class: 'ic' }, '📖'), h('b', {}, 'Citesc cu voce tare'), h('small', {}, 'Citești tu, eu ascult')) : null,
    h('button', { class: 'f-joc benzi', onclick: cuTimp(() => benziFamilie(c)) }, h('span', { class: 'ic' }, '⚡'), h('b', {}, 'Kooli Fulger'), h('small', {}, 'Benzi desenate · episod nou lunea')),
    EU?.desene ? h('button', { class: 'f-joc desene', onclick: cuTimp(() => deseneFamilie(c)) }, h('span', { class: 'ic' }, '📺'), h('b', {}, 'Desene cu Kooli'), h('small', {}, 'Desene animate de 5 minute')) : null,
    h('button', { class: 'f-joc scriem', onclick: cuTimp(() => scriemFamilie(c)) }, h('span', { class: 'ic' }, '✍️'), h('b', {}, 'Scriem'), h('small', {}, 'Litere și cifre cu degetul')),
    h('button', { class: 'f-joc muzeu', onclick: cuTimp(() => modul('muzeu').then((M) => M.muzeuEcran(c, { pagina, api, acasa, confetti: confettiSimplu })).then(() => introJoc('muzeu'))) }, h('span', { class: 'ic' }, '🏛️'), h('b', {}, 'Muzeul meu'), h('small', {}, 'Dinozauri și multe altele')),
    daca('lume', h('button', { class: 'f-joc lume', onclick: () => lumeEcran(c) }, h('span', { class: 'ic' }, '🏗️'), h('b', {}, 'Lumea Cuburilor'), h('small', {}, 'Construiește-ți insula'))),
    tinutulBtn(c),
    daca('oras', h('button', { class: 'f-joc oras', onclick: () => orasEcran(c) }, h('span', { class: 'ic' }, '🏙️'), h('b', {}, 'Orașul sKOOLplay'), h('small', {}, 'Condu prin oraș și lucrează'))),
    daca('sah', h('button', { class: 'f-joc sah', onclick: () => sahFamilie(c) }, h('span', { class: 'ic' }, '♟️'), h('b', {}, 'Școala de șah'), h('small', {}, 'Învață cu Poni, ia centurile'))),
    daca('culori', h('button', { class: 'f-joc culori', onclick: () => culoriFamilie(c) }, h('span', { class: 'ic' }, '💦'), h('b', {}, 'Bătălia Culorilor'), h('small', {}, 'Stropește și curăță parcul'))),
    daca('cartile', h('button', { class: 'f-joc cartile', onclick: () => cartileFamilie(c) }, h('span', { class: 'ic' }, '🃏'), h('b', {}, 'Cărțile lui Kooli'), h('small', {}, 'Război, Macao, Șeptică, Patru culori'))),
    daca('scoala-jocuri', h('button', { class: 'f-joc scoala-jocuri', onclick: () => scoalaJocuriFamilie(c) }, h('span', { class: 'ic' }, '🎓'), h('b', {}, 'Școala jocurilor'), h('small', {}, 'Domino, Sudoku, Moara, Damele…'))),
    h('button', { class: 'f-joc codare', onclick: () => codareFamilie(c) }, h('span', { class: 'ic' }, '🧩'), h('b', {}, 'Codez cu Kooli'), h('small', {}, 'Programezi mașinuța și roboțelul cu blocuri')),
    h('button', { class: 'f-joc ghicitori', onclick: cuTimp(() => ghicitoriFamilie(c)) }, h('span', { class: 'ic' }, '🤔'), h('b', {}, 'Ghicitori'), h('small', {}, 'Ghicește, scrie, ia bănuți')),
    daca('gradina', h('button', { class: 'f-joc gradina', onclick: () => gradinaFamilie(c) }, h('span', { class: 'ic' }, '🌱'), h('b', {}, 'Grădina mea'), h('small', {}, 'Udă cu răspunsuri, culege'))),
    h('button', { class: 'f-joc cercetas', style: { background: 'linear-gradient(135deg, #5d9e4e, #f0a36b)' }, onclick: cuTimp(() => cercetasFamilie(c)) }, h('span', { class: 'ic' }, '🏕️'), h('b', {}, 'Cercetaș'), h('small', {}, 'Cum să fii în siguranță în natură')),
    daca('sporturi', h('button', { class: 'f-joc sporturi', onclick: () => sporturiFamilie(c) }, h('span', { class: 'ic' }, '🏅'), h('b', {}, 'Ești arbitru!'), h('small', {}, 'Regulile sporturilor'))),
    daca('meserii', h('button', { class: 'f-joc meserii', onclick: () => meseriiEcran(c) }, h('span', { class: 'ic' }, '👷'), h('b', {}, 'De-a meseriile'), h('small', {}, 'Doctor, pompier, pilot…'))),
    daca('traseu', h('button', { class: 'f-joc traseu', onclick: () => traseuEcran(c) }, h('span', { class: 'ic' }, '🏃'), h('b', {}, 'Traseul cu obstacole'), h('small', {}, 'Sari peste lavă!'))),
    daca('traseu-meu', h('button', { class: 'f-joc traseu-meu', onclick: () => traseeMeleEcran(c) }, h('span', { class: 'ic' }, '🛠️'), h('b', {}, 'Traseul meu'), h('small', {}, 'Fă-l tu, joacă-l cu prietenii'))),
    daca('animale', h('button', { class: 'f-joc animale', onclick: cuTimp(() => animaleEcran(c)) }, h('span', { class: 'ic' }, '🥚'), h('b', {}, 'Animăluțele mele'), h('small', {}, 'Clocește și crește-le'))),
    h('button', { class: 'f-joc abtibilduri', onclick: () => abtibildeEcran(c) }, h('span', { class: 'ic' }, '📒'), h('b', {}, 'Albumul meu'), h('small', {}, 'Un abțibild pentru fiecare lecție')),
    daca('magazin', h('button', { class: 'f-joc magazin', onclick: () => magazinEcran(c) }, h('span', { class: 'ic' }, '🏪'), h('b', {}, 'Magazinul meu'), h('small', {}, 'Vinde și dă restul'))),
    h('button', { class: 'f-joc garderoba', onclick: () => garderoba(c) }, h('span', { class: 'ic' }, '👕'), h('b', {}, 'Garderoba'), h('small', {}, 'Îmbracă-ți personajul')),
    cf && !cf.toate ? h('button', { class: 'f-joc cufar', onclick: () => cufarEcran(c) }, h('span', { class: 'ic' }, '🗝️'), h('b', {}, 'Cufărul cu jocuri'),
      h('small', {}, cf.chei.de_ales ? '🔑 Alege un joc nou!' : `${cf.jocuri.filter((j) => !j.deschis).length} jocuri de descoperit`),
      cf.chei.de_ales ? h('b', { class: 'f-nr' }, '!') : null) : null);
}

// =================================================================== albumul cu abțibilduri
// „📒 Albumul meu”: câte un abțibild pentru fiecare lecție din drum (album complet = toate lecțiile parcurse),
// pe clase; abțibildurile din jocuri (praguri precise); colecțiile tematice, cu plicuri pe bănuți. Fără noroc.
/** Mesajul de după o lecție: „Ai terminat lecția «…» → abțibildul «…»”. */
function abtibildPrimit(c, a) {
  if (!a) return null;
  return h('button', { class: 'f-deblocat f-abtibild-nou', onclick: () => abtibildeEcran(c, { materie: a.page }) },
    h('span', { class: 'f-abtibild-em' }, a.icon),
    h('span', {}, a.lectie ? `Ai terminat lecția „${a.lectie}” → abțibildul ei e în album! 📒` : `Abțibild nou: „${a.name}” 📒`,
      a.contor ? h('small', { class: 'f-abtibild-contor' }, `${a.contor.castigate} din ${a.contor.total} lecții`) : null),
    (a.completed || []).length ? h('div', {}, `🎉 Ai completat pagina „${a.completed[0].title}”!`) : null);
}
/** Abțibildurile câștigate acum într-un joc (vin de la server în `abtibilduri_noi`): un mesaj scurt, sus. */
function arataAbtibilduriNoi(lista) {
  for (const [k, a] of lista.entries())
    setTimeout(() => {
      const t = h('div', { class: 'f-abtibild-toast', role: 'status' }, h('span', { class: 'f-abtibild-em' }, a.icon), h('span', {}, 'Ai câștigat abțibildul ', h('b', {}, `„${a.name}”`), '! 📒', h('small', {}, a.descriere ? `Pentru că ${a.descriere}.` : '')));
      document.body.append(t);
      try {
        window.Joc?.sunet?.victorie?.();
      } catch {
        /* fără sunet */
      }
      setTimeout(() => t.classList.add('pleaca'), 3600);
      setTimeout(() => t.remove(), 4200);
    }, k * 4300);
}
const lectiiText = (n) => (n === 1 ? 'o lecție' : `${n}${n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : ''} lecții`);
async function abtibildeEcran(c, { materie = null, tab = null } = {}) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă albumul… 📒')));
  let d;
  try {
    d = await api(`/copii/${c.id}/abtibilduri`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  const curenta = d.clase.find((x) => x.curenta) || d.clase[d.clase.length - 1];
  let ales = tab || `clasa-${curenta.grade}`; // clasa-N, „jocuri” sau „colectii”
  const paginaMat = {}; // clasa → materia deschisă
  if (materie) paginaMat[curenta.grade] = materie;
  let pagCol = (d.colectii.pages.find((p) => p.owned < p.total) || d.colectii.pages[0]).id;
  const mesaj = h('div', {});
  const spate = h('div', {});
  const scurt = (cl) => (cl.grade === 0 ? 'CP' : cl.nume.replace('Clasa ', 'Cl. '));
  function taburi() {
    return h('div', { class: 'f-file-album' },
      d.clase.map((cl) => h('button', { class: `f-btn ${ales === `clasa-${cl.grade}` ? '' : 'alb'}`, onclick: () => ((ales = `clasa-${cl.grade}`), spate.replaceChildren(), deseneaza()) }, `📘 ${scurt(cl)} ${cl.complet ? '🏆' : `${cl.castigate}/${cl.total}`}`)),
      h('button', { class: `f-btn ${ales === 'jocuri' ? '' : 'alb'}`, onclick: () => ((ales = 'jocuri'), deseneaza()) }, `🎮 Jocuri ${d.jocuri.castigate}/${d.jocuri.total}`),
      h('button', { class: `f-btn ${ales === 'colectii' ? '' : 'alb'}`, onclick: () => ((ales = 'colectii'), spate.replaceChildren(), deseneaza()) }, `🎁 Colecții ${d.colectii.owned}/${d.colectii.total}`),
      d.mici ? h('button', { class: `f-btn ${ales === 'mici' ? '' : 'alb'}`, onclick: () => ((ales = 'mici'), spate.replaceChildren(), deseneaza()) }, `🌼 De la cei mici ${d.mici.length}`) : null);
  }
  function clasa(cl) {
    const m = cl.materii.find((x) => x.subject === paginaMat[cl.grade]) || cl.materii.find((x) => !x.completa) || cl.materii[0];
    return [
      card(
        h('h2', {}, `📘 ${cl.nume}`),
        h('p', { class: 'f-sub' }, cl.complet ? `🏆 Album complet! Ai terminat toate cele ${lectiiText(cl.total)}.` : `${cl.castigate} din ${lectiiText(cl.total)} · albumul e complet când le termini pe toate`),
        h('div', { class: 'f-bara-xp' }, h('span', { style: { width: `${cl.total ? (100 * cl.castigate) / cl.total : 0}%` } })),
        h('div', { class: 'f-file-album' }, cl.materii.map((x) => h('button', { class: `f-mat ${x.subject === m.subject ? 'ales' : ''} ${x.completa ? 'completa' : ''}`, style: { '--mat': x.culoare }, onclick: () => ((paginaMat[cl.grade] = x.subject), spate.replaceChildren(), deseneaza()) }, `${x.completa ? '🏅 ' : ''}${x.nume} ${x.castigate}/${x.total}`)))),
      card(
        h('div', { class: `f-pagina-lectii ${m.completa ? 'completa' : ''}`, style: { '--mat': m.culoare } },
          h('h2', {}, m.nume, h('small', {}, ` · ${m.castigate}/${m.total}`)),
          m.completa ? h('div', { class: 'f-ok' }, '🎉 Pagină completă! Ai terminat toate lecțiile acestei materii. Bravo!') : null,
          h('div', { class: 'f-abtibilduri' }, m.abtibilduri.map((x, k) => (x.are
            ? h('button', { class: `f-abtibild lectie ${m.subject === 'stiai' ? 'sclipitor' : ''}`, onclick: () => spate.replaceChildren(card(h('h3', {}, `${x.icon} ${x.titlu}`), h('p', { class: 'f-mic' }, `Abțibildul lecției ${k + 1} de la ${m.nume}. L-ai câștigat când ai terminat lecția.`))) }, h('span', {}, x.icon), h('small', {}, x.titlu))
            : h('div', { class: 'f-abtibild lectie gol', title: x.titlu }, h('span', {}, `${k + 1}`), h('small', {}, x.titlu)))))),
        h('p', { class: 'f-mic' }, 'Fiecare lecție are abțibildul ei: lecțiile de pe drum și lecțiile animate. Îl primești când termini lecția prima dată.')),
      spate,
    ];
  }
  function jocuri() {
    return [card(
      h('h2', {}, '🎮 Abțibildurile din jocuri'),
      h('p', { class: 'f-sub' }, `${d.jocuri.castigate} din ${d.jocuri.total}. Le câștigi exersând în jocuri: un nivel nou, un traseu terminat, un animăluț crescut…`),
      h('div', { class: 'f-abtibilduri' }, d.jocuri.abtibilduri.map((x) => h('div', { class: `f-abtibild joc ${x.are ? '' : 'gol'} ${x.are && x.cheie.startsWith('stiai') ? 'sclipitor' : ''}`, title: x.descriere },
        h('span', {}, x.are ? x.icon : '🔒'), h('small', {}, x.name), x.are ? null : h('small', { class: 'f-cat' }, `${x.acum}/${x.prag}`)))),
      h('p', { class: 'f-mic' }, 'Nu contează viteza și nici dacă îi întreci pe alții: contează că exersezi.'))];
  }
  // 🌼 albumul cu descoperiri de la cei mici (poienița), adus la trecerea în clasa pregătitoare
  function deLaMiciAlbum() {
    return [card(
      h('h2', {}, '🌼 De la cei mici'),
      h('p', { class: 'f-sub' }, `Descoperirile din poienița lui Kooli, de când erai ${c.gender === 'F' ? 'mică' : 'mic'}. Rămân ale tale.`),
      h('div', { class: 'f-abtibilduri' }, d.mici.map((x) => h('button', { class: 'f-abtibild', onclick: () => spate.replaceChildren(card(h('h3', {}, `${x.emoji} ${x.nume}`), h('p', { class: 'f-mic' }, `${x.data}. ${x.cum}`))) }, h('span', {}, x.emoji), h('small', {}, x.nume))))),
    spate];
  }
  function colectii(deschis) {
    const C = d.colectii;
    const p = C.pages.find((x) => x.id === pagCol);
    const lipsa = C.owned < C.total;
    return [
      deschis ? card(h('h2', {}, '🎁 Din plic:'), h('div', { class: 'f-abtibilduri' }, deschis.stickers.map((x) => h('div', { class: `f-abtibild ${x.rarity}` }, h('span', {}, x.icon), h('small', {}, x.name)))),
        deschis.completed.length ? h('div', { class: 'f-ok' }, `🎉 Ai completat pagina „${deschis.completed[0].title}”!`) : null) : null,
      card(
        h('p', { class: 'f-mic' }, 'Colecții bonus: eroi, animale, planete, scriitori… Pe spatele fiecărui abțibild e ceva de învățat. Plicurile dau abțibildurile care lipsesc, în ordine, fără dubluri.'),
        h('div', { class: 'f-file-album' }, C.pages.map((x) => h('button', { class: `f-btn ${x.id === pagCol ? '' : 'alb'}`, onclick: () => ((pagCol = x.id), spate.replaceChildren(), deseneaza()) }, `${x.icon} ${x.owned}/${x.total}`))),
        h('h2', {}, `${p.icon} ${p.title}`),
        h('div', { class: 'f-abtibilduri' }, p.stickers.map((st) => (st.count
          ? h('button', { class: `f-abtibild ${st.rarity}`, onclick: () => spate.replaceChildren(card(h('h3', {}, `${st.icon} ${st.name}`), h('p', {}, st.fact))) }, h('span', {}, st.icon), h('small', {}, st.name))
          : h('div', { class: `f-abtibild gol ${st.rarity}` }, h('span', {}, st.rarity === 'pagina' ? '🏅' : `#${st.no}`), h('small', {}, st.name))))),
        h('p', { class: 'f-mic' }, 'Atinge un abțibild ca să citești ce scrie pe spatele lui. Ultimul de pe pagină (🏅) vine când termini pagina.')),
      spate,
      card(
        lipsa ? h('button', { class: 'btn-mare', disabled: d.bani < C.reguli.plic, onclick: async () => {
          try {
            const r = await api(`/copii/${c.id}/abtibilduri/plic`, {});
            d = { ...d, colectii: r.colectii, bani: r.bani };
            c.coins = r.bani;
            if (r.deschis.stickers[0]) pagCol = r.deschis.stickers[0].page;
            deseneaza(r.deschis);
          } catch (e) {
            mesaj.replaceChildren(eroare(e.message));
          }
        } }, `🎁 Plic cu următoarele ${C.reguli.marime} abțibilduri · 💰 ${C.reguli.plic}`) : h('div', { class: 'f-ok' }, '🏆 Colecțiile sunt complete! Bravo!'),
        mesaj),
    ];
  }
  function deseneaza(deschis) {
    const cl = d.clase.find((x) => `clasa-${x.grade}` === ales);
    pagina(
      h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => inapoiSau(c) }, '←'), h('div', { class: 'nume' }, '📒 Albumul meu', h('small', {}, `${curenta.castigate} din ${lectiiText(curenta.total)}`)), h('div', { class: 'dreapta' }, h('span', { class: 'f-pill bani' }, `💰 ${d.bani}`))),
      card(taburi()),
      ...(cl ? clasa(cl) : ales === 'jocuri' ? jocuri() : ales === 'mici' && d.mici ? deLaMiciAlbum() : colectii(deschis)));
  }
  deseneaza();
}

// =================================================================== animăluțele
// fără noroc: copilul alege ce animăluț clocește; cele speciale se deblochează după un număr de lecții
const RAR = { obisnuit: '', special: 'ANIMĂLUȚ SPECIAL 🌟' };
const stele = (e) => '⭐'.repeat(e) + '☆'.repeat(3 - e);
function animalEl(a, mare) {
  return h('div', { class: `f-animal ${a.raritate} ${mare ? 'mare' : ''} etapa${a.etapa || 1}` }, h('span', { class: 'em' }, a.emoji || '❓'));
}
async function animaleEcran(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/animale`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c));
  const mesaj = h('div', {});
  const clocire = async (cumpara, specie) => {
    try {
      const r = await api(`/copii/${c.id}/animale/clocire`, { cumpara, specie });
      aratClocirea(r);
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  // copilul alege ce animăluț iese din ou, dintre cele pe care nu le are încă
  const alege = (cumpara) => {
    const strat = h('div', { class: 'f-clocire' });
    const lista = d.album.filter((x) => d.disponibile.includes(x.id));
    strat.append(h('div', { class: 'f-clocire-card' },
      h('h2', {}, '🥚 Ce animăluț vrei să clocești?'),
      h('p', { class: 'f-mic' }, cumpara ? `Oul costă 💰 ${d.pret_ou}.` : 'Alege-l pe cel care îți place!'),
      h('div', { class: 'f-album-animale' }, lista.map((x) => h('button', { class: `f-album-loc ${x.raritate}`, onclick: () => (strat.remove(), clocire(cumpara, x.id)) }, h('span', {}, x.emoji), h('small', {}, x.nume)))),
      h('button', { class: 'f-btn alb', onclick: () => strat.remove() }, 'Mai târziu')));
    document.body.append(strat);
  };
  function aratClocirea(r) {
    const ou = h('div', { class: 'f-ou clatina' }, '🥚');
    const strat = h('div', { class: 'f-clocire' }, ou, h('p', { class: 'f-sub' }, 'Se clocește…'));
    document.body.append(strat);
    setTimeout(() => {
      strat.replaceChildren(
        h('div', { class: 'f-clocire-card' },
          RAR[r.animal.raritate] ? h('div', { class: 'f-raritate' }, RAR[r.animal.raritate]) : null,
          animalEl(r.animal, true),
          h('h2', {}, r.animal.nume),
          h('p', { class: 'f-sub' }, r.nou ? 'Un animăluț nou în albumul tău! 🎉' : 'Încă unul! Crește-l mare! 💪'),
          h('button', { class: 'btn-mare', onclick: () => (strat.remove(), animaleEcran(c)) }, '🐾 Super!')));
    }, 1800);
  }
  const ou = d.ou;
  const ouCard = card(
    h('div', { class: 'f-ou-rand' },
      h('div', { class: `f-ou ${ou.gata ? 'clatina' : ''}` }, '🥚'),
      h('div', {},
        h('h2', {}, ou.gata ? 'Oul e gata!' : 'Oul tău'),
        h('div', { class: 'f-bara-xp' }, h('span', { style: { width: `${(100 * ou.caldura) / ou.necesar}%` } })),
        h('p', { class: 'f-mic' }, ou.gata ? 'Atinge „Clocește” și alege ce animăluț iese!' : `🔥 ${ou.caldura}/${ou.necesar} lecții noi. Fiecare lecție nouă încălzește oul.`))),
    h('div', { class: 'f-rand-btn' },
      ou.gata ? h('button', { class: 'btn-mare', onclick: () => alege(false) }, '🐣 Clocește!') : null,
      h('button', { class: 'f-btn alb', disabled: d.bani < d.pret_ou, onclick: () => alege(true) }, `Cumpără un ou · 💰 ${d.pret_ou}`)),
    mesaj);
  const lista = d.animale.length
    ? card(h('h2', {}, '🐾 Animăluțele mele'), h('div', { class: 'f-animale' }, d.animale.map((a) => h('button', { class: `f-animal-btn ${a.ales ? 'ales' : ''}`, onclick: () => animalEcran(c, a, d) }, animalEl(a), h('b', {}, a.nume), h('small', {}, stele(a.etapa)), a.ales ? h('span', { class: 'f-insigna' }, '🤝') : null))))
    : card(h('p', { class: 'f-sub f-centru' }, 'Încă nu ai niciun animăluț. Fă lecții noi ca să clocești primul ou! 🥚'));
  const album = card(h('h2', {}, `📖 Albumul (${d.album.filter((x) => x.are).length}/${d.album.length})`),
    h('div', { class: 'f-album-animale' }, d.album.map((x) => h('div', { class: `f-album-loc ${x.raritate} ${x.are ? '' : 'gol'}` }, h('span', {}, x.deblocat ? x.emoji : '🔒'), h('small', {}, x.nume), x.deblocat ? null : h('small', {}, `după ${x.dupa} lecții`)))),
    h('p', { class: 'f-mic' }, `Animăluțele speciale 🌟 se deblochează după 10, 20 și 30 de lecții terminate. Până acum ai terminat ${d.lectii}.`));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => inapoiSau(c) }, '←'), h('div', { class: 'nume' }, '🐾 Animăluțele mele', h('small', {}, `🍎 hrană azi: ${d.hrana.azi}/${d.hrana.max}`)), h('div', { class: 'dreapta' }, ceas.pill, h('span', { class: 'f-pill bani' }, `💰 ${d.bani}`))),
    ouCard, lista, album);
  introJoc('animale');
}

async function animalEcran(c, a, d) {
  const zona = h('div', {});
  const mare = h('div', { class: 'f-animal-scena' }, animalEl(a, true));
  const info = h('div', {});
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c));
  const baniPill = h('span', { class: 'f-pill bani' }, `💰 ${d.bani}`);
  const deseneazaInfo = () => (baniPill.textContent = `💰 ${d.bani}`, info.replaceChildren(
    h('div', { class: 'f-raritate' }, RAR[a.raritate]),
    h('h1', {}, a.nume),
    h('div', { class: 'f-centru' }, stele(a.etapa), a.etapa < 3 ? ` · următoarea etapă la ${a.urmatoarea} puncte de creștere` : ' · etapa maximă!'),
    h('div', { class: 'f-bara-xp mare' }, h('span', { style: { width: `${Math.min(100, (100 * a.xp) / a.urmatoarea)}%` } })),
    h('div', { class: 'f-mic f-centru' }, `${a.xp} puncte de creștere`),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: hraneste }, '🍎 Hrănește'),
      a.ales ? h('span', { class: 'f-pill' }, '🤝 Te însoțește') : h('button', { class: 'f-btn alb', onclick: async () => {
        await api(`/copii/${c.id}/animale/${a.id}/alege`, {});
        d.animale.forEach((x) => (x.ales = x.id === a.id));
        a.ales = true;
        deseneazaInfo();
      } }, '🤝 Ia-l cu tine')),
    h('p', { class: 'f-mic f-centru' }, 'Animăluțul ales te însoțește pe insulă și pe traseu.'),
    gustari()));
  // 🛍️ gustări cumpărate cu bănuți (câteva pe zi; animăluțul crește mai ales din răspunsuri)
  function gustari() {
    const g = d.gustari;
    if (!g || (a.etapa === 3 && a.xp >= a.urmatoarea)) return null; // a crescut la maximum
    const plin = g.azi >= g.max;
    return h('div', { class: 'f-gustari' },
      h('h3', {}, `🛍️ Cumpără-i o gustare · ${g.azi}/${g.max} azi`),
      h('div', { class: 'f-rand-btn' }, g.lista.map((x) => h('button', { class: 'f-btn alb', disabled: plin || d.bani < x.pret, title: `${x.nume}: +${x.xp} puncte de creștere`, onclick: async (e) => {
        e.currentTarget.disabled = true;
        let r;
        try {
          r = await api(`/copii/${c.id}/animale/${a.id}/gustare`, { gustare: x.id });
        } catch (err) {
          return zona.replaceChildren(eroare(err.message));
        }
        Object.assign(a, r.animal);
        d.bani = r.bani;
        d.gustari = { ...d.gustari, ...r.gustari };
        window.Joc?.sunet?.ok?.();
        mare.replaceChildren(animalEl(a, true), h('span', { class: 'f-hrana-plus' }, `${x.emoji} +${x.xp} 😋`));
        deseneazaInfo();
        if (r.evoluat) {
          const strat = h('div', { class: 'f-clocire' }, h('div', { class: 'f-clocire-card' }, h('div', { class: 'f-raritate' }, '✨ A EVOLUAT! ✨'), animalEl(a, true), h('h2', {}, `${a.nume} a crescut!`), h('p', { class: 'f-sub' }, stele(a.etapa)), h('button', { class: 'btn-mare', onclick: () => strat.remove() }, 'Uau! 🎉')));
          document.body.append(strat);
        }
      } }, `${x.emoji} 💰 ${x.pret}`))),
      h('p', { class: 'f-mic f-centru' }, plin ? 'Destule gustări pe azi! Mâine mai poți. Până atunci, hrănește-l cu răspunsuri bune. 🍎' : `Ai 💰 ${d.bani}. Cu cât răspunzi mai bine, cu atât strângi mai mulți bănuți.`));
  }
  async function hraneste() {
    let q;
    try {
      q = await api(`/copii/${c.id}/animale/${a.id}/intrebare`);
    } catch (e) {
      return zona.replaceChildren(eroare(e.message));
    }
    if (q.satul) return zona.replaceChildren(card(h('p', { class: 'f-sub f-centru' }, `😋 ${a.nume} e sătul pe azi (${q.hrana.azi}/${q.hrana.max}). Revino mâine!`)));
    if (q.maxim) return zona.replaceChildren(card(h('p', { class: 'f-sub f-centru' }, `🏆 ${a.nume} a crescut la maximum! Clocește alt ou ca să ai un animăluț nou.`)));
    const variante = q.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      const r = await api(`/copii/${c.id}/animale/${a.id}/raspuns`, { ales: k });
      variante[r.corectIndex].classList.add('bine');
      if (!r.corect) variante[k].classList.add('rau');
      Object.assign(a, r.animal);
      d.hrana = { ...d.hrana, ...r.hrana };
      mare.replaceChildren(animalEl(a, true), h('span', { class: 'f-hrana-plus' }, r.corect ? `+${d.hrana.corect} 😋` : '+5 🙂'));
      deseneazaInfo();
      zona.firstChild.append(h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: hraneste }, '🍎 Încă o gustare'), h('button', { class: 'f-btn alb', onclick: () => zona.replaceChildren() }, 'Gata')));
      if (r.evoluat) {
        const strat = h('div', { class: 'f-clocire' }, h('div', { class: 'f-clocire-card' }, h('div', { class: 'f-raritate' }, '✨ A EVOLUAT! ✨'), animalEl(a, true), h('h2', {}, `${a.nume} a crescut!`), h('p', { class: 'f-sub' }, stele(a.etapa)), h('button', { class: 'btn-mare', onclick: () => strat.remove() }, 'Uau! 🎉')));
        document.body.append(strat);
      }
    } }, t));
    zona.replaceChildren(card(h('div', { class: 'lume-mina' }, kooliCiteste(c, q, () => zona.querySelector('.lume-mina')), h('div', { class: 'f-mic' }, `🍎 Răspunde corect ca să-l hrănești · ${d.hrana.azi}/${d.hrana.max} azi`), etichetaLectie(q), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q), h('div', { class: 'f-variante' }, variante))));
    zona.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  deseneazaInfo();
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => animaleEcran(c) }, '←'), h('div', { class: 'nume' }, a.nume, h('small', {}, RAR[a.raritate])), h('div', { class: 'dreapta' }, ceas.pill, baniPill)),
    card(mare, info),
    zona);
}

const timpText = (ms) => {
  const s = ms / 1000;
  return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
};
/** 👋 Prietenii care au terminat un traseu: doar numele lor, fără timpi și fără locuri (regula: fără clasament). */
function prieteniGata(lista, titlu) {
  if (!lista || !lista.length) return null;
  return h('div', { class: 'traseu-clasament' }, h('b', {}, titlu), h('div', { class: 'traseu-prieteni' }, lista.slice(0, 12).map((r) => h('span', { class: 'rand' }, avatar(r, 26), h('span', { class: 'nume' }, r.nume)))));
}

/** Traseul cu obstacole: alegerea traseului (Ușor / Mediu / Greu), recordul tău și prietenii care l-au terminat. */
async function traseuEcran(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/traseu`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const mesaj = h('div', {});
  const nivelCard = (n) => card(
    h('div', { class: 'traseu-nivel' },
      h('div', { class: 'ic' }, n.icon),
      h('div', {}, h('h2', {}, `Traseul ${n.nume}`), h('div', { class: 'f-mic' }, `${n.puncte} puncte 🚩 · ${n.record != null ? `recordul tău: ⏱️ ${timpText(n.record)}` : 'încă nu l-ai terminat'}`)),
      n.blocat
        ? h('span', { class: 'f-pill' }, '⭐ Premium')
        : h('button', { class: 'btn-mare mic', onclick: async () => {
          try {
            const t = await api(`/copii/${c.id}/traseu/start`, { nivel: n.id });
            traseuJoc(c, d, n, t);
          } catch (e) {
            mesaj.replaceChildren(eroare(e.message));
          }
        } }, '▶ Start')),
    prieteniGata(n.prieteni_gata, '👋 Prietenii care l-au terminat săptămâna asta'));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => inapoiSau(c) }, '←'), h('div', { class: 'nume' }, '🏃 Traseul cu obstacole', h('small', {}, 'Trasee noi în fiecare luni')), h('div', { class: 'dreapta' }, mic(c, 40))),
    card(h('p', { class: 'f-sub f-centru' }, 'Sari din platformă în platformă peste lavă. La fiecare 🚩 răspunzi la o întrebare. Prima sosire din săptămână: 💰 +10 bănuți!')),
    card(h('h2', { class: 'f-centru' }, '🏁 Cursă în doi'), h('div', { class: 'f-joaca' },
      h('button', { class: 'f-joaca-opt kooli', onclick: () => traseuDoiNivel(c, 'kooli', null, () => traseuEcran(c)) }, h('img', { class: 'ic-kooli', src: Kooli.pozaKooli(c), alt: '' }), h('b', {}, 'Cu Kooli'), h('small', {}, 'Aleargă și el pe traseu')),
      h('button', { class: 'f-joaca-opt familie', onclick: () => joacaCuCine(c) }, h('span', { class: 'ic' }, '👪'), h('b', {}, 'Cu familia'), h('small', {}, 'Pe rând, pe același telefon')),
      h('button', { class: 'f-joaca-opt prieten', onclick: () => comunitate(c, 'prieteni') }, h('span', { class: 'ic' }, '🌐'), h('b', {}, 'Cu un prieten'), h('small', {}, 'Online: alegi prietenul, apoi „🎲 Un joc”')))),
    mesaj,
    ...d.niveluri.map(nivelCard),
  );
}

/** Jocul propriu-zis, pe tot ecranul (traseul săptămânii). */
function traseuJoc(c, d, n, t) {
  return jocTraseu(c, {
    titlu: `${n.icon} Traseul ${n.nume}`,
    ramas: d.ramas,
    eu: d.eu,
    motor: { seed: t.seed, puncte: t.puncte, dificultate: t.dificultate },
    puncte: t.puncte,
    baza: `/copii/${c.id}/traseu/${t.tura}`,
    inapoi: () => traseuEcran(c),
    inapoiText: 'Trasee',
    recordText: 'Cel mai bun timp al tău săptămâna asta!',
    dinNou: async () => {
      const t2 = await api(`/copii/${c.id}/traseu/start`, { nivel: n.id });
      return () => traseuJoc(c, d, n, t2);
    },
  });
}

// =================================================================== Traseul în doi
// Cu Kooli: Kooli aleargă pe același traseu (umbra lui), cine ajunge primul la 🏆 câștigă.
// 👪 Cu familia, pe același telefon: întâi copilul, apoi partenerul, pe același traseu; partenerul își vede „umbra”
//    copilului (drumul lui, înregistrat) și câștigă timpul mai bun.
// 🌐 Cu un prieten, online: pornesc deodată (după 3, 2, 1), fiecare pe telefonul lui, și se văd unul pe altul.
// Kooli după traseu: Ușor → începător, Mediu → isteț, Greu → campion.
const TRASEU_KOOLI = {
  usor: { viteza: 3.3, raspuns: [7, 12], greseala: 0.35, cadere: 0.07 },
  mediu: { viteza: 4.3, raspuns: [5, 9], greseala: 0.2, cadere: 0.03 },
  greu: { viteza: 5.3, raspuns: [3.5, 6.5], greseala: 0.08, cadere: 0 },
};
const NUME_KOOLI_TRASEU = { usor: '🐣 Kooli începător', mediu: '🦊 Kooli isteț', greu: '🚀 Kooli campion' };
const timpScurt = (sec) => timpText(Math.round(sec * 1000));

/** Alegerea traseului (nivelul) pentru o cursă în doi. */
async function traseuDoiNivel(c, cum, partener, inapoi) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/traseu`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi }, '← Înapoi'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const mesaj = h('div', {});
  // online: doar traseele pe care le poate juca oricine (Greu e în Premium)
  const niveluri = d.niveluri.filter((n) => !(cum === 'online' && n.premium));
  const [titlu, sub] = cum === 'kooli' ? [h('span', { class: 'f-cu-kooli' }, kooliMic(), 'Cursă cu Kooli'), 'Cine ajunge primul la 🏆 câștigă!']
    : cum === 'familie' ? [`👪 Cursă cu ${partener.nume}`, 'Pe rând, pe același telefon: câștigă timpul mai bun']
      : [`🌐 Cursă cu ${partener.first_name}`, 'Online: porniți deodată, fiecare pe telefonul lui'];
  const porneste = async (n, b) => {
    b.disabled = true;
    try {
      if (cum === 'kooli') await traseuCuKooli(c, d, n);
      else if (cum === 'familie') await traseuFamilie(c, d, n, partener);
      else await traseuOnlineInvita(c, d, n, partener, inapoi);
    } catch (e) {
      b.disabled = false;
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: inapoi }, '←'), h('div', { class: 'nume' }, titlu, h('small', {}, sub)), h('div', { class: 'dreapta' }, mic(c, 40))),
    cum === 'kooli' ? card(h('div', { class: 'f-kooli-intro' }, imgEmotie(Kooli.personajKooli(c), 'salut', 96, { apoi: 4500 }), h('p', {}, `Hai, ${c.first_name}, la întrecere! Alergăm amândoi pe același traseu. Tu răspunzi la 🚩, iar eu mă gândesc și eu la întrebare. Cine ajunge primul la 🏆?`))) : null,
    cum === 'familie' ? card(h('p', { class: 'f-sub f-centru' }, `Întâi alergi tu, ${c.first_name}, apoi ${partener.nume}, pe același traseu. ${partener.nume} o să-ți vadă „umbra” alergând alături. La 🚩 răspunde fiecare la întrebarea lui. Câștigă timpul mai bun!`)) : null,
    cum === 'online' ? card(h('p', { class: 'f-sub f-centru' }, `${partener.first_name} primește invitația. După ce acceptă, numărăm 3, 2, 1 și porniți amândoi. Vă vedeți unul pe altul pe traseu!`)) : null,
    mesaj,
    ...niveluri.map((n) => card(h('div', { class: 'traseu-nivel' },
      h('div', { class: 'ic' }, n.icon),
      h('div', {}, h('h2', {}, `Traseul ${n.nume}`), h('div', { class: 'f-mic' }, cum === 'kooli' ? `cu ${NUME_KOOLI_TRASEU[n.id]} · ${n.puncte} 🚩` : `${n.puncte} puncte 🚩`)),
      n.blocat ? h('span', { class: 'f-pill' }, '⭐ Premium') : h('button', { class: 'btn-mare mic', onclick: (e) => porneste(n, e.currentTarget) }, cum === 'online' ? '📨 Invită' : '▶ Start')))),
  );
}

/** Configurația comună a unei ture pe traseul săptămânii (server: întrebări, timp, record). */
const cfgTraseu = (c, d, n, t, extra) => ({
  titlu: `${n.icon} Traseul ${n.nume}`,
  ramas: d.ramas,
  eu: d.eu,
  motor: { seed: t.seed, puncte: t.puncte, dificultate: t.dificultate },
  puncte: t.puncte,
  baza: `/copii/${c.id}/traseu/${t.tura}`,
  inapoiText: 'Înapoi',
  ...extra,
});

/** Cursa cu Kooli. */
async function traseuCuKooli(c, d, n) {
  const t = await api(`/copii/${c.id}/traseu/start`, { nivel: n.id });
  let kooliTimp = null;
  let euGata = false;
  const persK = Kooli.personajKooli(c);
  jocTraseu(c, cfgTraseu(c, d, n, t, {
    titlu: h('span', { class: 'f-cu-kooli' }, kooliMic(26), `Cursă cu Kooli · ${n.nume}`),
    inapoi: () => traseuDoiNivel(c, 'kooli', null, () => joacaKooliNivel(c)),
    dinNou: async () => () => traseuCuKooli(c, d, n),
    laJoc: (joc) => {
      joc.rival({ src: Kooli.pozaKooli(c), nume: 'Kooli' });
      joc.kooli({
        ...TRASEU_KOOLI[n.id],
        laPunct: (k) => !euGata && joc.mesaj(cuKooli(k === n.puncte ? 'Kooli e la ultima întrebare!' : `Kooli a ajuns la 🚩 ${k} și se gândește…`)),
        laCadere: () => !euGata && joc.mesaj(cuKooli('Oops! Kooli a căzut în lavă! 🔥')),
        laSosire: (tm) => {
          kooliTimp = tm;
          if (!euGata) joc.mesaj(cuKooli('Kooli a ajuns la 🏆! Hai, termină și tu!'));
        },
      });
    },
    dupaSosire: (r, iesi, joc) => {
      euGata = true;
      const eu = joc.timp;
      const castig = kooliTimp == null || eu < kooliTimp;
      try {
        if (castig) {
          const v = victoriiKooli(c);
          localStorage.setItem(`kooli-victorii-${c.id}`, JSON.stringify({ ...v, [`traseu-${n.id}`]: (v[`traseu-${n.id}`] || 0) + 1 }));
        }
      } catch {}
      if (castig) confettiSimplu();
      Kooli.spuneText(castig ? `Bravo, ${c.first_name}! Ai ajuns înaintea mea!` : `Am ajuns eu primul de data asta! Mai încercăm?`).catch?.(() => {});
      return h('div', { class: `f-cursa-rez ${castig ? 'castig' : ''}` },
        imgEmotie(persK, castig ? 'bravo' : 'fericit', 110),
        h('div', {}, h('b', {}, castig ? `🏆 Ai câștigat cursa, ${c.first_name}!` : h('span', { class: 'f-cu-kooli' }, kooliMic(), 'Kooli a ajuns primul!')),
          h('div', { class: 'f-mic' }, kooliTimp == null ? 'Kooli încă aleargă 🏃' : `Kooli a ajuns în ⏱️ ${timpScurt(kooliTimp)}`),
          castig ? null : h('div', { class: 'f-mic' }, 'Data viitoare îl prinzi! 💪')));
    },
  }));
}

/** 👪 Cursa cu familia: întâi copilul (tura lui, cu timpul oficial, pentru recordul lui), apoi partenerul. */
async function traseuFamilie(c, d, n, partener) {
  const t = await api(`/copii/${c.id}/traseu/start`, { nivel: n.id });
  const drum = [];
  jocTraseu(c, cfgTraseu(c, d, n, t, {
    titlu: `👪 ${c.first_name} aleargă · ${n.nume}`,
    inapoi: () => familieCeJucam(c, partener),
    dinNou: async () => () => traseuFamilie(c, d, n, partener),
    motor: { seed: t.seed, puncte: t.puncte, dificultate: t.dificultate, pasPozitie: 0.12, laPozitie: (p) => drum.length < 4000 && drum.push(p) },
    dupaSosire: (r, iesi) => {
      const timpCopil = r.timp_ms / 1000; // timpul oficial (cel care intră în recordul copilului)
      return h('div', { class: 'f-cursa-rez' },
        h('div', {}, h('b', {}, `Acum aleargă ${partener.nume}!`), h('div', { class: 'f-mic' }, `Timpul tău de bătut: ⏱️ ${timpScurt(timpCopil)}`)),
        h('button', { class: 'btn-mare', onclick: () => iesi(() => traseuPartener(c, d, n, t, partener, drum, timpCopil)) }, `▶ ${partener.nume} pornește`));
    },
  }));
}

/** Tura partenerului (mama, tata, fratele): întrebările vin de pe telefon, timpul nu intră în recordul copilului. */
async function traseuPartener(c, d, n, t, partener, drum, timpCopil) {
  const pentru = partener.copil || c;
  let rez;
  try {
    rez = await api(`/copii/${pentru.id}/joc-acasa?domeniu=${encodeURIComponent(domeniuAles[c.id] || 'auto')}&n=${t.puncte * 4}`);
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c);
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => familieCeJucam(c, partener) }, '← Înapoi'))));
  }
  const lista = rez.intrebari.slice();
  let k = 0;
  let iCopil = 0;
  let joc0 = null;
  const eu = partener.copil
    ? { gender: partener.copil.gender, level: partener.copil.level, tinuta: partener.copil.tinuta }
    : { emoji: partener.ic || '🙂' };
  jocTraseu(c, {
    titlu: `👪 ${partener.nume} aleargă · ${n.nume}`,
    ramas: d.ramas,
    eu,
    motor: {
      seed: t.seed, puncte: t.puncte, dificultate: t.dificultate, pasPozitie: 0.06,
      // umbra copilului: drumul lui, în același ritm
      laPozitie: (p) => {
        while (iCopil < drum.length - 1 && drum[iCopil + 1].t <= p.t) iCopil++;
        const x = drum[iCopil];
        if (x) joc0?.pozitieRival(x.x, x.y, x.z);
      },
    },
    puncte: t.puncte,
    inapoi: () => familieCeJucam(c, partener),
    intrebare: async () => {
      const q = lista[k++ % lista.length];
      return { ...q, choices: q.choices };
    },
    raspunde: async (q, i) => ({ corect: i === q.corect, corectIndex: q.corect }),
    laJoc: (joc) => {
      joc0 = joc;
      joc.rival({ svg: avatarSVG({ gender: d.eu.gender, level: d.eu.level, tinuta: d.eu.tinuta }), nume: c.first_name });
    },
    sosire: ({ panou, iesi, joc }) => {
      const el = joc.timp;
      const castigaCopil = timpCopil <= el;
      if (castigaCopil) confettiSimplu();
      panou.replaceChildren(h('div', { class: 'lume-mina' }, h('div', { class: 'f-intro' },
        h('div', { class: 'ic' }, castigaCopil ? '🏆' : '🎉'),
        h('h2', {}, castigaCopil ? `A câștigat ${c.first_name}!` : `A câștigat ${partener.nume}!`),
        h('div', { class: 'f-scor' }, h('span', {}, c.first_name, h('b', {}, timpScurt(timpCopil))), h('span', {}, '⏱️'), h('span', {}, partener.nume, h('b', {}, timpScurt(el)))),
        h('p', { class: 'f-sub' }, castigaCopil ? 'Bravo! Ce zici, mai faceți o cursă?' : 'Cere revanșa! 💪')),
        h('div', { class: 'f-rand-btn' },
          h('button', { class: 'btn-mare', onclick: () => iesi(() => traseuFamilie(c, d, n, partener).catch((e) => anunta(e.message))) }, '🔁 Revanșa!'),
          h('button', { class: 'f-btn alb', onclick: () => iesi(() => familieCeJucam(c, partener)) }, '👪 Alt joc'))));
    },
  });
}

/** 🌐 Invitația la cursă: traseul ales pleacă la prieten odată cu invitația. */
async function traseuOnlineInvita(c, d, n, prieten, revino = null) {
  const st = await api(`/copii/${c.id}/joc-online`, { spre: prieten.id, joc: 'traseu' });
  await api(`/copii/${c.id}/joc-online/${st.id}/ev`, { date: { tip: 'nivel', nivel: n.id } });
  st.revino = revino;
  traseuOnline(c, st, d);
}

/** 🌐 Cursa online (amândoi ajung aici: cel care invită și prietenul care acceptă). */
async function traseuOnline(c, st, d = null) {
  const cu = st.cu?.first_name || 'prietenul tău';
  const revino = st.revino || (() => comunitate(c, 'prieteni')); // E-06: înapoi de unde a venit
  let dupa = 0;
  let inchis = false;
  let nivelId = null;
  let elPregatit = false;
  let euPregatit = false;
  let elLook = null;
  let elSosire = null;
  let euSosire = null;
  let joc = null;
  let pornit = false;
  let cfg = null;
  const final = { arata: null };
  const pleaca = () => {
    if (inchis) return;
    inchis = true;
    api(`/copii/${c.id}/joc-online/${st.id}/iesire`, {}).catch(() => {});
  };
  const trimite = (date) => api(`/copii/${c.id}/joc-online/${st.id}/ev`, { date }).catch(() => {});
  const asteptare = h('p', { class: 'f-sub f-centru' }, st.stare === 'invitat' ? `Am trimis invitația. Îl așteptăm pe ${cu}…` : 'Pregătim traseul…');
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => (pleaca(), revino()) }, '←'), h('div', { class: 'nume' }, `🌐 Cursă cu ${cu}`, h('small', {}, 'Traseul cu obstacole, online'))),
    card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🏃'), asteptare,
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => (pleaca(), revino()) }, 'Renunț')))),
  );
  if (!d) {
    try {
      d = await api(`/copii/${c.id}/traseu`);
    } catch (e) {
      return asteptare.replaceWith(eroare(e.message));
    }
  }
  const pregatit = () => {
    if (!joc || euPregatit) return;
    euPregatit = true;
    trimite({ tip: 'eu', look: { gender: d.eu.gender, level: d.eu.level, tinuta: d.eu.tinuta } });
    trimite({ tip: 'pregatit' });
    numara();
  };
  const numara = async () => {
    if (!euPregatit || !elPregatit || pornit) return;
    pornit = true;
    const n = d.niveluri.find((x) => x.id === nivelId);
    for (const x of ['3', '2', '1']) {
      joc.mesaj(`${x}…`);
      await new Promise((r) => setTimeout(r, 900));
      if (inchis) return;
    }
    let t;
    try {
      t = await api(`/copii/${c.id}/traseu/start`, { nivel: n.id });
    } catch (e) {
      joc.mesaj(e.message);
      return;
    }
    cfg.baza = `/copii/${c.id}/traseu/${t.tura}`;
    joc.mesaj('Start! 🏃');
    joc.porneste();
  };
  const deschideScena = () => {
    const n = d.niveluri.find((x) => x.id === nivelId) || d.niveluri[0];
    nivelId = n.id;
    jocTraseu(c, cfg = {
      titlu: `🌐 Cursă cu ${cu} · ${n.nume}`,
      ramas: d.ramas,
      eu: d.eu,
      motor: {
        seed: n.seed, puncte: n.puncte, dificultate: n.dificultate, asteapta: true, pasPozitie: 0.3,
        laPozitie: (p) => !inchis && trimite({ tip: 'p', ...p }),
      },
      puncte: n.puncte,
      baza: null,
      inapoi: () => (pleaca(), revino()),
      inapoiText: st.revino ? '← Înapoi' : '👫 Prietenii',
      dinNou: async () => () => (pleaca(), duelAlege(c, st.cu, { n: 5 }, 'joc')),
      laJoc: (j) => {
        joc = j;
        j.rival({ emoji: '🏃', nume: cu });
        if (elLook) reface();
        j.mesaj(`Așteptăm să fie gata și ${cu}…`);
        pregatit();
      },
      dupaSosire: (r, iesi, j) => {
        euSosire = j.timp;
        trimite({ tip: 'sosire', timp: euSosire });
        const loc = h('div', { class: 'f-cursa-rez' });
        final.arata = () => {
          const castig = elSosire == null || euSosire <= elSosire;
          if (castig) confettiSimplu();
          loc.className = `f-cursa-rez ${castig ? 'castig' : ''}`;
          loc.replaceChildren(h('div', {}, h('b', {}, castig ? `🏆 Ai câștigat cursa cu ${cu}!` : `🏁 ${cu} a ajuns primul!`),
            h('div', { class: 'f-mic' }, elSosire == null ? (inchis ? `${cu} a ieșit din cursă` : `${cu} încă aleargă 🏃`) : `${cu} a ajuns în ⏱️ ${timpScurt(elSosire)}`)));
          if (castig || elSosire != null) api(`/copii/${c.id}/joc-online/${st.id}/rezultat`, { castigator: castig ? st.eu : st.eu === 'left' ? 'right' : 'left', scor: {} }).catch(() => {});
        };
        final.arata();
        return loc;
      },
    });
  };
  const reface = () => {
    // avatarul adevărat al prietenului, când îl aflăm
    if (!joc?.rv || !elLook) return;
    joc.scene.remove(joc.rv.g);
    const tinta = joc.rv.tinta.clone();
    joc.rival({ svg: avatarSVG(elLook), nume: cu });
    joc.rv.tinta.copy(tinta);
    joc.rv.g.position.copy(tinta);
  };
  // evenimentele de la celălalt telefon (cerere „lungă”, ca la jocurile clasei)
  while (!inchis) {
    let r;
    try {
      r = await api(`/copii/${c.id}/joc-online/${st.id}/ev?dupa=${dupa}`);
    } catch {
      await new Promise((x) => setTimeout(x, 2000));
      continue;
    }
    for (const e of r.ev) {
      dupa = e.n;
      if (e.cine === st.eu) {
        if (e.date?.tip === 'nivel') nivelId = e.date.nivel;
        continue;
      }
      const x = e.date || {};
      if (x.tip === 'nivel') nivelId = x.nivel;
      else if (x.tip === 'eu') (elLook = x.look), reface();
      else if (x.tip === 'pregatit') (elPregatit = true), numara();
      else if (x.tip === 'p') joc?.pozitieRival(x.x, x.y, x.z);
      else if (x.tip === 'sosire') {
        elSosire = x.timp;
        if (euSosire == null) joc?.mesaj(`🏁 ${cu} a ajuns la 🏆! Hai, termină și tu!`);
        else final.arata?.();
      }
    }
    const s = r.stare.stare;
    if (s === 'refuzat' || s === 'expirat' || s === 'anulat') {
      inchis = true;
      asteptare.textContent = s === 'refuzat' ? `${cu} nu poate acum. Încearcă mai târziu! 🙂` : 'Invitația a expirat.';
      break;
    }
    if (s === 'abandonat') {
      inchis = true;
      if (joc && euSosire == null) joc.mesaj(`${cu} a ieșit din cursă. Termină traseul! 💪`);
      else final.arata?.();
      break;
    }
    if (s === 'joc' && !joc && nivelId) deschideScena();
  }
}

// =================================================================== Mina în doi: săpăm împreună până la comoară
// Un singur tunel, comun: fiecare răspuns bun (al oricăruia) sapă un cub. La capăt e comoara 💎.
// Răspunsurile copilului merg la Mina lui (cuburile intră pe insulă, ca de obicei); ale celuilalt doar sapă tunelul.
// Cu Kooli: pe rând; când Kooli greșește, copilul îl poate ajuta. 👪 Cu familia: pe rând, pe același telefon.
// 🌐 Online: fiecare răspunde pe telefonul lui, deodată; tunelul crește cu răspunsurile amândurora.
const MINA_DOI = { kooli: 8, familie: 8, online: 10 };
const somn = (ms) => new Promise((r) => setTimeout(r, ms));
const STRATURI = ['🟫', '🟫', '🪨', '🟫', '🪨', '🪨', '🟫', '🪨', '🪨', '🪨'];

function tunelMina(n, adanc, fete) {
  return h('div', { class: 'f-tunel' }, Array.from({ length: n + 1 }, (_, i) => {
    const comoara = i === n;
    const sapat = i < adanc;
    const aici = i === Math.min(adanc, n);
    return h('div', { class: `f-tunel-cub ${sapat ? 'sapat' : ''} ${comoara ? 'comoara' : ''} ${aici ? 'aici' : ''}` },
      comoara ? (adanc >= n ? '💎' : '🧰') : sapat ? '' : STRATURI[i % STRATURI.length],
      aici && !comoara ? h('div', { class: 'f-tunel-mineri' }, fete) : null);
  }));
}

/** O întrebare în panoul Minei; laRaspuns(k) întoarce { corect, corectIndex }. */
function intrebareMina(c, q, zona, laRaspuns) {
  return new Promise((gata) => {
    const variante = q.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      let r;
      try {
        r = await laRaspuns(k);
      } catch (e) {
        zona.append(eroare(e.message));
        return gata(null);
      }
      variante[r.corectIndex]?.classList.add('bine');
      if (!r.corect) variante[k].classList.add('rau');
      window.Joc?.sunet?.[r.corect ? 'ok' : 'gresit']?.();
      setTimeout(() => gata(r), r.corect ? 900 : 1700);
    } }, t));
    zona.replaceChildren(h('div', { class: 'lume-mina' },
      h('div', { class: 'lume-mina-sus' }, h('b', {}, '⛏️ Întrebarea'), h('span', { class: 'f-dreapta' }, kooliCiteste(c, q, () => zona.firstChild))),
      etichetaLectie(q),
      q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null,
      h('h2', { class: 'f-intrebare' }, q.prompt),
      butonSunet(q),
      h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante)));
  });
}

/** Întrebările pentru Kooli sau pentru partener (din aplicație, verificate pe telefon). */
async function intrebariLocale(c, pentru, n) {
  return api(`/copii/${pentru.id}/joc-acasa?domeniu=${encodeURIComponent(domeniuAles[c.id] || 'auto')}&n=${n}`);
}

/** Comoara: ecranul de la capătul tunelului. */
function comoaraMinei(c, { cu, adus, eu, el, reia, inapoi, kooliPers }) {
  confettiSimplu();
  const cuburi = adus.reduce((s, x) => s + x.n, 0);
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: inapoi }, '←'), h('div', { class: 'nume' }, '⛏️ Mina împreună', h('small', {}, `Tu și ${cu}`))),
    card(h('div', { class: 'f-intro' },
      kooliPers ? imgEmotie(kooliPers, 'bravo', 120) : h('div', { class: 'ic' }, '💎'),
      h('h1', {}, 'Ați ajuns la comoară!'),
      h('p', { class: 'f-sub' }, `Ați săpat împreună tot tunelul. Bravo amândurora! 🤝`),
      h('div', { class: 'f-scor' }, h('span', {}, 'Tu', h('b', {}, `⛏️ ${eu}`)), h('span', {}, 'cuburi săpate'), h('span', {}, cu, h('b', {}, `⛏️ ${el}`))),
      cuburi ? h('div', { class: 'f-recompensa' }, h('span', {}, `🧱 +${cuburi} cuburi pentru insula ta`), ...adus.filter((x) => x.id === 15 || x.id === 16).map((x) => h('span', {}, x.id === 15 ? '🥇 Aur!' : '💎 Diamant!'))) : null),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: reia }, '⛏️ Încă un tunel'), h('button', { class: 'f-btn alb', onclick: inapoi }, 'Înapoi'))),
  );
  if (kooliPers) Kooli.spuneText(`Am ajuns la comoară, ${c.first_name}! Ce echipă suntem!`).catch?.(() => {});
}

/** Kooli / 👪 Mina pe rând (cu Kooli sau cu cineva din familie, pe același telefon). */
async function minaPeRand(c, cum, cine) {
  const kooli = cum === 'kooli';
  const niv = kooli ? cine : null;
  const partener = kooli ? null : cine;
  const inapoi = kooli ? () => joacaKooliNivel(c) : () => familieCeJucam(c, partener);
  const reia = () => minaPeRand(c, cum, cine);
  const cu = kooli ? 'Kooli' : partener.nume;
  const N = MINA_DOI[cum];
  const persK = Kooli.personajKooli(c);
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă mina… ⛏️')));
  let lista;
  let ramas = null;
  try {
    const rez = await intrebariLocale(c, partener?.copil || c, N);
    lista = rez.intrebari;
    ramas = rez.ramas;
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c);
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi }, '← Înapoi'))));
  }
  const ceas = cronometruJoc(c, ramas, () => gataPeAzi(c));
  let adanc = 0;
  let randul = 0; // 0 = copilul, 1 = celălalt
  let k = 0;
  const sapat = [0, 0];
  const adus = [];
  const faraEl = kooli ? h('img', { class: 'f-tunel-kooli', src: Kooli.pozaKooli(c), alt: 'Kooli' }) : partener.copil ? avatar(partener.copil, 34) : h('span', { class: 'f-tunel-fata' }, partener.ic || '🙂');
  const fete = () => [avatar(c, 34), faraEl.cloneNode(true)];
  const tunel = h('div', {});
  const cap = h('div', { class: 'f-mina-cap' });
  const zona = h('div', {});
  const iesi = () => (ceas.opreste(), Kooli.cititor.opreste(), inapoi());
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: iesi }, '←'), h('div', { class: 'nume' }, `⛏️ Mina cu ${cu}`, h('small', {}, `Săpați împreună până la comoară: ${N} cuburi`)), h('div', { class: 'dreapta' }, ceas.pill)),
    card(tunel, cap),
    card(zona),
  );
  const deseneaza = () => tunel.replaceChildren(tunelMina(N, adanc, fete()));
  const spune = (text, stare) => cap.replaceChildren(...(kooli && stare ? [imgEmotie(persK, stare, 64)] : []), h('span', {}, text));
  const sapa = (cine) => {
    adanc++;
    sapat[cine]++;
    deseneaza();
  };
  deseneaza();
  while (adanc < N) {
    if (!zona.isConnected) return;
    if (randul === 0) {
      spune(`E rândul tău, ${c.first_name}! Răspunde bine și sapi un cub. ⛏️`);
      let q;
      try {
        q = await api(`/copii/${c.id}/lume/intrebare`);
      } catch (e) {
        return zona.replaceChildren(eroare(e.message));
      }
      if (q.gata) {
        ceas.opreste();
        return zona.replaceChildren(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⛏️'), h('h2', {}, 'Mina s-a închis pe azi'), h('p', { class: 'f-sub' }, `Ai dat azi toate răspunsurile bune de la Mină (${q.mina.azi} din ${q.mina.max}). Revino mâine și săpați din nou împreună!`), h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: inapoi }, 'Înapoi'))));
      }
      const r = await intrebareMina(c, q, zona, (ales) => api(`/copii/${c.id}/lume/raspuns`, { ales }));
      if (!r || !zona.isConnected) return;
      if (r.corect) {
        sapa(0);
        if (r.primit) adus.push(r.primit);
        spune(r.primit ? `Ai săpat! +${r.primit.n} ${r.primit.nume} pentru insula ta 🧱` : 'Ai săpat un cub! ⛏️', 'fericit');
      } else spune(kooli ? 'Nu-i nimic! Întrebarea revine mai târziu. Acum e rândul meu!' : 'Nu-i nimic, întrebarea revine mai târziu! 💪', kooli ? 'curios' : null);
      await somn(1300);
    } else {
      const q = lista[k++ % lista.length];
      if (!kooli) {
        spune(`E rândul lui ${partener.nume}! Dă-i telefonul. 📱`);
        const r = await intrebareMina(c, q, zona, async (ales) => ({ corect: ales === q.corect, corectIndex: q.corect }));
        if (!r || !zona.isConnected) return;
        if (r.corect) sapa(1);
        spune(r.corect ? `${partener.nume} a săpat un cub! ⛏️` : `${partener.nume} a greșit de data asta. 🙂`);
        await somn(1300);
      } else {
        // Kooli se gândește, apoi răspunde; dacă greșește, copilul îl poate ajuta
        spune('Acum e rândul meu… mă gândesc! 🤔', 'ganditor');
        zona.replaceChildren(h('div', { class: 'lume-mina' }, h('div', { class: 'lume-mina-sus' }, h('b', { class: 'f-cu-kooli' }, kooliMic(), 'Întrebarea lui Kooli')),
          q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt),
          h('div', { class: 'f-variante' }, q.choices.map((t) => h('button', { class: 'f-varianta', disabled: true }, t)))));
        await somn(2200 + Math.random() * 1600);
        if (!zona.isConnected) return;
        const stie = Math.random() < niv.corect;
        const alege = stie ? q.corect : [...q.choices.keys()].filter((x) => x !== q.corect)[Math.floor(Math.random() * (q.choices.length - 1))];
        const butoane = [...zona.querySelectorAll('.f-varianta')];
        butoane[alege].classList.add('kooli-ales');
        if (stie) {
          butoane[alege].classList.add('bine');
          sapa(1);
          spune(`Eu zic: ${q.choices[alege]}! Am săpat un cub! ⛏️`, 'fericit');
          await somn(1600);
        } else {
          butoane[alege].classList.add('rau');
          spune(`Eu zic: ${q.choices[alege]}… Hopa, am greșit! Mă ajuți? 🙈`, 'trist');
          // ajutorul: copilul alege răspunsul bun dintre celelalte
          const ajutat = await new Promise((gata) => {
            butoane.forEach((b, i) => {
              if (i === alege) return;
              b.disabled = false;
              b.onclick = () => {
                butoane.forEach((x) => (x.disabled = true));
                b.classList.add(i === q.corect ? 'bine' : 'rau');
                butoane[q.corect].classList.add('bine');
                gata(i === q.corect);
              };
            });
            zona.firstChild.append(h('p', { class: 'f-din-lectie' }, '🤝 Ajută-l pe Kooli: care e răspunsul bun?'));
          });
          if (!zona.isConnected) return;
          if (ajutat) {
            sapa(0);
            window.Joc?.sunet?.ok?.();
            spune(`Mulțumesc, ${c.first_name}! Împreună am săpat un cub! 🤝`, 'bravo');
          } else spune('Nici așa n-a fost. Uite răspunsul bun! Data viitoare o știm amândoi. 💪', 'curios');
          await somn(1800);
        }
      }
    }
    randul = 1 - randul;
  }
  ceas.opreste();
  comoaraMinei(c, { cu, adus, eu: sapat[0], el: sapat[1], reia, inapoi, kooliPers: kooli ? persK : null });
}

/** 🌐 Invitația la Mina online. */
async function minaOnlineInvita(c, prieten, revino = null) {
  const st = await api(`/copii/${c.id}/joc-online`, { spre: prieten.id, joc: 'mina' });
  st.revino = revino;
  minaOnline(c, st);
}

/** 🌐 Mina online: fiecare răspunde pe telefonul lui; tunelul crește cu răspunsurile amândurora. */
async function minaOnline(c, st) {
  const cu = st.cu?.first_name || 'prietenul tău';
  const revino = st.revino || (() => comunitate(c, 'prieteni')); // E-06: înapoi de unde a venit
  const N = MINA_DOI.online;
  let dupa = 0;
  let inchis = false;
  let adanc = 0;
  const sapat = [0, 0];
  const adus = [];
  let pornit = false;
  let gata = false;
  const pleaca = () => {
    if (inchis) return;
    inchis = true;
    api(`/copii/${c.id}/joc-online/${st.id}/iesire`, {}).catch(() => {});
  };
  const inapoi = () => (pleaca(), revino());
  const trimite = (date) => api(`/copii/${c.id}/joc-online/${st.id}/ev`, { date }).catch(() => {});
  const tunel = h('div', {});
  const cap = h('div', { class: 'f-mina-cap' }, h('span', {}, st.stare === 'invitat' ? `Am trimis invitația. Îl așteptăm pe ${cu}…` : 'Intrăm în mină…'));
  const zona = h('div', {});
  const elFata = h('span', { class: 'f-tunel-fata' }, '🙂');
  if (st.cu) elFata.replaceChildren(avatar(st.cu, 34));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: inapoi }, '←'), h('div', { class: 'nume' }, `⛏️ Mina cu ${cu}`, h('small', {}, `Online: săpați împreună ${N} cuburi`))),
    card(tunel, cap),
    card(zona),
  );
  const deseneaza = () => tunel.replaceChildren(tunelMina(N, adanc, [avatar(c, 34), elFata.cloneNode(true)]));
  const spune = (t) => cap.replaceChildren(h('span', {}, t));
  deseneaza();
  const termina = () => {
    if (gata) return;
    gata = true;
    pleaca();
    comoaraMinei(c, { cu, adus, eu: sapat[0], el: sapat[1], reia: () => duelAlege(c, st.cu, { n: 5 }, 'joc'), inapoi: revino });
  };
  const sapa = (cine) => {
    adanc++;
    sapat[cine]++;
    deseneaza();
    if (adanc >= N) setTimeout(termina, 900);
  };
  // copilul: o întrebare după alta, cât timp tunelul nu e gata
  const joaca = async () => {
    spune(`Răspundeți amândoi deodată: fiecare răspuns bun sapă un cub! ⛏️`);
    while (!gata && !inchis && zona.isConnected) {
      let q;
      try {
        q = await api(`/copii/${c.id}/lume/intrebare`);
      } catch (e) {
        zona.replaceChildren(eroare(e.message));
        return;
      }
      if (q.gata) {
        zona.replaceChildren(h('p', { class: 'f-sub f-centru' }, `Mina ta s-a închis pe azi (${q.mina.azi} din ${q.mina.max} răspunsuri bune). Îl poți încuraja pe ${cu} să termine tunelul! 💪`));
        return;
      }
      if (gata) return;
      const r = await intrebareMina(c, q, zona, (ales) => api(`/copii/${c.id}/lume/raspuns`, { ales }));
      if (!r || gata) return;
      if (r.corect) {
        if (r.primit) adus.push(r.primit);
        trimite({ tip: 'sap' });
        sapa(0);
        spune(r.primit ? `Ai săpat! +${r.primit.n} ${r.primit.nume} 🧱` : 'Ai săpat un cub! ⛏️');
      }
    }
  };
  while (!inchis && !gata) {
    let r;
    try {
      r = await api(`/copii/${c.id}/joc-online/${st.id}/ev?dupa=${dupa}`);
    } catch {
      await somn(2000);
      continue;
    }
    for (const e of r.ev) {
      dupa = e.n;
      if (e.cine === st.eu || gata) continue;
      if (e.date?.tip === 'sap') {
        sapa(1);
        spune(`${cu} a săpat un cub! ⛏️`);
      }
    }
    const s = r.stare.stare;
    if (s === 'refuzat' || s === 'expirat' || s === 'anulat') {
      inchis = true;
      spune(s === 'refuzat' ? `${cu} nu poate acum. Încearcă mai târziu! 🙂` : 'Invitația a expirat.');
      break;
    }
    if (s === 'abandonat' && !gata) {
      inchis = true;
      spune(`${cu} a ieșit din mină.`);
      zona.replaceChildren(h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: revino }, st.revino ? '← Înapoi' : '👫 Prietenii')));
      break;
    }
    if (s === 'joc' && !pornit) {
      pornit = true;
      joaca();
    }
  }
}

/** Jocul pe un traseu 3D (al săptămânii sau construit de un copil): întrebări la 🚩, sosire, recordul și prietenii care l-au terminat. */
async function jocTraseu(c, cfg) {
  let M;
  try {
    M = await import('./traseu.js');
  } catch (e) {
    return pagina(card(eroare('Nu am putut încărca jocul. Verifică internetul.')));
  }
  document.querySelector('.lume-ecran')?.remove();
  const scena = h('div', { class: 'lume-scena' });
  const strat = h('div', { class: 'lume-strat' });
  let joc = null;
  const iesi = (unde) => {
    ceas.opreste();
    joc?.distruge();
    ecran.remove();
    document.body.classList.remove('lume-deschisa');
    unde();
  };
  const ceas = cronometruJoc(c, cfg.ramas, () => iesi(() => gataPeAzi(c)));
  const ecran = h('div', { class: 'lume-ecran traseu' },
    h('div', { class: 'lume-sus' }, h('button', { class: 'lume-btn', onclick: () => iesi(cfg.inapoi) }, '←'), h('div', { class: 'lume-titlu' }, cfg.titlu), h('div', { class: 'lume-dreapta' }, ceas.pill)),
    scena, strat);
  document.body.append(ecran);
  document.body.classList.add('lume-deschisa');

  const intreaba = (k, final) => new Promise((gata) => {
    strat.classList.add('deschis');
    const panou = h('div', { class: 'lume-panou' });
    strat.replaceChildren(panou);
    async function una(greseli) {
      panou.replaceChildren(h('p', { class: 'f-centru' }, '…'));
      let q;
      try {
        q = cfg.intrebare ? await cfg.intrebare() : await api(`${cfg.baza}/intrebare`);
      } catch (e) {
        return panou.replaceChildren(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => una(greseli) }, 'Încearcă din nou')));
      }
      const variante = q.choices.map((txt, i) => h('button', { class: 'f-varianta', onclick: async () => {
        variante.forEach((b) => (b.disabled = true));
        let r;
        try {
          r = cfg.raspunde ? await cfg.raspunde(q, i) : await api(`${cfg.baza}/raspuns`, { ales: i });
        } catch (e) {
          return panou.firstChild.append(eroare(e.message));
        }
        variante[r.corectIndex].classList.add('bine');
        window.Joc?.sunet?.[r.corect ? 'ok' : 'gresit']?.();
        if (!r.corect) {
          variante[i].classList.add('rau');
          panou.firstChild.append(h('div', { class: 'lume-rezultat rau' }, h('b', {}, 'Nu e corect. Încă o întrebare și treci! 💪'), h('button', { class: 'btn-mare', onclick: () => una(greseli + 1) }, 'Următoarea')));
          return;
        }
        const cuburi = comoaraMica(r.comoara);
        if (cuburi) panou.firstChild.append(cuburi);
        setTimeout(() => {
          strat.classList.remove('deschis');
          strat.replaceChildren();
          gata();
          if (final) sosire();
        }, cuburi ? 1400 : 700);
      } }, txt));
      panou.replaceChildren(h('div', { class: 'lume-mina' },
        h('div', { class: 'lume-mina-sus' }, h('b', {}, final ? '🏆 Ultima întrebare!' : `🚩 Punctul ${k} din ${joc?.o.puncte ?? cfg.puncte}`), h('span', { class: 'f-dreapta' }, greseli ? h('span', { class: 'f-pill' }, `încercarea ${greseli + 1}`) : null, kooliCiteste(c, q, () => panou.firstChild))),
        etichetaLectie(q),
        q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null,
        h('h2', { class: 'f-intrebare' }, q.prompt),
        butonSunet(q),
        h('div', { class: 'f-variante' }, variante)));
    }
    una(0);
  });

  async function sosire() {
    strat.classList.add('deschis');
    const panou = h('div', { class: 'lume-panou' }, h('p', { class: 'f-centru' }, '🏁 …'));
    strat.replaceChildren(panou);
    if (cfg.sosire) return cfg.sosire({ panou, iesi, joc });
    let r;
    try {
      r = await api(`${cfg.baza}/gata`, {});
    } catch (e) {
      return panou.replaceChildren(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => iesi(cfg.inapoi) }, cfg.inapoiText || 'Înapoi')));
    }
    const dinNou = h('button', { class: 'btn-mare', onclick: async () => {
      dinNou.disabled = true;
      try {
        const urm = await cfg.dinNou();
        iesi(urm);
      } catch (e) {
        dinNou.disabled = false;
        panou.firstChild.append(eroare(e.message));
      }
    } }, '🔁 Încă o dată');
    panou.replaceChildren(h('div', { class: 'lume-mina' }, h('div', { class: 'f-intro' },
      h('div', { class: 'ic' }, r.record_nou ? '🏆' : '🏁'),
      h('h2', {}, r.record_nou ? 'Record nou!' : 'Ai terminat traseul!'),
      h('div', { class: 'traseu-timp' }, `⏱️ ${timpText(r.timp_ms)}`),
      h('p', { class: 'f-sub' }, r.record_nou ? `${cfg.recordText || 'Cel mai bun timp al tău pe traseul ăsta!'} 🎉` : `Recordul tău: ${timpText(r.record)}`),
      r.bani ? h('div', { class: 'f-recompensa' }, h('span', {}, `💰 +${r.bani} bănuți`)) : null),
      ...(cfg.dupaSosire ? [cfg.dupaSosire(r, iesi, joc)] : []),
      (r.prieteni_gata || []).length ? prieteniGata(r.prieteni_gata, '👋 L-au terminat și') : null,
      h('div', { class: 'f-rand-btn' }, dinNou, h('button', { class: 'f-btn alb', onclick: () => iesi(cfg.inapoi) }, cfg.inapoiText || 'Înapoi'))));
  }

  joc = new M.Traseu(scena, {
    ...cfg.motor,
    avatarSVG: cfg.eu.emoji ? null : avatarSVG({ gender: cfg.eu.gender, level: cfg.eu.level, tinuta: cfg.eu.tinuta }),
    emoji: cfg.eu.emoji,
    animal: cfg.eu.animal,
    laPunct: (k, final) => intreaba(k, final),
  });
  cfg.laJoc?.(joc, { iesi, strat });
  introJoc('traseu', ecran);
}

// =================================================================== „Traseul meu”: traseele construite de copii
const pieseMici = (piese, d) => h('div', { class: 'tm-mic' }, '🏁', piese.map((p) => d.piese.find((x) => x.id === p)?.icon || '▫️'), '🏆');
const steluteMedie = (st) => (st.voturi ? `${'⭐'.repeat(Math.round(st.medie))} ${String(st.medie).replace('.', ',')} (${st.voturi})` : 'fără steluțe încă');
async function traseeMeleEcran(c, tab = 'mele') {
  if (jlPoarta(c, 'traseu-meu')) return;
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/trasee-mele`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Acasă'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const mesaj = h('div', {});
  const joaca = async (tr, b) => {
    if (b) b.disabled = true;
    try {
      traseuMeuJoc(c, d, tr, await api(`/copii/${c.id}/trasee-mele/${tr.id}/start`, {}));
    } catch (e) {
      if (b) b.disabled = false;
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  const publica = async (tr, da) => {
    try {
      await api(`/copii/${c.id}/trasee-mele/${tr.id}/publica`, { publicat: da });
      traseeMeleEcran(c, 'mele');
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  const stare = (tr) => (tr.publicat ? h('span', { class: 'f-pill tm-publicat' }, '📢 Publicat pentru prieteni') : tr.verificat ? h('span', { class: 'f-pill tm-gata' }, '✅ Se poate trece – publică-l!') : h('span', { class: 'f-pill' }, '🛠️ Ciornă – termină-l o dată'));
  const cardMeu = (tr) => card(
    h('div', { class: 'tm-cap' }, h('h2', {}, tr.nume), stare(tr)),
    pieseMici(tr.piese, d),
    h('p', { class: 'f-mic' }, `${tr.piese.length} piese · 🚩 ${tr.puncte - 1} steaguri · ${tr.record != null ? `recordul tău: ⏱️ ${timpText(tr.record)}` : 'încă nu l-ai terminat'}${tr.publicat ? ` · 👫 ${tr.jucatori === 1 ? 'un prieten l-a terminat' : `${tr.jucatori} prieteni l-au terminat`} · ${steluteMedie(tr.stele)}` : ''}`),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare mic', onclick: (e) => joaca(tr, e.currentTarget) }, '▶ Joacă'),
      h('button', { class: 'f-btn', onclick: () => editorTraseu(c, d, tr) }, '✏️ Schimbă'),
      tr.verificat && !tr.publicat ? h('button', { class: 'f-btn', onclick: () => publica(tr, true) }, '📢 Publică') : null,
      tr.publicat ? h('button', { class: 'f-btn alb', onclick: () => publica(tr, false) }, '🙈 Ascunde') : null));
  const cardPrieten = (tr) => card(
    h('div', { class: 'tm-cap' }, avatar(tr.autor, 40), h('div', {}, h('h2', {}, tr.nume), h('div', { class: 'f-mic' }, `de ${tr.autor.first_name} · ${steluteMedie(tr.stele)}`))),
    pieseMici(tr.piese, d),
    h('p', { class: 'f-mic' }, `${tr.piese.length} piese · 🚩 ${tr.puncte - 1} steaguri · ${tr.record != null ? `recordul tău: ⏱️ ${timpText(tr.record)}` : `prima sosire: 💰 +${d.bani.prima_sosire} bănuți`}`),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare mic', onclick: (e) => joaca(tr, e.currentTarget) }, tr.record != null ? '🔁 Joacă din nou' : '▶ Joacă')));
  const taburi = h('div', { class: 'f-tab' },
    h('button', { class: tab === 'mele' ? 'ales' : '', onclick: () => traseeMeleEcran(c, 'mele') }, `🛠️ Traseele mele (${d.mele.length})`),
    h('button', { class: tab === 'prieteni' ? 'ales' : '', onclick: () => traseeMeleEcran(c, 'prieteni') }, `👫 De la prieteni (${d.prieteni.length})`));
  const continut = tab === 'mele'
    ? [
      card(h('p', { class: 'f-sub f-centru' }, 'Construiește-ți traseul cu obstacole din piese! Termină-l o dată, ca să arăți că se poate trece, apoi publică-l: prietenii îl joacă, iar tu primești 💰 bănuți când îl termină.'),
        h('div', { class: 'f-rand-btn' }, d.mele.length < d.limite.trasee ? h('button', { class: 'btn-mare', onclick: () => editorTraseu(c, d, null) }, '➕ Traseu nou') : h('p', { class: 'f-mic' }, `Ai ${d.limite.trasee} trasee, cât se poate. Șterge unul ca să faci altul.`))),
      ...d.mele.map(cardMeu),
    ]
    : d.prieteni.length
      ? d.prieteni.map(cardPrieten)
      : [card(h('p', { class: 'f-sub f-centru' }, 'Prietenii tăi n-au publicat încă niciun traseu. Fă tu unul și provoacă-i! 💪'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => comunitate(c, 'prieteni') }, '👫 Prietenii mei')))];
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => inapoiSau(c) }, '←'), h('div', { class: 'nume' }, '🛠️ Traseul meu', h('small', {}, 'Construiește și provoacă-ți prietenii')), h('div', { class: 'dreapta' }, mic(c, 40))),
    taburi, mesaj, ...continut,
  );
  introJoc('traseu-meu');
}

/** Editorul: copilul pune piese pe drum (de la 🏁 la 🏆), le mută sau le scoate, apoi îl încearcă. */
function editorTraseu(c, d, tr) {
  let piese = tr ? [...tr.piese] : ['salt', 'sus', 'salt', 'punct', 'salt'];
  let a = tr ? tr.nume_a : Math.floor(Math.random() * d.nume.a.length);
  let b = tr ? tr.nume_b : Math.floor(Math.random() * d.nume.b.length);
  let ales = piese.length - 1;
  let modificat = !tr;
  const mesaj = h('div', {});
  const drum = h('div', { class: 'tm-drum' });
  const actiuni = h('div', { class: 'tm-actiuni' });
  const contor = h('div', { class: 'f-mic f-centru' });
  const piesa = (id) => d.piese.find((x) => x.id === id);
  const steaguri = () => piese.filter((x) => x === 'punct').length;
  const deseneaza = () => {
    drum.replaceChildren(
      h('div', { class: 'tm-piesa fixa' }, h('span', { class: 'ic' }, '🏁'), h('small', {}, 'Start')),
      ...piese.map((id, i) => h('button', { class: `tm-piesa ${i === ales ? 'aleasa' : ''} ${id}`, onclick: () => ((ales = i === ales ? -1 : i), deseneaza()) }, h('b', { class: 'nr' }, i + 1), h('span', { class: 'ic' }, piesa(id).icon), h('small', {}, piesa(id).nume))),
      h('div', { class: 'tm-piesa fixa' }, h('span', { class: 'ic' }, '🏆'), h('small', {}, 'Sosire')));
    actiuni.replaceChildren(...(ales >= 0 && piese[ales]
      ? [
        h('span', { class: 'f-mic' }, `Piesa ${ales + 1}: ${piesa(piese[ales]).nume}`),
        h('button', { class: 'f-btn alb', disabled: ales === 0, onclick: () => ([piese[ales - 1], piese[ales]] = [piese[ales], piese[ales - 1]], ales--, (modificat = true), deseneaza()) }, '◀ Mută'),
        h('button', { class: 'f-btn alb', disabled: ales === piese.length - 1, onclick: () => ([piese[ales + 1], piese[ales]] = [piese[ales], piese[ales + 1]], ales++, (modificat = true), deseneaza()) }, 'Mută ▶'),
        h('button', { class: 'f-btn rosu', onclick: () => (piese.splice(ales, 1), (ales = Math.min(ales, piese.length - 1)), (modificat = true), deseneaza()) }, '✖ Scoate'),
      ]
      : [h('span', { class: 'f-mic' }, 'Atinge o piesă de pe drum ca s-o muți sau s-o scoți. Piesele noi se pun după cea aleasă.')]));
    contor.textContent = `${piese.length} din ${d.limite.piese_max} piese · 🚩 ${steaguri()} din ${d.limite.steaguri_max} steaguri`;
    setTimeout(() => drum.querySelector('.aleasa')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }), 30);
  };
  const adauga = (id) => {
    mesaj.replaceChildren();
    if (piese.length >= d.limite.piese_max) return mesaj.replaceChildren(eroare(`Un traseu are cel mult ${d.limite.piese_max} de piese.`));
    if (id === 'punct' && steaguri() >= d.limite.steaguri_max) return mesaj.replaceChildren(eroare(`Cel mult ${d.limite.steaguri_max} steaguri 🚩.`));
    const unde = ales >= 0 ? ales + 1 : piese.length;
    piese.splice(unde, 0, id);
    ales = unde;
    modificat = true;
    deseneaza();
    Kooli.spuneText?.(piesa(id).nume).catch?.(() => {});
  };
  const alegere = (lista, val, laSchimb) => h('select', { class: 'tm-nume', onchange: (e) => ((modificat = true), laSchimb(Number(e.target.value))) }, lista.map((t, i) => h('option', { value: i, selected: i === val }, t)));
  const salveaza = async () => {
    const corp = { piese, nume_a: a, nume_b: b };
    const r = tr ? await api(`/copii/${c.id}/trasee-mele/${tr.id}`, corp, 'PUT') : await api(`/copii/${c.id}/trasee-mele`, corp);
    tr = r;
    modificat = false;
    return r;
  };
  const cuSalvare = (f) => async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      await f(await salveaza());
    } catch (er) {
      mesaj.replaceChildren(eroare(er.message));
    } finally {
      btn.disabled = false;
    }
  };
  const inapoi = async () => (!modificat || (await intreaba('Ieși fără să salvezi traseul?', { da: 'Da, ies', nu: 'Rămân' }))) && traseeMeleEcran(c, 'mele');
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'), h('div', { class: 'nume' }, tr ? '✏️ Schimbă traseul' : '➕ Traseu nou', h('small', {}, 'De la 🏁 la 🏆, prin piesele tale'))),
    card(h('p', { class: 'f-mic' }, 'Numele traseului'), h('div', { class: 'tm-nume-rand' }, alegere(d.nume.a, a, (v) => (a = v)), alegere(d.nume.b, b, (v) => (b = v)))),
    card(h('p', { class: 'f-mic' }, 'Drumul tău'), drum, actiuni, contor),
    mesaj,
    card(h('p', { class: 'f-mic' }, 'Piesele: atinge una ca s-o pui pe drum'), h('div', { class: 'tm-paleta' }, d.piese.map((p) => h('button', { class: `tm-piesa ${p.id}`, onclick: () => adauga(p.id) }, h('span', { class: 'ic' }, p.icon), h('small', {}, p.nume))))),
    h('div', { class: 'f-rand-btn tm-jos' },
      h('button', { class: 'btn-mare', onclick: cuSalvare(async (t) => traseuMeuJoc(c, d, t, await api(`/copii/${c.id}/trasee-mele/${t.id}/start`, {}))) }, '▶ Încearcă-l'),
      h('button', { class: 'f-btn', onclick: cuSalvare(async () => traseeMeleEcran(c, 'mele')) }, '💾 Salvează'),
      tr ? h('button', { class: 'f-btn rosu', onclick: async () => {
        if (!(await intreaba('Ștergi traseul? Nu se mai poate juca nici de prieteni.'))) return;
        try {
          await api(`/copii/${c.id}/trasee-mele/${tr.id}`, null, 'DELETE');
          traseeMeleEcran(c, 'mele');
        } catch (e) {
          mesaj.replaceChildren(eroare(e.message));
        }
      } }, '🗑️ Șterge') : null),
    Kooli.colt(c, 'acasa'),
  );
  deseneaza();
  if (!Kooli.citesteSingur(c)) Kooli.spuneText('Construiește-ți traseul! Atinge piesele de jos ca să le pui pe drum. Apoi apasă pe Încearcă-l.').catch?.(() => {});
}

/** Jocul pe un traseu construit de copil (al lui, ca să-l verifice, sau al unui prieten). */
function traseuMeuJoc(c, d, tr, t) {
  return jocTraseu(c, {
    titlu: t.nume,
    ramas: d.ramas,
    eu: d.eu,
    motor: { piese: t.piese },
    puncte: t.puncte,
    baza: `/copii/${c.id}/trasee-mele/tura/${t.tura}`,
    inapoi: () => traseeMeleEcran(c, t.al_meu ? 'mele' : 'prieteni'),
    inapoiText: 'Traseele',
    dinNou: async () => {
      const t2 = await api(`/copii/${c.id}/trasee-mele/${t.traseu}/start`, {});
      return () => traseuMeuJoc(c, d, tr, t2);
    },
    dupaSosire: (r, iesi) => {
      if (r.autor) {
        if (!r.verificat) return null;
        const pub = h('button', { class: 'btn-mare', onclick: async () => {
          pub.disabled = true;
          try {
            await api(`/copii/${c.id}/trasee-mele/${t.traseu}/publica`, { publicat: true });
            pub.replaceWith(h('div', { class: 'f-ok' }, '📢 Gata! Prietenii tăi îți văd acum traseul.'));
          } catch (e) {
            pub.disabled = false;
            pub.after(eroare(e.message));
          }
        } }, '📢 Publică-l pentru prieteni');
        return h('div', { class: 'f-centru' }, h('div', { class: 'f-ok' }, r.verificat_acum ? '✅ Traseul tău se poate trece! Acum îl poți publica.' : '✅ Traseul tău se poate trece.'), tr?.publicat ? null : pub, h('button', { class: 'f-btn alb', onclick: () => iesi(() => editorTraseu(c, d, { ...tr, ...{ verificat: true } })) }, '✏️ Înapoi în editor'));
      }
      const zona = h('div', { class: 'tm-stele' });
      const arata = (mea) => zona.replaceChildren(h('b', {}, `Cât de mult ți-a plăcut traseul?`), h('div', {}, [1, 2, 3].map((k) => h('button', { class: `tm-stea ${k <= mea ? 'aprinsa' : ''}`, onclick: async () => {
        try {
          const x = await api(`/copii/${c.id}/trasee-mele/${t.traseu}/stele`, { stele: k });
          arata(x.steaua_mea);
        } catch (e) {
          zona.append(eroare(e.message));
        }
      } }, '⭐'))));
      arata(tr?.steaua_mea || 0);
      return zona;
    },
  });
}

/** Lumea Cuburilor: insula copilului (sau a unui prieten, la vizită), pe tot ecranul. */
// 👫 Lumea Cuburilor împreună (până la 20 de prieteni, în direct): modulul lume-grup.js
const unelteGrup = () => ({ pagina, card, eroare, api, acasa, cronometruJoc, gataPeAzi, avatarSVG, avatar, lumeEcran, spune: (t) => Kooli.spuneText(t) });
async function lumeGrup(c, gid = null) {
  try {
    const M = await import('./lume-grup.js');
    return gid ? M.lumeImpreuna(c, gid, unelteGrup()) : M.deschideInsula(c, unelteGrup());
  } catch (e) {
    console.error(e);
    pagina(card(eroare('Nu am putut deschide insula. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
}
function arataInvitatiaLaGrup(c, inv, dif = 0) {
  const inchide = () => (clearInterval(t), el.remove());
  const ceas = h('small', {});
  const oras = inv.joc === 'oras';
  const culori = inv.joc === 'culori';
  const lui = inv.cu.gender === 'F' ? 'ei' : 'lui';
  const ce = oras ? 'Conduceți' : culori ? 'Stropiți' : 'Construiți';
  const el = h('div', { class: 'f-invitatie', role: 'dialog' }, mic(inv.cu, 52),
    h('div', { class: 'txt' }, h('b', {}, `${inv.icon} ${inv.cu.first_name} te invită ${oras ? `în orașul ${lui}` : culori ? 'la Bătălia Culorilor' : `pe insula ${lui}`}!`), h('span', {}, inv.membri > 1 ? `${ce} împreună · sunt deja ${inv.membri} copii` : `${ce} împreună, fiecare pe telefonul lui`), ceas),
    h('div', { class: 'btn' },
      h('button', { class: 'f-btn', onclick: () => {
        inchide();
        // jocul 3D deschis acum (oraș sau insulă) se închide curat, prin butonul lui de ieșire
        const deschis = document.querySelector('.lume-ecran');
        if (deschis) {
          deschis.__joc?.distruge?.();
          deschis.remove();
        }
        document.body.classList.remove('lume-deschisa');
        if (oras) orasEcran(c, 'centru', { grup: inv.id });
        else if (culori) culoriFamilie(c, inv.id);
        else lumeGrup(c, inv.id);
      } }, '✅ Vin!'),
      h('button', { class: 'f-btn alb', onclick: () => (api(`/copii/${c.id}/grup/${inv.id}/refuz`, {}).catch(() => {}), inchide()) }, 'Nu acum')));
  const t = setInterval(() => {
    if (!el.isConnected) return clearInterval(t);
    const s = Math.ceil((inv.expira_la - (Date.now() + dif)) / 1000);
    if (s <= 0) return inchide();
    ceas.textContent = s < 120 ? `Mai ai ${s} secunde să intri` : '';
  }, 500);
  document.body.append(el);
  Kooli.spuneText(`${inv.cu.first_name} te invită să ${oras ? 'conduceți prin oraș' : culori ? 'stropiți valurile' : 'construiți'} împreună! Vii?`).catch?.(() => {});
}

async function lumeEcran(c, altId = null, { mina: cuMina = false } = {}) {
  if (jlPoarta(c, 'lume')) return;
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă lumea… 🏗️')));
  let d;
  let L;
  try {
    [d, L] = await Promise.all([api(altId ? `/copii/${c.id}/lume/vizita/${altId}` : `/copii/${c.id}/lume`), import('./lume.js')]);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  document.querySelector('.lume-ecran')?.remove();
  const scena = h('div', { class: 'lume-scena' });
  let lume = null;
  const ceas = cronometruJoc(c, d.ramas, () => iesi(() => gataPeAzi(c)));
  const iesi = async (unde) => {
    ceas.opreste();
    await lume?.salveazaAcum();
    lume?.distruge();
    ecran.remove();
    document.body.classList.remove('lume-deschisa');
    unde();
  };
  const moduri = h('div', { class: 'lume-moduri' });
  const deseneazaModuri = () => moduri.replaceChildren(
    ...[['construieste', '🏗️', 'Construiește'], ['exploreaza', '🚶', 'Explorează']].map(([m, ic, t]) => h('button', { class: lume?.mod === m ? 'ales' : '', onclick: () => (lume.setMod(m), deseneazaModuri()) }, ic, h('span', {}, ` ${t}`))));
  const mina = h('button', { class: 'lume-btn mina', title: 'Mina: cuburi pentru răspunsuri corecte', onclick: () => minaEcran() });
  // bănuții (singura monedă) și magazinul de cuburi: 1 bănuț = 3 cuburi
  const baniBtn = h('button', { class: 'lume-btn bani', title: 'Magazinul de cuburi: cumpără cuburi cu bănuți', onclick: () => magazinCuburi() });
  const deseneazaBani = () => baniBtn.replaceChildren(`🛒 💰 ${d.bani ?? 0}`);
  deseneazaBani();
  // contorul: câte răspunsuri corecte la Mină azi, din câte se pot; sclipește când copilul a rămas fără cuburi
  const deseneazaMina = () => {
    mina.replaceChildren(`⛏️ ${d.mina.azi}/${d.mina.max}`);
    mina.title = `Mina: răspunde la întrebări și primești ${d.mina.pe_raspuns} cuburi la fiecare răspuns bun (azi: ${d.mina.azi} din ${d.mina.max})`;
    mina.classList.toggle('sclipeste', !!lume && lume.cuburi() === 0 && d.mina.azi < d.mina.max);
  };
  let aSpusFaraCuburi = 0;
  const faraCuburi = (n) => {
    deseneazaMina();
    if (n === 0 && d.mina.azi < d.mina.max && Date.now() - aSpusFaraCuburi > 60000) {
      aSpusFaraCuburi = Date.now();
      Kooli.explica(c, 'lume-fara-cuburi', mina);
    }
  };
  const dreapta = altId
    ? h('div', { class: 'lume-dreapta' }, ceas.pill, h('button', { class: `lume-btn inima ${d.dat_inima ? 'dat' : ''}`, onclick: async (e) => {
      try {
        const r = await api(`/copii/${c.id}/lume/vizita/${altId}/inima`, {});
        e.currentTarget.classList.add('dat');
        e.currentTarget.replaceChildren(`❤️ ${r.inimi}`);
      } catch (er) {
        lume?.mesaj(er.message);
      }
    } }, `${d.dat_inima ? '❤️' : '♡'} ${d.inimi}`))
    : h('div', { class: 'lume-dreapta' }, Kooli.colt(c, 'lume', { inBara: true }), ceas.pill,
      h('button', { class: 'lume-btn impreuna', title: 'Construiește împreună cu prietenii', onclick: () => iesi(() => lumeGrup(c)) }, '👫', h('span', { class: 't' }, ' Împreună')),
      h('button', { class: 'lume-btn', title: 'Vizitează insulele prietenilor', onclick: () => prieteniLume() }, '🏝️'), baniBtn, mina);
  const sus = h('div', { class: 'lume-sus' },
    h('button', { class: 'lume-btn', onclick: () => iesi(() => (altId ? lumeEcran(c) : inapoiSau(c))) }, '←'),
    h('div', { class: 'lume-titlu' }, altId ? `🏝️ Insula ${alCui(d.gazda.first_name, d.gazda.gender)}` : '🏗️ Lumea mea', altId ? null : h('small', {}, `❤️ ${d.inimi} de la prieteni`)),
    moduri, dreapta);
  const strat = h('div', { class: 'lume-strat' });
  const ecran = h('div', { class: 'lume-ecran' }, sus, scena, strat);
  Object.defineProperty(ecran, '__joc', { get: () => lume }); // pentru testele din browser
  document.body.append(ecran);
  document.body.classList.add('lume-deschisa');
  const eu = altId ? d.gazda : d.eu;
  lume = new L.Lume(scena, {
    marime: d.marime,
    blocuri: d.blocuri,
    tipuri: d.tipuri,
    inventar: d.inventar,
    editabil: !altId,
    avatarSVG: avatarSVG({ gender: eu.gender, level: eu.level, tinuta: eu.tinuta }),
    animal: altId ? null : d.eu.animal,
    salveaza: (b) => api(`/copii/${c.id}/lume`, { blocuri: b }, 'PUT'),
    laInventar: (n) => !altId && faraCuburi(n),
    faraCuburi: (n) => !altId && faraCuburi(n),
    laAlegere: (nume) => Kooli.spuneText(nume),
    // 📜 provocările de construcție și 🗝️ comoara zilei (doar pe insula ta)
    date: altId ? null : d,
    cheie: c.id,
    api: (cale, body) => api(`/copii/${c.id}/lume/${cale}`, body),
    spune: (t) => Kooli.spuneText(t).catch?.(() => {}),
    laBani: (n) => n != null && ((d.bani = n), (c.coins = n), deseneazaBani()),
  });
  deseneazaModuri();
  if (!altId) introJoc(cuMina ? 'mina' : 'lume', ecran);
  if (!altId) {
    deseneazaMina();
    // venit din „Ce joc alegi?”: direct în Mină
    if (cuMina) setTimeout(() => minaEcran(), 300);
    // prima dată în Lumea Cuburilor: Kooli arată Mina (copiii mici nu pot citi ce e ⛏️ 0/15)
    else setTimeout(() => (lume.cuburi() === 0 ? faraCuburi(0) : Kooli.explica(c, 'ajutor-lume', mina, { oData: 'lume' })), 600);
  }

  function inchideStrat() {
    strat.replaceChildren();
    strat.classList.remove('deschis');
  }
  function prieteniLume() {
    strat.classList.add('deschis');
    strat.replaceChildren(h('div', { class: 'lume-panou' },
      h('h2', {}, '👫 Insulele prietenilor'),
      d.prieteni.length
        ? h('div', { class: 'lume-prieteni' }, d.prieteni.map((p) => h('button', { class: 'f-obiect', onclick: () => iesi(() => lumeEcran(c, p.id)) }, avatar(p, 54), h('span', { class: 'n' }, p.first_name), h('span', { class: 'p' }, p.are_lume ? 'Vizitează 🏝️' : 'Încă n-a construit'))))
        : h('p', { class: 'f-mic' }, 'Încă nu ai prieteni aici. Roagă-ți părinții să adauge un prieten (în zona părinților, la „Prieteni”).'),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inchideStrat }, 'Închide'))));
  }
  function magazinCuburi() {
    strat.classList.add('deschis');
    const mesaj = h('div', {});
    const pretios = (id) => id === 15 || id === 16;
    const panou = h('div', { class: 'lume-panou' });
    const deseneaza = () => panou.replaceChildren(
      h('h2', {}, '🛒 Magazinul de cuburi'),
      h('p', { class: 'f-mic' }, `Ai 💰 ${d.bani ?? 0} ${d.bani === 1 ? 'bănuț' : 'bănuți'}. Un bănuț = ${d.magazin.cuburi} cuburi (aurul și diamantul: ${d.magazin.pretioase} cub). Bănuții îi câștigi din lecții și jocuri.`),
      h('div', { class: 'lume-magazin' }, d.tipuri.map((t) => h('button', { class: 'f-obiect', disabled: (d.bani ?? 0) < d.magazin.pret, onclick: async () => {
        try {
          const r = await api(`/copii/${c.id}/lume/magazin`, { tip: t.id });
          d.bani = r.bani;
          c.coins = r.bani;
          lume.setInventar(r.inventar);
          deseneazaBani();
          deseneazaMina();
          deseneaza();
          mesaj.replaceChildren(h('div', { class: 'f-ok' }, `+${r.primit.n} ${r.primit.nume} 🎉`));
        } catch (e) {
          mesaj.replaceChildren(eroare(e.message));
        }
      } }, h('span', { class: 'ic' }, L.ICON[t.id] || '🏗️'), h('span', { class: 'n' }, t.nume), h('span', { class: 'p' }, `💰 ${d.magazin.pret} → ${pretios(t.id) ? d.magazin.pretioase : d.magazin.cuburi}`)))),
      mesaj,
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: inchideStrat }, '🏗️ Construiește')));
    strat.replaceChildren(panou);
    deseneaza();
  }
  async function minaEcran() {
    strat.classList.add('deschis');
    const panou = h('div', { class: 'lume-panou mina' });
    strat.replaceChildren(panou);
    // fără noroc și fără serii: copilul știe dinainte ce cub sapă; aurul vine la fiecare al 10-lea răspuns bun
    const textUrmator = (m) => `Răspunsul bun de acum: ${d.mina.pe_raspuns} × ${L.ICON[m.urmator.id] || ''} ${m.urmator.nume}. ${m.pana_la_aur === 1 ? '🥇 Acum vine aurul!' : `🥇 Aur peste ${m.pana_la_aur} răspunsuri bune.`}`;
    const intro = h('p', { class: 'f-mic f-centru' }, `Fiecare răspuns corect îți aduce ${d.mina.pe_raspuns} cuburi. Dacă greșești, întrebarea revine mai târziu: când o repari, primești un cub în plus! 💪`);
    async function urmatoarea() {
      panou.replaceChildren(h('p', { class: 'f-centru' }, '⛏️ Sap…'));
      let q;
      try {
        q = await api(`/copii/${c.id}/lume/intrebare`);
      } catch (e) {
        return panou.replaceChildren(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inchideStrat }, 'Închide')));
      }
      if (q.gata) {
        return panou.replaceChildren(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⛏️'), h('h2', {}, 'Mina s-a închis pe azi'), h('p', { class: 'f-sub' }, `Ai dat azi ${q.mina.azi} răspunsuri bune din ${q.mina.max}. Revino mâine pentru cuburi noi!`)), h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: inchideStrat }, '🏗️ Construiește')));
      }
      const pastila = h('span', { class: 'f-pill' }, `${d.mina.azi}/${d.mina.max} azi`);
      const variante = q.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
        variante.forEach((b) => (b.disabled = true));
        let r;
        try {
          r = await api(`/copii/${c.id}/lume/raspuns`, { ales: k });
        } catch (e) {
          return panou.firstChild.append(eroare(e.message));
        }
        variante[r.corectIndex].classList.add('bine');
        if (!r.corect) variante[k].classList.add('rau');
        d.mina = { ...d.mina, ...r.mina };
        deseneazaMina();
        lume.setInventar(r.inventar);
        deseneazaMina();
        const L2 = await import('./lume.js');
        // rezultatul și „Mai sap” iau locul explicației de sus: totul se vede fără derulare
        const rezultat = h('div', { class: `lume-rezultat ${r.corect ? 'bine' : 'rau'}` },
          r.primit ? h('div', { class: 'premiu' }, h('span', { class: 'mare' }, L2.ICON[r.primit.id] || '🏗️'), h('b', {}, `+${r.primit.n} ${r.primit.nume}`), r.efort ? h('small', {}, `💪 Ai reparat o greșeală: +${r.efort} cub în plus!`) : null)
            : h('b', {}, r.corect ? 'Corect! 👏' : 'Nu e corect. Întrebarea revine mai târziu, ca s-o repari! 💪'),
          h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: urmatoarea }, '⛏️ Mai sap'), h('button', { class: 'f-btn alb', onclick: inchideStrat }, '🏗️ Construiește')));
        intro.replaceWith(rezultat);
        pastila.textContent = `${d.mina.azi}/${d.mina.max} azi`;
        panou.scrollTop = 0;
      } }, t));
      panou.replaceChildren(h('div', { class: 'lume-mina' },
        h('div', { class: 'lume-mina-sus' }, h('b', {}, '⛏️ Mina'), h('span', { class: 'f-dreapta' }, pastila, kooliCiteste(c, q, () => panou.firstChild))),
        intro,
        q.urmator ? h('p', { class: 'f-mic f-centru' }, textUrmator(q)) : null,
        q.reluata ? h('div', { class: 'f-din-lectie' }, `🔁 La asta ai greșit mai devreme. Acum știi? Primești un cub în plus!`) : null,
        etichetaLectie(q),
        q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null,
        h('h2', { class: 'f-intrebare' }, q.prompt),
        butonSunet(q),
        // variantele scurte: două pe rând, ca să încapă întrebarea întreagă pe ecran
        h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante)));
    }
    urmatoarea();
  }
}

// =================================================================== magazinul meu
const sumaLei = (bani) => (bani % 100 ? `${(bani / 100).toFixed(2).replace('.', ',')} lei` : `${bani / 100} ${bani === 100 ? 'leu' : 'lei'}`);
const bancnotaText = (b) => (b < 100 ? `${b} bani` : sumaLei(b));
function bancnota(b, onclick) {
  return h('button', { class: `f-bani b${b} ${b < 100 ? 'moneda' : ''}`, onclick, title: bancnotaText(b) }, b < 100 ? '50' : String(b / 100), h('small', {}, b < 100 ? 'bani' : b === 100 ? 'leu' : 'lei'));
}
async function magazinEcran(c, tab = 'vanzare') {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/magazin`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const T = d.teme.find((t) => t.id === d.tema);
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c));
  const banii = h('span', { class: 'f-pill bani' }, `💰 ${d.bani}`);
  const clientEl = h('div', { class: 'f-mag-client' });
  const scena = h('div', { class: `f-mag-scena ${d.tema}` },
    h('div', { class: 'f-mag-copertina' }),
    h('div', { class: 'f-mag-firma' }, `${T.icon} ${T.nume} ${alCui(c.first_name, c.gender)}`, d.decor.some((x) => x.id === 'firma' && x.are) ? ' ⭐' : ''),
    h('div', { class: 'f-mag-raft' }, d.produse.filter((p) => p.deblocat).map((p) => h('div', { class: 'f-mag-produs' }, h('span', { class: 'em' }, p.emoji), h('span', { class: 'pret' }, sumaLei(p.pret))))),
    h('div', { class: 'f-mag-decor' }, d.decor.filter((x) => x.are && x.id !== 'firma').map((x) => h('span', {}, x.emoji))),
    clientEl,
    h('div', { class: 'f-mag-tejghea' }));
  const zona = h('div', {});
  const tabs = h('div', { class: 'f-tab' },
    h('button', { class: tab === 'vanzare' ? 'ales' : '', onclick: () => magazinEcran(c, 'vanzare') }, '🛒 Vânzare'),
    h('button', { class: tab === 'imbunatatiri' ? 'ales' : '', onclick: () => magazinEcran(c, 'imbunatatiri') }, '🔨 Îmbunătățiri'));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => inapoiSau(c) }, '←'), h('div', { class: 'nume' }, `🏪 Magazinul meu`, h('small', {}, `⭐ ${d.stele} · clienți azi ${d.clienti.azi}/${d.clienti.max}`)), h('div', { class: 'dreapta' }, ceas.pill, banii)),
    card(scena),
    card(tabs, zona),
  );

  introJoc('magazin');
  if (tab === 'imbunatatiri') return imbunatatiri();
  asteapta();

  function asteapta() {
    clientEl.replaceChildren();
    zona.replaceChildren(h('div', { class: 'f-intro' }, h('p', { class: 'f-sub' }, 'Clienții plătesc, iar tu calculezi cât costă și dai restul corect. Fiecare client servit perfect îți aduce un bănuț 💰, cu care deblochezi produse noi și decor!'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: urmatorul }, '🔔 Deschide ușa'))));
  }
  async function urmatorul() {
    let x;
    try {
      x = await api(`/copii/${c.id}/magazin/client`, {});
    } catch (e) {
      return zona.replaceChildren(eroare(e.message));
    }
    if (x.inchis) {
      clientEl.replaceChildren();
      return zona.replaceChildren(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🌙'), h('h2', {}, 'Magazinul s-a închis pe azi'), h('p', { class: 'f-sub' }, `Ai servit ${x.clienti.azi} clienți. Revino mâine!`)));
    }
    if (x.intrebare) return clientCurios(x);
    comandaClient(x);
  }
  // după o lecție: clientul întreabă întâi ceva din lecție (comoara lecției: bănuți)
  function clientCurios(x) {
    const q = x.intrebare;
    clientEl.replaceChildren(h('div', { class: 'f-mag-om intra' }, x.client.emoji), h('div', { class: 'f-mag-bula' }, h('b', {}, `${x.client.nume}: `), 'Bună ziua! Înainte să cumpăr, am o întrebare din lecția ta! 🤔'));
    const variante = q.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      let r;
      try {
        r = await api(`/copii/${c.id}/magazin/lectie`, { ales: k });
      } catch (e) {
        return zona.firstChild.append(eroare(e.message));
      }
      variante[r.corectIndex].classList.add('bine');
      if (!r.corect) variante[k].classList.add('rau');
      window.Joc?.sunet?.[r.corect ? 'ok' : 'gresit']?.();
      if (r.corect) (d.bani = r.bani), (banii.textContent = `💰 ${r.bani}`);
      clientEl.querySelector('.f-mag-bula').replaceChildren(h('b', {}, `${x.client.nume}: `), r.corect ? 'Corect! Ce bine că știi! 😄' : 'Aha, acum am aflat răspunsul corect! 🙂');
      zona.firstChild.append(h('div', { class: `lume-rezultat ${r.corect ? 'bine' : 'rau'}` },
        h('b', {}, r.corect ? 'Bravo! 👏' : 'Nu e corect, dar data viitoare știi! 💪'),
        r.corect && r.comoara?.banuti ? h('div', { class: 'f-recompensa' }, h('span', {}, `💰 +${r.comoara.banuti} ${r.comoara.banuti === 1 ? 'bănuț' : 'bănuți'}`)) : null,
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => comandaClient(x) }, '🛒 Acum comanda'))));
    } }, t));
    zona.replaceChildren(h('div', { class: 'lume-mina' },
      h('div', { class: 'lume-mina-sus' }, h('h2', { class: 'f-intrebare' }, `🙋 ${x.client.nume} te întreabă`), kooliCiteste(c, q, () => zona.firstChild)),
      etichetaLectie(q),
      h('h2', { class: 'f-intrebare' }, q.prompt),
      butonSunet(q),
      h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((y) => String(y).length <= 28) ? 'doua' : ''}` }, variante)));
  }
  function comandaClient(x) {
    const comanda = x.comanda.map((p) => `${p.cant} × ${p.emoji} ${p.nume}`).join(', ');
    clientEl.replaceChildren(h('div', { class: 'f-mag-om intra' }, x.client.emoji), h('div', { class: 'f-mag-bula' }, h('b', {}, `${x.client.nume}: `), `Bună ziua! Aș vrea ${comanda}.`));
    const detalii = h('div', { class: 'f-mag-comanda' }, x.comanda.map((p) => h('div', {}, h('span', {}, `${p.cant} × ${p.emoji} ${p.nume}`), h('span', {}, `${sumaLei(p.pret)} bucata`))));
    const variante = x.optiuni.map((v) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((b) => (b.disabled = true));
      const r = await api(`/copii/${c.id}/magazin/total`, { total: v });
      variante.forEach((b, i) => x.optiuni[i] === r.total && b.classList.add('bine'));
      if (!r.corect) b0(v).classList.add('rau');
      const expl = h('div', { class: `lume-rezultat ${r.corect ? 'bine' : 'rau'}` }, h('b', {}, r.corect ? `Corect! Totalul este ${sumaLei(r.total)}. 👏` : `Totalul corect este ${sumaLei(r.total)}: ${x.comanda.map((p) => `${p.cant} × ${sumaLei(p.pret)}`).join(' + ')}.`));
      zona.firstChild.append(expl);
      setTimeout(() => rest(x, r.total), r.corect ? 900 : 2600);
    } }, sumaLei(v)));
    const b0 = (v) => variante[x.optiuni.indexOf(v)];
    const qMag = { prompt: `${x.client.nume} vrea ${x.comanda.map((p) => `${p.cant} ${p.nume}, ${sumaLei(p.pret)} bucata`).join('; ')}. Cât costă tot?`, choices: x.optiuni.map(sumaLei) };
    zona.replaceChildren(h('div', { class: 'lume-mina' }, h('div', { class: 'lume-mina-sus' }, h('h2', { class: 'f-intrebare' }, '🧮 Cât costă tot?'), kooliCiteste(c, qMag, () => zona.firstChild)), detalii, h('div', { class: 'f-variante doua' }, variante)));
  }
  function rest(x, total) {
    const tava = [];
    const tavaEl = h('div', { class: 'f-mag-tava' });
    const suma = h('b', {});
    const deseneaza = () => {
      tavaEl.replaceChildren(...(tava.length ? tava.map((b, i) => bancnota(b, () => (tava.splice(i, 1), deseneaza()))) : [h('span', { class: 'f-mic' }, 'Atinge bancnotele de jos ca să le pui aici.')]));
      suma.textContent = `Ai pus: ${sumaLei(tava.reduce((a, b) => a + b, 0))}`;
    };
    zona.replaceChildren(h('div', { class: 'lume-mina' },
      h('div', { class: 'lume-mina-sus' }, h('h2', { class: 'f-intrebare' }, '💵 Dă restul'), kooliCiteste(c, { prompt: `Dă restul. Totalul este ${sumaLei(total)}. ${x.client.nume} îți dă ${bancnotaText(x.plata)}. Cât rest îi dai? Atinge bancnotele de jos.` }, () => zona.firstChild)),
      h('p', { class: 'f-sub f-centru' }, `Totalul este ${sumaLei(total)}. ${x.client.nume} îți dă:`),
      h('div', { class: 'f-centru' }, bancnota(x.plata, () => {})),
      h('p', { class: 'f-sub f-centru' }, 'Cât rest îi dai?'),
      tavaEl, h('div', { class: 'f-centru' }, suma),
      h('div', { class: 'f-mag-casa' }, d.bancnote.map((b) => bancnota(b, () => (tava.push(b), deseneaza())))),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: async (e) => {
        e.currentTarget.disabled = true;
        const r = await api(`/copii/${c.id}/magazin/raspuns`, { rest: tava.reduce((a, b) => a + b, 0) });
        d.bani = r.bani;
        banii.textContent = `💰 ${r.bani}`;
        const fericit = r.corect_total && r.corect_rest;
        clientEl.querySelector('.f-mag-om').textContent = fericit ? '😄' : r.corect_rest ? '🙂' : '😕';
        clientEl.querySelector('.f-mag-bula').replaceChildren(fericit ? 'Mulțumesc! Revin cu drag! 💛' : r.corect_rest ? 'Mulțumesc!' : `Hm, restul trebuia să fie ${sumaLei(r.rest)}.`);
        zona.replaceChildren(h('div', { class: `lume-rezultat ${r.corect_rest ? 'bine' : 'rau'}` },
          h('span', { class: 'mare' }, fericit ? '🤩' : r.corect_rest ? '🙂' : '🤔'),
          h('b', {}, r.corect_rest ? `Rest corect: ${sumaLei(r.rest)}!` : `Restul corect era ${sumaLei(r.rest)}: ${sumaLei(r.plata)} − ${sumaLei(r.total)} = ${sumaLei(r.rest)}.`),
          r.banuti ? h('div', { class: 'f-recompensa' }, h('span', {}, '💰 +1 bănuț')) : fericit && r.banuti_azi >= r.banuti_max ? h('p', { class: 'f-mic f-centru' }, `Azi ai strâns toți cei ${r.banuti_max} bănuți din magazin. Clienții tot se bucură de tine! 😄`) : null,
          h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: urmatorul }, '🔔 Următorul client'))));
      } }, '✔ Dă restul'))));
    deseneaza();
  }
  function imbunatatiri() {
    const cumpara = async (tip, id) => {
      try {
        await api(`/copii/${c.id}/magazin/cumpara`, { tip, id });
        magazinEcran(c, 'imbunatatiri');
      } catch (e) {
        zona.prepend(eroare(e.message));
      }
    };
    const rand = (em, nume, sub, actiune) => h('div', { class: 'f-mag-rand' }, h('span', { class: 'em' }, em), h('div', {}, h('b', {}, nume), h('div', { class: 'f-mic' }, sub)), actiune);
    zona.replaceChildren(
      h('h3', {}, `🛍️ Produse noi pentru ${T.nume.toLowerCase()}`),
      ...d.produse.map((p) => rand(p.emoji, p.nume, `se vinde cu ${sumaLei(p.pret)}`, p.deblocat ? h('span', { class: 'f-pill' }, '✓ pe raft') : h('button', { class: 'f-btn', disabled: d.bani < p.cost, onclick: () => cumpara('produs', p.id) }, `💰 ${p.cost}`))),
      h('h3', {}, '🎨 Decor'),
      ...d.decor.map((x) => rand(x.emoji, x.nume, 'face magazinul mai frumos', x.are ? h('span', { class: 'f-pill' }, '✓ al tău') : h('button', { class: 'f-btn', disabled: d.bani < x.cost, onclick: () => cumpara('decor', x.id) }, `💰 ${x.cost}`))),
      h('h3', {}, '🏪 Magazinele tale'),
      ...d.teme.map((t) => rand(t.icon, t.nume, t.id === d.tema ? 'deschis acum' : t.deblocat ? 'poți să-l deschizi' : t.premium && !d.premium ? '🔒 încă închis' : `costă ${t.cost} bănuți`,
        t.id === d.tema ? h('span', { class: 'f-pill' }, '✓ acum')
          : t.deblocat ? h('button', { class: 'f-btn alb', onclick: async () => (await api(`/copii/${c.id}/magazin/tema`, { id: t.id }), magazinEcran(c, 'imbunatatiri')) }, 'Deschide')
            : h('button', { class: 'f-btn', disabled: d.bani < t.cost || (t.premium && !d.premium), onclick: () => cumpara('tema', t.id) }, `💰 ${t.cost}`))));
  }
}

// =================================================================== magazinul în doi
// Cu Kooli sau cu un prieten online: două magazine alăturate, aceiași clienți, 3 minute; câștigă cine
// servește corect mai mulți clienți. Cu familia: joc de rol pe același telefon (unul e clientul, celălalt vânzătorul).
const MAGAZIN_DOI_SEC = 180;
const MAGAZIN_KOOLI = { usor: { sec: [22, 32], gresit: 0.25 }, mediu: { sec: [15, 22], gresit: 0.15 }, greu: { sec: [10, 15], gresit: 0.08 } };
const MAGAZIN_FAMILIE_TURE = 6; // 3 ca vânzător, 3 ca client
const amestecaCu = (a, r) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const raftDoi = (D, g) => D.produse.map((p, i) => ({ ...p, pret: D.preturi[g][i] }));
/** Variantele pentru „Cât costă tot?” (ca pe server). */
function varianteTotal(comanda, total, g, r) {
  const pas = g === 4 ? 50 : 100;
  const v = new Set([total]);
  for (const x of [total + pas, total - pas, total + comanda[0].pret, comanda.reduce((a, p) => a + p.pret, 0), total + 10 * pas, total - 10 * pas, total + 2 * pas]) if (x > 0 && v.size < 4) v.add(x);
  return amestecaCu([...v], r);
}
/** Un client al magazinului în doi: din același „zar” (seed), ambele telefoane văd aceiași clienți. */
function clientMagazinDoi(D, g, r) {
  const raft = raftDoi(D, g);
  const max = D.max_total[g];
  let comanda;
  let total = 0;
  for (let k = 0; k < 50; k++) {
    const tipuri = 1 + Math.floor(r() * (g === 1 ? 1 : g === 3 ? 3 : 2));
    comanda = amestecaCu(raft, r).slice(0, tipuri).map((p) => ({ emoji: p.emoji, nume: p.nume, pret: p.pret, cant: 1 + Math.floor(r() * (g >= 3 ? 3 : 2)) }));
    total = comanda.reduce((a, p) => a + p.pret * p.cant, 0);
    if (total <= max) break;
  }
  if (total > max) {
    comanda = [{ ...comanda[0], cant: 1 }];
    total = comanda[0].pret;
  }
  let pi = D.plati.findIndex((b) => b > total);
  if (g >= 3 && pi < D.plati.length - 1 && r() < 0.3) pi++;
  const plata = D.plati[g === 1 ? 0 : pi];
  const optiuni = varianteTotal(comanda, total, g, r);
  const [emoji, nume] = D.clienti[Math.floor(r() * D.clienti.length)];
  return { client: { emoji, nume }, comanda, total, plata, rest: plata - total, optiuni };
}
const comandaText = (comanda) => comanda.map((p) => `${p.cant} × ${p.emoji} ${p.nume}`).join(', ');

/**
 * Servirea unui client (totalul, apoi restul cu bancnote). Răspunsurile se verifică pe loc.
 * `fara_corectura`: vânzătorul e un adult din familie; nu-i arătăm dacă a greșit (copilul verifică după).
 */
function servesteClient(c, { zona, clientEl, x, bancnote, fara_corectura = false, rapid = false, activ = () => zona.isConnected }) {
  return new Promise((gata) => {
    clientEl.replaceChildren(h('div', { class: 'f-mag-om intra' }, x.client.emoji), h('div', { class: 'f-mag-bula' }, h('b', {}, `${x.client.nume}: `), `Aș vrea ${comandaText(x.comanda)}.`));
    const detalii = h('div', { class: 'f-mag-comanda' }, x.comanda.map((p) => h('div', {}, h('span', {}, `${p.cant} × ${p.emoji} ${p.nume}`), h('span', {}, `${sumaLei(p.pret)} bucata`))));
    const variante = x.optiuni.map((v, i) => h('button', { class: 'f-varianta', onclick: () => {
      variante.forEach((b) => (b.disabled = true));
      const okT = v === x.total;
      if (fara_corectura) {
        variante[i].classList.add('ales');
        return setTimeout(() => rest(okT, v), 300);
      }
      variante[x.optiuni.indexOf(x.total)].classList.add('bine');
      if (!okT) variante[i].classList.add('rau');
      window.Joc?.sunet?.[okT ? 'ok' : 'gresit']?.();
      if (!okT) zona.firstChild.append(h('div', { class: 'lume-rezultat rau' }, h('b', {}, `Totalul corect este ${sumaLei(x.total)}: ${x.comanda.map((p) => `${p.cant} × ${sumaLei(p.pret)}`).join(' + ')}.`)));
      setTimeout(() => rest(okT, v), okT ? (rapid ? 450 : 800) : rapid ? 1900 : 2600);
    } }, sumaLei(v)));
    const qMag = { prompt: `${x.client.nume} vrea ${x.comanda.map((p) => `${p.cant} ${p.nume}, ${sumaLei(p.pret)} bucata`).join('; ')}. Cât costă tot?`, choices: x.optiuni.map(sumaLei) };
    zona.replaceChildren(h('div', { class: 'lume-mina' }, h('div', { class: 'lume-mina-sus' }, h('h2', { class: 'f-intrebare' }, '🧮 Cât costă tot?'), kooliCiteste(c, qMag, () => zona.firstChild)), detalii, h('div', { class: 'f-variante doua' }, variante)));
    function rest(okT, totalZis) {
      if (!activ()) return;
      const tava = [];
      const tavaEl = h('div', { class: 'f-mag-tava' });
      const suma = h('b', {});
      const deseneaza = () => {
        tavaEl.replaceChildren(...(tava.length ? tava.map((b, i) => bancnota(b, () => (tava.splice(i, 1), deseneaza()))) : [h('span', { class: 'f-mic' }, 'Atinge bancnotele de jos ca să le pui aici.')]));
        suma.textContent = `Ai pus: ${sumaLei(tava.reduce((a, b) => a + b, 0))}`;
      };
      const total = fara_corectura ? totalZis : x.total;
      zona.replaceChildren(h('div', { class: 'lume-mina' },
        h('h2', { class: 'f-intrebare' }, '💵 Dă restul'),
        h('p', { class: 'f-sub f-centru' }, `Totalul este ${sumaLei(total)}. ${x.client.nume} îți dă:`),
        h('div', { class: 'f-centru' }, bancnota(x.plata, () => {})),
        tavaEl, h('div', { class: 'f-centru' }, suma),
        h('div', { class: 'f-mag-casa' }, bancnote.map((b) => bancnota(b, () => (tava.push(b), deseneaza())))),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: (e) => {
          e.currentTarget.disabled = true;
          const dat = tava.reduce((a, b) => a + b, 0);
          const okR = dat === x.rest;
          if (!activ()) return;
          if (fara_corectura) return gata({ okT, okR, total: totalZis, rest: dat });
          const fericit = okT && okR;
          window.Joc?.sunet?.[okR ? 'ok' : 'gresit']?.();
          clientEl.querySelector('.f-mag-om').textContent = fericit ? '😄' : okR ? '🙂' : '😕';
          clientEl.querySelector('.f-mag-bula').replaceChildren(fericit ? 'Mulțumesc! Revin cu drag! 💛' : okR ? 'Mulțumesc!' : `Hm, restul trebuia să fie ${sumaLei(x.rest)}.`);
          zona.replaceChildren(h('div', { class: `lume-rezultat ${okR ? 'bine' : 'rau'}` },
            h('span', { class: 'mare' }, fericit ? '🤩' : okR ? '🙂' : '🤔'),
            h('b', {}, okR ? `Rest corect: ${sumaLei(x.rest)}!` : `Restul corect era ${sumaLei(x.rest)}: ${sumaLei(x.plata)} − ${sumaLei(x.total)} = ${sumaLei(x.rest)}.`)));
          setTimeout(() => gata({ okT, okR }), fericit ? (rapid ? 700 : 1200) : rapid ? 2000 : 2600);
        } }, '✔ Dă restul'))));
      deseneaza();
    }
  });
}

async function datMagazinDoi(c, inapoi) {
  pagina(card(h('p', { class: 'f-centru' }, 'Se deschide magazinul… 🏪')));
  try {
    return await api(`/copii/${c.id}/magazin`);
  } catch (e) {
    pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi }, '← Înapoi'))));
    return null;
  }
}

/** Cursa la magazin (Kooli sau online): 3-2-1, apoi 3 minute de clienți. Întoarce scorul copilului. */
function magazinCursa(c, { d, g, seed, cu, fataEl, titlu, iesi, rival }) {
  const D = d.doi;
  const r = mulberry(seed);
  const clienti = [];
  const clientNr = (i) => {
    while (clienti.length <= i) clienti.push(clientMagazinDoi(D, g, r));
    return clienti[i];
  };
  const eu = { bun: 0, rau: 0 };
  const el = { bun: 0, rau: 0 };
  const ceasEl = h('span', { class: 'f-pill' }, `⏱️ ${Math.floor(MAGAZIN_DOI_SEC / 60)}:${String(MAGAZIN_DOI_SEC % 60).padStart(2, '0')}`);
  const scorEu = h('b', {}, '😄 0');
  const scorEl = h('b', {}, '😄 0');
  const stareEl = h('small', { class: 'f-mic' }, 'deschide ușa…');
  const clientEl = h('div', { class: 'f-mag-client' });
  const zona = h('div', {});
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c));
  let terminat = false;
  let tick = null;
  const opreste = () => {
    terminat = true;
    clearInterval(tick);
    ceas.opreste();
    rival.opreste?.();
  };
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => (opreste(), iesi()) }, '←'), h('div', { class: 'nume' }, titlu, h('small', {}, 'Cine servește corect mai mulți clienți?')), h('div', { class: 'dreapta' }, ceasEl)),
    card(h('div', { class: 'f-mag-doi' },
      h('div', { class: 'f-mag-doi-loc' }, avatar(c, 40), h('div', {}, h('div', { class: 'f-mic' }, 'Magazinul tău'), scorEu)),
      h('div', { class: 'f-mag-doi-loc' }, fataEl, h('div', {}, h('div', { class: 'f-mic' }, `Magazinul lui ${cu}`), scorEl, stareEl)))),
    card(h('div', { class: 'f-mag-scena mic cofetarie' }, h('div', { class: 'f-mag-copertina' }), h('div', { class: 'f-mag-firma' }, `🏪 Magazinul ${alCui(c.first_name, c.gender)}`), clientEl, h('div', { class: 'f-mag-tejghea' }))),
    card(zona),
  );
  const arataScor = () => {
    scorEu.textContent = `😄 ${eu.bun}${eu.rau ? ` · 😕 ${eu.rau}` : ''}`;
    scorEl.textContent = `😄 ${el.bun}${el.rau ? ` · 😕 ${el.rau}` : ''}`;
  };
  return new Promise((gata) => {
    const final = () => {
      if (terminat) return;
      opreste();
      clientEl.replaceChildren();
      zona.replaceChildren(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⏰'), h('h2', {}, 'Gata! Magazinele se închid.')));
      setTimeout(() => gata({ eu, el }), 1200);
    };
    const servesteTot = async () => {
      for (let i = 0; !terminat; i++) {
        const { okT, okR } = await servesteClient(c, { zona, clientEl, x: clientNr(i), bancnote: D.bancnote[g], rapid: true, activ: () => !terminat && zona.isConnected });
        if (terminat) return;
        if (okT && okR) eu.bun++;
        else eu.rau++;
        arataScor();
        rival.euServit?.(okT && okR, eu);
      }
    };
    (async () => {
      for (const n of ['3', '2', '1']) {
        zona.replaceChildren(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, n), h('p', { class: 'f-sub' }, 'Pregătește casa de marcat! 🧾')));
        await new Promise((x) => setTimeout(x, 900));
        if (!zona.isConnected) return opreste();
      }
      const sfarsit = Date.now() + MAGAZIN_DOI_SEC * 1000;
      tick = setInterval(() => {
        if (!zona.isConnected) return opreste();
        const s = Math.max(0, Math.ceil((sfarsit - Date.now()) / 1000));
        ceasEl.textContent = `⏱️ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        ceasEl.classList.toggle('putin', s <= 20);
        if (s <= 0) final();
      }, 250);
      rival.porneste((ok, text) => {
        if (terminat) return;
        if (ok === true) el.bun++;
        else if (ok === false) el.rau++;
        if (text) stareEl.textContent = text;
        arataScor();
      }, final);
      servesteTot();
    })();
  });
}

/** Ecranul de la final, cu scorurile amândurora. */
function magazinRezultat(c, { cu, eu, el, persK, asteptam, reia, inapoi, inapoiText = 'Înapoi' }) {
  const loc = h('div', {});
  const arata = (el2, nota) => {
    const castig = eu.bun > el2.bun;
    const egal = eu.bun === el2.bun;
    if (castig) confettiSimplu();
    loc.replaceChildren(h('div', { class: 'f-intro' },
      persK ? imgEmotie(persK, castig ? 'bravo' : 'fericit', 110) : h('div', { class: 'ic' }, castig ? '🏆' : egal ? '🤝' : '🏪'),
      h('h1', {}, castig ? `Ai câștigat, ${c.first_name}!` : egal ? 'Egalitate!' : `${cu} a servit mai mulți clienți!`),
      h('div', { class: 'f-scor' }, h('span', {}, 'Tu', h('b', {}, `😄 ${eu.bun}`)), h('span', {}, 'clienți mulțumiți'), h('span', {}, cu, h('b', {}, `😄 ${el2.bun}`))),
      h('p', { class: 'f-sub' }, `Ai servit corect ${eu.bun} din ${eu.bun + eu.rau} ${eu.bun + eu.rau === 1 ? 'client' : 'clienți'}.${nota ? ` ${nota}` : ''}`),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: reia }, '🔁 Încă o dată'), h('button', { class: 'f-btn alb', onclick: inapoi }, inapoiText))));
    return castig ? 1 : egal ? 0 : -1;
  };
  pagina(h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: inapoi }, '←'), h('div', { class: 'nume' }, '🏪 Magazinul în doi', h('small', {}, `Tu și ${cu}`))), card(loc));
  if (asteptam) loc.replaceChildren(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '⏳'), h('p', { class: 'f-sub' }, `Ai servit corect ${eu.bun} clienți. Așteptăm scorul lui ${cu}…`)));
  else arata(el);
  return arata;
}

/** Alegerea lui Kooli pentru magazin. */
function magazinKooliNivel(c) {
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => joacaKooliNivel(c) }, '←'), h('div', { class: 'nume' }, '🏪 Magazinul în doi', h('small', {}, 'Tu și Kooli, fiecare cu magazinul lui'))),
    card(h('div', { class: 'f-kooli-intro' }, imgEmotie(Kooli.personajKooli(c), 'salut', 96, { apoi: 4500 }), h('p', {}, `Hai, ${c.first_name}, la întrecere! Avem fiecare câte un magazin și vin aceiași clienți la amândoi. Calculezi cât costă și dai restul. Cine servește corect mai mulți clienți în 3 minute?`))),
    card(h('div', { class: 'f-joaca' }, KOOLI_NIVELE.map((n) => h('button', { class: `f-joaca-opt kooli-${n.id}`, onclick: () => magazinCuKooli(c, n) }, h('span', { class: 'ic' }, n.ic), h('b', {}, n.nume), h('small', {}, n.desc))))),
  );
}

async function magazinCuKooli(c, niv) {
  const inapoi = () => joacaKooliNivel(c);
  const d = await datMagazinDoi(c, inapoi);
  if (!d) return;
  if (d.ramas === 0) return gataPeAzi(c);
  const persK = Kooli.personajKooli(c);
  const k = MAGAZIN_KOOLI[niv.id] || MAGAZIN_KOOLI.usor;
  let t = null;
  let oprit = false;
  const fata = h('div', { class: 'f-mag-doi-kooli' }, imgEmotie(persK, 'ganditor', 44));
  const emotie = (stare) => fata.replaceChildren(imgEmotie(persK, stare, 44));
  const { eu, el } = await magazinCursa(c, {
    d, g: d.clasa, seed: Math.floor(Math.random() * 1e9), cu: 'Kooli', fataEl: fata, titlu: '🏪 Magazin cu Kooli', iesi: inapoi,
    rival: {
      porneste: (laServit) => {
        const pas = () => {
          if (oprit) return;
          emotie('ganditor');
          laServit(null, '🧮 calculează…');
          t = setTimeout(() => {
            if (oprit) return;
            const ok = Math.random() > k.gresit;
            emotie(ok ? 'fericit' : 'trist');
            laServit(ok, ok ? 'client mulțumit! 😄' : 'a greșit restul 😕');
            t = setTimeout(pas, 1500);
          }, (k.sec[0] + Math.random() * (k.sec[1] - k.sec[0])) * 1000 - 1500);
        };
        pas();
      },
      opreste: () => {
        oprit = true;
        clearTimeout(t);
      },
    },
  });
  const castig = eu.bun > el.bun;
  try {
    if (castig) {
      const v = victoriiKooli(c);
      localStorage.setItem(`kooli-victorii-${c.id}`, JSON.stringify({ ...v, [`magazin-${niv.id}`]: (v[`magazin-${niv.id}`] || 0) + 1 }));
    }
  } catch {}
  magazinRezultat(c, { cu: 'Kooli', eu, el, persK, reia: () => magazinCuKooli(c, niv), inapoi });
  Kooli.spuneText(castig ? `Bravo, ${c.first_name}! Ai servit mai mulți clienți decât mine!` : eu.bun === el.bun ? 'Egalitate! Suntem amândoi negustori buni!' : 'De data asta am servit eu mai mulți clienți. Mai încercăm?').catch?.(() => {});
}

/** 🌐 Invitația la magazinul în doi: alege „zarul” clienților și îl trimite prietenului. */
async function magazinOnlineInvita(c, prieten, revino = null) {
  const d = await api(`/copii/${c.id}/magazin`);
  if (d.ramas === 0) return gataPeAzi(c);
  const st = await api(`/copii/${c.id}/joc-online`, { spre: prieten.id, joc: 'magazin' });
  await api(`/copii/${c.id}/joc-online/${st.id}/ev`, { date: { tip: 'magazin', seed: Math.floor(Math.random() * 1e9), clasa: d.clasa } });
  st.revino = revino;
  magazinOnline(c, st, d);
}

/** 🌐 Magazinul în doi, online: aceiași clienți pe ambele telefoane, 3 minute. */
async function magazinOnline(c, st, d = null) {
  const cu = st.cu?.first_name || 'prietenul tău';
  const revino = st.revino || (() => comunitate(c, 'prieteni')); // E-06: înapoi de unde a venit
  let dupa = 0;
  let inchis = false;
  let seed = null;
  let clasaLui = null;
  let euPregatit = false;
  let elPregatit = false;
  let pornit = false;
  let elFinal = null;
  let euFinal = null;
  let arataFinal = null;
  let laServitEl = null;
  let raportat = false;
  const pleaca = () => {
    if (inchis) return;
    inchis = true;
    api(`/copii/${c.id}/joc-online/${st.id}/iesire`, {}).catch(() => {});
  };
  const inapoi = () => (pleaca(), revino());
  const trimite = (date) => api(`/copii/${c.id}/joc-online/${st.id}/ev`, { date }).catch(() => {});
  const asteptare = h('p', { class: 'f-sub f-centru' }, st.stare === 'invitat' ? `Am trimis invitația. Îl așteptăm pe ${cu}…` : 'Deschidem magazinele…');
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: inapoi }, '←'), h('div', { class: 'nume' }, `🌐 Magazin cu ${cu}`, h('small', {}, 'Aceiași clienți, 3 minute'))),
    card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🏪'), asteptare, h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi }, 'Renunț')))),
  );
  if (!d) {
    try {
      d = await api(`/copii/${c.id}/magazin`);
    } catch (e) {
      return asteptare.replaceWith(eroare(e.message));
    }
  }
  const fata = st.cu ? avatar(st.cu, 40) : h('span', { class: 'f-tunel-fata' }, '🙂');
  const elFin = () => elFinal || { bun: 0, rau: 0 };
  const raporteaza = () => {
    if (!arataFinal || !euFinal) return;
    const rez = arataFinal(elFin(), elFinal ? '' : `${cu} a ieșit din joc.`);
    if (raportat) return;
    raportat = true;
    const altul = st.eu === 'left' ? 'right' : 'left';
    api(`/copii/${c.id}/joc-online/${st.id}/rezultat`, { castigator: rez > 0 ? st.eu : rez < 0 ? altul : null, scor: { [st.eu]: euFinal.bun, [altul]: elFin().bun } }).catch(() => {});
  };
  const porneste = async () => {
    if (!euPregatit || !elPregatit || pornit || seed == null) return;
    pornit = true;
    const g = Math.min(d.clasa, clasaLui || d.clasa);
    const { eu } = await magazinCursa(c, {
      d, g, seed, cu, fataEl: fata, titlu: `🌐 Magazin cu ${cu}`, iesi: inapoi,
      rival: {
        porneste: (laServit) => {
          laServitEl = laServit;
          laServit(null, inchis ? `${cu} a ieșit` : 'servește…');
        },
        euServit: (ok) => trimite({ tip: 'servit', ok }),
      },
    });
    euFinal = eu;
    await trimite({ tip: 'final', bun: eu.bun, rau: eu.rau });
    arataFinal = magazinRezultat(c, { cu, eu, el: elFin(), asteptam: !elFinal && !inchis, reia: () => (pleaca(), duelAlege(c, st.cu, { n: 5 }, 'joc')), inapoi, inapoiText: '👫 Prietenii' });
    if (elFinal || inchis) raporteaza();
    else setTimeout(() => !raportat && raporteaza(), 8000);
  };
  while (!inchis) {
    let r;
    try {
      r = await api(`/copii/${c.id}/joc-online/${st.id}/ev?dupa=${dupa}`);
    } catch {
      await new Promise((x) => setTimeout(x, 2000));
      continue;
    }
    for (const e of r.ev) {
      dupa = e.n;
      const x = e.date || {};
      if (x.tip === 'magazin') seed = x.seed;
      if (e.cine === st.eu) continue;
      if (x.tip === 'magazin') {
        clasaLui = x.clasa;
        if (!euPregatit) {
          euPregatit = true;
          trimite({ tip: 'pregatit', clasa: d.clasa });
        }
      } else if (x.tip === 'pregatit') {
        clasaLui = x.clasa;
        elPregatit = true;
        if (!euPregatit) {
          euPregatit = true;
          trimite({ tip: 'pregatit', clasa: d.clasa });
        }
      } else if (x.tip === 'servit') laServitEl?.(!!x.ok, x.ok ? 'client mulțumit! 😄' : 'a greșit 😕');
      else if (x.tip === 'final') {
        elFinal = { bun: x.bun || 0, rau: x.rau || 0 };
        laServitEl?.(null, 'a terminat ⏰');
        raporteaza();
      }
      porneste();
    }
    const s = r.stare.stare;
    if (s === 'refuzat' || s === 'expirat' || s === 'anulat') {
      inchis = true;
      asteptare.textContent = s === 'refuzat' ? `${cu} nu poate acum. Încearcă mai târziu! 🙂` : 'Invitația a expirat.';
      break;
    }
    if (s === 'abandonat') {
      inchis = true;
      if (!pornit) asteptare.textContent = `${cu} a ieșit din joc.`;
      else if (!euFinal) laServitEl?.(null, `${cu} a ieșit 🚪`);
      else raporteaza();
      break;
    }
    if (elFinal && euFinal) break;
  }
}

/** 👪 Magazinul cu familia: joc de rol pe același telefon. Pe rând: copilul e vânzătorul, apoi clientul (și verifică restul). */
async function magazinFamilie(c, partener) {
  const inapoi = () => familieCeJucam(c, partener);
  const d = await datMagazinDoi(c, inapoi);
  if (!d) return;
  if (d.ramas === 0) return gataPeAzi(c);
  const D = d.doi;
  const g = d.clasa;
  const raft = raftDoi(D, g);
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c));
  const pn = partener.nume;
  const scor = { vanzator: 0, verificat: 0, parinte: 0 };
  const clientEl = h('div', { class: 'f-mag-client' });
  const zona = h('div', {});
  const titluTura = h('small', {}, '');
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => (ceas.opreste(), inapoi()) }, '←'), h('div', { class: 'nume' }, `🏪 Magazin cu ${pn}`, titluTura), h('div', { class: 'dreapta' }, ceas.pill)),
    card(h('div', { class: 'f-mag-scena mic cofetarie' }, h('div', { class: 'f-mag-copertina' }), h('div', { class: 'f-mag-firma' }, '🏪 Magazinul familiei'), clientEl, h('div', { class: 'f-mag-tejghea' }))),
    card(zona),
  );
  const pas = (ic, text, buton) => new Promise((gata) => zona.replaceChildren(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, ic), h('p', { class: 'f-sub' }, text), h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: gata }, buton)))));
  /** Clientul alege produsele și bancnota cu care plătește. */
  const cumpara = (cine) => new Promise((gata) => {
    clientEl.replaceChildren();
    const cos = new Map();
    const total = () => [...cos.entries()].reduce((a, [i, n]) => a + raft[i].pret * n, 0);
    const cosEl = h('div', { class: 'f-mag-comanda' });
    const plataEl = h('div', {});
    const deseneaza = () => {
      cosEl.replaceChildren(...(cos.size ? [...cos.entries()].map(([i, n]) => h('div', {}, h('span', {}, `${n} × ${raft[i].emoji} ${raft[i].nume}`), h('button', { class: 'btn-mic', title: 'Scoate', onclick: () => (n > 1 ? cos.set(i, n - 1) : cos.delete(i), deseneaza()) }, '−'))) : [h('span', { class: 'f-mic' }, 'Coșul e gol. Atinge produsele de mai sus.')]));
      const t = total();
      const plati = D.plati.filter((b) => b > t).slice(0, 3);
      plataEl.replaceChildren(...(cos.size ? [h('p', { class: 'f-sub f-centru' }, 'Cu ce bancnotă plătești?'), h('div', { class: 'f-mag-casa' }, plati.map((b) => bancnota(b, () => {
        const comanda = [...cos.entries()].map(([i, n]) => ({ emoji: raft[i].emoji, nume: raft[i].nume, pret: raft[i].pret, cant: n }));
        gata({ comanda, total: t, plata: b, rest: b - t, optiuni: varianteTotal(comanda, t, g, Math.random) });
      })))] : []));
    };
    zona.replaceChildren(h('div', { class: 'lume-mina' },
      h('h2', { class: 'f-intrebare' }, `🛍️ ${cine} cumpără`),
      h('div', { class: 'f-mag-raft-doi' }, raft.map((p, i) => h('button', { class: 'f-mag-produs-btn', onclick: (e) => {
        const b = e.currentTarget;
        if (total() + p.pret > D.max_total[g]) return (b.classList.add('scutura'), setTimeout(() => b.classList.remove('scutura'), 500));
        cos.set(i, (cos.get(i) || 0) + 1);
        deseneaza();
      } }, h('span', { class: 'em' }, p.emoji), h('span', { class: 'pret' }, sumaLei(p.pret))))),
      h('p', { class: 'f-mic f-centru' }, '🧺 Coșul:'), cosEl, plataEl));
    deseneaza();
  });
  for (let tura = 0; tura < MAGAZIN_FAMILIE_TURE; tura++) {
    if (!zona.isConnected) return;
    const copilVinde = tura % 2 === 0;
    titluTura.textContent = `Tura ${tura + 1} din ${MAGAZIN_FAMILIE_TURE}: ${copilVinde ? `tu vinzi, ${pn} cumpără` : `${pn} vinde, tu cumperi`}`;
    if (tura === 0) await pas('🛍️', `Tu ești vânzătorul, ${c.first_name}, iar ${pn} e clientul. ${pn} alege ce cumpără și plătește. Tu calculezi cât costă și dai restul. Apoi schimbați rolurile!`, `🛍️ ${pn} cumpără`);
    else if (copilVinde) await pas('🔄', `Schimbăm rolurile! Acum tu vinzi, iar ${pn} cumpără. Dă-i telefonul lui ${pn}.`, `🛍️ ${pn} cumpără`);
    else await pas('🔄', `Schimbăm rolurile! Acum tu ești clientul, ${c.first_name}, iar ${pn} vinde. Alege ce cumperi!`, '🛍️ Cumpăr eu');
    if (!zona.isConnected) return;
    const cos = await cumpara(copilVinde ? pn : c.first_name);
    if (!zona.isConnected) return;
    const x = { ...cos, client: copilVinde ? { emoji: partener.copil ? '🧒' : partener.ic || '🙂', nume: pn } : { emoji: avatar(c, 54), nume: c.first_name } };
    if (copilVinde) {
      await pas('📱', `Gata cumpărăturile! Dă telefonul vânzătorului: ${c.first_name}.`, '🧾 Servesc clientul');
      if (!zona.isConnected) return;
      const { okT, okR } = await servesteClient(c, { zona, clientEl, x, bancnote: D.bancnote[g] });
      if (okT && okR) scor.vanzator++;
      continue;
    }
    await pas('📱', `Dă telefonul vânzătorului: ${pn}. (Pentru ${pn}: poți greși intenționat, ca să vezi dacă ${c.first_name} observă 😉)`, `🧾 ${pn} servește`);
    if (!zona.isConnected) return;
    const r = await servesteClient(c, { zona, clientEl, x, bancnote: D.bancnote[g], fara_corectura: true });
    if (r.okT && r.okR) scor.parinte++;
    // copilul verifică: totalul și restul primit sunt corecte?
    await pas('📱', `Dă telefonul înapoi clientului: ${c.first_name}.`, '🔍 Verific');
    if (!zona.isConnected) return;
    const corect = r.okT && r.okR;
    const verdict = await new Promise((gata) => {
      const b = (t, v) => h('button', { class: 'f-varianta', onclick: () => gata(v) }, t);
      zona.replaceChildren(h('div', { class: 'lume-mina' },
        h('h2', { class: 'f-intrebare' }, `🔍 ${pn} a calculat corect?`),
        h('div', { class: 'f-mag-comanda' }, x.comanda.map((p) => h('div', {}, h('span', {}, `${p.cant} × ${p.emoji} ${p.nume}`), h('span', {}, `${sumaLei(p.pret)} bucata`)))),
        h('p', { class: 'f-sub f-centru' }, `${pn} a zis că totalul e ${sumaLei(r.total)}. Ai plătit cu ${bancnotaText(x.plata)} și ai primit rest ${sumaLei(r.rest)}.`),
        h('div', { class: 'f-variante doua' }, b('✅ Da, e corect', true), b('❌ Nu, a greșit', false))));
    });
    const bine = verdict === corect;
    if (bine) scor.verificat++;
    window.Joc?.sunet?.[bine ? 'ok' : 'gresit']?.();
    await pas(bine ? '🕵️' : '🤔', `${bine ? 'Bravo, ai verificat bine! ' : ''}${corect ? `${pn} a calculat corect: totalul ${sumaLei(x.total)}, restul ${sumaLei(x.rest)}.` : `Totalul corect era ${sumaLei(x.total)}, iar restul corect ${sumaLei(x.rest)}${r.okT ? '' : ` (${pn} a zis ${sumaLei(r.total)})`}${r.okR ? '' : `; ${pn} ți-a dat ${sumaLei(r.rest)}`}.`}`, 'Mai departe');
  }
  if (!zona.isConnected) return;
  ceas.opreste();
  const n = MAGAZIN_FAMILIE_TURE / 2;
  if (scor.vanzator + scor.verificat >= n) confettiSimplu();
  clientEl.replaceChildren();
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: inapoi }, '←'), h('div', { class: 'nume' }, '🏪 Magazinul în doi', h('small', {}, `Tu și ${pn}`))),
    card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🏪'), h('h1', {}, 'Magazinul s-a închis!'),
      h('div', { class: 'f-scor' }, h('span', {}, 'Ca vânzător', h('b', {}, `😄 ${scor.vanzator}/${n}`)), h('span', {}, 'Ai verificat', h('b', {}, `🕵️ ${scor.verificat}/${n}`))),
      h('p', { class: 'f-sub' }, `${pn} a servit corect ${scor.parinte} din ${n} clienți.`),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => magazinFamilie(c, partener) }, '🔁 Încă o dată'), h('button', { class: 'f-btn alb', onclick: inapoi }, 'Înapoi')))),
  );
}

// =================================================================== garderoba
const SLOT_K = { piele: '🙂 Ten', par: '💇 Păr', tricou: '👕 Tricou', cap: '🎩 Cap', fata: '🕶️ Față', spate: '🦋 Spate', efect: '✨ Efecte' };
async function garderoba(c, slot = 'cap') {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/garderoba`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))));
  }
  let tinuta = { ...d.tinuta };
  let proba = null; // obiectul încercat (încă necumpărat)
  const mare = h('div', { class: 'f-garderoba-av' });
  const bani = h('span', { class: 'f-pill bani' });
  const jos = h('div', {});
  const grila = h('div', { class: 'f-obiecte' });
  const eu = (t) => ({ gender: c.gender, level: d.nivel, tinuta: t });
  const salveaza = async (t) => {
    const r = await api(`/copii/${c.id}/garderoba/tinuta`, { tinuta: t }, 'PUT');
    tinuta = r.tinuta;
    c.tinuta = tinuta;
    const x = EU?.copii?.find((k) => k.id === c.id);
    if (x) x.tinuta = tinuta;
  };
  function deseneaza() {
    const t = proba ? { ...tinuta, [proba.slot]: proba.id } : tinuta;
    mare.replaceChildren(avatar(eu(t), 150));
    bani.textContent = `💰 ${d.bani}`;
    if (proba) {
      const lipsa = proba.pret - d.bani;
      const blocat = proba.meserie ? '🏅 Uniforma se câștigă în „De-a meseriile”: fă o tură cu toate sarcinile corecte!' : proba.premium && !d.premium ? '⭐ Nu e deschis încă.' : d.nivel < proba.nivel ? `🔒 Se deblochează la nivelul ${proba.nivel}.` : null;
      jos.replaceChildren(h('div', { class: 'f-cumpara' },
        h('b', {}, proba.nume),
        blocat ? h('p', { class: 'f-mic' }, blocat)
          : lipsa > 0 ? h('p', { class: 'f-mic' }, `Îți mai trebuie ${lipsa} bănuți. Fă o lecție nouă și primești 5! 💰`)
            : h('button', { class: 'btn-mare', onclick: cumpara }, `Cumpără cu 💰 ${proba.pret}`),
        h('button', { class: 'f-btn alb', onclick: () => ((proba = null), deseneaza()) }, 'Renunță')));
    } else jos.replaceChildren(h('p', { class: 'f-mic f-centru' }, 'Atinge un obiect ca să-l încerci. Bănuții îi câștigi din lecțiile noi. 💰'));
    grila.replaceChildren(...d.obiecte.filter((o) => o.slot === slot).map((o) => {
      const purtat = tinuta[o.slot] === o.id;
      const eticheta = purtat ? '✓ Îl porți' : o.are ? 'Al tău' : o.meserie ? '🏅 Meserii' : o.campion ? `🏆 ${o.campion} săpt.` : o.premium && !d.premium ? '⭐ Premium' : d.nivel < o.nivel ? `🔒 Nivelul ${o.nivel}` : `💰 ${o.pret}`;
      return h('button', { class: `f-obiect ${purtat ? 'purtat' : ''} ${proba?.id === o.id ? 'ales' : ''} ${o.are ? 'are' : ''}`, onclick: () => alege(o) },
        avatar(eu({ ...tinuta, [o.slot]: o.id }), 64), h('span', { class: 'n' }, o.nume), h('span', { class: 'p' }, eticheta));
    }));
  }
  async function alege(o) {
    if (!o.are) {
      proba = o;
      return deseneaza();
    }
    proba = null;
    const t = { ...tinuta };
    if (t[o.slot] === o.id && !['piele', 'par'].includes(o.slot)) delete t[o.slot];
    else t[o.slot] = o.id;
    try {
      await salveaza(t);
      deseneaza();
    } catch (e) {
      deseneaza();
      jos.replaceChildren(eroare(e.message));
    }
  }
  async function cumpara() {
    const o = proba;
    try {
      const r = await api(`/copii/${c.id}/garderoba/cumpara`, { obiect: o.id });
      d.bani = r.bani ?? d.bani;
      o.are = true;
      proba = null;
      await salveaza({ ...tinuta, [o.slot]: o.id });
      deseneaza();
      jos.replaceChildren(h('div', { class: 'f-ok' }, `🎉 Ai cumpărat „${o.nume}”!`));
    } catch (e) {
      jos.replaceChildren(eroare(e.message));
    }
  }
  const tabs = h('div', { class: 'f-sloturi' }, d.sloturi.map((k) => h('button', { class: k === slot ? 'ales' : '', onclick: () => garderoba(c, k) }, SLOT_K[k])));
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '👕 Garderoba', h('small', {}, `Nivelul ${d.nivel}`)), h('div', { class: 'dreapta' }, bani)),
    card(mare, jos),
    card(tabs, grila),
  );
  deseneaza();
}

/** O bulă mică sub un buton, cu o explicație (și Kooli o spune cu voce, pentru cei care nu citesc). */
function bulaInfo(btn, text) {
  document.querySelector('.f-bula-info')?.remove();
  const r = btn.getBoundingClientRect();
  const b = h('div', { class: 'f-bula-info', role: 'status', onclick: () => b.remove() }, text);
  b.style.top = `${r.bottom + window.scrollY + 10}px`;
  b.style.left = `${Math.max(10, Math.min(window.innerWidth - 290, r.left + r.width / 2 - 140))}px`;
  document.body.append(b);
  Kooli.spuneText(text).catch(() => {});
  setTimeout(() => b.remove(), 6000);
}
/**
 * Accesibilitatea copilului (aleasă de părinte în ⚙️ Setări): scris pentru dislexie, contrast mare, voce mai lentă.
 * Se aplică pe <html> și se ține minte pe dispozitiv, ca s-o folosească și lecția animată și jocurile.
 */
function aplicaAccesibilitate(c) {
  const st = c?.setari || {};
  const perechi = [['je:dislexie', 'scris-dislexie', st.dislexie], ['je:contrast', 'contrast-mare', st.contrast], ['je:voce-lenta', 'voce-lenta', st.voce_lenta]];
  for (const [cheie, clasa, pornit] of perechi) {
    document.documentElement.classList.toggle(clasa, !!pornit);
    try {
      if (pornit) localStorage.setItem(cheie, '1');
      else localStorage.removeItem(cheie);
    } catch {}
  }
}

async function acasa(c, mesaj, deschideLectia = null, nivel = null) {
  pazesteProfilul(c); // 📱 profilul copilului: pe un singur dispozitiv o dată
  // 🎈 ieșirea dintr-un joc deschis de pe tabla joacei libere: înapoi pe tablă (cu minutele rămase)
  if (jlSes?.copil === c.id && !mesaj && !deschideLectia) return joacaLiberaEcran(c);
  jlInchide();
  aplicaAccesibilitate(c);
  delete inapoiLa[c.id];
  ascultaDueluri(c);
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    [d] = await Promise.all([drumul(c), incarcaCufar(c)]);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' },
      h('button', { class: 'f-btn', onclick: () => acasa(c, mesaj, deschideLectia, nivel) }, '🔄 Încearcă din nou'),
      h('button', { class: 'f-btn alb', onclick: cineInvata }, '← Înapoi'))));
  }
  c.noapte = d.noapte || null;
  c.ramas = d.ramas; // 0 = s-a terminat timpul de azi: și poveștile, muzeul sau animăluțele așteaptă până mâine
  if (c.noapte) return ecranNoapte(c);
  // venim din lecția animată: direct la exercițiile lecției
  if (deschideLectia && d.ramas !== 0) {
    for (const m of d.materii)
      for (const u of m.unitati) {
        const l = u.lectii.find((x) => x.id === deschideLectia);
        if (l && !l.blocata) return (materieAleasa[c.id] = m.subject), lectie(c, l, m, nivel);
      }
  }
  if (d.offline) mesaj = h('div', {}, h('div', { class: 'f-ok galben' }, '📴 Fără internet acum. Poți face lecțiile deja deschise; rezultatele se trimit singure când revine conexiunea.'), mesaj || null);
  c.level = d.elev.level;
  c.tinuta = d.elev.tinuta;
  aduModuleleTarzii(); // poveștile, muzeul, atelierul: în liniște, după ce apare drumul
  api(`/copii/${c.id}/fise`).then((f) => {
    const n = f.fise.filter((x) => !x.facuta && x.deschisa).length;
    c.fise_noi = n;
    const b = document.querySelector('button[title="Fișele mele"]');
    if (b) b.replaceChildren('📝', n ? h('b', { class: 'f-nr' }, n) : '');
  }).catch(() => {});
  // ⭐ = timp nelimitat azi (Premium sau, până la lansare, fără limită): la atingere, Kooli explică
  const nelimitat = d.premium ? 'Ai Premium: înveți și te joci cât vrei, fără limită de timp!' : 'Azi nu ai limită de timp: înveți și te joci cât vrei!';
  const timp = d.ramas == null
    ? h('button', { class: 'f-pill premium', title: nelimitat, onclick: (e) => bulaInfo(e.currentTarget, `⭐ ${nelimitat}`) }, '⭐')
    : h('button', { class: `f-pill timp ${d.ramas < 180 ? 'putin' : ''}`, title: 'Timp rămas azi', onclick: (e) => bulaInfo(e.currentTarget, `⏱️ Mai ai azi ${min(d.ramas)} minute de învățat și de joacă.`) }, `⏱️ ${min(d.ramas)} min`);
  pagina(
    h('div', { class: 'f-bara' },
      h('button', { class: 'f-av-btn', title: 'Garderoba', onclick: () => garderoba(c) }, avatar(d.elev, 40), h('span', { class: 'f-av-semn' }, '👕')),
      h('div', { class: 'nume' }, d.elev.first_name, h('small', {}, h('span', { style: { whiteSpace: 'nowrap' } }, `Nivelul ${d.elev.level}`), ' · ', h('span', { style: { whiteSpace: 'nowrap' } }, `💰 ${d.elev.coins ?? 0}`), d.saptamana ? [' · ', h('span', { role: 'button', tabindex: 0, class: 'f-tinta-info', style: { whiteSpace: 'nowrap' }, title: tintaText(d.saptamana), onclick: (e) => bulaInfo(e.currentTarget, tintaText(d.saptamana)) }, `🔥 ${Math.min(d.saptamana.zile, d.saptamana.tinta)}/${d.saptamana.tinta}`)] : null)),
      h('div', { class: 'dreapta' }, timp, h('button', { class: 'btn-mic', title: 'Fișele mele', onclick: () => fiseEcran(c) }, '📝', c.fise_noi ? h('b', { class: 'f-nr' }, c.fise_noi) : null), h('button', { class: 'btn-mic', title: 'Picturile mele', onclick: () => galerieDesene(c) }, '🎨'), h('button', { class: 'btn-mic', title: 'Recordul și prietenii', onclick: () => comunitate(c) }, '👫', c.comunitate_noi ? h('b', { class: 'f-nr' }, c.comunitate_noi) : null), h('button', { class: 'btn-mic', title: 'Schimbă profilul', onclick: cineInvata }, '👥'))),
    mesaj || null,
    // timpul de azi s-a terminat: „Gata pe azi” (cu oferta de timp câștigat) e primul lucru pe care îl vede
    d.ramas === 0 ? gataPeAzi(c, true) : null,
    d.promisiune && !d.offline ? promisiuneCopil(c, d.promisiune) : null,
    d.exerseaza && !d.offline ? cardExerseaza(c, d) : null,
    d.stiai && !d.offline ? cardStiaiAzi(c, d.stiai, { api, laMaterie: d.materii.some((m) => m.subject === 'stiai') ? () => ((materieAleasa[c.id] = 'stiai'), acasa(c)) : null }) : null,
    bannerConcurs(c),
    jocuriCard(c),
    cardRecapitulare(c, d),
    cardEn(c, d),
    cardProvocare(c, d),
    h('section', { class: `f-card${d.ramas === 0 ? ' f-estompat' : ''}` }, hartaEl(h, d, {
      mod: 'elev',
      drum: true,
      materie: materieAleasa[c.id],
      onLectie: (l, m) => ((materieAleasa[c.id] = m.subject), lectie(c, l, m)),
      onAnimata: (l, m, nivel) => ((materieAleasa[c.id] = m.subject), location.assign(`/lectie-animata.html?l=${l.animata.id}&copil=${c.id}${l.doarAnimata ? '' : `&apoi=${encodeURIComponent(l.id)}`}${nivel ? `&nivel=${nivel}` : ''}`)),
      onSari: (m, ui, u) => ((materieAleasa[c.id] = m.subject), sari(c, m, ui, u)),
      onTest: (m, u) => ((materieAleasa[c.id] = m.subject), testUnitate(c, m, u)),
    })),
    Kooli.colt(c, 'acasa'),
  );
  // întrebările lecțiilor se descarcă în fundal, ca lecția să pornească imediat (nu pe date mobile economice)
  if (!d.offline && d.ramas !== 0 && !navigator.connection?.saveData) preincarcaMotor(c.grade);
  // ne ducem la lecția de acum; la prima intrare, Kooli face turul (altfel, o dată pe zi: „Bine ai revenit!”)
  if (!d.offline) avertismentTimp(c, d.ramas);
  setTimeout(async () => {
    if (d.ramas !== 0) document.querySelector('.harta-nod.aici')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    if (c.ziua_azi) await laMultiAni(c); // 🎂 de ziua lui: întâi „La mulți ani!”, apoi restul
    if (!d.offline) Kooli.laAcasa(c, { jocuri: document.querySelector('.f-jocuri'), steluta: document.querySelector('.harta-nod.aici') });
  }, 150);
  // un joc nou descoperit după lecții: îl arătăm o singură dată
  if (cufar[c.id]?.nou?.length && !d.offline) setTimeout(() => document.querySelector('.f-jocuri') && !document.querySelector('.f-descoperire') && descoperireNoua(c), 1200); // doar dacă e încă pe ecranul de acasă
}

/** 🎯 De exersat azi: unitatea trimisă de părinte din Harta mea. */
function cardExerseaza(c, d) {
  const x = d.exerseaza;
  const m = d.materii.find((y) => y.subject === x.materie);
  const u = m?.unitati.find((y) => y.titlu === x.unitate);
  const l = u?.lectii.find((y) => y.id === x.lectie);
  if (!m || !u) return null;
  const porneste = () => {
    materieAleasa[c.id] = m.subject;
    if (x.test || !l) return testUnitate(c, m, u);
    if (l.doarAnimata) return location.assign(`/lectie-animata.html?l=${l.animata.id}&copil=${c.id}`);
    return lectie(c, l, m);
  };
  return h('section', { class: 'f-card f-exerseaza' },
    h('div', { class: 'ic' }, '🎯'),
    h('div', { class: 'txt' }, h('b', {}, 'De exersat azi'), h('div', {}, `Mama sau tata te roagă să mai exersezi „${u.titlu}” (${m.nume}).`), l && !x.test ? h('small', {}, `Începem cu: ${l.titlu}`) : h('small', {}, 'Dă testul unității!')),
    h('button', { class: 'btn-mare', onclick: porneste }, '▶ Exersează'));
}

/** Limita pe zi a copilului, în secunde (null = fără limită); serverul o trimite ca limita_sec (pusă de părinte sau a contului). */
function limitaCopil(c, p = EU?.parinte) {
  if (c?.limita_sec !== undefined) return c.limita_sec;
  return (c?.premium ?? p?.premium) ? null : EU?.limita ?? null;
}
/** O bulă blândă, sus pe ecran, fără voce (doar text și un sunet scurt). */
function bulaTimp(text) {
  document.querySelector('.f-bula-timp')?.remove();
  const b = h('div', { class: 'f-bula-info f-bula-timp', role: 'status', onclick: () => b.remove() }, text);
  b.style.cssText = 'position:fixed;top:72px;left:50%;transform:translateX(-50%);';
  document.body.append(b);
  window.Joc?.sunet?.pop?.();
  setTimeout(() => b.remove(), 8000);
}
/** Cu 2 minute înainte de final (A5): o dată pe zi, pe copil, un avertisment prietenos, fără grabă. */
function avertismentTimp(c, ramas) {
  if (ramas == null || ramas <= 0 || ramas > 120 || !c?.id) return;
  const cheie = `je:avert-timp:${c.id}`;
  const azi = new Date().toLocaleDateString('en-CA');
  try {
    if (localStorage.getItem(cheie) === azi) return;
    localStorage.setItem(cheie, azi);
  } catch {}
  bulaTimp('Mai ai timp de vreo 2 întrebări. Termină liniștit ce ai început! ⏳');
}
/**
 * ⭐ Când s-au terminat minutele planului gratuit (cerut de Flavian, 27.12.2026): „Vrei să petreci mai mult timp în
 * sKOOLplay?”. Doar dacă limita e a planului (nu pusă de părinte) și familia nu are Premium; o dată pe zi, pe copil.
 * Copilul nu alege nimic singur: butonul deschide zona părinților (cu PIN), la cardul planului.
 */
function ferestraPremium(c) {
  if (!c?.id || c.setari?.limita_min != null || (c.premium ?? EU?.parinte?.premium) || document.querySelector('.f-descoperire')) return;
  const cheie = `je:premium-gata:${c.id}`;
  const azi = new Date().toLocaleDateString('en-CA');
  try {
    if (localStorage.getItem(cheie) === azi) return;
    localStorage.setItem(cheie, azi);
  } catch {}
  const strat = h('div', { class: 'f-descoperire f-premium-gata', role: 'dialog', 'aria-label': 'Mai mult timp cu Premium' });
  const inchide = () => strat.remove();
  const minute = EU?.limita ? min(EU.limita) : 10;
  strat.append(h('div', { class: 'f-descoperire-in' },
    h('div', { class: 'f-descoperire-raze' }),
    h('div', { class: 'ic' }, '⭐'),
    h('h2', {}, 'Vrei să petreci mai mult timp în sKOOLplay?'),
    h('p', {}, `Azi ai folosit cele ${minute} minute gratuite. Cu pachetul ⭐ Premium poți învăța și te poți juca cât vrei, în fiecare zi.`),
    h('small', {}, 'Premium îl alege mama sau tata, în zona părinților.'),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => (inchide(), carligPremium('timp_gata', 'apasat'), cerePinDacaTrebuie(laPlanulFamiliei)) }, '👪 Da! Cheamă un părinte'),
      h('button', { class: 'f-btn alb', onclick: inchide }, 'Nu acum'))));
  document.body.append(strat);
  carligPremium('timp_gata'); // 📊 oferta văzută (statisticile platformei)
}
/** Zona părinților, cu cardul „⭐ Planul dumneavoastră” adus în ecran. */
async function laPlanulFamiliei() {
  await zonaParinte();
  setTimeout(() => document.getElementById('f-planul')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250);
}
function gataPeAzi(c, mic) {
  // 🎈 s-au terminat minutele de joacă liberă (jocul își face curățenia și ajunge aici): „Gata joaca pe azi!”
  if (!mic && jlSes?.gata && jlSes.copil === c?.id) {
    const fel = jlSes.gata;
    jlInchide();
    if (fel === 'joaca') return jlModul().then((M) => M.gataJoaca(c, jlUnelte()));
  }
  if (c?.noapte && !mic) return ecranNoapte(c);
  // poate că tocmai a venit ora de culcare (în timpul unui joc): verificăm și, dacă da, arătăm „Noapte bună”
  if (c?.id && !mic) api(`/copii/${c.id}/noapte`).then((r) => { if (r.noapte) (c.noapte = r.noapte), ecranNoapte(c); }).catch(() => {});
  // s-au terminat minutele planului gratuit: o fereastră cu Premium, o dată pe zi (decizia lui Flavian, 27.12.2026)
  ferestraPremium(c);
  const continut = [
    h('div', { class: 'f-luna' }, '🌙'),
    h('h1', {}, 'Gata pe azi!'),
    h('p', { class: 'f-sub' }, 'Ai lucrat frumos azi! Ne vedem mâine 🌙'),
    h('div', { class: 'f-mic' }, h('p', {}, 'Până mâine, poți încerca și ceva fără ecran:'),
      h('p', {}, '🗣️ Povestește-i cuiva ce ai învățat azi.'),
      h('p', {}, '🖍️ Desenează pe o foaie ce ți-a plăcut cel mai mult.')),
  ];
  // timpul câștigat cu întrebări: doar dacă l-a pornit părintele
  const bonus = h('div', {});
  if (c?.id) api(`/copii/${c.id}/timp-bonus`).then((b) => { if (b.poate) bonus.replaceChildren(ofertaTimpBonus(c, b)); }).catch(() => {});
  continut.splice(3, 0, bonus);
  if (mic) return card(...continut);
  pagina(card(...continut, h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => acasa(c) }, '🗺️ Vezi drumul'), h('button', { class: 'f-btn alb', onclick: cineInvata }, '👥 Profiluri'))));
}
// 🌙 Ora de culcare (aleasă de părinte): aplicația copilului se închide până dimineață
const ORE_CUVINTE = ['douăsprezece', 'unu', 'două', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece', 'unsprezece'];
/** „07:30” → „7:30” (pe ecran) și „ora șapte și jumătate” (pentru voce). */
const oraScrisa = (t) => t.replace(/^0/, '');
function oraRostita(t) {
  const [hh, mm] = t.split(':').map(Number);
  const ora = `ora ${ORE_CUVINTE[hh % 12]}`;
  return mm === 0 ? ora : mm === 30 ? `${ora} și jumătate` : mm === 15 ? `${ora} și un sfert` : `${ora} și ${mm} de minute`;
}
const kooliDoarme = (c) => imgEmotie(Kooli.personajKooli(c), 'doarme', 150);

function ecranNoapte(c) {
  document.querySelector('.f-premium-gata')?.remove(); // la ora de culcare nu mai propunem nimic
  const n = c.noapte;
  const ramase = Math.max(0, (n.max_povesti ?? 0) - (n.povesti ?? 0));
  const stele = h('div', { class: 'f-noapte-stele', 'aria-hidden': 'true' }, ...Array.from({ length: 14 }, (_, i) => h('span', { style: { left: `${(i * 37) % 100}%`, top: `${(i * 23) % 22}%`, animationDelay: `${(i % 5) * 0.6}s` } }, i % 3 ? '✦' : '⭐')));
  pagina(h('div', { class: 'f-noapte' }, stele,
    h('div', { class: 'f-noapte-kooli' }, kooliDoarme(c), h('span', { class: 'zzz' }, 'Z', h('small', {}, 'z'), h('small', {}, 'z'))),
    h('h1', {}, `Noapte bună, ${c.first_name}! 🌙`),
    h('p', {}, `E ora de culcare. Și eu mă duc la somn! Ne vedem mâine dimineață, de la ora ${oraScrisa(n.trezire)}.`),
    ramase > 0
      ? h('div', { class: 'f-noapte-povesti' },
        h('button', { class: 'btn-mare', onclick: () => modul('povesti').then((P) => P.noapteBunaCopil(ctxNoapteCopil(c), c, ramase)) }, '📖 Ascultă o poveste de noapte bună'),
        h('small', {}, ramase === n.max_povesti ? `Poți asculta până la ${n.max_povesti} povești în seara asta.` : ramase === 1 ? 'Mai poți asculta o poveste în seara asta.' : `Mai poți asculta ${ramase} povești în seara asta.`))
      : h('p', { class: 'f-noapte-povesti' }, '📚 Ai ascultat poveștile din seara asta. Somn ușor!'),
    h('div', { class: 'f-noapte-idei' },
      h('p', {}, '🗣️ Spune-i mamei sau tatălui ce ți-a plăcut azi.'),
      h('p', {}, '🧸 Pregătește-ți ghiozdanul și hainele pentru mâine.')),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: cineInvata }, '👥 Profiluri'))));
  const cheie = `noapte-spus-${c.id}-${new Date().toDateString()}`;
  if (!localStorage.getItem(cheie)) {
    localStorage.setItem(cheie, '1');
    Kooli.spuneText(`Noapte bună, ${c.first_name}! E ora de culcare. Ne vedem mâine dimineață, de la ${oraRostita(n.trezire)}.`).catch?.(() => {});
  }
}

const ofertaTimpBonus = (c, b) => h('div', { class: 'f-bonus-oferta' },
  h('div', { class: 'ic' }, '🎯'),
  h('div', {}, h('b', {}, `Mai vrei ${b.minute} minute?`), h('small', {}, `Răspunde bine la ${b.prag} din ${b.n} întrebări și le câștigi!${b.castigate ? ` (azi ai câștigat deja ${b.min_castigate} min)` : ''}`)),
  h('button', { class: 'f-btn', onclick: () => timpBonus(c) }, 'Încerc! 💪'));

// setul de 5 întrebări pentru timp în plus: răspunsurile se verifică pe server, la final
async function timpBonus(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let set;
  try {
    set = await api(`/copii/${c.id}/timp-bonus`, {});
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => gataPeAzi(c) }, '← Înapoi'))));
  }
  const ales = [];
  const arata = (i) => {
    const q = set.intrebari[i];
    let cardQ = null;
    let gata = false;
    const alege = (n, btn) => {
      if (gata) return;
      gata = true;
      Kooli.cititor.opreste();
      btn.classList.add('ales');
      ales[i] = n;
      setTimeout(() => (i + 1 < set.intrebari.length ? arata(i + 1) : trimite()), 450);
    };
    const variante = q.choices.map((t, n) => h('button', { class: 'f-varianta', onclick: (e) => alege(n, e.currentTarget) }, t));
    pagina(
      h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, `🎯 Timp în plus`, h('small', {}, `întrebarea ${i + 1} din ${set.intrebari.length} · ai nevoie de ${set.prag} corecte`)),
        h('div', { class: 'dreapta' }, h('div', { class: 'f-puncte' }, ...set.intrebari.map((_, k) => h('span', { class: k < i ? 'facut' : k === i ? 'acum' : '' }))))),
      (cardQ = card(kooliCiteste(c, q, () => cardQ), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q),
        h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante))),
    );
  };
  const trimite = async () => {
    pagina(card(h('p', { class: 'f-centru' }, 'Verificăm… 🤔')));
    let r;
    try {
      r = await api(`/copii/${c.id}/timp-bonus/${set.id}`, { raspunsuri: ales });
    } catch (e) {
      return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => gataPeAzi(c) }, '← Înapoi'))));
    }
    c.ramas = r.ramas;
    if (r.trecut) confettiSimplu();
    const lista = h('div', { class: 'f-bonus-lista' }, ...set.intrebari.map((q, k) => h('div', { class: r.bine[k] ? 'bine' : 'rau' },
      h('span', {}, r.bine[k] ? '✅' : '❌'), h('span', {}, q.prompt, r.bine[k] ? null : h('small', {}, `Corect: ${q.choices[r.corect[k]]}`)))));
    pagina(card(
      h('div', { class: 'f-luna' }, r.trecut ? '🎉' : '💪'),
      h('h1', {}, r.trecut ? `Ai câștigat ${r.minute} minute!` : `${r.corecte} din ${r.total}. Aproape!`),
      h('p', { class: 'f-sub' }, r.trecut ? 'Timpul e al tău. Spor la joacă și la învățat!' : `Îți trebuiau ${r.trebuie} corecte. ${r.stare.poate ? 'Mai încearcă un set!' : 'Ne vedem mâine!'}`),
      lista,
      h('div', { class: 'f-rand-btn' },
        r.trecut ? h('button', { class: 'f-btn', onclick: () => acasa(c) }, '▶️ Continuă') : r.stare.poate ? h('button', { class: 'f-btn', onclick: () => timpBonus(c) }, '🔁 Alt set') : null,
        h('button', { class: 'f-btn alb', onclick: () => (r.trecut ? cineInvata() : gataPeAzi(c)) }, r.trecut ? '👥 Profiluri' : '← Înapoi'))));
  };
  arata(0);
}

// =================================================================== întrebările
let motor = null;
// „Știai că?” pe clase (≈ 65 KB fiecare): se încarcă doar clasa copilului, după motor
const stiaiIncarcat = new Map();
function incarcaMotor(clasa) {
  const g = Number(clasa);
  if (!Number.isInteger(g) || g < 0 || g > 4) return motorDeBaza();
  if (!stiaiIncarcat.has(g)) {
    const p = motorDeBaza().then(() => new Promise((ok, nu) => {
      const s = document.createElement('script');
      s.src = `/games/shared/lectii-stiai-${g}.js`;
      s.onload = ok;
      s.onerror = () => nu(new Error('Nu am putut încărca întrebările. Verifică internetul.'));
      document.head.append(s);
    }));
    stiaiIncarcat.set(g, p.catch((e) => { stiaiIncarcat.delete(g); throw e; }));
  }
  return stiaiIncarcat.get(g);
}
// după ce s-a desenat drumul, motorul se descarcă în liniște: lecția pornește apoi fără așteptare
function preincarcaMotor(clasa) {
  const porneste = () => incarcaMotor(clasa).catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(porneste, { timeout: 4000 });
  else setTimeout(porneste, 1500);
}
function motorDeBaza() {
  if (motor) return motor;
  // toate deodată (se descarcă în paralel), dar cu async = false: se execută tot în ordinea din listă
  const una = (f) =>
    new Promise((ok, nu) => {
      const s = document.createElement('script');
      s.src = `/games/shared/${f}.js`;
      s.async = false;
      s.onload = ok;
      s.onerror = () => nu(new Error('Nu am putut încărca întrebările. Verifică internetul.'));
      document.head.append(s);
    });
  motor = Promise.all(SCRIPTURI.map(una)).catch((e) => {
    motor = null;
    throw e;
  });
  return motor;
}

/** count întrebări din lecțiile date, fără repetări (pe rând din fiecare lecție).
 * nivel (după o lecție animată cu două variante): 'baza' → doar întrebări simple (ca la recapitulare);
 * 'complet' / 'integral' → amestec: una obișnuită, una mai grea. Fără nivel: ca până acum. */
/** Băncile de întrebări ale lecțiilor din programă (drumul I–IV), aduse înainte de exerciții. */
async function bancile(ids) {
  try {
    await window.JOCURI_BANCA_LECTII?.pregateste((ids || []).filter(Boolean));
  } catch {
    /* fără internet: lecțiile din catalog merg oricum */
  }
}

function genereaza(lectiiIds, count, rng = Math.random, nivel = null) {
  const L = window.JOCURI_LECTII;
  const lectii = lectiiIds.map((id) => L.gaseste(id)).filter(Boolean);
  const out = [];
  if (!lectii.length) return out;
  const vazute = new Set();
  for (let k = 0; out.length < count && k < count * 6; k++) {
    const l = lectii[k % lectii.length];
    const fa = (r = rng) => (nivel === 'baza' ? L.exercitiu(l, r, true) : nivel === 'complet' || nivel === 'integral' ? L.exercitiu(l, r, false, k % 2 === 1) : L.exercitiu(l, r));
    // dintre câteva variante, cea pe care Kooli o poate citi toată cu vocea înregistrată (doar la întâmplare:
    // o fișă cu rng fix trebuie să iasă la fel de fiecare dată)
    const ex = rng === Math.random && window.JOCURI_VOCE ? window.JOCURI_VOCE.alege(fa, 15, (x) => !vazute.has(x.prompt + (x.visual || ''))) : fa();
    if (!ex) continue; // banca lecției nu e aici (fără internet)
    const cheie = ex.prompt + (ex.visual || '');
    if (vazute.has(cheie) && k < count * 4) continue;
    vazute.add(cheie);
    out.push(ex);
  }
  return out;
}

/**
 * Întrebările din jocurile familiei (Mina, traseul, animăluțele, magazinul, concursul): 🔊 ca s-o citească Kooli
 * (din nou), iar copiilor care încă nu citesc, Kooli o citește singur, cu variantele luminate pe rând.
 * nod() = întrebarea afișată (se face după buton).
 */
function kooliCiteste(c, q, nod) {
  const ex = { subject: q.subject, visual: q.rostit ? null : q.visual, prompt: q.rostit || q.prompt, choices: q.choices || [] }; // rostit: cum se spune (fără emoji)
  const citeste = () => {
    const n = nod();
    if (n?.isConnected) Kooli.cititor.citeste(ex, n);
  };
  if (c && !Kooli.citesteSingur(c)) setTimeout(citeste, 400);
  return h('button', { class: 'f-citeste', type: 'button', title: 'Kooli citește întrebarea', 'aria-label': 'Kooli citește întrebarea', onclick: (e) => (e.stopPropagation(), citeste()) }, '🔊');
}

// C1: întrebările la care copilul scrie singur răspunsul (număr natural; nu „care dintre…”, unde contează variantele)
const seScrie = (ex) => !ex.potrivire && !ex.piese && Array.isArray(ex.choices) && raspunsNumeric(ex.choices[ex.correctIndex]) && !/dintre|alege|variant/i.test(ex.prompt);
const rasp = (n, unul, multe) => (n === 1 ? unul : `${n} ${multe}`);

/** 🧩 „Mai puține variante” (profilul de sprijin): pe ecran cel mult 3 variante, printre ele mereu cea corectă. */
const pePlaculLui = (c, ex) => (c?.setari?.variante_putine ? maiPutine(ex) : ex);

/** Întrebarea la care copilul scrie răspunsul cu tastatura de numere (în loc să aleagă o variantă). */
function intrebareScrisa(ex, laRaspuns) {
  const corect = ex.choices[ex.correctIndex];
  const nod = h('div', { class: 'intrebare scrisa' },
    ex.topic ? h('div', { class: 'materie' }, ex.topic) : null,
    ex.revine ? h('div', { class: 'revine' }, '🔁 Revine o întrebare greșită') : null,
    ex.visual ? h('div', { class: 'vizual' }, ex.visual) : null,
    h('div', { class: `enunt ${ex.prompt.length > 70 ? 'lung' : ex.prompt.length > 40 ? 'mediu' : ''}` }, ex.prompt),
    h('div', { class: 'f-scrie' }, '✍️ Scrie răspunsul'));
  const t = tastaturaNumere({
    corect,
    laRaspuns(bine, scris) {
      nod.classList.add('raspuns-dat');
      if (ex.explicatie) nod.append(h('div', { class: 'explicatie' }, '💡 ', ex.explicatie));
      laRaspuns(bine, scris);
    },
  });
  nod.append(t);
  nod.ex = ex;
  setTimeout(() => t.isConnected && t.focus({ preventScroll: true }), 50);
  return nod;
}

/** B4: lauda care spune ce a făcut bine copilul (sau, la greșeală, răspunsul bun, spus blând). */
function laudaRaspuns({ corect, ex, scris, reparat, serie, k }) {
  if (!corect) return `Nu-i nimic! Răspunsul bun este ${ex.choices[ex.correctIndex]}. Acum știi! 🌱`;
  if (reparat) return ex.deTipul ? 'Ai reparat greșeala de adineauri! 🔧' : 'Ai reparat o greșeală de data trecută! 🔧';
  if (serie === 3) return 'Trei la rând! 🔥';
  if (serie === 5) return 'Cinci la rând! Ce atent ești! 🔥';
  if (serie === 10) return 'Zece la rând! 🏆';
  if (scris != null) return 'Ai scris singur răspunsul! ✍️';
  return k % 2 ? 'Ai gândit bine! ⭐' : 'Corect din prima! ⭐';
}

/**
 * Arată întrebările una câte una; la final cheamă gata(raspunsuri, secunde, info).
 * opt (drumul de lecții și recapitularea):
 *  - scrie: la întrebările cu răspuns număr natural, cam una din trei se scrie la tastatură (niciodată prima);
 *  - lauda: după fiecare răspuns, o frază scurtă despre ce a făcut bine copilul; la greșeală, răspunsul bun, blând;
 *  - greseli: enunțurile greșite data trecută (ca în Joc.inregistrare) → „Ai reparat o greșeală!”.
 * info = { scrise, serieMax, reparate, gresite: [exercițiile greșite] }
 */
function intrebari(titlu, lista, gata, iesire, c = null, opt = {}) {
  const J = window.Joc;
  const raspunsuri = [];
  const info = { scrise: 0, serieMax: 0, reparate: 0, gresite: [] };
  const greseli = new Set(opt.greseli || []);
  let serie = 0;
  let numerice = 0;
  const start = Date.now();
  let i = 0;
  const progres = h('div', { class: 'f-progres' });
  const zona = h('div', { class: 'f-zona' });
  const deseneazaProgres = () => progres.replaceChildren(h('span', {}, `${Math.min(i + 1, lista.length)} / ${lista.length}`), h('div', { class: 'bara-p' }, h('span', { style: { width: `${(100 * i) / lista.length}%` } })), h('span', {}, `⭐ ${raspunsuri.filter((r) => r.correct).length}`));
  // copiilor care încă nu citesc (sau citesc încet), Kooli le citește fiecare întrebare
  const citimNoi = c && !Kooli.citesteSingur(c);
  pagina(h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, titlu), h('div', { class: 'dreapta' }, c ? Kooli.colt(c, 'lectie', { inBara: true }) : null, J.butonEcranMare(), h('button', { class: 'btn-mic', onclick: async () => (await intreaba('Ieși din lecție? Ce ai răspuns acum nu se păstrează.', { da: 'Da, ies', nu: 'Rămân' })) && (J.opresteVocea(), iesire()) }, '✖'))), card(progres, zona));
  app.firstChild.classList.add('lectie');
  function dupaRaspuns(ex, corect, scris = null) {
    const rec = J.inregistrare(ex, corect);
    if (scris != null) rec.scris = scris;
    if (ex.revine) rec.revine = true;
    raspunsuri.push(rec);
    corect ? J.sunet.ok() : J.sunet.gresit();
    serie = corect ? serie + 1 : 0;
    info.serieMax = Math.max(info.serieMax, serie);
    if (!corect) info.gresite.push(ex);
    const reparat = corect && !!(ex.revine || ex.deTipul || greseli.has(rec.prompt));
    if (reparat) info.reparate++;
    if (corect && scris != null) info.scrise++;
    i++;
    deseneazaProgres();
    if (opt.lauda) zona.append(h('div', { class: `f-lauda ${corect ? 'bine' : 'bland'}`, role: 'status' }, laudaRaspuns({ corect, ex, scris, reparat, serie, k: i })));
    // 🎤 „Repetă după mine”, la cuvintele din limbile străine (doar exercițiu: nu schimbă scorul)
    const repeta = repetaDupaMine(c, ex);
    if (repeta) zona.append(repeta);
    const b = h('button', { class: 'btn-mare urmatoarea', onclick: urmatoarea }, i >= lista.length ? 'Gata! ✔' : 'Următoarea ▶');
    zona.append(b);
    b.focus({ preventScroll: true });
    // pe telefonul ținut orizontal butonul poate fi sub marginea ecranului: îl aducem în vedere
    requestAnimationFrame(() => b.isConnected && b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }
  function urmatoarea() {
    deseneazaProgres();
    if (i >= lista.length) return (J.opresteVocea(), gata(raspunsuri, Math.round((Date.now() - start) / 1000), info));
    const ex = lista[i];
    // C1: cam una din trei întrebări cu răspuns număr se scrie (deterministic: a 1-a, a 4-a, a 7-a… după prima întrebare)
    const scrisa = opt.scrie && i > 0 && seScrie(ex) && numerice++ % 3 === 0;
    const nod = scrisa
      ? intrebareScrisa(ex, (bine, scris) => dupaRaspuns(ex, bine, scris))
      : J.raspunsuri(pePlaculLui(c, ex), { taste: ['1', '2', '3', '4'], onRaspuns: (corect) => dupaRaspuns(ex, corect) });
    zona.replaceChildren(nod);
    faraAtingereDubla(nod);
    if (citimNoi) setTimeout(() => nod.isConnected && !nod.classList.contains('raspuns-dat') && J.citeste(scrisa ? { ...ex, choices: [] } : nod.ex || pePlaculLui(c, ex), nod), 350);
  }
  urmatoarea();
}
// ------------------------------------------------------------------- 🎤 Repetă după mine (limbile străine)
// După răspuns, copilul poate spune cuvântul străin la microfon: îi spunem dacă l-a pronunțat bine (cel mult 3
// încercări, fără nicio penalizare). Vocea copilului e recunoscută DOAR pe dispozitiv (repeta-microfon.mjs): nu se
// înregistrează, nu se salvează și nu se trimite nicăieri. Dacă dispozitivul nu poate asculta local, panoul nu apare.
// Părintele îl poate opri din ⚙️ Setări („🎤 Repetarea la microfon”); implicit e pornit.
const LIMBI_STRAINE = new Set(['engleza', 'franceza', 'germana', 'spaniola', 'italiana']);
/** Limba străină a exercițiului: „limba modernă” din programă e limba din banca lecției (de obicei engleza). */
async function limbaExercitiului(ex) {
  if (LIMBI_STRAINE.has(ex.subject)) return ex.subject;
  if (ex.subject !== 'limba-moderna') return null;
  const ix = await window.JOCURI_BANCA_LECTII?.cereIndex?.().catch(() => null);
  const m = ex.banca && ix?.lectii?.[ex.banca]?.[1];
  return LIMBI_STRAINE.has(m) ? m : 'engleza';
}
function repetaDupaMine(c, ex) {
  if (!c || c.setari?.microfon === false || !ex || ex.potrivire || !(LIMBI_STRAINE.has(ex.subject) || ex.subject === 'limba-moderna')) return null;
  if (!window.SpeechRecognition && !window.webkitSpeechRecognition) return null;
  const loc = h('div', { class: 'f-repeta-loc' });
  Promise.all([import('./pronuntie.mjs'), import('./repeta-microfon.mjs'), limbaExercitiului(ex)]).then(([P, R, materie]) => {
    const cuvant = materie && P.cuvantDeRepetat({ ...ex, subject: materie });
    if (!cuvant || !loc.isConnected) return;
    const spune = (t, lang) => Kooli.spuneText(t, { lang }).catch(() => {});
    loc.replaceChildren(R.panouRepeta({ cuvant, materie, spune, laAfisare: () => spune(cuvant, P.LIMBA_VOCE[materie]) }));
  }).catch(() => {});
  return loc;
}

/** Atingerea a doua dintr-un dublu-clic pe „Următoarea ▶” nu răspunde din greșeală la întrebarea nouă (care apare chiar sub deget). */
function faraAtingereDubla(nod, ms = 400) {
  const pana = Date.now() + ms;
  const opreste = (e) => Date.now() < pana && (e.stopPropagation(), e.preventDefault());
  for (const ev of ['pointerdown', 'click']) nod.addEventListener(ev, opreste, true);
}

// ------------------------------------------------------------------- Kooli se gândește (în loc de „Se încarcă…”)
// Cât se pregătește lecția, Kooli „gândește”: rotițe care se învârt în norul de deasupra capului, glume și replici
// care se schimbă, iar dacă îl atingi, sare și spune altceva. La final se aprinde becul: „Am o idee!”.
const GANDURI = [
  'Hmm… pun rotițele la treabă! ⚙️',
  'Ung rotițele cu ulei, să nu scârțâie! 🛢️',
  'Caut cele mai frumoase întrebări pentru tine, {nume}!',
  'Număr pe degete… stai, că am doar trei! 😄',
  'Ascut creioanele… gata, sunt ascuțite! ✏️',
  'Șterg tabla cu buretele… pfff, ce de cretă! 🧽',
  'Stai liniștit, {nume}, urmează acum!',
  'Rotițele mele merg repede, repede, repede! 🌀',
  'Ce i-a spus zero lui opt? Frumoasă curea! 😆',
  'De ce a luat elevul o scară la școală? Ca să urce în clasa următoare! 😄',
  'Pun o glumă în buzunar, pentru mai târziu! 🤫',
  'Încă o rotiță… și încă una… și gata aproape! ⚙️',
];
const VORBE_GAND = ['Hmm, stai să mă gândesc!', 'Pun rotițele la treabă!', 'Stai liniștit, urmează acum!', 'Ung rotițele, să nu scârțâie!'];
async function kooliGandeste(c, munca, { ce = 'lecția' } = {}) {
  const nume = c?.first_name || '';
  const pune = (t) => t.replaceAll('{nume}', nume).replace(/, ,/g, ',').replace(/\s+([,!])/g, '$1');
  const ordine = [...GANDURI].sort(() => Math.random() - 0.5);
  let k = 0;
  const text = h('div', { class: 'kg-text' }, pune(ordine[0]));
  const bec = h('div', { class: 'kg-bec' }, '💡');
  const nor = h('div', { class: 'kg-nor' }, h('span', { class: 'kg-roata mare' }, '⚙️'), h('span', { class: 'kg-roata mica' }, '⚙️'), h('span', { class: 'kg-roata mini' }, '⚙️'), bec);
  // Kooli se gândește (animat, unde avem desenul)
  const img = arataEmotie(h('img', { src: Kooli.pozaKooli(c), alt: 'Kooli' }), Kooli.personajKooli(c), 'ganditor');
  const cap = h('button', { class: 'kg-cap', type: 'button', 'aria-label': 'Kooli', onclick: () => {
    cap.classList.remove('sare');
    void cap.offsetWidth;
    cap.classList.add('sare');
    schimba();
    Kooli.spuneText(['Hi-hi! Mă gâdili!', 'Hopa! Încă puțin!', 'Uite, se învârt rotițele!'][Math.floor(Math.random() * 3)]).catch(() => {});
  } }, nor, img);
  const schimba = () => {
    k = (k + 1) % ordine.length;
    text.classList.remove('nou');
    void text.offsetWidth;
    text.textContent = pune(ordine[k]);
    text.classList.add('nou');
  };
  paginaCentrata(card(h('div', { class: 'kg' }, cap, text, h('div', { class: 'kg-bara' }, h('span', {})), h('div', { class: 'kg-mic' }, `Kooli pregătește ${ce}…`))));
  const ceas = setInterval(schimba, 2600);
  Kooli.spuneText(VORBE_GAND[Math.floor(Math.random() * VORBE_GAND.length)]).catch(() => {});
  try {
    // cel puțin o clipă, ca să se vadă gândul lui Kooli (scurt: copilul nu așteaptă degeaba dacă lecția e gata;
    // cu „Am o idee!” cu tot, ~0,6 s când răspunsul vine imediat, testarea E-08)
    const [r] = await Promise.all([munca(), new Promise((ok) => setTimeout(ok, 350))]);
    clearInterval(ceas);
    if (cap.isConnected) {
      cap.classList.add('idee');
      text.classList.remove('nou');
      void text.offsetWidth;
      text.textContent = 'Am o idee! Hai să începem! 🎉';
      text.classList.add('nou');
      await new Promise((ok) => setTimeout(ok, 250));
    }
    return r;
  } finally {
    clearInterval(ceas);
  }
}

async function pregateste(c, url, body) {
  try {
    const [r] = await kooliGandeste(c, () => Promise.all([api(url, body), incarcaMotor(c?.grade)]));
    return r;
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c), null;
    paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
    return null;
  }
}

// =================================================================== o lecție
async function lectie(c, l, m, nivel = null, reia = null) {
  const st = await pregateste(c, `/copii/${c.id}/lectie/${encodeURIComponent(l.id)}/start`, {});
  if (!st) return;
  // o lecție „Știai că?” din altă clasă decât a copilului (rar): îi aducem și clasa ei
  const clasaStiai = /^(\d)-stiai-/.exec(l.id)?.[1];
  if (clasaStiai && Number(clasaStiai) !== Number(c.grade)) await incarcaMotor(clasaStiai).catch(() => {});
  await bancile([l.id]);
  if (!window.JOCURI_LECTII.gaseste(l.id)) return paginaCentrata(card(eroare('Nu am putut aduce întrebările lecției. Verifică internetul și încearcă din nou.'), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
  const L = window.JOCURI_LECTII.gaseste(l.id);
  const opt = { scrie: true, lauda: true, greseli: st.greseli || [] };
  // C3: a doua încercare: direct la întrebări, un set nou cu mai multe întrebări de tipul celor greșite
  if (reia) return intrebari(`🔁 ${l.titlu}`, genereazaReluare(l.id, reia.gresite || [], nivel), trimite, () => acasa(c), c, opt);
  const ic = iconMaterie(m.subject);
  const unitate = L?.unitate || m.unitati?.find((u) => u.lectii.some((x) => x.id === l.id))?.titlu || '';
  // 💡 „Știai că?”: întâi cele 5 curiozități, arătate și citite de Sclipi, apoi întrebările
  const stiai = m.subject === 'stiai' ? window.STIAI?.lectii?.[l.id] : null;
  if (stiai?.fapte?.length) return fapteLectie(c, l, stiai, { pagina, inapoi: () => acasa(c), gata: start });
  paginaCentrata(card(
    h('div', { class: 'f-intro' },
      h('div', { class: 'ic' }, ic),
      h('p', { class: 'f-sub' }, unitate),
      h('h1', {}, l.titlu),
      h('p', { class: 'f-sub' }, `10 întrebări · ai nevoie de ${PRAG} răspunsuri bune din 10 ca să deschizi lecția următoare`),
      nivel ? h('p', { class: 'f-sub' }, nivel === 'integral' ? '📚 După lecția Completă: întrebări simple și mai grele' : nivel === 'complet' ? '🚀 După lecția Aprofundată: întrebări simple și mai grele' : '🌱 După lecția De bază: întrebări simple') : null,
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: start }, '▶ Începe'), h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))),
  ));
  function start() {
    intrebari(`${ic} ${l.titlu}`, genereaza([l.id], 10, Math.random, nivel), trimite, () => acasa(c), c, opt);
  }
  async function trimite(raspunsuri, sec, info) {
    paginaCentrata(card(h('p', { class: 'f-centru' }, 'Se salvează…')));
    let r;
    try {
      r = await api(`/copii/${c.id}/lectie/${encodeURIComponent(l.id)}/gata`, { answers: raspunsuri, sec });
    } catch (e) {
      if (!e.status) {
        puneInCoada({ url: `/copii/${c.id}/lectie/${encodeURIComponent(l.id)}/gata`, body: { answers: raspunsuri, sec } });
        TimpOffline.adauga(c.id, sec);
        const bune = raspunsuri.filter((x) => x.correct).length;
        return paginaCentrata(card(h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '📴'), h('h1', {}, `${bune} din ${raspunsuri.length} corecte!`),
          h('p', { class: 'f-sub' }, 'Nu e internet acum, dar am păstrat rezultatul pe telefon. Îl trimitem singuri când revine conexiunea, iar atunci se deschide și lecția următoare.'),
          h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => acasa(c) }, '🗺️ Drumul')))));
      }
      return paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => trimite(raspunsuri, sec, info) }, 'Încearcă din nou'))));
    }
    rezultatLectie(c, l, m, r, { info, nivel, inainte: reia?.inainte ?? null });
  }
}

/** „Tipul” unei întrebări: începutul enunțului, fără numere, citate și nume („X are # pungi”). */
const tipIntrebare = (ex) => String(ex.potrivire?.enunt || ex.prompt || '').replace(/„[^”]*”/g, '„”').replace(/\d[\d.\s]*/g, '# ').replace(/(^|\s)[A-ZĂÂÎȘȚ][^\s,.?!:]*/g, ' X').split(/\s+/).filter(Boolean).slice(0, 4).join(' ');

/**
 * C3: setul pentru a doua încercare: 10 întrebări noi din aceeași lecție, dintre care cel mult 4 de tipul celor
 * greșite (alt enunț, alte numere), puse printre celelalte. Tipul = începutul enunțului, fără numere și nume.
 */
function genereazaReluare(lessonId, gresite, nivel = null) {
  const JL = window.JOCURI_LECTII;
  const l = JL.gaseste(lessonId);
  if (!l || !gresite.length) return genereaza([lessonId], 10, Math.random, nivel);
  const tip = tipIntrebare;
  const tipuri = new Set(gresite.map(tip));
  const vazute = new Set(gresite.map((e) => e.prompt));
  const deTipul = [];
  for (let k = 0; k < 150 && deTipul.length < Math.min(4, gresite.length * 2); k++) {
    const fa = (r = Math.random) => JL.exercitiu(l, r, nivel === 'baza');
    const ex = window.JOCURI_VOCE ? window.JOCURI_VOCE.alege(fa, 8, (x) => tipuri.has(tip(x)) && !vazute.has(x.prompt)) : fa();
    if (!tipuri.has(tip(ex)) || vazute.has(ex.prompt)) continue;
    vazute.add(ex.prompt);
    deTipul.push({ ...ex, deTipul: true });
  }
  const rest = genereaza([lessonId], 16, Math.random, nivel).filter((ex) => !vazute.has(ex.prompt)).slice(0, 10 - deTipul.length);
  deTipul.forEach((ex, j) => rest.splice(Math.min(1 + 2 * j, rest.length), 0, ex));
  return rest.slice(0, 10);
}

/** B4: 1–3 rânduri „Ce ai făcut bine”, din ce a făcut copilul (nu un „Excelent!” general). */
function ceAiFacutBine(r, info = {}, inainte = null) {
  const rand = [];
  if (r.total && r.correct === r.total) rand.push(`⭐ Toate cele ${r.total} răspunsuri bune, din prima!`);
  const dif = inainte != null ? r.correct - inainte : 0;
  if (dif > 0) rand.push(`📈 ${rasp(dif, 'Un răspuns bun', 'răspunsuri bune')} în plus față de data trecută.`);
  if (info.reparate) rand.push(`🔧 Ai reparat ${rasp(info.reparate, 'o greșeală', 'greșeli')}.`);
  if (info.scrise) rand.push(`✍️ Ai scris singur ${rasp(info.scrise, 'un răspuns corect', 'răspunsuri corecte')}.`);
  if (info.serieMax >= 3 && r.correct !== r.total) rand.push(`🔥 ${info.serieMax} răspunsuri bune la rând.`);
  if (!rand.length && r.correct) rand.push(`⭐ ${rasp(r.correct, 'Un răspuns bun', 'răspunsuri bune')} din ${r.total}.`);
  if (!rand.length) rand.push('💪 Ai mers până la capăt, fără să renunți.');
  return h('div', { class: 'f-bine' }, h('b', {}, 'Ce ai făcut bine'), ...rand.slice(0, 3).map((t) => h('div', {}, t)));
}

/** C3: „Ce să reții”: întrebările greșite, cu răspunsul bun și indiciul (cel mult două de același tip, cel mult cinci). */
function ceSaRetii(gresite = []) {
  if (!gresite.length) return null;
  const deTip = new Map();
  const alese = gresite.filter((ex) => {
    const t = tipIntrebare(ex);
    deTip.set(t, (deTip.get(t) || 0) + 1);
    return deTip.get(t) <= 2;
  }).slice(0, 5);
  return h('div', { class: 'f-retine' }, h('b', {}, '💡 Ce să reții'),
    ...alese.map((ex) => h('div', { class: 'f-retine-q' },
      h('div', { class: 'q' }, ex.visual && !ex.potrivire ? `${ex.visual} ` : '', ex.potrivire ? ex.potrivire.enunt : ex.prompt),
      ex.potrivire
        ? h('div', { class: 'r' }, ex.potrivire.perechi.map((p) => `${p[0]} = ${p[1]}`).join(' · '))
        : h('div', { class: 'r' }, '✅ ', h('b', {}, ex.choices[ex.correctIndex])),
      ex.explicatie ? h('div', { class: 'e' }, ex.explicatie) : null)));
}

function rezultatLectie(c, l, m, r, x = {}) {
  const J = window.Joc;
  const stele = r.correct >= 9 ? 3 : r.correct >= 7 ? 2 : r.correct >= 6 ? 1 : 0;
  if (r.reusita) J.sunet.victorie();
  const urm = r.urmatoarea;
  const gresite = x.info?.gresite || [];
  paginaCentrata(card(
    h('div', { class: 'f-stele' }, r.reusita ? '⭐'.repeat(stele) + '☆'.repeat(3 - stele) : '💪'),
    h('h1', {}, r.reusita ? 'Lecție parcursă!' : 'Ești aproape! Acum știi mai mult.'),
    h('p', { class: 'f-sub' }, `${r.correct} răspunsuri bune din ${r.total}`),
    r.reusita ? null : h('p', { class: 'f-sub' }, `Ai nevoie de ${PRAG} răspunsuri bune din 10 ca să deschizi lecția următoare. Uită-te mai jos la ce să reții și încearcă din nou!`),
    ceAiFacutBine(r, x.info, x.inainte),
    r.reusita ? null : ceSaRetii(gresite),
    // o singură monedă vizibilă: bănuții (XP se vede doar ca „Nivelul N”)
    r.stelute || r.coins || r.levelUp ? h('div', { class: 'f-recompensa' }, r.stelute ? h('span', {}, `+${r.stelute} ⭐`) : null, r.coins ? h('span', {}, `💰 +${r.coins} bănuți`) : null, r.levelUp ? h('span', {}, `🎉 Nivelul ${r.level}!`) : null) : null,
    r.stele_deja ? h('p', { class: 'f-mic f-centru' }, 'Steluțele acestei lecții le-ai primit azi. Ce exersezi acum te ajută să știi și mai bine! 💪') : null,
    abtibildPrimit(c, r.abtibild),
    r.promisiune ? baraPromisiune(r.promisiune, r.promisiune.adunate - (r.stelute || 0), r.promisiune_atinsa) : null,
    urm?.noua ? h('div', { class: 'f-deblocat' }, '🔓 S-a deschis lecția următoare: ', h('b', {}, urm.titlu)) : null,
    (r.diplome || []).map((x) => h('div', { class: 'f-deblocat' }, '🏆 Ai primit o diplomă: ', h('b', {}, `${x.emoji} ${x.title}`))),
    r.fisa
      ? r.fisa.deschisa
        ? h('div', { class: 'f-deblocat albastru' }, '📝 Ai primit o fișă nouă pe lecția asta! ', h('button', { class: 'f-link', onclick: () => fisa(c, { id: r.fisa.id, lesson: l.id, titlu: l.titlu, subject: m.subject }) }, 'Fă-o acum'))
        : h('div', { class: 'f-deblocat galben' }, '📝 Ai primit o fișă! 🔒 ', textGratuit(r.fisa.gratuit))
      : null,
    r.ramas === 0 ? h('p', { class: 'f-sub' }, '🌙 Timpul de azi s-a terminat. Ne vedem mâine!') : null,
    h('div', { class: 'f-rand-btn' },
      r.ramas !== 0 && !r.reusita ? h('button', { class: 'btn-mare', onclick: () => lectie(c, l, m, x.nivel || null, { gresite, inainte: r.correct }) }, x.inainte != null ? '🔁 Încă o încercare' : '🔁 A doua încercare') : null,
      r.ramas !== 0 && r.reusita && urm ? h('button', { class: 'btn-mare', onclick: () => lectie(c, urm, m) }, '▶ Lecția următoare') : null,
      h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul')),
  ));
}

// =================================================================== Marea provocare a săptămânii
// Testul de recapitulare din tot ce a lucrat copilul în săptămână: 10 întrebări, bronz/argint/aur, cufărul
// săptămânii (bănuți, XP, trofeul săptămânii) și obiecte de campion pentru avatar după 1, 3, 6, 10, 15 săptămâni.
const textZile = (n) => (n === 1 ? 'o zi' : `${n} zile`);
function cardProvocare(c, d) {
  const loc = h('div', { class: 'f-provocare-loc' });
  if (d.offline || d.ramas === 0) return loc;
  api(`/copii/${c.id}/marea-provocare`).then((st) => {
    if (!loc.isConnected) return;
    const tr = st.trofeu;
    const vit = h('button', { class: 'f-btn alb mic', onclick: () => vitrinaTrofee(c) }, `🏆 Vitrina (${st.castigate})`);
    let corp;
    if (!st.deschis) {
      const lipsa = st.tinta - st.zile;
      corp = [h('div', { class: 'ic incuiat' }, tr.icon),
        h('div', { class: 'txt' }, h('b', {}, '🔒 Marea provocare a săptămânii'),
          h('div', {}, `Se deschide ${st.zile_pana_vineri ? `vineri sau după încă ${textZile(lipsa)} de învățat` : 'azi'}. Trofeul săptămânii: ${tr.icon} ${tr.nume}.`),
          h('div', { class: 'f-prov-progres' }, ...Array.from({ length: st.tinta }, (_, k) => h('span', { class: k < st.zile ? 'plin' : '' }, k < st.zile ? '🔥' : '·')))),
        vit];
    } else if (st.medalie && !st.poate) {
      corp = [h('div', { class: 'ic' }, tr.icon),
        h('div', { class: 'txt' }, h('b', {}, `${st.medalie.icon} Ai câștigat ${st.medalie.nume}!`), h('div', {}, `${tr.nume} e în vitrina ta. Săptămâna viitoare vine un trofeu nou!`)),
        vit];
    } else if (!st.poate) {
      corp = [h('div', { class: 'ic incuiat' }, tr.icon),
        h('div', { class: 'txt' }, h('b', {}, 'Marea provocare'), h('div', {}, `Ai avut ${st.cea_mai_buna} din ${st.n}. Îți trebuiau ${st.medalii[0].prag}. Săptămâna viitoare iese! 💪`)),
        vit];
    } else {
      const urm = st.medalie ? st.medalii.find((m) => m.prag > st.medalie.prag) : null;
      corp = [h('div', { class: 'ic salt' }, tr.icon),
        h('div', { class: 'txt' },
          h('b', {}, st.medalie ? `${st.medalie.icon} Ai ${st.medalie.nume}. Mergi pe ${urm.icon} ${urm.nume}?` : '🏆 Marea provocare a săptămânii!'),
          h('div', {}, `${st.n} întrebări ${st.lectii_saptamana ? 'din ce ai învățat săptămâna asta' : 'din materia clasei tale'}. Câștigă trofeul ${tr.icon} ${tr.nume}!`),
          h('small', {}, `${st.medalii.map((m) => `${m.icon} ${m.prag}/${st.n}`).join(' · ')} · până la 💰 ${st.medalii.at(-1).banuti} · încercarea ${st.incercari + 1} din ${st.max_incercari}${st.zile_ramase <= 1 ? ` · ⏳ ${st.zile_ramase ? 'mai ai până mâine' : 'ultima zi!'}` : ''}`)),
        h('div', { class: 'f-prov-btn' }, h('button', { class: 'btn-mare', onclick: () => provocare(c) }, '▶ Începe'), vit)];
    }
    loc.replaceWith(h('section', { class: `f-card f-provocare ${st.deschis && st.poate ? 'deschisa' : ''}` }, ...corp));
  }).catch(() => {});
  return loc;
}

async function provocare(c) {
  paginaCentrata(card(h('div', { class: 'f-luna' }, '🏆'), h('p', { class: 'f-centru' }, 'Pregătim provocarea…')));
  let t;
  try {
    t = await api(`/copii/${c.id}/marea-provocare`, {});
  } catch (e) {
    return paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul'))));
  }
  const ales = [];
  const ecran = (i) => {
    const q = t.intrebari[i];
    let cardQ = null;
    let gata = false;
    const alege = (n, btn) => {
      if (gata) return;
      gata = true;
      Kooli.cititor.opreste();
      btn.classList.add('ales');
      window.Joc?.sunet?.pop?.();
      ales[i] = n;
      setTimeout(() => (i + 1 < t.intrebari.length ? ecran(i + 1) : trimite()), 420);
    };
    const variante = q.choices.map((x, n) => h('button', { class: 'f-varianta', onclick: (e) => alege(n, e.currentTarget) }, x));
    pagina(
      h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, `🏆 Marea provocare`, h('small', {}, `${t.trofeu.icon} ${t.trofeu.nume} · întrebarea ${i + 1} din ${t.intrebari.length}`)),
        h('div', { class: 'dreapta' }, h('div', { class: 'f-puncte' }, ...t.intrebari.map((_, k) => h('span', { class: k < i ? 'facut' : k === i ? 'acum' : '' }))))),
      (cardQ = card(q.titlu ? h('div', { class: 'f-mic' }, q.amestec ? `🔁 Din recapitularea clasei tale · 📘 ${q.titlu}` : `📘 ${q.titlu}`) : null, kooliCiteste(c, q, () => cardQ), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q),
        h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante))),
    );
  };
  const trimite = async () => {
    paginaCentrata(card(h('div', { class: 'f-luna' }, '🤔'), h('p', { class: 'f-centru' }, 'Kooli numără răspunsurile…')));
    let r;
    try {
      r = await api(`/copii/${c.id}/marea-provocare/${t.id}`, { raspunsuri: ales });
    } catch (e) {
      return paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: trimite }, 'Încearcă din nou'), h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul'))));
    }
    const lista = h('details', { class: 'f-bonus-det' }, h('summary', {}, 'Vezi răspunsurile'), h('div', { class: 'f-bonus-lista' }, ...t.intrebari.map((q, k) => h('div', { class: r.bine[k] ? 'bine' : 'rau' },
      h('span', {}, r.bine[k] ? '✅' : '❌'), h('span', {}, `${q.visual ? `${q.visual} ` : ''}${q.prompt}`, r.bine[k] ? null : h('small', {}, `Corect: ${q.choices[r.corect[k]]}`))))));
    if (r.cufar) return cufarSaptamana(c, r, lista);
    paginaCentrata(card(
      h('div', { class: 'f-luna' }, r.medalie ? r.medalie.icon : '💪'),
      h('h1', {}, `${r.corecte} din ${r.total}`),
      h('p', { class: 'f-sub' }, r.medalie ? `Ai tot ${r.medalie.nume}, ca înainte. ${r.stare.poate ? 'Mai ai o încercare!' : ''}` : `Îți trebuiau ${r.stare.medalii[0].prag} pentru bronz. ${r.stare.poate ? 'Mai ai o încercare: recitește lecțiile săptămânii și încearcă iar!' : 'Săptămâna viitoare iese!'}`),
      lista,
      h('div', { class: 'f-rand-btn' }, r.stare.poate ? h('button', { class: 'f-btn', onclick: () => provocare(c) }, '🔁 Încă o încercare') : null, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul'))));
  };
  ecran(0);
}

// =================================================================== 🎓 Testul unității
/** Ecranul testului unei unități: ce trebuie, calificativele, rezultatul de până acum. */
function testUnitate(c, m, u) {
  Kooli.cititor?.opreste?.();
  const t = u.test || {};
  const cal = t.calificativ;
  const lipsa = u.lectii.filter((l) => !l.parcursa).length;
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul');
  if (!t.deschis)
    return paginaCentrata(card(
      h('div', { class: 'f-luna' }, '🎓'), h('h1', {}, 'Testul unității'), h('p', { class: 'f-sub' }, `${u.titlu} · ${m.nume}`),
      h('p', { class: 'f-centru' }, `Se deschide după ultima lecție din unitate. Mai ai ${lipsa === 1 ? 'o lecție' : `${lipsa} lecții`}!`),
      h('div', { class: 'f-rand-btn' }, inapoi)));
  const praguri = h('div', { class: 'f-tu-praguri' }, ...[['🙂', 'Suficient', 5], ['😊', 'Bine', 7], ['🌟', 'Foarte bine', 9]].map(([ic, nume, prag]) =>
    h('div', { class: cal?.nume === nume ? 'al-meu' : '' }, h('span', { class: 'ic' }, ic), h('b', {}, nume), h('small', {}, `${prag} corecte`))));
  paginaCentrata(card(
    h('div', { class: 'f-luna' }, cal ? cal.icon : '🎓'),
    h('h1', {}, 'Testul unității'),
    h('p', { class: 'f-sub' }, `${u.titlu} · ${m.nume}`),
    h('p', { class: 'f-centru' }, cal
      ? `Ai luat ${cal.nume} (${t.corecte} din ${t.total}). Poți încerca din nou pentru un calificativ mai bun.`
      : '10 întrebări din lecțiile unității. Cu un calificativ primești diploma unității, bănuți și chei pentru Cufărul cu jocuri!'),
    praguri,
    h('div', { class: 'f-rand-btn' },
      !(cal?.id === 'FB' && t.corecte >= t.total) ? h('button', { class: 'btn-mare', onclick: () => ruleazaTestUnitate(c, m, u) }, cal ? '🔁 Dau din nou' : '▶ Începe testul') : null,
      t.diploma ? h('button', { class: 'f-btn albastru', onclick: () => diplomaUnitate(c, t.diploma) }, '🖨️ Diploma') : null,
      inapoi)));
  if (!cal) Kooli.spuneText?.(`Ai terminat unitatea ${u.titlu}! Ești gata de test? Zece întrebări, și primești o diplomă.`);
}

async function ruleazaTestUnitate(c, m, u) {
  paginaCentrata(card(h('div', { class: 'f-luna' }, '🎓'), h('p', { class: 'f-centru' }, 'Kooli pregătește testul…')));
  let t;
  try {
    t = await api(`/copii/${c.id}/test-unitate`, { materie: m.subject, unitate: u.titlu });
  } catch (e) {
    return paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul'))));
  }
  const ales = [];
  const ecran = (i) => {
    const q = t.intrebari[i];
    let cardQ = null;
    let gata = false;
    const alege = (n, btn) => {
      if (gata) return;
      gata = true;
      Kooli.cititor.opreste();
      btn.classList.add('ales');
      window.Joc?.sunet?.pop?.();
      ales[i] = n;
      setTimeout(() => (i + 1 < t.intrebari.length ? ecran(i + 1) : trimite()), 420);
    };
    const variante = q.choices.map((x, n) => h('button', { class: 'f-varianta', onclick: (e) => alege(n, e.currentTarget) }, x));
    pagina(
      h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, '🎓 Testul unității', h('small', {}, `${t.unitate} · întrebarea ${i + 1} din ${t.intrebari.length}`)),
        h('div', { class: 'dreapta' }, h('div', { class: 'f-puncte' }, ...t.intrebari.map((_, k) => h('span', { class: k < i ? 'facut' : k === i ? 'acum' : '' }))))),
      (cardQ = card(q.titlu ? h('div', { class: 'f-mic' }, `📘 ${q.titlu}`) : null, kooliCiteste(c, q, () => cardQ), q.visual ? h('div', { class: 'f-vizual' }, q.visual) : null, h('h2', { class: 'f-intrebare' }, q.prompt), butonSunet(q),
        h('div', { class: `f-variante ${q.choices.length > 2 && q.choices.every((x) => String(x).length <= 28) ? 'doua' : ''}` }, variante))),
    );
  };
  const trimite = async () => {
    paginaCentrata(card(h('div', { class: 'f-luna' }, '🤔'), h('p', { class: 'f-centru' }, 'Kooli numără răspunsurile…')));
    let r;
    try {
      r = await api(`/copii/${c.id}/test-unitate/${t.id}`, { raspunsuri: ales });
    } catch (e) {
      return paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: trimite }, 'Încearcă din nou'), h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul'))));
    }
    const lista = h('details', { class: 'f-bonus-det' }, h('summary', {}, 'Vezi răspunsurile'), h('div', { class: 'f-bonus-lista' }, ...t.intrebari.map((q, k) => h('div', { class: r.bine[k] ? 'bine' : 'rau' },
      h('span', {}, r.bine[k] ? '✅' : '❌'), h('span', {}, `${q.visual ? `${q.visual} ` : ''}${q.prompt}`, r.bine[k] ? null : h('small', {}, `Corect: ${q.choices[r.corect[k]]}`))))));
    // lecțiile din care au venit greșelile: se pot relua direct de aici
    const reluare = r.de_reluat.length
      ? h('div', { class: 'f-tu-reluare' }, h('b', {}, '📘 Mai exersează:'), ...r.de_reluat.slice(0, 4).map((titlu) => {
        const l = u.lectii.find((x) => x.titlu === titlu);
        return l ? h('button', { class: 'f-btn alb', onclick: () => lectie(c, l, m) }, titlu) : h('span', {}, titlu);
      }))
      : null;
    const p = r.premiu;
    const din = `${r.corecte} din ${r.total}`;
    const butoane = h('div', { class: 'f-rand-btn' },
      p?.diploma ? h('button', { class: 'btn-mare', onclick: () => diplomaUnitate(c, p.diploma) }, '🖨️ Diploma mea') : null,
      r.incercari_ramase && !(r.calificativ?.id === 'FB' && r.corecte === r.total) ? h('button', { class: 'f-btn', onclick: () => ruleazaTestUnitate(c, m, u) }, '🔁 Încă o dată') : null,
      h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul'));
    if (p) {
      incarcaCufar(c).catch(() => {});
      confettiSimplu();
      window.Joc?.sunet?.victorie?.();
      Kooli.spuneText?.(`Bravo! Ai luat calificativul ${p.calificativ.nume}${p.nou ? ' și diploma unității' : ''}!`);
      return paginaCentrata(card(
        h('div', { class: 'f-luna f-tu-mare' }, p.calificativ.icon),
        h('h1', {}, p.calificativ.nume, '!'),
        h('p', { class: 'f-sub' }, `${din} corecte${p.imbunatatit ? ' · un calificativ mai bun!' : ''}`),
        h('div', { class: 'f-tu-premii' },
          p.nou || p.imbunatatit ? h('span', {}, '🎓 Diploma unității') : null,
          p.banuti ? h('span', {}, `💰 +${p.banuti}`) : null,
          p.xp ? h('span', {}, `⭐ +${p.xp} XP`) : null,
          p.chei ? h('span', {}, `🔑 +${p.chei} ${p.chei === 1 ? 'cheie' : 'chei'}`) : null),
        reluare, lista, butoane));
    }
    Kooli.spuneText?.(r.calificativ ? `Ai luat tot ${r.calificativ.nume}. Mai încearcă!` : 'Mai exersăm puțin lecțiile și încercăm din nou. Poți!');
    paginaCentrata(card(
      h('div', { class: 'f-luna' }, r.calificativ ? r.calificativ.icon : '💪'),
      h('h1', {}, din),
      h('p', { class: 'f-sub' }, r.calificativ
        ? `Ai tot ${r.cel_mai_bun?.nume || r.calificativ.nume}, ca înainte.`
        : `Pentru Suficient îți trebuie 5 corecte.${r.cel_mai_bun ? ` Rămâi cu ${r.cel_mai_bun.nume}.` : ''} Mai exersează și încearcă iar!`),
      r.incercari_ramase ? null : h('p', { class: 'f-mic f-centru' }, 'Ai folosit încercările de azi. Mâine poți da din nou testul.'),
      reluare, lista, butoane));
  };
  ecran(0);
}

/** Diploma unității, de tipărit (sau de salvat ca PDF). */
async function diplomaUnitate(c, id) {
  let d;
  try {
    d = await api(`/copii/${c.id}/diploma-unitate/${id}`);
  } catch (e) {
    return anunta(e.message);
  }
  const foaie = h('div', { class: 'f-tipar f-diploma' },
    h('div', { class: 'cadru' },
      h('div', { class: 'sigla' }, h('img', { src: '/img/logo/skoolplay.webp', alt: 'sKOOLplay' })),
      h('h1', {}, 'DIPLOMĂ'),
      h('p', {}, 'se acordă elevului / elevei'),
      h('h2', {}, c.first_name),
      h('p', {}, `pentru calificativul`),
      h('h3', {}, `${d.calificativ?.icon || d.emoji} ${d.calificativ?.nume || ''}`),
      h('p', {}, `la testul unității „${d.unitate}”`),
      h('p', {}, `${d.materie} · ${d.clasa}${d.total ? ` · ${d.corecte} din ${d.total} răspunsuri corecte` : ''}`),
      h('p', { class: 'mic' }, `sKOOLplay · ${new Date(`${String(d.la).replace(' ', 'T')}Z`).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })}`)));
  document.querySelector('.f-tipar')?.remove();
  document.body.append(foaie);
  window.print();
}

/** Cufărul săptămânii: se deschide la atingere, apoi arată medalia, bănuții, trofeul și obiectul de campion. */
function cufarSaptamana(c, r, lista) {
  const x = r.cufar;
  const cufar = h('button', { class: 'f-cufar', 'aria-label': 'Deschide cufărul' }, '🧰');
  const premii = h('div', { class: 'f-cufar-premii' });
  const deschide = () => {
    if (cufar.classList.contains('deschis')) return;
    cufar.classList.add('deschis');
    cufar.textContent = '✨';
    window.Joc?.sunet?.victorie?.();
    confettiSimplu();
    const obiecte = [
      h('div', { class: 'f-premiu' }, h('span', { class: 'mare' }, x.medalie.icon), h('b', {}, x.medalie.nume), h('small', {}, `${r.corecte} din ${r.total}`)),
      h('div', { class: 'f-premiu' }, h('span', { class: 'mare' }, x.trofeu.icon), h('b', {}, x.trofeu.nume), h('small', {}, x.imbunatatit ? 'trofeul strălucește mai tare' : 'trofeu nou în vitrină')),
      h('div', { class: 'f-premiu' }, h('span', { class: 'mare' }, '💰'), h('b', {}, `+${x.banuti}`), h('small', {}, `+${x.xp} XP`)),
    ];
    if (x.obiect) obiecte.push(h('div', { class: 'f-premiu campion' }, avatar({ ...c, tinuta: { ...(c.tinuta || {}), [x.obiect.slot]: x.obiect.id } }, 64), h('b', {}, x.obiect.nume), h('small', {}, 'doar pentru campioni! 👕')));
    obiecte.forEach((o, k) => (o.style.animationDelay = `${k * 0.35}s`));
    premii.replaceChildren(...obiecte);
    jos.hidden = false;
  };
  cufar.onclick = deschide;
  const jos = h('div', { hidden: true },
    h('p', { class: 'f-sub' }, `${x.castigate === 1 ? 'Prima ta săptămână câștigată!' : `${x.castigate} săptămâni câștigate!`}${r.stare.urmatorul_campion ? ` Încă ${r.stare.urmatorul_campion.saptamani - x.castigate} până la ${r.stare.urmatorul_campion.obiect.nume}.` : ''}`),
    lista,
    h('div', { class: 'f-rand-btn' },
      x.obiect ? h('button', { class: 'f-btn', onclick: () => garderoba(c) }, '👕 Îmbracă-l') : null,
      h('button', { class: `f-btn ${x.obiect ? 'alb' : ''}`, onclick: () => vitrinaTrofee(c) }, '🏆 Vitrina'),
      h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul')));
  paginaCentrata(h('section', { class: 'f-card f-cufar-card' },
    h('h1', {}, x.imbunatatit ? `Ai urcat la ${x.medalie.nume}!` : 'Ai câștigat cufărul săptămânii!'),
    h('p', { class: 'f-sub' }, 'Atinge cufărul ca să-l deschizi!'),
    cufar, premii, jos));
  setTimeout(() => cufar.isConnected && cufar.classList.add('tremura'), 600);
}

async function vitrinaTrofee(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let v;
  try {
    v = await api(`/copii/${c.id}/trofee`);
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  const luna = (z) => new Date(`${z}T12:00:00Z`).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' });
  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, '🏆 Vitrina cu trofee', h('small', {}, `${v.castigate} săptămâni câștigate · ${v.aur} de aur`)), h('div', { class: 'dreapta' }, h('button', { class: 'f-btn', onclick: () => acasa(c) }, '← Înapoi'))),
    card(h('h2', {}, '👑 Obiecte de campion'),
      h('p', { class: 'f-mic' }, 'Nu se cumpără: le primești doar câștigând Marea provocare a săptămânii.'),
      h('div', { class: 'f-campion-lista' }, ...v.campion.map((o) => h('div', { class: `f-campion ${o.are ? 'are' : ''}` },
        avatar({ ...c, tinuta: { ...(c.tinuta || {}), [o.slot]: o.id } }, 56),
        h('b', {}, o.nume), h('small', {}, o.are ? '✓ al tău' : `🔒 ${o.saptamani} ${o.saptamani === 1 ? 'săptămână' : 'săptămâni'}`))))),
    card(h('h2', {}, `🏅 Trofeele mele (${v.trofee.length} din ${v.total_trofee})`),
      v.trofee.length
        ? h('div', { class: 'f-trofee' }, ...v.trofee.map((t) => h('div', { class: `f-trofeu ${t.medalie.id}` }, h('span', { class: 'mare' }, t.icon), h('b', {}, t.nume), h('small', {}, `${t.medalie.icon} ${luna(t.saptamana)}`))))
        : h('p', { class: 'f-mic' }, 'Încă nu ai trofee. Învață 3 zile săptămâna asta și câștigă Marea provocare!')),
  );
}

// =================================================================== recapitularea (C2)
// Pe ecranul de acasă (clasele I–IV): când are lecții parcurse acum o zi, o săptămână sau o lună, un card
// „🔁 Recapitularea”: 6 întrebări amestecate din lecțiile scadente (+ cel mult 2 greșite recent). O dată pe zi.
/** 📝 Antrenament pentru Evaluarea Națională (clasele a II-a și a IV-a). */
const ctxEn = (c) => ({
  pagina, card, api, acasa, confetti: confettiSimplu, cerePin, inapoi: () => zonaParinte(),
  // lecțiile de reluat: se deschid din drumul copilului, dacă sunt acolo
  deschideLectia: (id) => acasa(c, null, id),
});
function cardEn(c, d) {
  if (d.offline || ![2, 4].includes(c.grade)) return null;
  return card(h('div', { class: 'f-recap' },
    h('div', { class: 'ic' }, '📝'),
    h('div', { class: 'txt' }, h('b', {}, 'Evaluarea Națională'), h('div', {}, `Antrenament pentru clasa a ${c.grade === 2 ? 'II' : 'IV'}-a: citit, scris, matematică.`), h('small', {}, 'Ca la test: citești, rezolvi, predai')),
    h('button', { class: 'btn-mare', onclick: () => modul('en').then((M) => M.enEcran(c, ctxEn(c))) }, '▶ Intră')));
}
function cardRecapitulare(c, d) {
  const loc = h('div', { class: 'f-recap-loc' });
  if (d.offline || !(c.grade >= 1) || d.ramas === 0) return loc;
  api(`/copii/${c.id}/recapitulare`).then((st) => {
    if (!st.disponibila || !loc.isConnected) return;
    loc.replaceWith(card(h('div', { class: 'f-recap' },
      h('div', { class: 'ic' }, '🔁'),
      h('div', { class: 'txt' }, h('b', {}, 'Recapitularea'), h('div', {}, `${st.text}.`), h('small', {}, `💰 +${st.banuti} bănuți, o dată pe zi`)),
      h('button', { class: 'btn-mare', onclick: () => recapitulare(c) }, '▶ Începe'))));
  }).catch(() => {});
  return loc;
}

async function recapitulare(c) {
  const st = await pregateste(c, `/copii/${c.id}/recapitulare?start=1`); // 429 când timpul de azi s-a terminat
  if (!st) return;
  if (st.ramas === 0) return gataPeAzi(c);
  if (!st.disponibila) return acasa(c, card(h('p', { class: 'f-centru' }, st.facuta_azi ? '🔁 Ai făcut recapitularea de azi. Ne vedem mâine!' : '🔁 Azi nu ai lecții de recapitulat.')));
  const J = window.Joc;
  const greseli = (st.greseli || []).filter((ex) => Array.isArray(ex.choices)).slice(0, 2).map((ex) => J.reia(ex));
  await bancile(st.lectii);
  const set = genereaza(st.lectii, st.intrebari - greseli.length, Math.random, 'baza');
  greseli.forEach((ex, j) => set.splice(Math.min(2 + 2 * j, set.length), 0, ex)); // nu chiar prima
  intrebari('🔁 Recapitularea', set, trimite, () => acasa(c), c, { scrie: true, lauda: true });
  async function trimite(raspunsuri, sec, info) {
    paginaCentrata(card(h('p', { class: 'f-centru' }, 'Se salvează…')));
    let r;
    try {
      r = await api(`/copii/${c.id}/recapitulare/gata`, { answers: raspunsuri, sec });
    } catch (e) {
      return paginaCentrata(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => trimite(raspunsuri, sec, info) }, 'Încearcă din nou'), h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul'))));
    }
    if (!r.dejaAzi) J.sunet.victorie();
    const greu = (r.lectii || []).filter((x) => x.greu).length;
    paginaCentrata(card(
      h('div', { class: 'f-stele' }, '🔁'),
      h('h1', {}, 'Recapitulare făcută!'),
      h('p', { class: 'f-sub' }, `${r.correct} răspunsuri bune din ${r.total}`),
      ceAiFacutBine(r, info),
      ceSaRetii(info?.gresite || []),
      greu ? h('p', { class: 'f-sub' }, `📅 ${greu === 1 ? 'Lecția la care a fost mai greu revine' : 'Lecțiile la care a fost mai greu revin'} mâine, ${greu === 1 ? 'ca s-o știi' : 'ca să le știi'} și mai bine.`) : null,
      r.dejaAzi ? null : h('div', { class: 'f-recompensa' }, r.coins ? h('span', {}, `💰 +${r.coins} bănuți`) : null, r.levelUp ? h('span', {}, `🎉 Nivelul ${r.level}!`) : null),
      r.ramas === 0 ? h('p', { class: 'f-sub' }, '🌙 Timpul de azi s-a terminat. Ne vedem mâine!') : null,
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => acasa(c) }, '🗺️ Drumul')),
    ));
  }
}

// =================================================================== „Sari aici”
async function sari(c, m, ui, u) {
  const body = { materie: m.subject, unitate: ui };
  const r = await pregateste(c, `/copii/${c.id}/sari`, { ...body, start: true });
  if (!r) return;
  await bancile(r.lectii);
  pagina(card(h('div', { class: 'f-intro' },
    h('div', { class: 'ic' }, '⏩'),
    h('h1', {}, `Sari la „${u.titlu}”`),
    h('p', { class: 'f-sub' }, `Știi deja lecțiile de dinainte? Un test de 8 întrebări din ${r.lectii.length === 1 ? 'lecția sărită' : `cele ${r.lectii.length} lecții sărite`}. Cu cel puțin 7 corecte, sari direct aici!`),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => intrebari('⏩ Testul de sărit', genereaza(r.lectii, 8), trimite, () => acasa(c), c) }, '▶ Începe testul'), h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul')))));
  async function trimite(raspunsuri, sec) {
    pagina(card(h('p', { class: 'f-centru' }, 'Se salvează…')));
    try {
      const x = await api(`/copii/${c.id}/sari`, { ...body, answers: raspunsuri, sec });
      if (x.reusit) window.Joc.sunet.victorie();
      pagina(card(
        h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, x.reusit ? '🚀' : '💪'), h('h1', {}, x.reusit ? 'Ai sărit!' : 'Aproape!'), h('p', { class: 'f-sub' }, `${x.correct} corecte din ${x.total}.`, x.reusit ? ` Acum ești la „${u.titlu}”.` : ' Mai învață lecțiile de dinainte și încearcă din nou.')),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => acasa(c) }, '🗺️ Drumul'))));
    } catch (e) {
      pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => trimite(raspunsuri, sec) }, 'Încearcă din nou'))));
    }
  }
}

// =================================================================== fișele
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function textGratuit(g) {
  if (!g) return 'Fișa e încă închisă.';
  if (g.folosita) return 'Fișa gratuită a săptămânii a fost folosită. Săptămâna viitoare primești alta.';
  if (g.poate) return '🎁 Poți deschide fișa gratuită a săptămânii!';
  const rest = g.trebuie - g.zile;
  return `Învață ${g.trebuie} zile săptămâna aceasta (oricare) și primești o fișă gratuită (mai ai ${rest === 1 ? 'o zi' : `${rest} zile`}).`;
}

async function fiseEcran(c) {
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă fișele…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/fise`);
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  const g = d.gratuit;
  const deschide = async (f) => {
    try {
      await api(`/copii/${c.id}/fise/${f.id}/deschide`, {});
      fisa(c, f);
    } catch (e) {
      anunta(e.message);
    }
  };
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '📝 Fișele mele', h('small', {}, 'Câte o fișă după fiecare lecție nouă'))),
    g ? card(h('div', { class: 'f-serie' }, h('div', { class: 'f-zile' }, Array.from({ length: g.trebuie }, (_, i) => h('span', { class: i < Math.min(g.zile, g.trebuie) ? 'da' : '' }, i < g.zile ? '🔥' : '·'))), h('p', { class: 'f-sub' }, textGratuit(g)))) : null,
    card(
      d.fise.length
        ? d.fise.map((f) =>
            h('div', { class: 'f-copil' },
              h('span', { style: { fontSize: '2rem' } }, f.facuta ? '✅' : f.deschisa ? '📝' : '🔒'),
              h('div', { class: 'info' }, h('b', {}, f.titlu), h('div', {}, f.facuta ? `Făcută: ${f.correct} din ${f.total} corecte` : f.deschisa ? 'Te așteaptă!' : 'Închisă')),
              h('div', { class: 'act' },
                f.deschisa ? h('button', { class: f.facuta ? 'btn-mic' : 'f-btn', onclick: () => fisa(c, f) }, f.facuta ? '🔁 Din nou' : '▶ Fă fișa') : g?.poate ? h('button', { class: 'f-btn', onclick: () => deschide(f) }, '🎁 Deschide gratuit') : null)))
        : h('p', { class: 'f-sub' }, 'Încă nu ai fișe. Parcurge o lecție nouă și primești una! 🌟'),
    ),
  );
}

/** O fișă: 6 exerciții din lecție, pe tabletă sau tipărite. */
async function fisa(c, f) {
  try {
    await kooliGandeste(c, () => incarcaMotor(c?.grade), { ce: 'fișa' });
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  await bancile([f.lesson]);
  const L = window.JOCURI_LECTII.gaseste(f.lesson);
  const lista = genereaza([f.lesson], 6, mulberry(f.id * 7919 + 13));
  pagina(card(h('div', { class: 'f-intro' },
    h('div', { class: 'ic' }, '📝'),
    h('p', { class: 'f-sub' }, 'Fișă de lucru'),
    h('h1', {}, f.titlu || L?.titlu),
    h('p', { class: 'f-sub' }, '6 exerciții, fără grabă. Nu consumă din timpul zilei. ⏱️'),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => intrebari(`📝 ${f.titlu || L?.titlu}`, lista, trimite, () => fiseEcran(c), c) }, '▶ Pe tabletă'),
      h('button', { class: 'f-btn alb', onclick: () => tipareste(f.titlu || L?.titlu, lista, c) }, '🖨️ Tipărește')),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-link', onclick: () => fiseEcran(c) }, '← Fișele mele')))));
  async function trimite(raspunsuri) {
    pagina(card(h('p', { class: 'f-centru' }, 'Se salvează…')));
    try {
      const r = await api(`/copii/${c.id}/fise/${f.id}/gata`, { answers: raspunsuri });
      if (r.correct >= 4) window.Joc.sunet.victorie();
      pagina(card(
        h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, r.correct === r.total ? '🏆' : '📝'), h('h1', {}, r.correct === r.total ? 'Fișă perfectă!' : 'Fișă terminată!'), h('p', { class: 'f-sub' }, `${r.correct} corecte din ${r.total}`)),
        r.stelute || r.coins ? h('div', { class: 'f-recompensa' }, r.stelute ? h('span', {}, `+${r.stelute} ⭐`) : null, r.coins ? h('span', {}, `💰 +${r.coins} bănuți`) : null) : null,
        r.promisiune ? baraPromisiune(r.promisiune, r.promisiune.adunate - (r.stelute || 0), r.promisiune_atinsa) : null,
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => acasa(c) }, '🗺️ Drumul'), h('button', { class: 'f-btn alb', onclick: () => fiseEcran(c) }, '📝 Fișele'))));
    } catch (e) {
      pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => trimite(raspunsuri) }, 'Încearcă din nou'))));
    }
  }
}

function tipareste(titlu, lista, c) {
  const LIT = 'abcd';
  const ex = lista.map((e, i) =>
    h('li', {},
      e.potrivire
        ? [h('div', {}, e.potrivire.enunt || 'Unește perechile:'), h('div', { class: 't-pot' }, h('div', {}, e.potrivire.perechi.map((p) => h('div', {}, `• ${p[0]}`))), h('div', {}, [...e.potrivire.perechi].sort((a, b) => (a[1] > b[1] ? 1 : -1)).map((p) => h('div', {}, `• ${p[1]}`))))]
        : [h('div', {}, e.visual ? `${e.visual} ` : '', e.prompt), h('div', { class: 't-var' }, e.choices.map((x, k) => h('span', {}, `${LIT[k]}) ${x}`)))],
    ));
  const cheie = lista.map((e, i) => `${i + 1}. ${e.potrivire ? e.potrivire.perechi.map((p) => `${p[0]} – ${p[1]}`).join('; ') : `${LIT[e.correctIndex]}) ${e.choices[e.correctIndex]}`}`);
  const foaie = h('div', { class: 'f-tipar' },
    h('h1', {}, `📝 ${titlu}`),
    h('div', { class: 't-nume' }, `Nume: ${c.first_name} ____________   Data: ____________`),
    h('p', {}, 'Încercuiește răspunsul corect.'),
    h('ol', {}, ex),
    h('div', { class: 't-cheie' }, h('b', {}, 'Răspunsuri (pentru părinte): '), cheie.join('   ')));
  document.querySelector('.f-tipar')?.remove();
  document.body.append(foaie);
  window.print();
}

porneste();
