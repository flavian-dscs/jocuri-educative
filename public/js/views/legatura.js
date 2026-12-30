// 💬 Legătura cu părinții: anunțurile clasei (și ale școlii), mesajele cu familiile și cererile lor (absență, învoire,
// o discuție, adeverință, altă cerere). Pentru școală: anunțurile directorului și cererile pentru secretariat.
// Familiile scriu de pe pagina părinților (linkul din „📬 Raport pentru părinți”) sau din aplicația pentru familii.
import { api } from '../api.js';
import { h, card, pageHead, toast, confirmModal, fmtDateTime, fmtDate } from '../ui.js';

const ziScurt = (d) => fmtDate(d);
const perioada = (c) => (c.de ? (c.de === c.pana ? ziScurt(c.de) : `${ziScurt(c.de)} – ${ziScurt(c.pana)}`) : '');

/** Filele de sus (Anunțuri, Mesaje, Cereri, Setări). */
function file(lista, activa, alege) {
  return h('div', { class: 'lectii-file', role: 'tablist' },
    lista.filter(Boolean).map(([cheie, eticheta, nr]) => h('button', {
      type: 'button', role: 'tab', class: `fila ${cheie === activa ? 'activa' : ''}`, 'aria-selected': String(cheie === activa), onclick: () => alege(cheie),
    }, eticheta, nr ? h('span', { class: 'lp-nr' }, nr) : null)));
}

/** Formularul unui anunț nou (pentru clasă sau pentru toată școala). */
function formAnunt(url, pentru, dupa) {
  const titlu = h('input', { maxlength: 120, placeholder: 'Titlul (de exemplu: Ședința cu părinții, joi la 17:00)' });
  const text = h('textarea', { rows: 5, maxlength: 5000, placeholder: 'Textul anunțului' });
  const important = h('input', { type: 'checkbox' });
  const err = h('div', { class: 'form-error' });
  return h('form', { class: 'stack lp-form', onsubmit: async (e) => {
    e.preventDefault();
    err.textContent = '';
    const b = e.submitter || e.target.querySelector('button[type=submit]');
    b.disabled = true;
    try {
      await api.post(url, { titlu: titlu.value, text: text.value, important: important.checked });
      toast('Anunțul a fost trimis familiilor.');
      dupa();
    } catch (ex) {
      err.textContent = ex.message;
      b.disabled = false;
    }
  } },
    h('label', { class: 'field' }, h('span', {}, 'Titlul'), titlu),
    h('label', { class: 'field' }, h('span', {}, 'Textul'), text),
    h('label', { class: 'lp-bifa' }, important, ' ❗ Important: cer familiilor să confirme că l-au citit'),
    err,
    h('div', {}, h('button', { class: 'btn btn-primary', type: 'submit' }, `📣 Trimite ${pentru}`)),
    h('p', { class: 'muted small' }, 'Familiile îl văd pe pagina părinților; cele din aplicația pentru familii primesc și o notificare (și un email, dacă nu l-au oprit). Copiii nu văd anunțurile.'));
}

function anuntCard(a, { poateSterge, citiri, sterge }) {
  const loc = h('div', {});
  return h('div', { class: `lp-anunt ${a.important ? 'important' : ''}` },
    h('div', { class: 'lp-cap' }, h('b', {}, a.important ? '❗ ' : '', a.titlu), h('span', { class: 'muted small' }, `${a.scoala ? 'Pentru toată școala' : 'Pentru clasă'} · ${a.autor || ''} · ${fmtDateTime(a.created_at)}`)),
    h('div', { class: 'lp-text', 'data-fara-traducere': '' }, a.text),
    h('div', { class: 'lp-act' },
      h('span', { class: `badge ${a.citite === a.total && a.total ? 'good' : ''}` }, `✓ citit de ${a.citite} din ${a.total} familii`),
      citiri ? h('button', { class: 'btn btn-sm', type: 'button', onclick: async () => {
        try {
          const x = await citiri();
          const nu = x.elevi.filter((e) => !e.citit_la);
          loc.replaceChildren(h('div', { class: 'lp-citiri' },
            nu.length ? h('p', { class: 'small' }, h('b', {}, `Nu au confirmat încă (${nu.length}): `), nu.map((e) => `${e.nume}${e.are_link ? '' : ' (fără link)'}`).join(', ')) : h('p', { class: 'small' }, '✅ Toate familiile clasei l-au citit.')));
        } catch (ex) {
          toast(ex.message, 'error');
        }
      } }, '👀 Cine nu l-a citit') : null,
      poateSterge ? h('button', { class: 'btn btn-sm btn-danger', type: 'button', onclick: async () => {
        if (await confirmModal({ title: 'Ștergeți anunțul?', message: 'Familiile nu îl vor mai vedea.', confirmLabel: 'Șterge', danger: true })) sterge();
      } }, '🗑️ Șterge') : null),
    loc);
}

