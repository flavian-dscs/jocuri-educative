// Testele de unitate și calificativele clasei.
// Testul: aceleași întrebări pentru toți, din lecțiile unei unități, pe tabletă (cod / QR) sau pe foi tipărite.
// Calificativele (FB, B, S, I): platforma le PROPUNE din teste și exerciții; învățătorul le confirmă sau le schimbă.
import { api } from '../api.js';
import { h, card, pageHead, modal, toast, confirmModal, fmtDate, cate } from '../ui.js';
import { procentBara } from '../materii-nume.js';
import { hartie } from './bilet.js';

const CALIF = ['FB', 'B', 'S', 'I'];
const NUME_CALIF = { FB: 'Foarte bine', B: 'Bine', S: 'Suficient', I: 'Insuficient' };
const linkTest = (code) => `${location.origin}/tema/${code}`;
const pragText = (praguri) => praguri.filter(([, p]) => p > 0).map(([c, p]) => `${c} de la ${p}%`).join(', ');

/** Eticheta colorată a unui calificativ (propus = punctat, pus de învățător = plin). */
export function calif(c, { propus = false, mic = false } = {}) {
  if (!c) return h('span', { class: 'muted' }, '—');
  return h('span', { class: `calif calif-${c} ${propus ? 'propus' : ''} ${mic ? 'mic' : ''}`, title: `${NUME_CALIF[c]}${propus ? ' (propus)' : ''}` }, c);
}

/** Cele 4 butoane FB / B / S / I; `ales` e calificativul pus, `propus` cel sugerat. */
function alegeCalif(ales, propus, laAlegere) {
  return h('div', { class: 'calif-alege' }, CALIF.map((c) => h('button', {
    type: 'button',
    class: `calif-btn calif-${c} ${ales === c ? 'ales' : ''} ${!ales && propus === c ? 'sugerat' : ''}`,
    title: NUME_CALIF[c],
    onclick: () => laAlegere(ales === c ? null : c),
  }, c)));
}

export async function evaluarePagina({ params }) {
  const tab = location.pathname.endsWith('/calificative') ? 'calificative' : 'teste';
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const licenseOk = ['activa', 'expira_curand'].includes(d.license.status);
  const titlu = tab === 'teste' ? '📋 Teste de unitate' : '🏅 Calificative';
  const taburi = h('div', { class: 'eval-taburi' },
    h('a', { href: `/clasa/${c.id}/teste`, 'data-link': '', class: `btn ${tab === 'teste' ? 'btn-primary' : ''}` }, '📋 Teste de unitate'),
    c.grade === 0 ? null : h('a', { href: `/clasa/${c.id}/calificative`, 'data-link': '', class: `btn ${tab === 'calificative' ? 'btn-primary' : ''}` }, '🏅 Calificative'));
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  if (tab === 'calificative' && c.grade === 0) {
    corp.replaceChildren(h('div', { class: 'empty' }, 'La clasa pregătitoare nu se dau calificative. Progresul copiilor se trece în ', h('a', { href: `/clasa/${c.id}/raport-anual`, 'data-link': '' }, 'raportul anual'), ', pe domenii.'));
  } else (tab === 'teste' ? teste : calificative)(c, corp, licenseOk);
  return h('div', { class: 'sectiune-clasa evaluare' },
    pageHead(titlu, {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: titlu.replace(/^\S+\s/, '') }],
      sub: tab === 'teste'
        ? 'La finalul unei unități: un test cu aceleași întrebări pentru toți, pe tabletă sau pe hârtie. Vedeți pe loc rezultatul fiecărui copil și calificativul propus.'
        : 'Platforma propune calificativul din teste și din exercițiile la materiile din programă. Dumneavoastră decideți: confirmați propunerea sau alegeți alt calificativ.',
    }),
    taburi,
    corp);
}

