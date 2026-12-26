// Jurnalul de activitate al administratorului: timpul activ în platformă, pe școli și pe utilizatori, plus acțiunile.
import { api } from '../api.js';
import { h, card, tile, table, pageHead, modal, fmtDate, fmtNum, timeAgo, fmtDateTime, link, ROLE_LABEL } from '../ui.js';
import { barChart } from '../charts.js';
import { activityTable } from './jurnal-tabel.js';

/** 0 → „—”, 40 s → „sub 1 min”, 4500 s → „1 h 15 min”. */
export function durata(sec) {
  if (!sec) return '—';
  if (sec < 60) return 'sub 1 min';
  const min = Math.round(sec / 60);
  const h_ = Math.floor(min / 60);
  return h_ ? `${h_} h${min % 60 ? ` ${min % 60} min` : ''}` : `${min} min`;
}
const PERIOADE = [[7, '7 zile'], [30, '30 de zile'], [90, '3 luni']];
const nota = h('p', { class: 'muted small' }, '⏱️ Numărăm doar timpul activ: cât ecranul e atins (sau se apasă o tastă) cel puțin o dată la 3 minute. Dacă nimeni nu atinge ecranul 3 minute, contorul se oprește până la următoarea atingere, chiar dacă contul rămâne deschis.');

function alegePerioada(zile, schimba) {
  return h('div', { class: 'segmented' }, PERIOADE.map(([z, t]) => h('button', { class: z === zile ? 'on' : '', onclick: () => schimba(z) }, t)));
}

// ---------- /platforma/jurnal ----------
export async function jurnalPagina() {
  let fila = new URLSearchParams(location.search).get('fila') || 'utilizare';
  let zile = 30;
  const corp = h('div');
  const butoane = h('div', { class: 'segmented', style: { marginBottom: '14px' } });
  const arata = async () => {
    butoane.replaceChildren(...[['utilizare', '⏱️ Timp în platformă, pe școli'], ['actiuni', '📜 Acțiuni']].map(([k, t]) => h('button', { class: k === fila ? 'on' : '', onclick: () => ((fila = k), history.replaceState(history.state, '', `?fila=${k}`), arata()) }, t)));
    if (fila === 'actiuni') {
      const { activity } = await api.get('/platform/activity');
      return corp.replaceChildren(card('Ultimele 300 de acțiuni de pe platformă', activityTable(activity)));
    }
    const { scoli } = await api.get(`/platform/utilizare?zile=${zile}`);
    const total = scoli.reduce((s, x) => s + x.secunde, 0);
    corp.replaceChildren(
      h('div', { class: 'tiles' },
        tile(`Timp activ, ${PERIOADE.find((p) => p[0] === zile)[1]}`, durata(total)),
        tile('Școli care au folosit platforma', fmtNum(scoli.filter((x) => x.secunde).length), `din ${fmtNum(scoli.length)}`),
        tile('Profesori activi', fmtNum(scoli.reduce((s, x) => s + x.utilizatori, 0))),
        tile('Azi', durata(scoli.reduce((s, x) => s + x.secundeAzi, 0)))),
      card(null, h('div', {},
        h('div', { class: 'licente-filtre' }, alegePerioada(zile, (z) => ((zile = z), arata())), h('span', { class: 'muted small' }, 'Apăsați pe o școală ca să vedeți fiecare profesor.')),
        table(
          [
            { label: 'Școala', render: (o) => h('div', {}, link(`/platforma/jurnal/scoala/${o.id}`, o.name), h('div', { class: 'muted small' }, o.city || '')) },
            { label: 'Timp activ', class: 'num', render: (o) => h('b', {}, durata(o.secunde)) },
            { label: 'Ultimele 7 zile', class: 'num', render: (o) => durata(o.secunde7) },
            { label: 'Azi', class: 'num', render: (o) => durata(o.secundeAzi) },
            { label: 'Profesori activi', class: 'num', render: (o) => `${fmtNum(o.utilizatori)} / ${fmtNum(o.membri)}` },
            { label: 'Zile cu activitate', class: 'num', render: (o) => fmtNum(o.zile_active) },
            { label: 'Ultima activitate', render: (o) => h('span', { class: 'muted small nowrap' }, o.ultima ? timeAgo(o.ultima) : 'niciodată') },
          ],
          scoli,
          { onRow: (o) => (history.pushState(null, '', `/platforma/jurnal/scoala/${o.id}`), dispatchEvent(new PopStateEvent('popstate'))), empty: 'Nu există încă școli.' },
        ),
        nota)),
    );
  };
  await arata();
  return h('div', {}, pageHead('Jurnal de activitate', { sub: 'Cât timp folosește fiecare școală platforma și ce s-a făcut în ea' }), butoane, corp);
}

