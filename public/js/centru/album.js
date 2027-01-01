// 📷 Albumul grupei (fila „📷 Albumul”) și 📦 Copiii plecați, în portalul centrelor. Se încarcă la nevoie din portal.js, ca
// pornirea să rămână mică. Fotografiile stau pe serverul nostru (UE) și se șterg singure după un an (server/gradinita-album.js);
// copiii plecați și arhiva lor: server/gradinita-pastrare.js.
// Albumul îl văd și îl completează educatoarele grupei și directorul. Telefonul micșorează fotografia înainte s-o trimită.
import { h } from '../ui.js';
import { api } from './api.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const zi = (z) => (z ? `${Number(z.slice(8, 10))} ${LUNI[Number(z.slice(5, 7)) - 1]} ${z.slice(0, 4)}` : '');
const zileDe = (a, b) => Math.round((new Date(`${b}T12:00:00Z`) - new Date(`${a}T12:00:00Z`)) / 864e5);

/** Fotografia aleasă, micșorată pe telefon: latura mare ≤ `latura`, JPEG de cel mult `max` octeți, fără EXIF (locul, data). */
export async function micsoreaza(file, latura = 1600, max = 600 * 1024) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, nu) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => nu(new Error(`„${file.name}” nu se poate deschide. Alegeți o fotografie JPG sau PNG.`)); i.src = url; });
    const k = Math.min(1, latura / Math.max(img.naturalWidth, img.naturalHeight));
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(img.naturalWidth * k));
    cv.height = Math.max(1, Math.round(img.naturalHeight * k));
    const x = cv.getContext('2d');
    x.fillStyle = '#fff';
    x.fillRect(0, 0, cv.width, cv.height);
    x.drawImage(img, 0, 0, cv.width, cv.height);
    for (const q of [0.82, 0.72, 0.62, 0.5]) {
      const b = await new Promise((r) => cv.toBlob(r, 'image/jpeg', q));
      if (b && b.size <= max) return await new Promise((ok, nu) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => nu(new Error('Fotografia nu s-a putut citi.')); f.readAsDataURL(b); });
    }
    throw new Error(`„${file.name}” rămâne prea mare și după micșorare.`);
  } finally { URL.revokeObjectURL(url); }
}

