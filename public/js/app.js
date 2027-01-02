// Aplicația portalului: autentificare, navigare și meniu.
import { stat } from './stat.js';
import { api, stergeMemoria } from './api.js';
import { semnConexiune, pregatesteAutomat, cardFaraInternet } from './offline.js';
import { h, toast, ROLE_LABEL, ROLURI_PERSONAL, pageHead, card, fieldEl, formValues } from './ui.js';
import * as school from './views/school.js';
import { bandaExemplu } from './date-exemplu.js';
import { leagaDescarcarile } from './descarca.js';
import { sunetePornite, comutaSunete } from './sunete.js';
import { pornesteGhid, ghidLaPrimaIntrare } from './ghid.js';
import { pornesteContor, opresteContor } from './activitate.js';
import { asistent } from './asistent.js';
import { versiune, textVersiune } from './versiune.js';
import { pastreazaSarbatori } from './sarbatori.js';
// paginile se încarcă abia când sunt deschise (prima intrare nu mai descarcă tot codul aplicației, ~1,5 MB):
// fiecare nume de mai jos e o funcție care aduce modulul la prima folosire și apoi îl ține minte
const laCerere = (cale, ...nume) => Object.fromEntries(nume.map((n) => [n, (...a) => import(cale).then((m) => m[n](...a))]));
// portalul platformei (doar administratorii), clasa, întrebările, raportul și albumul: tot la cerere
const platform = laCerere('./views/platform.js', 'users', 'orgs', 'orgDetail', 'lansare', 'intrebariRaportate', 'dashboard', 'comunitateAdmin', 'statistici');
const classroom = {
  ...laCerere('./views/classroom.js', 'studentPage', 'playPage', 'classPage'),
  sectiuneClasa: (k) => (...a) => import('./views/classroom.js').then((m) => m.sectiuneClasa(k)(...a)),
};
const album = laCerere('./views/album.js', 'albumPage');
const questions = laCerere('./views/questions.js', 'questionsPage');
const raport = laCerere('./views/raport.js', 'raportPage');
const { unelte } = laCerere('./views/unelte.js', 'unelte');
const { mascotaPagina } = laCerere('./views/mascota.js', 'mascotaPagina');
const { expeditiePagina } = laCerere('./views/expeditie.js', 'expeditiePagina');
const { piesePagina } = laCerere('./views/piese.js', 'piesePagina');
const { cercetasPagina } = laCerere('./views/cercetas.js', 'cercetasPagina');
const { koolilandPagina } = laCerere('./views/kooliland.js', 'koolilandPagina');
const { experimentePagina } = laCerere('./views/experimente.js', 'experimentePagina');
const { ghicitoriPagina } = laCerere('./views/ghicitori.js', 'ghicitoriPagina');
const { povestiPagina } = laCerere('./views/povesti.js', 'povestiPagina');
const { stelePagina } = laCerere('./views/stele.js', 'stelePagina');
const { aziPagina } = laCerere('./views/azi.js', 'aziPagina');
const { scriemPagina } = laCerere('./views/scriem.js', 'scriemPagina');
const { atelierPagina, galeriePagina } = laCerere('./views/atelier.js', 'atelierPagina', 'galeriePagina');
const { sedintaElev, sedintaClasa } = laCerere('./views/sedinta.js', 'sedintaElev', 'sedintaClasa');
const { adeverintaPagina } = laCerere('./views/adeverinta.js', 'adeverintaPagina');
const { licentePagina } = laCerere('./views/licente.js', 'licentePagina');
const { jurnalPagina, utilizareScoala } = laCerere('./views/utilizare.js', 'jurnalPagina', 'utilizareScoala');
const { temePagina } = laCerere('./views/teme-sezon.js', 'temePagina');
const { evaluarePagina } = laCerere('./views/evaluare.js', 'evaluarePagina');
const { greseliPagina } = laCerere('./views/greseli.js', 'greseliPagina');
const { remedierePagina } = laCerere('./views/remediere.js', 'remedierePagina');
const { literatiePagina } = laCerere('./views/literatie.js', 'literatiePagina');
const { evaluareNationalaPagina } = laCerere('./views/evaluare-nationala.js', 'evaluareNationalaPagina');
const { raportCpPagina } = laCerere('./views/raport-cp.js', 'raportCpPagina');
const { evaluareFinalaPagina } = laCerere('./views/evaluare-finala.js', 'evaluareFinalaPagina');
const { primiiPagina, documentePagina } = laCerere('./views/primii.js', 'primiiPagina', 'documentePagina');
const { birouPagina, pontajPagina, documenteBirouPagina } = laCerere('./views/birou.js', 'birouPagina', 'pontajPagina', 'documenteBirouPagina');
const { registruPagina, adeverinteElevPagina } = laCerere('./views/secretariat.js', 'registruPagina', 'adeverinteElevPagina');
const { raportInvatarePagina } = laCerere('./views/raport-invatare.js', 'raportInvatarePagina');
const { legaturaClasaPagina, legaturaScoalaPagina } = laCerere('./views/legatura.js', 'legaturaClasaPagina', 'legaturaScoalaPagina');
const { planificarePagina } = laCerere('./views/planificare.js', 'planificarePagina');
const { raportZilnicPagina } = laCerere('./views/raport-zilnic.js', 'raportZilnicPagina');
const { calendarDirectorPagina } = laCerere('./views/calendar-director.js', 'calendarDirectorPagina');
const { pcoPagina } = laCerere('./views/pco.js', 'pcoPagina');
const { alopPagina } = laCerere('./views/alop.js', 'alopPagina');
const { cabPagina } = laCerere('./views/cab.js', 'cabPagina');
const { opmePagina } = laCerere('./views/opme.js', 'opmePagina');
const { forexebugPagina } = laCerere('./views/forexebug.js', 'forexebugPagina');
const { edusalPagina } = laCerere('./views/edusal.js', 'edusalPagina');
const { rapoartePagina } = laCerere('./views/rapoarte.js', 'rapoartePagina');
const { raportIrPagina } = laCerere('./views/raport-ir.js', 'raportIrPagina');
const { raportEnPagina } = laCerere('./views/raport-en.js', 'raportEnPagina');
const { invitaPagina, invitatiePagina } = laCerere('./views/invita.js', 'invitaPagina', 'invitatiePagina');
const { inscrierePagina, alaturaPagina, confirmaPagina, configScoli } = laCerere('./views/inscriere-scoala.js', 'inscrierePagina', 'alaturaPagina', 'confirmaPagina', 'configScoli');
const { scoliGratuitePagina } = laCerere('./views/scoli-gratuite.js', 'scoliGratuitePagina');
const { asistentIntrebariPagina } = laCerere('./views/asistent-intrebari.js', 'asistentIntrebariPagina');
const { cereriPrimiiPagina } = laCerere('./views/primii-admin.js', 'cereriPrimiiPagina');
const { manualPagina } = laCerere('./views/manual.js', 'manualPagina');
versiune();

// Sigla sKOOLplay (Kooli pe butonul de „play”), cu „by sKOOLvers” dedesubt.
const sigla = (cls = '') => h('span', { class: `sigla ${cls}`.trim() },
  h('img', { class: 'sigla-tot', src: '/img/logo/skoolplay.webp', alt: 'sKOOLplay', draggable: 'false', width: '480', height: '497' }),
  h('img', { class: 'sigla-semn', src: '/img/logo/skoolplay-semn-192.webp', alt: '', 'aria-hidden': 'true', draggable: 'false', width: '192', height: '192', loading: 'lazy' }),
  h('small', { class: 'sigla-by' }, 'by sKOOLvers'));

const state = { user: null, orgs: [], orgId: null };
const root = document.getElementById('app');

// ---------- Rute ----------
const routes = [
  ['/platforma', platform.dashboard, 'superadmin'],
  ['/platforma/scoli', platform.orgs, 'superadmin'],
  ['/platforma/scoli/:id', platform.orgDetail, 'superadmin'],
  ['/platforma/licente', licentePagina, 'superadmin'],
  ['/platforma/scoli-gratuite', scoliGratuitePagina, 'superadmin'],
  ['/platforma/intrebari-chat', asistentIntrebariPagina, 'superadmin'],
  ['/platforma/primii', cereriPrimiiPagina, 'superadmin'],
  ['/platforma/utilizatori', platform.users, 'superadmin'],
  ['/platforma/jurnal', jurnalPagina, 'superadmin'],
  ['/platforma/jurnal/scoala/:id', utilizareScoala, 'superadmin'],
  ['/platforma/intrebari-raportate', platform.intrebariRaportate, 'superadmin'],
  ['/platforma/comunitate', platform.comunitateAdmin, 'superadmin'],
  ['/platforma/lansare', platform.lansare, 'superadmin'],
  ['/platforma/teme', temePagina, 'superadmin'],
  ['/platforma/statistici', platform.statistici, 'superadmin'],
  ['/scoala/:orgId', school.dashboard],
  ['/scoala/:orgId/profesori', school.teachers],
  ['/scoala/:orgId/clase', school.classes],
  ['/scoala/:orgId/clasele-mele', school.myClasses],
  ['/scoala/:orgId/elevi', school.students],
  ['/scoala/:orgId/jocuri', school.games],
  ['/scoala/:orgId/jurnal', school.activity],
  ['/scoala/:orgId/intrebari', questions.questionsPage],
  ['/scoala/:orgId/primii', primiiPagina],
  ['/scoala/:orgId/birou', birouPagina],
  ['/scoala/:orgId/pontaj', pontajPagina],
  ['/scoala/:orgId/plata-cu-ora', pcoPagina],
  ['/scoala/:orgId/alop', alopPagina],
  ['/scoala/:orgId/cab', cabPagina],
  ['/scoala/:orgId/opme', opmePagina],
  ['/scoala/:orgId/forexebug', forexebugPagina],
  ['/scoala/:orgId/salarii', edusalPagina],
  ['/scoala/:orgId/rapoarte', rapoartePagina],
  ['/scoala/:orgId/documente', documentePagina],
  ['/scoala/:orgId/documente-birou', documenteBirouPagina],
  ['/scoala/:orgId/registru', registruPagina],
  ['/scoala/:orgId/adeverinte-elevi', adeverinteElevPagina],
  ['/scoala/:orgId/raport-ir', raportIrPagina],
  ['/scoala/:orgId/raport-invatare', raportInvatarePagina],
  ['/scoala/:orgId/legatura', legaturaScoalaPagina],
  ['/scoala/:orgId/calendar-director', calendarDirectorPagina],
  ['/scoala/:orgId/raport-en', raportEnPagina],
  ['/clasa/:id', classroom.classPage],
  ['/clasa/:id/joaca/:gameId', classroom.playPage],
  ['/clasa/:id/raport', raport.raportPage],
  ['/clasa/:id/unelte', unelte],
  ['/clasa/:id/mascota', mascotaPagina],
  ['/clasa/:id/expeditie', expeditiePagina],
  ['/clasa/:id/piese', piesePagina],
  ['/clasa/:id/cercetas', cercetasPagina],
  ['/clasa/:id/kooliland', koolilandPagina],
  ['/clasa/:id/experimente', experimentePagina],
  ['/clasa/:id/ghicitori', ghicitoriPagina],
  ['/clasa/:id/povesti', povestiPagina],
  ['/clasa/:id/stele', stelePagina],
  ['/clasa/:id/azi', aziPagina],
  ['/clasa/:id/scriem', scriemPagina],
  ['/clasa/:id/atelier', atelierPagina],
  ['/clasa/:id/galerie', galeriePagina],
  ...['recapitulare', 'teme', 'fise', 'bilet', 'provocarea-zilei', 'harta', 'diplome', 'parinti'].map((k) => [`/clasa/:id/${k}`, classroom.sectiuneClasa(k)]),
  ['/clasa/:id/teste', evaluarePagina],
  ['/clasa/:id/calificative', evaluarePagina],
  ['/clasa/:id/greseli', greseliPagina],
  ['/clasa/:id/remediere', remedierePagina],
  ['/clasa/:id/literatie', literatiePagina],
  ['/clasa/:id/evaluare-nationala', evaluareNationalaPagina],
  ['/clasa/:id/evaluare-finala', evaluareFinalaPagina],
  ['/clasa/:id/legatura', legaturaClasaPagina],
  ['/clasa/:id/planificare', planificarePagina],
  ['/clasa/:id/raportul-zilei', raportZilnicPagina],
  ['/clasa/:id/raport-anual', raportCpPagina],
  ['/clasa/:id/sedinta', sedintaClasa],
  ['/elev/:id/sedinta', sedintaElev],
  ['/elev/:id', classroom.studentPage],
  ['/elev/:id/album', album.albumPage],
  ['/profil', profilePage],
  ['/adeverinta', adeverintaPagina],
  ['/invita', invitaPagina],
  ['/manual', manualPagina],
];

