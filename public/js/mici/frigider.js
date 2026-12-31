// 🧲 Fișa de frigider (Acasă 3–6 ani, în zona părintelui, după PIN): din fiecare vineri, săptămâna copilului pe scurt,
// o fișă de tipărit (A4) legată de tema săptămânii și 3 întrebări de pus la masă. Datele: frigider.mjs; rezumatul vine
// din jurnalul activităților terminate (server/poienita.js). Fără AI, fără note, fără comparații cu alți copii.
// Tema: cea aleasă în 📚 Împreună pe acest dispozitiv; altfel, cea din calendarul anului școlar (aceeași ca la grădiniță).
import { h, alCui } from '../ui.js';
import * as Kooli from '../kooli.js';
import { saptamanaFisei, temaDupaData, fisa, pentruParinte, rezumat, dataRo } from './frigider.mjs';

const aziRo = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());

export async function frigider({ copil, api, inapoi, arata }) {
  arata(h('div', { class: 'm-setari' }, h('p', {}, 'Se încarcă…')));
  const nume = copil.first_name;
  const azi = aziRo();
  const s = saptamanaFisei(azi);
  let saptamani;
  let rez;
  try {
    [saptamani, rez] = await Promise.all([
      import('./continut/ideea-zilei-toate.mjs').then((m) => m.saptamani()),
      api(`/copii/${copil.id}/mici/saptamana?luni=${s.luni}`),
    ]);
  } catch (e) {
    return arata(h('div', { class: 'm-setari' }, h('p', { class: 'm-eroare' }, e.status === 403 ? 'Scrieți din nou PIN-ul părintelui.' : 'Nu s-a putut încărca. Verificați internetul.'),
      h('button', { class: 'm-link', type: 'button', onclick: inapoi }, '← Înapoi la setări')));
  }
  const dinImpreuna = (() => { try { return localStorage.getItem(`mici:impreuna:${copil.id}`); } catch { return null; } })();
  let tema = saptamani.find((x) => x.id === dinImpreuna)?.id || temaDupaData(s.luni);

  function deseneaza() {
    const sapt = saptamani.find((x) => x.id === tema) || saptamani[0];
    const f = fisa(sapt, copil.varsta);
    const pp = pentruParinte(sapt);
    const propozitii = rezumat(rez, nume);
    const interval = `${dataRo(s.luni)} – ${dataRo(s.duminica)}`;
    const sectiune = (titlu, ...x) => h('section', { class: 'm-set m-nu-tipar' }, h('h2', {}, titlu), ...x);
    const alegere = h('select', { class: 'm-select', 'aria-label': 'Tema fișei', onchange: (e) => ((tema = e.target.value), deseneaza()) },
      ...saptamani.map((x) => h('option', { value: x.id, selected: x.id === sapt.id }, `${x.emoji} ${x.titlu}`)));

    // foaia 1: pentru copil (cu creionul)
    const foaieCopil = h('article', { class: 'm-foaie' },
      h('header', { class: 'm-foaie-sus' },
        h('img', { class: 'm-foaie-kooli', src: Kooli.pozaKooli(copil), alt: '' }),
        h('div', {}, h('div', { class: 'm-foaie-titlu' }, `${f.emoji} ${f.titlu}`), h('div', { class: 'm-foaie-nume' }, 'Numele: ______________________'))),
      h('h3', {}, '🔵 Încercuiește'),
      h('p', { class: 'm-foaie-mic' }, 'Citiți întrebarea; copilul încercuiește desenul potrivit.'),
      ...f.intrebari.map((q) => h('div', { class: 'm-foaie-intrebare' }, h('p', {}, q.intrebare), h('div', { class: 'm-foaie-variante' }, ...q.variante.map((e) => h('span', {}, e))))),
      h('h3', {}, '🔢 Numără și colorează tot atâtea cerculețe'),
      ...f.numara.map((x) => h('div', { class: 'm-foaie-numara' },
        h('div', { class: 'm-foaie-grup' }, ...Array.from({ length: x.n }, () => h('span', {}, x.emoji))),
        h('div', { class: 'm-foaie-cercuri' }, ...Array.from({ length: f.cercuri }, () => h('span', {}))))),
      h('h3', {}, '🔗 Unește perechile'),
      h('div', { class: 'm-foaie-uneste' },
        h('div', {}, ...f.perechi.stanga.map((e) => h('div', { class: 'st' }, h('span', {}, e), h('i')))),
        h('div', {}, ...f.perechi.dreapta.map((e) => h('div', { class: 'dr' }, h('i'), h('span', {}, e))))),
      h('footer', { class: 'm-foaie-jos' }, `sKOOLplay · Fișa săptămânii ${interval}`));

    // foaia 2: pentru frigider (părintele)
    const foaieFrigider = h('article', { class: 'm-foaie' },
      h('div', { class: 'm-foaie-titlu' }, `🧲 Săptămâna ${alCui(nume, copil.gender)} pe scurt`),
      h('p', { class: 'm-foaie-mic' }, `${interval} · ${sapt.emoji} ${sapt.titlu}`),
      ...propozitii.map((t) => h('p', {}, t)),
      h('h3', {}, '☀️ Ce am aflat'),
      h('ul', {}, ...pp.idei.map((x) => h('li', {}, `${x.emoji} ${x.idee}`))),
      pp.cuvinte.length ? h('p', {}, h('strong', {}, 'Cuvinte noi: '), pp.cuvinte.join(', ')) : null,
      h('h3', {}, '🍽️ 3 întrebări la masă'),
      h('ol', {}, ...pp.intrebari.map((q) => h('li', {}, q))),
      pp.weekend ? h('div', {}, h('h3', {}, `🏡 ${pp.weekend.titlu}`), h('p', {}, pp.weekend.cum)) : null,
      h('p', { class: 'm-foaie-mic' }, `Răspunsurile de la „Încercuiește”: ${f.intrebari.map((q, i) => `${i + 1}. ${q.raspuns}`).join('; ')}.`),
      h('footer', { class: 'm-foaie-jos' }, 'sKOOLplay · pentru părinte'));

    arata(h('div', { class: 'm-setari m-frigider' },
      h('div', { class: 'm-rand-sus m-nu-tipar' },
        h('button', { class: 'm-link', type: 'button', onclick: inapoi }, '← Înapoi la setări'),
        h('button', { class: 'm-btn', type: 'button', onclick: () => window.print() }, '🖨️ Tipăriți fișa')),
      h('h1', { class: 'm-nu-tipar' }, `🧲 Fișa de frigider pentru ${nume}`),
      h('p', { class: 'm-nu-tipar' }, s.aceasta
        ? `Săptămâna aceasta (${interval}).`
        : `Săptămâna trecută (${interval}). Fișa săptămânii acesteia apare vineri, ${dataRo(s.urmatoareaVineri)}.`),
      sectiune('📋 Săptămâna pe scurt', ...propozitii.map((t) => h('p', {}, t))),
      sectiune('🍽️ 3 întrebări la masă', h('ol', {}, ...pp.intrebari.map((q) => h('li', {}, q))),
        h('p', { class: 'm-mic' }, 'Întrebați fără grabă și ascultați răspunsul: nu există răspuns greșit.')),
      sectiune('🖨️ Fișa de tipărit',
        h('p', {}, `Tema: ${sapt.emoji} ${sapt.titlu} (${tema === dinImpreuna ? 'aceeași temă ca în 📚 Împreună' : tema === temaDupaData(s.luni) ? 'după calendarul anului școlar' : 'aleasă de dumneavoastră'}). Puteți alege altă temă:`),
        alegere,
        h('p', { class: 'm-mic' }, `Se tipăresc două pagini A4: fișa pentru ${nume} (încercuiește, numără și colorează, unește perechile) și pagina pentru frigider. Greutatea urmează vârsta din setări.`)),
      h('div', { class: 'm-tipar' }, foaieCopil, foaieFrigider)));
  }
  deseneaza();
}