// ---------------------------------------------------------------- 📷 fila grupei
export async function filaAlbum(u, loc, g, dupa = null, rau = false) {
  const { stare, B, t, card, nota, eroare, btn, link, mesaj } = u;
  const baza = `${B}/${stare.org.id}/grupe/${g.id}/album`;
  const d = await api.get(baza);
  const reia = (m, r = false) => filaAlbum(u, loc, g, m, r);
  const sus = h('div', { 'aria-live': 'polite' });
  if (dupa) mesaj(sus, dupa, !rau);
  if (!d.acord) {
    loc.replaceChildren(card(t('📷 Albumul grupei'),
      h('p', {}, t('Albumul se folosește după ce directorul pune acordul „Fotografii în albumul grupei” în ✍️ Acordurile părinților. Fotografiile le văd doar familiile care au spus „Da”.')),
      d.poate_acorduri ? link('✍️ Acordurile părinților', `${B}/acorduri`) : null));
    return;
  }
  const cu = d.copii.filter((c) => c.acord);
  const fara = d.copii.filter((c) => !c.acord);
  const bife = new Map();
  const nimeni = h('input', { type: 'checkbox', onchange: () => { for (const b of bife.values()) { b.disabled = nimeni.checked || !b.dataset.acord; if (nimeni.checked) b.checked = false; } } });
  const fisiere = h('input', { type: 'file', accept: 'image/*', multiple: true, 'aria-label': 'Fotografiile' });
  const text = h('input', { maxLength: d.max_text, placeholder: t('De exemplu: La plantat în grădina grădiniței'), 'aria-label': 'Ce se vede în fotografii (opțional)' });
  const err = h('div', { 'aria-live': 'polite' });
  const trimite = async () => {
    err.replaceChildren();
    const fs = [...fisiere.files].slice(0, 10);
    const copii = [...bife].filter(([, b]) => b.checked).map(([id]) => id);
    if (!fs.length) return err.replaceChildren(eroare('Alegeți una sau mai multe fotografii (cel mult 10 odată).'));
    if (!copii.length && !nimeni.checked) return err.replaceChildren(eroare('Bifați copiii care apar în fotografii sau „În fotografii nu apare niciun copil”.'));
    let n = 0;
    for (const f of fs) {
      err.replaceChildren(h('p', { class: 'g-muted' }, `Se micșorează și se încarcă ${n + 1} din ${fs.length}…`));
      try {
        await api.post(baza, { imagine: await micsoreaza(f, d.latura, d.max_octeti), copii, fara_copii: nimeni.checked, text: text.value });
        n++;
      } catch (e) { return reia(`${n ? `✓ ${n} ${n === 1 ? 'fotografie încărcată' : 'fotografii încărcate'}. ` : ''}${e.message}`, true); }
    }
    await reia(`✓ ${n === 1 ? 'Fotografia e în album' : `${n} fotografii sunt în album`}. Se șterg singure după ${d.zile} de zile.`);
  };
  const poza = (p) => h('figure', { class: `g-album-foto${p.ascunsa ? ' ascunsa' : ''}` },
    h('img', { src: `/api${baza}/${p.id}/foto`, alt: p.text || `Fotografia din ${zi(p.zi)}`, loading: 'lazy', width: p.latime, height: p.inaltime }),
    h('figcaption', {},
      p.text ? h('b', {}, p.text) : null,
      h('span', { class: 'g-mic' }, `${zi(p.zi)}${p.de ? ` · ${p.de}` : ''}`),
      h('span', { class: 'g-mic' }, p.fara_copii ? 'Fără copii în fotografie' : `Apar: ${p.copii.map((c) => c.prenume + (c.plecat ? ' (a plecat)' : '')).join(', ')}`),
      p.ascunsa ? h('span', { class: 'g-eticheta rosu' }, `🙈 Ascunsă de familii: ${p.fara_acord.join(', ')} nu mai are acordul. Ștergeți fotografia.`) : null,
      h('span', { class: 'g-mic' }, `🗓️ Se șterge singură pe ${zi(p.sterge_la)}`),
      h('span', { class: 'g-rand' },
        h('a', { class: 'g-btn alb mic', href: `/api${baza}/${p.id}/foto?descarca=1`, download: '' }, '⬇️ Descarcă'),
        btn('🗑️ Șterge', async () => {
          if (!confirm('Ștergeți fotografia? Nu se mai poate aduce înapoi; dispare și de la familii.')) return;
          try { await api.del(`${baza}/${p.id}`); await reia('✓ Fotografia a fost ștearsă.'); } catch (e) { mesaj(sus, e.message, false); }
        }, 'alb mic'))));
  loc.replaceChildren(
    sus,
    card(t('➕ Adaugă fotografii'),
      h('p', { class: 'g-nota' }, t(`Fotografiile stau pe serverul aplicației, în Uniunea Europeană, și se șterg singure după ${d.zile} de zile. Le văd doar familiile din grupă care au dat acordul pentru fotografii. Telefonul le micșorează și scoate din ele locul și data.`)),
      h('label', { class: 'g-form' }, '📷 Fotografiile (cel mult 10 odată)', fisiere),
      h('fieldset', { class: 'g-album-copii' }, h('legend', {}, 'Cine apare în fotografii? Bifați fiecare copil.'),
        ...cu.map((c) => { const b = h('input', { type: 'checkbox' }); b.dataset.acord = '1'; bife.set(c.id, b); return h('label', {}, b, ` ${c.prenume} ${c.nume}`.trimEnd()); }),
        ...fara.map((c) => { const b = h('input', { type: 'checkbox', disabled: true }); bife.set(c.id, b); return h('label', { class: 'fara' }, b, ` ${c.prenume} ${c.nume} · 🚫 fără acord`); }),
        h('label', {}, nimeni, ' În fotografii nu apare niciun copil (un desen, o construcție, sala)')),
      fara.length ? h('p', { class: 'g-alerta', role: 'note' }, `⚠️ ${fara.map((c) => c.prenume).join(', ')} ${fara.length === 1 ? 'nu are' : 'nu au'} acordul familiei pentru fotografii: nu trebuie să apară în ele. Dacă apar, alegeți altă fotografie. Fără răspuns la acord înseamnă „Nu”.`) : null,
      h('label', { class: 'g-form' }, 'Ce se vede (opțional, îl citesc familiile)', text),
      h('p', { class: 'g-mic' }, t('Dacă în fotografii apar alți copii, încărcați-le separat, cu bifele lor.')),
      err,
      h('div', { class: 'g-rand' }, btn('📤 Încarcă', trimite))),
    card(`📷 Albumul grupei (${d.poze.length})`,
      h('p', { class: 'g-mic' }, `${d.loc.grupa} din ${d.loc.max_grupa} fotografii în grupă · ${d.loc.mb_centru} MB din ${d.loc.max_mb_centru} MB pentru tot centrul`),
      d.poze.length ? h('div', { class: 'g-album' }, ...d.poze.map(poza)) : h('p', { class: 'g-muted' }, 'Încă nu sunt fotografii.'),
      nota(t('O fotografie se ascunde singură de familii dacă o familie a unui copil din ea își retrage acordul. Fără recunoașterea fețelor: bifele le puneți dumneavoastră.'))),
  );
}

