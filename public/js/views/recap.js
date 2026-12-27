// Recapitularea lecțiilor: ce e de reluat azi (după 1 zi, 1 săptămână, 1 lună) și încălzirea de 5 minute.
// O lecție intră singură în calendar când e folosită cu clasa (joc, bilet, temă, fișă) sau când învățătorul
// apasă „Am predat azi”. Încălzirea se face pe tablă (proiectată) sau pe tablete (ca biletul de ieșire).
import { api } from '../api.js';
import { h, card, modal, toast } from '../ui.js';
import { catalogLectii } from '../lectii.js';
import { pickerLectii } from './teme.js';
import { biletLive } from './bilet.js';

const PASI = ['după o zi', 'după o săptămână', 'după o lună'];
const REZ = {
  bine: ['😀', 'Au știut aproape tot'],
  aproape: ['🙂', 'Au știut cam jumătate'],
  greu: ['😕', 'Au uitat mult'],
};

const zile = (de, pana) => Math.round((new Date(`${pana}T12:00`) - new Date(`${de}T12:00`)) / 86_400_000);
function canda(zi, azi) {
  const n = zile(azi, zi);
  if (n === 1) return 'mâine';
  if (n < 7) return new Date(`${zi}T12:00`).toLocaleDateString('ro-RO', { weekday: 'long' });
  return new Date(`${zi}T12:00`).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long' });
}
function acum(zi, azi) {
  const n = zile(zi, azi);
  return n <= 0 ? 'azi' : n === 1 ? 'ieri' : n < 14 ? `acum ${n} zile` : n < 60 ? `acum ${Math.round(n / 7)} săptămâni` : `acum ${Math.round(n / 30)} luni`;
}

/** Ce spune toast-ul după recapitulare. */
function mesaj(r, titlu) {
  const parti = r.lectii.map((x) => `${titlu(x.lesson)}: ${x.step >= 3 ? 'învățată 🎓' : x.rezultat === 'greu' ? 'din nou mâine' : `următoarea ${PASI[x.step]}`}`);
  return `${REZ[r.rezultat]?.[0] || ''} ${parti.join(' · ')}`;
}

