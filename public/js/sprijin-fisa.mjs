// 📄 Fișa de sprijin (A4): adaptările folosite și cum a lucrat elevul pe o perioadă, pentru dosarul elevului / PII.
// Fără diagnostic: doar comutatoarele din profil (cu datele „de la … până la …”) și cifrele din răspunsuri.
// Pur (fără DOM): îl folosește pagina elevului (views/sprijin.js) și îl verifică testele.

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const data = (z) => (z ? `${z.slice(8, 10)}.${z.slice(5, 7)}.${z.slice(0, 4)}` : '');
const pr = (p) => (p == null ? '–' : `${p}%`);
const MATERII = { matematica: 'Matematică', romana: 'Limba română', stiinte: 'Științe / Explorarea mediului', explorare: 'Explorarea mediului', engleza: 'Limba engleză', istorie: 'Istorie', geografie: 'Geografie', civica: 'Educație civică', muzica: 'Muzică', arte: 'Arte vizuale' };
const materie = (m) => MATERII[m] || m;

export const CSS = `
  @page { size: A4; margin: 14mm; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #1d2330; font-size: 12.5px; line-height: 1.45; margin: 0; }
  h1 { font-size: 18px; margin: 6px 0 4px; } h2 { font-size: 14px; margin: 14px 0 6px; }
  .antet { display: flex; justify-content: space-between; font-size: 11px; color: #555; border-bottom: 1px solid #bbb; padding-bottom: 4px; }
  .sub { color: #555; font-size: 11.5px; }
  table.grila { border-collapse: collapse; width: 100%; margin: 4px 0; }
  .grila th, .grila td { border: 1px solid #999; padding: 3px 5px; text-align: center; font-size: 11.5px; }
  .grila td.st { text-align: left; } .grila th { background: #f0f2f6; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .cutie { border: 1px solid #999; min-height: 48px; padding: 6px; }
  .semn { display: flex; justify-content: space-between; margin-top: 28px; }
  .nota { font-size: 11px; color: #555; margin-top: 10px; }
`;

/** Corpul paginii (HTML) din datele de la GET /students/:id/sprijin/fisa. */
export function fisaHtml(d) {
  const p = d.progres || {};
  const fg = p.fara_graba;
  const randuri = (lista, f) => lista.map(f).join('');
  return `
  <div class="antet"><span>${esc(d.scoala)}</span><span>${esc(d.clasa?.name || '')}${d.clasa?.an ? ` · anul școlar ${esc(d.clasa.an)}` : ''}</span></div>
  <h1>Fișa de sprijin: ${esc(d.elev.nume)}</h1>
  <p class="sub">Perioada: ${data(d.perioada.de)} – ${data(d.perioada.pana)}. Adaptările folosite în aplicație și cum a lucrat elevul. Fișa nu conține un diagnostic.</p>

  <h2>Adaptările</h2>
  ${d.adaptari.length
    ? `<table class="grila"><tr><th>Adaptarea</th><th>Activă de la</th><th>până la</th></tr>${randuri(d.adaptari, (a) => `<tr><td class="st">${esc(a.titlu)}</td><td>${data(a.de_la)}</td><td>${a.pana_la ? data(a.pana_la) : 'și acum'}</td></tr>`)}</table>`
    : '<p>Nicio adaptare activă în această perioadă.</p>'}
  ${d.acum?.length ? `<p class="sub">Active acum: ${d.acum.map(esc).join(', ')}.</p>` : ''}

  <h2>Progresul în perioadă</h2>
  ${p.total
    ? `<p><b>${p.total}</b> răspunsuri, dintre care <b>${p.corecte}</b> corecte (<b>${pr(p.procent)}</b>).</p>
  ${fg ? `<table class="grila"><tr><th>Fără grabă (fără cronometru)</th><th>Răspunsuri</th><th>Corecte</th></tr>
    <tr><td class="st">cu „Fără grabă” pornit</td><td>${fg.cu.n}</td><td>${pr(fg.cu.procent)}</td></tr>
    <tr><td class="st">în rest</td><td>${fg.fara.n}</td><td>${pr(fg.fara.procent)}</td></tr></table>` : ''}
  <table class="grila"><tr><th>Unde a lucrat</th><th>Răspunsuri</th><th>Corecte</th></tr>${randuri(p.surse || [], (x) => `<tr><td class="st">${esc(x.titlu)}</td><td>${x.n}</td><td>${pr(x.procent)}</td></tr>`)}</table>
  ${(p.materii || []).length ? `<table class="grila"><tr><th>Materia</th><th>Răspunsuri</th><th>Corecte</th></tr>${randuri(p.materii, (x) => `<tr><td class="st">${esc(x.nume || materie(x.materie))}</td><td>${x.n}</td><td>${pr(x.procent)}</td></tr>`)}</table>` : ''}
  ${(p.saptamani || []).length > 1 ? `<table class="grila"><tr><th>Săptămâna de la</th>${randuri(p.saptamani, (x) => `<th>${data(x.de_la).slice(0, 5)}</th>`)}</tr><tr><td class="st">corecte</td>${randuri(p.saptamani, (x) => `<td>${pr(x.procent)}<br><small>${x.n}</small></td>`)}</tr></table>` : ''}`
    : '<p>Nu sunt răspunsuri în această perioadă.</p>'}

  ${d.pii ? `<h2>Legătura cu PII (învățarea remedială)</h2>
  <p>Planul individualizat de învățare a început pe ${data(d.pii.inceput)}${d.pii.revizuire ? `, cu revizuirea pe ${data(d.pii.revizuire)}` : ''}: ${d.pii.obiective} obiective, ${d.pii.atinse} atinse. Fișa aceasta se pune la dosar lângă PII.</p>` : ''}

  <h2>Observațiile învățătorului</h2>
  <div class="cutie"></div>
  <div class="semn"><span>Învățător: ${esc(d.invatator || '______________________')}</span><span>Semnătura: ______________</span><span>Data: ______________</span></div>
  <p class="nota">Cifrele vin din răspunsurile elevului în aplicație (jocurile clasei, teme, fișe, bilete, teste, provocarea zilei și, dacă părintele a legat contul, acasă). Nu sunt note și nu compară elevul cu alți copii.</p>`;
}

/** Pagina întreagă, gata de tipărit. */
export const paginaFisa = (d) => `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Fișa de sprijin: ${esc(d.elev.nume)}</title><style>${CSS}</style></head><body>${fisaHtml(d)}</body></html>`;
