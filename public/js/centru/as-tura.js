// 🚶 Tura de preluare de la școli, 🗓️ școlile și orele copiilor și 📈 raportul lunar pentru familie (doar after-school).
// Încărcat la nevoie din portal.js (pornirea portalului rămâne mică); uneltele portalului vin la fiecare deschidere (u).
// Nimic nu se bifează singur: animatorul bifează „✓ L-am luat” sau „nu era la școală” (atunci familia primește imediat
// vestea, iar animatorul o și sună), apasă „✓ A sosit” și trimite raportul lunar după ce l-a citit.
import { h } from '../ui.js';
import { api } from './api.js';

const CHEIE_MARE = 'je:after-school:tura-mare';
const mare = () => { try { return localStorage.getItem(CHEIE_MARE) === '1'; } catch { return false; } };

// ---------------------------------------------------------------- 🚶 tura de azi
export async function tura(u, zi = null, r0 = null) {
  const { stare, B, card, btn, link, mesaj, nota, pagina, data, numeCopil, ziPlus } = u;
  const baza = `${B}/${stare.org.id}/tura`;
  const r = r0 || await api.get(`${baza}${zi ? `?zi=${zi}` : ''}`);
  const msg = h('div', { 'aria-live': 'polite' });
  const reia = (x) => tura(u, r.zi, x);
  const azi = r.zi === r.azi;
  const trimite = async (fn, btnEl) => {
    if (btnEl) btnEl.disabled = true;
    try { reia(await fn()); } catch (e) { mesaj(msg, e.message, false); if (btnEl) btnEl.disabled = false; }
  };
  const bifa = (c, ce, e) => trimite(() => api.put(`${baza}/copii/${c.id}`, { zi: r.zi, ce }), e?.currentTarget);
  const sosit = (ids, e) => trimite(() => api.post(`${baza}/sosit`, { copii: ids }), e?.currentTarget);
  const om = (rd, uid, e) => trimite(() => api.put(`${baza}/animator`, { zi: r.zi, scoala_id: rd.scoala_id, ora: rd.ora, user_id: uid }), e?.currentTarget);

  const randCopil = (c) => {
    const b = c.bifa;
    const sus = h('div', { class: 'g-nume' }, h('b', {}, numeCopil(c)), h('span', { class: 'g-mic' }, ` · ${[c.clasa_text, c.grupa].filter(Boolean).join(' · ')}`));
    const anunt = c.anunt.length ? h('div', { class: 'g-rand' }, ...c.anunt.map((a) => h('span', { class: `g-eticheta ${c.absent ? 'galben' : ''}` }, a))) : null;
    let jos;
    if (b?.stare === 'luat') {
      jos = h('div', { class: 'g-rand' }, h('span', { class: 'g-eticheta verde' }, `✓ Luat la ${b.la}`),
        c.sosit_la ? h('span', { class: 'g-eticheta verde' }, `🏠 A sosit la centru la ${c.sosit_la}`) : azi ? btn('✓ A sosit', (e) => sosit([c.id], e), 'mic') : null,
        azi && !c.sosit_la ? btn('↩︎', (e) => confirm(`Anulați bifa pentru ${c.prenume}?`) && bifa(c, 'anuleaza', e), 'alb mic') : null);
    } else if (b?.stare === 'lipsa') {
      jos = h('div', { class: 'g-alerta g-tura-suna', role: 'alert' },
        h('p', {}, h('b', {}, `📞 ${c.prenume} nu era la școală (${b.la}). Sunați acum familia:`)),
        c.telefoane?.length ? h('div', { class: 'g-rand' }, ...c.telefoane.map((p) => h('a', { class: 'g-btn mic', href: `tel:${p.telefon.replace(/\s/g, '')}` }, `📞 ${p.nume}${p.relatie ? ` (${p.relatie})` : ''}`)))
          : h('p', { class: 'g-mic' }, 'Pe lista copilului nu e niciun telefon: sunați recepția sau căutați numărul în fișa de înscriere.'),
        familiaAnuntata(c.familia),
        h('p', { class: 'g-mic' }, 'Dacă familia vă spune că a fost la școală, întrebați și la secretariatul școlii sau la învățătoare.'),
        azi ? btn('↩︎ L-am găsit, anulează', (e) => bifa(c, 'anuleaza', e), 'alb mic') : null);
    } else if (azi) {
      jos = h('div', { class: 'g-rand' },
        btn('✓ L-am luat', (e) => {
          if (c.absent && !confirm(`Familia a anunțat că ${c.prenume} lipsește azi. L-ați luat totuși?`)) return;
          bifa(c, 'luat', e);
        }, 'g-tura-luat'),
        btn('nu era la școală', (e) => bifa(c, 'lipsa', e), 'alb'));
    } else jos = h('span', { class: 'g-eticheta' }, c.absent ? 'Anunțat absent' : 'Nebifat');
    return h('div', { class: `g-copil g-tura-copil ${b?.stare === 'luat' ? 'prezent' : b?.stare === 'lipsa' ? 'absent' : ''}` }, sus, anunt, jos);
  };

  // ✉️ ce a aflat familia (vestea „nu a fost la școală azi” pleacă singură, o dată pe zi; corectura, la anulare)
  const familiaAnuntata = (f) => {
    if (!f) return null;
    if (!f.anuntata) return h('p', { class: 'g-mic' }, f.oprit ? '🔕 Familia a oprit aceste notificări: nu a primit niciun mesaj.' : 'Familia nu a primit încă mesajul.');
    const pe = [f.telefon ? 'pe telefon' : null, f.email ? 'pe email' : null, 'pe pagina copilului'].filter(Boolean);
    return h('p', { class: 'g-ok' }, f.corectata
      ? '✉️ Familia a fost anunțată, apoi a primit corectura („a fost la școală”). Sunați familia ca să lămuriți.'
      : `✉️ Familia a fost anunțată (${pe.join(', ')}).`);
  };

  const cardRunda = (rd) => {
    const luati = rd.copii.filter((c) => c.bifa?.stare === 'luat');
    const deSosit = luati.filter((c) => !c.sosit_la).map((c) => c.id);
    const eticheta = rd.intarzie
      ? h('span', { class: 'g-eticheta rosu', role: 'alert' }, `⏰ Ora ${rd.ora} a trecut: ${rd.ramasi} ${rd.ramasi === 1 ? 'copil nebifat' : 'copii nebifați'}`)
      : rd.ramasi ? h('span', { class: 'g-eticheta galben' }, `${rd.ramasi} de luat`) : h('span', { class: 'g-eticheta verde' }, '✓ Toți bifați');
    let cine;
    if (r.poate.animator) {
      cine = h('label', { class: 'g-rand nu-tipari' }, 'Merge: ', h('select', { 'aria-label': `Cine merge la ${rd.scoala}, ora ${rd.ora}`, onchange: (e) => om(rd, e.target.value || null) },
        h('option', { value: '' }, '— nimeni ales'), ...r.animatori.map((a) => h('option', { value: a.id, selected: rd.animator?.id === a.id }, a.name))));
    } else {
      cine = h('div', { class: 'g-rand nu-tipari' }, h('span', {}, `Merge: ${rd.animator ? rd.animator.name : 'nimeni ales încă'}`),
        r.zi >= r.azi && !rd.animator ? btn('🙋 Merg eu', (e) => om(rd, stare.eu.user.id, e), 'alb mic') : null,
        r.zi >= r.azi && rd.eu ? btn('Nu mai merg', (e) => om(rd, null, e), 'alb mic') : null);
    }
    return h('section', { class: `g-card g-tura-runda ${rd.intarzie ? 'intarzie' : ''}` },
      h('div', { class: 'g-rand' }, h('h2', {}, `🕐 ${rd.ora} · ${rd.scoala}`), h('span', { class: 'g-spatiu' }), eticheta),
      h('p', { class: 'g-mic doar-tipar' }, `Merge: ${rd.animator ? rd.animator.name : '—'} · ${rd.copii.length} copii`),
      cine,
      h('div', { class: 'g-tura-copii' }, ...rd.copii.map(randCopil)),
      azi && deSosit.length > 1 ? h('div', { class: 'g-rand nu-tipari' }, btn(`✓ Au sosit toți la centru (${deSosit.length})`, (e) => sosit(deSosit, e), 'alb')) : null);
  };

  const comuta = () => { try { localStorage.setItem(CHEIE_MARE, mare() ? '0' : '1'); } catch { /* fără localStorage */ } reia(r); };
  const total = r.runde.reduce((n, x) => n + x.copii.length, 0);
  const intarzie = r.runde.filter((x) => x.intarzie);
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, azi ? '🚶 Tura de azi' : '🚶 Tura'), h('p', { class: 'g-muted' }, `${data(r.zi)}${azi ? ` · acum ${r.ora}` : ''}`)),
    h('div', { class: 'g-rand nu-tipari' },
      btn('◀', () => tura(u, ziPlus(r.zi, -1)).catch((e) => mesaj(msg, e.message, false)), 'alb mic'),
      !azi ? btn('Azi', () => tura(u), 'alb mic') : null,
      btn('▶', () => tura(u, ziPlus(r.zi, 1)).catch((e) => mesaj(msg, e.message, false)), 'alb mic'),
      h('span', { class: 'g-spatiu' }),
      btn(mare() ? '🖥️ Vedere obișnuită' : '📱 Pe stradă (rânduri mari)', comuta, 'alb mic'),
      btn('🖨️ Tipărește', () => window.print(), 'alb mic'),
      r.poate.orar ? link('🗓️ Școlile și orele', `${B}/tura/orele`, 'g-btn alb mic') : null,
      r.poate.animator && r.zi >= r.azi && r.runde.length ? btn('↺ Ca săptămâna trecută', async (e) => {
        e.currentTarget.disabled = true;
        try { const x = await api.post(`${baza}/ca-saptamana-trecuta`, { zi: r.zi }); reia(x); } catch (ex) { mesaj(msg, ex.message, false); }
      }, 'alb mic') : null),
    msg,
    intarzie.length && azi ? h('div', { class: 'g-alerta', role: 'alert' }, h('b', {}, '⏰ Întârzie: '), intarzie.map((x) => `${x.scoala} (${x.ora}, ${x.ramasi} nebifați)`).join(' · ')) : null,
    r.weekend ? nota('E sâmbătă sau duminică: tura de la școli e de luni până vineri.') : null,
    !r.weekend && !r.runde.length ? card('Nicio rundă în ziua aceasta', h('p', {}, r.poate.orar
      ? 'Treceți școlile și ora la care iese fiecare copil de la școală, la „🗓️ Școlile și orele”. Apoi copiii apar aici, pe școli și ore.'
      : 'Nu sunteți trecut la nicio rundă și niciun copil din grupele dumneavoastră nu e luat de la școală în ziua aceasta.')) : null,
    r.fara_scoala && r.poate.orar ? nota(`${r.fara_scoala} ${r.fara_scoala === 1 ? 'copil are' : 'copii au'} ore de preluare, dar nu au școala aleasă: nu apar în tură. Completați la „🗓️ Școlile și orele”.`) : null,
    r.runde.length ? h('p', { class: 'g-mic nu-tipari' }, `${r.runde.length} ${r.runde.length === 1 ? 'rundă' : 'runde'}, ${total} copii. Pe drum, la fiecare copil: „✓ L-am luat” (se notează ora) sau „nu era la școală” (familia primește imediat un mesaj; sunați-o și dumneavoastră). La centru: „✓ A sosit”.`) : null,
    h('div', { class: `g-tura ${mare() ? 'g-tura-mare' : ''}` }, ...r.runde.map(cardRunda)),
  );
}

