// 🏫 Gratuitatea pentru școli: „Încercați gratuit” (județ → localitate → școală → datele învățătorului),
// linkul de invitație pentru colegi (până la 6 învățători), confirmarea emailului și cardul perioadei gratuite.
import { api } from '../api.js';
import { h, card, toast, fieldEl, formValues, fmtDate } from '../ui.js';
import { intrebareDeUnde, utmSalvat, uitaSursa } from '../de-unde.js';

let CONFIG = null;
export const configScoli = async () => (CONFIG ||= await api.get('/scoli/config'));

const bifaAcord = () =>
  h('label', { class: 'acord' }, h('input', { type: 'checkbox', name: 'acord', required: true }), h('span', {}, 'Am citit și sunt de acord cu ', h('a', { href: '/termeni', target: '_blank' }, 'Termenii și condițiile'), ' și cu ', h('a', { href: '/confidentialitate', target: '_blank' }, 'Politica de confidențialitate'), '.'));

const optiuni = (lista, gol) => [h('option', { value: '' }, gol), ...lista.map(([v, t]) => h('option', { value: v }, t))];

/**
 * Alegerea școlii: județul, localitatea, apoi școala din lista oficială (cu cele arondate). Dacă școala nu e
 * în listă (sau lista nu e încă încărcată), se scriu de mână numele și localitatea.
 * Întoarce { el, valoare() } — valoare(): { judet, cod } sau { judet, localitate, scoala }; aruncă un mesaj dacă lipsește ceva.
 */
