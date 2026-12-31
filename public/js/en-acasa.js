// 📝 Antrenament pentru Evaluarea Națională, acasă (clasele a II-a și a IV-a): copilul lucrează testul pe ecran,
// itemii închiși se verifică singuri la predare, iar pe cei cu răspuns scris îi corectează părintele cu baremul.
// Testele sunt de antrenament, făcute de noi; nu sunt testele oficiale.
import { h } from './ui.js';
import { anunta, intreaba } from './dialog-familie.js';

const LITERE = ['a', 'b', 'c', 'd', 'e', 'f'];
const NIVEL_COPIL = { formata: '🌟 Foarte bine!', in_curs: '👍 Pe drumul cel bun', de_exersat: '💪 Mai exersăm' };
const NIVEL_ADULT = { formata: 'formată', in_curs: 'în curs de formare', de_exersat: 'de exersat' };
const ceas = (sec) => `${Math.floor(Math.max(0, sec) / 60)}:${String(Math.max(0, sec) % 60).padStart(2, '0')}`;
const dataRo = (s) => (s ? new Date(`${String(s).replace(' ', 'T')}Z`).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '');

/** Textele testului (literar, informativ, funcțional), cu o ancoră pentru „Recitește textul”. */
function texteEl(texte) {
  return texte.map((t) => h('section', { class: `f-card en-text ${t.tip === 'functional' ? 'functional' : ''}`, id: `en-text-${t.id}` },
    h('h2', {}, `📖 ${t.titlu}`),
    ...(t.paragrafe || []).map((p) => h('p', {}, p))));
}
function tabelEl(tb) {
  return tb ? h('table', { class: 'en-tabel' }, h('thead', {}, h('tr', {}, ...tb.cap.map((c) => h('th', {}, c)))), h('tbody', {}, ...tb.randuri.map((r) => h('tr', {}, ...r.map((c) => h('td', {}, c)))))) : null;
}
const gol = (r) => r == null || r === '' || (Array.isArray(r) && r.every((x) => x == null));

// =====================================================================================================================
// Copilul
// =====================================================================================================================

function premiumEcran(c, ctx) {
  ctx.pagina(ctx.card(h('div', { class: 'f-luna' }, '🔒'), h('h2', { class: 'f-centru' }, 'Testul acesta e încă închis'),
    h('p', { class: 'f-centru' }, 'Primul test din fiecare probă îl poți lucra oricând. Lucrează-l pe acela: e la fel de bun pentru antrenament.'),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => enEcran(c, ctx) }, '← Înapoi'))));
}

