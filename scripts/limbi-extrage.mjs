// 🌐 Extractorul textelor interfeței (faza 1 a traducerii): citește codul interfeței și scrie
// public/js/limba/catalog.json = lista textelor românești de pe ecran (cheile dicționarelor en/fr/hu/…), cu fișierele lor.
//
//   node scripts/limbi-extrage.mjs           → rescrie catalogul și afișează numerele
//   node scripts/limbi-extrage.mjs --check   → doar verifică dacă e la zi (nu scrie nimic)
//
// INTERFAȚA (în catalog): butoane, meniuri, titluri, mesaje, erori ale serverului. CONȚINUTUL (lecții, întrebări,
// povești, cărți, muzeu, „Știai că”, curriculumul grădiniței, manualul) NU intră în faza 1: vezi EXCLUSE mai jos
// și docs/limbi.md. Regula e explicită: o listă de directoare și fișiere, nu o ghicire.
//
// Textele cu bucăți calculate (`${n} elevi`) devin tipare: „{0} elevi”. Traducerea păstrează {0}, {1}… (în orice ordine).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAD = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const CATALOG = path.join(RAD, 'public/js/limba/catalog.json');

// ------------------------------------------------------------------ regula: ce e interfață și ce e conținut
/** Unde se caută textele interfeței (căi față de rădăcina proiectului). */
export const INCLUSE = ['public/js', 'public/*.html', 'server/routes', 'server'];
/** Conținut (faza 2 sau niciodată): nu intră în catalog. Directoare (cu „/” la sfârșit) sau fișiere. */
export const EXCLUSE = [
  // lecțiile, întrebările și băncile lor
  'public/js/lectii-animate/', 'public/js/lectii.js', 'public/js/lectie-animata.js', 'public/js/fundaluri-lectii.js', 'public/js/en-acasa.js',
  'public/js/texte-functionale/', 'public/js/piese/fise/', 'public/js/sezon/scoala.js', 'public/js/sezon/gradinita.mjs', 'public/js/sezon/planse.mjs',
  'public/js/sezon/pachete.js', 'public/js/sezon/an-sarbatori.js', 'public/js/date-exemplu.js',
  // povești, cărți, benzi desenate, noapte bună, întâmplări adevărate, muzeul, dinozaurii, „Știai că”
  'public/js/carti/', 'public/js/benzi/', 'public/js/noapte/', 'public/js/adevarate/', 'public/js/muzeu/', 'public/js/dinozauri/',
  'public/js/povesti-familie.js', 'public/js/povesti-noapte.js', 'public/js/povesti-date.js', 'public/js/stiai-familie.js',
  'public/js/muzeu.js', 'public/js/benzi-cititor.js', 'public/js/cartile.js',
  // ce spune Kooli și emoțiile (replici înregistrate cu voce: se traduc odată cu vocile, nu în faza 1)
  'public/js/kooli-replici.mjs', 'public/js/emotii-replici.mjs', 'public/js/litere-rostite.mjs', 'public/js/pronuntie.mjs',
  // problemele de șah, misiunile și provocările din lumile copiilor (conținut de joc)
  'public/js/sah-probleme.mjs', 'public/js/sah-tactici.mjs', 'public/js/sah-scoala.mjs', 'public/js/oras-misiuni.js', 'public/js/lume-provocari.js',
  'public/js/centru/joc-grupa-v3.mjs', 'public/js/mici/impreuna.js',
  // datele jocurilor și ale celor mici (curriculumul grădiniței, ideile zilei, poveștile pe vârste)
  'public/js/mici/continut/', 'public/js/gradina-date.mjs', 'public/js/culori-date.mjs', 'public/js/mici/date.mjs', 'public/js/mici/drum-date.mjs',
  'public/js/mici/joaca-date.mjs', 'public/js/mici/atelier-date.mjs', 'public/js/mici/azi-gradinita.mjs', 'public/js/mici/carti.js',
  // ghicitorile (textul și răspunsurile, potrivite pe română) și activitățile „Gata pentru clasa pregătitoare”
  'public/js/ghicitori/date/', 'public/js/mici/gata-cp-date.mjs',
  // Cercetașul: fișele, întrebările și clipurile (textul din bula lui Kooli, de înregistrat cu voce)
  'public/js/cercetas/date/', 'public/js/cercetas/clipuri.mjs',
  // manualul aplicației (articolele: faza 2) și „Ce e nou”
  'public/js/manual/',
  // traducerea însăși și unelte fără texte de ecran
  'public/js/limba/potrivire.mjs', 'public/js/limba/traducere.js', 'public/js/limba/start.js', 'public/js/centru/cuvinte.js', 'public/js/emoji-rezerva.js', 'public/js/vendor/', 'public/vendor/',
  // pe server: datele (lecții, curriculum, povești), demo-urile și generatoarele de conținut
  'server/date/', 'server/seed-demo.js', 'server/demo-', 'server/date-exemplu.js', 'server/primii-generare.js', 'server/stiai.js',
  'server/muzeu.js', 'server/sezon.js', 'server/pachete-sezon.js', 'server/lectii-animate.js', 'server/cp-exercitii.js', 'server/oras-intrebari.js',
  'server/idei-gradinita.js', 'server/idei-after-school.js', 'server/plan-gradinita.js', 'server/email.js', 'server/ai.js', 'server/ai-centre.js',
  'server/asistent.js', 'server/catalog-asistent.js', 'server/sporturi-date.js', 'server/povesti-copil.js', 'server/expeditie-harti.js',
];
/** Paginile HTML cu interfață (titlul, textul de încărcare). Paginile legale (termeni, confidențialitate) sunt conținut. */
const HTML = ['index.html', 'familie.html', 'mici.html', 'gradinita.html', 'after-school.html', 'parinte.html', 'tema.html'];

