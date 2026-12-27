// Adeverința de activitate pentru portofoliul învățătorului: cifrele anului școlar, tipărită pe A4,
// cu un cod de verificare (oricine o poate verifica pe /verifica/<cod>).
import { api } from '../api.js';
import { h, card, pageHead, toast } from '../ui.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const data = (iso) => {
  const [a, l, z] = iso.slice(0, 10).split('-').map(Number);
  return `${z} ${LUNI[l - 1]} ${a}`;
};
const nr = (n) => new Intl.NumberFormat('ro-RO').format(n);

/** Rândurile adeverinței (doar cele cu activitate). */
export function randuri(d) {
  const r = [];
  if (d.jocuri.sesiuni) r.push(['Jocuri educative folosite la clasă', `${nr(d.jocuri.sesiuni)} ${d.jocuri.sesiuni === 1 ? 'joc' : 'jocuri'}, în ${nr(d.jocuri.zile)} ${d.jocuri.zile === 1 ? 'zi' : 'zile'} de școală (aproximativ ${String(d.jocuri.ore).replace('.', ',')} ore de recapitulare prin joc)`]);
  if (d.jocuri.participari) r.push(['Participări ale elevilor în jocuri', nr(d.jocuri.participari)]);
  if (d.jocuri.diferite) r.push(['Jocuri diferite folosite', `${d.jocuri.diferite}: ${d.jocuri.top.map((j) => j.titlu).join(', ')}${d.jocuri.diferite > d.jocuri.top.length ? ' ș.a.' : ''}`]);
  if (d.lectii) r.push(['Lecții urmărite prin recapitulare periodică', nr(d.lectii)]);
  if (d.teme.create) r.push(['Teme pentru acasă create', `${nr(d.teme.create)} (${nr(d.teme.rezolvari)} rezolvări ale elevilor)`]);
  if (d.provocari) r.push(['Provocări zilnice rezolvate de elevii clasei', nr(d.provocari)]);
  if (d.intrebari.create) r.push(['Întrebări create pentru elevi', nr(d.intrebari.create)]);
  if (d.intrebari.impartasite) r.push(['Întrebări împărtășite cu învățători din alte școli', `${nr(d.intrebari.impartasite)}${d.intrebari.preluate ? ` (preluate de ${nr(d.intrebari.preluate)} ori)` : ''}`]);
  if (d.planuri) r.push(['Zile organizate cu „Planul zilei”', nr(d.planuri)]);
  if (d.stele) r.push(['Aprecieri acordate elevilor (steluțe)', nr(d.stele)]);
  return r;
}

const CSS = `
@page { size: A4; margin: 18mm 18mm 16mm; }
* { box-sizing: border-box; }
body { font-family: 'Segoe UI', Arial, sans-serif; color: #111; margin: 0; padding: 24px; background: #f2f2f2; }
.foaie { background: #fff; max-width: 210mm; margin: 0 auto; padding: 18mm; box-shadow: 0 2px 10px rgba(0,0,0,.12); }
@media print { body { background: none; padding: 0; } .foaie { box-shadow: none; padding: 0; max-width: none; } }
.antet { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1f4fa3; padding-bottom: 10px; }
.antet img { height: 58px; }
.antet .firma { text-align: right; font-size: 11px; color: #444; line-height: 1.45; }
h1 { text-align: center; font-size: 22px; letter-spacing: .08em; margin: 28px 0 4px; }
.sub { text-align: center; color: #444; margin: 0 0 22px; }
p { line-height: 1.6; }
table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 13.5px; }
td { border: 1px solid #bbb; padding: 7px 10px; vertical-align: top; }
td:first-child { width: 42%; font-weight: 600; background: #f6f8fc; }
.gol { color: #555; font-style: italic; }
.semn { display: flex; justify-content: space-between; margin-top: 40px; font-size: 13px; }
.semn div { width: 45%; }
.semn .linie { border-bottom: 1px solid #333; height: 46px; margin-top: 6px; }
.cod { margin-top: 28px; font-size: 11.5px; color: #333; border-top: 1px solid #ccc; padding-top: 10px; line-height: 1.5; }
.cod b { font-family: monospace; font-size: 13px; }
`;

