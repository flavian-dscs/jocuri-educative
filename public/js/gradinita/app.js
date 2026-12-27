// 🧸 Portalul grădiniței (director și educatoare). Produs separat de școală: nu importă nimic din portalul școlii
// (app.js, views/), doar uneltele comune (ui.js). Paginile lui sunt în public/js/gradinita/.
import { h } from '../ui.js';
import { api } from './api.js';

const app = document.getElementById('app');
const stare = { eu: null, org: null };
const ETICHETA_ROL = { director: 'Director', profesor: 'Educatoare', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };

const pagina = (...copii) => app.replaceChildren(h('div', { class: 'g-layout' }, bara(), h('main', { class: 'g-pagina' }, ...copii)));
const card = (titlu, ...continut) => h('section', { class: 'g-card' }, titlu ? h('h2', {}, titlu) : null, ...continut);
const eroare = (m) => h('p', { class: 'g-eroare', role: 'alert' }, m);

function bara() {
  return h('header', { class: 'g-bara' },
    h('a', { class: 'g-logo', href: '/gradinita' }, '🧸 ', h('b', {}, 'sKOOLplay'), ' Grădinița'),
    stare.org ? h('span', { class: 'g-org' }, stare.org.name) : null,
    h('span', { class: 'g-spatiu' }),
    stare.eu?.user ? h('span', { class: 'g-muted' }, stare.eu.user.name, stare.org ? ` · ${ETICHETA_ROL[stare.org.role] || ''}` : '') : null,
    stare.eu?.user ? h('button', { class: 'g-btn alb', onclick: iesi }, 'Ieșire') : null);
}

async function iesi() {
  await api.post('/auth/logout').catch(() => {});
  location.replace('/gradinita');
}

function intrare(mesaj) {
  const err = h('div', {}, mesaj ? eroare(mesaj) : null);
  const f = h('form', { class: 'g-form' },
    h('label', {}, 'Email', h('input', { name: 'email', type: 'email', required: true, autocomplete: 'username' })),
    h('label', {}, 'Parolă', h('input', { name: 'password', type: 'password', required: true, autocomplete: 'current-password' })),
    err,
    h('button', { class: 'g-btn', type: 'submit' }, 'Intră în cont'));
  f.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/login', Object.fromEntries(new FormData(f)));
      porneste();
    } catch (ex) {
      err.replaceChildren(eroare(ex.message));
    }
  };
  app.replaceChildren(h('main', { class: 'g-pagina g-centru' }, card('🧸 Portalul grădiniței', h('p', { class: 'g-muted' }, 'Pentru director și educatoare. Intrați cu contul primit de la grădiniță.'), f,
    h('p', { class: 'g-mic' }, 'Ați uitat parola? ', h('a', { href: '/' }, 'O puteți schimba din pagina de intrare a platformei.')))));
}

async function porneste() {
  try {
    stare.eu = await api.get('/gradinita/eu');
  } catch (e) {
    if (e.status === 401) return intrare();
    if (e.status === 403 && /parola/i.test(e.message)) return location.replace('/schimba-parola'); // parola temporară se schimbă în pagina de intrare a platformei
    return app.replaceChildren(h('main', { class: 'g-pagina g-centru' }, card(null, eroare(e.message), h('button', { class: 'g-btn', onclick: porneste }, 'Încearcă din nou'))));
  }
  if (!stare.eu.user.acord) return location.replace('/'); // acordul cu termenii se dă o dată, în pagina de intrare a platformei
  const deschise = stare.eu.gradinite.filter((o) => o.deschisa);
  if (!stare.eu.gradinite.length) return pagina(card('🧸 Nicio grădiniță', h('p', {}, 'Contul dumneavoastră nu face parte încă dintr-o grădiniță. Cereți directorului o invitație.'), h('p', {}, h('a', { href: '/' }, '← Portalul școlii'))));
  if (!deschise.length) return pagina(card('🧸 În curând', h('p', {}, 'Portalul grădiniței nu este deschis încă. Vă anunțăm când îl puteți folosi.')));
  const salvat = Number(localStorage.getItem('je:gradinita'));
  stare.org = deschise.find((o) => o.id === salvat) || deschise[0];
  acasa();
}

function acasa() {
  pagina(
    h('h1', {}, `Bun venit, ${stare.eu.user.name.split(' ')[0]}!`),
    stare.eu.gradinite.filter((o) => o.deschisa).length > 1
      ? h('label', { class: 'g-form' }, 'Grădinița', h('select', { onchange: (e) => (localStorage.setItem('je:gradinita', e.target.value), porneste()) }, stare.eu.gradinite.filter((o) => o.deschisa).map((o) => h('option', { value: o.id, selected: o.id === stare.org.id }, o.name))))
      : null,
    card('🧸 Portalul grădiniței', h('p', {}, 'Aici vor fi grupele, prezența, mesajele către părinți, meniul și observațiile.')),
  );
}

porneste();
