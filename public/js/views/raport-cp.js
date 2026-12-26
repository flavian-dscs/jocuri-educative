// 📋 Raportul anual de evaluare de la finalul clasei pregătitoare (Anexa nr. 1) și al clasei I (Anexa nr. 2), OME nr. 6.583/2024.
// Pe fiecare domeniu: tabelul elev × competență, cu un singur nivel bifat (N, S, I). Aplicația propune nivelul din
// răspunsurile copilului la lecțiile clasei (doar unde are destule răspunsuri); învățătorul confirmă sau schimbă.
// Se tipărește doar ce a bifat învățătorul. Raportul final se trimite părintelui (pagina părinților, aplicația pentru familii).
import { api } from '../api.js';
import { h, card, pageHead, modal, toast, fmtDate, confirmModal } from '../ui.js';
import { documentRaport } from '../raport-anual-tipar.js';

/** „clasa pregătitoare” / „clasa I”, după clasă. */
export const numeRaport = (grade) => (grade === 1 ? 'clasa I' : 'clasa pregătitoare');
export const eticheta = (grade) => (grade === 1 ? 'Raportul anual (clasa I)' : 'Raportul anual (CP)');
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const COD_NIVEL = ['N', 'S', 'I'];
const CLS_NIVEL = ['cp-n', 'cp-s', 'cp-i'];

/** Căsuța unei competențe: bifa confirmată sau, estompat, propunerea aplicației. */
/** Un raport final (poate trimis părintelui) redevine ciornă la orice schimbare: întâi întrebăm. */
async function poateSchimba(stare) {
  if (stare !== 'final') return true;
  return confirmModal({
    title: 'Schimbați un raport final?',
    message: 'Raportul redevine ciornă și părintele nu-l mai vede până îl salvați din nou ca final.',
    confirmLabel: 'Schimbă',
  });
}

function casuta({ cheie, nivel, prop, poate, onSchimba, mare = false, stare = () => null }) {
  const propus = nivel == null && prop?.nivel != null;
  let acum = nivel;
  const s = h('select', {
    class: `cp-casuta ${nivel != null ? CLS_NIVEL[nivel] : propus ? 'cp-propus' : ''} ${mare ? 'cp-mare' : ''}`,
    disabled: !poate,
    title: prop ? `Propunere din ${prop.raspunsuri} răspunsuri (${prop.procent}% corecte)${prop.nivel == null ? ': prea puține pentru o propunere' : ''}` : 'Fără răspunsuri în aplicație: observația dumneavoastră',
    'aria-label': `Nivelul la ${cheie.split('.').slice(1).join('.')}`,
    onchange: async (e) => {
      const sel = e.target;
      const v = sel.value === '' ? null : Number(sel.value);
      if (!(await poateSchimba(stare()))) {
        sel.value = acum == null ? '' : String(acum);
        return;
      }
      try {
        await onSchimba(v);
        acum = v;
        sel.className = `cp-casuta ${v != null ? CLS_NIVEL[v] : ''} ${mare ? 'cp-mare' : ''}`;
      } catch (ex) {
        sel.value = acum == null ? '' : String(acum);
        toast(ex.message, 'error');
      }
    },
  },
  h('option', { value: '' }, propus ? `${COD_NIVEL[prop.nivel]}?` : '·'),
  ...COD_NIVEL.map((c, i) => h('option', { value: String(i), selected: nivel === i }, mare ? ['N · nerealizată', 'S · realizată cu sprijin', 'I · realizată independent'][i] : c)));
  return s;
}

