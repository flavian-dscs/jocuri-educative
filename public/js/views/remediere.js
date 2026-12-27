// Ore remediale (ÎR): evaluarea inițială pe domeniile programei, grupele de 6–12 copii, ora remedială de 45 de minute,
// catalogul ÎR (prezența, absențele pe lună) și fișele: progres individual, acordul părintelui, cererea de retragere.
// Fără note și fără calificative: o competență e „formată”, „în curs de formare” sau „neformată”.
import { api } from '../api.js';
import { h, card, pageHead, modal, toast, confirmModal, fmtDate } from '../ui.js';
import { hartie, biletLive } from './bilet.js';

const TABURI = [
  ['evaluare', '🧪 Evaluarea inițială'],
  ['grupe', '👥 Grupele ÎR'],
  ['ora', '🕘 Ora remedială'],
  ['catalog', '📒 Catalogul ÎR'],
  ['fise', '📄 PII, fișe și acorduri'],
];
const MATERIE = { romana: 'Limba română', matematica: 'Matematică', ambele: 'Română și matematică' };
const ZILE = ['', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri'];
const STARE = { formata: ['✅', 'formată', 'ir-formata'], in_curs: ['🟡', 'în curs de formare', 'ir-in-curs'], neformata: ['🔴', 'neformată', 'ir-neformata'] };
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const azi = () => new Date().toISOString().slice(0, 10);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const clasaNume = (g) => (g === 0 ? 'pregătitoare' : `a ${['', 'I', 'II-a', 'III-a', 'IV-a'][g]}`);
const linkTema = (code) => `${location.origin}/tema/${code}`;

/** Bulina unei competențe: starea, procentul și câte răspunsuri. */
export function bulina(r, { mic = false } = {}) {
  if (!r || !r.stare) return h('span', { class: `ir-bulina ir-gol ${mic ? 'mic' : ''}`, title: r ? `Prea puține răspunsuri (${r.n})` : 'Nelucrat' }, '·');
  const [ic, t, cls] = STARE[r.stare];
  return h('span', { class: `ir-bulina ${cls} ${mic ? 'mic' : ''}`, title: `${t}: ${r.procent}% corecte din ${r.n}` }, mic ? ic : `${ic} ${r.procent}%`);
}
const legenda = () => h('p', { class: 'muted small ir-legenda' }, '✅ formată (75%+) · 🟡 în curs de formare (50–74%) · 🔴 neformată (sub 50%) · „·” = prea puține răspunsuri. Fără note și fără calificative.');

/** Un document de tipărit (A4) într-o fereastră, cu butonul „Tipărește” (sau „Salvează ca PDF”). */
function tiparit(titlu, corp, { mesaj } = {}) {
  const frame = h('iframe', { class: 'ir-tipar', title: titlu });
  frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(titlu)}</title><style>${CSS_TIPAR}</style></head><body>${corp}</body></html>`;
  modal({ title: `🖨️ ${titlu}`, wide: true, body: h('div', {}, mesaj ? h('p', { class: 'muted small' }, mesaj) : null, frame), actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
}

export async function remedierePagina({ params }) {
  const q = new URLSearchParams(location.search);
  const tab = TABURI.some(([k]) => k === q.get('t')) ? q.get('t') : 'evaluare';
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  let d = null;
  const incarca = async () => {
    try {
      d = await api.get(`/classes/${params.id}/ir`);
    } catch (ex) {
      return corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const c = d.clasa;
    const sectiune = { evaluare, grupe, ora, catalog, fise }[tab];
    corp.replaceChildren(await sectiune(d, incarca, q));
    titlu.replaceChildren(pageHead('🧩 Ore remediale (ÎR)', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Ore remediale' }],
      sub: 'Învățare remedială: 2 ore pe săptămână, în grupe de 6–12 copii, la limba română și matematică. Evaluați, formați grupele, țineți ora cu planul gata făcut și urmăriți progresul fiecărui copil. Fără note și fără calificative.',
    }), h('div', { class: 'eval-taburi' }, TABURI.map(([k, t]) => h('a', { class: `btn ${k === tab ? 'btn-primary' : ''}`, href: `/clasa/${c.id}/remediere?t=${k}`, 'data-link': '' }, t))));
  };
  const titlu = h('div', {});
  await incarca();
  return h('div', { class: 'remediere' }, titlu, corp);
}

// =====================================================================  🧪 EVALUAREA INIȚIALĂ
async function evaluare(d, incarca) {
  const c = d.clasa;
  const sursa = c.grade === 0 ? 'începutul clasei pregătitoare' : `clasa ${clasaNume(c.grade - 1)}`;
  const tip = h('select', {}, h('option', { value: 'initiala' }, `Inițială (achizițiile din ${sursa})`), h('option', { value: 'progres' }, `De progres (clasa ${clasaNume(c.grade)})`));
  const nr = h('select', {}, [10, 15, 20].map((n) => h('option', { value: n, selected: n === (c.grade === 0 ? 10 : 15) }, `${n} întrebări`)));
  const porneste = async (materie) => {
    const numeTip = tip.selectedOptions?.[0]?.textContent || tip.value;
    if (!(await confirmModal({ title: 'Porniți evaluarea?', message: `Se creează evaluarea la ${materie === 'romana' ? 'limba română' : 'matematică'} (${numeTip}, ${nr.selectedOptions?.[0]?.textContent || nr.value}), cu cod pentru copii.`, confirmLabel: '▶ Pornește' }))) return;
    try {
      const r = await api.post(`/classes/${c.id}/ir/evaluare`, { materie, tip: tip.value, count: Number(nr.value) });
      toast('Evaluarea e gata. Copiii intră cu codul sau scanează codul QR.');
      await incarca();
      evaluareLive(d.clasa, r.homework.id, incarca);
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const cuRez = d.elevi.filter((e) => e.initiala.romana || e.initiala.matematica);
  return h('div', { class: 'stack' },
    card('Pornește o evaluare', h('div', { class: 'stack' },
      h('p', {}, 'Întrebările sunt alese din programă, pe domenii (citire, scriere, comunicare, calcul, probleme…). Copiii răspund pe tabletă sau pe foi tipărite; dumneavoastră vedeți pentru fiecare copil ce competențe sunt formate și ce trebuie recuperat.'),
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
        h('label', {}, 'Tipul', tip), h('label', {}, 'Lungimea', nr),
        h('button', { class: 'btn btn-primary', onclick: () => porneste('romana') }, '▶ Pornește la 📖 limba română'),
        h('button', { class: 'btn btn-primary', onclick: () => porneste('matematica') }, '▶ Pornește la 🔢 matematică')),
      h('p', { class: 'muted small' }, c.grade <= 1 ? 'La CP și clasa I, întrebările se citesc cu voce pe tabletă. Pe hârtie, citiți-le dumneavoastră, pe rând.' : 'Sfat: dați evaluarea în prima săptămână de ÎR, apoi o evaluare de progres la jumătatea și la sfârșitul semestrului.'))),
    d.evaluari.length
      ? card('Evaluările clasei', h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Evaluarea'), h('th', {}, 'Data'), h('th', { class: 'num' }, 'Au răspuns'), h('th', {}, ''))),
          h('tbody', {}, d.evaluari.map((e) => h('tr', {},
            h('td', {}, h('b', {}, e.title), h('div', { class: 'muted small' }, `${e.tip === 'initiala' ? 'Inițială' : 'De progres'} · întrebări din clasa ${clasaNume(e.sursa)} · ${e.count} întrebări${e.closed ? ' · 🔒 închisă' : ''}`)),
            h('td', {}, fmtDate(e.created_at)),
            h('td', { class: 'num' }, `${e.trimise} / ${d.elevi.length}`),
            h('td', {}, h('div', { class: 'actions' },
              h('button', { class: 'btn btn-sm', onclick: () => evaluareLive(d.clasa, e.id, incarca) }, '📱 Cod / hârtie'),
              h('button', { class: 'btn btn-sm btn-primary', disabled: !e.trimise, onclick: () => rezultate(e.id) }, '📊 Pe competențe')))))))))
      : null,
    cuRez.length
      ? card('Cum stă fiecare copil (ultima evaluare inițială)', h('div', { class: 'stack' }, legenda(), h('div', { class: 'table-wrap' }, h('table', { class: 'table ir-tabel' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), ...['romana', 'matematica'].flatMap((m) => d.domenii[m].map((x) => h('th', { class: 'ir-dom', title: `${MATERIE[m]}: ${x.nume}` }, x.icon))), h('th', {}, 'ÎR?'))),
          h('tbody', {}, d.elevi.map((e) => h('tr', {},
            h('td', {}, e.nume),
            ...['romana', 'matematica'].flatMap((m) => d.domenii[m].map((x) => h('td', { class: 'ir-dom' }, e.initiala[m] ? bulina(e.initiala[m].domenii[x.cheie], { mic: true }) : h('span', { class: 'muted' }, '–')))),
            h('td', {}, ['romana', 'matematica'].some((m) => e.initiala[m]?.nevoie) ? h('b', { class: 'ir-da' }, 'da') : ['romana', 'matematica'].some((m) => e.initiala[m]) ? 'nu' : '–')))))),
          h('p', { class: 'muted small' }, 'Coloanele: ', ['romana', 'matematica'].flatMap((m) => d.domenii[m].map((x) => `${x.icon} ${x.nume}`)).join(' · '))))
      : null,
  );
}

/** Codul, codul QR, foile de tipărit și trecerea răspunsurilor de pe hârtie (ca la testele de unitate). */
async function evaluareLive(cls, id, laInchidere) {
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const actiuni = h('div', { class: 'actions', style: { flexWrap: 'wrap', marginTop: '14px' } });
  let timer = null;
  let d = null;
  const m = modal({ title: '🧪 Evaluare ÎR', wide: true, body: h('div', {}, corp, actiuni), onClose: () => (clearInterval(timer), laInchidere?.()) });
  async function incarca() {
    try {
      d = await api.get(`/homework/${id}`);
    } catch (ex) {
      return corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const t = d.homework;
    const url = linkTema(t.code);
    const gata = d.students.filter((s) => s.result);
    corp.replaceChildren(
      h('div', { class: 'bilet-sus' },
        h('div', { class: 'stack', style: { flex: 1 } },
          h('h3', { style: { margin: 0 } }, t.title),
          h('div', { class: 'muted small' }, `${t.count} întrebări · copiii nu văd răspunsurile corecte · fără note`),
          t.closed ? h('span', { class: 'badge' }, '🔒 Evaluarea e închisă') : h('div', { class: 'stack', style: { gap: '6px' } }, h('b', {}, '📱 Cu tableta: '), h('div', { class: 'tema-cod' }, t.code), h('div', { class: 'muted small' }, `${location.host}/tema → codul ${t.code}`)),
          h('b', { style: { marginTop: '6px' } }, '📄 Pe hârtie:'),
          h('div', { class: 'actions' },
            h('a', { class: 'btn', href: `${url}?mod=bilete`, target: '_blank', rel: 'noopener' }, '🖨️ Tipărește foile'),
            h('a', { class: 'btn', href: `${url}?mod=proiectie`, target: '_blank', rel: 'noopener' }, '📽️ Proiectează întrebările'),
            h('button', { class: 'btn btn-accent', onclick: () => hartie(d, incarca) }, '✍️ Trec răspunsurile de pe foi'))),
        t.closed ? null : h('img', { class: 'bilet-qr', src: `/api/qr.svg?text=${encodeURIComponent(url)}`, alt: `Cod QR pentru ${url}` })),
      h('div', { class: 'bilet-total' }, h('b', {}, `${gata.length} din ${d.students.length}`), ' copii au terminat', t.closed ? '' : h('span', { class: 'muted small' }, ' · se actualizează singur')),
    );
    actiuni.replaceChildren(
      h('button', { class: 'btn btn-primary', disabled: !gata.length, onclick: () => rezultate(id) }, '📊 Rezultatele pe competențe'),
      h('button', { class: 'btn', onclick: async () => { await api.put(`/homework/${t.id}`, { active: t.closed }); incarca(); } }, t.closed ? '🔓 Redeschide' : '🔒 Închide evaluarea'),
      h('button', { class: 'btn btn-danger', onclick: async () => { if (await confirmModal({ title: 'Ștergeți evaluarea?', message: 'Rezultatele ei dispar din fișele de progres.', confirmLabel: 'Șterge', danger: true })) { await api.del(`/homework/${t.id}`); m.close(); } } }, 'Șterge'),
    );
  }
  await incarca();
  timer = setInterval(() => d && !d.homework.closed && document.visibilityState === 'visible' && incarca(), 6000);
}

/** Rezultatele unei evaluări: copiii pe rânduri, competențele pe coloane. */
async function rezultate(id) {
  let r;
  try {
    r = await api.get(`/ir/evaluare/${id}`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const cu = r.elevi.filter((e) => e.rezultat);
  const nevoie = cu.filter((e) => e.rezultat.nevoie);
  modal({
    title: `📊 ${r.evaluare.title}`,
    wide: true,
    body: h('div', { class: 'stack' },
      h('p', {}, h('b', {}, `${cu.length} copii au răspuns. `), nevoie.length ? h('span', {}, `🔴 ${nevoie.length} au nevoie de ÎR: `, nevoie.map((e) => e.nume).join(', '), '.') : '🎉 Nimeni nu are competențe neformate.'),
      legenda(),
      h('div', { class: 'table-wrap' }, h('table', { class: 'table ir-tabel' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), r.domenii.map((x) => h('th', {}, `${x.icon} ${x.nume}`)), h('th', { class: 'num' }, 'Corecte'))),
        h('tbody', {},
          h('tr', { class: 'ir-clasa' }, h('td', {}, h('b', {}, 'Toată clasa')), r.domenii.map((x) => h('td', {}, bulina(x.clasa))), h('td', {})),
          cu.map((e) => h('tr', {}, h('td', {}, e.nume, e.rezultat.nevoie ? h('span', { class: 'ir-da', title: 'Are nevoie de ÎR' }, ' ●') : ''), r.domenii.map((x) => h('td', {}, bulina(e.rezultat.domenii[x.cheie]))), h('td', { class: 'num' }, `${e.rezultat.corecte} / ${e.rezultat.total}`)))))),
      r.grele.length ? h('div', { class: 'bilet-grea' }, h('b', {}, '⚠️ Unde au greșit cei mai mulți:'), h('ul', {}, r.grele.map((g) => h('li', {}, `„${g.prompt}” (răspuns: ${g.answer}) – ${g.gresite} din ${g.total}`)))) : null,
    ),
  });
}

// =====================================================================  👥 GRUPELE
async function grupe(d, incarca) {
  const c = d.clasa;
  const nume = new Map(d.elevi.map((e) => [e.id, e.nume]));
  const propusa = d.propuse.filter((p) => p.elevi.some((id) => !d.elevi.find((e) => e.id === id)?.grupa));
  return h('div', { class: 'stack' },
    !d.evaluari.length ? h('div', { class: 'empty' }, 'Începeți cu evaluarea inițială: din rezultate vă propun grupele. Puteți face și grupele de mână, oricând.') : null,
    propusa.length
      ? card('💡 Grupe propuse din evaluare', h('div', { class: 'stack' },
          h('p', { class: 'muted small' }, 'Copiii cu competențe neformate, completați până la 6 cu cei „în curs de formare”. Peste 12 copii fac două grupe amestecate (în fiecare grupă: copii mai siguri și copii cu mai multe goluri).'),
          propusa.map((p) => h('div', { class: 'ir-propusa' }, h('b', {}, `${p.nume} (${p.elevi.length} copii): `), p.elevi.map((id) => nume.get(id)).join(', '), ' ',
            h('button', { class: 'btn btn-sm btn-primary', onclick: () => editeazaGrupa(d, { nume: p.nume, elevi: p.elevi, materie: 'ambele', zile: [], ora: '' }, incarca) }, 'Creează grupa')))))
      : null,
    card('Grupele ÎR ale clasei', h('div', { class: 'stack' },
      d.grupe.length
        ? d.grupe.map((g) => h('div', { class: 'ir-grupa' },
            h('div', {}, h('b', {}, g.nume), h('span', { class: 'muted small' }, ` · ${MATERIE[g.materie]} · ${g.zile.length ? g.zile.map((z) => ZILE[z]).join(' și ') : 'zilele nu sunt alese'}${g.ora ? `, ora ${g.ora}` : ''} · ${g.sedinte} ședințe${g.ultima ? `, ultima pe ${fmtDate(g.ultima)}` : ''}`),
              h('div', { class: 'small' }, g.elevi.map((id) => nume.get(id)).filter(Boolean).join(', ') || h('i', {}, 'fără copii')),
              g.elevi.length < 6 ? h('div', { class: 'muted small' }, `ℹ️ Metodologia recomandă 6–12 copii; grupa are ${g.elevi.length}. Puteți aduce copii din altă clasă prin colegul lor învățător.`) : null),
            h('div', { class: 'actions' },
              h('a', { class: 'btn btn-sm btn-primary', href: `/clasa/${c.id}/remediere?t=ora&g=${g.id}`, 'data-link': '' }, '🕘 Ora remedială'),
              h('a', { class: 'btn btn-sm', href: `/clasa/${c.id}/remediere?t=catalog&g=${g.id}`, 'data-link': '' }, '📒 Catalog'),
              h('button', { class: 'btn btn-sm', onclick: () => editeazaGrupa(d, g, incarca) }, '✏️ Schimbă'),
              h('button', { class: 'btn btn-sm btn-danger', onclick: async () => { if (await confirmModal({ title: `Închizi ${g.nume}?`, message: 'Ședințele ei rămân în fișele de progres ale copiilor.', confirmLabel: 'Închide grupa', danger: true })) { await api.del(`/ir/grupe/${g.id}`); incarca(); } } }, 'Închide'))))
        : h('div', { class: 'empty' }, 'Nicio grupă încă.'),
      h('div', {}, h('button', { class: 'btn', onclick: () => editeazaGrupa(d, { nume: `Grupa ÎR ${d.grupe.length + 1}`, elevi: [], materie: 'ambele', zile: [], ora: '' }, incarca) }, '➕ Grupă nouă')))),
  );
}

function editeazaGrupa(d, g, gata) {
  const ales = new Set(g.elevi);
  const err = h('div', { class: 'form-error' });
  const nume = h('input', { value: g.nume, maxlength: 60 });
  const materie = h('select', {}, Object.entries(MATERIE).map(([k, t]) => h('option', { value: k, selected: k === g.materie }, t)));
  const ora = h('input', { value: g.ora || '', placeholder: 'ex. 12:00–12:45', maxlength: 20 });
  const zile = new Set(g.zile);
  const contor = h('b', {});
  const numara = () => contor.replaceChildren(`${ales.size} copii aleși${ales.size > 12 ? ' (cel mult 12)' : ''}`);
  const nevoie = (e) => ['romana', 'matematica'].some((m) => e.initiala[m]?.nevoie);
  numara();
  const m = modal({
    title: g.id ? `✏️ ${g.nume}` : '➕ Grupă ÎR',
    wide: true,
    body: h('div', { class: 'stack' },
      h('div', { class: 'actions', style: { flexWrap: 'wrap' } }, h('label', {}, 'Numele', nume), h('label', {}, 'Materia', materie), h('label', {}, 'Ora', ora)),
      h('div', {}, h('b', {}, 'Zilele (de obicei două pe săptămână): '), [1, 2, 3, 4, 5].map((z) => h('label', { class: 'ir-zi' }, h('input', { type: 'checkbox', checked: zile.has(z), onchange: (e) => (e.target.checked ? zile.add(z) : zile.delete(z)) }), ZILE[z]))),
      h('div', {}, contor, h('span', { class: 'muted small' }, ' · ● = are nevoie de ÎR după evaluare · un copil e într-o singură grupă')),
      h('div', { class: 'ir-elevi-alege' }, d.elevi.map((e) => h('label', { class: `ir-elev ${nevoie(e) ? 'nevoie' : ''}` },
        h('input', { type: 'checkbox', checked: ales.has(e.id), onchange: (ev) => (ev.target.checked ? ales.add(e.id) : ales.delete(e.id), numara()) }),
        e.nume, nevoie(e) ? ' ●' : '', e.grupa && e.grupa !== g.id ? h('span', { class: 'muted small' }, ` (în ${d.grupe.find((x) => x.id === e.grupa)?.nume || 'altă grupă'})`) : null))),
      err),
    actions: [h('button', { class: 'btn btn-primary', onclick: async () => {
      const b = { nume: nume.value, materie: materie.value, ora: ora.value, zile: [...zile], elevi: [...ales] };
      try {
        await (g.id ? api.put(`/ir/grupe/${g.id}`, b) : api.post(`/classes/${d.clasa.id}/ir/grupe`, b));
        m.close();
        toast('Grupa e salvată.');
        gata();
      } catch (ex) {
        err.textContent = ex.message;
      }
    } }, 'Salvează')],
  });
}

// =====================================================================  🕘 ORA REMEDIALĂ
async function ora(d, incarca, q) {
  const c = d.clasa;
  if (!d.grupe.length) return h('div', { class: 'empty' }, 'Faceți întâi o grupă ÎR (fila „Grupele ÎR”).');
  const g = d.grupe.find((x) => x.id === Number(q.get('g'))) || d.grupe[0];
  const materie = ['romana', 'matematica'].includes(q.get('m')) ? q.get('m') : g.materie !== 'ambele' ? g.materie : 'romana';
  const par = new URLSearchParams({ materie });
  if (q.get('dom')) par.set('domeniu', q.get('dom'));
  if (q.get('l')) par.set('lectie', q.get('l'));
  let p;
  try {
    p = await api.get(`/ir/grupe/${g.id}/ora?${par}`);
  } catch (ex) {
    return h('div', { class: 'form-error' }, ex.message);
  }
  const link = (x) => {
    const u = new URLSearchParams({ t: 'ora', g: g.id, m: materie, ...x });
    return `/clasa/${c.id}/remediere?${u}`;
  };
  const prezenti = new Set(p.copii.map((e) => e.id));
  const animata = p.animata ? `/lectie-animata.html?l=${p.animata.id}&mod=predare&clasa=${c.id}` : null;
  const pas = (k) => p.pasi.find((x) => x.cheie === k);
  const cap = (k) => {
    const x = pas(k);
    return h('div', { class: 'ir-pas-cap' }, h('b', {}, `${x.titlu}`), h('span', { class: 'ir-min' }, `${x.minute} min`), cronometru(x.minute));
  };
  return h('div', { class: 'stack ir-ora' },
    card(null, h('div', { class: 'stack' },
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
        h('label', {}, 'Grupa', h('select', { onchange: (e) => history.replaceState(null, '', link({ g: e.target.value })) || dispatchEvent(new PopStateEvent('popstate')) }, d.grupe.map((x) => h('option', { value: x.id, selected: x.id === g.id }, `${x.nume} (${x.elevi.length})`)))),
        h('label', {}, 'Materia', h('select', { onchange: (e) => (history.replaceState(null, '', link({ m: e.target.value })), dispatchEvent(new PopStateEvent('popstate'))) }, ['romana', 'matematica'].map((m) => h('option', { value: m, selected: m === materie }, MATERIE[m])))),
        h('label', {}, 'Lecția', h('select', { onchange: (e) => (history.replaceState(null, '', link({ l: e.target.value })), dispatchEvent(new PopStateEvent('popstate'))) }, p.lectii.map((l) => h('option', { value: l.id, selected: l.id === p.lectie.id }, `${l.facuta ? '✔ ' : ''}${l.titlu} (cl. ${l.grade === 0 ? 'CP' : l.grade})`))))),
      h('div', { class: 'ir-domenii' }, p.domenii.map((x) => h('a', { class: `btn btn-sm ${x.cheie === p.domeniu.cheie ? 'btn-primary' : ''}`, href: link({ dom: x.cheie }), 'data-link': '', title: x.rezultat ? `${x.rezultat.procent}% corecte în ultimele 60 de zile` : 'Fără răspunsuri recente' }, `${x.icon} ${x.nume}`, x.rezultat?.stare ? ` ${STARE[x.rezultat.stare][0]}` : ''))),
      h('p', { class: 'muted small' }, p.domeniu.rezultat ? `Grupa: ${p.domeniu.rezultat.procent}% corecte la „${p.domeniu.nume}” în ultimele 60 de zile. ` : '', 'Lecția e aleasă din domeniul cel mai slab al grupei, întâi din clasa anterioară (de acolo vin golurile). ✔ = lucrată deja cu grupa.'))),
    card(`🕘 Planul orei: ${p.lectie.titlu}`, h('div', { class: 'stack' },
      h('div', { class: 'ir-pasi' }, p.pasi.map((x) => h('span', { class: 'ir-pas-mic' }, `${x.titlu} · ${x.minute}′`))),
      h('section', { class: 'ir-pas' }, cap('incalzire'), h('p', { class: 'muted small' }, pas('incalzire').ce), tabla(p.incalzire)),
      h('section', { class: 'ir-pas' }, cap('lectie'), h('p', { class: 'muted small' }, pas('lectie').ce),
        animata ? h('a', { class: 'btn btn-primary', href: animata, target: '_blank', rel: 'noopener' }, `🎬 ${p.animata.icon || ''} ${p.animata.titlu}`) : h('p', {}, h('b', {}, p.lectie.titlu), h('span', { class: 'muted small' }, ` · ${p.lectie.unitate}`))),
      h('section', { class: 'ir-pas' }, cap('exersare'), h('p', { class: 'muted small' }, pas('exersare').ce), tabla(p.exersare, { niveluri: true }),
        h('div', { class: 'actions' }, h('button', { class: 'btn btn-sm', onclick: () => fisaExersare(p, g, c) }, '🖨️ Tipărește exercițiile (fișă)'))),
      h('section', { class: 'ir-pas' }, cap('joc'), h('p', { class: 'muted small' }, pas('joc').ce),
        h('div', { class: 'actions' }, p.animata?.joc ? h('a', { class: 'btn', href: `${p.animata.joc}?clasa=${c.id}`, target: '_blank', rel: 'noopener' }, '🎮 Jocul lecției') : null, h('a', { class: 'btn', href: `/clasa/${c.id}`, 'data-link': '' }, '🎲 Jocurile clasei'))),
      h('section', { class: 'ir-pas' }, cap('bilet'), h('p', { class: 'muted small' }, pas('bilet').ce),
        h('div', {}, h('b', {}, 'Prezenți azi: '), p.copii.map((e) => h('label', { class: 'ir-zi' }, h('input', { type: 'checkbox', checked: true, onchange: (ev) => (ev.target.checked ? prezenti.add(e.id) : prezenti.delete(e.id)) }), e.nume))),
        h('div', { class: 'actions', style: { flexWrap: 'wrap' } },
          h('button', { class: 'btn btn-primary', onclick: async () => {
            try {
              const r = await api.post(`/ir/grupe/${g.id}/bilet`, { lectie: p.lectie.id, prezenti: [...prezenti] });
              biletLive(c, r.homework.id);
            } catch (ex) {
              toast(ex.message, 'error');
            }
          } }, '🎟️ Pornește biletul de ieșire'),
          h('button', { class: 'btn btn-accent', onclick: async () => {
            try {
              await api.post(`/ir/grupe/${g.id}/sedinta`, { zi: azi(), prezenti: [...prezenti], materie, lectie: p.lectie.id });
              toast('Am trecut ședința de azi în catalogul ÎR.');
            } catch (ex) {
              toast(ex.message, 'error');
            }
          } }, '📒 Trec ședința în catalog'))),
    )),
  );
}

/** Întrebările pe tablă: varianta corectă apare la apăsare. */
function tabla(lista, { niveluri = false } = {}) {
  const NIV = ['🟢 ușor', '🟢 ușor', '🟢 ușor', '🟡 normal', '🟡 normal', '🟡 normal', '🔴 greu', '🔴 greu'];
  return h('ol', { class: 'ir-tabla' }, lista.map((x, i) => {
    const corect = h('span', { class: 'ir-corect', hidden: true }, `✔ ${x.choices[x.correctIndex]}`, x.explicatie ? h('span', { class: 'muted small' }, ` · ${x.explicatie}`) : null);
    return h('li', {},
      niveluri ? h('span', { class: 'ir-niv' }, NIV[i] || '') : null,
      x.visual ? h('span', { class: 'ir-viz' }, x.visual) : null,
      h('b', {}, x.prompt), ' ',
      h('span', { class: 'ir-var' }, x.choices.map((v, k) => `${'ABCD'[k]}) ${v}`).join('   ')), ' ',
      h('button', { class: 'btn btn-ghost btn-sm', onclick: (e) => ((corect.hidden = !corect.hidden), (e.target.textContent = corect.hidden ? '👁️ Răspunsul' : '🙈 Ascunde')) }, '👁️ Răspunsul'),
      corect);
  }));
}

/** Un mic cronometru pentru pasul orei. */
function cronometru(minute) {
  let ramas = minute * 60;
  let t = null;
  const afis = h('span', { class: 'ir-cron' }, `${minute}:00`);
  const fmt = () => `${Math.floor(ramas / 60)}:${String(ramas % 60).padStart(2, '0')}`;
  const btn = h('button', { class: 'btn btn-ghost btn-sm', onclick: () => {
    if (t) return (clearInterval(t), (t = null), (btn.textContent = '▶'));
    btn.textContent = '⏸';
    t = setInterval(() => {
      if (!afis.isConnected) return clearInterval(t);
      ramas = Math.max(0, ramas - 1);
      afis.textContent = fmt();
      if (!ramas) (clearInterval(t), (t = null), afis.classList.add('gata'), (btn.textContent = '✔'));
    }, 1000);
  } }, '▶');
  return h('span', { class: 'ir-cron-zona' }, afis, btn);
}

function fisaExersare(p, g, c) {
  const NIV = ['ușor', 'ușor', 'ușor', 'normal', 'normal', 'normal', 'greu', 'greu'];
  const corp = `<h1>${esc(p.lectie.titlu)}</h1><p class="sub">${esc(c.name)} · ${esc(g.nume)} · Numele: ____________________ · Data: __________</p>
  <ol class="ex">${p.exersare.map((x, i) => `<li><small>${NIV[i] || ''}</small> ${x.visual ? `<span class="viz">${esc(x.visual)}</span> ` : ''}<b>${esc(x.prompt)}</b><div class="var">${x.choices.map((v, k) => `<span>${'ABCD'[k]}) ${esc(v)}</span>`).join('')}</div></li>`).join('')}</ol>
  <p class="sub">Încercuiește litera răspunsului corect.</p>
  <div class="raspunsuri"><b>Răspunsuri (pentru învățător):</b> ${p.exersare.map((x, i) => `${i + 1}${'ABCD'[x.correctIndex]}`).join(' · ')}</div>`;
  tiparit(`Fișă: ${p.lectie.titlu}`, corp);
}

// =====================================================================  📒 CATALOGUL ÎR
async function catalog(d, incarca, q) {
  const c = d.clasa;
  if (!d.grupe.length) return h('div', { class: 'empty' }, 'Faceți întâi o grupă ÎR (fila „Grupele ÎR”).');
  const g = d.grupe.find((x) => x.id === Number(q.get('g'))) || d.grupe[0];
  const luna = /^\d{4}-\d{2}$/.test(q.get('luna') || '') ? q.get('luna') : azi().slice(0, 7);
  const zona = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const merg = (x) => (history.replaceState(null, '', `/clasa/${c.id}/remediere?${new URLSearchParams({ t: 'catalog', g: g.id, luna, ...x })}`), dispatchEvent(new PopStateEvent('popstate')));
  const luniDinApropiere = [...new Set([azi().slice(0, 7), luna])];
  async function deseneaza() {
    let r;
    try {
      r = await api.get(`/ir/grupe/${g.id}/catalog?luna=${luna}`);
    } catch (ex) {
      return zona.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const luni = [...new Set([...luniDinApropiere, ...r.luni])].sort().reverse();
    const comuta = async (s, e) => {
      const p = new Set(s.prezenti);
      p.has(e.id) ? p.delete(e.id) : p.add(e.id);
      try {
        await api.post(`/ir/grupe/${g.id}/sedinta`, { zi: s.zi, prezenti: [...p] });
        deseneaza();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    };
    zona.replaceChildren(
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
        h('label', {}, 'Grupa', h('select', { onchange: (e) => merg({ g: e.target.value }) }, d.grupe.map((x) => h('option', { value: x.id, selected: x.id === g.id }, x.nume)))),
        h('label', {}, 'Luna', h('select', { onchange: (e) => merg({ luna: e.target.value }) }, luni.map((l) => h('option', { value: l, selected: l === luna }, numeLuna(l))))),
        h('button', { class: 'btn btn-primary', onclick: () => sedintaNoua(g, r, deseneaza) }, '➕ Ședință'),
        h('button', { class: 'btn', onclick: () => tiparit(`Catalog ÎR – ${g.nume} – ${numeLuna(luna)}`, catalogHtml(r)) }, '🖨️ Catalogul lunii'),
        h('button', { class: 'btn', onclick: () => tiparit(`Situația absențelor – ${numeLuna(luna)}`, absenteHtml(r)) }, '🖨️ Raportul absențelor')),
      r.sedinte.length
        ? h('div', { class: 'table-wrap' }, h('table', { class: 'table ir-catalog' },
            h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), r.sedinte.map((s) => h('th', { title: s.tema || '' }, s.zi.slice(8, 10), h('div', { class: 'muted small' }, ZILE[new Date(s.zi).getDay()]?.slice(0, 2) || ''))), h('th', { class: 'num' }, 'Prezent'), h('th', { class: 'num' }, 'Absențe'))),
            h('tbody', {}, r.elevi.map((e) => h('tr', {},
              h('td', {}, e.nume),
              r.sedinte.map((s) => h('td', { class: 'ir-cel' }, s.inscrisi.includes(e.id) ? h('button', { class: `ir-p ${s.prezenti.includes(e.id) ? 'da' : 'nu'}`, title: 'Apăsați ca să schimbați', onclick: () => comuta(s, e) }, s.prezenti.includes(e.id) ? '✓' : 'a') : h('span', { class: 'muted' }, '–'))),
              h('td', { class: 'num' }, `${e.prezent}/${e.sedinte}`),
              h('td', { class: 'num' }, e.absente ? h('b', { class: 'ir-da' }, e.absente) : '0')))),
            h('tfoot', {}, h('tr', {}, h('td', { class: 'muted small' }, 'Ce s-a lucrat'), r.sedinte.map((s) => h('td', { class: 'muted small ir-tema', title: s.tema }, (s.tema || '').slice(0, 18))), h('td', {}), h('td', {})))))
        : h('div', { class: 'empty' }, `Nicio ședință în ${numeLuna(luna)}. Apăsați „➕ Ședință” sau treceți ședința din „Ora remedială”.`),
      h('p', { class: 'muted small' }, '✓ = prezent, a = absent. Apăsați pe o căsuță ca să schimbați. Catalogul ÎR e separat de catalogul clasei și nu are note.'),
    );
  }
  await deseneaza();
  return card(null, zona);
}

function sedintaNoua(g, r, gata) {
  const zi = h('input', { type: 'date', value: azi(), max: azi() });
  const tema = h('input', { maxlength: 300, placeholder: 'ex. Citirea cuvintelor cu grupurile ce, ci' });
  const prez = new Set(g.elevi);
  const err = h('div', { class: 'form-error' });
  const nume = new Map(r.elevi.map((e) => [e.id, e.nume]));
  const m = modal({
    title: '➕ Ședință ÎR',
    body: h('div', { class: 'stack' }, h('label', {}, 'Data', zi), h('label', {}, 'Ce ați lucrat', tema),
      h('div', {}, h('b', {}, 'Prezenți: '), g.elevi.map((id) => h('label', { class: 'ir-zi' }, h('input', { type: 'checkbox', checked: true, onchange: (e) => (e.target.checked ? prez.add(id) : prez.delete(id)) }), nume.get(id) || `#${id}`))), err),
    actions: [h('button', { class: 'btn btn-primary', onclick: async () => {
      try {
        await api.post(`/ir/grupe/${g.id}/sedinta`, { zi: zi.value, tema: tema.value, prezenti: [...prez] });
        m.close();
        gata();
      } catch (ex) {
        err.textContent = ex.message;
      }
    } }, 'Salvează')],
  });
}