// ---------------------------------------------------------------- 📦 copiii plecați (directorul)
export async function plecatiPagina(u, dupa = null) {
  const { stare, B, t, pagina, card, nota, btn, mesaj, incarcaInfo } = u;
  const baza = `${B}/${stare.org.id}/plecati`;
  const d = await api.get(baza);
  const sus = h('div', { 'aria-live': 'polite' });
  if (dupa) mesaj(sus, dupa);
  const rand = (c) => {
    const ramase = zileDe(d.azi, c.sterge_la);
    return h('li', { class: 'g-plecat' },
      h('div', { class: 'g-rand' }, h('b', {}, `${c.prenume} ${c.nume}`.trim()), h('span', { class: 'g-muted' }, `${c.grupa} · a plecat pe ${zi(c.plecat_la)}`), h('span', { class: 'g-spatiu' }),
        h('span', { class: `g-eticheta ${ramase <= d.zile_aviz ? 'rosu' : 'galben'}` }, `🗓️ Se șterge pe ${zi(c.sterge_la)}${ramase <= d.zile_aviz ? ` (peste ${Math.max(0, ramase)} zile)` : ''}`)),
      h('p', { class: 'g-mic' }, `📋 ${c.fise} ${c.fise === 1 ? 'fișă' : 'fișe'} · 📝 ${c.ciorne} ${c.ciorne === 1 ? 'ciornă' : 'ciorne'} · 📓 ${c.observatii} ${c.observatii === 1 ? 'observație' : 'observații'}${c.incidente ? ` · 🩹 ${c.incidente} ${c.incidente === 1 ? 'incident' : 'incidente'}` : ''}`),
      h('p', { class: 'g-mic' }, c.anuntat_la
        ? `📣 Anunțul de ștergere: pe ${zi(c.anuntat_la)}${c.email_trimis ? ', și pe emailul familiei' : t(' (familia nu are email în aplicație: dați-i arhiva sau spuneți-i să deschidă linkul copilului)')}.`
        : `📣 Anunțul pleacă singur cu ${d.zile_aviz} de zile înainte${c.email_familie ? ', și pe emailul familiei' : t('; familia nu are email în aplicație, își vede data pe linkul copilului')}.`),
      h('div', { class: 'g-rand' },
        h('a', { class: 'g-btn alb mic', href: `/api${baza}/${c.id}/arhiva`, download: '' }, '📦 Arhiva (.zip)'),
        btn('🗑️ Șterge acum', async () => {
          if (!confirm(`Ștergeți acum observațiile, fișele, ciornele și incidentele lui ${c.prenume}? Nu se mai pot aduce înapoi. Descărcați întâi arhiva, dacă o vreți.`)) return;
          try { await api.del(`${baza}/${c.id}`); await incarcaInfo(); await plecatiPagina(u, `✓ Datele lui ${c.prenume} au fost șterse.`); } catch (e) { mesaj(sus, e.message, false); }
        }, 'alb mic')));
  };
  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, '📦 Copiii plecați'), h('p', { class: 'g-muted' }, t('Observațiile, fișele de apreciere, ciornele raportului și incidentele copiilor care au plecat din grădiniță. Restul datelor lor s-a șters la plecare.'))),
    sus,
    card(`Arhivele păstrate (${d.copii.length})`,
      d.copii.length ? h('ul', { class: 'g-lista' }, ...d.copii.map(rand)) : h('p', { class: 'g-muted' }, 'Nu sunt copii plecați cu arhivă.'),
      d.copii.length ? h('div', { class: 'g-rand' }, h('a', { class: 'g-btn', href: `/api${baza}/arhiva`, download: '' }, '📦 Toată arhiva (.zip)')) : null),
    nota(t(`Se păstrează până la 1 septembrie de după anul școlar următor plecării. Cu ${d.zile_aviz} de zile înainte, familia (pe email, dacă a lăsat o adresă) și directorul primesc anunțul să-și salveze arhiva; ștergerea se face doar după cel puțin ${d.min_zile} de zile de la anunț. Familia își descarcă arhiva de pe linkul copilului; în ea intră observațiile scrise doar despre copilul ei.`)),
  );
}
