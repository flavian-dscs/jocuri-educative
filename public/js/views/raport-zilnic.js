// 📝 Raportul zilei pentru părinți: la finalul zilei, învățătorul scrie (cu ajutor) și trimite fiecărei familii
// ce a făcut copilul la școală: ce a lucrat (din aplicație), ce a mers bine, unde mai are nevoie de sprijin,
// ce pot face acasă, plus bife rapide (starea zilei, masa, comportamentul) și anunțul pentru mâine (pentru toată clasa).
// „✨ Scrie propunerea” și „✨ Dezvoltă” compun textul automat (cu AI, fără numele copilului); textul se verifică
// înainte de trimitere. Raportul pleacă doar la „📤 Trimite” (pe rând sau „Trimite tuturor”).
import { api } from '../api.js';
import { h, card, pageHead, toast, modal, confirmModal, fmtDateTime } from '../ui.js';

const ETICHETA = {
  nou: ['', 'nescris'],
  ciorna: ['warn', 'ciornă'],
  trimis: ['info', '📤 trimis'],
  modificat: ['warn', '✏️ schimbat, netrimis'],
  citit: ['good', '✓ citit de familie'],
};
const dataLunga = (z) => new Date(`${z}T12:00:00`).toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' });
const Mare = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const plus = (z, n) => { const d = new Date(`${z}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

/** Butoane care se aleg unul singur (starea zilei, masa) sau mai multe (comportamentul). */
function alegeri(optiuni, ales, { multe = false, la } = {}) {
  const sel = new Set(multe ? ales : ales ? [ales] : []);
  const btns = optiuni.map(([cheie, eticheta, clasa]) => {
    const b = h('button', { type: 'button', class: `rz-opt ${clasa || ''} ${sel.has(cheie) ? 'ales' : ''}`, 'aria-pressed': String(sel.has(cheie)), onclick: () => {
      if (sel.has(cheie)) sel.delete(cheie);
      else {
        if (!multe) sel.clear();
        sel.add(cheie);
      }
      btns.forEach((x, i) => { const k = optiuni[i][0]; x.classList.toggle('ales', sel.has(k)); x.setAttribute('aria-pressed', String(sel.has(k))); });
      la?.();
    } }, eticheta);
    return b;
  });
  return { el: h('div', { class: 'rz-optiuni' }, btns), valoare: () => (multe ? [...sel] : [...sel][0] || null) };
}

export async function raportZilnicPagina({ params }) {
  const root = h('div', {});
  const base = `/classes/${params.id}/raport-zilnic`;
  let zi = new URLSearchParams(location.search).get('zi') || null;

  async function deseneaza() {
    let d;
    try {
      d = await api.get(`${base}${zi ? `?zi=${zi}` : ''}`);
    } catch (ex) {
      if (ex.status === 403 && !root.childNodes.length) throw ex; // prima deschidere, fără drept: pagina „🔒 Nu aveți acces”
      return root.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    zi = d.zi;
    const head = pageHead('📝 Raportul zilei', {
      crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Raportul zilei' }],
      sub: `${d.clasa}: la finalul zilei, fiecare familie primește ce a făcut copilul la școală. Ce a lucrat vine din aplicație; restul îl completați dumneavoastră, cu bife rapide și cu o propunere de text pe care o verificați. Raportul pleacă doar când apăsați „Trimite”.`,
    });

    const minim = plus(d.azi, -d.zile_inapoi);
    const ziInput = h('input', { type: 'date', value: zi, min: minim, max: d.azi, onchange: (e) => { if (e.target.value) { zi = e.target.value; deseneaza(); } } });
    const zile = h('div', { class: 'rz-zile' },
      h('button', { class: 'btn btn-sm', disabled: zi <= minim, onclick: () => { zi = plus(zi, -1); deseneaza(); }, 'aria-label': 'Ziua de dinainte' }, '←'),
      h('b', { class: 'rz-ziua' }, Mare(dataLunga(zi)), zi === d.azi ? ' (azi)' : ''),
      h('button', { class: 'btn btn-sm', disabled: zi >= d.azi, onclick: () => { zi = plus(zi, 1); deseneaza(); }, 'aria-label': 'Ziua următoare' }, '→'),
      ziInput,
      zi !== d.azi ? h('button', { class: 'btn btn-sm', onclick: () => { zi = d.azi; deseneaza(); } }, 'Azi') : null);

    // anunțul pentru mâine: același pentru toată clasa, apare în fiecare raport al zilei
    const anunt = h('textarea', { rows: 2, maxlength: 1000, placeholder: 'De exemplu: Mâine avem ora de arte: aduceți acuarele și un pahar pentru apă.' }, d.anunt);
    const salveazaAnunt = h('button', { class: 'btn btn-sm', onclick: async (e) => {
      const b = e.currentTarget;
      b.disabled = true;
      try { await api.put(`${base}/anunt`, { zi, text: anunt.value }); toast('Anunțul a fost salvat; pleacă împreună cu rapoartele zilei.'); } catch (ex) { toast(ex.message, 'error'); }
      b.disabled = false;
    } }, '💾 Salvează anunțul');
    const cardAnunt = card('📣 Anunț pentru mâine (pentru toată clasa)', h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, 'Se adaugă la sfârșitul fiecărui raport trimis în această zi.'), anunt, h('div', {}, salveazaAnunt)));

    // de trimis: ciornele completate și rapoartele schimbate după trimitere (la fel ca pe server)
    const deTrimis = d.elevi.filter((e) => e.gata && (e.stare === 'ciorna' || e.stare === 'modificat')).length;
    const trimiseAzi = d.elevi.filter((e) => e.stare === 'trimis' || e.stare === 'citit' || e.stare === 'modificat').length;
    const citite = d.elevi.filter((e) => e.stare === 'citit').length;
    const trimiteTot = h('button', { class: 'btn btn-primary', disabled: !deTrimis, onclick: async (ev) => {
      const b = ev.currentTarget;
      if (!(await confirmModal({ title: 'Trimiteți rapoartele?', message: `Pleacă ${deTrimis} ${deTrimis === 1 ? 'raport' : 'rapoarte'} la familii (pe pagina părinților și în aplicația pentru familii, cu notificare). Le-ați citit pe toate?`, confirmLabel: '📤 Trimite tuturor' }))) return;
      b.disabled = true;
      try {
        const r = await api.post(`${base}/trimite`, { zi });
        toast(`Au plecat ${r.trimise} ${r.trimise === 1 ? 'raport' : 'rapoarte'}.`);
        deseneaza();
      } catch (ex) { toast(ex.message, 'error'); b.disabled = false; }
    } }, `📤 Trimite tuturor${deTrimis ? ` (${deTrimis})` : ''}`);

    const lista = h('div', { class: 'rz-elevi' }, d.elevi.map((e, i) => {
      const [cls, txt] = ETICHETA[e.stare] || ETICHETA.nou;
      const r = e.raport;
      return h('button', { type: 'button', class: `rz-elev ${e.stare}`, onclick: () => editor(d, i) },
        h('span', { class: 'rz-nume' }, `${e.prenume} ${e.nume}`),
        h('span', { class: 'rz-semne' }, r?.stare ? d.stari[r.stare]?.ic : '', r?.masa === 'deloc' ? '🍽️✗' : ''),
        h('span', { class: `badge ${cls}` }, e.stare === 'ciorna' && !e.gata ? 'nescris' : txt),
        !e.are_familie ? h('span', { class: 'badge', title: 'Familia nu are încă linkul pentru părinți și nu e în aplicația pentru familii' }, 'fără familie legată') : null);
    }));

    root.replaceChildren(head, h('div', { class: 'rz-sus' }, zile),
      card(`👧👦 Elevii (${d.elevi.length})`, h('div', { class: 'stack' },
        h('p', { class: 'muted small' }, `Trimise: ${trimiseAzi} din ${d.elevi.length}; citite de familie: ${citite}. Apăsați pe un elev ca să-i scrieți raportul.`),
        lista), [trimiteTot]),
      cardAnunt);
  }

  /** Fereastra pentru raportul unui elev. */
  async function editor(d, idx) {
    const e = d.elevi[idx];
    let x;
    try {
      x = await api.get(`${base}/elevi/${e.id}?zi=${zi}`);
    } catch (ex) {
      return toast(ex.message, 'error');
    }
    const r = x.raport || {};
    let schimbat = false;
    let ai = !!r.ai;
    const marcheaza = () => { schimbat = true; };

    const stare = alegeri(Object.entries(d.stari).map(([k, v]) => [k, `${v.ic} ${v.nume}`]), r.stare, { la: marcheaza });
    const masa = alegeri(Object.entries(d.masa).map(([k, v]) => [k, v]), r.masa, { la: marcheaza });
    const comp = alegeri(Object.entries(d.comportament).map(([k, v]) => [k, `${v.ic} ${v.nume}`, v.bun ? 'bun' : 'atentie']), r.comportament || [], { multe: true, la: marcheaza });
    const nota = h('input', { maxlength: 500, value: r.nota || '', placeholder: 'O notă scurtă despre comportament (opțional)', oninput: marcheaza });
    const zona = (rows, valoare, placeholder) => h('textarea', { rows, maxlength: 1500, placeholder, oninput: marcheaza }, valoare || '');
    const lucrat = zona(3, r.lucrat ?? x.lucrat_propus, 'Ce a lucrat azi la școală');
    const bine = zona(3, r.bine, 'Ce a mers bine azi');
    const sprijin = zona(3, r.sprijin, 'Unde mai are nevoie de sprijin');
    const acasa = zona(3, r.acasa, 'Ce puteți face acasă');
    const idei = h('textarea', { rows: 2, maxlength: 1000, placeholder: 'Ideile dumneavoastră pentru raport, în câteva cuvinte (opțional). De exemplu: a citit primul text fără ajutor; s-a supărat la pauză, apoi s-a împăcat.' });
    const err = h('div', { class: 'form-error' });
    const valori = () => ({ zi, lucrat: lucrat.value, bine: bine.value, sprijin: sprijin.value, acasa: acasa.value, nota: nota.value, comportament: comp.valoare(), masa: masa.valoare(), stare: stare.valoare(), ai });

    const ocupat = (b, t) => { b.disabled = true; const v = b.textContent; b.textContent = t; return () => { b.disabled = false; b.textContent = v; }; };
    const propune = h('button', { type: 'button', class: 'btn btn-accent', onclick: async (ev) => {
      const btn = ev.currentTarget; // după confirmare, ev.currentTarget nu mai există
      err.textContent = '';
      if ((bine.value || sprijin.value || acasa.value) && !(await confirmModal({ title: 'Înlocuiți textul?', message: 'Propunerea nouă înlocuiește ce ați scris la „Ce a mers bine”, „Unde mai are nevoie de sprijin” și „Ce puteți face acasă”.', confirmLabel: '✨ Scrie propunerea' }))) return;
      const gata = ocupat(btn, '✨ Se scrie…');
      try {
        const p = await api.post(`${base}/elevi/${e.id}/propune`, { ...valori(), idei: idei.value });
        if (!lucrat.value.trim()) lucrat.value = p.lucrat || '';
        bine.value = p.bine || '';
        sprijin.value = p.sprijin || '';
        acasa.value = p.acasa || '';
        ai = ai || p.sursa === 'ai';
        schimbat = true;
        toast('Propunerea e gata. Citiți-o și schimbați ce e nevoie.');
      } catch (ex) { err.textContent = ex.message; }
      gata();
    } }, '✨ Scrie propunerea');
    const dezvolta = (sectiune, camp) => (d.ai ? h('button', { type: 'button', class: 'btn btn-sm', title: 'Scrieți ideea în câteva cuvinte, apoi apăsați: o duce până la capăt, fără să adauge fapte noi.', onclick: async (ev) => {
      err.textContent = '';
      const gata = ocupat(ev.currentTarget, '✨ …');
      try {
        const p = await api.post(`${base}/elevi/${e.id}/propune`, { ...valori(), sectiune, text: camp.value, idei: idei.value });
        camp.value = p.text;
        ai = true;
        schimbat = true;
      } catch (ex) { err.textContent = ex.message; }
      gata();
    } }, '✨ Dezvoltă') : null);
    const sectiune = (titlu, camp, cheie, extra) => h('div', { class: 'rz-sectiune' },
      h('div', { class: 'rz-sectiune-cap' }, h('b', {}, titlu), extra || null, cheie ? dezvolta(cheie, camp) : null), camp);

    // un singur salvat odată: dublul clic nu trimite de două ori
    let lucreaza = false;
    const salveaza = async (trimite) => {
      err.textContent = '';
      const rez = await api.put(`${base}/elevi/${e.id}`, { ...valori(), trimite });
      schimbat = false;
      d.elevi[idx] = { ...e, stare: rez.stare, raport: rez.raport, gata: true };
      return rez;
    };
    const actiune = (fn) => async () => {
      if (lucreaza) return;
      lucreaza = true;
      butoane.forEach((b) => { b.disabled = true; });
      try { await fn(); } catch (ex) { err.textContent = ex.message; }
      lucreaza = false;
      butoane.forEach((b) => { b.disabled = false; });
    };
    const trimisDeja = ['trimis', 'citit', 'modificat'].includes(x.stare);
    const urmatorul = d.elevi.findIndex((y, i) => i > idx);
    const butoane = [
      h('button', { class: 'btn', onclick: actiune(async () => { await salveaza(false); toast(trimisDeja ? 'Salvat. Familia vede varianta trimisă până apăsați „Trimite din nou”.' : 'Salvat (încă netrimis).'); }) }, '💾 Salvează'),
      urmatorul >= 0 ? h('button', { class: 'btn', onclick: actiune(async () => { await salveaza(false); m.close(); editor(d, urmatorul); }) }, `Salvează, apoi ${d.elevi[urmatorul].prenume} →`) : null,
      h('button', { class: 'btn btn-primary', onclick: actiune(async () => {
        await salveaza(true);
        toast(`Raportul pentru ${e.prenume} a plecat la familie.`);
        m.close();
      }) }, trimisDeja ? '📤 Trimite din nou' : '📤 Trimite familiei'),
    ].filter(Boolean);

    const a = x.activitati;
    const nimic = !a.lectii.length && !a.jocuri.length && !a.intrebari.length && !a.stele.length;
    const body = h('div', { class: 'stack rz-editor' },
      trimisDeja
        ? h('p', { class: `rz-info${x.stare === 'modificat' ? ' warn' : ''}` },
          x.stare === 'modificat' ? `✏️ L-ați schimbat după ce l-ați trimis (${fmtDateTime(r.trimis_la)}): familia vede încă varianta trimisă.`
            : x.stare === 'citit' ? `✓ Familia a citit raportul (${fmtDateTime(r.citit_la)}).` : `📤 Trimis la ${fmtDateTime(r.trimis_la)}.`,
          ' Dacă îl schimbați, apăsați „Trimite din nou”: până atunci, familia vede varianta trimisă.')
        : null,
      !e.are_familie ? h('p', { class: 'rz-info warn' }, 'Familia nu are încă linkul pentru părinți: raportul se păstrează și îl vede când primește linkul (din „📬 Raport pentru părinți”).') : null,
      h('div', { class: 'rz-bife' },
        h('div', {}, h('b', {}, 'Starea zilei'), stare.el),
        h('div', {}, h('b', {}, '🍽️ Masa'), masa.el)),
      h('div', {}, h('b', {}, 'Comportament'), comp.el, nota),
      sectiune('📚 Ce a lucrat azi', lucrat, null, h('button', { type: 'button', class: 'btn btn-sm', title: nimic ? 'Azi nu e nimic în aplicație pentru acest elev' : 'Pune lista din aplicație', disabled: nimic, onclick: () => { lucrat.value = x.lucrat_propus; schimbat = true; } }, '↻ Ia din aplicație')),
      h('div', { class: 'rz-propunere' },
        h('b', {}, '✨ Propunerea de text'),
        h('p', { class: 'muted small' }, 'Text propus automat, din bifele de mai sus, din ce a lucrat și din ideile dumneavoastră; îl verificați înainte de trimitere. Numele copilului nu pleacă din aplicație: se pune la loc după.'),
        idei, h('div', {}, propune)),
      sectiune('🌟 Ce a mers bine', bine, 'bine'),
      sectiune('🤝 Unde mai are nevoie de sprijin', sprijin, 'sprijin'),
      sectiune('🏠 Ce puteți face acasă', acasa, 'acasa'),
      err);
    const m = modal({
      title: `📝 ${e.prenume} ${e.nume} · ${dataLunga(zi)}`, body, wide: true, actions: butoane,
      inainteDeInchidere: async () => !schimbat || confirmModal({ title: 'Închideți fără să salvați?', message: 'Ce ați scris în acest raport de la ultima salvare se pierde.', confirmLabel: 'Închide fără să salvez', danger: true }),
      onClose: () => { deseneaza(); },
    });
  }

  await deseneaza();
  return root;
}