const antetDoc = (r, titlu) => `<div class="antet"><div>${esc(r.scoala)}</div><div>Anul școlar ${esc(r.clasa.an || '')}</div></div><h1>${esc(titlu)}</h1>
  <p class="sub">${esc(r.clasa.name)} · ${esc(r.grupa.nume)} · ${esc(MATERIE[r.grupa.materie])} · ${r.grupa.zile.map((z) => ZILE[z]).join(', ')}${r.grupa.ora ? `, ${esc(r.grupa.ora)}` : ''} · Cadrul didactic: ${esc(r.profesor)}</p>`;

function catalogHtml(r) {
  return `${antetDoc(r, `Catalog ÎR – ${numeLuna(r.luna)}`)}
  <table class="grila"><thead><tr><th>Nr.</th><th>Numele și prenumele</th>${r.sedinte.map((s) => `<th>${s.zi.slice(8, 10)}.${s.zi.slice(5, 7)}</th>`).join('')}<th>Abs.</th></tr></thead>
  <tbody>${r.elevi.map((e, i) => `<tr><td>${i + 1}</td><td class="st">${esc(e.nume)}</td>${r.sedinte.map((s) => `<td>${s.inscrisi.includes(e.id) ? (s.prezenti.includes(e.id) ? '✓' : 'a') : '–'}</td>`).join('')}<td>${e.absente}</td></tr>`).join('')}</tbody></table>
  <h2>Activitățile desfășurate</h2><table class="grila"><thead><tr><th>Data</th><th>Tema / competențele lucrate</th><th>Prezenți</th></tr></thead>
  <tbody>${r.sedinte.map((s) => `<tr><td>${s.zi.split('-').reverse().join('.')}</td><td class="st">${esc(s.tema)}</td><td>${s.prezenti.length}/${s.inscrisi.length}</td></tr>`).join('') || '<tr><td colspan="3">—</td></tr>'}</tbody></table>
  <p class="sub">✓ = prezent · a = absent. Activitățile de învățare remedială nu se notează.</p><div class="semn"><span>Cadru didactic: ____________________</span><span>Director: ____________________</span></div>`;
}