// =====================================================================  📋 TESTE
async function teste(c, corp, licenseOk) {
  let r;
  try {
    r = await api.get(`/classes/${c.id}/evaluare`);
  } catch (ex) {
    return corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
  }
  const reincarca = () => teste(c, corp, licenseOk);
  const peMaterii = new Map();
  for (const u of r.unitati) {
    if (!peMaterii.has(u.subject)) peMaterii.set(u.subject, []);
    peMaterii.get(u.subject).push(u);
  }
  // întâi materiile la care s-a lucrat (au răspunsuri sau teste)
  const materii = [...peMaterii.entries()].sort((a, b) => scor(b[1]) - scor(a[1]));
  function scor(lista) {
    return lista.reduce((s, u) => s + u.raspunsuri + 1000 * u.teste.length, 0);
  }
  const deschise = r.unitati.flatMap((u) => u.teste.filter((t) => !t.closed).map((t) => ({ ...t, u })));
  corp.replaceChildren(...[
    deschise.length
      ? card('🟢 Teste deschise acum', h('div', { class: 'stack' }, deschise.map((t) =>
          h('div', { class: 'eval-deschis' },
            h('div', {}, h('b', {}, t.title), h('div', { class: 'muted small' }, `${t.u.materie} · cod ${t.code} · ${t.trimise} ${t.trimise === 1 ? 'copil a trimis' : 'copii au trimis'}`)),
            h('button', { class: 'btn btn-primary btn-sm', onclick: () => testul(c, t.id, reincarca) }, 'Deschide')))))
      : null,
    ...materii.map(([, lista]) =>
      card(lista[0].materie, h('div', { class: 'eval-unitati' }, lista.map((u) =>
        h('div', { class: 'eval-unitate' },
          h('div', { class: 'eval-unitate-cap' },
            h('div', {}, h('b', {}, u.unitate), h('div', { class: 'muted small' }, `${u.lectii.length} ${u.lectii.length === 1 ? 'lecție' : 'lecții'}${u.raspunsuri ? ` · ${u.raspunsuri} răspunsuri la exerciții` : ' · încă nu s-a lucrat'}`)),
            u.raspunsuri ? procentBara(h, u.procent) : h('span'),
            h('button', { class: `btn btn-sm ${u.teste.length ? '' : 'btn-accent'}`, disabled: !licenseOk, onclick: () => testNou(c, u, reincarca) }, u.teste.length ? '+ Alt test' : '📋 Test'),
          ),
          u.teste.length
            ? h('div', { class: 'eval-teste' }, u.teste.map((t) =>
                h('button', { class: 'eval-test', onclick: () => testul(c, t.id, reincarca) },
                  h('span', {}, t.closed ? '🔒 ' : '🟢 ', fmtDate(t.created_at)),
                  h('span', { class: 'muted small' }, cate(t.trimise, 'rezultat', 'rezultate')),
                  h('span', { class: 'eval-distrib' }, CALIF.map((k) => (t.distributie[k] ? h('span', {}, calif(k, { mic: true, propus: t.confirmate < t.trimise }), `×${t.distributie[k]}`) : null))),
                  t.trimise && t.confirmate < t.trimise ? h('span', { class: 'badge warn' }, 'de confirmat') : t.trimise ? h('span', { class: 'badge good' }, '✔ confirmate') : null)))
            : null,
        )))),
    ),
    r.unitati.length ? null : h('div', { class: 'empty' }, 'Nu am găsit unități pentru clasa aceasta.'),
  ].filter(Boolean));
}