/** O cerere, cu butoanele de răspuns (pentru învățător sau pentru secretariat). */
function cerereCard(c, { url, stari, dupa, laSecretariat, extra }) {
  const raspuns = h('textarea', { rows: 2, maxlength: 2000, placeholder: 'Răspunsul pentru familie (îl primește pe pagina părinților și în aplicație)' }, c.raspuns || '');
  const err = h('div', { class: 'form-error' });
  const trimite = async (stare, corp = {}) => {
    err.textContent = '';
    try {
      await api.put(url, { stare, raspuns: raspuns.value, ...corp });
      toast(stare === 'rezolvata' ? 'Cererea e rezolvată; familia a primit răspunsul.' : 'Salvat; familia a primit vestea.');
      dupa();
    } catch (ex) {
      err.textContent = ex.message;
    }
  };
  return h('div', { class: `lp-cerere ${c.stare}` },
    h('div', { class: 'lp-cap' }, h('b', {}, c.ic, ' ', c.tip_nume, c.elev ? ` · ${c.elev}` : '', c.clasa ? ` (${c.clasa})` : ''), h('span', { class: `lp-stare ${c.stare}` }, stari[c.stare])),
    h('div', { class: 'muted small' }, `trimisă pe ${fmtDateTime(c.created_at)}`, perioada(c) ? ` · ${perioada(c)}` : '', c.semnatura ? ` · semnat: ${c.semnatura}` : ''),
    h('div', { class: 'lp-text', 'data-fara-traducere': '' }, c.text),
    c.raspuns_la && c.raspuns ? h('div', { class: 'muted small' }, `Ultimul răspuns: ${c.raspuns_autor || ''}, ${fmtDateTime(c.raspuns_la)}`) : null,
    raspuns,
    err,
    h('div', { class: 'lp-act' },
      c.stare === 'noua' ? h('button', { class: 'btn btn-sm', type: 'button', onclick: () => trimite('in_lucru') }, '⏳ În lucru') : null,
      h('button', { class: 'btn btn-sm btn-primary', type: 'button', onclick: () => trimite('rezolvata') }, '✅ Rezolvată'),
      h('button', { class: 'btn btn-sm', type: 'button', onclick: () => trimite('respinsa') }, '✋ Nu se poate'),
      c.stare !== 'noua' ? h('button', { class: 'btn btn-sm', type: 'button', onclick: () => trimite(c.stare) }, '💬 Trimite doar răspunsul') : null,
      laSecretariat ? h('button', { class: 'btn btn-sm', type: 'button', onclick: async () => {
        if (!(await confirmModal({ title: 'Trimiteți cererea la secretariat?', message: 'Secretariatul o vede în „💬 Legătura cu părinții” de la școală. Ce ați scris în căsuța de răspuns ajunge la secretariat ca notă.', confirmLabel: 'Trimite la secretariat' }))) return;
        try {
          await api.put(url, { catre: 'secretariat', nota: raspuns.value });
          toast('Cererea a ajuns la secretariat.');
          dupa();
        } catch (ex) {
          err.textContent = ex.message;
        }
      } }, '➡️ La secretariat') : null,
      extra ? extra(c, trimite, raspuns) : null));
}