/** Lista probelor și a testelor clasei copilului. */
export async function enEcran(c, ctx) {
  const { pagina, card, api, acasa } = ctx;
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/en`);
  } catch (e) {
    return pagina(card(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Acasă'))));
  }
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Acasă');
  if (!d.disponibil) return pagina(card(h('h2', {}, '📝 Evaluarea Națională'), h('p', {}, 'Antrenamentul este pentru clasa a II-a și pentru clasa a IV-a.'), h('div', { class: 'f-rand-btn' }, inapoi)));
  const rand = (t) => {
    const u = t.ultima;
    let stare = h('small', {}, `${t.itemi} itemi · ${t.total} puncte`);
    let btn;
    if (!t.deschis) btn = h('button', { class: 'f-btn alb', onclick: () => premiumEcran(c, ctx) }, '🔒');
    else if (u?.stare === 'in_lucru') btn = h('button', { class: 'f-btn', onclick: () => ruleaza(c, t.id, ctx) }, '▶ Continuă');
    else if (u?.stare === 'de_corectat') {
      stare = h('small', {}, '⏳ Mama sau tata verifică răspunsurile scrise');
      btn = h('button', { class: 'f-btn alb', onclick: () => rezultatCopil(c, u.id, ctx) }, '👀 Ce am făcut');
    } else if (u?.stare === 'corectat') {
      stare = h('small', {}, `✅ ${u.obtinut} din ${u.total} puncte`);
      btn = h('span', { class: 'en-butoane' }, h('button', { class: 'f-btn alb', onclick: () => rezultatCopil(c, u.id, ctx) }, '👀 Rezultatul'), h('button', { class: 'f-btn', onclick: () => ruleaza(c, t.id, ctx) }, '🔁 Din nou'));
    } else btn = h('button', { class: 'f-btn', onclick: () => ruleaza(c, t.id, ctx) }, '▶ Începe');
    return h('div', { class: `en-rand ${t.deschis ? '' : 'blocat'}` }, h('div', { class: 'txt' }, h('b', {}, `Testul ${t.nr} · ${t.titlu}`), stare), btn);
  };
  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, '📝 Evaluarea Națională', h('small', {}, `Antrenament · clasa a ${d.clasa === 2 ? 'II' : 'IV'}-a`)), h('div', { class: 'dreapta' }, inapoi)),
    card(h('p', {}, 'Exersezi ca la Evaluarea Națională: citești cu atenție, rezolvi și predai testul. Răspunsurile cu variante le verifică aplicația pe loc; pe cele scrise de tine le verifică mama sau tata.'),
      h('p', { class: 'f-mic' }, `💰 +${d.banuti} bănuți la primul test predat din fiecare. Sunt teste de antrenament, făcute de noi, nu testele oficiale.`),
      d.premium ? null : h('p', { class: 'f-mic' }, '🔓 Primul test din fiecare probă e deschis.')),
    ...d.probe.map((p) => card(h('h2', {}, p.nume), h('p', { class: 'f-mic' }, `⏱️ ${p.durata} de minute`), h('div', { class: 'en-lista' }, ...p.teste.map(rand)))),
  );
}

/** Copilul lucrează testul: textele, itemii, cronometrul; răspunsurile se salvează singure. */
async function ruleaza(c, testId, ctx) {
  const { pagina, card, api } = ctx;
  pagina(card(h('p', { class: 'f-centru' }, 'Se pregătește testul…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/en/${encodeURIComponent(testId)}`, {});
  } catch (e) {
    if (e.status === 402) return premiumEcran(c, ctx);
    return pagina(card(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => enEcran(c, ctx) }, '← Înapoi'))));
  }
  const { test: t, incercare: inc } = d;
  const rasp = t.itemi.map((it, i) => inc.raspunsuri[i] ?? (it.tip === 'alegere' ? null : it.tip === 'adevarat-fals' ? it.afirmatii.map(() => null) : it.tip === 'potrivire' ? it.stanga.map(() => null) : ''));
  const start = Date.now() - (inc.secunde || 0) * 1000;
  const secunde = () => Math.round((Date.now() - start) / 1000);
  let deSalvat = null;
  let predat = false;
  const salveaza = () => {
    clearTimeout(deSalvat);
    deSalvat = null;
    if (!predat) api(`/copii/${c.id}/en/incercari/${inc.id}`, { raspunsuri: rasp, secunde: secunde() }, 'PUT').catch(() => {});
  };
  const schimbat = () => {
    clearTimeout(deSalvat);
    deSalvat = setTimeout(salveaza, 1500);
  };
  const laAscuns = () => document.visibilityState === 'hidden' && salveaza();
  document.addEventListener('visibilitychange', laAscuns);

  const pill = h('span', { class: 'f-pill timp' }, `⏱️ ${ceas(t.durata * 60 - secunde())}`);
  const anunt = h('div', {});
  let anuntat = false;
  const tic = setInterval(() => {
    if (!pill.isConnected) return clearInterval(tic);
    const r = t.durata * 60 - secunde();
    pill.textContent = r > 0 ? `⏱️ ${ceas(r)}` : '⏰ 0:00';
    pill.classList.toggle('putin', r < 300);
    if (r <= 0 && !anuntat) {
      anuntat = true;
      anunt.replaceChildren(h('div', { class: 'f-ok galben' }, '⏰ Timpul s-a terminat. La evaluarea adevărată, acum s-ar preda testul. Termină ce ai început și apasă „Predau testul”.'));
    }
  }, 1000);

  const itemEl = (it, i) => {
    let camp;
    if (it.tip === 'alegere') {
      const btns = it.variante.map((v, k) => h('button', { class: `f-varianta en-var ${rasp[i] === k ? 'ales' : ''}`, onclick: () => {
        rasp[i] = rasp[i] === k ? null : k;
        btns.forEach((b, j) => b.classList.toggle('ales', rasp[i] === j));
        schimbat();
      } }, `${LITERE[k]}) ${v}`));
      camp = h('div', { class: 'en-variante' }, btns);
    } else if (it.tip === 'adevarat-fals') {
      camp = h('div', { class: 'en-af' }, ...it.afirmatii.map((a, k) => {
        const b = [true, false].map((v) => h('button', { class: `f-btn alb en-af-b ${rasp[i][k] === v ? 'ales' : ''}`, onclick: () => {
          rasp[i][k] = rasp[i][k] === v ? null : v;
          b.forEach((x, j) => x.classList.toggle('ales', rasp[i][k] === [true, false][j]));
          schimbat();
        } }, v ? 'A' : 'F'));
        return h('div', { class: 'en-af-rand' }, h('span', {}, a), h('span', { class: 'en-af-btn' }, b));
      }));
    } else if (it.tip === 'potrivire') {
      camp = h('div', { class: 'en-pot' }, ...it.stanga.map((st, k) => {
        const sel = h('select', { onchange: (e) => ((rasp[i][k] = e.target.value || null), schimbat()) }, h('option', { value: '' }, 'alege…'), ...it.dreapta.map((x) => h('option', { value: x }, x)));
        sel.value = rasp[i][k] || '';
        return h('label', { class: 'en-pot-rand' }, h('b', {}, st), h('span', {}, '→'), sel);
      }));
    } else {
      const rows = it.tip === 'redactare' ? 10 : Math.max(2, Math.min(8, (it.spatiu || 2) + 1));
      camp = h('textarea', { class: 'en-scris', rows, placeholder: 'Scrie aici răspunsul tău…', oninput: (e) => ((rasp[i] = e.target.value), schimbat()) });
      camp.value = rasp[i] || '';
    }
    return card(
      h('div', { class: 'en-item-cap' }, h('b', {}, `${it.nr}.`), h('span', { class: 'f-mic' }, `${it.max} ${it.max === 1 ? 'punct' : 'puncte'}`),
        it.text ? h('button', { class: 'en-link', onclick: () => document.getElementById(`en-text-${it.text}`)?.scrollIntoView({ behavior: 'smooth' }) }, '📖 Recitește textul') : null),
      h('p', { class: 'en-cerinta' }, it.cerinta), tabelEl(it.tabel), camp);
  };
  const predau = async () => {
    const goale = t.itemi.filter((_, i) => gol(rasp[i]) || (Array.isArray(rasp[i]) && rasp[i].some((x) => x == null))).length;
    if (goale && !(await intreaba(`Mai ai ${goale === 1 ? 'un item necompletat' : `${goale} itemi necompletați`}. Predai testul oricum?`, { da: 'Da, predau', nu: 'Mai lucrez' }))) return;
    predat = true;
    clearTimeout(deSalvat);
    clearInterval(tic);
    document.removeEventListener('visibilitychange', laAscuns);
    pagina(card(h('p', { class: 'f-centru' }, 'Se verifică răspunsurile…')));
    try {
      const r = await api(`/copii/${c.id}/en/incercari/${inc.id}/predau`, { raspunsuri: rasp, secunde: secunde() });
      arataRezultat(c, r, ctx);
    } catch (e) {
      predat = false;
      pagina(card(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => ruleaza(c, testId, ctx) }, '🔄 Înapoi la test'))));
    }
  };
  const iesi = () => (salveaza(), clearInterval(tic), document.removeEventListener('visibilitychange', laAscuns), enEcran(c, ctx));
  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, `📝 Testul ${t.nr}`, h('small', {}, t.proba)), h('div', { class: 'dreapta' }, pill, h('button', { class: 'btn-mic', title: 'Ieși (testul rămâne salvat)', onclick: iesi }, '✖'))),
    anunt,
    card(h('h1', { class: 'en-titlu' }, t.titlu), h('p', { class: 'f-mic' }, `Ai ${t.durata} de minute. Citește cu atenție fiecare cerință. Poți ieși oricând: ce ai scris rămâne salvat.`)),
    ...texteEl(t.texte),
    ...t.itemi.map(itemEl),
    card(h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: predau }, '📤 Predau testul'))),
  );
}