/** Fereastra „Test de unitate nou”. */
export function testNou(c, u, onDone) {
  // 🗓️ la pachetele de sezon sunt bifate doar cele a căror perioadă a început anul școlar acesta (`bifat: false` = încă nu)
  const alese = new Set(u.lectii.filter((l) => l.bifat !== false).map((l) => l.id));
  const err = h('div', { class: 'form-error' });
  const titlu = h('input', { class: 'input', value: `Test: ${u.unitate}`.slice(0, 80), maxlength: 80 });
  const count = h('select', { class: 'input' }, [10, 15, 20].map((n) => h('option', { value: n, selected: n === (u.lectii.length > 4 ? 15 : 10) }, `${n} întrebări`)));
  const arata = h('input', { type: 'checkbox' });
  const form = h('form', { class: 'form' },
    h('p', { class: 'muted' }, `${u.materie} · ${u.unitate}. Toți copiii primesc aceleași întrebări, din lecțiile bifate. Nu se închide singur: îl închideți dumneavoastră când au terminat toți.`),
    h('label', { class: 'field' }, h('span', {}, 'Titlul'), titlu),
    h('label', { class: 'field' }, h('span', {}, 'Câte întrebări'), count),
    h('div', { class: 'stack', style: { gap: '4px' } }, h('b', {}, u.sezon ? 'Din pachetele:' : 'Din lecțiile:'),
      u.sezon ? h('p', { class: 'muted small' }, 'Sunt bifate pachetele a căror perioadă a început în anul școlar de acum. Le puteți bifa și pe celelalte.') : null,
      u.lectii.map((l) => {
        const cb = h('input', { type: 'checkbox', checked: alese.has(l.id), onchange: () => (cb.checked ? alese.add(l.id) : alese.delete(l.id)) });
        return h('label', { class: 'lectie-opt' }, cb, h('span', {}, l.titlu, l.perioada ? h('span', { class: 'muted small' }, ` · ${l.perioada} · ${l.intrebari} întrebări`) : null));
      })),
    h('label', { class: 'lectie-opt' }, arata, h('span', {}, h('b', {}, 'La final, copilul vede ce a greșit'), h('div', { class: 'muted small' }, 'De obicei, la test nu: răspunsurile le discutați împreună, după ce termină toți.'))),
    err);
  const submit = h('button', { class: 'btn btn-primary', type: 'submit' }, '📋 Pornește testul');
  const m = modal({ title: '📋 Test de unitate', wide: true, body: form, actions: [h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Renunță'), submit] });
  submit.addEventListener('click', (e) => (e.preventDefault(), form.requestSubmit()));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    if (!alese.size) return (err.textContent = 'Bifați cel puțin o lecție.');
    submit.disabled = true;
    try {
      const r = await api.post(`/classes/${c.id}/homework`, { kind: 'test', unitate: u.cheie, lessons: [...alese], count: Number(count.value), title: titlu.value.trim() || `Test: ${u.unitate}`, show_answers: arata.checked });
      m.close();
      onDone?.();
      testul(c, r.homework.id, onDone);
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      submit.disabled = false;
    }
  });
}

/** Testul: codul pentru tablete, foile de tipărit, rezultatele și calificativele fiecărui copil. */
export async function testul(c, id, onChange) {
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const actiuni = h('div', { class: 'actions', style: { flexWrap: 'wrap', marginTop: '14px' } });
  let d = null; // /homework/:id (întrebări, elevi, răspunsuri)
  let r = null; // /teste/:id (procent, propus, calificativ)
  const alegeri = new Map(); // ce a schimbat învățătorul și n-a salvat încă
  let timer = null;
  let iframe = null;
  const m = modal({
    title: '📋 Test de unitate',
    wide: true,
    body: h('div', {}, corp, actiuni),
    onClose: () => {
      clearInterval(timer);
      iframe?.remove();
      window.removeEventListener('message', laMesaj);
      onChange?.();
    },
  });
  const laMesaj = (ev) => ev.origin === location.origin && ev.data?.tip === 'bilet-pregatit' && incarca();
  window.addEventListener('message', laMesaj);

  async function incarca() {
    try {
      [d, r] = await Promise.all([api.get(`/homework/${id}`), api.get(`/teste/${id}`)]);
    } catch (ex) {
      return corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    // întrebările se aleg o singură dată, de pagina testului (are banca de întrebări): o deschidem ascuns
    if (!d.questions && !iframe) {
      iframe = h('iframe', { src: `/tema/${d.homework.code}?mod=pregateste`, style: { display: 'none' }, title: 'pregătire' });
      document.body.append(iframe);
    }
    deseneaza();
  }

  function deseneaza() {
    const t = d.homework;
    const url = linkTest(t.code);
    const cu = r.elevi.filter((e) => e.trimis);
    const deConfirmat = cu.filter((e) => !e.calificativ || alegeri.has(e.id));
    const final = (e) => (alegeri.has(e.id) ? alegeri.get(e.id) : e.calificativ);
    const distrib = Object.fromEntries(CALIF.map((k) => [k, cu.filter((e) => (final(e) || e.propus) === k).length]));
    corp.replaceChildren(...[
      h('div', { class: 'bilet-sus' },
        h('div', { class: 'stack', style: { flex: 1 } },
          h('h3', { style: { margin: 0 } }, t.title),
          h('div', { class: 'muted small' }, `${r.test.materie} · ${r.test.unitate} · ${t.count} întrebări · ${t.show_answers ? 'copiii văd la final ce au greșit' : 'copiii nu văd răspunsurile'}`),
          t.closed ? h('span', { class: 'badge' }, '🔒 Testul e închis') : h('div', { class: 'muted small' }, 'Deschis până îl închideți dumneavoastră.'),
          t.closed ? null : h('div', { class: 'stack', style: { gap: '6px' } }, h('b', {}, '📱 Cu tableta: '), h('div', { class: 'tema-cod' }, t.code), h('div', { class: 'muted small' }, `${location.host}/tema → codul ${t.code}`)),
          h('b', { style: { marginTop: '6px' } }, '📄 Pe hârtie:'),
          h('div', { class: 'actions' },
            h('a', { class: 'btn', href: `${url}?mod=bilete`, target: '_blank', rel: 'noopener' }, '🖨️ Tipărește foile de test'),
            h('a', { class: 'btn', href: `${url}?mod=proiectie`, target: '_blank', rel: 'noopener' }, '📽️ Proiectează întrebările'),
            h('button', { class: 'btn btn-accent', disabled: !d.questions, onclick: () => hartie(d, incarca) }, '✍️ Trec răspunsurile de pe foi'),
          ),
        ),
        t.closed ? null : h('img', { class: 'bilet-qr', src: `/api/qr.svg?text=${encodeURIComponent(url)}`, alt: `Cod QR pentru ${url}` }),
      ),
      h('div', { class: 'bilet-total' }, h('b', {}, `${cu.length} din ${r.elevi.length}`), ' copii au terminat', t.closed ? '' : h('span', { class: 'muted small' }, ' · se actualizează singur')),
      cu.length ? h('div', { class: 'eval-distrib mare' }, CALIF.map((k) => h('span', {}, calif(k), ` ${distrib[k]}`))) : null,
      cu.length
        ? h('div', { class: 'table-wrap' }, h('table', { class: 'table eval-tabel' },
            h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), h('th', { class: 'num' }, 'Corecte'), h('th', {}, ''), h('th', {}, 'Propus'), h('th', {}, 'Calificativul'))),
            h('tbody', {}, [...r.elevi].sort((a, b) => b.trimis - a.trimis).map((e) => h('tr', { class: e.trimis ? '' : 'stins' },
              h('td', {}, e.nume),
              h('td', { class: 'num' }, e.trimis ? `${e.correct} / ${e.total}` : '—'),
              h('td', {}, e.trimis ? procentBara(h, e.procent) : h('span', { class: 'muted small' }, 'nu a dat testul')),
              h('td', {}, e.trimis ? calif(e.propus, { propus: true }) : null),
              h('td', {}, e.trimis ? alegeCalif(final(e), e.propus, (v) => (alegeri.set(e.id, v), deseneaza())) : null),
            )))))
        : h('div', { class: 'empty' }, 'Încă nu a terminat nimeni.'),
      cu.length ? h('p', { class: 'muted small' }, `Propunerea vine din procentul de răspunsuri corecte (${pragText(r.praguri)}). Apăsați un calificativ ca să-l schimbați; „✔ Confirmă” le pune pe toate.`) : null,
      r.grele.length
        ? h('div', { class: 'bilet-grea' }, h('b', {}, '⚠️ Unde au greșit cei mai mulți:'), h('ul', {}, r.grele.map((g) => h('li', {}, `„${g.prompt}” – ${g.gresite} din ${g.total} au greșit`))))
        : null,
    ].filter(Boolean));

    actiuni.replaceChildren(...[
      cu.length ? h('button', { class: 'btn btn-primary', disabled: !deConfirmat.length, onclick: confirma }, deConfirmat.length ? `✔ Confirmă calificativele (${deConfirmat.length})` : '✔ Calificative confirmate') : null,
      h('button', { class: 'btn', onclick: async () => { await api.put(`/homework/${t.id}`, { active: t.closed }); incarca(); } }, t.closed ? '🔓 Redeschide' : '🔒 Închide testul'),
      h('button', { class: 'btn btn-danger', onclick: async () => { if (await confirmModal({ title: 'Ștergeți testul?', message: 'Rezultatele și calificativele lui dispar. Răspunsurile rămân în raportul clasei.', confirmLabel: 'Șterge', danger: true })) { await api.del(`/homework/${t.id}`); m.close(); } } }, 'Șterge'),
    ].filter(Boolean));
  }

  async function confirma() {
    const calificative = {};
    for (const e of r.elevi.filter((x) => x.trimis)) {
      const v = alegeri.has(e.id) ? alegeri.get(e.id) : e.calificativ || e.propus;
      calificative[e.id] = v;
    }
    try {
      r = await api.put(`/teste/${id}/calificative`, { calificative });
      alegeri.clear();
      toast(`Am pus ${r.puse} ${r.puse === 1 ? 'calificativ' : 'calificative'}.`);
      deseneaza();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  }

  await incarca();
  timer = setInterval(() => d && !d.homework.closed && !alegeri.size && document.visibilityState === 'visible' && incarca(), 5000);
}