const exclus = (rel) => EXCLUSE.some((e) => (e.endsWith('/') ? rel.startsWith(e) : e.endsWith('-') ? rel.startsWith(e) : rel === e));

function fisiereInterfata() {
  const out = [];
  const umbla = (dir) => {
    for (const d of fs.readdirSync(path.join(RAD, dir), { withFileTypes: true })) {
      const rel = `${dir}/${d.name}`;
      if (d.isSymbolicLink()) continue;
      if (d.isDirectory()) {
        if (!exclus(`${rel}/`)) umbla(rel);
      } else if (/\.(m?js)$/.test(d.name) && !exclus(rel)) out.push(rel);
    }
  };
  umbla('public/js');
  const server = [];
  for (const dir of ['server', 'server/routes']) {
    for (const d of fs.readdirSync(path.join(RAD, dir), { withFileTypes: true })) {
      const rel = `${dir}/${d.name}`;
      if (d.isFile() && d.name.endsWith('.js') && !exclus(rel)) server.push(rel);
    }
  }
  return { client: out.sort(), server: server.sort(), html: HTML.map((f) => `public/${f}`) };
}

// ------------------------------------------------------------------ un tokenizator mic de JavaScript
const CUVINTE_CHEIE = new Set(['return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'new', 'delete', 'void', 'throw', 'yield', 'await', 'instanceof']);
const FARA_APEL = new Set(['if', 'for', 'while', 'switch', 'catch', 'function', 'return', 'typeof', 'with', 'await', 'yield', 'else', 'do', 'in', 'of', 'new', 'throw', 'case', 'void', 'delete']);
const PUNCT = /^(?:\.\.\.|===|!==|\*\*=|>>>=|<<=|>>=|>>>|\?\?=|\|\|=|&&=|=>|==|!=|<=|>=|&&|\|\||\?\?|\?\.|\+\+|--|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|<<|>>|\*\*|[{}()[\];,<>+\-*/%&|^!~?:=.@#])/;

/**
 * Împarte sursa în bucăți: { t: 'str'|'tpl'|'id'|'num'|'p', v, poz }. Șabloanele (`…${x}…`) au părțile fixe (q)
 * și expresiile (e: lista de bucăți ale fiecărei expresii, deja împărțite).
 */
export function bucati(src) {
  let i = 0;
  const n = src.length;
  const ultimSemnificativ = (lista) => lista[lista.length - 1];
  const regexPermis = (prev) => !prev || (prev.t === 'p' && !/^[)\]}]$/.test(prev.v)) || (prev.t === 'id' && CUVINTE_CHEIE.has(prev.v));
  function sablon() {
    // i e după „`”
    const q = [];
    const e = [];
    let cur = '';
    while (i < n) {
      const c = src[i];
      if (c === '\\') { cur += src[i + 1] === '\n' ? '' : src.slice(i, i + 2); i += 2; continue; }
      if (c === '`') { i++; q.push(cur); return { q, e }; }
      if (c === '$' && src[i + 1] === '{') {
        q.push(cur);
        cur = '';
        i += 2;
        e.push(pana('}'));
        continue;
      }
      cur += c;
      i++;
    }
    q.push(cur);
    return { q, e };
  }
  function pana(inchidere) {
    const lista = [];
    let adanc = 0;
    while (i < n) {
      const c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '/' && src[i + 1] === '*') { const j = src.indexOf('*/', i + 2); i = j < 0 ? n : j + 2; continue; }
      if (c === "'" || c === '"') {
        const poz = i;
        let v = '';
        i++;
        while (i < n && src[i] !== c) {
          if (src[i] === '\\') { v += src.slice(i, i + 2); i += 2; } else if (src[i] === '\n') break; else v += src[i++];
        }
        i++;
        lista.push({ t: 'str', v: deEscape(v), poz });
        continue;
      }
      if (c === '`') {
        const poz = i;
        i++;
        const s = sablon();
        lista.push({ t: 'tpl', q: s.q.map(deEscape), e: s.e, poz });
        continue;
      }
      if (c === '/' && regexPermis(ultimSemnificativ(lista))) {
        i++;
        let clasa = false;
        while (i < n) {
          const d = src[i];
          if (d === '\\') { i += 2; continue; }
          if (d === '\n') break;
          if (d === '[') clasa = true;
          else if (d === ']') clasa = false;
          else if (d === '/' && !clasa) break;
          i++;
        }
        i++;
        while (i < n && /[a-z]/i.test(src[i])) i++;
        lista.push({ t: 'p', v: 'regex' });
        continue;
      }
      if (/[\p{L}_$]/u.test(c)) {
        let j = i + 1;
        while (j < n && /[\p{L}\p{N}_$]/u.test(src[j])) j++;
        lista.push({ t: 'id', v: src.slice(i, j), poz: i });
        i = j;
        continue;
      }
      if (/\d/.test(c) || (c === '.' && /\d/.test(src[i + 1]))) {
        let j = i + 1;
        while (j < n && /[\w.]/.test(src[j])) j++;
        lista.push({ t: 'num', v: src.slice(i, j) });
        i = j;
        continue;
      }
      const m = src.slice(i, i + 4).match(PUNCT);
      const p = m ? m[0] : c;
      if (inchidere && p === '{') adanc++;
      if (inchidere && p === '}') {
        if (adanc === 0) { i++; return lista; }
        adanc--;
      }
      lista.push({ t: 'p', v: p, poz: i });
      i += p.length;
    }
    return lista;
  }
  return pana(null);
}
function deEscape(v) {
  return v.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)/gs, (_, x) => {
    if (x[0] === 'u' && x.length > 1) return String.fromCodePoint(parseInt(x.replace(/[u{}]/g, ''), 16));
    if (x[0] === 'x' && x.length === 3) return String.fromCharCode(parseInt(x.slice(1), 16));
    return { n: '\n', t: '\t', r: '', b: '', f: '', v: '', 0: '' }[x] ?? x;
  });
}

