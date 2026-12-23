// ⬇️ Descărcarea fișierelor de la server (statele, exporturile pentru Excel, documentele încărcate).
// Nu lăsăm browserul să navigheze la adresa fișierului (un simplu <a href download>): în aplicația instalată
// (Capacitor) și în unele browsere încorporate, adresa se deschide ca pagină, peste aplicație, fără buton
// de întoarcere, iar un CSV apare ca text stricat. Aici cerem fișierul cu fetch (cu contul, din cookie),
// arătăm „Se pregătește fișierul…” pe buton, iar la o eroare sau după un minut fără răspuns arătăm un mesaj.
// Fișierul se salvează din octeții primiți, neschimbați (BOM-ul UTF-8 rămâne: Excel arată diacriticele).
import { h, toast, modal } from './ui.js';

export const ASTEPTAM_MS = 60000;
const PREGATIM = '⏳ Se pregătește fișierul…';

/** Numele fișierului din antetul Content-Disposition (filename*=UTF-8''… sau filename="…"). */
export function numeDinAntet(antet) {
  const s = String(antet || '');
  const utf = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(s);
  if (utf) {
    try {
      return decodeURIComponent(utf[1].trim().replace(/^"|"$/g, ''));
    } catch {
      /* mai jos: filename="…" */
    }
  }
  const simplu = /filename\s*=\s*"([^"]+)"|filename\s*=\s*([^;]+)/i.exec(s);
  return (simplu?.[1] || simplu?.[2] || '').trim() || null;
}

/** Mesajul de eroare al serverului (JSON {error}) sau unul general. */
async function mesajEroare(res) {
  const date = await res.json().catch(() => ({}));
  if (res.status === 401) window.dispatchEvent(new CustomEvent('auth:expired'));
  if (date.error) return date.error;
  return res.status === 404 ? 'Fișierul nu mai există.' : `Fișierul nu s-a putut pregăti (eroare ${res.status}). Încercați din nou.`;
}

/** Conținutul fișierului ca base64 (fără „data:…;base64,”). FileReader lucrează în fundal, deci un fișier mare
 * nu îngheață pagina; fără FileReader, îl codăm pe bucăți, cu o pauză între ele. */
export async function inBase64(blob) {
  if (typeof FileReader === 'function') {
    const url = await new Promise((ok, nu) => {
      const r = new FileReader();
      r.onload = () => ok(String(r.result));
      r.onerror = () => nu(r.error || new Error('citire'));
      r.readAsDataURL(blob);
    });
    return url.slice(url.indexOf(',') + 1);
  }
  const octeti = new Uint8Array(await blob.arrayBuffer());
  const BUCATA = 0x8000 * 3; // multiplu de 3: bucățile se lipesc fără „=” la mijloc
  let rez = '';
  for (let i = 0; i < octeti.length; i += BUCATA) {
    let bin = '';
    const parte = octeti.subarray(i, i + BUCATA);
    for (let j = 0; j < parte.length; j += 0x8000) bin += String.fromCharCode.apply(null, parte.subarray(j, j + 0x8000));
    rez += btoa(bin);
    if (i + BUCATA < octeti.length) await new Promise((ok) => setTimeout(ok, 0));
  }
  return rez;
}

/** Pluginurile native ale aplicației (versiunea din magazine cu @capacitor/filesystem și @capacitor/share). */
function pluginuriNative() {
  const P = window.Capacitor?.Plugins;
  return P?.Filesystem?.writeFile && P?.Share?.share ? { Filesystem: P.Filesystem, Share: P.Share } : null;
}

/** În aplicația instalată cu pluginuri: fișierul se scrie în memoria temporară a aplicației, apoi se deschide
 * „Partajează” al telefonului (Salvează în Fișiere / Drive, e-mail, WhatsApp…).
 * @returns {Promise<boolean>} true dacă s-a rezolvat (salvat sau renunțat de utilizator), false: încercăm altfel */
async function salveazaNativ(blob, nume, { Filesystem, Share }) {
  try {
    const curat = String(nume).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-').trim() || 'fisier';
    const { uri } = await Filesystem.writeFile({ path: `descarcari/${curat}`, data: await inBase64(blob), directory: 'CACHE', recursive: true });
    await Share.share({ title: curat, files: [uri], dialogTitle: `Salvează „${curat}”` });
    return true;
  } catch (ex) {
    // „Share canceled”: utilizatorul a închis fereastra; nu-i mai arătăm alt mesaj
    return /cancel|anulat/i.test(String(ex?.message || ex));
  }
}

