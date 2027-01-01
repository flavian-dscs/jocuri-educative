// 🩹 Incidentele și 💊 medicamentele grupei, în portalul centrelor (grădinița de stat și privată, after-school-ul).
// Se încarcă la nevoie din portal.js (filele „💊 Medicamente” și „🩹 Incidente”), ca pornirea portalului să rămână mică.
// Le văd și le completează doar educatoarele grupei și directorul (serverul verifică: server/gradinita-sanatate.js).
// Gândit pentru telefon, cu o mână: butoane mari, alegeri rapide, ora de acum pusă singură.
import { h } from '../ui.js';
import { api } from './api.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const zi = (z) => (z ? `${Number(z.slice(8, 10))} ${LUNI[Number(z.slice(5, 7)) - 1]}` : '');
const ziAn = (z) => (z ? `${z.slice(8, 10)}.${z.slice(5, 7)}.${z.slice(0, 4)}` : '');
const ziLunga = (z) => { const d = new Date(`${z}T12:00:00Z`); return `${ZILE[d.getUTCDay()]}, ${zi(z)}`; };
const dinUtc = (s) => new Date(`${String(s).replace(' ', 'T')}Z`);
const cand = (s) => (s ? new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false }).format(dinUtc(s)) : '');
const acumOra = () => new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
const numeC = (c) => `${c.prenume} ${c.nume || ''}`.trim();

