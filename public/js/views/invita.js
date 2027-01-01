// „Invită un coleg”: pagina învățătorului (trimite invitații) și pagina colegului invitat (își face contul).
import { api } from '../api.js';
import { h, card, pageHead, toast, fieldEl, formValues, fmtDate } from '../ui.js';
import { alegeScoala, configScoli } from './inscriere-scoala.js';
import { utmSalvat } from '../de-unde.js';

const STARE = { trimisa: ['⏳', 'Trimisă'], acceptata: ['✅', 'Și-a făcut cont'], expirata: ['⌛', 'Expirată'] };

async function copiaza(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('Linkul a fost copiat. Îl puteți lipi în WhatsApp, SMS sau email.');
  } catch {
    prompt('Copiați linkul:', text);
  }
}

export async function invitaPagina() {
  const lista = h('div');
  const info = h('p', { class: 'muted small' });
  let date;
  const incarca = async () => {
    date = await api.get('/invitatii');
    info.textContent = `Vă mai rămân ${date.ramase} invitații în această lună.${date.email ? '' : ' Emailurile nu sunt încă pornite pe platformă: trimiteți-i colegului linkul pe WhatsApp sau SMS.'}`;
    lista.replaceChildren(date.invitatii.length
      ? h('div', { class: 'stack' }, date.invitatii.map((i) => h('div', { class: 'invitatie-rand' },
          h('span', { class: 'invitatie-stare', title: STARE[i.stare][1] }, STARE[i.stare][0]),
          h('div', { style: { flex: 1 } }, h('b', {}, i.nume || i.email), h('div', { class: 'muted small' }, `${i.nume ? `${i.email} · ` : ''}${STARE[i.stare][1]} · ${fmtDate(i.creata_la)}`)),
          i.link ? h('button', { class: 'btn btn-sm', onclick: () => copiaza(i.link) }, '📋 Copiază linkul') : null)))
      : h('div', { class: 'empty' }, 'Nu ați invitat încă pe nimeni.'));
  };
  const err = h('div', { class: 'form-error' });
  const rezultat = h('div');
  const form = h('form', { class: 'form' },
    h('div', { class: 'field-row' },
      fieldEl({ name: 'email', label: 'Emailul colegului', type: 'email', required: true, placeholder: 'coleg@scoala.ro' }),
      fieldEl({ name: 'nume', label: 'Numele (opțional)', placeholder: 'Maria Ionescu' })),
    err,
    h('div', {}, h('button', { class: 'btn btn-primary', type: 'submit' }, '🤝 Trimite invitația')),
    rezultat);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    try {
      const r = await api.post('/invitatii', formValues(form));
      form.reset();
      rezultat.replaceChildren(h('div', { class: 'invitatie-gata' },
        h('b', {}, r.trimis ? '✅ Invitația a plecat pe email.' : '✅ Invitația e gata.'),
        r.link
          ? [h('div', { class: 'small' }, 'Trimiteți-i colegului acest link (WhatsApp, SMS sau email):'),
              h('div', { class: 'actions' }, h('code', { class: 'invitatie-link' }, r.link), h('button', { class: 'btn btn-sm', type: 'button', onclick: () => copiaza(r.link) }, '📋 Copiază'))]
          : h('div', { class: 'small' }, 'Spuneți-i colegului să se uite în căsuța de email (și în Spam sau Promoții). Linkul e valabil 30 de zile.')));
      incarca();
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  await incarca();
  return h('div', {},
    pageHead('🤝 Invită un coleg', { sub: 'Știți un învățător din altă școală căruia i-ar plăcea jocurile? Trimiteți-i o invitație: școala lui primește 45 de zile gratuite, iar el își poate chema colegii (până la 6 învățători).' }),
    h('div', { class: 'grid grid-2' },
      card('Trimite o invitație', h('div', { class: 'stack' }, form, info)),
      card('Cum funcționează', h('ol', { class: 'small', style: { margin: 0, paddingLeft: '18px', lineHeight: 1.7 } },
        h('li', {}, 'Colegul primește un link pe email (dacă emailurile nu sunt pornite, i-l trimiteți dumneavoastră, pe WhatsApp).'),
        h('li', {}, 'Își alege școala din listă, își scrie numele și o parolă: contul e gata într-un minut.'),
        h('li', {}, 'Școala lui are 45 de zile gratuite: își adaugă clasa și elevii și joacă la tablă.'),
        h('li', {}, 'Linkul e valabil 30 de zile și merge o singură dată.')))),
    card('Invitațiile dumneavoastră', lista));
}

/** Pagina colegului invitat (fără cont). `gata()` = după ce și-a făcut contul. */
export async function invitatiePagina(token, { gata, autPage }) {
  let d;
  try {
    d = await api.get(`/invitatie/${encodeURIComponent(token)}`);
  } catch (ex) {
    return autPage('Invitație', [h('p', { class: 'form-error' }, ex.message), h('p', {}, h('a', { href: '/autentificare' }, 'Mergeți la autentificare'))]);
  }
  const err = h('div', { class: 'form-error' });
  const scoala = alegeScoala(await configScoli());
  const form = h('form', { class: 'form sc-form' },
    h('p', {}, h('b', {}, d.de_la), d.scoala_de_la ? ` (${d.scoala_de_la})` : '', ` vă invită pe platformă. Școala dumneavoastră primește ${d.zile} de zile gratuite: pentru dumneavoastră și pentru colegii pe care îi invitați (până la 6 învățători), fiecare cu clasa lui.`),
    fieldEl({ name: 'nume', label: 'Numele dumneavoastră', required: true, value: d.nume || '' }),
    fieldEl({ name: 'email', label: 'Email', value: d.email, disabled: true }),
    fieldEl({ name: 'telefon', label: 'Telefon', type: 'tel', placeholder: '0722 123 456' }),
    h('h3', {}, 'Școala dumneavoastră'),
    scoala.el,
    fieldEl({ name: 'parola', label: 'Alegeți o parolă (cel puțin 8 caractere)', type: 'password', required: true }),
    h('label', { class: 'acord' }, h('input', { type: 'checkbox', name: 'acord', required: true }), h('span', {}, 'Am citit și sunt de acord cu ', h('a', { href: '/termeni', target: '_blank' }, 'Termenii și condițiile'), ' și cu ', h('a', { href: '/confidentialitate', target: '_blank' }, 'Politica de confidențialitate'), '.')),
    err,
    h('button', { class: 'btn btn-primary btn-block', type: 'submit' }, '🚀 Încep perioada gratuită'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    try {
      const v = { ...formValues(form), ...scoala.valoare() };
      await api.post(`/invitatie/${encodeURIComponent(token)}`, { ...v, acord: !!form.querySelector('[name=acord]').checked, sursa: utmSalvat() });
      toast('Bun venit! Contul și școala sunt gata. Începeți prin a adăuga clasa.');
      gata();
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  return autPage('🤝 Invitație pe sKOOLplay', [form]);
}