export function adeverintaHtml(d, { cod, emisa_la, origine = location.origin } = {}) {
  const r = randuri(d);
  const clase = d.clase.length ? d.clase.map((c) => `${esc(c.nume)} (${c.elevi} elevi)`).join(', ') : '';
  return `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Adeverință – ${esc(d.nume)} – ${esc(d.an)}</title><style>${CSS}</style></head><body><div class="foaie">
  <div class="antet"><img src="${origine}/img/dscs-logo.png" alt="DIGITALITY Smart Creative Solutions">
    <div class="firma"><b>DIGITALITY SMART CREATIVE SOLUTIONS S.R.L.</b><br>CUI RO45671871 · J2022003147409<br>Aleea Blăjel nr. 9B, Sector 3, București<br>contact@digitalitysmart.ro · www.digitalitysmart.ro</div></div>
  <h1>ADEVERINȚĂ</h1>
  <p class="sub">de activitate pe platforma „sKOOLplay”${cod ? ` · nr. ${esc(cod)}` : ''}</p>
  <p>Prin prezenta se adeverește că <b>${esc(d.nume)}</b>${d.scoli.length ? `, cadru didactic la <b>${d.scoli.map(esc).join(', ')}</b>,` : ''} a folosit platforma educațională „sKOOLplay” (sKOOLvers) în anul școlar <b>${esc(d.an)}</b> (${data(d.perioada.de)} – ${data(d.perioada.pana)})${clase ? `, la ${clase}` : ''}, cu următoarea activitate:</p>
  ${r.length ? `<table>${r.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>` : '<p class="gol">Nu există încă activitate înregistrată în această perioadă.</p>'}
  <p>Cifrele provin din înregistrările automate ale platformei${emisa_la ? `, la data de ${data(emisa_la)}` : ''}. Adeverința se eliberează la cererea titularului, pentru portofoliul profesional, și nu conține date despre elevi.</p>
  <div class="semn"><div>Emis de platformă, în format electronic<br><b>DIGITALITY SMART CREATIVE SOLUTIONS S.R.L.</b></div><div>Viza conducerii unității de învățământ (opțional)<div class="linie"></div></div></div>
  ${cod ? `<div class="cod">Cod de verificare: <b>${esc(cod)}</b>. Oricine poate verifica autenticitatea adeverinței la <b>${esc(origine)}/verifica/${esc(cod)}</b>.</div>` : '<div class="cod">Previzualizare. Apăsați „Emite adeverința” ca să primească număr și cod de verificare.</div>'}
</div></body></html>`;
}

export async function adeverintaPagina() {
  let r = await api.get('/adeverinta');
  let emisa = null;
  const frame = h('iframe', { class: 'sedinta-frame', title: 'Adeverința de tipărit' });
  const randeaza = () => (frame.srcdoc = adeverintaHtml(r.date, emisa || {}));
  const an = h('select', { style: { width: 'auto' }, onchange: async () => {
    try {
      r = await api.get(`/adeverinta?an=${an.value}`);
      emisa = null;
      randeaza();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  } }, r.ani.map((a) => h('option', { value: a, selected: a === r.an }, `Anul școlar ${a.replace('-', '–')}`)));
  const emite = h('button', { class: 'btn btn-primary', onclick: async () => {
    try {
      const x = await api.post('/adeverinta', { an: an.value });
      emisa = { cod: x.cod, emisa_la: x.emisa_la };
      r.date = x.date;
      randeaza();
      toast(`Adeverința nr. ${x.cod} a fost emisă. Acum o puteți tipări sau salva ca PDF.`);
      setTimeout(() => frame.contentWindow?.print(), 500);
    } catch (ex) {
      toast(ex.message, 'error');
    }
  } }, '🖨️ Emite și tipărește');
  randeaza();
  return h('div', {},
    pageHead('🎖️ Adeverință pentru portofoliu', {
      sub: 'Activitatea dumneavoastră pe platformă într-un an școlar, pe o pagină A4: pentru portofoliul profesional, evaluarea anuală sau dosarul de gradație. Nu conține date despre elevi.',
      actions: [emite],
    }),
    card(null, h('div', { class: 'actions', style: { flexWrap: 'wrap' } }, an,
      h('span', { class: 'muted small' }, 'Fiecare adeverință emisă primește un cod. Directorul sau comisia o pot verifica pe site, după cod.'))),
    frame);
}
