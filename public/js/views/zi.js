// Provocarea zilei (acasă): cum intră copiii (link comun sau personal), lecțiile săptămânii și seriile 🔥.
import { api } from '../api.js';
import { h, card, table, modal, toast, alCui, confirmModal } from '../ui.js';
import { catalogLectii } from '../lectii.js';
import { studentCell } from './school.js';
import { pickerLectii } from './teme.js';
import { activeLaClasa } from '../sezon/alegere.js'; // 🗓️ pachetul de sezon în provocare (Ș4)

const ZILE = ['D', 'L', 'Ma', 'Mi', 'J', 'V', 'S'];
const ziScurta = (z) => ZILE[new Date(`${z}T12:00`).getDay()];

async function copiaza(text, ce = 'Am copiat.') {
  try {
    await navigator.clipboard.writeText(text);
    toast(ce);
  } catch {
    prompt('Copiați textul:', text);
  }
}

export function ziCard(c, licenseOk) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  let L = null;
  const titlu = (id) => L?.gaseste(id)?.titlu || id;

  async function incarca() {
    let d;
    try {
      L ??= await catalogLectii().catch(() => null);
      d = await api.get(`/classes/${c.id}/zi`);
    } catch (ex) {
      return body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const link = `${location.origin}/zi/${d.code}`;
    const facut = d.elevi.filter((s) => s.azi).length;
    const elevi = [...d.elevi].sort((a, b) => b.sapt.facute - a.sapt.facute || b.total - a.total || a.first_name.localeCompare(b.first_name, 'ro'));
    body.replaceChildren(...[
      h('div', { class: 'zi-mod' },
        h('b', {}, 'Cum intră copiii: '),
        h('div', { class: 'actions' },
          h('button', { class: `btn btn-sm ${d.mod === 'comun' ? 'btn-primary' : ''}`, onclick: () => schimbaMod('comun') }, '🔗 Link comun al clasei'),
          h('button', { class: `btn btn-sm ${d.mod === 'personal' ? 'btn-primary' : ''}`, onclick: () => schimbaMod('personal') }, '👤 Link personal pentru fiecare copil'),
        ),
      ),
      d.mod === 'comun'
        ? h('div', { class: 'zi-link' },
            h('div', { style: { flex: 1 } },
              h('div', { class: 'muted small' }, 'Trimiteți părinților o singură dată. Copilul deschide linkul și își alege numele.'),
              h('div', { class: 'tema-cod', style: { fontSize: '1.6rem' } }, d.code),
              h('div', { class: 'small' }, h('a', { href: link, target: '_blank', rel: 'noopener' }, link)),
              h('div', { class: 'actions', style: { marginTop: '6px' } },
                h('button', { class: 'btn btn-sm', onclick: () => copiaza(`🔥 Provocarea zilei: în fiecare zi de școală, 5 întrebări (cam 5 minute) din ce am învățat. Intrați pe ${link} și alegeți numele copilului. Zilele făcute se adună (nu se pierd), iar la 5, 10, 20… zile primește un plic cu abțibilduri!`, 'Am copiat mesajul pentru părinți.') }, '📋 Copiază mesajul pentru părinți'),
              ),
            ),
            h('img', { class: 'bilet-qr', style: { width: '110px', height: '110px' }, src: `/api/qr.svg?text=${encodeURIComponent(link)}`, alt: `Cod QR pentru ${link}` }),
          )
        : h('div', { class: 'zi-link' },
            h('div', {},
              h('div', { class: 'muted small' }, 'Fiecare copil are linkul lui: nimeni nu poate răspunde în locul altuia. Linkul apare și pe pagina părinților (👪 Link pentru părinți).'),
              h('div', { class: 'actions', style: { marginTop: '6px' } }, h('button', { class: 'btn btn-sm', onclick: linkuri }, '📋 Linkurile copiilor'), h('button', { class: 'btn btn-sm', onclick: tipareste }, '🖨️ Bilețele cu QR pentru fiecare copil')),
            ),
          ),
      h('div', { class: 'zi-lectii' },
        h('div', { style: { flex: 1 } },
          h('b', {}, 'Lecțiile săptămânii: '),
          d.lessons.length ? d.lessons.map(titlu).join(', ') : 'toate materiile clasei',
          h('div', { class: 'muted small' }, d.alese ? 'alese de dumneavoastră, până duminică' : 'alese automat: ce e de recapitulat și ce ați lucrat în ultima săptămână. Fiecare copil primește și 1–2 din greșelile lui.'),
        ),
        h('button', { class: 'btn btn-sm', disabled: !licenseOk, onclick: () => alegeLectii(d) }, '✏️ Alege lecțiile'),
        ...activeLaClasa(c.grade).filter((p) => !(d.alese && d.lessons.includes(p.lectie))).map((p) =>
          h('button', { class: 'btn btn-sm', disabled: !licenseOk, title: 'Copiii primesc până duminică întrebări din pachetul de sezon.', onclick: () => puneSezon(p) }, `${p.icon} Pune ${p.nume} în provocare`)),
      ),
      h('p', { style: { margin: '12px 0 6px' } },
        d.deScoala ? [h('b', {}, `Azi: ${facut} din ${d.elevi.length}`), ' copii au făcut provocarea.'] : (d.pauzaZi?.tip === 'vacanta' ? `🌞 E ${d.pauzaZi.nume || 'vacanță'}: provocarea revine după vacanță, iar zilele făcute rămân.`
          : d.pauzaZi?.tip === 'libera' ? `🌞 Azi e zi liberă${d.pauzaZi.nume ? ` (${d.pauzaZi.nume})` : ''}: provocarea revine la următoarea zi de școală, iar zilele făcute rămân.`
          : '🌞 Azi e weekend: provocarea revine luni, iar zilele făcute rămân.'),
        d.obiectiv ? h('span', {}, ` 🎯 Săptămâna aceasta, clasa a făcut ${d.obiectiv.facute} din ${d.obiectiv.tinta} provocări.`) : null,
        h('span', { class: 'muted small' }, d.clasament ? ' · Copiii văd obiectivul comun al clasei (fără zilele colegilor).' : ' · Copiii își văd doar zilele lor (setarea școlii).'),
      ),
      d.elevi.length
        ? table(
            [
              { label: 'Elev', render: (s) => studentCell(s, 26) },
              { label: '🔥 Săptămâna', class: 'num', render: (s) => (s.sapt.facute ? h('b', { class: 'zi-serie' }, `${s.sapt.facute} / ${s.sapt.din}`) : h('span', { class: 'muted' }, `0 / ${s.sapt.din}`)) },
              { label: 'Total', class: 'num', render: (s) => (s.total ? String(s.total) : h('span', { class: 'muted' }, '—')) },
              ...d.zile.map((z, i) => ({ label: ziScurta(z), class: 'num', render: (s) => (s.ultimele[i] ? '✅' : h('span', { class: 'muted' }, '·')) })),
            ],
            elevi,
          )
        : h('div', { class: 'empty' }, 'Adăugați elevii clasei ca să poată face provocarea.'),
    ].filter(Boolean));
  }

  async function schimbaMod(mod) {
    try {
      await api.put(`/classes/${c.id}/zi`, { mod });
      toast(mod === 'comun' ? 'Copiii intră pe linkul comun și își aleg numele.' : 'Fiecare copil intră pe linkul lui. Linkul comun nu mai merge.');
    } catch (ex) {
      toast(ex.message, 'error');
    }
    incarca();
  }

  async function puneSezon(p) {
    try {
      await api.put(`/classes/${c.id}/zi`, { lessons: [p.lectie] });
      toast(`Gata! Până duminică, provocarea are întrebări din pachetul de sezon „${p.nume}”.`);
    } catch (ex) {
      toast(ex.message, 'error');
    }
    incarca();
  }

  async function alegeLectii(d) {
    const P = pickerLectii(c, L, d.alese ? d.lessons : [], null, { faraMaterie: true }); // provocarea ia cel mult 12 lecții anume
    const err = h('div', { class: 'form-error' });
    const ok = h('button', { class: 'btn btn-primary' }, '✓ Salvează');
    const auto = h('button', { class: 'btn' }, '↺ Automat');
    const m = modal({
      title: '✏️ Lecțiile provocării, săptămâna aceasta',
      wide: true,
      body: h('div', { class: 'stack' }, h('p', { class: 'muted' }, 'Copiii primesc întrebări din lecțiile alese până duminică. Apoi revine alegerea automată (ce e de recapitulat și ce ați lucrat recent), dacă nu alegeți din nou.'), P.el, err),
      actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), auto, ok],
    });
    const salveaza = async (lessons) => {
      err.textContent = '';
      try {
        await api.put(`/classes/${c.id}/zi`, { lessons });
        m.close();
        toast(lessons.length ? 'Gata! Lecțiile sunt valabile până duminică.' : 'Lecțiile se aleg din nou automat.');
        incarca();
      } catch (ex) {
        err.textContent = ex.message;
      }
    };
    ok.addEventListener('click', () => (P.alese.size ? salveaza([...P.alese]) : (err.textContent = 'Alegeți cel puțin o lecție (sau apăsați „Automat”).')));
    auto.addEventListener('click', () => salveaza([]));
  }

  async function linkuri() {
    let r;
    try {
      r = await api.get(`/classes/${c.id}/zi/linkuri`);
    } catch (ex) {
      return toast(ex.message, 'error');
    }
    const url = (t) => `${location.origin}/zi/p/${t}`;
    const lista = h('div', {});
    const deseneaza = () =>
      lista.replaceChildren(
        table(
          [
            { label: 'Elev', render: (s) => `${s.first_name} ${s.last_name}` },
            { label: 'Linkul', render: (s) => h('span', { class: 'small', style: { wordBreak: 'break-all' } }, url(s.token)) },
            {
              label: '',
              render: (s) =>
                h('div', { class: 'actions', style: { flexWrap: 'nowrap' } },
                  h('button', { class: 'btn btn-sm', onclick: () => copiaza(`🔥 Provocarea zilei pentru ${s.first_name}: ${url(s.token)}`, `Am copiat linkul ${alCui(s.first_name, s.gender)}.`) }, '📋'),
                  h('button', {
                    class: 'btn btn-sm btn-ghost',
                    title: 'Link nou (cel vechi nu mai merge)',
                    onclick: async () => {
                      if (!(await confirmModal({ title: `Link nou pentru ${s.first_name}?`, message: 'Linkul vechi nu va mai merge: părintele trebuie să primească linkul nou.', confirmLabel: 'Fă link nou' }))) return;
                      s.token = (await api.post(`/classes/${c.id}/zi/linkuri/${s.id}/nou`)).token;
                      toast(`Link nou pentru ${s.first_name}. Cel vechi nu mai merge.`);
                      deseneaza();
                    },
                  }, '🔄'),
                ),
            },
          ],
          r.elevi,
        ),
      );
    deseneaza();
    const m = modal({ title: '👤 Linkurile copiilor', wide: true, body: h('div', { class: 'stack' }, h('p', { class: 'muted' }, 'Trimiteți fiecărui părinte linkul copilului lui. 🔄 face un link nou, dacă cel vechi a ajuns unde nu trebuia.'), lista), actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Închide')] });
  }

  async function tipareste() {
    const fer = window.open('', '_blank');
    let r;
    try {
      r = await api.get(`/classes/${c.id}/zi/linkuri`);
    } catch (ex) {
      fer?.close();
      return toast(ex.message, 'error');
    }
    if (!fer) return toast('Browserul a blocat fereastra. Permiteți ferestrele noi pentru acest site.', 'error');
    const esc = (x) => String(x).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
    const bilet = (s) => {
      const u = `${location.origin}/zi/p/${s.token}`;
      return `<div class="b"><img src="/api/qr.svg?text=${encodeURIComponent(u)}" alt=""><div><h3>🔥 Provocarea zilei</h3><b>${esc(s.first_name)} ${esc(s.last_name)}</b><p>În fiecare zi de școală: 5 întrebări, cam 5 minute. Scanează codul sau intră pe:</p><code>${esc(u)}</code></div></div>`;
    };
    fer.document.write(`<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Provocarea zilei – ${esc(c.name)}</title><style>
      body{font-family:system-ui,sans-serif;margin:0;padding:10mm}.g{display:grid;grid-template-columns:1fr 1fr;gap:0}
      .b{border:1.5px dashed #888;padding:10px;display:flex;gap:10px;align-items:center;break-inside:avoid;font-size:12px}
      .b img{width:30mm;height:30mm}.b h3{margin:0 0 4px;font-size:14px}.b p{margin:4px 0}.b code{font-size:10px;word-break:break-all}
      @media print{.nu{display:none}body{padding:0}}@page{size:A4;margin:10mm}</style></head><body>
      <p class="nu"><button onclick="print()">🖨️ Tipărește</button></p><div class="g">${r.elevi.map(bilet).join('')}</div></body></html>`);
    fer.document.close();
  }

  incarca();
  return card('🏠 Pentru acasă: linkurile, lecțiile și zilele copiilor', body); // titlul paginii e deja „🔥 Provocarea zilei” (A-12)
}
