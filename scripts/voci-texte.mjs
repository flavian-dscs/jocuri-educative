// Vocea înregistrată a lui Kooli pentru textele citite în aplicație: Muzeul, „Știai că?” și întrebările din jocuri.
// Fiecare propoziție devine un mp3 în public/audio/kooli/texte/M/<xx>/<cheie>.mp3 (cheia: public/js/voce-inregistrata.mjs),
// publicat cu site-ul, așa că nu mai e nevoie de vocea dispozitivului și nici de ElevenLabs când copilul folosește aplicația.
//
//   node scripts/voci-texte.mjs colecteaza <muzeu|stiai|intrebari|banci|rezerva|aplicatie|sah|povesti|povesti-5-6|adevarate|scriem|benzi|clipuri|tutoriale|sudoku|kooliland|integrame|tabla|ghicitori|cercetas> <iesire.json> [--clase 0,1] [--niveluri usor,normal] [--n 40] [--volume 1,2]
//       (integrame: lecțiile și sfaturile; cu --definitii, și ghicitorile din bănci, toate sau --clase gradinita,cp,cl1)
//       (ghicitori: propozițiile fixe; cu --ghicitori, și cele 444 de ghicitori, toate sau --niveluri g3,g4,g5,cp,c1…)
//       → propozițiile de rostit ({ limba, text, sursa }), exact cum le caută aplicația
//   node scripts/voci-texte.mjs aplica <colectie.json> ... --din <dosar-cache> --lista <lipsa.json> [--litere]
//       [--tinta <dosar>]: fișierele se pun în alt dosar (vocile care stau doar pe Cloudflare R2, nu în aplicație)
//       (--litere: și propozițiile deja înregistrate cu o literă singură, de refăcut cu litera spusă românește)
//       [--refa <chei.json>]: înlocuiește înregistrările vechi ale acestor chei cu cele noi (corectura vocilor, 31.12.2026)
// Limba: fiecare propoziție românească se trimite cu limba fixată („ro”, language_code): fără ea, modelul citea englezește
// cuvinte ca „face”, „deal”, „care” (Flavian, 31.12.2026).
//       → pune în public/ fișierele gata generate (din <dosar-cache>/<cheie>.mp3, făcute prin MCP-ul ElevenLabs)
//         și scrie în lipsa.json ce mai trebuie generat (de grupat în loturi cu `voci-lectie.mjs loturi`)
//
// Vocea: Kooli băiat (Dede), cu setările din server/kooli-voci.json; cuvintele străine cu modelul lor și limba fixată.
// Poveștile („povesti”, „adevarate”) le citește Geo, povestitorul (vocea B din kooli-voci.json, cu modelul și setările
// lui): fișierele lui merg în public/audio/kooli/texte/B/<xx>/<cheie>.mp3 (Flavian, 30.12.2026).
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, copyFile, access, link, unlink } from 'node:fs/promises';

// pune înregistrarea în public/ ca legătură fixă (hard link) la fișierul din cache, ca să nu ocupe de două ori discul
async function pune(sursa, tinta) {
  await unlink(tinta).catch(() => {});
  await link(sursa, tinta).catch(() => copyFile(sursa, tinta));
}
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { propozitii, cheie as cheieText, VOCE, VOCE_POVESTI, limbaScurta } from '../public/js/voce-inregistrata.mjs';
import { textVorbit } from '../public/js/manual/clipuri.mjs';
import { litereRo } from '../public/js/litere-rostite.mjs';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const VOCI = require('../server/kooli-voci.json');
process.env.DB_FILE ||= path.join(os.tmpdir(), 'voci-texte-temporar.db'); // server/kooli.js deschide baza: nu pe cea adevărată
const K = require('../server/kooli.js');
const SETARI_NUMAR = { stability: 0.7, style: 0.2 }; // ca în server/kooli.js
const MODEL_STRAIN = 'eleven_turbo_v2_5';

function argumente(lista) {
  const a = {};
  for (let i = 0; i < lista.length; i++) if (lista[i].startsWith('--')) a[lista[i].slice(2)] = lista[i + 1] && !lista[i + 1].startsWith('--') ? lista[++i] : true;
  return a;
}
const faraEmoji = (t) => String(t ?? '').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F1E6}-\u{1F1FF}]/gu, ' ').replace(/\s+/g, ' ').trim();

// „vorbit” din public/games/shared/joc.js: cum transformă aplicația textul întrebării înainte de citire
function vorbitDinJoc() {
  const src = require('node:fs').readFileSync(path.join(RADACINA, 'public/games/shared/joc.js'), 'utf8');
  const a = src.indexOf('  const SEMN_SINGUR');
  const b = src.indexOf('  const DIACRITICE = {');
  if (a < 0 || b < 0) throw new Error('nu găsesc funcția vorbit în joc.js');
  return vm.runInNewContext(`(() => {${src.slice(a, b)}; return vorbit; })()`, {});
}