export async function raportCpPagina({ params, navigate }) {
  const q = new URLSearchParams(location.search);
  let d;
  try {
    d = await api.get(`/classes/${params.id}/raport-cp`);
  } catch (ex) {
    return h('div', { class: 'stack' }, pageHead('📋 Raportul anual de evaluare', { crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Raportul anual' }] }), card('Doar la clasa pregătitoare și la clasa I', h('p', {}, ex.message)));
  }
  const dom = d.domenii.some((x) => x.cheie === q.get('d')) ? q.get('d') : d.domenii[0].cheie;
  const base = `/clasa/${params.id}/raport-anual`;
  const cl = numeRaport(d.grade);
  const total = d.domenii.reduce((a, x) => a + x.generale.reduce((b, g) => b + g.specifice.length, 0), 0);
  const finale = d.elevi.filter((e) => e.stare === 'final').length;
  const informati = d.elevi.filter((e) => e.informat_la).length;
  const trimise = d.elevi.filter((e) => e.trimis_la).length;
  const reincarca = () => navigate(`${base}?d=${dom}`, { replace: true });

  const pasi = card('Cum se face raportul', h('div', { class: 'stack-sm' },
    h('ol', { class: 'stack-sm' },
      h('li', {}, h('b', {}, 'Bifați nivelul fiecărei competențe'), ', domeniu cu domeniu: N (nerealizată), S (realizată cu sprijin) sau I (realizată independent). Un singur nivel pe competență.'),
      h('li', {}, h('b', {}, 'Propunerile aplicației'), ` apar estompate, cu semnul întrebării (de exemplu „I?”). Vin din răspunsurile copilului la lecțiile de la ${cl}, doar unde are cel puțin ${d.minim} răspunsuri: de la ${d.praguri.independent}% corecte „independent”, între ${d.praguri.sprijin}% și ${d.praguri.independent - 1}% „cu sprijin”, sub ${d.praguri.sprijin}% „nerealizată”. Le confirmați (butonul ✓ de pe coloană) sau alegeți alt nivel. Ce nu ați confirmat nu se tipărește.`),
      h('li', {}, h('b', {}, 'Competențele cu 👁'), ' (mișcarea, igiena, dialogul, interesul, scrisul de mână) nu se văd din întrebări: le bifați din observațiile de la clasă și din portofoliu.'),
      h('li', {}, h('b', {}, 'Punctele tari și aspectele de remediat sau aprofundat'), ': deschideți raportul copilului. Aplicația propune câteva rânduri din bife; le rescrieți cum doriți, apoi salvați raportul ca final și îl tipăriți.'),
      h('li', {}, h('b', {}, 'Comunicarea către părinți'), ': raportul e confidențial. Când e final, apăsați „📤 Trimite” în dreptul copilului: părintele îl vede în pagina părinților și în aplicația pentru familii și îl poate tipări. Dacă l-ați discutat doar față în față, bifați „comunicat”. Raportul intră în portofoliul elevului și stă la baza planului individualizat de învățare.')),
    h('p', { class: 'muted small' }, `Structura (domeniile, competențele și cele trei niveluri) este cea din Anexa nr. ${d.anexa} la Metodologia de completare și valorificare a rapoartelor descriptive de evaluare (OME nr. 6.583/2024). Verificați că formularul primit de școală are aceleași competențe; dacă vedeți o diferență, scrieți-ne.`),
    h('div', { class: 'row-wrap' },
      h('button', { class: 'btn', onclick: () => tipareste(params.id) }, '🖨️ Toate rapoartele'),
      h('span', { class: 'muted small' }, `${finale} din ${d.elevi.length} rapoarte finale · ${trimise} trimise părinților · ${informati} comunicate`))));

  const taburi = h('div', { class: 'eval-taburi' }, d.domenii.map((x) => h('a', { class: `btn ${x.cheie === dom ? 'btn-primary' : ''}`, href: `${base}?d=${x.cheie}`, 'data-link': '' }, x.nume.replace(/, a capacităților.*$/, ' și învățarea'))));
  const D = d.domenii.find((x) => x.cheie === dom);
  const comp = D.generale.flatMap((g) => g.specifice);
  const rez = new Map(d.rezumat.map((r) => [r.cheie, r]));

  const confirmaBtn = (corp, titlu, eticheta) => h('button', {
    class: 'btn btn-sm', title: titlu,
    onclick: async () => {
      try {
        const r = await api.post(`/classes/${params.id}/raport-cp/confirma`, corp);
        toast(r.confirmate ? `Am confirmat ${r.confirmate} propuneri.` : 'Nu era nicio propunere neconfirmată.');
        reincarca();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    },
  }, eticheta);
  const arePropuneri = (k) => d.elevi.some((e) => !(k in e.niveluri) && e.propuneri[k]?.nivel != null);

  const grila = h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila cp-grila' },
    h('tr', {}, h('th', { class: 'st' }, 'Elevul'),
      ...comp.map((c) => h('th', { title: c.text }, h('div', {}, `${c.cod}${c.obs ? ' 👁' : ''}`), d.poate && !c.obs && arePropuneri(c.cheie) ? confirmaBtn({ cheie: c.cheie }, `Confirmă propunerile la ${c.cod} pentru toată clasa`, '✓') : null)),
      h('th', {}, 'Bifate'), h('th', {}, 'Raportul'), h('th', {}, 'Părintele'), h('th', {}, 'Comunicat')),
    ...d.elevi.map((e) => h('tr', {},
      h('td', { class: 'st' }, h('button', { class: 'link-btn', onclick: () => raportModal(params.id, e.id, d, reincarca) }, e.nume)),
      ...comp.map((c) => h('td', {}, casuta({
        cheie: c.cheie, nivel: e.niveluri[c.cheie], prop: e.propuneri[c.cheie], poate: d.poate, stare: () => e.stare,
        onSchimba: (v) => api.put(`/classes/${params.id}/raport-cp/elevi/${e.id}/niveluri`, { niveluri: { [c.cheie]: v } }).then((r) => {
          e.niveluri = r.niveluri;
          if (e.stare === 'final') reincarca(); // a redevenit ciornă (și retras de la părinte): rândul arată starea nouă
        }),
      }))),
      h('td', {}, `${e.confirmate}/${total}`),
      h('td', {}, e.stare === 'final' ? '✅ final' : e.stare ? '📝 ciornă' : '—'),
      h('td', {}, trimiteBtn(params.id, e, d.poate, reincarca)),
      h('td', {}, h('label', { class: 'en-bifa', title: e.stare === 'final' ? '' : 'Salvați întâi raportul ca final' },
        h('input', {
          type: 'checkbox', checked: !!e.informat_la, disabled: !d.poate || e.stare !== 'final',
          onchange: async (ev) => {
            try {
              const r = await api.put(`/classes/${params.id}/raport-cp/elevi/${e.id}/informat`, { zi: ev.target.checked ? azi() : null });
              e.informat_la = r.informat_la;
              ev.target.nextSibling.textContent = r.informat_la ? ` ${fmtDate(r.informat_la)}` : '';
            } catch (ex) {
              ev.target.checked = !ev.target.checked;
              toast(ex.message, 'error');
            }
          },
        }), h('span', { class: 'small' }, e.informat_la ? ` ${fmtDate(e.informat_la)}` : '')))))));

  const legenda = h('div', { class: 'stack-sm cp-legenda' }, ...D.generale.map((g) => h('div', {},
    h('div', {}, h('b', {}, `${g.cod}. ${g.nume}`)),
    h('ul', {}, ...g.specifice.map((c) => {
      const r = rez.get(c.cheie);
      return h('li', {}, h('b', {}, `${c.cod}. `), c.text, c.obs ? h('span', { class: 'muted small' }, ' · 👁 observația dumneavoastră') : null,
        h('span', { class: 'muted small' }, ` · bifate: ${r.pe[2]} I, ${r.pe[1]} S, ${r.pe[0]} N${r.fara ? `, ${r.fara} fără bifă` : ''}`));
    })))));

  const domCard = card(D.nume, h('div', { class: 'stack-sm' },
    h('p', { class: 'muted small' }, 'Treceți cu mouse-ul peste codul competenței ca să vedeți textul; lista completă e sub tabel. Apăsați pe numele copilului pentru raportul lui.'),
    d.poate && comp.some((c) => !c.obs && arePropuneri(c.cheie)) ? h('div', {}, confirmaBtn({ domeniu: dom }, 'Confirmă toate propunerile neconfirmate din acest domeniu', '✓ Confirmă toate propunerile din acest domeniu')) : null,
    grila, legenda));

  return h('div', { class: 'stack' },
    pageHead(`📋 Raportul anual de evaluare (${cl})`, {
      crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: eticheta(d.grade) }],
      sub: `${d.clasa} · anul școlar ${d.an}. Raportul de la finalul clasei ${d.grade === 1 ? 'I' : 'pregătitoare'}, pe cele patru domenii de dezvoltare, pentru fiecare copil. Se finalizează în mai; aplicația vă propune nivelurile din ce au lucrat copiii, iar dumneavoastră le confirmați.`,
    }),
    pasi, taburi, domCard);
}