// ---------------------------------------------------------------- 🗓️ școlile și orele copiilor
export async function orar(u) {
  const { stare, B, card, btn, link, mesaj, pune, pagina, eroare } = u;
  const baza = `${B}/${stare.org.id}/tura`;
  const r = await api.get(`${baza}/orar`);
  const msg = h('div', { 'aria-live': 'polite' });
  const reia = () => orar(u);
  const lista = h('ul', { class: 'g-lista g-scoli' }, ...(r.scoli.length ? r.scoli.map((s) => h('li', { class: 'g-rand' }, h('b', {}, s.nume), h('span', { class: 'g-spatiu' }),
    btn('✏️', async () => {
      const n = prompt('Numele școlii', s.nume);
      if (!n || n === s.nume) return;
      try { await api.put(`${baza}/scoli/${s.id}`, { nume: n }); reia(); } catch (e) { mesaj(msg, e.message, false); }
    }, 'alb mic'),
    btn('🗑️', async () => {
      if (!confirm(`Scoateți ${s.nume} de pe listă? Copiii ei rămân cu orele, dar nu mai apar în tură până alegeți altă școală.`)) return;
      try { await api.del(`${baza}/scoli/${s.id}`); reia(); } catch (e) { mesaj(msg, e.message, false); }
    }, 'alb mic'))) : [h('li', { class: 'g-muted' }, 'Nicio școală încă.')]));
  const nou = h('input', { maxLength: 80, placeholder: 'De exemplu: Școala Gimnazială nr. 3', 'aria-label': 'Numele școlii' });
  const fScoala = h('form', { class: 'g-rand', onsubmit: async (e) => {
    e.preventDefault();
    try { await api.post(`${baza}/scoli`, { nume: nou.value }); reia(); } catch (ex) { mesaj(msg, ex.message, false); }
  } }, nou, h('button', { class: 'g-btn mic', type: 'submit' }, '+ Adaugă școala'));

  const rand = (c) => {
    const sel = h('select', { 'aria-label': `Școala: ${c.prenume}` }, h('option', { value: '' }, '— alegeți școala'), ...r.scoli.map((s) => h('option', { value: s.id, selected: s.id === c.scoala_id }, s.nume)));
    // ora scrisă ca 12:30 (nu câmp de tip „time”: pe unele telefoane apare cu AM/PM)
    const ore = [1, 2, 3, 4, 5].map((z) => h('input', { value: c.ore[z] || '', maxLength: 5, inputmode: 'numeric', placeholder: '—', class: 'g-ora-in', 'aria-label': `${r.zile[z - 1]}, ${c.prenume}` }));
    for (const x of ore) x.addEventListener('blur', () => { const m = x.value.trim().match(/^(\d{1,2})[:.,]?(\d{2})$/); if (m) x.value = `${m[1].padStart(2, '0')}:${m[2]}`; });
    const stareEl = h('span', { class: 'g-mic', 'aria-live': 'polite' });
    const salveaza = async (e) => {
      const b = e.currentTarget;
      b.disabled = true;
      try {
        await api.put(`${baza}/orar/${c.id}`, { scoala_id: sel.value || null, ore: Object.fromEntries(ore.map((x, i) => [i + 1, x.value])) });
        pune(stareEl, '✓ Salvat');
      } catch (ex) { pune(stareEl, eroare(ex.message)); }
      b.disabled = false;
    };
    return h('div', { class: 'g-orar-rand' },
      h('div', { class: 'g-orar-cine' }, h('b', {}, `${c.prenume} ${c.nume || ''}`.trim()), h('span', { class: 'g-mic' }, ` · ${[c.clasa_text, c.grupa].filter(Boolean).join(' · ')}`),
        !c.scoala_id && c.scoala_text ? h('div', { class: 'g-mic' }, `În fișă: ${c.scoala_text}`) : null, sel),
      h('div', { class: 'g-orar-zile' }, ...ore.map((x, i) => h('label', {}, h('span', { class: 'g-mic' }, r.zile[i].slice(0, 2).replace('ma', 'Ma').replace(/^./, (y) => y.toUpperCase())), x))),
      h('div', { class: 'g-rand' }, btn('⇉', () => { ore.slice(1).forEach((x) => { x.value = ore[0].value; }); }, 'alb mic'), btn('💾 Salvează', salveaza, 'mic'), stareEl));
  };
  pagina(
    h('div', { class: 'g-titlu' }, link('← Tura de azi', `${B}/tura`, 'g-inapoi'), h('h1', {}, '🗓️ Școlile și orele de preluare')),
    msg,
    card('🏫 Școlile de la care luăm copiii', lista, fScoala,
      h('div', { class: 'g-rand' }, btn('📋 Ia școlile din fișele copiilor', async (e) => {
        e.currentTarget.disabled = true;
        try { const x = await api.post(`${baza}/scoli/din-copii`); mesaj(msg, `✓ ${x.noi} ${x.noi === 1 ? 'școală nouă' : 'școli noi'}, ${x.legati} copii cu școala aleasă.`); setTimeout(reia, 900); } catch (ex) { mesaj(msg, ex.message, false); }
      }, 'alb mic')),
      h('p', { class: 'g-mic' }, '„📋 Ia școlile din fișele copiilor” face lista din ce scrie la fiecare copil (fila „👧 Copiii”) și îi alege fiecăruia școala. Orele le treceți dumneavoastră.')),
    card('🕐 Ora la care iese fiecare copil de la școală',
      h('p', { class: 'g-mic' }, 'Pe fiecare zi (Lu, Ma, Mi, Jo, Vi), ora la care animatorul îl ia de la școală, scrisă ca 12:30. Lăsați gol în ziua în care nu vine (sau îl aduce familia). „⇉” pune ora de luni în toate zilele. Ce schimbați aici apare în „🚶 Tura de azi”.'),
      r.copii.length ? h('div', { class: 'g-orar' }, ...r.copii.map(rand)) : h('p', { class: 'g-muted' }, 'Nu sunt încă copii în after-school.')),
  );
}

