// 💰 Plata lunii în portalul centrelor (încărcat la nevoie din portal.js): „Hrana pe lună” (grădinița de stat),
// „💰 Situația lunară de plată” (grădinița privată) și „💳 Încasările” (after-school), cu același calcul pe server
// (server/gradinita-hrana.js); 📚 opționalele (privată și after-school), 💵 plățile primite pe fiecare copil, biletele de plată.
// Uneltele portalului (pagina, butoanele, dialogul, cuvintele after-school-ului) vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, app, t, LUNI, data, lei, numeLuna, lunaPlus, pagina, card, nota, eroare, btn, link, dialog, mesaj;
let deAratat = null; // mesajul de după o salvare, arătat pe pagina reîncărcată
let chit = null; // 🧾 setările chitanțelor (doar grădinița privată și after-school; null la grădinița de stat)

// ---------------------------------------------------------------- 💰 hrana pe lună (contribuția părinților)
export async function hranaPagina(luna, u) {
  if (u) ({ stare, B, app, t, LUNI, data, lei, numeLuna, lunaPlus, pagina, card, nota, eroare, btn, link, dialog, mesaj } = u);
  luna = luna || stare.info.zi.slice(0, 7);
  const r = await api.get(`${B}/${stare.org.id}/hrana/luna/${luna}`);
  const poate = r.poate_modifica;
  chit = r.chitante || null;
  const s = r.setari;
  const loc = h('div');
  const reincarca = () => hranaPagina(luna);
  const incearca = async (fn, ok) => { try { await fn(); deAratat = ok || null; await reincarca(); } catch (e) { mesaj(loc, e.message, false); } };
  if (deAratat) { mesaj(loc, deAratat); deAratat = null; }

  // regulile (tarifele pe zi, reportul, ora-limită)
  const leiIn = (k) => h('input', { name: k, inputmode: 'decimal', value: s[k] ? (s[k] / 100).toFixed(2).replace('.', ',') : '', placeholder: '0,00', disabled: !poate });
  const P = !!r.privat; // 🏡 grădinița privată: și taxa lunară, pe program
  const A = !!r.as; // 🎒 after-school: 💳 Încasările (programul e al copilului; opționalele; reducerea pentru frați)
  const fReg = h('form', { class: 'g-form' },
    ...(A ? [
      ...Object.entries(r.programe).map(([k, nume]) => h('div', { class: 'g-rand-form' },
        h('label', {}, `${nume}: abonamentul (lei/lună)`, leiIn(`taxa_${COLOANA_AS[k]}`)),
        h('label', {}, `${nume}: masa (lei/zi)`, leiIn(`tarif_${COLOANA_AS[k]}`)))),
      h('div', { class: 'g-rand-form' },
        h('label', {}, 'Reducerea pentru frați (% din abonament)', h('input', { name: 'reducere_frati', type: 'number', min: 0, max: 100, value: s.reducere_frati || '', placeholder: '0', disabled: !poate })),
        h('label', {}, 'Contul pentru plată (IBAN și beneficiarul; îl văd părinții)', h('input', { name: 'cont_plata', maxLength: 160, value: s.cont_plata, placeholder: 'RO00 BANC 0000 0000 0000 0000 · Numele firmei', disabled: !poate }))),
    ] : [
      h('div', { class: 'g-rand-form' },
        h('label', {}, 'Program normal (lei/zi)', leiIn('tarif_normal')),
        h('label', {}, 'Program prelungit (lei/zi)', leiIn('tarif_prelungit')),
        h('label', {}, 'Program săptămânal (lei/zi)', leiIn('tarif_saptamanal'))),
      P ? h('div', { class: 'g-rand-form' },
        h('label', {}, 'Taxa lunară, program normal (lei)', leiIn('taxa_normal')),
        h('label', {}, 'Taxa lunară, program prelungit (lei)', leiIn('taxa_prelungit')),
        h('label', {}, 'Taxa lunară, program săptămânal (lei)', leiIn('taxa_saptamanal'))) : null,
      P ? h('label', {}, 'Contul pentru plată (IBAN și beneficiarul; îl văd părinții)', h('input', { name: 'cont_plata', maxLength: 160, value: s.cont_plata, placeholder: 'RO00 BANC 0000 0000 0000 0000 · Numele grădiniței', disabled: !poate })) : null,
    ]),
    h('label', {}, 'Zilele de absență', h('select', { name: 'report', disabled: !poate },
      h('option', { value: 'anuntate', selected: s.report === 'anuntate' }, 'se reportează doar cele anunțate la timp'),
      h('option', { value: 'toate', selected: s.report === 'toate' }, 'se reportează toate'),
      h('option', { value: 'niciuna', selected: s.report === 'niciuna' }, 'nu se reportează'))),
    h('label', {}, 'Absența se anunță până la ora (în ziua respectivă)', h('input', { name: 'ora_limita', type: 'time', value: s.ora_limita, disabled: !poate })),
    h('label', {}, P ? 'O notă pentru părinți (apare pe bilete și pe pagina lor)' : 'Hotărârea consiliului de administrație (apare pe bilete și la părinți)', h('input', { name: 'nota', maxLength: 300, value: s.nota, placeholder: P ? 'De exemplu: Plata până pe 5 ale lunii, în contul din contract' : 'De exemplu: Hotărârea CA nr. 12 din 2 septembrie 2026', disabled: !poate })),
    poate ? h('button', { class: 'g-btn', type: 'submit' }, A ? '💾 Salvează prețurile' : '💾 Salvează regulile') : h('p', { class: 'g-mic' }, t('Regulile le schimbă directorul sau contabilitatea.')));
  fReg.onsubmit = (e) => { e.preventDefault(); incearca(() => api.put(`${B}/${stare.org.id}/hrana/setari`, Object.fromEntries(new FormData(fReg))), A ? '✓ Prețurile sunt salvate.' : '✓ Regulile sunt salvate.'); };

  // zilele libere ale lunii
  const fLib = h('form', { class: 'g-form g-rand-form' },
    h('label', {}, 'De la', h('input', { type: 'date', name: 'de', required: true, min: `${luna}-01`, max: `${luna}-31` })),
    h('label', {}, 'Până la', h('input', { type: 'date', name: 'pana', min: `${luna}-01`, max: `${luna}-31` })),
    h('label', {}, 'Motivul', h('input', { name: 'motiv', maxLength: 80, placeholder: 'Vacanță, sărbătoare legală…' })),
    h('button', { class: 'g-btn alb', type: 'submit' }, '+ Zi liberă'));
  fLib.onsubmit = (e) => { e.preventDefault(); incearca(() => api.post(`${B}/${stare.org.id}/hrana/zile-libere`, Object.fromEntries(new FormData(fLib)))); };

  // tabelul lunii
  const inchisa = !!r.inchisa;
  const deSchimbat = !inchisa && poate;
  if (A || P) return incasariPagina(r, { luna, poate, deSchimbat, loc, incearca, fReg, fLib, A }); // 📚 opționalele și programul copilului
  const coloane = ['Copilul', 'Grupa', 'Zile', 'Tarif/zi', P ? 'Masa' : 'Suma lunii', `Report din ${LUNI[Number(r.anterioara.slice(5)) - 1]}`, P ? 'Taxa' : null, P ? 'Reducere' : 'Scutire', 'De plată', inchisa ? 'Plătit' : null, inchisa ? 'Rest' : null].filter(Boolean);
  const e = (i) => ({ 'data-e': coloane[P && i >= 6 ? i + 1 : i] }); // la privată, „Taxa” e coloana a 7-a
  const randuri = r.randuri.map((x) => h('tr', {},
    h('td', { class: 'g-cap' }, x.copil), h('td', e(1), x.grupa),
    h('td', e(2), !inchisa && poate
      ? h('input', { class: 'g-mic-in', type: 'number', min: 0, max: 23, value: x.zile, 'aria-label': `Zile, ${x.copil}`, title: 'De exemplu, pentru un copil venit la mijlocul lunii', onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/luna/${luna}/corectie/${x.copil_id}`, { zile: e.target.value === String(r.zile) ? null : e.target.value })) })
      : String(x.zile), x.corectat ? h('span', { class: 'g-mic', title: x.corectie_nota }, ' ✏️') : null),
    h('td', e(3), lei(x.tarif)), h('td', e(4), lei(x.brut)),
    h('td', e(5), x.report_zile ? `${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} · −${lei(x.report_bani)}` : '—'),
    P ? h('td', { 'data-e': 'Taxa' }, x.taxa ? lei(x.taxa) : '—') : null,
    h('td', e(6), !inchisa && poate
      ? h('input', { class: 'g-mic-in', type: 'number', min: 0, max: 100, value: x.scutire, 'aria-label': `Scutire în procente, ${x.copil}`, onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/copii/${x.copil_id}`, { scutire: Number(e.target.value) || 0 })) })
      : x.scutire ? `${x.scutire}%` : '—'),
    h('td', e(7), h('b', {}, x.de_plata < 0 ? `0 (în avans ${lei(-x.de_plata)})` : lei(x.de_plata)), creditText(x)),
    inchisa ? h('td', e(8), platitCelula(x, luna, poate)) : null,
    inchisa ? h('td', e(9), restText(x)) : null));
  const csv = () => descarca([['Copilul', 'Grupa', 'Zile', 'Tarif/zi', 'Suma lunii', 'Zile reportate', 'Report (lei)', 'Scutire %', 'Plătit în plus luna trecută (lei)', 'De plată', ...(inchisa ? ['Plătit (lei)', 'Rest (lei)', 'Starea', 'Plățile'] : [])],
    ...r.randuri.map((x) => [x.copil, x.grupa, x.zile, b2(x.tarif), b2(x.brut), x.report_zile, b2(x.report_bani), x.scutire, x.credit ? `-${b2(x.credit)}` : b2(0), b2(x.de_plata),
      ...(inchisa ? [b2(x.platit_suma), x.plus ? `-${b2(x.plus)}` : b2(x.rest), x.stare_text, platiText(x)] : [])])], `hrana-${luna}.csv`);
  const tot = r.totaluri;
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, P ? '💰 Situația lunară de plată' : '💰 Hrana pe lună')),
    card(null,
      h('div', { class: 'g-rand nu-tipari' }, btn('◀', () => hranaPagina(lunaPlus(luna, -1)), 'alb mic'), h('b', {}, numeLuna(luna)),
        luna <= r.luna_curenta ? btn('▶', () => hranaPagina(lunaPlus(luna, 1)), 'alb mic') : null, h('span', { class: 'g-spatiu' }),
        btn('🖨️ Tipărește', () => print(), 'alb mic'), btn('⬇️ Pentru Excel', csv, 'alb mic'),
        inchisa ? btn('🎟️ Biletele de plată', () => bileteHrana(r), 'alb mic') : null),
      inchisa
        ? h('p', { class: 'g-eticheta verde' }, `🔒 Luna închisă de ${r.inchisa.de || 'grădiniță'} (${r.inchisa.la.slice(0, 10).split('-').reverse().join('.')}). Părinții văd suma pe pagina lor.`)
        : h('p', { class: 'g-eticheta galben' }, '📝 Calcul de lucru: părinții nu văd nimic până nu închideți luna.'),
      r.fara_tarif ? nota(P ? 'Puneți întâi taxa lunară și tariful mesei pe zi, mai jos, la „⚙️ Regulile plății”.' : 'Puneți întâi tariful pe zi, mai jos, la „⚙️ Regulile hranei”.') : null,
      h('p', { class: 'g-mic' }, P
        ? `Se plătește în avans: taxa lunară a programului plus masa (${r.zile} zile de grădiniță în ${numeLuna(luna)} × tariful pe zi), minus zilele de absență din ${numeLuna(r.anterioara)}; reducerea (procent) se aplică la tot. ${r.regula_text} ${PLUS_TEXT}`
        : `Contribuția se plătește în avans: ${r.zile} zile de grădiniță în ${numeLuna(luna)} × tariful pe zi, minus zilele de absență din ${numeLuna(r.anterioara)}. ${r.regula_text} Programele fără tarif nu apar. ${PLUS_TEXT}`),
      inchisa ? totalPlati(tot) : h('p', {}, h('b', {}, `${tot.copii} copii · de plată ${lei(tot.de_plata)}`), tot.report ? ` · reportat ${lei(tot.report)}` : '', tot.credit ? ` · plătit în plus scăzut ${lei(tot.credit)}` : ''),
      loc,
      r.randuri.length
        ? h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel' }, h('thead', {}, h('tr', {}, ...coloane.map((c) => h('th', {}, c)))), h('tbody', {}, ...randuri)))
        : null,
      h('p', { class: 'g-mic' }, 'Tabel de lucru, după regulile puse de grădiniță. Nu este chitanță și nu înlocuiește evidența contabilă. Plata se face cum ați stabilit (la casierie, prin bancă); plățile trecute la „💵 Plățile” sunt doar pentru evidența dumneavoastră și a familiei.'),
      poate
        ? h('div', { class: 'g-rand nu-tipari' }, inchisa
          ? btn('🔓 Redeschide luna', () => confirm('Redeschideți luna? Părinții nu mai văd suma până o închideți din nou.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/redeschide`)), 'alb')
          : r.randuri.length ? btn(`🔒 Închide luna (${numeLuna(luna)})`, () => confirm('Închideți luna? Sumele ajung pe pagina părinților, iar calculul nu se mai schimbă până la o redeschidere.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/inchide`, {}), '✓ Luna e închisă.')) : null)
        : null),
    h('details', { class: 'g-card nu-tipari', open: !s.salvate }, h('summary', {}, h('b', {}, P ? '⚙️ Regulile plății' : '⚙️ Regulile hranei')), h('p', { class: 'g-mic' }, P ? 'Le stabiliți dumneavoastră (ca în contractul cu familiile). Le treceți aici ca să facă aplicația calculul; puteți schimba oricând (lunile închise rămân cum au fost).' : 'Le stabilește consiliul de administrație. Le treceți aici ca să facă aplicația calculul; puteți schimba oricând (lunile închise rămân cum au fost).'), fReg),
    h('details', { class: 'g-card nu-tipari' }, h('summary', {}, h('b', {}, `📅 Zile libere în ${numeLuna(luna)} (${r.libere.length})`)),
      h('p', { class: 'g-mic' }, t('Vacanțele, sărbătorile legale și zilele în care grădinița e închisă nu se plătesc și nu se gătesc.')),
      r.libere.length ? h('ul', { class: 'g-lista' }, ...r.libere.map((z) => h('li', {}, `${data(z.zi)}${z.motiv ? ` · ${z.motiv}` : ''} `, btn('Scoate', () => incearca(() => api.post(`${B}/${stare.org.id}/hrana/zile-libere`, { zi: z.zi, sterge: true })), 'alb mic')))) : null,
      fLib));
}
// ---------------------------------------------------------------- 💵 plățile primite (lunile închise, la toate trei)
// Una sau mai multe plăți pe copil: suma, ziua, cum (numerar, card, transfer bancar), numărul chitanței sau al facturii.
// Rândul arată „De plată”, „Plătit” și „Rest” (sau „plătit în plus”). O plată greșită se șterge (rămâne în jurnal).
const METODE = { numerar: 'Numerar', card: 'Card', transfer: 'Transfer bancar (OP)' };
const CULOARE_STARE = { neplatit: 'rosu', partial: 'galben', platit: 'verde' };
const dataRo = (zi) => String(zi || '').split('-').reverse().join('.');
const aziRo = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const b2 = (v) => (Number(v || 0) / 100).toFixed(2);
const leiIntrare = (v) => (Number(v || 0) / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
function descarca(rows, nume) {
  const text = '\ufeff' + rows.map((x) => x.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })), download: nume });
  document.body.append(a);
  a.click();
  a.remove();
}
/** Starea plății unui copil: neplătit / parțial / plătit (cu suma primită). */
function stareaPlatii(x) {
  if (!x.stare || x.stare === 'nimic') return h('span', { class: 'g-mic' }, 'nimic de plată');
  const text = x.stare === 'platit' ? '✓ Plătit' : x.stare === 'partial' ? `Parțial: ${lei(x.platit_suma)}` : 'Neplătit';
  return h('span', { class: `g-eticheta g-nowrap ${CULOARE_STARE[x.stare]}` }, text);
}
// 💵 plătit în plus: se scade singur din luna următoare, după reducere (server/gradinita-hrana.js, registruCredit)
const PLUS_TEXT = 'Ce a plătit o familie în plus într-o lună închisă se scade singur din luna următoare.';
const creditText = (x) => (x.credit ? h('div', { class: 'g-mic g-nowrap' }, `după −${lei(x.credit)} plătit în plus`) : null);
const restText = (x) => (x.plus ? `plătit în plus ${lei(x.plus)}` : x.rest ? lei(x.rest) : x.stare === 'platit' ? lei(0) : '—');
const platiText = (x) => (x.plati || []).map((p) => `${dataRo(p.zi)} ${p.metoda_text} ${b2(p.suma)}${p.document ? ` nr. ${p.document}` : ''}`).join('; ');
/** Celula „Plătit”: starea și butonul spre plățile copilului. */
const platitCelula = (x, luna, poate) => h('span', { class: 'g-platit' }, stareaPlatii(x), ' ',
  h('button', { class: 'g-btn alb mic g-nowrap', type: 'button', 'aria-label': `Plățile, ${x.copil}`, onclick: () => platiDialog(x, luna, poate) }, poate ? '💵 Plățile' : '💵 Vezi plățile'));
