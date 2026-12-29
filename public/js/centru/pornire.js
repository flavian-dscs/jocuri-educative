// 🚀 Trusa de pornire a directorului (portalul grădiniței; încărcat la nevoie din portal.js): pașii unui început de an,
// fiecare „✅ făcut / ⬜ de făcut” după datele reale din portal, cu linkul spre pagina lui; datele grădiniței (apar pe
// scrisoare) și 📄 scrisoarea pentru părinți, de tipărit pe o pagină (formală, fără nimic de vânzare).
// Uneltele portalului vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, app, pagina, card, nota, eroare, btn, link, mesaj, mergi, incarcaInfo;
const ia = (u) => ({ stare, B, app, pagina, card, nota, eroare, btn, link, mesaj, mergi, incarcaInfo } = u);

/** Ce face directorul la fiecare pas (butoanele scrise ca pe ecran). */
const AJUTOR = {
  date: 'Scrieți mai jos adresa și telefonul grădiniței: apar pe scrisoarea pentru părinți.',
  grupe: 'La „🧩 Grupele și educatoarele” faceți grupele: numele, nivelul și programul.',
  educatoare: 'La „👥 Personalul” invitați educatoarele (primesc un email cu parola), apoi le alegeți la fiecare grupă, la „🧩 Grupele și educatoarele”.',
  copii: 'În fiecare grupă, la „👧 Copiii”, adăugați copiii cu mâna sau lipiți lista din Excel (numele, prenumele, vârsta). CNP-ul, data nașterii și adresa nu se păstrează.',
  linkuri: 'În fiecare grupă, la „👧 Copiii”, apăsați „🎟️ Biletele pentru părinți (de tipărit)”: fiecare familie primește biletul cu linkul și codul QR. Dați-le împreună cu scrisoarea de mai jos.',
  meniu: 'La „🍽️ Meniul săptămânii” treceți mesele și alergenii; părinții le văd pe pagina lor.',
  acorduri: 'La „✍️ Acordurile părinților” alegeți acordurile pe care le cere grădinița (fotografii, ieșiri…). Părinții răspund „Da” sau „Nu” pe pagina lor.',
  prima_zi: 'În prima zi, educatoarele notează prezența la „📋 Prezența”, în fiecare grupă: „Toți prezenți”, apoi copiii care lipsesc.',
};

export async function pornirePagina(u, dupa = null) {
  if (u) ia(u);
  const r = await api.get(`${B}/${stare.org.id}/pornire`);
  const sus = h('div', { 'aria-live': 'polite' });
  if (dupa) mesaj(sus, dupa);
  const d = r.date;
  const err = h('div');
  const camp = (eticheta, name, extra = {}) => h('label', {}, eticheta, h('input', { name, value: d[name] || '', maxLength: 160, ...extra }));
  const f = h('form', { class: 'g-form', id: 'date' },
    camp('Numele grădiniței', 'name', { required: true, maxLength: 120 }),
    h('div', { class: 'g-rand-form' }, camp('Localitatea', 'city', { maxLength: 80 }), camp('Județul', 'county', { maxLength: 60 })),
    h('div', { class: 'g-rand-form' }, camp('Adresa grădiniței', 'address'), camp('Telefonul grădiniței', 'phone', { type: 'tel', maxLength: 30 })),
    err,
    h('button', { class: 'g-btn', type: 'submit' }, '💾 Salvează datele'));
  f.onsubmit = async (e) => {
    e.preventDefault();
    try { await api.put(`${B}/${stare.org.id}/date`, Object.fromEntries(new FormData(f))); await incarcaInfo(); await pornirePagina(null, '✓ Datele grădiniței sunt salvate.'); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
  };
  const ascunde = async (v) => {
    try { await api.put(`${B}/${stare.org.id}/pornire`, { ascunsa: v }); await incarcaInfo(); await pornirePagina(null, v ? '✓ Trusa nu mai apare pe prima pagină. O găsiți în meniu, la „🚀 Trusa de pornire”.' : '✓ Trusa apare din nou pe prima pagină.'); } catch (ex) { mesaj(sus, ex.message, false); }
  };
  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, '🚀 Trusa de pornire'), h('p', { class: 'g-muted' }, `${r.facuti} din ${r.total} pași făcuți. Fiecare pas se bifează singur, după ce e făcut în portal.`)),
    h('progress', { class: 'g-progres', max: r.total, value: r.facuti, 'aria-label': `${r.facuti} din ${r.total} pași` }),
    sus,
    card(null, h('ol', { class: 'g-pasi' }, ...r.pasi.map((p) => h('li', { class: p.facut ? 'facut' : '' },
      h('div', { class: 'g-rand' }, h('span', { class: 'g-pas-semn', 'aria-hidden': 'true' }, p.facut ? '✅' : '⬜'), h('b', {}, p.titlu), h('span', { class: 'g-sr' }, p.facut ? ' (făcut)' : ' (de făcut)'), h('span', { class: 'g-spatiu' }),
        p.cheie === 'date' ? null : link(p.facut ? 'Deschide' : 'Fă pasul acesta', p.link, `g-btn mic ${p.facut ? 'alb' : ''}`.trim())),
      h('p', { class: 'g-mic' }, p.detaliu),
      p.facut ? null : h('p', { class: 'g-mic' }, AJUTOR[p.cheie]))))),
    card('🏫 Datele grădiniței', h('p', { class: 'g-mic' }, 'Datele grădiniței (nu ale copiilor): apar pe scrisoarea pentru părinți.'), f),
    card('📄 Scrisoarea pentru părinți', h('p', {}, 'O pagină de tipărit, care le spune părinților ce găsesc pe pagina copilului și cum o deschid. Linkul fiecărui copil e pe bilet (pasul „Linkurile părinților”).'),
      btn('📄 Deschide scrisoarea', () => scrisoarePagina(), 'alb')),
    h('div', { class: 'g-rand' }, r.ascunsa ? btn('Arată pe prima pagină', () => ascunde(false), 'alb mic') : btn('Ascunde de pe prima pagină', () => ascunde(true), 'alb mic')),
  );
  if (location.hash === '#date') f.scrollIntoView();
}

