'use strict';
// 📚 Ce conține platforma, numărat din datele reale (nu scris de mână), pentru Kooli, asistentul adulților:
// lecțiile din programă (pe clase, discipline, unități și variante), lecțiile animate, banca de întrebări,
// jocurile de la clasă și de acasă, poveștile, cărțile, benzile desenate, muzeul, meseriile, șahul și celelalte.
// Se calculează o singură dată (la prima întrebare) și se ține în memorie. Doar conținutul platformei:
// nimic despre utilizatori, copii sau școli.
//  - rezumat(): textul scurt cu cifrele, pus în promptul de sistem (stabil: se refolosește din cache);
//  - unelte + executa(): detaliile (titluri, liste), cerute de model cu tool use;
//  - raspunsNumar(): răspunsul fără AI la întrebările simple „câte … sunt?”.
const fs = require('node:fs');
const path = require('node:path');

const RAD = path.join(__dirname, '..');
const PUB = path.join(RAD, 'public');
const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const CLASE = ['clasa pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];
const numeClasa = (c) => CLASE[c] ?? `clasa ${c}`;
const CLASE_SCURT = ['CP', 'I', 'II', 'III', 'IV'];
const plural = (n, unu, multe) => (n === 1 ? `1 ${unu}` : `${n}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} ${multe}`);

/** Un modul ESM .js din public/ (fără importuri relative): citit ca text și importat. .mjs: importat direct. */
async function esm(rel) {
  const f = path.join(PUB, rel);
  if (f.endsWith('.mjs')) return import(require('node:url').pathToFileURL(f).href);
  return import(`data:text/javascript;base64,${Buffer.from(fs.readFileSync(f, 'utf8')).toString('base64')}`);
}
const json = (rel) => JSON.parse(fs.readFileSync(path.join(RAD, rel), 'utf8'));

// ---------- lecțiile ----------
// cuvinte în plus după care se găsește o disciplină (din întrebările oamenilor: „mate”, „engleză”, „sport”)
const ALIAS = {
  matematica: 'mate matematica mem explorarea mediului', romana: 'romana limba romana comunicare literatura citire scriere',
  'limba-moderna': 'engleza limba moderna straina', stiinte: 'stiinte natura explorare', istorie: 'istorie', geografie: 'geografie',
  civica: 'civica educatie civica', dezvoltare: 'dezvoltare personala', arte: 'arte vizuale abilitati practice desen lucru manual',
  muzica: 'muzica miscare', 'educatie-fizica': 'educatie fizica sport', 'joc-miscare': 'joc si miscare sport',
};
const cheiCuvinte = (s) => fara(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 3).map((w) => w.slice(0, 5));
/** Se potrivește textul cerut (de ex. „matematică”) cu acest șir? Toate cuvintele cerute trebuie să apară. */
function sePotriveste(cerut, ...unde) {
  const q = cheiCuvinte(cerut).filter((w) => !['clasa', 'lecti', 'limba'].includes(w) || cheiCuvinte(cerut).length === 1);
  if (!q.length) return true;
  const t = new Set(cheiCuvinte(unde.join(' ')));
  return q.every((w) => t.has(w));
}

const ORDINE = ['romana', 'matematica', 'stiinte', 'istorie', 'geografie', 'civica', 'limba-moderna', 'dezvoltare', 'arte', 'muzica', 'educatie-fizica', 'joc-miscare'];
async function lectii() {
  const LA = require('./lectii-animate');
  await LA.incarca();
  const animate = LA.toate().map((l) => ({
    id: l.id, titlu: l.titlu, clasa: l.clasa, materie: l.materie, numeMaterie: LA.materie(l.materie),
    aprofundata: LA.areComplet(l.id), completa: LA.areIntegral(l.id), programa: l.programa || [],
  }));
  const pe = new Map(); // lecția din programă → lecțiile animate care o acoperă
  for (const a of animate) for (const p of a.programa) (pe.get(p) || pe.set(p, []).get(p)).push(a);
  const discipline = [];
  for (const dir of ['curriculum/programe', 'curriculum/optionale']) {
    for (const f of fs.readdirSync(path.join(RAD, dir)).filter((x) => x.endsWith('.json')).sort()) {
      const p = json(`${dir}/${f}`);
      const d = {
        clasa: Number(p.clasa), clase: p.clase || null, materie: p.materie, disciplina: p.disciplina, tip: p.tip, ore: p.ore_pe_saptamana,
        unitati: p.unitati.map((u) => ({
          titlu: u.titlu,
          lectii: u.lectii.map((l) => {
            const an = pe.get(l.id) || [];
            let n = { usor: 0, normal: 0, greu: 0 };
            try {
              const b = json(`public/intrebari/${l.id}.json`);
              n = { usor: b.usor?.length || 0, normal: b.normal?.length || 0, greu: b.greu?.length || 0 };
            } catch {
              /* lecție fără bancă de întrebări */
            }
            return { id: l.id, titlu: l.titlu, animata: an.length > 0, aprofundata: an.some((a) => a.aprofundata), completa: an.some((a) => a.completa), intrebari: n };
          }),
        })),
      };
      d.lectii = d.unitati.flatMap((u) => u.lectii);
      discipline.push(d);
    }
  }
  const loc = (m) => (ORDINE.indexOf(m) + 1 || 99);
  discipline.sort((a, b) => a.clasa - b.clasa || (a.tip === b.tip ? loc(a.materie) - loc(b.materie) : a.tip === 'trunchi comun' ? -1 : 1));
  return { animate, discipline };
}

// ---------- jocurile ----------
function jocuri() {
  const { GAMES } = require('./games');
  const cufar = require('./cufar');
  const descopera = new Map(cufar.DESCOPERIRI.map(([n, id]) => [id, n]));
  const deschidere = (id) => cufar.START.includes(id) ? 'deschis de la început' : descopera.has(id) ? `se descoperă singur după ${plural(descopera.get(id), 'lecție terminată', 'lecții terminate')}` : cufar.CU_CHEI.includes(id) ? `îl alege copilul din Cufărul cu jocuri, cu 🔑 chei (la fiecare ${cufar.COST} chei, un joc)` : null;
  const MODURI = { singur: 'singur', kooli: 'cu Kooli', familie: 'cu familia pe același telefon', online: 'online cu un prieten' };
  const scoala = GAMES.map((g) => ({
    id: g.id, titlu: g.title, icon: g.icon, descriere: g.description, mod: g.mode === 'clasa' ? 'toată clasa' : 'doi elevi sau două echipe (duel)',
    materii: g.subjects, clase: g.grades, acasa: (g.acasa || []).map((m) => MODURI[m] || m), deschidereAcasa: g.acasa ? deschidere(g.id) : null,
  }));
  // butoanele de pe ecranul copilului, din aplicația de acasă (citite din public/js/familie.js, ca să fie cele reale)
  const src = fs.readFileSync(path.join(PUB, 'js', 'familie.js'), 'utf8');
  const i = src.indexOf('function jocuriCard(');
  const corp = i < 0 ? '' : src.slice(i, src.indexOf('\n}\n', i));
  const acasa = [];
  for (const bucata of corp.split("class: 'f-joc ").slice(1)) {
    const id = bucata.match(/^([\w-]+)'/)?.[1];
    const titlu = bucata.match(/h\('b', \{\}, '([^']+)'\)/)?.[1];
    if (!id || !titlu || acasa.some((x) => x.id === id)) continue;
    const sub = bucata.match(/h\('small', \{\}, '([^']+)'\)/)?.[1] || null;
    acasa.push({ id, icon: bucata.match(/h\('span', \{ class: 'ic' \}, '([^']+)'\)/)?.[1] || '', titlu, descriere: sub, deschidere: cufar.APP[id] ? deschidere(id) : 'mereu deschis' });
  }
  return { scoala, acasa, cufar: { start: cufar.START, cost: cufar.COST } };
}

// ---------- celelalte (povești, cărți, muzeu, meserii, șah…) ----------
async function continut() {
  const out = {};
  const incearca = async (cheie, f) => {
    try {
      out[cheie] = await f();
    } catch (e) {
      console.error(`Catalogul lui Kooli: „${cheie}” nu s-a putut citi:`, e.message);
    }
  };
  await incearca('noapte', async () => {
    const { NOAPTE } = await esm('js/noapte/index.js');
    const { POVESTI_NOAPTE } = await esm('js/povesti-noapte.js');
    const pe = [0, 1, 2, 3, 4].map((c) => NOAPTE.filter((p) => p.id.startsWith(`n${c}-`)).map((p) => ({ titlu: p.titlu, minute: p.minute })));
    return { pe, scurte: POVESTI_NOAPTE.map((p) => ({ titlu: p.titlu, minute: p.minute })), maxPeNoapte: require('./setari-copil').POVESTI_NOAPTE };
  });
  await incearca('carti', async () => {
    const { POVESTI } = await esm('js/povesti-date.js');
    const DIF = { usor: 'ușor', normal: 'normal', greu: 'greu', ascultare: 'de ascultat' };
    const lista = [];
    for (const f of fs.readdirSync(path.join(PUB, 'js', 'carti')).filter((x) => /^c\d-\w+\.js$/.test(x)).sort()) {
      const [, c, d] = f.match(/^c(\d)-(\w+)\.js$/);
      for (const x of (await esm(`js/carti/${f}`)).default) lista.push({ titlu: x.t, clasa: Number(c), nivel: DIF[d] || d, intrebari: x.q?.length || 0 });
    }
    for (const p of POVESTI) lista.push({ titlu: p.titlu, clasa: p.clasa, nivel: 'de la început', intrebari: p.intrebari.length });
    return lista;
  });
  await incearca('benzi', async () => {
    const b = await esm('js/benzi/index.js');
    const volume = [];
    for (const v of b.VOLUME) {
      let ep = [];
      try {
        ep = (await esm(`js/benzi/${v.f}.js`)).default.map((e) => e.titlu);
      } catch {}
      volume.push({ nr: v.nr, clasa: v.clasa, titlu: v.titlu, descriere: v.desc, episoade: ep });
    }
    return { volume, episoadePeVolum: b.EPISOADE };
  });
  await incearca('muzeu', () => {
    const { SALI } = require('./muzeu');
    return SALI.map((s) => {
      const d = json(`public/js/${s.fisier}`);
      const ex = s.id === 'dinozauri' ? d.specii : d.exponate;
      return { nume: s.nume, icon: s.icon, exponate: ex.map((x) => x.nume || x.name || x.id) };
    });
  });
  await incearca('meserii', () => {
    const M = require('./meserii');
    return { lista: M.MESERII.map((m) => `${m.icon} ${m.nume}`), niveluri: M.NR_NIVELE, trepte: M.TREPTE.map((t) => t.nume || t.id) };
  });
  await incearca('sah', async () => {
    const S = await esm('js/sah-scoala.mjs');
    const P = await esm('js/sah-probleme.mjs');
    const lectii = Array.isArray(S.LECTII) ? S.LECTII : Object.values(S.LECTII || {});
    return { lectii: lectii.map((l) => l.titlu).filter(Boolean), trepte: (S.TREPTE || []).map((t) => t.nume || t.titlu || t.id), probleme: P.NIVELURI.map((n, k) => ({ titlu: n.titlu, centura: n.treapta, nr: P.PROBLEME[k]?.length || 0 })) };
  });
  await incearca('texte', async () => {
    const pe = [];
    for (let c = 0; c <= 4; c++) pe.push((await esm(`js/texte-functionale/c${c}.js`)).default.map((t) => t.titlu));
    return pe;
  });
  await incearca('stiai', () => {
    const { catalog } = require('./catalog');
    const C = catalog();
    const pe = [0, 1, 2, 3, 4].map(() => ({ teme: [], fapte: 0 }));
    for (const [id, s] of Object.entries(C.stiai)) {
      const l = C.lectie(id);
      const c = l?.grade ?? Number(id[0]);
      if (!pe[c]) continue;
      pe[c].teme.push(l?.titlu || id);
      pe[c].fapte += s.fapte?.length || 0;
    }
    return pe;
  });
  await incearca('limbi', () => {
    const { catalog } = require('./catalog');
    const C = catalog();
    const out = {};
    for (const l of C.lectii.values()) if (['franceza', 'germana', 'spaniola', 'italiana', 'engleza'].includes(l.subject)) (out[l.materie] ||= new Set()).add(l.titlu);
    return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v]]));
  });
  await incearca('planse', () => json('public/games/shared/planse/index.json').categorii.map((c) => ({ nume: c.nume, planse: c.planse.length })));
  await incearca('abtibilduri', () => {
    const st = require('./stickers');
    const al = require('./album-copil');
    return { colectii: st.PAGES.map((p) => ({ titlu: p.title, nr: p.stickers.length })), dinJocuri: al.JOCURI.length };
  });
  await incearca('sporturi', () => require('./sporturi-date').SPORTURI.map((s) => s.nume));
  await incearca('oras', () => {
    const o = require('./oras');
    return { cartiere: o.CARTIERE.map((c) => c.nume), cladiri: o.CLADIRI.length, meserii: o.MESERII_ORAS.length, vehicule: o.VEHICULE.map((v) => v.nume), case: o.Case.PERSONAJE.map((p) => `${p.nume} (${p.despre})`) };
  });
  await incearca('animale', () => require('./animale').SPECII.map((s) => s.nume));
  await incearca('gradina', async () => (await esm('js/gradina-date.mjs')).PLANTE.map((p) => p.nume || p.id));
  await incearca('culori', async () => (await esm('js/culori-date.mjs')).LUMI.map((l) => l.nume || l.id));
  await incearca('magazin', () => require('./magazin').TEME.map((t) => t.nume));
  await incearca('mascote', async () => {
    const { MASCOTA, NUME_MASCOTA } = await esm('js/mascote.js');
    const { NUME_MATERII } = await esm('js/materii-nume.js');
    const pe = {};
    for (const [m, k] of Object.entries(MASCOTA)) if (NUME_MATERII[m]) (pe[NUME_MASCOTA[k] || k] ||= []).push(NUME_MATERII[m]);
    return pe;
  });
  return out;
}