function match(path) {
  for (const [pattern, view, need] of routes) {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => (keys.push(k), '([^/]+)')) + '/?$');
    const m = path.match(re);
    if (m) return { view, need, pattern, params: Object.fromEntries(keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])) };
  }
  return null;
}

export function navigate(path, { replace = false } = {}) {
  if (replace) history.replaceState(null, '', path);
  else history.pushState(null, '', path);
  render();
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-link]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.target === '_blank') return;
  e.preventDefault();
  navigate(a.getAttribute('href'));
});
// ⬇️ fișierele de la server (statele, exporturile pentru Excel, documentele) se cer cu fetch, nu prin navigare
leagaDescarcarile();
window.addEventListener('popstate', render);
// un buton care cere ceva serverului și primește un refuz (de ex. „doar învățătorul clasei…”) nu tace: arătăm mesajul
window.addEventListener('unhandledrejection', (e) => {
  const err = e.reason;
  if (!err || typeof err.status !== 'number' || err.status === 401 || !err.message) return;
  e.preventDefault();
  toast(err.status === 0 ? 'Nu e conexiune la internet. Încercați din nou.' : err.message, 'error');
});
window.addEventListener('auth:expired', () => {
  if (state.user) {
    state.user = null;
    toast('Sesiunea a expirat. Autentificați-vă din nou.', 'error');
    render();
  }
});

function homePath() {
  if (state.user.is_superadmin) return '/platforma';
  const org = state.orgs.find((o) => o.id === state.orgId) || state.orgs[0];
  if (!org) return '/profil';
  return acasaScoala(org);
}
// 🗂️ Biroul pentru grădinițele de stat: registrul, pontajul și contabilitatea sunt aceleași ca la școală. Grădinița nu intră
// printre școli (n-are clase, jocuri, lecții): pe paginile de mai jos, cu id-ul ei, meniul arată doar biroul.
const PAGINI_BIROU_GRADINITA = ['birou', 'pontaj', 'documente-birou', 'registru', 'plata-cu-ora', 'alop', 'cab', 'opme', 'forexebug', 'salarii', 'rapoarte'];
const PAGINI_EDUCATOARE = ['pontaj', 'plata-cu-ora'];
/** Grădinița cu acest id, dacă omul lucrează acolo (altfel undefined). */
export const gradinitaBirou = (id) => state.gradinite?.find((o) => o.id === Number(id)) || structuraLaScoala(id);
/** 🧸 Grădinița-structură a școlii cu acest id: educatoarele ei își trec pontajul la școală (doar pagina de pontaj). */
function structuraLaScoala(id) {
  const o = state.gradinite?.find((x) => x.scoala_coord === Number(id));
  return o ? { ...o, id: Number(id), gid: o.id, role: 'profesor', structura: true, doarPontaj: true } : undefined;
}
/** Pagina e voie pentru grădinița cu acest id? (educatoarele: doar pontajul și plata cu ora) */
function paginaBirouGradinita(path) {
  const m = path.match(/^\/scoala\/(\d+)\/([a-z-]+)$/);
  const g = m && gradinitaBirou(m[1]);
  if (!g) return null;
  const voie = g.doarPontaj ? ['pontaj'] : g.role === 'profesor' ? PAGINI_EDUCATOARE : PAGINI_BIROU_GRADINITA;
  return { g, voie: voie.includes(m[2]), acasa: `/scoala/${g.id}/${g.role === 'profesor' ? 'pontaj' : 'birou'}` };
}
// 🧸 Grădinița-structură: biroul ei e al școlii coordonatoare. Venit din portalul grădiniței (?gradinita=<id>&nume=…),
// omul rămâne cu meniul grădiniței pe paginile biroului școlii (Flavian, 28.12: „trebuie să rămânem tot la grădiniță”).
const CHEIE_STRUCTURA = 'je:birou-din-gradinita';
const PAGINI_LIBERE_GRADINITA = ['/profil', '/schimba-parola'];
/** Contextul grădiniței din care s-a deschis biroul (sau null). */
const dinGradinita = () => { try { return JSON.parse(sessionStorage.getItem(CHEIE_STRUCTURA) || 'null'); } catch { return null; } };
const uitaGradinita = () => { try { sessionStorage.removeItem(CHEIE_STRUCTURA); } catch { /* fără sessionStorage */ } };
function birouDinGradinita(path, routeOrgId) {
  const m = path.match(/^\/scoala\/(\d+)\/([a-z-]+)$/);
  const q = new URLSearchParams(location.search);
  try {
    if ((m || PAGINI_LIBERE_GRADINITA.includes(path)) && q.get('gradinita')) sessionStorage.setItem(CHEIE_STRUCTURA, JSON.stringify({ scoala: Number(m ? m[1] : q.get('scoala') || q.get('gradinita')), gid: Number(q.get('gradinita')), nume: String(q.get('nume') || 'Grădinița').slice(0, 120), privat: q.get('privat') === '1' }));
    const x = JSON.parse(sessionStorage.getItem(CHEIE_STRUCTURA) || 'null');
    if (!x) return null;
    if (!m && PAGINI_LIBERE_GRADINITA.includes(path)) return x; // „Contul meu” deschis din meniul grădiniței: rămâne meniul grădiniței
    if (!m || Number(m[1]) !== x.scoala || !PAGINI_BIROU_GRADINITA.includes(m[2])) { sessionStorage.removeItem(CHEIE_STRUCTURA); return null; } // altă pagină: înapoi la școală
    return Number(routeOrgId) === x.scoala ? x : null;
  } catch {
    return null;
  }
}
// 🔒 Paginile școlii (/scoala/<id>/<pagina>), după rol: aceleași ca în meniu. Deschisă după adresă de un rol fără drept,
// pagina spune „Nu aveți acces” (serverul oricum nu dă datele). Paginile care nu sunt aici (rapoartele) le hotărăște serverul:
// un refuz al lui arată același mesaj. Testul din test/acces-scoala.test.js ține tabelul la fel ca meniul și manualul.
const TOTI = ['director', 'profesor', 'secretariat', 'contabilitate', 'proiect'];
const ACCES_SCOALA = {
  '': ['director'],
  profesori: ['director'],
  clase: ['director'],
  elevi: ['director'],
  jurnal: ['director'],
  'raport-en': ['director'],
  'clasele-mele': ['director', 'profesor'],
  jocuri: ['director', 'profesor'],
  intrebari: ['director', 'profesor'],
  primii: TOTI, // echipa de proiect poate avea și personal; serverul arată fiecăruia ce îi e permis
  'raport-ir': ['director', 'profesor'],
  'raport-invatare': ['director', 'profesor'],
  legatura: ['director', 'secretariat'],
  'calendar-director': ['director', 'secretariat'],
  registru: ['director', 'secretariat'],
  'adeverinte-elevi': ['director', 'secretariat'],
  'documente-birou': ['director', 'secretariat', 'contabilitate'],
  alop: ['director', 'secretariat', 'contabilitate'],
  cab: ['director', 'secretariat', 'contabilitate'],
  opme: ['director', 'secretariat', 'contabilitate'],
  forexebug: ['director', 'secretariat', 'contabilitate'],
  salarii: ['director', 'secretariat', 'contabilitate'],
  'plata-cu-ora': ['director', 'profesor', 'secretariat', 'contabilitate'],
  birou: TOTI,
  pontaj: TOTI,
  documente: TOTI,
};
/** Are voie omul pe pagina școlii deschise? (null: nu e o pagină a școlii sau o hotărăște serverul) */
function voieScoala(path) {
  const m = path.match(/^\/scoala\/(\d+)(?:\/([a-z-]+))?\/?$/);
  if (!m || state.user.is_superadmin) return null;
  const org = state.orgs.find((o) => o.id === Number(m[1]));
  if (!org) return gradinitaBirou(m[1]) ? null : { voie: false }; // nu e școala lui (biroul grădiniței are regula lui)
  const roluri = ACCES_SCOALA[m[2] || ''];
  return roluri ? { voie: roluri.includes(org.role), org, panou: !m[2] } : null;
}
/** „🔒 Nu aveți acces la această pagină”, cu butonul spre pagina de start a omului. */
function faraAcces(detaliu) {
  return h('div', { class: 'fara-acces', role: 'alert' },
    pageHead('🔒 Nu aveți acces la această pagină'),
    card(null, [
      h('p', {}, 'Pagina aceasta este pentru alte roluri din școală. Dacă aveți nevoie de ea, vorbiți cu directorul școlii.'),
      detaliu ? h('p', { class: 'muted small' }, detaliu) : null,
      h('a', { class: 'btn btn-primary', href: homePath(), 'data-link': '' }, '⬅ Înapoi la pagina mea')]));
}