// ------------------------------------------------------------------ contextul fiecărui text
// cheile de obiect și apelurile ale căror texte sunt cod (clase CSS, adrese, evenimente), nu ecran
const CHEI_COD = new Set(['class', 'className', 'cls', 'id', 'href', 'src', 'srcset', 'type', 'name', 'autocomplete', 'rel', 'target', 'role', 'method', 'for', 'htmlFor',
  'pattern', 'inputmode', 'inputMode', 'd', 'viewBox', 'fill', 'stroke', 'width', 'height', 'loading', 'key', 'cheie', 'url', 'cale', 'path', 'ruta', 'sunet', 'audio', 'img',
  'imagine', 'poza', 'fundal', 'culoare', 'color', 'background', 'font', 'display', 'position', 'align', 'transform', 'transition', 'animation', 'cursor', 'mod', 'tip',
  'accept', 'capture', 'draggable', 'lang', 'dir', 'kind', 'action', 'enctype', 'tag', 'tab', 'fila', 'pagina', 'ancora', 'fisier', 'file', 'voce', 'voice', 'model', 'cod',
  'ico', 'icon', 'emoji', 'stil', 'style', 'gen', 'materie', 'domeniu', 'nivel', 'zi', 'data-link', 'data-id', 'rol', 'slug', 'format', 'mime', 'headers', 'credentials',
  'cache', 'rootMargin', 'easing', 'fill-rule', 'stroke-width', 'clipPath', 'filter', 'mask', 'xmlns', 'version', 'preload', 'crossorigin', 'sandbox', 'allow', 'referrerpolicy',
  'aria-hidden', 'aria-expanded', 'aria-controls', 'aria-current', 'aria-live', 'aria-pressed', 'aria-selected', 'tabindex', 'value', 'min', 'max', 'step', 'size', 'span', 'colspan', 'rowspan']);
