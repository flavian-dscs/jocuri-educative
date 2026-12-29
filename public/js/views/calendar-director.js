// 🗓️ Calendarul directorului: luna pe zile (anul școlar, evenimentele școlii, termenele din registru, evaluările claselor),
// următoarele două săptămâni, evenimente noi (și lunare), tipărirea lunii și descărcarea pentru calendarul telefonului.
import { api } from '../api.js';
import { h, card, pageHead, toast, modal, confirmModal } from '../ui.js';
import { tiparit } from './evaluare-nationala.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ZILE = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
const plus = (z, n) => { const d = new Date(`${z}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const ziSapt = (z) => (new Date(`${z}T12:00:00Z`).getUTCDay() + 6) % 7; // 0 = luni
const dataRo = (z) => { const [, l, d] = z.split('-').map(Number); return `${d} ${LUNI[l - 1]}`; };
const ziRo = (z) => `${ZILE[ziSapt(z)]}, ${dataRo(z)}`;
const interval = (e) => (e.pana && e.pana !== e.zi ? `${dataRo(e.zi)} – ${dataRo(e.pana)}` : '');
const SURSE = { eu: 'evenimentul școlii', registru: 'din registrul de intrări-ieșiri', clase: 'programat de învățător', an: 'structura anului școlar' };

export async function calendarDirectorPagina({ params }) {
  const orgId = params.orgId;
  const base = `/orgs/${orgId}/calendar-director`;
  const root = h('div', {});
  let luna = null; // '2026-12'
  let d = null;
  let ziAleasa = null;

  const grila = () => {
    const [a, l] = luna.split('-').map(Number);
    const prima = `${luna}-01`;
    const de = plus(prima, -ziSapt(prima));
    const ultima = new Date(Date.UTC(a, l, 0)).toISOString().slice(0, 10);
    const pana = plus(ultima, 6 - ziSapt(ultima));
    return { de, pana, prima, ultima };
  };

  async function incarca() {
    const g = luna ? grila() : null;
    try {
      d = await api.get(g ? `${base}?de=${g.de}&pana=${g.pana}` : base);
    } catch (ex) {
      if (ex.status === 403 && !root.childNodes.length) throw ex; // prima deschidere, fără drept: pagina „🔒 Nu aveți acces”
      return root.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    if (!luna) {
      luna = d.azi.slice(0, 7);
      return incarca();
    }
    deseneaza();
  }

  // ------------------------------------------------------------ formularul (nou sau schimbare)
  function formular(e, gata) {
    const tip = h('select', {}, Object.entries(d.tipuri).map(([k, t]) => h('option', { value: k, selected: (e?.tip || 'ca') === k }, `${t.ic} ${t.nume}`)));
    const titlu = h('input', { maxlength: 200, value: e?.titlu || '', placeholder: 'de ex. Ședința consiliului de administrație' });
    const zi = h('input', { type: 'date', value: e?.zi || ziAleasa || d.azi });
    const ora = h('input', { type: 'time', value: e?.ora || '' });
    const pana = h('input', { type: 'date', value: e?.pana || '' });
    const loc = h('input', { maxlength: 200, value: e?.loc || '', placeholder: 'de ex. cancelaria' });
    const note = h('textarea', { rows: 3, maxlength: 2000, placeholder: 'Ordinea de zi, ce trebuie pregătit, cine participă…' }, e?.note || '');
    const lunar = h('input', { type: 'checkbox' });
    const sugestii = {
      ca: 'Ședința consiliului de administrație', cp: 'Ședința consiliului profesoral', sedinta: 'Ședința cu părinții',
      inspectie: 'Inspecție de la inspectorat', termen: '', activitate: '', altul: '',
    };
    tip.addEventListener('change', () => { if (!titlu.value || Object.values(sugestii).includes(titlu.value)) titlu.value = sugestii[tip.value] || ''; });
    if (!e) titlu.value = sugestii.ca;
    const camp = (et, el, nota) => h('label', { class: 'cd-camp' }, h('span', {}, et), el, nota ? h('small', { class: 'muted' }, nota) : null);
    const corp = h('div', { class: 'cd-form' },
      camp('Felul', tip), camp('Titlul', titlu),
      h('div', { class: 'cd-rand' }, camp('Ziua', zi), camp('Ora', ora, 'goală = toată ziua'), camp('Până la', pana, 'doar pentru mai multe zile')),
      camp('Locul', loc), camp('Note', note),
      e ? null : h('label', { class: 'cd-bifa' }, lunar, ' 🔁 Se repetă în fiecare lună, în aceeași zi, până la sfârșitul anului școlar'));
    const salveaza = async () => {
      const b = { tip: tip.value, titlu: titlu.value, zi: zi.value, ora: ora.value || null, pana: pana.value || null, loc: loc.value, note: note.value };
      try {
        if (e) await api.put(`${base}/${e.id}`, b);
        else {
          const r = await api.post(base, { ...b, lunar: lunar.checked });
          toast(r.ids.length > 1 ? `Am pus evenimentul de ${r.ids.length} ori, lunar.` : 'Evenimentul e în calendar.');
        }
        luna = b.zi.slice(0, 7);
        ziAleasa = b.zi;
        gata?.();
        incarca();
        return true;
      } catch (ex) {
        toast(ex.message, 'error');
        return false;
      }
    };
    return { corp, salveaza };
  }

  function deschideFormular(e) {
    const f = formular(e);
    const m = modal({
      title: e ? '✏️ Schimb evenimentul' : '➕ Eveniment nou',
      body: f.corp,
      actions: [
        h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'),
        // dublul clic nu face două evenimente: butonul e oprit cât se salvează
        h('button', { class: 'btn btn-primary', onclick: async (ev) => {
          const b = ev.currentTarget;
          if (b.disabled) return;
          b.disabled = true;
          try { if (await f.salveaza()) m.close(); } finally { b.disabled = false; }
        } }, '💾 Salvează'),
      ],
    });
  }

  async function sterge(e) {
    let serie = false;
    if (e.serie) {
      serie = await confirmModal({ title: 'Ștergeți și repetările?', message: `„${e.titlu}” se repetă lunar. Ștergeți și repetările de după ${dataRo(e.zi)}? (Cu „Renunță” se șterge doar aceasta.)`, confirmLabel: '🗑 Șterge și repetările', danger: true });
    } else if (!(await confirmModal({ title: 'Ștergeți evenimentul?', message: `„${e.titlu}” din ${dataRo(e.zi)} dispare din calendar.`, confirmLabel: '🗑 Șterge', danger: true }))) return;
    try {
      await api.del(`${base}/${e.id}${serie ? '?serie=1' : ''}`);
      toast('Am șters.');
      incarca();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  }

  // ------------------------------------------------------------ un eveniment în listă
  function rand(e, { cuZi = false } = {}) {
    const al = e.sursa === 'eu';
    const meta = [cuZi ? ziRo(e.zi) : null, e.ora, interval(e), e.loc, e.detalii, al ? null : SURSE[e.sursa]].filter(Boolean).join(' · ');
    return h('div', { class: `cd-ev cd-${e.tip} ${e.rezolvat ? 'rezolvat' : ''}` },
      h('span', { class: 'cd-ic' }, e.ic),
      h('div', { class: 'cd-txt' },
        h('b', {}, e.titlu),
        meta ? h('div', { class: 'muted small' }, meta) : null,
        e.note ? h('div', { class: 'small cd-note' }, e.note) : null),
      al ? h('div', { class: 'cd-act' },
        h('button', { class: 'btn btn-sm', title: e.rezolvat ? 'Marchează ca nefăcut' : 'Marchează ca făcut', onclick: () => api.put(`${base}/${e.id}`, { rezolvat: !e.rezolvat }).then(incarca).catch((ex) => toast(ex.message, 'error')) }, e.rezolvat ? '↩️' : '✅'),
        h('button', { class: 'btn btn-sm', title: 'Schimbă', onclick: () => deschideFormular(e) }, '✏️'),
        h('button', { class: 'btn btn-sm', title: 'Șterge', onclick: () => sterge(e) }, '🗑')) : null,
      e.sursa === 'registru' ? h('a', { class: 'btn btn-sm', href: `/scoala/${orgId}/registru`, 'data-link': '' }, '📒 Registrul') : null);
  }

  // ------------------------------------------------------------ pagina
  function deseneaza() {
    const g = grila();
    const peZi = new Map();
    for (const e of d.evenimente) {
      const ultima = e.pana && e.pana > e.zi ? (e.pana < g.pana ? e.pana : g.pana) : e.zi;
      for (let z = e.zi; z <= ultima; z = plus(z, 1)) {
        if (!peZi.has(z)) peZi.set(z, []);
        peZi.get(z).push(e);
      }
    }
    const [a, l] = luna.split('-').map(Number);
    const mutaLuna = (n) => { const x = new Date(Date.UTC(a, l - 1 + n, 1)); luna = x.toISOString().slice(0, 7); ziAleasa = null; incarca(); };

    const head = pageHead('🗓️ Calendarul directorului', {
      sub: 'Anul școlar (modulele, vacanțele, zilele libere), consiliile, ședințele, inspecțiile și termenele școlii, termenele din registrul de intrări-ieșiri și evaluările programate de învățători, într-un singur loc. Îl văd și îl completează directorul și secretariatul.',
      actions: [
        h('button', { class: 'btn btn-primary', onclick: () => deschideFormular(null) }, '➕ Eveniment nou'),
      ],
    });

    const urmeaza = card('⏭️ În următoarele două săptămâni', d.urmeaza.length
      ? h('div', { class: 'cd-lista' }, d.urmeaza.map((e) => rand(e, { cuZi: true })))
      : h('p', { class: 'muted' }, 'Nimic programat în următoarele 14 zile.'));

    // grila lunii
    const cap = ZILE.map((z) => h('div', { class: 'cd-cap' }, z.slice(0, 2)));
    const celule = [];
    for (let z = g.de; z <= g.pana; z = plus(z, 1)) {
      const lista = peZi.get(z) || [];
      const vac = lista.find((e) => e.tip === 'vacanta' && e.ic !== '❔');
      const lib = lista.find((e) => e.tip === 'libera');
      const alte = lista.filter((e) => (e.tip !== 'vacanta' || e.ic === '❔') && e.tip !== 'libera');
      const cls = ['cd-zi', z.slice(0, 7) !== luna ? 'alta' : '', z === d.azi ? 'azi' : '', z === ziAleasa ? 'aleasa' : '', ziSapt(z) > 4 ? 'weekend' : '', vac ? 'vacanta' : '', lib ? 'libera' : ''].filter(Boolean).join(' ');
      celule.push(h('button', { class: cls, type: 'button', 'aria-label': `${ziRo(z)}: ${lista.length ? lista.map((e) => e.titlu).join('; ') : 'nimic'}`, onclick: () => { ziAleasa = z; deseneaza(); } },
        h('span', { class: 'cd-nr' }, String(Number(z.slice(8)))),
        h('span', { class: 'cd-ics' }, alte.slice(0, 4).map((e) => h('span', { class: `cd-pastila cd-${e.tip}`, title: e.titlu }, h('i', {}, e.ic), h('em', {}, e.titlu)))),
        alte.length > 4 ? h('span', { class: 'cd-mai' }, `+${alte.length - 4}`) : null));
    }
    const navLuna = h('div', { class: 'cd-nav' },
      h('button', { class: 'btn btn-sm', onclick: () => mutaLuna(-1), 'aria-label': 'Luna dinainte' }, '←'),
      h('b', {}, `${LUNI[l - 1]} ${a}`),
      h('button', { class: 'btn btn-sm', onclick: () => mutaLuna(1), 'aria-label': 'Luna următoare' }, '→'),
      luna !== d.azi.slice(0, 7) ? h('button', { class: 'btn btn-sm', onclick: () => { luna = d.azi.slice(0, 7); ziAleasa = d.azi; incarca(); } }, 'Azi') : null);
    const legenda = h('div', { class: 'cd-legenda small muted' },
      h('span', { class: 'cd-l vacanta' }, 'vacanță'), h('span', { class: 'cd-l libera' }, 'zi liberă'), h('span', { class: 'cd-l azi' }, 'azi'),
      ' · 📒 termen din registru · 📝 evaluare la o clasă');

    const ziua = ziAleasa && peZi.has(ziAleasa) ? peZi.get(ziAleasa) : [];
    const panouZi = ziAleasa ? card(`📌 ${ziRo(ziAleasa)}`, h('div', { class: 'stack' },
      ziua.length ? h('div', { class: 'cd-lista' }, ziua.map((e) => rand(e))) : h('p', { class: 'muted' }, 'Nimic în această zi.'),
      h('div', {}, h('button', { class: 'btn', onclick: () => deschideFormular(null) }, '➕ Eveniment în această zi')))) : null;

    const dinLuna = d.evenimente.filter((e) => e.zi.slice(0, 7) === luna || (e.pana && e.zi < `${luna}-01` && e.pana >= `${luna}-01`));
    const listaLuna = card(`📋 ${LUNI[l - 1]} ${a} în listă (${dinLuna.length})`, dinLuna.length
      ? h('div', { class: 'cd-lista' }, dinLuna.map((e) => rand(e, { cuZi: true })))
      : h('p', { class: 'muted' }, 'Nimic în această lună.'), [
      h('button', { class: 'btn btn-sm', onclick: () => tiparesteLuna(dinLuna) }, '🖨️ Tipărește luna'),
      h('a', { class: 'btn btn-sm', download: 'calendarul-directorului.ics', href: `/api${base}.ics` }, '📲 Pentru calendarul telefonului'),
    ]);

    const nota = h('p', { class: 'muted small' },
      'Termenele oficiale (raportările, RAEI, situațiile cerute de inspectorat) le adăugați dumneavoastră, după adresele primite: aplicația nu le ghicește. ',
      'Cu „📲 Pentru calendarul telefonului” descărcați anul școlar într-un fișier .ics, pe care îl deschideți în Google Calendar, Outlook sau calendarul telefonului; după schimbări, îl descărcați din nou.');

    root.replaceChildren(...[head, urmeaza,
      card(null, h('div', { class: 'stack' }, navLuna, h('div', { class: 'cd-grila' }, ...cap, ...celule), legenda)),
      panouZi, listaLuna, nota].filter(Boolean));
  }

  function tiparesteLuna(lista) {
    const [a, l] = luna.split('-').map(Number);
    const randuri = lista.map((e) => `<tr><td>${esc(ziRo(e.zi))}${e.pana && e.pana !== e.zi ? `<br><small>până ${esc(dataRo(e.pana))}</small>` : ''}</td><td>${esc(e.ora || '')}</td><td>${esc(e.ic)} ${esc(e.titlu)}${e.note ? `<br><small>${esc(e.note)}</small>` : ''}</td><td>${esc(e.loc || e.detalii || '')}</td><td>${e.rezolvat ? '✓' : ''}</td></tr>`).join('');
    tiparit(`Calendarul directorului · ${LUNI[l - 1]} ${a}`,
      `<h2>Calendarul directorului · ${esc(LUNI[l - 1])} ${a}</h2>
       <table class="grila"><tr><th>Ziua</th><th>Ora</th><th>Ce</th><th>Unde / detalii</th><th>Făcut</th></tr>${randuri || '<tr><td colspan="5">Nimic în această lună.</td></tr>'}</table>`);
  }

  await incarca();
  return root;
}