/** Pagina de start a școlii, după rol: directorul în panou, personalul în birou, profesorii la clasele lor. */
const acasaScoala = (o) => (o.role === 'director' ? `/scoala/${o.id}` : ROLURI_PERSONAL.includes(o.role) ? `/scoala/${o.id}/birou` : `/scoala/${o.id}/clasele-mele`);

async function loadMe() {
  const me = await api.get('/auth/me');
  state.user = me.user;
  // 🧸 grădinițele au portalul lor (/gradinita): nu apar printre școli, iar cine are doar grădinițe merge direct acolo
  state.gradinite = me.orgs.filter((o) => o.type === 'gradinita');
  // 🎒 la fel after-school-urile (/after-school): nici ele nu apar printre școli
  state.afterSchool = me.orgs.filter((o) => o.type === 'after_school');
  state.orgs = me.orgs.filter((o) => o.type !== 'gradinita' && o.type !== 'after_school');
  const saved = Number(localStorage.getItem('je:org'));
  state.orgId = state.orgs.some((o) => o.id === saved) ? saved : state.orgs[0]?.id ?? null;
  pastreazaSarbatori(state.orgs.find((o) => o.id === state.orgId));
  preincarcaCatalog();
  if (me.user) window.Limba?.cont(me.user.limba, 'cont'); // 🌐 limba din cont (js/limba/start.js)
  // 🆕 „Ce e nou”: o dată pe dispozitiv, la prima intrare după o versiune nouă (încărcat doar la nevoie)
  if (state.user?.acord && !state.user.must_change_password && !noutatiCerute) {
    noutatiCerute = true;
    setTimeout(() => import('./noutati-fereastra.mjs').then((m) => m.aratNoutati({ produs: 'scoala', superadmin: !!state.user?.is_superadmin })).catch(() => {}), 1200);
  }
}
let noutatiCerute = false;
// Catalogul lecțiilor (~250 KB comprimat) îl cer raportul, fișa elevului, întrebările, ședința, temele: îl aducem în fundal,
// după prima pagină, când browserul e liber, ca prima dintre aceste pagini să nu-l mai aștepte (pe internet lent: câteva secunde câștigate).
let catalogCerut = false;
function preincarcaCatalog() {
  if (catalogCerut || !state.user || !state.orgs?.some((o) => ['profesor', 'director', 'proiect'].includes(o.role))) return;
  catalogCerut = true;
  // pe internet lent sau cu „economisire date” nu-l aducem dinainte: vine abia când e deschisă o pagină care îl cere
  try {
    const c = navigator.connection;
    if (c && (c.saveData || /(^|-)[23]g$/.test(c.effectiveType || ''))) return;
  } catch {}
  const porneste = () => import('./lectii.js').then((m) => m.catalogLectii()).catch(() => {});
  // abia după ce prima pagină s-a încărcat de tot și browserul e liber: nu ia din viteza primei afișări
  const dupa = () => setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(porneste, { timeout: 8000 }) : porneste()), 2500);
  if (document.readyState === 'complete') dupa();
  else window.addEventListener('load', dupa, { once: true });
}

export function setOrg(orgId) {
  if (orgId && orgId !== state.orgId) {
    state.orgId = orgId;
    localStorage.setItem('je:org', String(orgId));
    pastreazaSarbatori(state.orgs.find((o) => o.id === orgId));
  }
}

// ---------- Fără internet ----------
const JOCURI_OFFLINE = [
  ['sotron', '👣 Șotron'],
  ['elasticul', '🤸 Elasticul'],
  ['ratele-si-vanatorii', '🦆 Rațele și vânătorii'],
  ['fazan', '🐓 Fazan'],
  ['x-si-0', '❌ X și 0'],
  ['nu-te-supara-frate', '🎲 Nu te supăra, frate!'],
  ['sarpele', '🐍 Șarpele'],
  ['vapoare', '🚢 Vapoare'],
  ['spanzuratoarea', '🔤 Ghicește cuvântul'],
  ['tari-orase', '🗺️ Țări, orașe'],
  ['statuile', '🗿 Statuile'],
  ['quiz-arena', '🏟️ Quiz Arena'],
  ['matematica-aventurilor', '💰 Matematica Aventurilor'],
  ['academia-cuvintelor', '🎓 Academia Cuvintelor'],
  ['escape-classroom', '🚪 Escape Classroom'],
  ['edu-olympics', '🏅 Edu Olympics'],
  ['atelierul-logicii', '🤖 Atelierul de Logică'],
  ['pictorii-isteti', '🎨 Pictorii isteți'],
];
function offlinePage() {
  return h(
    'div',
    { class: 'auth-page' },
    h(
      'div',
      { class: 'card', style: { maxWidth: '640px', margin: '40px auto' } },
      h('h1', {}, '📴 Nu e internet'),
      h('p', {}, 'Platforma are nevoie de internet pentru elevi, recompense și rapoarte. Jocurile deschise deja pe acest calculator merg și fără internet (fără recompense):'),
      h('div', { class: 'actions' }, JOCURI_OFFLINE.map(([id, t]) => h('a', { class: 'btn', href: `/games/${id}/index.html` }, t))),
      h('p', { class: 'muted small' }, 'Rezultatele jocurilor întrerupte de internet se salvează singure când revine conexiunea.'),
      h('button', { class: 'btn btn-primary', onclick: () => location.reload() }, '🔄 Încearcă din nou'),
    ),
  );
}
window.addEventListener('online', () => state.user == null && render());

// Clasele profesorului (elevii și întrebările lor) se țin pe dispozitiv, ca jocurile să pornească și fără internet.
let clasePastrate = false;
function pastreazaClasele() {
  if (clasePastrate || !state.orgId || !navigator.onLine) return;
  // secretariatul și contabilitatea nu au clase și nu joacă: nu cerem jocurile (ar primi „interzis”)
  if (!state.orgs.some((o) => ['director', 'profesor'].includes(o.role))) return;
  clasePastrate = true;
  setTimeout(async () => {
    try {
      await api.get('/auth/me'); // contul, așa cum e acum (după acord sau schimbarea parolei)
      await api.get('/games');
      for (const o of state.orgs) {
        const { classes } = await api.get(`/orgs/${o.id}/classes?mine=1`);
        for (const c of classes.slice(0, 12)) await Promise.all([api.get(`/classes/${c.id}`), api.get(`/classes/${c.id}/questions`).catch(() => {})]);
      }
    } catch {
      clasePastrate = false;
    }
  }, 6000);
}

/** O pagină care are nevoie de internet, deschisă fără internet: arătăm ce merge (clasele și jocurile lor). */
async function paginaFaraInternet() {
  const orgId = state.orgId;
  const [clase, jocuri] = await Promise.all([
    orgId ? api.get(`/orgs/${orgId}/classes?mine=1`).then((r) => r.classes).catch(() => []) : [],
    api.get('/games').then((r) => r.games).catch(() => []),
  ]);
  return h('div', {},
    pageHead('📴 Nu e internet', { sub: 'Pagina aceasta are nevoie de internet. Jocurile merg și acum: alegeți clasa și jocul. Rezultatele se salvează singure când revine conexiunea.' }),
    clase.length && jocuri.length
      ? clase.map((c) => card(`🏫 ${c.name}`, h('div', { class: 'actions', style: { flexWrap: 'wrap' } }, jocuri.map((g) => h('a', { class: 'btn', href: `/clasa/${c.id}/joaca/${g.id}`, 'data-link': '' }, `${g.icon} ${g.title}`)))))
      : card(null, h('p', {}, 'Pe acest calculator nu s-au descărcat încă jocurile. Data viitoare când aveți internet, deschideți platforma o dată: jocurile se descarcă singure.')),
    h('button', { class: 'btn btn-primary', onclick: () => render() }, '🔄 Încearcă din nou'));
}

