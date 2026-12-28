// 💰 Plata lunii în portalul centrelor (încărcat la nevoie din portal.js): „Hrana pe lună” și „Situația lunară de plată”
// la grădiniță, „💳 Încasările” la after-school (același calcul pe server: server/gradinita-hrana.js), biletele de plată.
// Uneltele portalului (pagina, butoanele, dialogul, cuvintele after-school-ului) vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, app, t, LUNI, data, lei, numeLuna, lunaPlus, pagina, card, nota, eroare, btn, link, dialog, mesaj;

// ---------------------------------------------------------------- 💰 hrana pe lună (contribuția părinților)
export async function hranaPagina(luna, u) {
  if (u) ({ stare, B, app, t, LUNI, data, lei, numeLuna, lunaPlus, pagina, card, nota, eroare, btn, link, dialog, mesaj } = u);
  luna = luna || stare.info.zi.slice(0, 7);
  const r = await api.get(`${B}/${stare.org.id}/hrana/luna/${luna}`);
  const poate = r.poate_modifica;
  const s = r.setari;
  const loc = h('div');
  const reincarca = () => hranaPagina(luna);
  const incearca = async (fn, ok) => { try { await fn(); if (ok) mesaj(loc, ok); await reincarca(); } catch (e) { mesaj(loc, e.message, false); } };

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
  if (A) return incasariPagina(r, { luna, poate, deSchimbat, loc, incearca, fReg, fLib });
  const coloane = ['Copilul', 'Grupa', 'Zile', 'Tarif/zi', P ? 'Masa' : 'Suma lunii', `Report din ${LUNI[Number(r.anterioara.slice(5)) - 1]}`, P ? 'Taxa' : null, P ? 'Reducere' : 'Scutire', 'De plată', inchisa ? 'Plătit' : null].filter(Boolean);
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
    h('td', e(7), h('b', {}, x.de_plata < 0 ? `0 (în avans ${lei(-x.de_plata)})` : lei(x.de_plata))),
    inchisa ? h('td', e(8), poate
      ? h('input', { type: 'checkbox', checked: x.platit, 'aria-label': `Plătit, ${x.copil}`, onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/luna/${luna}/platit/${x.copil_id}`, { platit: e.target.checked })) })
      : x.platit ? '✓' : '—') : null));
  const csv = () => {
    const rows = [['Copilul', 'Grupa', 'Zile', 'Tarif/zi', P ? 'Masa' : 'Suma lunii', 'Zile reportate', 'Report (lei)', ...(P ? ['Taxa (lei)'] : []), P ? 'Reducere %' : 'Scutire %', 'De plată', 'Plătit'],
      ...r.randuri.map((x) => [x.copil, x.grupa, x.zile, (x.tarif / 100).toFixed(2), (x.brut / 100).toFixed(2), x.report_zile, (x.report_bani / 100).toFixed(2), ...(P ? [(x.taxa / 100).toFixed(2)] : []), x.scutire, (x.de_plata / 100).toFixed(2), x.platit ? 'da' : ''])];
    const text = '\ufeff' + rows.map((x) => x.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })), download: `hrana-${luna}.csv` });
    document.body.append(a);
    a.click();
    a.remove();
  };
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
        ? `Se plătește în avans: taxa lunară a programului plus masa (${r.zile} zile de grădiniță în ${numeLuna(luna)} × tariful pe zi), minus zilele de absență din ${numeLuna(r.anterioara)}; reducerea (procent) se aplică la tot. ${r.regula_text}`
        : `Contribuția se plătește în avans: ${r.zile} zile de grădiniță în ${numeLuna(luna)} × tariful pe zi, minus zilele de absență din ${numeLuna(r.anterioara)}. ${r.regula_text} Programele fără tarif nu apar.`),
      h('p', {}, h('b', {}, `${tot.copii} copii · de plată ${lei(tot.de_plata)}`), tot.report ? ` · reportat ${lei(tot.report)}` : '', inchisa ? ` · ${tot.platite} plătite (${lei(tot.incasat)})` : ''),
      loc,
      r.randuri.length
        ? h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel' }, h('thead', {}, h('tr', {}, ...coloane.map((c) => h('th', {}, c)))), h('tbody', {}, ...randuri)))
        : null,
      h('p', { class: 'g-mic' }, 'Tabel de lucru, după regulile puse de grădiniță. Nu este chitanță și nu înlocuiește evidența contabilă. Plata se face cum ați stabilit (la casierie, prin bancă); bifa „Plătit” e doar pentru evidența dumneavoastră.'),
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
// ---------------------------------------------------------------- 💳 încasările after-school-ului (același calcul ca la grădinița privată)
// Abonamentul pe programul copilului (complet / scurt / doar teme), masa pe zile (cu reportul absențelor), opționalele,
// reducerea pentru frați (din abonament) și reducerea în procente. Exportul pentru facturare îl face serverul (CSV).
const COLOANA_AS = { complet: 'normal', scurt: 'prelungit', teme: 'saptamanal' }; // ca pe server (gradinita-hrana.js)
function incasariPagina(r, { luna, poate, deSchimbat, loc, incearca, fReg, fLib }) {
  const s = r.setari;
  const inchisa = !!r.inchisa;
  const ant = LUNI[Number(r.anterioara.slice(5)) - 1];
  const coloane = ['Copilul', 'Grupa', 'Programul', 'Abonament', 'Masa', `Report din ${ant}`, 'Opționale', 'Frați', 'Reducere', 'De plată', inchisa ? 'Plătit' : null].filter(Boolean);
  const td = (i, ...c) => h('td', { 'data-e': coloane[i] }, ...c);
  function copilDialog(x) {
    const err = h('div');
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Programul', h('select', { name: 'program' }, ...Object.entries(r.programe).map(([k, n]) => h('option', { value: k, selected: x.program === k }, n)))),
      r.cluburi.length
        ? h('fieldset', { class: 'g-bife' }, h('legend', {}, 'Opționalele (pe lună)'), ...r.cluburi.map((c) => h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', name: 'club', value: c.id, checked: x.cluburi_id.includes(c.id) }), ` ${c.nume} · ${lei(c.pret)}`)))
        : h('p', { class: 'g-mic' }, 'Nu aveți încă opționale. Le adăugați pe pagină, la „🎨 Opționalele”.'),
      h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', name: 'frate', checked: x.frate }), ` Are un frate sau o soră înscris(ă) la after-school (reducerea pentru frați: ${s.reducere_frati || 0}% din abonament)`),
      h('label', {}, 'Reducere (%), pentru tot', h('input', { name: 'scutire', type: 'number', min: 0, max: 100, value: x.scutire || '' })),
      h('label', {}, 'Pe factură, pe numele (părintele care plătește; gol: „Familia copilului”)', h('input', { name: 'platitor', maxLength: 80, value: x.platitor, placeholder: 'De exemplu Maria Popescu' })));
    const dl = dialog(`✏️ ${x.copil}`, f, err,
      btn('💾 Salvează', async () => {
        const d = new FormData(f);
        try {
          await api.put(`${B}/${stare.org.id}/hrana/copii/${x.copil_id}`, { program: d.get('program'), cluburi: d.getAll('club').map(Number), frate: d.get('frate') === 'on', scutire: Number(d.get('scutire')) || 0, platitor: d.get('platitor') });
          dl.close();
          incasariReia(luna);
        } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }));
  }
  const randuri = r.randuri.map((x) => h('tr', {},
    h('td', { class: 'g-cap' }, x.copil),
    td(1, x.grupa),
    td(2, h('span', { class: 'g-nowrap' }, x.program_text), ' ', deSchimbat ? h('button', { class: 'g-btn alb mic', type: 'button', 'aria-label': `Schimbă programul și opționalele, ${x.copil}`, onclick: () => copilDialog(x) }, '✏️') : null),
    td(3, x.taxa ? lei(x.taxa) : '—'),
    td(4, x.tarif
      ? h('span', { class: 'g-masa-luna' }, deSchimbat
        ? h('input', { class: 'g-mic-in', type: 'number', min: 0, max: 23, value: x.zile, 'aria-label': `Zile, ${x.copil}`, title: 'De exemplu, pentru un copil venit la mijlocul lunii', onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/luna/${luna}/corectie/${x.copil_id}`, { zile: e.target.value === String(r.zile) ? null : e.target.value })) })
        : String(x.zile), ` × ${lei(x.tarif)} = ${lei(x.brut)}`, x.corectat ? h('span', { class: 'g-mic', title: x.corectie_nota }, ' ✏️') : null)
      : '—'),
    td(5, x.report_zile ? `${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} · −${lei(x.report_bani)}` : '—'),
    td(6, x.cluburi ? h('span', {}, lei(x.cluburi), h('div', { class: 'g-mic' }, x.cluburi_text)) : '—'),
    td(7, x.frati ? `−${lei(x.frati)}` : '—'),
    td(8, x.scutire ? `${x.scutire}%` : '—'),
    td(9, h('b', {}, x.de_plata < 0 ? `0 (în avans ${lei(-x.de_plata)})` : lei(x.de_plata))),
    inchisa ? td(10, poate
      ? h('input', { type: 'checkbox', checked: x.platit, 'aria-label': `Plătit, ${x.copil}`, onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/luna/${luna}/platit/${x.copil_id}`, { platit: e.target.checked })) })
      : x.platit ? '✓' : '—') : null));
  const csv = () => {
    const b2 = (v) => (Number(v || 0) / 100).toFixed(2);
    const rows = [['Copilul', 'Grupa', 'Programul', 'Abonament', 'Zile', 'Masa/zi', 'Masa', 'Zile reportate', 'Report (lei)', 'Opționale', 'Opționale (lei)', 'Reducere frați (lei)', 'Reducere %', 'De plată', 'Plătit'],
      ...r.randuri.map((x) => [x.copil, x.grupa, x.program_text, b2(x.taxa), x.zile, b2(x.tarif), b2(x.brut), x.report_zile, b2(x.report_bani), x.cluburi_text, b2(x.cluburi), b2(x.frati), x.scutire, b2(x.de_plata), x.platit ? 'da' : ''])];
    const text = '\ufeff' + rows.map((x) => x.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })), download: `incasari-${luna}.csv` });
    document.body.append(a);
    a.click();
    a.remove();
  };
  // 🎨 opționalele: numele și prețul pe lună
  const errClub = h('div');
  const fClub = h('form', { class: 'g-form g-rand-form' },
    h('label', {}, 'Opționalul', h('input', { name: 'nume', maxLength: 60, required: true, placeholder: 'Engleză, șah, robotică, dans…' })),
    h('label', {}, 'Prețul pe lună (lei)', h('input', { name: 'pret', inputmode: 'decimal', required: true, placeholder: '150' })),
    h('button', { class: 'g-btn alb', type: 'submit' }, '+ Adaugă opționalul'));
  fClub.onsubmit = async (e) => {
    e.preventDefault();
    try { await api.post(`${B}/${stare.org.id}/cluburi`, Object.fromEntries(new FormData(fClub))); incasariReia(luna); } catch (ex) { errClub.replaceChildren(eroare(ex.message)); }
  };
  const t1 = r.totaluri;
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '💳 Încasările')),
    card(null,
      h('div', { class: 'g-rand nu-tipari' }, btn('◀', () => incasariReia(lunaPlus(luna, -1)), 'alb mic'), h('b', {}, numeLuna(luna)),
        luna <= r.luna_curenta ? btn('▶', () => incasariReia(lunaPlus(luna, 1)), 'alb mic') : null, h('span', { class: 'g-spatiu' }),
        btn('🖨️ Tipărește', () => print(), 'alb mic'), btn('⬇️ Pentru Excel', csv, 'alb mic'),
        r.randuri.length ? h('a', { class: 'g-btn alb mic', href: `/api${B}/${stare.org.id}/hrana/luna/${luna}/facturare.csv`, download: `facturare-${luna}.csv` }, '🧾 Pentru facturare (SmartBill, Oblio)') : null,
        inchisa ? btn('🎟️ Biletele de plată', () => bileteHrana(r), 'alb mic') : null),
      inchisa
        ? h('p', { class: 'g-eticheta verde' }, `🔒 Luna închisă de ${r.inchisa.de || 'after-school'} (${r.inchisa.la.slice(0, 10).split('-').reverse().join('.')}). Părinții văd suma pe pagina lor.`)
        : h('p', { class: 'g-eticheta galben' }, '📝 Calcul de lucru: părinții nu văd nimic până nu închideți luna.'),
      r.fara_tarif ? nota('Puneți întâi prețurile programelor, mai jos, la „⚙️ Prețurile și regulile”.') : null,
      h('p', { class: 'g-mic' }, `Se plătește în avans: abonamentul programului, plus masa (${r.zile} zile de after-school în ${numeLuna(luna)} × prețul pe zi), minus zilele de absență din ${numeLuna(r.anterioara)}, plus opționalele. Reducerea pentru frați (${s.reducere_frati || 0}%) se scade din abonament; reducerea în procente se aplică la tot. ${r.regula_text}${deSchimbat ? ' Programul, opționalele și fratele le schimbați cu ✏️.' : ''}`),
      h('p', {}, h('b', {}, `${t1.copii} copii · de plată ${lei(t1.de_plata)}`), t1.report ? ` · reportat ${lei(t1.report)}` : '', inchisa ? ` · ${t1.platite} plătite (${lei(t1.incasat)})` : ''),
      loc,
      r.randuri.length
        ? h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel' }, h('thead', {}, h('tr', {}, ...coloane.map((c) => h('th', {}, c)))), h('tbody', {}, ...randuri)))
        : null,
      h('p', { class: 'g-mic' }, 'Tabel de lucru, după prețurile puse de dumneavoastră. Nu este factură sau chitanță: facturile le emite programul de facturare, din fișierul „🧾 Pentru facturare”. Plata o primiți cum ați stabilit (la recepție, prin bancă); bifa „Plătit” e doar pentru evidența dumneavoastră.'),
      poate
        ? h('div', { class: 'g-rand nu-tipari' }, inchisa
          ? btn('🔓 Redeschide luna', () => confirm('Redeschideți luna? Părinții nu mai văd suma până o închideți din nou.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/redeschide`)), 'alb')
          : r.randuri.length ? btn(`🔒 Închide luna (${numeLuna(luna)})`, () => confirm('Închideți luna? Sumele ajung pe pagina părinților, iar calculul nu se mai schimbă până la o redeschidere.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/inchide`, {}), '✓ Luna e închisă.')) : null)
        : null),
    h('details', { class: 'g-card nu-tipari', open: !r.cluburi.length && s.salvate }, h('summary', {}, h('b', {}, `🎨 Opționalele (${r.cluburi.length})`)),
      h('p', { class: 'g-mic' }, 'Cluburile cu preț separat pe lună. Copiii se înscriu din rândul lor, cu ✏️. Un opțional scos nu mai intră în lunile de acum înainte; lunile închise rămân cum au fost.'),
      r.cluburi.length ? h('ul', { class: 'g-lista' }, ...r.cluburi.map((c) => h('li', {}, h('b', {}, c.nume), ` · ${lei(c.pret)} pe lună · ${c.copii} ${c.copii === 1 ? 'copil' : 'copii'} `,
        poate ? btn('Scoate', () => confirm(`Scoateți opționalul ${c.nume}? Copiii înscriși nu-l mai plătesc de acum.`) && incearca(() => api.del(`${B}/${stare.org.id}/cluburi/${c.id}`)), 'alb mic') : null))) : null,
      poate ? fClub : null, errClub),
    h('details', { class: 'g-card nu-tipari', open: !s.salvate }, h('summary', {}, h('b', {}, '⚙️ Prețurile și regulile')), h('p', { class: 'g-mic' }, 'Le stabiliți dumneavoastră (ca în contractul cu familiile). Un program fără masă are masa goală. Puteți schimba oricând; lunile închise rămân cum au fost.'), fReg),
    h('details', { class: 'g-card nu-tipari' }, h('summary', {}, h('b', {}, `📅 Zile libere în ${numeLuna(luna)} (${r.libere.length})`)),
      h('p', { class: 'g-mic' }, 'Vacanțele, sărbătorile legale și zilele în care after-school-ul e închis nu intră la masă.'),
      r.libere.length ? h('ul', { class: 'g-lista' }, ...r.libere.map((z) => h('li', {}, `${data(z.zi)}${z.motiv ? ` · ${z.motiv}` : ''} `, btn('Scoate', () => incearca(() => api.post(`${B}/${stare.org.id}/hrana/zile-libere`, { zi: z.zi, sterge: true })), 'alb mic')))) : null,
      fLib));
}
const incasariReia = (luna) => hranaPagina(luna).catch((e) => pagina(card(null, eroare(e.message), link('← Prima pagină', B))));