// ======================================================================
// Pagina clasei
// ======================================================================
export async function legaturaClasaPagina({ params }) {
  const root = h('div', {});
  let fila = new URLSearchParams(location.search).get('f') || null;
  let elevDeschis = Number(new URLSearchParams(location.search).get('elev')) || null;
  const base = `/classes/${params.id}`;

  async function deseneaza() {
    let d;
    try {
      d = await api.get(`${base}/legatura`);
    } catch (ex) {
      if (ex.status === 403 && !root.childNodes.length) throw ex; // prima deschidere, fără drept: pagina „🔒 Nu aveți acces”
      return root.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const necitite = d.conversatii.reduce((n, c) => n + c.necitite, 0);
    const cereriNoi = d.cereri.filter((c) => c.stare === 'noua').length;
    if (!fila) fila = necitite ? 'mesaje' : cereriNoi ? 'cereri' : 'anunturi';
    if (!d.poate_mesaje && (fila === 'mesaje' || fila === 'cereri')) fila = 'anunturi';
    const head = pageHead('💬 Legătura cu părinții', {
      crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Legătura cu părinții' }],
      sub: `${d.clasa}: anunțuri pentru familii, mesaje cu fiecare familie și cererile lor (absență, învoire, o discuție, adeverință). Doar adulți: copiii nu văd și nu scriu nimic aici.`,
    });
    const acoperire = h('p', { class: 'muted small' },
      `Familii cu linkul pentru părinți: ${d.familii.cu_link} din ${d.familii.elevi}; în aplicația pentru familii: ${d.familii.in_aplicatie}. `,
      d.familii.cu_link < d.familii.elevi ? h('a', { href: `/clasa/${params.id}/parinti`, 'data-link': '' }, 'Linkurile se dau din „📬 Raport pentru părinți”.') : null);
    const tabs = file([
      ['anunturi', '📣 Anunțuri'],
      d.poate_mesaje ? ['mesaje', '💬 Mesaje', necitite] : null,
      d.poate_mesaje ? ['cereri', '📝 Cereri', cereriNoi] : null,
      d.poate_anunt ? ['setari', '⚙️ Setări'] : null,
    ], fila, (k) => { fila = k; elevDeschis = null; deseneaza(); });
    let corp;
    if (fila === 'anunturi') corp = anunturi(d);
    else if (fila === 'mesaje') corp = elevDeschis ? await conversatie(elevDeschis) : mesaje(d);
    else if (fila === 'cereri') corp = cereri(d);
    else corp = setari(d);
    root.replaceChildren(...[head, acoperire, tabs, corp,
      d.poate_mesaje ? null : h('p', { class: 'muted small' }, 'Mesajele și cererile familiilor le văd învățătorul clasei și profesorii clasei (directorul, doar dacă clasa nu are învățător).')].filter(Boolean));
  }

  function anunturi(d) {
    const formLoc = h('div', {});
    return h('div', { class: 'stack' },
      d.poate_anunt ? card('📣 Anunț nou pentru clasă', formLoc.childNodes.length ? formLoc : formAnunt(`${base}/anunturi`, 'anunțul', deseneaza)) : null,
      card(`Anunțurile trimise (${d.anunturi.length})`, d.anunturi.length
        ? h('div', {}, d.anunturi.map((a) => anuntCard(a, {
            poateSterge: !a.scoala && d.poate_anunt,
            citiri: () => api.get(`${base}/anunturi/${a.id}/citiri`),
            sterge: () => api.del(`${base}/anunturi/${a.id}`).then(() => (toast('Anunțul a fost șters.'), deseneaza())).catch((ex) => toast(ex.message, 'error')),
          })))
        : h('p', { class: 'muted' }, 'Niciun anunț încă. Anunțurile pentru toată școala (de la director) apar și aici.')));
  }

  function mesaje(d) {
    return card('💬 Mesajele familiilor', h('div', {},
      h('p', { class: 'muted small' }, 'O discuție pentru fiecare elev: cu familia lui (mama, tata sau cine are linkul). Cele cu mesaje necitite sunt primele.'),
      h('div', { class: 'lp-conv-lista' }, d.conversatii.map((c) => h('button', { type: 'button', class: `lp-conv ${c.necitite ? 'nou' : ''}`, onclick: () => { elevDeschis = c.student_id; deseneaza(); } },
        h('span', { class: 'lp-conv-nume' }, c.nume, c.necitite ? h('span', { class: 'lp-nr' }, c.necitite) : null),
        h('span', { class: 'muted small' }, c.ultim ? `${c.ultim.din === 'scoala' ? 'Dvs.: ' : ''}${c.ultim.text} · ${fmtDateTime(c.ultim.created_at)}` : c.are_link || c.in_aplicatie ? 'Nicio discuție' : 'Familia nu are încă linkul pentru părinți'))))));
  }

  async function conversatie(sid) {
    let x;
    try {
      x = await api.get(`${base}/legatura/elevi/${sid}`);
    } catch (ex) {
      return h('div', { class: 'form-error' }, ex.message);
    }
    const text = h('textarea', { rows: 3, maxlength: 2000, placeholder: `Mesaj pentru familia lui ${x.elev.nume}` });
    const err = h('div', { class: 'form-error' });
    const fir = h('div', { class: 'lp-fir' }, x.mesaje.length ? x.mesaje.map((m) => h('div', { class: `lp-bula ${m.din}` },
      h('div', { class: 'lp-text', 'data-fara-traducere': '' }, m.text),
      h('div', { class: 'muted small' }, m.din === 'scoala' ? m.autor || 'Școala' : m.semnatura || 'Familia', ' · ', fmtDateTime(m.created_at), m.din === 'scoala' && m.citit ? ' · ✓ văzut' : ''))) : h('p', { class: 'muted' }, 'Nicio discuție încă.'));
    setTimeout(() => fir.lastElementChild?.scrollIntoView({ block: 'nearest' }), 50);
    return card(`💬 ${x.elev.nume}`, h('div', { class: 'stack' },
      h('div', {}, h('button', { class: 'btn btn-sm', type: 'button', onclick: () => { elevDeschis = null; deseneaza(); } }, '← Toate discuțiile')),
      x.elev.are_link ? null : h('p', { class: 'notice' }, 'Familia nu are încă linkul pentru părinți: nu va vedea mesajul până nu îl primește (din „📬 Raport pentru părinți”).'),
      fir,
      h('form', { class: 'stack', onsubmit: async (e) => {
        e.preventDefault();
        err.textContent = '';
        try {
          await api.post(`${base}/legatura/elevi/${sid}/mesaje`, { text: text.value });
          deseneaza();
        } catch (ex) {
          err.textContent = ex.message;
        }
      } }, text, err, h('div', {}, h('button', { class: 'btn btn-primary', type: 'submit' }, '➤ Trimite'))),
      x.cereri.length ? h('p', { class: 'muted small' }, `Cereri de la această familie: ${x.cereri.length} (la fila „📝 Cereri”).`) : null));
  }

  function cereri(d) {
    const deschise = d.cereri.filter((c) => (c.stare === 'noua' || c.stare === 'in_lucru') && c.catre === 'invatator'); // cele trimise la secretariat apar mai jos
    const inchise = d.cereri.filter((c) => c.stare === 'rezolvata' || c.stare === 'respinsa');
    const una = (c) => cerereCard(c, { url: `${base}/cereri/${c.id}`, stari: d.stari, dupa: deseneaza, laSecretariat: c.catre === 'invatator' && c.stare !== 'rezolvata' });
    return h('div', { class: 'stack' },
      card(`📝 De rezolvat (${deschise.length})`, deschise.length ? h('div', {}, deschise.map(una)) : h('p', { class: 'muted' }, 'Nicio cerere deschisă. 👏')),
      inchise.length || d.cereri.some((c) => c.catre === 'secretariat')
        ? card('Rezolvate și trimise la secretariat', h('div', {},
            d.cereri.filter((c) => c.catre === 'secretariat').map((c) => h('div', { class: 'lp-cerere mic' }, h('b', {}, c.ic, ' ', c.tip_nume, ' · ', c.elev), h('span', { class: 'muted small' }, ` · la secretariat · ${d.stari[c.stare]}`))),
            inchise.filter((c) => c.catre === 'invatator').map(una)))
        : null,
      h('p', { class: 'muted small' }, 'Cererile nu sunt formulare oficiale: hotărâți după regulamentul școlii. Cererile de adeverință ajung direct la secretariat.'));
  }

  function setari(d) {
    const pornite = h('input', { type: 'checkbox', checked: !!d.setari.mesaje });
    const program = h('input', { maxlength: 200, value: d.setari.program || '', placeholder: 'De exemplu: Răspund în zilele de școală, între 8 și 16.' });
    return card('⚙️ Setări', h('form', { class: 'stack lp-form', onsubmit: async (e) => {
      e.preventDefault();
      try {
        await api.put(`${base}/legatura/setari`, { mesaje: pornite.checked, program: program.value });
        toast('Salvat.');
        deseneaza();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    } },
      h('label', { class: 'lp-bifa' }, pornite, ' Familiile îmi pot scrie mesaje'),
      h('label', { class: 'field' }, h('span', {}, 'Când răspundeți (îl văd familiile deasupra mesajelor)'), program),
      h('p', { class: 'muted small' }, 'Cu mesajele oprite, familiile văd în continuare anunțurile și pot trimite cereri. Mesajele, anunțurile și cererile se șterg singure după 400 de zile.'),
      h('div', {}, h('button', { class: 'btn btn-primary', type: 'submit' }, '💾 Salvează'))));
  }

  await deseneaza();
  return root;
}

// ======================================================================
// Pagina școlii (director, secretariat)
// ======================================================================
export async function legaturaScoalaPagina({ params }) {
  const root = h('div', {});
  const base = `/orgs/${params.orgId}`;
  let fila = null;

  async function deseneaza() {
    let d;
    try {
      d = await api.get(`${base}/legatura`);
    } catch (ex) {
      if (ex.status === 403 && !root.childNodes.length) throw ex; // prima deschidere, fără drept: pagina „🔒 Nu aveți acces”
      return root.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    if (!fila) fila = d.noi || !d.poate_anunt ? 'cereri' : 'anunturi';
    const head = pageHead('💬 Legătura cu părinții', {
      sub: d.poate_anunt
        ? 'Anunțurile pentru toate familiile școlii și cererile părinților pentru secretariat (adeverințe și cererile trimise mai departe de învățători). Mesajele cu familiile le are fiecare învățător, în pagina clasei.'
        : 'Cererile părinților pentru secretariat: adeverințe de elev și cererile trimise mai departe de învățători.',
    });
    const tabs = file([d.poate_anunt ? ['anunturi', '📣 Anunțuri pentru școală'] : null, ['cereri', '📝 Cereri pentru secretariat', d.noi]], fila, (k) => { fila = k; deseneaza(); });
    let corp;
    if (fila === 'anunturi' && d.poate_anunt) {
      corp = h('div', { class: 'stack' },
        card('📣 Anunț nou pentru toată școala', formAnunt(`${base}/anunturi`, 'tuturor familiilor', deseneaza)),
        card(`Anunțurile școlii (${d.anunturi.length})`, d.anunturi.length
          ? h('div', {}, d.anunturi.map((a) => anuntCard(a, { poateSterge: true, sterge: () => api.del(`${base}/anunturi/${a.id}`).then(() => (toast('Anunțul a fost șters.'), deseneaza())).catch((ex) => toast(ex.message, 'error')) })))
          : h('p', { class: 'muted' }, 'Niciun anunț pentru școală încă.')));
    } else {
      const extra = (c, trimite, raspuns) => (c.tip === 'adeverinta' && !c.adeverinta_id
        ? h('a', { class: 'btn btn-sm', href: `/scoala/${params.orgId}/adeverinte-elevi?elev=${c.student_id}&scop=${encodeURIComponent(c.text.slice(0, 200))}&cerere=${c.id}`, 'data-link': '' }, '📄 Fă adeverința')
        : c.adeverinta_id ? h('span', { class: 'badge good' }, '📄 adeverința e făcută') : null);
      const deschise = d.cereri.filter((c) => c.stare === 'noua' || c.stare === 'in_lucru');
      const inchise = d.cereri.filter((c) => c.stare === 'rezolvata' || c.stare === 'respinsa');
      const una = (c) => cerereCard(c, { url: `${base}/cereri/${c.id}`, stari: d.stari, dupa: deseneaza, extra });
      corp = h('div', { class: 'stack' },
        card(`📝 De rezolvat (${deschise.length})`, deschise.length ? h('div', {}, deschise.map(una)) : h('p', { class: 'muted' }, 'Nicio cerere deschisă. 👏')),
        inchise.length ? card(`Rezolvate (${inchise.length})`, h('div', {}, inchise.map(una))) : null,
        h('p', { class: 'muted small' }, 'La „📄 Fă adeverința” se deschide pagina Adeverințe pentru elevi cu elevul și scopul completate; după tipărire, cererea se marchează rezolvată și familia află că o poate ridica de la secretariat.'));
    }
    root.replaceChildren(head, tabs, corp);
  }
  await deseneaza();
  return root;
}