// ---------- Randare ----------
let renderSeq = 0;
async function render() {
  const seq = ++renderSeq;
  if (state.user === undefined || state.user === null) {
    try {
      await loadMe();
    } catch (e) {
      state.user = null;
      if (e?.status === 0 && seq === renderSeq) return root.replaceChildren(offlinePage());
    }
  }
  if (seq !== renderSeq) return;
  const path = location.pathname;
  asistent({ public: state.user ? 'scoala' : 'vizitator' }).arata(true); // 💬 Kooli, asistentul pentru adulți

  const resetare = new URLSearchParams(location.search).get('resetare');
  if (resetare && path === '/autentificare') return root.replaceChildren(await resetarePage(resetare));
  // 🏫 gratuitatea pentru școli: „Încercați gratuit”, linkul colegului din aceeași școală, confirmarea emailului
  const intrareGratuit = { gata: () => ((state.user = undefined), navigate('/', { replace: true })), autPage: (t, cont) => caseta(t, ...cont) };
  if (path === '/incercati-gratuit') {
    const pag = await inscrierePagina(intrareGratuit);
    if (seq === renderSeq) root.replaceChildren(pag);
    return;
  }
  const alatura = path.match(/^\/alatura-te\/([\w-]{10,40})\/?$/);
  if (alatura) {
    const pag = await alaturaPagina(alatura[1], intrareGratuit);
    if (seq === renderSeq) root.replaceChildren(pag);
    return;
  }
  if (path === '/confirma-email') {
    const pag = await confirmaPagina(new URLSearchParams(location.search).get('cod') || '', intrareGratuit);
    if (seq === renderSeq) root.replaceChildren(pag);
    return;
  }
  // linkul de invitație al unui coleg: pagina se deschide și fără cont
  const invitatie = path.match(/^\/invitatie\/([\w-]{10,40})\/?$/);
  if (invitatie) {
    const pag = await invitatiePagina(invitatie[1], { gata: () => ((state.user = undefined), navigate('/', { replace: true })), autPage: (t, cont) => caseta(t, ...cont) });
    if (seq === renderSeq) root.replaceChildren(pag);
    return;
  }
  if (!state.user) {
    // linkul deschis fără cont (de ex. dintr-un email) se ține minte și se deschide după autentificare
    if (path !== '/autentificare' && path !== '/' && path.startsWith('/') && !path.startsWith('//')) {
      try { sessionStorage.setItem('dupaAutentificare', path + location.search); } catch {}
    }
    if (path !== '/autentificare') history.replaceState(null, '', '/autentificare');
    return root.replaceChildren(loginPage());
  }
  if (state.user.must_change_password) {
    if (path !== '/schimba-parola') history.replaceState(null, '', '/schimba-parola');
    return root.replaceChildren(changePasswordPage(true));
  }
  if (!state.user.acord) return root.replaceChildren(acordPage());
  // 🧸 cine are doar grădinițe merge în portalul grădiniței (după parola nouă și acord, care se fac aici)
  // (în afară de paginile biroului grădiniței, deschise din portal cu „🗂️ Biroul și contabilitatea”)
  const birouGr = state.user.is_superadmin ? null : paginaBirouGradinita(path);
  if (birouGr && !birouGr.voie) return navigate(birouGr.acasa, { replace: true });
  if (path === '/manual' && (dinGradinita() || (!state.user.is_superadmin && !state.orgs.length && state.gradinite?.length))) return location.replace('/gradinita/ajutor');
  if (!state.user.is_superadmin && !state.orgs.length && state.gradinite?.length && !birouGr && !PAGINI_LIBERE_GRADINITA.includes(path)) return location.replace('/gradinita');
  if (!state.user.is_superadmin && !state.orgs.length && !state.gradinite?.length && state.afterSchool?.length && !PAGINI_LIBERE_GRADINITA.includes(path)) return location.replace('/after-school');
  if (path === '/' || path === '/autentificare') uitaGradinita(); // prima pagină a școlii: meniul școlii
  if (path === '/' || path === '/autentificare' || path === '/schimba-parola') return navigate(homePath(), { replace: true });
  // jocurile pentru „Tabla fără internet” (~150 MB) se descarcă singure doar la cine predă (profesori, director),
  // pe un ecran mare (tabla, laptopul): nu pe telefonul secretarei sau al contabilei
  const preda = state.orgs?.some((o) => ['profesor', 'director'].includes(o.role));
  const ecranMare = matchMedia('(min-width: 900px) and (pointer: fine), (min-width: 1200px)').matches;
  // pe biroul grădiniței nu pornește ghidul școlii (vorbește de clase și jocuri)
  if (!state.user.is_superadmin) ((preda && ecranMare) && pregatesteAutomat(), pastreazaClasele(), birouGr || new URLSearchParams(location.search).get('gradinita') || dinGradinita() || ghidLaPrimaIntrare(state.user.id), pornesteContor(() => state.orgId));

  const r = match(path);
  if (r?.params.orgId && !birouGr) setOrg(Number(r.params.orgId));
  const main = h('main', { class: 'main' });
  // meniul din stânga rămâne unde l-a lăsat învățătorul (nu sare sus la fiecare apăsare)
  const meniuVechi = root.querySelector('.sidebar');
  const derulat = meniuVechi ? meniuVechi.scrollTop : 0;
  root.replaceChildren(layout(main, path, r?.params.orgId ? Number(r.params.orgId) : null));
  if (derulat) root.querySelector('.sidebar').scrollTop = derulat;
  // la prima deschidere, pagina dintr-un grup al meniului se vede în meniu; filele de sus arată fila paginii
  else root.querySelector('.sidebar .nav-grup .nav-link.active')?.scrollIntoView({ block: 'nearest' });
  const file = root.querySelector('.meniu-file');
  const fila = file?.querySelector('.fila.activa');
  if (fila && file.scrollWidth > file.clientWidth) file.scrollLeft = fila.offsetLeft - (file.clientWidth - fila.offsetWidth) / 2;
  window.scrollTo(0, 0);

  if (!r || (r.need === 'superadmin' && !state.user.is_superadmin)) {
    main.append(pageHead('Pagina nu există'), h('p', {}, h('a', { href: homePath(), 'data-link': '' }, 'Înapoi la pagina principală')));
    return;
  }
  const acces = birouGr ? null : voieScoala(path);
  if (acces && !acces.voie && acces.panou && acces.org) return navigate(acasaScoala(acces.org), { replace: true }); // „Școala” din meniu: pagina lui de start
  if (acces && !acces.voie) return main.append(faraAcces());
  if (!state.user.is_superadmin) stat('scoala', r.pattern.slice(1) || 'acasa'); // 📊 ce pagini se folosesc (server/statistici.js)
  // cât vin datele: rotița și un schelet al paginii (apar după 150 ms, ca paginile rapide să nu clipească)
  main.append(h('div', { class: 'incarca-pagina', role: 'status', 'aria-live': 'polite' },
    h('div', { class: 'schelet schelet-titlu' }), h('div', { class: 'schelet schelet-sub' }),
    h('p', { class: 'muted se-incarca' }, 'Se încarcă…'),
    h('div', { class: 'schelet-carduri' }, h('div', { class: 'schelet schelet-card' }), h('div', { class: 'schelet schelet-card' }), h('div', { class: 'schelet schelet-card' }))));
  try {
    const ctx = { ...state, params: r.params, navigate, refresh: reincarca, setOrg };
    const content = await r.view(ctx);
    if (seq !== renderSeq) return;
    main.replaceChildren(content);
  } catch (err) {
    if (seq !== renderSeq) return;
    if (err.status === 0) return main.replaceChildren(await paginaFaraInternet());
    if (err.status === 403) return main.replaceChildren(faraAcces(err.message)); // serverul a refuzat: același mesaj, cu motivul lui
    main.replaceChildren(pageHead('Nu am putut încărca pagina'), h('p', { class: 'form-error' }, err.message));
  }
}

export const rerender = render;
// după o schimbare (clasă nouă, redenumită, alt învățător) și „Clasa mea” din meniu se citește din nou
function reincarca() {
  claseCache = { orgId: null, clase: null };
  return render();
}

// notificarea din meniu: câte întrebări raportate sunt de verificat (se actualizează la fiecare pagină și la fiecare minut)
let raportariNoi = 0;
function puneNumar(link) {
  link.querySelector('.nav-badge')?.remove();
  if (raportariNoi > 0) link.append(h('span', { class: 'nav-badge', title: `${raportariNoi} de verificat` }, String(raportariNoi)));
}
// 🎯 Cereri PRIMII: câte cereri de documente trimise de școli nu au fost încă luate în lucru
function badgeCereriPrimii(link) {
  api.get('/platform/primii/cereri/numar').then((r) => {
    link.querySelector('.nav-badge')?.remove();
    if (r.noi > 0) link.append(h('span', { class: 'nav-badge', title: `${r.noi} de pregătit` }, String(r.noi)));
  }).catch(() => {});
  return link;
}
// 💬 Legătura cu părinții: mesaje necitite și cereri noi (în clasă) sau cereri noi pentru secretariat (în școală)
function badgeLegatura(link, url) {
  api.get(url).then((r) => {
    link.querySelector('.nav-badge')?.remove();
    if (r.noi > 0) link.append(h('span', { class: 'nav-badge', title: `${r.noi} noi` }, String(r.noi)));
  }).catch(() => {});
  return link;
}
function badgeRaportari(link) {
  puneNumar(link);
  api.get('/platform/intrebari-raportate/numar').then((r) => ((raportariNoi = r.noi), puneNumar(link))).catch(() => {});
  return link;
}
window.addEventListener('raportari-intrebari', (e) => {
  raportariNoi = e.detail || 0;
  document.querySelectorAll('a[href="/platforma/intrebari-raportate"]').forEach(puneNumar);
});
setInterval(() => {
  const l = document.querySelector('a[href="/platforma/intrebari-raportate"]');
  if (l) api.get('/platform/intrebari-raportate/numar').then((r) => ((raportariNoi = r.noi), puneNumar(l))).catch(() => {});
}, 60e3);

