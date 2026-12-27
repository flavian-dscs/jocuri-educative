// Fișa copilului pentru ședința cu părinții (de tipărit): pe scurt, materiile, ce știe bine, ce mai exersăm,
// steluțele și observațiile învățătorului. Pentru un copil sau pentru toată clasa (câte o pagină de copil).
import { api } from '../api.js';
import { h, pageHead, toast } from '../ui.js';
import { catalogLectii } from '../lectii.js';
import { numeMaterie } from '../materii-nume.js';
import { titluGrupa } from './raport.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const data = (s) => new Date(`${s}T12:00:00`).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });
const PERIOADE = [[30, 'Ultima lună'], [90, 'Ultimele 3 luni'], [180, 'Ultimele 6 luni'], [365, 'Tot anul']];

const CSS = `
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Nunito', 'Segoe UI', Arial, sans-serif; color: #1f2937; margin: 0; font-size: 12.5px; }
  .fisa { page-break-after: always; padding: 8px 4px; max-width: 760px; margin: 0 auto 30px; }
  .fisa:last-child { page-break-after: auto; }
  .sus { display: flex; justify-content: space-between; border-bottom: 3px solid #f2b01e; padding-bottom: 8px; margin-bottom: 12px; }
  .sus .mic { color: #6b7280; font-size: 11px; }
  h1 { font-size: 24px; margin: 4px 0 0; }
  h2 { font-size: 14px; margin: 14px 0 6px; text-transform: uppercase; letter-spacing: .05em; color: #374151; }
  .scurt { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
  .scurt div { background: #f8f5ec; border-radius: 10px; padding: 8px 4px; text-align: center; }
  .scurt b { display: block; font-size: 20px; }
  .scurt span { font-size: 10.5px; color: #6b7280; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 5px 6px; border-bottom: 1px solid #eee; text-align: left; }
  th { font-size: 11px; color: #6b7280; font-weight: 700; }
  .num { text-align: right; white-space: nowrap; }
  .bara { height: 9px; background: #eee; border-radius: 9px; overflow: hidden; width: 140px; }
  .bara i { display: block; height: 100%; background: #3aa55b; }
  .bara i.mediu { background: #f2b01e; } .bara i.slab { background: #e4572e; }
  .doua { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  ul { margin: 0; padding-left: 18px; } li { margin: 3px 0; }
  .gol { color: #9ca3af; font-style: italic; }
  .pastile span { display: inline-block; background: #fff6d8; border-radius: 99px; padding: 3px 10px; margin: 2px 4px 2px 0; }
  .obs { border: 1px solid #ddd; border-radius: 10px; padding: 10px; min-height: 60px; white-space: pre-wrap; }
  .linii div { border-bottom: 1px solid #ccc; height: 24px; }
  .semnaturi { display: flex; justify-content: space-between; margin-top: 26px; }
  .semnaturi div { width: 42%; border-top: 1px solid #555; padding-top: 4px; font-size: 11px; color: #555; text-align: center; }
  .subsol { margin-top: 12px; font-size: 10px; color: #9ca3af; text-align: center; }
`;