// ---------- detaliile secțiunilor (regulile scrise în codul aplicației) ----------
/** O constantă `const NUME = { … }` (sau `[ … ]`) dintr-un fișier al nostru, evaluată (ca la manual). */
function constanta(rel, nume) {
  const src = fs.readFileSync(path.join(RAD, rel), 'utf8');
  const i = src.search(new RegExp(`\\bconst ${nume} = [{[]`));
  if (i < 0) throw new Error(`${nume} lipsește din ${rel}`);
  const start = src.indexOf('=', i) + 1;
  let adanc = 0;
  for (let k = start; k < src.length; k++) {
    const ch = src[k];
    if (ch === '{' || ch === '[') adanc++;
    else if ((ch === '}' || ch === ']') && --adanc === 0) return new Function(`return (${src.slice(start, k + 1)});`)();
  }
  throw new Error(`${nume} neînchis în ${rel}`);
}
/** Textul unei pagini, din șirurile funcției care o desenează (titlurile de card devin titluri). */
function textPagina(rel, functie) {
  const src = fs.readFileSync(path.join(PUB, rel), 'utf8');
  const i = src.indexOf(`function ${functie}(`);
  if (i < 0) return '';
  const corp = src.slice(i, src.indexOf('\n}\n', i))
    .replace(/\{\s*class:\s*'[^']*'\s*\}/g, '')
    .replace(/\bh\('\w+'/g, 'h(')
    .replace(/card\('((?:[^'\\]|\\.)*)'/g, (_, t) => `'\u0001${t}'`);
  let out = '';
  for (const [, t0] of corp.matchAll(/'((?:[^'\\]|\\.)*)'/g)) {
    const t = t0.replace(/\\'/g, "'");
    if (t.startsWith('\u0001')) out += `\n${t.slice(1)}: `;
    else out += (!out || /[\s(]$/.test(out) ? '' : ' ') + t;
  }
  return out.replace(/ {2,}/g, ' ').trim();
}
function sectiuni() {
  const r = [];
  try {
    const IR = require('./remediere');
    const dom = Object.entries(IR.DOMENII).map(([m, l]) => `${IR.NUME_MATERIE[m]}: ${l.map(([, n, ic, p]) => `${ic} ${n} (pondere ${p})`).join(', ')}`).join('; ');
    r.push(`Învățarea remedială (ÎR): evaluarea și grupele sunt pe ${Object.values(IR.NUME_MATERIE).join(' și ')}. Domeniile urmărite: ${dom}. O competență e „${IR.STARI.formata}” de la ${IR.PRAG_FORMAT}% răspunsuri corecte, „${IR.STARI.in_curs}” între ${IR.PRAG_IN_CURS}% și ${IR.PRAG_FORMAT - 1}%, „${IR.STARI.neformata}” sub ${IR.PRAG_IN_CURS}%. Obiectivele propuse în PII pe domenii: ${Object.entries(IR.OBIECTIV).map(([k, t]) => `${IR.DOMENIU[k]?.nume || k}: ${t}`).join(' ')} Activitățile propuse în PII: ${IR.ACTIVITATI}`);
  } catch (e) {
    console.error('Catalogul lui Kooli: ÎR:', e.message);
  }
  try {
    const REP = constanta('server/routes/literatie.js', 'REPERE');
    const acur = fs.readFileSync(path.join(RAD, 'server/routes/literatie.js'), 'utf8').match(/const ACURATETE_BUNA = (\d+)/)?.[1];
    r.push(`Literație, citirea fluentă: reperele orientative (cuvinte citite corect pe minut, spre finalul anului; nu sunt norme oficiale): ${Object.entries(REP).map(([c, [a, b]]) => `${numeClasa(Number(c))} ${a}–${b}`).join(', ')}.${acur ? ` Un text e potrivit pentru citit singur de la ${acur}% acuratețe (sub 90% e prea greu).` : ''}`);
  } catch (e) {
    console.error('Catalogul lui Kooli: literație:', e.message);
  }
  try {
    const rol = constanta('server/routes/primii.js', 'ROLURI');
    const cheie = constanta('server/routes/primii.js', 'DOCUMENTE_CHEIE');
    const cat = constanta('server/routes/primii.js', 'ALTE_CATEGORII');
    const tag = constanta('server/routes/primii.js', 'TAGURI');
    r.push(`PRIMII: rolurile din echipa de proiect (${Object.keys(rol).length}): ${Object.values(rol).join('; ')}. Tipurile (tag-urile) activităților: ${Object.values(tag).join('; ')}. Documentele proiectului: în 🎯 PRIMII → fila „📁 Documentele proiectului” (la secretariat, contabilitate și personalul de proiect: meniul „📁 Documentele proiectului”). Sus, documentele de bază, fiecare cu locul lui (încărcat sau „încă neîncărcat”, cu butonul de încărcare): ${cheie.map((d) => `${d.titlu} (${d.ce})`).join('; ')}. Dedesubt, celelalte documente, pe categorii: ${Object.values(cat).join('; ')}. Fila „🤖 Documente generate”: școala trimite modelul (draftul) unui document de care are nevoie și scrie ce trebuie să conțină; echipa sKOOLplay îl pregătește pe baza documentelor proiectului și îl încarcă înapoi (stările: Trimis, În lucru, Gata, cu „⬇️ Descărcați documentul gata”). Generarea automată cu inteligență artificială nu este încă pornită pentru școli.`);
  } catch (e) {
    console.error('Catalogul lui Kooli: PRIMII:', e.message);
  }
  const despre = textPagina('js/views/primii.js', 'despre');
  if (despre) r.push(`PRIMII, fila „📘 Despre finanțare” (textul din aplicație):\n${despre}`);
  return r;
}

// ---------- construirea ----------
let gata = null;
let CAT = null;
/** Catalogul, calculat o singură dată. */
function construieste() {
  gata ||= (async () => {
    const t0 = Date.now();
    const [L, C] = [await lectii(), await continut()];
    CAT = { ...L, jocuri: jocuri(), ...C, sectiuni: sectiuni() };
    CAT.rezumat = rezumat(CAT);
    if (process.env.NODE_ENV !== 'test') console.log(`Catalogul lui Kooli: gata în ${Date.now() - t0} ms.`);
    return CAT;
  })().catch((e) => {
    gata = null;
    throw e;
  });
  return gata;
}
/** Catalogul, dacă e deja calculat (altfel îl pornește și întoarce null). */
function dacaGata() {
  if (!CAT) construieste().catch(() => {});
  return CAT;
}

const sumaIntrebari = (ls) => ls.reduce((s, l) => s + l.intrebari.usor + l.intrebari.normal + l.intrebari.greu, 0);
const nr = (n) => n.toLocaleString('ro-RO');
/** Numărul cu „de” când româna îl cere: „46 de lecții”, dar „12 lecții”. */
const nde = (n) => `${nr(n)}${n % 100 >= 20 || (n && n % 100 === 0) ? ' de' : ''}`;
function variante(ls) {
  const ap = ls.filter((l) => l.aprofundata).length;
  const co = ls.filter((l) => l.completa).length;
  return [ap ? `${ap} cu varianta Aprofundată` : '', co ? `${co} și cu Completă` : ''].filter(Boolean).join(', ');
}
const ore = (n) => (n ? `, ${n} ${n === 1 ? 'oră' : 'ore'}/săpt.` : '');
const claseDisc = (d) => (d.clase ? d.clase.map((c) => CLASE_SCURT[c]).join('–').replace(/^(\w+)–.*–(\w+)$/, '$1–$2') : CLASE_SCURT[d.clasa]);

/** Textul scurt cu cifrele (în promptul de sistem). */
function rezumat(K) {
  const r = [];
  const trunchi = K.discipline.filter((d) => d.tip === 'trunchi comun');
  const opt = K.discipline.filter((d) => d.tip !== 'trunchi comun');
  const totP = K.discipline.reduce((s, d) => s + d.lectii.length, 0);
  const cuAn = K.discipline.reduce((s, d) => s + d.lectii.filter((l) => l.animata).length, 0);
  r.push('# Ce conține platforma (cifre exacte, numărate din datele platformei)');
  r.push('Folosește aceste cifre când cineva întreabă „câte…”. Pentru titluri, liste sau detalii pe o clasă ori o materie, folosește uneltele (cauta_lectii, statistici_intrebari, lista_jocuri, lista_continut). Nu inventa și nu număra din memorie.');
  r.push(`\n## Lecțiile din programa școlară (curriculum/programe și opționale)\nÎn total ${nr(totP)} de lecții din programă (trunchi comun și opționale), ${nr(cuAn)} dintre ele cu lecție animată. „Lecție” înseamnă o lecție din programa oficială; fiecare are lecția animată (Modul Predare la clasă, iar acasă pe drumul copilului) și exercițiile ei. Variantele lecției animate: De bază (scurtă), 🚀 Aprofundată (pe larg, cu întrebări simple și mai grele) și, la clasa a IV-a, 📚 Completă (toată lecția de la școală, cu Fișa lecției).`);
  for (let c = 0; c <= 4; c++) {
    const ds = trunchi.filter((d) => d.clasa === c);
    const tot = ds.reduce((s, d) => s + d.lectii.length, 0);
    r.push(`${numeClasa(c)[0].toUpperCase()}${numeClasa(c).slice(1)}, trunchi comun (${nde(tot)} lecții): ${ds.map((d) => `${d.disciplina} ${nde(d.lectii.length)} lecții în ${d.unitati.length} unități${ore(d.ore)}${variante(d.lectii) ? ` (${variante(d.lectii)})` : ''}`).join('; ')}.`);
  }
  r.push(`Opționale (${opt.length} programe, ${opt.reduce((s, d) => s + d.lectii.length, 0)} lecții): ${opt.map((d) => `${d.disciplina} (${claseDisc(d)}) ${d.lectii.length}`).join('; ')}.`);
  r.push('La clasele CP–II, „Matematică și explorarea mediului” cuprinde și lecțiile de științe (explorarea mediului). Limba modernă: engleza. Pe drumul copilului de acasă nu sunt lecțiile de educație fizică și de „Joc și mișcare”; la clasa pregătitoare drumul e făcut din lecțiile animate.');
  // lecțiile animate
  const A = K.animate;
  const peClase = [0, 1, 2, 3, 4].map((c) => A.filter((a) => a.clasa === c));
  r.push(`\n## Lecțiile animate (🎬, Modul Predare pe tablă și acasă)\n${nr(A.length)} de lecții animate: ${peClase.map((ls, c) => `${CLASE_SCURT[c]} ${ls.length}`).join(', ')}. ${A.filter((a) => a.aprofundata).length} au și varianta 🚀 Aprofundată, iar ${A.filter((a) => a.completa).length} (clasa a IV-a) și varianta 📚 Completă. Fiecare e predată de mascota materiei, cu vocea ei.`);
  for (let c = 0; c <= 4; c++) {
    const pe = new Map();
    for (const a of peClase[c]) pe.set(a.numeMaterie, (pe.get(a.numeMaterie) || 0) + 1);
    r.push(`${CLASE_SCURT[c]}: ${[...pe].map(([m, n]) => `${m} ${n}`).join(', ')}.`);
  }
  const extra = A.filter((a) => !a.programa.length);
  if (extra.length) r.push(`În afara programei (extracurriculare, clasa a II-a): ${extra.map((a) => `${a.numeMaterie}: „${a.titlu}”`).join('; ')}.`);
  // întrebările
  const toate = K.discipline.flatMap((d) => d.lectii);
  const niv = (k) => toate.reduce((s, l) => s + l.intrebari[k], 0);
  r.push(`\n## Banca de întrebări (exercițiile de după lecții și din jocuri)\n${nr(sumaIntrebari(toate))} de întrebări pe lecțiile din programă: ${nr(niv('usor'))} ușoare, ${nr(niv('normal'))} normale, ${nr(niv('greu'))} grele. Pe clase: ${[0, 1, 2, 3, 4].map((c) => `${CLASE_SCURT[c]} ${nr(sumaIntrebari(K.discipline.filter((d) => d.clasa === c).flatMap((d) => d.lectii)))}`).join(', ')}. Pe fiecare clasă și materie: unealta statistici_intrebari. Separat, fiecare profesor își poate adăuga întrebările lui (❓ Întrebări), iar „✨ Generează cu AI” face ciorne de întrebări.`);
  // jocurile
  const J = K.jocuri;
  r.push(`\n## Jocurile la clasă (🎮 Jocuri, pe tablă): ${J.scoala.length}\n${J.scoala.map((g) => `${g.icon} ${g.titlu} (${g.mod === 'toată clasa' ? 'toată clasa' : 'duel'})`).join(', ')}. Toate folosesc banca de întrebări a lecțiilor alese. ${J.scoala.filter((g) => g.acasa.length).length} dintre ele se joacă și acasă, în aplicația familiei.`);
  r.push(`\n## Aplicația de acasă: ce găsește copilul pe ecran (${J.acasa.length} butoane)\n${J.acasa.map((g) => `${g.icon} ${g.titlu}${g.descriere ? ` („${g.descriere}”)` : ''}`).join(', ')}. Jocurile se deschid treptat (Cufărul cu jocuri): la început sunt deschise ${J.cufar.start.length}, altele se descoperă după lecții, iar restul le alege copilul cu chei. Detalii: unealta lista_jocuri.`);
  // conținutul
  const c = [];
  if (K.noapte) c.push(`🌙 Povești de noapte bună: ${K.noapte.pe.reduce((s, l) => s + l.length, 0) + K.noapte.scurte.length} (${K.noapte.pe.map((l, k) => `${CLASE_SCURT[k]} ${l.length}`).join(', ')}, plus ${K.noapte.scurte.length} scurte pentru CP și clasa I); cel mult ${K.noapte.maxPeNoapte} pe noapte.`);
  if (K.carti) c.push(`📚 Cărți de citit (Povești / „Citim cartea pe tablă”): ${K.carti.length} (${[0, 1, 2, 3, 4].map((k) => `${CLASE_SCURT[k]} ${K.carti.filter((x) => x.clasa === k).length}`).join(', ')}), pe niveluri ușor, normal, greu (la CP, de ascultat), fiecare cu întrebări de înțelegere.`);
  if (K.benzi) c.push(`⚡ Benzi desenate „Kooli Fulger”: ${K.benzi.volume.length} volume (câte unul pe clasă), ${K.benzi.volume.reduce((s, v) => s + v.episoade.length, 0)} de episoade; episod nou lunea.`);
  if (K.muzeu) c.push(`🏛️ Muzeul meu: ${K.muzeu.length} săli (${K.muzeu.map((s) => `${s.nume} ${s.exponate.length}`).join(', ')}), ${K.muzeu.reduce((s, x) => s + x.exponate.length, 0)} de exponate.`);
  if (K.meserii) c.push(`👷 De-a meseriile: ${K.meserii.lista.length} de meserii, fiecare cu ${K.meserii.niveluri} de niveluri, în ${K.meserii.trepte.length} trepte.`);
  if (K.sah) c.push(`♟️ Școala de șah (cu Poni): ${K.sah.lectii.length} lecții, ${K.sah.probleme.reduce((s, p) => s + p.nr, 0)} de probleme în ${K.sah.probleme.length} niveluri (centuri).`);
  if (K.texte) c.push(`📰 Texte din viața de zi cu zi (Literație): ${K.texte.reduce((s, l) => s + l.length, 0)} (${K.texte.map((l, k) => `${CLASE_SCURT[k]} ${l.length}`).join(', ')}).`);
  if (K.stiai) c.push(`💡 Știai că?: ${K.stiai.reduce((s, x) => s + x.teme.length, 0)} de teme, ${K.stiai.reduce((s, x) => s + x.fapte, 0)} de fapte (câte ${K.stiai[0].teme.length} teme pe clasă).`);
  if (K.limbi) c.push(`🌍 Limbi străine în jocuri: ${Object.entries(K.limbi).map(([k, v]) => `${k} (${v.length} teme)`).join(', ')}.`);
  if (K.planse) c.push(`🎨 Atelierul de pictură: ${K.planse.reduce((s, x) => s + x.planse, 0)} de planșe în ${K.planse.length} categorii.`);
  if (K.abtibilduri) c.push(`📒 Albumul meu: un abțibild pentru fiecare lecție din drum, ${K.abtibilduri.dinJocuri} abțibilduri din jocuri și ${K.abtibilduri.colectii.length} colecții tematice (${K.abtibilduri.colectii.reduce((s, x) => s + x.nr, 0)} de abțibilduri).`);
  if (K.sporturi) c.push(`🏅 Ești arbitru!: ${K.sporturi.length} sporturi (${K.sporturi.join(', ')}).`);
  if (K.oras) c.push(`🏙️ Orașul sKOOLplay (fostul „Orașul Isteț”): ${K.oras.cartiere.length} cartiere, ${K.oras.cladiri} de clădiri, ${K.oras.meserii} de meserii${K.oras.case ? `, ${K.oras.case.length} case ale personajelor pe Strada personajelor` : ''}.`);
  if (K.animale) c.push(`🥚 Animăluțele mele: ${K.animale.length} specii.`);
  if (K.gradina) c.push(`🌱 Grădina mea: ${K.gradina.length} de plante.`);
  if (K.culori) c.push(`💦 Bătălia Culorilor: ${K.culori.length} lumi.`);
  if (K.mascote) c.push(`🐾 Mascotele materiilor: ${Object.entries(K.mascote).map(([m, ls]) => `${m} (${ls.slice(0, 3).join(', ')}${ls.length > 3 ? '…' : ''})`).join('; ')}.`);
  r.push(`\n## Conținutul de acasă și de la clasă\n${c.join('\n')}`);
  if (K.sectiuni?.length) r.push(`\n## Detalii pe secțiuni (din regulile aplicației)\n${K.sectiuni.join('\n')}`);
  return r.join('\n');
}

// ---------- uneltele (tool use) ----------
const UNELTE = [
  {
    name: 'cauta_lectii',
    description: 'Caută lecțiile din programa școlară din platformă (CP–IV, trunchi comun și opționale): titlul, unitatea, disciplina, variantele lecției animate (De bază, Aprofundată, Completă) și câte întrebări are. Folosește-o când cineva vrea lista sau titlurile lecțiilor, lecțiile unei unități, sau dacă există o lecție despre un subiect. Fără niciun filtru întoarce rezumatul pe discipline.',
    input_schema: {
      type: 'object',
      properties: {
        clasa: { type: 'integer', minimum: 0, maximum: 4, description: '0 = clasa pregătitoare, 1–4 = clasele I–IV' },
        materie: { type: 'string', description: 'disciplina, de exemplu „matematică”, „limba română”, „științe”, „istorie”, „engleză”, „ora de fotbal”' },
        text: { type: 'string', description: 'cuvinte din titlul lecției sau al unității, de exemplu „fracții”, „Burebista”' },
        tip: { type: 'string', enum: ['trunchi comun', 'opțional'] },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'statistici_intrebari',
    description: 'Câte întrebări are banca de întrebări a platformei, pe clase și discipline, pe niveluri (ușor, normal, greu), și câte lecții au. Folosește-o la „câte întrebări / exerciții sunt la …”.',
    input_schema: {
      type: 'object',
      properties: { clasa: { type: 'integer', minimum: 0, maximum: 4 }, materie: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'lista_jocuri',
    description: 'Lista jocurilor: „scoala” = jocurile de pe tablă de la clasă (ce face fiecare, pentru câți, ce materii, dacă merge și acasă), „acasa” = tot ce găsește copilul în aplicația de acasă și cum se deschide fiecare joc (Cufărul cu jocuri).',
    input_schema: { type: 'object', properties: { unde: { type: 'string', enum: ['scoala', 'acasa'] } }, required: ['unde'], additionalProperties: false },
  },
  {
    name: 'lista_continut',
    description: 'Titlurile și detaliile din restul conținutului: povesti_noapte, carti, benzi (Kooli Fulger), muzeu, meserii, sah, texte_literatie (texte din viața de zi cu zi), stiai (Știai că?), limbi_straine, planse (atelierul de pictură), abtibilduri, sporturi, oras (Orașul sKOOLplay, cu casele personajelor), animale, gradina, culori (Bătălia Culorilor), magazin, mascote, lectii_extracurriculare.',
    input_schema: {
      type: 'object',
      properties: {
        ce: { type: 'string', enum: ['povesti_noapte', 'carti', 'benzi', 'muzeu', 'meserii', 'sah', 'texte_literatie', 'stiai', 'limbi_straine', 'planse', 'abtibilduri', 'sporturi', 'oras', 'animale', 'gradina', 'culori', 'magazin', 'mascote', 'lectii_extracurriculare'] },
        clasa: { type: 'integer', minimum: 0, maximum: 4, description: 'pentru povești, cărți, texte și Știai că?' },
      },
      required: ['ce'],
      additionalProperties: false,
    },
  },
];

const MAX_RANDURI = 80;
const taie = (linii) => (linii.length > MAX_RANDURI ? [...linii.slice(0, MAX_RANDURI), `… și încă ${linii.length - MAX_RANDURI}. Restrângeți căutarea (clasa, materia sau cuvinte din titlu).`] : linii);
const filtruDisc = (K, { clasa, materie, tip } = {}) =>
  K.discipline.filter((d) => (clasa == null || d.clasa === clasa || (d.clase || []).includes(clasa)) && (!tip || fara(d.tip) === fara(tip)) && (!materie || sePotriveste(materie, d.disciplina, d.materie, ALIAS[d.materie] || '')));
const varianteLectie = (l) => ['De bază', l.aprofundata && 'Aprofundată', l.completa && 'Completă'].filter(Boolean).join(' + ');

function cautaLectii(K, a = {}) {
  const ds = filtruDisc(K, a);
  if (!ds.length) {
    const an = K.animate.filter((x) => (a.clasa == null || x.clasa === a.clasa) && (!a.materie || sePotriveste(a.materie, x.numeMaterie, x.materie)) && (!a.text || sePotriveste(a.text, x.titlu)));
    if (an.length) return taie([`Nu e o disciplină separată în programă, dar sunt ${an.length} lecții animate potrivite:`, ...an.map((x) => `• ${CLASE_SCURT[x.clasa]} · ${x.numeMaterie}: ${x.titlu} (${varianteLectie(x)})`)]).join('\n');
    return 'Nu am găsit nicio disciplină sau lecție potrivită. Încercați fără filtru, ca să vedeți disciplinele.';
  }
  if (!a.text && (a.clasa == null || !a.materie) && ds.length > 3) {
    return ['Disciplinele găsite (pentru titluri, cereți o clasă și o materie):', ...ds.map((d) => `• ${numeClasa(d.clasa)}${d.clase ? ` (clasele ${claseDisc(d)})` : ''} · ${d.disciplina} (${d.tip}): ${d.lectii.length} lecții în ${d.unitati.length} unități${ore(d.ore)}; ${variante(d.lectii) || 'doar De bază'}; ${nr(sumaIntrebari(d.lectii))} întrebări`)].join('\n');
  }
  const linii = [];
  let n = 0;
  for (const d of ds) {
    const unitati = d.unitati.map((u) => ({ ...u, lectii: u.lectii.filter((l) => !a.text || sePotriveste(a.text, l.titlu, u.titlu)) })).filter((u) => u.lectii.length);
    if (!unitati.length) continue;
    linii.push(`${numeClasa(d.clasa)} · ${d.disciplina} (${d.tip}, ${d.lectii.length} lecții în total${ore(d.ore)}):`);
    for (const u of unitati) {
      linii.push(`  Unitatea „${u.titlu}”:`);
      for (const l of u.lectii) n++, linii.push(`   • ${l.titlu} [${varianteLectie(l)}; ${l.intrebari.usor + l.intrebari.normal + l.intrebari.greu} întrebări]`);
    }
  }
  return n ? [`${n} lecții găsite.`, ...taie(linii)].join('\n') : 'Nicio lecție nu are aceste cuvinte în titlu. Încercați alte cuvinte sau fără „text”.';
}

function statisticiIntrebari(K, a = {}) {
  const ds = filtruDisc(K, a);
  if (!ds.length) return 'Nu am găsit disciplina. Încercați fără materie.';
  const niv = (ls, k) => ls.reduce((s, l) => s + l.intrebari[k], 0);
  const linii = ds.map((d) => `• ${claseDisc(d)} · ${d.disciplina}${d.tip === 'trunchi comun' ? '' : ' (opțional)'}: ${nr(sumaIntrebari(d.lectii))} întrebări la ${d.lectii.length} lecții (ușor ${nr(niv(d.lectii, 'usor'))}, normal ${nr(niv(d.lectii, 'normal'))}, greu ${nr(niv(d.lectii, 'greu'))})`);
  const toate = ds.flatMap((d) => d.lectii);
  return [`Total: ${nr(sumaIntrebari(toate))} întrebări la ${toate.length} lecții.`, ...linii].join('\n');
}

function listaJocuri(K, { unde } = {}) {
  const J = K.jocuri;
  if (unde === 'acasa') {
    const clasa = J.scoala.filter((g) => g.acasa.length);
    return [
      `Pe ecranul copilului (aplicația de acasă), ${J.acasa.length} butoane:`,
      ...J.acasa.map((g) => `• ${g.icon} ${g.titlu}${g.descriere ? `: ${g.descriere}` : ''} (${g.deschidere})`),
      `La „🎮 Hai la joacă”, jocurile clasei care merg și acasă (${clasa.length}):`,
      ...clasa.map((g) => `• ${g.icon} ${g.titlu}: ${g.acasa.join(', ')}; ${g.deschidereAcasa || 'mereu deschis'}`),
      `Cufărul cu jocuri: o cheie 🔑 pentru fiecare lecție terminată (două pentru o medalie din Marea provocare a săptămânii); la fiecare ${J.cufar.cost} chei copilul alege încă un joc. Părintele poate deschide toate jocurile din setările copilului.`,
    ].join('\n');
  }
  return [`Jocurile de la clasă (${J.scoala.length}), pe tablă, cu întrebările din lecțiile alese:`, ...J.scoala.map((g) => `• ${g.icon} ${g.titlu} (${g.mod}; ${g.materii.join(', ')}): ${g.descriere}${g.acasa.length ? ` Acasă: ${g.acasa.join(', ')}.` : ''}`)].join('\n');
}

function listaContinut(K, { ce, clasa } = {}) {
  const pe = (arr) => (clasa == null ? arr.map((l, k) => [k, l]) : [[clasa, arr[clasa] || []]]);
  switch (ce) {
    case 'povesti_noapte': {
      const N = K.noapte;
      if (!N) break;
      const linii = pe(N.pe).flatMap(([k, l]) => [`${numeClasa(k)} (${l.length}):`, ...l.map((p) => `  • ${p.titlu} (${p.minute} min)`)]);
      if (clasa == null || clasa <= 1) linii.push(`Scurte, pentru CP și clasa I (${N.scurte.length}):`, ...N.scurte.map((p) => `  • ${p.titlu}`));
      return taie(linii).join('\n');
    }
    case 'carti': {
      if (!K.carti) break;
      const ls = K.carti.filter((x) => clasa == null || x.clasa === clasa);
      return taie([`${ls.length} cărți${clasa == null ? '' : ` la ${numeClasa(clasa)}`}:`, ...ls.map((x) => `• ${CLASE_SCURT[x.clasa]} · ${x.titlu} (${x.nivel}, ${x.intrebari} întrebări)`)]).join('\n');
    }
    case 'benzi':
      if (!K.benzi) break;
      return K.benzi.volume.map((v) => `Volumul ${v.nr} (${numeClasa(v.clasa)}): „${v.titlu}”, ${v.descriere} Episoade: ${v.episoade.join('; ')}.`).join('\n');
    case 'muzeu':
      if (!K.muzeu) break;
      return K.muzeu.map((s) => `${s.icon} ${s.nume} (${s.exponate.length}): ${s.exponate.join(', ')}`).join('\n');
    case 'meserii':
      if (!K.meserii) break;
      return `${K.meserii.lista.length} meserii: ${K.meserii.lista.join(', ')}. Fiecare are ${K.meserii.niveluri} de niveluri, în trepte: ${K.meserii.trepte.join(', ')}.`;
    case 'sah':
      if (!K.sah) break;
      return [`Lecțiile Școlii de șah (${K.sah.lectii.length}): ${K.sah.lectii.join('; ')}.`, K.sah.trepte.length ? `Treptele: ${K.sah.trepte.join(', ')}.` : '', `Probleme: ${K.sah.probleme.map((p) => `${p.titlu} (centura ${p.centura}, ${p.nr})`).join('; ')}.`].filter(Boolean).join('\n');
    case 'texte_literatie':
      if (!K.texte) break;
      return pe(K.texte).map(([k, l]) => `${numeClasa(k)} (${l.length}): ${l.join('; ')}`).join('\n');
    case 'stiai':
      if (!K.stiai) break;
      return pe(K.stiai).map(([k, x]) => `${numeClasa(k)}: ${x.teme.length} teme, ${x.fapte} fapte: ${x.teme.join('; ')}`).join('\n');
    case 'limbi_straine':
      if (!K.limbi) break;
      return Object.entries(K.limbi).map(([k, v]) => `${k} (${v.length}): ${v.join('; ')}`).join('\n');
    case 'planse':
      if (!K.planse) break;
      return K.planse.map((p) => `${p.nume}: ${p.planse}`).join(', ');
    case 'abtibilduri':
      if (!K.abtibilduri) break;
      return `Colecțiile tematice: ${K.abtibilduri.colectii.map((x) => `${x.titlu} (${x.nr})`).join(', ')}. Din jocuri: ${K.abtibilduri.dinJocuri} abțibilduri. Plus câte unul pentru fiecare lecție din drum.`;
    case 'sporturi':
      if (K.sporturi) return K.sporturi.join(', ');
      break;
    case 'oras':
      if (K.oras) return `Cartiere: ${K.oras.cartiere.join(', ')}. ${K.oras.cladiri} clădiri, ${K.oras.meserii} meserii. Vehicule: ${K.oras.vehicule.join(', ')}.${K.oras.case ? ` Casele personajelor (Strada personajelor): ${K.oras.case.join(', ')}.` : ''}`;
      break;
    case 'animale':
      if (K.animale) return K.animale.join(', ');
      break;
    case 'gradina':
      if (K.gradina) return K.gradina.join(', ');
      break;
    case 'culori':
      if (K.culori) return K.culori.join(', ');
      break;
    case 'magazin':
      if (K.magazin) return `Magazinele: ${K.magazin.join(', ')}.`;
      break;
    case 'mascote':
      if (K.mascote) return Object.entries(K.mascote).map(([m, ls]) => `${m}: ${ls.join(', ')}`).join('\n');
      break;
    case 'lectii_extracurriculare': {
      const ls = K.animate.filter((x) => !x.programa.length);
      return ls.map((x) => `• ${numeClasa(x.clasa)} · ${x.numeMaterie}: ${x.titlu}`).join('\n') || 'Nu sunt.';
    }
    default:
      return `Nu știu ce este „${ce}”. Alegeți una dintre: ${UNELTE[3].input_schema.properties.ce.enum.join(', ')}.`;
  }
  return 'Datele acestea nu sunt disponibile acum.';
}

/** Rulează o unealtă cerută de model. Întoarce textul rezultatului (doar conținutul platformei). */
function executa(K, nume, intrare) {
  const a = intrare && typeof intrare === 'object' ? intrare : {};
  const clasa = Number.isInteger(a.clasa) && a.clasa >= 0 && a.clasa <= 4 ? a.clasa : undefined;
  const s = (v) => (typeof v === 'string' ? v.slice(0, 100) : undefined);
  if (nume === 'cauta_lectii') return cautaLectii(K, { clasa, materie: s(a.materie), text: s(a.text), tip: s(a.tip) });
  if (nume === 'statistici_intrebari') return statisticiIntrebari(K, { clasa, materie: s(a.materie) });
  if (nume === 'lista_jocuri') return listaJocuri(K, { unde: a.unde === 'acasa' ? 'acasa' : 'scoala' });
  if (nume === 'lista_continut') return listaContinut(K, { ce: s(a.ce), clasa });
  return `Unealta „${nume}” nu există.`;
}

// ---------- răspunsul fără AI la „câte … sunt?” ----------
// clasa din întrebare: „clasa a IV-a”, „clasa 4”, „a patra”, „clasa I”, „pregătitoare”, „CP”
const CLASA_DUPA = [[4, /^(a )?(iv|4|patra)\b/], [3, /^(a )?(iii|3|treia)\b/], [2, /^(a )?(ii|2|doua)\b/], [1, /^(i|1|intai)\b/], [0, /^(0|pregatitoare)\b/]];
function clasaDin(t) {
  if (/\b(pregatitoar\w*|cp)\b/.test(t)) return 0;
  const dupa = t.match(/\bclas[a-z]* (.{0,20})/)?.[1];
  if (dupa != null) for (const [k, re] of CLASA_DUPA) if (re.test(dupa)) return k;
  const a = t.match(/\ba (iv|4|patra|iii|3|treia|ii|2|doua)-?a\b/)?.[1];
  if (a) return { iv: 4, 4: 4, patra: 4, iii: 3, 3: 3, treia: 3, ii: 2, 2: 2, doua: 2 }[a];
  return undefined;
}
const MATERII_RE = [
  ['matematica', /\bmate\w*|\bmem\b/], ['romana', /\bromana\b|\bcomunicare in limba romana|\bliteratura/], ['stiinte', /\bstiint\w*|\bexplorare/],
  ['istorie', /\bistori\w*/], ['geografie', /\bgeografi\w*/], ['civica', /\bcivic\w*/], ['limba-moderna', /\bengleza\b|\blimba moderna/],
  ['dezvoltare', /\bdezvoltare personala/], ['arte', /\barte\b|\babilitati practice/], ['muzica', /\bmuzic\w*/], ['educatie-fizica', /\beducatie fizica\b/],
];

/** Un răspuns exact la întrebările simple „câte … sunt?” (fără AI), sau null. */
function raspunsNumar(intrebare, K) {
  if (!K) return null;
  const t = fara(intrebare).replace(/[^a-z0-9 -]+/g, ' ').replace(/\s+/g, ' ');
  if (!/\b(cate|cati|numarul|cat de multe)\b/.test(t)) return null;
  const clasa = clasaDin(t);
  const materie = MATERII_RE.find(([, re]) => re.test(t))?.[0];
  if (/\blecti/.test(t) && !/\bsah\b/.test(t)) {
    if (/\banimat/.test(t) && materie == null) {
      const ls = K.animate.filter((a) => clasa == null || a.clasa === clasa);
      const ap = ls.filter((a) => a.aprofundata).length;
      return `${clasa == null ? 'În platformă sunt' : `La ${numeClasa(clasa)} sunt`} ${nde(ls.length)} lecții animate; ${ap ? `${ap} au și varianta 🚀 Aprofundată` : 'variantele 🚀 Aprofundată sunt de la clasa a II-a în sus'}${ls.some((a) => a.completa) ? `, iar ${ls.filter((a) => a.completa).length} și varianta 📚 Completă` : ''}.`;
    }
    const ds = K.discipline.filter((d) => d.tip === 'trunchi comun' && (clasa == null || d.clasa === clasa) && (!materie || d.materie === materie));
    if (!ds.length && materie) {
      const an = K.animate.filter((a) => (clasa == null || a.clasa === clasa) && fara(a.materie).startsWith(materie.slice(0, 5)));
      if (an.length) return `${clasa == null ? 'În platformă' : `La ${numeClasa(clasa)}`} sunt ${an.length} lecții animate de ${an[0].numeMaterie} (fac parte din „Matematică și explorarea mediului” în programă).`;
      return null;
    }
    if (!ds.length) return null;
    if (ds.length === 1) {
      const d = ds[0];
      const v = variante(d.lectii);
      const an = d.lectii.filter((l) => l.animata).length;
      return `La ${numeClasa(d.clasa)}, ${d.disciplina} are ${nde(d.lectii.length)} lecții, în ${d.unitati.length} unități${d.ore ? ` (${d.ore} ${d.ore === 1 ? 'oră' : 'ore'} pe săptămână)` : ''}, ${an === d.lectii.length ? 'toate' : `${an} dintre ele`} cu lecție animată${v ? `: ${v}` : ''}. Banca de întrebări are ${nde(sumaIntrebari(d.lectii))} întrebări la aceste lecții.`;
    }
    const tot = ds.reduce((s, d) => s + d.lectii.length, 0);
    if (clasa != null) return `La ${numeClasa(clasa)} sunt ${nde(tot)} lecții din programă, la trunchiul comun: ${ds.map((d) => `${d.disciplina} ${d.lectii.length}`).join(', ')}. Pe lângă ele sunt lecțiile opționalelor.`;
    if (materie) return `${ds[0].disciplina}: ${ds.map((d) => `${CLASE_SCURT[d.clasa]} ${d.disciplina !== ds[0].disciplina ? `(${d.disciplina}) ` : ''}${d.lectii.length}`).join(', ')} lecții, în total ${tot}.`;
    const toate = K.discipline.reduce((s, d) => s + d.lectii.length, 0);
    return `În platformă sunt ${nde(toate)} lecții din programă (${nr(tot)} la trunchiul comun, restul la opționale), pe clase: ${[0, 1, 2, 3, 4].map((c) => `${CLASE_SCURT[c]} ${ds.filter((d) => d.clasa === c).reduce((s, d) => s + d.lectii.length, 0)}`).join(', ')}. Lecții animate: ${nr(K.animate.length)}.`;
  }
  if (/\b(intrebari|exercitii)\b/.test(t)) {
    const ds = K.discipline.filter((d) => (clasa == null || d.clasa === clasa) && (!materie || d.materie === materie));
    if (!ds.length) return null;
    const ls = ds.flatMap((d) => d.lectii);
    const unde = [clasa != null && `la ${numeClasa(clasa)}`, materie && `la ${ds[0].disciplina}`].filter(Boolean).join(', ');
    return `Banca de întrebări are ${nde(sumaIntrebari(ls))} întrebări${unde ? ` ${unde}` : ''} (${ls.length} lecții): ${nr(ls.reduce((s, l) => s + l.intrebari.usor, 0))} ușoare, ${nr(ls.reduce((s, l) => s + l.intrebari.normal, 0))} normale, ${nr(ls.reduce((s, l) => s + l.intrebari.greu, 0))} grele.`;
  }
  if (/\bjocuri\b/.test(t)) {
    const J = K.jocuri;
    return `La clasă, pe tablă, sunt ${nde(J.scoala.length)} jocuri: ${J.scoala.map((g) => g.titlu).join(', ')}. Acasă, ${J.scoala.filter((g) => g.acasa.length).length} dintre ele se joacă și în aplicația familiei, pe lângă jocurile aplicației (${J.acasa.map((g) => g.titlu).join(', ')}).`;
  }
  if (/\bpovesti\b/.test(t) && /\bnoapte\b/.test(t) && K.noapte) {
    const n = clasa == null ? K.noapte.pe.reduce((s, l) => s + l.length, 0) + K.noapte.scurte.length : K.noapte.pe[clasa].length + (clasa <= 1 ? K.noapte.scurte.length : 0);
    return `${clasa == null ? 'Sunt' : `La ${numeClasa(clasa)} sunt`} ${nde(n)} povești de noapte bună; copilul ascultă cel mult ${K.noapte.maxPeNoapte} pe noapte.`;
  }
  if (/\b(carti|povesti)\b/.test(t) && K.carti) {
    const n = K.carti.filter((x) => clasa == null || x.clasa === clasa).length;
    return `${clasa == null ? 'Sunt' : `La ${numeClasa(clasa)} sunt`} ${nde(n)} cărți de citit, pe niveluri (ușor, normal, greu), fiecare cu întrebări de înțelegere.`;
  }
  if (/\bmeserii\b/.test(t) && K.meserii) return `În „De-a meseriile” sunt ${K.meserii.lista.length} de meserii, fiecare cu ${K.meserii.niveluri} de niveluri.`;
  if (/\b(sali|exponate|muzeu\w*)\b/.test(t) && K.muzeu) return `Muzeul meu are ${K.muzeu.length} săli (${K.muzeu.map((s) => s.nume).join(', ')}) și ${nde(K.muzeu.reduce((s, x) => s + x.exponate.length, 0))} exponate.`;
  if (/\b(benzi|episoade)\b/.test(t) && K.benzi) return `„Kooli Fulger” are ${K.benzi.volume.length} volume și ${nde(K.benzi.volume.reduce((s, v) => s + v.episoade.length, 0))} episoade.`;
  return null;
}

module.exports = { construieste, dacaGata, UNELTE, executa, raspunsNumar, _pentruTeste: { sePotriveste, clasaDin } };