function layout(main, path, routeOrgId) {
  const u = state.user;
  const navLink = (href, ico, label, exact = false) =>
    h(
      'a',
      { href, 'data-link': '', title: label, class: `nav-link ${(exact ? path === href : path === href || path.startsWith(href + '/')) ? 'active' : ''}` },
      h('span', { class: 'ico' }, ico),
      h('span', { class: 'nav-text' }, label),
    );
  // grupurile din meniu (🗂️ Biroul școlii, 💼 Contabilitate): un titlu care se deschide în jos, cu paginile lui;
  // pe pagina unui grup, aceleași pagini apar și ca file sus (ca la alegerea materiei înainte de joc)
  const grupuri = [];
  const grup = (cheie, ico, label, linkuri) => {
    const l = linkuri.filter(Boolean);
    if (l.length < 2) return l[0] || null;
    const aici = l.some((x) => x.classList.contains('active'));
    grupuri.push({ cheie, ico, label, linkuri: l, aici });
    return grupMeniu(cheie, ico, label, l, aici);
  };

  const sections = [];
  if (u.is_superadmin) {
    sections.push(
      h(
        'nav',
        { class: 'nav-section' },
        h('div', { class: 'nav-title' }, 'Platformă'),
        navLink('/platforma', '📊', 'Panou general', true),
        navLink('/platforma/scoli', '🏫', 'Școli'),
        navLink('/platforma/licente', '🔑', 'Licențe'),
        navLink('/platforma/scoli-gratuite', '🎁', 'Școli înscrise gratuit'),
        navLink('/platforma/intrebari-chat', '💬', 'Întrebări din chat'),
        badgeCereriPrimii(navLink('/platforma/primii', '🎯', 'Cereri PRIMII')),
        navLink('/platforma/utilizatori', '👥', 'Utilizatori'),
        navLink('/platforma/statistici', '📈', 'Statistici de utilizare'),
        navLink('/platforma/jurnal', '📜', 'Jurnal activitate'),
        badgeRaportari(navLink('/platforma/intrebari-raportate', '🚩', 'Întrebări raportate')),
        navLink('/platforma/comunitate', '🌍', 'Comunitatea învățătorilor'),
        navLink('/platforma/teme', '🎨', 'Teme de sezon'),
        navLink('/platforma/lansare', '🚀', 'Pregătire lansare'),
      ),
    );
  }
  // 🧸 portalul grădiniței e o pagină separată (fără data-link: se încarcă alt cod, nu o pagină a școlii)
  const structura = birouDinGradinita(path, routeOrgId);
  if ((state.gradinite?.length || u.is_superadmin) && !structura && !(routeOrgId && !u.is_superadmin && gradinitaBirou(routeOrgId)))
    sections.push(h('nav', { class: 'nav-section' }, h('div', { class: 'nav-title' }, 'Grădinița'),
      h('a', { href: '/gradinita', title: 'Portalul grădiniței', class: 'nav-link' }, h('span', { class: 'ico' }, '🧸'), h('span', { class: 'nav-text' }, 'Portalul grădiniței'))));

  const orgId = routeOrgId || state.orgId;
  const gr = routeOrgId && !u.is_superadmin ? gradinitaBirou(routeOrgId) : null;
  const org = gr || state.orgs.find((o) => o.id === orgId);
  const role = u.is_superadmin && !org ? 'superadmin' : org?.role;
  const orgS = structura && (state.orgs.find((o) => o.id === structura.scoala) || gradinitaBirou(structura.scoala));
  const grMeniu = gr || (structura && (orgS || u.is_superadmin)
    ? { id: structura.scoala, gid: structura.gid, name: structura.nume, role: orgS?.role || 'director', structura: structura.scoala !== structura.gid, privat: structura.privat, doarPontaj: !!orgS?.doarPontaj, laScoala: structura.scoala !== structura.gid && state.orgs.some((o) => o.id === structura.scoala) }
    : null);
  if (grMeniu) sections.push(meniuBirouGradinita(grMeniu, navLink, grup));
  else if (orgId && (org || (u.is_superadmin && routeOrgId))) {
    const base = `/scoala/${orgId}`;
    const isAdmin = role === 'director' || u.is_superadmin;
    const personal = ROLURI_PERSONAL.includes(role);
    const grupContabilitate = () =>
      grup('contabilitate', '💼', 'Contabilitate', [
        navLink(`${base}/plata-cu-ora`, '🕐', 'Plata cu ora'),
        navLink(`${base}/alop`, '🧾', 'ALOP și CFP'),
        navLink(`${base}/cab`, '📑', 'Bugetul și CAB'),
        navLink(`${base}/opme`, '💸', 'Plăți (OPME)'),
        navLink(`${base}/forexebug`, '📅', 'Forexebug'),
        navLink(`${base}/salarii`, '💶', 'Salarii (EduSAL)'),
        navLink(`${base}/rapoarte`, '📊', 'Rapoarte'),
      ]);
    const switcher =
      state.orgs.length > 1
        ? h(
            'select',
            {
              class: 'org-switch',
              'data-fara-traducere': '',
              onchange: (e) => {
                setOrg(Number(e.target.value));
                navigate(homePath());
              },
            },
            state.orgs.map((o) => h('option', { value: o.id, selected: o.id === orgId }, o.name)),
          )
        : null;
    sections.push(
      h(
        'nav',
        { class: 'nav-section' },
        h('div', { class: 'nav-title', 'data-fara-traducere': org ? '' : null }, org ? org.name : 'Școala'),
        switcher,
        ...(personal
          ? [
              grup('birou', '🗂️', 'Biroul școlii', [
                navLink(`${base}/birou`, '🏠', 'Panoul biroului'),
                role === 'secretariat' ? navLink(`${base}/calendar-director`, '🗓️', 'Calendarul directorului') : null,
                navLink(`${base}/pontaj`, '⏱️', 'Pontaj'),
                role !== 'proiect' ? navLink(`${base}/documente-birou`, '🗄️', 'Documentele biroului') : null,
                role === 'secretariat' ? navLink(`${base}/registru`, '📒', 'Registrul de intrări-ieșiri') : null,
                role === 'secretariat' ? navLink(`${base}/adeverinte-elevi`, '📄', 'Adeverințe pentru elevi') : null,
                role === 'secretariat' ? badgeLegatura(navLink(`${base}/legatura`, '💬', 'Cereri de la părinți'), `/orgs/${orgId}/legatura/noi`) : null,
              ]),
              role !== 'proiect' ? grupContabilitate() : null,
              navLink(`${base}/documente`, '📁', 'Documentele proiectului'),
            ]
          : [
              isAdmin ? navLink(base, '🏠', 'Panoul școlii', true) : null,
              isAdmin ? navLink(`${base}/calendar-director`, '🗓️', 'Calendarul directorului') : null,
              navLink(`${base}/clasele-mele`, '⭐', 'Clasele mele'),
              isAdmin ? navLink(`${base}/clase`, '🏷️', 'Toate clasele') : null,
              isAdmin ? navLink(`${base}/profesori`, '🎓', 'Profesori și personal') : null,
              isAdmin ? navLink(`${base}/elevi`, '🎒', 'Elevi') : null,
              navLink(`${base}/jocuri`, '🎮', 'Jocuri'),
              navLink(`${base}/intrebari`, '❓', 'Întrebări'),
              navLink(`${base}/primii`, '🎯', 'PRIMII'),
              isAdmin ? navLink(`${base}/raport-ir`, '📈', 'Raportul ÎR') : null,
              isAdmin ? navLink(`${base}/raport-en`, '🏁', 'Raportul EN') : null,
              navLink(`${base}/raport-invatare`, '🧭', 'Raportul învățării'),
              isAdmin ? badgeLegatura(navLink(`${base}/legatura`, '💬', 'Legătura cu părinții'), `/orgs/${orgId}/legatura/noi`) : null,
              isAdmin ? navLink(`${base}/jurnal`, '📜', 'Jurnal') : null,
              // profesorii: doar pontajul și plata cu ora (un singur link în grup = linkul simplu, fără titlu)
              grup('birou', '🗂️', 'Biroul școlii', [
                isAdmin ? navLink(`${base}/birou`, '🏠', 'Panoul biroului') : null,
                navLink(`${base}/pontaj`, '⏱️', 'Pontaj'),
                isAdmin ? navLink(`${base}/documente-birou`, '🗄️', 'Documentele biroului') : null,
                isAdmin ? navLink(`${base}/registru`, '📒', 'Registrul de intrări-ieșiri') : null,
                isAdmin ? navLink(`${base}/adeverinte-elevi`, '📄', 'Adeverințe pentru elevi') : null,
              ]),
              isAdmin ? grupContabilitate() : grup('contabilitate', '💼', 'Contabilitate', [navLink(`${base}/plata-cu-ora`, '🕐', 'Plata cu ora')]),
            ]),
      ),
    );
  }

  if (orgId && org && !grMeniu && !ROLURI_PERSONAL.includes(org.role)) sections.push(meniuClasa(orgId, path, navLink));

  const sidebar = h(
    'aside',
    { class: grMeniu ? 'sidebar tema-gradinita' : 'sidebar' },
    h(
      'div',
      { class: 'sidebar-top' },
      grMeniu ? h('a', { href: `/gradinita?org=${grMeniu.gid || grMeniu.id}`, class: 'logo', title: 'Portalul grădiniței' }, sigla('in-bara')) : h('a', { href: '/', 'data-link': '', class: 'logo', title: 'sKOOLplay' }, sigla('in-bara')),
      h('button', { class: 'meniu-strange', title: 'Micșorează / mărește meniul', 'aria-label': 'Micșorează sau mărește meniul', onclick: strangeMeniul }, h('span', { 'aria-hidden': 'true' }, '«')),
    ),
    sections,
    h(
      'div',
      { class: 'sidebar-footer' },
      h('div', { class: 'me' }, h('div', { class: 'me-name', 'data-fara-traducere': '' }, u.name), h('div', { class: 'me-role' }, u.is_superadmin ? ROLE_LABEL.superadmin : gr && org.role === 'profesor' ? 'Educatoare' : ROLE_LABEL[org?.role] || '')),
      butonSunete(),
      window.Limba?.loc('sidebar-limba', 'cont'),
      u.is_superadmin || grMeniu || ROLURI_PERSONAL.includes(org?.role) ? null : navLink('/invita', '🤝', 'Invită un coleg'),
      u.is_superadmin || grMeniu || ROLURI_PERSONAL.includes(org?.role) ? null : navLink('/adeverinta', '🎖️', 'Adeverință portofoliu'),
      grMeniu
        ? h('a', { href: `/gradinita/ajutor?org=${grMeniu.gid || grMeniu.id}`, title: 'Manualul grădiniței', class: 'nav-link' }, h('span', { class: 'ico' }, '📘'), h('span', { class: 'nav-text' }, 'Manualul grădiniței'))
        : navLink('/manual', '📘', 'Manualul aplicației'),
      navLink('/profil', '👤', 'Contul meu'),
      h('a', { href: '#', class: 'nav-link', title: 'Ieșire', onclick: logout }, h('span', { class: 'ico' }, '🚪'), h('span', { class: 'nav-text' }, 'Ieșire')),
    ),
  );
  sidebar.addEventListener('click', (e) => e.target.closest('a') && sidebar.classList.remove('open'));
  const toggle = h('button', { class: 'btn menu-toggle', onclick: () => sidebar.classList.toggle('open') }, '☰ Meniu');
  return h('div', { class: `layout ${meniuMic() ? 'meniu-mic' : ''}` }, sidebar, h('div', { class: 'coloana-main' }, h('div', { class: 'topbar-mobile' }, toggle, h('a', grMeniu ? { href: `/gradinita?org=${grMeniu.gid || grMeniu.id}`, class: 'logo-mobil' } : { href: '/', 'data-link': '', class: 'logo-mobil' }, h('img', { src: '/img/logo/skoolplay-text.webp', alt: 'sKOOLplay', width: '600', height: '122', loading: 'lazy' }))), baraSus(path), fileGrup(grupuri.find((g) => g.aici)), bandaExemplu(path), main));
}

/** 🧸 Grupele grădiniței în meniul biroului (testarea v138): aceleași ca „🧸 Grupele mele” din portal (grupele văzute de
 *  rol), cerute o dată de la portalul grădiniței și ținute pe sesiune; fiecare grupă se deschide în portal (?org=). */