function stil() {
  if (!document.querySelector('link[href="/css/centru-sanatate.css"]')) document.head.append(h('link', { rel: 'stylesheet', href: '/css/centru-sanatate.css' }));
}
/** Butoane-etichetă care se aleg: unul (`multe` = false) sau mai multe. */
function alegeri(legenda, optiuni, ales, multe, laSchimbare = () => {}) {
  const set = new Set(ales);
  const fs = h('fieldset', { class: 'g-alegeri s-alegeri' }, h('legend', {}, legenda));
  for (const [k, text] of optiuni) {
    const b = h('button', { type: 'button', class: `g-chip${set.has(k) ? ' activ' : ''}`, 'aria-pressed': set.has(k) ? 'true' : 'false' }, text);
    b.onclick = () => {
      if (set.has(k)) set.delete(k);
      else { if (!multe) set.clear(); set.add(k); }
      for (const x of fs.querySelectorAll('button')) { const on = set.has(x.dataset.k); x.classList.toggle('activ', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }
      laSchimbare([...set]);
    };
    b.dataset.k = k;
    fs.append(b);
  }
  fs.valoare = () => [...set];
  return fs;
}
/** Fereastra de tipărire: o pagină albă peste portal, cu „🖨️ Tipărește” și „✕ Închide” (nu se tipăresc). */
function tipar(u, titlu, ...pagini) {
  stil();
  document.querySelector('.s-tipar')?.remove();
  const inchide = () => { el.remove(); document.body.classList.remove('s-tiparire'); };
  const el = h('div', { class: 's-tipar', role: 'dialog', 'aria-label': titlu },
    h('div', { class: 's-tipar-sus nu-tipari' }, h('b', {}, titlu), h('span', { class: 'g-spatiu' }), u.btn('🖨️ Tipărește', () => window.print()), u.btn('✕ Închide', inchide, 'alb')),
    ...pagini);
  document.body.classList.add('s-tiparire');
  document.body.append(el);
  el.querySelector('button')?.focus();
  const esc = (e) => { if (e.key === 'Escape' && document.body.contains(el)) { inchide(); document.removeEventListener('keydown', esc); } };
  document.addEventListener('keydown', esc);
}

// ================================================================ 💊 Medicamente
export async function filaMedicamente(u, loc, g, dupa = null) {
  stil();
  const { stare, B, t, card, nota, eroare, btn, mesaj, pune } = u;
  const baza = `${B}/${stare.org.id}/grupe/${g.id}/medicamente`;
  const d = await api.get(baza);
  const reia = (m) => filaMedicamente(u, loc, g, m);
  const sus = h('div', { 'aria-live': 'polite' });
  if (dupa) mesaj(sus, dupa);
  const trimite = async (m, corp) => { try { await api.post(`${baza}/${m.medicament_id}/doza`, corp); await reia(corp.dat === false ? 'Am notat: nu s-a dat. Familia vede motivul.' : `✓ Notat: dat la ${corp.la}.`); } catch (e) { mesaj(sus, e.message, false); } };
  const nuSaDat = (m) => {
    const motiv = h('input', { maxLength: 200, placeholder: 'De exemplu: a lipsit azi', 'aria-label': 'De ce nu s-a dat' });
    const rapide = ['A lipsit azi', 'A dormit', 'Nu a vrut să-l ia', 'Medicamentul nu a fost adus', 'Plecase acasă'].map((x) => h('button', { type: 'button', class: 'g-chip', onclick: () => { motiv.value = x; } }, x));
    const dl = u.dialog(`✗ Nu s-a dat: ${m.copil.prenume}, ${m.ora}`,
      h('p', { class: 'g-mic' }, `${m.nume} · ${m.doza}. Familia vede motivul pe pagina copilului.`),
      h('div', { class: 'g-rand' }, ...rapide), motiv,
      h('div', { class: 'g-rand' }, btn('Salvează', async () => { dl.close(); await trimite(m, { ora: m.ora, dat: false, motiv: motiv.value }); })));
    motiv.focus();
  };
  const altaOra = (m) => {
    const o = h('input', { type: 'time', value: acumOra(), 'aria-label': 'Ora la care l-ați dat' });
    const dl = u.dialog(`✓ Dat: ${m.copil.prenume}`, h('p', { class: 'g-mic' }, `${m.nume} · ${m.doza} · ora cerută ${m.ora}`), h('label', { class: 'g-form' }, 'La ce oră l-ați dat?', o),
      h('div', { class: 'g-rand' }, btn('Salvează', async () => { dl.close(); await trimite(m, { ora: m.ora, dat: true, la: o.value }); })));
  };
  const rand = (m) => h('li', { class: `s-doza${m.bifa ? (m.bifa.dat ? ' dat' : ' nedat') : ''}` },
    h('div', { class: 's-doza-ora' }, m.ora),
    h('div', { class: 's-doza-ce' }, h('b', {}, numeC(m.copil)), h('span', {}, `${m.nume} · ${m.doza}`), m.nota ? h('span', { class: 'g-mic' }, m.nota) : null,
      m.bifa ? h('span', { class: `g-eticheta ${m.bifa.dat ? 'verde' : 'galben'}` }, m.bifa.dat ? `✓ Dat la ${m.bifa.la}${m.bifa.de ? ` (${m.bifa.de})` : ''}` : `✗ Nu s-a dat: ${m.bifa.motiv}`) : null),
    h('div', { class: 's-doza-butoane' }, m.bifa
      ? btn('↩︎ Anulează', async () => { try { await api.del(`${baza}/${m.medicament_id}/doza/${encodeURIComponent(m.ora)}`); await reia('Bifa a fost scoasă.'); } catch (e) { mesaj(sus, e.message, false); } }, 'alb mic')
      : [btn(`✓ Dat acum (${acumOra()})`, () => trimite(m, { ora: m.ora, dat: true, la: acumOra() }), 's-mare'), btn('Altă oră', () => altaOra(m), 'alb mic'), btn('✗ Nu s-a dat', () => nuSaDat(m), 'alb mic')]));
  const refuza = (m) => {
    const motiv = h('textarea', { rows: 3, maxLength: 300, placeholder: 'De exemplu: medicamentul nu a fost adus în cutia lui, cu numele copilului.', 'aria-label': 'Motivul, pentru familie' });
    const dl = u.dialog(`Refuzați cererea: ${m.nume}?`, h('p', { class: 'g-mic' }, t(`Pentru ${numeC(m.copil)}. Familia vede motivul pe pagina copilului și primește o notificare.`)), motiv,
      h('div', { class: 'g-rand' }, btn('Refuz cererea', async () => { try { await api.post(`${baza}/${m.id}/refuza`, { motiv: motiv.value }); dl.close(); await reia('Cererea a fost refuzată; familia a fost anunțată.'); } catch (e) { dl.querySelector('.g-eroare')?.remove(); motiv.after(eroare(e.message)); } })));
    motiv.focus();
  };
  const cerere = (m, activa) => h('li', { class: 's-cerere' },
    h('b', {}, `${numeC(m.copil)}: ${m.nume}`),
    h('span', {}, `${m.doza} · la ${m.ore.join(', ')} · ${m.de === m.pana ? zi(m.de) : `${zi(m.de)} – ${zi(m.pana)}`}`),
    m.nota ? h('span', { class: 'g-mic' }, `Nota familiei: ${m.nota}`) : null,
    h('span', { class: 'g-mic g-muted' }, `Cerută pe ${cand(m.created_at)}, cu confirmarea familiei: medicul l-a recomandat și personalul are voie să-l administreze.`),
    m.stare === 'refuzat' ? h('span', { class: 'g-eticheta rosu' }, `Refuzată: ${m.motiv}`) : m.stare === 'oprit' ? h('span', { class: 'g-eticheta' }, 'Oprită de familie') : !activa ? h('span', { class: 'g-eticheta' }, 'Terminată') : null,
    m.doze.length ? h('details', {}, h('summary', {}, `Ce s-a dat (${m.doze.length})`), h('ul', { class: 'g-mic' }, ...m.doze.map((x) => h('li', {}, `${zi(x.zi)}, ora ${x.ora}: ${x.dat ? `✓ dat la ${x.la}${x.de ? ` (${x.de})` : ''}` : `✗ nu s-a dat (${x.motiv})`}`)))) : null,
    activa ? h('div', { class: 'g-rand' }, btn('Refuz cererea…', () => refuza(m), 'alb mic')) : null);
  pune(loc,
    sus,
    card(`💊 De dat azi, ${ziLunga(d.azi)}`,
      d.de_dat.length ? h('ul', { class: 's-doze' }, ...d.de_dat.map(rand)) : h('p', { class: 'g-muted' }, 'Azi nu e niciun medicament de dat în această grupă.'),
      nota(t('Dați doar ce a cerut familia, din cutia adusă de ea, cu numele copilului pe ea. La o nelămurire, sunați familia înainte.'))),
    card('📋 Cererile familiilor',
      d.cereri.length ? h('ul', { class: 's-cereri' }, ...d.cereri.map((m) => cerere(m, true))) : h('p', { class: 'g-muted' }, 'Nicio cerere în curs.'),
      d.altele.length ? h('details', {}, h('summary', {}, `Terminate, oprite sau refuzate (${d.altele.length})`), h('ul', { class: 's-cereri' }, ...d.altele.map((m) => cerere(m, false)))) : null,
      h('p', { class: 'g-mic' }, 'Cererile le face familia, de pe pagina copilului (💊 Medicamente), cu bifa de confirmare. Fără diagnostic: doar numele, doza și orele. Cererile și bifele se șterg singure la 6 luni după ultima zi.')));
}

// ================================================================ 🩹 Incidente
export async function filaIncidente(u, loc, g, dupa = null, deschis = null) {
  stil();
  const { stare, B, t, card, nota, eroare, btn, mesaj, pune } = u;
  const org = `${B}/${stare.org.id}`;
  const baza = `${org}/grupe/${g.id}/incidente`;
  const d = await api.get(baza);
  const reia = (m, x = null) => filaIncidente(u, loc, g, m, x);
  const sus = h('div', { 'aria-live': 'polite' });
  if (dupa) mesaj(sus, dupa);
  const formular = h('div');
  const deschide = (i = null) => { pune(formular, formularIncident(u, d, baza, i, reia, () => formular.replaceChildren())); formular.scrollIntoView({ block: 'start' }); };
  pune(loc,
    sus,
    card('🩹 Incidente și accidente mici',
      h('p', { class: 'g-mic' }, t('Un cucui, o zgârietură, o căzătură: notați-l cât e proaspăt. Familia copilului primește pe loc o notificare liniștită și confirmă că a citit.')),
      h('div', { class: 'g-rand' }, btn('➕ Notează un incident', () => deschide(), 's-mare'), btn('📒 Registrul (de tipărit)', () => registru(u, g, d.director), 'alb mic'))),
    formular,
    d.incidente.length
      ? h('ul', { class: 's-incidente' }, ...d.incidente.map((i) => incidentCard(u, d, org, i, reia, () => deschide(i))))
      : card(null, h('p', { class: 'g-muted' }, 'Niciun incident în ultimele 90 de zile.')),
    nota(t('Incidentele le văd doar educatoarele grupei și directorul; familia vede doar ce privește copilul ei. Nu scrieți numele altor copii în text: îl primește familia. Se păstrează cât copilul e la grădiniță și până la 1 septembrie de după anul școlar următor plecării.')));
  if (deschis) deschide(d.incidente.find((x) => x.id === deschis) || null);
}

function incidentCard(u, d, org, i, reia, corecteaza) {
  const { t, btn, mesaj } = u;
  const sus = h('div', { 'aria-live': 'polite' });
  const poateCorecta = d.director || i.scris_de_id === d.eu;
  const notaDirector = () => {
    const x = h('textarea', { rows: 3, maxLength: 500, value: i.nota || '', placeholder: 'De exemplu: am verificat toboganul; am pus covorașul la ieșire.', 'aria-label': 'Nota directorului' });
    const dl = u.dialog(t('📝 Nota directorului'), h('p', { class: 'g-mic' }, t('Măsurile luate sau ce ați vorbit cu familia. Nota intră în registru și în procesul-verbal; familia nu o vede pe pagina ei.')), x,
      h('div', { class: 'g-rand' }, btn('Salvează', async () => { try { await api.put(`${org}/incidente/${i.id}/nota`, { nota: x.value }); dl.close(); await reia('✓ Nota a fost salvată.'); } catch (e) { mesaj(sus, e.message, false); } })));
  };
  return h('li', { class: `g-card s-incident${i.grav ? ' grav' : ''}` },
    h('div', { class: 's-incident-sus' }, h('b', {}, `${ziLunga(i.zi)}, ${i.ora}`), i.grav ? h('span', { class: 'g-eticheta galben' }, 'Accident mai serios') : null, h('span', { class: 'g-spatiu' }), h('span', { class: 'g-mic g-muted' }, i.scris_de ? `Notat de ${i.scris_de}` : '')),
    h('p', { class: 's-incident-copii' }, i.copii.map((k) => numeC(k)).join(', ')),
    i.tipuri_text || i.loc_tot ? h('p', { class: 'g-mic' }, [i.tipuri_text, i.loc_tot].filter(Boolean).join(' · ')) : null,
    h('p', {}, i.descriere),
    i.prim_ajutor ? h('p', {}, h('b', {}, 'Primul ajutor: '), i.prim_ajutor) : null,
    i.informat ? h('p', { class: 'g-mic' }, `Anunțat: ${i.informat}${i.informat_la ? `, la ${i.informat_la}` : ''}`) : null,
    h('p', { class: 'g-mic' }, `Familia: ${i.familie_cum_text}${i.familie_la ? `, la ${i.familie_la}` : ''}; notificarea a plecat în aplicație.`),
    h('div', { class: 'g-rand' }, ...i.copii.map((k) => h('span', { class: `g-eticheta ${k.vazut_la ? 'verde' : k.plecat ? '' : 'galben'}` }, k.vazut_la ? `✓ ${k.prenume}: familia a luat la cunoștință (${cand(k.vazut_la)})` : k.plecat ? `${k.prenume}: a plecat` : `⏳ ${k.prenume}: familia nu a confirmat încă`))),
    i.nota ? h('p', { class: 's-nota' }, h('b', {}, t('Nota directorului: ')), i.nota, i.nota_de ? h('span', { class: 'g-mic g-muted' }, ` (${i.nota_de})`) : null) : null,
    sus,
    h('div', { class: 'g-rand nu-tipari' },
      poateCorecta ? btn('✏️ Corectează', corecteaza, 'alb mic') : null,
      d.director ? btn(t('📝 Nota directorului'), notaDirector, 'alb mic') : null,
      btn('🖨️ Proces-verbal', () => procesVerbal(u, org, i.id), i.grav ? 'mic' : 'alb mic'),
      d.director ? btn('🗑️ Șterge', async () => {
        if (!confirm('Ștergeți incidentul (de exemplu, notat din greșeală)? Dispare și din registru, și de pe pagina familiei.')) return;
        try { await api.del(`${org}/incidente/${i.id}`); await reia('Incidentul a fost șters.'); } catch (e) { mesaj(sus, e.message, false); }
      }, 'alb mic') : null));
}

const AJUTOR_RAPID = ['Comprese reci', 'Am spălat cu apă și săpun', 'Plasture', 'L-am liniștit și l-am urmărit', 'Nu a fost nevoie de nimic'];
const ANUNTAT_RAPID = ['Directorul', 'Asistenta medicală', 'Colega de grupă'];
function formularIncident(u, d, baza, i, reia, inchide) {
  const { t, card, eroare, btn } = u;
  const nou = !i;
  const copii = nou ? alegeri(t('Copilul (copiii)'), d.copii.map((c) => [String(c.id), numeC(c)]), [], true) : null;
  const tipuri = alegeri('Ce s-a întâmplat', Object.entries(d.tipuri), i?.tipuri || [], true);
  const loc = alegeri('Unde', Object.entries(d.locuri), i?.loc ? [i.loc] : [], false);
  const locText = h('input', { maxLength: 120, value: i?.loc_text || '', placeholder: 'Mai precis (opțional): de exemplu, la tobogan', 'aria-label': 'Locul, mai precis' });
  const ziua = h('input', { type: 'date', value: i?.zi || d.azi, max: d.azi, 'aria-label': 'Ziua' });
  const ora = h('input', { type: 'time', value: i?.ora || acumOra(), 'aria-label': 'Ora' });
  const descriere = h('textarea', { rows: 3, maxLength: d.max_text, value: i?.descriere || '', placeholder: 'Pe scurt, ce s-a întâmplat. Fără numele altor copii: textul îl primește familia.', 'aria-label': 'Ce s-a întâmplat' });
  const ajutor = h('textarea', { rows: 2, maxLength: 500, value: i?.prim_ajutor || '', placeholder: 'De exemplu: comprese reci 10 minute', 'aria-label': 'Primul ajutor' });
  const adauga = (el, x) => { el.value = el.value.trim() ? `${el.value.trim().replace(/[.;]$/, '')}; ${x.toLowerCase()}` : x; };
  const informat = h('input', { maxLength: 160, value: i?.informat || '', placeholder: t('De exemplu: directorul'), 'aria-label': 'Cine a fost anunțat' });
  const informatLa = h('input', { type: 'time', value: i?.informat_la || '', 'aria-label': 'La ce oră' });
  const cum = h('select', { 'aria-label': 'Cum a aflat familia' }, ...Object.entries(d.cum).map(([k, x]) => h('option', { value: k, selected: (i?.familie_cum || 'aplicatie') === k }, x)));
  const famLa = h('input', { type: 'time', value: i?.familie_la || '', 'aria-label': 'La ce oră a aflat familia' });
  const grav = h('input', { type: 'checkbox', checked: !!i?.grav });
  const err = h('div', { 'aria-live': 'polite' });
  const salveaza = async () => {
    err.replaceChildren();
    const corp = {
      tipuri: tipuri.valoare(), loc: loc.valoare()[0] || '', loc_text: locText.value, zi: ziua.value, ora: ora.value, descriere: descriere.value, prim_ajutor: ajutor.value,
      informat: informat.value, informat_la: informatLa.value, familie_cum: cum.value, familie_la: famLa.value, grav: grav.checked,
    };
    try {
      if (nou) {
        corp.copii = copii.valoare().map(Number);
        await api.post(baza, corp);
        await reia('✓ Incidentul e notat. Familia a primit notificarea.');
      } else {
        await api.put(`${baza}/${i.id}`, corp);
        await reia('✓ Incidentul a fost corectat. Familia vede textul nou (fără o notificare nouă).');
      }
    } catch (e) { err.replaceChildren(eroare(e.message)); }
  };
  return card(nou ? '➕ Incident nou' : `✏️ Corectați incidentul din ${zi(i.zi)}`,
    h('div', { class: 'g-form s-form' },
      nou ? (d.copii.length ? copii : h('p', { class: 'g-muted' }, t('Grupa nu are copii.'))) : h('p', {}, h('b', {}, i.copii.map((k) => numeC(k)).join(', '))),
      tipuri,
      loc, locText,
      h('div', { class: 'g-rand-form' }, h('label', {}, 'Ziua', ziua), h('label', {}, 'Ora', ora)),
      h('label', {}, 'Ce s-a întâmplat', descriere),
      h('label', {}, 'Primul ajutor', ajutor),
      h('div', { class: 'g-rand' }, ...AJUTOR_RAPID.map((x) => h('button', { type: 'button', class: 'g-chip', onclick: () => adauga(ajutor, x) }, `+ ${x}`))),
      h('div', { class: 'g-rand-form' }, h('label', {}, 'Cine a fost anunțat', informat), h('label', {}, 'La ora', informatLa)),
      h('div', { class: 'g-rand' }, ...ANUNTAT_RAPID.map((x) => h('button', { type: 'button', class: 'g-chip', onclick: () => { adauga(informat, t(x)); if (!informatLa.value) informatLa.value = acumOra(); } }, `+ ${t(x)}`))),
      h('div', { class: 'g-rand-form' }, h('label', {}, 'Familia a aflat', cum), h('label', {}, 'La ora (dacă ați vorbit)', famLa)),
      h('label', { class: 's-bifa' }, grav, t('Accident mai serios (de exemplu, a fost nevoie de medic): pentru el se tipărește procesul-verbal și se anunță directorul')),
      err,
      h('div', { class: 'g-rand' }, btn(nou ? '💾 Salvează și anunță familia' : '💾 Salvează corectura', salveaza, 's-mare'), btn('Renunță', inchide, 'alb'))));
}

// ---------------------------------------------------------------- 📒 registrul și 📄 procesul-verbal (de tipărit)
async function registru(u, g, director, q = {}) {
  const { stare, B, t, btn } = u;
  const p = new URLSearchParams();
  if (!director || q.grupa !== 'toate') p.set('grupa', String(q.grupa && q.grupa !== 'toate' ? q.grupa : g.id));
  if (q.de) p.set('de', q.de);
  if (q.pana) p.set('pana', q.pana);
  let r;
  try { r = await api.get(`${B}/${stare.org.id}/incidente?${p}`); } catch (e) { return alert(e.message); }
  const de = h('input', { type: 'date', value: r.de, 'aria-label': 'De la' });
  const pana = h('input', { type: 'date', value: r.pana, 'aria-label': 'Până la' });
  const grupa = h('select', { 'aria-label': 'Grupa' }, director ? h('option', { value: 'toate', selected: !p.get('grupa') }, t('Toate grupele (tot centrul)')) : null,
    ...r.grupe.map((x) => h('option', { value: x.id, selected: String(x.id) === p.get('grupa') }, x.nume)));
  const arata = () => registru(u, g, director, { de: de.value, pana: pana.value, grupa: grupa.value });
  const rand = (i, n) => h('tr', {},
    h('td', {}, String(n + 1)),
    h('td', {}, `${ziAn(i.zi)}`, h('br'), i.ora),
    h('td', {}, i.copii.map((k) => numeC(k)).join(', '), h('br'), h('small', {}, i.grupa)),
    h('td', {}, i.loc_tot || '—'),
    h('td', {}, i.tipuri_text ? h('i', {}, `${i.tipuri_text}. `) : null, i.descriere, i.grav ? h('b', {}, ' (accident)') : null),
    h('td', {}, i.prim_ajutor || '—'),
    h('td', {}, [i.informat, i.informat_la].filter(Boolean).join(', ') || '—'),
    h('td', {}, i.familie_cum_text, i.familie_la ? `, ${i.familie_la}` : '', h('br'), h('small', {}, i.copii.map((k) => (k.vazut_la ? `✓ ${k.prenume}: ${cand(k.vazut_la)}` : `${k.prenume}: neconfirmat`)).join('; '))),
    h('td', {}, i.nota || ''),
    h('td', { class: 's-semn' }, ''));
  tipar(u, '📒 Registrul incidentelor',
    h('div', { class: 'g-rand nu-tipari s-filtru' }, h('label', {}, 'De la ', de), h('label', {}, 'până la ', pana), r.grupe.length > 1 || director ? grupa : null, btn('Arată', arata, 'mic')),
    h('section', { class: 's-pagina lat' },
      h('h1', {}, 'Registrul incidentelor și accidentelor'),
      h('p', {}, `${r.centru}${p.get('grupa') ? ` · ${r.grupe.find((x) => String(x.id) === p.get('grupa'))?.nume || ''}` : ''} · ${ziAn(r.de)} – ${ziAn(r.pana)} · ${r.incidente.length} ${r.incidente.length === 1 ? 'incident' : 'incidente'}`),
      r.incidente.length
        ? h('table', { class: 's-registru' },
          h('thead', {}, h('tr', {}, ...['Nr.', 'Data, ora', 'Copilul, grupa', 'Locul', 'Ce s-a întâmplat', 'Primul ajutor', 'Cine a fost anunțat', 'Familia (cum, când; confirmarea)', t('Nota directorului'), 'Semnături'].map((x) => h('th', {}, x)))),
          h('tbody', {}, ...r.incidente.map(rand)))
        : h('p', {}, 'Niciun incident în această perioadă.'),
      h('p', { class: 's-subsol' }, 'Făcut cu sKOOLplay. Registrul ține evidența internă a centrului; nu înlocuiește raportările cerute de lege pentru accidentele grave.')));
}

async function procesVerbal(u, org, id) {
  const { t } = u;
  let r;
  try { r = await api.get(`${org}/incidente/${id}/proces-verbal`); } catch (e) { return alert(e.message); }
  const i = r.incident;
  const linie = (eticheta, val) => h('p', {}, h('b', {}, `${eticheta}: `), val || '………………………………………………');
  tipar(u, '📄 Proces-verbal de accident',
    h('section', { class: 's-pagina s-pv' },
      h('p', {}, r.centru, r.localitate ? h('br') : null, r.localitate || null),
      h('h1', {}, 'PROCES-VERBAL'),
      h('p', { class: 's-centrat' }, `încheiat azi, ${ziAn(new Date().toISOString().slice(0, 10))}, cu privire la accidentul din ${ziAn(i.zi)}`),
      linie('Copilul (copiii)', i.copii.map((k) => numeC(k)).join(', ')),
      linie('Grupa', i.grupa),
      linie('Data și ora', `${ziLunga(i.zi)}, ora ${i.ora}`),
      linie('Locul', i.loc_tot),
      linie('Ce s-a întâmplat', `${i.tipuri_text ? `${i.tipuri_text}. ` : ''}${i.descriere}`),
      linie('Primul ajutor acordat', i.prim_ajutor),
      linie('Persoane anunțate (și ora)', [i.informat, i.informat_la].filter(Boolean).join(', ')),
      linie('Familia a fost anunțată', `${i.familie_cum_text}${i.familie_la ? `, la ora ${i.familie_la}` : ''}${i.familie_cum === 'aplicatie' ? '' : '; notificare în aplicație'}${i.copii.some((k) => k.vazut_la) ? `, confirmată de familie: ${i.copii.filter((k) => k.vazut_la).map((k) => cand(k.vazut_la)).join(', ')}` : ''}`),
      linie(t('Măsuri luate (nota directorului)'), i.nota),
      linie('A notat', i.scris_de),
      h('div', { class: 's-semnaturi' },
        h('div', {}, t('Educatoarea / persoana care a fost de față'), h('div', { class: 's-nume' }, i.scris_de || ''), h('div', { class: 's-linie' })),
        h('div', {}, t('Directorul'), h('div', { class: 's-nume' }, r.director || ''), h('div', { class: 's-linie' })),
        h('div', {}, 'Părintele (am luat la cunoștință)', h('div', { class: 's-nume' }), h('div', { class: 's-linie' }))),
      h('p', { class: 's-subsol' }, 'Model orientativ, făcut cu sKOOLplay din registrul incidentelor. Pentru accidentele grave, urmați și procedura de raportare a inspectoratului școlar și a autorităților.')));
}