export function alegeScoala(cfg) {
  const judet = h('select', { name: 'judet', required: true, class: 'sc-judet' }, optiuni(cfg.judete.map((j) => [j, j]), 'Alegeți județul'));
  const localitate = h('select', { name: 'localitate_lista', class: 'sc-loc', disabled: true }, optiuni([], 'Întâi județul'));
  const cauta = h('input', { type: 'search', class: 'sc-cauta', placeholder: 'Căutați după nume (de ex. „nr. 2” sau „Eminescu”)', autocomplete: 'off', disabled: true });
  const rezultate = h('div', { class: 'sc-rezultate', role: 'listbox', 'aria-label': 'Școlile găsite' });
  const ales = h('div', { class: 'sc-ales', hidden: true });
  const manualNume = h('input', { name: 'scoala_manual', placeholder: 'Școala Gimnazială nr. 1', autocomplete: 'off' });
  const manualLoc = h('input', { name: 'localitate_manual', placeholder: 'Orașul sau comuna', autocomplete: 'off' });
  const manualCif = h('input', { name: 'cif_manual', placeholder: 'de exemplu 4905584', inputmode: 'numeric', autocomplete: 'off', maxlength: 14 });
  const manualPrivata = h('input', { type: 'checkbox', name: 'privata_manual' });
  const manual = h('div', { class: 'sc-manual', hidden: cfg.lista },
    h('p', { class: 'muted small' }, cfg.lista
      ? 'Scrieți numele școlii așa cum apare pe ștampilă și CIF-ul ei (codul fiscal). Verificăm datele și adăugăm școala în listă, ca s-o găsească și colegii dumneavoastră.'
      : 'Scrieți numele școlii așa cum apare pe ștampilă și CIF-ul ei (codul fiscal).'),
    h('label', { class: 'field' }, h('span', {}, 'Numele școlii'), manualNume),
    h('label', { class: 'field' }, h('span', {}, 'Localitatea'), manualLoc),
    h('label', { class: 'field' }, h('span', {}, 'CIF-ul școlii (codul fiscal)'), manualCif,
      h('small', { class: 'muted' }, 'Îl găsiți pe ștampila sau pe facturile școlii. La școlile arondate, este CIF-ul școlii coordonatoare.')),
    h('label', { class: 'acord' }, manualPrivata, h('span', {}, 'Este o școală particulară (privată)')));
  const nuGasesc = h('button', { type: 'button', class: 'btn btn-sm sc-nu-gasesc' }, 'Adaug școala mea');
  const intrebare = h('div', { class: 'sc-intrebare', hidden: !cfg.lista },
    h('div', {}, h('b', {}, 'Nu vă găsiți școala?'), h('small', {}, 'Poate e o școală nouă, particulară, sau ne-a scăpat nouă.')),
    nuGasesc);
  let cod = null;
  let pentruManual = !cfg.lista;

  const arata = (scoli, total) => {
    rezultate.replaceChildren(...[
      ...scoli.map((s) => h('button', { type: 'button', class: 'sc-scoala', role: 'option', onclick: () => alege(s) },
        h('b', {}, s.nume),
        h('small', {}, s.localitate, s.pj ? ` · arondată la ${s.pj}` : s.statut === 'PJ' ? ' · cu personalitate juridică' : '', s.privata ? ' · particulară' : ''))),
      total > scoli.length ? h('p', { class: 'muted small' }, `Încă ${total - scoli.length} școli: scrieți o parte din nume ca să le găsiți.`) : null,
      !scoli.length && judet.value ? h('p', { class: 'muted small' }, 'Nicio școală găsită. Încercați alt cuvânt sau altă localitate. Dacă tot nu o găsiți, apăsați „Adaug școala mea”, mai jos.') : null,
    ].filter(Boolean));
  };
  const alege = (s) => {
    cod = s.cod;
    ales.hidden = false;
    ales.replaceChildren(h('span', { class: 'sc-bifa' }, '✓'), h('div', {}, h('b', {}, s.nume), h('small', {}, `${s.localitate}, ${s.judet}${s.pj ? ` · arondată la ${s.pj}` : ''}`)),
      h('button', { type: 'button', class: 'btn btn-sm', onclick: () => ((cod = null), (ales.hidden = true), (rezultate.hidden = false), (cauta.hidden = false), cauta.focus()) }, 'Schimbă'));
    rezultate.hidden = true;
    cauta.hidden = true;
  };
  let tCauta;
  const incarcaScoli = async () => {
    if (!judet.value || pentruManual) return;
    const q = new URLSearchParams({ judet: judet.value, ...(localitate.value ? { localitate: localitate.value } : {}), ...(cauta.value.trim() ? { q: cauta.value.trim() } : {}) });
    const r = await api.get(`/scoli?${q}`);
    arata(r.scoli.slice(0, 60), r.total);
  };
  judet.addEventListener('change', async () => {
    cod = null;
    ales.hidden = true;
    rezultate.hidden = false;
    cauta.hidden = false;
    if (!cfg.lista || !judet.value) return;
    localitate.disabled = true;
    const { localitati } = await api.get(`/scoli/localitati?judet=${encodeURIComponent(judet.value)}`);
    localitate.replaceChildren(...optiuni(localitati.map((l) => [l.nume, `${l.nume} (${l.scoli})`]), 'Toate localitățile'));
    localitate.disabled = false;
    cauta.disabled = false;
    incarcaScoli();
  });
  localitate.addEventListener('change', () => ((cod = null), (ales.hidden = true), (rezultate.hidden = false), (cauta.hidden = false), incarcaScoli()));
  cauta.addEventListener('input', () => (clearTimeout(tCauta), (tCauta = setTimeout(incarcaScoli, 250))));
  nuGasesc.addEventListener('click', () => {
    pentruManual = !pentruManual;
    manual.hidden = !pentruManual;
    for (const x of [localitate, cauta, rezultate]) x.closest('.sc-pas').hidden = pentruManual;
    ales.hidden = pentruManual || !cod;
    nuGasesc.textContent = pentruManual ? '← Înapoi la listă' : 'Adaug școala mea';
    intrebare.querySelector('div').hidden = pentruManual;
    if (pentruManual) manualNume.focus();
  });

  const el = h('div', { class: 'sc-alege' },
    h('label', { class: 'field' }, h('span', {}, '1. Județul'), judet),
    cfg.lista ? h('label', { class: 'field sc-pas' }, h('span', {}, '2. Localitatea (orașul sau comuna)'), localitate) : null,
    cfg.lista ? h('div', { class: 'field sc-pas' }, h('span', {}, '3. Școala (cu școlile arondate)'), cauta, rezultate) : null,
    ales,
    manual,
    intrebare);
  return {
    el,
    valoare() {
      if (!judet.value) throw new Error('Alegeți județul.');
      if (!pentruManual) {
        if (!cod) throw new Error('Alegeți școala din listă (sau, dacă nu o găsiți, apăsați „Adaug școala mea”).');
        return { judet: judet.value, cod };
      }
      if (!manualNume.value.trim()) throw new Error('Scrieți numele școlii.');
      if (!manualLoc.value.trim()) throw new Error('Scrieți localitatea școlii.');
      const cif = manualCif.value.trim().replace(/^ro/i, '').replace(/[\s.]/g, '');
      if (!/^\d{2,10}$/.test(cif)) throw new Error('Scrieți CIF-ul școlii (codul fiscal), doar cifrele.');
      return { judet: judet.value, scoala: manualNume.value.trim(), localitate: manualLoc.value.trim(), cif, privata: manualPrivata.checked };
    },
  };
}