function grupeGradinitaInMeniu(gid) {
  const loc = h('div', { class: 'grupe-gradinita-meniu' });
  const cheie = `je:grupe-gradinita:${gid}`;
  const pune = (grupe) => {
    const linkuri = grupe.map((x) => h('a', { href: `/gradinita/grupa/${x.id}?org=${gid}`, title: x.nume, class: 'nav-link' }, h('span', { class: 'ico' }, '🧸'), h('span', { class: 'nav-text' }, x.nume)));
    loc.replaceChildren(...(linkuri.length > 1 ? [grupMeniu('grupe-gradinita', '🧸', 'Grupele mele', linkuri, false)] : linkuri));
  };
  let tinut = null;
  try { tinut = JSON.parse(sessionStorage.getItem(cheie) || 'null'); } catch { /* fără sessionStorage */ }
  if (Array.isArray(tinut)) pune(tinut);
  else api.get(`/gradinita/${gid}`).then((d) => {
    const grupe = (d.grupe?.length ? d.grupe : d.toate_grupele || []).map((x) => ({ id: x.id, nume: x.nume }));
    try { sessionStorage.setItem(cheie, JSON.stringify(grupe)); } catch { /* rămâne doar pe pagina aceasta */ }
    pune(grupe);
  }).catch(() => { /* fără portal deschis sau fără drept: meniul rămâne fără grupe */ });
  return loc;
}

/** Meniul pe paginile biroului unei grădinițe: biroul, contabilitatea și drumul înapoi în portalul grădiniței. */
function meniuBirouGradinita(g, navLink, grup) {
  const base = `/scoala/${g.id}`;
  const sec = ['director', 'secretariat'].includes(g.role);
  const contabil = g.role !== 'profesor' && !g.privat; // privata nu are biroul bugetar (ca în portal)
  const hrana = ['director', 'secretariat', 'contabilitate'].includes(g.role);
  return h('nav', { class: 'nav-section' },
    h('div', { class: 'nav-title' }, g.name),
    // același meniu ca în portalul grădiniței (Flavian, 28.12): paginile portalului se deschid acolo, cu grădinița aleasă (?org=)
    ...[
      ['', '🏠', 'Prima pagină', true],
      ['/pornire', '🚀', 'Trusa de pornire', g.role === 'director'],
      ['/meniu', '🍽️', 'Meniul săptămânii', true],
      ['/saptamani', '📅', 'Programul pe tot anul', true],
      ['/idei', '💡', 'Idei de activități', true],
      ['/grupe', '🧩', 'Grupele și educatoarele', sec],
      ['/acorduri', '✍️', 'Acordurile părinților', sec || g.role === 'profesor'],
      ['/inscrieri', '📝', 'Înscrieri', sec && g.privat],
      ['/personal', '👥', 'Personalul', g.role === 'director'],
      ['/portii', '🍲', 'Porțiile pentru mâine', hrana],
      ['/hrana', '💰', g.privat ? 'Situația lunară de plată' : 'Hrana pe lună', hrana],
      ['/stimulent', '💶', 'Stimulentul și „Masă sănătoasă”', hrana && !g.privat],
    ].filter((x) => x[3]).map(([cale, ico, text]) => h('a', { href: `/gradinita${cale}?org=${g.gid || g.id}`, title: text, class: 'nav-link' }, h('span', { class: 'ico' }, ico), h('span', { class: 'nav-text' }, text))),
    grupeGradinitaInMeniu(g.gid || g.id),
    g.privat ? navLink(`${base}/pontaj`, '⏱️', g.role === 'profesor' ? 'Pontajul meu' : 'Pontajul') : null,
    g.privat ? null : grup('birou', '🗂️', g.structura ? 'Biroul școlii coordonatoare' : 'Biroul grădiniței', [
      contabil ? navLink(`${base}/birou`, '🏠', 'Panoul biroului') : null,
      navLink(`${base}/pontaj`, '⏱️', 'Pontaj'),
      contabil ? navLink(`${base}/documente-birou`, '🗄️', 'Documentele biroului') : null,
      sec ? navLink(`${base}/registru`, '📒', 'Registrul de intrări-ieșiri') : null,
    ]),
    g.privat || g.doarPontaj ? null : contabil
      ? grup('contabilitate', '💼', 'Contabilitate', [
          navLink(`${base}/plata-cu-ora`, '🕐', 'Plata cu ora'),
          navLink(`${base}/alop`, '🧾', 'ALOP și CFP'),
          navLink(`${base}/cab`, '📑', 'Bugetul și CAB'),
          navLink(`${base}/opme`, '💸', 'Plăți (OPME)'),
          navLink(`${base}/forexebug`, '📅', 'Forexebug'),
          navLink(`${base}/salarii`, '💶', 'Salarii (EduSAL)'),
          navLink(`${base}/rapoarte`, '📊', 'Rapoarte'),
        ])
      : navLink(`${base}/plata-cu-ora`, '🕐', 'Plata cu ora'),
    // 🏫 drumul înapoi: prima pagină a școlii închide meniul grădiniței (testarea v139, C-21)
    g.laScoala ? navLink(base, '🏫', 'Înapoi la școală') : null);
}

// ---------- Grupurile din meniu: 🗂️ Biroul școlii și 💼 Contabilitate ----------
// Același model peste tot: în stânga, titlul grupului se deschide în jos (▾) cu paginile lui; e deschis singur pe
// paginile grupului și ține minte cum l-a lăsat omul. Pe pagina unui grup, sus apar filele grupului (ca materiile
// înainte de joc), ca să treceți dintr-un modul în altul fără meniu. Merge și cu meniul strâns (doar iconițe) și pe telefon.
const cheieGrup = (k) => `je:meniu-grup:${k}`;
function grupTinut(k) {
  try {
    return localStorage.getItem(cheieGrup(k)) === '1';
  } catch {
    return false;
  }
}
function grupMeniu(cheie, ico, label, linkuri, aici) {
  const id = `meniu-grup-${cheie}`;
  const pune = (deschis, tine) => {
    el.classList.toggle('deschis', deschis);
    cap.setAttribute('aria-expanded', String(deschis));
    cap.title = `${label}: ${deschis ? 'strânge' : 'deschide'} lista`;
    if (tine) {
      try {
        localStorage.setItem(cheieGrup(cheie), deschis ? '1' : '0');
      } catch {
        /* fără localStorage, grupul rămâne așa doar pe pagina curentă */
      }
    }
  };
  const cap = h('button', { type: 'button', class: `nav-link nav-grup-cap ${aici ? 'are-activ' : ''}`, 'aria-controls': id, onclick: () => pune(!el.classList.contains('deschis'), true) },
    h('span', { class: 'ico' }, ico),
    h('span', { class: 'nav-text' }, label),
    h('span', { class: 'nav-grup-sageata', 'aria-hidden': 'true' }, '▾'));
  const el = h('div', { class: 'nav-grup', 'data-grup': cheie }, cap, h('div', { class: 'nav-grup-copii', id, role: 'group', 'aria-label': label }, linkuri));
  pune(aici || grupTinut(cheie), false);
  // „👉 Arată-mi” și ghidul deschid grupul când luminează o pagină din el
  el.addEventListener('deschide-grup', () => pune(true, false));
  return el;
}
/** Filele de sus ale grupului în care e pagina curentă (aceleași pagini ca în meniu, pentru același om). */
function fileGrup(g) {
  if (!g) return null;
  return h('nav', { class: 'lectii-file meniu-file', 'aria-label': g.label, 'data-grup': g.cheie },
    h('span', { class: 'meniu-file-titlu' }, `${g.ico} ${g.label}`),
    g.linkuri.map((l) => {
      const activ = l.classList.contains('active');
      return h('a', { href: l.getAttribute('href'), 'data-link': '', class: `fila ${activ ? 'activa' : ''}`, 'aria-current': activ ? 'page' : null },
        h('span', { 'aria-hidden': 'true' }, l.querySelector('.ico').textContent), ' ', l.querySelector('.nav-text').textContent);
    }));
}