// -------------------------------------------------------------------------------- colectarea
const STRAINE = { engleza: 'en-GB', franceza: 'fr-FR', germana: 'de-DE', spaniola: 'es-ES', italiana: 'it-IT' };
const eRomanesc = (x) => /[ășțşţ]/i.test(x) || (/[âî]/i.test(x) && !/[éèêëçàùûôœ’']|(^|\s)(le|la|les|un|une|des|du)(\s|$)/i.test(x)); // ca în public/games/shared/joc.js
const DIACRITICE = { test: (x) => eRomanesc(String(x)) };

class Colectie {
  constructor() {
    this.m = new Map();
  }
  /** un text (deja în forma în care îl caută aplicația): fiecare propoziție a lui */
  pune(text, limba = 'ro', sursa = '', voce = VOCE) {
    for (const p of propozitii(text)) {
      if (p.includes('\u0000')) continue; // o propoziție cu o variabilă (de ex. numele copilului) nu se poate înregistra
      const k = `${voce}|${limbaScurta(limba)}|${p}`;
      if (!this.m.has(k)) this.m.set(k, { limba: limbaScurta(limba), text: p, sursa, ...(voce !== VOCE ? { voce } : {}) });
    }
  }
  /** un text citit cu Kooli.spuneText (aplicația scoate doar emoji-urile); voce: alt personaj (de ex. 'poni') */
  spune(text, sursa, voce = VOCE) {
    if (text) this.pune(faraEmoji(text), 'ro', sursa, voce);
  }
  get lista() {
    return [...this.m.values()];
  }
}

/** Funcțiile și constantele din public/js/muzeu.js, fără interfață (importurile devin înlocuitori goi). */
function muzeuJs() {
  let src = require('node:fs').readFileSync(path.join(RADACINA, 'public/js/muzeu.js'), 'utf8');
  src = src.replace(/^import .*$/gm, '').replace(/^export /gm, '');
  const gol = () => ({});
  const ctx = { h: gol, Kooli: {}, imgMascota: gol, NUME_MASCOTA: {}, imgEmotie: gol, document: {}, localStorage: {}, Math, console };
  vm.runInNewContext(`${src}\n;globalThis.__M = { intrebariExponat, verdict, cu, SALUT_KOOLI, SALUT_LABO, SALI_VIITOARE };`, ctx);
  const intrebare = vm.runInNewContext(`(${src.match(/const intrebare = (\{[^}]*\});/)[1]})`);
  return { ...ctx.__M, intrebare };
}

async function colecteazaMuzeu(C) {
  const M = muzeuJs();
  const json = async (f) => JSON.parse(await readFile(path.join(RADACINA, 'public/js', f), 'utf8'));
  C.spune(M.SALUT_KOOLI, 'muzeu');
  C.spune(M.SALUT_LABO, 'muzeu');
  for (const s of M.SALI_VIITOARE) C.spune(s[4], 'muzeu');
  const vitrina = (n, total, coada) => C.spune(`Ai ${n === 1 ? 'un exponat' : M.cu(n, 'exponate')} din ${total} în vitrina ta. ${coada}`, 'muzeu');
  const intrebariQ = (q, corect, variante) => {
    C.spune(q, 'muzeu');
    for (const v of variante) C.spune(`${v}?`, 'muzeu');
    C.spune(`Răspunsul bun: ${corect}.`, 'muzeu');
  };
  C.spune('Corect!', 'muzeu');
  C.spune('Bravo!', 'muzeu');
  // sălile cu exponate
  for (const id of ['animale', 'plante', 'arheologie', 'spatiu', 'roci', 'satul', 'inventii']) {
    const d = await json(`muzeu/${id}.json`);
    C.spune(d.salut, 'muzeu');
    for (let n = 1; n <= d.exponate.length; n++) vitrina(n, d.exponate.length, 'Atinge unul nou ca să-l cunoști, sau hai la ghicitori!');
    for (const x of d.exponate) {
      C.spune(x.nume, 'muzeu');
      for (const f of x.fapte || []) C.spune(f, 'muzeu');
      C.spune(`Bravo! ${x.nume} ${x.plural ? 'sunt' : 'e'} acum în vitrina ta!`, 'muzeu');
      C.spune(`Corect! ${x.nume}.`, 'muzeu');
      C.spune(`Eram ${x.nume}.`, 'muzeu');
      C.spune(x.ghicitoare, 'muzeu');
      for (const q of x.intrebari || []) intrebariQ(q.enunt, q.corect, [q.corect, ...q.gresite]);
    }
  }
  // sala dinozaurilor
  const toate = (await json('dinozauri/specii.json')).specii;
  for (let n = 1; n <= toate.length; n++) vitrina(n, toate.length, 'Atinge un dinozaur nou ca să-l cunoști, sau hai la un joc!');
  for (const sp of toate) {
    C.spune(`${sp.nume}. Numele înseamnă: ${sp.inseamna}.`, 'muzeu');
    for (const f of sp.fapte || []) C.spune(f, 'muzeu');
    C.spune(`Bravo! ${sp.nume_scurt} e acum în vitrina ta!`, 'muzeu');
    for (const q of Object.values(M.intrebare)) C.spune(q, 'muzeu');
    C.spune(`${sp.nume_scurt}?`, 'muzeu');
    C.spune(`Sau ${sp.nume_scurt}?`, 'muzeu');
    // întrebările făcute din date: variantele greșite se aleg la întâmplare, deci le luăm de multe ori
    for (const g of [0, 1, 2, 3, 4]) for (let k = 0; k < 40; k++) for (const q of M.intrebariExponat(sp, toate, g)) intrebariQ(q.enunt, q.corect, q.variante);
  }
  for (const a of toate) for (const b of toate) if (a !== b && a.dinozaur && b.dinozaur) {
    const v = M.verdict(a, b, toate);
    C.spune(`${v.titlu}. ${v.intalnire.text}`, 'muzeu');
  }
}

/** Textele literale din apelurile de voce dintr-un fișier: șirurile întregi și, din șabloane, propozițiile fără variabile. */
function literaleVoce(src, apel) {
  const out = [];
  let i = 0;
  while ((i = src.indexOf(apel, i)) >= 0) {
    // argumentul: până la paranteza care se închide
    let j = i + apel.length;
    let adanc = 1;
    let sir = null;
    for (; j < src.length && adanc > 0; j++) {
      const ch = src[j];
      if (sir) {
        if (ch === '\\') j++;
        else if (ch === sir) sir = null;
        else if (sir === '`' && ch === '$' && src[j + 1] === '{') {
          // ${...} din șablon
          let d = 1;
          j += 2;
          for (; j < src.length && d > 0; j++) d += src[j] === '{' ? 1 : src[j] === '}' ? -1 : 0;
          j--;
        }
      } else if (ch === "'" || ch === '"' || ch === '`') sir = ch;
      else if (ch === '(') adanc++;
      else if (ch === ')') adanc--;
    }
    const arg = src.slice(i + apel.length, j - 1);
    for (const m of arg.matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)) {
      const t = m[1] ?? m[2] ?? m[3];
      if (m[3] != null && t.includes('${')) {
        // propozițiile din șablon care nu conțin variabile
        // o variabilă urmată de literă mare poate fi o propoziție întreagă („${intro}Cu cine joci?”): o despărțim
        const marcat = t.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}(?=\p{Lu})/gu, '\u0000! ').replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, '\u0000');
        for (const p of propozitii(marcat)) if (!p.includes('\u0000')) out.push(p);
      } else out.push(t.replace(/\\'/g, "'"));
    }
    i = j;
  }
  // bucățile rupte din șabloanele imbricate („${x ? 'a' : 'b'}”) nu sunt propoziții
  const intregi = (t) => propozitii(t).filter((p) => !/[`{}$']/.test(p) && /^[\p{L}„"«(\d]/u.test(p));
  return out.flatMap(intregi).filter((t) => /\p{L}/u.test(t) && /\s|[.!?]$/.test(t));
}

function colecteazaAplicatie(C) {
  const fs = require('node:fs');
  const citeste = (f) => fs.readFileSync(path.join(RADACINA, 'public/js', f), 'utf8');
  const fam = citeste('familie.js');
  for (const t of literaleVoce(fam, 'Kooli.spuneText(')) C.spune(t, 'aplicatie');
  for (const t of JSON.parse(fam.match(/const VORBE_GAND = (\[[^\]]*\]);/)[1].replace(/'/g, '"'))) C.spune(t, 'aplicatie');
  // „Scriem”: literele și cifrele spuse de Kooli, cu exemplele lor
  let sc = citeste('scriem-familie.js');
  for (const t of literaleVoce(sc, 'ctx.spune?.(')) C.spune(t, 'aplicatie');
  sc = sc.replace(/^import .*$/gm, '').replace(/^export /gm, '');
  const ctx = { h: () => ({}), document: {}, console };
  vm.runInNewContext(`${sc}\n;globalThis.__S = { textVorbit, SETURI, MESAJE: typeof MESAJE === 'undefined' ? [] : MESAJE };`, ctx);
  for (const [set, litere] of Object.entries(ctx.__S.SETURI)) for (const l of litere) C.spune(ctx.__S.textVorbit(set, l), 'aplicatie');
  for (const m of ctx.__S.MESAJE.flat(2)) if (typeof m === 'string') C.spune(m, 'aplicatie');
}

/** Jocul de șah: Poni (profesorul de șah) cu vocea lui, Kooli cu a lui Kooli. Ca în public/js/sah.js (vorbitor). */
async function colecteazaSah(C) {
  const S = await import('../public/js/sah-scoala.mjs');
  const P = await import('../public/js/sah-probleme.mjs');
  const AI = await import('../public/js/sah-pioni.mjs');
  const R = await import('../public/js/sah-reguli.mjs');
  const fs = require('node:fs');
  const src = fs.readFileSync(path.join(RADACINA, 'public/js/sah.js'), 'utf8');
  const poni = (t) => C.spune(t, 'sah', 'poni');
  const nume = (t) => String(t || '').replaceAll('{nume}', '\u0000');
  // lecțiile
  for (const t of S.TREPTE)
    for (const L of t.lectii)
      for (const p of L.pasi) {
        if (p.tip === 'kooli') C.spune(nume(p.t), 'sah');
        else poni(nume(p.t));
        if (p.dece) {
          poni(nume(p.dece));
          poni('Hmm, nu.');
        }
      }
  for (const b of JSON.parse(src.match(/const bravo = (\[[^\]]*\]);/)[1].replace(/'/g, '"'))) poni(b);
  // problemele zilei și partidele
  for (const n of P.NIVELURI) for (const t of typeof n.text === 'string' ? [n.text] : Object.values(n.text)) poni(t);
  for (const t of Object.values(AI.FINAL_TEXT)) poni(t);
  const piese = ['Q', 'R', 'B', 'N'];
  const casute = 'abcdefgh'.split('').flatMap((l) => [1, 2, 3, 4, 5, 6, 7, 8].map((r) => `${l}${r}`));
  for (const t of piese) for (const c of casute) poni(t === 'Q' ? `Atenție: regina de pe ${c} e atacată și n-o apără nimeni!` : `Atenție: ${R.NUME[t]} de pe ${c} e atacat și nu-l apără nimeni!`);
  for (const t of [...piese, 'P']) poni(`Am luat ${R.NUME[t]}!`);
  // replicile scrise în cod
  for (const apel of ['pioni.spune(', 'gresit(', 'rezolvat(']) for (const t of literaleVoce(src, apel)) poni(t);
  for (const t of literaleVoce(src, 'kooli.spune(')) C.spune(t, 'sah');
}

/** Un fișier de date cu `export` (cărțile, poveștile vechi), citit fără interfață. */
function dateJs(fisier, nume = '__D') {
  let src = require('node:fs').readFileSync(path.join(RADACINA, fisier), 'utf8');
  src = src.replace(/^import .*$/gm, '').replace(/^export default /m, `globalThis.${nume} = `).replace(/^export /gm, '');
  const ctx = {};
  vm.runInNewContext(`${src}\n;globalThis.__POVESTI = typeof POVESTI === 'undefined' ? null : POVESTI;`, ctx);
  return ctx;
}
/** Poveștile de citit cu clasa, pe tablă (public/js/views/povesti.js) și cărțile celor mici (mici/carti.js): fiecare pagină, propoziție cu propoziție, cum le citește Geo. */
function colecteazaPovesti(C) {
  const faraP = (t) => t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ').replace(/[„”«»"]/g, '').replace(/\s+/g, ' ').trim();
  const propP = (t) => t.match(/[^.!?…]+[.!?…]+[”"]?|[^.!?…]+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];
  const carti = [...dateJs('public/js/povesti-date.js').__POVESTI.map((p) => p.pagini.map((g) => g.text))];
  for (const f of require('node:fs').readdirSync(path.join(RADACINA, 'public/js/carti')).filter((x) => /^c\d/.test(x)))
    for (const c of dateJs(`public/js/carti/${f}`).__D) carti.push(c.p.map(([, text]) => text));
  for (const pagini of carti) for (const text of pagini) for (const p of propP(text)) C.pune(faraP(p), 'ro', 'povesti', VOCE_POVESTI);
}
/** 📖 Poveștile pentru 5 și 6 ani (public/js/mici/continut/povesti-[56]-ani*.mjs, în „📚 Împreună” și la grupa mare):
 *  paragrafele, întrebările cu variantele, „Ce ai fi făcut tu?” și cartonașele (fără emoji), toate citite de Geo. */
async function colecteazaPovesti56(C) {
  const faraP = (t) => t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ').replace(/[„”«»"]/g, '').replace(/\s+/g, ' ').trim();
  const propP = (t) => t.match(/[^.!?…]+[.!?…]+[”"]?|[^.!?…]+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];
  const dosar = path.join(RADACINA, 'public/js/mici/continut');
  for (const f of require('node:fs').readdirSync(dosar).filter((x) => /^povesti-[56]-ani.*\.mjs$/.test(x)).sort()) {
    const { POVESTI } = await import(pathToFileURL(path.join(dosar, f)).href);
    for (const p of POVESTI) {
      for (const text of [p.titlu, ...p.text]) for (const x of propP(text)) C.pune(faraP(x), 'ro', 'povesti-5-6', VOCE_POVESTI);
      for (const q of p.intrebari) for (const t of [q.intrebare, ...q.variante.map((v) => v.nume)]) C.pune(faraP(t), 'ro', 'povesti-5-6', VOCE_POVESTI);
      for (const t of [p.ceAiFiFacut, ...p.cartonase]) C.pune(faraP(t), 'ro', 'povesti-5-6', VOCE_POVESTI);
    }
  }
}
/** 🇷🇴 Poveștile adevărate citite la școală (public/js/adevarate, în views/povesti.js): paginile, întrebările, variantele, „Știați că?”. */
function colecteazaAdevarate(C, { clase = null } = {}) {
  const faraP = (t) => t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ').replace(/[„”«»"]/g, '').replace(/\s+/g, ' ').trim();
  const propP = (t) => t.match(/(?:[^.!?…]|(?<=\d)\.(?=\d))+[.!?…]+[”"]?|(?:[^.!?…]|(?<=\d)\.(?=\d))+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];
  const dosar = path.join(RADACINA, 'public/js/adevarate');
  for (const f of require('node:fs').readdirSync(dosar).filter((x) => x.endsWith('.js') && !['index.js', 'scene.js'].includes(x)).sort())
    for (const x of dateJs(`public/js/adevarate/${f}`).__D) {
      if (clase && !clase.includes(x.clasa)) continue;
      for (const [, text] of x.p) for (const p of propP(text)) C.pune(faraP(p), 'ro', 'adevarate', VOCE_POVESTI);
      for (const [q, corect, gresite] of x.q) for (const t of [q, corect, ...gresite.split('|')]) C.pune(faraP(t), 'ro', 'adevarate', VOCE_POVESTI);
    }
}
/** ⚡ Kooli Fulger (public/js/benzi/v*.js): casetele, textul de jos și baloanele, propoziție cu propoziție, ca în benzi-cititor.js. */
async function colecteazaBenzi(C, { volume = null } = {}) {
  const dosar = path.join(RADACINA, 'public/js/benzi');
  for (const f of require('node:fs').readdirSync(dosar).filter((x) => /^v\d+\.js$/.test(x)).sort()) {
    const nr = Number(f.slice(1, -3));
    if (volume && !volume.includes(nr)) continue;
    const episoade = dateJs(`public/js/benzi/${f}`).__D;
    for (const ep of episoade)
      for (const pag of ep.panouri)
        for (const p of pag.grila || [pag])
          for (const t of [p.caseta, p.text, ...(p.baloane || []).map((b) => b.t)].filter(Boolean))
            for (const x of propozitii(t)) C.pune(x, 'ro', `benzi-v${nr}`);
  }
}
/** „Scriem” (public/js/views/scriem.js): „litera a, ca în Albină”, „cifra 3”. */
function colecteazaScriem(C) {
  const src = require('node:fs').readFileSync(path.join(RADACINA, 'public/js/views/scriem.js'), 'utf8');
  const MARI = src.match(/const MARI = '([^']+)'/)[1].split(' ');
  const EXEMPLE = vm.runInNewContext(`(${src.match(/const EXEMPLE = (\{[\s\S]*?\});/)[1]})`);
  for (const L of MARI) {
    const l = L.toLowerCase();
    C.pune(`litera ${l}${EXEMPLE[l] ? `, ca în ${EXEMPLE[l][1]}` : ''}`, 'ro', 'scriem');
  }
  for (let d = 0; d <= 9; d++) C.pune(`cifra ${d}`, 'ro', 'scriem');
}
function catalog() {
  return require('../server/catalog.js').catalog();
}

/** ▶️ Pașii clipurilor din manual (public/manual/clipuri/index.json), cum îi citește playerul (fără îngroșare și emoji). */
async function colecteazaClipuri(C) {
  const idx = JSON.parse(await readFile(path.join(RADACINA, 'public/manual/clipuri/index.json'), 'utf8'));
  for (const c of Object.values(idx.clipuri || {})) for (const p of c.pasi || []) C.spune(textVorbit(p.text), 'clipuri');
}

/** ❔ Prezentările jocurilor („Cum se joacă”, public/js/tutoriale-date.mjs): ce spune Kooli la prima deschidere. */
async function colecteazaTutoriale(C) {
  const { texteDeInregistrat } = await import('../public/js/tutoriale-date.mjs');
  for (const t of texteDeInregistrat()) C.spune(t, 'tutoriale');
}

/** 🔢 Sudoku din Școala jocurilor (public/js/sudoku-texte.mjs): lecțiile, ajutorul compus din bucăți fixe, laudele. */
async function colecteazaSudoku(C) {
  const { texteDeInregistrat } = await import('../public/js/sudoku-texte.mjs');
  for (const t of texteDeInregistrat()) C.spune(t, 'sudoku');
}

/** 🏝️ Kooliland din Școala jocurilor (public/js/kooliland/texte.mjs): lecțiile, regulile încălcate, ajutorul (propoziții fixe). */
async function colecteazaKooliland(C) {
  const { texteDeInregistrat } = await import('../public/js/kooliland/texte.mjs');
  for (const t of texteDeInregistrat()) C.spune(t, 'kooliland');
}

/** 🧩 Codez cu Kooli (public/js/codare/texte.mjs + lecțiile din niveluri.mjs): tot ce spune Kooli în jocul de codare. */
async function colecteazaCodare(C) {
  const { toateTextele } = await import('../public/js/codare/texte.mjs');
  const { CLASE_CODARE, EXERCITII } = await import('../public/js/codare/niveluri.mjs');
  for (const t of toateTextele(CLASE_CODARE, EXERCITII)) C.spune(t, 'codare');
}

/** 🧩 Integrame din Școala jocurilor (public/js/integrame-texte.mjs): lecțiile, sfaturile, laudele; cu `definitii`,
 *  și ghicitorile din băncile de cuvinte (public/js/integrame/date/<clasa>.json, peste 2.000 de propoziții). */
async function colecteazaIntegrame(C, { definitii = false, clase = null } = {}) {
  const { texteDeInregistrat } = await import('../public/js/integrame-texte.mjs');
  for (const t of texteDeInregistrat()) C.spune(t, 'integrame');
  if (!definitii) return;
  const { ORDINE_CLASE } = await import('../public/js/integrame-reguli.mjs');
  for (const cl of ORDINE_CLASE) {
    if (clase && !clase.includes(cl)) continue;
    const b = JSON.parse(require('node:fs').readFileSync(path.join(RADACINA, 'public', 'js', 'integrame', 'date', `${cl}.json`), 'utf8'));
    for (const m of Object.values(b.materii)) for (const w of m.cuvinte) C.spune(w.d, `integrame-${cl}`);
  }
}

/** 🤔 Ghicitori (3 ani → clasa a IV-a, public/js/ghicitori/): propozițiile fixe ale lui Kooli și, cu --ghicitori,
 *  ghicitorile însele (textul, indiciul, „Răspunsul: …”), toate sau doar unele niveluri (--niveluri g3,g4,cp). */
async function colecteazaGhicitori(C, { toate = false, niveluri = null } = {}) {
  const { texteDeInregistrat, texteGhicitori } = await import('../public/js/ghicitori/texte.mjs');
  const R = await import('../public/js/ghicitori/reguli.mjs');
  for (const t of texteDeInregistrat()) C.spune(t, 'ghicitori');
  if (!toate) return;
  for (const x of await texteGhicitori(R.incarca, niveluri || R.ORDINE)) for (const t of x.texte) C.spune(t, `ghicitori-${x.nivel}`);
}

/** 🎲 Jocurile de masă în doi din Școala jocurilor (Moara, Mancala, Pătrățelele, Damele, Cinci la rând, Perechi):
 *  ce spune Kooli la toate (public/js/tabla-texte.mjs) și lecțiile și sfaturile fiecărui joc (<joc>-texte.mjs). */
async function colecteazaTabla(C) {
  const { texteComune } = await import('../public/js/tabla-texte.mjs');
  for (const t of texteComune()) C.spune(t, 'tabla');
  for (const joc of ['moara', 'mancala', 'patratele', 'dame', 'cinci', 'perechi']) {
    const { texteDeInregistrat } = await import(`../public/js/${joc}-texte.mjs`);
    for (const t of texteDeInregistrat()) C.spune(t, `tabla-${joc}`);
  }
}

/** 🏕️ Cercetaș: ce spune Kooli (fixele), fișele, clipurile și întrebările tuturor nivelurilor (public/js/cercetas/texte.mjs). */
async function colecteazaCercetas(C) {
  const { texteDeInregistrat } = await import('../public/js/cercetas/texte.mjs');
  for (const t of await texteDeInregistrat()) C.spune(t, 'cercetas');
}

function colecteazaStiai(C) {
  for (const x of Object.values(catalog().stiai)) for (const [, text] of x.fapte || []) C.spune(`Știai că? ${text}`, 'stiai');
}

/** Întrebările din jocuri, ca în Kooli.cititor.citeste / Joc.citeste: enunțul, apoi fiecare variantă. */
function colecteazaIntrebari(C, { clase = null, n = 40, materii = null, faraMaterii = null } = {}) {
  const vorbit = vorbitDinJoc();
  const { L } = catalog();
  for (const l of L.lectii) {
    if (clase && !clase.includes(l.grade)) continue;
    if (materii && !materii.includes(l.subject)) continue;
    if (faraMaterii && faraMaterii.includes(l.subject)) continue;
    const sursa = `intrebari:${l.grade}:${l.subject}`;
    const pune = (t, lang) => {
      const v = vorbit(t);
      if (v) C.pune(v, lang, sursa);
    };
    const strain = STRAINE[l.subject];
    const limba = (lista) => (strain && !lista.some((x) => DIACRITICE.test(x)) ? strain : 'ro-RO');
    for (let k = 0; k < n; k++)
      for (const fel of [[], [Math.random, true], [Math.random, false, true]]) {
        let ex;
        try {
          ex = L.exercitiu(l, ...fel);
        } catch {
          continue;
        }
        if (!ex) continue;
        if (ex.potrivire) {
          pune(ex.potrivire.enunt, 'ro-RO');
          const lang = limba(ex.potrivire.perechi.map((x) => x[0]));
          for (const p of ex.potrivire.perechi) pune(p[0], lang);
        } else {
          if (ex.visual) pune(ex.visual, 'ro-RO');
          pune(ex.prompt, 'ro-RO');
          const lang = limba(ex.choices || []);
          for (const c of ex.choices || []) pune(c, lang);
        }
      }
  }
}

/** Băncile de întrebări ale lecțiilor (public/intrebari/<id>.json, prin banca-lectii.js): enunțul, imaginea-text și variantele. */
function colecteazaBanci(C, { clase = null, niveluri = ['usor', 'normal', 'greu'] } = {}) {
  const fs = require('node:fs');
  const vorbit = vorbitDinJoc();
  const dir = path.join(RADACINA, 'public/intrebari');
  const index = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8')).lectii; // „limba modernă” → limba în care e predată
  for (const f of fs.readdirSync(dir).sort()) {
    if (!/^\d-.*\.json$/.test(f)) continue;
    const b = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (clase && !clase.includes(b.clasa)) continue;
    const strain = STRAINE[index[b.id]?.[1] || b.materie];
    for (const niv of niveluri)
      for (const [prompt, corect, gresite = [], , imagine] of b[niv] || []) {
        const sursa = `banca:${b.clasa}:${niv}:${b.id}`;
        const pune = (t, lang) => {
          const v = vorbit(t);
          if (v) C.pune(v, lang, sursa);
        };
        const variante = [corect, ...gresite];
        if (imagine) pune(imagine, 'ro-RO');
        pune(prompt, 'ro-RO');
        const lang = strain && !variante.some((x) => DIACRITICE.test(x)) ? strain : 'ro-RO';
        for (const c of variante) pune(c, lang);
      }
  }
}

/**
 * „Rezerva” întrebărilor (public/games/shared/intrebari.js, JOCURI_VOCE.alege): pentru fiecare generator al jocurilor
 * (pe clasă) și fiecare lecție (cele trei niveluri), variantele cu semințele 0…SEMINTE-1. Ies mereu la fel, așa că odată
 * înregistrate, jocurile le pot alege oricând pe acestea când o variantă la întâmplare nu are voce.
 */
function colecteazaRezerva(C, { clase = null } = {}) {
  const fs = require('node:fs');
  const SH = path.join(RADACINA, 'public/games/shared');
  const scripturi = ['lectii', 'lectii-matematica', 'lectii-romana', 'lectii-stiinte', 'lectii-istorie-geografie', 'lectii-alte-materii', 'lectii-extracurricular', 'lectii-stiai', 'lectii-stiai-0', 'lectii-stiai-1', 'lectii-stiai-2', 'lectii-stiai-3', 'lectii-stiai-4', 'plus-matematica', 'plus-romana', 'plus-limbi', 'plus-stiinte', 'plus-arte', 'plus-extra', 'banca', 'banca-romana', 'banca-engleza', 'banca-stiinte', 'banca-societate', 'banca-arte', 'banca-potrivire', 'banca-extracurricular', 'banca-cp', 'materii', 'vizual', 'intrebari'];
  const magazie = {};
  const ctx = { TextEncoder, URLSearchParams, URL, console, setTimeout, clearTimeout, location: { hash: '#acasa', search: '' }, localStorage: { getItem: (k) => magazie[k] ?? null, setItem: (k, v) => (magazie[k] = String(v)), removeItem: (k) => delete magazie[k] }, navigator: { language: 'ro' }, document: { documentElement: { classList: { toggle() {} } }, createElement: () => ({ style: {} }), addEventListener() {} }, addEventListener() {} };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of scripturi) vm.runInContext(fs.readFileSync(path.join(SH, `${f}.js`), 'utf8'), ctx, { filename: f });
  ctx.Joc = { vorbit: vorbitDinJoc() };
  const V = ctx.JOCURI_VOCE;
  const Q = ctx.JOCURI_INTREBARI;
  const L = ctx.JOCURI_LECTII;
  const pune = (ex, sursa) => {
    if (ex) for (const [limba, p] of V.rostiri(ex)) C.pune(p, limba, sursa);
  };
  for (const g of clase || [0, 1, 2, 3, 4]) {
    for (const gen of ctx.JOCURI_MATERII.filtreaza(Q.generatoare, g, Q.disponibile(g)))
      for (let s = 0; s < V.SEMINTE; s++) {
        try {
          const ex = gen.generate(g, V.samanta(s));
          ctx.JOCURI_VIZUAL?.(ex);
          pune(ex, `rezerva:${g}:${gen.id}`);
        } catch {
          /* un generator care are nevoie de altceva decât de rng */
        }
      }
    for (const l of L.lectii.filter((x) => x.grade === g))
      for (let s = 0; s < V.SEMINTE; s++)
        for (const fel of [[], [true], [false, true]]) {
          try {
            pune(L.exercitiu(l, V.samanta(s), ...fel), `rezerva:${g}:${l.id}`);
          } catch {
            /* idem */
          }
        }
  }
}

// -------------------------------------------------------------------------------- generarea
/** Ce se trimite la ElevenLabs pentru o propoziție (aceeași pregătire ca pe server, în server/kooli.js). */
const { VOCI_MASCOTE } = await import('../public/js/lectii-animate/comun.mjs');
// personajele lecțiilor (de ex. Poni la șah): vocea lor din lecții, cu setările profesorului din voci-lectie.mjs
const SETARI_PERSONAJ = { stability: 0.5, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 0.92 };
function job(p) {
  if (p.voce && p.voce !== VOCE && VOCI[p.voce]?.id) {
    // un povestitor din server/kooli-voci.json (Geo = B): vocea, modelul și setările lui, ca pe server (voceCfg)
    const v = VOCI[p.voce];
    const curat = K.semne(p.text.normalize('NFC')).replace(/[^\p{L}\p{N}\s.,;:!?'’()%-]/gu, ' ').replace(/\s+/g, ' ').trim();
    const { text, numar } = K.deRostit(curat);
    const setari = v.setari || VOCI.setari;
    return { voce: v.id, model: v.model || VOCI.model, text: text.replace(/\bKooli\b/g, 'Kuli'), setari: numar ? { ...setari, ...SETARI_NUMAR } : setari, limba: 'ro' };
  }
  if (p.voce && p.voce !== VOCE) {
    const curat = K.semne(p.text.normalize('NFC')).replace(/[^\p{L}\p{N}\s.,;:!?'’()%-]/gu, ' ').replace(/\s+/g, ' ').trim();
    return { voce: VOCI_MASCOTE[p.voce], model: 'eleven_multilingual_v2', text: K.deRostit(curat).text.replace(/\bKooli\b/g, 'Kuli'), setari: SETARI_PERSONAJ, limba: 'ro' };
  }
  const voce = VOCI[VOCE].id;
  if (p.limba !== 'ro') return { voce, model: MODEL_STRAIN, text: p.text, setari: VOCI.setari, limba: p.limba };
  const curat = K.semne(p.text.normalize('NFC')).replace(/[^\p{L}\p{N}\s.,;:!?'’()%-]/gu, ' ').replace(/\s+/g, ' ').trim();
  const { text, numar } = K.deRostit(curat);
  return { voce, model: VOCI.model, text: text.replace(/\bKooli\b/g, 'Kuli'), setari: numar ? { ...VOCI.setari, ...SETARI_NUMAR } : VOCI.setari, limba: 'ro' };
}
const cheieMcp = (o) => createHash('sha1').update(JSON.stringify(o)).digest('hex').slice(0, 16); // ca în voci-lectie.mjs
const exista = (f) => access(f).then(() => true, () => false);

const [comanda, ...rest] = process.argv.slice(2);
const a = argumente(rest);
const pozitionale = rest.filter((x, i, l) => !x.startsWith('--') && !(l[i - 1] || '').startsWith('--'));

if (comanda === 'colecteaza') {
  const [sectiune, iesire] = pozitionale;
  const C = new Colectie();
  if (sectiune === 'muzeu') await colecteazaMuzeu(C);
  else if (sectiune === 'stiai') colecteazaStiai(C);
  else if (sectiune === 'aplicatie') colecteazaAplicatie(C);
  else if (sectiune === 'sah') await colecteazaSah(C);
  else if (sectiune === 'povesti') colecteazaPovesti(C);
  else if (sectiune === 'povesti-5-6') await colecteazaPovesti56(C);
  else if (sectiune === 'adevarate') colecteazaAdevarate(C, { clase: a.clase ? String(a.clase).split(',').map(Number) : null });
  else if (sectiune === 'scriem') colecteazaScriem(C);
  else if (sectiune === 'clipuri') await colecteazaClipuri(C);
  else if (sectiune === 'tutoriale') await colecteazaTutoriale(C);
  else if (sectiune === 'sudoku') await colecteazaSudoku(C);
  else if (sectiune === 'kooliland') await colecteazaKooliland(C);
  else if (sectiune === 'integrame') await colecteazaIntegrame(C, { definitii: !!a.definitii, clase: a.clase && a.clase !== true ? String(a.clase).split(',') : null });
  else if (sectiune === 'codare') await colecteazaCodare(C);
  else if (sectiune === 'tabla') await colecteazaTabla(C);
  else if (sectiune === 'ghicitori') await colecteazaGhicitori(C, { toate: !!a.ghicitori, niveluri: a.niveluri && a.niveluri !== true ? String(a.niveluri).split(',') : null });
  else if (sectiune === 'cercetas') await colecteazaCercetas(C);
  else if (sectiune === 'benzi') await colecteazaBenzi(C, { volume: a.volume ? String(a.volume).split(',').map(Number) : null });
  else if (sectiune === 'banci') colecteazaBanci(C, { clase: a.clase ? String(a.clase).split(',').map(Number) : null, niveluri: a.niveluri ? String(a.niveluri).split(',') : undefined });
  else if (sectiune === 'rezerva') colecteazaRezerva(C, { clase: a.clase ? String(a.clase).split(',').map(Number) : null });
  else if (sectiune === 'intrebari')
    colecteazaIntrebari(C, {
      clase: a.clase ? String(a.clase).split(',').map(Number) : null,
      n: Number(a.n) || 40,
      materii: a.materii ? String(a.materii).split(',') : null,
      faraMaterii: a['fara-materii'] ? String(a['fara-materii']).split(',') : null,
    });
  else throw new Error('secțiune necunoscută: ' + sectiune);
  const l = C.lista;
  await writeFile(iesire, JSON.stringify(l) + '\n');
  console.log(`${l.length} propoziții, ${l.reduce((s, p) => s + p.text.length, 0)} caractere → ${iesire}`);
} else if (comanda === 'aplica') {
  const din = a.din;
  const BAZA = a.tinta ? path.resolve(a.tinta) : path.join(RADACINA, 'public/audio/kooli/texte');
  // propozițiile cu litere deja refăcute cu numele românesc al literei (ca să nu le mai cerem a doua oară)
  const FIS_REFACUTE = path.join(RADACINA, 'scripts/voci-litere-refacute.json');
  const refacute = new Set(await readFile(FIS_REFACUTE, 'utf8').then(JSON.parse, () => []));
  const lipsa = new Map();
  let puse = 0;
  let gata = 0;
  // --refa <chei.json>: propozițiile (cheile fișierelor) de reînregistrat cu limba fixată pe română (corectura din 31.12)
  const refa = a.refa ? new Set(JSON.parse(await readFile(a.refa, 'utf8'))) : null;
  for (const f of pozitionale)
    for (const p of JSON.parse(await readFile(f, 'utf8'))) {
      const j = job(p);
      if (!/[\p{L}\p{N}]/u.test(j.text)) continue;
      const k = await cheieText(p.limba, p.text);
      const tinta = path.join(BAZA, p.voce || VOCE, k.slice(0, 2), `${k}.mp3`);
      const c = cheieMcp(j);
      const sursa = path.join(din, `${c}.mp3`);
      // literele rostite românește („bâ”, „pâ”): fișierul vechi, făcut cu litera citită de voce, se înlocuiește
      // când există vocea nouă; cu --litere, cele încă nerefăcute intră în lista de generat
      const cuLitere = p.limba === 'ro' && litereRo(p.text) !== p.text;
      if (await exista(tinta) && refa && refa.has(k)) {
        if (await exista(sursa)) {
          await pune(sursa, tinta);
          puse++;
        } else lipsa.set(c, { cheie: c, ...j });
        continue;
      }
      if (await exista(tinta)) {
        if (cuLitere && !refacute.has(k)) {
          if (await exista(sursa)) {
            await pune(sursa, tinta);
            refacute.add(k);
            puse++;
            continue;
          }
          if (a.litere) lipsa.set(c, { cheie: c, ...j });
        }
        gata++;
        continue;
      }
      if (await exista(sursa)) {
        await mkdir(path.dirname(tinta), { recursive: true });
        await pune(sursa, tinta);
        puse++;
      } else lipsa.set(c, { cheie: c, ...j });
    }
  if (!a.tinta) await writeFile(FIS_REFACUTE, JSON.stringify([...refacute].sort(), null, 0) + '\n');
  const l = [...lipsa.values()];
  if (a.lista) await writeFile(a.lista, JSON.stringify(l) + '\n');
  const car = l.reduce((s, j) => s + j.text.length, 0);
  console.log(`gata înainte: ${gata}, puse acum: ${puse}, lipsesc: ${l.length} (${car} caractere, ~${Math.round(car * 0.46)} credite)`);
  if (puse) {
    // indexul vocilor (chei.bin), ca jocurile să știe de fișierele noi
    const { execFileSync } = await import('node:child_process');
    execFileSync(process.execPath, [path.join(RADACINA, 'scripts/voci-index.mjs')], { stdio: 'inherit' });
  }
} else {
  console.log('Comenzi: colecteaza <muzeu|stiai|intrebari> <iesire.json> | aplica <colectie.json>... --din <dosar> --lista <lipsa.json>');
}