/** Biletele lunii, de tipărit și împărțit familiilor (după închiderea lunii). */
function bileteHrana(r) {
  const s = r.setari;
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => hranaPagina(r.luna), 'alb'), btn('🖨️ Tipărește', () => print())),
    h('div', { class: 'g-bilete' }, ...r.randuri.map((x) => h('div', { class: 'g-bilet' },
      h('b', {}, `${t('🧸')} ${stare.org.name}`),
      h('span', {}, `${r.privat ? 'De plată' : 'Contribuția pentru hrană'} · ${numeLuna(r.luna)}`),
      h('p', {}, h('b', {}, x.copil), ` · ${x.grupa}`),
      x.program_text ? h('p', { class: 'g-mic' }, `${x.program_text}: ${lei(x.taxa)}`) : null, // 🎒 after-school
      !r.as || x.brut ? h('p', { class: 'g-mic' }, `${r.as ? 'Masa: ' : ''}${x.zile} zile × ${lei(x.tarif)} = ${lei(x.brut)}`) : null,
      x.report_zile ? h('p', { class: 'g-mic' }, `Minus ${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} de absență din ${numeLuna(r.anterioara)}: −${lei(x.report_bani)}`) : null,
      x.taxa && !x.program_text ? h('p', { class: 'g-mic' }, `Taxa lunară: ${lei(x.taxa)}`) : null,
      x.frati ? h('p', { class: 'g-mic' }, `Reducerea pentru frați: −${lei(x.frati)}`) : null,
      x.cluburi ? h('p', { class: 'g-mic' }, `Opționale (${x.cluburi_text}): ${lei(x.cluburi)}`) : null,
      x.scutire ? h('p', { class: 'g-mic' }, `${r.privat ? 'Reducere' : 'Scutire'}: ${x.scutire}%`) : null,
      h('p', {}, 'De plată: ', h('b', {}, x.de_plata < 0 ? '0 lei' : lei(x.de_plata))),
      s.nota ? h('span', { class: 'g-mic' }, s.nota) : null)))));
}
