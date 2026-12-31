// „Ce facem azi”: planul zilei pe tablă. Învățătorul pregătește pașii (dimineața sau de cu seară),
// iar pe tablă copiii văd ce urmează, cu iconițe mari; un pas poate deschide direct jocul, povestea sau steluțele.
import { api } from '../api.js';
import { bandaCalendar } from '../calendar-ui.js';
import { h, pageHead, toast, modal } from '../ui.js';
import { POVESTI } from '../povesti-date.js';
import { sunet, confetti } from '../sunete.js';
import { numeMaterie } from '../materii-nume.js';
import { iconMaterie } from '../harta.js';
import { amestecFereastra } from './amestec.js';

function go(path) {
  // lecțiile animate sunt o pagină separată (Modul Predare, pe tot ecranul)
  if (path.startsWith('/lectie-animata')) return void (location.href = path);
  history.pushState(null, '', path);
  dispatchEvent(new PopStateEvent('popstate'));
}
const azi = () => new Date().toLocaleDateString('sv-SE');
const ziFrumoasa = (zi) => new Date(`${zi}T12:00:00`).toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });
// 🔁 Amestecul săptămânii (views/amestec.js): vinerea, planul propune pasul (nu se pune singur); pe tablă, „▶ Deschide”
// deschide fereastra amestecului (lecțiile alese și jocul, „Fără grabă”)
const eVineri = (zi) => new Date(`${zi}T12:00:00`).getDay() === 5;
const linkAmestec = (classId) => `/clasa/${classId}/amestec`;
export const pasAmestec = (classId) => ({ icon: '🔁', text: 'Amestecul săptămânii', minute: 15, link: linkAmestec(classId) });
const eAmestec = (p, classId) => p.link === linkAmestec(classId);

