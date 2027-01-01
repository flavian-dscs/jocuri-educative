// 📝 Înscrierile în portalul centrelor (încărcat la nevoie din portal.js): after-school și grădinița privată.
// Directorul (administratorul) pornește înscrierile, scrie descrierea, ține locurile și ordinea listei de așteptare;
// secretariatul (recepția) lucrează cererile: starea, notițele, mesajul pentru familie, „✓ Acceptă” (copilul intră în grupă).
// Uneltele portalului (pagina, butoanele, dialogul, cuvintele after-school-ului) vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, app, t, pagina, card, nota, eroare, btn, link, dialog, mesaj, mergi, numeLuna;
let deAratat = null; // mesajul de după o salvare, arătat pe pagina reîncărcată
const filtru = { stare: '', program: '', nivel: '', luna: '' };
const ETICHETA = { noua: 'rosu', contactata: 'galben', asteptare: 'galben', acceptata: 'verde', respinsa: '', retrasa: '' };
/** Ziua României (cererile sunt salvate de server în UTC: una trimisă la 00:30 e de azi). */
const zi = (s) => {
  const d = new Date(`${String(s).replace(' ', 'T')}Z`);
  const [a, l, z] = (Number.isNaN(d.getTime()) ? String(s).slice(0, 10) : new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(d)).split('-');
  return `${Number(z)}.${l}.${a}`;
};

/** Cererea se șterge singură în mai puțin de 31 de zile? (ziua o dă serverul: 6 luni de la închidere sau de la trimitere) */
const curand = (c) => !!c.se_sterge_la && (new Date(`${c.se_sterge_la}T00:00:00Z`) - Date.now()) / 864e5 < 31;