// =====================================================================  🏅 CALIFICATIVE
async function calificative(c, corp, licenseOk, perioada = sessionStorage.getItem(`je:perioada:${c.id}`) || '') {
  let r;
  try {
    r = await api.get(`/classes/${c.id}/calificative?perioada=${encodeURIComponent(perioada)}`);
  } catch (ex) {
    return corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
  }
  const alege = h('select', { class: 'input', style: { maxWidth: '260px' }, onchange: (e) => (sessionStorage.setItem(`je:perioada:${c.id}`, e.target.value), calificative(c, corp, licenseOk, e.target.value)) },
    r.perioade.map((p) => h('option', { value: p.id, selected: p.id === r.perioada.id }, p.nume)));
  const sus = h('div', { class: 'eval-sus nu-tipari' },
    h('label', { class: 'field', style: { margin: 0 } }, h('span', {}, 'Perioada'), alege),
    h('span', { class: 'muted small' }, `${fmtDate(r.perioada.de)} – ${fmtDate(r.perioada.pana)}`),
    h('span', { style: { flex: 1 } }),
    h('button', { class: 'btn', onclick: () => print() }, '🖨️ Tipărește'),
    h('button', { class: 'btn', onclick: () => exportCsv(c, r) }, '⬇️ Excel (CSV)'));
  const tiparCap = h('div', { class: 'doar-tipar' }, h('h2', {}, `Calificative · ${c.name} · ${r.perioada.nume}`));
  if (!r.materii.length) {
    return corp.replaceChildren(sus, h('div', { class: 'empty' }, 'În perioada aceasta nu există încă teste sau destule exerciții. Dați un test de unitate (📋 Teste de unitate) sau lăsați copiii să exerseze, și aici apar propunerile.'));
  }
  corp.replaceChildren(sus, tiparCap,
    h('p', { class: 'muted small nu-tipari' }, `Propunerea: media calificativelor de la testele din perioadă. Fără test, din exercițiile făcute în joc și la teme (cel puțin 20 de răspunsuri), după procentul de corecte: ${pragText(r.praguri)}. Calificativul pus de dumneavoastră e cel care contează.`),
    ...r.materii.map((mat) => materieCard(c, r, mat, () => calificative(c, corp, licenseOk, r.perioada.id))));
}

