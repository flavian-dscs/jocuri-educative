// Secțiunea PRIMII: pentru echipa de proiect și învățători. Deocamdată: rezumatul finanțării și ce face deja platforma.
// Urmează (după detaliile de la echipă): progresul elevilor și al activităților, documentele proiectului, raportarea.
import { h, card, pageHead, toast, confirmModal, fmtDate, modal } from '../ui.js';
import { api } from '../api.js';

const li = (...x) => h('li', {}, ...x);
const fapt = (val, et) => h('div', {}, h('b', {}, val), h('span', {}, et));

const TABURI = [['despre', '📘 Despre finanțare'], ['activitati', '📋 Activități și evidență'], ['echipa', '👥 Echipa de proiect'], ['documente', '📁 Documentele proiectului']];

/** Documentele proiectului, ca pagină separată (pentru secretariat, contabilitate și personalul de proiect). */
export async function documentePagina({ params }) {
  const corp = h('div', { class: 'stack' });
  const deseneaza = async () => {
    try {
      corp.replaceChildren(await documente(params.orgId, deseneaza));
    } catch (ex) {
      corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  };
  await deseneaza();
  return h('div', {}, pageHead('📁 Documentele proiectului', { sub: 'Cererea de finanțare, graficul, bugetul, procesele-verbale, listele de prezență și rapoartele: PDF, Word sau Excel.' }), corp);
}

export async function primiiPagina({ params }) {
  const b = `/scoala/${params.orgId}`;
  const q = new URLSearchParams(location.search);
  const tab = TABURI.some(([k]) => k === q.get('t')) ? q.get('t') : 'despre';
  const corp = h('div', { class: 'stack' });
  const deseneaza = async () => {
    try {
      corp.replaceChildren(await ({ despre, activitati, echipa, documente }[tab])(params.orgId, deseneaza));
    } catch (ex) {
      corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  };
  await deseneaza();
  return h('div', { class: 'stack primii' },
    pageHead('🎯 PRIMII', {
      crumbs: [{ label: 'Școala', href: b }, { label: 'PRIMII' }],
      sub: 'Programul pentru Reușita Învățământului primar prin Măsuri Integrate de Intervenție. Aici, echipa de proiect și învățătorii urmăresc progresul elevilor și al activităților, documentele proiectului și raportarea.',
    }),
    h('div', { class: 'eval-taburi' }, TABURI.map(([k, t]) => h('a', { class: `btn ${k === tab ? 'btn-primary' : ''}`, href: `${b}/primii?t=${k}`, 'data-link': '' }, t))),
    corp);
}

function despre() {
  return h('div', { class: 'stack' },
    h('div', { class: 'lit-rezultat' },
      fapt('7.408,19 lei', 'pe elev, pe an școlar (cost unitar standard)'),
      fapt('3 ani școlari', '2026–2027, 2027–2028, 2028–2029'),
      fapt('≈ 50.000 de elevi', 'în cel puțin 350 de școli'),
      fapt('30 octombrie', 'fișa MATE aplicată tuturor elevilor; începe lucrul cu elevii')),
    card('Pe scurt: ce este PRIMII', h('div', { class: 'stack' },
      h('p', {}, 'Proiect necompetitiv al Ministerului Educației și Cercetării, finanțat din Fondul Social European Plus prin Programul Educație și Ocupare 2021–2027 (Prioritatea 6, obiectivul ESO4.6). Se derulează între 28 septembrie 2026 și 31 decembrie 2029 și continuă, la ciclul primar, logica Programului Național pentru Reducerea Abandonului Școlar.'),
      h('p', {}, 'Școlile primesc granturi pentru a preveni abandonul și eșecul școlar. Pot aplica școlile de stat cu nivel primar din lista predefinită (risc mare sau foarte mare, după Indexul Național de Vulnerabilitate Școlară), cu cel puțin 60 de elevi în ciclul primar, care aplică Mecanismul de Avertizare Timpurie în Educație (MATE) și modulul MATE din SIIIR.'),
      h('p', {}, h('b', {}, 'Grupul-țintă: '), 'toți elevii din ciclul primar (CP – a IV-a). Toți primesc măsuri de prevenire; elevii identificați în risc prin fișa de observare MATE primesc în plus măsuri de intervenție, pe baza unui plan de servicii educaționale.'))),
    card('Activitățile (toate categoriile sunt obligatorii)', h('ul', { class: 'primii-lista' },
      li(h('b', {}, '„Școala după Școală” și sprijin individualizat: '), 'activități remediale, accelerarea învățării (literație, numerație), îndrumare la teme, recuperare, activități digitale în școală, competențe socio-emoționale, climat incluziv și prevenirea bullyingului, sprijin lingvistic, educație interculturală.'),
      li(h('b', {}, 'Extracurricular: '), 'excursii, tabere, vizite, activități culturale și artistice, educație în aer liber.'),
      li(h('b', {}, 'Bunuri și servicii pentru elevi: '), 'materiale didactice, rechizite, pachete socio-educaționale, platforme și softuri educaționale, instrumente de evaluare.'),
      li(h('b', {}, 'Hrană: '), 'zilnic, pentru elevii care participă la activități (cuantumul din programul „Masă sănătoasă”).'),
      li(h('b', {}, 'Consiliere, terapie și părinți: '), 'consiliere psihologică, logopedie, educație parentală, informarea părinților (inclusiv despre platforme educaționale și siguranța online), transport, colaborarea cu mediatorul școlar.'))),
    card('Banii și raportarea', h('div', { class: 'stack' },
      h('p', {}, 'Finanțarea se face numai prin cost unitar: 7.408,19 lei × numărul de elevi care au primit pachetul integrat de activități ', h('b', {}, 'și'), ' au finalizat anul școlar. Nu se depun facturi la rambursare, dar toate documentele se păstrează la școală pentru verificări (5 ani). Costul unitar acoperă: salariile personalului din activități, excursiile și taberele, bunurile și serviciile pentru elevi, hrana și cheltuielile administrative (15% din cheltuielile cu personalul).'),
      h('p', {}, h('b', {}, 'Ce trimite școala, în fiecare an: '), 'situația nominală din SIIIR (elevii care au beneficiat și au finalizat anul) și raportul anual pe elev: rezultatul screeningului MATE, măsurile decise (prevenire sau intervenție), activitățile la care a participat (marcate cu tag-uri standard), frecvența și rezultatele observate. Plus rapoarte trimestriale de progres.'),
      h('p', {}, h('b', {}, 'Dosarul fiecărui elev: '), 'formularul de grup-țintă (completat cu părintele), fișa de observare MATE, planul de servicii educaționale (pentru elevii în risc) și dovezile participării: liste de prezență, registre de distribuire, rapoarte de activitate, documentele excursiilor și taberelor.'),
      h('p', {}, h('b', {}, 'Indicatorul obligatoriu: '), 'numărul de elevi care beneficiază de intervenții integrate; dacă nu e atins, finanțarea scade proporțional. Indicatori suplimentari: planurile de servicii educaționale, participanții la „Școala după Școală”, părinții consiliați, promovabilitatea, tranziția în clasa a V-a, absenteismul.'))),
    card('Ce face deja platforma pentru PRIMII', h('ul', { class: 'primii-lista' },
      li(h('b', {}, '🧩 Ore remediale: '), 'evaluarea inițială pe competențe, grupele, ora de 45 de minute gata pregătită, catalogul de prezență pe lună și fișa de progres a fiecărui copil (dovezi pentru dosarul elevului și pentru raportul anual).'),
      li(h('b', {}, '📖 Literație: '), 'proba de citire fluentă, înțelegerea textului pe trei niveluri, sunete și silabe, texte din viața de zi cu zi (accelerarea învățării: literație).'),
      li(h('b', {}, '🎮 Activități digitale în școală: '), 'lecții animate, jocuri și teme pe toată programa CP – a IV-a, cu rezultate pe copil.'),
      li(h('b', {}, '🏠 Acasă, cu părinții: '), 'contul copilului, poveștile, timpul de ecran ales de părinte (sprijină informarea părinților despre platforme și siguranța online).'))),
    card('Ce urmează în această secțiune', h('div', { class: 'stack' },
      h('ul', { class: 'primii-lista' },
        li('Progresul elevilor din grupul-țintă și al activităților făcute de fiecare învățător, pe categoriile proiectului.'),
        li('Evidența pe elev: ce activități a primit fiecare copil și prezența (fișa MATE și planul de servicii educaționale rămân în SIIIR).'),
        li('Raportarea: formularele vin după ce ministerul trimite instrucțiunile de raportare și nomenclatorul tag-urilor.'),
        li('Mai târziu: analiza documentelor încărcate cu ajutorul inteligenței artificiale și sprijin la planificarea activităților.')),
      h('p', { class: 'muted small' }, 'Sursa: anunțul de lansare a apelului de selecție (28 septembrie 2026), modelul cererii de finanțare și documentul „Întrebări și răspunsuri” al Ministerului Educației și Cercetării (edu.ro/primii). Formularele finale de raportare și nomenclatorul tag-urilor vor fi comunicate de minister după semnarea acordurilor de finanțare.'))),
  );
}

// =====================================================================  👥 ECHIPA DE PROIECT
async function echipa(orgId, reincarca) {
  const d = await api.get(`/orgs/${orgId}/primii/echipa`);
  const roluri = Object.entries(d.roluri);
  const inEchipa = d.membri.filter((m) => m.roluri.length);
  return h('div', { class: 'stack' },
    card('Echipa de implementare a grantului', h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, 'Rolurile din cererea de finanțare (secțiunea H.1). Un om poate avea mai multe roluri, iar învățătorii pot face parte din echipă. Membrii echipei văd în secțiunea PRIMII datele tuturor claselor și documentele proiectului. ',
        d.pot_edita ? 'Bifează rolurile fiecărui coleg; se salvează imediat. Colegii care nu apar aici îi adaugă întâi directorul, din „Profesori și personal”.' : 'Echipa o alcătuiesc directorul și coordonatorul de grant.'),
      inEchipa.length ? h('div', { class: 'primii-echipa' }, inEchipa.map((m) => h('div', { class: 'primii-membru' }, h('b', {}, m.nume), h('span', { class: 'muted small' }, m.roluri.map((r) => d.roluri[r]).join(' · '))))) : h('p', { class: 'muted' }, 'Echipa nu are încă membri.'))),
    d.pot_edita ? card('Rolurile colegilor', h('div', { class: 'table-wrap' }, h('table', { class: 'table primii-roluri' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Colegul'), roluri.map(([, t]) => h('th', { class: 'primii-rol' }, t)))),
      h('tbody', {}, d.membri.map((m) => {
        const ale = new Set(m.roluri);
        return h('tr', {}, h('td', {}, h('b', {}, m.nume), h('div', { class: 'muted small' }, m.rol_scoala === 'director' ? 'Director' : 'Profesor', m.email ? ` · ${m.email}` : '')),
          roluri.map(([k, t]) => h('td', { class: 'num' }, h('input', { type: 'checkbox', title: t, 'aria-label': `${m.nume}: ${t}`, checked: ale.has(k), onchange: async (e) => {
            e.target.checked ? ale.add(k) : ale.delete(k);
            try {
              await api.put(`/orgs/${orgId}/primii/echipa/${m.id}`, { roluri: [...ale] });
              toast('Salvat.');
            } catch (ex) {
              toast(ex.message, 'error');
              reincarca();
            }
          } }))));
      }))))) : null);
}

// =====================================================================  📁 DOCUMENTELE PROIECTULUI
const marime = (n) => (!n ? '0 KB' : n >= 1048576 ? `${(n / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const ICON = { pdf: '📕', doc: '📘', docx: '📘', odt: '📘', xls: '📗', xlsx: '📗', ods: '📗' };

async function documente(orgId, reincarca) {
  const d = await api.get(`/orgs/${orgId}/primii/documente`);
  const fisier = h('input', { type: 'file', accept: d.extensii.map((e) => `.${e}`).join(','), multiple: true });
  const categorie = h('select', {}, Object.entries(d.categorii).map(([k, t]) => h('option', { value: k }, t)));
  const titlu = h('input', { placeholder: 'Titlul (opțional; altfel, numele fișierului)', maxlength: 120 });
  const stare = h('span', { class: 'muted small' });
  async function incarca() {
    const fis = [...fisier.files];
    if (!fis.length) return toast('Alege un fișier.', 'error');
    let bune = 0;
    for (const [i, f] of fis.entries()) {
      if (f.size > 15 * 1048576) {
        toast(`${f.name}: e mai mare de 15 MB.`, 'error');
        continue;
      }
      stare.textContent = `Se încarcă ${i + 1} din ${fis.length}: ${f.name}…`;
      const qs = new URLSearchParams({ nume: f.name, categorie: categorie.value, titlu: fis.length === 1 ? titlu.value : '' });
      const r = await fetch(`/api/orgs/${orgId}/primii/documente?${qs}`, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/octet-stream', 'X-Incarcare': '1' }, body: f }).catch(() => null);
      if (!r) return toast('Nu mă pot conecta la server.', 'error');
      if (!r.ok) toast(`${f.name}: ${(await r.json().catch(() => ({}))).error || 'nu s-a putut încărca.'}`, 'error');
      else bune++;
    }
    stare.textContent = '';
    if (bune) toast(bune === 1 ? 'Documentul e încărcat.' : `Am încărcat ${bune} documente.`);
    reincarca();
  }
  const pe = Object.keys(d.categorii).map((k) => [k, d.documente.filter((x) => x.categorie === k)]).filter(([, l]) => l.length);
  return h('div', { class: 'stack' },
    card('Încarcă un document', h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, `PDF, Word sau Excel, până la 15 MB fiecare. Le văd doar membrii echipei PRIMII. Ocupat: ${marime(d.ocupat)} din ${marime(d.limita)}.`),
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } }, h('label', {}, 'Ce fel de document', categorie), h('label', { style: { flex: 1, minWidth: '220px' } }, 'Titlul', titlu), h('label', {}, 'Fișierul', fisier), h('button', { class: 'btn btn-primary', onclick: incarca }, '⬆️ Încarcă')),
      stare)),
    pe.length
      ? pe.map(([k, lista]) => card(`${d.categorii[k]} (${lista.length})`, h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
          h('tbody', {}, lista.map((x) => h('tr', {},
            h('td', {}, h('a', { href: `/api/orgs/${orgId}/primii/documente/${x.id}`, download: x.nume }, `${ICON[(x.nume.split('.').pop() || '').toLowerCase()] || '📄'} ${x.titlu}`), h('div', { class: 'muted small' }, x.nume)),
            h('td', { class: 'muted small' }, marime(x.marime)),
            h('td', { class: 'muted small' }, fmtDate(x.created_at.slice(0, 10)), x.de_la ? ` · ${x.de_la}` : ''),
            h('td', {}, x.poate_sterge ? h('button', { class: 'btn btn-ghost btn-sm', title: 'Șterge', onclick: async () => {
              if (!(await confirmModal({ title: 'Ștergi documentul?', message: x.titlu, confirmLabel: 'Șterge', danger: true }))) return;
              await api.del(`/orgs/${orgId}/primii/documente/${x.id}`);
              reincarca();
            } }, '🗑️') : null)))))))) 
      : h('div', { class: 'empty' }, 'Încă nu ați încărcat documente. Începeți cu cererea și acordul de finanțare, graficul activităților și bugetul.'));
}

// =====================================================================  📋 ACTIVITĂȚI ȘI EVIDENȚA PE ELEV
const SCURT = { remediale: '📚', sds: '🏫', individual: '🗣️', consiliere: '💬', excursii: '🚌', extracurricular: '🎨', hrana: '🍎', bunuri: '🎒', parinti: '👪', altele: '➕' };
const azi = () => new Date().toISOString().slice(0, 10);

async function activitati(orgId, reincarca) {
  const q = new URLSearchParams(location.search);
  const an = q.get('an') || '';
  const d = await api.get(`/orgs/${orgId}/primii/evidenta${an ? `?an=${an}` : ''}`);
  if (!d.clase.length) return h('div', { class: 'empty' }, 'Nu ai clase de primar în această școală. Evidența o țin învățătorii claselor și echipa de proiect.');
  const tagIds = Object.keys(d.taguri);
  const clsSel = q.get('clasa') && d.clase.some((c) => String(c.id) === q.get('clasa')) ? Number(q.get('clasa')) : d.clase.length === 1 ? d.clase[0].id : 0;
  const numeClasa = new Map(d.clase.map((c) => [c.id, c.structura ? `${c.nume} · ${c.structura}` : c.nume]));
  const mergi = (o) => {
    const u = new URLSearchParams({ t: 'activitati', ...(an ? { an } : {}), ...(clsSel ? { clasa: clsSel } : {}), ...o });
    for (const [k, v] of [...u]) if (!v) u.delete(k);
    history.replaceState(null, '', `${location.pathname}?${u}`);
    reincarca();
  };

  // formularul unei activități (nouă sau de schimbat)
  function formular(a) {
    const cls = h('select', {}, d.clase.map((c) => h('option', { value: c.id, selected: c.id === (a?.class_id || clsSel) }, numeClasa.get(c.id))));
    const tag = h('select', {}, tagIds.map((k) => h('option', { value: k, selected: k === (a?.tag || 'remediale') }, `${SCURT[k]} ${d.taguri[k]}`)));
    const titlu = h('input', { value: a?.titlu || '', maxlength: 150, placeholder: 'ex.: Lectură și scris, grupa de recuperare' });
    const zi = h('input', { type: 'date', value: a?.zi || azi(), max: azi() });
    const minute = h('input', { type: 'number', min: 0, value: a?.minute ?? 60, style: { width: '90px' } });
    const parinti = h('input', { type: 'number', min: 0, value: a?.parinti || 0, style: { width: '90px' } });
    const resp = h('input', { value: a?.responsabil || '', maxlength: 120, placeholder: 'numele celui care a ținut activitatea' });
    const note = h('textarea', { rows: 2, maxlength: 500 }, a?.note || '');
    const lista = h('div', { class: 'primii-copii' });
    const err = h('div', { class: 'form-error' });
    const alesi = new Set(a?.participanti || []);
    const copii = () => {
      const el = d.elevi.filter((e) => e.class_id === Number(cls.value));
      lista.replaceChildren(
        h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn btn-sm', onclick: () => { el.forEach((e) => alesi.add(e.id)); copii(); } }, 'Toți'), h('button', { type: 'button', class: 'btn btn-sm', onclick: () => { el.forEach((e) => alesi.delete(e.id)); copii(); } }, 'Niciunul'), h('span', { class: 'muted small' }, `${el.filter((e) => alesi.has(e.id)).length} din ${el.length} bifați`)),
        h('div', { class: 'primii-copii-grid' }, el.map((e) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: alesi.has(e.id), onchange: (ev) => { ev.target.checked ? alesi.add(e.id) : alesi.delete(e.id); copii(); } }), e.nume))));
    };
    cls.onchange = copii;
    copii();
    const m = modal({
      title: a ? 'Schimbă activitatea' : 'Activitate nouă cu elevii',
      wide: true,
      body: h('div', { class: 'stack' },
        h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } }, h('label', {}, 'Clasa', cls), h('label', {}, 'Tipul (tag-ul)', tag), h('label', {}, 'Data', zi), h('label', {}, 'Durata (minute)', minute)),
        h('label', {}, 'Ce ați făcut', titlu),
        h('div', {}, h('b', {}, 'Copiii care au participat'), lista),
        h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } }, h('label', { style: { flex: 1 } }, 'Cine a ținut activitatea', resp), h('label', {}, 'Părinți participanți', parinti)),
        h('label', {}, 'Observații', note),
        err),
      actions: [
        h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'),
        h('button', { class: 'btn btn-primary', onclick: async () => {
          const body = { class_id: Number(cls.value), tag: tag.value, titlu: titlu.value, zi: zi.value, minute: minute.value, participanti: [...alesi].filter((id) => d.elevi.some((e) => e.id === id && e.class_id === Number(cls.value))), parinti: parinti.value, responsabil: resp.value, note: note.value };
          try {
            if (a) await api.put(`/primii/activitati/${a.id}`, body);
            else await api.post(`/orgs/${orgId}/primii/activitati`, body);
            m.close();
            toast('Activitatea e salvată.');
            reincarca();
          } catch (ex) {
            err.textContent = ex.message;
          }
        } }, 'Salvează'),
      ],
    });
  }

  const ordine = new Map(d.clase.map((c, i) => [c.id, i]));
  const elevi = d.elevi.filter((e) => !clsSel || e.class_id === clsSel).sort((a, b) => ordine.get(a.class_id) - ordine.get(b.class_id));
  const acts = d.activitati.filter((a) => !clsSel || a.class_id === clsSel);
  const ir = d.sedinte_ir.filter((s) => !clsSel || s.class_id === clsSel);
  const total = (e) => tagIds.reduce((s, k) => s + (e.tag[k]?.n || 0), 0);
  const faraNimic = elevi.filter((e) => !total(e));
  const structuri = [...new Set(d.clase.map((c) => c.structura).filter(Boolean))];

  const tabel = h('div', { class: 'table-wrap' }, h('table', { class: 'table primii-evidenta' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Elevul'), !clsSel ? h('th', {}, 'Clasa') : null, tagIds.map((k) => h('th', { class: 'num', title: d.taguri[k] }, SCURT[k])))),
    h('tbody', {}, elevi.map((e) => h('tr', { class: total(e) ? '' : 'primii-gol' }, h('td', {}, e.nume), !clsSel ? h('td', { class: 'muted small' }, numeClasa.get(e.class_id)) : null,
      tagIds.map((k) => h('td', { class: 'num', title: e.tag[k] ? `${d.taguri[k]}: ${e.tag[k].n} activități${e.tag[k].minute ? `, ${Math.round(e.tag[k].minute / 60)} ore` : ''}` : '' }, e.tag[k] ? String(e.tag[k].n) : '·')))))));

  return h('div', { class: 'stack' },
    h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
      d.clase.length > 1 ? h('label', {}, 'Clasa', h('select', { onchange: (e) => mergi({ clasa: e.target.value }) }, h('option', { value: '' }, 'Toate clasele de primar'),
        (structuri.length ? [['', d.clase.filter((c) => !c.structura)], ...structuri.map((st) => [st, d.clase.filter((c) => c.structura === st)])] : [['', d.clase]])
          .filter(([, l]) => l.length).map(([st, l]) => (structuri.length ? h('optgroup', { label: st || 'Școala de bază' }, l.map((c) => h('option', { value: c.id, selected: c.id === clsSel }, c.nume))) : l.map((c) => h('option', { value: c.id, selected: c.id === clsSel }, c.nume)))))) : null,
      h('label', {}, 'Anul școlar', h('select', { onchange: (e) => mergi({ an: e.target.value }) }, d.ani.map((x) => h('option', { value: x, selected: x === d.an }, x)))),
      h('button', { class: 'btn btn-primary', onclick: () => formular(null) }, '➕ Activitate nouă'),
      h('button', { class: 'btn', onclick: () => window.print() }, '🖨️ Tipărește'),
      d.in_echipa || d.pot_conduce ? h('a', { class: 'btn', href: `/scoala/${orgId}/raport-ir`, 'data-link': '' }, '📈 Raportul ÎR al școlii') : null),
    card(`Evidența pe elev (${elevi.length} copii)`, h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, 'Câte activități a primit fiecare copil în anul școlar, pe tipuri (tag-uri). Orele remediale ținute în „Ore remediale” intră aici singure. Fișa MATE și planul de servicii se completează în SIIIR. ',
        h('span', {}, tagIds.map((k) => `${SCURT[k]} ${d.taguri[k]}`).join(' · '))),
      faraNimic.length && elevi.length ? h('div', { class: 'note' }, `${faraNimic.length} ${faraNimic.length === 1 ? 'copil nu a primit' : 'copii nu au primit'} încă nicio activitate în acest an școlar.`) : null,
      elevi.length ? tabel : h('p', { class: 'muted' }, 'Clasa nu are elevi.'))),
    card(`Activitățile trecute (${acts.length})`, acts.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Data'), h('th', {}, 'Activitatea'), !clsSel ? h('th', {}, 'Clasa') : null, h('th', { class: 'num' }, 'Copii'), h('th', { class: 'num' }, 'Durata'), h('th', {}))),
      h('tbody', {}, acts.map((a) => h('tr', {},
        h('td', { class: 'muted small' }, fmtDate(a.zi)),
        h('td', {}, h('b', {}, `${SCURT[a.tag]} ${a.titlu}`), h('div', { class: 'muted small' }, d.taguri[a.tag], a.responsabil ? ` · ${a.responsabil}` : '', a.parinti ? ` · ${a.parinti} părinți` : '', a.note ? ` · ${a.note}` : '')),
        !clsSel ? h('td', { class: 'muted small' }, numeClasa.get(a.class_id) || '—') : null,
        h('td', { class: 'num' }, String(a.participanti.length)),
        h('td', { class: 'num muted small' }, a.minute ? `${a.minute} min` : '—'),
        h('td', { class: 'nowrap' }, a.poate_edita ? [
          h('button', { class: 'btn btn-ghost btn-sm', title: 'Schimbă', onclick: () => formular(a) }, '✏️'),
          h('button', { class: 'btn btn-ghost btn-sm', title: 'Șterge', onclick: async () => {
            if (!(await confirmModal({ title: 'Ștergi activitatea?', message: a.titlu, confirmLabel: 'Șterge', danger: true }))) return;
            await api.del(`/primii/activitati/${a.id}`);
            reincarca();
          } }, '🗑️')] : null)))))) : h('p', { class: 'muted' }, 'Nu ați trecut încă activități în acest an școlar. Apăsați „Activitate nouă”.')),
    ir.length ? card(`Ore remediale ținute în platformă (${ir.length})`, h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
      h('tbody', {}, ir.slice(0, 30).map((s) => h('tr', {}, h('td', { class: 'muted small' }, fmtDate(s.zi)), h('td', {}, `📚 ${s.grupa}${s.tema ? `: ${s.tema}` : ''}`), !clsSel ? h('td', { class: 'muted small' }, numeClasa.get(s.class_id)) : null, h('td', { class: 'num' }, `${s.prezenti} copii`))))))) : null,
    d.pot_conduce ? structuriCard(orgId, d, reincarca) : null);
}

function structuriCard(orgId, d, reincarca) {
  return h('details', { class: 'card' }, h('summary', {}, h('b', {}, '🏫 Structurile arondate')),
    h('div', { class: 'stack', style: { marginTop: '10px' } },
      h('p', { class: 'muted small' }, 'Dacă școala are structuri arondate, scrieți în dreptul fiecărei clase structura de care ține. Lăsați gol pentru clasele de la școala de bază. Proiectul rămâne unul singur, pe unitatea cu personalitate juridică.'),
      h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('tbody', {}, d.clase.map((c) => h('tr', {}, h('td', {}, c.nume), h('td', {}, h('input', { value: c.structura, maxlength: 120, placeholder: 'Școala de bază', onchange: async (e) => {
        try {
          await api.put(`/orgs/${orgId}/primii/structuri/${c.id}`, { structura: e.target.value });
          toast('Salvat.');
        } catch (ex) {
          toast(ex.message, 'error');
        }
      } }))))))),
      h('button', { class: 'btn btn-sm', onclick: reincarca }, 'Reîmprospătează evidența')));
}