async function rezultatCopil(c, id, ctx) {
  ctx.pagina(ctx.card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  try {
    arataRezultat(c, await ctx.api(`/copii/${c.id}/en/incercari/${id}`), ctx);
  } catch (e) {
    ctx.pagina(ctx.card(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => enEcran(c, ctx) }, '← Înapoi'))));
  }
}

/** Ce afișăm la un item după predare: răspunsul copilului și, la itemii închiși, răspunsul corect. */
function raspunsEl(it, x, adult = false) {
  const r = x.raspuns;
  if (it.tip === 'alegere') {
    const ales = r == null ? '—' : `${LITERE[r]}) ${it.variante[r]}`;
    const corect = adult ? `${LITERE[it.corect]}) ${it.variante[it.corect]}` : x.corect;
    return h('div', { class: 'en-rasp' }, h('div', {}, `${adult ? 'Răspunsul copilului' : 'Ai ales'}: ${ales}`), x.puncte === it.max ? null : h('div', { class: 'corect' }, `Corect: ${corect}`));
  }
  if (it.tip === 'adevarat-fals') {
    const corecte = adult ? it.afirmatii.map((a) => a.corect) : x.corect;
    const afirmatii = adult ? it.afirmatii.map((a) => a.text) : it.afirmatii;
    return h('div', { class: 'en-rasp' }, ...afirmatii.map((a, k) => h('div', { class: r?.[k] === corecte[k] ? 'bine' : 'rau' },
      `${r?.[k] === corecte[k] ? '✅' : '❌'} ${a} · ${r?.[k] == null ? '—' : r[k] ? 'A' : 'F'}${r?.[k] === corecte[k] ? '' : ` (corect: ${corecte[k] ? 'A' : 'F'})`}`)));
  }
  if (it.tip === 'potrivire') {
    const stanga = adult ? it.perechi.map((p) => p[0]) : it.stanga;
    const corecte = adult ? it.perechi.map((p) => p[1]) : x.corect;
    return h('div', { class: 'en-rasp' }, ...stanga.map((st, k) => h('div', { class: r?.[k] === corecte[k] ? 'bine' : 'rau' },
      `${r?.[k] === corecte[k] ? '✅' : '❌'} ${st} → ${r?.[k] || '—'}${r?.[k] === corecte[k] ? '' : ` (corect: ${corecte[k]})`}`)));
  }
  return h('div', { class: 'en-rasp' }, h('div', { class: 'en-scris-vazut' }, String(r || '').trim() || '— (fără răspuns)'));
}