function absenteHtml(r) {
  const cu = r.elevi.filter((e) => e.absente);
  return `${antetDoc(r, `Situația absențelor la ÎR – ${numeLuna(r.luna)}`)}
  <p>În luna ${numeLuna(r.luna)} au avut loc ${r.sedinte.length} ședințe de învățare remedială.</p>
  <table class="grila"><thead><tr><th>Nr.</th><th>Numele și prenumele</th><th>Ședințe</th><th>Prezent</th><th>Absențe</th></tr></thead>
  <tbody>${r.elevi.map((e, i) => `<tr><td>${i + 1}</td><td class="st">${esc(e.nume)}</td><td>${e.sedinte}</td><td>${e.prezent}</td><td>${e.absente}</td></tr>`).join('')}</tbody></table>
  <p>${cu.length ? `Copii cu absențe: ${cu.map((e) => `${esc(e.nume)} (${e.absente})`).join(', ')}.` : 'Nicio absență în această lună.'}</p>
  <div class="semn"><span>Cadru didactic: ____________________</span><span>Data: __________</span></div>`;
}

// =====================================================================  📄 FIȘE ȘI ACORDURI
async function fise(d, incarca) {
  const c = d.clasa;
  const salveaza = async (e, camp, v) => {
    try {
      await api.put(`/ir/elevi/${e.id}`, { [camp]: v || null });
      e[camp] = v || null;
      toast('Salvat.');
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const grupa = new Map(d.grupe.map((g) => [g.id, g.nume]));
  return h('div', { class: 'stack' },
    card('Documentele pentru părinți', h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, 'Pentru fiecare copil din ÎR: 📋 planul individualizat de învățare (PII, cu obiective pe domenii, propuse din evaluare), 🏠 tema de recuperare acasă (doar pentru el; părintele o vede în linkul pentru părinți) și 📈 fișa de progres. '),
      h('p', { class: 'muted small' }, 'Participarea la ÎR se face cu acordul scris al părintelui. Tipăriți formularul pentru toți copiii din grupe (sau pentru unul singur, din rândul lui) și notați data la care l-ați primit semnat.'),
      h('div', { class: 'actions', style: { flexWrap: 'wrap' } },
        h('button', { class: 'btn', onclick: () => acordDoc(d, d.elevi.filter((e) => e.grupa)) }, '🖨️ Acordurile copiilor din grupe'),
        h('button', { class: 'btn', onclick: () => acordDoc(d, [null]) }, '🖨️ Un formular gol'),
        h('button', { class: 'btn', onclick: () => retragereDoc(d, [null]) }, '🖨️ Cerere de retragere (goală)')))),
    card('Copiii', h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), h('th', {}, 'Grupa'), h('th', {}, 'Acord primit'), h('th', {}, 'Retras'), h('th', {}, ''))),
      h('tbody', {}, d.elevi.map((e) => h('tr', { class: e.grupa || e.acord_la ? '' : 'stins' },
        h('td', {}, e.nume),
        h('td', {}, e.grupa ? grupa.get(e.grupa) : h('span', { class: 'muted small' }, '–')),
        h('td', {}, h('input', { type: 'date', value: e.acord_la || '', max: azi(), onchange: (ev) => salveaza(e, 'acord_la', ev.target.value) })),
        h('td', {}, h('input', { type: 'date', value: e.retras_la || '', max: azi(), onchange: (ev) => salveaza(e, 'retras_la', ev.target.value) })),
        h('td', {}, h('div', { class: 'actions' },
          h('button', { class: 'btn btn-sm btn-primary', onclick: () => planPii(e.id) }, '📋 PII'),
          h('button', { class: 'btn btn-sm', onclick: () => temaRecuperare(e, d) }, '🏠 Temă acasă'),
          h('button', { class: 'btn btn-sm', onclick: () => fisaProgres(e.id) }, '📈 Fișa de progres'),
          h('button', { class: 'btn btn-sm', onclick: () => acordDoc(d, [e]) }, 'Acord'),
          h('button', { class: 'btn btn-sm', onclick: () => retragereDoc(d, [e]) }, 'Retragere'))))))))),
  );
}