// ---------- /platforma/jurnal/scoala/:id ----------
export async function utilizareScoala({ params }) {
  const orgId = Number(params.id);
  let zile = 30;
  const corp = h('div');
  const titlu = h('div');
  const detaliiUtilizator = async (u) => {
    const r = await api.get(`/platform/utilizare/${orgId}/utilizator/${u.id}?zile=${zile}`);
    modal({
      title: `${u.name} · pe zile`,
      body: h('div', { class: 'stack' },
        h('p', { class: 'muted small' }, `${u.email} · ${durata(u.secunde)} în ultimele ${zile} de zile`),
        table([
          { label: 'Ziua', render: (z) => fmtDate(z.zi) },
          { label: 'Timp activ', class: 'num', render: (z) => h('b', {}, durata(z.secunde)) },
          { label: 'Prima activitate', render: (z) => h('span', { class: 'small' }, fmtDateTime(z.prima)) },
          { label: 'Ultima activitate', render: (z) => h('span', { class: 'small' }, fmtDateTime(z.ultima)) },
        ], r.zile, { empty: 'Nicio activitate în această perioadă.' })),
    });
  };
  const arata = async () => {
    const [d, { activity }] = await Promise.all([api.get(`/platform/utilizare/${orgId}?zile=${zile}`), api.get(`/platform/activity?org_id=${orgId}`)]);
    const total = d.utilizatori.reduce((s, u) => s + u.secunde, 0);
    const zileActive = d.peZile.filter((z) => z.secunde).length;
    titlu.replaceChildren(pageHead(d.org.name, {
      crumbs: [{ label: 'Jurnal de activitate', href: '/platforma/jurnal' }, { label: d.org.name }],
      sub: [d.org.city, d.org.county].filter(Boolean).join(', ') || 'Timpul în platformă al fiecărui profesor',
      actions: [h('a', { class: 'btn', href: `/platforma/scoli/${orgId}`, 'data-link': '' }, '🏫 Pagina școlii')],
    }));
    corp.replaceChildren(
      h('div', { class: 'licente-filtre' }, alegePerioada(zile, (z) => ((zile = z), arata()))),
      h('div', { class: 'tiles' },
        tile('Timp activ în perioadă', durata(total)),
        tile('Profesori activi', fmtNum(d.utilizatori.filter((u) => u.secunde).length), `din ${fmtNum(d.utilizatori.filter((u) => u.membru_activ).length)}`),
        tile('Zile cu activitate', fmtNum(zileActive), `din ${zile}`),
        tile('În medie, pe o zi cu activitate', durata(zileActive ? Math.round(total / zileActive) : 0)),
        tile('Azi', durata(d.utilizatori.reduce((s, u) => s + u.secundeAzi, 0)))),
      card('Minute active pe zile', barChart(d.peZile.map((z) => ({ day: z.zi, value: Math.round(z.secunde / 60) })), { label: 'minute active' })),
      card('Fiecare profesor', h('div', {},
        table(
          [
            { label: 'Nume', render: (u) => h('div', {}, h('b', {}, u.name), u.membru_activ ? null : h('span', { class: 'badge', style: { marginLeft: '6px' } }, 'scos din școală'), h('div', { class: 'muted small' }, u.email)) },
            { label: 'Rol', render: (u) => h('span', { class: `badge ${u.role === 'director' ? 'info' : ''}` }, ROLE_LABEL[u.role] || u.role) },
            { label: 'Timp activ', class: 'num', render: (u) => h('b', {}, durata(u.secunde)) },
            { label: 'Ultimele 7 zile', class: 'num', render: (u) => durata(u.secunde7) },
            { label: 'Azi', class: 'num', render: (u) => durata(u.secundeAzi) },
            { label: 'Zile active', class: 'num', render: (u) => fmtNum(u.zile_active) },
            { label: 'Medie pe zi', class: 'num', render: (u) => durata(u.zile_active ? Math.round(u.secunde / u.zile_active) : 0) },
            { label: 'Ultima activitate', render: (u) => h('span', { class: 'muted small nowrap' }, u.ultima ? timeAgo(u.ultima) : u.last_login_at ? `intrat ${timeAgo(u.last_login_at)}` : 'niciodată') },
          ],
          d.utilizatori,
          { onRow: detaliiUtilizator, empty: 'Școala nu are încă profesori.' },
        ),
        h('p', { class: 'muted small' }, 'Apăsați pe un profesor ca să vedeți timpul pe fiecare zi.'),
        nota)),
      card('Ce s-a făcut în școală (ultimele 300 de acțiuni)', activityTable(activity, { showOrg: false })),
    );
  };
  await arata();
  return h('div', {}, titlu, corp);
}