const campuriPersoana = (cfg, { email = '' } = {}) => [
  fieldEl({ name: 'nume', label: 'Numele și prenumele', required: true, autocomplete: 'name', placeholder: 'Maria Popescu' }),
  fieldEl({ name: 'functie', label: 'Funcția', type: 'select', options: Object.entries(cfg.functii), value: 'invatator' }),
  h('div', { class: 'field-row' },
    fieldEl({ name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email', value: email }),
    fieldEl({ name: 'telefon', label: 'Telefon', type: 'tel', required: true, autocomplete: 'tel', placeholder: '0722 123 456' })),
  fieldEl({ name: 'parola', label: 'Alegeți o parolă (cel puțin 8 caractere)', type: 'password', required: true, autocomplete: 'new-password' }),
  bifaAcord(),
];

/** Pagina „Încercați gratuit” (fără cont). */
export async function inscrierePagina({ gata, autPage }) {
  const cfg = await configScoli();
  if (!cfg.pornit) {
    return autPage('🏫 Încercați gratuit', [
      h('p', {}, `Școlile vor putea încerca sKOOLplay gratuit ${cfg.zile} de zile, cu până la ${cfg.invatatori} învățători, fiecare cu clasa lui.`),
      h('p', { class: 'muted' }, 'Înscrierea pornește în curând. Până atunci, ne puteți scrie la ', h('a', { href: 'mailto:contact@digitalitysmart.ro' }, 'contact@digitalitysmart.ro'), '.'),
      h('p', {}, h('a', { href: '/autentificare', 'data-link': '' }, '← Înapoi la autentificare')),
    ]);
  }
  const scoala = alegeScoala(cfg);
  const deUnde = intrebareDeUnde('scoala'); // 📣 opțional; pleacă odată cu contul, împreună cu codul UTM al linkului
  const err = h('div', { class: 'form-error', role: 'alert' });
  const buton = h('button', { class: 'btn btn-primary btn-lg btn-block', type: 'submit' }, `🚀 Încep cele ${cfg.zile} de zile gratuite`);
  const form = h('form', { class: 'form sc-form' },
    h('div', { class: 'sc-oferta' },
      h('div', {}, h('b', {}, `${cfg.zile} de zile`), h('small', {}, 'gratuit, fără card')),
      h('div', {}, h('b', {}, `până la ${cfg.invatatori} învățători`), h('small', {}, 'vă chemați colegii cu un link')),
      h('div', {}, h('b', {}, `${cfg.elevi_pe_invatator || 30} de elevi`), h('small', {}, 'pentru fiecare învățător'))),
    h('h3', {}, 'Școala'),
    scoala.el,
    h('h3', {}, 'Datele dumneavoastră'),
    h('p', { class: 'muted small' }, 'Ca să vă putem ajuta la început și să vă anunțăm înainte de finalul perioadei gratuite.'),
    ...campuriPersoana(cfg),
    deUnde.el,
    err,
    buton);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    try {
      const s = scoala.valoare();
      buton.disabled = true;
      await api.post('/inscriere-scoala', { ...formValues(form), ...s, acord: !!form.querySelector('[name=acord]').checked, sursa: deUnde.valoare() });
      uitaSursa();
      toast('Bun venit! Școala are acum contul gratuit. Începeți prin a adăuga clasa.');
      gata();
    } catch (ex) {
      err.textContent = ex.message;
      buton.disabled = false;
    }
  });
  return autPage('🏫 Încercați gratuit', [
    h('p', { class: 'muted' }, 'Jocuri cu întrebări din programa claselor CP–IV, pentru tabla interactivă și pentru acasă.'),
    form,
    h('p', { class: 'small', style: { textAlign: 'center', marginTop: '14px' } }, 'Aveți deja cont? ', h('a', { href: '/autentificare', 'data-link': '' }, 'Intrați în cont')),
  ]);
}