function acordDoc(d, elevi) {
  if (!elevi.length) return toast('Niciun copil în grupe încă.', 'error');
  const c = d.clasa;
  const una = (e) => `<section class="pagina"><h1>Acordul părintelui pentru participarea la activitățile de învățare remedială</h1>
  <p>Subsemnatul/Subsemnata ______________________________________, părinte/reprezentant legal al elevului/elevei
  <b>${e ? esc(e.nume) : '______________________________'}</b>, din <b>${esc(c.name)}</b>, am fost informat/ă că, în urma evaluării,
  copilul meu poate beneficia de activități de învățare remedială (ÎR) la limba română și/sau matematică, desfășurate la școală,
  în grupe mici, de regulă de două ori pe săptămână, câte 45 de minute.</p>
  <p>Am luat la cunoștință că aceste activități nu se notează și nu au calificative, că progresul copilului este urmărit printr-o fișă individuală pe care o pot consulta, și că pot retrage acordul oricând, printr-o cerere scrisă.</p>
  <p class="opt">☐ <b>SUNT DE ACORD</b> ca fiul meu/fiica mea să participe la activitățile de învățare remedială.</p>
  <p class="opt">☐ <b>NU SUNT DE ACORD</b>.</p>
  <p>Telefon de contact al părintelui: ____________________</p>
  <div class="semn"><span>Data: ______________</span><span>Semnătura părintelui: ____________________</span></div>
  <p class="sub">Formular orientativ, după metodologia învățării remediale în învățământul primar. Școala îl poate completa cu antetul și numărul de înregistrare.</p></section>`;
  tiparit('Acordul părintelui (ÎR)', elevi.map(una).join(''), { mesaj: `${elevi.length} ${elevi.length === 1 ? 'formular' : 'formulare'}, câte unul pe pagină.` });
}