// ---------------------------------------------------------------- 📈 raportul lunii (fila grupei)
const STARE = { ciorna: ['', 'Ciornă din date'], salvat: ['galben', 'Salvat, netrimis'], schimbat: ['galben', 'Schimbat după trimitere'], trimis: ['verde', '✓ Trimis'] };
export async function filaLunar(u, loc, g, _d, luna = null) {
  const { stare, B, card, btn, mesaj, nota, pune, eroare, numeLuna, lunaPlus } = u;
  const baza = `${B}/${stare.org.id}/grupe/${g.id}/lunar`;
  const r = await api.get(`${baza}${luna ? `?luna=${luna}` : ''}`);
  const msg = h('div', { 'aria-live': 'polite' });
  const reia = () => filaLunar(u, loc, g, _d, r.luna);
  const lunaAzi = r.azi.slice(0, 7);
  const copil = (c) => {
    const text = h('textarea', { rows: 13, maxLength: 3000, 'aria-label': `Raportul: ${c.prenume}`, disabled: !r.poate_scrie }, c.text || c.ciorna);
    const notaIn = h('input', { maxLength: 600, value: c.nota, placeholder: 'De exemplu: În decembrie lucrăm mai mult la citirea cu voce tare.', disabled: !r.poate_scrie, 'aria-label': 'O notă de la animator (opțional)' });
    const err = h('div');
    const salveaza = async (e, trimite) => {
      const b = e.currentTarget;
      b.disabled = true;
      try { await api.put(`${baza}/${c.id}`, { luna: r.luna, text: text.value, nota: notaIn.value, trimite }); reia(); } catch (ex) { pune(err, eroare(ex.message)); b.disabled = false; }
    };
    const [cul, txt] = STARE[c.stare] || STARE.ciorna;
    return h('details', { class: 'g-card g-lunar' },
      h('summary', {}, h('b', {}, `${c.prenume} ${c.nume || ''}`.trim()), ' ', h('span', { class: 'g-mic' }, `· ${c.clasa_text ? `${c.clasa_text} · ` : ''}${c.zile} ${c.zile === 1 ? 'zi' : 'zile'}`), ' ',
        h('span', { class: `g-eticheta ${cul}` }, txt), c.citit ? h('span', { class: 'g-eticheta verde' }, ' 👁️ Citit de familie') : null),
      text,
      h('label', { class: 'g-form' }, 'O notă de la animator (opțional)', notaIn),
      err,
      r.poate_scrie ? h('div', { class: 'g-rand' },
        btn('💾 Salvează', (e) => salveaza(e, false), 'alb'),
        btn('📤 Trimite', (e) => salveaza(e, true)),
        btn('↺ Ciorna din date', () => { text.value = c.ciorna; }, 'alb mic')) : null);
  };
  const cuZile = r.copii.filter((c) => c.zile);
  const fara = r.copii.filter((c) => !c.zile);
  pune(loc,
    card(null,
      h('div', { class: 'g-rand' },
        btn('◀', () => filaLunar(u, loc, g, _d, lunaPlus(r.luna, -1)).catch((e) => mesaj(msg, e.message, false)), 'alb mic'),
        h('b', { class: 'g-zi' }, `📈 ${numeLuna(r.luna)}`),
        r.luna < lunaAzi ? btn('▶', () => filaLunar(u, loc, g, _d, lunaPlus(r.luna, 1)), 'alb mic') : null,
        h('span', { class: 'g-spatiu' }),
        r.poate_scrie && r.de_trimis ? btn(`📤 Trimite tuturor (${r.de_trimis})`, async (e) => {
          if (!confirm(`Se trimit ${r.de_trimis} rapoarte familiilor, așa cum le vedeți acum (ciornele necitite pleacă și ele așa). Continuați?`)) return;
          e.currentTarget.disabled = true;
          try { const x = await api.post(`${baza}/trimite`, { luna: r.luna }); mesaj(msg, `✓ Am trimis ${x.trimise} rapoarte.`); setTimeout(reia, 900); } catch (ex) { mesaj(msg, ex.message, false); }
        }) : null),
      h('p', { class: 'g-mic' }, 'Ciorna e scrisă de program din datele lunii: zilele în care a venit, temele (cât au fost gata și cu cât ajutor), activitățile din „🌙 Raportul de seară”, opționalele și jocul de după teme. Fără note și fără comparații cu alți copii. Citiți-o, schimbați ce vreți, adăugați o notă și apăsați „📤 Trimite”. Familia îl vede pe pagina ei.'),
      r.luna === lunaAzi && Number(r.azi.slice(8, 10)) < 25 ? nota('Luna nu s-a terminat încă: ciorna are doar zilele de până azi.') : null,
      msg),
    ...cuZile.map(copil),
    fara.length ? h('p', { class: 'g-mic' }, `Nu au venit în ${numeLuna(r.luna)}: ${fara.map((c) => c.prenume).join(', ')}.`) : null,
    !r.copii.length ? h('p', { class: 'g-muted' }, 'Grupa nu are copii.') : null);
}