const APELURI_COD = new Set(['querySelector', 'querySelectorAll', 'getElementById', 'getElementsByClassName', 'getElementsByTagName', 'closest', 'matches', 'addEventListener',
  'removeEventListener', 'dispatchEvent', 'CustomEvent', 'Event', 'createElement', 'createElementNS', 'createTextNode', 'setAttribute', 'getAttribute', 'removeAttribute', 'hasAttribute',
  'toggleAttribute', 'setProperty', 'getPropertyValue', 'getItem', 'setItem', 'removeItem', 'import', 'require', 'fetch', 'get', 'post', 'put', 'del', 'patch', 'api', 'navigate',
  'mergi', 'startsWith', 'endsWith', 'includes', 'indexOf', 'lastIndexOf', 'split', 'join', 'replace', 'replaceAll', 'match', 'matchAll', 'test', 'exec', 'RegExp', 'search',
  'DateTimeFormat', 'NumberFormat', 'PluralRules', 'toLocaleString', 'toLocaleDateString', 'toLocaleTimeString', 'localeCompare', 'Audio', 'play', 'rosteste', 'spune', 'modul',
  'svgEl', 'animate', 'matchMedia', 'postMessage', 'open', 'has', 'delete', 'set', 'add', 'remove', 'toggle', 'contains', 'emit', 'on', 'off', 'once', 'prepare', 'run', 'one',
  'all', 'exec', 'log', 'warn', 'error', 'info', 'debug', 'insertAdjacentHTML', 'insertAdjacentElement', 'pushState', 'replaceState', 'sendFile', 'json', 'status', 'cookie',
  'clearCookie', 'redirect', 'header', 'append', 'Blob', 'File', 'URL', 'URLSearchParams', 'Date', 'Symbol', 'getContext', 'font', 'fillText', 'strokeText', 'measureText',
  'createLinearGradient', 'addColorStop', 'str', 'int', 'oneOf', 'bool', 'trimite', 'sunet', 'sunete', 'redaSunet', 'cumpara', 'emojiRezerva', 'cheie', 'cauta']);
// apelurile ale căror argumente sunt sigur text de ecran (și un singur cuvânt mic: „sau”, „azi”)
// (de la al câtelea până la al câtelea argument; celelalte sunt chei, iconițe, adrese sau felul mesajului)
const APELURI_TEXT = new Map([['toast', [0, 0]], ['alert', [0, 0]], ['confirm', [0, 0]], ['prompt', [0, 1]], ['Error', [0, 0]], ['HttpError', [1, 1]], ['pageHead', [0, 0]],
  ['card', [0, 0]], ['tile', [0, 2]], ['eroare', [0, 0]], ['navLink', [2, 2]], ['navAfaraSimplu', [2, 2]], ['grup', [2, 2]], ['grupMeniu', [2, 2]], ['caseta', [0, 0]],
  ['mesaj', [0, 0]], ['titlu', [0, 0]], ['searchBox', [0, 0]], ['t', [0, 0]]]);