/** Totalurile unei luni închise: de încasat, încasat, rest. */
const totalPlati = (t1) => h('p', {}, h('b', {}, `${t1.copii} copii · de încasat ${lei(t1.de_plata)} · încasat ${lei(t1.incasat)} · rest ${lei(t1.rest || 0)}`),
  h('span', { class: 'g-mic' }, ` (${t1.platite} plătite, ${t1.partiale || 0} parțial, ${t1.neplatite || 0} neplătite${t1.plus ? `; plătit în plus ${lei(t1.plus)}` : ''})`));

function platiDialog(x, luna, poate) {
  const err = h('div');
  const sterge = async (p, buton) => {
    if (!confirm(`Ștergeți plata de ${lei(p.suma)} din ${dataRo(p.zi)}? Ștergerea rămâne în jurnalul de activitate.${p.chitanta ? ` Chitanța ${p.chitanta.serie} nr. ${p.chitanta.nr} se anulează (numărul ei nu se mai folosește).` : ''}`)) return;
    buton.disabled = true;
    try { await api.del(`${B}/${stare.org.id}/hrana/plati/${p.id}`); dl.close(); deAratat = '✓ Plata e ștearsă.'; await hranaPagina(luna); } catch (ex) { err.replaceChildren(eroare(ex.message)); buton.disabled = false; }
  };
  const lista = x.plati?.length
    ? h('ul', { class: 'g-lista g-plati' }, ...x.plati.map((p) => h('li', { class: 'g-rand' },
      h('span', {}, h('b', {}, lei(p.suma)), ` · ${dataRo(p.zi)} · ${p.metoda_text}${p.document ? ` · nr. ${p.document}` : ''}`,
        p.nota || p.de ? h('div', { class: 'g-mic' }, [p.nota, p.de ? `trecută de ${p.de}` : ''].filter(Boolean).join(' · ')) : null),
      h('span', { class: 'g-spatiu' }),
      chit && (p.chitanta || poate) ? h('button', { class: 'g-btn alb mic g-nowrap', type: 'button', onclick: (e) => chitanta(p, x, luna, e.currentTarget, err, dl) }, p.chitanta ? `🧾 ${p.chitanta.serie} ${p.chitanta.nr}` : '🧾 Chitanță') : null,
      poate ? h('button', { class: 'g-btn alb mic', type: 'button', 'aria-label': `Șterge plata de ${lei(p.suma)} din ${dataRo(p.zi)}`, onclick: (e) => sterge(p, e.currentTarget) }, '🗑️') : null)))
    : h('p', { class: 'g-muted' }, 'Nicio plată trecută încă.');
  const f = poate ? h('form', { class: 'g-form' },
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Suma (lei)', h('input', { name: 'suma', inputmode: 'decimal', required: true, value: x.rest ? leiIntrare(x.rest) : '', placeholder: '650' })),
      h('label', {}, 'Ziua plății', h('input', { name: 'zi', type: 'date', required: true, value: aziRo(), max: aziRo() }))),
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Cum s-a plătit', h('select', { name: 'metoda' }, ...Object.entries(METODE).map(([k, n]) => h('option', { value: k }, n)))),
      h('label', {}, 'Nr. chitanței sau al facturii (opțional)', h('input', { name: 'document', maxLength: 40, placeholder: 'De exemplu 0123' }))),
    h('label', {}, 'O notă (opțional; o vedeți doar dumneavoastră)', h('input', { name: 'nota', maxLength: 200, placeholder: 'De exemplu: a plătit bunica' }))) : null;
  const dl = dialog(`💵 Plățile: ${x.copil}`,
    h('p', {}, `${numeLuna(luna)}: de plată `, h('b', {}, lei(Math.max(0, x.de_plata))), ` · plătit ${lei(x.platit_suma)} · `, h('b', {}, x.plus ? `plătit în plus ${lei(x.plus)}` : `rest ${lei(x.rest)}`)),
    x.plus ? h('p', { class: 'g-mic' }, 'Suma plătită în plus se scade singură din luna următoare.') : null,
    lista,
    f ? h('h3', {}, '+ O plată primită') : null, f, err,
    f ? btn('💾 Trece plata', async () => {
      if (!f.reportValidity()) return;
      try {
        await api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/plati/${x.copil_id}`, Object.fromEntries(new FormData(f)));
        dl.close();
        deAratat = `✓ Plata e trecută la ${x.copil}.`;
        await hranaPagina(luna);
      } catch (ex) { err.replaceChildren(eroare(ex.message)); }
    }) : null,
    h('p', { class: 'g-mic' }, chit
      ? 'Evidența plăților e pentru dumneavoastră și pentru familie (o vede pe pagina ei). Pentru o chitanță pe hârtie, apăsați „🧾 Chitanță” lângă plată: primește seria și numărul următor, se tipărește în două exemplare și o semnați. Factura o emiteți ca până acum.'
      : 'Evidența plăților e doar pentru dumneavoastră și pentru familie (o vede pe pagina ei). Nu este chitanță: chitanța sau factura o emiteți cum o emiteți și acum.'));
}

// ---------------------------------------------------------------- 🧾 chitanța tipărită (grădinița privată și after-school)
// Serverul dă seria și numărul (o singură dată pe plată), suma în litere și datele centrului; aici doar o arătăm de tipărit:
// două exemplare pe o foaie A4 (pentru familie și pentru centru), cu locul pentru semnătură și ștampilă.
async function chitanta(p, x, luna, buton, err, dl) {
  if (!p.chitanta && !confirm(`Emiteți chitanța pentru plata de ${lei(p.suma)} din ${dataRo(p.zi)}? Primește seria ${chit.serie} și numărul ${chit.urmator}; numărul nu se mai poate refolosi.`)) return;
  buton.disabled = true;
  try {
    const c = p.chitanta ? await api.get(`${B}/${stare.org.id}/hrana/plati/${p.id}/chitanta`) : await api.post(`${B}/${stare.org.id}/hrana/plati/${p.id}/chitanta`);
    dl.close();
    chitantaTipar(c, luna);
  } catch (ex) { err.replaceChildren(eroare(ex.message)); buton.disabled = false; }
}
function chitantaTipar(c, luna) {
  const exemplar = (pentru) => h('section', { class: 'g-chitanta' },
    h('div', { class: 'g-chitanta-cap' },
      h('div', {}, h('b', {}, c.centru), c.cui ? h('div', {}, `CUI: ${c.cui}`) : null, c.sediu ? h('div', {}, `Sediul: ${c.sediu}`) : null),
      h('div', { class: 'g-chitanta-nr' }, h('b', {}, 'CHITANȚĂ'), h('div', {}, `Seria ${c.serie} nr. ${c.nr}`), h('div', {}, `Data: ${dataRo(c.zi)}`))),
    h('p', {}, 'Am primit de la ', h('b', {}, c.de_la)),
    h('p', {}, 'suma de ', h('b', {}, lei(c.suma)), ', adică ', h('b', {}, c.suma_litere), '.'),
    h('p', {}, `Reprezentând: ${c.reprezentand}.`),
    h('p', {}, `Modul de plată: ${c.metoda_text.toLowerCase()}.`),
    h('div', { class: 'g-chitanta-semn' }, h('span', {}, `Am primit, ${c.primit_de || '…………………………'}`), h('span', {}, 'Semnătura și ștampila ……………………')),
    h('p', { class: 'g-mic g-chitanta-ex' }, pentru));
  window.scrollTo(0, 0); // vederea de tipărit pornește de sus (← Înapoi și 🖨️ Tipărește)
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => hranaPagina(luna), 'alb'), btn('🖨️ Tipărește', () => print())),
    c.anulata ? h('p', { class: 'g-alerta' }, 'Chitanța aceasta e anulată (plata a fost ștearsă).') : null,
    h('p', { class: 'g-mic nu-tipari' }, t('Se tipărește pe o foaie A4, în două exemplare: unul pentru familie, unul rămâne la grădiniță. Semnați și ștampilați amândouă. Datele grădiniței (denumirea, CUI-ul, sediul) și seria le schimbați la „🧾 Chitanțele”.')),
    h('div', { class: 'g-chitante' }, exemplar('Exemplarul pentru familie'), h('div', { class: 'g-chitanta-taie', 'aria-hidden': 'true' }, '✂'), exemplar(t('Exemplarul grădiniței')))));
}

/** 🧾 Setările chitanțelor: seria, datele centrului de pe chitanță, primul număr. Directorul și contabilitatea le schimbă. */
function chitanteCard(poate, incearca) {
  if (!chit) return null;
  const f = h('form', { class: 'g-form' },
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Seria (1–8 litere sau cifre)', h('input', { name: 'serie', maxLength: 8, value: chit.serie, required: true, disabled: !poate, autocapitalize: 'characters' })),
      h('label', {}, 'Primul număr al seriei', h('input', { name: 'start', type: 'number', min: 1, max: 9999999, value: chit.start, disabled: !poate }))),
    h('label', {}, 'Denumirea de pe chitanță (gol: numele din aplicație)', h('input', { name: 'denumire', maxLength: 120, value: chit.denumire, placeholder: stare.org.name, disabled: !poate })),
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Codul fiscal (CUI)', h('input', { name: 'cui', maxLength: 14, value: chit.cui, placeholder: 'RO12345678', disabled: !poate })),
      h('label', {}, 'Sediul', h('input', { name: 'sediu', maxLength: 160, value: chit.sediu, placeholder: 'Localitatea, strada, numărul', disabled: !poate }))),
    poate ? h('button', { class: 'g-btn alb', type: 'submit' }, '💾 Salvează') : null);
  f.onsubmit = (e) => { e.preventDefault(); incearca(() => api.put(`${B}/${stare.org.id}/hrana/chitante/setari`, Object.fromEntries(new FormData(f))), '✓ Setările chitanțelor sunt salvate.'); };
  return h('details', { class: 'g-card nu-tipari' }, h('summary', {}, h('b', {}, `🧾 Chitanțele (${chit.emise})`)),
    h('p', { class: 'g-mic' }, t(`Următoarea chitanță: seria ${chit.serie} nr. ${chit.urmator}. Chitanța se face din „💵 Plățile” copilului, lângă plata primită. Numerele merg la rând; o plată ștearsă își anulează chitanța, iar numărul ei nu se refolosește. Verificați cu contabilul dacă grădinița poate folosi chitanțe tipărite din aplicație (de exemplu, dacă nu are casă de marcat).`)),
    f);
}

// ---------------------------------------------------------------- 📚 opționalele (after-school și grădinița privată)
// Numele, descrierea (o văd părinții), prețul pe lună, orarul, cine îl ține, pentru cine. Copiii se înscriu din rândul lor (✏️).
function formularOptional(A, c = {}) {
  return h('form', { class: 'g-form' },
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Opționalul', h('input', { name: 'nume', maxLength: 60, required: true, value: c.nume || '', placeholder: A ? 'Engleză, șah, robotică, dans…' : 'Engleză, dans, înot, teatru…' })),
      h('label', {}, 'Prețul pe lună (lei)', h('input', { name: 'pret', inputmode: 'decimal', required: true, value: c.id ? leiIntrare(c.pret) : '', placeholder: '150' }))),
    h('label', {}, 'Descrierea, pe scurt (o văd părinții)', h('textarea', { name: 'descriere', rows: 2, maxLength: 300, placeholder: 'De exemplu: engleză prin joc și cântece, în grupe de cel mult 8 copii.' }, c.descriere || '')),
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Orarul', h('input', { name: 'orar', maxLength: 80, value: c.orar || '', placeholder: 'Marți și joi, 16:00–16:45' })),
      h('label', {}, 'Cine îl ține (numele)', h('input', { name: 'profesor', maxLength: 60, value: c.profesor || '', placeholder: 'De exemplu Ana Pop' })),
      h('label', {}, A ? 'Pentru clasele' : 'Pentru vârsta', h('input', { name: 'varsta', maxLength: 60, value: c.varsta || '', placeholder: A ? 'CP – clasa a II-a' : '4–6 ani' }))));
}
const detaliiOptional = (c) => [c.orar ? `🕒 ${c.orar}` : '', c.profesor ? `cu ${c.profesor}` : '', c.varsta ? `pentru ${c.varsta}` : ''].filter(Boolean).join(' · ');
function optionaleCard(r, { luna, poate, A }) {
  const err = h('div');
  const f = formularOptional(A);
  f.append(h('button', { class: 'g-btn alb', type: 'submit' }, '+ Adaugă opționalul'));
  f.onsubmit = async (e) => {
    e.preventDefault();
    try { await api.post(`${B}/${stare.org.id}/cluburi`, Object.fromEntries(new FormData(f))); deAratat = '✓ Opționalul e adăugat. Înscrieți copiii cu ✏️, în rândul lor.'; await hranaPagina(luna); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
  };
  const schimba = (c) => {
    const e2 = h('div');
    const fs = formularOptional(A, c);
    const dl = dialog(`✏️ ${c.nume}`, fs, e2, btn('💾 Salvează', async () => {
      if (!fs.reportValidity()) return;
      try { await api.put(`${B}/${stare.org.id}/cluburi/${c.id}`, Object.fromEntries(new FormData(fs))); dl.close(); deAratat = '✓ Opționalul e salvat.'; await hranaPagina(luna); } catch (ex) { e2.replaceChildren(eroare(ex.message)); }
    }), h('p', { class: 'g-mic' }, 'Prețul nou intră în lunile de acum înainte; lunile închise rămân cum au fost.'));
  };
  const scoate = async (c) => {
    if (!confirm(`Scoateți opționalul ${c.nume}? Copiii înscriși nu-l mai plătesc de acum; lunile închise rămân cum au fost.`)) return;
    try { await api.del(`${B}/${stare.org.id}/cluburi/${c.id}`); deAratat = '✓ Opționalul e scos.'; await hranaPagina(luna); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
  };
  return h('details', { class: 'g-card nu-tipari', open: !r.cluburi.length && r.setari.salvate }, h('summary', {}, h('b', {}, `📚 Opționalele (${r.cluburi.length})`)),
    h('p', { class: 'g-mic' }, `Activitățile cu preț separat pe lună. Copiii se înscriu din rândul lor, cu ✏️ (nimic nu se bifează singur). Părinții văd pe pagina lor opționalele copilului, cu descrierea, orarul și prețul, și, separat, celelalte opționale ${A ? 'ale after-school-ului' : 'ale grădiniței'}.`),
    r.cluburi.length ? h('div', { class: 'g-lista' }, ...r.cluburi.map((c) => h('article', { class: 'g-optional' },
      h('div', { class: 'g-rand' }, h('b', {}, c.nume), h('span', {}, `${lei(c.pret)} pe lună`), h('span', { class: 'g-eticheta' }, `${c.copii} ${c.copii === 1 ? 'copil' : 'copii'}`)),
      detaliiOptional(c) ? h('p', { class: 'g-mic' }, detaliiOptional(c)) : null,
      c.descriere ? h('p', { class: 'g-text' }, c.descriere) : null,
      h('div', { class: 'g-rand' },
        btn('👥 Copiii înscriși', () => grupaOptional(c, luna), 'alb mic'),
        poate ? btn('✏️ Schimbă', () => schimba(c), 'alb mic') : null,
        poate ? btn('Scoate', () => scoate(c), 'alb mic') : null)))) : null,
    poate ? h('h3', {}, '+ Un opțional nou') : null, poate ? f : null, err);
}
/** 👥 Copiii unui opțional (de văzut și de tipărit): numele, grupa, clasa. */
async function grupaOptional(c, luna) {
  const r = await api.get(`${B}/${stare.org.id}/cluburi/${c.id}/copii`);
  const x = r.club;
  window.scrollTo(0, 0); // vederea de tipărit pornește de sus (butoanele ← Înapoi și 🖨️ Tipărește), nu de unde era pagina
  app.replaceChildren(h('main', { class: 'g-pagina g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => hranaPagina(luna), 'alb'), btn('🖨️ Tipărește', () => print())),
    card(`📚 ${x.nume}`,
      h('p', {}, `${stare.org.name} · ${r.copii.length} ${r.copii.length === 1 ? 'copil înscris' : 'copii înscriși'}`),
      detaliiOptional(x) ? h('p', { class: 'g-mic' }, detaliiOptional(x)) : null,
      x.descriere ? h('p', { class: 'g-text' }, x.descriere) : null,
      r.copii.length
        ? h('table', { class: 'g-tabel' }, h('thead', {}, h('tr', {}, h('th', {}, 'Nr.'), h('th', {}, 'Copilul'), h('th', {}, 'Grupa'), r.copii.some((k) => k.clasa_text) ? h('th', {}, 'Clasa') : null)),
          h('tbody', {}, ...r.copii.map((k, i) => h('tr', {}, h('td', { 'data-e': 'Nr.' }, String(i + 1)), h('td', { class: 'g-cap' }, k.copil), h('td', { 'data-e': 'Grupa' }, k.grupa), r.copii.some((z) => z.clasa_text) ? h('td', { 'data-e': 'Clasa' }, k.clasa_text) : null))))
        : h('p', { class: 'g-muted' }, 'Niciun copil înscris încă. Copiii se înscriu la plata lunii, cu ✏️ în rândul lor.'))));
}

// ---------------------------------------------------------------- 💳 încasările after-school-ului și 💰 situația lunară la grădinița privată
// Același calcul: taxa (abonamentul) pe programul copilului, masa pe zile (cu reportul absențelor), opționalele, reducerea
// pentru frați (doar after-school, din abonament) și reducerea în procente. Exportul pentru facturare îl face serverul (CSV).
const COLOANA_AS = { complet: 'normal', scurt: 'prelungit', teme: 'saptamanal' }; // ca pe server (gradinita-hrana.js)
function incasariPagina(r, { luna, poate, deSchimbat, loc, incearca, fReg, fLib, A }) {
  const s = r.setari;
  const inchisa = !!r.inchisa;
  const ant = LUNI[Number(r.anterioara.slice(5)) - 1];
  const TAXA = A ? 'Abonament' : 'Taxa';
  // coloanele goale pentru toată luna (fără report, fără frați, fără reduceri) nu apar: tabelul încape pe ecran, cu plățile
  const are = (k) => r.randuri.some((x) => x[k]);
  const REP = are('report_zile');
  const FR = A && are('frati');
  const RED = are('scutire');
  const CR = are('credit'); // 💵 plătit în plus luna trecută
  const coloane = ['Copilul', 'Grupa', 'Programul', TAXA, 'Masa', REP ? `Report din ${ant}` : null, 'Opționale', FR ? 'Frați' : null, RED ? 'Reducere' : null, CR ? 'Plătit în plus' : null, 'De plată', inchisa ? 'Plătit' : null, inchisa ? 'Rest' : null].filter(Boolean);
  const td = (nume, ...c) => h('td', { 'data-e': nume }, ...c);
  function copilDialog(x) {
    const err = h('div');
    const programe = Object.entries(r.programe);
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Programul', h('select', { name: 'program' },
        ...(A ? [] : [h('option', { value: '', selected: !x.program_ales }, `Ca grupa (${(r.programe[x.program_grupa] || '').toLowerCase()})`)]),
        ...programe.map(([k, n]) => h('option', { value: k, selected: A ? x.program === k : x.program_ales === k }, n)))),
      r.cluburi.length
        ? h('fieldset', { class: 'g-bife' }, h('legend', {}, 'Opționalele (pe lună)'), ...r.cluburi.map((c) => h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', name: 'club', value: c.id, checked: (x.cluburi_id || []).includes(c.id) }), ` ${c.nume} · ${lei(c.pret)}${c.orar ? ` · ${c.orar}` : ''}`)))
        : h('p', { class: 'g-mic' }, 'Nu aveți încă opționale. Le adăugați pe pagină, la „📚 Opționalele”.'),
      A ? h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', name: 'frate', checked: x.frate }), ` Are un frate sau o soră înscris(ă) la after-school (reducerea pentru frați: ${s.reducere_frati || 0}% din abonament)`) : null,
      h('label', {}, 'Reducere (%), pentru tot', h('input', { name: 'scutire', type: 'number', min: 0, max: 100, value: x.scutire || '' })),
      h('label', {}, 'Pe factură, pe numele (părintele care plătește; gol: „Familia copilului”)', h('input', { name: 'platitor', maxLength: 80, value: x.platitor, placeholder: 'De exemplu Maria Popescu' })));
    const dl = dialog(`✏️ ${x.copil}`, f, err,
      btn('💾 Salvează', async () => {
        const d = new FormData(f);
        try {
          await api.put(`${B}/${stare.org.id}/hrana/copii/${x.copil_id}`, { program: d.get('program'), cluburi: d.getAll('club').map(Number), ...(A ? { frate: d.get('frate') === 'on' } : {}), scutire: Number(d.get('scutire')) || 0, platitor: d.get('platitor') });
          dl.close();
          deAratat = `✓ Salvat: ${x.copil}.`;
          incasariReia(luna);
        } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }));
  }
  const randuri = r.randuri.map((x) => h('tr', {},
    h('td', { class: 'g-cap' }, x.copil),
    td('Grupa', x.grupa),
    td('Programul', x.program_text || '—', ' ', deSchimbat ? h('button', { class: 'g-btn alb mic', type: 'button', 'aria-label': `Schimbă programul și opționalele, ${x.copil}`, onclick: () => copilDialog(x) }, '✏️') : null),
    td(TAXA, x.taxa ? h('span', { class: 'g-nowrap' }, lei(x.taxa)) : '—'),
    td('Masa', x.tarif
      ? h('span', {}, h('span', { class: 'g-nowrap' }, lei(x.brut)), h('div', { class: 'g-mic g-nowrap' }, deSchimbat
        ? h('input', { class: 'g-mic-in', type: 'number', min: 0, max: 23, value: x.zile, 'aria-label': `Zile, ${x.copil}`, title: 'De exemplu, pentru un copil venit la mijlocul lunii', onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/luna/${luna}/corectie/${x.copil_id}`, { zile: e.target.value === String(r.zile) ? null : e.target.value })) })
        : String(x.zile), ` zile × ${lei(x.tarif)}`, x.corectat ? h('span', { title: x.corectie_nota }, ' ✏️') : null))
      : '—'),
    REP ? td(`Report din ${ant}`, x.report_zile ? `${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} · −${lei(x.report_bani)}` : '—') : null,
    td('Opționale', x.cluburi ? h('span', {}, h('span', { class: 'g-nowrap' }, lei(x.cluburi)), h('div', { class: 'g-mic' }, x.cluburi_text)) : '—'),
    FR ? td('Frați', x.frati ? `−${lei(x.frati)}` : '—') : null,
    RED ? td('Reducere', x.scutire ? `${x.scutire}%` : '—') : null,
    CR ? td('Plătit în plus', x.credit ? h('span', { class: 'g-nowrap', title: 'Plătit în plus luna trecută' }, `−${lei(x.credit)}`) : '—') : null,
    td('De plată', h('b', { class: 'g-nowrap' }, x.de_plata < 0 ? `0 (în avans ${lei(-x.de_plata)})` : lei(x.de_plata))),
    inchisa ? td('Plătit', platitCelula(x, luna, poate)) : null,
    inchisa ? td('Rest', h('span', { class: 'g-nowrap' }, restText(x))) : null));
  const csv = () => descarca([['Copilul', 'Grupa', 'Programul', A ? 'Abonament' : 'Taxa', 'Zile', 'Masa/zi', 'Masa', 'Zile reportate', 'Report (lei)', 'Opționale', 'Opționale (lei)', ...(A ? ['Reducere frați (lei)'] : []), 'Reducere %', 'Plătit în plus luna trecută (lei)', 'De plată', ...(inchisa ? ['Plătit (lei)', 'Rest (lei)', 'Starea', 'Plățile'] : [])],
    ...r.randuri.map((x) => [x.copil, x.grupa, x.program_text, b2(x.taxa), x.zile, b2(x.tarif), b2(x.brut), x.report_zile, b2(x.report_bani), x.cluburi_text, b2(x.cluburi), ...(A ? [b2(x.frati)] : []), x.scutire, x.credit ? `-${b2(x.credit)}` : b2(0), b2(x.de_plata),
      ...(inchisa ? [b2(x.platit_suma), x.plus ? `-${b2(x.plus)}` : b2(x.rest), x.stare_text, platiText(x)] : [])])], `${A ? 'incasari' : 'plata'}-${luna}.csv`);
  const t1 = r.totaluri;
  const cine = A ? 'after-school' : 'grădiniță';
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, A ? '💳 Încasările' : '💰 Situația lunară de plată')),
    card(null,
      h('div', { class: 'g-rand nu-tipari' }, btn('◀', () => incasariReia(lunaPlus(luna, -1)), 'alb mic'), h('b', {}, numeLuna(luna)),
        luna <= r.luna_curenta ? btn('▶', () => incasariReia(lunaPlus(luna, 1)), 'alb mic') : null, h('span', { class: 'g-spatiu' }),
        btn('🖨️ Tipărește', () => print(), 'alb mic'), btn('⬇️ Pentru Excel', csv, 'alb mic'),
        r.randuri.length ? h('a', { class: 'g-btn alb mic', href: `/api${B}/${stare.org.id}/hrana/luna/${luna}/facturare.csv`, download: `facturare-${luna}.csv` }, '🧾 Pentru facturare (SmartBill, Oblio)') : null,
        inchisa ? btn('🎟️ Biletele de plată', () => bileteHrana(r), 'alb mic') : null),
      inchisa
        ? h('p', { class: 'g-eticheta verde' }, `🔒 Luna închisă de ${r.inchisa.de || cine} (${r.inchisa.la.slice(0, 10).split('-').reverse().join('.')}). Părinții văd suma și plățile pe pagina lor.`)
        : h('p', { class: 'g-eticheta galben' }, '📝 Calcul de lucru: părinții nu văd nimic până nu închideți luna.'),
      r.fara_tarif ? nota(A ? 'Puneți întâi prețurile programelor, mai jos, la „⚙️ Prețurile și regulile”.' : 'Puneți întâi taxa lunară și tariful mesei pe zi, mai jos, la „⚙️ Regulile plății”.') : null,
      h('p', { class: 'g-mic' }, A
        ? `Se plătește în avans: abonamentul programului, plus masa (${r.zile} zile de after-school în ${numeLuna(luna)} × prețul pe zi), minus zilele de absență din ${numeLuna(r.anterioara)}, plus opționalele. Reducerea pentru frați (${s.reducere_frati || 0}%) se scade din abonament; reducerea în procente se aplică la tot. ${r.regula_text} ${PLUS_TEXT}${deSchimbat ? ' Programul, opționalele și fratele le schimbați cu ✏️.' : ''}`
        : `Se plătește în avans: taxa lunară a programului plus masa (${r.zile} zile de grădiniță în ${numeLuna(luna)} × tariful pe zi), minus zilele de absență din ${numeLuna(r.anterioara)}, plus opționalele; reducerea (procent) se aplică la tot. ${r.regula_text} ${PLUS_TEXT}${deSchimbat ? ' Programul copilului și opționalele le schimbați cu ✏️.' : ''}`),
      inchisa ? totalPlati(t1) : h('p', {}, h('b', {}, `${t1.copii} copii · de plată ${lei(t1.de_plata)}`), t1.report ? ` · reportat ${lei(t1.report)}` : '', t1.credit ? ` · plătit în plus scăzut ${lei(t1.credit)}` : ''),
      loc,
      r.randuri.length
        ? h('div', { class: 'g-scroll g-tipar-lat' }, h('table', { class: 'g-tabel g-strans' }, h('thead', {}, h('tr', {}, ...coloane.map((c) => h('th', {}, c)))), h('tbody', {}, ...randuri)))
        : null,
      h('p', { class: 'g-mic' }, `Tabel de lucru, după prețurile puse de dumneavoastră. Nu este factură: facturile le emite programul de facturare, din fișierul „🧾 Pentru facturare”. Plata o primiți cum ați stabilit (${A ? 'la recepție' : 'la secretariat'}, prin bancă); plățile trecute la „💵 Plățile” sunt pentru evidența dumneavoastră și a familiei, iar de acolo tipăriți și chitanța unei plăți (🧾).`),
      poate
        ? h('div', { class: 'g-rand nu-tipari' }, inchisa
          ? btn('🔓 Redeschide luna', () => confirm('Redeschideți luna? Părinții nu mai văd suma până o închideți din nou.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/redeschide`)), 'alb')
          : r.randuri.length ? btn(`🔒 Închide luna (${numeLuna(luna)})`, () => confirm('Închideți luna? Sumele ajung pe pagina părinților, iar calculul nu se mai schimbă până la o redeschidere.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/inchide`, {}), '✓ Luna e închisă.')) : null)
        : null),
    optionaleCard(r, { luna, poate, A }),
    chitanteCard(poate, incearca),
    h('details', { class: 'g-card nu-tipari', open: !s.salvate }, h('summary', {}, h('b', {}, A ? '⚙️ Prețurile și regulile' : '⚙️ Regulile plății')), h('p', { class: 'g-mic' }, A ? 'Le stabiliți dumneavoastră (ca în contractul cu familiile). Un program fără masă are masa goală. Puteți schimba oricând; lunile închise rămân cum au fost.' : 'Le stabiliți dumneavoastră (ca în contractul cu familiile). Le treceți aici ca să facă aplicația calculul; puteți schimba oricând (lunile închise rămân cum au fost).'), fReg),
    h('details', { class: 'g-card nu-tipari' }, h('summary', {}, h('b', {}, `📅 Zile libere în ${numeLuna(luna)} (${r.libere.length})`)),
      h('p', { class: 'g-mic' }, A ? 'Vacanțele, sărbătorile legale și zilele în care after-school-ul e închis nu intră la masă.' : 'Vacanțele, sărbătorile legale și zilele în care grădinița e închisă nu se plătesc și nu se gătesc.'),
      r.libere.length ? h('ul', { class: 'g-lista' }, ...r.libere.map((z) => h('li', {}, `${data(z.zi)}${z.motiv ? ` · ${z.motiv}` : ''} `, btn('Scoate', () => incearca(() => api.post(`${B}/${stare.org.id}/hrana/zile-libere`, { zi: z.zi, sterge: true })), 'alb mic')))) : null,
      fLib));
}
const incasariReia = (luna) => hranaPagina(luna).catch((e) => pagina(card(null, eroare(e.message), link('← Prima pagină', B))));

/** Biletele lunii, de tipărit și împărțit familiilor (după închiderea lunii). */
function bileteHrana(r) {
  const s = r.setari;
  window.scrollTo(0, 0); // vederea de tipărit pornește de sus (butoanele ← Înapoi și 🖨️ Tipărește), nu de unde era pagina
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => hranaPagina(r.luna), 'alb'), btn('🖨️ Tipărește', () => print())),
    h('div', { class: 'g-bilete' }, ...r.randuri.map((x) => h('div', { class: 'g-bilet' },
      h('b', {}, `${t('🧸')} ${stare.org.name}`),
      h('span', {}, `${r.privat ? 'De plată' : 'Contribuția pentru hrană'} · ${numeLuna(r.luna)}`),
      h('p', {}, h('b', {}, x.copil), ` · ${x.grupa}`),
      x.program_text && (r.as || x.taxa) ? h('p', { class: 'g-mic' }, `${x.program_text}: ${lei(x.taxa)}`) : null, // 🎒 after-school (și programul la privată)
      !r.privat || x.brut ? h('p', { class: 'g-mic' }, `${r.privat ? 'Masa: ' : ''}${x.zile} zile × ${lei(x.tarif)} = ${lei(x.brut)}`) : null,
      x.report_zile ? h('p', { class: 'g-mic' }, `Minus ${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} de absență din ${numeLuna(r.anterioara)}: −${lei(x.report_bani)}`) : null,
      x.taxa && !x.program_text ? h('p', { class: 'g-mic' }, `Taxa lunară: ${lei(x.taxa)}`) : null,
      x.frati ? h('p', { class: 'g-mic' }, `Reducerea pentru frați: −${lei(x.frati)}`) : null,
      ...(x.optionale || []).map((o) => h('p', { class: 'g-mic' }, `${o.grup ? o.nume : `Opțional ${o.nume}`}: ${lei(o.pret)}`)),
      x.scutire ? h('p', { class: 'g-mic' }, `${r.privat ? 'Reducere' : 'Scutire'}: ${x.scutire}% (−${lei(x.reducere || 0)})`) : null,
      x.credit ? h('p', { class: 'g-mic' }, `Plătit în plus luna trecută: −${lei(x.credit)}`) : null,
      h('p', {}, 'De plată: ', h('b', {}, x.de_plata < 0 ? '0 lei' : lei(x.de_plata))),
      x.credit_ramas ? h('p', { class: 'g-mic' }, `Din plata în plus rămân ${lei(x.credit_ramas)} pentru luna următoare.`) : null,
      x.platit_suma ? h('p', { class: 'g-mic' }, `Plătit până acum: ${lei(x.platit_suma)} · ${x.plus ? `plătit în plus ${lei(x.plus)}` : `rest ${lei(x.rest)}`}`) : null,
      s.nota ? h('span', { class: 'g-mic' }, s.nota) : null)))));
}
