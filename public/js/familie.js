// Aplicația pentru familii: contul părintelui, profilurile copiilor, zona părintelui (cu PIN),
// drumul lecțiilor (deblocate pe rând) și lecțiile propriu-zise.
import { h } from './ui.js';
import { avatar } from './avatar.js';
import { hartaEl } from './harta.js';

const app = document.getElementById('app');
const CLASE = { 1: 'Clasa I', 2: 'Clasa a II-a', 3: 'Clasa a III-a', 4: 'Clasa a IV-a' };
const SCRIPTURI = ['lectii', 'lectii-matematica', 'lectii-romana', 'lectii-stiinte', 'lectii-istorie-geografie', 'lectii-alte-materii', 'lectii-extracurricular', 'banca', 'banca-romana', 'banca-engleza', 'banca-stiinte', 'banca-societate', 'banca-arte', 'banca-potrivire', 'banca-extracurricular', 'materii', 'intrebari', 'joc'];
let EU = null; // răspunsul de la /eu
const PRAG = 6; // răspunsuri corecte din 10 ca să deschidă lecția următoare (la fel ca pe server)
let materieAleasa = {}; // pe copil: ultima materie deschisă

const pagina = (...k) => app.replaceChildren(h('main', { class: 'f-pagina' }, ...k));
const card = (...k) => h('section', { class: 'f-card' }, ...k);
const min = (sec) => Math.max(0, Math.ceil(sec / 60));

async function api(url, body, method) {
  let r;
  try {
    r = await fetch(`/api/familie${url}`, { method: method || (body ? 'POST' : 'GET'), headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Nu e conexiune la internet. Verifică și încearcă din nou.');
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(d.error || 'A apărut o eroare.');
    e.status = r.status;
    throw e;
  }
  return d;
}
const eroare = (m) => h('div', { class: 'f-eroare' }, m);

async function porneste() {
  try {
    EU = await api('/eu');
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: porneste }, 'Încearcă din nou'))));
  }
  if (!EU.parinte) return intrare();
  if (!EU.copii.length) return zonaParinte();
  return cineInvata();
}

// =================================================================== intrarea în cont
function intrare(tab = 'nou') {
  const err = new URLSearchParams(location.search).get('eroare');
  const mesaj = h('div', {}, err ? eroare(err) : null);
  const nou = tab === 'nou';
  const f = h('form', { class: 'f-form' },
    nou ? h('label', {}, 'Numele tău', h('input', { name: 'name', autocomplete: 'name', placeholder: 'ex. Maria Popescu' })) : null,
    h('label', {}, 'Email', h('input', { name: 'email', type: 'email', autocomplete: 'email', required: true })),
    h('label', {}, 'Parola', h('input', { name: 'password', type: 'password', autocomplete: nou ? 'new-password' : 'current-password', required: true, minLength: nou ? 8 : undefined, placeholder: nou ? 'cel puțin 8 caractere' : '' })),
    h('button', { class: 'f-btn', type: 'submit' }, nou ? 'Creează contul' : 'Intră în cont'),
  );
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    const v = Object.fromEntries(new FormData(f));
    try {
      await api(nou ? '/inscriere' : '/login', v);
      history.replaceState(null, '', '/familie');
      porneste();
    } catch (e) {
      mesaj.replaceChildren(eroare(e.message));
    }
  };
  pagina(
    card(
      h('div', { class: 'f-erou' }, h('div', { class: 'logo' }, '🦉'), h('h1', {}, 'Învățăm acasă, prin joacă'), h('p', { class: 'f-sub' }, 'Lecțiile din programa clasele I–IV, pas cu pas. Copilul înaintează pe o hartă, iar tu vezi tot ce învață.')),
      h('div', { class: 'f-tab', style: { marginTop: '14px' } },
        h('button', { type: 'button', class: nou ? 'ales' : '', onclick: () => intrare('nou') }, 'Cont nou'),
        h('button', { type: 'button', class: nou ? '' : 'ales', onclick: () => intrare('cont') }, 'Am deja cont')),
      mesaj,
      f,
      EU?.google ? [h('div', { class: 'f-sau' }, 'sau'), h('a', { class: 'f-btn google', href: '/api/familie/google' }, h('b', { style: { color: '#4285f4' } }, 'G'), 'Continuă cu Google')] : null,
    ),
    h('p', { class: 'f-mic f-centru' }, 'Contul este al părintelui. Copiii folosesc aplicația din profilul lor, fără email și fără parolă.'),
  );
}