function fisaHtml(f, antet, L, { obs, comun, linii }) {
  const e = f.elev;
  const nume = `${e.first_name} ${e.last_name}`;
  const totalRasp = f.materii.reduce((s, m) => s + m.total, 0);
  const okRasp = f.materii.reduce((s, m) => s + m.ok, 0);
  const proc = totalRasp ? Math.round((100 * okRasp) / totalRasp) : 0;
  const bara = (p) => `<div class="bara"><i class="${p >= 75 ? '' : p >= 50 ? 'mediu' : 'slab'}" style="width:${Math.max(3, p)}%"></i></div>`;
  const lista = (arr, gol) => (arr.length ? `<ul>${arr.map((g) => `<li>${esc(titluGrupa(L, g))} <span style="color:#6b7280">(${esc(numeMaterie(g.subject))}, ${g.procent}% corecte)</span></li>`).join('')}</ul>` : `<div class="gol">${gol}</div>`);
  const acasa = f.invatare.greutati.slice(0, 3).map((g) => `<li>Exersați „${esc(titluGrupa(L, g))}” câte 10 minute, de 2–3 ori pe săptămână.</li>`);
  if (f.teme.date && f.teme.facute < f.teme.date) acasa.push(`<li>Temele din aplicație: ${f.teme.facute} din ${f.teme.date} făcute. Ajutați-l${e.gender === 'F' ? '-o' : ''} să le termine pe toate.</li>`);
  if (f.zile_active < f.zile / 7) acasa.push('<li>Provocarea zilei (5 minute) îl ajută să lucreze puțin și des.</li>');
  if (!acasa.length) acasa.push('<li>Continuați la fel! Lăudați efortul, nu doar rezultatul.</li>');
  const observatii = [comun, obs].filter((x) => x && x.trim()).join('\n\n');
  return `<section class="fisa">
    <div class="sus"><div><div class="mic">${esc(antet.scoala || '')} · ${esc(antet.clasa || '')}${antet.invatator ? ` · Învățător: ${esc(antet.invatator)}` : ''}</div><h1>${esc(nume)}</h1></div>
      <div class="mic" style="text-align:right">Fișa pentru ședința cu părinții<br>${esc(data(f.de_la))} – ${esc(data(new Date().toLocaleDateString('sv-SE')))}</div></div>
    <h2>Pe scurt</h2>
    <div class="scurt">
      <div><b>${f.zile_active}</b><span>zile în care a lucrat</span></div>
      <div><b>${totalRasp}</b><span>răspunsuri</span></div>
      <div><b>${proc}%</b><span>corecte</span></div>
      <div><b>${f.jocuri.jocuri}</b><span>jocuri cu clasa</span></div>
      <div><b>${f.teme.facute}/${f.teme.date}</b><span>teme făcute</span></div>
      <div><b>${f.stele.total}</b><span>steluțe ⭐</span></div>
    </div>
    <h2>La fiecare materie</h2>
    ${f.materii.length ? `<table><tr><th>Materia</th><th class="num">Răspunsuri</th><th class="num">Corecte</th><th></th></tr>${f.materii.map((m) => `<tr><td>${esc(numeMaterie(m.subject))}</td><td class="num">${m.total}</td><td class="num">${m.procent}%</td><td>${bara(m.procent)}</td></tr>`).join('')}</table>` : '<div class="gol">Nu a răspuns încă la întrebări în această perioadă.</div>'}
    <div class="doua">
      <div><h2>⭐ Știe bine</h2>${lista(f.invatare.puncteForte, 'Apare după mai multe răspunsuri la aceeași lecție.')}</div>
      <div><h2>🎯 Mai exersăm</h2>${lista(f.invatare.greutati, 'Nicio lecție sub 60% răspunsuri corecte. 👏')}</div>
    </div>
    <h2>Steluțele primite în clasă</h2>
    ${f.stele.total ? `<div class="pastile">${f.stele.pe_motive.map((m) => `<span>${m.icon === '🧹' ? `<img src="${location.origin}/img/emoji/1f9f9.svg" alt="🧹" style="height:1em;vertical-align:-0.12em">` : esc(m.icon)} ${esc(m.nume)} <b>× ${m.n}</b></span>`).join('')}</div>` : '<div class="gol">Încă nicio steluță în această perioadă.</div>'}
    <h2>Ce putem face acasă</h2><ul>${acasa.join('')}</ul>
    <h2>Observațiile învățătorului</h2>
    ${observatii ? `<div class="obs">${esc(observatii)}</div>` : ''}
    ${linii || !observatii ? `<div class="linii">${'<div></div>'.repeat(observatii ? 3 : 5)}</div>` : ''}
    <div class="semnaturi"><div>Semnătura învățătorului</div><div>Semnătura părintelui</div></div>
    <div class="subsol">Cifrele vin din jocurile, temele și provocările făcute în aplicație. Ele arată cum lucrează copilul, nu sunt note.</div>
  </section>`;
}

