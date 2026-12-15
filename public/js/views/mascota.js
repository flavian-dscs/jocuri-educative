// Mascota clasei: cardul de pe pagina clasei, ecranul mare pentru tablă și mesajul de după joc.
import { api } from '../api.js';
import { h, card, modal, toast, pageHead } from '../ui.js';
import { sunet, confetti } from '../sunete.js';

const MESAJ = {
  nou: 'Bună! Răspundeți corect la jocuri și teme ca să cresc mare!',
  vesel: 'Mmm, ce bune au fost răspunsurile voastre! 😋',
  dor: 'Mi-e dor de voi… Jucăm ceva azi?',
  trist: 'Mi-e foame de răspunsuri corecte! 🥺 Hai să ne jucăm!',
};
const go = (path) => {
  history.pushState(null, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
};

/** Animăluțul desenat: emoji mare, accesoriul cel mai nou pe cap, celelalte în jur. */
export function desenMascota(m, marime = 120) {
  const [cap, ...altele] = [...(m.accesorii || [])].reverse();
  return h('div', { class: `mascota-desen ${m.dispozitie || ''}`, style: { fontSize: `${marime}px` } },
    cap ? h('span', { class: 'mascota-cap' }, cap) : null,
    h('span', { class: 'mascota-corp' }, m.icon),
    altele.length ? h('div', { class: 'mascota-trofee' }, altele.map((a) => h('span', {}, a))) : null,
  );
}

const bara = (procent, culoare = '') => h('div', { class: 'mascota-bara' }, h('div', { class: `mascota-bara-plin ${culoare}`, style: { width: `${Math.max(2, Math.min(100, procent))}%` } }));

function detalii(m) {
  const u = m.urmatoarea;
  const s = m.saptamana;
  return h('div', { class: 'mascota-detalii' },
    h('div', { class: 'mascota-nume' }, m.nume, h('span', { class: 'badge' }, m.etapa_nume)),
    h('div', { class: 'mascota-balon' }, MESAJ[m.dispozitie] || MESAJ.vesel),
    u
      ? h('div', {}, h('div', { class: 'small' }, `Până la „${u.nume}” ${u.icon}: încă `, h('b', {}, u.lipsa), ' răspunsuri corecte'), bara(((m.total - u.de_la) / (u.prag - u.de_la)) * 100))
      : h('div', { class: 'small' }, '🌈 A ajuns legendar! Cea mai mare mascotă din școală.'),
    h('div', {}, h('div', { class: 'small' }, s.atinsa ? '🎉 Ținta săptămânii e atinsă!' : 'Ținta săptămânii: ', s.atinsa ? null : h('b', {}, `${s.corecte} din ${s.tinta}`), s.atinsa ? null : ' răspunsuri corecte', !s.atinsa && m.urmatorul_accesoriu ? ` → premiu ${m.urmatorul_accesoriu}` : ''), bara((s.corecte / s.tinta) * 100, 'aur')),
    h('div', { class: 'muted small' }, `În total: ${m.total} răspunsuri corecte de la toată clasa (jocuri, teme, provocarea zilei).`),
  );
}

function alegeModal(c, m, gata) {
  let ales = m.specie || m.specii[0].id;
  const nume = h('input', { value: m.aleasa ? m.nume : '', placeholder: 'Numele mascotei (opțional)', maxLength: 24 });
  const grila = h('div', { class: 'mascota-specii' });
  const deseneaza = () => grila.replaceChildren(...m.specii.map((s) => h('button', { type: 'button', class: `mascota-specie ${s.id === ales ? 'aleasa' : ''}`, onclick: () => ((ales = s.id), (nume.placeholder = `ex. ${s.nume}`), deseneaza()) }, h('span', {}, s.icon), s.nume)));
  deseneaza();
  const md = modal({
    title: m.aleasa ? 'Schimbă mascota' : '🥚 Alegeți mascota clasei',
    body: h('div', { class: 'stack' },
      h('p', { class: 'muted' }, 'Alegeți împreună cu elevii un animăluț. El crește din răspunsurile corecte ale întregii clase și primește câte un premiu în fiecare săptămână în care atingeți ținta.'),
      grila,
      nume,
      m.aleasa ? h('p', { class: 'muted small' }, 'Progresul rămâne același, se schimbă doar animăluțul.') : null),
    actions: [h('button', { class: 'btn', onclick: () => md.close() }, 'Renunță'), h('button', { class: 'btn btn-primary', onclick: async () => {
      try {
        const r = await api.put(`/classes/${c.id}/mascota`, { specie: ales, nume: nume.value });
        md.close();
        toast(m.aleasa ? 'Mascota a fost schimbată.' : `Bun venit, ${r.nume}! 🥚`);
        gata(r);
      } catch (ex) {
        toast(ex.message, 'error');
      }
    } }, 'Salvează')],
  });
}

/** Cardul de pe pagina clasei. */
export function mascotaCard(c) {
  const corp = h('div', { class: 'mascota-card' }, h('p', { class: 'muted' }, 'Se încarcă…'));
  const arata = (m) => {
    if (!m.aleasa) {
      return corp.replaceChildren(h('div', { class: 'mascota-goala' },
        h('div', { class: 'mascota-desen' , style: { fontSize: '72px' } }, h('span', { class: 'mascota-corp' }, '🥚')),
        h('div', {}, h('b', {}, 'Clasa nu are încă o mascotă.'), h('p', { class: 'muted' }, 'Un animăluț al clasei, care crește din răspunsurile corecte ale tuturor. Copiii joacă împreună, ca o echipă, ca să-l crească.'),
          h('button', { class: 'btn btn-accent', onclick: () => alegeModal(c, m, arata) }, '🥚 Alegeți mascota'))));
    }
    corp.replaceChildren(
      h('div', { class: 'mascota-rand' }, desenMascota(m, 96), detalii(m)),
      h('div', { class: 'actions' },
        h('button', { class: 'btn btn-accent', onclick: () => go(`/clasa/${c.id}/mascota`) }, '📺 Arată pe tablă'),
        h('button', { class: 'btn btn-sm', onclick: () => alegeModal(c, m, arata) }, '✏️ Schimbă')),
    );
  };
  api.get(`/classes/${c.id}/mascota`).then(arata).catch((e) => corp.replaceChildren(h('p', { class: 'form-error' }, e.message)));
  return card('🐣 Mascota clasei', corp);
}

/** Ecranul mare, pentru tabla interactivă. */
export async function mascotaPagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const m = await api.get(`/classes/${c.id}/mascota`);
  if (!m.aleasa) {
    // clasa nu are încă mascotă: o alegem chiar aici (înainte trimiteam la pagina clasei și părea că nu se încarcă nimic)
    const reia = () => go(`/clasa/${c.id}/mascota`);
    return h('div', { class: 'mascota-pagina' },
      pageHead('🐣 Mascota clasei', { crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Mascota' }] }),
      h('div', { class: 'mascota-scena' },
        h('div', { class: 'mascota-mare' }, h('div', { class: 'mascota-desen', style: { fontSize: '200px' } }, h('span', { class: 'mascota-corp' }, '🥚'))),
        h('div', { class: 'mascota-mare-text' },
          h('h2', {}, `${c.name} nu are încă o mascotă`),
          h('p', {}, 'Alegeți împreună cu elevii un animăluț. El crește din răspunsurile corecte ale întregii clase (jocuri, teme, provocarea zilei) și primește câte un premiu în fiecare săptămână în care atingeți ținta.'),
          h('div', { class: 'mascota-specii' }, m.specii.map((sp) => h('button', { type: 'button', class: 'mascota-specie', onclick: () => alegeModal(c, { ...m, specie: sp.id }, reia) }, h('span', {}, sp.icon), sp.nume))),
          h('button', { class: 'btn btn-accent btn-lg', onclick: () => alegeModal(c, m, reia) }, '🥚 Alegeți mascota'))));
  }
  const etape = h('div', { class: 'mascota-etape' }, m.etape.map((e, i) => h('div', { class: `mascota-etapa ${i < m.etapa ? 'trecuta' : i === m.etapa ? 'acum' : ''}` }, h('span', {}, i <= m.etapa ? e : '❔'), h('small', {}, ['Ou', 'Pui', 'Crește', 'Campion', 'Legendar'][i]))));
  return h('div', { class: 'mascota-pagina' },
    pageHead(`${m.icon} ${m.nume}, mascota clasei`, { crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Mascota' }], actions: [h('button', { class: 'btn', onclick: () => document.querySelector('.mascota-pagina')?.requestFullscreen?.().catch(() => {}) }, '⛶ Ecran întreg')] }),
    h('div', { class: 'mascota-scena' },
      h('div', { class: 'mascota-mare' }, desenMascota(m, 220)),
      h('div', { class: 'mascota-mare-text' }, detalii(m), etape),
    ),
  );
}

/** După un joc: cât a „mâncat” mascota (în fereastra cu recompense). */
export function dupaJoc(m) {
  if (!m) return null;
  if (m.a_crescut || m.accesoriu_nou) setTimeout(() => (sunet('fanfara'), confetti()), 400);
  return h('div', { class: `mascota-dupa ${m.a_crescut || m.accesoriu_nou ? 'sarbatoare' : ''}` },
    desenMascota(m, 64),
    h('div', {},
      m.a_crescut ? h('b', {}, `🎉 ${m.nume} a crescut! Acum e „${m.etapa_nume}”.`) : m.hrana ? h('b', {}, `${m.nume} a primit ${m.hrana} ${m.hrana === 1 ? 'răspuns corect' : 'răspunsuri corecte'}! 😋`) : h('b', {}, `${m.nume} așteaptă răspunsuri corecte…`),
      m.accesoriu_nou ? h('div', {}, `🏅 Ați atins ținta săptămânii! Premiu: ${m.accesoriu_nou}`) : null,
      m.urmatoarea ? h('div', { class: 'muted small' }, `Mai sunt ${m.urmatoarea.lipsa} până la „${m.urmatoarea.nume}”. Săptămâna asta: ${m.saptamana.corecte}/${m.saptamana.tinta}.`) : null),
  );
}
