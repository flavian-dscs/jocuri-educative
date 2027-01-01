// 💊 Medicamentele și 🩹 incidentele pe pagina familiei (/gradinita/p/<cod>, /after-school/p/<cod>), încărcat la nevoie din parinte.js.
// Familia cere un medicament de dat la centru (numele, doza, orele, perioada, o notă și confirmarea; fără diagnostic), vede ce
// s-a dat și oprește cererea când nu mai trebuie; la un incident notat de personal apasă „✓ Am luat la cunoștință”.
// Doar despre copilul ei (serverul verifică linkul: server/gradinita-sanatate.js).
import { h } from '../ui.js';
import { api } from './api.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const zi = (z) => (z ? `${Number(z.slice(8, 10))} ${LUNI[Number(z.slice(5, 7)) - 1]}` : '');
const cand = (s) => (s ? new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(`${String(s).replace(' ', 'T')}Z`)) : '');
const ziPlus = (z, n) => { const d = new Date(`${z}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const b = (text, onclick, cls = '') => h('button', { type: 'button', class: `g-btn ${cls}`.trim(), onclick }, text);

function stil() {
  if (!document.querySelector('link[href="/css/centru-sanatate.css"]')) document.head.append(h('link', { rel: 'stylesheet', href: '/css/centru-sanatate.css' }));
}

/** Cardul „💊 Medicamente și 🩹 incidente”. `s` = datele de pe pagină (sanatate); se reîmprospătează singur după fiecare pas. */
export function cardSanatate(s, cod, { B, tx, copil }) {
  stil();
  const loc = h('section', { class: 'g-card' });
  const baza = `${B}/p/${encodeURIComponent(cod)}`;
  const mesaj = h('div', { 'aria-live': 'polite' });
  const reia = async (m = null, rau = false) => {
    try { s = await api.get(`${baza}/sanatate`); } catch (e) { m = e.message; rau = true; }
    deseneaza();
    if (m) mesaj.replaceChildren(h('p', { class: rau ? 'g-eroare' : 'g-ok', role: rau ? 'alert' : 'status' }, m));
  };
  const formular = h('div');
  function deseneaza() {
    const noi = s.incidente.filter((i) => !i.vazut_la);
    const vazute = s.incidente.filter((i) => i.vazut_la);
    const inc = (i) => h('li', { class: `s-fam-inc${i.vazut_la ? ' vazut' : ''}` },
      h('b', {}, `${i.grav ? 'Accident' : 'Incident mic'}: ${zi(i.zi)}, ora ${i.ora}`),
      i.tipuri || i.loc ? h('p', { class: 'g-mic' }, [i.tipuri, i.loc].filter(Boolean).join(' · ')) : null,
      h('p', {}, i.descriere),
      i.prim_ajutor ? h('p', {}, h('b', {}, 'Ce am făcut: '), i.prim_ajutor) : null,
      i.vazut_la
        ? h('p', { class: 'g-mic g-muted' }, `✓ Ați luat la cunoștință pe ${cand(i.vazut_la)}.`)
        : h('div', { class: 'g-rand' }, b('✓ Am luat la cunoștință', async () => { try { s = await api.post(`${baza}/incidente/${i.id}/vazut`).then(() => api.get(`${baza}/sanatate`)); deseneaza(); } catch (e) { mesaj.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, e.message)); } })));
    const med = (m) => {
      const azi = m.doze.filter((x) => x.zi === s.azi);
      return h('li', { class: 's-cerere' },
        h('b', {}, `${m.nume} · ${m.doza}`),
        h('span', {}, `La ${m.ore.join(', ')} · ${m.de === m.pana ? zi(m.de) : `${zi(m.de)} – ${zi(m.pana)}`}`),
        m.stare === 'refuzat' ? h('span', { class: 'g-eticheta rosu' }, `Nu se poate: ${m.motiv}`) : m.stare === 'oprit' ? h('span', { class: 'g-eticheta' }, 'Oprită de dumneavoastră') : m.terminat ? h('span', { class: 'g-eticheta' }, 'Terminată') : h('span', { class: 'g-eticheta verde' }, 'În curs'),
        azi.length ? h('span', {}, h('b', {}, 'Azi: '), azi.map((x) => (x.dat ? `✓ ${x.ora} dat la ${x.la}` : `✗ ${x.ora} nu s-a dat (${x.motiv})`)).join('; ')) : null,
        m.doze.length > azi.length ? h('details', {}, h('summary', {}, 'Zilele dinainte'), h('ul', { class: 'g-mic' }, ...m.doze.filter((x) => x.zi !== s.azi).map((x) => h('li', {}, `${zi(x.zi)}, ${x.ora}: ${x.dat ? `dat la ${x.la}` : `nu s-a dat (${x.motiv})`}`)))) : null,
        m.stare === 'activ' && !m.terminat ? h('div', { class: 'g-rand' }, b('⏹ Nu mai e nevoie', async () => {
          if (!confirm(`Opriți cererea pentru ${m.nume}? De azi nu se mai dă.`)) return;
          try { await api.post(`${baza}/medicamente/${m.id}/opreste`); await reia('Cererea a fost oprită.'); } catch (e) { await reia(e.message, true); }
        }, 'alb mic')) : null);
    };
    const active = s.medicamente.filter((m) => m.stare === 'activ' && !m.terminat);
    const altele = s.medicamente.filter((m) => !(m.stare === 'activ' && !m.terminat));
    loc.replaceChildren(...[
      h('h2', {}, '💊 Medicamente și 🩹 incidente'),
      mesaj,
      noi.length ? h('ul', { class: 's-fam-lista' }, ...noi.map(inc)) : null,
      h('h3', {}, '💊 Un medicament de dat ' + tx('la grădiniță')),
      active.length ? h('ul', { class: 's-cereri' }, ...active.map(med)) : h('p', { class: 'g-muted' }, 'Nicio cerere în curs.'),
      formular,
      formular.childElementCount ? null : h('div', { class: 'g-rand' }, b('➕ Cer să i se dea un medicament', () => { formular.replaceChildren(formularMedicament(s, baza, tx, copil, reia, () => { formular.replaceChildren(); deseneaza(); })); deseneaza(); formular.querySelector('input')?.focus(); }, 'alb')),
      altele.length ? h('details', {}, h('summary', {}, `Cereri terminate, oprite sau refuzate (${altele.length})`), h('ul', { class: 's-cereri' }, ...altele.map(med))) : null,
      vazute.length ? h('details', {}, h('summary', {}, `🩹 Incidente notate (${vazute.length})`), h('ul', { class: 's-fam-lista' }, ...vazute.map(inc))) : null,
      h('p', { class: 'g-mic' }, tx(`Cererile de medicamente și bifele se șterg la ${s.luni_pastrare} luni după ultima zi. Incidentele se păstrează cât copilul e la grădiniță și până la 1 septembrie de după anul școlar următor plecării.`)),
    ].filter(Boolean));
  }
  deseneaza();
  return loc;
}

function formularMedicament(s, baza, tx, copil, reia, inchide) {
  const nume = h('input', { maxLength: 80, placeholder: 'Ca pe cutie', required: true, 'aria-label': 'Numele medicamentului' });
  const doza = h('input', { maxLength: 60, placeholder: 'De exemplu: 5 ml sau 1 comprimat', required: true, 'aria-label': 'Doza' });
  const ore = h('div', { class: 's-ore' });
  const oraNoua = (v = '') => h('input', { type: 'time', value: v, min: s.ore.min, max: s.ore.max, 'aria-label': 'Ora' });
  ore.append(oraNoua('12:00'));
  const maiOOra = b('+ încă o oră', () => { if (ore.querySelectorAll('input').length < s.max_ore) maiOOra.before(oraNoua()); if (ore.querySelectorAll('input').length >= s.max_ore) maiOOra.remove(); }, 'alb mic');
  ore.append(maiOOra);
  const de = h('input', { type: 'date', value: s.azi, min: s.azi, 'aria-label': 'Din ziua' });
  const pana = h('input', { type: 'date', value: s.azi, min: s.azi, max: ziPlus(s.azi, 60 + s.max_zile), 'aria-label': 'Până în ziua' });
  const nota = h('textarea', { rows: 2, maxLength: 300, placeholder: 'De exemplu: după masă; e în cutia cu numele copilului', 'aria-label': 'O notă pentru personal (opțional)' });
  const bifa = h('input', { type: 'checkbox' });
  const err = h('div', { 'aria-live': 'polite' });
  const trimite = async () => {
    err.replaceChildren();
    try {
      await api.post(`${baza}/medicamente`, { nume: nume.value, doza: doza.value, ore: [...ore.querySelectorAll('input')].map((x) => x.value).filter(Boolean), de: de.value, pana: pana.value, nota: nota.value, confirm: bifa.checked });
      inchide();
      await reia(tx('✓ Cererea a ajuns la grădiniță. Vedeți aici, zi de zi, ce s-a dat.'));
    } catch (e) { err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, e.message)); }
  };
  return h('div', { class: 'g-form s-form' },
    h('p', { class: 'g-mic' }, tx(`Pentru ${copil || 'copil'}. Aduceți medicamentul în cutia lui, cu numele copilului scris pe ea. Nu scrieți diagnosticul: doar ce trebuie să știe personalul ca să-l dea.`)),
    h('label', {}, 'Numele medicamentului', nume),
    h('label', {}, 'Doza', doza),
    h('div', {}, h('b', {}, 'La ce oră (ore)'), ore),
    h('div', { class: 'g-rand-form' }, h('label', {}, 'Din ziua', de), h('label', {}, 'Până în ziua (inclusiv)', pana)),
    h('label', {}, 'O notă (opțional)', nota),
    h('label', { class: 's-bifa' }, bifa, 'Confirm că medicul a recomandat și autorizez personalul să-l administreze.'),
    err,
    h('div', { class: 'g-rand' }, b('Trimite cererea', trimite), b('Renunță', inchide, 'alb')));
}
