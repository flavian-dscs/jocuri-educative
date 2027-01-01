// 🔁 Reînscrierile pentru anul școlar următor (încărcat la nevoie: din portal.js, pagina „🔁 Reînscrieri”, și din parinte.js,
// cardul familiei). Pornește centrul: directorul sau secretariatul (la after-school: administratorul sau recepția) alege
// termenul, un mesaj scurt și grupele, apoi „📨 Trimite familiilor”. Familia răspunde pe pagina copilului până la termen.
// Uneltele portalului (pagina, butoanele, dialogul, cuvintele after-school-ului) vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let u; // uneltele portalului
let deAratat = null; // mesajul de după o salvare, arătat pe pagina reîncărcată
const dataRo = (z) => (z ? `${z.slice(8, 10)}.${z.slice(5, 7)}.${z.slice(0, 4)}` : '');
const plus = (zi, n) => { const d = new Date(`${zi}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const ETICHETA = { ramane: 'verde', pleaca: 'galben' };

// ---------------------------------------------------------------- pagina centrului
export async function reinscrieriPagina(unelte) {
  if (unelte) u = unelte;
  const { stare, B, t, pagina, card, nota, btn } = u;
  const AS = stare.info.gradinita.tip === 'after_school';
  const baza = `${B}/${stare.org.id}/reinscrieri`;
  const r = await api.get(baza);
  const loc = h('div', { 'aria-live': 'polite' });
  if (deAratat) { u.mesaj(loc, deAratat); deAratat = null; }
  const incearca = async (fn, ok) => {
    try { const x = await fn(); deAratat = typeof ok === 'function' ? ok(x) : ok; await u.incarcaInfo(); await reinscrieriPagina(); }
    catch (e) { u.mesaj(loc, e.message, false); }
  };
  const titlu = h('div', { class: 'g-titlu' }, h('h1', {}, `🔁 Reînscrieri ${r.an_text}`),
    h('p', { class: 'g-muted' }, t(`Întrebați familiile dacă fiecare copil rămâne la grădiniță și în anul școlar ${r.an_text}.`)));
  if (!r.campanie) return pagina(titlu, loc, formularPornire(r, baza, incearca, AS));

  const c = r.campanie;
  const stareText = c.deschisa ? h('span', { class: 'g-eticheta verde' }, `🟢 Deschise până pe ${dataRo(c.termen)}`)
    : h('span', { class: 'g-eticheta' }, c.inchisa_la ? '✋ Închise mai devreme' : `⏰ Termenul a trecut (${dataRo(c.termen)})`);
  const termenIn = h('input', { type: 'date', min: r.azi, max: r.ultima_zi, value: c.termen < r.azi ? [plus(r.azi, 7), r.ultima_zi].sort()[0] : c.termen, 'aria-label': 'Termenul nou' });
  const fara = r.total.fara;
  const stareCard = card('📋 Cum stau răspunsurile',
    h('p', {}, stareText, ' ', h('span', { class: 'g-mic' }, `Pornite pe ${dataRo(String(c.pornita_la).slice(0, 10))}${c.amintiri ? ` · ${c.amintiri === 1 ? 'o amintire trimisă' : `${c.amintiri} amintiri trimise`} (ultima pe ${dataRo(c.amintire_zi)})` : ''}.`)),
    h('div', { class: 'g-rand g-reins-total' },
      h('span', { class: 'g-eticheta verde' }, `✅ ${r.total.ramane} rămân`),
      h('span', { class: 'g-eticheta galben' }, `👋 ${r.total.pleaca} pleacă`),
      h('span', { class: 'g-eticheta rosu' }, `⏳ ${fara} fără răspuns`)),
    c.mesaj ? h('p', { class: 'g-mic' }, 'Mesajul pentru familii: ', h('i', { 'data-fara-traducere': '' }, c.mesaj)) : null,
    h('div', { class: 'g-rand nu-tipari' },
      c.deschisa && fara && c.poate_aminti ? btn(`✉️ Amintește celor fără răspuns (${fara})`, () => incearca(() => api.post(`${baza}/aminteste`), (x) => `✓ Amintirea a plecat la ${x.familii} ${x.familii === 1 ? 'familie' : 'familii'}.`)) : null,
      btn('🖨️ Tipărește', () => window.print(), 'alb'),
      h('a', { class: 'g-btn alb', href: `/api${baza}/tabel.csv`, download: '' }, '📊 Tabelul pentru Excel')),
    c.deschisa && fara && !c.poate_aminti ? h('p', { class: 'g-mic nu-tipari' }, 'Amintirea de azi a plecat. O puteți trimite din nou mâine (cel mult una pe zi).') : null,
    h('div', { class: 'g-rand-form nu-tipari' },
      h('label', {}, c.deschisa ? '📅 Prelungiți termenul' : '📅 Redeschideți, cu un termen nou', termenIn),
      btn('💾 Salvează termenul', () => incearca(() => api.put(baza, { termen: termenIn.value }), (x) => `✓ Termenul nou: ${dataRo(x.termen)}.${x.anuntati ? ` L-au aflat ${x.anuntati} ${x.anuntati === 1 ? 'familie' : 'familii'} fără răspuns.` : ''}`), 'alb'),
      c.deschisa ? btn('✋ Închide acum', () => {
        if (!confirm('Închideți reînscrierile acum? Familiile nu mai pot răspunde de pe pagina copilului. Le puteți redeschide cu un termen nou.')) return;
        return incearca(() => api.put(baza, { inchide: true }), '✓ Reînscrierile sunt închise.');
      }, 'alb') : null),
    h('p', { class: 'g-mic' }, `🧹 Răspunsurile se șterg singure pe ${dataRo(c.se_sterge_la)} (la ${r.luni_pastrare} luni după termen).`));

  // 🪑 locurile care se eliberează și unde le oferiți
  const libere = r.grupe.filter((g) => g.se_elibereaza);
  const locuri = card('🪑 Locurile care se eliberează',
    libere.length ? h('ul', { class: 'g-lista g-linii' }, ...libere.map((g) => h('li', {}, h('b', {}, g.nume), `: ${g.se_elibereaza === 1 ? 'un loc' : `${g.se_elibereaza} locuri`} din septembrie`)))
      : h('p', { class: 'g-mic' }, 'Încă nicio familie nu a spus că pleacă.'),
    r.inscrieri ? h('p', { class: 'nu-tipari' }, `📝 La Înscrieri: ${r.inscrieri.asteptare} pe lista de așteptare, ${r.inscrieri.deschise} ${r.inscrieri.deschise === 1 ? 'cerere de lucrat' : 'cereri de lucrat'}. `, u.link('Deschide „📝 Înscrieri”', `${B}/inscrieri`, ''))
      : h('p', { class: 'g-mic' }, 'La grădinițele de stat, locurile libere se ocupă prin înscrierea din SIIIR, după calendarul ministerului.'),
    h('p', { class: 'g-mic' }, t('Nimic nu se șterge singur: când copilul pleacă, îl scoateți din grupă cu „🗑️ A plecat din grădiniță” (aici, lângă numele lui, sau la grupă, la „👧 Copiii”).')));

  pagina(titlu, loc, stareCard, locuri, ...r.grupe.map((g) => tabelGrupa(g, r, AS, incearca)),
    nota(t('Familiile văd întrebarea pe pagina copilului și o primesc ca notificare (pe telefon sau în emailul de seară, dacă le-au pornit). Răspunsul îl pot schimba până la termen; după termen, îl notați dumneavoastră cu „✏️ Notează”.')));
}

function formularPornire(r, baza, incearca, AS) {
  const { t, card, btn } = u;
  const termen = [plus(r.azi, 14), r.ultima_zi].sort()[0];
  const termenIn = h('input', { type: 'date', name: 'termen', min: r.azi, max: r.ultima_zi, value: termen, required: true });
  const mesajIn = h('textarea', { name: 'mesaj', rows: 3, maxLength: 300, placeholder: t('De exemplu: Vă rugăm să ne spuneți până la termen, ca să știm câte locuri oferim copiilor de pe lista de așteptare.') });
  const bife = r.toate_grupele.map((g) => h('input', { type: 'checkbox', value: g.id, checked: AS || g.nivel !== 'mare' }));
  const areMare = !AS && r.toate_grupele.some((g) => g.nivel === 'mare');
  const errF = h('div', { 'aria-live': 'polite' });
  const f = h('form', { class: 'g-form' },
    h('label', {}, 'Termenul: ultima zi în care familiile pot răspunde', termenIn),
    h('label', {}, 'Un mesaj scurt pentru familii (opțional)', mesajIn),
    h('fieldset', { class: 'g-bife' }, h('legend', {}, t('Grupele')),
      ...r.toate_grupele.map((g, i) => h('label', { class: 'g-bifa' }, bife[i], ` ${g.nume}`))),
    areMare ? h('p', { class: 'g-mic' }, 'Copiii din grupa mare merg la școală în septembrie: grupa mare e nebifată. O puteți bifa, dacă are și copii care rămân.') : null,
    errF,
    h('button', { class: 'g-btn', type: 'submit' }, '📨 Trimite familiilor'));
  f.onsubmit = (e) => {
    e.preventDefault();
    const grupe = bife.filter((b) => b.checked).map((b) => Number(b.value));
    if (!grupe.length) return u.mesaj(errF, 'Alegeți cel puțin o grupă.', false);
    if (!confirm(`Trimiteți întrebarea familiilor din ${grupe.length === 1 ? 'grupa aleasă' : `cele ${grupe.length} grupe alese`}? Răspund până pe ${dataRo(termenIn.value)}.`)) return;
    incearca(() => api.post(baza, { termen: termenIn.value, mesaj: mesajIn.value, grupe }), (x) => `✓ Reînscrierile sunt pornite: întrebarea a ajuns la ${x.anuntati} ${x.anuntati === 1 ? 'familie' : 'familii'}.`);
  };
  return card('📨 Porniți reînscrierile',
    h('p', {}, t(`Fiecare familie vede pe pagina copilului întrebarea „Reînscrieți copilul pentru anul școlar ${r.an_text}?” și răspunde „✅ Da, rămâne” sau „👋 Nu, pleacă la sfârșitul anului”, cu o notiță dacă vrea (de exemplu, alt program). Vestea o primește și ca notificare, pe telefon sau pe email, dacă le-a pornit.`)),
    h('p', { class: 'g-mic' }, t(`O singură dată pe an școlar. Termenul îl puteți prelungi, iar reînscrierile le puteți închide mai devreme. Răspunsurile se șterg singure la ${r.luni_pastrare} luni după termen.`)),
    f);
}

function tabelGrupa(g, r, AS, incearca) {
  const { stare, B, t, card, btn } = u;
  const rand = (k) => h('tr', {},
    h('td', { class: 'g-cap' }, h('b', {}, `${k.prenume} ${k.nume || ''}`.trim())),
    h('td', { 'data-e': 'Răspunsul' }, k.raspuns ? h('span', { class: `g-eticheta ${ETICHETA[k.raspuns]}` }, r.raspunsuri[k.raspuns]) : h('span', { class: 'g-eticheta rosu' }, '⏳ Fără răspuns'),
      k.la ? h('div', { class: 'g-mic' }, `${dataRo(k.la.slice(0, 10))}${k.de_centru ? t(' · notat de grădiniță') : ''}`) : null),
    h('td', { 'data-e': 'Notița' }, k.nota ? h('span', { 'data-fara-traducere': '' }, k.nota) : h('span', { class: 'g-mic' }, '—')),
    h('td', { class: 'g-actiuni nu-tipari' },
      btn('✏️ Notează', () => noteaza(k, r, incearca), 'alb mic'),
      k.raspuns === 'pleaca' ? btn(t('🗑️ A plecat din grădiniță'), async () => {
        if (!confirm(`Scoateți copilul din grupă: ${k.prenume} ${k.nume || ''}? Se șterg prezența, cererile și alergiile copilului, iar linkul părintelui nu mai merge.`.replace(' ?', '?'))) return;
        return incearca(() => api.del(`${B}/${stare.org.id}/grupe/${g.id}/copii/${k.id}`), (x) => x.mesaj || `✓ ${k.prenume} a fost scos din grupă.`);
      }, 'alb mic') : null));
  return card(`${AS ? '🎒' : '🧸'} ${g.nume}`,
    h('p', { class: 'g-mic' }, `✅ ${g.ramane} rămân · 👋 ${g.pleaca} pleacă · ⏳ ${g.fara} fără răspuns${g.locuri != null ? ` · ${g.locuri} locuri în grupă` : ''}`),
    g.copii.length ? h('table', { class: 'g-tabel' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), h('th', {}, 'Răspunsul'), h('th', {}, 'Notița familiei'), h('th', { class: 'nu-tipari' }, ''))),
      h('tbody', {}, ...g.copii.map(rand))) : h('p', { class: 'g-mic' }, t('Grupa nu are copii.')));
}

/** ✏️ Răspunsul spus de familie la telefon sau la ușă (și după termen); „Fără răspuns” îl scoate. */
function noteaza(k, r, incearca) {
  const { stare, B, t, btn, dialog, eroare } = u;
  const ales = h('select', { 'aria-label': 'Răspunsul' }, h('option', { value: '' }, '⏳ Fără răspuns'),
    ...Object.entries(r.raspunsuri).map(([v, x]) => h('option', { value: v, selected: k.raspuns === v }, x)));
  const notaIn = h('textarea', { rows: 2, maxLength: 300 }, k.nota || '');
  const err = h('div');
  const dl = dialog(`✏️ ${k.prenume}: reînscrierea pentru ${r.an_text}`,
    h('p', { class: 'g-mic' }, t('Pentru răspunsul spus de familie la telefon sau la grădiniță. Pe pagina familiei apare „notat de grădiniță”.')),
    h('label', { class: 'g-form' }, 'Răspunsul', ales),
    h('label', { class: 'g-form' }, 'Notița (opțional)', notaIn),
    err,
    btn('💾 Salvează', async () => {
      try { await api.put(`${B}/${stare.org.id}/reinscrieri/copii/${k.id}`, { raspuns: ales.value, nota: notaIn.value }); }
      catch (e) { return err.replaceChildren(eroare(e.message)); }
      dl.close();
      incearca(async () => ({}), `✓ Răspunsul pentru ${k.prenume} e salvat.`);
    }));
}

// ---------------------------------------------------------------- cardul familiei (pagina copilului)
/**
 * Cardul „🔁 Reînscrierea”: întrebarea, termenul, „✅ Da, rămâne” / „👋 Nu, pleacă la sfârșitul anului” și o notiță;
 * la grădinița de stat, și „🖨️ Cererea de reînscriere” de tipărit.
 */
export function cardFamilie(ri, prenume, cod, { B, tx, app, reia }) {
  const loc = h('section', { class: 'g-card g-reins-familie' });
  const err = h('div', { 'aria-live': 'polite' });
  const deseneaza = (x, ok = '') => {
    const notaIn = h('textarea', { rows: 2, maxLength: 300, placeholder: tx('De exemplu: din septembrie am vrea alt program. (opțional)'), 'aria-label': tx('O notiță pentru grădiniță (opțional)') }, x.nota || '');
    const trimite = async (raspuns, b) => {
      b.disabled = true;
      try { deseneaza((await api.post(`${B}/p/${encodeURIComponent(cod)}/reinscriere`, { raspuns, nota: notaIn.value })).reinscriere, `✓ Am primit răspunsul: ${x.raspunsuri[raspuns]}.`); }
      catch (e) { err.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, e.message)); b.disabled = false; }
    };
    loc.replaceChildren(
      h('h2', {}, `🔁 Reînscrierea pentru anul școlar ${x.an_text}`),
      h('p', {}, h('b', {}, `Reînscrieți pe ${prenume} pentru anul școlar ${x.an_text}?`), x.deschisa ? ` Răspundeți până pe ${dataRo(x.termen)}.` : ''),
      x.mesaj ? h('p', { class: 'g-text', 'data-fara-traducere': '' }, x.mesaj) : null,
      ok ? h('p', { class: 'g-ok', role: 'status' }, ok) : null,
      x.raspuns ? h('p', {}, h('span', { class: `g-eticheta ${ETICHETA[x.raspuns]}` }, `Ați răspuns: ${x.raspunsuri[x.raspuns]}`),
        h('span', { class: 'g-mic' }, ` ${dataRo(String(x.la).slice(0, 10))}${x.de_centru ? tx(' · notat de grădiniță') : ''}`)) : null,
      x.raspuns && x.nota && !x.deschisa ? h('p', { class: 'g-mic' }, 'Notița: ', h('span', { 'data-fara-traducere': '' }, x.nota)) : null,
      x.deschisa ? h('div', { class: 'g-form' },
        notaIn,
        h('div', { class: 'g-acord-butoane' },
          h('button', { class: `g-btn${x.raspuns === 'pleaca' ? ' alb' : ''}`, type: 'button', onclick: (e) => trimite('ramane', e.currentTarget) }, '✅ Da, rămâne'),
          h('button', { class: `g-btn${x.raspuns === 'pleaca' ? '' : ' alb'}`, type: 'button', onclick: (e) => trimite('pleaca', e.currentTarget) }, '👋 Nu, pleacă la sfârșitul anului')),
        h('p', { class: 'g-mic' }, x.raspuns ? `Răspunsul îl puteți schimba până pe ${dataRo(x.termen)}.` : tx('Dacă nu știți încă, vorbiți cu grădinița. Răspunsul îl puteți schimba până la termen.')))
        : h('p', { class: 'g-mic' }, tx(`Termenul pentru răspuns a trecut (${dataRo(x.termen)}). Pentru o schimbare, vorbiți direct cu grădinița.`)),
      err,
      x.cerere ? h('p', {}, h('button', { class: 'g-btn alb mic', type: 'button', onclick: () => cerereTipar(x, { app, reia }) }, '🖨️ Cererea de reînscriere (de tipărit)'),
        h('span', { class: 'g-mic' }, ' Dacă grădinița vă cere și cererea pe hârtie.')) : null);
  };
  deseneaza(ri);
  return loc;
}

/** 🖨️ Cererea de reînscriere (grădinița de stat): cu numele copilului, grupa, grădinița și anul; restul se scrie de mână. */
function cerereTipar(x, { app, reia }) {
  const c = x.cerere;
  const linie = (eticheta) => h('p', { class: 'g-cerere-rand' }, eticheta, h('span', { class: 'g-cerere-linie' }));
  window.scrollTo(0, 0);
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' },
      h('button', { class: 'g-btn alb', type: 'button', onclick: () => reia() }, '← Înapoi'),
      h('button', { class: 'g-btn', type: 'button', onclick: () => window.print() }, '🖨️ Tipărește')),
    h('p', { class: 'g-nota nu-tipari' }, 'Am completat ce știm: numele copilului, grupa și anul. Restul îl scrieți de mână, pe hârtie. Aplicația nu cere și nu păstrează CNP-ul sau adresa. Dacă grădinița are propriul formular, folosiți-l pe acela.'),
    h('article', { class: 'g-cerere-tipar' },
      h('p', { class: 'g-cerere-nr' }, 'Nr. înregistrare ______ / __________'),
      h('h1', {}, 'Cerere de reînscriere'),
      h('p', {}, 'Doamnă / Domnule Director,'),
      h('p', {}, 'Subsemnatul / Subsemnata ', h('span', { class: 'g-cerere-loc' }), ', părinte / reprezentant legal al copilului ',
        h('b', {}, c.copil), `, înscris în anul școlar ${x.acum} la ${c.gradinita}${c.grupa ? `, ${c.grupa}` : ''}, vă rog să aprobați reînscrierea copilului în anul școlar `, h('b', {}, x.an_text),
        ', la programul: ', c.program ? h('b', {}, c.program.toLowerCase()) : h('span', { class: 'g-cerere-loc scurt' }), '.'),
      c.program ? linie('Alt program dorit (dacă e cazul): ') : null,
      linie('Telefon: '),
      h('p', { class: 'g-cerere-rand' }, 'Alte date cerute de grădiniță, dacă e cazul (se completează de mână):'),
      h('span', { class: 'g-cerere-linie lunga' }), h('span', { class: 'g-cerere-linie lunga' }),
      h('div', { class: 'g-cerere-semn' }, h('span', {}, 'Data: ______________'), h('span', {}, 'Semnătura: ______________')))));
}