export async function aziPagina({ params }) {
  const zi = azi();
  const [d, { games }, plan] = await Promise.all([api.get(`/classes/${params.id}`), api.get('/games'), api.get(`/classes/${params.id}/plan?zi=${zi}`)]);
  const c = d.class;
  // A-15: în vacanță sau într-o zi liberă, vinerea nu mai propune amestecul (aceeași verificare ca banda calendarului)
  const cal = c.org_id ? await api.get(`/orgs/${c.org_id}/calendar`).catch(() => null) : null;
  const ziLibera = ['vacanta', 'libera'].includes(cal?.azi?.tip);
  let pasi = plan.pasi;
  let modTabla = pasi.length > 0;
  const scena = h('div');

  const SABLOANE = [
    { icon: '🔔', text: 'Începem ziua: salutul și calendarul', minute: 5 },
    { icon: '🏃', text: 'Înviorare', minute: 5 },
    { icon: '🧠', text: 'Recapitulare rapidă', minute: 5 },
    { icon: '📖', text: 'Citim o poveste', minute: 15, link: `/clasa/${c.id}/povesti` },
    { icon: '✍️', text: 'Scriem litere și cifre', minute: 10, link: `/clasa/${c.id}/scriem` },
    { icon: '📝', text: 'Fișă de lucru', minute: 15 },
    { icon: '🍎', text: 'Pauza', minute: 10 },
    { icon: '🎨', text: 'Desen și lucru manual', minute: 20 },
    { icon: '🎵', text: 'Cântec', minute: 5 },
    { icon: '⭐', text: 'Steluțele zilei', minute: 5, link: `/clasa/${c.id}/stele` },
    { icon: '👋', text: 'La revedere', minute: 5 },
  ];
  const jocuri = games.filter((g) => g.grades.includes(c.grade));

  let salvare;
  function salveaza() {
    clearTimeout(salvare);
    salvare = setTimeout(async () => {
      try {
        await api.put(`/classes/${c.id}/plan`, { zi, pasi });
      } catch (ex) {
        toast(ex.message, 'error');
      }
    }, 400);
  }
  const schimba = (nou) => ((pasi = nou), salveaza(), deseneaza());

  // ---------- pregătirea planului ----------
  function editor() {
    let ultimulAviz = 0;
    // la 20 de pași, apăsările repetate nu adună zeci de mesaje identice
    const adauga = (p) => (pasi.length >= 20 ? (Date.now() - ultimulAviz > 4000 && ((ultimulAviz = Date.now()), toast('Planul poate avea cel mult 20 de pași.', 'error'))) : (sunet('pop'), schimba([...pasi, { ...p, gata: false }])));
    const rand = (p, i) => {
      const text = h('input', { value: p.text, maxLength: 80, oninput: (e) => ((p.text = e.target.value), salveaza()) });
      const min = h('input', { type: 'number', min: 0, max: 120, value: p.minute, class: 'azi-min', oninput: (e) => ((p.minute = Math.max(0, Math.min(120, Number(e.target.value) || 0))), salveaza()) });
      return h('div', { class: 'azi-rand' },
        h('span', { class: 'azi-nr' }, i + 1),
        h('span', { class: 'azi-ic' }, p.icon),
        text,
        h('label', { class: 'azi-min-et' }, min, ' min'),
        p.link ? h('span', { class: 'badge', title: 'Pe tablă, pasul are buton care deschide direct pagina' }, '🔗') : null,
        h('button', { class: 'btn btn-sm', disabled: i === 0, title: 'Mai sus', onclick: () => { const x = [...pasi]; [x[i - 1], x[i]] = [x[i], x[i - 1]]; schimba(x); } }, '↑'),
        h('button', { class: 'btn btn-sm', disabled: i === pasi.length - 1, title: 'Mai jos', onclick: () => { const x = [...pasi]; [x[i + 1], x[i]] = [x[i], x[i + 1]]; schimba(x); } }, '↓'),
        h('button', { class: 'btn btn-sm btn-danger', title: 'Șterge pasul', onclick: () => schimba(pasi.filter((_, j) => j !== i)) }, '✕'));
    };
    const alegeJoc = () => {
      const m = modal({
        title: '🎮 Ce joc jucăm?',
        wide: true,
        body: h('div', { class: 'azi-jocuri' }, (jocuri.length ? jocuri : games).map((g) => h('button', { class: 'btn', onclick: () => (m.close(), adauga({ icon: g.icon, text: `Joc: ${g.title}`, minute: 15, link: `/clasa/${c.id}/joaca/${g.id}` })) }, `${g.icon} ${g.title}`))),
        actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță')],
      });
    };
    const alegePoveste = async () => {
      // toate cărțile clasei din „📚 Cărți de citit” (CP: cele de clasa I), de la cele mai ușoare
      const asteapta = modal({ title: '📖 Ce poveste citim?', body: h('div', { class: 'muted' }, 'Se încarcă cărțile…') });
      let lista = [];
      try {
        lista = await import('../carti/index.js').then((M) => M.cartiScoala(Math.min(4, Math.max(1, c.grade || 1))));
      } catch {
        lista = POVESTI.filter((p) => p.clasa === c.grade);
      }
      asteapta.close();
      const m = modal({
        title: '📖 Ce poveste citim?',
        body: h('div', { class: 'azi-jocuri' }, (lista.length ? lista : POVESTI).map((p) => h('button', { class: 'btn', onclick: () => (m.close(), adauga({ icon: p.icon, text: `Poveste: ${p.titlu}`, minute: 15, link: `/clasa/${c.id}/povesti` })) }, `${p.icon} ${p.titlu}`))),
        actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță')],
      });
    };
    const alegeLectie = async () => {
      // titlurile vin dintr-un singur fișier (nu câte un modul pe lecție: 1.300 de cereri, ~6 s)
      const asteapta = modal({ title: '🎬 Ce lecție animată predăm?', body: h('div', { class: 'muted' }, 'Se încarcă lecțiile…') });
      let lectii;
      try {
        lectii = await fetch('/js/lectii-animate/titluri.json').then((r) => (r.ok ? r.json() : Promise.reject(new Error('Lista lecțiilor nu s-a încărcat.'))));
      } catch (ex) {
        asteapta.close();
        return toast(ex.message, 'error');
      }
      asteapta.close();
      const ale = lectii.filter((l) => l.clasa === c.grade);
      const m = modal({
        title: '🎬 Ce lecție animată predăm?',
        wide: true,
        body: h('div', { class: 'azi-jocuri' }, (ale.length ? ale : lectii).map((l) => h('button', { class: 'btn', title: numeMaterie(l.materie), onclick: () => (m.close(), adauga({ icon: '🎬', text: `Lecție: ${l.titlu}`.slice(0, 80), minute: 10, link: `/lectie-animata.html?l=${l.id}&mod=predare&clasa=${c.id}` })) }, `${l.icon || iconMaterie(l.materie)} ${l.titlu}`))),
        actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță')],
      });
    };
    const propriu = h('input', { placeholder: 'Scrieți un pas al dumneavoastră, ex. „Matematică: adunarea până la 100”', maxLength: 80 });
    const adaugaPropriu = () => {
      const t = propriu.value.trim();
      if (!t) return propriu.focus();
      adauga({ icon: '📌', text: t, minute: 10 });
    };
    propriu.addEventListener('keydown', (e) => e.key === 'Enter' && adaugaPropriu());
    // vinerea: propunerea amestecului, cu o apăsare (dacă nu e deja în plan)
    const propunereAmestec = eVineri(zi) && !ziLibera && !pasi.some((p) => eAmestec(p, c.id))
      ? h('div', { class: 'amestec-rand vineri azi-amestec' },
          h('button', { class: 'btn btn-primary', onclick: () => adauga(pasAmestec(c.id)) }, '➕ Adaugă amestecul săptămânii'),
          h('span', { class: 'muted small' }, h('b', {}, '🗓️ Vineri e ziua amestecului. '), 'Un joc de recapitulare din lecțiile de acum o săptămână, de acum 3 săptămâni și de acum 2 luni, plus cele la care clasa a greșit des. Pe tablă, pasul deschide amestecul.'))
      : null;
    return h('div', { class: 'azi-editor' },
      propunereAmestec,
      h('div', { class: 'card' },
        h('div', { class: 'card-head' }, h('h2', {}, `📋 Planul pentru ${ziFrumoasa(zi)}`),
          h('div', { class: 'actions' },
            plan.anterior && !pasi.length ? h('button', { class: 'btn', onclick: () => schimba(plan.anterior.pasi) }, `📄 Copiază planul din ${ziFrumoasa(plan.anterior.zi)}`) : null,
            pasi.length ? h('button', { class: 'btn btn-primary', onclick: () => ((modTabla = true), deseneaza()) }, '▶ Arată pe tablă') : null)),
        pasi.length ? h('div', { class: 'azi-lista' }, pasi.map(rand)) : h('div', { class: 'empty' }, 'Planul e gol. Adăugați pașii zilei din butoanele de mai jos.'),
        pasi.length ? h('div', { class: 'muted small', style: { marginTop: '8px' } }, `În total: ${pasi.reduce((s, p) => s + (p.minute || 0), 0)} minute. Se salvează singur.`) : null),
      h('div', { class: 'card' },
        h('div', { class: 'card-head' }, h('h2', {}, '➕ Adaugă un pas')),
        h('div', { class: 'azi-sabloane' },
          h('button', { class: 'azi-sablon special', onclick: alegeJoc }, h('span', {}, '🎮'), 'Un joc cu clasa…'),
          h('button', { class: 'azi-sablon special', onclick: alegePoveste }, h('span', {}, '📚'), 'O poveste…'),
          h('button', { class: 'azi-sablon special', onclick: alegeLectie }, h('span', {}, '🎬'), 'O lecție animată…'),
          SABLOANE.map((p) => h('button', { class: 'azi-sablon', onclick: () => adauga(p) }, h('span', {}, p.icon), p.text))),
        h('div', { class: 'azi-propriu' }, propriu, h('button', { class: 'btn btn-primary', onclick: adaugaPropriu }, 'Adaugă'))));
  }

  // ---------- pe tablă ----------
  let cronometru;
  function tabla() {
    clearInterval(cronometru);
    const facute = pasi.filter((p) => p.gata).length;
    const acum = pasi.findIndex((p) => !p.gata);
    const bifeaza = (i) => {
      const x = pasi.map((p, j) => (j === i ? { ...p, gata: !p.gata } : p));
      const terminat = x.every((p) => p.gata);
      sunet(x[i].gata ? 'bifat' : 'clic');
      schimba(x);
      if (terminat) setTimeout(() => (sunet('fanfara'), confetti()), 300);
    };
    const timp = h('div', { class: 'azi-timp' });
    const pornesteTimp = (min) => {
      clearInterval(cronometru);
      const final = Date.now() + min * 60000;
      const tic = () => {
        const r = Math.max(0, Math.round((final - Date.now()) / 1000));
        timp.textContent = `⏱ ${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
        timp.classList.toggle('putin', r <= 60);
        if (!r) {
          clearInterval(cronometru);
          sunet('gong');
          timp.textContent = '⏰ Timpul a trecut!';
        }
      };
      tic();
      cronometru = setInterval(tic, 1000);
    };
    const p = pasi[acum];
    return h('div', { class: 'azi-tabla' },
      h('div', { class: 'azi-tabla-cap' },
        h('div', {}, h('div', { class: 'azi-data' }, ziFrumoasa(zi)), h('div', { class: 'muted' }, `${facute} din ${pasi.length} pași făcuți`)),
        h('div', { class: 'actions' },
          h('button', { class: 'btn', onclick: () => ((modTabla = false), deseneaza()) }, '✏️ Schimbă planul'))),
      h('div', { class: 'azi-progres' }, pasi.map((x, i) => h('span', { class: x.gata ? 'gata' : i === acum ? 'acum' : '' }))),
      p
        ? h('div', { class: 'azi-acum' },
            h('div', { class: 'azi-acum-et' }, 'ACUM'),
            h('div', { class: 'azi-acum-ic' }, p.icon),
            h('div', { class: 'azi-acum-text' }, p.text),
            h('div', { class: 'azi-acum-butoane' },
              p.link ? h('button', { class: 'btn btn-accent btn-lg', onclick: () => (eAmestec(p, c.id) ? amestecFereastra(c, games) : go(p.link)) }, '▶ Deschide') : null,
              p.minute ? h('button', { class: 'btn btn-lg', onclick: () => pornesteTimp(p.minute) }, `⏱ ${p.minute} minute`) : null,
              h('button', { class: 'btn btn-primary btn-lg', onclick: () => bifeaza(acum) }, '✓ Gata, mai departe')),
            timp)
        : h('div', { class: 'azi-acum gata' }, h('div', { class: 'azi-acum-ic' }, '🎉'), h('div', { class: 'azi-acum-text' }, 'Am terminat tot ce aveam azi. Bravo!')),
      h('div', { class: 'azi-traseu' }, pasi.map((x, i) => h('button', { class: `azi-pas ${x.gata ? 'gata' : ''} ${i === acum ? 'acum' : ''}`, title: x.gata ? 'Apasă ca să-l marchezi ca nefăcut' : 'Apasă ca să-l marchezi ca făcut', onclick: () => bifeaza(i) },
        h('span', { class: 'azi-pas-ic' }, x.gata ? '✅' : x.icon),
        h('span', { class: 'azi-pas-text' }, x.text),
        x.minute ? h('span', { class: 'azi-pas-min' }, `${x.minute}′`) : null))));
  }

  function deseneaza() {
    scena.replaceChildren(modTabla && pasi.length ? tabla() : editor());
  }
  deseneaza();

  const pagina = h('div', { class: 'azi-pagina' },
    pageHead('📋 Ce facem azi', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Ce facem azi' }],
      sub: 'Planul zilei pe tablă: copiii văd ce urmează. Un pas poate deschide direct jocul, povestea sau steluțele.',
      actions: [h('button', { class: 'btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : pagina.requestFullscreen?.().catch(() => {})) }, '⛶ Ecran întreg')],
    }),
    c.org_id ? bandaCalendar(c.org_id) : null,
    scena);
  const veghe = setInterval(() => {
    if (!document.body.contains(scena)) (clearInterval(cronometru), clearInterval(veghe));
  }, 1000);
  return pagina;
}