// =================================================================== cine învață azi?
function cineInvata() {
  pagina(
    card(
      h('h1', {}, 'Cine învață azi?'),
      h('div', { class: 'f-profiluri' },
        EU.copii.map((c) => h('button', { class: 'f-profil', onclick: () => acasa(c) }, c.fise_noi ? h('span', { class: 'f-insigna', title: 'Fișe de făcut' }, `📝 ${c.fise_noi}`) : null, avatar(c, 70), c.first_name, h('small', {}, CLASE[c.grade] || ''))),
        h('button', { class: 'f-profil', onclick: () => cerePin(zonaParinte) }, EU.necitite ? h('span', { class: 'f-insigna rosu', title: 'Mesaje noi' }, `🔔 ${EU.necitite}`) : null, h('span', { class: 'parinte' }, '👪'), 'Părinte', h('small', {}, EU.parinte.are_pin ? '🔒 cu PIN' : 'setări'))),
    ),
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
        apoi();
      } catch (e) {
        pin = '';
        deseneaza();
        mesaj.replaceChildren(eroare(e.message));
      }
    }
  }
  deseneaza();
  pagina(
    card(
      h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, '🔒'), h('h1', {}, 'Zona părintelui'), h('p', { class: 'f-sub' }, 'Scrie PIN-ul de 4 cifre.')),
      casute,
      mesaj,
      h('div', { class: 'f-taste' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k) => (k ? h('button', { type: 'button', onclick: () => apasa(k) }, k) : h('span', {})))),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: cineInvata }, '← Înapoi')),
      h('p', { class: 'f-mic f-centru' }, 'Ai uitat PIN-ul? ', h('button', { class: 'f-link', onclick: iesi }, 'Ieși din cont'), ' și intră din nou: după intrare poți pune un PIN nou.'),
    ),
  );
}

async function iesi() {
  await api('/logout', {}).catch(() => {});
  EU = null;
  porneste();
}

