// 🎯 Cereri PRIMII (administratorii platformei): modelele (drafturile) trimise de școli din „📄 Documente pregătite”
// (fila lor din PRIMII; aici, la administratori, rămâne „🤖 Documente generate”, cu generarea cu AI).
// Administratorul descarcă modelul și documentele proiectului școlii, pregătește documentul și îl încarcă înapoi
// (cererea trece la „Gata”, iar școala îl descarcă). „🤖 Generează cu AI” scrie, cu Claude, o CIORNĂ (document Word)
// pe care doar administratorii o văd: o descarcă, o verifică și o trimit școlii („✅ Trimite școlii”) sau încarcă
// un fișier corectat. Școala nu are niciun buton de AI (server/primii-generare.js).
import { h, card, pageHead, toast, fmtDate, fmtDateTime, modal, confirmModal } from '../ui.js';
import { api } from '../api.js';

const marime = (n) => (!n ? '0 KB' : n >= 1048576 ? `${(n / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const STARE_CLS = { trimis: 'info', in_lucru: 'warn', gata: 'good' };

/** Documentele proiectului unei școli (aceleași adrese ca la școală: administratorul are acces la toate școlile). */
async function documenteScoala(c) {
  const d = await api.get(`/orgs/${c.org_id}/primii/documente`);
  const link = (x) => h('li', {}, h('a', { href: `/api/orgs/${c.org_id}/primii/documente/${x.id}`, download: x.nume }, `📄 ${x.titlu}`), h('span', { class: 'muted small' }, ` · ${x.nume} · ${marime(x.marime)} · ${fmtDate(x.created_at.slice(0, 10))}`));
  const m = modal({
    title: `Documentele proiectului: ${c.scoala}`,
    wide: true,
    body: h('div', { class: 'stack' },
      d.cheie.map((k) => {
        const l = d.documente.filter((x) => x.categorie === k.cheie);
        return h('div', {}, h('b', {}, `${k.ico} ${k.titlu} `), l.length ? h('ul', { class: 'primii-lista' }, l.map(link)) : h('span', { class: 'badge warn' }, 'Încă neîncărcat'));
      }),
      Object.entries(d.alte).map(([k, t]) => {
        const l = d.documente.filter((x) => x.categorie === k);
        return l.length ? h('div', {}, h('b', {}, `${t} (${l.length})`), h('ul', { class: 'primii-lista' }, l.map(link))) : null;
      }),
      h('a', { class: 'btn btn-sm', href: `/scoala/${c.org_id}/primii?t=documente`, 'data-link': '', onclick: () => m.close() }, 'Deschide pagina școlii')),
    actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Închide')],
  });
}

export async function cereriPrimiiPagina() {
  const corp = h('div', { class: 'stack' });
  let asteapta = null;
  const deseneaza = async () => {
    clearTimeout(asteapta);
    try {
      const { elemente, seGenereaza } = await continut(deseneaza);
      corp.replaceChildren(...elemente);
      // cât timp se generează o ciornă, pagina se reîmprospătează singură (cât timp e deschisă)
      if (seGenereaza) asteapta = setTimeout(() => corp.isConnected && deseneaza(), 5000);
    } catch (ex) {
      corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  };
  await deseneaza();
  return h('div', { class: 'stack' },
    pageHead('🎯 Cereri PRIMII', { sub: 'Documentele cerute de școli în PRIMII → „📄 Documente pregătite” (🤖 Documente generate): modelul trimis, ce trebuie să conțină și documentul gata.' }),
    corp);
}

async function continut(reincarca) {
  const filtru = new URLSearchParams(location.search).get('stare') || '';
  const d = await api.get(`/platform/primii/cereri${filtru ? `?stare=${encodeURIComponent(filtru)}` : ''}`);
  const total = Object.values(d.numar).reduce((a, b) => a + b, 0);

  const cerere = (c) => {
    const st = h('select', { 'aria-label': 'Starea cererii' }, Object.entries(d.stari).map(([k, t]) => h('option', { value: k, selected: k === c.stare, disabled: k === 'gata' && !c.rezultat }, t)));
    const raspuns = h('textarea', { rows: 2, maxlength: 1000, placeholder: 'Mesajul pentru școală (opțional): ce mai trebuie, când e gata…' }, c.raspuns || '');
    const fisier = h('input', { type: 'file', accept: '.pdf,.doc,.docx,.xls,.xlsx,.odt,.ods', 'aria-label': 'Documentul gata' });
    const salveaza = async () => {
      try {
        await api.put(`/platform/primii/cereri/${c.id}`, { stare: st.value, raspuns: raspuns.value });
        toast('Salvat. Școala vede starea nouă.');
        reincarca();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    };
    const incarca = async () => {
      const f = fisier.files[0];
      if (!f) return toast('Alegeți documentul gata.', 'error');
      if (f.size > 15 * 1048576) return toast('Documentul este mai mare de 15 MB.', 'error');
      const r = await fetch(`/api/platform/primii/cereri/${c.id}/rezultat?${new URLSearchParams({ nume: f.name })}`, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/octet-stream', 'X-Incarcare': '1' }, body: f }).catch(() => null);
      if (!r) return toast('Nu mă pot conecta la server.', 'error');
      if (!r.ok) return toast((await r.json().catch(() => ({}))).error || 'Nu s-a putut încărca.', 'error');
      if (raspuns.value !== (c.raspuns || '')) await api.put(`/platform/primii/cereri/${c.id}`, { raspuns: raspuns.value }).catch(() => {});
      toast('Documentul gata este la școală (starea: Gata).');
      reincarca();
    };
    const g = c.generare;
    const seGen = g?.stare === 'lucru';
    const genereaza = async () => {
      if (!d.ai.activ) return toast('Generarea cu AI are nevoie de cheia ANTHROPIC_API_KEY pe server (pe Render). Până atunci nu se trimite nimic: pregătiți documentul și încărcați-l mai jos.', 'error');
      if (c.ciorna && !(await confirmModal({ title: 'O ciornă nouă?', message: 'Ciorna de acum se înlocuiește cu una nouă, generată din nou din model și din documentele proiectului.', confirmLabel: '🤖 Generează din nou' }))) return;
      try {
        await api.post(`/platform/primii/cereri/${c.id}/genereaza`);
        toast('⏳ Se generează ciorna (de obicei 1–3 minute). Pagina se actualizează singură.');
      } catch (ex) {
        toast(ex.message, 'error');
      }
      reincarca();
    };
    const trimiteScolii = async () => {
      if (!(await confirmModal({ title: 'Trimiteți ciorna școlii?', message: `„${c.ciorna.nume}” devine documentul gata, iar cererea trece la „Gata”. Ați verificat ciorna (datele „[de completat]”, sumele, numele)?`, confirmLabel: '✅ Trimite școlii' }))) return;
      try {
        await api.post(`/platform/primii/cereri/${c.id}/ciorna/trimite`);
        if (raspuns.value !== (c.raspuns || '')) await api.put(`/platform/primii/cereri/${c.id}`, { raspuns: raspuns.value }).catch(() => {});
        toast('Documentul gata este la școală (starea: Gata).');
      } catch (ex) {
        toast(ex.message, 'error');
      }
      reincarca();
    };
    const note = g?.note;
    const ciorna = c.ciorna || seGen || g?.stare === 'eroare'
      ? h('div', { class: 'note primii-ciorna' },
        h('b', {}, '🤖 Ciorna generată cu AI (o vedeți doar dumneavoastră)'),
        seGen ? h('p', { class: 'small' }, `⏳ Se generează… (pornită la ${fmtDateTime(g.la)}; durează de obicei 1–3 minute, cel mult 3)`) : null,
        g?.stare === 'eroare' ? h('p', { class: 'form-error' }, g.eroare || 'Generarea nu a reușit.') : null,
        c.ciorna ? h('div', { class: 'actions', style: { flexWrap: 'wrap' } },
          h('a', { class: 'btn btn-sm', href: `/api/platform/primii/cereri/${c.id}/ciorna`, download: c.ciorna.nume }, `⬇️ Descarcă ciorna (${c.ciorna.nume}, ${marime(c.ciorna.marime)})`),
          h('button', { class: 'btn btn-sm btn-primary', disabled: seGen, onclick: trimiteScolii }, '✅ Trimite școlii'),
          h('span', { class: 'muted small' }, `generată pe ${fmtDateTime(c.ciorna.la)}`)) : null,
        note?.observatii?.length ? h('div', { class: 'small' }, h('b', {}, 'De verificat: '), h('ul', {}, note.observatii.map((x) => h('li', {}, x)))) : null,
        note?.lasate?.length ? h('div', { class: 'small' }, h('b', {}, 'Nu au intrat în generare: '), h('ul', {}, note.lasate.map((x) => h('li', {}, x)))) : null,
        note?.foaie ? h('p', { class: 'small muted' }, note.foaie) : null)
      : null;
    return h('div', { class: `primii-cerere primii-admin-cerere ${c.stare}` },
      h('div', { class: 'primii-slot-cap' },
        h('div', { class: 'primii-slot-text' },
          h('b', {}, c.titlu),
          h('div', { class: 'muted small' }, `🏫 ${c.scoala}${c.localitate ? `, ${c.localitate}` : ''} · trimisă pe ${fmtDate(c.created_at.slice(0, 10))}${c.de_la ? ` de ${c.de_la}` : ''}`)),
        h('span', { class: `badge ${STARE_CLS[c.stare] || ''}` }, d.stari[c.stare] || c.stare)),
      c.nota ? h('p', { class: 'small primii-nota' }, c.nota) : h('p', { class: 'muted small' }, 'Fără notă.'),
      h('div', { class: 'actions', style: { flexWrap: 'wrap' } },
        h('a', { class: 'btn btn-sm', href: `/api/platform/primii/cereri/${c.id}/model`, download: c.nume }, `📄 Modelul (${c.nume}, ${marime(c.marime)})`),
        h('button', { class: 'btn btn-sm', onclick: () => documenteScoala(c).catch((ex) => toast(ex.message, 'error')) }, `📁 Documentele proiectului școlii (${c.documente})`),
        c.rezultat ? h('a', { class: 'btn btn-sm', href: `/api/platform/primii/cereri/${c.id}/rezultat`, download: c.rezultat.nume }, `✅ Documentul gata (${c.rezultat.nume})`) : null,
        h('button', { class: 'btn btn-sm', disabled: seGen, onclick: genereaza, title: d.ai.activ ? 'Claude scrie o ciornă (Word) din model și din documentele proiectului; o verificați înainte s-o trimiteți școlii.' : 'Are nevoie de cheia ANTHROPIC_API_KEY pe server.' }, seGen ? '⏳ Se generează…' : c.ciorna ? '🤖 Generează din nou' : '🤖 Generează cu AI')),
      ciorna,
      h('div', { class: 'primii-admin-unelte' },
        h('label', {}, 'Starea', st),
        h('label', { style: { flex: 1, minWidth: '220px' } }, 'Mesajul pentru școală', raspuns),
        h('button', { class: 'btn', onclick: salveaza }, 'Salvează')),
      h('div', { class: 'primii-admin-unelte' },
        h('label', {}, c.rezultat ? 'Înlocuiește documentul gata' : 'Documentul gata (PDF, Word, Excel)', fisier),
        h('button', { class: 'btn btn-primary', onclick: incarca }, '⬆️ Încarcă documentul gata')));
  };

  const elemente = [
    h('div', { class: 'note' }, '🔒 Școlile doar trimit modelul și văd starea; nu au niciun buton de AI și nu văd ciornele. Aici descărcați modelul și documentele proiectului școlii; cu „🤖 Generează cu AI”, Claude scrie o ciornă (Word) doar din aceste documente, cu „[de completat]” unde lipsesc date. Verificați ciorna, apoi „✅ Trimite școlii” sau încărcați documentul corectat: cererea trece la „Gata” și școala îl poate descărca.',
      h('div', { class: 'muted small' }, d.ai.activ ? `🤖 Generări cu AI azi: ${d.ai.azi} din ${d.ai.limita}.` : '🤖 Generarea cu AI este oprită: lipsește cheia ANTHROPIC_API_KEY pe server.')),
    h('div', { class: 'eval-taburi' },
      [['', `Toate (${total})`], ...Object.entries(d.stari).map(([k, t]) => [k, `${t} (${d.numar[k] || 0})`])].map(([k, t]) =>
        h('a', { class: `btn ${k === filtru ? 'btn-primary' : ''}`, href: `/platforma/primii${k ? `?stare=${k}` : ''}`, 'data-link': '' }, t))),
    d.cereri.length ? card(`Cererile (${d.cereri.length})`, h('div', { class: 'stack' }, d.cereri.map(cerere))) : h('div', { class: 'empty' }, 'Nu este nicio cerere aici.'),
  ];
  return { elemente, seGenereaza: d.cereri.some((c) => c.generare?.stare === 'lucru') };
}