/** Pagina colegului invitat în aceeași școală (linkul din aplicație). */
export async function alaturaPagina(token, { gata, autPage }) {
  let d;
  try {
    d = await api.get(`/alatura-te/${encodeURIComponent(token)}`);
  } catch (ex) {
    return autPage('Invitație', [h('p', { class: 'form-error' }, ex.message), h('p', {}, h('a', { href: '/autentificare' }, 'Mergi la autentificare'))]);
  }
  const intro = h('p', {}, h('b', {}, d.de_la), ' vă invită să folosiți sKOOLplay la ', h('b', {}, d.scoala), ` (${[d.localitate, d.judet].filter(Boolean).join(', ')}).`);
  if (d.libere < 1) return autPage('🤝 Invitație', [intro, h('p', { class: 'form-error' }, 'Școala nu mai are conturi de învățător libere. Vorbiți cu colegul care v-a invitat.')]);
  const err = h('div', { class: 'form-error', role: 'alert' });
  const trimite = async (date) => {
    err.textContent = '';
    try {
      await api.post(`/alatura-te/${encodeURIComponent(token)}`, { ...date, sursa: utmSalvat() });
      uitaSursa();
      toast(`Bun venit în ${d.scoala}! Începeți prin a vă adăuga clasa.`);
      gata();
    } catch (ex) {
      err.textContent = ex.message;
    }
  };
  if (d.eu) {
    return autPage('🤝 Invitație', [intro,
      h('p', {}, 'Sunteți în cont ca ', h('b', {}, d.eu.name), ` (${d.eu.email}).`),
      err,
      h('button', { class: 'btn btn-primary btn-lg btn-block', onclick: () => trimite({ cu_contul_meu: true }) }, `Intru în ${d.scoala} cu acest cont`)]);
  }
  const form = h('form', { class: 'form' }, ...campuriPersoana({ functii: d.functii }), err, h('button', { class: 'btn btn-primary btn-lg btn-block', type: 'submit' }, '🚀 Îmi fac contul'));
  form.addEventListener('submit', (e) => (e.preventDefault(), trimite({ ...formValues(form), acord: !!form.querySelector('[name=acord]').checked })));
  return autPage('🤝 Invitație', [intro, form, h('p', { class: 'small', style: { textAlign: 'center' } }, 'Aveți deja cont? ', h('a', { href: '/autentificare' }, 'Intrați în cont'), ', apoi deschideți din nou linkul.')]);
}

/** Linkul din emailul de bun venit: confirmă adresa. */
export async function confirmaPagina(cod, { autPage }) {
  try {
    const r = await api.post('/confirma-email', { cod });
    return autPage('✅ Email confirmat', [h('p', {}, 'Mulțumim! Adresa ', h('b', {}, r.email || ''), ' este confirmată.'), h('p', {}, h('a', { class: 'btn btn-primary', href: '/' }, 'Mergi în aplicație'))]);
  } catch (ex) {
    return autPage('Confirmarea emailului', [h('p', { class: 'form-error' }, ex.message), h('p', {}, h('a', { href: '/' }, 'Mergi în aplicație'))]);
  }
}

async function copiaza(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('Linkul a fost copiat. Îl puteți lipi în WhatsApp, SMS sau email.');
  } catch {
    prompt('Copiați linkul:', text);
  }
}

