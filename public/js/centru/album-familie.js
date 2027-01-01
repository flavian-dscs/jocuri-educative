// 📷 Albumul grupei și 📦 arhiva copilului plecat, pe pagina familiei (/gradinita/p/<cod>, /after-school/p/<cod>).
// Se încarcă la nevoie din parinte.js. Albumul îl vede doar familia care a spus „Da” la acordul pentru fotografii; numele
// celorlalți copii nu apar, doar „apare și copilul dumneavoastră”. Fotografiile se șterg singure după un an.
import { h } from '../ui.js';
import { api } from './api.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const zi = (z) => (z ? `${Number(z.slice(8, 10))} ${LUNI[Number(z.slice(5, 7)) - 1]} ${z.slice(0, 4)}` : '');
const card = (titlu, ...c) => h('section', { class: 'g-card' }, titlu ? h('h2', {}, titlu) : null, ...c.filter(Boolean));

/** Cardul „📷 Albumul grupei” de pe pagina familiei. `a`: rezumatul de la server ({ acord, poze }). */
export function cardAlbum(a, cod, prenume, { B, tx }) {
  if (!a.acord) {
    return card('📷 Albumul grupei', h('p', { class: 'g-muted' }, tx(`Grădinița pune în albumul grupei fotografii de la activități. Le vedeți după ce răspundeți „Da” la acordul „Fotografii în albumul grupei”, la ✍️ Acordurile de pe această pagină. Fără acord, ${prenume} nu apare în fotografii.`)));
  }
  const loc = h('div');
  const baza = `${B}/p/${encodeURIComponent(cod)}/album`;
  let doarAle = false;
  const arata = async () => {
    loc.replaceChildren(h('p', { class: 'g-muted' }, 'Se încarcă…'));
    try {
      const d = await api.get(baza);
      const poze = d.poze.filter((p) => !doarAle || p.cu_copilul);
      const comuta = h('label', { class: 'g-mic g-album-filtru' }, h('input', { type: 'checkbox', checked: doarAle, onchange: (e) => { doarAle = e.target.checked; arata(); } }), ` Doar cele în care apare ${d.prenume}`);
      loc.replaceChildren(
        d.poze.some((p) => p.cu_copilul) ? comuta : null,
        poze.length ? h('div', { class: 'g-album' }, ...poze.map((p) => h('figure', { class: 'g-album-foto' },
          h('img', { src: `/api${baza}/${p.id}`, alt: p.text || `Fotografia din ${zi(p.zi)}`, loading: 'lazy', width: p.latime, height: p.inaltime }),
          h('figcaption', {},
            p.text ? h('b', {}, p.text) : null,
            h('span', { class: 'g-mic' }, zi(p.zi)),
            p.cu_copilul ? h('span', { class: 'g-eticheta verde' }, `⭐ Apare ${d.prenume}`) : null,
            h('span', { class: 'g-mic' }, `🗓️ Rămâne în album până pe ${zi(p.sterge_la)}`),
            h('a', { class: 'g-btn alb mic', href: `/api${baza}/${p.id}?descarca=1`, download: '' }, '⬇️ Descarcă'))))) : h('p', { class: 'g-muted' }, 'Încă nu sunt fotografii.'),
        h('p', { class: 'g-mic' }, tx(`Fotografiile le văd doar familiile din grupă care au dat acordul. Stau pe serverul aplicației, în Uniunea Europeană, și se șterg singure după ${d.zile} de zile: descărcați-le pe cele pe care vreți să le păstrați. Vă rugăm să nu le publicați: în ele pot apărea și alți copii.`)));
    } catch (e) { loc.replaceChildren(h('p', { class: 'g-eroare', role: 'alert' }, e.message)); }
  };
  return card(`📷 Albumul grupei (${a.poze})`, a.poze ? h('div', {}, h('button', { class: 'g-btn', type: 'button', onclick: (e) => { e.target.remove(); arata(); } }, '📷 Deschide albumul')) : h('p', { class: 'g-muted' }, 'Încă nu sunt fotografii.'), loc);
}

/** 📦 Pagina linkului unui copil plecat din grădiniță: data ștergerii și descărcarea arhivei. */
export function paginaPlecat(app, cod, p, { B, tx }) {
  const link = `/api${B}/p/${encodeURIComponent(cod)}/arhiva`;
  const ce = [
    p.fise ? `📋 ${p.fise} ${p.fise === 1 ? 'fișă de apreciere' : 'fișe de apreciere'}` : null,
    p.ciorne ? `📝 ${p.ciorne} ${p.ciorne === 1 ? 'ciornă a raportului' : 'ciorne ale raportului'}` : null,
    p.incidente ? `🩹 ${p.incidente} ${p.incidente === 1 ? 'incident notat (registrul incidentelor)' : 'incidente notate (registrul incidentelor)'}` : null,
    p.observatii ? `📓 ${p.observatii} ${p.observatii === 1 ? 'observație' : 'observații'} ale educatoarei` : null,
    p.fotografii ? `📷 ${p.fotografii} ${p.fotografii === 1 ? 'fotografie' : 'fotografii'} din albumul grupei, în care apare ${p.prenume}` : null,
  ].filter(Boolean);
  app.replaceChildren(h('div', { class: 'g-layout g-parinte' },
    h('header', { class: 'g-bara' }, h('span', { class: 'g-logo' }, '🧸 ', h('b', {}, p.gradinita))),
    h('main', { class: 'g-pagina' },
      h('div', { class: 'g-titlu' }, h('h1', {}, `📦 Arhiva lui ${p.prenume}`), h('p', { class: 'g-muted' }, tx(`${p.prenume} nu mai este în ${p.grupa} de pe ${zi(p.plecat_la)}.`))),
      card(null,
        h('p', { class: 'g-alerta', role: 'note' }, tx(`Grădinița păstrează în aplicație ce a scris educatoarea despre ${p.prenume} până pe `), h('b', {}, zi(p.sterge_la)), '. Atunci se șterge definitiv. Dacă vreți să păstrați aceste notițe, descărcați arhiva.'),
        ce.length ? h('ul', {}, ...ce.map((x) => h('li', {}, x))) : null,
        h('a', { class: 'g-btn', href: link, download: '' }, '📦 Descarcă arhiva (.zip)'),
        h('p', { class: 'g-mic' }, 'Arhiva are o pagină pe care o deschideți în browser și o puteți tipări, datele în format JSON și fotografiile. Observațiile și fișa sunt notițele educatoarei, nu documente oficiale.'),
        h('p', { class: 'g-mic' }, tx('Observațiile scrise despre mai mulți copii deodată nu intră în arhivă (pot pomeni alți copii). Alte întrebări: educatoarea sau directorul grădiniței.'))),
    )));
}
