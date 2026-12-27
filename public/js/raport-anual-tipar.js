// 🖨️ Raportul anual de evaluare (Anexa 1 la clasa pregătitoare, Anexa 2 la clasa I, OME nr. 6.583/2024), gata de tipărit.
// Îl folosesc pagina învățătorului, pagina părinților și aplicația pentru familii.
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const linii = (s) => esc(s).replace(/\n/g, '<br>');

export const CSS = `
  @page { size: A4; margin: 14mm; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #1d2330; font-size: 12px; line-height: 1.4; margin: 0; }
  .raport { page-break-after: always; } .raport:last-child { page-break-after: auto; }
  .antet { font-size: 12px; line-height: 1.9; }
  h1 { text-align: center; font-size: 18px; margin: 26px 0 4px; letter-spacing: .04em; }
  .sub { text-align: center; font-weight: 600; margin: 0 0 6px; }
  .an { text-align: center; margin: 0 0 18px; }
  .elev { margin: 12px 0 18px; line-height: 2; }
  table { width: 100%; border-collapse: collapse; margin: 0 0 12px; page-break-inside: auto; }
  tr { page-break-inside: avoid; }
  th, td { border: 1px solid #555; padding: 4px 6px; vertical-align: top; }
  th { background: #eef0f4; font-size: 11px; }
  td.c { width: 62px; text-align: center; vertical-align: middle; font-size: 14px; }
  td.g { background: #f6f7f9; font-weight: 600; }
  h2 { font-size: 13px; margin: 14px 0 6px; }
  .bloc { min-height: 60px; border-bottom: 1px dotted #999; padding: 4px 0; white-space: normal; }
  .semn { margin-top: 28px; }
  .nota { color: #666; font-size: 10px; margin-top: 18px; }
  /* pe telefon (doar pe ecran, nu la tipar): coloanele de bifat se strâng, textul lung se rupe */
  @media screen and (max-width: 480px) {
    body { font-size: 11px; }
    th, td { padding: 3px 4px; overflow-wrap: anywhere; }
    th { font-size: 9.5px; hyphens: auto; }
    td.c { width: 34px; font-size: 13px; }
  }
`;

export function raportHtml(t, r) {
  const x = (k, i) => (r.niveluri[k] === i ? '✕' : '');
  const tabele = t.domenii.map((D) => `<table><tr><th style="text-align:left">${esc(D.nume.toUpperCase())}<br><span style="font-weight:400">Evaluare finală</span></th>${t.niveluri.map((n) => `<th>${esc(n)}</th>`).join('')}</tr>
    ${D.generale.map((g) => `<tr><td class="g" colspan="4">${esc(g.cod)}. ${esc(g.nume)}</td></tr>${g.specifice.map((c) => `<tr><td>${esc(c.cod)}. ${esc(c.text)}</td>${[0, 1, 2].map((i) => `<td class="c">${x(c.cheie, i)}</td>`).join('')}</tr>`).join('')}`).join('')}</table>`).join('');
  return `<section class="raport">
    <div class="antet">JUDEȚUL ${esc(t.judet) || '..............................'}<br>LOCALITATEA ${esc(t.localitate) || '..............................'}<br>UNITATEA DE ÎNVĂȚĂMÂNT ${esc(t.scoala)}<br>NR. ............ / ..................</div>
    <h1>RAPORT DE EVALUARE</h1>
    <p class="sub">Raport anual de evaluare a dezvoltării fizice, socioemoționale, cognitive, a limbajului și a comunicării, a dezvoltării capacităților și atitudinilor de învățare la finalul ${esc(t.nume_clasa || 'clasei pregătitoare')}</p>
    <p class="an">ANUL ȘCOLAR ${esc(t.an)}</p>
    <div class="elev">Numele și prenumele elevului: <b>${esc(r.nume)}</b><br>COD SIIIR ..............................</div>
    ${tabele}
    <h2>APRECIERI ȘI RECOMANDĂRI FINALE</h2>
    <b>PUNCTE TARI:</b><div class="bloc">${linii(r.puncte_tari)}</div>
    <b>ASPECTE CARE NECESITĂ REMEDIERE / APROFUNDARE:</b><div class="bloc">${linii(r.de_lucrat)}</div>
    <div class="semn">CADRU DIDACTIC,<br>${esc(t.invatator)}<br><br>_______________________________________</div>
    ${r.stare === 'final' ? '' : '<p class="nota">Ciornă: raportul nu a fost încă salvat ca final.</p>'}
  </section>`;
}

/** Documentul întreg (unul sau mai multe rapoarte), pentru un iframe sau o fereastră de tipărire. */
export function documentRaport(titlu, t, rapoarte) {
  return `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(titlu)}</title><style>${CSS}</style></head><body>${rapoarte.map((r) => raportHtml(t, r)).join('')}</body></html>`;
}