/** Trimiterea către părinte: buton pe raportul final, data după ce a fost trimis (cu „retrage”). */
function trimiteBtn(classId, e, poate, dupa) {
  const schimba = async (trimis) => {
    try {
      const r = await api.put(`/classes/${classId}/raport-cp/elevi/${e.id}/trimis`, { trimis });
      toast(trimis ? 'Raportul a fost trimis părintelui.' : 'Am retras raportul: părintele nu-l mai vede.');
      Object.assign(e, r);
      dupa?.();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  if (e.trimis_la) return h('span', { class: 'small' }, `📤 ${fmtDate(e.trimis_la.slice(0, 10))}`, poate ? h('button', { class: 'link-btn small', style: 'margin-left:6px', onclick: () => schimba(false) }, 'retrage') : null);
  if (e.stare !== 'final') return h('span', { class: 'muted small', title: 'Se trimite după ce raportul e final' }, '—');
  return poate ? h('button', { class: 'btn btn-sm', onclick: () => schimba(true) }, '📤 Trimite') : h('span', { class: 'muted small' }, 'netrimis');
}

/** Raportul unui copil: toate domeniile, textele de la final, salvarea și tipărirea. */
async function raportModal(classId, studentId, d, laInchidere) {
  let r;
  try {
    r = await api.get(`/classes/${classId}/raport-cp/elevi/${studentId}`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const tari = h('textarea', { rows: 4, disabled: !d.poate, 'aria-label': 'Puncte tari' }, r.puncte_tari);
  const lucru = h('textarea', { rows: 4, disabled: !d.poate, 'aria-label': 'Aspecte care necesită remediere sau aprofundare' }, r.de_lucrat);
  tari.value = r.puncte_tari;
  lucru.value = r.de_lucrat;
  const stare = h('p', { class: 'muted small' });
  const total = d.domenii.reduce((a, x) => a + x.generale.reduce((b, g) => b + g.specifice.length, 0), 0);
  const arataStare = () => {
    const n = Object.keys(r.niveluri).length;
    stare.textContent = `${r.stare === 'final' ? '✅ Raport final' : '📝 Ciornă'} · ${n} din ${total} competențe bifate${r.trimis_la ? ` · trimis părintelui pe ${fmtDate(r.trimis_la.slice(0, 10))}` : ''}${r.informat_la && !r.trimis_la ? ` · comunicat părinților pe ${fmtDate(r.informat_la)}` : ''}.`;
  };
  arataStare();
  const domenii = d.domenii.map((D) => h('details', { class: 'cp-domeniu', open: D.cheie === d.domenii[0].cheie },
    h('summary', {}, h('b', {}, D.nume)),
    ...D.generale.map((g) => h('div', { class: 'stack-sm' },
      h('div', { class: 'small' }, h('b', {}, `${g.cod}. ${g.nume}`)),
      ...g.specifice.map((c) => h('div', { class: 'cp-rand' },
        h('span', { class: 'small' }, h('b', {}, `${c.cod}. `), c.text, c.obs ? ' 👁' : ''),
        casuta({
          cheie: c.cheie, nivel: r.niveluri[c.cheie], prop: r.propuneri[c.cheie], poate: d.poate, mare: true, stare: () => r.stare,
          onSchimba: (v) => api.put(`/classes/${classId}/raport-cp/elevi/${studentId}/niveluri`, { niveluri: { [c.cheie]: v } }).then((x) => {
            r.niveluri = x.niveluri;
            if (r.stare === 'final') {
              r.stare = 'ciorna';
              r.trimis_la = null;
            }
            arataStare();
          }),
        })))))));
  const salveaza = async (st) => {
    try {
      const x = await api.put(`/classes/${classId}/raport-cp/elevi/${studentId}`, { puncte_tari: tari.value, de_lucrat: lucru.value, ...(st ? { stare: st } : {}) });
      r.stare = x.stare;
      if (r.stare !== 'final') r.trimis_la = null;
      arataStare();
      toast(st === 'final' ? 'Raportul e salvat ca final.' : 'Am salvat.');
      return true;
    } catch (ex) {
      toast(ex.message, 'error');
      return false;
    }
  };
  const m = modal({
    title: `📋 ${r.elev.nume}`,
    wide: true,
    onClose: laInchidere,
    body: h('div', { class: 'stack' },
      stare,
      h('p', { class: 'muted small' }, 'Propunerile aplicației apar cu semnul întrebării; alegeți nivelul ca să-l confirmați. 👁 = din observația dumneavoastră.'),
      ...domenii,
      h('label', { class: 'stack-sm' }, h('b', {}, 'Puncte tari'), tari),
      h('label', { class: 'stack-sm' }, h('b', {}, 'Aspecte care necesită remediere / aprofundare'), lucru),
      d.poate ? h('div', {}, h('button', {
        class: 'btn btn-sm',
        onclick: async () => {
          const x = await api.get(`/classes/${classId}/raport-cp/elevi/${studentId}`);
          tari.value = x.ciorna.puncte_tari;
          lucru.value = x.ciorna.de_lucrat;
          toast('Am refăcut rândurile din bife. Nu uitați să salvați.');
        },
      }, '↻ Refă rândurile din bife')) : null),
    actions: [
      h('button', { class: 'btn', onclick: async () => { if (!d.poate || (await salveaza())) tipareste(classId, studentId); } }, '🖨️ Tipărește'),
      d.poate ? h('button', { class: 'btn', onclick: () => salveaza() }, '💾 Salvează ciorna') : null,
      d.poate ? h('button', { class: 'btn btn-primary', onclick: async () => { if (await salveaza('final')) m.close(); } }, '✅ Salvează ca final') : null,
      d.poate ? h('button', {
        class: 'btn btn-primary',
        title: 'Salvează raportul ca final și îl trimite părintelui',
        onclick: async () => {
          if (!(await salveaza('final'))) return;
          try {
            await api.put(`/classes/${classId}/raport-cp/elevi/${studentId}/trimis`, { trimis: true });
            toast('Raportul e final și a fost trimis părintelui.');
            m.close();
          } catch (ex) {
            toast(ex.message, 'error');
          }
        },
      }, '📤 Final și trimis părintelui') : null,
    ].filter(Boolean),
  });
}

async function tipareste(classId, studentId = null) {
  let t;
  try {
    t = await api.get(`/classes/${classId}/raport-cp/tipar${studentId ? `?elev=${studentId}` : ''}`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  if (!t.rapoarte.length) return toast('Nu sunt elevi în clasă.', 'error');
  const titlu = studentId ? `Raport de evaluare · ${t.rapoarte[0].nume}` : `Rapoartele de evaluare · ${t.clasa}`;
  const frame = h('iframe', { class: 'ir-tipar', title: titlu });
  frame.srcdoc = documentRaport(titlu, t, t.rapoarte);
  modal({ title: `🖨️ ${titlu}`, wide: true, body: frame, actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
}