// =================================================================== zona părintelui
async function zonaParinte(mesajSus) {
  try {
    EU = await api('/eu');
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  if (!EU.parinte) return intrare('cont');
  if (!EU.zona) return cerePin(zonaParinte);
  const p = EU.parinte;
  const sus = h('div', {}, mesajSus ? h('div', { class: 'f-ok' }, mesajSus) : null);

  // PIN-ul: prima dată îl cerem înainte de orice
  const pinForm = h('form', { class: 'f-form' },
    h('label', {}, p.are_pin ? 'PIN nou (4 cifre)' : 'Alege un PIN de 4 cifre', h('input', { name: 'pin', inputMode: 'numeric', pattern: '[0-9]{4}', maxLength: 4, required: true, autocomplete: 'off' })),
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
    h('label', {}, 'Clasa', h('select', { name: 'grade' }, [1, 2, 3, 4].map((g) => h('option', { value: g }, CLASE[g])))),
    h('div', { class: 'f-gen' }, h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'F', required: true }), '👧 Fată'), h('label', {}, h('input', { type: 'radio', name: 'gender', value: 'M' }), '👦 Băiat')),
    h('button', { class: 'f-btn', type: 'submit' }, '+ Adaugă copilul'));
  copilForm.onsubmit = async (ev) => {
    ev.preventDefault();
    try {
      const r = await api('/copii', Object.fromEntries(new FormData(copilForm)));
      zonaParinte(`${r.copil.first_name} a fost adăugat${r.copil.gender === 'F' ? 'ă' : ''}. Apasă „Gata” și alege-i profilul.`);
    } catch (e) {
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
      try {
        const r = await api(`/copii/${id}/leaga`, { link: new FormData(f).get('link') });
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
      h('div', { class: 'f-copil' },
        avatar(c, 52),
        h('div', { class: 'info' }, h('b', {}, c.first_name), h('div', {}, CLASE[c.grade], ` · Nivelul ${c.level} · 🪙 ${c.coins}`), h('div', {}, c.clasa ? `🏫 ${c.clasa}` : 'Nelegat de o clasă'), p.premium ? null : h('div', {}, `⏱️ azi: ${min(c.ramas)} din ${min(EU.limita)} minute rămase`)),
        h('div', { class: 'act' },
          h('button', { class: 'btn-mic', onclick: () => drumParinte(c) }, '🗺️ Drumul'),
          c.clasa ? null : h('button', { class: 'btn-mic', onclick: () => leaga.replaceChildren(...legaForm(c.id)) }, '🏫 Leagă de școală'))),
      leaga);
  });
  const adaugaScoala = h('div', {});
  const cardNotif = card(h('h2', {}, '🔔 Mesaje'), h('p', { class: 'f-mic' }, 'Se încarcă…'));
  incarcaMesaje(cardNotif);
  const pref = p.email_pref || 'seara';
  const optiune = (v, titlu, desc) => h('label', {}, h('input', { type: 'radio', name: 'email_pref', value: v, checked: pref === v, onchange: async () => {
    try {
      await api('/setari', { email_pref: v }, 'PUT');
      EU.parinte.email_pref = v;
    } catch (e) {
      alert(e.message);
    }
  } }), h('span', {}, titlu, h('small', {}, desc)));
  const cardEmail = card(h('h2', {}, '✉️ Emailuri'), h('p', { class: 'f-mic' }, `Mesajele apar mereu aici, în aplicație. Pe email (${p.email}) le primiți:`),
    h('div', { class: 'f-alege' },
      optiune('fiecare', 'După fiecare lecție', 'imediat ce copilul termină o lecție sau o fișă'),
      optiune('seara', 'Un singur email seara (recomandat)', 'la ora 19, cu tot ce a făcut copilul în ziua aceea'),
      optiune('niciodata', 'Fără emailuri', 'doar în aplicație')));

  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, '👪 Zona părintelui', h('small', {}, p.email)), h('div', { class: 'dreapta' }, h('button', { class: 'f-btn', onclick: inchideZona }, 'Gata ✓'))),
    sus,
    cardNotif,
    card(
      h('h2', {}, '⭐ Planul tău'),
      p.premium
        ? h('div', { class: 'f-plan' }, h('b', {}, '⭐ Premium'), h('span', { class: 'f-mic' }, `Timp nelimitat și deblochezi lecțiile în ce ordine vrei.${p.premium_until ? ` Activ până la ${new Date(p.premium_until).toLocaleDateString('ro-RO')}.` : ''}`))
        : h('div', { class: 'f-plan' }, h('b', {}, 'Gratuit'), h('span', { class: 'f-mic' }, `${min(EU.limita)} minute pe zi pentru fiecare copil, lecțiile în ordine. Cu Premium: timp nelimitat, deblochezi lecțiile în ce ordine vrei (curând: fișe de lucru și rapoarte).`)),
    ),
    card(h('h2', {}, `👧👦 Copiii (${EU.copii.length})`), EU.copii.length ? listaCopii : h('p', { class: 'f-mic' }, 'Adaugă primul copil.'), h('h2', { style: { marginTop: '16px' } }, '+ Copil nou'), copilMesaj, copilForm,
      h('p', { class: 'f-mic', style: { marginTop: '14px' } }, 'Copilul are deja cont la școală? ', h('button', { class: 'f-link', onclick: () => adaugaScoala.replaceChildren(...legaForm('nou')) }, 'Adaugă-l cu linkul de la învățător')), adaugaScoala),
    cardEmail,
    cardPin,
    card(h('h2', {}, '⚙️ Contul'), h('p', { class: 'f-mic' }, p.name ? `${p.name} · ` : '', p.email), h('button', { class: 'f-btn alb', onclick: iesi }, 'Ieși din cont')),
  );
}