// o listă [..] urmată de .includes(…), .indexOf(…) etc. sau pusă într-un Set e o listă de chei, nu de texte
const METODE_CHEI = new Set(['includes', 'indexOf', 'some', 'every', 'find', 'findIndex', 'filter', 'forEach', 'has', 'reduce', 'lastIndexOf']);
const CHEI_TEXT = new Set(['title', 'placeholder', 'label', 'aria-label', 'alt', 'text', 'titlu', 'mesaj', 'message', 'sub', 'intro', 'empty', 'confirmLabel', 'submitLabel',
  'eticheta', 'descriere', 'hint', 'ajutor', 'error', 'nume', 'subtitlu', 'explicatie', 'motiv', 'gol', 'nota', 'detaliu', 'buton', 'body', 'textBtn', 'help', 'aria-description']);

/** Seamănă cu un text de ecran (nu cu cod)? `puternic`: contextul spune sigur că e text (toast, h(…) copil, title:…). */
export function pareText(s, puternic = false) {
  const x = s.replace(/\{\d+\}/g, ' ').trim();
  if (!/\p{L}/u.test(x)) return false;
  if (x.length < 2 && !/\p{Lu}/u.test(x)) return false;
  if (/^(https?:|mailto:|tel:|data:|blob:|\/|\.\.?\/|#[\w-]|[\w-]+\.(js|mjs|css|html|json|webp|png|jpe?g|svg|mp3|pdf|csv|xlsx|docx?|txt)\b)/i.test(x)) return false;
  if (/=>|\bfunction\b|\breturn\b|;\s*\w+\s*[:=(]|^\s*[.#[][\w-]/.test(x)) return false;
  if (/^[\w-]+\s*:\s*[^\s].*;/.test(x) || /^[\w-]+:\s*[\w#(.-]+;?$/.test(x)) return false; // CSS
  if (/^<\/?\w+[^>]*>$/.test(x) || /^#[0-9a-f]{3,8}$/i.test(x) || /^\d+(px|em|rem|%|vh|vw|ms|s|deg)\b/.test(x)) return false;
  if (/^(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|WITH|PRAGMA)\b/.test(x)) return false;
  if (/^&#?\w+;$/.test(x) || /^--[\w-]+$/.test(x) || /^[A-Z][a-z]+\/[A-Z][\w/]+$/.test(x)) return false; // entități HTML, variabile CSS, fusuri orare
  if (/^[a-z-]+\(.*\)$/i.test(x) || /:\/\//.test(s) || (!/\s/.test(s) && /@|\w:\w|\}:|\.(csv|jpe?g|png|pdf|json|xlsx|docx?|zip|mp3|webp)$/i.test(s))) return false; // CSS, adrese, emailuri, fișiere
  if (/[a-z][A-Z]/.test(x) && !/\s/.test(x)) return false; // camelCase
  if (/^[\w$]+(\.[\w$]+)+$/.test(x)) return false; // a.b.c
  const ascii = /^[a-z0-9 _.:\/,=&?%+-]+$/.test(x); // doar litere mici, fără diacritice
  if (ascii && /[_\-\/:=]/.test(x) && !/\s\S+\s/.test(x.replace(/[-]/g, ' ') + ' ')) return false; // „btn btn-primary”, „f-sau”, „a/b”
  if (ascii && /(^|\s)[a-z]+-[a-z0-9-]+(\s|$)/.test(x) && !/\s(de|la|cu|pe|și|în|sau|din|un|o)\s/.test(` ${x} `)) return false; // liste de clase CSS
  if (puternic) return true;
  // context neutru: trebuie să arate a propoziție sau a cuvânt de pe ecran
  if (/\s/.test(x) && /\p{L}{2,}/u.test(x) && !ascii) return true;
  if (/\s/.test(x) && /\p{L}{2,}\s+\p{L}{2,}/u.test(x)) return !/^[a-z0-9_-]+( [a-z0-9_-]+)+$/.test(x) || /\b(de|la|cu|pe|în|sau|din|și|nu|un|o|ce|azi|mai)\b/.test(x);
  if (/^\p{Lu}\p{Ll}/u.test(x)) return true; // „Salvează”, „Gata”
  if (/[ăâîșțşţ]/i.test(x) && /^\p{L}+[.!?…]?$/u.test(x)) return true; // „înapoi”, „azi”-uri cu diacritice
  if (/^[^\p{L}\d]+\s*\p{L}/u.test(x) && /\p{L}{2,}/u.test(x)) return true; // „⚙️ Setări”, „← înapoi”
  return false;
}

/** Textul unui șablon HTML (`<b>${x}</b> elevi`): bucățile de text dintre etichete, fiecare separat. */
function dinHtml(s) {
  if (!/<\/?[a-z][\w-]*(\s[^>]*)?>/i.test(s)) return [s];
  return s.split(/<[^>]*>/).map((b) => b.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")).filter((b) => b.trim());
}

/** Normalizează o cheie: spațiile strânse (traducerea le pune la loc la capete), iar {n} renumerotate 0, 1, 2… în ordine. */
export function normal(s) {
  const nr = new Map();
  return s.replace(/\s+/g, ' ').trim().replace(/\{(\d+)\}/g, (_, d) => {
    if (!nr.has(d)) nr.set(d, nr.size);
    return `{${nr.get(d)}}`;
  });
}

/**
 * Textele unei surse JS: [{ ro, tipar }]. `server`: doar mesajele de eroare (HttpError, error: …), nu tot.
 */
export function texteDin(src, { server = false } = {}) {
  const out = [];
  const pune = (s, puternic) => {
    for (const b of dinHtml(s)) {
      const k = normal(b);
      if (k.length && k.length <= 600 && pareText(k, puternic)) out.push(k);
    }
  };
  const viziteaza = (lista, cadruSus) => {
    const stiva = [cadruSus || { fel: 'top' }];
    for (let j = 0; j < lista.length; j++) {
      const b = lista[j];
      const cadru = stiva[stiva.length - 1];
      const prev = lista[j - 1];
      const next = lista[j + 1];
      if (b.t === 'p') {
        if (b.v === '(') {
          let apel = null;
          if (prev && prev.t === 'id' && !FARA_APEL.has(prev.v)) apel = prev.v;
          else if (prev && prev.t === 'p' && /^[)\]]$/.test(prev.v)) apel = '?';
          stiva.push({ fel: apel ? 'apel' : 'paran', apel, arg: 0, sus: cadru });
        } else if (b.v === '[') {
          // unde se închide lista și ce urmează după ea
          let ad = 0;
          let k = j;
          for (; k < lista.length; k++) {
            if (lista[k].t !== 'p') continue;
            if (/^[([{]$/.test(lista[k].v)) ad++;
            else if (/^[)\]}]$/.test(lista[k].v) && --ad === 0) break;
          }
          const chei = (lista[k + 1]?.v === '.' && METODE_CHEI.has(lista[k + 2]?.v)) || (cadru.fel === 'apel' && cadru.apel === 'Set');
          stiva.push({ fel: 'arr', chei, sus: cadru });
        }
        else if (b.v === '{') {
          const obiect = !prev || (prev.t === 'p' && /^(\(|,|:|=|\[|\?|\|\||&&|\?\?|return|\.\.\.)$/.test(prev.v)) || (prev.t === 'id' && prev.v === 'return');
          stiva.push({ fel: obiect ? 'obj' : 'bloc', cheie: null, asteaptaCheie: true, sus: cadru });
          continue;
        } else if (/^[)\]}]$/.test(b.v)) { if (stiva.length > 1) stiva.pop(); }
        else if (b.v === ',') {
          if (cadru.fel === 'apel') cadru.arg++;
          if (cadru.fel === 'obj') { cadru.asteaptaCheie = true; cadru.cheie = null; continue; }
        }
        if (cadru.fel === 'obj' && b.v !== ':') cadru.asteaptaCheie = false;
        continue;
      }
      // cheia unui obiect: „cheie:” sau „'cheie':”, imediat după „{” sau „,”
      if (cadru.fel === 'obj' && cadru.asteaptaCheie && next && next.t === 'p' && next.v === ':') {
        cadru.cheie = b.v ?? null;
        cadru.asteaptaCheie = false;
        continue;
      }
      if (cadru.fel === 'obj') cadru.asteaptaCheie = false;
      if (b.t !== 'str' && b.t !== 'tpl') continue;
      // contextul: cadrul de deasupra (prin liste [..] și paranteze de grupare)
      let c = cadru;
      let listaChei = false;
      while ((c.fel === 'arr' || c.fel === 'paran') && c.sus) { listaChei ||= !!c.chei; c = c.sus; }
      const comparat = (prev && prev.t === 'p' && /^(===|!==|==|!=)$/.test(prev.v)) || (next && next.t === 'p' && /^(===|!==|==|!=)$/.test(next.v)) || (prev && prev.t === 'id' && (prev.v === 'case' || prev.v === 'from' || prev.v === 'import' || prev.v === 'in'))
        || (next && next.t === 'id' && next.v === 'in') || (prev && prev.t === 'p' && prev.v === '[' && next && next.t === 'p' && next.v === ']' && lista[j - 2]?.t === 'id');
      const cheie = c.fel === 'obj' ? c.cheie : null;
      const apel = c.fel === 'apel' ? c.apel : null;
      let cod = comparat || listaChei || (cheie && CHEI_COD.has(cheie)) || (apel && APELURI_COD.has(apel) && !(apel === 'setAttribute' && c.arg === 1)) || (apel === 'h' && c.arg === 0) || (apel === 'h' && c.arg === 1 && cadru.fel === 'apel');
      let puternic = !cod && ((apel === 'h' && c.arg >= 2) || (apel && APELURI_TEXT.has(apel) && c.arg >= APELURI_TEXT.get(apel)[0] && c.arg <= APELURI_TEXT.get(apel)[1]) || (cheie && CHEI_TEXT.has(cheie)));
      if (server) {
        // pe server: doar mesajele care ajung pe ecran
        const eroare = (apel === 'HttpError' && c.arg >= 1) || cheie === 'error' || cheie === 'mesaj' || cheie === 'message' || apel === 'textAS';
        if (!eroare) cod = true;
        else puternic = true;
      }
      if (b.t === 'str') {
        if (!cod) pune(b.v, puternic);
        if (apel === 'cate' && c.arg === 1 && lista[j + 1]?.v === ',' && lista[j + 2]?.t === 'str') {
          const unu = b.v;
          const multe = lista[j + 2].v;
          pune(`1 ${unu}`, true);
          pune(`{0} ${multe}`, true);
          pune(`{0} de ${multe}`, true);
        }
      } else {
        // șablonul: cheia cu {0}, {1}… și, separat, textele din expresiile lui
        const cheieTpl = b.q.map((q, k) => (k < b.e.length ? `${q}{${k}}` : q)).join('');
        if (!cod && b.q.join('').trim()) pune(cheieTpl, puternic);
        for (const e of b.e) viziteaza(e, { fel: 'tplexpr', sus: c });
      }
    }
  };
  viziteaza(bucati(src));
  return out;
}

/** Textele de ecran dintr-o pagină HTML: <title>, butoane și paragrafe scrise direct (fără scripturi). */
export function texteHtml(src) {
  const out = [];
  const fara = src.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<noscript[\s\S]*?<\/noscript>/gi, '').replace(/<head[\s\S]*?<\/head>/i, (h) => (h.match(/<title>[\s\S]*?<\/title>/i) || [''])[0]);
  for (const b of fara.split(/<[^>]*>/)) {
    const k = normal(b.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&'));
    if (k && pareText(k, true)) out.push(k);
  }
  for (const [, v] of fara.matchAll(/\s(?:title|placeholder|aria-label|alt)="([^"]+)"/g)) if (pareText(v, true)) out.push(normal(v));
  return out;
}

// ------------------------------------------------------------------ catalogul
/** Perechile din public/js/centru/cuvinte.js (grădiniță → after-school), citite ca text (fișierul e modul al browserului). */
function cuvinteAfterSchool() {
  const src = fs.readFileSync(path.join(RAD, 'public/js/centru/cuvinte.js'), 'utf8');
  return [...src.matchAll(/\[\s*'([^']+)',\s*'([^']+)'\s*\]/g)].map((m) => [m[1], m[2]]);
}

export async function construiesteCatalog() {
  const { client, server, html } = fisiereInterfata();
  const CUV = cuvinteAfterSchool();
  const laAS = (s) => CUV.reduce((x, [a, b]) => x.split(a).join(b), s);
  const chei = new Map(); // ro → { f: Set(fișiere), s: 'ui'|'server' }
  const pune = (k, fisier, sursa) => {
    let e = chei.get(k);
    if (!e) chei.set(k, (e = { f: new Set(), s: sursa }));
    if (e.f.size < 6) e.f.add(fisier.replace(/^public\//, ''));
    if (sursa === 'ui') e.s = 'ui';
  };
  const numere = { fisiere: 0, server: 0 };
  for (const f of client) {
    const src = fs.readFileSync(path.join(RAD, f), 'utf8');
    const centru = /^public\/js\/(centru|gradinita|after-school)\//.test(f);
    for (const k of texteDin(src)) {
      pune(k, f, 'ui');
      if (centru) { const a = laAS(k); if (a !== k) pune(a, f, 'ui'); } // 🎒 același text, cu cuvintele after-school-ului
    }
    numere.fisiere++;
  }
  for (const f of html) for (const k of texteHtml(fs.readFileSync(path.join(RAD, f), 'utf8'))) pune(k, f, 'ui');
  for (const f of server) {
    const src = fs.readFileSync(path.join(RAD, f), 'utf8');
    const centru = /gradinita|after-school|as-|centru/.test(f);
    for (const k of texteDin(src, { server: true })) {
      pune(k, f, 'server');
      if (centru) { const a = laAS(k); if (a !== k) pune(a, f, 'server'); }
    }
    numere.server++;
  }
  // ordinea: după primul fișier (traducătorii lucrează pe grupe de fișiere), apoi alfabetic
  const lista = [...chei].map(([ro, e]) => ({ ro, f: [...e.f], s: e.s })).sort((a, b) => a.f[0].localeCompare(b.f[0]) || a.ro.localeCompare(b.ro, 'ro'));
  const tipare = lista.filter((x) => /\{\d+\}/.test(x.ro)).length;
  const catalog = {
    despre: 'Textele interfeței sKOOLplay (faza 1). Generat de scripts/limbi-extrage.mjs: nu se scrie de mână. Vezi docs/limbi.md.',
    total: lista.length,
    tipare,
    server: lista.filter((x) => x.s === 'server').length,
    texte: Object.fromEntries(lista.map((x) => [x.ro, x.s === 'server' ? ['server', ...x.f] : x.f])),
  };
  return { catalog, numere, fisiere: { client: client.length, server: server.length, html: html.length } };
}

export const textCatalog = (catalog) => `${JSON.stringify(catalog, null, 0).replace(/,"(?=[^"]*":\[)/g, ',\n"')}\n`;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { catalog, fisiere } = await construiesteCatalog();
  const text = textCatalog(catalog);
  if (process.argv.includes('--check')) {
    const vechi = fs.existsSync(CATALOG) ? fs.readFileSync(CATALOG, 'utf8') : '';
    if (vechi !== text) {
      console.error('Catalogul nu e la zi: rulați node scripts/limbi-extrage.mjs');
      process.exit(1);
    }
    console.log('Catalogul e la zi.');
  } else {
    fs.mkdirSync(path.dirname(CATALOG), { recursive: true });
    fs.writeFileSync(CATALOG, text);
    console.log(`Fișiere citite: ${fisiere.client} din public/js, ${fisiere.html} pagini HTML, ${fisiere.server} pe server (doar mesajele de eroare).`);
    console.log(`Texte de interfață: ${catalog.total} (dintre care ${catalog.tipare} tipare cu {0}…, ${catalog.server} mesaje ale serverului).`);
    console.log(`Scris: ${path.relative(RAD, CATALOG)} (${Math.round(text.length / 1024)} KB).`);
  }
}