/** 📄 Scrisoarea pentru părinți: o pagină, formală, fără reclame și fără nimic de vânzare. */
export async function scrisoarePagina(u) {
  if (u) ia(u);
  const r = await api.get(`${B}/${stare.org.id}/pornire`);
  const d = r.date;
  const privat = !!stare.info.gradinita.privat;
  const azi = new Date().toLocaleDateString('ro-RO', { timeZone: 'Europe/Bucharest', day: 'numeric', month: 'long', year: 'numeric' });
  const li = (x) => h('li', {}, x);
  window.scrollTo(0, 0); // vederea de tipărit pornește de sus (butoanele ← Înapoi și 🖨️ Tipărește), nu de unde era pagina
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => mergi(`${B}/pornire`), 'alb'), btn('🖨️ Tipărește', () => print())),
    h('article', { class: 'g-scrisoare' },
      h('header', {}, h('b', {}, d.name), h('div', { class: 'g-mic' }, [d.address, d.city, d.county ? `jud. ${d.county}` : ''].filter(Boolean).join(', ')), d.phone ? h('div', { class: 'g-mic' }, `Telefon: ${d.phone}`) : null),
      h('p', { class: 'g-scrisoare-data' }, [d.city, azi].filter(Boolean).join(', ')),
      h('p', {}, 'Stimați părinți,'),
      h('p', {}, 'Grădinița folosește portalul sKOOLplay pentru legătura cu familiile. Fiecare familie primește un link personal, pe un bilet separat, cu un cod QR. Linkul deschide pagina copilului pe telefon sau pe calculator, fără cont și fără parolă.'),
      h('p', {}, 'Pe pagina copilului găsiți:'),
      h('ul', {},
        li('anunțurile grădiniței și ale grupei (puteți confirma că le-ați citit);'),
        li('ce face grupa în săptămâna aceasta și, seara, câteva rânduri despre ziua copilului;'),
        li('meniul săptămânii, cu alergenii;'),
        li('cererile către educatoare: anunțul de absență, învoirea și cine vine după copil;'),
        li('acordurile pe care vi le cere grădinița (de exemplu pentru ieșiri), la care răspundeți „Da” sau „Nu”, cu numele dumneavoastră;'),
        li(privat ? 'situația lunară de plată, după ce grădinița închide luna.' : 'contribuția pentru hrană, după ce grădinița închide luna.')),
      h('p', {}, 'Pagina nu are reclame și nu vă costă nimic. Grădinița nu păstrează CNP-ul, data nașterii sau adresa copilului. Linkul este doar pentru familia copilului: vă rugăm să nu îl dați mai departe. Dacă l-ați pierdut sau a ajuns la altcineva, cereți educatoarei un link nou; cel vechi nu mai funcționează.'),
      h('p', {}, `Pentru întrebări, vă stăm la dispoziție la grădiniță${d.phone ? ` sau la telefonul ${d.phone}` : ''}.`),
      h('p', { class: 'g-scrisoare-semn' }, 'Cu stimă,', h('br'), h('b', {}, r.director), h('br'), `Director, ${d.name}`))));
  window.scrollTo(0, 0);
}