// ---------- „Clasa mea” în meniul din stânga ----------
// Clasa curentă: cea din adresă (/clasa/7/…) sau ultima deschisă; lista vine din „clasele mele” (o dată pe școală).
let claseCache = { orgId: null, clase: null };
function clasaDinAdresa(path) {
  const m = path.match(/^\/clasa\/(\d+)/);
  return m ? Number(m[1]) : null;
}
/** Clasa din adresă (/clasa/7/…), dacă e printre clasele omului deja citite (pentru „❔ Cum fac?”: articolele clasei). */
function clasaDeschisa(path) {
  const id = clasaDinAdresa(path);
  return id ? claseCache.clase?.find((c) => c.id === id) || null : null;
}
function meniuClasa(orgId, path, navLink) {
  const din = clasaDinAdresa(path);
  if (din) localStorage.setItem(`je:clasa:${orgId}`, String(din));
  const nav = h('nav', { class: 'nav-section nav-clasa' });
  const umple = (clase) => {
    const salvata = Number(localStorage.getItem(`je:clasa:${orgId}`));
    const id = din || (clase.some((c) => c.id === salvata) ? salvata : clase.find((c) => c.homeroom_user_id === state.user.id)?.id || clase[0]?.id);
    if (!id) return nav.remove();
    const c = clase.find((x) => x.id === id);
    const b = `/clasa/${id}`;
    const titlu = (t) => h('div', { class: 'nav-sub' }, t);
    nav.replaceChildren(...[
      h('div', { class: 'nav-title' }, 'Clasa mea'),
      clase.length > 1
        ? h('select', { class: 'org-switch', onchange: (e) => navigate(`/clasa/${e.target.value}`) },
            [...(c ? [] : [h('option', { value: id, selected: true }, 'Clasa deschisă')]), ...clase.map((x) => h('option', { value: x.id, selected: x.id === id }, x.name))])
        : null,
      navLink(b, '🏫', c && clase.length === 1 ? c.name : 'Pagina clasei', true),
      titlu('Pe tablă'),
      navLink(`${b}/azi`, '📋', 'Ce facem azi'),
      // lecțiile animate (Modul Predare) sunt o pagină separată, pe tot ecranul, deci se deschid într-o filă nouă
      h('a', { href: `/lectie-animata.html?mod=predare&clasa=${id}`, target: '_blank', rel: 'noopener', title: 'Lecții animate: Modul Predare, la tablă', class: 'nav-link' }, h('span', { class: 'ico' }, '🎬'), h('span', { class: 'nav-text' }, 'Lecții animate')),
      navLink(`${b}/stele`, '⭐', 'Steluțele clasei'),
      navLink(`${b}/povesti`, '📚', 'Cărți de citit'),
      navLink(`${b}/scriem`, '✍️', 'Scriem literele'),
      navLink(`${b}/atelier`, '🎨', 'Atelierul de pictură'),
      navLink(`${b}/unelte`, '🧰', 'Unelte pentru tablă'),
      navLink(`${b}/mascota`, '🐣', 'Mascota clasei'),
      navLink(`${b}/expeditie`, '🧭', 'Expediția clasei'),
      navLink(`${b}/piese`, '🔧', 'Piese de construit'),
      navLink(`${b}/cercetas`, '🏕️', 'Cercetaș'),
      navLink(`${b}/kooliland`, '🏝️', 'Kooliland'),
      navLink(`${b}/experimente`, '🧪', 'Experimentele lui Labo'),
      navLink(`${b}/ghicitori`, '🤔', 'Ghicitori'),
      titlu('Lecții și teme'),
      navLink(`${b}/planificare`, '📅', 'Planificarea calendaristică'),
      navLink(`${b}/recapitulare`, '🔁', 'Recapitularea de azi'),
      navLink(`${b}/teme`, '📝', 'Teme pentru acasă'),
      navLink(`${b}/fise`, '📄', 'Fișe de lucru'),
      navLink(`${b}/bilet`, '🎟️', 'Bilet de ieșire'),
      navLink(`${b}/teste`, '📋', 'Teste de unitate'),
      c && [2, 4].includes(c.grade) ? navLink(`${b}/evaluare-nationala`, '🎯', 'Evaluarea Națională') : null,
      c && c.grade >= 1 && c.grade <= 4 ? navLink(`${b}/evaluare-finala`, '📝', 'Evaluări (inițială, finală)') : null,
      navLink(`${b}/provocarea-zilei`, '🔥', 'Provocarea zilei'),
      navLink(`${b}/harta`, '🗺️', 'Harta clasei'),
      navLink(`${b}/diplome`, '🏆', 'Diplome'),
      titlu('Remediere'),
      navLink(`${b}/remediere`, '🧩', 'Ore remediale (ÎR)'),
      navLink(`${b}/literatie`, '📖', 'Literație'),
      titlu('Rapoarte și părinți'),
      // numărul de mesaje noi: doar pentru clasele omului (și directorului); o clasă străină deschisă după adresă nu cere nimic
      c || state.orgs.find((o) => o.id === orgId)?.role === 'director' ? badgeLegatura(navLink(`${b}/legatura`, '💬', 'Legătura cu părinții'), `/classes/${id}/legatura/noi`) : navLink(`${b}/legatura`, '💬', 'Legătura cu părinții'),
      navLink(`${b}/raportul-zilei`, '📝', 'Raportul zilei'),
      navLink(`${b}/raport`, '📊', 'Ce le e greu'),
      navLink(`${b}/greseli`, '🧭', 'Harta greșelilor'),
      c && (c.grade === 0 || c.grade === 1) ? navLink(`${b}/raport-anual`, '📋', c.grade === 1 ? 'Raportul anual (clasa I)' : 'Raportul anual (CP)') : null,
      c && c.grade === 0 ? null : navLink(`${b}/calificative`, '🏅', 'Calificative'), // la CP nu se dau calificative
      navLink(`${b}/parinti`, '📬', 'Raport pentru părinți'),
      navLink(`${b}/sedinta`, '🗂️', 'Fișe pentru ședință'),
    ].filter(Boolean));
  };
  if (claseCache.orgId === orgId && claseCache.clase) umple(claseCache.clase);
  else
    api.get(`/orgs/${orgId}/classes?mine=1`).then(({ classes }) => {
      claseCache = { orgId, clase: classes };
      umple(classes);
    }).catch(() => (din ? umple([]) : nav.remove()));
  return nav;
}

// ---------- bara de sus: Înapoi și mărimea scrisului ----------
// Fiecare pagină deschisă în aplicație ține minte cât de „adânc” suntem, ca „Înapoi” să nu iasă din aplicație.
const pushOriginal = history.pushState.bind(history);
const replaceOriginal = history.replaceState.bind(history);
history.pushState = (st, t, url) => pushOriginal({ ...(st || {}), adancime: (history.state?.adancime || 0) + 1 }, t, url);
history.replaceState = (st, t, url) => replaceOriginal({ ...(st || {}), adancime: history.state?.adancime || 0 }, t, url);

/** Unde duce „Înapoi” când nu avem istoric: pagina „părinte” (de ex. de la /clasa/3/teme la /clasa/3). */
function parinte(path) {
  const p = path.replace(/\/$/, '').split('/');
  while (p.length > 1) {
    p.pop();
    const cand = p.join('/') || '/';
    if (match(cand)) return cand;
  }
  return homePath();
}
function inapoi(path) {
  if ((history.state?.adancime || 0) > 0) return history.back();
  const x = dinGradinita();
  if (x) return location.assign(`/gradinita?org=${x.gid}`); // venit din portalul grădiniței: înapoi acolo
  navigate(parinte(path));
}

const MARIMI = [0.8, 0.9, 1, 1.1, 1.25, 1.4];
const marimeScris = () => {
  const v = Number(localStorage.getItem('je:scris'));
  return MARIMI.includes(v) ? v : 1;
};
function aplicaScris(v = marimeScris()) {
  document.documentElement.style.fontSize = v === 1 ? '' : `${15 * v}px`;
}
aplicaScris();

// Scris ușor de citit (dislexie) și contrast mare: ținute minte pe dispozitiv, aplicate și în jocuri (joc.js).
const OPTIUNI_ACCES = [['je:dislexie', 'scris-dislexie', '🔤', 'Ușor de citit', 'Scris pentru copiii cu dislexie (literele nu se mai confundă)'], ['je:contrast', 'contrast-mare', '🌓', 'Contrast', 'Contrast mare: text negru și margini mai clare (pentru tablele cu imagine slabă)']];
function aplicaAcces() {
  for (const [k, cls] of OPTIUNI_ACCES) document.documentElement.classList.toggle(cls, localStorage.getItem(k) === '1');
}
aplicaAcces();
function butoaneAcces() {
  return OPTIUNI_ACCES.map(([k, , ico, txt, titlu]) => {
    const b = h('button', { class: 'btn btn-sm buton-acces', title: titlu, 'aria-label': titlu }, h('span', { 'aria-hidden': 'true' }, ico), h('span', { class: 'acces-text' }, txt));
    const arata = () => {
      const on = localStorage.getItem(k) === '1';
      b.classList.toggle('pornit', on);
      b.setAttribute('aria-pressed', String(on));
    };
    b.onclick = () => (localStorage.setItem(k, localStorage.getItem(k) === '1' ? '0' : '1'), aplicaAcces(), arata());
    arata();
    return b;
  });
}

function baraSus(path) {
  const acasa = path === homePath();
  const procent = h('span', { class: 'scris-procent', title: 'Mărimea scrisului' });
  const arata = () => (procent.textContent = `${Math.round(marimeScris() * 100)}%`);
  const schimba = (pas) => {
    const i = Math.max(0, Math.min(MARIMI.length - 1, MARIMI.indexOf(marimeScris()) + pas));
    localStorage.setItem('je:scris', String(MARIMI[i]));
    aplicaScris();
    arata();
  };
  arata();
  return h('div', { class: 'bara-sus' },
    acasa ? h('span') : h('button', { class: 'btn btn-sm bara-inapoi', title: 'Înapoi la pagina de dinainte', onclick: () => inapoi(path) }, '← Înapoi'),
    semnConexiune(),
    h('div', { class: 'scris' },
      h('span', { class: 'muted small scris-et' }, 'Scrisul:'),
      h('button', { class: 'btn btn-sm', title: 'Scris mai mic', 'aria-label': 'Scris mai mic', onclick: () => schimba(-1) }, 'A−'),
      procent,
      h('button', { class: 'btn btn-sm', title: 'Scris mai mare', 'aria-label': 'Scris mai mare', onclick: () => schimba(1) }, 'A+'),
      butoaneAcces(),
      path === '/manual' ? null : h('button', { class: 'btn btn-sm buton-cum-fac', title: 'Cum fac? Articolele din manual pentru pagina aceasta', onclick: () => import('./views/manual.js').then((m) => m.cumFac(match(path)?.pattern, { ...m.ctxManual(state), clasa: clasaDeschisa(path)?.grade ?? null })) }, h('span', { 'aria-hidden': 'true' }, '❔'), h('span', { class: 'acces-text' }, 'Cum fac?')),
      state.user.is_superadmin ? null : h('button', { class: 'btn btn-sm buton-ghid', title: 'Ghidul de pornire: vă arăt din nou unde sunt lucrurile', onclick: () => pornesteGhid(state.user.id) }, h('span', { 'aria-hidden': 'true' }, '❓'), h('span', { class: 'acces-text' }, 'Ghid'))));
}

// Butonul de sunete (pornit/oprit), ținut minte pe acest calculator
function butonSunete() {
  const ico = h('span', { class: 'ico' });
  const txt = h('span', { class: 'nav-text' });
  const a = h('a', { href: '#', class: 'nav-link', onclick: (e) => (e.preventDefault(), comutaSunete(), arata()) }, ico, txt);
  const arata = () => {
    const pornit = sunetePornite();
    ico.textContent = pornit ? '🔊' : '🔇';
    txt.textContent = pornit ? 'Sunete pornite' : 'Sunete oprite';
    a.title = pornit ? 'Oprește sunetele' : 'Pornește sunetele';
  };
  arata();
  return a;
}

// Meniul din stânga se poate strânge doar la iconițe (util pe tabla interactivă); alegerea se ține minte pe dispozitiv.
function meniuMic() {
  try {
    return localStorage.getItem('meniu-mic') === '1';
  } catch {
    return false;
  }
}
function strangeMeniul(e) {
  const mic = e.currentTarget.closest('.layout').classList.toggle('meniu-mic');
  try {
    localStorage.setItem('meniu-mic', mic ? '1' : '0');
  } catch {
    /* fără localStorage, meniul rămâne doar pentru pagina curentă */
  }
}

async function logout(e) {
  e.preventDefault();
  await opresteContor().catch(() => {});
  await api.post('/auth/logout').catch(() => {});
  await stergeMemoria(); // numele elevilor nu rămân pe calculatorul de la tablă
  clasePastrate = false;
  state.user = null;
  state.orgs = [];
  history.pushState(null, '', '/autentificare');
  render();
}

