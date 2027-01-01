// 🎒 „Gata pentru clasa pregătitoare” (Acasă 5–6 ani): pagina părintelui (în setări, după PIN) și abțibildurile
// copilului (butonul 🎒 de pe ecranul lui, după ce părintele a pornit drumul). Se încarcă doar când se deschide: nu intră
// în pornirea aplicației. Datele: gata-cp-date.mjs; ce s-a făcut: server/gata-cp.js.
// Părintele vede activitatea următoare (5–10 minute, mai ales fără ecran), cele 8 săptămâni și lista „Ce știe deja”,
// cu două stări blânde; nu există note, punctaj, clasament sau serii de zile. Copilul vede doar abțibildurile lui și
// activitatea de azi (desenul ei mare; textul e pentru părinte). Kooli spune doar propoziții înregistrate (SPUNE).
import { h } from '../ui.js';
import { SPUNE } from './date.mjs';
import { ACTIVITATI as JOCURI } from './azi-gradinita.mjs';
import { SAPTAMANI, ACTIVITATI, DEPRINDERI, DOMENII_OFICIALE, LISTA, STARI, ABTIBILDURI, urmatoarea, fisaSvg } from './gata-cp-date.mjs';

const DEPR = Object.fromEntries(DEPRINDERI.map((d) => [d.id, d]));
const adresa = (copil) => `/copii/${copil.id}/mici/gata-cp`;