function rezultatEl(rz, adult = false) {
  return h('div', { class: 'en-rezultat' },
    h('div', { class: 'en-scor' }, h('b', {}, `${rz.obtinut} din ${rz.total}`), h('span', {}, ` puncte · ${rz.procent}%`)),
    h('div', { class: `en-nivel ${rz.nivel}` }, adult ? `Per total: ${NIVEL_ADULT[rz.nivel]}` : NIVEL_COPIL[rz.nivel]),
    h('div', { class: 'en-arii' }, ...rz.arii.map((a) => h('div', { class: 'en-arie' },
      h('span', {}, a.nume), h('span', { class: 'en-bara' }, h('i', { class: a.nivel, style: { width: `${a.procent}%` } })), h('small', {}, `${a.ok}/${a.max}`)))),
    rz.puncte_tari.length ? h('p', {}, `${adult ? 'Puncte tari' : '🌟 Îți iese bine'}: ${rz.puncte_tari.join(', ')}.`) : null);
}

function arataRezultat(c, r, ctx) {
  const { pagina, card } = ctx;
  if (r.banuti) ctx.confetti?.();
  const t = r.test;
  const deReluat = r.rezultat?.de_reluat?.length
    ? card(h('h2', {}, '📘 Mai exersează'), h('p', { class: 'f-mic' }, 'Lecțiile din care au venit greșelile:'),
      h('div', { class: 'f-rand-btn en-lectii' }, ...r.rezultat.de_reluat.map((l) => h('button', { class: 'f-btn alb', onclick: () => ctx.deschideLectia?.(l.id) }, l.titlu))))
    : null;
  pagina(
    h('div', { class: 'f-bara' }, h('div', { class: 'nume' }, `📝 Testul ${t.nr} · ${t.titlu}`, h('small', {}, t.proba)), h('div', { class: 'dreapta' }, h('button', { class: 'btn-mic', onclick: () => enEcran(c, ctx) }, '✖'))),
    r.banuti ? h('div', { class: 'f-ok' }, `💰 +${r.banuti} bănuți pentru testul predat!`) : null,
    card(r.rezultat
      ? rezultatEl(r.rezultat)
      : h('div', {}, h('h2', {}, '📤 Ai predat testul!'),
        h('p', {}, `La întrebările cu variante ai ${r.inchise.obtinut} din ${r.inchise.max} puncte.`),
        h('p', {}, '⏳ Răspunsurile scrise de tine le verifică mama sau tata. Apoi vezi aici rezultatul întreg.'))),
    deReluat,
    ...t.itemi.map((it, i) => {
      const x = r.itemi[i];
      const semn = x.puncte == null ? '⏳' : x.puncte === it.max ? '✅' : x.puncte > 0 ? '🟡' : '❌';
      return card(h('div', { class: 'en-item-cap' }, h('b', {}, `${semn} ${it.nr}.`), h('span', { class: 'f-mic' }, x.puncte == null ? `de verificat · ${it.max} p` : `${x.puncte} din ${it.max} ${it.max === 1 ? 'punct' : 'puncte'}`)),
        h('p', { class: 'en-cerinta' }, it.cerinta), raspunsEl(it, x));
    }),
    card(h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => enEcran(c, ctx) }, '📝 Testele'), h('button', { class: 'f-btn alb', onclick: () => ctx.acasa(c) }, '🗺️ Acasă'))),
  );
}