// ---------- Pagini de cont ----------
function loginPage() {
  const err = h('div', { class: 'form-error' });
  // 🏫 „Încercați gratuit” apare doar când înscrierea școlilor e pornită (după lansare)
  const oferta = h('div');
  configScoli().then((c) => c.pornit && oferta.replaceChildren(h('div', { class: 'auth-familie auth-scoala' },
    h('b', {}, '🏫 Școala dumneavoastră nu are cont?'),
    h('span', { class: 'muted small' }, `Încercați gratuit ${c.zile} de zile, cu până la ${c.invatatori} învățători din școală, fără card.`),
    h('a', { class: 'btn btn-primary btn-lg', href: '/incercati-gratuit', 'data-link': '' }, 'Încercați gratuit')))).catch(() => {});
  const form = h(
    'form',
    { class: 'form' },
    fieldEl({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'username' }),
    fieldEl({ name: 'password', label: 'Parolă', type: 'password', required: true, autocomplete: 'current-password' }),
    err,
    h('button', { class: 'btn btn-primary btn-lg', type: 'submit' }, 'Intră în cont'),
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    try {
      const v = formValues(form);
      const res = await api.post('/auth/login', v);
      state.user = res.user;
      await loadMe();
      let tinta = '/';
      try { tinta = sessionStorage.getItem('dupaAutentificare') || '/'; sessionStorage.removeItem('dupaAutentificare'); } catch {}
      navigate(/^\/(?!\/)/.test(tinta) ? tinta : '/', { replace: true });
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  return h(
    'div',
    { class: 'auth-page' },
    h(
      'div',
      { class: 'card auth-card' },
      h('div', { class: 'logo' }, sigla()),
      window.Limba?.loc('auth-limba'),
      form,
      h('p', { style: { marginTop: '14px', textAlign: 'center' } }, h('a', { href: '#', class: 'link-deget', onclick: (e) => (e.preventDefault(), root.replaceChildren(amUitatPage())) }, 'Am uitat parola')),
      // Conturile de aici sunt ale școlilor (create de director/administrator); părinții își fac singuri cont în aplicația pentru acasă.
      h('div', { class: 'auth-familie' },
        h('b', {}, '👨‍👩‍👧 Sunteți părinte?'),
        h('span', { class: 'muted small' }, 'Creați gratuit un cont pentru copilul dumneavoastră și învățați acasă, prin joacă.'),
        h('a', { class: 'btn btn-lg', href: '/familie' }, 'Creează cont de părinte')),
      oferta,
      h('p', { class: 'muted small', style: { textAlign: 'center', marginTop: '10px' } }, 'Pentru școli: conturile profesorilor le creează directorul sau administratorul școlii.'),
      legal(),
    ),
  );
}

const legal = () => [
  h('p', { class: 'muted small auth-legal' }, h('a', { href: '/despre' }, 'Despre sKOOLplay'), ' · ', h('a', { href: '/termeni', target: '_blank' }, 'Termeni și condiții'), ' · ', h('a', { href: '/confidentialitate', target: '_blank' }, 'Confidențialitate')),
  h('a', { class: 'auth-dscs', href: 'https://www.digitalitysmart.ro', target: '_blank', rel: 'noopener', title: 'DIGITALITY Smart Creative Solutions' }, h('span', {}, 'Dezvoltat de'), h('img', { src: '/img/dscs-logo.webp', alt: 'DIGITALITY Smart Creative Solutions' }), h('span', { class: 'auth-versiune' }, textVersiune())),
];
const caseta = (titlu, ...continut) =>
  h('div', { class: 'auth-page' }, h('div', { class: 'card auth-card' }, h('div', { class: 'logo' }, sigla()), titlu ? h('h2', {}, titlu) : null, ...continut, legal()));
const bifaAcord = () =>
  h('label', { class: 'acord' }, h('input', { type: 'checkbox', name: 'acord', required: true }), h('span', {}, 'Am citit și sunt de acord cu ', h('a', { href: '/termeni', target: '_blank' }, 'Termenii și condițiile'), ' și cu ', h('a', { href: '/confidentialitate', target: '_blank' }, 'Politica de confidențialitate'), '.'));

function amUitatPage() {
  const err = h('div', { class: 'form-error' });
  const form = h(
    'form',
    { class: 'form' },
    h('p', { class: 'muted' }, 'Scrieți adresa de email a contului. Vă trimitem un link cu care vă alegeți o parolă nouă.'),
    fieldEl({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'username' }),
    err,
    h('button', { class: 'btn btn-primary btn-lg', type: 'submit' }, 'Trimite linkul'),
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    try {
      const { email } = formValues(form);
      await api.post('/auth/am-uitat', { email });
      form.replaceChildren(
        h('p', {}, '✉️ Dacă există un cont cu adresa ', h('b', {}, email), ', am trimis acolo un link pentru o parolă nouă. Linkul merge o oră.'),
        h('p', { class: 'muted small' }, 'Nu vedeți emailul în câteva minute? Uitați-vă și în dosarul Spam sau Promoții.'),
      );
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  return caseta('Am uitat parola', form, h('p', { style: { marginTop: '14px', textAlign: 'center' } }, h('a', { href: '/autentificare', 'data-link': '', class: 'link-deget' }, '← Înapoi la autentificare')));
}

async function resetarePage(token) {
  let info;
  try {
    info = await api.get(`/auth/resetare/${encodeURIComponent(token)}`);
  } catch (ex) {
    return caseta('Linkul nu mai merge', h('p', {}, ex.message), h('p', {}, h('a', { href: '#', onclick: (e) => (e.preventDefault(), root.replaceChildren(amUitatPage())) }, 'Cere un link nou')));
  }
  const err = h('div', { class: 'form-error' });
  const invitatie = info.motiv === 'invitatie';
  const form = h(
    'form',
    { class: 'form' },
    h('p', { class: 'muted' }, invitatie ? `Bun venit, ${info.name}! Alegeți-vă parola pentru contul ` : 'Alegeți o parolă nouă pentru contul ', h('b', {}, info.email), '.'),
    fieldEl({ name: 'password', label: 'Parola nouă (minim 8 caractere)', type: 'password', required: true, autocomplete: 'new-password' }),
    fieldEl({ name: 'confirm', label: 'Repetă parola', type: 'password', required: true, autocomplete: 'new-password' }),
    bifaAcord(),
    err,
    h('button', { class: 'btn btn-primary btn-lg', type: 'submit' }, invitatie ? 'Salvează și intră' : 'Schimbă parola și intră'),
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const v = formValues(form);
    if (v.password !== v.confirm) return (err.textContent = 'Parolele nu coincid.');
    try {
      await api.post('/auth/resetare', { token, password: v.password, acord: true });
      state.user = undefined;
      history.replaceState(null, '', '/');
      toast(invitatie ? 'Contul e gata. Bine ați venit!' : 'Parola a fost schimbată.');
      render();
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  return caseta(invitatie ? 'Alegeți-vă parola' : 'Parolă nouă', form);
}

function acordPage() {
  const err = h('div', { class: 'form-error' });
  const form = h('form', { class: 'form' },
    h('p', { class: 'muted' }, 'Înainte să continuați, vă rugăm să citiți cum folosim datele dumneavoastră și ale elevilor.'),
    bifaAcord(), err, h('button', { class: 'btn btn-primary btn-lg', type: 'submit' }, 'Continuă'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/acord');
      state.user = { ...state.user, acord: true };
      render();
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  return caseta(`Bun venit, ${state.user.name}!`, form);
}

function passwordForm(onDone) {
  const err = h('div', { class: 'form-error' });
  const form = h(
    'form',
    { class: 'form' },
    fieldEl({ name: 'current', label: 'Parola actuală (sau cea temporară)', type: 'password', required: true, autocomplete: 'current-password' }),
    fieldEl({ name: 'password', label: 'Parola nouă (minim 8 caractere)', type: 'password', required: true, autocomplete: 'new-password' }),
    fieldEl({ name: 'confirm', label: 'Repetă parola nouă', type: 'password', required: true, autocomplete: 'new-password' }),
    err,
    h('button', { class: 'btn btn-primary', type: 'submit' }, 'Schimbă parola'),
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const v = formValues(form);
    if (v.password !== v.confirm) return (err.textContent = 'Parolele noi nu coincid.');
    try {
      await api.post('/auth/password', { current: v.current, password: v.password });
      toast('Parola a fost schimbată.');
      form.reset();
      onDone?.();
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  return form;
}

function changePasswordPage() {
  return h(
    'div',
    { class: 'auth-page' },
    h(
      'div',
      { class: 'card auth-card' },
      h('div', { class: 'logo' }, sigla()),
      h('h2', {}, `Bun venit, ${state.user.name}!`),
      h('p', { class: 'muted', style: { margin: '6px 0 14px' } }, 'Pentru siguranță, alegeți o parolă nouă în locul celei temporare.'),
      passwordForm(() => {
        state.user = null;
        navigate('/', { replace: true });
      }),
    ),
  );
}

function profilePage() {
  const u = state.user;
  const err = h('div', { class: 'form-error' });
  const form = h(
    'form',
    { class: 'form' },
    fieldEl({ name: 'name', label: 'Nume', value: u.name, required: true }),
    fieldEl({ name: 'phone', label: 'Telefon', value: u.phone || '' }),
    err,
    h('div', {}, h('button', { class: 'btn btn-primary', type: 'submit' }, 'Salvează')),
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/auth/profile', formValues(form));
      state.user = { ...state.user, ...res.user };
      toast('Datele au fost salvate.');
      render();
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  return h(
    'div',
    {},
    pageHead('Contul meu', { sub: u.email }),
    h(
      'div',
      { class: 'grid grid-2' },
      card('Date personale', form),
      card('Schimbă parola', passwordForm()),
    ),
    card('🌐 Limba aplicației', [
      h('p', { class: 'muted small' }, 'Meniurile, butoanele și mesajele apar în limba aleasă. Lecțiile și jocurile rămân deocamdată în limba română.'),
      window.Limba?.loc('profil-limba', 'cont')]),
    u.is_superadmin || !state.orgs?.some((o) => ['profesor', 'director'].includes(o.role)) ? null : card('📴 Tabla fără internet', cardFaraInternet()),
    state.orgs.length
      ? card(
          'Școlile mele',
          h('ul', {}, state.orgs.map((o) => h('li', {}, h('a', { href: acasaScoala(o), 'data-link': '' }, o.name), ` — ${ROLE_LABEL[o.role]}`))),
        )
      : null,
  );
}

state.user = undefined;
render();

// fără internet: rezultatele se păstrează (outbox.js), iar paginile deja deschise vin din cache (sw.js)
import('./outbox.js');
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('/sw.js').catch(() => {});