// ------------------------------------------------------------------ 👪 pagina părintelui
export async function parinte({ COPIL, api, pagina, setariParinte }) {
  document.body.classList.add('m-adult');
  const nume = COPIL.first_name;
  const inapoi = h('button', { class: 'm-link m-nu-tipar', type: 'button', onclick: () => setariParinte() }, '← Înapoi la setări');
  pagina(h('div', { class: 'm-setari' }, inapoi, h('p', {}, 'Se încarcă…')));
  let st;
  try {
    st = await api(adresa(COPIL));
  } catch (e) {
    return pagina(h('div', { class: 'm-setari' }, inapoi, h('p', { class: 'm-eroare' }, e.status === 403 ? 'Scrieți din nou PIN-ul părintelui.' : 'Nu s-a putut încărca. Verificați internetul.')));
  }
  const deschise = new Set();
  let mesaj = null;
  const trimite = async (url, b, metoda) => {
    try {
      st = await api(url, b, metoda);
      mesaj = null;
    } catch (e) {
      mesaj = h('div', { class: 'm-eroare' }, e.status === 403 ? 'Scrieți din nou PIN-ul părintelui.' : e.message);
    }
    deseneaza();
  };
  const facut = (a, da) => trimite(`${adresa(COPIL)}/facut`, { id: a.id, facut: da });
  const tipar = h('div', { class: 'm-tipar' });
  const tipareste = (fel) => {
    tipar.replaceChildren(h('div', { class: 'm-foaie', html: fisaSvg(fel, nume) }));
    setTimeout(() => window.print(), 50);
  };

  const detaliu = (a, cu = true) => {
    const joc = a.joc && JOCURI[a.joc];
    const gata = st.facute.includes(a.id);
    return h('div', { class: 'm-gata-act' },
      h('p', { class: 'm-mic' }, `${DEPR[a.d].emoji} ${DEPR[a.d].titlu} · ⏱️ ${a.minute} minute${a.material ? ` · 🧺 ${a.material}` : ''}`),
      h('ol', { class: 'm-pasi' }, ...a.cum.map((t) => h('li', {}, t))),
      a.fisa ? h('button', { class: 'm-btn m-nu-tipar', type: 'button', onclick: () => tipareste(a.fisa) }, '🖨️ Tipăriți fișa') : null,
      joc ? h('p', { class: 'm-mic' }, `🎮 După activitate, ${nume} poate juca „${joc.ic} ${joc.eticheta}” din 🎒, pe ecranul lui.`) : null,
      cu ? h('button', { class: gata ? 'm-link' : 'm-btn', type: 'button', onclick: () => facut(a, !gata) }, gata ? '↩️ Încă nu am făcut-o' : '✅ Am făcut-o') : null);
  };

  function deseneaza() {
    const sus = [inapoi, h('h1', { class: 'm-nu-tipar' }, '🎒 Gata pentru clasa pregătitoare'), mesaj,
      h('section', { class: 'm-set m-nu-tipar' },
        h('p', {}, `Opt săptămâni cu câte o activitate scurtă pe zi (5–10 minute, de luni până vineri), de făcut împreună cu ${nume}, cele mai multe fără ecran: ascultat și povestit, sunetul de la începutul cuvintelor, numărat până la 10, forme, mâna care se pregătește de scris, atenția, descurcatul singur și emoțiile.`),
        h('p', { class: 'm-mic' }, `Nu e un test și nu are note. Fiecare copil învață în ritmul lui; o zi sărită nu strică nimic: continuați de unde ați rămas. ${nume} primește un abțibild pentru fiecare activitate făcută.`))];
    if (!st.pornit) {
      return pagina(h('div', { class: 'm-setari m-gata-cp' }, ...sus,
        h('section', { class: 'm-set' }, h('h2', {}, 'Cum începeți'),
          h('p', {}, `Porniți drumul aici; pe ecranul lui ${nume} apare 🎒, cu abțibildurile și activitatea de azi.`),
          h('button', { class: 'm-btn', type: 'button', onclick: () => trimite(adresa(COPIL), { pornit: true }, 'PUT') }, '🎒 Începem drumul')),
        lista(), deprinderi()));
    }
    const urm = urmatoarea(st.facute);
    pagina(h('div', { class: 'm-setari m-gata-cp' }, ...sus,
      h('section', { class: 'm-set m-nu-tipar' },
        urm ? [h('h2', {}, `⭐ Următoarea: ${urm.emoji} ${urm.titlu}`), h('p', { class: 'm-mic' }, `Săptămâna ${urm.saptamana}, ziua ${urm.zi}`), detaliu(urm)]
          : [h('h2', {}, '🎉 Ați făcut tot drumul!'), h('p', {}, `Toate cele ${st.total} de activități sunt făcute. Le puteți relua oricând pe cele care i-au plăcut lui ${nume}.`)]),
      h('section', { class: 'm-set m-nu-tipar' },
        h('h2', {}, '🗓️ Cele 8 săptămâni'),
        h('p', { class: 'm-mic' }, `${st.facute.length} din ${st.total} activități făcute până acum. Atingeți o săptămână ca să vedeți activitățile.`),
        ...SAPTAMANI.map((s) => {
          const f = s.activitati.filter((a) => st.facute.includes(a.id)).length;
          return h('details', { class: 'm-gata-sapt', open: deschise.has(s.nr), ontoggle: (e) => (e.currentTarget.open ? deschise.add(s.nr) : deschise.delete(s.nr)) },
            h('summary', {}, `${s.emoji} Săptămâna ${s.nr}: ${s.titlu} `, h('span', { class: 'm-gata-puncte', 'aria-label': `${f} din 5` }, ...s.activitati.map((a) => (st.facute.includes(a.id) ? '●' : '○')))),
            ...s.activitati.map((a) => h('details', { class: 'm-gata-una' },
              h('summary', {}, `${st.facute.includes(a.id) ? '✅' : '▫️'} ${a.emoji} ${a.titlu}`), detaliu(a))));
        })),
      lista(), deprinderi(),
      h('section', { class: 'm-set m-nu-tipar' },
        h('p', { class: 'm-mic' }, `Vreți să faceți o pauză? Ascundeți 🎒 de pe ecranul lui ${nume}; ce ați făcut rămâne.`),
        h('button', { class: 'm-link', type: 'button', onclick: () => trimite(adresa(COPIL), { pornit: false }, 'PUT') }, '⏸️ Ascundeți 🎒 pentru moment')),
      tipar));
  }

  // 📋 „Ce știe deja”: două stări, atinse din nou se șterg; fără „nu știe”, fără total
  function lista() {
    const rand = (x) => {
      const ales = st.lista?.[x.id] || null;
      return h('div', { class: 'm-gata-rand' }, h('span', {}, x.text),
        h('span', { class: 'm-alegeri' }, ...Object.entries(STARI).map(([k, t]) => h('button', {
          class: `m-alege ${ales === k ? 'ales' : ''}`, type: 'button', 'aria-pressed': String(ales === k),
          onclick: () => trimite(`${adresa(COPIL)}/lista/${x.id}`, { stare: ales === k ? null : k }, 'PUT'),
        }, t))));
    };
    return h('section', { class: 'm-set m-nu-tipar' },
      h('h2', {}, `📋 Ce știe deja ${nume}`),
      h('p', { class: 'm-mic' }, 'Bifați doar dacă vă ajută să vedeți ce urmează de exersat. Nu e o notă și nu se compară cu alți copii; la școală, doamna învățătoare pornește de unde e fiecare copil. Ce nu e bifat încă nu înseamnă nimic.'),
      ...DEPRINDERI.map((d) => h('div', { class: 'm-gata-grup' }, h('h3', {}, `${d.emoji} ${d.titlu}`), ...LISTA.filter((x) => x.d === d.id).map(rand))));
  }
  const deprinderi = () => h('section', { class: 'm-set m-nu-tipar' },
    h('h2', {}, '🧭 Ce exersează drumul'),
    h('p', { class: 'm-mic' }, 'Cele 8 deprinderi sunt așezate pe domeniile de dezvoltare din Curriculumul pentru educația timpurie (2019), aceleași după care lucrează și grădinița.'),
    h('ul', {}, ...DEPRINDERI.map((d) => h('li', {}, `${d.emoji} ${d.titlu}: ${DOMENII_OFICIALE[d.domeniu]}`))));

  deseneaza();
}