function materieCard(c, r, mat, reincarca) {
  const alegeri = new Map();
  const tabel = h('div', { class: 'table-wrap' });
  const salveaza = h('button', { class: 'btn btn-primary btn-sm nu-tipari' });
  const final = (e) => (alegeri.has(e.id) ? alegeri.get(e.id) : e.calificativ);
  const deseneaza = () => {
    const nepuse = mat.elevi.filter((e) => e.propus && !e.calificativ).length;
    salveaza.textContent = alegeri.size ? `💾 Salvează (${alegeri.size})` : nepuse ? `✔ Acceptă propunerile (${nepuse})` : '✔ Toate puse';
    salveaza.disabled = !alegeri.size && !nepuse;
    tabel.replaceChildren(h('table', { class: 'table eval-tabel' },
      h('thead', {}, h('tr', {},
        h('th', {}, 'Copilul'),
        mat.teste.map((t, i) => h('th', { title: t.title }, `Test ${i + 1}`, h('div', { class: 'muted small' }, t.unitate.slice(0, 28)))),
        h('th', {}, 'Exerciții'),
        h('th', {}, 'Propus'),
        h('th', {}, 'Calificativul'))),
      h('tbody', {}, mat.elevi.map((e) => h('tr', {},
        h('td', {}, e.nume),
        e.teste.map((x) => h('td', {}, x.calificativ ? calif(x.calificativ, { propus: !x.confirmat, mic: true }) : h('span', { class: 'muted' }, '—'), x.procent != null ? h('span', { class: 'muted small' }, ` ${x.procent}%`) : null)),
        h('td', { class: 'small' }, e.exercitii ? `${e.exercitii.procent}% · ${e.exercitii.raspunsuri} răsp.` : h('span', { class: 'muted' }, '—')),
        h('td', {}, e.propus ? calif(e.propus, { propus: true }) : h('span', { class: 'muted small' }, 'prea puține date'), e.din === 'exercitii' ? h('div', { class: 'muted small' }, 'din exerciții') : null),
        h('td', {}, h('span', { class: 'doar-tipar' }, calif(final(e))), h('span', { class: 'nu-tipari' }, alegeCalif(final(e), e.propus, (v) => (v === e.calificativ ? alegeri.delete(e.id) : alegeri.set(e.id, v), deseneaza())))),
      )))));
  };
  salveaza.addEventListener('click', async () => {
    const calificative = {};
    if (alegeri.size) for (const [id, v] of alegeri) calificative[id] = v;
    else for (const e of mat.elevi) if (e.propus && !e.calificativ) calificative[e.id] = e.propus;
    salveaza.disabled = true;
    try {
      const x = await api.put(`/classes/${c.id}/calificative`, { perioada: r.perioada.id, subject: mat.subject, calificative });
      toast(`${mat.materie}: am salvat ${Object.keys(calificative).length} ${Object.keys(calificative).length === 1 ? 'calificativ' : 'calificative'}.`);
      const nou = x.materii.find((y) => y.subject === mat.subject);
      if (nou) Object.assign(mat, nou);
      alegeri.clear();
      deseneaza();
    } catch (ex) {
      toast(ex.message, 'error');
      salveaza.disabled = false;
    }
  });
  deseneaza();
  return card(`${mat.materie}`, tabel, [salveaza]);
}