// =====================================================================================================================
// Părintele (zona părintelui, cu PIN)
// =====================================================================================================================

export async function enParinte(c, ctx) {
  const { pagina, card, api } = ctx;
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/en-parinte`);
  } catch (e) {
    if (e.status === 403) return ctx.cerePin(() => enParinte(c, ctx));
    return pagina(card(h('div', { class: 'f-eroare' }, e.message)));
  }
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => ctx.inapoi() }, '← Înapoi');
  const intro = card(h('h2', {}, `📝 Evaluarea Națională · ${c.first_name}`),
    h('p', { class: 'f-mic' }, 'Copilul lucrează testele de antrenament în aplicația lui (butonul „Evaluarea Națională” de pe ecranul de acasă). Întrebările cu variante se corectează singure. La cele cu răspuns scris, alegeți punctajul după barem; un răspuns lăsat gol primește 0 puncte.'),
    h('p', { class: 'f-mic' }, 'Testele sunt de antrenament, făcute de noi după programa școlară; nu sunt testele oficiale.'),
    inapoi);
  if (!d.disponibil) return pagina(intro, card(h('p', {}, 'Antrenamentul este pentru clasa a II-a și pentru clasa a IV-a.')));
  if (!d.incercari.length) return pagina(intro, card(h('p', {}, 'Copilul nu a predat încă niciun test.')));
  pagina(intro, card(h('h2', {}, 'Testele predate'), h('div', { class: 'en-lista' }, ...d.incercari.map((x) => h('div', { class: 'en-rand' },
    h('div', { class: 'txt' }, h('b', {}, `${x.proba} · Testul ${x.nr} · ${x.titlu}`),
      h('small', {}, `Predat pe ${dataRo(x.predat_la)}${x.secunde ? ` · ${Math.round(x.secunde / 60)} min` : ''}`),
      h('small', {}, x.stare === 'corectat' ? `✅ ${x.obtinut} din ${x.total} puncte (${x.procent}%)` : `✏️ ${x.de_corectat === 1 ? 'un item' : `${x.de_corectat} itemi`} de corectat`)),
    h('button', { class: x.stare === 'corectat' ? 'f-btn alb' : 'f-btn', onclick: () => corecteaza(c, x.id, ctx) }, x.stare === 'corectat' ? '👀 Vezi' : '✏️ Corectează'))))));
}

async function corecteaza(c, id, ctx) {
  const { pagina, card, api } = ctx;
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/en-parinte/${id}`);
  } catch (e) {
    if (e.status === 403) return ctx.cerePin(() => corecteaza(c, id, ctx));
    return pagina(card(h('div', { class: 'f-eroare' }, e.message)));
  }
  const ales = d.itemi.map((it) => (it.inchis ? null : it.puncte));
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => enParinte(c, ctx) }, '← Testele');
  const salveaza = async (btn) => {
    btn.disabled = true;
    try {
      await api(`/copii/${c.id}/en-parinte/${id}`, { puncte: ales }, 'PUT');
      corecteaza(c, id, ctx);
    } catch (e) {
      if (e.status === 403) return ctx.cerePin(() => corecteaza(c, id, ctx));
      btn.disabled = false;
      anunta(e.message);
    }
  };
  const ramase = d.itemi.filter((it) => it.puncte == null).length;
  pagina(
    card(h('h2', {}, `📝 ${d.test.proba} · Testul ${d.test.nr}`), h('p', { class: 'f-mic' }, `${d.test.titlu} · ${d.test.clasa} · predat pe ${dataRo(d.predat_la)}`),
      ramase ? h('div', { class: 'f-ok galben' }, `✏️ Mai sunt ${ramase === 1 ? 'un item' : `${ramase} itemi`} de corectat. Alegeți punctajul după barem, apoi apăsați „Salvează punctajul”.`) : rezultatEl(d.rezultat, true),
      !ramase && d.rezultat.de_reluat.length ? h('p', {}, `De reluat împreună: ${d.rezultat.de_reluat.map((l) => l.titlu).join('; ')}. Lecțiile sunt în drumul copilului.`) : null,
      inapoi),
    d.test.texte.length ? card(h('details', {}, h('summary', {}, '📖 Textele testului'), ...texteEl(d.test.texte))) : null,
    ...d.itemi.map((it, i) => {
      const cap = h('div', { class: 'en-item-cap' }, h('b', {}, `${it.nr}.`), h('span', { class: 'f-mic' }, it.inchis ? `corectat automat · ${it.puncte} din ${it.max}` : `${it.max} ${it.max === 1 ? 'punct' : 'puncte'}`));
      if (it.inchis) return card(cap, h('p', { class: 'en-cerinta' }, it.cerinta), raspunsEl(it, it, true));
      const nume = `en-p-${it.nr}`;
      const barem = h('div', { class: 'en-barem' }, h('b', {}, 'Baremul'), ...it.barem.map((b) => {
        const radio = h('input', { type: 'radio', name: nume, checked: ales[i] === b.puncte, onchange: () => (ales[i] = b.puncte) });
        return h('label', { class: 'en-barem-rand' }, radio, h('b', {}, `${b.puncte} p`), h('span', {}, b.descriere));
      }));
      return card(cap, h('p', { class: 'en-cerinta' }, it.cerinta), tabelEl(it.tabel), raspunsEl(it, it, true), barem);
    }),
    d.itemi.some((it) => !it.inchis) ? card(h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: (e) => salveaza(e.currentTarget) }, '💾 Salvează punctajul'), inapoi)) : null,
  );
}