// ------------------------------------------------------------------ 🧒 ecranul copilului: abțibildurile și activitatea de azi
export function copil(o) {
  const { COPIL, api, activitate, deschide, spune, ton, casuteDeschise } = o;
  activitate(async (loc, ao) => {
    loc.replaceChildren(h('div', { class: 'm-gata-copil' }, h('div', { class: 'm-azi-mare', 'aria-hidden': 'true' }, '🎒')));
    let st;
    try {
      st = await api(adresa(COPIL));
    } catch {
      return loc.replaceChildren(h('div', { class: 'm-gata-copil' }, h('div', { class: 'm-azi-mare', 'aria-hidden': 'true' }, '🎒'), h('p', { class: 'm-text-parinte' }, 'Nu s-a putut încărca. Verificați internetul.')));
    }
    const arata = (nou = false) => {
      const n = st.facute.length;
      const panou = h('div', { class: 'm-gata-panou', 'aria-label': `${n} abțibilduri` },
        ...ACTIVITATI.map((_, i) => h('span', { class: `m-gata-loc ${i < n ? 'plin' : ''} ${nou && i === n - 1 ? 'nou' : ''}`, 'aria-hidden': 'true' }, i < n ? ABTIBILDURI[i % ABTIBILDURI.length] : '')));
      const a = urmatoarea(st.facute);
      const joc = a?.joc && JOCURI[a.joc];
      loc.replaceChildren(h('div', { class: 'm-gata-copil' },
        a ? h('div', { class: 'm-gata-azi' },
          h('div', { class: 'm-azi-mare', 'aria-hidden': 'true' }, a.emoji),
          h('p', { class: 'm-text-parinte' }, `Azi: ${a.titlu}${/[.?!…]$/.test(a.titlu) ? '' : '.'} ${a.cum[0]}`),
          h('div', { class: 'm-azi-activitati' },
            joc && casuteDeschise() ? h('button', { class: `m-joc-joaca c-${joc.casuta}`, type: 'button', 'aria-label': joc.eticheta,
              onclick: () => deschide(joc.casuta, () => copil(o), joc.deschide ? { deschide: joc.deschide } : {}) }, joc.ic) : null,
            h('button', { class: 'm-joc-joaca m-gata-bifa', type: 'button', 'aria-label': 'Am făcut-o', onclick: async (e) => {
              e.currentTarget.disabled = true;
              ton('atinge');
              try {
                st = await api(`${adresa(COPIL)}/facut`, { id: a.id });
                ton('bine');
                ao.bucurie(true);
                spune(SPUNE.felicitari);
                arata(true);
              } catch {
                e.currentTarget.disabled = false;
              }
            } }, '⭐')))
          : h('p', { class: 'm-text-parinte' }, 'Toate abțibildurile sunt aici. Bravo!'),
        panou));
    };
    arata();
    ao.urechea(() => spune(SPUNE.uite));
    spune(SPUNE.uite);
  });
}