/** Salvează fișierul pe dispozitiv: în aplicația instalată prin „Partajează” (cu pluginurile native, dacă versiunea
 * instalată le are; altfel prin browserul încorporat, unde se poate), altfel ca descărcare. */
async function salveaza(blob, nume) {
  if (window.APLICATIE) {
    const nativ = pluginuriNative();
    if (nativ && (await salveazaNativ(blob, nume, nativ))) return;
    const fisier = typeof File === 'function' ? new File([blob], nume, { type: blob.type }) : null;
    if (fisier && navigator.canShare?.({ files: [fisier] })) {
      await navigator.share({ files: [fisier], title: nume }).catch(() => {});
      return;
    }
    modal({
      title: '⬇️ Fișierul e pregătit',
      body: h('div', {},
        h('p', {}, `„${nume}” nu se poate salva din aplicație pe acest dispozitiv.`),
        h('p', { class: 'muted' }, 'Versiunea nouă a aplicației (din magazin) îl salvează direct. Până atunci: deschideți www.jocuri.dscs.ro în browser (de pe calculator sau din Chrome / Safari) și apăsați din nou butonul: fișierul se descarcă direct.')),
    });
    return;
  }
  const adresa = URL.createObjectURL(blob);
  const a = h('a', { href: adresa, download: nume, style: { display: 'none' } });
  document.body.append(a);
  a.click();
  setTimeout(() => (URL.revokeObjectURL(adresa), a.remove()), 30000);
}

/**
 * Cere fișierul și îl salvează.
 * @param {string} url adresa (de ex. /api/orgs/1/pco.csv?luna=2026-12)
 * @param {{ nume?: string, buton?: HTMLElement, asteptam?: number }} [o]
 * @returns {Promise<boolean>} true dacă fișierul a fost salvat
 */
export async function descarcaFisier(url, { nume = '', buton = null, asteptam = ASTEPTAM_MS } = {}) {
  if (buton?.dataset.seDescarca) return false; // al doilea clic cât încă se pregătește: nu cerem de două ori
  const inainte = buton ? [...buton.childNodes] : null;
  if (buton) {
    buton.dataset.seDescarca = '1';
    buton.setAttribute('aria-busy', 'true');
    buton.classList.add('se-descarca');
    if ('disabled' in buton && buton.tagName === 'BUTTON') buton.disabled = true;
    buton.textContent = buton.textContent.trim().length <= 3 ? '⏳' : PREGATIM;
  }
  const opreste = new AbortController();
  const ceas = setTimeout(() => opreste.abort(), asteptam);
  try {
    let res;
    try {
      res = await fetch(url, { credentials: 'same-origin', signal: opreste.signal, headers: { Accept: '*/*' } });
    } catch {
      throw new Error(opreste.signal.aborted
        ? `Fișierul nu a venit în ${Math.round(asteptam / 1000)} de secunde. Încercați din nou peste puțin timp.`
        : 'Nu mă pot conecta la server. Verificați internetul și încercați din nou.');
    }
    if (!res.ok) throw new Error(await mesajEroare(res));
    // octeții exact cum au venit (nu prin text: s-ar pierde BOM-ul și diacriticele în Excel)
    const octeti = await res.arrayBuffer().catch(() => {
      throw new Error(opreste.signal.aborted ? `Fișierul nu a venit în ${Math.round(asteptam / 1000)} de secunde. Încercați din nou.` : 'Fișierul s-a întrerupt. Încercați din nou.');
    });
    const tip = res.headers.get('content-type') || 'application/octet-stream';
    const numele = nume || numeDinAntet(res.headers.get('content-disposition')) || decodeURIComponent(new URL(url, location.href).pathname.split('/').pop() || 'fisier');
    await salveaza(new Blob([octeti], { type: tip }), numele);
    return true;
  } catch (ex) {
    toast(ex.message, 'error');
    return false;
  } finally {
    clearTimeout(ceas);
    if (buton) {
      buton.replaceChildren(...inainte);
      buton.classList.remove('se-descarca');
      buton.removeAttribute('aria-busy');
      delete buton.dataset.seDescarca;
      if (buton.tagName === 'BUTTON') buton.disabled = false;
    }
  }
}

/** Orice link <a download> spre server (/api/…) din pagină se descarcă prin descarcaFisier. */
export function leagaDescarcarile(radacina = document) {
  radacina.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[download]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute('href') || '';
    if (!href.startsWith('/api/')) return; // blob:, data: și adresele din afară rămân la browser
    e.preventDefault();
    descarcaFisier(href, { nume: a.getAttribute('download') || '', buton: a });
  });
}
