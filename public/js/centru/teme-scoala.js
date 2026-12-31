// 📒 After-school, fila „📚 Temele”, pentru copiii fără legătura familiei cu școala (P1-5 din docs/analiza-piata/after-school.md):
//  - 🔑 codul temei de pe sKOOLplay, scris de animator (din caietul copilului): aflăm titlul, lecțiile, materia și termenul,
//    iar tema se poate deschide copilului pe tableta centrului (/tema/<cod>); rezultatele nu le vede after-school-ul;
//  - ✉️ „Invită învățătoarea”: un link pe email (sau de trimis de mână), ca la „Invită un coleg” de la școală; școala ei
//    primește perioada gratuită. Se încarcă la nevoie, din portal.js.
import { h } from '../ui.js';

/** Câmpul „🔑 Codul temei” din fereastra unei teme. la(t): completează materia și nota din tema găsită. */
export function campCodTema({ api, B, org, btn, eroare, la }) {
  const cod = h('input', { maxLength: 12, autocomplete: 'off', autocapitalize: 'characters', placeholder: 'de exemplu K7P2QM', 'aria-label': 'Codul temei de pe sKOOLplay', class: 'g-cod-tema' });
  const rez = h('div');
  const cauta = async () => {
    const c = cod.value.trim();
    if (c.replace(/[^A-Za-z0-9]/g, '').length < 6) return rez.replaceChildren(eroare('Codul temei are 6–10 litere și cifre.'));
    try {
      const t = await api.get(`${B}/${org}/tema-cod/${encodeURIComponent(c)}`);
      la(t);
      rez.replaceChildren(h('p', { class: 'g-ok', role: 'status' }, `📒 ${t.titlu}${t.materii.length ? ` · ${t.materii.join(', ')}` : ''}${t.termen ? ` · termen ${t.termen.slice(8, 10)}.${t.termen.slice(5, 7)}` : ''}`, t.lectii.length ? h('small', {}, ` (${t.lectii.join(' · ')})`) : null),
        h('a', { class: 'g-btn alb mic', href: t.link, target: '_blank', rel: 'noopener' }, '▶ Deschide tema pentru copil'));
    } catch (e) { rez.replaceChildren(eroare(e.message)); }
  };
  cod.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); cauta(); } });
  return h('details', { class: 'g-cod-tema-loc' },
    h('summary', {}, '🔑 Are codul temei de pe sKOOLplay?'),
    h('p', { class: 'g-mic' }, 'Scrieți codul de pe biletul primit de la învățătoare: aflați titlul, lecțiile și termenul, iar copilul o poate face aici, pe tabletă. Rezultatele le vede doar învățătoarea.'),
    h('div', { class: 'g-rand' }, cod, btn('🔍 Caută tema', cauta, 'alb mic')),
    rez);
}

/** ✉️ Invită învățătoarea: emailul (și numele, dacă îl știți); linkul merge o dată, 30 de zile. */
export function invitaInvatatoarea({ api, B, org, dialog, btn, eroare }) {
  const email = h('input', { type: 'email', maxLength: 120, required: true, autocomplete: 'off', placeholder: 'nume@scoala.ro' });
  const nume = h('input', { maxLength: 100, autocomplete: 'off', placeholder: 'de exemplu Ana Popescu' });
  const rez = h('div');
  const dl = dialog('✉️ Invită învățătoarea',
    h('p', {}, 'Dacă școala copilului folosește sKOOLplay, temele date pe platformă apar aici, după ce familia leagă copilul din pagina ei. Învățătoarea primește un link: școala ei are 45 de zile gratuite. Nu vede nimic din after-school.'),
    h('label', { class: 'g-form' }, 'Emailul învățătoarei', email),
    h('label', { class: 'g-form' }, 'Numele (opțional)', nume),
    rez,
    h('div', { class: 'g-rand' },
      btn('✉️ Trimite invitația', async (e) => {
        e.target.disabled = true;
        try {
          const r = await api.post(`${B}/${org}/invita-invatatoarea`, { email: email.value.trim(), nume: nume.value.trim() });
          rez.replaceChildren(r.link
            ? h('div', {}, h('p', { class: 'g-ok', role: 'status' }, '✓ Invitația e gata. Trimiteți-i învățătoarei linkul de mai jos (pe email, WhatsApp sau SMS); merge o singură dată, 30 de zile.'),
              h('input', { readonly: true, value: r.link, 'aria-label': 'Linkul invitației', onfocus: (ev) => ev.target.select() }),
              btn('📋 Copiază linkul', () => navigator.clipboard?.writeText(r.link).catch(() => {}), 'alb mic'))
            : h('p', { class: 'g-ok', role: 'status' }, `✓ Am trimis invitația la ${email.value.trim()}.`));
        } catch (ex) { rez.replaceChildren(eroare(ex.message)); e.target.disabled = false; }
      })));
  setTimeout(() => email.focus(), 50);
  return dl;
}