function retragereDoc(d, elevi) {
  const c = d.clasa;
  const una = (e) => `<section class="pagina"><h1>Cerere de retragere din activitățile de învățare remedială</h1>
  <p>Subsemnatul/Subsemnata ______________________________________, părinte/reprezentant legal al elevului/elevei
  <b>${e ? esc(e.nume) : '______________________________'}</b>, din <b>${esc(c.name)}</b>, vă rog să aprobați retragerea copilului meu
  din activitățile de învățare remedială, începând cu data de ______________.</p>
  <p>Motivul (opțional): ____________________________________________________________</p>
  <div class="semn"><span>Data: ______________</span><span>Semnătura părintelui: ____________________</span></div></section>`;
  tiparit('Cerere de retragere (ÎR)', elevi.map(una).join(''));
}

/** Fișa de progres individual: evaluările pe competențe (de la prima la ultima), cum merge acum, prezența, ce s-a lucrat. */
async function fisaProgres(id) {
  let f;
  try {
    f = await api.get(`/ir/elevi/${id}/fisa`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const obiective = h('textarea', { rows: 3, maxlength: 2000, placeholder: 'ex. Să citească fluent propoziții scurte; să adune și să scadă până la 100 cu trecere peste ordin.' }, f.obiective);
  const observatii = h('textarea', { rows: 3, maxlength: 2000, placeholder: 'Ce ați observat: ce merge, ce îl ajută, ce mai trebuie exersat.' }, f.observatii);
  obiective.value = f.obiective;
  observatii.value = f.observatii;
  const frame = h('iframe', { class: 'ir-tipar', title: 'Fișa de progres' });
  const randeaza = () => (frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Fișa de progres – ${esc(f.elev.nume)}</title><style>${CSS_TIPAR}</style></head><body>${fisaHtml(f, obiective.value, observatii.value)}</body></html>`);
  let t;
  const salveaza = () => {
    clearTimeout(t);
    t = setTimeout(async () => {
      randeaza();
      try {
        await api.put(`/ir/elevi/${id}`, { obiective: obiective.value, observatii: observatii.value });
      } catch (ex) {
        toast(ex.message, 'error');
      }
    }, 600);
  };
  obiective.addEventListener('input', salveaza);
  observatii.addEventListener('input', salveaza);
  randeaza();
  modal({
    title: `📈 Fișa de progres: ${f.elev.nume}`,
    wide: true,
    body: h('div', { class: 'stack' }, h('label', {}, 'Obiectivele de învățare (planul copilului)', obiective), h('label', {}, 'Observațiile dumneavoastră', observatii), h('p', { class: 'muted small' }, 'Se salvează singure. Fișa se tipărește pe A4 sau „Salvează ca PDF”.'), frame),
    actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')],
  });
}

function fisaHtml(f, obiective, observatii) {
  const st = (r) => (r && r.stare ? `${STARE[r.stare][0]} ${STARE[r.stare][1]} (${r.procent}%)` : '—');
  const materii = ['romana', 'matematica'];
  const tabel = (m) => {
    const ev = f.evaluari.filter((e) => e.materie === m);
    if (!ev.length && !Object.keys(f.acum[m] || {}).length) return '';
    return `<h2>${MATERIE[m]}</h2><table class="grila"><thead><tr><th>Competența</th>${ev.map((e) => `<th>${e.tip === 'initiala' ? 'Inițial' : 'Progres'}<br><small>${e.data.split('-').reverse().join('.')}</small></th>`).join('')}<th>Acum<br><small>ultimele 45 de zile</small></th></tr></thead>
    <tbody>${f.domenii[m].map((x) => `<tr><td class="st">${x.icon} ${esc(x.nume)}</td>${ev.map((e) => `<td>${st(e.domenii[x.cheie])}</td>`).join('')}<td>${st(f.acum[m]?.[x.cheie])}</td></tr>`).join('')}</tbody></table>`;
  };
  return `<div class="antet"><div>${esc(f.scoala)}</div><div>Anul școlar ${esc(f.clasa.an || '')}</div></div>
  <h1>Fișa de progres individual – învățare remedială</h1>
  <p class="sub">Elevul/eleva: <b>${esc(f.elev.nume)}</b> · ${esc(f.clasa.name)} · Cadrul didactic: ${esc(f.profesor)}<br>
  Acordul părintelui: ${f.acord_la ? f.acord_la.split('-').reverse().join('.') : '—'}${f.retras_la ? ` · Retras: ${f.retras_la.split('-').reverse().join('.')}` : ''} ·
  Prezență: ${f.prezenta.prezent} din ${f.prezenta.sedinte} ședințe</p>
  ${materii.map(tabel).join('') || '<p>Copilul nu are încă evaluări.</p>'}
  <h2>Obiectivele de învățare</h2><div class="cutie">${esc(obiective) || '&nbsp;'}</div>
  <h2>Ce am lucrat la ÎR</h2>${f.sedinte.length ? `<table class="grila"><thead><tr><th>Data</th><th>Tema</th><th>Prezent</th></tr></thead><tbody>${f.sedinte.map((s) => `<tr><td>${s.zi.split('-').reverse().join('.')}</td><td class="st">${esc(s.tema)}</td><td>${s.prezent ? '✓' : 'a'}</td></tr>`).join('')}</tbody></table>` : '<p>—</p>'}
  ${f.fluenta?.length ? `<h2>Citirea fluentă (cuvinte corecte pe minut)</h2><table class="grila"><thead><tr><th>Data</th><th>Textul</th><th>Cuv./min</th><th>Acuratețe</th></tr></thead><tbody>${f.fluenta.map((x) => `<tr><td>${x.zi.split('-').reverse().join('.')}</td><td class="st">${esc(x.titlu)}</td><td>${x.cpm}</td><td>${x.acuratete}%</td></tr>`).join('')}</tbody></table>` : ''}
  ${f.bilete.length ? `<p class="sub">Biletele de ieșire de la ÎR: ${f.bilete.map((b) => `${b.correct}/${b.total}`).join(' · ')}</p>` : ''}
  <h2>Observații</h2><div class="cutie">${esc(observatii) || '&nbsp;'}</div>
  <p class="sub">✅ formată (75%+) · 🟡 în curs de formare (50–74%) · 🔴 neformată (sub 50%). Fișa nu conține note sau calificative.</p>
  <div class="semn"><span>Cadru didactic: ____________________</span><span>Părinte: ____________________</span></div>`;
}

// =====================================================================  📋 PLANUL INDIVIDUALIZAT DE ÎNVĂȚARE (PII)
const fmt = (z) => (z ? z.split('-').reverse().join('.') : '—');

async function planPii(id) {
  let f;
  try {
    f = await api.get(`/ir/elevi/${id}/pii`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const p = structuredClone(f.pii || f.propunere);
  const nou = !f.pii;
  const inceput = h('input', { type: 'date', value: p.inceput || azi() });
  const revizuire = h('input', { type: 'date', value: p.revizuire || '' });
  const sprijin = h('textarea', { rows: 2, maxlength: 1500 }, p.sprijin || '');
  const familie = h('textarea', { rows: 2, maxlength: 1500 }, p.familie || '');
  const responsabil = h('input', { value: p.responsabil || '', maxlength: 120 });
  const lista = h('div', { class: 'stack' });
  const err = h('div', { class: 'form-error' });
  const nume = (m, k) => f.domenii[m]?.find((x) => x.cheie === k);
  const deseneaza = () => lista.replaceChildren(
    ...p.obiective.map((o, i) => {
      const dom = h('select', { onchange: (e) => { const [m, k] = e.target.value.split(':'); Object.assign(o, { materie: m, domeniu: k }); } },
        Object.entries(f.domenii).map(([m, l]) => h('optgroup', { label: MATERIE[m] }, l.map((x) => h('option', { value: `${m}:${x.cheie}`, selected: o.materie === m && o.domeniu === x.cheie }, `${x.icon} ${x.nume}`)))));
      const camp = (k, rows, max) => {
        const t = h('textarea', { rows, maxlength: max, oninput: (e) => (o[k] = e.target.value) }, o[k] || '');
        t.value = o[k] || '';
        return t;
      };
      return h('div', { class: 'ir-pii-ob' },
        h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
          h('b', {}, `${i + 1}.`),
          h('label', {}, 'Domeniul', dom),
          h('label', {}, 'Termen', h('input', { type: 'date', value: o.termen || '', onchange: (e) => (o.termen = e.target.value) })),
          h('label', {}, 'Stare', h('select', { onchange: (e) => (o.stare = e.target.value) }, Object.entries(f.stari_obiectiv).map(([k, t]) => h('option', { value: k, selected: (o.stare || 'nou') === k }, t)))),
          o.start != null ? h('span', { class: 'muted small' }, `punct de plecare: ${o.start}%`) : null,
          h('button', { class: 'btn btn-ghost btn-sm', title: 'Scoate obiectivul', onclick: () => { p.obiective.splice(i, 1); deseneaza(); } }, '🗑️')),
        h('label', {}, 'Obiectivul', camp('obiectiv', 2, 400)),
        h('label', {}, 'Activități și metode', camp('activitati', 2, 600)));
    }),
    h('button', { class: 'btn btn-sm', onclick: () => { p.obiective.push({ materie: 'romana', domeniu: 'citire', obiectiv: '', activitati: '', termen: p.revizuire || '', stare: 'nou' }); deseneaza(); } }, '➕ Obiectiv'));
  deseneaza();
  const lucru = f.lucru.length
    ? h('p', { class: 'muted small' }, 'De lucrat (din evaluări și din ce a lucrat recent): ', f.lucru.map((x) => `${nume(x.materie, x.domeniu)?.icon || ''} ${nume(x.materie, x.domeniu)?.nume || x.domeniu} ${x.procent}%`).join(' · '))
    : null;
  const m = modal({
    title: `📋 PII: ${f.elev.nume}`,
    wide: true,
    body: h('div', { class: 'stack' },
      nou ? h('div', { class: 'note' }, f.lucru.length ? 'Planul de mai jos e o propunere făcută din evaluarea copilului. Schimbați ce credeți și salvați.' : 'Planul de mai jos e un punct de plecare (citire și calcul). După evaluarea inițială, platforma propune obiectivele pe domeniile de lucru ale copilului.') : h('p', { class: 'muted small' }, `Salvat ultima dată: ${fmtDate(f.pii.updated_at.slice(0, 10))}`),
      lucru,
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } }, h('label', {}, 'Începe la', inceput), h('label', {}, 'Revizuirea planului', revizuire), h('label', { style: { flex: 1 } }, 'Responsabil', responsabil)),
      h('h3', {}, 'Obiectivele'), lista,
      h('label', {}, 'Măsuri de sprijin', sprijin),
      h('label', {}, 'Implicarea familiei', familie),
      f.teme.length ? h('p', { class: 'muted small' }, `Teme de recuperare: ${f.teme.map((t) => `${fmtDate(t.data)} ${t.facuta ? `✓ ${t.corecte}/${t.total}` : '⏳'}`).join(' · ')}`) : null,
      err),
    actions: [
      h('button', { class: 'btn', onclick: () => tiparit('PII', piiHtml(f, { ...p, inceput: inceput.value, revizuire: revizuire.value, sprijin: sprijin.value, familie: familie.value, responsabil: responsabil.value })) }, '🖨️ Tipărește'),
      h('button', { class: 'btn btn-primary', onclick: async () => {
        try {
          const r = await api.put(`/ir/elevi/${id}/pii`, { inceput: inceput.value, revizuire: revizuire.value || null, obiective: p.obiective, sprijin: sprijin.value, familie: familie.value, responsabil: responsabil.value });
          f.pii = r.pii;
          m.close();
          toast('Planul e salvat.');
        } catch (ex) {
          err.textContent = ex.message;
        }
      } }, '💾 Salvează planul'),
    ],
  });
}

function piiHtml(f, p) {
  const dom = (o) => f.domenii[o.materie]?.find((x) => x.cheie === o.domeniu);
  return `<div class="antet"><div>${esc(f.scoala)}</div><div>Anul școlar ${esc(f.clasa.an || '')}</div></div>
  <h1>Plan individualizat de învățare (PII) – învățare remedială</h1>
  <p class="sub">Elevul/eleva: <b>${esc(f.elev.nume)}</b> · ${esc(f.clasa.name)} · Cadrul didactic: ${esc(f.profesor)}<br>
  Perioada: ${fmt(p.inceput)} – ${fmt(p.revizuire)} · Acordul părintelui: ${fmt(f.acord_la)} · Responsabil: ${esc(p.responsabil) || '—'}</p>
  <h2>Obiectivele de învățare</h2>
  <table class="grila"><thead><tr><th>Nr.</th><th>Domeniul</th><th>Obiectivul</th><th>Activități și metode</th><th>Termen</th><th>Stare</th></tr></thead>
  <tbody>${p.obiective.map((o, i) => `<tr><td>${i + 1}</td><td class="st">${dom(o)?.icon || ''} ${esc(dom(o)?.nume || '')}<br><small>${MATERIE[o.materie]}${o.start != null ? ` · plecare ${o.start}%` : ''}</small></td><td class="st">${esc(o.obiectiv)}</td><td class="st">${esc(o.activitati)}</td><td>${fmt(o.termen)}</td><td>${esc(f.stari_obiectiv[o.stare || 'nou'])}</td></tr>`).join('')}</tbody></table>
  <h2>Măsuri de sprijin</h2><div class="cutie">${esc(p.sprijin) || '&nbsp;'}</div>
  <h2>Implicarea familiei</h2><div class="cutie">${esc(p.familie) || '&nbsp;'}</div>
  <h2>Revizuirea planului</h2><div class="cutie">Data: ${fmt(p.revizuire)}. Ce s-a atins / ce se schimbă: &nbsp;</div>
  <p class="sub">Planul nu conține note sau calificative. Progresul se urmărește în fișa de progres individual.</p>
  <div class="semn"><span>Cadru didactic: ____________________</span><span>Părinte: ____________________</span></div>`;
}

// =====================================================================  🏠 TEMA DE RECUPERARE ACASĂ
async function temaRecuperare(e, d) {
  let f;
  try {
    f = await api.get(`/ir/elevi/${e.id}/pii`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const deLucru = new Set(f.lucru.map((x) => x.domeniu));
  const materie = h('select', {}, Object.keys(f.domenii).map((m) => h('option', { value: m, selected: f.lucru[0]?.materie === m }, MATERIE[m])));
  const dom = h('div', { class: 'ir-dom-alege' });
  const alese = new Set();
  const deseneaza = () => {
    alese.clear();
    const l = f.domenii[materie.value];
    l.filter((x) => deLucru.has(x.cheie)).forEach((x) => alese.add(x.cheie));
    if (!alese.size) alese.add(l[0].cheie);
    dom.replaceChildren(...l.map((x) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: alese.has(x.cheie), onchange: (ev) => (ev.target.checked ? alese.add(x.cheie) : alese.delete(x.cheie)) }), `${x.icon} ${x.nume}`, deLucru.has(x.cheie) ? h('span', { class: 'muted small' }, ' (de lucrat)') : null)));
  };
  materie.onchange = deseneaza;
  deseneaza();
  const count = h('select', {}, [5, 10, 15].map((n) => h('option', { value: n, selected: n === 10 }, `${n} întrebări`)));
  const nivel = h('select', {}, h('option', { value: 'usor' }, 'Ușor, apoi normal'), h('option', { value: 'normal' }, 'Normal'));
  const err = h('div', { class: 'form-error' });
  const m = modal({
    title: `🏠 Temă de recuperare: ${e.nume}`,
    body: h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, 'O temă doar pentru acest copil, cu întrebări din lecțiile clasei, pe domeniile alese. Copilul o face acasă cu linkul temei (are 7 zile); părintele o vede în linkul pentru părinți. Vedeți rezultatul în „Teme” și în PII.'),
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } }, h('label', {}, 'Materia', materie), h('label', {}, 'Câte', count), h('label', {}, 'Nivelul', nivel)),
      h('div', {}, h('b', {}, 'Domeniile'), dom),
      err),
    actions: [
      h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'),
      h('button', { class: 'btn btn-primary', onclick: async () => {
        try {
          const r = await api.post(`/ir/elevi/${e.id}/tema`, { materie: materie.value, domenii: [...alese], count: Number(count.value), nivel: nivel.value });
          m.close();
          const link = linkTema(r.homework.code);
          modal({
            title: '✅ Tema e gata',
            body: h('div', { class: 'stack' },
              h('p', {}, `„${r.homework.title}” pentru ${e.nume}, ${r.homework.count} întrebări, până la ${fmtDate(r.homework.due_on)}.`),
              h('p', { class: 'muted small' }, 'Trimiteți linkul părintelui (sau dați-i codul temei). Copilul își alege numele și răspunde; vede explicațiile la greșeli.'),
              h('div', { class: 'actions' }, h('input', { value: link, readonly: true, style: { flex: 1 }, onfocus: (ev) => ev.target.select() }), h('button', { class: 'btn', onclick: () => navigator.clipboard?.writeText(link).then(() => toast('Linkul e copiat.')) }, '📋 Copiază'))),
          });
        } catch (ex) {
          err.textContent = ex.message;
        }
      } }, '🏠 Dă tema'),
    ],
  });
}

const CSS_TIPAR = `
  @page { size: A4; margin: 14mm; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #1d2330; font-size: 12.5px; line-height: 1.45; margin: 0; }
  h1 { font-size: 18px; margin: 6px 0 4px; } h2 { font-size: 14px; margin: 14px 0 6px; }
  .antet { display: flex; justify-content: space-between; font-size: 11px; color: #555; border-bottom: 1px solid #bbb; padding-bottom: 4px; }
  .sub { color: #555; font-size: 11.5px; }
  table.grila { border-collapse: collapse; width: 100%; margin: 4px 0; }
  .grila th, .grila td { border: 1px solid #999; padding: 3px 5px; text-align: center; font-size: 11.5px; }
  .grila td.st { text-align: left; } .grila th { background: #f0f2f6; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .cutie { border: 1px solid #999; min-height: 48px; padding: 6px; white-space: pre-wrap; }
  .semn { display: flex; justify-content: space-between; margin-top: 28px; }
  .pagina { break-after: page; } .pagina:last-child { break-after: auto; }
  .opt { font-size: 14px; margin: 10px 0; }
  ol.ex li { margin: 0 0 12px; } ol.ex small { color: #777; text-transform: uppercase; font-size: 9px; margin-right: 4px; }
  .var { display: flex; flex-wrap: wrap; gap: 4px 22px; margin-top: 4px; } .viz { font-size: 18px; }
  .raspunsuri { margin-top: 18px; border-top: 1px dashed #999; padding-top: 6px; font-size: 10.5px; color: #555; }
`;