/** Cardul „Recapitularea de azi” de pe pagina clasei. */
export function recapCard(c, licenseOk) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  let L = null;
  const titlu = (id) => L?.gaseste(id)?.titlu || id;

  async function incarca() {
    let r;
    try {
      L ??= await catalogLectii().catch(() => null);
      r = await api.get(`/classes/${c.id}/recapitulare`);
    } catch (ex) {
      return body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const { deReluat, urmeaza, inCurs, azi } = r;
    body.replaceChildren(...[
      inCurs ? inCursEl(inCurs) : null,
      deReluat.length
        ? h('div', { class: 'stack' },
            deReluat.map((x) =>
              h('div', { class: 'recap-rand' },
                h('div', { style: { flex: 1 } },
                  h('b', {}, titlu(x.lesson)),
                  h('div', { class: 'muted small' }, `${x.source === 'manual' ? 'predată' : 'lucrată'} ${acum(x.taught_on, azi)} · recapitularea ${PASI[x.step]}`, x.last_result ? ` · data trecută: ${REZ[x.last_result][0]}` : ''),
                ),
                h('div', { class: 'actions' },
                  h('button', { class: 'btn btn-sm btn-ghost', title: 'Mută recapitularea pe mâine', onclick: () => amana(x, 'maine') }, '⏭ Mâine'),
                  h('button', { class: 'btn btn-sm btn-ghost', title: 'Clasa știe lecția: treceți la următoarea recapitulare', onclick: () => amana(x, 'sari') }, '✓ Sări'),
                  h('button', { class: 'btn btn-sm btn-ghost', title: 'Scoate lecția din recapitulare', onclick: () => amana(x, 'scoate') }, '✕'),
                ),
              ),
            ),
            inCurs ? null : h('div', { class: 'actions' }, h('button', { class: 'btn btn-accent', disabled: !licenseOk, onclick: () => alegeModul(deReluat.map((x) => x.lesson)) }, `▶ Încălzire de 5 minute${deReluat.length > 1 ? ` (${deReluat.length} lecții)` : ''}`)),
          )
        : inCurs
          ? null
          : h('div', { class: 'empty' }, r.total ? '🎉 Nimic de reluat azi.' : 'Când lucrați o lecție cu clasa (joc, bilet, temă sau fișă) sau apăsați „Am predat azi”, vă amintim să o reluați după o zi, o săptămână și o lună.'),
      urmeaza.length ? h('p', { class: 'small muted', style: { marginTop: '10px' } }, h('b', {}, 'Urmează: '), urmeaza.map((x) => `${titlu(x.lesson)} (${canda(x.due_on, azi)})`).join(' · ')) : null,
      r.invatate ? h('p', { class: 'small muted' }, `🎓 ${r.invatate} ${r.invatate === 1 ? 'lecție învățată' : 'lecții învățate'} (au trecut toate cele 3 recapitulări).`) : null,
    ].filter(Boolean));
  }

  function inCursEl(t) {
    const url = `/tema/${t.code}`;
    return h('div', { class: 'bilet-reia' },
      h('div', {}, h('b', {}, '🔁 Încălzire în curs: '), t.lessons.map(titlu).join(', '), h('span', { class: 'muted small' }, t.raspunsuri ? ` · ${t.raspunsuri} elevi au răspuns pe tabletă` : '')),
      h('div', { class: 'actions' },
        h('a', { class: 'btn btn-sm', href: `${url}?mod=proiectie`, target: '_blank', rel: 'noopener' }, '📽️ Proiectează'),
        h('button', { class: 'btn btn-sm', onclick: () => biletLive(c, t.id, incarca, { recap: true, incheie: (inchide) => incheie(t, inchide) }) }, '📱 Tablete și rezultate'),
        h('button', { class: 'btn btn-sm btn-primary', onclick: () => incheie(t) }, '✔ Gata recapitularea'),
      ),
    );
  }

  async function amana(x, cum) {
    try {
      await api.post(`/classes/${c.id}/recapitulare/amana`, { lesson: x.lesson, cum });
      toast(cum === 'maine' ? `„${titlu(x.lesson)}” – mâine.` : cum === 'sari' ? `„${titlu(x.lesson)}” trece la următoarea recapitulare.` : `„${titlu(x.lesson)}” nu mai apare la recapitulare.`);
    } catch (ex) {
      toast(ex.message, 'error');
    }
    incarca();
  }

  /** Alegi de fiecare dată: pe tablă sau pe tablete. */
  function alegeModul(lessons) {
    const err = h('div', { class: 'form-error' });
    const porneste = async (mod) => {
      // fereastra pentru proiecție se deschide imediat (altfel browserul o blochează)
      const fer = mod === 'tabla' ? window.open('about:blank', '_blank') : null;
      try {
        const title = `Recapitulare: ${lessons.map(titlu).join(', ')}`.slice(0, 80);
        const r = await api.post(`/classes/${c.id}/homework`, { kind: 'bilet', recap: true, title, lessons: lessons.slice(0, 12), show_answers: true, close_minutes: 15 });
        m.close();
        if (fer) fer.location = `/tema/${r.homework.code}?mod=proiectie`;
        else biletLive(c, r.homework.id, incarca, { recap: true, incheie: (inchide) => incheie(r.homework, inchide) });
        incarca();
      } catch (ex) {
        fer?.close();
        err.textContent = ex.message;
      }
    };
    const m = modal({
      title: '🔁 Încălzire de 5 minute',
      body: h('div', { class: 'stack' },
        h('p', {}, '5 întrebări din: ', h('b', {}, lessons.map(titlu).join(', ')), '. Dacă clasa a greșit des ceva la lecțiile acestea, întrebarea revine.'),
        h('div', { class: 'recap-moduri' },
          h('button', { class: 'recap-mod', onclick: () => porneste('tabla') }, h('div', { class: 'recap-mod-ic' }, '📽️'), h('b', {}, 'Pe tablă'), h('div', { class: 'muted small' }, 'Proiectați întrebările, copiii răspund cu voce tare. La final spuneți dumneavoastră cum a mers.')),
          h('button', { class: 'recap-mod', onclick: () => porneste('tablete') }, h('div', { class: 'recap-mod-ic' }, '📱'), h('b', {}, 'Pe tablete'), h('div', { class: 'muted small' }, 'Fiecare elev răspunde cu codul sau QR-ul. Vedeți pe loc cine și-a amintit.')),
        ),
        err,
      ),
      actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță')],
    });
  }

  /** Gata: din răspunsurile de pe tablete sau din ce spui tu. */
  async function incheie(t, dupa) {
    // întâi din răspunsurile de pe tablete; dacă nu sunt (pe tablă), întrebăm
    try {
      const r = await api.post(`/classes/${c.id}/recapitulare/incheie`, { homework_id: t.id });
      toast(mesaj(r, titlu));
      incarca();
      return true;
    } catch (ex) {
      if (ex.status !== 409) return toast(ex.message, 'error');
    }
    const m = modal({
      title: '🔁 Cum a mers recapitularea?',
      body: h('div', { class: 'stack' },
        h('p', { class: 'muted' }, 'După răspunsul dumneavoastră aflăm când revine lecția: dacă au știut, peste mai mult timp; dacă au uitat, din nou mâine.'),
        h('div', { class: 'recap-moduri' },
          Object.entries(REZ).map(([k, [em, txt]]) =>
            h('button', {
              class: 'recap-mod',
              onclick: async () => {
                try {
                  const r = await api.post(`/classes/${c.id}/recapitulare/incheie`, { homework_id: t.id, rezultat: k });
                  m.close();
                  toast(mesaj(r, titlu));
                  dupa?.();
                  incarca();
                } catch (ex) {
                  toast(ex.message, 'error');
                }
              },
            }, h('div', { class: 'recap-mod-ic' }, em), h('b', {}, txt)),
          ),
        ),
      ),
      actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță')],
    });
  }

  /** „Am predat azi lecția…” */
  async function predat() {
    L ??= await catalogLectii().catch(() => null);
    const P = pickerLectii(c, L, []);
    const err = h('div', { class: 'form-error' });
    const ok = h('button', { class: 'btn btn-primary' }, '✓ Le pun în calendar');
    const m = modal({
      title: '📅 Am predat azi',
      wide: true,
      body: h('div', { class: 'stack' }, h('p', { class: 'muted' }, 'Alegeți lecțiile predate azi. Vă amintim să le reluați mâine, peste o săptămână și peste o lună.'), P.el, err),
      actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), ok],
    });
    ok.addEventListener('click', async () => {
      err.textContent = '';
      if (!P.alese.size) return (err.textContent = 'Alegeți cel puțin o lecție.');
      try {
        await api.post(`/classes/${c.id}/recapitulare/predat`, { lessons: [...P.alese] });
        m.close();
        toast(`Gata! Prima recapitulare: mâine.`);
        incarca();
      } catch (ex) {
        err.textContent = ex.message;
      }
    });
  }

  incarca();
  return card('🔁 Recapitularea de azi', body, [h('button', { class: 'btn btn-sm', disabled: !licenseOk, onclick: predat }, '📅 Am predat azi')]);
}