/** Tabelul calificativelor într-un fișier CSV (se deschide în Excel). */
function exportCsv(c, r) {
  // o celulă care începe cu = + - @ ar fi citită de Excel ca formulă: punem un apostrof în față
  const q = (v) => `"${String(v ?? '').replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
  const randuri = [['Materia', 'Elevul', 'Teste', 'Exerciții (%)', 'Propus', 'Calificativ']];
  for (const m of r.materii) for (const e of m.elevi) randuri.push([m.materie, e.nume, e.teste.map((x) => x.calificativ || '-').join(' '), e.exercitii ? e.exercitii.procent : '', e.propus || '', e.calificativ || '']);
  const csv = '﻿' + randuri.map((x) => x.map(q).join(';')).join('\r\n');
  const a = h('a', { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })), download: `calificative-${c.name}-${r.perioada.nume}.csv`.replace(/[^\w.\-ăâîșțĂÂÎȘȚ]+/g, '-') });
  document.body.append(a);
  a.click();
  a.remove();
}

/** Cardul din raportul clasei: calificativele perioadei, pe materii (puse de învățător sau doar propuse). */
export function calificativeCard(c) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  api.get(`/classes/${c.id}/calificative`).then((r) => {
    if (!r.materii.length) return body.replaceChildren(h('div', { class: 'muted small' }, `${r.perioada.nume}: încă nu sunt teste sau destule exerciții pentru o propunere.`));
    body.replaceChildren(
      h('p', { class: 'muted small' }, `${r.perioada.nume} · conturat punctat = doar propus, plin = pus de dumneavoastră`),
      h('div', { class: 'stack', style: { gap: '6px' } }, r.materii.map((m) => {
        const puse = m.elevi.filter((e) => e.calificativ);
        const n = (k, pus) => m.elevi.filter((e) => (pus ? e.calificativ === k : !e.calificativ && e.propus === k)).length;
        return h('div', { class: 'eval-deschis' },
          h('b', {}, m.materie),
          h('span', { class: 'eval-distrib' }, CALIF.flatMap((k) => [n(k, true) ? h('span', {}, calif(k, { mic: true }), `×${n(k, true)}`) : null, n(k, false) ? h('span', {}, calif(k, { mic: true, propus: true }), `×${n(k, false)}`) : null])),
          h('span', { class: `badge ${puse.length === m.elevi.length ? 'good' : 'warn'}` }, `${puse.length} / ${m.elevi.length} puse`));
      })),
    );
  }).catch((ex) => body.replaceChildren(h('div', { class: 'form-error' }, ex.message)));
  return card('🏅 Calificative', body, [h('a', { class: 'btn btn-sm', href: `/clasa/${c.id}/calificative`, 'data-link': '' }, 'Deschide')]);
}