/** Mesajele pentru părinte: după fiecare lecție, cu ce să discute acasă. */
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
          api('/notificari/citite', { ids: [n.id] }).then((r) => (EU.necitite = r.necitite)).catch(() => {});
        }
      } },
        h('span', { class: 'ic' }, n.kind === 'fisa' ? '📝' : x.subject === 'romana' ? '📖' : '🔢'),
        h('span', { class: 't' }, h('b', {}, n.title), h('small', {}, `${stele(x.stele)} ${x.correct} din ${x.total} · ${cand(n.created_at)}`)),
        h('span', {}, '▾')),
      corp);
    return el;
  };
  cardNotif.replaceChildren(h('div', {},
    h('h2', {}, '🔔 Mesaje', d.necitite ? ` (${d.necitite} noi)` : ''),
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

/** Drumul copilului văzut de părinte (cu deblocare, la Premium). */
async function drumParinte(c) {
  pagina(card(h('p', { class: 'f-centru' }, 'Se încarcă drumul…')));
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
            alert(e.message);
          }
        },
      })),
    );
  desen();
}

// =================================================================== copilul: drumul
async function acasa(c, mesaj) {
  pagina(card(h('p', { class: 'f-centru' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/drum`);
  } catch (e) {
    return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: cineInvata }, '← Înapoi'))));
  }
  c.level = d.elev.level;
  api(`/copii/${c.id}/fise`).then((f) => {
    const n = f.fise.filter((x) => !x.facuta && x.deschisa).length;
    c.fise_noi = n;
    const b = document.querySelector('button[title="Fișele mele"]');
    if (b) b.replaceChildren('📝', n ? h('b', { class: 'f-nr' }, n) : '');
  }).catch(() => {});
  const timp = d.ramas == null ? h('span', { class: 'f-pill premium' }, '⭐') : h('span', { class: `f-pill timp ${d.ramas < 180 ? 'putin' : ''}`, title: 'Timp rămas azi' }, `⏱️ ${min(d.ramas)} min`);
  pagina(
    h('div', { class: 'f-bara' },
      avatar(d.elev, 40),
      h('div', { class: 'nume' }, d.elev.first_name, h('small', {}, `Nivelul ${d.elev.level}`)),
      h('div', { class: 'dreapta' }, timp, h('button', { class: 'btn-mic', title: 'Fișele mele', onclick: () => fiseEcran(c) }, '📝', c.fise_noi ? h('b', { class: 'f-nr' }, c.fise_noi) : null), h('button', { class: 'btn-mic', title: 'Schimbă profilul', onclick: cineInvata }, '👥'))),
    mesaj || null,
    d.ramas === 0 ? gataPeAzi(c, true) : null,
    card(hartaEl(h, d, {
      mod: 'elev',
      drum: true,
      materie: materieAleasa[c.id],
      onLectie: (l, m) => ((materieAleasa[c.id] = m.subject), lectie(c, l, m)),
      onSari: (m, ui, u) => ((materieAleasa[c.id] = m.subject), sari(c, m, ui, u)),
    })),
  );
  // ne ducem la lecția de acum
  setTimeout(() => document.querySelector('.harta-nod.aici')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
}

function gataPeAzi(c, mic) {
  const continut = [
    h('div', { class: 'f-luna' }, '🌙'),
    h('h1', {}, 'Gata pe azi!'),
    h('p', { class: 'f-sub' }, `Ai învățat ${min(EU.limita)} minute azi. Bravo! Lecțiile te așteaptă mâine. 🌟`),
    h('p', { class: 'f-mic f-centru' }, 'Pentru părinți: cu Premium, copilul poate învăța cât vrea.'),
  ];
  if (mic) return card(...continut);
  pagina(card(...continut, h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => acasa(c) }, '🗺️ Vezi drumul'), h('button', { class: 'f-btn alb', onclick: cineInvata }, '👥 Profiluri'))));
}

// =================================================================== întrebările
let motor = null;
function incarcaMotor() {
  if (motor) return motor;
  const una = (f) =>
    new Promise((ok, nu) => {
      const s = document.createElement('script');
      s.src = `/games/shared/${f}.js`;
      s.onload = ok;
      s.onerror = () => nu(new Error('Nu am putut încărca întrebările. Verifică internetul.'));
      document.head.append(s);
    });
  motor = SCRIPTURI.reduce((p, f) => p.then(() => una(f)), Promise.resolve()).catch((e) => {
    motor = null;
    throw e;
  });
  return motor;
}

/** count întrebări din lecțiile date, fără repetări (pe rând din fiecare lecție). */
function genereaza(lectiiIds, count, rng = Math.random) {
  const L = window.JOCURI_LECTII;
  const lectii = lectiiIds.map((id) => L.gaseste(id)).filter(Boolean);
  const out = [];
  const vazute = new Set();
  for (let k = 0; out.length < count && k < count * 6; k++) {
    const ex = L.exercitiu(lectii[k % lectii.length], rng);
    const cheie = ex.prompt + (ex.visual || '');
    if (vazute.has(cheie) && k < count * 4) continue;
    vazute.add(cheie);
    out.push(ex);
  }
  return out;
}

/** Arată întrebările una câte una; la final cheamă gata(raspunsuri, secunde). */
function intrebari(titlu, lista, gata, iesire) {
  const J = window.Joc;
  const raspunsuri = [];
  const start = Date.now();
  let i = 0;
  const progres = h('div', { class: 'f-progres' });
  const zona = h('div', { class: 'f-zona' });
  const deseneazaProgres = () => progres.replaceChildren(h('span', {}, `${Math.min(i + 1, lista.length)} / ${lista.length}`), h('div', { class: 'bara-p' }, h('span', { style: { width: `${(100 * i) / lista.length}%` } })), h('span', {}, `⭐ ${raspunsuri.filter((r) => r.correct).length}`));
  pagina(h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, titlu), h('div', { class: 'dreapta' }, J.butonEcranMare(), h('button', { class: 'btn-mic', onclick: () => confirm('Ieși din lecție? Ce ai răspuns acum nu se păstrează.') && (J.opresteVocea(), iesire()) }, '✖'))), card(progres, zona));
  function urmatoarea() {
    deseneazaProgres();
    if (i >= lista.length) return (J.opresteVocea(), gata(raspunsuri, Math.round((Date.now() - start) / 1000)));
    const ex = lista[i];
    const nod = J.raspunsuri(ex, {
      taste: ['1', '2', '3', '4'],
      onRaspuns(corect) {
        raspunsuri.push(J.inregistrare(ex, corect));
        corect ? J.sunet.ok() : J.sunet.gresit();
        i++;
        deseneazaProgres();
        const b = h('button', { class: 'btn-mare urmatoarea', onclick: urmatoarea }, i >= lista.length ? 'Gata! ✔' : 'Următoarea ▶');
        zona.append(b);
        b.focus();
      },
    });
    zona.replaceChildren(nod);
  }
  urmatoarea();
}

async function pregateste(c, url, body) {
  pagina(card(h('p', { class: 'f-centru' }, 'Se pregătește lecția…')));
  try {
    const [r] = await Promise.all([api(url, body), incarcaMotor()]);
    return r;
  } catch (e) {
    if (e.status === 429) return gataPeAzi(c), null;
    pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Înapoi'))));
    return null;
  }
}

// =================================================================== o lecție
async function lectie(c, l, m) {
  if (!(await pregateste(c, `/copii/${c.id}/lectie/${encodeURIComponent(l.id)}/start`, {}))) return;
  const L = window.JOCURI_LECTII.gaseste(l.id);
  pagina(card(
    h('div', { class: 'f-intro' },
      h('div', { class: 'ic' }, m.subject === 'romana' ? '📖' : '🔢'),
      h('p', { class: 'f-sub' }, L?.unitate || ''),
      h('h1', {}, l.titlu),
      h('p', { class: 'f-sub' }, `10 întrebări · ai nevoie de ${PRAG} răspunsuri corecte ca să deschizi lecția următoare`),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: start }, '▶ Începe'), h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul'))),
  ));
  function start() {
    intrebari(`${m.subject === 'romana' ? '📖' : '🔢'} ${l.titlu}`, genereaza([l.id], 10), trimite, () => acasa(c));
  }
  async function trimite(raspunsuri, sec) {
    pagina(card(h('p', { class: 'f-centru' }, 'Se salvează…')));
    let r;
    try {
      r = await api(`/copii/${c.id}/lectie/${encodeURIComponent(l.id)}/gata`, { answers: raspunsuri, sec });
    } catch (e) {
      return pagina(card(eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => trimite(raspunsuri, sec) }, 'Încearcă din nou'))));
    }
    rezultatLectie(c, l, m, r);
  }
}

function rezultatLectie(c, l, m, r) {
  const J = window.Joc;
  const stele = r.correct >= 9 ? 3 : r.correct >= 7 ? 2 : r.correct >= 6 ? 1 : 0;
  if (r.reusita) J.sunet.victorie();
  const urm = r.urmatoarea;
  pagina(card(
    h('div', { class: 'f-stele' }, '⭐'.repeat(stele) + '☆'.repeat(3 - stele)),
    h('h1', {}, r.reusita ? (stele === 3 ? 'Excelent!' : 'Lecție parcursă!') : 'Mai încearcă o dată!'),
    h('p', { class: 'f-sub' }, `${r.correct} răspunsuri corecte din ${r.total}`),
    r.reusita ? null : h('p', { class: 'f-sub' }, `Ai nevoie de ${PRAG} corecte ca să deschizi lecția următoare. Poți s-o reiei acum!`),
    h('div', { class: 'f-recompensa' }, h('span', {}, `+${r.xp} XP`), r.coins ? h('span', {}, `🪙 +${r.coins} bănuți`) : null, r.levelUp ? h('span', {}, `🎉 Nivelul ${r.level}!`) : null),
    urm?.noua ? h('div', { class: 'f-deblocat' }, '🔓 S-a deschis lecția următoare: ', h('b', {}, urm.titlu)) : null,
    (r.diplome || []).map((x) => h('div', { class: 'f-deblocat' }, '🏆 Ai primit o diplomă: ', h('b', {}, `${x.emoji} ${x.title}`))),
    r.fisa
      ? r.fisa.deschisa
        ? h('div', { class: 'f-deblocat albastru' }, '📝 Ai primit o fișă nouă pe lecția asta! ', h('button', { class: 'f-link', onclick: () => fisa(c, { id: r.fisa.id, lesson: l.id, titlu: l.titlu, subject: m.subject }) }, 'Fă-o acum'))
        : h('div', { class: 'f-deblocat galben' }, '📝 Ai primit o fișă! 🔒 ', textGratuit(r.fisa.gratuit))
      : null,
    r.ramas === 0 ? h('p', { class: 'f-sub' }, '🌙 Timpul de azi s-a terminat. Ne vedem mâine!') : null,
    h('div', { class: 'f-rand-btn' },
      r.ramas !== 0 && !r.reusita ? h('button', { class: 'btn-mare', onclick: () => lectie(c, l, m) }, '🔁 Încă o dată') : null,
      r.ramas !== 0 && r.reusita && urm ? h('button', { class: 'btn-mare', onclick: () => lectie(c, urm, m) }, '▶ Lecția următoare') : null,
      h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Drumul')),
  ));
}

// =================================================================== „Sari aici”
async function sari(c, m, ui, u) {
  const body = { materie: m.subject, unitate: ui };
  const r = await pregateste(c, `/copii/${c.id}/sari`, { ...body, start: true });
  if (!r) return;
  pagina(card(h('div', { class: 'f-intro' },
    h('div', { class: 'ic' }, '⏩'),
    h('h1', {}, `Sari la „${u.titlu}”`),
    h('p', { class: 'f-sub' }, `Știi deja lecțiile de dinainte? Un test de 8 întrebări din ${r.lectii.length === 1 ? 'lecția sărită' : `cele ${r.lectii.length} lecții sărite`}. Cu cel puțin 7 corecte, sari direct aici!`),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => intrebari('⏩ Testul de sărit', genereaza(r.lectii, 8), trimite, () => acasa(c)) }, '▶ Începe testul'), h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '← Drumul')))));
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
  if (!g) return 'Cu Premium, fișele se deschid imediat.';
  if (g.folosita) return 'Fișa gratuită a săptămânii a fost folosită. Cu Premium, le ai pe toate.';
  if (g.poate) return '🎁 Poți deschide fișa gratuită a săptămânii!';
  const rest = g.trebuie - g.zile;
  return `Învață ${g.trebuie} zile la rând și primești o fișă gratuită pe săptămână (mai ai ${rest === 1 ? 'o zi' : `${rest} zile`}). Cu Premium, le ai pe toate.`;
}

async function fiseEcran(c) {
  pagina(card(h('p', { class: 'f-centru' }, 'Se încarcă fișele…')));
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
      alert(e.message);
    }
  };
  pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', onclick: () => acasa(c) }, '←'), h('div', { class: 'nume' }, '📝 Fișele mele', h('small', {}, 'Câte o fișă după fiecare lecție nouă'))),
    g ? card(h('div', { class: 'f-serie' }, h('div', { class: 'f-zile' }, Array.from({ length: g.trebuie }, (_, i) => h('span', { class: i < g.zile ? 'da' : '' }, i < g.zile ? '🔥' : '·'))), h('p', { class: 'f-sub' }, textGratuit(g)))) : null,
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
  pagina(card(h('p', { class: 'f-centru' }, 'Se pregătește fișa…')));
  try {
    await incarcaMotor();
  } catch (e) {
    return pagina(card(eroare(e.message)));
  }
  const L = window.JOCURI_LECTII.gaseste(f.lesson);
  const lista = genereaza([f.lesson], 6, mulberry(f.id * 7919 + 13));
  pagina(card(h('div', { class: 'f-intro' },
    h('div', { class: 'ic' }, '📝'),
    h('p', { class: 'f-sub' }, 'Fișă de lucru'),
    h('h1', {}, f.titlu || L?.titlu),
    h('p', { class: 'f-sub' }, '6 exerciții, fără grabă. Nu consumă din timpul zilei. ⏱️'),
    h('div', { class: 'f-rand-btn' },
      h('button', { class: 'btn-mare', onclick: () => intrebari(`📝 ${f.titlu || L?.titlu}`, lista, trimite, () => fiseEcran(c)) }, '▶ Pe tabletă'),
      h('button', { class: 'f-btn alb', onclick: () => tipareste(f.titlu || L?.titlu, lista, c) }, '🖨️ Tipărește')),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-link', onclick: () => fiseEcran(c) }, '← Fișele mele')))));
  async function trimite(raspunsuri) {
    pagina(card(h('p', { class: 'f-centru' }, 'Se salvează…')));
    try {
      const r = await api(`/copii/${c.id}/fise/${f.id}/gata`, { answers: raspunsuri });
      if (r.correct >= 4) window.Joc.sunet.victorie();
      pagina(card(
        h('div', { class: 'f-intro' }, h('div', { class: 'ic' }, r.correct === r.total ? '🏆' : '📝'), h('h1', {}, r.correct === r.total ? 'Fișă perfectă!' : 'Fișă terminată!'), h('p', { class: 'f-sub' }, `${r.correct} corecte din ${r.total}`)),
        h('div', { class: 'f-recompensa' }, h('span', {}, `+${r.xp} XP`), r.coins ? h('span', {}, `🪙 +${r.coins} bănuți`) : null),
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