/** Cardul perioadei gratuite, în pagina școlii: zile rămase, locuri, invitația pentru un coleg (oricare învățător). */
export async function cardGratuit(orgId) {
  let d;
  try {
    d = await api.get(`/orgs/${orgId}/gratuit`);
  } catch {
    return null;
  }
  if (!d.gratuit) return null;
  const zona = h('div', { class: 'sc-invita' });
  const arataLink = (r) => zona.replaceChildren(
    h('p', { class: 'small' }, `Trimiteți colegului acest link (WhatsApp, SMS sau email). Merge o singură dată, ${r.zile} zile.`),
    h('div', { class: 'actions' },
      h('code', { class: 'invitatie-link' }, r.link),
      h('button', { class: 'btn btn-sm', type: 'button', onclick: () => copiaza(r.link) }, '📋 Copiază'),
      navigator.share ? h('button', { class: 'btn btn-sm', type: 'button', onclick: () => navigator.share({ title: 'Invitație sKOOLplay', text: 'Te invit să folosim sKOOLplay la școală:', url: r.link }).catch(() => {}) }, '📤 Trimite') : null));
  if (!d.platita && d.stare !== 'expirata' && d.invitatii_pornite === false) {
    // înscrierea gratuită e oprită din platformă: linkurile de invitație nu merg nici ele
    zona.append(h('p', { class: 'small muted' }, 'Invitațiile pentru colegi sunt oprite acum, odată cu înscrierea gratuită a școlilor. Pentru un coleg nou, scrieți-ne la contact@digitalitysmart.ro.'));
  } else if (!d.platita && d.stare !== 'expirata' && d.invatatori.libere > 0) {
    zona.append(
      d.invitatie_activa ? h('p', { class: 'muted small' }, `Ați creat deja un link, valabil până pe ${fmtDate(d.invitatie_activa)}. Unul nou îl înlocuiește pe cel vechi.`) : h('p', { class: 'small' }, `Chemați un coleg din școală: își face contul cu linkul și își adaugă clasa. Fiecare învățător aduce încă ${d.elevi.pe_invatator || 30} de locuri pentru elevi și își poate chema, la rândul lui, un coleg.`),
      h('button', { class: 'btn btn-primary', type: 'button', onclick: async (e) => {
        e.target.disabled = true;
        try {
          arataLink(await api.post(`/orgs/${orgId}/invitatie-coleg`, {}));
        } catch (ex) {
          toast(ex.message, 'error');
          e.target.disabled = false;
        }
      } }, '🤝 Invită un coleg din școală'));
  } else if (!d.platita && d.stare !== 'expirata' && d.invatatori.folosite >= 1) {
    zona.append(h('p', { class: 'small muted' }, `Școala are toți cei ${d.invatatori.max_scoala} învățători ai perioadei gratuite. Pentru mai mulți, scrieți-ne la contact@digitalitysmart.ro.`));
  }
  const terminat = d.stare === 'expirata';
  return card(terminat ? '⏳ Perioada gratuită s-a încheiat' : `🎁 Perioada gratuită: ${d.zile === 1 ? 'ultima zi' : `încă ${d.zile} zile`}`, h('div', { class: 'stack' },
    h('p', {}, terminat
      ? 'Elevii și învățătorii au rămas în aplicație. Ca să porniți din nou jocurile, scrieți-ne la contact@digitalitysmart.ro sau introduceți codul de licență.'
      : `Gratuit până pe ${fmtDate(d.pana)}.`),
    h('div', { class: 'sc-locuri' },
      h('span', {}, `👩‍🏫 ${d.invatatori.folosite} din ${d.invatatori.max_scoala || d.invatatori.max} învățători`),
      h('span', {}, `🧒 ${d.elevi.folosite} din ${d.elevi.max} elevi`)),
    d.email_confirmat ? null : h('p', { class: 'small' }, '✉️ Vă rugăm să confirmați adresa de email (linkul din emailul de bun venit). ',
      h('a', { href: '#', onclick: async (e) => {
        e.preventDefault();
        try {
          await api.post('/confirma-email/din-nou', {});
          toast('Am trimis din nou emailul. Uitați-vă și în Spam sau Promoții.');
        } catch (ex) {
          toast(ex.message, 'error');
        }
      } }, 'Trimite din nou')),
    zona));
}