export async function inscrieriPagina(u) {
  if (u) ({ stare, B, app, t, pagina, card, nota, eroare, btn, link, dialog, mesaj, mergi, numeLuna } = u);
  const baza = `${B}/${stare.org.id}/inscrieri`;
  const r = await api.get(baza);
  const s = r.setari;
  const loc = h('div');
  const reincarca = () => inscrieriPagina();
  const incearca = async (fn, ok) => { try { await fn(); deAratat = ok || null; await reincarca(); } catch (e) { mesaj(loc, e.message, false); } };
  if (deAratat) { mesaj(loc, deAratat); deAratat = null; }
  const director = r.poate.setari;

  // ⚙️ pornit / oprit, linkul, afișul, descrierea
  const fSet = h('form', { class: 'g-form' },
    h('label', {}, 'Descrierea scurtă (apare pe formular)', h('textarea', { name: 'descriere', rows: 3, maxLength: 600, disabled: !director, placeholder: stare.info.gradinita.tip === 'after_school' ? 'De exemplu: Centrul nostru are trei grupe, teme cu animator și program de la 12:00 la 18:00.' : 'De exemplu: Grădinița noastră are trei grupe, curte proprie și program de la 7:30 la 17:30.' }, s.descriere)),
    h('label', {}, 'Contactul centrului (telefon, program de lucru)', h('input', { name: 'contact', maxLength: 120, value: s.contact, disabled: !director, placeholder: '0722 000 000 · luni–vineri, 9–17' })),
    director ? h('button', { class: 'g-btn alb', type: 'submit' }, '💾 Salvează descrierea') : null);
  fSet.onsubmit = (e) => { e.preventDefault(); incearca(() => api.put(`${baza}/setari`, Object.fromEntries(new FormData(fSet))), '✓ Descrierea e salvată.'); };
  const linkIn = h('input', { value: r.link, readOnly: true, 'aria-label': 'Linkul formularului', onfocus: (e) => e.target.select() });
  const setari = card('⚙️ Înscrierile online',
    h('p', {}, s.pornit ? h('span', { class: 'g-eticheta verde' }, '✓ Pornite') : h('span', { class: 'g-eticheta' }, 'Oprite'), ' ',
      s.pornit ? 'Familiile pot trimite cereri din formularul de la linkul de mai jos.' : 'Formularul nu primește cereri. Porniți înscrierile când vreți să primiți cereri.'),
    director ? btn(s.pornit ? '⏸️ Oprește înscrierile' : '▶️ Pornește înscrierile', () => incearca(() => api.put(`${baza}/setari`, { pornit: !s.pornit }), s.pornit ? '✓ Înscrierile sunt oprite.' : '✓ Înscrierile sunt pornite. Dați familiilor linkul sau afișul.'), s.pornit ? 'alb' : '') : null,
    h('div', { class: 'g-rand g-link-inscriere' }, linkIn,
      btn('📋 Copiază linkul', async (e) => { try { await navigator.clipboard.writeText(r.link); e.target.textContent = '✓ Copiat'; } catch { linkIn.select(); } }, 'alb mic'),
      btn('🖨️ Afișul cu codul QR', () => afis(), 'alb mic'),
      director ? btn('🔄 Link nou', () => { if (confirm('Faceți un link nou? Linkul vechi și afișele tipărite nu mai merg.')) incearca(() => api.post(`${baza}/link-nou`), '✓ Linkul e nou. Tipăriți din nou afișul.'); }, 'alb mic') : null),
    h('p', { class: 'g-mic' }, t(`Pe formular apar programele cu prețurile (din ${stare.info.gradinita.tip === 'after_school' ? '„💳 Încasările”' : '„💰 Situația lunară de plată”'}) și opționalele, doar ca informație. Familia scrie doar numele copilului, ${stare.info.gradinita.tip === 'after_school' ? 'clasa și școala' : 'vârsta'}, programul, luna de început și cum o contactați; fără CNP, dată de naștere sau adresă.`)),
    fSet);

  // 🪑 locurile (opțional): pe grupă și pe program
  const inLoc = (nume, v) => h('input', { name: nume, type: 'number', min: 0, max: 999, value: v ?? '', placeholder: '—', disabled: !director, class: 'g-locuri-in', 'aria-label': 'Locuri' });
  const libere = (x) => (x.libere == null ? h('span', { class: 'g-mic' }, '—') : h('span', { class: `g-eticheta ${x.libere ? 'verde' : 'rosu'}` }, x.libere ? `${x.libere} ${x.libere === 1 ? 'liber' : 'libere'}` : 'plin'));
  const fLoc = h('form', { class: 'g-form' },
    h('table', { class: 'g-tabel' }, h('thead', {}, h('tr', {}, h('th', {}, t('Grupa')), h('th', {}, 'Copii'), h('th', {}, 'Locuri'), h('th', {}, 'Libere'))),
      h('tbody', {}, ...r.locuri.grupe.map((x) => h('tr', {}, h('td', { class: 'g-cap' }, x.nume), h('td', { 'data-e': 'Copii' }, x.copii), h('td', { 'data-e': 'Locuri' }, inLoc(`g${x.id}`, x.locuri)), h('td', { 'data-e': 'Libere' }, libere(x)))))),
    h('table', { class: 'g-tabel' }, h('thead', {}, h('tr', {}, h('th', {}, 'Programul'), h('th', {}, 'Copii'), h('th', {}, 'Locuri'), h('th', {}, 'Libere'))),
      h('tbody', {}, ...r.locuri.programe.map((x) => h('tr', {}, h('td', { class: 'g-cap' }, x.nume), h('td', { 'data-e': 'Copii' }, x.copii), h('td', { 'data-e': 'Locuri' }, inLoc(`p_${x.cheie}`, x.locuri)), h('td', { 'data-e': 'Libere' }, libere(x)))))),
    h('p', { class: 'g-mic' }, 'Gol = nu țineți socoteala locurilor. La „✓ Acceptă”, o grupă plină nu mai primește copii.'),
    director ? h('button', { class: 'g-btn alb', type: 'submit' }, '💾 Salvează locurile') : null);
  fLoc.onsubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(fLoc));
    const locuri_grupe = Object.fromEntries(r.locuri.grupe.map((x) => [x.id, v[`g${x.id}`]]));
    const locuri_program = Object.fromEntries(r.locuri.programe.map((x) => [x.cheie, v[`p_${x.cheie}`]]));
    incearca(() => api.put(`${baza}/setari`, { locuri_grupe, locuri_program }), '✓ Locurile sunt salvate.');
  };

  // 🔎 filtrele: starea, programul (și grupa dorită la grădiniță), luna de început
  const sel = (cheie, eticheta, optiuni) => h('label', {}, eticheta, h('select', { onchange: (e) => { filtru[cheie] = e.target.value; deseneaza(); } },
    h('option', { value: '' }, 'Toate'), ...optiuni.map(([v, x]) => h('option', { value: v, selected: filtru[cheie] === v }, x))));
  const luni = [...new Set(r.cereri.map((c) => c.luna_start).filter(Boolean))].sort();
  const numar = (st) => r.cereri.filter((c) => c.stare === st).length;
  const filtre = h('div', { class: 'g-rand-form nu-tipari' },
    sel('stare', 'Starea', Object.entries(r.stari).map(([k, x]) => [k, `${x} (${numar(k)})`])),
    sel('program', 'Programul dorit', Object.entries(r.programe)),
    r.niveluri ? sel('nivel', 'Grupa dorită', Object.entries(r.niveluri)) : null,
    sel('luna', 'Luna de început', luni.map((l) => [l, numeLuna(l)])));
  const listaLoc = h('div', { class: 'g-lista' });
  function deseneaza() {
    const ale = r.cereri.filter((c) => (!filtru.stare || c.stare === filtru.stare) && (!filtru.program || c.program === filtru.program) && (!filtru.nivel || c.nivel === filtru.nivel) && (!filtru.luna || c.luna_start === filtru.luna));
    listaLoc.replaceChildren(...(ale.length ? ale.map((c) => cerere(c)) : [h('p', { class: 'g-muted' }, r.cereri.length ? 'Nicio cerere cu aceste filtre.' : 'Nicio cerere încă. Când o familie trimite formularul, cererea apare aici.')]));
  }

  // o cerere: datele, starea, notițele, mesajul pentru familie, istoricul
  function cerere(c) {
    const err = h('div');
    const detalii = [c.clasa_text ? `${c.clasa_text}${c.scoala ? `, ${c.scoala}` : ''}` : c.varsta ? `${c.varsta} ani${c.nivel_text ? `, ${c.nivel_text.toLowerCase()}` : ''}` : '', c.program_text, c.luna_start ? `din ${numeLuna(c.luna_start)}` : ''].filter(Boolean).join(' · ');
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Notițe (doar pentru centru)', h('textarea', { name: 'nota', rows: 2, maxLength: 1000, placeholder: 'De exemplu: am sunat pe 3 mai, revine după vizită.' }, c.nota)),
      h('label', {}, 'Mesajul pentru familie (îl vede pe pagina stării, cu codul cererii)', h('textarea', { name: 'mesaj_centru', rows: 2, maxLength: 500, placeholder: 'De exemplu: Vă așteptăm marți la 17 pentru o vizită.' }, c.mesaj_centru)),
      h('button', { class: 'g-btn alb mic', type: 'submit' }, '💾 Salvează notițele'));
    f.onsubmit = (e) => { e.preventDefault(); incearca(() => api.put(`${baza}/${c.id}`, Object.fromEntries(new FormData(f))), '✓ Am salvat.'); };
    const treci = (st, text) => btn(text, () => incearca(() => api.put(`${baza}/${c.id}`, { stare: st }), `✓ ${c.prenume}: ${r.stari[st].toLowerCase()}.`), 'alb mic');
    const deschisa = c.stare !== 'acceptata';
    return h('details', { class: 'g-card g-cerere', id: `cerere-${c.id}` },
      h('summary', {}, h('b', {}, `${c.prenume} ${c.nume}`), ' ', h('span', { class: `g-eticheta ${ETICHETA[c.stare]}` }, c.loc ? `${c.stare_text} · locul ${c.loc}` : c.stare_text),
        h('div', { class: 'g-mic' }, [detalii, `trimisă pe ${zi(c.created_at)}`].filter(Boolean).join(' · ')),
        curand(c) ? h('div', { class: 'g-mic g-sterge-curand' }, `🗑️ Se șterge singură pe ${zi(c.se_sterge_la)}${c.stare === 'acceptata' ? ' (copilul rămâne în grupă)' : ''}`) : null),
      h('div', { class: 'g-cerere-date' },
        h('p', {}, h('b', {}, c.parinte), c.telefon ? [' · 📞 ', h('a', { href: `tel:${c.telefon}` }, c.telefon)] : null, c.email ? [' · ✉️ ', h('a', { href: `mailto:${c.email}` }, c.email)] : null),
        c.mesaj ? h('p', { class: 'g-text g-citat' }, c.mesaj) : null,
        h('p', { class: 'g-mic' }, 'Codul cererii (îl are familia): ', h('span', { class: 'g-cod' }, c.cod), c.grupa ? ` · în grupa ${c.grupa}` : '')),
      deschisa ? h('div', { class: 'g-rand' },
        btn('✓ Acceptă', () => accepta(c), 'mic'),
        c.stare !== 'contactata' ? treci('contactata', '💬 Contactată') : null,
        c.stare !== 'asteptare' ? treci('asteptare', '⏳ Pe lista de așteptare') : null,
        c.stare !== 'respinsa' ? treci('respinsa', '✕ Respinge') : null,
        c.stare !== 'retrasa' ? treci('retrasa', '↩︎ Retrasă de familie') : null) : link(t('👧 Vezi copilul în grupă'), `${B}/grupa/${c.grupa_id}/copii`, 'g-btn alb mic'),
      f, err,
      c.istoric.length ? h('details', { class: 'g-istoric' }, h('summary', {}, '🕓 Istoricul cererii'),
        h('ul', {}, ...c.istoric.map((x) => h('li', { class: 'g-mic' }, `${zi(x.at)} · ${x.ce}${x.motiv ? ` (motiv: ${x.motiv})` : ''}${x.de ? ` · ${x.de}` : ''}`)))) : null,
      h('div', { class: 'g-rand' }, h('span', { class: 'g-spatiu' }), btn('🗑️ Șterge cererea', () => {
        if (confirm(`Ștergeți acum cererea pentru ${c.prenume}? Datele familiei se șterg de tot (de exemplu, când familia cere asta).`)) incearca(() => api.del(`${baza}/${c.id}`), '✓ Cererea e ștearsă.');
      }, 'alb mic')));
  }

  // ✓ Acceptă: alegeți grupa (cu locurile libere), copilul se face în grupă
  function accepta(c) {
    const err = h('div');
    const grupe = r.locuri.grupe;
    if (!grupe.length) return alert(t('Faceți întâi o grupă, din „🧩 Grupele și educatoarele”.'));
    const alege = h('select', { name: 'grupa_id' }, ...grupe.map((x) => h('option', { value: x.id, disabled: x.libere === 0 }, `${x.nume}${x.libere == null ? '' : x.libere ? ` (${x.libere === 1 ? '1 loc liber' : `${x.libere} locuri libere`})` : ' (plin)'}`)));
    const prima = grupe.find((x) => x.libere !== 0);
    if (prima) alege.value = String(prima.id);
    // toate grupele pline: spunem asta, nu lăsăm serverul să răspundă „Grupa nu există.” (testarea v139)
    if (!prima) return alert(t('Toate grupele sunt pline. Măriți numărul de locuri al unei grupe (din „🧩 Grupele și educatoarele”) sau puneți cererea pe lista de așteptare.'));
    const msg = h('textarea', { rows: 2, maxLength: 500, placeholder: 'De exemplu: Vă așteptăm luni, 1 septembrie, de la ora 12.' });
    const dl = dialog(`✓ Acceptă: ${c.prenume} ${c.nume}`,
      h('label', {}, t('Grupa în care intră copilul'), alege),
      h('label', {}, 'Mesajul pentru familie (opțional, îl vede pe pagina stării)', msg),
      h('p', { class: 'g-mic' }, t('Copilul se adaugă în grupă cu numele și ' + (c.clasa_text ? 'clasa' : 'vârsta') + ' din cerere. Nu se face niciun cont: linkul familiei îl găsiți la grupă, fila „👧 Copiii”, sau pe biletele pentru părinți.')),
      err,
      btn('✓ Acceptă și adaugă în grupă', async (e) => {
        e.target.disabled = true;
        try {
          const x = await api.post(`${baza}/${c.id}/accepta`, { grupa_id: Number(alege.value), ...(msg.value.trim() ? { mesaj_centru: msg.value } : {}) });
          dl.close();
          deAratat = `✓ ${x.copil.prenume} e acum în grupa ${x.grupa.nume}. Linkul familiei e la grupă, fila „👧 Copiii”.`;
          await reincarca();
        } catch (ex) { err.replaceChildren(eroare(ex.message)); e.target.disabled = false; }
      }));
    return dl;
  }

  // ⏳ lista de așteptare, în ordine; directorul o schimbă cu motivul
  const asteptare = r.cereri.filter((c) => c.stare === 'asteptare').sort((a, b) => a.loc - b.loc);
  const muta = (c, directie) => {
    const err = h('div');
    const motiv = h('input', { maxLength: 200, placeholder: 'De exemplu: are un frate în grupă' });
    const dl = dialog(directie === 'sus' ? `▲ Mai sus: ${c.prenume} ${c.nume}` : `▼ Mai jos: ${c.prenume} ${c.nume}`,
      h('p', { class: 'g-mic' }, 'Lista e în ordinea cererilor. Dacă o schimbați, scrieți motivul: rămâne în istoricul cererii.'),
      h('label', {}, 'Motivul', motiv), err,
      btn('Mută', async (e) => {
        e.target.disabled = true;
        try { await api.post(`${baza}/${c.id}/muta`, { directie, motiv: motiv.value }); dl.close(); deAratat = '✓ Am schimbat ordinea listei.'; await reincarca(); } catch (ex) { err.replaceChildren(eroare(ex.message)); e.target.disabled = false; }
      }));
  };
  const lista = card(`⏳ Lista de așteptare (${asteptare.length})`,
    asteptare.length ? h('ol', { class: 'g-asteptare' }, ...asteptare.map((c, i) => h('li', {},
      h('a', { href: `#cerere-${c.id}`, onclick: () => { const d = document.getElementById(`cerere-${c.id}`); if (d) d.open = true; } }, `${c.prenume} ${c.nume}`),
      h('span', { class: 'g-mic' }, ` · ${[c.program_text, c.luna_start ? numeLuna(c.luna_start) : '', zi(c.created_at)].filter(Boolean).join(' · ')}`),
      r.poate.ordine ? h('span', { class: 'g-rand g-sageti' },
        i ? btn('▲', () => muta(c, 'sus'), 'alb mic') : null,
        i < asteptare.length - 1 ? btn('▼', () => muta(c, 'jos'), 'alb mic') : null) : null)))
      : h('p', { class: 'g-muted' }, 'Nimeni pe lista de așteptare.'),
    h('p', { class: 'g-mic' }, t(`În ordinea în care au venit cererile. ${r.poate.ordine ? 'Cu ▲ ▼ schimbați ordinea (cu motivul).' : 'Ordinea o poate schimba directorul, cu motivul.'}`)));

  deseneaza();
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '📝 Înscrieri'), h('p', { class: 'g-muted' }, 'Cererile familiilor din formularul online și lista de așteptare.')),
    loc,
    !s.pornit && !r.cereri.length ? setari : null, // la început: întâi pornirea
    card(`📨 Cererile (${r.cereri.length})`, filtre, listaLoc,
      h('p', { class: 'g-mic g-pastrare' }, `🧹 Cererile se șterg singure după ${r.luni_pastrare} luni: cele acceptate, respinse sau retrase la ${r.luni_pastrare} luni de la închidere, iar cele rămase deschise (nouă, contactată, pe lista de așteptare) la ${r.luni_pastrare} luni de la trimitere. Cu o lună înainte, cererea arată ziua în care se șterge. Copiii acceptați rămân în grupă.`)),
    lista,
    card('🪑 Locurile', fLoc),
    !s.pornit && !r.cereri.length ? null : setari);

  async function afis() {
    const a = await api.get(`${baza}/afis`);
    const qr = h('div', { class: 'g-qr g-qr-mare' });
    qr.innerHTML = a.qr; // SVG făcut de server (qrcode), fără text de la utilizator
    window.scrollTo(0, 0); // vederea de tipărit pornește de sus (butoanele ← Înapoi și 🖨️ Tipărește), nu de unde era pagina
    app.replaceChildren(h('div', { class: 'g-tipar' },
      h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => inscrieriPagina(), 'alb'), btn('🖨️ Tipărește', () => print())),
      a.pornit ? null : h('p', { class: 'g-nota nu-tipari' }, 'Atenție: înscrierile sunt oprite. Porniți-le înainte să puneți afișul.'),
      h('div', { class: 'g-afis' },
        h('h1', {}, '📝 Înscrieri online'),
        h('h2', {}, a.centru),
        a.descriere ? h('p', { class: 'g-text' }, a.descriere) : null,
        qr,
        h('p', {}, h('b', {}, 'Scanați codul cu camera telefonului'), ' și completați cererea în 2 minute.'),
        h('p', { class: 'g-link-bilet' }, a.link),
        a.contact ? h('p', {}, `📞 ${a.contact}`) : null)));
  }
}