async function pagina({ url, urlNota, titlu, crumbs, unSingurElev, cheieObs }) {
  const L = await catalogLectii().catch(() => null);
  let zile = Number(localStorage.getItem('sedinta:zile') || 90);
  let d = await api.get(`${url}?zile=${zile}`);
  const frame = h('iframe', { class: 'sedinta-frame', title: 'Fișa de tipărit' });
  const obs = h('textarea', { rows: 5, placeholder: unSingurElev ? 'Ce vreți să le spuneți părinților despre copil (se tipărește pe fișă).' : 'Un mesaj pentru toți părinții (apare pe fiecare fișă).' });
  // observațiile stau pe server (se văd de pe orice calculator); cele scrise înainte doar în browser se urcă o dată
  const stare = h('span', { class: 'muted small sedinta-salvat' });
  const arataStare = (n) => (stare.textContent = n ? `✓ Salvat${n.cine ? `, de ${n.cine}` : ''}, ${new Date(`${n.updated_at.replace(' ', 'T')}Z`).toLocaleString('ro-RO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : '');
  const salveaza = async () => {
    try {
      const r = await api.put(urlNota, { text: obs.value });
      arataStare(r.nota);
      if (!r.nota) stare.textContent = '✓ Salvat';
      localStorage.removeItem(cheieObs);
    } catch (ex) {
      stare.textContent = `⚠️ Nu s-a salvat: ${ex.message}`;
    }
  };
  const vechi = localStorage.getItem(cheieObs);
  obs.value = d.nota?.text || vechi || '';
  arataStare(d.nota);
  if (!d.nota && vechi?.trim()) salveaza();
  else if (vechi != null) localStorage.removeItem(cheieObs);
  const linii = h('input', { type: 'checkbox', checked: localStorage.getItem('sedinta:linii') === '1' });
  const per = h('select', {}, PERIOADE.map(([z, t]) => h('option', { value: z, selected: z === zile }, t)));

  const randeaza = () => {
    // fișele clasei au și observațiile scrise la fiecare copil
    const html = d.fise.map((f) => fisaHtml(f, d.antet, L, { obs: unSingurElev ? obs.value : f.obs, comun: unSingurElev ? '' : obs.value, linii: linii.checked })).join('');
    frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(titlu)}</title><style>${CSS}</style></head><body>${html || '<p class="gol">Clasa nu are încă elevi.</p>'}</body></html>`;
  };
  let t;
  let tSalvare;
  obs.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(randeaza, 400);
    stare.textContent = 'Se salvează…';
    clearTimeout(tSalvare);
    tSalvare = setTimeout(salveaza, 1200);
  });
  obs.addEventListener('blur', () => tSalvare && (clearTimeout(tSalvare), (tSalvare = null), salveaza()));
  linii.addEventListener('change', () => (localStorage.setItem('sedinta:linii', linii.checked ? '1' : '0'), randeaza()));
  per.addEventListener('change', async () => {
    zile = Number(per.value);
    localStorage.setItem('sedinta:zile', String(zile));
    try {
      d = await api.get(`${url}?zile=${zile}`);
      randeaza();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  });
  randeaza();

  return h('div', {},
    pageHead(`🗂️ ${titlu}`, {
      crumbs,
      sub: 'Se tipărește pe A4 (sau „Salvează ca PDF” din fereastra de tipărire). Cifrele arată cum lucrează copilul, nu sunt note.',
      actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește')],
    }),
    h('div', { class: 'sedinta-zona' },
      h('div', { class: 'card sedinta-setari' },
        h('label', {}, 'Perioada', per),
        h('label', {}, unSingurElev ? 'Observațiile dumneavoastră' : 'Mesaj pentru toți părinții', obs),
        stare,
        h('label', { class: 'acord' }, linii, h('span', {}, 'Lăsați rânduri libere pentru notițe de mână')),
        !unSingurElev ? h('p', { class: 'muted small' }, `${d.fise.length} fișe, câte una pe pagină. Observațiile despre un singur copil se scriu pe fișa lui (din profilul copilului) și apar și aici.`) : null),
      frame));
}

export async function sedintaElev({ params }) {
  const s = await api.get(`/students/${params.id}`);
  const nume = `${s.student.first_name} ${s.student.last_name}`;
  return pagina({
    url: `/students/${params.id}/sedinta`,
    urlNota: `/students/${params.id}/sedinta-nota`,
    titlu: `Fișa pentru ședință: ${nume}`,
    crumbs: [...(s.class ? [{ label: s.class.name, href: `/clasa/${s.class.id}` }] : []), { label: nume, href: `/elev/${params.id}` }, { label: 'Fișa pentru ședință' }],
    unSingurElev: true,
    cheieObs: `sedinta:obs:${params.id}`,
  });
}

export async function sedintaClasa({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  return pagina({
    url: `/classes/${params.id}/sedinta`,
    urlNota: `/classes/${params.id}/sedinta-nota`,
    titlu: `Fișele clasei pentru ședință`,
    crumbs: [{ label: d.class.name, href: `/clasa/${params.id}` }, { label: 'Fișele pentru ședință' }],
    unSingurElev: false,
    cheieObs: `sedinta:comun:${params.id}`,
  });
}
