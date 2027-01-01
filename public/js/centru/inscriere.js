// 📝 Înscrierea online (fără cont): formularul public al centrului (/after-school/inscriere/<cod>, /gradinita/inscriere/<cod>)
// și pagina stării cererii (…/inscriere/stare/<codul cererii>). Încărcat la nevoie din portal.js.
// Formularul cere strictul necesar (fără CNP, dată de naștere sau adresă); programele, prețurile și opționalele sunt doar
// informație. Câmpul „site_web” e o capcană pentru roboți (ascuns pentru oameni). Pagina stării arată doar starea și mesajul centrului.
import { h } from '../ui.js';
import { api } from './api.js';

const AS = location.pathname.startsWith('/after-school');
const B = AS ? '/after-school' : '/gradinita';
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const lei = (b) => `${(Number(b || 0) / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const card = (titlu, ...c) => h('section', { class: 'g-card' }, titlu ? h('h2', {}, titlu) : null, ...c.filter(Boolean));
const cadru = (app, cap, ...corp) => app.replaceChildren(h('div', { class: 'g-layout g-inscriere' },
  h('header', { class: 'g-bara' }, h('span', { class: 'g-logo' }, AS ? '🎒 ' : '🧸 ', h('b', {}, cap))),
  h('main', { class: 'g-pagina' }, ...corp.filter(Boolean))));

export async function inscriere(app, parti) {
  if (parti[0] === 'stare') return stare(app, parti[1] || '');
  let d;
  try {
    d = await api.get(`${B}/inscriere/${encodeURIComponent(parti[0] || '')}`);
  } catch (e) {
    return cadru(app, 'Înscriere online', card('📝 Înscriere online', h('p', { class: 'g-eroare', role: 'alert' }, e.message)));
  }
  formular(app, parti[0], d);
}

function formular(app, cod, d) {
  const c = d.centru;
  const err = h('div', { 'aria-live': 'polite' });
  const programe = d.programe.map((p) => h('li', {}, h('b', {}, p.nume),
    p.abonament || p.masa ? ': ' : '', [p.abonament ? `${lei(p.abonament)} pe lună` : '', p.masa ? `masa ${lei(p.masa)} pe zi` : ''].filter(Boolean).join(' · ')));
  const optionale = d.optionale.map((o) => h('li', {}, h('b', {}, o.nume), ` · ${lei(o.pret)} pe lună`,
    o.orar || o.varsta ? h('div', { class: 'g-mic' }, [o.orar, o.varsta].filter(Boolean).join(' · ')) : null,
    o.descriere ? h('div', { class: 'g-mic' }, o.descriere) : null));
  const optiuni = (lista, gol) => [h('option', { value: '' }, gol), ...lista.map(([v, t]) => h('option', { value: v }, t))];
  const f = h('form', { class: 'g-form', novalidate: true },
    h('fieldset', { class: 'g-campuri' }, h('legend', {}, '👧 Copilul'),
      h('div', { class: 'g-rand-form' },
        h('label', {}, 'Prenumele copilului', h('input', { name: 'prenume', required: true, maxLength: 40, autocomplete: 'off' })),
        h('label', {}, 'Numele de familie', h('input', { name: 'nume', required: true, maxLength: 40, autocomplete: 'off' }))),
      AS
        ? h('div', { class: 'g-rand-form' },
          h('label', {}, 'Clasa (în anul în care începe)', h('select', { name: 'clasa', required: true }, ...optiuni(d.clase.map((x, i) => [i, x]), 'Alegeți clasa'))),
          h('label', {}, 'Școala (opțional)', h('input', { name: 'scoala', maxLength: 80, placeholder: 'De exemplu: Școala Gimnazială nr. 3' })))
        : h('div', { class: 'g-rand-form' },
          h('label', {}, 'Vârsta copilului (ani împliniți)', h('select', { name: 'varsta', required: true }, ...optiuni([2, 3, 4, 5, 6, 7].map((v) => [v, `${v} ani`]), 'Alegeți vârsta'))),
          h('label', {}, 'Grupa dorită (opțional)', h('select', { name: 'nivel' }, ...optiuni(Object.entries(d.niveluri), 'Nu știu încă'))))),
    h('fieldset', { class: 'g-campuri' }, h('legend', {}, '🗓️ Programul'),
      h('div', { class: 'g-rand-form' },
        h('label', {}, 'Programul dorit', h('select', { name: 'program' }, ...optiuni(d.programe.map((p) => [p.cheie, p.nume]), 'Nu știu încă'))),
        h('label', {}, 'Luna în care ar începe', h('select', { name: 'luna_start', required: true }, ...optiuni(d.luni.map((l) => [l, numeLuna(l)]), 'Alegeți luna'))))),
    h('fieldset', { class: 'g-campuri' }, h('legend', {}, '👤 Părintele'),
      h('label', {}, 'Numele dumneavoastră', h('input', { name: 'parinte', required: true, maxLength: 80, autocomplete: 'name' })),
      h('div', { class: 'g-rand-form' },
        h('label', {}, 'Telefon', h('input', { name: 'telefon', type: 'tel', inputmode: 'tel', maxLength: 20, autocomplete: 'tel', placeholder: '07xx xxx xxx' })),
        h('label', {}, 'Email', h('input', { name: 'email', type: 'email', maxLength: 160, autocomplete: 'email' }))),
      h('p', { class: 'g-mic' }, 'Scrieți cel puțin unul: telefonul sau emailul.')),
    h('label', {}, `Mesaj pentru ${AS ? 'centru' : 'grădiniță'} (opțional)`, h('textarea', { name: 'mesaj', rows: 3, maxLength: 500, placeholder: AS ? 'De exemplu: are un frate la centru, ora la care îl puteți lua de la școală, întrebări despre program.' : 'De exemplu: are un frate la grădiniță, programul dorit, întrebări despre masă sau opționale.' })),
    // 🪤 capcana pentru roboți: un om nu o vede și nu o completează
    h('div', { class: 'g-capcana', 'aria-hidden': 'true' }, h('label', {}, 'Nu completați acest câmp', h('input', { name: 'site_web', tabindex: '-1', autocomplete: 'off' }))),
    h('label', { class: 'g-bifa g-acord' }, h('input', { type: 'checkbox', name: 'acord', required: true }),
      h('span', {}, `Sunt de acord ca ${c.name} să mă contacteze la telefonul sau la emailul de mai sus, pentru această cerere de înscriere. Datele se folosesc doar pentru înscriere; cererea se șterge după 6 luni (de la trimitere sau, dacă s-a încheiat, de la încheiere). `,
        h('a', { href: '/confidentialitate#inscrieri', target: '_blank', rel: 'noopener' }, 'Politica de confidențialitate'))),
    h('p', { class: 'g-mic' }, 'Nu vă cerem CNP-ul, data nașterii sau adresa copilului. Vă rugăm să nu scrieți în mesaj date despre sănătate.'),
    err,
    h('button', { class: 'g-btn', type: 'submit' }, '📨 Trimite cererea'));
  f.onsubmit = async (e) => {
    e.preventDefault();
    const b = Object.fromEntries(new FormData(f));
    b.acord = f.acord.checked;
    b.jeton = d.jeton;
    const buton = f.querySelector('button[type=submit]');
    buton.disabled = true;
    try {
      const r = await api.post(`${B}/inscriere/${encodeURIComponent(cod)}`, b);
      gata(app, cod, c, r.cod);
    } catch (ex) {
      err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, ex.message));
      buton.disabled = false;
    }
  };
  cadru(app, c.name,
    h('div', { class: 'g-titlu' }, h('h1', {}, '📝 Cerere de înscriere'), h('p', { class: 'g-muted' }, [c.name, c.city].filter(Boolean).join(', '))),
    c.demo ? h('p', { class: 'g-nota' }, '🧪 Centru demo: ce trimiteți aici e doar pentru prezentare.') : null,
    c.descriere || c.contact ? card(null, c.descriere ? h('p', { class: 'g-text' }, c.descriere) : null, c.contact ? h('p', { class: 'g-mic' }, `📞 ${c.contact}`) : null) : null,
    programe.length ? card('🗓️ Programele', h('ul', { class: 'g-lista' }, ...programe)) : null,
    optionale.length ? card('📚 Opționalele', h('p', { class: 'g-mic' }, `Doar ca informație: opționalele le alegeți împreună cu ${AS ? 'centrul' : 'grădinița'}, după înscriere.`), h('ul', { class: 'g-lista' }, ...optionale)) : null,
    card('✍️ Datele pentru cerere', f),
    h('p', { class: 'g-mic' }, 'Ați trimis deja o cerere? ', h('a', { href: `${B}/inscriere/stare` }, 'Vedeți starea ei cu codul primit.')));
}

function gata(app, cod, c, codCerere) {
  cadru(app, c.name,
    card('✅ Cererea a fost trimisă',
      h('p', {}, `Mulțumim! ${c.name} a primit cererea și vă contactează în curând.`),
      h('p', {}, 'Codul cererii: ', h('b', { class: 'g-cod g-cod-mare' }, codCerere)),
      h('p', { class: 'g-mic' }, `Păstrați codul (o poză a ecranului ajunge): cu el vedeți oricând starea cererii și mesajul ${AS ? 'centrului' : 'grădiniței'}.`),
      h('div', { class: 'g-rand' },
        h('a', { class: 'g-btn', href: `${B}/inscriere/stare/${codCerere}` }, '🔎 Vezi starea cererii'),
        h('a', { class: 'g-btn alb', href: `${B}/inscriere/${cod}` }, '+ Cerere pentru alt copil'))));
}

async function stare(app, cod) {
  const rez = h('div', { 'aria-live': 'polite' });
  const f = h('form', { class: 'g-form g-rand-form' },
    h('label', {}, 'Codul cererii', h('input', { name: 'cod', required: true, maxLength: 12, value: cod, placeholder: 'ABCD-EF23', autocapitalize: 'characters', autocomplete: 'off' })),
    h('button', { class: 'g-btn', type: 'submit' }, '🔎 Vezi starea'));
  const arata = async (x) => {
    rez.replaceChildren(h('p', { class: 'g-mic' }, 'Se caută…'));
    try {
      const r = await api.get(`${B}/inscriere-stare/${encodeURIComponent(x)}`);
      rez.replaceChildren(card(r.titlu,
        h('p', { class: 'g-mic' }, r.centru),
        h('p', {}, r.explicatie),
        r.mesaj ? h('div', { class: 'g-nota' }, h('b', {}, AS ? 'Mesajul centrului: ' : 'Mesajul grădiniței: '), h('span', { class: 'g-text' }, r.mesaj)) : null));
    } catch (e) { rez.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, e.message)); }
  };
  f.onsubmit = (e) => {
    e.preventDefault();
    const x = f.cod.value.trim().toUpperCase();
    history.replaceState(null, '', `${B}/inscriere/stare/${encodeURIComponent(x)}`);
    arata(x);
  };
  cadru(app, 'Înscriere online',
    h('div', { class: 'g-titlu' }, h('h1', {}, '🔎 Starea cererii de înscriere'), h('p', { class: 'g-muted' }, 'Scrieți codul primit când ați trimis cererea.')),
    card(null, f), rez);
  if (cod) arata(cod);
}
